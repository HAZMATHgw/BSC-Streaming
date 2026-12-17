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
  {id:15000005, mode:'bounty',    ko:'별내림 계곡',   en:'Shooting Star'},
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
/* 승리 애니메이션: mv.brawlstars.top 3D 모델의 승리 모션을 25fps로 녹화한 시트(img/w/<id>.webp)와 프레임 정보(img/w/<id>.json)가 있는 브롤러(id-16000000) */
const WIN = new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110]);
const NO_MODEL = new Set([111,112,113].map(n => 16000000 + n)); // 3D 모델이 없는 브롤러(대회 전체 밴이라 픽 연출이 나오지 않음)
const WIN_JV = {108:15, 109:15, 74:16, 78:16};   // 모션 파일을 바꾼 브롤러만 캐시 번호를 올림(웬디·코스모: 뒷모습·뒤집힌 앞부분을 잘라 냄, 찰리: 줄만 보이던 앞부분을 잘라 냄, 멜로디: 다시 녹화)
const WIN_HV = 1;   // img/h(앞부분 시트·프레임 정보)를 바꾸면 올림
const IMG = {
  icon: ko => BR_BY_KO[ko] ? `img/b/${BR_BY_KO[ko].id}.webp` : '',
  pick: ko => BR_BY_KO[ko] ? `img/p/${BR_BY_KO[ko].id}.webp` : '',   // 플레이어 아이콘(바깥 검은 테두리를 잘라낸 버전)
  model: ko => { const b = BR_BY_KO[ko]; return b && !NO_MODEL.has(b.id) ? `img/m/${b.id}.webp` : ''; },   // 3D 모델(없으면 '')
  // 승리 모션: 앞부분 프레임만 모은 작은 시트(img/h, 바로 풀려서 픽 즉시 재생) + 전체 시트(img/w, 뒤에서 이어서 풀림)
  win: ko => { const b = BR_BY_KO[ko], n = b && b.id - 16000000; if (!b || !WIN.has(n)) return null;
    const wv = WIN_JV[n] || 14; return {src:`img/h/${b.id}.webp?v=${WIN_HV}`, json:`img/h/all.json?v=${WIN_HV}#${b.id}`, id:b.id, sheets:{h:`img/h/${b.id}.webp?v=${WIN_HV}`, w:`img/w/${b.id}.webp?v=${wv}`}}; },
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

function newSet() { return {map:null, winner:-1, games:[0,0], first:0, bans:[[null,null,null],[null,null,null]], picks:[[null,null,null],[null,null,null]], pp:[[0,1,2],[0,1,2]]}; }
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
/* 조작 화면 ↔ 송출 화면 연결
   - 같은 컴퓨터·같은 브라우저: BroadcastChannel(인터넷 없이 바로 전달)
   - 다른 컴퓨터: Supabase Realtime(서울 서버). 라이브러리는 저장소 안에 두어(vendor/) 외부 CDN이 느리거나 막혀도 영향 없음
   - 같은 메시지가 두 경로로 와도, 늦게 도착한 예전 메시지가 새 화면을 덮지 않게 보낸 쪽별 번호(_s)로 걸러 냄
   - 짧은 사이에 여러 번 보내면 종류별로 마지막 것만 보냄(초당 전송 한도에 걸려 버려지지 않게)
   - 연결이 끊기면 빨리 알아채고(8초마다 확인) 바로 다시 연결, 끊긴 동안 보낼 것은 모아 두었다가 연결되면 보냄 */
const LINK_COALESCE = {work: 1, state: 1, league: 1};
function createLink(room, role, onMessage, onStatus) {
  const me = role + '-' + Math.random().toString(36).slice(2, 8);
  let bc = null, ch = null, sb = null, online = false, peers = 0, controls = 0, seq = 0;
  const lastSeq = {};
  const status = () => onStatus && onStatus({online, peers, controls});
  const recv = d => {
    if (!d || typeof d !== 'object') return;
    if (d._f && d._f !== me) {               // 보낸 쪽별 번호: 이미 받은 것(또는 더 오래된 것)은 버림
      if (lastSeq[d._f] >= d._s) return;
      lastSeq[d._f] = d._s;
    } else if (d._f === me) return;
    onMessage(d);
  };
  try { bc = new BroadcastChannel('bsc-' + room); bc.onmessage = e => recv(e.data); } catch (e) {}

  // 클라우드로 보낼 것: 종류별 마지막 것만 모았다가 번호 순서대로 보냄
  let pend = new Map(), pendT = 0;
  const flush = () => {
    pendT = 0;
    if (!ch || !online) return;              // 연결되면 다시 보냄
    const list = [...pend.values()].sort((x, y) => x._s - y._s); pend = new Map();
    list.forEach(msg => { try { ch.send({type:'broadcast', event:'msg', payload:msg}); } catch (e) {} });
  };
  const queue = msg => {
    pend.set(LINK_COALESCE[msg.type] ? msg.type : '#' + msg._s, msg);
    if (!pendT) pendT = setTimeout(flush, 30);
  };

  const connect = () => {
    if (!window.supabase || !window.supabase.createClient) return false;
    try {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {auth:{persistSession:false, autoRefreshToken:false},
        realtime:{params:{eventsPerSecond:50}, heartbeatIntervalMs:8000, timeout:8000,
          reconnectAfterMs: t => [200, 500, 1000, 2000, 3000][t - 1] || 4000}});
      ch = sb.channel('bsc-' + room, {config:{broadcast:{self:false, ack:false}, presence:{key:me}}});
      ch.on('broadcast', {event:'msg'}, ({payload}) => recv(payload));
      ch.on('presence', {event:'sync'}, () => {
        const all = Object.values(ch.presenceState()).flat(); const other = role === 'control' ? 'display' : 'control';
        peers = all.filter(p => p.role === other).length;
        controls = all.filter(p => p.role === 'control').length - (role === 'control' ? 1 : 0); status();
      });
      ch.subscribe(async s => {
        const was = online; online = s === 'SUBSCRIBED';
        if (!online) { peers = 0; controls = 0; }
        status();
        if (online && !was) { try { await ch.track({role}); } catch (e) {} flush(); onMessage({type:'_ready'}); }
      });
      // 와이파이가 다시 잡히거나 창이 다시 보이면 기다리지 않고 바로 다시 연결
      const kick = () => { try { if (sb.realtime && !sb.realtime.isConnected()) sb.realtime.connect(); } catch (e) {} };
      addEventListener('online', kick);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
    } catch (e) { console.warn(e); }
    return true;
  };
  // 라이브러리는 async로 받으므로, 다 받아지면 연결(화면은 그 전에 먼저 뜸)
  if (!connect()) {
    const sc = document.getElementById('sbjs');
    let tries = 0; const wait = () => { if (sb || connect()) return; if (++tries < 600) setTimeout(wait, 50); };
    if (sc) sc.addEventListener('load', () => { if (!sb) connect(); });
    wait();
  }
  return {
    send(msg) {
      msg = Object.assign({}, msg, {_f: me, _s: ++seq});
      if (bc) try { bc.postMessage(msg); } catch (e) {}
      queue(msg);
    },
  };
}
