/* 브롤스타즈 대회 송출 – 공용 데이터와 기기 간 연결 */
const SUPABASE_URL = 'https://axelrpxpqogssmcmcvjf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF4ZWxycHhwcW9nc3NtY21jdmpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNDU1MDEsImV4cCI6MjExMjkyMTUwMX0.0B8aALZMSSw07arj748sHId_0jVAQ5VzJPcY_SDK0ow';

const MODES = {
  gemGrab:   {ko:'젬 그랩',  icon:48000000, color:'#a94af7'},
  brawlBall: {ko:'브롤 볼',  icon:48000005, color:'#6e8cf0'},
  heist:     {ko:'하이스트', icon:48000002, color:'#d455c8'},
  bounty:    {ko:'바운티',   icon:48000003, color:'#2ec4ef'},
  hotZone:   {ko:'핫 존',    icon:48000017, color:'#ef4256'},
  knockout:  {ko:'녹아웃',   icon:48000020, color:'#f58a2a'},
};
const MAPS = [
  {id:15000007, mode:'gemGrab',   ko:'암석 광산',     en:'Hard Rock Mine'},
  {id:15000008, mode:'gemGrab',   ko:'수정 오락실',   en:'Crystal Arcade'},
  {id:15000009, mode:'gemGrab',   ko:'독버섯 함정',   en:'Deathcap Trap'},
  {id:15000025, mode:'brawlBall', ko:'트리플 드리블', en:'Triple Dribble'},
  {id:15000026, mode:'brawlBall', ko:'핀홀 필드',     en:'Pinhole Punt'},
  {id:15000143, mode:'brawlBall', ko:'비치볼',        en:'Beach Ball'},
  {id:15000019, mode:'heist',     ko:'안전지대',      en:'Safe Zone'},
  {id:15000018, mode:'heist',     ko:'우당탕 협곡',   en:'Kaboom Canyon'},
  {id:15000053, mode:'heist',     ko:'뜨거운 감자',   en:'Hot Potato'},
  {id:15000088, mode:'bounty',    ko:'햇빛은 쨍쨍',   en:'Dry Season'},
  {id:15000022, mode:'bounty',    ko:'은신처',        en:'Hideout'},
  {id:15000087, mode:'bounty',    ko:'레이어 케이크', en:'Layer Cake'},
  {id:15000300, mode:'hotZone',   ko:'불의 고리',     en:'Ring of Fire'},
  {id:15000292, mode:'hotZone',   ko:'신장개업',      en:'Open Business'},
  {id:15000306, mode:'hotZone',   ko:'곤충 싸움',     en:'Dueling Beetles'},
  {id:15000367, mode:'knockout',  ko:'골드암 협곡',   en:'Goldarm Gulch'},
  {id:15000548, mode:'knockout',  ko:'오픈 필드',     en:'Out in the Open'},
  {id:15000368, mode:'knockout',  ko:'벨스 락',       en:"Belle's Rock"},
];
const BR_RAW = '0 쉘리 Shelly|1 콜트 Colt|2 불 Bull|3 브록 Brock|4 리코 Rico|5 스파이크 Spike|6 발리 Barley|7 제시 Jessie|8 니타 Nita|9 다이너마이크 Dynamike|10 엘 프리모 El Primo|11 모티스 Mortis|12 크로우 Crow|13 포코 Poco|14 보 Bo|15 파이퍼 Piper|16 팸 Pam|17 타라 Tara|18 대릴 Darryl|19 페니 Penny|20 프랭크 Frank|21 진 Gene|22 틱 Tick|23 레온 Leon|24 로사 Rosa|25 칼 Carl|26 비비 Bibi|27 8비트 8-Bit|28 샌디 Sandy|29 비 Bea|30 엠즈 Emz|31 미스터 P Mr. P|32 맥스 Max|34 재키 Jacky|35 게일 Gale|36 나니 Nani|37 스프라우트 Sprout|38 서지 Surge|39 콜레트 Colette|40 앰버 Amber|41 루 Lou|42 바이런 Byron|43 에드거 Edgar|44 러프스 Ruffs|45 스튜 Stu|46 벨 Belle|47 스퀴크 Squeak|48 그롬 Grom|49 버즈 Buzz|50 그리프 Griff|51 애쉬 Ash|52 메그 Meg|53 롤라 Lola|54 팽 Fang|56 이브 Eve|57 자넷 Janet|58 보니 Bonnie|59 오티스 Otis|60 샘 Sam|61 거스 Gus|62 버스터 Buster|63 체스터 Chester|64 그레이 Gray|65 맨디 Mandy|66 R-T R-T|67 윌로우 Willow|68 메이지 Maisie|69 행크 Hank|70 코델리우스 Cordelius|71 더그 Doug|72 펄 Pearl|73 척 Chuck|74 찰리 Charlie|75 미코 Mico|76 키트 Kit|77 래리&로리 Larry & Lawrie|78 멜로디 Melodie|79 안젤로 Angelo|80 드라코 Draco|81 릴리 Lily|82 베리 Berry|83 클랜시 Clancy|84 모 Moe|85 켄지 Kenji|86 셰이드 Shade|87 주주 Juju|89 미플 Meeple|90 올리 Ollie|91 루미 Lumi|92 핑크스 Finx|93 재용 Jae-Yong|94 카제 Kaze|95 알리 Alli|96 트렁크 Trunk|97 미나 Mina|98 지기 Ziggy|99 피어스 Pierce|100 지지 Gigi|101 글로이 Glowy|102 시리우스 Sirius|103 나지아 Najia|104 데미안 Damian|105 스타 노바 Starr Nova|106 볼트 Bolt|107 노리 Nori|108 웬디 Wendy|109 코스모 Cosmo|110 빈스 Vince|111 선더 프로그 Thunder Frogs|112 레이 Rey|113 루비 Ruby';
const KO_FIX = {'엘':'엘 프리모','미스터':'미스터 P','스타':'스타 노바','선더':'선더 프로그'};
const BRAWLERS = BR_RAW.split('|').map(s => {
  const p = s.split(' '); const id = 16000000 + (+p[0]);
  let ko = p[1], rest = p.slice(2);
  if (KO_FIX[ko]) { ko = KO_FIX[ko]; rest = rest.slice(1); }
  return {id, ko, en: rest.join(' ')};
}).sort((a, b) => a.ko.localeCompare(b.ko, 'ko'));
const BR_BY_KO = Object.fromEntries(BRAWLERS.map(b => [b.ko, b]));
const MAP_BY_ID = Object.fromEntries(MAPS.map(m => [m.id, m]));

/* 이미지는 이 저장소의 img 폴더에 들어 있어요(원본: Brawlify CDN, github.com/Brawlify/CDN).
   3D 모델이 없는 신규 브롤러가 있어 픽 화면은 모두 플레이어 아이콘으로 통일했어요.
   학교·공공 네트워크에서 cdn.brawlify.com 접속이 막히는 경우가 있어 같은 주소에서 불러오도록 했어요. */
/* 승리 애니메이션 스프라이트 시트(25fps·높이 400px): id-16000000 → [칸 수, 열 수, 칸 너비, 칸 높이, 재생 ms, 한 번만 재생]
   대부분은 Supercell 팬킷 *_win.gif을 변환했고, 팬킷에 없거나 뒷모습인 13명은 mv.brawlstars.top 모델 뷰어의 Win 애니메이션에서 정면 구간을 땄어요(마지막 값 1: 끝 프레임에서 멈춤). */
const WIN = {0:[37,10,324,400,1480],1:[87,10,459,400,3480],2:[34,10,437,400,1360],3:[20,10,361,400,800],4:[95,10,487,400,3800],5:[25,10,315,400,1000],6:[16,10,182,400,640],7:[28,10,366,400,1120],8:[52,10,354,400,2080],9:[39,10,296,400,1560],10:[83,10,363,400,3320],11:[57,10,280,400,2280],12:[88,10,165,400,3520],13:[22,10,390,400,880],14:[59,10,532,400,2360],15:[78,10,356,400,3120],16:[26,10,368,400,1040],17:[48,10,311,400,1920],18:[25,10,567,400,1000],19:[95,10,289,400,3800],20:[9,9,292,400,360],21:[82,10,349,400,3280],22:[65,10,505,400,2600],23:[56,10,306,400,2240],24:[90,10,282,400,3600],25:[95,10,223,400,3800],26:[95,10,389,400,3800],27:[45,10,363,400,1800],28:[95,10,272,400,3800],29:[16,10,226,400,640],30:[54,10,297,400,2160],31:[76,10,445,400,3040],32:[95,10,306,400,3800],34:[85,10,461,400,3400],35:[95,10,334,400,3800],36:[95,10,408,400,3800],37:[102,10,361,400,4080,1],38:[73,10,344,400,2920],39:[57,10,267,400,2280],40:[95,10,246,400,3800],41:[68,10,214,400,2720],42:[62,10,258,400,2480],43:[91,10,379,400,3640],44:[80,10,338,400,3200,1],45:[73,10,406,400,2920],46:[63,10,359,400,2520],47:[95,10,186,400,3800],48:[76,10,513,400,3040],49:[81,10,389,400,3240],50:[95,10,270,400,3800],51:[95,10,288,400,3800],52:[95,10,284,400,3800],53:[95,10,438,400,3800],54:[95,10,461,400,3800],56:[69,10,297,400,2760],57:[80,10,334,400,3200],58:[74,10,129,400,2960],59:[81,10,373,400,3240],60:[57,10,623,400,2280],61:[95,10,433,400,3800],62:[95,10,404,400,3800],63:[95,10,318,400,3800],64:[95,10,407,400,3800],65:[95,10,400,400,3800],66:[95,10,580,400,3800],67:[95,10,403,400,3800],68:[95,10,400,400,3800],69:[95,10,484,400,3800],70:[95,10,463,400,3800],71:[95,10,344,400,3800],72:[95,10,371,400,3800],73:[95,10,300,400,3800],74:[95,10,435,400,3800],75:[95,10,516,400,3800],76:[95,10,348,400,3800],77:[95,10,296,400,3800],78:[95,10,371,400,3800],79:[95,10,297,400,3800],80:[95,10,412,400,3800],81:[95,10,276,400,3800],82:[95,10,365,400,3800],83:[95,10,662,400,3800],84:[95,10,345,400,3800],85:[95,10,400,400,3800],86:[95,10,369,400,3800],87:[67,10,381,400,2680],89:[95,10,250,400,3800],90:[95,10,400,400,3800],91:[95,10,340,400,3800],92:[95,10,453,400,3800],93:[95,10,390,400,3800],94:[95,10,562,400,3800],95:[95,10,504,400,3800],96:[95,10,824,400,3800],97:[91,10,398,400,3640],98:[95,10,490,400,3800],99:[110,10,414,400,4400,1],100:[95,10,358,400,3800],101:[110,10,361,400,4400,1],102:[102,10,427,400,4080,1],103:[110,10,271,400,4400,1],104:[108,10,414,400,4320,1],105:[92,10,737,400,3680,1],106:[110,10,491,400,4400,1],107:[110,10,415,400,4400,1],108:[110,10,330,400,4400,1],109:[110,10,346,400,4400,1],110:[110,10,581,400,4400,1]};
const NO_MODEL = new Set([111,112,113].map(n => 16000000 + n)); // 3D 모델이 없는 브롤러(대회 전체 밴이라 픽 연출이 나오지 않음)
const IMG = {
  icon: ko => BR_BY_KO[ko] ? `img/b/${BR_BY_KO[ko].id}.webp` : '',
  pick: ko => BR_BY_KO[ko] ? `img/p/${BR_BY_KO[ko].id}.webp` : '',   // 플레이어 아이콘(바깥 검은 테두리를 잘라낸 버전)
  model: ko => { const b = BR_BY_KO[ko]; return b && !NO_MODEL.has(b.id) ? `img/m/${b.id}.webp` : ''; },   // 3D 모델(없으면 '')
  win: ko => { const b = BR_BY_KO[ko], m = b && WIN[b.id - 16000000]; return m ? {src:`img/w/${b.id}.webp`, n:m[0], cols:m[1], w:m[2], h:m[3], dur:m[4], hold:!!m[5]} : null; },
  map: id => MAP_BY_ID[id] ? `img/map/${id}.webp` : '',
  mode: m => MODES[m] ? `img/mode/${MODES[m].icon}.webp` : '',
};

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const cho = s => [...String(s)].map(c => { const k = c.charCodeAt(0) - 0xAC00; return k >= 0 && k < 11172 ? CHO[Math.floor(k / 588)] : c; }).join('');
const normEn = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function matches(item, q) {
  q = String(q || '').replace(/\s/g, ''); if (!q) return true;
  const ko = item.ko.replace(/\s/g, '');
  if (ko.includes(q) || cho(ko).includes(q)) return true;
  const n = normEn(q); return !!n && normEn(item.en).includes(n);
}
function lsGet(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

function newSet() { return {map:null, winner:-1, first:0, bans:[[null,null,null],[null,null,null]], picks:[[null,null,null],[null,null,null]], pp:[[0,1,2],[0,1,2]]}; }
function defaultState() {
  const sets = [newSet(), newSet(), newSet()];
  return {v:2, title:'교내 브롤스타즈 대회', round:'8강 1경기', bestOf:3, scene:'intro',
    teams:[{name:'TEAM A', players:['선수 1','선수 2','선수 3']},{name:'TEAM B', players:['선수 1','선수 2','선수 3']}],
    sets, cur:0, tbans:['선더 프로그','레이','루비'], timer:{on:true, sec:30, slot:null, start:0}};
}
function winsNeeded(bo) { return Math.floor(bo / 2) + 1; }   // 단판 1, 3판 2선, 5판 3선, 7판 4선
function matchWinner(s) { const [a, b] = seriesScore(s), n = winsNeeded(s.bestOf); return a >= n ? 0 : b >= n ? 1 : -1; }
function seriesScore(s) { let a = 0, b = 0; s.sets.forEach(x => { if (x.winner === 0) a++; if (x.winner === 1) b++; }); return [a, b]; }

/* ---------- 기기 간 연결: Supabase Realtime + 같은 기기 BroadcastChannel ---------- */
function cleanRoom(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }
function makeRoomCode() { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 6; i++) s += c[Math.floor(Math.random() * c.length)]; return s; }
function createLink(room, role, onMessage, onStatus) {
  const me = role + '-' + Math.random().toString(36).slice(2, 8);
  let bc = null, ch = null, online = false, peers = 0, controls = 0;
  const status = () => onStatus && onStatus({online, peers, controls});
  try { bc = new BroadcastChannel('bsc-' + room); bc.onmessage = e => onMessage(e.data); } catch (e) {}
  if (window.supabase && window.supabase.createClient) {
    try {
      const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {auth:{persistSession:false}, realtime:{params:{eventsPerSecond:30}}});
      ch = sb.channel('bsc-' + room, {config:{broadcast:{self:false}, presence:{key:me}}});
      ch.on('broadcast', {event:'msg'}, ({payload}) => onMessage(payload));
      ch.on('presence', {event:'sync'}, () => {
        const all = Object.values(ch.presenceState()).flat(); const other = role === 'control' ? 'display' : 'control';
        peers = all.filter(p => p.role === other).length;
        controls = all.filter(p => p.role === 'control').length - (role === 'control' ? 1 : 0); status();
      });
      ch.subscribe(async s => {
        online = s === 'SUBSCRIBED'; status();
        if (online) { await ch.track({role}); onMessage({type:'_ready'}); }
      });
    } catch (e) { console.warn(e); }
  }
  return {
    send(msg) {
      if (bc) try { bc.postMessage(msg); } catch (e) {}
      if (ch && online) ch.send({type:'broadcast', event:'msg', payload:msg});
    },
  };
}
