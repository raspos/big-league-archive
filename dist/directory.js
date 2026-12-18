(function(){
  'use strict';
  const get=()=>window.ArchiveUI;
  const index=new Map(window.MINORS.map(p=>[String(p.id),p]));
  const minor=p=>index.get(String(p.id));
  const lines=p=>[...p.rows,...p.secondaryRows||[]];
  const years=p=>[...new Set(lines(p).map(r=>r.year))].sort((a,b)=>a-b);
  const span=p=>{const y=years(p);return y.length>1?y[0]+'–'+y.at(-1):y[0]};
  const unique=a=>[...new Set(a.filter(Boolean))];
  const levels=p=>unique(lines(p).map(r=>r.level)).join(' · ');
  const only=()=>MINORS.filter(p=>p.rows.length&&!get().stats(p)).map(p=>({...p,only:true,debut:String(years(p)[0])})).sort((a,b)=>a.debut.localeCompare(b.debut));
  const verified=()=>MINORS.filter(p=>p.rows.length);
  const art=p=>window.PORTRAITS[p.id];
  const uri=p=>'./assets/'+art(p).file+'.webp';
  const photo=p=>`<img src="${uri(p)}" alt="${p.name} · ${art(p).club} ${art(p).no}번, ${art(p).scene}" loading="lazy">`;
  const links=p=>p.sources.filter(s=>s.url).map(s=>get().external(s.url,s.label)).join(' ');
  const playerKey=p=>'#player/'+p.id+(get().stats(p)?'/minors':'');
  const main=()=>document.getElementById('main');
  function browse(query){
    const {h,pageHead,players,searchMatches,shortDate}=get();
    const isMinor=query==='minors',list=isMinor?only():players;
    const state=filters[isMinor?1:0],dates=unique(list.map(p=>Math.floor(+p.debut.slice(0,4)/10)*10)).sort();
    const options=arr=>arr.map(([v,n])=>`<option value="${h(v)}">${h(n)}</option>`).join('');
    main().innerHTML=`<section class="shell page">
      ${pageHead('Player directory','선수 도감','한국 야구에서 성장해 미국 프로야구에 도전한 선수들의 발자취입니다.')}
      <div class="directory-head"><div class="tabs scope"><a href="#players" class="tab ${isMinor?'':'active'}">MLB 출전 <b>${players.length}</b></a><a href="#players/minors" class="tab ${isMinor?'active':''}">마이너리그 출전·MLB 미출전 <b>${only().length}</b></a></div>
      ${isMinor?'':'<a class="quiet-link" href="#sheet">30인 일러스트 검수 시트 →</a>'}</div>
      <div class="controls"><label class="input-wrap">${get().icon('search')}<input id="rs-query" placeholder="한글·영문 이름" type="search" aria-label="선수 검색"></label>
      <label class="field">포지션<select id="rs-role">${options([['','전체'],['투수','투수'],['타자','타자']])}</select></label>
      <label class="field">${isMinor?'첫 기록':'데뷔'}<select id="rs-era">${options([['','전체 연대'],...dates.map(y=>[y,y+'년대'])])}</select></label>
      <label class="field">정렬<select id="rs-sort">${options([['debut',isMinor?'첫 기록순':'데뷔순'],['recent','최근순'],['name','가나다순']])}</select></label></div>
      <div class="result-strip"><span id="rs-count" aria-live="polite" class="count"></span><a class="quiet-link" href="#minors">마이너 출전 명단과 근거 →</a></div>
      <div id="rs-results"></div></section>`;
    function update(){
      const matches=list.filter(p=>searchMatches(p,state.query)&&(!state.role||p.role===state.role||(p.secondaryRows?.length&&p.role!==state.role))&&(!state.era||Math.floor(+p.debut.slice(0,4)/10)*10===+state.era));
      if(state.sort==='name')matches.sort((a,b)=>a.name.localeCompare(b.name,'ko'));else if(state.sort==='recent')matches.reverse();
      document.getElementById('rs-count').textContent=matches.length+'명 / '+(isMinor?'마이너리그 출전·MLB 미출전 ':'MLB 출전 ')+list.length+'명';
      document.getElementById('rs-results').innerHTML=matches.length?`<div class="roster ${isMinor?'farm-list':'illustrated'}">${matches.map(p=>isMinor?
        `<a href="#player/${p.id}" class="roster-item"><span class="year-stamp">${p.debut}</span><div><b>${h(p.name)}</b> · ${h(p.position)}<small lang="en">${h(p.en)}</small><small>${h(span(p))} · ${h(levels(p))}</small></div></a>`:
        `<a href="#player/${p.id}" class="roster-item"><div class="roster-photo">${photo(p)}</div><div><time>${shortDate(p.debut)} 데뷔</time><div><b>${h(p.name)}</b></div><small lang="en">${h(p.en)}</small><small>${h(p.position)} · ${art(p).club} #${art(p).no}</small></div></a>`
      ).join('')}</div>`:'<div class="empty">해당하는 선수가 없습니다. 필터를 바꾸거나 다른 이름을 입력해 보세요.</div>';
    }
    for(const key of Object.keys(state)){
      const el=document.getElementById('rs-'+key);el.value=state[key];el.addEventListener(key==='query'?'input':'change',()=>{state[key]=el.value;update()});
    }
    update();
  }
  const filters=[0,1].map(()=>({query:'',role:'',era:'',sort:'debut'}));
  function farmTables(p){
    const {h,external}=get(),data=minor(p);
    if(!data)return '<p class="empty">마이너 기록은 미확인입니다.</p>';
    const render=(rows,pitch)=>{
      if(!rows?.length)return '';
      const fields=pitch?[['G','경기'],['W','승'],['L','패'],['ERA','평균자책점'],['IP','이닝'],['SO','탈삼진'],['SV','세이브']]:[['G','경기'],['AB','타수'],['H','안타'],['HR','홈런'],['RBI','타점'],['AVG','타율'],['OPS','OPS']];
      return `<h2 class="section-title">마이너리그 ${pitch?'투구':'타격'} 기록</h2>
        <div class="data-wrap" role="region" tabindex="0" aria-label="마이너 팀별 기록"><table class="data-table minors-table">
        <thead><tr><th class="left">시즌</th><th class="left">팀 / 산하 구단</th><th>레벨</th>${fields.map(f=>`<th>${f[1]}</th>`).join('')}<th>근거</th></tr></thead>
        <tbody>${rows.map(r=>`<tr><th class="left" scope="row">${r.year}${r.phase&&r.phase!=='MLB 미출전'?`<small>${h(r.phase)}</small>`:''}</th>
          <td class="left">${h(r.team)}<small>${h(r.org||'구단 미확인')}</small>${r.rehab?`<em>재활 배정 포함</em>`:''}${r.note?`<small class="farm-note">${h(r.note)}</small>`:''}</td>
          <td>${h(r.level)}</td>${fields.map(([k])=>`<td>${h(r[k]??'—')}</td>`).join('')}
          <td>${external(r.source,r.source.includes('mlb.com')?'MLB 기록':'원장')}${r.register&&r.source!==r.register?`<small>${external(r.register,'Register')}</small>`:''} ${r.alternate?`<small>${external(r.alternate,'대조 자료')}</small>`:''}${r.rehabSource?`<small>${external(r.rehabSource,'재활 '+(r.rehabDate||'근거'))}</small>`:''}</td></tr>`).join('')}</tbody></table></div>`;
    };
    return `<div class="farm-data">
      ${data.rows.length?`<p class="note">MLB 구단 산하 정규시즌 · 팀별 기록입니다. 이적 시즌은 합계 행을 제외했습니다. ‘—’는 확인되지 않은 수치입니다.</p>`:''}
      ${data.notes?`<p class="record-note">${h(data.notes)}</p>`:''}
      ${render(data.rows,data.role==='투수')}${render(data.secondaryRows,data.role!=='투수')}
      ${data.secondaryRows?.length?'<p class="note">같은 경기에서 투타를 겸할 수 있어 두 표의 경기 수는 합산하지 않습니다.</p>':''}
      ${lines(data).some(r=>r.rehab)?'<p class="note">‘재활 배정 포함’은 해당 팀·시즌에 재활을 위해 배정된 이력이 있다는 뜻입니다. 경기 수는 재활 외 출전을 포함한 팀별 총계입니다.</p>':''}
      <div class="source-links">${links(data)}<a href="#minors">마이너 출전 명단</a></div></div>`;
  }
  function farmProfile(p){
    const {h}=get();
    main().innerHTML=`<section class="shell page"><a class="back" href="#players/minors">선수 도감</a><div class="profile-top">
      <div><div class="eng">${h(p.en)}</div><h1 class="profile-title">${h(p.name)}</h1><b>${h(p.position)}</b>${p.aliases?.length?`<p class="note">다른 이름 · ${h(p.aliases.join(' · '))}</p>`:''}<p class="note">마이너리그 출전·MLB 미출전</p>${window.playerBio(p)}</div>
      <div class="year-box"><span>MINOR LEAGUE</span><strong>${h(span(p))}</strong><small>확인한 시즌 · ${h(levels(p))}</small></div></div>
      ${farmTables(p)}</section>`;
  }
  function register(){
    const {h,stats,pageHead,searchMatches}=get(),list=verified();
    main().innerHTML=`<section class="shell page">
    ${pageHead('Minor league register','마이너 출전 명단과 출처',`MLB 구단 산하 정규시즌에서 한 경기 이상 확인한 ${list.length}명입니다. 선수 이름을 누르면 팀별 경기 수와 성적, 재활 근거를 볼 수 있습니다.`)}
    <div class="controls"><label class="input-wrap">${get().icon('search')}<input type="search" id="mi-find" aria-label="선수 또는 팀 찾기" placeholder="선수·팀 검색"></label>
    <label class="field">구분<select id="mi-select"><option value="all">전체 ${list.length}명</option><option value="only">MLB 미출전 ${only().length}명</option><option value="mlb">MLB 출전 ${list.length-only().length}명</option><option value="rehab">재활 배정 확인</option></select></label>
    <a href="./minor-register.csv" download class="quiet-link">팀별 성적 전체 CSV ↓</a></div>
    <div class="result-strip"><span class="count" aria-live="polite" id="mi-count"></span><a href="#sources">수록 범위와 제외 사례 →</a></div>
    <div class="pay-container"><table class="money-table register"><thead><tr><th>선수</th><th>확인 연도</th><th>레벨</th><th>팀</th><th>출처</th></tr></thead><tbody id="mi-list"></tbody></table></div></section>`;
    const q=document.querySelector('#mi-find'),s=document.querySelector('#mi-select');
    function draw(){
      const rows=list.filter(p=>(s.value==='all'||(s.value==='rehab'?lines(p).some(r=>r.rehab):s.value===(stats(p)?'mlb':'only')))&&(searchMatches(p,q.value)||lines(p).some(r=>(r.org+' '+r.team).toLowerCase().includes(q.value.toLowerCase()))));
      document.querySelector('#mi-count').textContent=rows.length+'명 · 첫 기록 연도순';
      document.querySelector('#mi-list').innerHTML=rows.map(p=>`<tr><th scope="row"><a href="${playerKey(p)}">${h(p.name)}</a><small>${stats(p)?'MLB 출전':'MLB 미출전'}</small></th><td data-col="확인 연도">${years(p).join(' · ')}</td>
        <td data-col="레벨">${h(levels(p))}</td><td data-col="팀">${h(unique(lines(p).map(r=>r.team)).join(' · '))}</td><td data-col="출처"><div class="evidence">${links(p)}</div></td></tr>`).join('');
    }
    q.oninput=s.onchange=draw;draw();
  }
  function sheet(){
    const {players,h,pageHead,external}=get();
    main().innerHTML=`<section class="shell page sheet">${pageHead('Portrait index','30인 헌정 일러스트','MLB 데뷔순입니다. 그림을 누르면 선수 상세에서 확대할 수 있습니다.')}
      <div class="result-strip"><a href="#players">← 선수 도감</a><button type="button" class="tab" id="view-proof">한 화면에 보기</button><a href="./illustrations.webp" download>한 장으로 저장 ↓</a></div>
      <div class="art-grid">${players.map(p=>`<a class="proof" href="#player/${p.id}"><span class="proof-frame">${photo(p)}</span><b>${h(p.name)}</b><span>${art(p).club} · #${art(p).no}</span></a>`).join('')}</div>
      <h2 class="section-title">선수별 참고 자료</h2><p class="note">당시 구단과 등번호, 투타 방향을 기준으로 그린 헌정화입니다. 이름 옆 연도는 유니폼을 고른 기준 시즌입니다.</p>
      <div class="pay-container"><table class="money-table"><thead><tr><th>선수</th><th>유니폼</th><th>투타</th><th>헌정 장면</th><th>참고 자료</th></tr></thead><tbody>${players.map(p=>{
        const a=art(p);
        return `<tr><th scope="row">${get().playerLink(p)}</th><td data-col="유니폼">${a.year} ${a.club} #${a.no}</td><td data-col="투타">${a.hand}</td><td data-col="장면">${a.scene}</td><td data-col="자료"><div class="evidence">${external(a.ref,'사진 자료')} ${external('https://www.baseball-almanac.com/players/player.php?p='+p.br,'등번호')} ${external('https://statsapi.mlb.com/api/v1/people/'+p.id+'?hydrate=rosterEntries','MLB 투타')}</div></td></tr>`;
      }).join('')}</tbody></table></div></section>`;
    document.getElementById('view-proof').onclick=()=>{
      const d=document.createElement('dialog');
      d.className='zoom all-portraits';
      d.innerHTML='<img src="./illustrations.webp" alt="30인 일러스트 검수 시트"><div><b>30인 일러스트</b><button>닫기 ×</button></div>';
      d.onclick=()=>d.close();
      d.onclose=()=>d.remove();
      document.body.append(d);d.showModal();
    };
  }
  window.Directory={browse,only,minor,verified,farmTables,farmProfile,register,sheet,art,uri};
})();
