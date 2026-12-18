import { DurableObject } from "cloudflare:workers";

const kstDate = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
const reply = (data, status = 200) => Response.json(data, {
  status,
  headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
});

// All writers for this archive address the same SQLite-backed object.
export class ArchiveVisits extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS totals (
        id INTEGER PRIMARY KEY CHECK(id = 1), day TEXT, today INTEGER, total INTEGER, since TEXT
      );
      CREATE TABLE IF NOT EXISTS seen (digest TEXT PRIMARY KEY) WITHOUT ROWID;
    `);
  }

  read(day) {
    const row = this.sql.exec("SELECT day, today, total, since FROM totals WHERE id = 1").toArray()[0];
    return {day, today: row?.day === day ? row.today : 0, total: row?.total ?? 0, since: row?.since ?? null};
  }

  async record(day, digest) {
    const current = kstDate();
    if (!digest || current !== day) return this.read(current);
    const starting = this.ctx.storage.transactionSync(() => {
      const last = this.sql.exec("SELECT day FROM totals WHERE id = 1").toArray()[0];
      const rollover = last?.day !== current;
      if (rollover) {
        this.sql.exec("DELETE FROM seen");
        this.sql.exec(`INSERT INTO totals VALUES(1, ?, 0, 0, ?)
          ON CONFLICT(id) DO UPDATE SET day = excluded.day, today = 0`, current, current);
      }
      const inserted = this.sql.exec(
        "INSERT OR IGNORE INTO seen(digest) VALUES(?) RETURNING 1 AS fresh", digest
      ).toArray();
      if (inserted.length) this.sql.exec("UPDATE totals SET today = today + 1, total = total + 1 WHERE id = 1");
      return rollover;
    });
    if (starting) {
      await this.ctx.storage.setAlarm(Date.parse(current + "T00:00:00+09:00") + 86400_000);
    }
    return this.read(current);
  }

  alarm() {
    // A delayed alarm must never remove keys from the new day.
    this.sql.exec("DELETE FROM seen WHERE (SELECT day FROM totals WHERE id=1) < ?", kstDate());
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/visits") return env.ASSETS.fetch(request);
    if (!["GET", "POST"].includes(request.method)) return new Response(null, {status: 405, headers: {Allow: "GET, POST"}});
    let day = kstDate(), digest = null;
    if (request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin ||
          request.headers.get("Content-Type") !== "application/json") return reply({error:"origin"},403);
      const size = Number(request.headers.get("Content-Length"));
      if (!size || size > 160) return reply({error:"size"},400);
      const body = await request.json().catch(() => null);
      if (typeof body?.token !== "string" || !/^[a-f0-9]{32}$/.test(body.token) ||
          typeof body.day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(body.day)) return reply({error:"input"},400);
      day = body.day;
      const bytes = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(day+"|"+body.token));
      digest = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,"0")).join("");
    }
    try {
      const stats = await env.VISITS.getByName("archive").record(day,digest);
      const response = reply(stats);
      // The databrew hub can display these totals without submitting a visit.
      if (request.method === "GET") {
        const origin = request.headers.get("Origin");
        response.headers.set("Vary", "Origin");
        if (origin === "https://databrew.co.kr" || origin === "https://www.databrew.co.kr") {
          response.headers.set("Access-Control-Allow-Origin", origin);
        }
      }
      return response;
    } catch {
      return reply({error:"unavailable"},503);
    }
  }
};
