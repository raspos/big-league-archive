// Snapshot 2026-12-18. id: [name, DOB, height (cm), high school, pre-pro college].
// MLB Stats API people?personIds=...&hydrate=education. Heights rounded from inches.
// School names supplemented from KBO player records, yearbooks and signing reports.
(function(){
  const players = {
    "120221": ["박찬호","1973-06-30",188,"공주고","한양대"],
    "135380": ["조진호","1975-08-16",190,"전주고","원광대"],
    "218294": ["김병현","1979-01-19",175,"광주제일고","성균관대"],
    "275931": ["이상훈","1971-03-11",185,"서울고","고려대"],
    "279615": ["김선우","1977-09-04",188,"휘문고","고려대"],
    "407794": ["봉중근","1980-07-15",190,"신일고"],
    "150242": ["서재응","1977-05-24",183,"광주제일고","인하대"],
    "400292": ["최희섭","1979-03-16",193,"광주제일고","고려대"],
    "430657": ["백차승","1980-05-29",193,"부산고"],
    "435082": ["구대성","1969-08-02",185,"대전고","한양대"],
    "425783": ["추신수","1982-07-13",180,"부산고"],
    "472490": ["류제국","1983-05-30",190,"덕수정보고"],
    "547943": ["류현진","1987-03-25",190,"동산고"],
    "547939": ["임창용","1976-06-04",180,"광주진흥고"],
    "628356": ["강정호","1987-04-05",183,"광주제일고"],
    "493200": ["오승환","1982-07-15",178,"경기고","단국대"],
    "666560": ["박병호","1986-07-10",185,"성남고"],
    "493193": ["이대호","1982-06-21",193,"경남고"],
    "596847": ["최지만","1991-05-19",183,"동산고"],
    "547957": ["김현수","1988-01-12",188,"신일고"],
    "666561": ["황재균","1987-07-28",183,"경기고"],
    "547942": ["김광현","1988-07-22",188,"안산공고"],
    "673490": ["김하성","1995-10-17",178,"야탑고"],
    "660365": ["양현종","1988-03-01",183,"광주동성고"],
    "660829": ["박효준","1996-04-07",183,"야탑고","미진학"],
    "678225": ["배지환","1999-07-26",180,"경북고"],
    "808982": ["이정후","1998-08-20",183,"휘문고"],
    "808975": ["김혜성","1999-01-27",178,"동산고"],
    "823550": ["송성문","1996-08-29",183,"장충고"],
    "808970": ["고우석","1998-08-06",180,"충암고"],
    "lee1968": ["이원국","1949-05-10",183,"중앙고","고려대"],
    "pak1980": ["박철순","1956-03-12",182,"배명고","연세대"],
    "462612": ["최경환","1972-05-12",185,"성남고","경희대"],
    "463944": ["최창양","1973-06-03",188,"마산고","중앙대"],
    "462766": ["고호봉","1975-06-04",188,"부천고","원광대"],
    "462753": ["김재영","1979-06-11",190,"중앙고"],
    "462767": ["문창환","1975-07-09",190,"인천고"],
    "471627": ["서재환","1975-11-24",178,"광주제일고","인하대"],
    "472323": ["정석","1973-07-01",188,"성남고","동국대"],
    "463511": ["서정민","1974-06-08",190,"경남고"],
    "424705": ["송승준","1980-06-29",185,"경남고"],
    "468999": ["권윤민","1979-01-22",188,"동산고","인하대"],
    "467610": ["오철희","1981-05-17",190,"광주진흥고"],
    "472437": ["정영진","1978-02-07",188,"광주진흥고","인하대"],
    "470406": ["김일엽","1980-02-15",190,"경북고","단국대"],
    "425839": ["안동규","1980-07-01",188,"부천고","원광대"],
    "471780": ["엄종수","1973-07-09",183,"경기고","홍익대"],
    "446011": ["이승학","1979-06-02",193,"부산공고","단국대"],
    "467685": ["유선우","1979-11-21",188,"성남고"],
    "454435": ["정진","1979-08-06",178,"순천효천고","동의대"],
    "492827": ["최향남","1971-03-28",188,"영흥고"],
    "502439": ["강경덕","1988-02-06",188,"파크뷰고","채터후치밸리 커뮤니티칼리지"],
    "521659": ["남윤성","1987-08-04",188,"신일고"],
    "523868": ["이시몬","1983-07-14",188,"인천고","인하대"],
    "505829": ["정영일","1988-11-16",188,"광주진흥고"],
    "546802": ["성민규","1982-07-08",175,"대구상고","네브래스카대"],
    "534648": ["이대은","1989-03-23",188,"신일고"],
    "527041": ["장재형","1986-10-16",180,"서울고","미확인"],
    "527034": ["최현욱","1989-12-04",183,"군산상고"],
    "527033": ["최형록","1989-08-23",180,"군산상고"],
    "573626": ["강인균","1989-04-21",185,"배명고"],
    "573618": ["김재윤","1990-09-16",185,"휘문고"],
    "578268": ["남태혁","1991-03-13",183,"제물포고"],
    "573590": ["안태경","1990-05-25",190,"부산고"],
    "554253": ["이지모","1986-10-30",185,"부산고"],
    "573349": ["이학주","1990-11-04",188,"충암고"],
    "547755": ["장필준","1988-04-08",190,"북일고"],
    "573348": ["정수민","1990-04-01",188,"부산고"],
    "573350": ["하재훈","1990-10-29",185,"마산용마고"],
    "586512": ["김선기","1991-09-01",188,"세광고"],
    "595776": ["나경민","1991-12-12",178,"덕수고"],
    "578628": ["문찬종","1991-03-23",183,"충암고"],
    "596860": ["신진호","1991-10-20",188,"화순고"],
    "594995": ["에릭 심","1989-01-03",188,"로버트 베이트먼고","사우스플로리다대"],
    "596876": ["김동엽","1990-07-24",193,"북일고"],
    "606285": ["김진영","1992-04-16",185,"덕수고"],
    "602514": ["김성민","1993-05-12",188,"야탑고"],
    "656098": ["손호영","1994-08-23",180,"충훈고","홍익대"],
    "493649": ["윤석민","1986-07-24",183,"야탑고"],
    "650376": ["윤정현","1993-05-17",188,"세광고","동국대"],
    "666247": ["권광민","1997-12-12",188,"장충고"],
    "683412": ["진우영","2001-02-05",188,"글로벌선진학교"],
    "683425": ["최현일","2000-05-27",188,"서울고"],
    "699701": ["이지태","2001-01-12",188,"포항제철고","미진학"],
    "800231": ["조원빈","2003-08-20",185,"서울컨벤션고"],
    "703813": ["신우열","2001-12-30",183,"배재고","마이애미데이드대"],
    "807149": ["심준석","2004-04-09",193,"덕수고"],
    "805870": ["엄형찬","2004-04-24",180,"경기상고"],
    "815325": ["최병용","2002-04-30",190,"신일고","뉴멕시코군사학교"],
    "815696": ["이찬솔","2005-07-24",185,"서울고"],
    "815794": ["장현석","2004-03-14",190,"마산용마고"],
    "806739": ["제이든 김","2006-08-02",180,"매리비농 칼리지"],
    "834605": ["김성준","2007-05-01",183,"광주제일고"],
    "829748": ["이현승","2008-02-14",185,"미진학","미진학"],
    "836688": ["문서준","2007-05-13",193,"장충고"],
  };
  const schools = {
  "150242": "https://www.koreabaseball.com/record/player/pitcherdetail/Basic.aspx?playerId=78640",
  "218294": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=62349",
  "407794": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77147",
  "435082": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=93715",
  "446011": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77257",
  "472490": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=63111",
  "492827": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=90687",
  "547755": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77927",
  "547942": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77829",
  "547943": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76715",
  "547957": "https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=76290",
  "573348": "https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66960",
  "573350": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=69813",
  "573590": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65591",
  "578628": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50365",
  "660365": "https://www.koreabaseball.com/record/player/pitcherdetail/Basic.aspx?playerId=77637",
  "666247": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=52769",
  "673490": "https://www.koreabaseball.com/record/player/hitterdetail/Basic.aspx?playerId=64300",
  "806739": "https://sportsacademy.maribsc.vic.edu.au/news-and-media/2024/2/6/jayden-kim-becomes-a-pirate",
  "808970": "https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67119",
  "808975": "https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67304",
  "808982": "https://www.koreabaseball.com/record/Player/HitterDetail/Basic.aspx?playerId=67341",
  "823550": "https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=65357"
};
  const dateKST = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
  function age(dob, today) {
    return Number(today.slice(0,4))-Number(dob.slice(0,4))-Number(today.slice(5)<dob.slice(5));
  }
  function refs(id){
    const link=(url,label)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>';
    const kbo='https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=';
    if(id==='lee1968')return '생년월일은 '+link(kbo+'83324','KBO')+' 기준입니다. '+link('https://www.statscrew.com/minorbaseball/stats/p-940ecdc9','StatsCrew')+'는 1948년생으로 기재합니다. 키는 StatsCrew, 대학은 KBO 경력란을 따랐습니다.';
    if(id==='pak1980')return link(kbo+'82234','KBO')+' · '+link('https://www.mk.co.kr/news/contributors/9325960','매일경제 신장 기록');
    return '생년월일과 키는 '+link('https://statsapi.mlb.com/api/v1/people/'+id+'?hydrate=education','MLB 등록 정보')+' 기준입니다. 키는 인치에서 cm로 환산해 반올림했습니다.'+(schools[id]?' '+link(schools[id],String(id)==='806739'?'학교 자료':'KBO 경력'):'');
  }
  window.playerBio=function(p){
    const row=players[p.id];
    if(!row || row[0]!==p.name)return '';
    const [,dob,cm,school,college='기록 없음']=row;
    const years=age(dob,dateKST.format(new Date()));
    const cells=[['나이','만 '+years+'세'],['키',cm+'cm'],['고교',school],['대학',college]];
    return '<section class="player-bio" aria-label="선수 기본 정보"><dl>'+cells.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><details><summary>생년월일 '+dob.replaceAll('-','.')+' · 자료 기준</summary><p>나이는 한국시간 기준입니다. '+refs(p.id)+' 학교는 재학 이력을 포함하며 졸업 여부를 뜻하지 않습니다. 대학은 첫 프로 입단 전 기준입니다. ‘기록 없음’은 공개된 입단 전 이력에 대학이 나오지 않는 경우입니다.</p></details></section>';
  };
})();
