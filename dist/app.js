(function archive(){
  'use strict';
  const players=[...window.EARLY,...window.LATER].sort((a,b)=>a.debut.localeCompare(b.debut));
  const main=document.getElementById('main');
  const stats=p=>window.STATS_DATA[p.id];
  const pay=p=>window.SALARY_DATA[p.name]||{annual:[],contracts:[]};
  const h=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  const usd=n=>Number.isFinite(n)?'$'+n.toLocaleString('en-US'):'미확인';
  const playerLink=p=>`<a class="playerlink" href="#player/${p.id}">${h(p.name)}</a>`;
  const pageHead=(en,title,desc)=>`<header class="page-heading"><div class="kicker">${h(en)}</div><h1>${h(title)}</h1><p class="lead">${h(desc)}</p></header>`;
  window.ArchiveUI={players,stats,pay,h,usd,playerLink,pageHead};
  const iconPaths={
    book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a4 4 0 0 0-3-2H4zM13 7a3 3 0 0 1 3-3h5v14h-5a4 4 0 0 0-3 2"/>',
    time:'<circle cx="12" cy="12" r="8.8"/><path d="M12 6v6l4 2"/>',
    group:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6m3 3a5 5 0 0 1 3 5"/>',
    ball:'<circle cx="12" cy="12" r="9"/><path d="M5 6c6 1 11 6 12 13M7 3c0 6 5 12 14 14"/>',
    bat:'<path d="m5 18 8-9 4-5c2-2 5 0 3 3l-6 5-8 7M3 18l3 3M6 15l3 3"/>',
    money:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M2 10a4 4 0 0 0 4-4m12 0a4 4 0 0 0 4 4M2 14a4 4 0 0 1 4 4m12 0a4 4 0 0 1 4-4"/>',
    search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };
  const icon=k=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${iconPaths[k]}</svg>`;
  const dir=window.Directory;
  const art=Object.fromEntries(players.map(p=>[p.br,dir.art(p).file]));
  const selected=key=>players.find(p=>p.br===key);
  const shortDate=v=>v.replaceAll('-','.');
  const pageNames={home:'홈',players:'선수 도감',history:'역사 연표',records:'기록실',salary:'연봉 장부',sources:'자료와 수록 기준',sheet:'30인 일러스트 검수 시트',minors:'마이너 출전 명단'};
  const external=(url,label)=>`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)}</a>`;
  const clean=s=>String(s).toLocaleLowerCase().replace(/[\s,.·-]/g,'');
  const searchMatches=(p,q)=>!q||[p.name,p.en,p.br,...(p.aliases||[])].filter(Boolean).some(x=>clean(x).includes(clean(q)));
  Object.assign(window.ArchiveUI,{external,searchMatches,shortDate,icon});
  const allPlayers=players.concat(dir.only());
  const decades=[1990,2000,2010,2020];
  const moments=players.flatMap(p=>{
    const {date,title,story,source}=p;
    const label=({'www.mlb.com':'MLB.com','baseballsavant.mlb.com':'Baseball Savant','www.yna.co.kr':'연합뉴스','www.baseball-reference.com':'Baseball-Reference'})[new URL(source).hostname]||'기록 원문';
    return [{date,title,story,source,label},...(window.MILESTONES[p.id]||[])].map(scene=>({...scene,p,era:Math.floor(+scene.date.slice(0,4)/10)*10}));
  }).sort((a,b)=>a.date.localeCompare(b.date));
  const countFor=p=>1+(window.MILESTONES[p.id]?.length||0);
  const historyURL=(p,d)=>'#history'+(p||d?'/'+(p?.id||'all'):'')+(d?'/'+d:'');
  function historyPage(id,decade){
    const focus=players.find(p=>String(p.id)===id);
    const byPlayer=focus?moments.filter(m=>m.p===focus):moments;
    const era=decades.find(d=>d===Number(decade)&&byPlayer.some(m=>m.era===d));
    const matches=era?byPlayer.filter(m=>m.era===era):byPlayer;
    const years=[...new Set(matches.map(m=>m.date.slice(0,4)))];
    const shownFor=p=>moments.filter(m=>m.p===p&&(!era||m.era===era)).length;
    const filters=[undefined,...decades].map(d=>{
      const count=d?byPlayer.filter(m=>m.era===d).length:byPlayer.length;
      const label=`${d?d+'년대':'전체'} <b>${count}</b>`;
      return count?`<a href="${historyURL(focus,d)}" class="tab${d===era?' active':''}" ${d===era?'aria-current="page"':''}>${label}</a>`:`<span class="tab" aria-disabled="true">${label}</span>`;
    }).join('');
    const row=({date,title,story,p,source,label})=>`<article class="scene">
      <a class="scene-photo" href="#player/${p.id}" aria-label="${h(p.name)} 선수 기록"><img src="${dir.uri(p)}" alt="" loading="lazy"></a>
      <div class="scene-body"><div class="scene-by"><time datetime="${date}">${shortDate(date)}</time>${playerLink(p)}<span>${h(p.position)}</span></div>
      <h3>${h(title)}</h3><p>${h(story)}</p><div class="scene-links">${external(source,label+' ↗')}${!focus&&countFor(p)>1?`<a href="${historyURL(p)}">${p.name}의 ${countFor(p)}장면 →</a>`:''}</div></div></article>`;
    main.innerHTML=`<div class="shell page chronicle">
      ${pageHead('Major league timeline','역사 연표',`1994년 박찬호의 첫 등판부터 메이저리거 ${players.length}명의 발자취를 ${moments.length}개 장면으로 엮었습니다. 날짜는 경기 현지 기준입니다.`)}
      <div class="time-picks"><span>선수별로 이어 보기</span>${players.filter(p=>countFor(p)>2).map(p=>`<a href="${historyURL(p)}" ${p===focus?'aria-current="page"':''}><img src="${dir.uri(p)}" alt="">${p.name}</a>`).join('')}</div>
      <div class="time-toolbar"><nav class="tabs" aria-label="연표 연대">${filters}</nav><label class="field">선수<select id="time-player"><option value="">선수 전체</option>${players.filter(shownFor).sort((a,b)=>a.name.localeCompare(b.name,'ko')).map(p=>`<option value="${p.id}" ${p===focus?'selected':''}>${p.name} (${shownFor(p)})</option>`).join('')}</select></label></div>
      <div class="time-result" aria-live="polite"><span>${focus?focus.name+' · ':''}${era?era+'년대':'전체 연대'} <b>${matches.length}개 장면</b></span>${focus||era?'<a href="#history">필터 초기화 ×</a>':''}</div>
      <div class="chronology">${years.map(year=>`<section class="year-group"><h2>${year}</h2><div>${matches.filter(m=>m.date.startsWith(year)).map(row).join('')}</div></section>`).join('')}</div>
    </div>`;
    main.querySelector('#time-player').addEventListener('change',e=>{
      const player=players.find(p=>String(p.id)===e.target.value);
      location.hash=historyURL(player,era);
    });
  }
  const turnIcon=side=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${side<0?'M14 6l-6 6 6 6':'M10 6l6 6-6 6'}"/></svg>`;
  function gallery(){
    let index=0;
    const panel=main.querySelector('.gallery');
    const renderPortrait=()=>{
      const p=players[index],art=dir.art(p);
      const jump=panel.querySelector('.portrait-link');
      jump.href='#player/'+p.id;
      jump.setAttribute('aria-label',p.name+' 선수 기록 열기');
      jump.innerHTML=`<img src="${dir.uri(p)}" alt="${h(art.scene)} · ${art.club} ${art.no}번 헌정화" fetchpriority="high" width="1448" height="1086">`;
      panel.querySelector('.portrait-meta').innerHTML=`<span class="uniform">#${art.no}</span><a href="#player/${p.id}"><strong>${p.name}</strong><span lang="en">${h(p.en)}</span><small>${art.year} · ${h(art.club)}</small></a>`;
      panel.querySelector('.folio').innerHTML=`${String(index+1).padStart(2,'0')} <span>/ ${players.length}</span>`;
    };
    panel.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{
      index=(index+Number(b.dataset.step)+players.length)%players.length;
      renderPortrait();
    }));
    renderPortrait();
  }
  function home(){
    const park=selected('parkch01');
    const choo=selected('choosh01');
    const cards=[['choosh01','추신수','218홈런을 남긴 왼손 타자'],['ryuhy01','류현진','평균자책점 2.32로 마친 2019년'],['kimby01','김병현','애리조나의 가을을 지킨 잠수함']];
    const metrics=[
      ['group',players.length,'명','MLB 정규시즌 출전','#players'],
      ['ball',stats(park).career.W,'승','박찬호 통산 승리','#player/'+park.id],
      ['bat',stats(choo).career.HR,'홈런','추신수 통산 홈런','#player/'+choo.id],
      ['money','$130M','','추신수 텍사스 7년 계약','#player/'+choo.id+'/salary']
    ];
    main.innerHTML=`<section class="hero"><div class="shell hero-inner">
        <div class="hero-copy">
          <div class="eyebrow" lang="en">Korean Major Leaguers</div>
          <h1><span>코리안</span><span>메이저리거<i>.</i></span></h1>
          <p>1994년, 박찬호가 다저스타디움 마운드에 섰습니다.<br>그보다 먼저 미국으로 건너간 선수들부터<br class="wide-break"> 오늘의 메이저리거까지, 그들의 도전을 기록합니다.</p>
          <div class="hero-ctas"><a class="btn" href="#players">${icon('book')}선수 도감 보기</a><a class="btn alt" href="#history">${icon('time')}역사 연표</a></div>
          <a class="farm-shortcut" href="#players/minors">마이너리그 출전 · MLB 미출전 ${dir.only().length}명 ${turnIcon(1)}</a>
        </div>
        <section class="gallery" aria-label="메이저리거 30인 헌정화" aria-roledescription="슬라이드 모음">
          <a class="portrait-link"></a>
          <div class="portrait-bottom"><div class="portrait-meta" aria-live="polite" aria-atomic="true"></div>
            <div class="gallery-controls"><span class="folio"></span>
              <button type="button" aria-label="이전 선수" data-step="-1">${turnIcon(-1)}</button>
              <button type="button" aria-label="다음 선수" data-step="1">${turnIcon(1)}</button>
            </div>
          </div>
        </section>
      </div></section>

      <div class="metric-bar"><div class="shell metrics">${metrics.map(([i,val,unit,label,url])=>`<a class="metric" href="${url}"><span class="metric-icon">${icon(i)}</span><span><span class="metric-value">${val}<small>${unit}</small></span><span class="metric-label">${label}</span></span></a>`).join('')}</div></div>
      <section class="shell section"><div class="section-heading"><div><div class="kicker">PLAYER SPOTLIGHT</div><h2>기억할 선수들</h2></div><a class="quiet-link" href="#players">${icon('grid')}선수 전체 보기</a></div><div class="card-grid">${cards.map(([key,name,line])=>{const p=selected(key);return `<a href="#player/${p.id}" class="player-card"><div class="art-box"><img src="./assets/${art[key]}.webp" alt="${name} 헌정 일러스트" loading="lazy" width="724" height="724"><span class="club-tag">${h(p.club)}</span></div><div class="card-info"><div class="card-head">${p.debut.slice(0,4)} — ${stats(p).through}</div><div class="card-name"><b>${name}</b><span lang="en">${h(p.en)}</span></div><p>${line}</p></div></a>`}).join('')}</div></section>
      <div class="shell explore"><a href="#minors">마이너 출전 명단과 출처 ↗</a><a href="#salary/audit">연봉 정정 전후 비교 ↗</a><a href="#salary/trace">연봉 17건 원출처 추적 ↗</a><a href="#sheet">30인 일러스트 검수 시트 ↗</a></div><section class="home-list"><div class="shell"><div><div class="kicker">ON THIS FIELD</div><h2 class="section-title">그날의 기록</h2><a href="#history" class="quiet-link">${moments.length}개 장면 전체 보기 →</a></div><div>${[park,selected('kooda01'),selected('kimha01')].map(p=>`<a class="entry" href="#history/${p.id}"><time>${shortDate(p.date)}</time><strong>${h(p.title)}</strong><small>${h(p.name)}</small></a>`).join('')}</div></div></section>`;
    gallery();
  }
  function profile(p,tab){
    const s=stats(p),pitch=s.role==='pitching',salary=pay(p),photo=art[p.br];
    const keys=pitch?[['W','승리'],['ERA','평균자책점'],['SO','탈삼진'],['SV','세이브']]:[['H','안타'],['HR','홈런'],['AVG','타율'],['OPS','OPS']];
    const fields=pitch?[['G','경기'],['W','승'],['L','패'],['ERA','평균자책점'],['IP','이닝'],['SO','탈삼진'],['SV','세이브']]:[['G','경기'],['AB','타수'],['H','안타'],['HR','홈런'],['RBI','타점'],['AVG','타율'],['OPS','OPS']];
    const cell=v=>typeof v==='number'?v.toLocaleString('en-US'):v??'—';
    const salariesAt=year=>{const found=salary.annual.filter(a=>a.year===year);return found.length?`<a href="#player/${p.id}/salary" class="salary-peek" aria-label="${year}년 연봉 상세">${found.map(window.PayUI.figures).join("")}</a>`:"미확인"};
    const table=`<div class="story"><time>${shortDate(p.date)}</time><h3>${h(p.title)}</h3><p>${h(p.story)}</p><span class="note">${external(p.source,'이 장면의 출처')}<a class="story-more" href="${historyURL(p)}">${p.name} 연표 · ${countFor(p)}개 장면 →</a></span></div><h2 class="section-title">시즌별 ${pitch?'투구':'타격'} 기록</h2><p class="note">MLB 정규시즌 · 미국 달러 기준. 이적 시즌의 경기 기록은 해당 연도 합계입니다. 연봉의 계약 조건과 적용 기간은 연봉·계약 탭에서 볼 수 있습니다.</p><div class="data-wrap" tabindex="0" role="region" aria-label="시즌별 기록, 가로 스크롤"><table class="data-table"><thead><tr><th scope="col" class="left">시즌</th><th scope="col" class="left">구단</th>${fields.map(f=>`<th scope="col">${f[1]}</th>`).join('')}<th scope="col">금액 구분 · 시즌 연봉</th></tr></thead><tbody>${s.seasons.map(r=>`<tr><th scope="row" class="left">${r.year}</th><td class="left">${h(r.team)}</td>${fields.map(f=>`<td>${cell(r[f[0]])}</td>`).join('')}<td>${salariesAt(r.year)}</td></tr>`).join('')}</tbody><tfoot><tr><td class="left">통산</td><td class="left">${s.seasons.length}시즌</td>${fields.map(f=>`<td>${cell(s.career[f[0]])}</td>`).join('')}<td>—</td></tr></tfoot></table></div>`;
    main.innerHTML=`<div class="shell page"><a class="back" href="#players">선수 도감</a><div class="profile-top"><div><div class="eng">${h(p.en)}</div><h1 class="profile-title">${h(p.name)}</h1><b>${h(p.position)}</b><p class="note">${shortDate(p.debut)} 데뷔 · ${h(p.debutTeam)}</p>${window.playerBio(p)}<p class="portrait-info">${dir.art(p).year} ${dir.art(p).club} · #${dir.art(p).no} &nbsp; / &nbsp; ${dir.art(p).hand}</p><a href="#sheet" class="quiet-link">30인 일러스트와 참고 자료 →</a></div>${photo?`<button type="button" class="open-art" aria-label="${p.name} 일러스트 확대"><img class="profile-art" alt="${p.name} 헌정 일러스트" src="./assets/${photo}.webp"></button>`:''}</div><div class="key-stats">${[...keys.map(([key,label])=>[cell(s.career[key]),label]),[s.bwar.toFixed(1),'통산 bWAR']].map(([val,label])=>`<div class="key-stat"><b>${val}</b><small>${label}</small></div>`).join('')}</div><div class="tabs" aria-label="선수 기록 보기"><a class="tab ${!['salary','minors'].includes(tab)?'active':''}" href="#player/${p.id}" ${!['salary','minors'].includes(tab)?'aria-current="page"':''}>MLB 기록</a><a href="#player/${p.id}/minors" class="tab ${tab==='minors'?'active':''}" ${tab==='minors'?'aria-current="page"':''}>마이너리그</a><a class="tab ${tab==='salary'?'active':''}" href="#player/${p.id}/salary" ${tab==='salary'?'aria-current="page"':''}>연봉·계약</a></div>${tab==='salary'?window.PayUI.profileSalary(p):tab==='minors'?dir.farmTables(p):table}<div class="source-links">${external(s.bref,'Baseball-Reference 선수 원장')}${external(s.source,'MLB 공식 기록')}<a href="#sources">수록 기준</a></div></div>`;
    main.querySelector('.open-art')?.addEventListener('click',()=>{
      const dialog=document.createElement('dialog');
      dialog.className='zoom';
      dialog.innerHTML='<img src="'+dir.uri(p)+'" alt="'+p.name+'"><div><b>'+p.name+' · '+dir.art(p).club+' #'+dir.art(p).no+'</b><button type="button">닫기 ×</button></div>';
      dialog.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>dialog.remove());
      document.body.append(dialog);dialog.showModal();
    });
  }
  function sources(){
    const years=players.reduce((a,p)=>a+stats(p).seasons.length,0),annual=players.reduce((a,p)=>a+pay(p).annual.filter(row=>Number.isFinite(row.base)||Number.isFinite(row.rate)).length,0),contracts=players.reduce((a,p)=>a+pay(p).contracts.length,0);
    main.innerHTML=`<div class="shell page">${pageHead('Archive notes','자료와 수록 기준','2026년 12월 17일 기준으로 정리한 헌정 아카이브입니다.')}<div class="prose"><h2>누구를 담았나</h2><p>1994년 박찬호부터 2026년 고우석까지, 한국 야구에서 성장해 MLB 정규시즌 경기에 출전한 코리안 메이저리거 ${players.length}명을 담았습니다. 일본 나고야 출생인 이정후와 국내에서 야구를 시작한 백차승도 포함합니다. Baseball-Reference의 출생지별 목록과 수록 범위가 다릅니다.</p><p>${external('https://www.baseball-reference.com/bio/South-Korea_born.shtml','Baseball-Reference 한국 출생 선수 목록')} · ${external('https://www.yna.co.kr/view/AKR20260710017600007','고우석의 역대 30번째 데뷔 보도')}</p><h2>시즌 기록과 WAR</h2><p>${years}개 선수·시즌의 경기 기록은 MLB 정규시즌 최종 성적입니다. 포스트시즌은 선수별 대표 장면에서 별도로 다룹니다. 한 시즌에 여러 구단에서 뛴 경우 성적을 한 줄로 합쳤습니다. 경기 날짜는 현지 기준입니다.</p><p>통산 bWAR는 Baseball-Reference가 계산한 대체선수 대비 승리 기여도입니다. 값이 클수록 대체 수준의 선수보다 팀 승리에 더 많이 기여했다는 뜻입니다. 선수 페이지마다 MLB와 Baseball-Reference 원장을 연결했습니다.</p><p>${external('https://www.baseball-reference.com/about/war_explained.shtml','Baseball-Reference WAR 해설')} · ${external('https://www.mlb.com/stats','MLB 공식 기록')}</p><h2>마이너리그</h2><p>MLB 구단 산하 정규시즌에 한 경기 이상 출전한 ${dir.verified().length}명 중 ${dir.only().length}명은 MLB 정규시즌에 출전하지 않았습니다. 한국에서 야구를 배운 이력을 기준으로 삼았습니다. 계약만 맺었거나 시범경기·교육리그에만 나선 경우는 제외했습니다. 초기 자료가 불완전한 경우 선수별로 확인 범위를 적었습니다. 전체 도전자 수는 더 많을 수 있습니다.</p><p>MLB 공식 통계는 정규시즌만 골라 팀별로 나누고 합계 행을 제외했습니다. 선수 식별은 Chadwick의 Register 대조표를 활용했습니다. 주 종목의 팀별 494행 중 486행은 검색 색인에서 확인한 Baseball-Reference Register의 수치와 대조했습니다. 8행은 구단 자료·StatsCrew·Baseball America로 보완했습니다. 보조 투구 10행은 공식 통계 위주입니다. 수치가 다르면 각주에 차이를 적었습니다. 마이너리그 배정 이력과 공식 출전은 구분했습니다.</p><p><a href="#minors">마이너 출전 명단·출처</a></p><details><summary>출전·자격을 따로 검토한 사례</summary><ul>${(window.MINORS_REVIEW||[]).map(x=>`<li>${external(x.source,x.name)} · ${h(x.note)}</li>`).join("")}</ul></details><h2>연봉과 계약</h2><p>계약상 기본급 또는 MLB 등록 시 풀시즌 환산액을 확인한 ${annual}개 시즌과 주요 계약 ${contracts}건을 담았습니다. 장부만 확인된 시즌과 출처 간 이견도 표에 남겼습니다. <a href="#salary/review">당초 미확인 32건</a> 중 ${players.flatMap(p=>pay(p).annual).filter(r=>r.review&&(r.base!=null||r.rate!=null)).length}건에서 기본급이나 MLB 연간액을 확인했습니다. 1차 검증 뒤의 <a href="#salary/followup">22건 추가 조사</a>에서 당시 제시액과 등록 요율, 구단 장부 조정액을 구분했습니다. <a href="#salary/trace">세 번째 조사 17건</a>에서는 연감의 급여 정의, 보관본과 원장 간 중복을 확인했습니다. 근거가 부족한 금액은 미확인으로 표시했습니다. 월별·일별 실제 지급액은 추정하지 않았습니다.</p><p>Baseball-Reference의 Salaries 표에서 박찬호·조진호·김병현·추신수의 38행을 대조했습니다. 이상훈은 해당 표를 찾지 못했습니다. 원문 접근이 제한된 선수는 B-R 리그별 공유표와 구단 기록도 대조했습니다. 김하성의 2021년, 서재응과 최희섭의 일부 시즌에서는 공개된 개인 행으로 연봉을 확인하지 못했습니다. 각 행에는 확인한 구단 발표와 당시 보도, 공개 원장을 연결했습니다. 2020년은 162경기 기준액과 단축 시즌 조정액을 나란히 표기했습니다.</p><p><a href="#salary/audit">정정 전후 비교표</a> · <a href="#salary/contracts">계약 총액</a></p><h2 id="verification">기록 검증과 정정</h2>
      <p>2026년 12월 17일 기준 MLB 30명의 정규시즌 기록 127개와 통산 기록 30개를 MLB 공식 기록과 대조했습니다. 시즌 도중 이적한 17건은 구단별 값을 다시 더해 합계와 비교했습니다. 나머지 연봉 11건은 부상이나 마이너 배정 등으로 그해 MLB 정규시즌 출전 기록이 없는 경우입니다.</p>
      <p>마이너 기록 504행 중 498행은 MLB 공식 기록과 대조했습니다. 초기 6행은 <a href="https://www.statscrew.com/minorbaseball/stats/p-940ecdc9" target="_blank" rel="noopener noreferrer">이원국의 StatsCrew 기록</a>과 <a href="https://www.thebaseballcube.com/content/player/140018/" target="_blank" rel="noopener noreferrer">박철순의 The Baseball Cube 기록</a>을 참고했습니다. 박철순의 스톡턴 소속 시기 레벨은 자료마다 분류가 달라 기존 Register 표기를 유지했습니다.</p>
      <p>최지만의 2020년 7월 26일 첫 우타석 삼진을 4회에서 3회말로 바로잡았습니다. <a href="https://www.mlb.com/gameday/630968/final/playbyplay" target="_blank" rel="noopener noreferrer">MLB 타석별 기록</a> · 양현종의 2021년 텍사스 등번호는 스프링캠프에서 68번, 정규시즌에서 36번이었습니다. 헌정화 설명에는 정규시즌 번호를 적었습니다. <a href="https://www.yna.co.kr/view/AKR20210427013551007" target="_blank" rel="noopener noreferrer">연합뉴스 등번호 보도</a></p>
      <h2>방문 수 집계</h2><p>한국 시간 자정부터 같은 브라우저는 하루에 한 번 셉니다. 누적 방문은 집계를 시작한 날부터 매일의 방문 수를 더한 값입니다. 브라우저 저장소에는 그날의 임의 식별값을 두며 다음 날 방문하면 새 값으로 바꿉니다. 중복 확인용 서버 기록은 하루가 끝나면 지웁니다. 저장소를 차단한 브라우저는 집계에서 빠지며, 저장소를 지우거나 다른 기기를 쓰면 별도로 집계될 수 있습니다.</p><h2>헌정 일러스트</h2><p>선수 사진과 유니폼 자료를 참고해 AI로 만든 판화풍 헌정화입니다. 표정과 자세, 배경은 장면을 해석한 묘사입니다. 그림에 등번호가 보이지 않는 경우에도 기준 시즌의 등번호를 함께 적었습니다.</p><p><a href="#sheet">30인 검수 시트와 개별 자료</a></p></div></div>`;
  }
  const entryTitle=document.title;
  function render(){
    const bits=(location.hash.slice(1)||document.body.dataset.start||'home').split('/');
    if(bits[0]==='main'){main.focus();return}
    const requested=bits[0]||'home';const route=requested==='player'||Object.hasOwn(pageNames,requested)?requested:'home';
    let title=pageNames[route];const prev=main.dataset.route;
    if(route==='home')home();
    if(route==='players')dir.browse(bits[1]);
    if(route==='sheet')dir.sheet();
    if(route==='minors')dir.register();
    if(route==='records')window.ArchiveLedger.recordsPage();
    if(route==='salary'){window.PayUI.page(bits[1],bits[2],bits[3]);if(bits[1]==='audit')title='연봉 정정 전후 비교표';if(bits[1]==='review')title='미확인 연봉 재검증';if(bits[1]==='followup')title='연봉 22건 추가 조사';if(bits[1]==='trace')title='연봉 17건 원출처 추적'}
    if(route==='history'){historyPage(bits[1],bits[2]);const current=players.find(p=>String(p.id)===bits[1]);if(current)title=current.name+' · 역사 연표'}
    if(route==='sources')sources();
    if(route==='player'){const p=allPlayers.find(p=>String(p.id)===bits[1]);if(p){if(p.only)dir.farmProfile(p);else profile(p,bits[2]);title=p.name}else{dir.browse();title=pageNames.players}}
    document.title=!location.hash||(!document.body.dataset.start&&route==='home')?entryTitle:`${title} | 빅리그 아카이브`;
    document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===(['player','minors','sheet'].includes(route)?'players':route))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    main.querySelectorAll('.tabs a.active').forEach(a=>a.setAttribute('aria-current','page'));
    if(prev==='history'&&route==='history'){
      const active=document.activeElement;
      const nextFocus=active===document.body&&main.dataset.player!==(bits[1]||'')?'#time-player':'.time-toolbar .active';
      main.querySelector(nextFocus)?.focus({preventScroll:true});
    }
    main.dataset.route=route;
    const note=document.querySelector('.source-note');
    if(note) note.hidden=bits.join('/')!==(document.body.dataset.start||'home');
    if(route==='history'&&prev==='history'&&window.scrollY<main.querySelector('.time-toolbar').offsetTop)return;
    if(route==='player'&&prev==='player'&&main.dataset.player===bits[1])main.querySelector('.tabs')?.scrollIntoView({block:'start'});else window.scrollTo({top:0,behavior:'instant'});
    main.dataset.player=bits[1]||'';
  }
  const dlg=document.getElementById('search-dialog'),query=document.getElementById('global-query'),found=document.getElementById('found');
  function showMatches(){const m=allPlayers.filter(p=>searchMatches(p,query.value));found.innerHTML=m.length?m.map(p=>`<a href="#player/${p.id}"><span><b>${h(p.name)}</b> <small>${h(p.en)}</small></span><small>${p.only?'MiLB':'MLB'} · ${p.debut.slice(0,4)} · ${h(p.position)}</small></a>`).join(''):'<p class="empty">검색 결과가 없습니다.</p>'}
  document.getElementById('search-open').addEventListener('click',()=>{query.value='';showMatches();dlg.showModal();query.focus()});
  document.getElementById('search-close').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
  found.addEventListener('click',e=>{if(e.target.closest('a'))dlg.close()});
  query.addEventListener('input',showMatches);
  document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
  document.addEventListener('keydown',e=>{
    if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.target.matches('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]'))return;
    e.preventDefault();document.getElementById('search-open').click();
  });
  window.addEventListener('hashchange',render);render();
})();


