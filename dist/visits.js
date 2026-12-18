// A short-lived key represents one browser for one Korean calendar day.
(() => {
  const box = document.getElementById('visits');
  if (!box || !/^https?:$/.test(location.protocol)) return;
  const key = 'archive.visit.v1';
  const dayNow = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
  function daily(day) {
    try {
      const item = JSON.parse(localStorage.getItem(key) || 'null');
      if (item?.day === day && /^[0-9a-f]{32}$/.test(item.token)) return item;
      const token = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,'0')).join('');
      const entry = { day, token };
      localStorage.setItem(key, JSON.stringify(entry));
      return entry;
    } catch { return null; }
  }

  async function request(day, retry = true) {
    const entry = daily(day);
    const post = entry && !entry.counted;
    const response = await fetch('/api/visits', {
      method: post ? 'POST' : 'GET',
      ...(post ? {headers:{'Content-Type':'application/json'}, body:JSON.stringify(entry)} : {}),
      cache:'no-store', credentials:'omit', referrerPolicy:'origin',
      signal: AbortSignal.timeout(7000)
    });
    if (!response.ok) throw new Error('visits');
    const data = await response.json();
    if (!Number.isSafeInteger(data.today) || !Number.isSafeInteger(data.total) ||
        data.today < 0 || data.total < data.today || !/^\d{4}-\d{2}-\d{2}$/.test(data.day)) throw new Error('counts');
    if (retry && day !== data.day) return request(data.day, false);
    if (post && day === data.day) {
      try { localStorage.setItem(key, JSON.stringify({...entry, counted:true})); } catch {}
    }
    for (const metric of ['today','total']) {
      box.querySelector('[data-visits="'+metric+'"]').textContent = data[metric].toLocaleString('ko-KR');
    }
    box.title = '한국 시간 기준 · 브라우저당 하루 한 번' + (data.since ? ' · '+data.since+'부터 집계' : '');
    box.hidden = false;
  }

  let busy = false, last = 0;
  async function update() {
    if (document.visibilityState !== 'visible' || busy || Date.now()-last < 30000) return;
    busy = true;
    try {
      const run = () => request(dayNow());
      await (navigator.locks ? navigator.locks.request(key, run) : run());
      last = Date.now();
    } catch { box.hidden = true; } finally { busy = false; }
  }
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  window.addEventListener('online', update);
  update();
})();
