// Player IDs match the archive roster. Heights in cm, birth dates in YYYY-MM-DD.
(function () {
  'use strict';
  const players = {
    "120221": {"name":"박찬호","dob":"1973-06-30","cm":188,"hs":"공주고","college":"한양대 (명예졸업)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=62761"],["경향신문","https://www.khan.co.kr/article/200010251919531"]]},
    "135380": {"name":"조진호","dob":"1975-08-16","cm":191,"hs":"전주고","college":"원광대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=73830"],["매일신문","https://www.imaeil.com/page/view/1998070414011236447"]]},
    "150242": {"name":"서재응","dob":"1977-05-24","cm":183,"hs":"광주제일고","college":"인하대 (중퇴)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=78640"],["동아일보","https://www.donga.com/news/amp/all/20160129/76195449/4"]]},
    "218294": {"name":"김병현","dob":"1979-01-19","cm":175,"hs":"광주제일고","college":"성균관대 (중퇴)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=62349"],["중앙일보","https://www.joongang.co.kr/article/22683586"]]},
    "275931": {"name":"이상훈","dob":"1971-03-11","cm":185,"hs":"서울고","college":"고려대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93147"]]},
    "279615": {"name":"김선우","dob":"1977-09-04","cm":188,"hs":"휘문고","college":"고려대 (명예졸업)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=78232"],["네이트 뉴스","https://news.nate.com/view/20040818n14128?mid=n0000"],["이투데이","https://www.etoday.co.kr/news/view/2376936"]]},
    "400292": {"name":"최희섭","dob":"1979-03-16","cm":193,"hs":"광주제일고","college":"고려대 (명예졸업)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=77623"],["조선일보","https://www.chosun.com/site/data/html_dir/2004/12/01/2004120170233.html"]]},
    "407794": {"name":"봉중근","dob":"1980-07-15","cm":191,"hs":"신일고","college":"성균관대 (입단 후)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=77147"],["조선일보","https://www.chosun.com/site/data/html_dir/2009/09/10/2009091001366.html"],["동아일보","https://www.donga.com/news/amp/all/20091219/24925206/1"]]},
    "424705": {"name":"송승준","dob":"1980-06-29","cm":185,"hs":"경남고","college":"퍼시픽대 (KBO 기록)","note":"KBO 출신교에 퍼시픽대가 함께 표기돼 있습니다. 정확한 재학 시점은 확인되지 않았습니다.","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=77591"]]},
    "425783": {"name":"추신수","dob":"1982-07-13","cm":180,"hs":"부산고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=51817"],["매일경제","https://www.mk.co.kr/news/all/2360829"]]},
    "425839": {"name":"안동규","dob":"1980-07-01","cm":188,"hs":"부천고","college":"원광대","sources":[["OSEN","https://www.osen.co.kr/article/G0805290093"]]},
    "430657": {"name":"백차승","dob":"1980-05-29","cm":193,"hs":"부산고","college":"프로 직행","sources":[["스포츠동아","https://sports.donga.com/sports/article/all/20111122/42075088/3"],["국제신문","https://www.kookje.co.kr/news2011/asp/newsbody.asp?code=0600&key=20111115.22025212746"]]},
    "435082": {"name":"구대성","dob":"1969-08-02","cm":185,"hs":"대전고","college":"한양대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=93715"]]},
    "446011": {"name":"이승학","dob":"1979-06-02","cm":193,"hs":"부산공고","college":"단국대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=77257"]]},
    "454435": {"name":"정진","dob":"1979-08-06","cm":178,"hs":"순천효천고","college":"동의대","sources":[["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=87"]]},
    "462612": {"name":"최경환","dob":"1972-05-12","cm":185,"hs":"성남고","college":"경희대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=70117"]]},
    "462753": {"name":"김재영","dob":"1979-06-11","cm":191,"hs":"중앙고","college":"대불대 (입단 후)","note":"보스턴 산하 팀에서 뛴 뒤 2000년 대불대에 입학했습니다.","sources":[["주간동아","https://weekly.donga.com/sports/article/all/11/64135/1"],["KBO 클린베이스볼","https://cleankbo.com/bbs/board.php?bo_table=news&wr_id=4103"]]},
    "462766": {"name":"고호봉","dob":"1975-06-04","cm":188,"hs":"부천고","college":"원광대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=98353"]]},
    "462767": {"name":"문창환","dob":"1975-07-09","cm":191,"hs":"인천고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=94338"]]},
    "463511": {"name":"서정민","dob":"1974-06-08","cm":191,"hs":"경남고","college":"프로 직행","sources":[["중앙일보","https://www.joongang.co.kr/article/2704075"],["Baseball-Reference","https://www.baseball-reference.com/bullpen/Jung-min_Seo"]]},
    "463944": {"name":"최창양","dob":"1973-06-03","cm":188,"hs":"마산고","college":"중앙대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=96470"]]},
    "467610": {"name":"오철희","dob":"1981-05-17","cm":191,"hs":"광주진흥고","college":"프로 직행","sources":[["스포티비뉴스","https://www.spotvnews.co.kr/news/articleView.html?idxno=363437"]]},
    "467685": {"name":"유선우","dob":"1979-11-21","cm":188,"hs":"성남고","college":"프로 직행","sources":[["야구나라","https://www.yagoonara.com/players/6526"],["예스24 작가 소개","https://www.yes24.com/product/author/546020"]]},
    "468999": {"name":"권윤민","dob":"1979-01-22","cm":188,"hs":"동산고","college":"인하대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Daily.aspx?playerId=77632"]]},
    "470406": {"name":"김일엽","dob":"1980-02-15","cm":191,"hs":"경북고","college":"단국대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=78543"]]},
    "471627": {"name":"서재환","dob":"1975-11-24","cm":178,"hs":"광주제일고","college":"인하대","sources":[["중앙일보","https://www.joongang.co.kr/article/2704075"],["조선일보","https://www.chosun.com/site/data/html_dir/1997/11/03/1997110370397.html"]]},
    "471780": {"name":"엄종수","dob":"1973-07-09","cm":183,"hs":"경기고","college":"홍익대","sources":[["한국일보","https://company.hankookilbo.com/resource/pdf/sub2_2_2015_43_1.pdf#page=2"],["뉴시스","https://www.newsis.com/view/NISX20220705_0001931173"]]},
    "472323": {"name":"정석","dob":"1973-07-01","cm":188,"hs":"성남고","college":"동국대","sources":[["삼성 라이온즈","https://www.samsunglions.com/stat/stat_6_3.asp"]]},
    "472437": {"name":"정영진","dob":"1978-02-07","cm":188,"hs":"광주진흥고","college":"인하대","sources":[["광양신문","https://gynet.co.kr/news/articleView.html?idxno=26259"]]},
    "472490": {"name":"류제국","dob":"1983-05-30","cm":191,"hs":"덕수정보고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=63111"],["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=87"],["MLB.com","https://www.mlb.com/player/jae-kuk-ryu-472490"]]},
    "492827": {"name":"최향남","dob":"1971-03-28","cm":188,"hs":"영흥고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=90687"]]},
    "493193": {"name":"이대호","dob":"1982-06-21","cm":193,"hs":"경남고","college":"영남사이버대 (입단 후)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=71564"],["KBO 선수 기록 2","https://www.koreabaseball.com/record/Player/HitterDetail/SeasonReg.aspx?playerId=71564"]]},
    "493200": {"name":"오승환","dob":"1982-07-15","cm":178,"hs":"경기고","college":"단국대","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=75421"]]},
    "493649": {"name":"윤석민","dob":"1986-07-24","cm":183,"hs":"야탑고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/PitcherDetail/Total.aspx?playerId=75620"]]},
    "502439": {"name":"강경덕","dob":"1988-02-06","cm":188,"hs":"파크뷰고","college":"채터후치밸리 커뮤니티칼리지","sources":[["MiLB","https://www.milb.com/player/kd-kang-502439"],["MiLB 2","https://www.milb.com/news/gcs-9866450"]]},
    "505829": {"name":"정영일","dob":"1988-11-16","cm":188,"hs":"광주진흥고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/PitcherDetail/Basic.aspx?playerId=62056"],["경향신문","https://www.khan.co.kr/article/200607071812231"]]},
    "521659": {"name":"남윤성","dob":"1987-08-04","cm":188,"hs":"신일고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67840"],["일간스포츠","https://isplus.com/article/view/isp201608250029"]]},
    "523868": {"name":"이시몬","dob":"1983-07-14","cm":188,"hs":"인천고","college":"인하대","sources":[["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=87"],["조이뉴스24","https://www.joynews24.com/view/253337"]]},
    "527033": {"name":"최형록","dob":"1989-08-23","cm":180,"hs":"군산상고","college":"프로 직행","sources":[["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=88"],["조이뉴스24","https://www.joynews24.com/view/276246"]]},
    "527034": {"name":"최현욱","dob":"1989-12-04","cm":183,"hs":"군산상고","college":"프로 직행","note":"MLB에는 1989년 12월 4일생으로, 2009년 KBO 연감에는 1989년 1월 24일생으로 기재돼 있습니다.","sources":[["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=88"],["조이뉴스24","https://www.joynews24.com/view/276246"]]},
    "527041": {"name":"장재형","dob":"1986-10-16","cm":180,"hs":"서울고","college":"군 복무 후 입단","note":"서울고를 졸업하고 군 복무를 마친 뒤 미네소타와 계약했습니다. 입단 전 대학 이력은 확인되지 않았습니다.","sources":[["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=88"],["조이뉴스24","https://www.joynews24.com/view/276252"]]},
    "534648": {"name":"이대은","dob":"1989-03-23","cm":188,"hs":"신일고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=67008"],["연합뉴스","https://www.yna.co.kr/amp/view/AKR20141225043951007"]]},
    "546802": {"name":"성민규","dob":"1982-07-08","cm":175,"hs":"대구상고","college":"홍익대 → 아이오와 웨슬리언대 → 네브래스카대 오마하","sources":[["조선일보","https://www.chosun.com/site/data/html_dir/2006/08/20/2006082070091.html"],["오마하 대학 야구부","https://omahamavs.com/sports/baseball/roster/min-sung/5121"]]},
    "547755": {"name":"장필준","dob":"1988-04-08","cm":191,"hs":"북일고","college":"고교 졸업 후 상무","note":"북일고 졸업 후 상무를 거쳐 미국에 진출했습니다.","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77927"],["KBO 뉴스","https://www.koreabaseball.com/MediaNews/News/KboPhoto/View.aspx?bdSe=470063"]]},
    "547939": {"name":"임창용","dob":"1976-06-04","cm":180,"hs":"광주진흥고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=95657"]]},
    "547942": {"name":"김광현","dob":"1988-07-22","cm":188,"hs":"안산공고","college":"프로 직행","note":"프로 입단 후 건국대 합격 소식은 확인됐지만, 실제 재학 여부는 확인되지 않았습니다.","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=77829&teamId=SK"],["뉴스와이어","https://www.newswire.co.kr/newsRead.php?no=438845"]]},
    "547943": {"name":"류현진","dob":"1987-03-25","cm":191,"hs":"동산고","college":"대전대 (입단 후)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=76715"],["연합뉴스","https://www.yna.co.kr/view/AKR20121210147100063"]]},
    "547957": {"name":"김현수","dob":"1988-01-12","cm":188,"hs":"신일고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/player/hitterdetail/Basic.aspx?playerId=76290"],["일간스포츠","https://isplus.com/article/view/isp202201170001"]]},
    "554253": {"name":"이지모","dob":"1986-10-30","cm":185,"hs":"부산고","college":"영남사이버대 (KBO 기록)","note":"부산고를 졸업하고 롯데에 입단했습니다. KBO에 기재된 영남사이버대 재학 시점은 확인되지 않았습니다.","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Situation.aspx?playerId=62522"],["아주경제","https://www.ajunews.com/view/20111109000359"]]},
    "573348": {"name":"정수민","dob":"1990-04-01","cm":188,"hs":"부산고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=66960"],["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=87"]]},
    "573349": {"name":"이학주","dob":"1990-11-04","cm":188,"hs":"충암고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/HitterDetail/Basic.aspx?playerId=69453"],["연합뉴스","https://www.yna.co.kr/view/AKR20140114050300007"]]},
    "573350": {"name":"하재훈","dob":"1990-10-29","cm":185,"hs":"마산용마고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/PitcherDetail/Total.aspx?playerId=69813"],["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=87"]]},
    "573590": {"name":"안태경","dob":"1990-05-25","cm":191,"hs":"부산고","college":"프로 직행","note":"MLB에는 1990년 5월 25일생으로, KBO에는 1990년 5월 27일생으로 기재돼 있습니다.","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=65591"],["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=87"]]},
    "573618": {"name":"김재윤","dob":"1990-09-16","cm":185,"hs":"휘문고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/PitcherDetail/Total.aspx?playerId=65062"],["연합뉴스","https://www.yna.co.kr/amp/view/AKR20220726151200007"]]},
    "573626": {"name":"강인균","dob":"1989-04-21","cm":185,"hs":"배명고","college":"프로 직행","sources":[["KBO 연감","https://lgcxydabfbch3774324.cdn.ntruss.com/KBO_FILE/ebook/pdf/2009offica.pdf#page=88"],["네이트 스포츠","https://sports.news.nate.com/view/20090822n02387"]]},
    "578268": {"name":"남태혁","dob":"1991-03-13","cm":183,"hs":"제물포고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66052"],["연합뉴스","https://www.yna.co.kr/view/AKR20150824115400007"]]},
    "578628": {"name":"문찬종","dob":"1991-03-23","cm":183,"hs":"충암고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=50365"],["미주중앙일보","https://www.koreadaily.com/article/891166"]]},
    "586512": {"name":"김선기","dob":"1991-09-01","cm":188,"hs":"세광고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/PitcherDetail/Basic.aspx?playerId=66018"],["연합뉴스","https://www.yna.co.kr/view/AKR20190731170400007"]]},
    "594995": {"name":"에릭 심","dob":"1989-01-03","cm":188,"hs":"로버트 베이트먼고(캐나다)","college":"콜비 커뮤니티 칼리지 → 사우스플로리다대","sources":[["샌프란시스코 구단 연감","https://library.sfo2.cdn.digitaloceanspaces.com/publications/baseball/yearbooks/BSFGIMG-2015-san-francisco-giants-media-guide.pdf#page=495"]]},
    "595776": {"name":"나경민","dob":"1991-12-12","cm":178,"hs":"덕수고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=66508"],["미주중앙일보","https://www.koreadaily.com/article/891166"]]},
    "596847": {"name":"최지만","dob":"1991-05-19","cm":183,"hs":"동산고","college":"프로 직행","sources":[["동산고","https://dongsan.woorischool.kr/Graduate/Index/100012?endYear=2010&startYear=2001"],["스타뉴스","https://www.starnewskorea.com/sports/2026/08/30/2026082715550593109"]]},
    "596860": {"name":"신진호","dob":"1991-10-20","cm":188,"hs":"화순고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Total.aspx?playerId=67944"],["연합뉴스","https://www.yna.co.kr/view/AKR20170124176000007"]]},
    "596876": {"name":"김동엽","dob":"1990-07-24","cm":193,"hs":"북일고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=66838"],["연합뉴스","https://www.yna.co.kr/view/AKR20170419034800007"]]},
    "602514": {"name":"김성민","dob":"1993-05-12","cm":188,"hs":"야탑고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Futures/Player/HitterDetail.aspx?playerId=69860"],["동아일보","https://www.donga.com/news/List/article/all/20110311/35491357/4"]]},
    "606285": {"name":"김진영","dob":"1992-04-16","cm":185,"hs":"덕수고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/PitcherDetail/Total.aspx?playerId=67737"],["연합뉴스","https://www.yna.co.kr/view/AKR20220127135300007"]]},
    "628356": {"name":"강정호","dob":"1987-04-05","cm":183,"hs":"광주제일고","college":"남부대 (입단 후)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76325"],["KBO 선수 기록 2","https://www.koreabaseball.com/record/player/hitterdetail/Basic.aspx?playerId=76325"]]},
    "650376": {"name":"윤정현","dob":"1993-05-17","cm":188,"hs":"세광고","college":"동국대 (중퇴)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=69399"],["스포츠조선","https://www.sportschosun.com/baseball/2018-09-10/201809100100081010006320"]]},
    "656098": {"name":"손호영","dob":"1994-08-23","cm":180,"hs":"충훈고","college":"홍익대 (중퇴)","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=50150"],["스타뉴스","https://www.starnewskorea.com/sports/2019/08/26/2019082613161023142"]]},
    "660365": {"name":"양현종","dob":"1988-03-01","cm":183,"hs":"광주동성고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/player/pitcherdetail/Basic.aspx?playerId=77637"]]},
    "660829": {"name":"박효준","dob":"1996-04-07","cm":183,"hs":"야탑고","college":"프로 직행","sources":[["조선일보","https://www.chosun.com/site/data/html_dir/2015/11/23/2015112300073.html"],["뉴스토마토","https://newstomato.com/ReadNews.aspx?no=481067"]]},
    "666247": {"name":"권광민","dob":"1997-12-12","cm":188,"hs":"장충고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=52769"],["스포츠서울","https://www.sportsseoul.com/news/read/256942"]]},
    "666560": {"name":"박병호","dob":"1986-07-10","cm":185,"hs":"성남고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=75125"]]},
    "666561": {"name":"황재균","dob":"1987-07-28","cm":183,"hs":"경기고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=76313"]]},
    "673490": {"name":"김하성","dob":"1995-10-17","cm":178,"hs":"야탑고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/player/hitterdetail/Basic.aspx?playerId=64300"]]},
    "678225": {"name":"배지환","dob":"1999-07-26","cm":180,"hs":"경북고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20221019088900007"],["파이낸셜뉴스","https://www.fnnews.com/news/202210191422031097"]]},
    "683412": {"name":"진우영","dob":"2001-02-05","cm":188,"hs":"글로벌선진학교(문경)","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Total.aspx?playerId=54148"],["매일경제","https://www.mk.co.kr/news/sports/10811005"],["일간스포츠","https://isplus.com/article/view/isp201808270066"]]},
    "683425": {"name":"최현일","dob":"2000-05-27","cm":188,"hs":"서울고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20211002023200007"]]},
    "699701": {"name":"이지태","dob":"2001-01-12","cm":188,"hs":"서울고 → 포항제철고","college":"독립야구단 입단","note":"포항제철고를 졸업한 뒤 독립야구단을 거쳐 미국에 진출했습니다.","sources":[["스포티비뉴스","https://www.spotvnews.co.kr/news/articleView.html?idxno=404575"],["SSG 랜더스","https://www.ssglanders.com/players/805"],["스포티비뉴스 2","https://www.spotvnews.co.kr/news/articleView.html?idxno=463698"]]},
    "703813": {"name":"신우열","dob":"2001-12-30","cm":183,"hs":"배재고","college":"마이애미 데이드 칼리지","sources":[["스포티비뉴스","https://www.spotvnews.co.kr/news/articleView.html?idxno=620291"]]},
    "800231": {"name":"조원빈","dob":"2003-08-20","cm":185,"hs":"서울컨벤션고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20220116009000007"]]},
    "805870": {"name":"엄형찬","dob":"2004-04-24","cm":180,"hs":"경기상고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20220705014800007"]]},
    "806739": {"name":"제이든 김","dob":"2006-08-02","cm":180,"hs":"매리비농 칼리지(호주)","college":"고교 재학 중 계약","note":"호주 매리비농 칼리지는 중등교육기관입니다. 재학 중 피츠버그와 계약했습니다.","sources":[["매리비농 스포츠 아카데미","https://sportsacademy.maribsc.vic.edu.au/news-and-media/2024/2/6/jayden-kim-becomes-a-pirate"],["빅토리아 학교스포츠","https://www.ssv.vic.edu.au/Documents/2022VictorianSchoolSportsAwardsProgram.pdf#page=10"]]},
    "807149": {"name":"심준석","dob":"2004-04-09","cm":193,"hs":"덕수고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20230116001052007"]]},
    "808970": {"name":"고우석","dob":"1998-08-06","cm":180,"hs":"충암고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=67119"]]},
    "808975": {"name":"김혜성","dob":"1999-01-27","cm":178,"hs":"동산고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/HitterDetail/Basic.aspx?playerId=67304"]]},
    "808982": {"name":"이정후","dob":"1998-08-20","cm":183,"hs":"휘문고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/record/Player/HitterDetail/Basic.aspx?playerId=67341"]]},
    "815325": {"name":"최병용","dob":"2002-04-30","cm":191,"hs":"신일고","college":"뉴멕시코군사학교(전문대)","sources":[["스포티비뉴스","https://www.spotvnews.co.kr/news/articleView.html?idxno=651064"],["뉴스핌","https://www.newspim.com/news/view/20260901001173"]]},
    "815696": {"name":"이찬솔","dob":"2005-07-24","cm":185,"hs":"서울고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20231124137500007"]]},
    "815794": {"name":"장현석","dob":"2004-03-14","cm":191,"hs":"마산용마고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20230809068700007"]]},
    "823550": {"name":"송성문","dob":"1996-08-29","cm":183,"hs":"장충고","college":"프로 직행","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Hitter.aspx?playerId=65357"]]},
    "829748": {"name":"이현승","dob":"2008-02-14","cm":185,"hs":"미진학 · 검정고시","college":"미진학","sources":[["스포츠춘추","https://www.spochoo.com/news/articleView.html?idxno=119467"],["스포츠경향","https://sports.khan.co.kr/article/202501270609003"],["스포츠동아","https://sports.donga.com/sports/article/all/20250117/130882469/1"]]},
    "834605": {"name":"김성준","dob":"2007-05-01","cm":183,"hs":"광주제일고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/view/AKR20250519009751007"]]},
    "836688": {"name":"문서준","dob":"2007-05-13","cm":193,"hs":"장충고","college":"프로 직행","sources":[["연합뉴스","https://www.yna.co.kr/amp/view/AKR20250925027500007"]]},
    "lee1968": {"name":"이원국","dob":"1949-05-10","cm":183,"hs":"중앙고","college":"고려대 (KBO 기록)","note":"생년월일은 KBO 등록 기준입니다. 미국 StatsCrew는 1948년 5월 10일생, 키 6피트로 기록했습니다. 중앙고 재학 중 일본 프로팀에 발탁됐으며 KBO에 기재된 고려대 재학 시점은 확인되지 않았습니다.","sources":[["일간스포츠","https://isplus.com/article/view/isp201605040009"],["KBO 선수 기록","https://www.koreabaseball.com/Record/Retire/Pitcher.aspx?playerId=83324"],["StatsCrew","https://www.statscrew.com/minorbaseball/stats/p-940ecdc9"],["중앙교우회","https://www.gyewoo.org/bbs/board.php?bo_table=site_004&page=22&wr_id=1258"]]},
    "pak1980": {"name":"박철순","dob":"1956-03-12","cm":182,"hs":"배명고","college":"연세대","note":"생년월일과 학교는 KBO, 키는 매일경제의 선수 회고 기사를 따랐습니다. 미국 The Baseball Cube에는 6피트(약 183cm)로 기록돼 있습니다.","sources":[["KBO 선수 기록","https://www.koreabaseball.com/Record/Player/PitcherDetail/Basic.aspx?playerId=82234"],["매일경제","https://www.mk.co.kr/news/contributors/9325960"],["The Baseball Cube","https://www.thebaseballcube.com/content/player/140018/"]]}
  };

  const korea = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
  });

  // Compare the calendar date, not elapsed milliseconds or a stored age.
  function age(dob, today) {
    return Number(today.slice(0,4)) - Number(dob.slice(0,4)) - Number(today.slice(5) < dob.slice(5));
  }

  function sources(id, row, external) {
    const mlb = /^\d+$/.test(id);
    const links = mlb ? [external('https://statsapi.mlb.com/api/v1/people/' + id + '?hydrate=education', 'MLB 등록 정보')] : [];
    for (const [label, url] of row.sources) links.push(external(url, label));
    return links.join(' ');
  }

  window.playerBio = function (player) {
    const {h, external} = window.ArchiveUI;
    const id = String(player.id);
    const row = players[id];
    if (!row || row.name !== player.name) return '';
    const {dob, cm, hs, college, note} = row;
    const years = age(dob, korea.format(new Date()));
    const facts = [['나이', '만 ' + years + '세'], ['키', cm + 'cm'], ['고교', hs], ['대학', college]];
    const basis = /^\d+$/.test(id) ? ' 생년월일과 키는 MLB 등록 자료를 따랐으며, 키는 cm로 환산해 반올림했습니다.' : '';
    const education = college === '프로 직행'
      ? '‘프로 직행’은 대학을 거치지 않고 입단했다는 뜻입니다. 이후 진학 여부는 별개입니다.'
      : '학교는 재학 이력이며, 학교명만으로 졸업 여부를 알 수는 없습니다.';
    const entry = ([label, value]) => {
      const text = h(value).replace(/\s*(\([^()]+\))$/, ' <small>$1</small>');
      return `<div><dt>${label}</dt><dd>${text}</dd></div>`;
    };
    return `<section class="player-bio" aria-label="선수 기본 정보">
      <dl>${facts.map(entry).join('')}</dl>
      <details>
        <summary><time datetime="${dob}">${dob.replaceAll('-','.')}</time> 출생 · 기준과 출처</summary>
        <p>나이는 한국 시간 기준으로 계산합니다.${basis} ${education}</p>
        ${note ? `<p>${h(note)}</p>` : ''}
        <div class="bio-links">${sources(id, row, external)}</div>
      </details>
    </section>`;
  };
})();
