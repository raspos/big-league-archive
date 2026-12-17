(() => {
  'use strict';

  const ui = () => window.ArchiveUI;
  const pitch = [
    ['G', '경기'], ['W', '승'], ['L', '패'], ['ERA', '평균자책점'],
    ['IP', '이닝'], ['SO', '탈삼진'], ['SV', '세이브'], ['bwar', 'bWAR']
  ];
  const bat = [
    ['G', '경기'], ['AB', '타수'], ['H', '안타'], ['HR', '홈런'],
    ['RBI', '타점'], ['AVG', '타율'], ['OPS', 'OPS'], ['bwar', 'bWAR']
  ];

  function numberValue(raw) {
    if (typeof raw !== 'number' && typeof raw !== 'string') return null;
    if (typeof raw === 'string' && !raw.trim()) return null;
    const value = Number(String(raw).replaceAll(',', ''));
    return Number.isFinite(value) ? value : null;
  }

  function compareNumbers(a, b, direction) {
    const left = numberValue(a);
    const right = numberValue(b);
    if (left === null) return right === null ? 0 : 1;
    if (right === null) return -1;
    return direction === 'asc' ? left - right : right - left;
  }

  function metric(value, key) {
    const n = numberValue(value);
    if (n === null) return '—';
    if (key === 'ERA') return n.toFixed(2);
    if (key === 'bwar') return n.toFixed(1);
    if (key === 'AVG' || key === 'OPS') return n.toFixed(3).replace(/^0\./, '.');
    if (key === 'IP') return n.toLocaleString('en-US', { maximumFractionDigits: 1 });
    return n.toLocaleString('en-US');
  }

  function sourceLink(raw, label) {
    if (!raw) return '—';
    let url;
    try { url = new URL(raw); } catch { return '—'; }
    if (!['https:', 'http:'].includes(url.protocol)) return '—';
    return '<a href="' + ui().h(url.href) + '" target="_blank" rel="noopener noreferrer">' +
      ui().h(label || url.hostname.replace(/^www\./, '')) + '</a>';
  }

  function option(value, label, current) {
    const { h } = ui();
    return '<option value="' + h(String(value)) + '"' + (String(value) === String(current) ? ' selected' : '') +
      '>' + h(String(label)) + '</option>';
  }

  function selectField(id, label, options) {
    return '<label class="field" for="' + id + '"><span>' + label + '</span><select id="' + id + '">' +
      options + '</select></label>';
  }

  function tabButton(group, key, label, selected) {
    return '<button type="button" id="' + group + '-' + key + '" class="tab' + (selected ? ' active' : '') +
      '" aria-pressed="' + selected + '">' + label + '</button>';
  }

  function sortHeader(key, label, state, numeric = true) {
    const selected = state.sort === key;
    const sortName = state.direction === 'asc' ? 'ascending' : 'descending';
    const icon = selected ? (state.direction === 'asc' ? ' ↑' : ' ↓') : '';
    return '<th scope="col" ' + (numeric ? 'class="num" style="text-align:right" ' : '') +
      (selected ? 'aria-sort="' + sortName + '" ' : '') + '><button id="sort-' + key +
      '" type="button" data-sort="' + key + '" aria-label="' + label + ' 정렬">' + label +
      '<span aria-hidden="true">' + icon + '</span></button></th>';
  }

  function staticHead(label, numeric = false) {
    return '<th scope="col"' + (numeric ? ' class="num" style="text-align:right"' : '') + '>' + label + '</th>';
  }

  function numericCell(content) {
    return '<td class="num" style="text-align:right">' + content + '</td>';
  }

  function recordValue(stats, key) {
    return key === 'bwar' ? stats.bwar : stats.career[key];
  }

  function table(headers, rows, label) {
    return '<div class="data-wrap" role="region" aria-label="' + label +
      '" tabindex="0"><table class="data-table" aria-label="' + label + '"><thead><tr>' +
      headers + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function focusControl(id) {
    if (id) document.getElementById(id)?.focus({ preventScroll: true });
  }

  function bindSort(main, state, render, defaultOrder) {
    main.querySelectorAll('[data-sort]').forEach(button => {
      button.addEventListener('click', () => {
        const key = button.dataset.sort;
        state.direction = state.sort === key ? (state.direction === 'asc' ? 'desc' : 'asc') : defaultOrder(key);
        state.sort = key;
        render(button.id);
      });
    });
  }

  function recordsPage() {
    const main = document.getElementById('main');
    const state = { role: 'pitch', sort: 'W', direction: 'desc', min: '0' };
    const defaultOrder = key => key === 'ERA' ? 'asc' : 'desc';

    function render(focusId) {
      const { players, stats, h, playerLink, pageHead } = ui();
      const isPitch = state.role === 'pitch';
      const columns = isPitch ? pitch : bat;
      const unit = isPitch ? '이닝' : '타수';
      const volume = isPitch ? 'IP' : 'AB';
      const thresholds = isPitch ? [0, 50, 100, 500] : [0, 100, 500, 1000];
      const list = players.filter(p => (p.role === '투수') === isPitch)
        .map(p => ({ p, s: stats(p) }))
        .filter(({ s }) => s?.career && Object.keys(s.career).length &&
          (state.min === '0' || numberValue(s.career[volume]) >= Number(state.min)))
        .sort((a, b) => compareNumbers(recordValue(a.s, state.sort), recordValue(b.s, state.sort), state.direction) ||
          a.p.name.localeCompare(b.p.name, 'ko'));
      const thresholdsHtml = thresholds.map(n => option(n, n ? n.toLocaleString('en-US') + unit + ' 이상' : '전체', state.min)).join('');
      const headers = staticHead('선수') + columns.map(([key, label]) => sortHeader(key, label, state)).join('') +
        staticHead('기준 시즌') + staticHead('출처');
      const rows = list.map(({ p, s }) => '<tr><th scope="row" class="left">' + playerLink(p) + '</th>' +
        columns.map(([key]) => numericCell(metric(recordValue(s, key), key))).join('') +
        '<td>' + h(String(s.through ?? '—')) + '</td><td>' + sourceLink(s.source, 'MLB') + ' · ' + sourceLink(s.bref, 'B-R') + '</td></tr>').join('');
      main.innerHTML = '<section class="shell page">' +
        pageHead('RECORD BOOK', '기록실', '메이저리그 정규시즌 통산 기록을 비교합니다. 선수 이름을 누르면 시즌별 기록으로 이어집니다.') +
        '<div class="controls"><div class="tabs" role="group" aria-label="기록 유형">' +
        tabButton('record', 'pitch', '투수', isPitch) + tabButton('record', 'bat', '타자', !isPitch) + '</div>' +
        selectField('record-min', '최소 ' + unit, thresholdsHtml) + '</div>' +
        '<p class="note">' + (isPitch
          ? '평균자책점은 낮을수록 좋습니다. 이닝 표기의 .1과 .2는 각각 아웃 1개와 2개입니다. 최소 이닝을 선택해 등판 기회가 적은 선수를 제외할 수 있습니다.'
          : '타율은 안타를 타수로 나눈 값이고, OPS는 출루율과 장타율의 합입니다. 최소 타수를 선택해 타격 기회가 적은 선수를 제외할 수 있습니다.') +
        ' bWAR는 베이스볼 레퍼런스가 추정한 대체선수 대비 통산 승리 기여도이며, 투구와 타격 기여를 합산합니다.</p><p class="count" aria-live="polite">' + list.length + '명 · 통산 ' +
        h(columns.find(([key]) => key === state.sort)[1]) + ' ' + (state.direction === 'asc' ? '오름차순' : '내림차순') + '</p>' +
        (rows ? table(headers, rows, '선수 통산 정규시즌 기록') : '<p class="empty">이 조건에 해당하는 기록이 없습니다.</p>') +
        '</section>';
      for (const role of ['pitch', 'bat']) {
        const button = document.getElementById('record-' + role);
        button.addEventListener('click', () => {
          if (state.role === role) return;
          Object.assign(state, { role, sort: role === 'pitch' ? 'W' : 'HR', direction: 'desc', min: '0' });
          render(button.id);
        });
      }
      document.getElementById('record-min').addEventListener('change', event => {
        state.min = event.target.value;
        render(event.target.id);
      });
      bindSort(main, state, render, defaultOrder);
      focusControl(focusId);
    }
    render();
  }

  window.ArchiveLedger = { recordsPage };
})();
