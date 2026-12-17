(function(){
  'use strict';
  const labels={base:'계약상 기본급',rate:'MLB 등록 시 풀시즌 환산액',ledger:'연봉 장부액',adjusted:'단축 시즌 조정액'};
  const amountKeys=Object.keys(labels), ui=()=>window.ArchiveUI;
  function evidence(sources,context){
    const refs=(sources||[]).filter(s=>s.url);
    if(!refs.length)return '자료 없음';
    const {external,h}=ui();
    const count=`근거 ${refs.length}개`;
    return `<details class="pay-sources"><summary aria-label="${h(context)} ${count}">${count}</summary><div class="evidence">${refs.map(s=>external(s.url,s.label||new URL(s.url).hostname)).join(' ')}</div></details>`;
  }
  function items(r){
    const out=amountKeys.filter(k=>Number.isFinite(r[k])).map(k=>[k,k==='rate'&&r.rateLabel?r.rateLabel:k==='ledger'&&r.ledgerLabel?r.ledgerLabel:k==='base'&&r.year===2020?'계약상 기본급 · 162경기':labels[k],r[k]]);
    for(const item of (r.extra||[]))out.push(['extra',item.label,item.amount]);
    if(!out.length||(!Number.isFinite(r.base)&&!Number.isFinite(r.rate)))out.unshift(['missing','기본급·등록 요율','미확인']);
    return out;
  }
  function figures(r){
    return items(r).map(([key,label,v])=>`<span class="money-line ${key}"><span>${ui().h(label)}</span><b>${ui().usd(v)}</b></span>`).join('');
  }
  const rules=`<details class="read-key"><summary>금액은 어떻게 다른가요?</summary><div>
    <p><b>계약상 기본급</b>은 계약서나 보도에서 확인한 한 시즌 급여입니다. <b>MLB 등록 시 풀시즌 환산액</b>은 메이저리그 등록 기간에 적용하는 연간 요율입니다. 실제 등록 일수에 따른 지급액은 다를 수 있습니다. ‘공개 연봉표 기준’은 등록 이력과 선수별 연봉 자료를 대조해 채택한 연간액입니다. 여러 장부가 원자료를 공유할 수 있고, 계약금 배분 여부나 실제 수령액까지 확인된 것은 아닙니다.</p>
    <p><b>장부액</b>은 원장에 기재된 수치입니다. 계약금·보너스 배분이 확인된 금액은 따로 표시하고, 구성이 불분명할 때는 기본급을 미확인으로 남겼습니다. <b>단축 시즌 조정액</b>은 줄어든 경기 수를 반영한 값입니다.</p>
    <p>연감의 선수표와 구단표, 같은 원장을 재게시한 자료는 각각 하나의 근거로 봅니다. 금액은 모두 미국 달러로, 서로 다른 기준의 값을 합산하지 않습니다. 마이너 체류나 최저연봉만으로 지급액을 추정하지 않았습니다. 연도별 출전 기록과 계약 기간은 다를 수 있습니다.</p>
    </div></details>`;
  function salaryTable(rows,kind,playerOnly=false){
    const {h,usd,playerLink}=ui(),contract=kind==='contracts',trace=kind==='trace',followup=kind==='followup',review=trace||followup||kind==='review',audit=review||kind==='audit';
    const heads=[playerOnly?(contract?'기간':'시즌'):(contract?'선수·기간':'선수·시즌'),...(audit&&!trace?[followup?'1차 검증 후':review?'검증 전':'기존 표시']:[]),contract?'계약 총액':trace?'현재 표시':followup?'현재 표시':review?'현재 표시':audit?'수정 표시':'시즌 금액',trace?'이번 조사와 판정 근거':review?'판정 근거·남은 쟁점':audit?'바꾼 이유':contract?'계약 조건':'금액 기준·비고','근거'];
    if(!rows.length)return '<p class="empty">이 조건에 맞는 자료가 없습니다.</p>';
    return `<div class="pay-container"><table class="money-table ${kind} ${review&&!trace?'review-table':''}"><thead><tr>${heads.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>{
      const period=contract?r.years:r.year;
      const cells=[`${playerOnly?'':playerLink(r.player)+' '}<strong>${h(period)}</strong><small>${h(r.team)}</small>`];
      if(review&&!trace)cells.push(figures(followup?r.followup:r.review));
      else if(audit&&!trace)cells.push(r.before===undefined?'기존 행 없음':usd(r.before));
      cells.push(contract?`<b>${usd(r.amount)}</b>`:figures(r),(review?`<b class="review-status ${r.base!=null||r.rate!=null?'verified':''}">${r.base!=null?'기본급 확인':r.rate!=null?(r.verdict|| (r.rateLabel?'공개 연봉표 연간액':'MLB 연간액 확인')):'미확인 유지'}</b>`:'')+(trace?`${h(r.trace.note)}<details class="trace-prev"><summary>이전 조사 근거</summary>${h(r.trace.previousNote)}</details>`:h(r.note))+(r.breakdown&&!playerOnly&&!review?' <a href="#salary/followup/'+r.player.id+'/'+r.year+'">산정 근거 자세히 보기 →</a>':''),evidence(r.sources,[r.player?.name,period,r.team].filter(Boolean).join(' ')));
      return `<tr>${cells.map((c,i)=>i?`<td data-col="${heads[i]}">${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`;
    }).join('')}</tbody></table></div>`;
  }
  function explainer(row, expanded=false){
    if (!row?.breakdown) return "";
    const {title,intro,sections}=row.breakdown, {h}=ui();
    const parts=sections.map(([heading,body,refs])=>`<section><h4>${h(heading)}</h4><p>${h(body)}</p>${evidence(refs.map(i=>row.sources[i]),heading)}</section>`);
    return `<details class="salary-case"${expanded?" open":""}><summary>${h(title)}</summary><div><p>${h(intro)}</p>${parts.join("")}</div></details>`;
  }
  function profileSalary(p){
    const {pay}=ui(),data=pay(p);
    return `<section class="pay-area"><h2 class="section-title">시즌 연봉</h2><p class="note">미국 달러 기준 · 연도별 금액은 각각의 산정 기준으로 읽어주세요.</p>${rules}${explainer(data.annual.find(r=>r.breakdown))}${salaryTable(data.annual,'annual',true)}
      ${data.contracts.length?`<h2 class="section-title">계약 총액</h2>${salaryTable(data.contracts,'contracts',true)}`:''}
      <a class="quiet-link" href="#salary/audit/${p.id}">이 선수의 연봉 정정 내역 →</a></section>`;
  }
  function page(view,selected,season){
    const {h,players,pay,pageHead}=ui(),main=document.getElementById('main');
    const trace=view==='trace',followup=view==='followup',kind=['contracts','audit','review','followup','trace'].includes(view)?view:'annual',contract=kind==='contracts',audit=kind==='audit',review=trace||followup||kind==='review';
    const rows=players.flatMap(player=>pay(player)[contract?'contracts':'annual'].filter(r=>!review||(trace?r.trace:followup?r.followup:r.review)).map(r=>({...r,player,year:contract?parseInt(r.years):r.year})));
    const resolved=rows.filter(r=>Number.isFinite(r.base)||Number.isFinite(r.rate)).length;
    const options=(pairs)=>pairs.map(([v,n])=>`<option value="${h(v)}">${h(n)}</option>`).join('');
    const members=[...new Set(rows.map(r=>r.player))].sort((a,b)=>a.name.localeCompare(b.name,'ko'));
    main.innerHTML=`<section class="shell page pay-area">${pageHead('Salary ledger',trace?'연봉 17건 원출처 추적':followup?'연봉 22건 추가 조사':review?'미확인 연봉 재검증':audit?'연봉 정정 전후 비교표':'연봉 장부',trace?`두 번째 조사에서 남은 17건의 출처를 다시 확인했습니다. 이번에 MLB 등록 요율을 확인한 시즌은 ${resolved}건입니다. 나머지 ${rows.length-resolved}건은 계약 근거가 부족하거나 자료 간 차이가 풀리지 않았습니다.`:review?`${followup?'1차 검증 후 남은 22건을 다시 조사했습니다.':'처음 미확인으로 남긴 32건의 검증 전 표시와 현재 장부를 비교합니다.'} ${followup?"이후 조사까지 포함해 "+resolved+"건을 MLB 등록 기준 연간액으로 분류했습니다. 계약상 기본급과 실수령액은 별도입니다.":"현재 "+resolved+"건에서 기본급이나 MLB 연간액을 확인했습니다."} 나머지 ${rows.length-resolved}건은 기본급과 등록 요율을 미확인으로 남겼습니다.`:audit?'첫 판의 시즌 연봉과 검증 후 표시를 비교합니다. 금액이 같은 해도 산정 기준과 확인 범위를 적었습니다.':'선수와 연도를 골라 계약상 금액과 연봉 원장을 대조해 보세요. 모든 금액은 미국 달러 기준입니다.')}
    <nav class="tabs pay-nav" aria-label="장부 구분">${[['annual','시즌 연봉'],['contracts','계약 총액'],['audit','정정 전후 비교'],[trace?'trace':followup?'followup':'review','연봉 재검증']].map(([k,v])=>`<a class="tab ${k===kind?'active':''}" ${k===kind?'aria-current="page"':''} data-kind="${k}" href="#salary/${k}">${v}</a>`).join('')}</nav>
    ${review?`<nav class="check-round" aria-label="검증 대상"><a href="#salary/trace" ${trace?'aria-current="page"':""}>원출처 추적 17건</a><a href="#salary/followup" ${followup?'aria-current="page"':""}>추가 조사 22건</a><a href="#salary/review" ${!trace&&!followup?'aria-current="page"':""}>누적 비교 32건</a></nav>`:""}
    ${trace?`<div class="audit-shortcuts"><b>주요 사례</b><a href="#salary/trace/678225/2026">배지환 연감의 90만 달러</a><a href="#salary/trace/150242/2002">서재응 등록 요율</a><a href="#salary/trace/430657/2009">백차승 500달러 차이</a><a href="#salary/trace">전체 17건</a></div>`:followup?`<div class="audit-shortcuts"><b>주요 사례</b><a href="#salary/followup/678225/2026">배지환 연봉과 조정액</a><a href="#salary/followup/120221/1995">박찬호 제시액과 등록 요율</a><a href="#salary/followup">전체 22건</a></div>`:review?`<div class="audit-shortcuts"><b>주요 사례</b><a href="#salary/review/279615/2003">김선우 스플릿 계약</a><a href="#salary/review/150242/2005">서재응 등록 요율</a><a href="#salary/review/472490/2008">류제국 성과급 상한</a><a href="#salary/review/678225/2026">배지환 연간액 비교</a><a href="#salary/review">전체 32건</a></div>`:''}
    ${audit?`<div class="audit-shortcuts"><b>주요 정정</b><a href="#salary/audit/218294/1999">김병현 계약금</a><a href="#salary/audit/120221">박찬호 텍사스</a><a href="#salary/audit/425783/2020">추신수 2020</a><a href="#salary/audit/547943/2020">류현진 2020</a><a href="#salary/audit/808970">고우석 보장액</a><a href="#salary/audit/678225/2026">배지환 출처 차이</a></div>`:''}
    ${contract?'<p class="note">연도 필터는 계약 첫 시즌을 가리킵니다. 옵션과 보장 범위는 각 계약의 조건을 확인하세요.</p>':rules}
    ${review?'<div id="salary-breakdown"></div>':''}
    <div class="controls">
    <label class="field">선수<select id="salary-player"><option value="">전체 선수</option>${options(members.map(p=>[p.id,p.name]))}</select></label>
    <label class="field">${contract?'첫 시즌':'시즌'}<select id="salary-year"></select></label>
    ${contract?'':`<label class="field">금액 구분<select id="salary-kind">${options([['','전체 기준'],...(review?[['resolved','급여 기준 확인']]:[]),...Object.entries(labels).filter(([k])=>!review||k!=='adjusted'),['unknown','기본급·요율 미확인'],['disputed','출처별 후보액만 확인'],['extra','추가 금액·이견']])}</select></label>`}
    <label class="field">정렬<select id="salary-order"></select></label></div>
    <div class="result-strip"><span class="count" id="salary-count" aria-live="polite"></span>${trace?'<a href="./salary-trace.csv" download>원출처 추적 17건 CSV ↓</a>':followup?'<a href="./salary-followup.csv" download>추가 조사 22건 CSV ↓</a>':review?'<a href="./salary-recheck.csv" download>재검증 32건 CSV ↓</a>':audit?'<a href="./salary-comparison.csv" download>비교표 전체 CSV ↓</a>':''}</div>
    <div id="salary-data"></div></section>`;
    const field=id=>document.getElementById('salary-'+id),player=field('player'),year=field('year'),criterion=field('kind'),order=field('order');
    if(members.some(p=>String(p.id)===selected))player.value=selected;
    function draw(){
      const basis=criterion?.value;
      const filtered=rows.filter(r=>(!player.value||String(r.player.id)===player.value)&&(!year.value||String(r.year)===year.value)&&
        (!basis||(basis==='resolved'?Number.isFinite(r.base)||Number.isFinite(r.rate):basis==='unknown'?!Number.isFinite(r.base)&&!Number.isFinite(r.rate):basis==='disputed'?!amountKeys.some(k=>Number.isFinite(r[k])):basis==='extra'?r.extra?.length:Number.isFinite(r[basis]))));
      const value=contract?'amount':basis;
      filtered.sort((a,b)=>{
        const name=a.player.name.localeCompare(b.player.name,'ko');
        if(order.value==='name')return name||a.year-b.year;
        if(order.value.startsWith('money'))return (a[value]-b[value])*(order.value.endsWith('up')?1:-1)||name||a.year-b.year;
        return (a.year-b.year)*(order.value==='old'?1:-1)||name;
      });
      main.querySelectorAll('[data-kind]').forEach(el=>el.href='#salary/'+el.dataset.kind+(player.value?'/'+player.value:''));
      field('count').textContent=filtered.length+'건'+(contract?'':' · 기본급·요율 미확인 '+filtered.filter(r=>!Number.isFinite(r.base)&&!Number.isFinite(r.rate)).length+'건');
      if(review)field('breakdown').innerHTML=explainer(filtered.find(r=>r.breakdown),filtered.length===1);
      field('data').innerHTML=salaryTable(filtered,kind);
    }
    function resetYears(){
      year.innerHTML=options([['','전체 연도'],...[...new Set(rows.filter(r=>!player.value||String(r.player.id)===player.value).map(r=>r.year))].sort((a,b)=>b-a).map(y=>[y,y])]);draw();
    }
    function resetOrder(){
      const types=[['new','최근 연도순'],['old','과거 연도순'],['name','가나다순']];
      if(contract||amountKeys.includes(criterion?.value))types.push(['money-down','높은 금액순'],['money-up','낮은 금액순']);
      order.innerHTML=options(types);if(audit||(review&&!followup&&!trace))order.value='name';draw();
    }
    player.onchange=resetYears;year.onchange=order.onchange=draw;if(criterion)criterion.onchange=resetOrder;
    resetOrder();resetYears();if(season&&[...year.options].some(o=>o.value===season)){year.value=season;draw()}
  }
  window.PayUI={page,profileSalary,figures,items};
})();
