/* ============================================================
   성경 3D 생존 RPG — 클레이 완결판 (16:9) · app.js
   데이터는 data/*.js (CLAY 레지스트리) 에서 읽어옵니다. 이 파일은 엔진만 담습니다.
   16:9 무대(1344×756 기준 %) · 오른쪽 접이식 이야기 패널 · WASD/방향키 길 위 산책 ·
   Web Audio SFX · 11곡 BGM 크로스페이드 · 핀/열매/동행 · IF 도감 · 제1권 완주 체크포인트.
   ============================================================ */
(function () {
'use strict';

/* ---------------- helpers ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = (a, b) => a + Math.random() * (b - a);
function josaRo(word) {
  const s = String(word == null ? '' : word).trim(); if (!s) return '로';
  const c = s.charCodeAt(s.length - 1) - 0xAC00; if (c < 0 || c > 11171) return '로';
  const j = c % 28; return (j === 0 || j === 8) ? '로' : '으로';
}

/* ---------------- icons ---------------- */
const ICON = {
  star: '<path d="M12 3.5l1.9 5.4 5.6 1.9-5.6 1.9L12 18.1l-1.9-5.4L4.5 10.8l5.6-1.9z"/>',
  check: '<path d="M5 12.6l4.4 4.4L19 7.6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  soundOn: '<path d="M4 9.4h3.3L12 5.3v13.4L7.3 14.6H4z"/><path d="M15.4 9a4.2 4.2 0 0 1 0 6M17.8 6.6a7.8 7.8 0 0 1 0 10.8"/>',
  soundOff: '<path d="M4 9.4h3.3L12 5.3v13.4L7.3 14.6H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  bag: '<path d="M6 8.5h12l1.2 11H4.8zM9 8.5a3 3 0 0 1 6 0"/>',
  journal: '<path d="M5 4.5h9.5A2.5 2.5 0 0 1 17 7v12.5H7.5A2.5 2.5 0 0 1 5 17zM5 17a2.5 2.5 0 0 1 2.5-2.5H17"/>',
  ifbook: '<path d="M4 5.5c2.8-1 5.3-1 8 .8 2.7-1.8 5.2-1.8 8-.8v12.6c-2.8-1-5.3-1-8 .8-2.7-1.8-5.2-1.8-8-.8zM12 6.3v12.6"/>',
  maker: '<path d="M12.4 4.2l7.4 7.4-3.1 3.1-7.4-7.4zM11 9.6L4 16.6M5.4 18.2l2 2"/>',
  giver: '<path d="M4.5 10h15l-1.8 8.6H6.3zM8.2 10a3.8 3.8 0 0 1 7.6 0"/>',
  watcher: '<path d="M8 14a4 4 0 0 1 8 0c0 3-1.9 5.2-4 5.2s-4-2.2-4-5.2zM12 11.2c-.9.9-1.5 1.6-1.5 2.6a1.5 1.5 0 0 0 3 0c0-1-.6-1.7-1.5-2.6z"/>',
  note: '<path d="M9 17.6V6.4l8.6-2v10.9"/><circle cx="6.6" cy="17.8" r="2.4"/><circle cx="15.2" cy="15.6" r="2.4"/>',
  lyre: '<path d="M9 17.6V6.4l8.6-2v10.9"/><circle cx="6.6" cy="17.8" r="2.4"/><circle cx="15.2" cy="15.6" r="2.4"/>',
  pitch: '<path d="M4 5.5h11v5H4zM4 13.5h16v5H4zM7.5 5.5v5M11.5 5.5v5M8 13.5v5M12.5 13.5v5M16.5 13.5v5"/>',
  leaf: '<path d="M5 19c0-8.2 4.8-13 14-14-1 9.2-5.8 14-14 14zM5 19l8.5-8.5"/>',
  rope: '<path d="M7.5 7.5a4.5 4.5 0 0 1 9 0c0 4-2.2 6.2-3.2 9.5M7.5 7.5c0 4 2.2 6.2 3.2 9.5M5.5 19.5h13M9 19.5c0-2 6-2 6 0"/>',
  bread: '<path d="M4 12c0-4.2 16-4.2 16 0v6H4zM8 9.5V18M12 9V18M16 9.5V18"/>',
  lamp: '<path d="M9.5 3.5h5l1 3h-7zM12 6.5v2.2M8 14a4 4 0 0 1 8 0c0 3-1.9 5.2-4 5.2s-4-2.2-4-5.2zM10 21h4"/>',
  cloak: '<path d="M8 4.5c2.2 1 5.8 1 8 0l2.8 4.6-2.3 1.6V20H7.5v-9.3L5.2 9.1zM12 6v14"/>',
  staff: '<path d="M7.5 21c0-9 2-15 5.8-17a3 3 0 0 1 3.2 4.8"/>',
  needle: '<path d="M4 20L16.5 7.5M13.5 4.5l6 6M16 7l5 5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2l-1.9 4.7-4.7 1.9 1.9-4.7z"/>',
  sprout: '<path d="M12 21v-8.5M12 12.5c0-3.6-2.3-5.6-5.6-5.6 0 3.5 2 5.6 5.6 5.6zM12 12.5c0-4 2.6-6.5 6.6-6.5 0 4.1-2.4 6.5-6.6 6.5zM7.5 21h9"/>',
  fruit: '<path d="M12 8c-2.3-1.5-6.4-.6-6.4 3.5 0 3.5 2.9 8.2 5.3 8.2.7 0 1-.4 1.1-.4s.4.4 1.1.4c2.4 0 5.3-4.7 5.3-8.2C18.4 7.4 14.3 6.5 12 8zM12 8c0-2 .8-3.4 2.7-4.1"/>',
  wool: '<path d="M6.4 14.2a3 3 0 0 1-.2-5.9 4.2 4.2 0 0 1 7.8-1.6 3.6 3.6 0 0 1 4.8 3.2 2.8 2.8 0 0 1-.9 4.3zM8.5 17c1 .6 2.1.9 3.5.9s2.5-.3 3.5-.9"/>',
  wheat: '<path d="M12 21V6M12 8.5c-2.1 0-3.4-1.6-3.4-3.5 2 0 3.4 1.4 3.4 3.5zM12 8.5c2.1 0 3.4-1.6 3.4-3.5-2 0-3.4 1.4-3.4 3.5zM12 13c-2.1 0-3.4-1.6-3.4-3.5 2 0 3.4 1.4 3.4 3.5zM12 13c2.1 0 3.4-1.6 3.4-3.5-2 0-3.4 1.4-3.4 3.5zM12 17.5c-2.1 0-3.4-1.6-3.4-3.5 2 0 3.4 1.4 3.4 3.5zM12 17.5c2.1 0 3.4-1.6 3.4-3.5-2 0-3.4 1.4-3.4 3.5z"/>',
  brick: '<path d="M3.5 8.5h17v7h-17zM3.5 12h17M9 8.5V12M15 12v3.5"/>',
  oil: '<path d="M10 3.5h4v2.2c1.6.8 2.8 2.4 2.8 4.4v7.4a2.5 2.5 0 0 1-2.5 2.5H9.7a2.5 2.5 0 0 1-2.5-2.5v-7.4c0-2 1.2-3.6 2.8-4.4zM8.2 12.5h7.6"/>',
  fig: '<path d="M12 7.4c-2.2-1.3-5.6-.4-5.6 3.2 0 3 2.5 7 4.6 7 .6 0 .7-.3 1-.3s.4.3 1 .3c2.1 0 4.6-4 4.6-7C17.6 7 14.2 6.1 12 7.4zM12 7.4c0-1.8.7-3 2.5-3.6"/>',
  date: '<path d="M12 7.5c-2.1-1.2-5.4-.4-5.4 3 0 2.9 2.4 6.8 4.4 6.8.6 0 .7-.3 1-.3s.4.3 1 .3c2 0 4.4-3.9 4.4-6.8 0-3.4-3.3-4.2-5.4-3zM12 7.5c.4-2.6 2.2-4.4 5-4.8"/>',
  herb: '<path d="M12 21v-7.5M12 13.5c0-3.6-2.3-5.6-5.6-5.6 0 3.5 2 5.6 5.6 5.6zM12 13.5c0-4 2.6-6.5 6.6-6.5 0 4.1-2.4 6.5-6.6 6.5z"/>',
  fish: '<path d="M3.5 12c2.4-3.4 6.3-5 9.6-4.2 1.8.4 3.4 1.4 4.6 2.7l2.8-1.8v6.6l-2.8-1.8c-1.2 1.3-2.8 2.3-4.6 2.7-3.3.8-7.2-.8-9.6-4.2z"/>',
  grape: '<circle cx="9" cy="10.5" r="1.7"/><circle cx="12.4" cy="9.4" r="1.7"/><circle cx="15.4" cy="11" r="1.7"/><circle cx="9.6" cy="14.2" r="1.7"/><circle cx="13.2" cy="13.6" r="1.7"/><circle cx="15.8" cy="15" r="1.7"/><circle cx="12" cy="17.4" r="1.7"/>',
  grain: '<path d="M5 18.5h14v2H5zM7.5 18.5c0-4 1.6-7.4 4.5-10 2.9 2.6 4.5 6 4.5 10"/>'
};
function svg(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
}

/* ============================================================
   data (registry) — 새 권은 data/books.js + data/<book>.js 만으로 합쳐집니다
   ============================================================ */
const W = 1344, H = 756;
const CORE = window.CLAY_CORE || {};
const IFD = window.CLAY_IF || { branches: {}, order: [] };
const FUTURE_ENDINGS = window.CLAY_ENDINGS || { enabled: false, scenes: {} };   /* 미래 모듈 · 현재 비활성 */
const TRAITS = CORE.TRAITS || {};
const ITEMS = CORE.ITEMS || {};
const FLAGS = CORE.FLAGS || {};
const MAT_NAMES = CORE.MAT_NAMES || {};
const PROLOGUE_BEATS = CORE.PROLOGUE_BEATS || [];
const TRAIT_KEYS = Object.keys(TRAITS);
const IFS = IFD.branches || {};
const IF_ORDER = IFD.order || [];
/* GPT '창세기 1~50장 IF 저장소' 100갈래 (data/if_store.js) */
const IFSTORE = window.CLAY_IFSTORE || { title: '', notes: [], total: 0, chapters: [] };
const IFSTORE_CH = IFSTORE.chapters || [];
const IFSTORE_TOTAL = IFSTORE.total || IFSTORE_CH.reduce((a, c) => a + ((c.if_choices || []).length), 0);
/* IF 확장 전체 (data/if_expansion_all.js): 창세기 1~50장 50 scenes · 100 IF · 200 후속 반응 + 기록장 콜백(gen-37)
   (구 이름 window.CLAY_IFPILOT 은 data/if_expansion_pilot.js 별칭으로 같은 객체를 가리킨다) */
const IFPILOT = window.CLAY_IFALL || window.CLAY_IFPILOT || { scenes: {}, order: [], stageOrder: [], choiceMap: {}, emotionChips: [], journalKey: 'bible_clay_personal_journal_v1' };
const IFPILOT_SCENES = IFPILOT.scenes || {};
const IFPILOT_ORDER = IFPILOT.order || [];
const IFPILOT_STAGE_ORDER = IFPILOT.stageOrder || [];
const IFPILOT_EMOTIONS = IFPILOT.emotionChips || ['억울함', '질투', '서운함', '인정받고 싶은 마음', '두려움', '감사', '궁금함'];
/* 클로드 '57장면 연출 큐' (data/stage_cues.js): pov/third/wide 구도 · bg_cue · actor_action · one_time_monologue · objective_banner */
const CUED = window.CLAY_CUES || { cues: [], map: {} };
const CUES = CUED.cues || [];
const CUE_MAP = CUED.map || {};
/* 무대 연출 큐 v2 (data/stage_direction.js): 10무대 ambient_fx(Canvas 2D ≤40·30fps) · mood_palette · camera_beats · actor_beats */
const SDIR = window.CLAY_STAGE_DIRECTION || { meta: {}, stages: {}, map: {} };
const SDIR_STAGES = SDIR.stages || {};
const SDIR_MAP = SDIR.map || {};
const SDIR_META = SDIR.meta || {};
const SDIR_RENDER = SDIR_META.render || { max_particles: 40, fps_cap: 30, particle_blend: 'source-over' };
const SDIR_ACTOR_SAFE = (SDIR_META.actor && SDIR_META.actor.safe_area_pct) || { x_min: 38, x_max: 62, y_min: 52, y_max: 78 };
/* 5단계-C: GPT 연출 매니페스트(data/motion_manifest.js) — 장면별 키프레임과 잔잔한 그림책 움직임의 근거 */
const KFM = window.CLAY_MOTION_MANIFEST || null;
const KF_REC = {};
if (KFM && Array.isArray(KFM.scene_records)) KFM.scene_records.forEach(function (r) { if (r && r.scene_id) KF_REC[r.scene_id] = r; });
const KF_VIEW_GEN = ['02', '04', '06', '11', '12', '19', '22', '28', '32', '41', '46'];   /* 장 index → 대표 창세기 장(폴백 키프레임 GEN_XX) */
const KF_DUR = { kfZoomIn: 16, kfZoomOut: 16, kfPanL: 16, kfPanR: 16, kfSway: 16, kfDriftUp: 16 };   /* 5단계-D: 6종 모두 16초 — 중앙 기준 pure scale(1.005↔1.045) ease-in-out infinite alternate */
/* 6단계: GPT 316동작 비트(data/continuity_manifest.js) — 장면 전환 호흡(#sceneBridge)과 4박자 동작 스트립(#kfBeats)의 근거
   · continuity_manifest.json 79 scene_records × 4 shots = 316 shot_id (establish → prepare → action → settle)
   · 실시간 3D 스켈레탈 메시 엔진이 아니라 '살아 있는 그림책' 연출을 잇는 동작 비트 표다 */
const CONT_MAN = window.CLAY_CONTINUITY_MANIFEST || null;
const CONT_REC = {};
if (CONT_MAN && Array.isArray(CONT_MAN.records)) CONT_MAN.records.forEach(function (r) { if (r && r.scene_id) CONT_REC[r.scene_id] = r; });
const BEAT_LABELS = ['준비', '행동', '반응', '마무리'];   /* 4박자: establish → prepare_or_transition → action_progression → settle_and_handoff */
/* 장 마무리 말씀 · 핵심 명장면 더빙 10종 · 마음 남기기(기억·후회·기도) (data/chapter_closure.js) */
const CLOSURE = window.CLAY_CLOSURE || { chapterVerses: {}, keyDubs: [], memoryTabs: [], memoryPoints: {} };
const CHAPTER_VERSES = CLOSURE.chapterVerses || {};
const KEY_DUBS = CLOSURE.keyDubs || [];
const MEMORY_TABS = CLOSURE.memoryTabs || [];
const MEMORY_POINTS = CLOSURE.memoryPoints || {};
const KEY_DUB_BY_SCENE = {};
KEY_DUBS.forEach(function (k) { KEY_DUB_BY_SCENE[(k.ch | 0) + '-' + (k.scene | 0)] = k; });
const TURNING_IF_IDS = Object.keys(MEMORY_POINTS);
const BOOKLIST = (window.CLAY_BOOKS || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
const REG_BOOKS = ((window.CLAY && window.CLAY.books) || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
const CHAPTERS = [];
REG_BOOKS.forEach(b => (b.chapters || []).forEach(c => { c._book = b.id; CHAPTERS.push(c); }));
const PROLOGUE = (window.CLAY && window.CLAY.prologue) || (REG_BOOKS[0] && REG_BOOKS[0].prologue) || CHAPTERS[0];
const VIEWS = [PROLOGUE].concat(CHAPTERS);
const BOOK_OF_CHAPTER = {};
CHAPTERS.forEach((c, i) => { BOOK_OF_CHAPTER[c.id] = c._book; });
const TOTAL_SCENES = CHAPTERS.reduce((a, c) => a + (c.scenes || []).length, 0);
const WALKS = {};
/* 닫힌 문·성문·탑 입구 — 문 안쪽 좌표로는 절대 걷지 않고 문 앞 안전 지점에서 멈춘다 (보행망·클릭 이동 모두에 적용) */
const DOOR_BLOCKS = {
  /* drop: 닫힌 문 너머로 이어지던 보행선(문을 통과하는 길) 색인 — 그 선은 보행망에서 뺀다 */
  eden:  [{ x1: 52.4, x2: 59.4, y1: 8.0,  y2: 35.8, stop: [54.9, 36.7], drop: [2] }],
  babel: [{ x1: 47.6, x2: 53.0, y1: 72.0, y2: 81.5, stop: [50.0, 82.5] }],
  ark:   [{ x1: 53.0, x2: 57.8, y1: 42.4, y2: 52.3, stop: [58.4, 47.3] }],
  sodom: [{ x1: 27.4, x2: 32.0, y1: 62.0, y2: 70.2, stop: [30.0, 71.1] }]
};
function doorClamp(id, x, y) {
  const list = DOOR_BLOCKS[id]; if (!list) return { x: x, y: y, hit: false };
  for (const d of list) {
    if (x >= d.x1 && x <= d.x2 && y >= d.y1 && y <= d.y2) return { x: clamp(x, d.x1, d.x2), y: d.y2 + 0.9, hit: true, door: d, stop: d.stop };
  }
  return { x: x, y: y, hit: false };
}
VIEWS.forEach(v => {
  const db = DOOR_BLOCKS[v.id];
  const dropped = {}; if (db) db.forEach(function (d) { (d.drop || []).forEach(function (i) { dropped[i] = 1; }); });
  WALKS[v.id] = (v.walks || []).filter(function (ln, i) { return !dropped[i]; }).map(ln => db ? ln.map(p => { const q = doorClamp(v.id, p[0], p[1]); return [q.x, q.y]; }) : ln);
});
const VIEW_BY_ID = {}; VIEWS.forEach(v => { VIEW_BY_ID[v.id] = v; });
const LANG_SYMS = ['◇?!', '◉…', '△…', '▣?', '◈~', '▽!', '◇…', '◉?!', '△?', '◈…'];

/* ============================================================
   state & storage
   ============================================================ */
const LSK = { save: 'claypc.v1.save', prefs: 'claypc.v1.prefs', memories: 'claypc.v1.memories', personal: (IFPILOT && IFPILOT.journalKey) || 'bible_clay_personal_journal_v1' };
const SAVE_VER = 1;
function readLS(k, fb) { try { const v = localStorage.getItem(k); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; } }
function writeLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

const G = {
  hasSave: false, resumePhase: 'scene', trait: null, hp: 0, food: 0,
  ch: 0, scene: 0, phase: 'title', pending: null, pendingDelta: null, snap: null,
  tags: { kind: 0, bold: 0, heart: 0, wise: 0 }, picks: 0, flags: {}, ifs: [], helped: [], basket: {}, harv: {}, mind: '',
  items: [], used: [], journal: [], found: {}, npcs: [], proBeat: 0, pickBack: null, completed: false,
  memories: [], afterglow: null,
  exploreCh: 0, exploreBack: 'title', tab: 'story', collapsed: false, cardOpen: true,
  prefs: { reduce: false, sound: true, landscape: false, view: 'third' }
};
let pickedNothing = null;
const _seenDivine = {}, _seenCue = {};

function loadPrefs() {
  const p = readLS(LSK.prefs, null);
  if (p && typeof p === 'object') { G.prefs.reduce = !!p.reduce; G.prefs.sound = p.sound !== false; G.prefs.landscape = !!p.landscape; G.prefs.view = p.view === 'pov' ? 'pov' : 'third'; }
}
function savePrefs() { writeLS(LSK.prefs, { reduce: !!G.prefs.reduce, sound: !!G.prefs.sound, landscape: !!G.prefs.landscape, view: G.prefs.view === 'pov' ? 'pov' : 'third' }); }
function saveAll() {
  if (!G.hasSave) return;
  if (['intro', 'scene', 'result', 'crisis', 'checkpoint'].includes(G.phase)) G.resumePhase = G.phase;
  writeLS(LSK.save, {
    ver: SAVE_VER, trait: G.trait, hp: G.hp, food: G.food, ch: G.ch, scene: G.scene, mind: G.mind || '',
    resumePhase: G.resumePhase, pending: G.pending, pendingDelta: G.pendingDelta, snap: G.snap,
    tags: G.tags, picks: G.picks, flags: G.flags, ifs: G.ifs, helped: G.helped, basket: G.basket, harv: G.harv,
    items: G.items, used: G.used, journal: G.journal.slice(-240), found: G.found, completed: !!G.completed,
    memories: (G.memories || []).slice(-120), savedAt: Date.now()
  });
}
function loadSave() {
  const d = readLS(LSK.save, null);
  if (!d || d.ver !== SAVE_VER || !d.trait || !TRAITS[d.trait]) return;
  G.hasSave = true; G.trait = d.trait; G.hp = d.hp; G.food = d.food;
  G.mind = typeof d.mind === 'string' ? d.mind : '';
  /* 구버전 저장 마이그레이션: 예전 저장의 faith(믿음 수치)·tags.faith 는 조용히 무시하고 진행·기록·기록장은 그대로 보존한다 */
  G.ch = clamp(d.ch | 0, 0, CHAPTERS.length - 1); G.scene = clamp(d.scene | 0, 0, CHAPTERS[G.ch].scenes.length - 1);
  G.resumePhase = ['intro', 'scene', 'result', 'crisis', 'checkpoint'].includes(d.resumePhase) ? d.resumePhase : 'scene';
  G.pending = d.pending || null; G.pendingDelta = d.pendingDelta || null; G.snap = d.snap || null;
  G.tags = Object.assign({ kind: 0, bold: 0, heart: 0, wise: 0 }, d.tags || {});
  G.picks = d.picks | 0; G.flags = d.flags || {}; G.ifs = d.ifs || []; G.helped = d.helped || []; G.basket = d.basket || {}; G.harv = d.harv || {};
  G.items = d.items || []; G.used = d.used || []; G.journal = d.journal || []; G.found = d.found || {}; G.npcs = d.npcs || []; G.completed = !!d.completed;
  G.memories = Array.isArray(d.memories) ? d.memories : readLS(LSK.memories, []) || [];
  if (G.resumePhase === 'result' && !G.pending) G.resumePhase = 'scene';
}

/* ============================================================
   DOM refs
   ============================================================ */
const app = $('#app'), stageWrap = $('#stageWrap'), world = $('#world'), diorama = $('#diorama'), edenEye = $('#edenEye');
const pinsEl = $('#pins'), harvEl = $('#harv'), npcsEl = $('#npcs'), puffsEl = $('#puffs');
const actorEl = $('#actor'), actorFig = $('#actorFig'), actorBubble = $('#actorBubble');
/* 말풍선은 #world의 최상위 레이어로 분리 — 말풍선이 떠도 인물의 z(발 y 정렬)는 절대 오르지 않아
   나무 뒤에 있을 때 말풍선 때문에 인물이 나무 위로 튀어나오는 일이 없다 */
if (actorBubble && actorBubble.parentNode !== world) { world.appendChild(actorBubble); actorBubble.classList.add('float-bubble'); }
const hudChapNum = $('#hudChapNum'), hudChapName = $('#hudChapName'), hudStep = $('#hudStep');
const tHp = $('#tHp'), tFood = $('#tFood'), hudNarr = $('#hudNarr');
const btnSound = $('#btnSound'), btnJournal = $('#btnJournal'), btnBag = $('#btnBag'), btnIf = $('#btnIf'), btnMenu = $('#btnMenu'), btnExpand = $('#btnExpand'), btnCollapse = $('#btnCollapse');
const btnQuest = $('#btnQuest'), questCount = $('#questCount'), questCard = $('#questCard'), btnAuto = $('#btnAuto');
const spotPill = $('#spotPill'), spotPillText = $('#spotPillText'), btnNextSpot = $('#btnNextSpot');
const sceneBridgeEl = $('#sceneBridge'), sbKicker = $('#sbKicker'), sbTitle = $('#sbTitle'), sbSub = $('#sbSub');
const divine = $('#divine'), divSay = $('#divSay'), divRef = $('#divRef');
const pinCard = $('#pinCard'), npcCard = $('#npcCard');
const panelScroll = $('#panelScroll'), tabsEl = $('#tabs'), badgeBag = $('#badgeBag'), badgeJournal = $('#badgeJournal');
const ifModal = $('#ifModal'), menuPop = $('#menuPop'), toastEl = $('#toast'), floatsEl = $('#floats'), sceneFade = $('#sceneFade'), journalModal = $('#journalModal');
const titleScreen = $('#titleScreen'), btnStart = $('#btnStart'), btnResume = $('#btnResume'), btnIfStore = $('#btnIfStore'), tsIfCount = $('#tsIfCount'), tsResumeNote = $('#tsResumeNote');
const sceneFxEl = $('#sceneFx'), povBeatEl = $('#povBeat'), questPill = $('#questPill'), questPillText = $('#questPillText'), questHalo = $('#questHalo');
const btnView = $('#btnView'), cardScrim = $('#cardScrim'), monologueEl = $('#monologue'), actionCueEl = $('#actionCue'), bgCueFxEl = $('#bgCueFx'), shotFxEl = $('#shotFx'), objBannerEl = $('#objBanner');

/* ============================================================
   layout — 16:9 world fits the stage area; cover camera on phones
   (phone portrait / phone landscape fill the stage edge-to-edge and pan
    smoothly toward the player or the active pin — no letterbox bars)
   ============================================================ */
const cam = { x: 0, y: 0, s: 1, sw: 0, sh: 0, ww: 0, wh: 0, init: false };
let viewK = 1;
/* 장면 연출 큐의 카메라 샷 (pov 클로즈업 / wide 원경) + 시점 전환(1인칭) 줌 */
let shotCine = null;
let stageFocus = null;          /* 장면 진입·선택 반응 카메라 포커스 { x, y, zoom, until, why } */
function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function shotZoom() {
  let s = 1;
  if (G.prefs.view === 'pov' && ['intro', 'scene', 'result', 'crisis', 'explore'].includes(G.phase)) s *= 1.16;
  if (stageFocus && performance.now() < stageFocus.until && !outro.on && !proReduce() && !(shotCine && shotCine.mode === 'pov')) s *= (stageFocus.zoom || 1);
  if (shotCine) {
    const t = performance.now() - shotCine.t0;
    if (t >= shotCine.dur) shotCine = null;
    else if (shotCine.mode === 'pov') {
      const p = t / shotCine.dur;
      const k = p < 0.18 ? easeOutCubic(p / 0.18) : (p < 0.62 ? 1 : 1 - easeInOut((p - 0.62) / 0.38));
      s *= 1 + (shotCine.zoom - 1) * k;
    }
  }
  /* 장 마무리 말씀 오버레이: 천천히 줌아웃(1.12→1.0) / 창세기 50장 엔딩: 고센 저녁→새벽빛으로 느린 줌아웃 */
  if (outro.on && !proReduce()) s *= outroZoom();
  if (G.phase === 'checkpoint' && !proReduce()) s *= endingZoom();
  return s;
}
/* ↻ force landscape: the whole #app shell is rotated 90° (CSS). Pointer + layout math must work in the
   app's own (pre-transform) coordinates: localPoint / localRect map client coordinates into it. */
function rotOn() { return app.dataset.rotate === '1'; }
function localPoint(cx, cy) {
  if (!rotOn()) return { x: cx, y: cy };
  const a = app.getBoundingClientRect(), Hh = app.clientHeight;
  return { x: cy - a.top, y: Hh - (cx - a.left) };
}
function localRect(el) {
  const r = el.getBoundingClientRect();
  if (!rotOn()) return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
  const a = app.getBoundingClientRect(), Hh = app.clientHeight;
  const left = r.top - a.top, top = Hh - (r.right - a.left), width = r.height, height = r.width;
  return { left: left, top: top, right: left + width, bottom: top + height, width: width, height: height };
}
function layout(snap) {
  /* use the shell's own box: when rotated, the real viewport is portrait but the shell is wide */
  const aw = app.clientWidth || window.innerWidth, ah = app.clientHeight || window.innerHeight;
  const portrait = ah > aw;
  const want = portrait ? 'portrait' : 'wide';
  if (app.dataset.layout !== want) { app.dataset.layout = want; cam.init = false; }
  app.dataset.compact = (!portrait && ah <= 470) ? '1' : '0';
  const r = localRect(stageWrap);
  const sw = Math.max(1, r.width), sh = Math.max(1, r.height);
  /* cover: the 16:9 diorama always fills the stage edge-to-edge (zero letterbox); the camera pans inside it */
  let wh = Math.max(sh, Math.ceil(sw * 9 / 16)), ww = Math.ceil(wh * 16 / 9);
  if (ww < sw) { ww = sw; wh = Math.ceil(ww * 9 / 16); }
  world.classList.add('cover');
  world.style.width = ww + 'px'; world.style.height = wh + 'px';
  world.style.setProperty('--k', (wh / H).toFixed(4));
  viewK = wh / H;
  cam.sw = sw; cam.sh = sh; cam.ww = ww; cam.wh = wh;
  updateCamera(0, snap !== false || !cam.init);
  if (pinOpen) positionPinCard(VIEW_BY_ID[pinOpen.viewId] && VIEW_BY_ID[pinOpen.viewId].hotspots[pinOpen.i]);
  if (npcOpenIdx >= 0 && npcState[npcOpenIdx]) positionNpcCard(npcState[npcOpenIdx]);
  if (questCard && !questCard.hidden) positionQuestCard();
  if (G.phase === 'prologue') proCanvasSize();
  if (SD.on) ambientSize();
  syncHudSpace();
  syncProSkipSpace();
}
/* 오프닝 '건너뛰기'는 우상단 버튼 묶음(#hudBtns — 사운드·메뉴…)의 왼쪽으로 비켜 배치 — 어떤 해상도·회전에서도 절대 겹치지 않는다 */
function syncProSkipSpace() {
  const sub = $('#proSub'), hb = $('#hudBtns'); if (!sub || !hb) return;
  let right = 12;
  if (hb.getClientRects().length) right = Math.max(12, Math.round((app.clientWidth || 0) - hb.offsetLeft + 10));
  sub.style.setProperty('--skip-right', right + 'px');
}
function syncFloatsPos() {
  /* 왼쪽 위 알림 칩(+식량·+생명나무 열매)은 HUD(장 배지·능력치·목표 배지) 바로 아래에 쌓이도록 — 목표 배지와 겹침 0 */
  if (!floatsEl) return;
  const hud = $('#hud');
  let top = 96;
  if (hud && G.phase !== 'title') {
    const r = hud.getBoundingClientRect();
    if (r.height > 0) top = Math.round(r.bottom + 8);
    /* 5단계-C: HUD 아래에 절대 배치된 서술줄(#hudNarr)·목표 알약(#questPill)이 보이면 그 아래로 내려 겹침 0 */
    [hudNarr, questPill].forEach(function (el) {
      if (!el || el.hidden || !el.getClientRects().length) return;
      const rr = el.getBoundingClientRect();
      if (rr.height > 0 && rr.bottom + 8 > top) top = Math.round(rr.bottom + 8);
    });
  }
  const val = top + 'px';
  if (floatsEl.style.top !== val) floatsEl.style.top = val;
}
function syncHudNarrSpace() {
  /* 5단계-C: 세로 화면에서 목표 알약(#questPill)이 HUD 서술줄(#hudNarr) 바로 아래에 오도록 서술줄 높이를 --narrH 로 넘긴다 (0px 겹침) */
  const hud = $('#hud'); if (!hud || !hudNarr) return;
  const vis = !hudNarr.hidden && hudNarr.getClientRects().length > 0;
  const h = vis ? Math.ceil(hudNarr.offsetHeight) + 3 : 0;
  const val = h + 'px';
  if (hud.style.getPropertyValue('--narrH') !== val) hud.style.setProperty('--narrH', val);
  /* 5단계-D: 상단 목표 배너(#objBanner)·연출 지시(#actionCue)가 HUD 서술줄·목표 알약 아래에서 시작하도록
     지금 보이는 HUD(줄·능력치·서술줄·목표 알약)의 가장 아래 좌표를 --hudBottom 으로 넘긴다 (겹침 0px) */
  let bottom = 0;
  if (G.phase !== 'title' && G.phase !== 'prologue' && G.phase !== 'pick') {
    [hud.querySelector('.hud-row'), $('#hudStats'), hudNarr, questPill].forEach(function (el) {
      if (!el || el.hidden || !el.getClientRects().length) return;
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.bottom > bottom) bottom = r.bottom;
    });
  }
  const bval = bottom > 0 ? (Math.ceil(bottom) + 6) + 'px' : '';
  if (app.style.getPropertyValue('--hudBottom') !== bval) {
    if (bval) app.style.setProperty('--hudBottom', bval); else app.style.removeProperty('--hudBottom');
  }
}
function syncHudSpace() {
  syncFloatsPos();
  syncHudNarrSpace();
  syncBottomSpace();
  /* wide/compact HUD: keep the stat pills strictly left of the top-right action buttons */
  const hud = $('#hud'), btns = $('#hudBtns');
  if (!hud || !btns || app.dataset.layout !== 'wide' || G.phase === 'title') { app.style.removeProperty('--hudMax'); return; }
  const avail = Math.max(140, Math.round(btns.offsetLeft - hud.offsetLeft - 8));
  const val = avail + 'px';
  if (app.style.getPropertyValue('--hudMax') !== val) app.style.setProperty('--hudMax', val);
}
function syncBottomSpace() {
  /* 6단계: 카드가 접혀 있을 때 📖 이야기(#btnExpand)가 하단 '숨은 지점 / 자동 탐험 / 다음 지점'(#spotPill) 바 위에
     겹침 0px로 놓이도록 실측 위치를 --expandBottom 으로 넘긴다 (스테이지 하단 - spotPill 상단 + 10px 호흡) */
  let bottom = 16;
  const sp = spotPill;
  if (sp && !sp.hidden && sp.getClientRects().length) {
    const sr = stageWrap.getBoundingClientRect(), pr = sp.getBoundingClientRect();
    if (pr.height > 0 && sr.height > 0) bottom = Math.max(16, Math.ceil(sr.bottom - pr.top) + 10);
  }
  const val = bottom + 'px';
  if (app.style.getPropertyValue('--expandBottom') !== val) app.style.setProperty('--expandBottom', val);
}
/* 장면·선택 카메라 포커스가 주인공을 화면 밖으로 밀어내지 않도록 가시 영역(도크 위 무대) 안으로 보정 */
function limitFocusForActor(f, zoom) {
  let fx = f.x, fy = f.y;
  if (actorVisible() && cam.wh && cam.sh && cam.ww && cam.sw) {
    const s = Math.max(1, zoom || 1) * ((shotCine && shotCine.mode === 'pov') ? 1.26 : 1);
    const dv = dockVisible();
    const cy = dv ? cam.sh * 0.44 : cam.sh / 2, cx = cam.sw / 2;
    const ky = cam.wh * s / 100, kx = cam.ww * s / 100;
    /* 주인공이 가시 무대의 세로 10%~84%·가로 14%~86% 안에 머물도록 포커스만 부드럽게 당긴다 */
    const loY = (cam.sh * 0.10 - cy) / ky, hiY = (cam.sh * 0.84 - cy) / ky;
    const dy = actor.y - fy; if (dy > hiY) fy = actor.y - hiY; else if (dy < loY) fy = actor.y - loY;
    const loX = (cam.sw * 0.14 - cx) / kx, hiX = (cam.sw * 0.86 - cx) / kx;
    const dx = actor.x - fx; if (dx > hiX) fx = actor.x - hiX; else if (dx < loX) fx = actor.x - loX;
  }
  return { x: clamp(fx, 4, 96), y: clamp(fy, 6, 94) };
}
function stageFocusPoint() {
  if (!stageFocus || performance.now() >= stageFocus.until || anyModalOpen() || actor.moving) return null;
  return limitFocusForActor({ x: stageFocus.x, y: stageFocus.y }, stageFocus.zoom);
}
function camFocus() {
  if (outro.on) return { x: 50, y: 48 };
  if (G.phase === 'checkpoint') return { x: 50, y: 49 };
  if (pinOpen) { const v = VIEW_BY_ID[pinOpen.viewId]; const h = v && (v.hotspots || [])[pinOpen.i]; if (h) return { x: h.x, y: h.y }; }
  if (npcOpenIdx >= 0 && npcState[npcOpenIdx]) return { x: npcState[npcOpenIdx].x, y: npcState[npcOpenIdx].y };
  const sf = stageFocusPoint(); if (sf) return sf;
  if (actorVisible()) return { x: actor.x, y: actor.y };
  return { x: 50, y: 50 };
}
function camTarget() {
  const sw = cam.sw, sh = cam.sh, ww = cam.ww, wh = cam.wh, s = shotZoom();
  if (!world.classList.contains('cover') || !ww || !wh) return { x: 0, y: 0, s: s };
  let f = camFocus();
  if (shotCine && shotCine.mode === 'wide' && !pinOpen && npcOpenIdx < 0 && !actor.moving) f = limitFocusForActor({ x: 50, y: 48 }, 1);
  /* 하단 대화 도크가 열려 있으면 무대는 위 가시 영역만 차지한다 — 카메라 Y 초점을 그 안쪽(위로 살짝)에 둔다 */
  const cy = dockVisible() ? sh * 0.44 : sh / 2;
  const tx = ww * s <= sw ? (sw - ww * s) / 2 : clamp(sw / 2 - f.x / 100 * ww * s, sw - ww * s, 0);
  const ty = wh * s <= sh ? (sh - wh * s) / 2 : clamp(cy - f.y / 100 * wh * s, sh - wh * s, 0);
  return { x: tx, y: ty, s: s };
}
function updateCamera(dt, snap) {
  if (!world.classList.contains('cover')) {
    if (world.style.transform) world.style.transform = '';
    cam.x = 0; cam.y = 0; cam.s = 1; cam.init = false; return;
  }
  const t = camTarget();
  if (snap || !cam.init) { cam.x = t.x; cam.y = t.y; cam.s = t.s; cam.init = true; }
  else if (proReduce()) { cam.x = t.x; cam.y = t.y; cam.s = t.s; }
  else {
    const k = Math.min(1, dt * 6.5);
    cam.x += (t.x - cam.x) * k; cam.y += (t.y - cam.y) * k;
    cam.s += (t.s - cam.s) * Math.min(1, dt * 5.2);
    if (Math.abs(t.x - cam.x) < 0.05) cam.x = t.x;
    if (Math.abs(t.y - cam.y) < 0.05) cam.y = t.y;
    if (Math.abs(t.s - cam.s) < 0.0004) cam.s = t.s;
  }
  /* 팬·줌 보간 중에도 항상 월드 경계 안으로 clamp — 16:9 배경 바깥 여백이 한 프레임도 보이지 않는다 */
  if (world.classList.contains('cover') && cam.ww && cam.wh) {
    cam.x = clamp(cam.x, Math.min(0, cam.sw - cam.ww * cam.s), 0);
    cam.y = clamp(cam.y, Math.min(0, cam.sh - cam.wh * cam.s), 0);
  }
  world.style.transform = 'translate3d(' + cam.x.toFixed(2) + 'px,' + cam.y.toFixed(2) + 'px,0) scale(' + cam.s.toFixed(4) + ')';
}
/* depth sorting + soft separation helpers (foot y → z, percent offsets for overlaps) */
function charZ(y, tier) { return (tier || 100) + Math.round(clamp(y, 0, 100) * 100); }

/* ============================================================
   walk network (percent coordinates on 1344×756)
   ============================================================ */
function projectWalk(id, x, y) {
  const lines = WALKS[id] || []; const X = x / 100 * W, Y = y / 100 * H;
  let best = null, bd = 1e18;
  for (let li = 0; li < lines.length; li++) {
    const ln = lines[li];
    for (let i = 0; i < ln.length - 1; i++) {
      const ax = ln[i][0] / 100 * W, ay = ln[i][1] / 100 * H, bx = ln[i + 1][0] / 100 * W, by = ln[i + 1][1] / 100 * H;
      const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
      const u = clamp(((X - ax) * dx + (Y - ay) * dy) / L, 0, 1);
      const qx = ax + dx * u, qy = ay + dy * u, d = Math.hypot(qx - X, qy - Y);
      if (d < bd) { bd = d; best = { x: qx / W * 100, y: qy / H * 100, li: li, si: i, u: u, a: ln[i], b: ln[i + 1], dpx: d }; }
    }
  }
  return best;
}
function nearestOnWalk(id, x, y) { const p = projectWalk(id, x, y); if (!p) return { x: x, y: y }; const q = doorClamp(id, p.x, p.y); if (q.hit) return { x: q.stop[0], y: q.stop[1] }; const t = trunkClamp(id, q.x, q.y); return t.hit ? { x: t.x, y: t.y } : { x: q.x, y: q.y }; }
const WALK_GRAPH = {};
function walkGraph(id) {
  if (WALK_GRAPH[id]) return WALK_GRAPH[id];
  const lines = WALKS[id] || []; const nodes = [], adj = [];
  const px = p => [p[0] / 100 * W, p[1] / 100 * H];
  const findNode = (x, y) => { for (let i = 0; i < nodes.length; i++) if (Math.hypot(nodes[i].x - x, nodes[i].y - y) < 0.02) return i; return -1; };
  for (const ln of lines) for (const p of ln) { if (findNode(p[0], p[1]) < 0) { nodes.push({ x: p[0], y: p[1] }); adj.push([]); } }
  const link = (a, b) => {
    if (a === b || a < 0 || b < 0) return;
    const d = Math.hypot((nodes[a].x - nodes[b].x) / 100 * W, (nodes[a].y - nodes[b].y) / 100 * H);
    if (!adj[a].some(e => e[0] === b)) adj[a].push([b, d]);
    if (!adj[b].some(e => e[0] === a)) adj[b].push([a, d]);
  };
  for (const ln of lines) for (let i = 0; i < ln.length - 1; i++) link(findNode(ln[i][0], ln[i][1]), findNode(ln[i + 1][0], ln[i + 1][1]));
  for (let ni = 0; ni < nodes.length; ni++) {
    for (const ln of lines) for (let i = 0; i < ln.length - 1; i++) {
      const a = findNode(ln[i][0], ln[i][1]), b = findNode(ln[i + 1][0], ln[i + 1][1]);
      if (ni === a || ni === b) continue;
      const A = px([nodes[a].x, nodes[a].y]), B = px([nodes[b].x, nodes[b].y]), Q = px([nodes[ni].x, nodes[ni].y]);
      const dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy || 1;
      const u = clamp(((Q[0] - A[0]) * dx + (Q[1] - A[1]) * dy) / L, 0, 1);
      if (u > 0.04 && u < 0.96 && Math.hypot(Q[0] - (A[0] + dx * u), Q[1] - (A[1] + dy * u)) < 12) { link(ni, a); link(ni, b); }
    }
  }
  const g = { nodes: nodes, adj: adj, lines: lines }; WALK_GRAPH[id] = g; return g;
}
/* connected trail components: used by 자동 탐험 to finish the current trail before bridging to another */
const WALK_COMP = {};
function walkComp(id) {
  if (WALK_COMP[id]) return WALK_COMP[id];
  const g = walkGraph(id); const comp = new Array(g.nodes.length).fill(-1); let c = 0;
  for (let i = 0; i < g.nodes.length; i++) {
    if (comp[i] >= 0) continue;
    const st = [i]; comp[i] = c;
    while (st.length) { const u = st.pop(); for (const e of g.adj[u]) if (comp[e[0]] < 0) { comp[e[0]] = c; st.push(e[0]); } }
    c++;
  }
  const lineComp = g.lines.map(ln => { const ni = g.nodes.findIndex(nd => Math.abs(nd.x - ln[0][0]) < 1e-6 && Math.abs(nd.y - ln[0][1]) < 1e-6); return ni >= 0 ? comp[ni] : -1; });
  return (WALK_COMP[id] = { comp: comp, lineComp: lineComp });
}
function pointComp(id, x, y) { const p = projectWalk(id, x, y); return p ? walkComp(id).lineComp[p.li] : -1; }
/* Every chapter's dirt trails are one connected graph; a target off the network is never reached by
   cutting a straight line across the scenery (no bridge jumps over trees / ponds). */
function walkPath(id, from, to) {
  const lines = WALKS[id] || [];
  if (!lines.length) return [{ x: to.x, y: to.y }];
  const p0 = projectWalk(id, from.x, from.y), p1 = projectWalk(id, to.x, to.y);
  if (!p0 || !p1) return [{ x: to.x, y: to.y }];
  if (p0.li === p1.li && p0.si === p1.si && p1.u >= p0.u) return [{ x: p1.x, y: p1.y }];
  if (p0.li === p1.li && p0.si === p1.si && p1.u < p0.u) return [{ x: p0.a[0], y: p0.a[1] }, { x: p1.x, y: p1.y }];
  const g = walkGraph(id), n = g.nodes.length, S = n, T = n + 1;
  const dist = new Array(n + 2).fill(Infinity), prev = new Array(n + 2).fill(-1), done = new Array(n + 2).fill(false);
  const dpx = (p, q) => Math.hypot((p[0] - q[0]) / 100 * W, (p[1] - q[1]) / 100 * H);
  const nodeOf = (p) => g.nodes.findIndex(nd => Math.abs(nd.x - p[0]) < 1e-6 && Math.abs(nd.y - p[1]) < 1e-6);
  dist[S] = 0; let bestT = Infinity, bestFrom = -1;
  for (let it = 0; it < n + 2; it++) {
    let u = -1, best = Infinity;
    for (let k = 0; k < n + 2; k++) if (!done[k] && dist[k] < best) { best = dist[k]; u = k; }
    if (u < 0) break;
    done[u] = true;
    if (u === S) {
      const na = nodeOf(p0.a), nb = nodeOf(p0.b);
      if (na >= 0 && dist[na] > dpx([g.nodes[na].x, g.nodes[na].y], [p0.x, p0.y])) { dist[na] = dpx([g.nodes[na].x, g.nodes[na].y], [p0.x, p0.y]); prev[na] = S; }
      if (nb >= 0 && dist[nb] > dpx([g.nodes[nb].x, g.nodes[nb].y], [p0.x, p0.y])) { dist[nb] = dpx([g.nodes[nb].x, g.nodes[nb].y], [p0.x, p0.y]); prev[nb] = S; }
      continue;
    }
    if (u < n) {
      const na1 = nodeOf(p1.a), nb1 = nodeOf(p1.b);
      if (u === na1 || u === nb1) {
        const cand = dist[u] + dpx([g.nodes[u].x, g.nodes[u].y], [p1.x, p1.y]);
        if (cand < bestT) { bestT = cand; bestFrom = u; }
      }
      for (const e of g.adj[u]) { if (!done[e[0]] && dist[e[0]] > dist[u] + e[1]) { dist[e[0]] = dist[u] + e[1]; prev[e[0]] = u; } }
    }
  }
  if (bestFrom < 0 || !isFinite(bestT)) return [];      /* unreachable on the trail graph → do not walk */
  const chain = []; let k = bestFrom;
  while (k >= 0 && k !== S) { chain.push({ x: g.nodes[k].x, y: g.nodes[k].y }); k = prev[k]; }
  chain.reverse(); chain.push({ x: p1.x, y: p1.y });
  return chain;
}
function routeFrom(from, pts) {
  const all = filletPts([from].concat(pts), TURN_R); const segs = []; let total = 0;
  for (let i = 0; i < all.length - 1; i++) {
    const a = all[i], b = all[i + 1];
    const l = Math.hypot((b.x - a.x) / 100 * W, (b.y - a.y) / 100 * H);
    if (l < 0.01) continue;
    segs.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, l: l, c0: total }); total += l;
  }
  return { segs: segs, total: total };
}
function routePos(rt, s) {
  for (const sg of rt.segs) { if (s <= sg.c0 + sg.l) { const u = (s - sg.c0) / sg.l; return { x: sg.ax + (sg.bx - sg.ax) * u, y: sg.ay + (sg.by - sg.ay) * u, seg: sg }; } }
  const sg = rt.segs[rt.segs.length - 1]; return { x: sg.bx, y: sg.by, seg: sg };
}
function segClimb(sg) {
  const dx = (sg.bx - sg.ax) / 100 * W, dy = (sg.by - sg.ay) / 100 * H;
  return Math.abs(dy) > Math.abs(dx) * 0.6 && Math.abs(dy) > 14;
}
/* ---------- natural motion helpers: ease-in/out, rounded corners, stride, idle life ---------- */
function easeInOut(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
const TURN_R = 8;      /* px: gentle corner rounding on trail waypoints (≤ ~2.8px inside a 90° bend) */
function filletPts(pts, r) {
  if (!pts || pts.length < 3) return (pts || []).slice();
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const A = pts[i - 1], B = pts[i], C = pts[i + 1];
    const abx = (B.x - A.x) / 100 * W, aby = (B.y - A.y) / 100 * H, bcx = (C.x - B.x) / 100 * W, bcy = (C.y - B.y) / 100 * H;
    const lab = Math.hypot(abx, aby), lbc = Math.hypot(bcx, bcy);
    if (lab < 0.01 || lbc < 0.01) { out.push(B); continue; }
    const ang = Math.acos(clamp((abx * bcx + aby * bcy) / (lab * lbc), -1, 1));
    if (ang < 0.12 || ang > 2.6) { out.push(B); continue; }
    const d = Math.min(r, lab * 0.45, lbc * 0.45);
    const u1x = abx / lab, u1y = aby / lab, u2x = bcx / lbc, u2y = bcy / lbc;
    const p1 = { x: B.x - u1x * d / W * 100, y: B.y - u1y * d / H * 100 };
    const p2 = { x: B.x + u2x * d / W * 100, y: B.y + u2y * d / H * 100 };
    out.push(p1);
    for (let k = 1; k <= 4; k++) {
      const t = k / 5, mt = 1 - t;
      out.push({ x: mt * mt * p1.x + 2 * mt * t * B.x + t * t * p2.x, y: mt * mt * p1.y + 2 * mt * t * B.y + t * t * p2.y });
    }
    out.push(p2);
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function setStride(el, k) {
  const kk = Math.round(clamp(k, 0, 1) * 20) / 20;
  if (el._sk === kk) return; el._sk = kk;
  el.style.setProperty('--strideDur', (0.66 - 0.24 * kk).toFixed(2) + 's');
  el.style.setProperty('--bobK', (0.3 + 0.55 * kk).toFixed(2));
}
/* 클레이 인형이 제자리에서 디디며 도는 방향 전환 (scaleX 즉시 뒤집기 대신 0.27s 3D 회전 + 살짝 숙임)
   작은 좌우 변화(<18px)는 호출부의 히스테리시스로 걸러지고, 실제로 돌 때만 애니메이션이 돌아간다
   3차 패치: 180° 회전은 중간에 스프라이트가 종이처럼 얇아지므로(하와 얆게 보임) — 발밑을 축으로 38°만 기울였다가
   한가운데(TURN_MS/2)에서 좌우(data-face)를 맞바꿔 되돌아온다 (최소 폭 ≈ 79% 유지) */
const TURN_PX = 18, TURN_MS = 272;
function turnFace(o, el, f) {
  if (!el || !o || o.face === f || o._turning) return;
  if (proReduce()) { o.face = f; el.dataset.face = String(f); return; }
  const old = o.face || 1;
  o._turning = 1;
  el.classList.remove('turn', 'turn-l', 'turn-r'); void el.offsetWidth;
  el.classList.add('turn', f > old ? 'turn-r' : 'turn-l');
  /* 한가운데에서 좌우를 맞바꿔 — 양쪽 회전이 거울처럼 이어져 한 번에 돌아선 것처럼 보인다 */
  clearTimeout(o._turnM);
  o._turnM = setTimeout(function () { if (o._turning) { o.face = f; el.dataset.face = String(f); } }, TURN_MS * 0.5);
  clearTimeout(o._turnT);
  o._turnT = setTimeout(function () {
    o.face = f; o._turning = 0; el.dataset.face = String(f); el.classList.remove('turn', 'turn-l', 'turn-r');
  }, TURN_MS);
}
/* 1프레임 dx(픽셀)를 누적해 18px을 넘을 때만 실제로 돈다 (미세 떨림 구간에서 좌우로 파르르 뒤집히지 않게) */
function faceFollow(o, el, dxPx) {
  if (Math.abs(dxPx) < 0.4) return;
  const want = dxPx < 0 ? -1 : 1;
  if (want === o.face) { o._turnAcc = 0; return; }
  if (o._turning) return;
  o._turnAcc = (o._turnAcc || 0) + Math.abs(dxPx);
  if (o._turnAcc >= TURN_PX) { o._turnAcc = 0; turnFace(o, el, want); }
}
/* staggered organic idle: each figurine gets its own breath rhythm + look-around timing */
function initLife(el) {
  if (!el) return;
  const dur = 3.6 + Math.random() * 1.6;
  el.style.setProperty('--breathDur', dur.toFixed(2) + 's');
  el.style.setProperty('--breathDelay', (-Math.random() * dur).toFixed(2) + 's');
  el.style.setProperty('--lift', (-(0.4 + Math.random() * 0.5)).toFixed(2) + 'px');
  el.style.setProperty('--sway', (0.15 + Math.random() * 0.3).toFixed(2) + 'deg');
  el._breathDur = dur;
}
function startGlance(el, o, t) {
  const dir = (Math.random() < 0.5 ? -1 : 1);
  o._lookFace = (dir < 0 ? -1 : 1);
  if (o.face) { o._lookFace = o._lookFace === o.face ? -o.face : o._lookFace; }
  o._lookUntil = t + 1300 + Math.random() * 1200;
  o._nextLook = t + 5200 + Math.random() * 6800;
  el.style.setProperty('--lookDeg', (o._lookFace * 2.2).toFixed(1) + 'deg');
  el.classList.add('look');
}
function endGlance(el, o) {
  if (!o._lookFace) return;
  o._lookFace = 0; el.classList.remove('look');
}
function tickIdleLife(t) {
  if (proReduce()) { if (actor._lookFace) endGlance(actorEl, actor); return; }
  if (actorVisible() && !actor.moving && actorEl.dataset.anim === 'idle' && !keys.size && !anyModalOpen()) {
    if (!actor._lookFace && t >= (actor._nextLook || 0)) startGlance(actorEl, actor, t);
    else if (actor._lookFace && t > (actor._lookUntil || 0)) endGlance(actorEl, actor);
  } else if (actor._lookFace) endGlance(actorEl, actor);
  if (!npcState.length) return;
  for (let i = 0; i < npcState.length; i++) {
    const st = npcState[i];
    if (t < st.pauseUntil || st.el.dataset.anim === 'walk') { if (st._lookFace) endGlance(st.el, st); continue; }
    if (!st._lookFace && !anyModalOpen() && t >= (st._nextLook || 0)) startGlance(st.el, st, t);
    else if (st._lookFace && t > (st._lookUntil || 0)) endGlance(st.el, st);
  }
}

/* ============================================================
   audio — BGM (11 mp3) + Web Audio SFX
   ============================================================ */
const STRIDE = 34, ACTOR_V = 250;
const snd = { cur: null, key: '', vol: 0.6, duck: false, duckT: 0, blocked: false };
let actx = null, noiseBuf = null;
function ac() {
  if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { try { actx = new AC(); } catch (e) { actx = null; } } }
  return actx;
}
function tone(freq, t0, dur, type, gain, freqEnd) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
  if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + Math.min(0.02, dur * 0.25));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.03);
}
function noise(t0, dur, freq, type, gain) {
  const c = ac(); if (!c) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, Math.floor(c.sampleRate * 0.6), c.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = c.createBufferSource(); s.buffer = noiseBuf;
  const f = c.createBiquadFilter(); f.type = type || 'lowpass'; f.frequency.setValueAtTime(freq, t0); f.Q.value = 0.8;
  const g = c.createGain(); g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f); f.connect(g); g.connect(c.destination); s.start(t0); s.stop(t0 + dur + 0.02);
}
function sfx(kind) {
  if (!G.prefs.sound) return;
  const c = ac(); if (!c) return;
  if (c.state === 'suspended') { try { c.resume().catch(() => {}); } catch (e) {} }
  try {
    const t = c.currentTime + 0.005;
    switch (kind) {
      case 'tick': tone(540, t, 0.055, 'triangle', 0.06, 340); noise(t, 0.03, 1700, 'bandpass', 0.028); break;
      case 'start': tone(523.25, t, 0.17, 'sine', 0.075); tone(783.99, t + 0.11, 0.36, 'sine', 0.08); tone(1046.5, t + 0.11, 0.3, 'triangle', 0.026); break;
      case 'pluck': tone(660, t, 0.16, 'triangle', 0.07, 520); break;
      case 'bell': tone(880, t, 0.5, 'sine', 0.07); tone(1320, t, 0.42, 'sine', 0.035); break;
      case 'harvest': [660, 830, 990].forEach((f, i) => tone(f, t + i * 0.07, 0.22, 'triangle', 0.065)); break;
      case 'harp': [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.085, 0.55, 'sine', 0.065)); break;
      case 'thud': tone(74, t, 0.55, 'sine', 0.34, 36); noise(t, 0.2, 190, 'lowpass', 0.17); break;
      case 'divine': [392, 523, 659, 784, 988].forEach((f, i) => tone(f, t + i * 0.04, 1.7, 'sine', 0.042)); tone(1568, t, 1.2, 'sine', 0.018); break;
      case 'chime': [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, t + i * 0.08, 0.9, 'sine', 0.05)); break;
      case 'step_grass': noise(t, 0.06, 1900, 'bandpass', 0.045); break;
      case 'step_dirt': noise(t, 0.06, 650, 'lowpass', 0.065); break;
      case 'step_wood': noise(t, 0.05, 520, 'bandpass', 0.06); tone(150, t, 0.06, 'sine', 0.045, 110); break;
      case 'step_stone': noise(t, 0.045, 2600, 'highpass', 0.05); tone(880, t, 0.03, 'square', 0.018, 620); break;
      case 'step_shore': noise(t, 0.09, 1200, 'bandpass', 0.05); break;
      case 'step_sand': noise(t, 0.07, 950, 'lowpass', 0.05); break;
      case 'page': noise(t, 0.05, 3000, 'highpass', 0.022); break;
      case 'error': tone(180, t, 0.18, 'sawtooth', 0.045, 140); break;
    }
  } catch (e) {}
}
function targetVol() { return snd.duck ? snd.vol * 0.28 : snd.vol; }
function fadeTo(a, v, ms) {
  if (!a) return; cancelAnimationFrame(a._fade); const t0 = performance.now(), v0 = a.volume;
  const step = (t) => { const u = Math.min(1, (t - t0) / ms); const vv = clamp(v0 + (v - v0) * u, 0, 1); try { a.volume = vv; } catch (e) {} if (u < 1) a._fade = requestAnimationFrame(step); };
  a._fade = requestAnimationFrame(step);
}
function sndDuck(on, ms) {
  snd.duck = on; if (snd.cur) fadeTo(snd.cur, targetVol(), 380);
  clearTimeout(snd.duckT); if (on) snd.duckT = setTimeout(() => { snd.duck = false; if (snd.cur) fadeTo(snd.cur, targetVol(), 700); }, ms || 4000);
}
function switchTrack(key) {
  const old = snd.cur; if (old) { fadeTo(old, 0, 500); setTimeout(() => { try { old.pause(); } catch (e) {} }, 560); }
  snd.key = key; snd.cur = null;
  if (!key || !G.prefs.sound) return;
  const a = new Audio('audio/' + key + '.mp3'); a.loop = true; a.preload = 'auto'; a.volume = 0; a.dataset.key = key;
  snd.cur = a;
  try { const p = a.play(); if (p && p.catch) p.catch(() => { snd.blocked = true; }); } catch (e) {}
  fadeTo(a, targetVol(), 900);
}
function desiredBgm() {
  switch (G.phase) {
    case 'title': return 'journey_hope';
    case 'pick': case 'prologue': return 'creation_awe';
    case 'checkpoint': return 'journey_hope';
    case 'explore': return curView().bgm || '';
    case 'intro': return curChapter().bgm || '';
    case 'scene': case 'result': case 'crisis': { const sc = curChapter().scenes[G.scene]; return (sc && sc.bgm) || curChapter().bgm || ''; }
    default: return '';
  }
}
function syncBgm() {
  const key = desiredBgm();
  if (!G.prefs.sound) {
    if (snd.cur && !snd.cur.paused) { try { snd.cur.pause(); } catch (e) {} }
    if (snd.key !== key) snd.key = key;
    return;
  }
  if (!snd.cur || snd.key !== key || snd.cur.dataset.key !== key) switchTrack(key);
  else if (snd.cur.paused) { try { const p = snd.cur.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} fadeTo(snd.cur, targetVol(), 600); }
}
function sndUnlock() {
  const c = ac(); if (c && c.state === 'suspended') { try { c.resume().catch(() => {}); } catch (e) {} }
  if (G.prefs.sound && snd.key && (!snd.cur || snd.cur.paused)) syncBgm();
  /* 모바일: 첫 탭에서 소리 있는 <video> 재생이 막혔었다면 이번 제스처에서 소리를 되살린다 */
  if (G.prefs.sound && G.phase === 'prologue') {
    const pv = proVideoEl();
    if (pv && pv.muted && pv.getAttribute('src') && !proVidFailed && !proIsCard(G.proBeat | 0)) { pv.muted = false; pv.defaultMuted = false; if (pv.paused && !pv.ended) proPlayVideo(); }
  }
}
function toggleSound() {
  G.prefs.sound = !G.prefs.sound; savePrefs();
  if (!G.prefs.sound) { voiceStop('mute'); if (snd.cur) { try { snd.cur.pause(); } catch (e) {} } }
  else { sndUnlock(); syncBgm(); sfx('pluck'); }
  if (G.phase === 'prologue') {
    const pv = proVideoEl(), card = proIsCard(G.proBeat | 0);
    if (!G.prefs.sound) { if (pv) { pv.muted = true; pv.defaultMuted = true; } }     /* M 음소거: 영상 속 더빙도 <video>.muted = true 로 함께 정지 */
    else if (!card) {
      if (proVideoUsable() && pv) { proApplyMute(); voiceDuckSet(true); if (pv.paused && !pv.ended) proPlayVideo(); }
      else voicePlay('pro' + clamp(G.proBeat | 0, 0, PRO_CLIPS.length - 1));
    }
  }
  updateSoundUI(); toast(G.prefs.sound ? '🔊 소리 켜짐 (M)' : '🔇 소리 꺼짐 (M)');
}
function updateSoundUI() {
  if (edenChoiceAudio) edenChoiceAudio.muted = !G.prefs.sound;
  btnSound.innerHTML = svg(G.prefs.sound ? 'soundOn' : 'soundOff');
  btnSound.setAttribute('aria-pressed', G.prefs.sound ? 'true' : 'false');
  btnSound.setAttribute('aria-label', G.prefs.sound ? '소리 끄기 (M)' : '소리 켜기 (M)');
  const mi = $('#miSound'); if (mi) mi.setAttribute('aria-pressed', G.prefs.sound ? 'true' : 'false');
  const mr = $('#miReduce'); if (mr) mr.setAttribute('aria-pressed', G.prefs.reduce ? 'true' : 'false');
  app.dataset.reduce = proReduce() ? '1' : '0';     /* 「모션 줄이기」 + prefers-reduced-motion → CSS/Canvas 연출 정지 */
}

/* ============================================================
   한국어 더빙 MP3 (audio/dub/) — 오프닝 6편 · 하와 창조 · 아담 첫 문답
   · BGM 더킹: 음성 재생 중 BGM 볼륨 28% (25~35% 범위) → 끝나면 원래 볼륨으로 복귀
   · 음소거 상태·브라우저 자동재생 정책: 재생 실패는 조용히 기록만 하고 콘솔 오류 0 유지
   ============================================================ */
const DUB_DIR = 'audio/dub/';
const DUB_FILES = {
  pro0: '01_light.mp3', pro1: '02_land.mp3', pro2: '03_plants.mp3', pro3: '04_sky.mp3', pro4: '05_creatures.mp3', pro5: '06_animals.mp3',
  eve: '07_eve_creation.mp3', breath: '08_adam_breath.mp3'
};
/* 핵심 명장면 10개 더빙 (audio/dub/01_eden_fruit.mp3 … 10_joseph_reunion.mp3) — 기존 8종 + 신규 10종 = 총 18종 */
KEY_DUBS.forEach(function (k) { if (k.file) DUB_FILES[k.key] = k.file; });
const DUB_DUCK_RATIO = 0.28;
const voice = { el: null, key: '', playing: false, ok: {}, fail: {}, log: [] };
/* 다음 장면에 쓸 더빙 MP3를 미리 받아 두는 캐시 (오프닝 다음 편 전환 딜레이 제거) */
const dubPre = {};
function preloadDub(key) {
  const file = DUB_FILES[key]; if (!file || dubPre[key]) return;
  try { const a = new Audio(); a.preload = 'auto'; a.src = DUB_DIR + file; try { a.load(); } catch (e) {} dubPre[key] = a; } catch (e) {}
}
function voiceLog(ev, key, extra) {
  voice.log.push(Object.assign({ t: Math.round(performance.now()), ev: ev, key: key || voice.key, src: DUB_FILES[key || voice.key] || '' }, extra || {}));
  if (voice.log.length > 80) voice.log.shift();
}
function voiceDuckSet(on) {
  clearTimeout(snd.duckT);
  snd.duck = !!on;
  if (snd.cur) fadeTo(snd.cur, on ? snd.vol * DUB_DUCK_RATIO : snd.vol, on ? 240 : 680);
}
function voiceStop(reason) {
  const a = voice.el, k = voice.key, was = voice.playing;
  voice.el = null; voice.playing = false; voice.key = '';
  if (a) { try { a.pause(); a.removeAttribute('src'); a.load(); } catch (e) {} }
  if (snd.duck) voiceDuckSet(false);
  if (k) voiceLog('stop', k, { reason: reason || '', wasPlaying: was });
}
function voicePlay(key, opts) {
  const file = DUB_FILES[key]; if (!file) return;
  if (!G.prefs.sound) { voiceLog('skip-muted', key); return; }
  if (voice.el) voiceStop('switch');
  let a = dubPre[key];
  if (a) delete dubPre[key]; else a = new Audio(DUB_DIR + file);
  a.preload = 'auto';
  voice.el = a; voice.key = key; voice.playing = false;
  voiceDuckSet(true);
  a.addEventListener('ended', function () {
    if (voice.el !== a) return;
    voice.el = null; voice.playing = false; voice.key = '';
    voiceDuckSet(false);
    voiceLog('ended', key, { dur: Math.round((a.duration || 0) * 100) / 100 });
  });
  a.addEventListener('error', function () {
    if (voice.el !== a) return;
    voice.el = null; voice.playing = false; voice.key = '';
    if (snd.duck) voiceDuckSet(false);
    voiceLog('error', key);
  });
  let p = null;
  try { p = a.play(); } catch (e) { voiceLog('blocked', key, { msg: String(e && e.name || e) }); }
  if (p && p.then) {
    p.then(function () {
      if (voice.el !== a) return;
      voice.playing = true; voice.ok[key] = (voice.ok[key] || 0) + 1;
      voiceLog('play', key, { dur: Math.round((a.duration || 0) * 100) / 100, replay: !!(opts && opts.replay) });
    }).catch(function (err) {
      if (voice.el !== a) return;
      voice.el = null; voice.playing = false; voice.key = '';
      if (snd.duck) voiceDuckSet(false);
      voice.fail[key] = (voice.fail[key] || 0) + 1;
      voiceLog('blocked', key, { msg: String(err && err.name || err) });
    });
  }
}

/* ============================================================
   2차 통합 패치 — 무대 연출 큐 v2(ambient_fx·mood_palette·beats) · 핵심 명장면 더빙 10종
   · 장 마무리 말씀 오버레이 · 큰 전환점 IF 마음 남기기 · 창세기 50장 열린 마무리 엔딩
   ============================================================ */
/* ---------- 1) 10개 무대 Canvas 경량 연출 큐 (stage_direction.js) ---------- */
const SD = { key: '', stage: '', on: false, types: [], particles: [], count: 0, dpr: 1, w: 0, h: 0, last: 0, mood: 'default', palette: null, lastBeat: null, lastOutro: null, built: '' };
const CHAPTER_OUTRO_MS = 2900;
let outro = { on: false, ch: 0, t0: 0, dur: CHAPTER_OUTRO_MS, next: null, tm: 0, tm2: 0, clicked: false, auto: false };
let endingT0 = 0;
function hexA(hex, a) {
  const h = String(hex || '').replace('#', ''); const v = h.length === 3 ? h.split('').map(function (c) { return c + c; }).join('') : h;
  const n = parseInt(v, 16); if (isNaN(n)) return 'rgba(255,255,255,' + a + ')';
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}
function lowEndDevice() { try { const c = navigator.hardwareConcurrency || 8, m = navigator.deviceMemory || 8; return c <= 4 || m <= 4; } catch (e) { return false; } }
function mobileLike() { return app.dataset.touch === '1' || app.dataset.layout === 'portrait' || app.dataset.compact === '1' || (window.innerWidth || 0) < 900; }
function anyVideoPlaying() {
  const vs = ['#sceneVideo', '#proVideo', '#eveVideo'].map(function (s) { return $(s); });
  for (let i = 0; i < vs.length; i++) { const v = vs[i]; if (v && !v.hidden && !v.paused && !v.ended && v.readyState >= 2) return true; }
  return false;
}
/* 모바일·<video> 재생 중에는 Canvas DPR 1로 제한 (proCanvas·ambient_fx 공용) */
function fxDpr() { if (mobileLike() || anyVideoPlaying()) return 1; return Math.min(1.5, window.devicePixelRatio || 1); }
function stageDirKeyFor(viewId) { const k = SDIR_MAP[viewId] || viewId; return SDIR_STAGES[k] ? k : ''; }
function stageDirId() {
  if (G.phase === 'title' || G.phase === 'pick' || G.phase === 'prologue') return '';
  return stageDirKeyFor(curView().id);
}
function stageDirNow() { const k = stageDirId(); return k ? SDIR_STAGES[k] : null; }
function stageMoodState() {
  if (outro.on) return 'dawn';
  if (G.phase === 'checkpoint') return 'dawn';
  if (G.phase === 'result') {
    const c = G.pending && getChoice(G.pending);
    if (c) {
      const fx = c.fx || {}, tag = c.tag || '';
      const neg = ((fx.hp || 0) < 0 || (fx.food || 0) < 0);
      if (neg) return 'tension';
      if (tag === 'heart' || tag === 'kind' || (fx.hp || 0) > 0 || (fx.food || 0) > 0) return 'grace';
    }
    return 'default';
  }
  const m = G.phase === 'explore' ? (curView().mood || '') : (G.phase === 'scene' || G.phase === 'intro' || G.phase === 'crisis' ? (curScene().mood || curView().mood || '') : '');
  if (m === 'tension' || m === 'danger' || m === 'storm') return 'tension';
  if (m === 'dawn') return 'dawn';
  return 'default';
}
function applyStagePalette() {
  const key = stageDirId(), st = key ? SDIR_STAGES[key] : null;
  const mood = stageMoodState();
  const pal = st && st.mood_palette ? (st.mood_palette[mood] || st.mood_palette.default) : null;
  SD.mood = mood; SD.palette = pal; SD.stage = key;
  const mf = $('#moodFx'), mv = $('#moodVig');
  const hiddenPhase = G.phase === 'title' || G.phase === 'pick' || G.phase === 'prologue';
  if (mf) {
    if (!pal || hiddenPhase) { mf.style.opacity = '0'; }
    else {
      mf.style.backgroundColor = pal.overlay || 'transparent';
      mf.style.mixBlendMode = pal.blend || 'soft-light';
      mf.style.opacity = String(pal.alpha != null ? pal.alpha : 0.08);
      mf.dataset.mood = mood; mf.dataset.tempK = String(pal.temp_k || 5600);
    }
  }
  if (mv) {
    if (!pal || hiddenPhase) mv.style.opacity = '0';
    else { const vig = clamp(pal.vignette != null ? pal.vignette : 0.1, 0, 0.4); mv.style.opacity = '1'; mv.style.background = 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 46%, rgba(0,0,0,' + vig + ') 100%)'; }
  }
}
function ambientBuild(key) {
  const st = SDIR_STAGES[key]; SD.particles = []; SD.types = []; SD.count = 0; SD.built = key;
  if (!st || !st.ambient_fx || !st.ambient_fx.length) return;
  const cap = SDIR_RENDER.max_particles || 40;
  const raw = st.ambient_fx.map(function (f) { return Math.max(0, f.count | 0); });
  const sum = raw.reduce(function (a, b) { return a + b; }, 0);
  const scale = sum > cap ? cap / sum : 1;
  const low = lowEndDevice() ? 0.5 : 1;          /* low_end: count 50% */
  st.ambient_fx.forEach(function (f) {
    const n = Math.max(1, Math.round((f.count | 0) * scale * low));
    if (SD.types.indexOf(f.type) < 0) SD.types.push(f.type);
    const reg = f.region_pct || { x: 0, y: 0, w: 100, h: 100 };
    for (let i = 0; i < n; i++) {
      SD.particles.push({ f: f, reg: reg, sx: Math.random(), sy: Math.random(), v: rnd(f.speed_px_s[0], f.speed_px_s[1]),
        s: rnd(f.size_px[0], f.size_px[1]), a: rnd(f.alpha[0], f.alpha[1]), ph: rnd(0, 6.283), dir: Math.random() < 0.5 ? -1 : 1 });
    }
  });
  SD.count = SD.particles.length;
}
function ambientSize() {
  const cv = $('#ambientFx'); if (!cv) return;
  const sw = Math.max(1, stageWrap.clientWidth), sh = Math.max(1, stageWrap.clientHeight);
  const dpr = fxDpr();
  const w = Math.round(sw * dpr), h = Math.round(sh * dpr);
  if (cv.width !== w || cv.height !== h || SD.dpr !== dpr) { cv.width = w; cv.height = h; }
  SD.dpr = dpr; SD.w = w; SD.h = h;
}
function ambientEnsure() {
  const cv = $('#ambientFx'); if (!cv) return;
  const key = stageDirId();
  const on = !!key && ['intro', 'scene', 'result', 'crisis', 'checkpoint', 'explore'].includes(G.phase);
  if (SD.key !== key) { SD.key = key; ambientBuild(key); }
  const run = on && !proReduce() && SD.particles.length > 0;
  SD.on = run;
  if (!run) {
    const ctx = cv.getContext && cv.getContext('2d'); if (ctx && (cv.width || cv.height)) ctx.clearRect(0, 0, cv.width, cv.height);
    if (!cv.hidden) cv.hidden = true;
    return;
  }
  if (cv.hidden) cv.hidden = false;
  ambientSize();
}
function tickAmbient(t) {
  if (!SD.on) return;
  const cv = $('#ambientFx'); if (!cv || cv.hidden || proReduce()) return;
  const capMs = 1000 / (SDIR_RENDER.fps_cap || 30);
  if (SD.last && t - SD.last < capMs - 0.8) return;
  const dt = Math.min(0.1, Math.max(0.001, (t - (SD.last || t)) / 1000)); SD.last = t;
  if (SD.dpr !== fxDpr() || cv.width !== Math.round(stageWrap.clientWidth * SD.dpr)) ambientSize();
  const ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
  const Wd = cv.width, Hd = cv.height, k = Hd / 756;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = SDIR_RENDER.particle_blend || 'source-over';
  ctx.clearRect(0, 0, Wd, Hd);
  for (let i = 0; i < SD.particles.length; i++) {
    const p = SD.particles[i], f = p.f, reg = p.reg;
    const rx = reg.x / 100 * Wd, ry = reg.y / 100 * Hd, rw = reg.w / 100 * Wd, rh = reg.h / 100 * Hd;
    const sp = p.v * k, col = f.color || '#ffffff';
    if (f.type === 'rain') {
      p.sy += sp * dt / Math.max(1, rh); p.sx += sp * 0.16 * dt / Math.max(1, rw);
      if (p.sy > 1) { p.sy -= 1; p.sx = Math.random(); }
      if (p.sx > 1) p.sx -= 1;
      const x = rx + p.sx * rw, y = ry + p.sy * rh, len = Math.max(4, p.s * k * 2.1);
      ctx.globalAlpha = p.a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 1.05 * k);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * 0.16, y + len); ctx.stroke();
    } else if (f.type === 'mist') {
      p.sx += p.dir * sp * dt / Math.max(1, rw);
      if (p.sx > 1.15) p.sx = -0.15; else if (p.sx < -0.15) p.sx = 1.15;
      const x = rx + p.sx * rw, y = ry + p.sy * rh, r = Math.max(6, p.s * k * 1.5);
      const al = p.a * (0.78 + 0.22 * Math.sin(t / 2600 + p.ph));
      ctx.globalAlpha = 1;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, hexA(col, al)); g.addColorStop(0.55, hexA(col, al * 0.5)); g.addColorStop(1, hexA(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    } else if (f.type === 'embers') {
      p.sy -= sp * dt / Math.max(1, rh); p.sx += Math.sin(t / 900 + p.ph) * 0.018 * dt;
      if (p.sy < -0.05) { p.sy = 1.05; p.sx = Math.random(); }
      if (p.sx > 1) p.sx -= 1; else if (p.sx < 0) p.sx += 1;
      const x = rx + p.sx * rw, y = ry + p.sy * rh, fl = 0.55 + 0.45 * Math.sin(t / 260 + p.ph);
      ctx.globalAlpha = p.a * fl; ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.8, p.s * k * 1.1), 0, 6.2832); ctx.fill();
    } else if (f.type === 'dust') {
      p.sx += p.dir * sp * 0.5 * dt / Math.max(1, rw); p.sy += Math.sin(t / 1700 + p.ph) * 0.012 * dt;
      if (p.sx > 1.05) p.sx = -0.05; else if (p.sx < -0.05) p.sx = 1.05;
      if (p.sy > 1) p.sy -= 1; else if (p.sy < 0) p.sy += 1;
      const x = rx + p.sx * rw, y = ry + p.sy * rh;
      ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(t / 1500 + p.ph)); ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.7, p.s * k), 0, 6.2832); ctx.fill();
    } else if (f.type === 'golden_motes') {
      p.sy -= sp * dt / Math.max(1, rh); p.sx += Math.sin(t / 1900 + p.ph) * 0.022 * dt;
      if (p.sy < 0) { p.sy = 1; p.sx = Math.random(); }
      if (p.sx > 1) p.sx -= 1; else if (p.sx < 0) p.sx += 1;
      const x = rx + p.sx * rw, y = ry + p.sy * rh;
      const tw = 0.32 + 0.68 * Math.pow(Math.max(0, Math.sin(t / 1350 + p.ph)), 2);
      ctx.globalAlpha = p.a * tw; ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.7, p.s * k), 0, 6.2832); ctx.fill();
      ctx.globalAlpha = p.a * tw * 0.28;
      ctx.beginPath(); ctx.arc(x, y, Math.max(1.8, p.s * k * 2.6), 0, 6.2832); ctx.fill();
    } else if (f.type === 'water_shimmer') {
      p.sx += sp * 0.6 * dt / Math.max(1, rw); if (p.sx > 1) p.sx -= 1;
      const x = rx + p.sx * rw, y = ry + p.sy * rh;
      const tw = Math.pow(Math.max(0, Math.sin(t / (620 + (i % 5) * 140) + p.ph)), 2);
      ctx.globalAlpha = p.a * (0.22 + 0.78 * tw); ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(x, y, Math.max(2.2, p.s * k * 0.95), Math.max(0.7, 0.85 * k), 0, 0, 6.2832); ctx.fill();
    } else if (f.type === 'star_twinkle') {
      const tw = 0.22 + 0.78 * Math.pow(Math.max(0, Math.sin(t / (920 + (i % 7) * 270) + p.ph)), 2);
      const x = rx + p.sx * rw, y = ry + p.sy * rh;
      ctx.globalAlpha = p.a * tw; ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.7, p.s * k), 0, 6.2832); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}
/* camera_beats / actor_beats — 기존 SCENE_FOCUS·CHOICE_REACT와 결합 (meta.camera.clamp: 50/zoom <= x,y <= 100-50/zoom) */
function stageCamBeat(cb) {
  const z = Math.max(1, Math.min(1.2, cb.zoom || 1)); const lo = 50 / z, hi = 100 - lo;
  return { x: clamp(cb.x, lo, hi), y: clamp(cb.y, lo, hi), zoom: z, ms: cb.ms || 800 };
}
function stageBeatKey(tag) { return (tag === 'if' || tag === 'heart' || tag === 'bold' || tag === 'wise') ? tag : ''; }
function stageDirBeatFor(tag) {
  const st = stageDirNow(); const key = stageBeatKey(tag); if (!st || !key) return null;
  return { key: key, cam: (st.camera_beats && st.camera_beats[key]) || null, actor: (st.actor_beats && st.actor_beats[key]) || null };
}
function stageRecordBeat(kind, data) { SD.lastBeat = Object.assign({ kind: kind, t: Math.round(performance.now()) }, data || {}); }
/* ---------- 2) 핵심 명장면 10개 더빙 (audio/dub/) ---------- */
function keyDubFor(ch, sc) { return KEY_DUB_BY_SCENE[(ch | 0) + '-' + (sc | 0)] || null; }
function currentKeyDub() { return (G.phase === 'scene') ? keyDubFor(G.ch, G.scene) : null; }
function nextKeyDubKey(ch, sc) {
  let best = null;
  for (let i = 0; i < KEY_DUBS.length; i++) {
    const k = KEY_DUBS[i];
    if (k.ch > ch || (k.ch === ch && k.scene > sc)) { if (!best || k.ch < best.ch || (k.ch === best.ch && k.scene < best.scene)) best = k; }
  }
  return best ? best.key : '';
}
function updateKeyDubUI() {
  const kd = currentKeyDub();
  const btn = $('#btnDubReplay');
  const show = !!kd && G.phase === 'scene' && G.tab === 'story';
  if (btn) {
    if (btn.hidden === show) btn.hidden = !show;
    if (kd) { btn.dataset.dub = kd.key; btn.title = kd.title + ' · ' + kd.ref; btn.setAttribute('aria-label', kd.title + ' 더빙 다시 듣기'); }
  }
  const val = kd ? kd.key : '';
  if ((app.dataset.keydub || '') !== val) app.dataset.keydub = val;
}
function startKeyDubIfNeeded() {
  updateKeyDubUI();
  const kd = currentKeyDub(); if (!kd) return;
  const k = 'kd:' + (G.ch | 0) + '-' + (G.scene | 0);
  if (_seenCue[k]) return;
  _seenCue[k] = 1;
  voicePlay(kd.key);
  const nx = nextKeyDubKey(G.ch, G.scene); if (nx) preloadDub(nx);
}
function replayKeyDub() {
  const kd = currentKeyDub(); if (!kd) return;
  if (!G.prefs.sound) { toast('🔇 소리가 꺼져 있어요 · M 을 눌러 켜 주세요'); return; }
  sfx('tick'); voicePlay(kd.key, { replay: true });
}
/* ---------- 3) 장 마무리 말씀 오버레이 (모든 11개 장) ---------- */
function outroZoom() { const u = easeInOut(clamp((performance.now() - outro.t0) / outro.dur, 0, 1)); return 1 + 0.12 * (1 - u); }
function endingZoom() { const t = clamp((performance.now() - (endingT0 || performance.now())) / 7000, 0, 1); return 1 + 0.10 * (1 - easeInOut(t)); }
function chapterVerseFor(chIdx) {
  const ch = CHAPTERS[clamp(chIdx | 0, 0, CHAPTERS.length - 1)];
  const v = ch && CHAPTER_VERSES[ch.id];
  if (v && v.text) return { text: v.text, ref: v.ref || '' };
  return { text: (ch && ch.verse) || '', ref: '' };
}
function startChapterOutro(nextFn) {
  if (outro.on) return;
  const el = $('#chVerse');
  if (!el) { if (nextFn) nextFn(); return; }
  const ch = curChapter(); const v = chapterVerseFor(G.ch);
  clearTimeout(outro.tm); clearTimeout(outro.tm2);
  outro.on = true; outro.ch = G.ch; outro.t0 = performance.now(); outro.dur = CHAPTER_OUTRO_MS; outro.next = nextFn || null; outro.clicked = false; outro.auto = false;
  clearStageFocus();
  const k = $('#chVerseKicker'), t = $('#chVerseText'), r = $('#chVerseRef');
  if (k) k.textContent = (ch.num || '') + ' · ' + (ch.name || '') + ' — 장 마무리';
  if (t) t.textContent = v.text || '';
  if (r) r.textContent = v.ref ? ('성경 이야기 · ' + v.ref) : '성경 이야기';
  app.dataset.chverse = '1';
  syncKfPause();
  if (voice.el) voiceStop('chapter-outro');
  if (objBannerEl) { objBannerEl.hidden = true; objBannerEl.classList.remove('on'); }
  if (monologueEl) { monologueEl.hidden = true; monologueEl.classList.remove('on'); }
  if (actionCueEl) { actionCueEl.hidden = true; actionCueEl.classList.remove('on'); }
  if (G.prefs.sound) sndDuck(true, CHAPTER_OUTRO_MS - 400);
  el.hidden = false; el.classList.remove('on', 'out'); void el.offsetWidth; el.classList.add('on');
  el.setAttribute('aria-hidden', 'false');
  sfx('chime');
  outro.tm = setTimeout(function () { finishChapterOutro(false); }, outro.dur);
}
function finishChapterOutro(clicked) {
  if (!outro.on) return;
  outro.on = false; outro.clicked = !!clicked; outro.auto = !clicked;
  clearTimeout(outro.tm);
  syncKfPause();
  const el = $('#chVerse');
  if (el) { el.classList.remove('on'); el.classList.add('out'); outro.tm2 = setTimeout(function () { if (!outro.on) { el.hidden = true; el.classList.remove('out'); app.dataset.chverse = '0'; syncKfPause(); } }, 340); el.setAttribute('aria-hidden', 'true'); }
  /* data-chverse는 페이드아웃(340ms)이 끝난 뒤에 끈다 — 말씀 자막이 사라지는 동안에도 캐릭터 이름표·말풍선이 절대 겹치지 않도록 */
  if (!el) app.dataset.chverse = '0';
  SD.lastOutro = { ch: outro.ch, clicked: !!clicked, auto: !clicked, ms: Math.round(performance.now() - outro.t0) };
  const fn = outro.next; outro.next = null;
  if (fn) fn();
}
/* ---------- 4) 큰 전환점 IF — 선택형 마음 남기기 (기억·후회·기도) ---------- */
const memState = { open: false, ifId: '', tab: 'remember', text: '' };
let lastAfterglow = null, afterT = 0;
function memoryLabel(kind) { let out = kind === 'regret' ? '후회' : kind === 'pray' ? '기도' : '기억'; MEMORY_TABS.forEach(function (t) { if (t.id === kind) out = t.label; }); return out; }
function memoryPrompt(kind) {
  return kind === 'regret' ? '그때 이랬더라면… 하고 마음에 걸린 것을 한 줄로 적어 보세요.'
    : kind === 'pray' ? '이 장면을 지나며 드리고 싶은 기도를 한 줄로 적어 보세요.'
    : '이 장면에서 마음에 남기고 싶은 것을 한 줄로 적어 보세요.';
}
function renderIfMemory() {
  const box = $('#ifMemory'); if (!box) return;
  const mp = MEMORY_POINTS[memState.ifId] || {};
  const tabs = $('#ifmTabs'), sub = $('#ifmSub'), pr = $('#ifmPrompt'), rec = $('#ifmRec'), inp = $('#ifmInput');
  if (sub) sub.textContent = (mp.label || '') + ' · ' + (memoryLabel(memState.tab));
  if (tabs) tabs.innerHTML = MEMORY_TABS.map(function (t) {
    return '<button class="ifm-tab' + (t.id === memState.tab ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (t.id === memState.tab) + '" data-ifmem="tab" data-tab="' + esc(t.id) + '">' + esc(t.label) + '</button>';
  }).join('');
  if (pr) pr.textContent = memoryPrompt(memState.tab);
  const line = (mp.rec && mp.rec[memState.tab]) || '';
  if (rec) { rec.hidden = !line; rec.innerHTML = line ? '<span class="ifm-rec-k">추천 한 줄</span><span class="ifm-rec-t">' + esc(line) + '</span>' : ''; }
  if (inp) { if (inp.value !== memState.text) inp.value = memState.text; inp.placeholder = '한 줄로 마음을 남겨 보세요 (비워 두고 추천 문장을 눌러도 좋아요)'; }
}
function openIfMemory() {
  const o = ifStageState; if (!o || !MEMORY_POINTS[o.id]) return;
  memState.open = true; memState.ifId = o.id; memState.tab = MEMORY_TABS[0] ? MEMORY_TABS[0].id : 'remember'; memState.text = '';
  const st = $('#ifStage'), box = $('#ifMemory'); if (!st || !box) return;
  renderIfMemory();
  box.hidden = false; box.setAttribute('aria-hidden', 'false');
  st.classList.add('composing');
  sfx('page');
  setTimeout(function () { const inp = $('#ifmInput'); if (inp && !mobileLike()) { try { inp.focus(); } catch (e) {} } }, 120);
}
function closeIfMemory() {
  memState.open = false;
  const box = $('#ifMemory'), st = $('#ifStage');
  if (box) { box.hidden = true; box.setAttribute('aria-hidden', 'true'); }
  if (st) st.classList.remove('composing');
}
function setIfMemoryTab(tab) {
  if (!MEMORY_TABS.some(function (t) { return t.id === tab; })) return;
  memState.tab = tab; renderIfMemory(); sfx('tick');
}
function ifMemoryInput(v) { memState.text = String(v || '').slice(0, 80); }
function saveIfMemory() {
  const o = ifStageState; if (!o || !memState.open) return;
  const inp = $('#ifmInput');
  const text = String((inp && inp.value) || memState.text || '').trim().slice(0, 80);
  if (!text) { toast('한 줄을 적거나 추천 문장을 골라 주세요'); sfx('error'); return; }
  const ch = curChapter(), kind = memState.tab, mp = MEMORY_POINTS[o.id] || {};
  const rec = { id: 'm' + Date.now(), ifId: o.id, ch: ch.id, chNum: ch.num || '', chName: ch.name || '', scene: G.scene, kind: kind, kindLabel: memoryLabel(kind), pointLabel: mp.label || '', text: text, at: Date.now() };
  if (!Array.isArray(G.memories)) G.memories = [];
  G.memories.push(rec);
  writeLS(LSK.memories, G.memories.slice(-120));
  G.journal.push({ kind: 'memory', ch: ch.id, scene: G.scene, title: '마음 남기기', choice: text, result: (mp.label || ''), memKind: kind, memLabel: memoryLabel(kind) });
  G.afterglow = rec;
  saveAll(); updateBadges();
  closeIfMemory();
  ifStageNext(o);
  sfx('bell');
}
function showAfterglow(rec) {
  const el = $('#afterBanner'); if (!el || !rec) return;
  lastAfterglow = rec;
  el.innerHTML = '<span class="ab-k">마음에 남긴 ' + esc(rec.kindLabel || memoryLabel(rec.kind)) + '</span><span class="ab-t">“' + esc(rec.text) + '”</span>';
  el.hidden = false; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(afterT); afterT = setTimeout(function () { el.classList.remove('on'); setTimeout(function () { if (!el.classList.contains('on')) el.hidden = true; }, 420); }, 2800);
}
/* ---------- 5) 창세기 50장 열린 마무리 엔딩 도우미 ---------- */
function endingStats() {
  const gotIfs = IF_ORDER.filter(function (id) { return G.ifs.includes(id); });
  const bookChs = CHAPTERS.filter(function (c) { return c._book === (curChapter()._book); });
  return { chapters: bookChs.length, scenes: TOTAL_SCENES, picks: G.picks, ifs: gotIfs.length, ifTotal: IF_ORDER.length, ifStore: IFSTORE_TOTAL, helped: helpedNames().length };
}
function endingMemoriesHTML() {
  const ms = (G.memories || []);
  if (!ms.length) return '';                     /* 아무것도 안 남겼으면 빈 박스 없이 담백하게 생략 */
  let h = '<section class="cp-sec cp-memories" id="cpMemories"><h4><span>내가 남긴 마음</span><small>' + ms.length + '줄</small></h4><ul class="cp-mem-list">';
  ms.forEach(function (m) {
    h += '<li class="cp-mem k-' + esc(m.kind || 'remember') + '"><span class="cpm-k">' + esc(m.kindLabel || memoryLabel(m.kind)) + '</span><span class="cpm-t">“' + esc(m.text) + '”</span>' + (m.pointLabel ? '<span class="cpm-w">' + esc(m.pointLabel) + '</span>' : '') + '</li>';
  });
  return h + '</ul></section>';
}

/* ============================================================
   view helpers
   ============================================================ */
function displayViewIdx() {
  if (G.phase === 'explore') return clamp(G.exploreCh, 0, VIEWS.length - 1);
  if (G.phase === 'checkpoint') return VIEWS.length - 1;
  if (G.phase === 'title' || G.phase === 'pick' || G.phase === 'prologue') return 0;
  if (G.phase === 'intro' || G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis') return clamp(G.ch + 1, 1, VIEWS.length - 1);
  return 0;
}
function curView() { return VIEWS[displayViewIdx()]; }
function curChapter() { return CHAPTERS[clamp(G.ch | 0, 0, CHAPTERS.length - 1)]; }
function curScene() { const ch = curChapter(); return ch.scenes[clamp(G.scene | 0, 0, ch.scenes.length - 1)]; }
function currentMood() {
  switch (G.phase) {
    case 'title': return 'awe';
    case 'prologue': case 'pick': return 'awe';
    case 'checkpoint': return 'dawn';
    case 'intro': return curView().mood || 'calm';
    case 'explore': return curView().mood || 'calm';
    case 'crisis': return 'tension';
    case 'result': { const c = G.pending && getChoice(G.pending); return c ? reactMoodFor(c) : (curScene().mood || 'calm'); }
    default: return curScene().mood || curView().mood || 'calm';
  }
}
function depthScale(y) { return clamp(0.84 + (y - 15) / 85 * 0.34, 0.84, 1.2); }

/* ============================================================
   choices & fx
   ============================================================ */
function choiceReqOk(c) {
  if (!c.req) return true;
  if (c.req.trait) return c.req.trait === G.trait;
  if (c.req.flag) return !!G.flags[c.req.flag];
  return G.items.includes(c.req.item) || G.used.includes(c.req.item);
}
function visibleChoices(sc) {
  const out = [];
  (sc.choices || []).forEach((c, i) => {
    if (choiceReqOk(c)) out.push(Object.assign({ _i: i, _id: (G.ch | 0) + '-' + (G.scene | 0) + '-' + i, _special: !!c.req }, c));
  });
  const rank = c => (c.req && c.req.trait) ? (c.req.trait === G.trait ? 0 : 1) : 2;
  const base = out.filter(c => !c._special), spec = out.filter(c => c._special).sort((a, b) => rank(a) - rank(b));
  return base.concat(spec).slice(0, 5);
}
function getChoice(id) {
  const m = String(id || '').split('-'); const sc = CHAPTERS[+m[0]] && CHAPTERS[+m[0]].scenes[+m[1]];
  if (!sc) return null; return sc.choices[+m[2]] || null;
}
function applyFx(fx) {
  const d = { hp: 0, food: 0 };
  if (!fx) return d;
  for (const k of ['hp', 'food']) {
    if (fx[k]) { const n = clamp(G[k] + fx[k], 0, 100); d[k] = n - G[k]; G[k] = n; }
  }
  return d;
}
function tagLabel(c) {
  if (!c) return '선택';
  if (c.req && c.req.trait && TRAITS[c.req.trait]) return TRAITS[c.req.trait].short + '의 선택';
  return { heart: '마음', kind: '나눔', wise: '지혜', bold: '용기', if: '만약' }[c.tag] || '선택';
}

/* ============================================================
   actor
   ============================================================ */
const actor = { x: 50, y: 80, ox: 0, oy: 0, face: 1, moving: null, pendingAfter: null, walkAcc: 0, keyMoveUntil: 0, _placedFor: null, spd: 0, dirX: 1, dirY: 0, _lookFace: 0, _lookUntil: 0, _nextLook: 0 };
let actionTimer = 0, bubbleTimer = 0, toastTimer = 0;
function actorVisible() {
  return !!(G.trait && TRAITS[G.trait]) && ['intro', 'scene', 'result', 'crisis', 'explore'].includes(G.phase) && (curView().walks || []).length > 0;
}
function setAnim(a) { if (actorEl.dataset.anim !== a) actorEl.dataset.anim = a; }
function applyActorPos() {
  const vx = actor.x + (actor.ox || 0), vy = actor.y + (actor.oy || 0);
  const ds = depthScale(vy), ah = Math.max(48, 98 * viewK);
  actorEl.style.left = vx.toFixed(3) + '%'; actorEl.style.top = vy.toFixed(3) + '%';
  actorEl.style.setProperty('--ds', ds.toFixed(3));
  actorEl.style.setProperty('--bubY', ((ds > 1 ? (ds - 1) * ah : 0) + 6).toFixed(1) + 'px');
  if (!actor._turning) actorEl.dataset.face = String(actor.face);   /* 회전 중에는 turnFace가 한가운데에서 맞바꾼 data-face를 유지 */
  actorEl.style.zIndex = String(charZ(vy, 100));
  if (actorBubble) { actorBubble.style.setProperty('--ax', vx.toFixed(3) + '%'); actorBubble.style.setProperty('--ay', vy.toFixed(3) + '%'); actorBubble.style.setProperty('--bubTop', (ah + 6).toFixed(1) + 'px'); }
}
function actorPlaceHome() {
  const walks = curView().walks || []; if (!walks.length) return;
  let best = walks[0]; for (const w of walks) if (w.length > best.length) best = w;
  const p = best[Math.floor(best.length / 2)];
  actor.x = p[0]; actor.y = p[1]; actor.face = 1; actor.moving = null; actor.pendingAfter = null; actor.walkAcc = 0; actor.keyMoveUntil = 0; actor.spd = 0; actor._lookFace = 0; actor._turning = 0; actor._turnAcc = 0; actor._still = true; clearTimeout(actor._turnT); actorEl.classList.remove('look', 'turn', 'turn-l', 'turn-r');
  setAnim('idle'); applyActorPos();
}
function syncActor() {
  const vis = actorVisible();
  if (!vis) { actorEl.hidden = true; actor.moving = null; actor.pendingAfter = null; actorBubble.hidden = true; return; }
  actorEl.hidden = false;
  const src = 'chars/char_' + G.trait + '.webp';
  if (actorFig.getAttribute('src') !== src) actorFig.src = src;
  const vid = curView().id;
  if (actor._placedFor !== vid) { actor._placedFor = vid; actorPlaceHome(); }
  applyActorPos();
}
function showActorBubble(text, ms) {
  if (!text) return;
  hideNpcBubbles();  /* one active speech bubble at a time across the whole stage */
  actorBubble.textContent = text; actorBubble.hidden = false;
  clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => { actorBubble.hidden = true; applyActorPos(); }, ms || 1800);
  applyActorPos();
}
function actorActionForTrait() { return { maker: 'share', giver: 'share', watcher: 'pray', shepherd: 'step', minstrel: 'cheer' }[G.trait] || 'hop'; }
function actorLine(pool) {
  const P = { choice: ['좋은 선택이야!', '마음이 한결 가벼워!', '이 길로 가 보자!', '함께 걸어요!'], hard: ['조심스레 물러섭니다…', '숨을 고릅니다…'] };
  const arr = P[pool] || P.choice; return arr[(Math.random() * arr.length) | 0];
}
function playActorAction(kind, bubble, ms) {
  if (!actorVisible()) { if (bubble) toast(bubble); return; }
  setAnim(kind); showActorBubble(bubble, Math.max(1500, ms || 1600));
  clearTimeout(actionTimer);
  const dur = { hop: 620, cheer: 920, step: 600, pray: 1200, share: 900, comfort: 1000 }[kind] || 600;
  actionTimer = setTimeout(() => { if (actorEl.dataset.anim === kind) setAnim(actor.moving ? 'walk' : 'idle'); }, dur);
}
function actorWalkTo(tx, ty, opts) {
  opts = opts || {};
  if (!actorVisible()) { if (opts.after) opts.after(); return 0; }
  actor._still = false;                     /* 자리를 떠난 뒤부터 스치듯 발견·채집 */
  const id = curView().id;
  const path = walkPath(id, { x: actor.x, y: actor.y }, { x: tx, y: ty });
  if (!path || !path.length) return 0;      /* not reachable on the connected trail graph → stay put (never cut across the scenery) */
  const rt = routeFrom({ x: actor.x, y: actor.y }, path);
  if (!rt.total || G.prefs.reduce || rt.total < 2) {
    actor.x = tx; actor.y = ty; actor.moving = null; actor.pendingAfter = null; setAnim('idle'); applyActorPos();
    if (opts.after) opts.after(); return 0;
  }
  const first = rt.segs[0];
  const firstDxPx = Math.abs(first.bx - first.ax) / 100 * W;
  if (firstDxPx >= TURN_PX) turnFace(actor, actorEl, first.bx < first.ax ? -1 : 1);
  if (actor._lookFace) { actor._lookFace = 0; actorEl.classList.remove('look'); }
  actor.pendingAfter = opts.after || null;
  actor.moving = { rt: rt, s: 0, spd: 0, last: 0 };
  actor.keyMoveUntil = 0;
  setAnim('walk');
  return Math.round(rt.total / ACTOR_V * 1000) + 520;
}
function spawnPuff(x, y, kind) {
  if (!puffsEl || G.prefs.reduce) return;
  if (puffsEl.children.length > 22) puffsEl.firstChild.remove();
  const d = document.createElement('div'); d.className = 'puff ' + kind;
  d.style.left = x + '%'; d.style.top = y + '%'; d.style.setProperty('--dx', rnd(-10, 10).toFixed(1) + 'px');
  puffsEl.appendChild(d); setTimeout(() => d.remove(), 1000);
}
function footStrike(climb) {
  const g = curView().ground || 'dirt';
  const kind = climb ? 'step_stone' : (g === 'grass' ? 'step_grass' : g === 'wood' ? 'step_wood' : g === 'shore' ? 'step_shore' : g === 'stone' ? 'step_stone' : g === 'dirt' ? 'step_dirt' : 'step_sand');
  sfx(kind);
  const x = actor.x, y = actor.y;
  if (g === 'grass') spawnPuff(x + rnd(-0.8, 0.8), y + 0.4, 'mote');
  else if (g === 'shore') spawnPuff(x, y + 0.5, Math.random() < 0.5 ? 'ripple' : 'dust');
  else if (climb || g === 'stone') spawnPuff(x, y + 0.5, 'stone');
  else spawnPuff(x, y + 0.5, 'dust');
}

/* ============================================================
   NPC companions (no duplicate figurines with the player)
   ============================================================ */
let npcState = [], npcBuiltFor = '', npcOpenIdx = -1;
let bubbleOwner = null, langChaos = { until: 0, next: 0, cur: null };
function npcFill(str) { const t = G.trait && TRAITS[G.trait]; return String(str == null ? '' : str).replace(/\{me\}/g, t ? t.short : '나그네'); }
function npcFigTraits(defs) {
  const used = new Set(); if (G.trait && TRAITS[G.trait]) used.add(G.trait);
  const pool = ['giver', 'watcher', 'shepherd', 'minstrel', 'maker']; const out = [];
  for (const d of defs) {
    let f = d.trait; if (used.has(f)) f = pool.find(p => !used.has(p));
    if (!f) continue; used.add(f); out.push(Object.assign({}, d, { fig: f }));
  }
  return out;
}
function figurinesAllowed() { return ['intro', 'scene', 'result', 'crisis', 'explore'].includes(G.phase) && !edenPovMode(); }
function viewNpcs(view) {
  const list = view.npcs || [];
  if (view.id === 'eden') {
    /* 창세기 원문 그대로: 에덴동산의 사람은 아담과 하와 둘 뿐.
       하와는 하와 창조 영상(장면 5, index 4)이 재생 완료된 직후부터만 무대에 선다.
       그 전 장면(첫 아침·동산을 맡기심·선악과 말씀·이름 짓기)과 초기 스폰·재시작·IF 복귀에서는 하와 0명. */
    const eveReady = eveSceneDone();
    return list.filter(function (n) { return n.id !== 'eve' || eveReady; });
  }
  return list;
}
function eveSceneDone() {
  if (G.phase === 'explore') return !!_seenCue['eve:done'];      /* 자유 탐험: 이미 창조 영상을 본 뒤에만 */
  if (G.phase === 'checkpoint') return true;
  if ((G.ch | 0) !== 0) return true;
  const sc = G.scene | 0;
  if (sc > 4) return true;                                        /* 창조 영상 이후 장면 */
  if (sc === 4) return !!_seenCue['eve:done'] || proReduce();      /* 창조 영상이 끝난 순간부터 */
  return false;                                                   /* 첫 장면~이름 짓기: 하와 없음 */
}
function buildNpcs(force) {
  const view = curView(); const vn = viewNpcs(view); const key = view.id + '|' + (G.trait || '') + '|' + vn.map(function (n) { return n.id; }).join(',');
  if (!figurinesAllowed()) {
    /* 서막 · 천지창조 / title / 피규어 선택: 사람은 아직 없습니다 — 무대에 피규어를 하나도 남기지 않습니다 */
    if (npcBuiltFor !== '__none__') {
      npcBuiltFor = '__none__'; npcsEl.innerHTML = ''; npcState = []; npcOpenIdx = -1; npcCard.hidden = true;
      bubbleOwner = null; langChaos.until = 0; langChaos.cur = null;
    }
    return;
  }
  if (!force && npcBuiltFor === key) return;
  npcBuiltFor = key; npcsEl.innerHTML = ''; npcState = []; npcOpenIdx = -1; npcCard.hidden = true;
  bubbleOwner = null; langChaos.until = 0; langChaos.cur = null;
  const defs = npcFigTraits(vn);
  const now = performance.now();
  defs.forEach((def, idx) => {
    const el = document.createElement('div'); el.className = 'npc'; el.dataset.anim = 'idle'; el.dataset.face = '1';
    /* serene stage: no permanent help badges over heads — neighbour quests live in the 퀘스트 card */
    el.innerHTML = '<div class="npc-bubble" hidden></div>' +
      '<div class="actor-inner"><div class="actor-shadow" aria-hidden="true"></div><div class="actor-imgwrap"><img class="actor-img" src="chars/char_' + def.fig + '.webp" alt="" draggable="false"></div></div>' +
      '<div class="npc-name"></div>';
    el.querySelector('.npc-name').textContent = def.name;
    el.addEventListener('click', (ev) => { ev.stopPropagation(); openNpc(idx); });
    npcsEl.appendChild(el);
    const path = (def.path && def.path.length > 1) ? filletPts(def.path.map(function (p) { return { x: p[0], y: p[1] }; }), TURN_R).map(function (p) { return [p.x, p.y]; }) : null;
    /* stagger starting position / pause phase so companions never clump at one spot */
    const u0 = path ? rnd(0.06, 0.62) : 0;
    let sx = path ? path[0][0] : 50, sy = path ? path[0][1] : 70;
    if (path) { const a = path[0], b = path[1]; sx = a[0] + (b[0] - a[0]) * u0; sy = a[1] + (b[1] - a[1]) * u0; }
    const st = { def: def, fig: def.fig, el: el, x: sx, y: sy, ox: 0, oy: 0, path: path, seg: 0, u: u0, dir: 1, face: rnd(0, 1) < 0.5 ? -1 : 1,
      pauseUntil: now + 250 + idx * 620 + rnd(0, 700), bubbleUntil: 0, v: 0, _lookFace: 0, _lookUntil: 0, _nextLook: now + 1800 + rnd(0, 5200) };
    el.dataset.face = String(st.face);
    initLife(el);
    npcState.push(st);
    placeNpc(st);
  });
  updateHelpBadges();
}
/* compact depth-sorted placement: z-index from foot y, soft side-step offsets from tickSeparation() */
function placeNpc(st) {
  const vx = st.x + (st.ox || 0), vy = st.y + (st.oy || 0);
  const ds = depthScale(vy), ah = Math.max(40, 86 * viewK);
  st.el.style.left = vx.toFixed(3) + '%'; st.el.style.top = vy.toFixed(3) + '%';
  st.el.style.setProperty('--ds', ds.toFixed(3));
  st.el.style.setProperty('--bubY', ((ds > 1 ? (ds - 1) * ah : 0) + 6).toFixed(1) + 'px');
  if (!st._turning) st.el.dataset.face = String(st.face || 1);   /* 회전 중에는 turnFace가 한가운데에서 맞바꾼 data-face 유지 */
  st.el.style.zIndex = String(charZ(vy, 100));
}
/* only ONE speech bubble across the whole stage (actor or a single companion) */
function hideNpcBubbles(except) {
  for (const st of npcState) {
    if (st === except) continue;
    const bb = st.el.querySelector('.npc-bubble');
    if (bb && !bb.hidden) { bb.hidden = true; bb.classList.remove('lang'); }
    st.bubbleUntil = 0;
  }
  if (bubbleOwner && bubbleOwner !== except) bubbleOwner = null;
}
function npcSay(st, text, ms) {
  const bb = st.el.querySelector('.npc-bubble'); if (!bb) return;
  hideNpcBubbles(st);
  if (!actorBubble.hidden) { actorBubble.hidden = true; clearTimeout(bubbleTimer); applyActorPos(); }
  bb.classList.remove('lang'); bb.textContent = text; bb.hidden = false;
  st.bubbleUntil = performance.now() + (ms || 4200); bubbleOwner = st;
  placeNpc(st);
}
function updateHelpBadges() {
  const view = curView();
  for (const st of npcState) {
    const done = G.helped.includes(view.id + ':' + st.def.id);
    st.el.classList.toggle('helped', done);
  }
  updateQuestUI();
}
function startLangChaos() {
  if (!npcState.length) { toast('언어가 뒤섞였어요 — 서로의 말이 통하지 않습니다'); return; }
  langChaos.until = performance.now() + 8200; langChaos.next = 0; langChaos.cur = null;
  toast('언어가 뒤섞였어요 — 서로의 말이 통하지 않습니다');
}
/* language chaos: rotate ONE symbol bubble at a time instead of stacking four */
function tickLangChaos(t) {
  if (!langChaos.until) return;
  if (t >= langChaos.until) {
    langChaos.until = 0;
    const st = langChaos.cur != null ? npcState[langChaos.cur] : null; langChaos.cur = null;
    if (st) { const bb = st.el.querySelector('.npc-bubble'); if (bb && bb.classList.contains('lang')) { bb.hidden = true; bb.classList.remove('lang'); } st.bubbleUntil = 0; if (bubbleOwner === st) bubbleOwner = null; placeNpc(st); }
    return;
  }
  if (t < langChaos.next || !npcState.length) return;
  const n = npcState.length; const idx = langChaos.cur == null ? 0 : (langChaos.cur + 1) % n;
  const st = npcState[idx]; const bb = st.el.querySelector('.npc-bubble');
  if (bb) {
    hideNpcBubbles(st);
    if (!actorBubble.hidden) { actorBubble.hidden = true; clearTimeout(bubbleTimer); applyActorPos(); }
    bb.classList.add('lang'); bb.textContent = LANG_SYMS[(Math.random() * LANG_SYMS.length) | 0]; bb.hidden = false;
    st.bubbleUntil = t + 900; bubbleOwner = st; placeNpc(st);
  }
  langChaos.cur = idx; langChaos.next = t + 720;
}

/* ============================================================
   pins / harvest / spots
   ============================================================ */
let pinOpen = null;
function pinsAllowed() { return ['scene', 'result', 'intro', 'explore'].includes(G.phase); }
function renderPins() {
  /* 탐험·선물 표시(✦ 핀)는 무대에 띄우지 않는다 — 가까이 걸어가면 조용히 발견된다 */
  pinsEl.innerHTML = '';
}
/* harvest spots stay invisible on the stage (clean diorama) — walking near one auto-collects it (tickSpots) */
function renderHarv() { harvEl.innerHTML = ''; }
function deltaText(d) {
  const names = { hp: '체력', food: '식량' }; const out = [];
  for (const k of ['hp', 'food']) if (d && d[k]) out.push(names[k] + ' ' + (d[k] > 0 ? '+' : '−') + Math.abs(d[k]));
  return out.join(' · ');
}
function sparkleAt(x, y) {
  for (let i = 0; i < 4; i++) spawnPuff(x + rnd(-1.1, 1.1), y + rnd(-0.8, 0.6), 'mote');
}
function renderSpotPill() {
  const view = curView(); const hs = view.hotspots || [];
  const show = pinsAllowed() && hs.length > 0;
  if (!show) { spotPill.hidden = true; if (auto.on) stopAuto(); syncBottomSpace(); return; }
  spotPill.hidden = false;
  const found = hs.filter((_, i) => G.found[view.id + ':' + i]).length;
  spotPillText.textContent = '숨은 지점 ' + found + '/' + hs.length;
  btnNextSpot.disabled = found >= hs.length;
  btnNextSpot.textContent = found >= hs.length ? '모두 찾았어요 ✓' : '다음 지점 →';
  const remain = autoTargets().length;
  if (btnAuto) btnAuto.disabled = remain === 0;
  updateQuestUI();
  syncBottomSpace();
}
function positionPinCard(hs) {
  if (!hs) return;
  if (app.dataset.layout === 'portrait') { pinCard.style.left = ''; pinCard.style.top = ''; return; }
  const wr = localRect(world), sr = localRect(stageWrap);
  const cw = pinCard.offsetWidth || 300, chh = pinCard.offsetHeight || 220;
  const px = (wr.left - sr.left) + wr.width * hs.x / 100, py = (wr.top - sr.top) + wr.height * hs.y / 100;
  let left = px - cw / 2, top = py - chh - 26;
  if (top < 8) top = py + 26;
  left = clamp(left, 8, Math.max(8, sr.width - cw - 8)); top = clamp(top, 8, Math.max(8, sr.height - chh - 8));
  pinCard.style.left = left + 'px'; pinCard.style.top = top + 'px';
}
function openPinCard(i) {
  const view = curView(); const hs = (view.hotspots || [])[i]; if (!hs) return;
  pinOpen = { viewId: view.id, i: i };
  const got = !!G.found[view.id + ':' + i];
  pinCard.innerHTML = '<button class="fc-x" type="button" data-act="pin-close" aria-label="닫기">×</button>' +
    '<div class="fc-kicker">발견 지점 ' + (i + 1) + '/' + view.hotspots.length + '</div>' +
    '<h3>' + esc(hs.title) + '</h3><p>' + esc(hs.note) + '</p>' +
    (hs.verse ? verseBlock(hs.verse) : '') +
    '<button class="btn-primary" type="button" data-act="pin-claim"' + (got ? ' disabled' : '') + '>' + (got ? '✓ 발견한 지점' : '✦ 선물 받기') + '</button>';
  pinCard.hidden = false; positionPinCard(hs); syncScrim();
}
function closePinCard() { if (pinCard.hidden) return; pinCard.hidden = true; pinCard.innerHTML = ''; pinOpen = null; syncScrim(); }
/* collects a discovery pin without opening the card (shared by claimPin + 자동 탐험) */
function collectPin(i) {
  const view = curView(); const hs = (view.hotspots || [])[i]; if (!hs) return false;
  const key = view.id + ':' + i;
  if (G.found[key]) return false;
  if (!G.hasSave) { toast('자유 탐험 중 · 선물은 여정에서 받아요'); return false; }
  G.found[key] = 1;
  const d = applyFx(hs.reward || {}); let item = null;
  if (hs.reward && hs.reward.item && !G.items.includes(hs.reward.item) && !G.used.includes(hs.reward.item)) { G.items.push(hs.reward.item); item = hs.reward.item; }
  G.journal.push({ kind: 'pin', ch: view.id, title: hs.title, choice: '발견', result: hs.note, verse: hs.verse || '' });
  saveAll(); showFloats(d, item); sfx('harvest'); sparkleAt(hs.x, hs.y);
  /* the collected ✦ circle fades out immediately and is then removed from the stage for good */
  const pel = pinsEl.querySelector('.pin[data-i="' + i + '"]');
  if (pel) { pel.classList.add('gone'); pel.style.pointerEvents = 'none'; pel.setAttribute('aria-hidden', 'true'); }
  const keyI = i, vidI = view.id;
  setTimeout(function () { if (G.found[vidI + ':' + keyI]) { const e2 = pinsEl.querySelector('.pin[data-i="' + keyI + '"]'); if (e2 && e2.classList.contains('gone')) e2.remove(); } }, 330);
  renderHUD(); renderSpotPill(); updateBadges();
  if (G.tab === 'bag' || G.tab === 'journal') renderPanel();
  const dtxt = deltaText(d);
  toast('✦ ' + hs.title + ' 발견' + (dtxt ? ' · ' + dtxt : ''));
  return true;
}
function claimPin() {
  if (!pinOpen) return;
  const i = pinOpen.i;
  if (!collectPin(i)) return;
  openPinCard(i);
  if (actorVisible()) playActorAction('hop', '선물을 받았어요!');
}
function onPinTap(i) {
  const view = curView(); const hs = (view.hotspots || [])[i]; if (!hs) return;
  closeNpcCard(); sfx('pluck');
  if (actorVisible()) { const t = nearestOnWalk(view.id, hs.x, hs.y); actorWalkTo(t.x, t.y); }
  openPinCard(i);
}
function nextSpot() {
  const view = curView(); const hs = view.hotspots || [];
  for (let i = 0; i < hs.length; i++) { if (!G.found[view.id + ':' + i]) { onPinTap(i); return; } }
  toast('이 지점은 모두 찾았어요 ✓');
}
function onHarvTap(i) {
  const view = curView(); const h = (view.harvest || [])[i]; if (!h) return;
  closePinCard(); closeNpcCard();
  if (!actorVisible()) { doHarvest(i); return; }
  const t = nearestOnWalk(view.id, h.x, h.y); actorWalkTo(t.x, t.y, { after: function () { doHarvest(i); } });
}
function doHarvest(i, opts) {
  const view = curView(); const h = (view.harvest || [])[i]; if (!h) return false;
  const key = view.id + ':' + i;
  if (G.harv[key]) return false;
  if (!G.hasSave) { if (!(opts && opts.quiet)) toast('자유 탐험 중 · 채집은 여정에서 받아요'); return false; }
  G.harv[key] = 1; const d = applyFx(h.yield || {}); G.basket[h.mat] = (G.basket[h.mat] || 0) + 1;
  G.journal.push({ kind: 'harv', ch: view.id, title: h.name, choice: '채집', result: '바구니에 ' + h.name + '을(를) 담았다. 이웃을 도와줄 때 나눠 줄 수 있다.', verse: '' });
  saveAll(); renderHUD(); showFloats(d); sfx('harvest'); sparkleAt(h.x, h.y); renderHarv(); updateBadges(); updateHelpBadges();
  if (G.tab === 'bag') renderPanel();
  const dtxt = deltaText(d);
  toast('🌿 ' + h.name + ' 발견 · ' + (dtxt || '바구니에 담았어요'));
  if (actorVisible()) playActorAction(G.trait === 'giver' ? 'share' : actorActionForTrait(), h.name + ' 발견!');
  return true;
}
/* invisible harvest spots: walking along the path near one collects it automatically */
const spotNWCache = {};
function spotWalkPoint(view, i, h) {
  const k = view.id + ':' + i;
  return spotNWCache[k] || (spotNWCache[k] = nearestOnWalk(view.id, h.x, h.y));
}
let spotAcc = 0;
function tickSpots(dt) {
  spotAcc += dt; if (spotAcc < 0.08) return; spotAcc = 0;
  if (!G.hasSave || !actorVisible() || !pinsAllowed() || actor._still) return;   /* 장이 막 시작된 서 있는 자리에서는 발견·채집을 하지 않는다 (한 걸음 움직인 뒤부터) */
  const view = curView(); const hs = view.harvest || [];
  for (let i = 0; i < hs.length; i++) {
    if (G.harv[view.id + ':' + i]) continue;
    const nw = spotWalkPoint(view, i, hs[i]);
    const d = Math.hypot((nw.x - actor.x) / 100 * W, (nw.y - actor.y) / 100 * H);
    if (d <= 34) { doHarvest(i, true); break; }
  }
  /* 숨은 발견 지점: 눈에 보이는 표시 없이, 가까이 걸어가면 조용히 발견된다 */
  const ps = view.hotspots || [];
  for (let i = 0; i < ps.length; i++) {
    if (G.found[view.id + ':' + i]) continue;
    const nw = nearestOnWalk(view.id, ps[i].x, ps[i].y);
    const d = Math.hypot((nw.x - actor.x) / 100 * W, (nw.y - actor.y) / 100 * H);
    if (d <= 34) { collectPin(i); break; }
  }
}
/* ============================================================
   자동 탐험 — walks to every unfound pin / harvest spot in the chapter
   ============================================================ */
const auto = { on: false, viewId: '', nextAt: 0 };
function autoSetUI() {
  if (!btnAuto) return;
  btnAuto.setAttribute('aria-pressed', auto.on ? 'true' : 'false');
  btnAuto.textContent = auto.on ? '자동 탐험 ⏸' : '자동 탐험 ▶';
}
function stopAuto(msg) {
  if (!auto.on) return;
  auto.on = false; autoSetUI();
  if (msg) toast(msg);
}
function autoTargets() {
  const view = curView(); const out = [];
  (view.hotspots || []).forEach((h, i) => { if (!G.found[view.id + ':' + i]) out.push({ kind: 'pin', i: i, x: h.x, y: h.y }); });
  (view.harvest || []).forEach((h, i) => { if (!G.harv[view.id + ':' + i]) out.push({ kind: 'harv', i: i, x: h.x, y: h.y }); });
  return out;
}
function toggleAuto() {
  if (auto.on) { stopAuto('자동 탐험을 멈췄어요'); return; }
  if (!pinsAllowed() || !actorVisible()) { toast('지금은 자동으로 찾을 수 없어요'); return; }
  if (!G.hasSave) { toast('자동 탐험은 여정에서 쓸 수 있어요'); return; }
  if (!autoTargets().length) { toast('이 장에는 더 찾을 것이 없어요 ✓'); return; }
  auto.on = true; auto.viewId = curView().id; auto.nextAt = 0; autoSetUI();
  closePinCard(); closeNpcCard();
  toast('자동 탐험 시작 · 멈추려면 다시 누르거나 무대를 탭하세요');
}
function tickAuto(t) {
  if (!auto.on) return;
  if (!pinsAllowed() || !actorVisible()) { stopAuto(); return; }
  if (curView().id !== auto.viewId) { stopAuto('장이 바뀌어 자동 탐험을 멈췄어요'); return; }
  if (anyModalOpen()) return;                 /* pause politely while a card / menu is open */
  if (!['scene', 'explore', 'intro'].includes(G.phase)) return;
  if (actor.moving || actor.pendingAfter) return;
  if (t < auto.nextAt) return;
  const view = curView(); const ts = autoTargets();
  if (!ts.length) { stopAuto('모두 찾았어요! 이 장의 숨은 지점과 열매를 다 찾았어요 ✓'); return; }
  /* prefer targets on the trail component the player is already on; bridge only when it is exhausted */
  const cand = ts.map(o => { const nw = nearestOnWalk(view.id, o.x, o.y); return { o: o, nw: nw, comp: pointComp(view.id, nw.x, nw.y) }; });
  const ac = pointComp(view.id, actor.x, actor.y);
  const same = cand.filter(e => e.comp >= 0 && e.comp === ac);
  if (!same.length) { stopAuto('이 길에서 걸어갈 수 있는 곳은 다 둘러봤어요 ✓ 남은 지점은 ‘다음 지점’으로 받아 주세요'); return; }
  const pool = same;
  let best = null, bd = Infinity;
  for (const e of pool) { const d = Math.hypot((e.nw.x - actor.x) / 100 * W, (e.nw.y - actor.y) / 100 * H); if (d < bd) { bd = d; best = e; } }
  auto.nextAt = t + 360;
  actorWalkTo(best.nw.x, best.nw.y, { after: function () {
    if (!auto.on) return;
    if (best.o.kind === 'pin') collectPin(best.o.i);
    else doHarvest(best.o.i, { quiet: true });
    if (!autoTargets().length) { stopAuto('모두 찾았어요! 이 장의 숨은 지점과 열매를 다 찾았어요 ✓'); return; }
    auto.nextAt = performance.now() + 620;
  } });
}
/* ============================================================
   퀘스트 — chapter help / discovery tracker (replaces floating badges)
   ============================================================ */
function questItems() {
  const view = curView(); const out = [];
  npcState.forEach((st, i) => {
    const hh = st.def.help; if (!hh) return;
    const done = G.helped.includes(view.id + ':' + st.def.id);
    const short = String(st.def.name || '').split(' · ').pop();
    out.push({ kind: 'help', i: i, done: done, icon: '🤝', title: short + '에게 ' + (MAT_NAMES[hh.mat] || '재료') + ' 나누기', sub: '필요한 재료를 나눠요' });
  });
  const hs = view.hotspots || []; const hf = hs.filter((_, i) => G.found[view.id + ':' + i]).length;
  if (hs.length) out.push({ kind: 'pins', done: hf >= hs.length, icon: '✦', title: '숨은 지점 찾기', sub: hf + '/' + hs.length });
  const hv = view.harvest || []; const hvf = hv.filter((_, i) => G.harv[view.id + ':' + i]).length;
  if (hv.length) out.push({ kind: 'harv', done: hvf >= hv.length, icon: '🌿', title: '숨은 열매 모으기', sub: hvf + '/' + hv.length });
  return out;
}
function updateQuestUI() {
  if (!btnQuest) return;
  const qs = questItems(); const left = qs.filter(q => !q.done).length;
  if (questCount) questCount.textContent = left ? String(left) : '✓';
  btnQuest.classList.toggle('done', left === 0);
  btnQuest.setAttribute('aria-label', '퀘스트 · 남은 퀘스트 ' + left + '개');
  const mi = $('#miQuestCount'); if (mi) mi.textContent = left ? left + '개 남음' : '완료 ✓';
  if (!questCard.hidden) renderQuestCard();
}
function renderQuestCard() {
  const view = curView(); const qs = questItems();
  let h = '<button class="fc-x" type="button" data-act="quest-close" aria-label="닫기">×</button>' +
    '<div class="fc-kicker">퀘스트 · ' + esc((view.num || '') + ' ' + (view.name || '')) + '</div>';
  const obj = currentObjective();
  if (obj) h += '<div class="quest-obj"><span class="qo-k">🎯 지금의 목표</span><b>' + esc(obj) + '</b></div>';
  if (!qs.length) h += '<p>이 장에는 아직 퀘스트가 없어요.</p>';
  else {
    h += '<div class="quest-list">';
    qs.forEach(q => {
      h += '<div class="quest-row' + (q.done ? ' done' : '') + '"><span class="q-ic">' + (q.done ? '✓' : q.icon) + '</span><span class="q-body"><b>' + esc(q.title) + '</b><small>' + esc(q.sub) + (q.done ? ' · 완료' : '') + '</small></span>';
      if (!q.done) h += '<button class="q-go" type="button" data-act="quest-go" data-kind="' + q.kind + '" data-i="' + (q.i == null ? '' : q.i) + '">찾아가기</button>';
      h += '</div>';
    });
    h += '</div>';
  }
  questCard.innerHTML = h;
}
function positionQuestCard() {
  if (app.dataset.layout === 'portrait') { questCard.style.left = ''; questCard.style.top = ''; return; }
  const sr = localRect(stageWrap); const cw = questCard.offsetWidth || 300, chh = questCard.offsetHeight || 220;
  questCard.style.left = Math.max(8, sr.width - cw - 12) + 'px';
  questCard.style.top = clamp(70, 8, Math.max(8, sr.height - chh - 8)) + 'px';
}
function openQuestCard() {
  closePinCard(); closeNpcCard();
  renderQuestCard(); questCard.hidden = false; positionQuestCard();
  btnQuest.setAttribute('aria-expanded', 'true'); sfx('page'); syncScrim();
}
function closeQuestCard() {
  if (questCard.hidden) return;
  questCard.hidden = true; questCard.innerHTML = ''; btnQuest.setAttribute('aria-expanded', 'false'); syncScrim();
}
function questGo(kind, i) {
  closeQuestCard();
  if (kind === 'help') { onHelpTap(i); return; }
  const view = curView();
  if (kind === 'pins') { nextSpot(); return; }
  if (kind === 'harv') {
    const hs = view.harvest || []; let best = -1, bd = Infinity;
    for (let k = 0; k < hs.length; k++) {
      if (G.harv[view.id + ':' + k]) continue;
      const d = Math.hypot((hs[k].x - actor.x) / 100 * W, (hs[k].y - actor.y) / 100 * H);
      if (d < bd) { bd = d; best = k; }
    }
    if (best < 0) { toast('이미 다 모았어요 ✓'); return; }
    if (!G.hasSave) { toast('자유 탐험 중 · 채집은 여정에서 받아요'); return; }
    if (!actorVisible()) { doHarvest(best, { quiet: true }); return; }
    const nw = spotWalkPoint(view, best, hs[best]);
    toast('🌿 ' + hs[best].name + ' 자리로 걸어가요');
    actorWalkTo(nw.x, nw.y, { after: function () { if (!G.harv[view.id + ':' + best]) doHarvest(best, { quiet: true }); } });
  }
}


/* ============================================================
   NPC card & help
   ============================================================ */
function positionNpcCard(st) {
  if (!st) return;
  if (app.dataset.layout === 'portrait') { npcCard.style.left = ''; npcCard.style.top = ''; return; }
  const wr = localRect(world), sr = localRect(stageWrap);
  const cw = npcCard.offsetWidth || 300, chh = npcCard.offsetHeight || 240;
  const px = (wr.left - sr.left) + wr.width * st.x / 100, py = (wr.top - sr.top) + wr.height * st.y / 100;
  let left = px - cw / 2, top = py - chh - 40;
  if (top < 8) top = py + 24;
  left = clamp(left, 8, Math.max(8, sr.width - cw - 8)); top = clamp(top, 8, Math.max(8, sr.height - chh - 8));
  npcCard.style.left = left + 'px'; npcCard.style.top = top + 'px';
}
function openNpc(i) {
  const st = npcState[i]; if (!st) return; closePinCard(); npcOpenIdx = i;
  if (auto.on) stopAuto('자동 탐험을 멈췄어요');
  renderNpcCard(st); npcCard.hidden = false; positionNpcCard(st); sfx('pluck'); syncScrim();
}
function closeNpcCard() { if (npcCard.hidden) return; npcCard.hidden = true; npcCard.innerHTML = ''; npcOpenIdx = -1; syncScrim(); }
function renderNpcCard(st, replyIdx) {
  const view = curView(); const key = view.id + ':' + st.def.id; const done = G.helped.includes(key);
  let h = '<button class="fc-x" type="button" data-act="npc-close" aria-label="닫기">×</button>' +
    '<div class="fc-kicker">동행과의 대화</div><h3>' + esc(st.def.name) + '</h3><p>' + esc(st.def.role || '') + '</p>' +
    '<p>' + esc(npcFill(st.def.greet)) + '</p>';
  if (replyIdx != null && st.def.replies && st.def.replies[replyIdx]) h += '<blockquote>' + esc(npcFill(st.def.replies[replyIdx].reply)) + '</blockquote>';
  h += '<div class="choices" style="gap:6px">';
  (st.def.replies || []).forEach((r, ri) => {
    h += '<button class="choice" type="button" data-act="npc-reply" data-i="' + ri + '" style="min-height:44px;padding:7px 9px"><span class="ctext" style="font-size:13px">' + esc(r.label) + '</span></button>';
  });
  h += '</div>';
  if (st.def.help) {
    const hh = st.def.help, matName = MAT_NAMES[hh.mat] || '재료';
    h += done ? '<p class="verse" style="margin:8px 0 0">🤝 ' + esc(npcFill(hh.thanks || '고마워요!')) + '</p>'
      : '<button class="btn-primary" type="button" data-act="npc-help" style="margin-top:8px">🤝 도와주기 · ' + esc(matName) + ' 나누기</button>';
  }
  npcCard.innerHTML = h;
}
function npcReply(ri) {
  const st = npcState[npcOpenIdx]; if (!st) return; const r = (st.def.replies || [])[ri]; if (!r) return;
  if (G.hasSave) { const d = applyFx(r.fx || {}); showFloats(d); G.journal.push({ kind: 'npc', ch: curView().id, title: st.def.name, choice: r.label, result: r.reply, verse: '' }); saveAll(); renderHUD(); updateBadges(); }
  sfx('pluck'); renderNpcCard(st, ri); positionNpcCard(st);
}
function onHelpTap(i) {
  const st = npcState[i]; if (!st || !st.def.help) return;
  const key = curView().id + ':' + st.def.id;
  if (G.helped.includes(key)) { toast('이미 도와드린 이웃이에요'); return; }
  closePinCard(); closeNpcCard();
  const t = nearestOnWalk(curView().id, st.x, st.y);
  if (actorVisible()) actorWalkTo(t.x, t.y, { after: function () { finishHelp(i, key); } });
  else finishHelp(i, key);
}
function finishHelp(i, key) {
  const st = npcState[i]; if (!st) return; const help = st.def.help;
  if (!G.hasSave) { npcSay(st, help.thanks); return; }
  if (!(G.basket[help.mat] > 0)) {
    toast('바구니에 ' + (MAT_NAMES[help.mat] || '나눌 재료') + '이(가) 없어요 · 초록빛 열매를 먼저 거두세요'); sfx('error');
    if (actorVisible()) playActorAction('step', '아직 나눌 것이 없어요…');
    return;
  }
  G.basket[help.mat]--; if (!G.basket[help.mat]) delete G.basket[help.mat];
  G.helped.push(key);
  const d = applyFx({ hp: 4 });
  npcSay(st, help.thanks, 5000); sfx('harp');
  if (actorVisible()) playActorAction('share', '나눔이 통했어요!');
  G.journal.push({ kind: 'help', ch: curView().id, title: st.def.name, choice: '🤝 도와주기', result: help.thanks, verse: '' });
  saveAll(); renderHUD(); showFloats(d); updateHelpBadges(); updateBadges();
  if (npcOpenIdx === i) renderNpcCard(st);
  if (G.tab === 'bag' || G.tab === 'journal') renderPanel();
  toast('🤝 ' + st.def.name.split(' · ').pop() + ' 도움' + (d.hp ? ' · 체력 +' + d.hp : '') + ' · 내가 도운 사람들 ' + G.helped.length + '명');
}

/* ============================================================
   divine voice
   ============================================================ */
let divineTimer = 0, divineKey = '';
function hideDivine() { divineKey = ''; clearTimeout(divineTimer); if (divine.hidden) return; divine.classList.remove('on'); setTimeout(() => { if (!divine.classList.contains('on')) { divine.hidden = true; divine.classList.remove('word'); } }, 420); }
function showDivine(d, key) {
  if (!d) return; divineKey = key || '';
  divSay.textContent = '“' + d.say + '”'; divRef.textContent = d.ref || '';
  divine.hidden = false; divine.classList.remove('on'); void divine.offsetWidth; divine.classList.add('on');
  clearTimeout(divineTimer);
  divineTimer = setTimeout(() => { divine.classList.remove('on'); setTimeout(() => { if (!divine.classList.contains('on')) divine.hidden = true; }, 900); }, 4600);
  sndDuck(true, 4200); setTimeout(() => sfx('divine'), 120);
}
/* ============================================================
   하나님의 말씀 자막 시퀀스 (에덴 0-2 창 2:16–17 · 0-7 창 3:9)
   BGM 0.4초 페이드다운 → 정적 1.2초 → 금빛 명조 말씀 자막(구절마다 한 줄, 머리말)
   → 5초 이상 머묾(선택 더빙 슬롯이 있으면 그 길이만큼) → 정적 1.5초 → 선택지
   · 선택 더빙 슬롯(11_god_command.mp3 · 12_god_where.mp3)은 아직 파일이 없다.
     OPTIONAL_DUBS 에 등록된 슬롯만 요청하므로 없는 파일을 건드리지 않는다 (404/콘솔 오류 0).
   ============================================================ */
const OPTIONAL_DUBS = {};      /* 파일이 저장소에 들어오면 여기에 등록: { god_command: '11_god_command.mp3', god_where: '12_god_where.mp3' } */
const GOD_WORD_PAUSE_IN = 1200, GOD_WORD_HOLD_MIN = 5200, GOD_WORD_PAUSE_OUT = 1500;
let godWordKey = '', godWordTimers = [];
function godWordBusy() { return godWordKey !== ''; }
function godWordSlotUrl(slot) { const f = slot && OPTIONAL_DUBS[slot]; return f ? (DUB_DIR + f) : ''; }
function godWordLater(fn, ms) { const id = setTimeout(fn, ms); godWordTimers.push(id); return id; }
function clearGodWordTimers() { while (godWordTimers.length) clearTimeout(godWordTimers.pop()); }
function abortGodWord() {
  clearGodWordTimers();
  godWordKey = '';
  if (app.dataset.godword) delete app.dataset.godword;
  syncKfPause();
  divine.classList.remove('word');
  hideDivine();
  if (snd.duck && !voice.playing) sndDuck(false);
}
function showDivineWord(d, holdMs, done) {
  divRef.textContent = d.header || ('여호와 하나님의 말씀 · ' + (d.ref || ''));
  const lines = (d.lines && d.lines.length) ? d.lines : [d.say || ''];
  divSay.innerHTML = lines.map(function (t) { return '<span class="dw-line">' + esc(t) + '</span>'; }).join('');
  divine.hidden = false; divine.classList.add('word');
  divine.classList.remove('on'); void divine.offsetWidth; divine.classList.add('on');
  divine.setAttribute('aria-hidden', 'false');
  setTimeout(function () { sfx('divine'); }, 120);
  let finished = false;
  const endNow = function () {
    if (finished) return; finished = true;
    divine.classList.remove('on');
    setTimeout(function () { if (!divine.classList.contains('on')) { divine.hidden = true; divine.classList.remove('word'); } }, 560);
    done();
  };
  const hold = Math.max(GOD_WORD_HOLD_MIN, (holdMs || 0));
  const url = godWordSlotUrl(d.dub);
  if (url) {
    /* 선택 더빙 슬롯이 등록되어 있을 때만 재생 (지금은 비어 있어 요청 자체가 없다) */
    try {
      const a = new Audio(url); a.preload = 'auto';
      a.addEventListener('ended', function () { godWordLater(endNow, 350); });
      a.addEventListener('error', function () { /* 없거나 못 읽으면 자막만 유지 */ });
      const pr = a.play(); if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }
  godWordLater(endNow, hold);
}
function startGodWord(d, key) {
  if (!d || !d.word) return;
  clearGodWordTimers();
  godWordKey = key;
  app.dataset.godword = '1';
  syncKfPause();
  const holdMs = Math.max(GOD_WORD_HOLD_MIN, d.hold || 0);
  sndDuck(true, GOD_WORD_PAUSE_IN + holdMs + 560 + GOD_WORD_PAUSE_OUT + 400);   /* 배경음이 ~0.4초에 걸쳐 잔잔히 낮아진다 */
  godWordLater(function () {
    if (godWordKey !== key) return;
    showDivineWord(d, holdMs, function () {
      if (godWordKey !== key) return;
      godWordLater(function () {
        if (godWordKey !== key) return;
        finishGodWord(key);
      }, GOD_WORD_PAUSE_OUT);
    });
  }, GOD_WORD_PAUSE_IN);
}
function finishGodWord(key) {
  if (godWordKey !== key) return;
  clearGodWordTimers();
  godWordKey = '';
  if (app.dataset.godword) delete app.dataset.godword;
  syncKfPause();
  if (snd.duck) sndDuck(false);
  if (G.phase === 'scene' && (G.ch + '-' + G.scene) === key) {
    /* 말씀이 끝난 뒤에야 장면 카드(선택지)를 연다 — renderAll→sceneCues 가 목표 배너·동작을 이어서 보여 준다 */
    G.cardOpen = true; _cardKey = ''; renderAll(); scheduleDockLayout();
  }
}
function godWordPending() {
  if (G.phase !== 'scene') return false;
  const sc = curScene(); if (!sc || !sc.divine || !sc.divine.word) return false;
  const k = (G.ch | 0) + '-' + (G.scene | 0);
  return !_seenDivine[k];
}
function sceneCues() {
  if (G.phase !== 'scene') return;
  const ch = curChapter(), sc = ch.scenes[G.scene]; if (!sc) return; const k = G.ch + '-' + G.scene;
  const wordNow = !!(sc.divine && !_seenDivine[k] && sc.divine.word);
  if (sc.divine && !_seenDivine[k]) {
    _seenDivine[k] = 1;
    if (sc.divine.word) startGodWord(sc.divine, k);
    else setTimeout(() => { if (G.phase === 'scene' && (G.ch + '-' + G.scene) === k) showDivine(sc.divine, 'c' + k); }, 520);
  }
  if (sc.thud && !_seenCue['t' + k]) { _seenCue['t' + k] = 1; setTimeout(() => { if (G.phase === 'scene' && (G.ch + '-' + G.scene) === k) sfx('thud'); }, 420); }
  if (sc.langChaos && !_seenCue['l' + k]) { _seenCue['l' + k] = 1; setTimeout(() => { if (G.phase === 'scene' && (G.ch + '-' + G.scene) === k) startLangChaos(); }, 560); }
  /* 57장면 연출 큐: 구도(pov/third/wide) · bg_cue · actor_action · one_time_monologue · objective_banner */
  const cq = cueForScene(G.ch, G.scene);
  const edenWake = (G.ch === 0 && G.scene === 0);
  const wordHold = godWordBusy() && godWordKey === k;
  applySceneCue(cq, k, edenWake || wordNow || wordHold);     /* 말씀 시퀀스 중에는 목표 배너·동작을 미뤄 말씀에 집중 */
  /* 장면 연출: 인물이 먼저 서 있지 않아도, 지문 속 동작을 배경·인물이 함께 연기 */
  if (edenWake) {
    if (!_seenCue['pov0']) { _seenCue['pov0'] = 1; startPovBeat(); }
    if (!_seenCue['cue0']) { _seenCue['cue0'] = 1; setTimeout(function () { if (G.phase === 'scene' && G.ch === 0 && G.scene === 0) sceneCue('eden_morning'); }, 140); }
  }
  /* 장면 5(깊은 잠, 갈비뼈로 지으신 하와) 진입 시 1회: 하와 창조 클레이 영상 → 중앙 이야기 카드 */
  if (G.ch === 0 && G.scene === 4 && !_seenCue['eve:shown']) { _seenCue['eve:shown'] = 1; startSleepBeforeEve(); }
  if (sc.cue && !_seenCue['cue:' + k]) { _seenCue['cue:' + k] = 1; setTimeout(function () { if (G.phase === 'scene' && (G.ch + '-' + G.scene) === k) sceneCue(sc.cue); }, 160); }
  /* 핵심 순간 3초의 고요한 쉼표 (대표 장면에서 한 번): BGM 잔잔히 낮아지며 빛줄기 + 짧은 한 줄 */
  if (QP_LINES[k] && !_seenCue['qp:' + k] && !proReduce()) { _seenCue['qp:' + k] = 1; setTimeout(function () { if (G.phase === 'scene' && (G.ch + '-' + G.scene) === k) showQuietPause(QP_LINES[k]); }, 900); }
  /* 핵심 명장면 10개 — 장면 진입 시 더빙 1회 자동 동기 재생(기존 BGM 더킹 28%). 같은 장면에서 다시 울리지 않고 🔊 다시 듣기 버튼으로 재청취 */
  startKeyDubIfNeeded();
  /* 마음 남기기 직후 다음 장면으로 넘어오면 아주 짧은 여운 배너 */
  if (G.afterglow) {
    const ag = G.afterglow; G.afterglow = null;
    setTimeout(function () { if (G.phase === 'scene') showAfterglow(ag); }, proReduce() ? 80 : 900);
  }
}
/* ============================================================
   57장면 연출 큐 — 구도(pov/third/wide) · 배경 조명(bg_cue) · 동작 · 1회 독백 · 목표 배너
   ============================================================ */
let objT = 0, bgCueT = 0, monoT = 0;
const _cueTimeouts = [];
function cueLater(fn, ms) { const id = setTimeout(fn, ms); _cueTimeouts.push(id); return id; }
function cueClearTimers() { while (_cueTimeouts.length) clearTimeout(_cueTimeouts.pop()); }
function cueForScene(ch, sc) {
  const m = CUE_MAP[String((ch | 0) + 1)]; if (!m) return null;
  const ix = m[String((sc | 0) + 1)]; if (ix == null || !CUES[ix]) return null;
  return CUES[ix];
}
function curCue() { return (G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis' || G.phase === 'intro') ? cueForScene(G.ch, G.scene) : null; }
function cueAnimFor(action, fallback = 'hop') {
  const s = String(action || '');
  if (/씨름|붙들|버티|기도|무릎|엎드|절하|굽히|절한다|고개를 숙/.test(s)) return 'pray';
  if (/건네|나눠|안고|끌어안|손을 내밀|받아 들|대접|입혀|덮|고르고|맞춘|굽고|옮기|메고|내려놓|가리키|붙잡/.test(s)) return 'share';
  if (/달려|환호|웃|기뻐|노래/.test(s)) return 'cheer';
  if (/걷|올라|떠나|달아나|몰며|향해|나아|도망|흩어|오른|나선/.test(s)) return 'step';
  return fallback;
}
function showObjective(text, ms) {
  if (!objBannerEl || !text) return;
  objBannerEl.innerHTML = '<span class="ob-k">🎯 목표</span><span class="ob-t">' + esc(text) + '</span>';
  objBannerEl.hidden = false; objBannerEl.classList.remove('on'); void objBannerEl.offsetWidth; objBannerEl.classList.add('on');
  clearTimeout(objT); objT = setTimeout(function () { objBannerEl.classList.remove('on'); objBannerEl.hidden = true; }, ms || 3800);
}
function showMonologue(text, who, ms) {
  if (!monologueEl || !text) return;
  monologueEl.innerHTML = '<span class="mn-k">💭 ' + esc(who || '독백') + '</span><span class="mn-t">“' + esc(text) + '”</span>';
  monologueEl.hidden = false; monologueEl.classList.remove('on'); void monologueEl.offsetWidth; monologueEl.classList.add('on');
  clearTimeout(monoT); monoT = setTimeout(function () { monologueEl.classList.remove('on'); monologueEl.hidden = true; }, ms || 5400);
}
function bgCueStart(name) {
  if (!bgCueFxEl) return;
  clearTimeout(bgCueT); bgCueFxEl.className = ''; bgCueFxEl.hidden = true;
  if (!name || name === 'day' || proReduce()) return;
  bgCueFxEl.className = 'cue-' + name; bgCueFxEl.hidden = false; void bgCueFxEl.offsetWidth; bgCueFxEl.classList.add('on');
  bgCueT = setTimeout(function () { bgCueFxEl.classList.remove('on'); }, 6400);
}
function cueStop() {
  clearTimeout(objT); clearTimeout(monoT); clearTimeout(bgCueT); cueClearTimers();
  if (objBannerEl) { objBannerEl.hidden = true; objBannerEl.classList.remove('on'); }
  if (monologueEl) { monologueEl.hidden = true; monologueEl.classList.remove('on'); }
  if (actionCueEl) { actionCueEl.hidden = true; actionCueEl.classList.remove('on'); }
  if (bgCueFxEl) { bgCueFxEl.className = ''; bgCueFxEl.hidden = true; }
}
function revealCueText(cue, key) {
  if (!cue) return;
  const ck = 'q' + (cue.no || cue.scene);
  _seenCue[ck + ':stage'] = 1;              /* 무대에서 직접 보여 준 큐 — 장면 카드 안 블록은 생략 */
  const mDelay = 1700, mMs = 5400;
  const hasObj = !!(cue.objective_banner && !_seenCue[ck + ':obj'] && !(G.ch === 0 && G.scene === 0));
  if (hasObj) { _seenCue[ck + ':obj'] = 1; showObjective(cue.objective_banner, 2800); }
  if (cue.actor_action && !_seenCue[ck + ':act']) {
    _seenCue[ck + ':act'] = 1;
     cueLater(function () { if (G.phase === 'scene' && (G.ch + '-' + G.scene) === key && actorVisible()) playActorAction(cueAnimFor(cue.actor_action), null, 1400); }, 500);
  }
  if (cue.one_time_monologue && !_seenCue[ck + ':mono']) {
    _seenCue[ck + ':mono'] = 1;
    cueLater(function () {
      if (!(G.phase === 'scene' && (G.ch + '-' + G.scene) === key)) return;
      showMonologue(cue.one_time_monologue, cue.protagonist, mMs);
      if (actorVisible()) playActorAction(cueAnimFor(cue.one_time_monologue), null, 1400);
    }, mDelay);
  }
}
function applySceneCue(cue, key, skipText) {
  const shot = (cue && cue.camera_mode) || 'third';
  app.dataset.shot = shot;
  app.dataset.bgcue = (cue && cue.bg_cue) || '';
  if (shotFxEl) { shotFxEl.dataset.shot = shot; shotFxEl.hidden = !(cue && (shot === 'wide' || shot === 'pov')); }
  shotCine = (cue && !proReduce() && (shot === 'pov' || shot === 'wide')) ? { mode: shot, zoom: shot === 'pov' ? 1.26 : 1, t0: performance.now(), dur: 5200 } : null;
  bgCueStart(cue && cue.bg_cue);
  /* 장면 진입 카메라 포커스 — 그 장면의 주요 좌표(나무·연못·아치·제단·방주·나루 등)로 부드럽게 이동 */
  if (!skipText && G.phase === 'scene') applySceneFocus();
  if (!cue || skipText) return;
  /* 하단 슬림 도크에서는 목표·연출 지시·1회 독백을 무대 위에서 직접 보여 준다 (카드 안 블록 대신) */
  revealCueText(cue, key);
}
/* 장면 카드 안의 연출 큐 블록 — 목표 · 1회 독백 · 인물 동작 */
function cueBlockHTML() {
  if (dockMode()) return '';                       /* 하단 도크에서는 무대 위에서 직접 보여 준다 */
  const cue = curCue(); if (!cue) return '';
  if ((G.ch === 0 && G.scene === 0) || evePending()) return '';   /* 에덴 1인칭 기상 중에는 무대에서 직접 보여 준다 */
  const ck = 'q' + (cue.no || cue.scene);
  if (_seenCue[ck + ':stage']) return '';   /* 무대에서 이미 보여 준 큐 */
  const rows = [];
  if (cue.objective_banner && !(G.ch === 0 && G.scene === 0)) rows.push('<div class="cq-row cq-obj"><span class="cq-k">🎯 목표</span><span class="cq-t">' + esc(cue.objective_banner) + '</span></div>');
  if (cue.one_time_monologue && !_seenCue[ck + ':mono']) {
    _seenCue[ck + ':mono'] = 1;
    rows.push('<div class="cq-row cq-mono"><span class="cq-k">💭 ' + esc(cue.protagonist || '독백') + '</span><span class="cq-t">“' + esc(cue.one_time_monologue) + '”</span></div>');
  }
  if (!rows.length) return '';
  return '<div class="cue-block" data-cueno="' + esc(cue.no || '') + '">' + rows.join('') + '</div>';
}
function resetSceneCue() {
  shotCine = null; cueStop();
  app.dataset.shot = 'third'; app.dataset.bgcue = '';
  if (shotFxEl) { shotFxEl.hidden = true; shotFxEl.dataset.shot = ''; }
}
/* ============================================================
   지문 연출 — 배경 대기(아침 안개·햇살) + 인물 동작 + 1인칭 기상 POV 비트
   (순수 CSS/Canvas, reduce 설정 시 모두 생략, 플레이를 막지 않음)
   ============================================================ */
let sceneCueT = 0, sceneCueT2 = 0, povT2 = 0;
function stopSceneFx(hard) {
  clearTimeout(sceneCueT); clearTimeout(sceneCueT2); sceneCueT = sceneCueT2 = 0;
  if (sceneFxEl) { sceneFxEl.classList.remove('on'); sceneFxEl.hidden = true; }
  if (actorEl) actorEl.classList.remove('cue-hands');
  if (hard) finishPov(true);
}
function sceneCue(kind) {
  /* 아침 안개가 천천히 걷히고 아침 햇살이 스며드는 배경 연출 (~4.2–4.8s) */
  if (sceneFxEl && !proReduce()) {
    clearTimeout(sceneCueT);
    sceneFxEl.hidden = false; sceneFxEl.classList.remove('on'); void sceneFxEl.offsetWidth; sceneFxEl.classList.add('on');
    sceneCueT = setTimeout(function () { sceneFxEl.classList.remove('on'); sceneFxEl.hidden = true; }, 5050);
  }
  /* 인물 동작: 고개 숙여 손을 내려다보다가 깊은 첫 숨을 들이쉰다 */
  const act = function () {
    if (!actorVisible() || proReduce()) return;
    actorEl.classList.remove('cue-hands'); void actorEl.offsetWidth; actorEl.classList.add('cue-hands');
    clearTimeout(sceneCueT2);
    sceneCueT2 = setTimeout(function () { actorEl.classList.remove('cue-hands'); }, 3500);
    const bx = actor.x, by = actor.y - 3;
    [120, 620, 1150, 1700].forEach(function (d) { setTimeout(function () { if (actorVisible()) spawnPuff(bx + rnd(-2.4, 2.4), by + rnd(-1.6, 1.0), 'breath'); }, d); });
  };
  if (povBeatEl && !povBeatEl.hidden) setTimeout(act, 2500); else act();
}
function startPovBeat() {
  if (!povBeatEl || G.phase !== 'scene' || G.ch !== 0 || G.scene !== 0) return;
  clearTimeout(povT2);
  povBeatEl.hidden = false; povBeatEl.classList.remove('open', 'out'); povBeatEl.setAttribute('aria-hidden', 'false');
  app.dataset.pov = '1'; if (world) world.classList.remove('pov-reveal');
  void povBeatEl.offsetWidth; povBeatEl.classList.add('open');
  /* 자동으로 사라지지 않음 — 손+첫 문답을 탭해야 시점이 상승해 에덴으로 넘어간다 */
  /* 아담의 첫 문답 진입 시 1회 한국어 더빙(08_adam_breath.mp3) */
  voicePlay('breath');
}
const POV_RISE_MS = 1900;          /* 손이 내려가는 동안 눈높이의 동산이 함께 드러난다 */
function finishPov(silent) {
  if (!povBeatEl || povBeatEl.hidden) { if (world) world.classList.remove('pov-reveal'); app.dataset.pov = '0'; if (silent && voice.key === 'breath') voiceStop('pov-exit'); return; }
  if (!silent && povBeatEl.classList.contains('out')) return;
  clearTimeout(povT2);
  if (silent) { if (voice.key === 'breath') voiceStop('pov-exit'); povBeatEl.hidden = true; povBeatEl.classList.remove('open', 'out'); povBeatEl.setAttribute('aria-hidden', 'true'); world.classList.remove('pov-reveal'); app.dataset.pov = '0'; return; }
  povBeatEl.classList.add('out');
  if (proReduce()) {
    /* 모션 줄이기: 탭하면 즉시 에덴 전경 + 중앙 이야기 카드로 */
    if (voice.key === 'breath') voiceStop('pov-exit');
    povBeatEl.hidden = true; povBeatEl.classList.remove('open', 'out'); povBeatEl.setAttribute('aria-hidden', 'true');
    if (world) world.classList.remove('pov-reveal'); app.dataset.pov = '0';
    edenArrivalBeat();
    return;
  }
  /* 손과 바닥이 내려가는 동안 눈높이 동산으로 부드럽게 이어진다. */
  _seenCue['pov:riseAt'] = Math.round(performance.now());
  if (world) world.classList.add('pov-reveal');
  povT2 = setTimeout(function () {
    povBeatEl.hidden = true; povBeatEl.classList.remove('open', 'out'); povBeatEl.setAttribute('aria-hidden', 'true');
    world.classList.remove('pov-reveal'); app.dataset.pov = '0'; _seenCue['pov:hiddenAt'] = Math.round(performance.now());
    edenArrivalBeat();
  }, POV_RISE_MS + 80);
}
/* ============================================================
   하와 창조 장면 (창 2:21–22) — 클레이 영상 1회 재생(loop=false, 건너뛰기) → 카드
   PC/웹은 eden_eve_creation.mp4, 미니앱은 애니메이티드 WebP(8s) 후 같은 흐름
   ============================================================ */
let eveT = 0, eveT2 = 0, eveFallbackT = 0;
function evePending() {
  return G.phase === 'scene' && G.ch === 0 && G.scene === 4 && !proReduce() && !_seenCue['eve:done'];
}
function finishEveBeat(silent) {
  const eb = $('#eveBeat'), ev = $('#eveVideo'), ea = $('#eveAnim');
  if (!eb || eb.hidden) return;
  if (!silent && eb.classList.contains('out')) return;   /* 8-1: 건너뛰기 2연타 — 닫기 타이머(eveT2)를 지우기 전에 되돌아간다 */
  clearTimeout(eveT); clearTimeout(eveT2); clearTimeout(eveFallbackT);
  if (ev) { ev.dataset.on = '0'; try { ev.pause(); } catch (e) {} }
  if (voice.key === 'eve') voiceStop('eve-end');
  const wasDone = !!_seenCue['eve:done'];
  _seenCue['eve:done'] = 1; _seenCue['eve:shown'] = 1;
  syncEdenScene();                       /* 영상이 끝난 자리에 여자(창 2:23) 컷아웃을 드러낸다 */
  /* 하와는 창조 영상(또는 대체 애니메이션)이 끝난 이 순간부터 무대에 선다 */
  if (!wasDone && figurinesAllowed()) buildNpcs(false);
  if (silent) { eb.hidden = true; eb.classList.remove('open', 'out'); if (ev) ev.hidden = true; if (ea) ea.hidden = true; return; }
  eb.classList.add('out');
  eveT2 = setTimeout(function () {
    eb.hidden = true; eb.classList.remove('open', 'out');
    if (ev) { ev.hidden = true; ev.removeAttribute('src'); try { ev.load(); } catch (e) {} }
    if (ea) ea.hidden = true;
    if (G.phase === 'scene' && G.ch === 0 && G.scene === 4 && !G.cardOpen && !anyModalOpen()) setCard(true);
  }, 520);
}
function startEveBeat() {
  const eb = $('#eveBeat'), ev = $('#eveVideo'), ea = $('#eveAnim'); if (!eb) return;
  if (G.phase !== 'scene' || G.ch !== 0 || G.scene !== 4) return;
  if (proReduce()) { _seenCue['eve:done'] = 1; if (figurinesAllowed()) buildNpcs(false); return; }
  clearTimeout(eveT); clearTimeout(eveT2); clearTimeout(eveFallbackT);
  eb.hidden = false; eb.classList.remove('out'); void eb.offsetWidth; eb.classList.add('open');
  /* 하와 창조 영상과 동시에 한국어 더빙(07_eve_creation.mp3) 재생 */
  voicePlay('eve');
  const useAnim = function () {
    if (ev) { ev.dataset.on = '0'; try { ev.pause(); } catch (e) {} ev.hidden = true; }
    if (ea) { const src = 'bg/eden_eve_creation.webp'; if (ea.getAttribute('src') !== src) ea.src = src; ea.hidden = false; }
    clearTimeout(eveT); eveT = setTimeout(function () { finishEveBeat(false); }, 8000);
  };
  if (!ev) { useAnim(); return; }
  if (!ev._bound) {
    ev._bound = true;
    ev.addEventListener('ended', function () { if (ev.dataset.on === '1' && !eb.hidden) finishEveBeat(false); });
    ev.addEventListener('error', function () { if (ev.dataset.on === '1' && !eb.hidden) useAnim(); });
    ev.addEventListener('playing', function () { ev.dataset.playing = '1'; });
  }
  ev.dataset.on = '1'; ev.dataset.playing = '';
  ev.hidden = false; if (ea) ea.hidden = true;
  ev.loop = false; ev.poster = 'bg/eden_eve_creation_poster.webp';
  ev.src = 'video/eden_eve_creation.mp4';
  try { ev.load(); } catch (e) {}
  try { ev.currentTime = 0; } catch (e) {}
  let pr = null;
  try { pr = ev.play(); } catch (e) { useAnim(); return; }
  if (pr && pr.catch) pr.catch(function () { if (!ev.dataset.playing) useAnim(); });
  eveFallbackT = setTimeout(function () { if (!ev.dataset.playing && ev.dataset.on === '1' && !eb.hidden && !eb.classList.contains('out')) useAnim(); }, 1800);
}
/* 깊은 잠으로 눈을 감는 연출 → 어둠 속에서 3인칭 전환 → 하와 창조 영상 (장면 5 진입 시 1회) */
let sleepT = 0, sleepT2 = 0;
const SLEEP_CLOSE_MS = 1000;          /* 눈꺼풀이 다 감길 때까지 (CSS transition 1.05s) */
function hideSleepLid(instant) {
  clearTimeout(sleepT); clearTimeout(sleepT2); sleepT = 0; sleepT2 = 0;
  const lid = $('#sleepLid'); if (!lid) return;
  lid.classList.remove('on');
  if (instant) lid.hidden = true;
  else setTimeout(function () { if (!lid.classList.contains('on')) lid.hidden = true; }, 1150);
}
function startSleepBeforeEve() {
  if (proReduce()) { _seenCue['sleep:dark'] = 1; syncNarrativeView(); startEveBeat(); return; }
  const lid = $('#sleepLid');
  _seenCue['sleep:at'] = Math.round(performance.now());
  if (lid) { lid.hidden = false; lid.classList.remove('on'); void lid.offsetWidth; lid.classList.add('on'); }
  clearTimeout(sleepT); clearTimeout(sleepT2);
  sleepT = setTimeout(function () {
    sleepT = 0;
    if (!(G.phase === 'scene' && G.ch === 0 && G.scene === 4)) { hideSleepLid(true); return; }
    _seenCue['sleep:dark'] = Math.round(performance.now());
    syncNarrativeView();               /* 눈을 감은 어둠 속에서 3인칭으로 전환 — 화면에 티 나지 않는다 */
    startEveBeat();                    /* 어둠 위로 창조 영상이 떠오름 (잠든 아담을 바깥 3인칭에서) */
    sleepT2 = setTimeout(function () { sleepT2 = 0; hideSleepLid(false); }, 1550);
  }, SLEEP_CLOSE_MS);
}
/* 손을 내리고 동산을 바라본 직후 첫 선택을 열어 준다. */
function edenArrivalBeat() {
  if (G.phase !== 'scene' || G.ch !== 0 || G.scene !== 0) return;
  _seenCue['wake:done'] = 1;
  if (!G.cardOpen && !anyModalOpen()) setCard(true);
}
/* ============================================================
   서막 · 천지창조 — cinematic opening engine (단일 연속 MP4 · <video> 1개)
   auto-advancing beats · dark-scrim subtitles · Canvas 2D particles (zero WebGL)

   오프닝 6편(창 1:1–25)과 더빙 6종을 ffmpeg xfade(0.7s fade)로 이어 붙인
   video/creation_opening_full.mp4 (44.5s · 1280×720@24 · H.264 Main 3.1 + AAC 48k stereo) 하나를
   <video id="proVideo"> 하나로 A/B 더블 버퍼링 없이 끊김 없이 끝까지 재생한다.

   타임라인 (clip 8.000s × 6 · xfade 0.7s × 5 → 44.500s):
     beat 0 [ 0.00,  7.65)  1 창 1:1–5 빛
     beat 1 [ 7.65, 14.95)  2 창 1:6–10 궁창·물·뭍        (dissolve 7.30–8.00)
     beat 2 [14.95, 22.25)  3 창 1:11–13 풀·채소·열매    (dissolve 14.60–15.30)
     beat 3 [22.25, 29.55)  4 창 1:14–19 해·달·별        (dissolve 21.90–22.60)
     beat 4 [29.55, 36.85)  5 창 1:20–23 물고기·새      (dissolve 29.20–29.90)
     beat 5 [36.85, 44.50]  6 창 1:24–25 들의 짐승      (dissolve 36.50–37.20)
     beat 6  사람을 지으시다 카드 (창 1:27 · 2:7, 2.8s) → 에덴 1인칭 기상
   beat k의 startSec = 디졸브 한가운데(7.3k + 0.35초) · 더빙 k도 이 시각에 MP4 오디오 트랙에 합성되어 있다.
   ============================================================ */
const PRO_FULL_VIDEO = 'video/creation_opening_full.mp4';
const PRO_FULL_DUR = 44.5;                                   /* 단일 MP4 총 길이(초) */
const PRO_XFADE = 0.7;                                       /* 편 사이 디졸브 길이(초) */
const PRO_BEAT_TS = [0, 7.65, 14.95, 22.25, 29.55, 36.85];   /* beat 0~5 startSec (초) */
const PRO_BEAT_END = 44.5;
const PRO_BEAT_MS = [8500, 8500, 8500, 8500, 8500, 8500, 2800];   /* WebP 폴백(영상 없음/실패) + 사람 창조 카드 2.8s */
const PRO_DARK_SWITCH = 2.6;      /* beat 0: 첫 자막(흑암) → 두 번째 자막(빛이 있으라) 전환 시각 (영상 sec) */
const PRO_HARD_GRACE = 3500;      /* 영상이 멈춰 버렸을 때만 다음 구간으로 넘기는 안전 여유(ms) */
const PRO_FALLBACK_GRACE = 450;   /* WebP 폴백(영상 없음/실패)에서 구간을 넘기는 여유(ms) */
const PRO_SUB_OUT_MS = 240;       /* 자막 교체 리듬: 이전 자막 페이드아웃(240ms) → 교체 → 새 자막 페이드인(420ms) */
/* 6 acts of Creation — 1-to-1 with its Scripture beat (영상 폴백용 애니메이티드 WebP · 정지 프레임):
   1 창 1:1–5 빛 · 2 창 1:6–10 궁창과 물·뭍 · 3 창 1:11–13 풀·채소·열매 · 4 창 1:14–19 해·달·별 · 5 창 1:20–23 물고기·새 · 6 창 1:24–25 들의 짐승.
   beat 6 is the "사람을 지으시다" dawn card (no clip) → fades straight into Chapter 1 · Eden. */
const PRO_CLIPS = [
  { webp: 'bg/creation_opening.webp', still: 'bg/creation_opening_still.webp' },
  { webp: 'bg/creation_day2_3.webp', still: 'bg/creation_day2_3_still.webp', poster: 'bg/creation_day2_3_poster.webp' },
  { webp: 'bg/creation_day3_plants.webp', still: 'bg/creation_day3_plants_still.webp', poster: 'bg/creation_day3_plants_poster.webp' },
  { webp: 'bg/creation_day4_sky.webp', still: 'bg/creation_day4_sky_still.webp', poster: 'bg/creation_day4_sky_poster.webp' },
  { webp: 'bg/creation_day5_creatures.webp', still: 'bg/creation_day5_creatures_still.webp', poster: 'bg/creation_day5_creatures_poster.webp' },
  { webp: 'bg/creation_day6_animals.webp', still: 'bg/creation_day6_animals_still.webp' }
];
let proAutoRaf = 0, proSwapT = 0, proFallbackT = 0, proPartBeat = -1, proPartRaf = 0, proParts = [];
let proVidBound = false, proVidFailed = false, proVidReady = false, proVidActiveBeat = -1;
let proUnlocked = false, proBeatEnterAt = 0, proLastEndedAt = 0, proSeekLockUntil = 0, proResumeOnShow = false;
let proStageOn = false;
const proSwapLog = [];
let proSubBeat = -1, proSubSecond = false, proSubActive = 1, proSubWant = '', proSubToken = 0, proSubT = 0;
function proVideoEl() { return document.getElementById('proVideo'); }
function proVideoUsable() { return !proVidFailed && !!proVideoEl(); }
function proLog(ev, extra) {
  const o = Object.assign({ ev: ev, t: Math.round(performance.now()) }, extra || {});
  proSwapLog.push(o); if (proSwapLog.length > 200) proSwapLog.splice(0, proSwapLog.length - 200);
}
/* 영상 시각 t(초) → beat 번호(0~5). beat k는 PRO_BEAT_TS[k]부터 시작한다 (경계 = 디졸브 한가운데) */
function proBeatAt(t) {
  t = Math.max(0, +t || 0);
  for (let k = PRO_BEAT_TS.length - 1; k >= 0; k--) if (t >= PRO_BEAT_TS[k]) return k;
  return 0;
}
/* 음소거(M) 설정을 <video>.muted에 반영 — 소리를 끄면 영상 속 더빙도 함께 정지한다 */
function proApplyMute() {
  const v = proVideoEl(); if (!v) return;
  const mute = !G.prefs.sound;
  v.defaultMuted = mute;
  if (v.muted !== mute) v.muted = mute;
}
function proPlayVideo() {
  const v = proVideoEl(); if (!v || !v.getAttribute('src') || v.error) return;
  proApplyMute();
  let pr = null;
  try { pr = v.play(); } catch (e) {}
  if (pr && pr.catch) pr.catch(function (err) {
    if (G.phase !== 'prologue' || proVidFailed) return;
    proLog('play-blocked', { beat: G.proBeat | 0, msg: String(err && err.name || err), muted: v.muted });
    /* 자동재생 정책으로 소리 있는 재생이 막히면 음소거로라도 영상은 이어 간다 (다음 탭에서 소리 복구) */
    if (!v.muted) { v.muted = true; try { const p2 = v.play(); if (p2 && p2.catch) p2.catch(function () {}); } catch (e) {} }
  });
}
function proBindVideo() {
  const v = proVideoEl(); if (!v || proVidBound) return v;
  proVidBound = true;
  v.playsInline = true; v.loop = false; v.preload = 'auto'; v.muted = true; v.defaultMuted = true;
  const mark = function () { proVidReady = true; };
  v.addEventListener('loadeddata', mark);
  v.addEventListener('canplay', mark);
  v.addEventListener('canplaythrough', mark);
  v.addEventListener('timeupdate', function () { if (G.phase === 'prologue') proTimeCheck(); });
  v.addEventListener('waiting', function () { if (G.phase === 'prologue') proLog('waiting', { beat: G.proBeat | 0, ct: Math.round((v.currentTime || 0) * 100) / 100 }); });
  v.addEventListener('stalled', function () { if (G.phase === 'prologue') proLog('stalled', { beat: G.proBeat | 0, ct: Math.round((v.currentTime || 0) * 100) / 100 }); });
  v.addEventListener('seeking', function () { proLog('seeking', { beat: G.proBeat | 0, ct: Math.round((v.currentTime || 0) * 100) / 100 }); });
  v.addEventListener('seeked', function () { proLog('seeked', { beat: G.proBeat | 0, ct: Math.round((v.currentTime || 0) * 100) / 100 }); });
  v.addEventListener('playing', function () {
    if (G.phase !== 'prologue') return;
    const last = proSwapLog[proSwapLog.length - 1];
    if (!last || last.ev !== 'play' || last.beat !== (G.proBeat | 0)) proLog('play', { beat: G.proBeat | 0, readyState: v.readyState, sinceEnterMs: proBeatEnterAt ? Math.round(performance.now() - proBeatEnterAt) : null });
  });
  v.addEventListener('ended', function () {
    if (G.phase !== 'prologue') return;
    proLastEndedAt = performance.now();
    proLog('ended', { beat: G.proBeat | 0, ct: Math.round((v.currentTime || 0) * 100) / 100 });
    if ((G.proBeat | 0) === PROLOGUE_BEATS.length - 1) proEnterEden();
    else if ((G.proBeat | 0) < PROLOGUE_BEATS.length - 1) proNext();      /* 마지막 구간 끝 → 사람 창조 카드 */
  });
  v.addEventListener('error', function () {
    if (G.phase !== 'prologue') return;
    proLog('video-error', { beat: G.proBeat | 0, code: v.error ? v.error.code : 0 });
    proFallbackToAnim(G.proBeat | 0);
  });
  return v;
}
/* 영상 오류·미지원 → 이 구간부터 애니메이티드 WebP(또는 정지 프레임) + 별도 더빙 MP3 폴백 */
function proFallbackToAnim(beat) {
  if (proVidFailed) return;
  const anim = $('#proAnim'), v = proVideoEl(), clip = proClip(beat);
  proVidFailed = true;
  proLog('fallback', { beat: beat | 0 });
  if (v) { try { v.pause(); } catch (e) {} if (!v.hidden) v.hidden = true; }
  proVidActiveBeat = beat | 0;
  if (anim) {
    const src = proReduce() ? clip.still : clip.webp;
    if (anim.getAttribute('src') !== src) anim.src = src;
    anim.hidden = !(G.phase === 'prologue' && (G.proBeat | 0) === (beat | 0));
  }
  if (G.phase === 'prologue' && !proIsCard(beat | 0)) {
    voiceDuckSet(false);
    if (G.prefs.sound) voicePlay('pro' + clamp(beat | 0, 0, PRO_CLIPS.length - 1));
  }
}
/* 시간(timeupdate·rAF)으로 현재 currentTime이 어느 구간(beat 0~5)인지 판정 → 자막·점·상태를 바꾼다 */
function proTimeCheck() {
  const cur = G.proBeat | 0;
  if (G.phase !== 'prologue' || proIsCard(cur)) return;
  const v = proVideoEl(); if (!v || proVidFailed || v.readyState < 1) return;
  if (v.seeking || performance.now() < proSeekLockUntil) return;
  const ct = v.currentTime || 0;
  const b = proBeatAt(ct);
  if (b !== cur) { proSetBeat(b, 'video'); return; }
  if (b === 0) { const sec = ct >= PRO_DARK_SWITCH; if (proSubWant !== ('0|' + (sec ? 1 : 0))) renderProSub(sec); }
}
/* 영상 시각으로 구간이 넘어갈 때 (자연 재생 경과) */
function proSetBeat(b, src) {
  if (G.phase !== 'prologue') return;
  b = clamp(b | 0, 0, PROLOGUE_BEATS.length - 1);
  if ((G.proBeat | 0) === b) return;
  const v = proVideoEl();
  proLog('beat', { beat: b, from: src || 'video', ct: v ? Math.round((v.currentTime || 0) * 100) / 100 : null });
  G.proBeat = b; G._proFx = -1;
  renderPanel(); proBeatFx();
}
/* `다음 →` : 다음 구간의 정확한 startSec(PRO_BEAT_TS)로 video.currentTime을 옮긴다 */
function proJumpToBeat(k) {
  const v = proVideoEl();
  k = clamp(k | 0, 0, PROLOGUE_BEATS.length - 1);
  if (proIsCard(k)) { G.proBeat = k; G._proFx = -1; renderPanel(); proBeatFx(); return; }
  G.proBeat = k; G._proFx = -1;
  if (v && !proVidFailed) {
    try { v.currentTime = PRO_BEAT_TS[k]; } catch (e) {}
    proSeekLockUntil = performance.now() + 450;
    if (v.paused) proPlayVideo();
  }
  proLog('seek', { beat: k, to: PRO_BEAT_TS[k] });
  renderPanel(); proBeatFx();
}
/* 첫 사용자 탭(시작하기) 제스처 안에서 단일 <video> 재생을 시작한다 (모바일 자동재생 정책 대응) */
function proUnlockVideo() {
  const v = proBindVideo(); if (!v) return;
  proUnlocked = true; proApplyMute();
  if (G.phase === 'prologue' && v.getAttribute('src') && v.paused && !v.ended) proPlayVideo();
}
function proReduce() {
  if (G.prefs.reduce) return true;
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
}
function proIsCard(i) { const b = PROLOGUE_BEATS[clamp(i | 0, 0, PROLOGUE_BEATS.length - 1)]; return !!(b && b.card); }
function proClip(i) { return PRO_CLIPS[clamp(i | 0, 0, PRO_CLIPS.length - 1)] || PRO_CLIPS[0]; }
function proBeatMs(i) { return PRO_BEAT_MS[clamp(i | 0, 0, PROLOGUE_BEATS.length - 1)] || 5000; }
function syncProBeatAttr() {
  app.dataset.probeat = G.phase === 'prologue' ? String(clamp(G.proBeat | 0, 0, PROLOGUE_BEATS.length - 1)) : '';
}
function proSubFill(seg, i, second) {
  const b = PROLOGUE_BEATS[i] || {};
  if (i === 0 && b.open) {
    if (!second) seg.innerHTML = '<p class="pro-main">' + esc(b.open.text) + '</p><p class="pro-sub">' + esc(b.open.sub || '') + '</p>';
    else seg.innerHTML = '<p class="pro-main pro-say">“' + esc(b.say || '') + '”</p><p class="pro-sub">' + esc(b.text || '') + (b.ref ? ' · ' + esc(b.ref) : '') + '</p>';
    return;
  }
  seg.innerHTML = (b.say ? '<p class="pro-main pro-say">“' + esc(b.say) + '”</p>' : '') +
    '<p class="pro-sub">' + esc(b.text || '').replace(/\n/g, '<br>') + (b.ref ? ' · ' + esc(b.ref) : '') + '</p>';
}
function proSubReset() {
  clearTimeout(proSubT); proSubT = 0; proSubToken++;
  const segA = $('#proSegA'), segB = $('#proSegB');
  if (segA) { segA.classList.remove('show'); segA.innerHTML = ''; }
  if (segB) { segB.classList.remove('show'); segB.innerHTML = ''; }
  const card = $('#proCard'); if (card) card.innerHTML = '';
  proSubActive = 1; proSubBeat = -1; proSubSecond = false; proSubWant = '';
}
/* 자막·장절 교체: 이전 자막 페이드아웃(240ms) → 내용 교체 → 새 자막 페이드인(420ms).
   두 조각은 같은 자리(grid 1/1)에서 순차적으로만 보이므로 겹쳐 보이지 않는다. */
function renderProSub(showSecond, optBeat) {
  const sub = $('#proSub'); if (!sub) return;
  const on = G.phase === 'prologue'; if (sub.hidden === on) sub.hidden = !on; if (!on) return;
  const curBeat = clamp(G.proBeat | 0, 0, PROLOGUE_BEATS.length - 1);
  const i = optBeat != null ? clamp(optBeat | 0, 0, PROLOGUE_BEATS.length - 1) : curBeat;
  const b = PROLOGUE_BEATS[i] || {};
  if (b.card) {
    /* 사람을 지으시다 — 잠시 머무는 흑암→새벽 카드 (창 1:27 · 2:7) */
    const card = $('#proCard');
    if (card) card.innerHTML = '<div class="pc-inner"><div class="pc-kicker">' + esc(b.kicker || '') + '</div>' +
      (b.lines || []).map(function (ln, k) { return '<p class="pc-text' + (k ? ' b' : '') + '">' + esc(ln) + '</p>'; }).join('') +
      '<div class="pc-ref">' + esc(b.ref || '') + '</div></div>';
    proSubBeat = i; proSubSecond = false; proSubWant = i + '|card';
    return;
  }
  const segA = $('#proSegA'), segB = $('#proSegB'); if (!segA || !segB) return;
  const dots = $('#proDots'); if (dots) { let d = ''; for (let k = 0; k < PRO_CLIPS.length; k++) d += '<i class="' + (k === i ? 'on' : '') + '"></i>'; if (dots.innerHTML !== d) dots.innerHTML = d; }
  const nb = $('#btnProNext'); if (nb && nb.textContent !== '다음 →') nb.textContent = '다음 →';
  const second = i === 0 ? !!showSecond : false;
  const want = i + '|' + (second ? 1 : 0);
  if (proSubWant === want) return;                        /* 이미 이 자막으로 전환 중/완료 */
  proSubWant = want;
  clearTimeout(proSubT); proSubT = 0;
  const token = ++proSubToken;
  const curEl = proSubActive === 0 ? segA : segB;
  const swap = function () {
    if (token !== proSubToken || G.phase !== 'prologue') return;
    proSubT = 0;
    const nxt = 1 - proSubActive, inSeg = nxt === 0 ? segA : segB;
    proSubFill(inSeg, i, second);
    void inSeg.offsetWidth;
    segA.classList.toggle('show', nxt === 0);
    segB.classList.toggle('show', nxt === 1);
    proSubActive = nxt; proSubBeat = i; proSubSecond = second;
    proLog('sub', { beat: i, seg: nxt === 0 ? 'A' : 'B', second: second });
  };
  if (proReduce()) { swap(); return; }
  if (curEl.innerHTML) { curEl.classList.remove('show'); proSubT = setTimeout(swap, PRO_SUB_OUT_MS); }
  else swap();
}
function proStopAuto() { if (proAutoRaf) { cancelAnimationFrame(proAutoRaf); proAutoRaf = 0; } clearTimeout(proSwapT); proSwapT = 0; clearTimeout(proFallbackT); proFallbackT = 0; }
/* rAF 루프: 구간 판정(beat 0~5) · beat 0 두 번째 자막 · 카드(2.8s) → 에덴 (3차 패치: 진행선 .pro-bar 제거) */
function proStartAuto() {
  proStopAuto();
  if (G.phase !== 'prologue') return;
  const beat = G.proBeat | 0, card = proIsCard(beat), dur = proBeatMs(beat);
  const v = proVideoEl();
  let el = 0, lastT = 0;
  const step = function (t) {
    if (G.phase !== 'prologue' || (G.proBeat | 0) !== beat) { proAutoRaf = 0; return; }
    if (lastT) el += Math.min(400, Math.max(0, t - lastT));      /* 탭이 숨겨진 시간은 세지 않는다 */
    lastT = t;
    if (card) {
      /* 사람을 지으시다 카드: 2.8초 머문 뒤 에덴으로 */
      if (el >= dur) { proAutoRaf = 0; proNext(); return; }
      proAutoRaf = requestAnimationFrame(step); return;
    }
    if (proVideoUsable() && v && !v.hidden) {
      const ct = v.currentTime || 0;
      if (v.seeking || performance.now() < proSeekLockUntil) { proAutoRaf = requestAnimationFrame(step); return; }
      const b = proBeatAt(ct);
      if (b !== beat && !proIsCard(b)) { proSetBeat(b, 'video'); return; }   /* 새 beat의 proBeatFx가 루프를 다시 시작한다 */
      if (beat === 0) { const sec = ct >= PRO_DARK_SWITCH; if (proSubWant !== ('0|' + (sec ? 1 : 0))) renderProSub(sec); }
      if (v.error) { proFallbackToAnim(beat); }
      else if (!v.ended && v.paused && el > 900) proPlayVideo();     /* 재생이 멈춰 있으면 다시 재생 시도 */
      /* 영상이 이 구간에서 3.5초 넘게 벗어나지 못하면(버퍼링 등) 다음 구간으로 안전하게 넘어간다 */
      if (!v.ended && b === beat && el > dur + PRO_HARD_GRACE) { proAutoRaf = 0; proLog('stall-skip', { beat: beat, ct: Math.round(ct * 100) / 100 }); proNext(); return; }
    } else {
      /* WebP 폴백(영상 없음/실패·미니앱): 구간 타이머로 진행 */
      if (beat === 0) { const sec = el >= PRO_DARK_SWITCH * 1000; if (proSubWant !== ('0|' + (sec ? 1 : 0))) renderProSub(sec); }
      if (el >= dur + PRO_FALLBACK_GRACE) { proAutoRaf = 0; proNext(); return; }
    }
    proAutoRaf = requestAnimationFrame(step);
  };
  proAutoRaf = requestAnimationFrame(step);
  /* 카드는 타이머로도 한 번 더 보장한다 (rAF가 멈춘 환경) */
  if (card) proFallbackT = setTimeout(function () { if (G.phase === 'prologue' && (G.proBeat | 0) === beat) proNext(); }, dur + 60);
}
/* opening media: PC/웹은 단일 <video id="proVideo"> 하나로 creation_opening_full.mp4(44.5s)를 끊김 없이 재생한다.
   영상이 없으면(미니앱) 또는 실패하면 구간별 애니메이티드 WebP 폴백 */
function syncProMedia(on) {
  const anim = $('#proAnim');
  const i = clamp(G.proBeat | 0, 0, PROLOGUE_BEATS.length - 1);
  const card = proIsCard(i), clip = proClip(Math.min(i, PRO_CLIPS.length - 1)), reduce = proReduce();
  const v = proBindVideo();
  if (!v) {                       /* mini-app build: no <video> — animated WebP only */
    if (anim) {
      if (on && !card) { const src = reduce ? clip.still : clip.webp; if (anim.getAttribute('src') !== src) anim.src = src; anim.hidden = false; }
      else anim.hidden = true;
    }
    proVidActiveBeat = i;
    return;
  }
  if (!on) {                      /* 서막 종료: 정지하고 버퍼를 해제한다 (에덴·이후 장면의 메모리 회수) */
    try { v.pause(); } catch (e) {}
    if (!v.hidden) v.hidden = true;
    if (v.getAttribute('src')) { try { v.removeAttribute('src'); v.load(); } catch (e) {} }
    proVidActiveBeat = -1; proVidReady = false;
    if (anim) anim.hidden = true;
    return;
  }
  if (card) {                     /* 사람 창조 카드: 영상 정지·숨김 */
    try { if (!v.paused) v.pause(); } catch (e) {}
    if (!v.hidden) v.hidden = true;
    proVidActiveBeat = i;
    if (anim) anim.hidden = true;
    return;
  }
  if (proVidFailed) {             /* 폴백: 이 구간 WebP */
    try { if (!v.paused) v.pause(); } catch (e) {}
    if (!v.hidden) v.hidden = true;
    if (anim) { const src = reduce ? clip.still : clip.webp; if (anim.getAttribute('src') !== src) anim.src = src; anim.hidden = false; }
    proVidActiveBeat = i;
    return;
  }
  /* 정상: 단일 <video> 하나로 44.5s 타임라인을 끊김 없이 재생 (src 변경은 서막 시작 때 1회뿐) */
  const fresh = !v.getAttribute('src');
  if (fresh) {
    v.poster = PRO_CLIPS[0].still;
    v.src = PRO_FULL_VIDEO;
    try { v.load(); } catch (e) {}
    try { v.currentTime = PRO_BEAT_TS[i]; } catch (e) {}
    proLog('activate', { beat: i, src: PRO_FULL_VIDEO, at: PRO_BEAT_TS[i] });
  }
  if (v.hidden) v.hidden = false;
  if (anim && !anim.hidden) anim.hidden = true;
  if (proVidActiveBeat !== i) { proVidActiveBeat = i; proBeatEnterAt = performance.now(); }
  if (fresh || v.paused) proPlayVideo();
  /* 다음에 쓸 더빙 미리 받기: 에덴 첫 숨·하와 창조 (영상 6편 더빙은 이제 MP4 안에 있다) */
  if (i >= 4) { preloadDub('breath'); preloadDub('eve'); }
  else if (proVidFailed && DUB_FILES['pro' + (i + 1)]) preloadDub('pro' + (i + 1));
}
function syncProStage() {
  const on = G.phase === 'prologue';
  if (proStageOn !== on) {
    proStageOn = on;
    if (!on) {                                  /* 서막 → 에덴: 루프·파티클·자막 정리, BGM을 원래 볼륨으로 */
      proStopAuto(); proPartsStop(); proSubReset();
      if (voice.key && voice.key.indexOf('pro') === 0) voiceStop('prologue-exit');
      if (snd.duck) voiceDuckSet(false);
    }
  }
  syncProBeatAttr();
  const fx = $('#proFx'); if (fx) fx.hidden = !on;
  syncProMedia(on);
  const sub = $('#proSub'); if (sub) sub.hidden = !on;
}
/* ---------- prologue particles: lightweight Canvas 2D (works on Android WebView, no WebGL) ---------- */
function proCanvasSize() {
  const cv = $('#proCanvas'); if (!cv) return;
  const cw = Math.max(1, world.clientWidth || 1), ch = Math.max(1, world.clientHeight || 1);
  const dpr = fxDpr();           /* 모바일·<video> 재생 중에는 DPR 1로 제한 (렉 방지) */
  const w = Math.round(cw * dpr), h = Math.round(ch * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
}
function proPartsInit(beat) {
  proPartBeat = beat; proCanvasSize();
  const cv = $('#proCanvas'); if (!cv) return; const r = rnd;
  proParts = [];
  if (beat === 0) {
    for (let k = 0; k < 44; k++) proParts.push({ t: 0, x: r(0, 1), y: r(0, 0.46), s: r(0.7, 2.1), ph: r(0, 6.28), sp: r(0.9, 2.6), a: r(0.35, 0.95) });
    for (let k = 0; k < 38; k++) proParts.push({ t: 1, x: r(0, 1), y: r(0.52, 0.97), s: r(0.5, 1.6), ph: r(0, 6.28), sp: r(0.6, 2.0), vx: r(-0.014, 0.014) });
  } else if (beat === 1) {
    for (let k = 0; k < 58; k++) proParts.push({ t: 1, x: r(0, 1), y: r(0.42, 0.97), s: r(0.5, 1.9), ph: r(0, 6.28), sp: r(0.5, 2.2), vx: r(-0.022, 0.022), c: r(0, 1) });
    for (let k = 0; k < 12; k++) proParts.push({ t: 2, x: r(0, 1), y: r(0.3, 0.8), s: r(26, 70), ph: r(0, 6.28), sp: r(0.25, 0.6), vx: r(-0.012, 0.012), a: r(0.05, 0.12) });
  } else {
    for (let k = 0; k < 52; k++) proParts.push({ t: 3, x: r(0.04, 0.96), y: r(0, 1), s: r(0.8, 2.8), ph: r(0, 6.28), sp: r(0.5, 1.4), vy: r(0.16, 0.34), vx: r(-0.01, 0.01), a: r(0.4, 0.95) });
  }
}
function proPartsStop() { if (proPartRaf) cancelAnimationFrame(proPartRaf); proPartRaf = 0; }
function proPartsStart(beat) {
  proPartsStop();
  const cv = $('#proCanvas'); if (!cv) return;
  const ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
  proPartsInit(beat);
  if (proReduce()) { ctx.clearRect(0, 0, cv.width, cv.height); return; }
  const t0 = performance.now();
  const draw = function (t) {
    if (G.phase !== 'prologue' || (G.proBeat | 0) !== beat || proReduce()) { proPartRaf = 0; return; }
    const el = (t - t0) / 1000, Wd = cv.width, Hd = cv.height, kk = Wd / 900;
    ctx.clearRect(0, 0, Wd, Hd);
    for (let i = 0; i < proParts.length; i++) {
      const p = proParts[i];
      if (p.t === 0) {                 /* twinkling stars (beat 1) */
        const a = p.a * Math.pow(Math.max(0, Math.sin(el * p.sp * 1.7 + p.ph)), 2) + 0.05;
        ctx.globalAlpha = a; ctx.fillStyle = '#fff3cc';
        ctx.beginPath(); ctx.arc(p.x * Wd, p.y * Hd, (p.s * kk) + 0.35, 0, 6.2832); ctx.fill();
      } else if (p.t === 1) {          /* ocean shimmer / sparkling water glints (beat 1 & 2) */
        const px = (((p.x + el * p.vx) % 1) + 1) % 1;
        const a = Math.pow(Math.max(0, Math.sin(el * p.sp * 1.9 + p.ph)), 3) * 0.85 + 0.05;
        const w = (8 + p.s * 13) * kk, h = 1.1 + p.s * 0.55;
        ctx.globalAlpha = a; ctx.fillStyle = (p.c != null && p.c > 0.6) ? '#ffe9b8' : '#d9f0ff';
        ctx.beginPath(); ctx.ellipse(px * Wd, p.y * Hd, w / 2, h, 0, 0, 6.2832); ctx.fill();
      } else if (p.t === 2) {          /* drifting mist puffs (beat 2) */
        const px = ((((p.x + el * p.vx) % 1.2) + 1.2) % 1.2) - 0.1;
        ctx.globalAlpha = p.a;
        const g = ctx.createRadialGradient(px * Wd, p.y * Hd, 0, px * Wd, p.y * Hd, p.s * kk);
        g.addColorStop(0, 'rgba(232,244,255,.9)'); g.addColorStop(1, 'rgba(232,244,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px * Wd, p.y * Hd, p.s * kk, 0, 6.2832); ctx.fill();
      } else {                         /* rising golden breath-of-life motes (beat 3) */
        const prog = ((el * p.vy + p.ph * 0.16) % 1);
        const yy = 1.02 - prog * 0.8;
        const px = p.x + Math.sin(el * p.sp * 2 + p.ph) * 0.02 + p.vx * prog;
        const fade = Math.sin(prog * Math.PI);
        ctx.globalAlpha = p.a * (0.15 + 0.85 * fade);
        ctx.fillStyle = '#ffd98c';
        ctx.beginPath(); ctx.arc(px * Wd, yy * Hd, p.s * kk, 0, 6.2832); ctx.fill();
        ctx.globalAlpha *= 0.32; ctx.fillStyle = '#fff2cf';
        ctx.beginPath(); ctx.arc(px * Wd, yy * Hd, p.s * kk * 2.6, 0, 6.2832); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    proPartRaf = requestAnimationFrame(draw);
  };
  proPartRaf = requestAnimationFrame(draw);
}
function proBeatFx() {
  if (G.phase !== 'prologue') return;
  if (G._proFx === G.proBeat) return; G._proFx = G.proBeat;
  hideDivine();               /* the bottom-scrim subtitle replaces the old #divine quote during the opening */
  syncProBeatAttr();
  syncProMedia(true);         /* 단일 <video>: 같은 타임라인을 그대로 이어 재생 */
  const b0 = G.proBeat | 0;
  const fx = $('#proFx'); if (fx) { fx.classList.remove('beat-in'); void fx.offsetWidth; if (!proReduce() && (b0 === 0 || proVidFailed)) fx.classList.add('beat-in'); }   /* 1편·폴백(WebP)만 어둠에서 열림 — 영상은 디졸브로 이미 이어져 있다 */
  renderProSub(false);
  proStartAuto();
  proPartsStart(clamp(b0, 0, PROLOGUE_BEATS.length - 1));
  /* 오프닝 더빙: 단일 MP4 오디오 트랙에 이미 합성 → 영상 소리가 더빙. BGM만 28%로 더킹한다.
     영상이 없거나 실패하면(WebP 폴백·미니앱) 기존처럼 그 편의 더빙 MP3를 동기 재생 */
  if (G.phase === 'prologue' && !proIsCard(b0)) {
    if (proVideoUsable()) { proApplyMute(); voiceDuckSet(true); }
    else voicePlay('pro' + clamp(b0, 0, PRO_CLIPS.length - 1));
  } else if (G.phase === 'prologue') { voiceStop('prologue-card'); if (snd.duck) voiceDuckSet(false); }
}

/* ============================================================
   하단 슬림 대화 도크 · 무대 반응(카메라 포커스 · 선택 반응 · 조명 톤)
   · 이야기 진행 화면은 하단 30% 도크, 무대(#stageWrap)는 위 70%만 차지한다
   · 선택/장면 전환 때 카메라 타깃·캐릭터 이동/방향·조명 톤이 함께 반응
   ============================================================ */
function dockMode() {
  if (isCinemaPhase() || G.tab !== 'story') return false;
  if (G.phase === 'checkpoint') return false;     /* 제1권 창세기 50장 열린 마무리 엔딩: 무대를 온전히 두고 중앙 클레이 엔딩 카드(sheet)로 */
  return ['intro', 'scene', 'result', 'crisis', 'explore'].includes(G.phase);
}
function dockVisible() { return app.dataset.card === '1' && app.dataset.cardmode === 'dock'; }
let _dockRaf = 0;
function measureDock() {
  const panel = $('#panel');
  let h = 0;
  if (dockVisible() && panel && panel.getClientRects().length) h = Math.round(panel.getBoundingClientRect().height);
  const val = h + 'px';
  if (app.style.getPropertyValue('--dockH') !== val) app.style.setProperty('--dockH', val);
  G._dockH = h;
  return h;
}
function scheduleDockLayout() {
  if (_dockRaf) return;
  _dockRaf = requestAnimationFrame(function () {
    _dockRaf = 0;
    measureDock();
    /* 도크가 열리거나 접혀 무대 영역 크기가 실제로 바뀐 경우에만 다시 레이아웃 (평소 renderAll에서는 카메라를 건드리지 않는다) */
    const r = stageWrap.getBoundingClientRect();
    if (!cam.init || Math.abs(r.width - cam.sw) > 0.5 || Math.abs(r.height - cam.sh) > 0.5) layout(cam.init ? false : true);
    else syncHudSpace();
  });
}
function dockHeadInfo() {
  const ch = CHAPTERS[clamp(G.ch | 0, 0, CHAPTERS.length - 1)];
  if (G.phase === 'scene' || G.phase === 'result') {
    const sc = curScene(), cq = cueForScene(G.ch, G.scene);
    const who = (cq && cq.protagonist) || (ch && (ch.role || ch.num)) || '';
    if (G.phase === 'result') return { sub: ch.num + ' · ' + ch.name + ' · 결과', title: sc.title, who: who };
    return { sub: ch.num + ' · ' + ch.name + ' · 장면 ' + (G.scene + 1) + '/' + ch.scenes.length, title: sc.title, who: who };
  }
  if (G.phase === 'intro') return { sub: (ch.num || '') + ' · ' + (ch.sub || ''), title: ch.name, who: ch.role || '' };
  if (G.phase === 'crisis') return { sub: ch.num + ' · ' + ch.name, title: '기운이 다했습니다', who: '숨 고르기' };
  if (G.phase === 'checkpoint') return { sub: '창세기 1~50장', title: '제1권 · 창세기 완주', who: '나의 여정' };
  if (G.phase === 'explore') { const v = curView(); return { sub: '자유 탐험', title: (v.num || '') + ' · ' + (v.name || ''), who: '장면 골라 걷기' }; }
  return { sub: '', title: '', who: '' };
}
function syncDockHead() {
  const i = dockHeadInfo();
  const a = $('#dockSub'), b = $('#dockTitle'), c = $('#dockWho');
  if (a) a.textContent = i.sub || '';
  if (b) b.textContent = i.title || '';
  if (c) { c.textContent = i.who || ''; c.hidden = !i.who; }
}

/* ---------- 조명 톤 오버레이 (#toneFx) ---------- */
function setTone(t) {
  t = t || '';
  if (app.dataset.tone !== t) app.dataset.tone = t;
}
function sceneToneFor(mood) {
  return ({ storm: 'cool', tension: 'deep', night: 'deep', dawn: 'gold', awe: 'gold', warm: 'amber', calm: 'green' })[mood] || '';
}
function reactToneFor(c, mood) {
  const fx = (c && c.fx) || {}, tag = (c && c.tag) || '';
  const neg = ((fx.hp || 0) < 0 || (fx.food || 0) < 0);
  if (neg) return tag === 'heart' ? 'cool' : 'deep';
  if (tag === 'heart') return 'gold';
  if (tag === 'kind') return 'amber';
  if (tag === 'wise') return 'green';
  if (tag === 'bold') return 'rose';
  return 'gold';
}
function reactMoodFor(c) {
  if (!c) return 'calm';
  if (c.mood) return c.mood;
  const fx = c.fx || {}, tag = c.tag || '';
  if ((fx.hp || 0) <= -8) return 'storm';
  if ((fx.hp || 0) < 0 || (fx.food || 0) <= -6) return 'tension';
  if (tag === 'heart') return 'dawn';
  if (tag === 'kind') return 'warm';
  if (tag === 'wise') return 'calm';
  if (tag === 'bold') return 'awe';
  return 'warm';
}
function toneForState() {
  if (G.phase === 'result') { const c = G.pending && getChoice(G.pending); return c ? reactToneFor(c, reactMoodFor(c)) : sceneToneFor(currentMood()); }
  if (G.phase === 'scene' || G.phase === 'intro' || G.phase === 'explore' || G.phase === 'checkpoint') return sceneToneFor(currentMood());
  return '';
}

/* ---------- 장면별 카메라 포커스 [x%, y%, zoom] ---------- */
const SCENE_FOCUS = {
  eden: [[52, 70, 1.08], [43, 47, 1.10], [44, 45, 1.12], [20, 50, 1.08], [53, 53, 1.14],
         [44, 45, 1.14], [57, 26, 1.08], [49, 40, 1.08], [50, 48, 1.10], [55, 25, 1.12]],
  cain_abel: [[50, 44, 1.08], [56, 44, 1.12], [50, 36, 1.10], [40, 55, 1.08], [46, 66, 1.08]],
  ark: [[54, 46, 1.10], [42, 66, 1.08], [64, 40, 1.12], [68, 38, 1.10], [44, 70, 1.08], [60, 52, 1.08]],
  babel: [[48, 30, 1.12], [50, 48, 1.10], [50, 62, 1.08]],
  abraham: [[44, 62, 1.08], [55, 60, 1.08], [40, 56, 1.10], [50, 18, 1.12], [58, 62, 1.08], [46, 48, 1.08], [40, 58, 1.10]],
  sodom: [[46, 58, 1.08], [32, 58, 1.10], [28, 54, 1.11], [40, 74, 1.08], [30, 72, 1.08], [60, 60, 1.08], [60, 62, 1.08], [56, 56, 1.10]],
  moriah: [[62, 44, 1.10], [72, 26, 1.12], [46, 66, 1.08], [64, 50, 1.08], [50, 60, 1.08], [56, 50, 1.08], [58, 46, 1.08]],
  jacob_ladder: [[62, 46, 1.10], [72, 30, 1.12], [56, 60, 1.08], [50, 54, 1.08], [58, 60, 1.08]],
  jabbok: [[44, 64, 1.08], [58, 56, 1.12], [54, 62, 1.08], [44, 64, 1.08], [50, 50, 1.08], [50, 60, 1.08], [52, 58, 1.08], [46, 62, 1.08], [50, 64, 1.08]],
  joseph: [[40, 54, 1.10], [46, 58, 1.08], [52, 56, 1.08], [54, 56, 1.12]],
  goshen: [[40, 54, 1.10], [52, 44, 1.10], [50, 54, 1.08], [66, 34, 1.12]]
};
function chapterIdAt(ch) { const c = CHAPTERS[clamp(ch | 0, 0, CHAPTERS.length - 1)]; return c ? c.id : (curView() && curView().id) || ''; }
function focusForScene(ch, sc) {
  const cid = chapterIdAt(ch), arr = SCENE_FOCUS[cid];
  if (arr && arr.length) { const f = arr[clamp(sc | 0, 0, arr.length - 1)]; if (f) return f; }
  const v = (CHAPTERS[clamp(ch | 0, 0, CHAPTERS.length - 1)]) || curView();
  const h = v && v.hotspots && v.hotspots[0];
  return h ? [h.x, h.y, 1.06] : [50, 46, 1.06];
}
/* 주요 갈림길 선택 반응 — 선택지 원래 번호(_i)별로 카메라 좌표·방향/걸음·조명 톤(mood/tone)을 다르게 매핑 */
const CHOICE_REACT = {
  'eden-2': { 0: { cam: [44, 42, 1.14], anim: 'pray', tone: 'gold', mood: 'dawn' },
              1: { cam: [46, 48, 1.12], anim: 'step', tone: 'green', mood: 'calm', step: true },
              2: { cam: [50, 55, 1.10], anim: 'pray', tone: 'amber', mood: 'warm' } },
  'eden-4': { 0: { cam: [54, 53, 1.15], face: 1, step: true, anim: 'share', tone: 'gold', mood: 'warm' },
              1: { cam: [62, 70, 1.11], face: 1, step: true, anim: 'step', tone: 'green', mood: 'calm' },
              2: { cam: [50, 60, 1.13], face: 1, anim: 'cheer', tone: 'rose', mood: 'awe' } },
  'eden-5': { 0: { cam: [44, 44, 1.16], face: -1, step: true, anim: 'step', tone: 'deep', mood: 'tension' },
              2: { cam: [41, 39, 1.12], face: -1, anim: 'pray', tone: 'gold', mood: 'dawn' } },
  'eden-7': { 0: { cam: [48, 42, 1.12], anim: 'pray', tone: 'gold', mood: 'awe' },
              2: { cam: [54, 50, 1.10], face: 1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'eden-9': { 0: { cam: [56, 22, 1.14], face: 1, step: true, anim: 'step', tone: 'gold', mood: 'dawn' },
              1: { cam: [57, 30, 1.10], anim: 'pray', tone: 'deep', mood: 'night' },
              2: { cam: [48, 60, 1.10], anim: 'share', tone: 'amber', mood: 'warm' } },
  'cain_abel-0': { 0: { cam: [27, 36, 1.11], face: -1, step: true, anim: 'share', tone: 'amber', mood: 'warm' },
                   1: { cam: [70, 42, 1.13], face: 1, step: true, anim: 'pray', tone: 'gold', mood: 'dawn' },
                   2: { cam: [50, 44, 1.09], anim: 'share', tone: 'green', mood: 'calm' } },
  'cain_abel-1': { 0: { cam: [56, 44, 1.14], face: 1, step: true, anim: 'step', tone: 'cool', mood: 'tension' },
                   2: { cam: [56, 42, 1.16], face: 1, step: true, anim: 'step', tone: 'deep', mood: 'storm' } },
  'ark-0': { 0: { cam: [48, 24, 1.13], face: 1, step: true, anim: 'share', tone: 'green', mood: 'calm' },
             1: { cam: [62, 50, 1.11], face: 1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'ark-2': { 0: { cam: [63, 53, 1.15], face: 1, step: true, anim: 'step', tone: 'deep', mood: 'storm' },
             1: { cam: [50, 28, 1.11], anim: 'pray', tone: 'cool', mood: 'night' },
             2: { cam: [46, 66, 1.10], anim: 'share', tone: 'amber', mood: 'warm' } },
  'babel-0': { 1: { cam: [50, 16, 1.15], anim: 'pray', tone: 'gold', mood: 'awe' },
               2: { cam: [24, 44, 1.11], face: -1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'babel-1': { 0: { cam: [50, 72, 1.11], face: 1, step: true, anim: 'step', tone: 'green', mood: 'calm' },
               2: { cam: [46, 62, 1.10], face: -1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'abraham-3': { 0: { cam: [50, 13, 1.17], anim: 'pray', tone: 'deep', mood: 'night' },
                 1: { cam: [35, 58, 1.11], face: -1, step: true, anim: 'share', tone: 'amber', mood: 'warm' },
                 2: { cam: [44, 40, 1.12], anim: 'pray', tone: 'gold', mood: 'awe' } },
  'moriah-0': { 0: { cam: [60, 52, 1.10], face: 1, step: true, anim: 'share', tone: 'amber', mood: 'warm' },
                2: { cam: [56, 60, 1.12], face: -1, step: true, anim: 'step', tone: 'green', mood: 'calm' } },
  'moriah-1': { 0: { cam: [76, 21, 1.15], face: 1, step: true, anim: 'share', tone: 'gold', mood: 'awe' },
                1: { cam: [74, 30, 1.13], face: 1, anim: 'pray', tone: 'gold', mood: 'dawn' },
                2: { cam: [50, 14, 1.13], anim: 'hop', tone: 'amber', mood: 'dawn' } },
  'jabbok-0': { 0: { cam: [34, 58, 1.11], face: -1, step: true, anim: 'share', tone: 'amber', mood: 'warm' },
                1: { cam: [56, 64, 1.11], face: 1, step: true, anim: 'step', tone: 'green', mood: 'calm' },
                2: { cam: [58, 26, 1.13], anim: 'hop', tone: 'deep', mood: 'night' } },
  'jabbok-1': { 0: { cam: [74, 12, 1.15], face: 1, anim: 'pray', tone: 'gold', mood: 'dawn' },
                2: { cam: [56, 64, 1.13], face: 1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'joseph-0': { 0: { cam: [30, 52, 1.12], face: -1, step: true, anim: 'step', tone: 'green', mood: 'calm' },
                1: { cam: [43, 63, 1.11], anim: 'pray', tone: 'gold', mood: 'dawn' },
                2: { cam: [52, 58, 1.09], face: 1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'joseph-3': { 0: { cam: [52, 42, 1.13], anim: 'pray', tone: 'gold', mood: 'awe' },
                2: { cam: [59, 47, 1.13], face: 1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } },
  'goshen-3': { 0: { cam: [66, 34, 1.13], anim: 'pray', tone: 'gold', mood: 'dawn' },
                1: { cam: [40, 54, 1.11], face: -1, step: true, anim: 'share', tone: 'amber', mood: 'warm' } }
};
function setStageFocus(x, y, zoom, ms, why) {
  stageFocus = { x: clamp(x, 4, 96), y: clamp(y, 6, 94), zoom: clamp(zoom || 1, 1, 1.2), until: performance.now() + (ms || 5200), why: why || '' };
  return stageFocus;
}
function clearStageFocus() { stageFocus = null; }
function applySceneFocus() {
  if (G.phase !== 'scene') return;
  if (G.ch === 0 && G.scene === 0 && wakePending()) return;      /* 1인칭 기상 중에는 카메라를 붙잡지 않는다 */
  const cid = chapterIdAt(G.ch), arr = SCENE_FOCUS[cid];
  if (!(arr && arr.length)) {
    /* SCENE_FOCUS 표가 없는 무대는 연출 큐 v2 camera_beats.enter를 쓴다 (meta.camera.clamp 적용) */
    const db = stageDirBeatFor('enter');
    if (db && db.cam) { const c = stageCamBeat(db.cam); setStageFocus(c.x, c.y, c.zoom, 5400, 'dir-enter'); stageRecordBeat('camera', { key: 'enter', x: c.x, y: c.y, zoom: c.zoom, why: 'scene-enter' }); return; }
  }
  const f = focusForScene(G.ch, G.scene);
  setStageFocus(f[0], f[1], f[2], 5400, 'scene');
}
function pendingChoiceIndex() { const m = String(G.pending || '').split('-'); return +m[2] || 0; }
function reactForChoice(c, ci) {
  const tag = (c && c.tag) || '';
  const key = chapterIdAt(G.ch) + '-' + (G.scene | 0);
  const table = CHOICE_REACT[key];
  const f = focusForScene(G.ch, G.scene);
  const fx = (c && c.fx) || {};
  const neg = ((fx.hp || 0) < 0 || (fx.food || 0) < 0);
  const mood = reactMoodFor(c);
  let r = (table && table[ci]) ? Object.assign({}, table[ci]) : null;
  if (!r) {
    /* 연출 큐 v2 camera_beats·actor_beats(선택 성향 키) — CHOICE_REACT 표에 없는 갈림길은 연출 큐의 성향별 카메라·인물 반응을 쓴다 */
    const db = stageDirBeatFor(tag);
    if (db && db.cam) {
      const cb = stageCamBeat(db.cam);
      r = { cam: [cb.x, cb.y, cb.zoom], ms: cb.ms, dirBeat: db.key };
      if (db.actor) {
        r.dirBubble = db.actor.bubble || '';
        r.dirFace = db.actor.face === 'left' ? -1 : db.actor.face === 'right' ? 1 : null;
        if (db.actor.step_pct && (db.actor.step_pct.dx || db.actor.step_pct.dy)) r.dirStep = db.actor.step_pct;
      }
    } else {
      const dx = ({ heart: 0, kind: actor.face > 0 ? 6 : -6, wise: -6, bold: 7 })[tag];
      const dy = ({ heart: -8, kind: -2, wise: 2, bold: -4 })[tag];
      const zm = ({ heart: 1.10, kind: 1.06, wise: 1.08, bold: 1.12 })[tag] || 1.07;
      r = { cam: [clamp(f[0] + (dx == null ? 3 : dx), 8, 92), clamp(f[1] + (dy == null ? -3 : dy), 10, 88), Math.max(f[2] || 1.06, zm)] };
    }
  }
  if (!r.mood) r.mood = mood;
  if (!r.tone) r.tone = reactToneFor(c, r.mood);
  if (r.dirFace != null) r.face = r.dirFace;
  if (r.face == null) r.face = (r.cam[0] < actor.x - 1) ? -1 : (r.cam[0] > actor.x + 1 ? 1 : actor.face);
  if (!r.anim) {
    const fallback = neg ? 'step' : ({ heart:'pray', kind:'share', bold:'cheer' })[tag] || 'hop';
    r.anim = cueAnimFor(c && c.text, r.dirBubble ? cueAnimFor(r.dirBubble, fallback) : fallback);
  }
  if (r.dirStep) r.step = !neg;
  if (r.step === undefined) r.step = !neg && (tag === 'kind' || tag === 'bold');
  return r;
}
function reactNpcs(r) {
  if (!npcState.length) return;
  const now = performance.now();
  const na = (r.mood === 'tension' || r.mood === 'storm') ? 'pray' : (r.mood === 'calm' ? 'share' : 'cheer');
  npcState.forEach(function (st) {
    if (!st.el) return;
    const toward = actor.x >= st.x ? 1 : -1;
    if (!st._turning) turnFace(st, st.el, toward);
    st.pauseUntil = Math.max(st.pauseUntil || 0, now + 1100);
    if (st.el.dataset.anim !== 'walk') {
      st.el.dataset.anim = na;
      const el = st.el, a = na;
      setTimeout(function () { if (el.dataset.anim === a) el.dataset.anim = 'idle'; }, 1100);
    }
  });
}
let lastReact = null;
function applyChoiceReaction(c, ci) {
  if (!c) return null;
  if (ci == null) ci = pendingChoiceIndex();
  const r = reactForChoice(c, ci);
  const fx = c.fx || {};
  app.dataset.mood = r.mood;
  setTone(r.tone);
  setStageFocus(r.cam[0], r.cam[1], r.cam[2], r.ms || 4600, 'choice');
  if (r.dirBeat) stageRecordBeat('choice', { key: r.dirBeat, x: r.cam[0], y: r.cam[1], zoom: r.cam[2], face: r.face, step: r.dirStep || null, bubble: r.dirBubble || '', anim: r.anim });
  const hard = (fx.hp || 0) <= -8;
  const negChoice = hard || (fx.hp || 0) < 0 || (fx.food || 0) < 0;
  let moved = 0, walked = 0;
  if (actorVisible()) {
    const bubble = r.dirBubble || (negChoice ? actorLine('hard') : actorLine('choice'));
    const goStep = function () {
      if (!r.step || proReduce()) return 0;
      if (r.dirStep) {
        /* 연출 큐 actor safe_area(38~62, 52~78%) 안으로 제한 → 길 위·트렁크 밑동·닫힌 문 제약(nearestOnWalk) 우선 */
        const sx = clamp(actor.x + clamp(r.dirStep.dx || 0, -3, 3), SDIR_ACTOR_SAFE.x_min, SDIR_ACTOR_SAFE.x_max);
        const sy = clamp(actor.y + clamp(r.dirStep.dy || 0, -3, 3), SDIR_ACTOR_SAFE.y_min, SDIR_ACTOR_SAFE.y_max);
        const want = nearestOnWalk(curView().id, sx, sy);
        if (want.x < SDIR_ACTOR_SAFE.x_min - 0.01 || want.x > SDIR_ACTOR_SAFE.x_max + 0.01 || want.y < SDIR_ACTOR_SAFE.y_min - 0.01 || want.y > SDIR_ACTOR_SAFE.y_max + 0.01) return 0;
        if (Math.hypot(want.x - actor.x, want.y - actor.y) < 0.35) return 0;
        const dtb = doorClamp(curView().id, want.x, want.y), ttb = trunkClamp(curView().id, want.x, want.y);
        if (dtb.hit || ttb.hit) return 0;
        const ms = actorWalkTo(want.x, want.y, { after: function () { if (actorVisible()) playActorAction(r.anim, bubble, 1400); } });
        moved = ms;
        return ms;
      }
      const sp = Array.isArray(r.step) ? r.step : (r.cam[0] < actor.x ? [-2.2, -0.6] : [2.2, -0.6]);
      /* 한 걸음도 길 위 → 트렁크 밑동·닫힌 문 제약을 통과한 지점으로만 */
      const want = nearestOnWalk(curView().id, actor.x + sp[0], actor.y + sp[1]);
      if (Math.hypot(want.x - actor.x, want.y - actor.y) < 0.35) return 0;
      const ms = actorWalkTo(want.x, want.y, { after: function () { if (actorVisible()) playActorAction(r.anim, bubble, 1400); } });
      moved = ms;
      return ms;
    };
    walked = goStep();
    if (actor._lookFace) endGlance(actorEl, actor);
    if (!walked) {
      if (r.face && actor.face !== r.face) {
        if (actor._turning) setTimeout(function () { if (actorVisible()) turnFace(actor, actorEl, r.face); }, TURN_MS + 40);
        else turnFace(actor, actorEl, r.face);
      }
      playActorAction(r.anim, bubble, 1500);
    }
  }
  reactNpcs(r);
  lastReact = { ch: G.ch, chId: chapterIdAt(G.ch), scene: G.scene, choice: c._id || G.pending || '', ci: ci, tag: c.tag || '',
    cam: r.cam.slice(), mood: r.mood, tone: r.tone, face: r.face, anim: r.anim, step: !!r.step, moved: moved, walked: walked,
    actor: { x: Math.round(actor.x * 100) / 100, y: Math.round(actor.y * 100) / 100, face: actor.face },
    t: Math.round(performance.now()) };
  return lastReact;
}

/* ============================================================
   flow
   ============================================================ */
/* hotfix1: 오프닝(흑암) 시작 전 — 에덴 레이어(빈터·나뭇잎·눈높이·연출 컷)와 영상 시각을 즉시 초기화한다 */
function resetOpeningStage() {
  clearEdenChoiceAction();
  if (edenEye) edenEye.hidden = true;
  const bg = $('#edenBg'); if (bg) { bg.classList.remove('on', 'gaze'); bg.dataset.on = '0'; bg.dataset.art = ''; }
  ['#edenBgA', '#edenBgB'].forEach(function (s) { const im = $(s); if (im) im.classList.remove('on'); });
  edenBgSrcCur = ''; edenSceneKey = '';
  if (app.dataset.edenclearing !== '0') app.dataset.edenclearing = '0';
  const pv = proVideoEl(); if (pv) { try { if (pv.currentTime) pv.currentTime = PRO_BEAT_TS[0] || 0; } catch (e) {} }
  G.proBeat = 0; G._proFx = -1;
  resetKfStage();                 /* 5단계-C hotfix1: 클레이 키프레임 무대도 오프닝 흑암 위에 남지 않게 즉시 초기화 */
  dismissSceneBridge(true);       /* 6단계: 전환 안내도 즉시 내린다 */
  clearTimeout(kfBeatT); kfBeatT = 0; kfBeatKey = ''; kfBeatIdx = -1;
}
function newRunFlow() {
  closeMenu(); closePinCard(); closeNpcCard(); hideDivine();
  proUnlockVideo();                     /* 사용자 탭 제스처: 단일 <video> 재생 준비 */
  proSubReset();
  G.phase = 'prologue'; G.proBeat = 0; G._proFx = -1; G.tab = 'story';
  resetOpeningStage();
  renderAll(); proBeatFx();
  proUnlockVideo();
}
function startNewRun(trait, opts) {
  if (!TRAITS[trait]) return;
  const t = TRAITS[trait], st = t.stats || { hp: 60, food: 60 };
  G.trait = trait; G.hp = st.hp; G.food = st.food; G.mind = '';
  G.items = []; G.used = []; G.journal = []; G.flags = {}; G.ifs = []; G.helped = []; G.basket = {}; G.harv = {};
  G.found = {}; G.npcs = []; G.tags = { kind: 0, bold: 0, heart: 0, wise: 0 }; G.picks = 0;
  G.ch = 0; G.scene = 0; G.pending = null; G.pendingDelta = null; G.completed = false; G.hasSave = true; G.snap = null;
  G.memories = []; G.afterglow = null; Object.keys(_seenCue).forEach(function (k) { if (k.indexOf('kd:') === 0) delete _seenCue[k]; });
  Object.keys(_seenDivine).forEach(function (k) { delete _seenDivine[k]; });   /* 새 여정: 하나님의 말씀 자막을 다시 보여 준다 */
  try { localStorage.removeItem(LSK.memories); } catch (e) {}
  G.pickBack = null; choicesShownFor = ''; narrViewKey = '';   /* 새 여정: 서사 시점을 다시 1인칭부터 */
  if (t.start && ITEMS[t.start] && !G.items.includes(t.start)) G.items.push(t.start);
  enterChapter(0);
  if (opts && opts.skipIntro) beginChapter();     /* 서막 → 사람 창조 카드 → 곧바로 제1장 에덴동산 · 아담 1인칭 기상 */
  if (!(opts && opts.quiet)) toast('새 여정을 시작합니다 · ' + t.name);
  sfx('bell');
}
function pickTrait(k) {
  if (!TRAITS[k]) return;
  if (G.pickBack) {
    /* 메뉴 → 피규어/외형 변경: 겉모습(피규어)과 성향 선택지만 바뀌고 여정·능력치는 그대로 */
    const back = G.pickBack; G.pickBack = null;
    G.trait = k; G.phase = back; G.tab = 'story';
    saveAll(); sfx('pluck'); renderAll(); if (G.phase === 'scene') sceneCues();
    toast('피규어 외형을 바꿨습니다 · ' + TRAITS[k].name);
    return;
  }
  startNewRun(k);
}
/* 세대교체 — 새 장의 주인공으로 넘어가면 몸(체력)과 양식은 그 사람의 시작 상태로 새로 시작한다 (이전 인물의 피로·배고픔은 승계하지 않는다) */
function baselineStatsFor(trait) {
  const t = TRAITS[trait] || {}, st = t.stats || {};
  return { hp: clamp(st.hp == null ? 70 : st.hp, 1, 100), food: clamp(st.food == null ? 60 : st.food, 1, 100) };
}
function enterChapter(ch) {
  const prevCh = G.ch | 0, nextCh = clamp(ch | 0, 0, CHAPTERS.length - 1);
  G.ch = nextCh; G.scene = 0; G.pending = null; G.pendingDelta = null; G.phase = 'intro'; G.tab = 'story';
  if (nextCh > 0 && nextCh !== prevCh && G.trait && TRAITS[G.trait]) {
    const b = baselineStatsFor(G.trait);
    G.hp = b.hp; G.food = b.food; G.mind = '';
  }
  G.snap = { hp: G.hp, food: G.food, items: G.items.slice(), used: G.used.slice(), journalLen: G.journal.length, tags: Object.assign({}, G.tags), picks: G.picks, flags: Object.assign({}, G.flags) };
  closePinCard(); closeNpcCard(); hideDivine(); saveAll(); renderAll();
}
function beginChapter() { if (G.phase !== 'intro') return; G.phase = 'scene'; sfx('pluck'); saveAll(); renderAll(); sceneCues(); }
/* Stage 4 — 선택 연출 데이터
   · kind:'breath'|'scoop'|'prayer' → #edenChoiceScene (0-0 첫 아침 동작)
   · kind:'cut' → 결과 카드 전에 무대에서 「연출 컷」이 먼저 흐른다 (0-1~0-9)
     · art: 전용 일체형 일러스트 컷(0-5-0 열매 따서 먹기 → 아담에게 건넴 · 창 3:6)
     · zoom: 현재 장면 일러스트가 고른 대상 쪽으로 부드럽게 다가간다 (0-3 동물 등)
   · 각 step = { art, zoom, text, ref, ms } — 탭/Enter 로 건너뛸 수 있고, 타이머로도 자동 진행(막힘 0) */
const EDEN_CHOICE_ACTIONS = {
  '0-0-0': { kind:'breath', text:'고개를 들고 깊이 숨을 들이마십니다.', ms:1900, sound:'eden_choice_inhale.mp3' },
  '0-0-1': { kind:'scoop', text:'개울에 손을 담갔다가 두 손에 물을 떠 올립니다.', ms:2650, sound:'eden_choice_scoop.mp3' },
  '0-0-2': { kind:'prayer', text:'고개를 숙여 첫 숨에 감사합니다.', ms:1500 },
  /* 0-1 동산을 맡기심 */
  '0-1-0': { kind:'cut', steps:[ { zoom:'center', text:'동산 문가에 서자 이슬 매단 잎들이 바람에 가볍게 흔들립니다.', ms:1450 } ] },
  '0-1-1': { kind:'cut', steps:[ { zoom:'wide', text:'물줄기가 흙을 적시자 어린 잎이 반짝 기지개를 켭니다.', ms:1450 } ] },
  '0-1-2': { kind:'cut', steps:[ { zoom:'center', text:'“맡겨 주셔서 감사합니다.” 풀벌레 소리마저 잠시 멎은 듯 동산이 고요합니다.', ms:1500 } ] },
  /* 0-2 선악을 알게 하는 나무의 말씀 */
  '0-2-0': { kind:'cut', steps:[ { zoom:'tree', text:'그 말씀을 마음에 천천히 새깁니다. 나무 사이로 부는 바람이 한결 맑게 들립니다.', ms:1500 } ] },
  '0-2-1': { kind:'cut', steps:[ { zoom:'tree', text:'가까이서 보니 열매는 달콤해 보이기보다 다소 엄숙합니다. 손을 대지 않아야 할 이유가 마음에 고입니다.', ms:1650 } ] },
  '0-2-2': { kind:'cut', steps:[ { zoom:'center', text:'풀 위에 무릎을 내리고 조용히 다짐합니다. “제가 이 말씀을 잊지 않게 해 주세요.”', ms:1550 } ] },
  /* 0-3 짐승과 새의 이름 짓기 — 고른 동물 쪽으로 부드럽게 다가간다 */
  '0-3-0': { kind:'cut', steps:[ { zoom:'deer', text:'“사슴.” 사슴이 귀를 쫑긋 세우고 고개를 갸웃하며 당신의 손바닥에 이마를 비빕니다.', ms:1750 } ] },
  '0-3-1': { kind:'cut', steps:[ { zoom:'sheep', text:'“어린 양, 털양…” 이름을 받은 양 떼가 한 마리씩 당신 곁으로 몰려듭니다.', ms:1750 } ] },
  '0-3-2': { kind:'cut', steps:[ { zoom:'wide', text:'이름을 받은 짐승들이 하나둘 제자리로 돌아갑니다. 해 질 무렵의 빛이 길게 내려앉습니다.', ms:1750 } ] },
  /* 0-4 깊은 잠, 갈비뼈로 지으신 여자 (창 2:23) */
  '0-4-0': { kind:'cut', steps:[ { zoom:'woman', text:'“이는 내 뼈 중의 뼈요 살 중의 살이라!” 여자가 수줍게 웃으며 고개를 기울입니다.', ms:1700 } ] },
  '0-4-1': { kind:'cut', steps:[ { zoom:'woman', text:'여자는 말할 때마다 고개를 끄덕이며 눈을 반짝입니다. 동산에 두 사람의 발걸음이 생깁니다.', ms:1550 } ] },
  '0-4-2': { kind:'cut', steps:[ { zoom:'woman', text:'한 소절이 끝나자 새들이 한꺼번에 화답합니다. 여자도 작은 목소리로 따라 부릅니다.', ms:1600 } ] },
  /* 0-5-0 실제 성경의 길 — 열매를 따서 한 입 베어 물고(창 3:6) → 함께 있는 남편에게 건넨다(창 3:6) */
  '0-5-0': { kind:'cut', steps:[
    { art:'pick_bite', text:'여자는 가지에서 열매를 따서, 천천히 한 입 베어 뭅니다.', ref:'성경 이야기 · 창세기 3:6', ms:1800 },
    { art:'hand_fruit', text:'여자는 남편에게도 열매를 건넵니다. 남편도 그것을 먹습니다.', ref:'성경 이야기 · 창세기 3:6', ms:2000 }
  ] },
  /* 0-6 무화과잎 옷과 저녁 바람 */
  '0-6-0': { kind:'cut', steps:[ { zoom:'thicket', text:'커다란 잎을 이어 붙이자 그럴듯한 치마가 됩니다. 그러나 바람이 불자 잎이 파스락 떨립니다.', ms:1650 } ] },
  '0-6-1': { kind:'cut', steps:[ { zoom:'thicket', text:'하와가 떨리는 손으로 당신의 소매를 잡습니다. 두 사람은 함께 걸음을 뗍니다.', ms:1600 } ] },
  '0-6-2': { kind:'cut', steps:[ { zoom:'thicket', text:'풀잎 끈으로 허리를 감자 옷이 흘러내리지 않습니다. 적어도 바람은 막을 수 있었습니다.', ms:1650 } ] },
  /* 0-7 저녁 바람 속의 부르심 (0-7-1은 IF 분기) */
  '0-7-0': { kind:'cut', steps:[ { zoom:'center', text:'바람이 잔잔해지고, 따뜻한 빛이 어깨 위에 내려앉습니다. 감출 것이 없을 때 마음이 가벼워집니다.', ms:1650 } ] },
  '0-7-2': { kind:'cut', steps:[ { zoom:'center', text:'하와도 고개를 듭니다. 두 사람은 같은 자리에 함께 섭니다.', ms:1500 } ] },
  /* 0-8 “너는 어찌하여 그리하였느냐?” */
  '0-8-0': { kind:'cut', steps:[ { zoom:'center', text:'말이 나오자마자 마음이 무거워집니다. 하와의 눈이 바닥으로 떨어집니다.', ms:1600 } ] },
  '0-8-1': { kind:'cut', steps:[ { zoom:'center', text:'고백을 끝낸 마음이 무거운 대신 이상하게 평안합니다. 바람이 다시 불어와 눈물을 말립니다.', ms:1650 } ] },
  '0-8-2': { kind:'cut', steps:[ { zoom:'center', text:'침묵은 길어지고, 동산의 해가 천천히 기울어 갑니다.', ms:1500 } ] },
  /* 0-9 가죽옷과 닫히는 에덴 문 */
  '0-9-0': { kind:'cut', steps:[ { zoom:'gate', text:'가죽옷이 찬 바람을 막아 줍니다. 발은 떨렸으나 길은 이어져 있습니다.', ms:1700 } ] },
  '0-9-1': { kind:'cut', steps:[ { zoom:'gate', text:'불꽃이 살아나자 얼굴에 주황빛 온기가 번집니다. 어둠이 한 걸음 물러섭니다.', ms:1700 } ] },
  '0-9-2': { kind:'cut', steps:[ { zoom:'gate', text:'두 사람의 어깨가 맞닿습니다. 동산 밖 밤도 서로 곁에 있으면 견딜 만합니다.', ms:1700 } ] }
};
let edenChoiceAction = null, edenChoiceTimer = 0, edenChoiceAudio = null;
let edenCut = null, edenCutTimer = 0;
function clearEdenCut() {
  clearTimeout(edenCutTimer); edenCutTimer = 0;
  edenCut = null;
  const layer = $('#edenCut');
  if (layer) { layer.hidden = true; layer.dataset.step = ''; layer.dataset.stepId = ''; }
}
function clearEdenChoiceAction() {
  clearTimeout(edenChoiceTimer); edenChoiceTimer = 0;
  clearEdenCut();
  if (edenChoiceAudio) { edenChoiceAudio.pause(); edenChoiceAudio = null; }
  edenChoiceAction = null;
  const scene = $('#edenChoiceScene');
  if (scene) { scene.hidden = true; scene.dataset.action = ''; }
}
function useEdenCut(id, action, onDone) {
  const layer = $('#edenCut');
  if (!layer || !action.steps || !action.steps.length) return false;
  clearEdenChoiceAction();
  edenChoiceAction = id;
  edenCut = { id: id, steps: action.steps, i: 0, done: onDone, art: '', zoom: '' };
  layer.hidden = false;
  app.dataset.actionPlaying = '1';
  renderEdenCutStep();
  return true;
}
function renderEdenCutStep() {
  if (!edenCut) return;
  const st = edenCut.steps[edenCut.i] || {};
  edenCut.art = st.art || ''; edenCut.zoom = st.zoom || '';
  const layer = $('#edenCut');
  const t = $('#edenCutText'), r = $('#edenCutRef'), h = $('#edenCutHint');
  if (t) t.textContent = st.text || '';
  if (r) r.textContent = st.ref || '';
  if (h) h.hidden = !(edenCut.i < edenCut.steps.length - 1);
  if (layer) {
    layer.dataset.step = String(edenCut.i + 1); layer.dataset.stepId = edenCut.id;
    const bar = layer.querySelector('.ec-bar');
    if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
  }
  clearTimeout(edenCutTimer);
  edenCutTimer = setTimeout(function () { edenCutNext(); }, Math.max(600, st.ms || 1600));
  syncEdenScene();
}
function edenCutNext() {
  if (!edenCut) return;
  clearTimeout(edenCutTimer); edenCutTimer = 0;
  const c = edenCut;
  if (c.i < c.steps.length - 1) { c.i++; renderEdenCutStep(); return; }
  edenCut = null;
  const layer = $('#edenCut'); if (layer) { layer.hidden = true; layer.dataset.step = ''; layer.dataset.stepId = ''; }
  edenChoiceAction = null;
  syncEdenScene();
  if (typeof c.done === 'function') c.done();
}
function startEdenChoiceAction(id, onDone) {
  const action = EDEN_CHOICE_ACTIONS[id];
  if (!action || proReduce()) return false;
  if (action.kind === 'cut') return useEdenCut(id, action, onDone);
  const scene = $('#edenChoiceScene');
  if (!scene) return false;
  edenChoiceAction = id;
  scene.dataset.action = action.kind;
  $('#edenChoiceActionText').textContent = action.text;
  scene.hidden = false;
  if (action.sound && G.prefs.sound) {
    edenChoiceAudio = new Audio('audio/' + action.sound);
    edenChoiceAudio.volume = .34;
    const request = edenChoiceAudio.play(); if (request && request.catch) request.catch(function () {});
  }
  edenChoiceTimer = setTimeout(function () {
    const sameChoice = G.phase === 'result' && G.pending === id;
    clearEdenChoiceAction();
    if (sameChoice) onDone();
  }, action.ms);
  return true;
}
function choose(id) {
  if (G.phase !== 'scene' || G.tab !== 'story') return;
  if (godWordBusy()) return;                 /* 하나님의 말씀 자막이 끝나기 전에는 선택지를 받지 않는다 */
  if (sbActive) dismissSceneBridge(true);    /* 6단계: 전환 안내 중에 바로 선택해도 막지 않는다 */
  const c = getChoice(id); if (!c) return;
  if (c.ifId) { openIfBranchStage(c.ifId); return; }
  if (voice.key && voice.key.indexOf('key_') === 0) voiceStop('choice');
  const sc = curScene(), ch = curChapter(); sfx('pluck');
  const actual = applyFx(c.fx); let gotItem = null;
  if (c.item && !G.items.includes(c.item) && !G.used.includes(c.item)) { G.items.push(c.item); gotItem = c.item; }
  if (c.tag && G.tags[c.tag] != null) G.tags[c.tag]++;
  if (c.flag && FLAGS[c.flag]) G.flags[c.flag] = (G.flags[c.flag] || 0) + 1;
  G.picks++; G.pending = id; G.pendingDelta = { fx: actual, item: gotItem };
  G.mind = mindForChoice(c) || G.mind || '';
  G.journal.push({ kind: 'choice', ch: ch.id, scene: G.scene, title: sc.title, choice: c.text, result: c.result, verse: c.verse || '' });
  G.phase = 'result'; saveAll(); closePinCard(); closeNpcCard();
  const showResult = function () {
    G.cardOpen = true; renderAll(); showFloats(actual, gotItem); updateBadges();
    applyChoiceReaction(c, +(String(id).split('-')[2] || 0));
    syncBgm();
  };
  if (startEdenChoiceAction(id, showResult)) { renderAll(); return; }
  showResult();
}
function advance() {
  if (bridge.on) { bridgeNext(); return; }        /* 제1→2장 정착 다리: 다음 컷 */
  if (edenCut) { edenCutNext(); return; }          /* 연출 컷: 다음 컷(탭·Enter 건너뛰기) */
  if (G.phase !== 'result' || edenChoiceAction) return;
  if (performance.now() < advanceLock) return; advanceLock = performance.now() + 620;
  if (G.tab !== 'story') { G.tab = 'story'; }
  if (G.hp <= 0 || G.food <= 0) { G.phase = 'crisis'; saveAll(); renderAll(); return; }
  const ch = curChapter();
  if (G.scene < ch.scenes.length - 1) {
    warmTransition(() => { G.scene++; G.pending = null; G.pendingDelta = null; G.phase = 'scene'; G.tab = 'story'; closeNpcCard(); saveAll(); renderAll(); sceneCues(); });
  } else if (G.ch < CHAPTERS.length - 1) {
    const nx = CHAPTERS[G.ch + 1];
    /* 2차 패치: 장이 끝나면 바로 넘어가지 않고 그 장의 핵심 성경 말씀 + 장절을 고요히 띄운다 (약 2.9초 자동 진행·탭하면 즉시 다음) */
    if (nx._book !== ch._book) { warmTransition(() => { startChapterOutro(finishBook); }); }      /* 책 경계 → 완주 체크포인트 */
    else if (G.ch === 0) { warmTransition(() => { startChapterOutro(() => startBridge(() => enterChapter(1))); }); }   /* Stage 4: 제1장 → 정착 다리(3컷) → 제2장 가인과 아벨 */
    else { warmTransition(() => { startChapterOutro(() => { enterChapter(G.ch + 1); }); }); }
  } else {
    warmTransition(() => { startChapterOutro(finishBook); });      /* 마지막 장(제11장 고센) → 창세기 50장 열린 마무리 엔딩 */
  }
}
function finishBook() {
  /* 제N권 완주 체크포인트. 다음 책이 registry 에 있으면 '다음 권으로 이어 걷기' 버튼이 열립니다.
     (최종 엔딩/천국·지옥 장면은 data/endings.js 의 미래 모듈 · 현재 비활성) */
  endingT0 = performance.now();
  G.completed = true; G.phase = 'checkpoint'; G.tab = 'story'; G.pending = null; G.pendingDelta = null;
  G.resumePhase = 'checkpoint'; closePinCard(); closeNpcCard(); hideDivine();
  if (voice.el) voiceStop('ending');
  saveAll(); renderAll(); syncBgm(); sfx('harp');
}
function finishGenesis() { finishBook(); }
function retryChapter() {
  const s = G.snap;
  if (s) {
    G.hp = Math.max(s.hp, 25); G.food = Math.max(s.food, 25);
    G.items = (s.items || []).slice(); G.used = (s.used || []).slice(); G.journal = G.journal.slice(0, s.journalLen ?? G.journal.length);
    G.tags = Object.assign({ kind: 0, bold: 0, heart: 0, wise: 0 }, s.tags || {}); G.picks = s.picks | 0; G.flags = Object.assign({}, s.flags || {});
  } else { G.hp = Math.max(G.hp, 40); G.food = Math.max(G.food, 40); }
  G.scene = 0; G.pending = null; G.pendingDelta = null; G.phase = 'scene'; G.tab = 'story';
  saveAll(); renderAll(); sceneCues(); toast('이 장의 처음으로 돌아왔습니다');
}
function warmTransition(fn) {
  if (proReduce()) { fn(); return; }
  if (sbActive) dismissSceneBridge(true);    /* 6단계: 장면 전환 페이드가 시작되면 전환 안내는 바로 내린다 */
  sceneFade.classList.add('on');
  setTimeout(() => { fn(); requestAnimationFrame(() => sceneFade.classList.remove('on')); }, 340);
}
let advanceLock = 0;
function proEnterEden() {
  /* 서막 종료(또는 건너뛰기) → 끊김 없이 제1장 에덴동산 · 아담 1인칭 기상으로 (피규어 선택·장 인트로 없이) */
  if (G.phase !== 'prologue') return;
  proStopAuto(); hideDivine();
  const pv = proVideoEl(); if (pv) { try { pv.pause(); } catch (e) {} }      /* 영상·더빙 즉시 정지 */
  if (snd.duck) voiceDuckSet(false);
  const go = function () {
    const t = TRAITS.maker ? 'maker' : TRAIT_KEYS[0];
    G._proFx = -1;
    startNewRun(t, { skipIntro: true, quiet: true });
  };
  if (proReduce()) { go(); return; }
  warmTransition(go);
}
/* `다음 →` : 다음 구간의 정확한 startSec(PRO_BEAT_TS)로 시크 · 마지막 구간이면 사람 창조 카드(창 1:27 · 2:7) */
function proNext() {
  if (G.phase !== 'prologue') return;
  const cur = G.proBeat | 0;
  proStopAuto();
  if (cur >= PROLOGUE_BEATS.length - 1) { proEnterEden(); return; }
  proJumpToBeat(cur + 1);
}
function proSkip() { if (G.phase !== 'prologue') return; if (voice.key && voice.key.indexOf('pro') === 0) voiceStop('skip'); proEnterEden(); }
function resumeSaved() {
  if (!G.hasSave) { G.phase = 'title'; renderAll(); return; }
  let ph = G.resumePhase || 'scene';
  if (!['intro', 'scene', 'result', 'crisis', 'checkpoint'].includes(ph)) ph = G.completed ? 'checkpoint' : 'scene';
  if (ph === 'result' && !G.pending) ph = 'scene';
  G.phase = ph; G.tab = 'story'; hideDivine(); closeMenu(); renderAll(); if (ph === 'scene') sceneCues();
}
function enterExplore(ch, back) {
  if (G.phase !== 'explore') G.exploreBack = back || G.phase || 'title';
  G.exploreCh = clamp(ch | 0, 0, VIEWS.length - 1); G.phase = 'explore'; G.tab = 'story';
  narrViewKey = '';
  /* 장면 자유 탐험은 피규어로 흙길을 걷는 3인칭 무대 — 1인칭으로 들어왔으면 3인칭으로 되돌린다 */
  if (G.prefs.view === 'pov') { G.prefs.view = 'third'; savePrefs(); }
  syncViewUI();
  closePinCard(); closeNpcCard(); closeMenu(); hideDivine(); renderAll();
}
function exitExplore() {
  let back = G.exploreBack;
  if (!back || back === 'explore') back = 'title';
  if (['intro', 'scene', 'result', 'crisis'].includes(back) && !G.hasSave) back = 'title';
  if (back === 'checkpoint' && !G.hasSave) back = 'title';
  G.phase = back; G.tab = 'story'; renderAll();
}
function wipeSave() {
  try { localStorage.removeItem(LSK.save); } catch (e) {}
  G.hasSave = false; G.trait = null; G.hp = G.food = 0; G.mind = ''; G.ch = 0; G.scene = 0; G.pending = null; G.pendingDelta = null; G.snap = null;
  G.flags = {}; G.ifs = []; G.helped = []; G.basket = {}; G.harv = {}; G.items = []; G.used = []; G.journal = []; G.found = {}; G.npcs = [];
  G.picks = 0; G.completed = false; G.tags = { kind: 0, bold: 0, heart: 0, wise: 0 }; G.resumePhase = 'scene'; G.phase = 'title'; G.tab = 'story';
  G.memories = []; G.afterglow = null; try { localStorage.removeItem(LSK.memories); } catch (e) {}
  narrViewKey = '';
  if (voice.el) voiceStop('wipe');
  closeMenu(); renderAll(); toast('저장된 여정을 지웠습니다');
}
function resumeLabel() {
  if (G.resumePhase === 'checkpoint' || G.completed) return '이어하기 · 제1권 창세기 완주';
  const ch = CHAPTERS[clamp(G.ch, 0, CHAPTERS.length - 1)];
  const where = { intro: '장 시작', result: '결과', crisis: '기운 회복', scene: '장면 ' + (G.scene + 1) + '/' + ch.scenes.length }[G.resumePhase] || '장면 ' + (G.scene + 1) + '/' + ch.scenes.length;
  return '이어하기 · ' + ch.num + ' ' + ch.name + ' · ' + where;
}

/* ============================================================
   panel content
   ============================================================ */
function ifCount() { return IF_ORDER.filter(id => G.ifs.includes(id)).length; }
function earnedFlags() { return Object.keys(FLAGS).filter(k => !!G.flags[k]); }
function helpedNames() {
  const out = [];
  for (const key of G.helped) {
    const ix = key.indexOf(':'); const chId = key.slice(0, ix), nid = key.slice(ix + 1);
    const view = VIEW_BY_ID[chId]; const d = view && (view.npcs || []).find(n => n.id === nid);
    if (d) out.push(d.name.split(' · ').pop());
  }
  return out;
}
function basketCount() { let n = 0; for (const k in G.basket) n += G.basket[k] | 0; return n; }
function updateBadges() {
  badgeBag.textContent = G.items.length ? String(G.items.length) : '';
  badgeJournal.textContent = G.journal.length ? (G.journal.length > 99 ? '99+' : String(G.journal.length)) : '';
  const mi = $('#miIfCount'); if (mi) mi.textContent = ifCount() + '/' + IF_ORDER.length;
}
function booksHubHTML(plannedOnly) {
  let h = '<div class="hub">';
  BOOKLIST.forEach(b => {
    const def = window.CLAY.byId[b.id];
    if (b.status === 'ready' && def) {
      if (plannedOnly) return;
      const nSc = def.chapters.reduce((a, c) => a + c.scenes.length, 0);
      const numLabel = String(b.label || '').split('·')[0].trim() || ('제' + b.order + '권');
      h += '<div class="book-card"><div><div class="bc-num">' + esc(numLabel) + '</div><strong>' + esc(def.num) + '</strong>' +
        '<div class="bc-note">' + esc(b.note || def.note || '') + ' · ' + def.chapters.length + '개 장 · ' + nSc + '장면</div></div><span class="bc-ok">✓ 완결</span></div>';
    } else if (b.status === 'planned') {
      const numLabel = String(b.label || '').split('·')[0].trim() || '다음 권';
      h += '<div class="book-card planned" aria-disabled="true"><div><div class="bc-num">' + esc(numLabel) + '</div><strong>' + esc(b.num) + '</strong>' +
        '<div class="bc-note">' + esc(b.note || '준비 중') + ' · 곧 이야기가 이어집니다</div></div><span class="bc-wait">준비 중</span></div>';
    }
  });
  h += '</div>'; return h;
}
function titleHTML() {
  let h = '<div class="title-logo"><div class="tl-k">ROUNDED CLAY EDITION · 16:9</div><h1>성경 3D 생존 RPG</h1>' +
    '<div class="tl-sub">클레이 완결판 · 제1권 창세기 1–50장</div></div>';
  h += '<p class="title-lead">둥글둥글 찰흙으로 빚은 디오라마 위를 걸으며, 창세기 1장 천지창조부터 50장 요셉의 유언까지 — '
    + CHAPTERS.length + '개 장 · ' + TOTAL_SCENES + '개 장면의 선택을 직접 써 내려가는 이야기.</p>';
  if (G.hasSave) h += '<button class="btn-primary" type="button" data-act="resume" id="tpResume">▶ ' + esc(resumeLabel()) + '</button><div style="height:8px"></div>';
  h += '<button class="' + (G.hasSave ? 'btn-ghost' : 'btn-primary') + '" type="button" data-act="newrun" id="tpNewRun">✦ 새 여정 시작</button>';
  h += '<div class="btn-row"><button class="btn-ghost" type="button" data-act="explore" id="tpExplore">🧭 장면 자유 탐험</button>' +
    '<button class="btn-ghost" type="button" data-act="ifbook" id="tpIf">📖 만약의 선택 <b style="color:var(--gold-hi)">' + ifCount() + '/' + IF_ORDER.length + '</b></button></div>';
  h += '<hr class="divider"><div class="p-kicker">성경 권 허브</div>' + booksHubHTML(false);
  h += '<div class="keys-help"><b>PC 키보드</b> — <kbd>1</kbd>~<kbd>5</kbd> 선택 · <kbd>Space</kbd>/<kbd>Enter</kbd> 계속 · <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>/방향키 이동 · <kbd>M</kbd> 소리 · <kbd>J</kbd> 일지 · <kbd>B</kbd> 가방<br><b>터치·마우스</b> — ✦ 핀·동행 탭, 흙길 탭 이동 · 자동 탐험 ▶ · 지나가면 숨은 열매를 주워요</div>';
  return h;
}
function pickHTML() {
  const edit = !!G.pickBack;
  let h = '';
  if (edit) {
    h += '<div class="p-kicker">피규어 · 외형 변경</div><div class="p-title">어떤 피규어로 걸을까요?</div>' +
      '<div class="p-sub">피규어를 고르면 겉모습과 성향 선택지가 바뀝니다. 지금까지의 여정과 능력치는 그대로 이어집니다.</div><div class="trait-list">';
  } else {
    if (G.hasSave) h += '<button class="btn-ghost" type="button" data-act="resume" id="btnPickResume" style="margin-bottom:10px">▶ ' + esc(resumeLabel()) + '</button>';
    h += '<div class="p-kicker">새 여정 · 피규어 선택</div><div class="p-title">어떤 클레이 피규어로 걸을까요?</div>' +
      '<div class="p-sub">피규어마다 시작 능력치와 열리는 선택지가 달라요. 5종 피규어는 무대 위를 걷는 클레이 인형으로 그대로 등장합니다.</div><div class="trait-list">';
  }
  TRAIT_KEYS.forEach((k, i) => {
    const t = TRAITS[k];
    h += '<button class="trait-card' + (edit && G.trait === k ? ' on' : '') + '" type="button" data-act="pick-trait" data-trait="' + k + '"><img src="chars/char_' + k + '.webp" alt="">' +
      '<span class="tc-body"><span class="tc-name">' + esc(t.name) + '<span class="tc-tag">' + esc(t.tag || '') + '</span></span>' +
      '<span class="tc-desc">' + esc(t.desc || '') + '</span>' +
      '<span class="tc-stats"><span>체력 <b>' + esc(hpTier(t.stats.hp).word) + '</b></span><span>남은 식량 <b>' + esc(foodTier(t.stats.food).word) + '</b></span></span></span></button>';
  });
  h += '</div><div style="height:10px"></div><button class="btn-ghost" type="button" data-act="' + (edit ? 'pick-back' : 'to-title') + '" id="btnPickBack">← 돌아가기</button>';
  return h;
}
function prologueHTML() {
  const i = clamp(G.proBeat | 0, 0, PROLOGUE_BEATS.length - 1), b = PROLOGUE_BEATS[i] || {};
  let dots = ''; for (let k = 0; k < PROLOGUE_BEATS.length; k++) dots += '<i class="' + (k === i ? 'on' : '') + '"></i>';
  return '<div class="pro-screen"><button class="pro-skip" type="button" data-act="pro-skip" aria-label="서막 건너뛰기">건너뛰기 <span>›</span></button>' +
    '<div class="pro-body"><div class="pro-kicker">서막 · 천지창조</div>' +
    '<p class="pro-text">' + esc(b.text).replace(/\n/g, '<br>') + '</p>' +
    (b.say ? '<p class="pro-say">“' + esc(b.say) + '”<small>' + esc(b.ref || '') + '</small></p>' : '') +
    '<div class="pro-dots" aria-hidden="true">' + dots + '</div>' +
    '<button class="btn-primary pro-next" type="button" data-act="pro-next">' + (i < PROLOGUE_BEATS.length - 1 ? '다음 →' : '에덴으로 →') + '</button></div></div>';
}
function introHTML() {
  const ch = curChapter();
  const handoff = (G.ch | 0) > 0;
  return '<div class="pill-row"><span class="mini-pill">' + esc(ch.num) + '</span><span class="mini-pill"><b>' + esc(ch.sub || '') + '</b></span><span class="mini-pill">' + esc(ch.role || '') + '</span></div>' +
    '<div class="p-title">' + esc(ch.name) + '</div>' +
    (handoff ? '<p class="handoff-note" id="handoffNote"><span class="ho-k">세대교체</span>' + esc(HANDOFF_LINE) + '</p>' : '') +
    (PROMISE_LINES[ch.id] ? '<p class="p-promise">' + esc(PROMISE_LINES[ch.id]) + '</p>' : '') +
    verseBlock(ch.verse) +
    '<p class="p-text">' + esc(ch.intro || '') + '</p>' +
    '<p class="p-text small">💡 ' + esc(ch.tip || '') + '</p>' +
    '<button class="btn-primary" type="button" data-act="begin" id="btnBegin">' + esc(ch.num) + ' 여정 시작 →</button>';
}
function sceneHTML() {
  const ch = curChapter(), sc = ch.scenes[G.scene]; if (!sc) return '';
  let h = '<div class="p-kicker">' + esc(ch.num) + ' · ' + esc(ch.name) + ' <span style="color:var(--ink-mute);font-weight:500">— 장면 ' + (G.scene + 1) + '/' + ch.scenes.length + '</span></div>';
  h += cueBlockHTML();
  h += kfBeatsHTML();                    /* 6단계: 4박자 동작 스트립(1 준비 → 2 행동 → 3 반응 → 4 마무리) */
  h += '<div class="p-title">' + esc(sc.title) + '</div>';
  /* 창세기 4장(가인) 기록장 콜백 — 창세기 37(요셉의 형제들)에 들어오면, 내가 남긴 기록이 있을 때만 조용한 알약을 띄운다 */
  if (atGenesis37() && (G.phase === 'scene' || G.phase === 'result') && pjChapterNotes(4).length) h += '<button class="pj-recall-pill" type="button" data-pj="recall" id="pjRecallPill">📖 ' + esc(pjRecallPillLabel()) + '</button>';
  /* 하나님의 말씀 시퀀스(word: 0-2 · 0-7)는 무대의 금빛 자막으로 한 번만 보여 준다 — 카드 안 미니 배지로 중복하지 않는다 */
  if (sc.divine && !sc.divine.word) h += '<div class="mini-pill" style="margin-bottom:8px">🕊 “' + esc(sc.divine.say) + '” <b>' + esc(sc.divine.ref || '') + '</b></div>';
  (sc.echoes || []).forEach(e => { if (G.flags[e.flag]) h += '<div class="echo-box"><b>앞선 선택이 떠올라요</b>' + esc(e.text) + '</div>'; });
  h += '<p class="p-text">' + esc(sc.text) + '</p>';
  if (G.ch === 0 && G.scene === 0) h += '<p class="p-first-action">첫 행동을 골라 보세요.</p>';
  const vc = visibleChoices(sc);
  const freshCh = (G.phase === 'scene' && G.tab === 'story' && choicesShownFor !== ((G.ch | 0) + '-' + (G.scene | 0)));
  h += '<div class="choices' + (freshCh ? ' pending' : '') + '" id="choices">';
  vc.forEach((c, idx) => {
    const isIf = c.tag === 'if'; const isTrait = c.req && c.req.trait && c.req.trait === G.trait;
    /* Stage 3: 선택지 버튼에는 점수·결말 미리보기(힌트)를 넣지 않는다 — "결말과 점수를 미리 보이지 않는다" */
    h += '<button class="choice' + (isIf ? ' if' : '') + (isTrait ? ' trait' : '') + '" type="button" data-choice="' + c._id + '">' +
      '<span class="cnum">' + (idx + 1) + '</span><span class="cbody"><span class="ctext">' + esc(c.text) + '</span></span></button>';
  });
  h += '</div>';
  return h;
}
function deltaHTML(d) {
  if (!d) return '';
  const fx = d.fx || {}; let out = '';
  const names = { hp: '체력', food: '식량' };
  for (const k of ['hp', 'food']) { if (fx[k]) out += '<span class="delta ' + (fx[k] > 0 ? 'up' : 'down') + '">' + (fx[k] > 0 ? '▲ ' : '▼ ') + names[k] + ' ' + Math.abs(fx[k]) + '</span>'; }
  if (d.item && ITEMS[d.item]) out += '<span class="delta item">✦ ' + esc(ITEMS[d.item].name) + '</span>';
  if (!out) out = '<span class="delta zero">마음에 남은 한 장면</span>';
  return '<div class="delta-row">' + out + '</div>';
}
function advanceLabel() {
  const ch = curChapter();
  if (G.scene < ch.scenes.length - 1) return '다음 장면 →';
  if (G.ch < CHAPTERS.length - 1) { const nx = CHAPTERS[G.ch + 1]; return nx.num + ' · ' + nx.name + ' →'; }
  return '제1권 · 창세기 완주 보기 →';
}
function resultHTML() {
  const c = getChoice(G.pending); if (!c) return sceneHTML();
  let main = kfBeatsHTML() + '<p class="result-caption">선택 결과</p><div class="result-head"><span class="tag">' + esc(tagLabel(c)) + '</span><span class="rq">' + esc(c.text) + '</span></div>';
  main += '<p class="p-text">' + esc(c.result || '') + '</p>';
  if (c.verse) main += verseBlock(c.verse);
  let side = deltaHTML(G.pendingDelta);
  side += '<button class="btn-primary" type="button" data-act="advance" id="btnAdvance">' + esc(advanceLabel()) + '</button>';
  return '<div class="res-grid"><div class="res-main">' + main + '</div><div class="res-side">' + side + '</div></div>';
}
function crisisHTML() {
  return '<div class="p-kicker">기운이 다했습니다</div><div class="p-title">숨을 고르고, 이 장의 처음으로</div>' +
    '<p class="p-text">체력과 식량 중 하나가 바닥에 닿았어요. 쓰러진 자리는 이 장의 시작 지점입니다. 마음을 다잡고 다시 걸어가요.</p>' +
    '<button class="btn-primary" type="button" data-act="retry" id="btnRetry">이 장의 처음으로 돌아가기</button>';
}
function checkpointHTML() {
  /* 제1권 · 창세기 50장 완주 엔딩 — 점수·등급 없이, Muse의 따뜻한 회고 문안
     ① 여는 문단 ② 창세기 50:24 성경 이야기 ③ 여정의 발자취 요약 ④ 나의 기록장 보기 ⑤ 다시 걷기 안내 + 다음 여정 한 줄 */
  const ch = curChapter(); const book = (window.CLAY.byId && window.CLAY.byId[ch._book]) || REG_BOOKS[0] || {};
  const cl = book.closing || {};
  const nextCh = CHAPTERS[G.ch + 1] || null; const hasNext = !!nextCh && nextCh._book !== ch._book;
  const bookChs = CHAPTERS.filter(c => c._book === ch._book);
  const st = endingStats();
  const q = (cl.quotes || [])[0] || { text: '', ref: '' };
  const journalNote = cl.journalNote || '[나의 기록장 보기]에서 장마다 남긴 생각을 다시 읽을 수 있습니다.';
  const restartNote = cl.restartNote || '처음부터 다시 걸으면, 같은 장면에서도 다른 길이 보일 수 있습니다.';
  const planned = BOOKLIST.filter(function (b) { return b.status === 'planned'; });
  let h = '';
  h += '<div class="cp-stage-tag">' + esc(cl.tag || ((book.label || book.num || '') + ' 완주')) + '</div>';
  h += '<div class="cp-title" id="cpEndingTitle">' + esc(cl.title || '당신은 그들의 삶을 걸었습니다') + '</div>';
  h += '<div class="cp-sub cp-ending-open" id="cpEndingOpening">' + esc(String(cl.lead || '').replace('{chapters}', String(bookChs.length)).replace('{scenes}', String(TOTAL_SCENES))) + '</div>';
  h += '<div class="cp-verse cp-verse-hero" id="cpEndingVerse"><p>' + esc(q.text) + '</p><small>성경 이야기 · ' + esc(q.ref || '') + '</small></div>';
  h += '<div class="cp-stats cp-journey" id="cpJourney">' +
    '<div class="cp-stat"><b>' + st.chapters + '장 · ' + st.scenes + '장면</b><span>거쳐 온 장면</span></div>' +
    '<div class="cp-stat"><b>' + st.picks + '번</b><span>갈림길에서 고른 선택</span></div>' +
    '<div class="cp-stat"><b>' + st.ifs + '/' + st.ifTotal + '</b><span>만난 IF</span></div>' +
    '<div class="cp-stat"><b>' + st.ifStore + '갈래</b><span>IF 저장소</span></div></div>';
  h += '<div class="cp-ifstore-row"><button class="btn-ghost" type="button" data-act="ifstore" id="btnEndingIfStore">📖 IF 저장소 바로 열기 · ' + st.ifStore + '갈래 →</button></div>';
  h += endingMemoriesHTML();
  h += '<p class="cp-journal-note" id="cpJournalNote">' + esc(journalNote) + '</p>';
  h += '<div class="cp-actions cp-end-actions">' +
    '<button class="btn-primary" type="button" data-act="journal" id="btnEndingJournal">📖 나의 기록장 보기</button>' +
    '<button class="btn-ghost" type="button" data-act="ifstore" id="btnEndingIfStore2">🧭 IF 저장소</button>' +
    '<button class="btn-ghost" type="button" data-act="to-title" id="btnEndingTitle">✦ 타이틀로</button></div>';
  h += '<p class="cp-restart-note" id="cpRestartNote">' + esc(restartNote) + '</p>';
  h += '<div class="cp-actions cp-end-more">' +
    (hasNext ? '<button class="btn-ghost" type="button" data-act="next-book">▶ 다음 권 이어 걷기</button>' : '') +
    '<button class="btn-ghost" type="button" data-act="newrun" id="btnEndingRestart">↺ ' + esc(book.num || '이 책') + ' 다시 걷기</button>' +
    '<button class="btn-ghost" type="button" data-act="explore" id="btnExploreCp">🧭 장면 자유 탐험</button></div>';
  if (planned.length) {
    /* 다음 여정 안내 — 누를 수 없는 조용한 한 줄 (죽은 버튼 아님) */
    h += '<p class="cp-next-teaser" id="cpNextTeaser">다음 여정 · ' + planned.map(function (b) { return esc(b.num) + ' (준비 중)'; }).join(' · ') + '</p>';
  }
  return h;
}
function exploreHTML() {
  const idx = displayViewIdx(), view = VIEWS[idx];
  let h = '<button class="btn-ghost" type="button" data-act="ex-exit" id="btnExploreExit" style="margin-bottom:10px">← 돌아가기</button>';
  h += '<div class="p-kicker">자유 탐험 · 장면 골라 걷기</div><div class="ex-chips">';
  VIEWS.forEach((v, i) => { h += '<button class="ex-chip" type="button" data-act="ex-go" data-i="' + i + '" aria-pressed="' + (i === idx) + '">' + esc(v.num) + ' · ' + esc(v.name) + '</button>'; });
  const planned = BOOKLIST.find(b => b.status === 'planned');
  if (planned) h += '<span class="ex-chip next" aria-disabled="true">다음 권 · ' + esc(planned.num) + ' 준비 중</span>';
  h += '</div>';
  h += '<div class="p-title">' + esc(view.num) + ' · ' + esc(view.name) + '</div><div class="p-sub">' + esc(view.sub || '') + (view.role ? ' · ' + esc(view.role) : '') + '</div>';
  if (view.verse) h += verseBlock(view.verse);
  h += '<p class="p-text small">' + esc(view.intro || '') + '</p>';
  h += '<p class="empty-note">그림 위 반짝이는 지점(핀) · 초록 열매 · 동행을 눌러 보세요. ' + (G.hasSave ? '흙길을 클릭하거나 WASD/방향키로 걸을 수 있어요.' : '자유 탐험에서는 이야기·수집이 저장되지 않아요. (여정 중에는 저장됩니다)') + '</p>';
  return h;
}
function bagHTML() {
  let h = '<div class="p-kicker">가방</div><div class="p-title">유물과 바구니</div>';
  h += '<div class="sec-title">모은 유물 ' + G.items.length + '개</div>';
  if (!G.items.length) h += '<p class="empty-note">아직 모은 유물이 없어요. 무대 위 반짝이는 발견 지점(핀)을 눌러 보세요.</p>';
  G.items.forEach(id => {
    const it = ITEMS[id]; if (!it) return;
    h += '<div class="item-row"><span class="ii">' + svg(it.icon || 'star') + '</span><span class="ib"><b>' + esc(it.name) + '</b><span>' + esc(it.desc || '') + '</span></span>' +
      '<button class="use" type="button" data-use="' + id + '">사용 · ' + esc(it.useText || '쓰기').slice(0, 12) + '…</button></div>';
  });
  h += '<div class="sec-title">바구니 재료 ' + basketCount() + '개</div>';
  const keys = Object.keys(G.basket).filter(k => G.basket[k] > 0);
  h += keys.length ? '<div class="chip-list">' + keys.map(k => '<span class="chip">' + esc(MAT_NAMES[k] || k) + ' × ' + G.basket[k] + '</span>').join('') + '</div>'
    : '<p class="empty-note">아직 비어 있어요. 그림 위 초록빛 열매를 눌러 거둬 보세요.</p>';
  h += '<div class="sec-title">선택의 발자취 ' + earnedFlags().length + '가지</div>';
  const got = earnedFlags();
  h += got.length ? '<ul class="flag-list">' + got.map(k => '<li>' + svg('star') + '<span>' + esc(FLAGS[k].label) + '</span></li>').join('') + '</ul>' : '<p class="empty-note">아직 쌓인 선택이 없어요.</p>';
  h += '<div class="sec-title">만약의 선택 도감</div><button class="btn-ghost" type="button" data-act="ifbook">📖 만약의 선택 ' + ifCount() + '/' + IF_ORDER.length + ' 열기</button>';
  return h;
}
/* ============================================================
   나의 기록장 (개인 기록) — localStorage 전용 · 선택 사항
   · [내 생각 남기기] 모달에서 감정 칩 + 한 줄(선택) 기록 → bible_clay_personal_journal_v1
   · 일지 탭에서 고치기/지우기 · 창세기 50장 엔딩과 공용 화면에는 자동으로 표시하지 않는다
   ============================================================ */
let pjState = null, pjDelArmed = '', pjDelArmT = 0, pjStatusT = 0;
function pjKey() { return (IFPILOT.journalKey || 'bible_clay_personal_journal_v1'); }
function pjAll() { const a = readLS(pjKey(), []); return Array.isArray(a) ? a.filter(function (e) { return e && typeof e === 'object' && e.key; }) : []; }
function pjWrite(arr) { writeLS(pjKey(), arr); }
function pjDate(ts) { try { const d = new Date(ts || Date.now()); return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); } catch (e) { return ''; } }
function pjFind(key) { return pjAll().find(function (e) { return e.key === key; }) || null; }
function pjForIf(sceneId, ifId) { return pjAll().filter(function (e) { return e.sceneId === sceneId && e.ifId === ifId; }); }
function pjChapterNotes(genCh) { return pjAll().filter(function (e) { return (e.chapter | 0) === (genCh | 0); }); }
function pjUpsert(rec) { const arr = pjAll(); const i = arr.findIndex(function (e) { return e.key === rec.key; }); if (i >= 0) arr[i] = rec; else arr.push(rec); pjWrite(arr); return rec; }
function pjRemove(key) { pjWrite(pjAll().filter(function (e) { return e.key !== key; })); }
function pjRecall() { return IFPILOT.recall || {}; }
function pjRecallPillLabel() { return pjRecall().pill || '가인 때 남긴 내 기록 보기'; }
/* 창세기 37 장면 위치 — 기록장 콜백 (창세기 4장 기록 → 창세기 37 진입 시 선택적 알약) */
let _gen37Ref = null;
function genesis37SceneRef() {
  if (_gen37Ref) return _gen37Ref;
  const rc = pjRecall();
  const chIx = CHAPTERS.findIndex(function (c) { return c.id === (rc.toChapterId || 'jabbok'); });
  if (chIx >= 0) {
    const scIx = (CHAPTERS[chIx].scenes || []).findIndex(function (sc) { return String(sc.title || '').indexOf('창세기 37') >= 0; });
    if (scIx >= 0) { _gen37Ref = { ch: chIx, scene: scIx, chapterId: CHAPTERS[chIx].id }; return _gen37Ref; }
  }
  _gen37Ref = { ch: 8, scene: 6, chapterId: 'jabbok' };
  return _gen37Ref;
}
function atGenesis37() { const r = genesis37SceneRef(); return (G.ch | 0) === r.ch && (G.scene | 0) === r.scene; }

function pjRenderModal() {
  const m = journalModal; if (!m || !pjState) return;
  const st = pjState, recall = st.mode === 'recall';
  const esc2 = esc;
  let h = '<div class="pjm-card" role="dialog" aria-modal="true" aria-label="' + (recall ? esc2(pjRecall().title || '가인 때 남긴 내 기록') : '나의 기록장 · 내 생각 남기기') + '">';
  if (recall) {
    const notes = pjChapterNotes((pjRecall().fromGenesis == null ? 4 : pjRecall().fromGenesis));
    h += '<div class="pjm-head"><div><span class="pjm-kicker">나의 기록장 · 다시 꺼내 보기</span><h3 class="pjm-title">' + esc2(pjRecall().title || '가인 때 남긴 내 기록') + '</h3></div>' +
      '<button class="pjm-x" type="button" data-pj="close" aria-label="닫기">×</button></div>' +
      '<p class="pjm-context">' + esc2(pjRecall().sub || '그때 내가 남긴 생각을 다시 꺼내 봅니다.') + '</p>';
    if (!notes.length) h += '<p class="pjm-empty">아직 창세기 4장에 남긴 내 기록이 없어요.</p>';
    notes.slice().sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); }).forEach(function (e) {
      h += '<div class="pjm-recall-item" data-pjkey="' + esc2(e.key) + '">' +
        '<div class="pj-top"><span>' + esc2(e.chapterLabel || ('창세기 ' + (e.chapter || '') + '장')) + (e.sceneTitle ? ' · ' + esc2(e.sceneTitle) : '') + '</span><span>' + esc2(pjDate(e.savedAt)) + '</span></div>' +
        '<div class="pj-if">만약 · ' + esc2(e.label || '') + (e.followupLabel ? ' → ' + esc2(e.followupLabel) : '') + '</div>' +
        ((e.emotions && e.emotions.length) ? '<div class="pj-em">' + e.emotions.map(function (x) { return '<span class="pj-chip">' + esc2(x) + '</span>'; }).join('') + '</div>' : '') +
        (e.note ? '<div class="pj-note-text">' + esc2(e.note).replace(/\n/g, '<br>') + '</div>' : '') +
        '<div class="pj-btns"><button class="pj-edit" type="button" data-pj="edit" data-key="' + esc2(e.key) + '">고치기</button>' +
        '<button class="pj-del" type="button" data-pj="del" data-key="' + esc2(e.key) + '">' + (pjDelArmed === e.key ? '정말 지우기' : '지우기') + '</button></div></div>';
    });
    h += '<p class="pjm-privacy">🔒 이 기록은 내 기기(브라우저)에만 저장된 개인 기록이에요. 다른 화면과 엔딩에는 자동으로 보이지 않아요.</p>' +
      '<div class="pjm-actions"><button class="clay-btn clay-gold" type="button" data-pj="close">닫기</button></div></div>';
    m.innerHTML = h; return;
  }
  const isEdit = st.mode === 'edit';
  const chips = IFPILOT_EMOTIONS.map(function (v) {
    const on = (st.emotions || []).indexOf(v) >= 0;
    return '<button class="pjm-chip" type="button" data-pj="emotion" data-v="' + esc2(v) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc2(v) + '</button>';
  }).join('');
  h += '<div class="pjm-head"><div><span class="pjm-kicker">나의 기록장 · ' + (isEdit ? '기록 고치기' : '내 생각 남기기 (선택)') + '</span><h3 class="pjm-title">' + (isEdit ? '남긴 생각을 다듬어요' : '지금 마음에 남는 것을 적어 보세요') + '</h3></div>' +
    '<button class="pjm-x" type="button" data-pj="close" aria-label="닫기">×</button></div>' +
    '<p class="pjm-context">' + (st.chapter ? '🌿 ' + esc2(st.chapterLabel || ('창세기 ' + st.chapter + '장')) : '🌿 ' + esc2(st.chapterLabel || '자유 기록')) + (st.sceneTitle ? ' · ' + esc2(st.sceneTitle) : '') + '<span class="pjm-imag">✦ ' + esc2(IFPILOT.imaginaryBadge || '상상 이야기') + '</span></p>' +
    (st.label ? '<p class="pjm-if">만약 · ' + esc2(st.label) + (st.followupLabel ? ' → ' + esc2(st.followupLabel) : '') + '</p>' : '') +
    '<p class="pjm-prompt">“' + esc2(st.prompt || IFPILOT.journalPrompt || '그때 무엇이 가장 마음에 걸렸을까?') + '”</p>' +
    '<div class="pjm-label">지금 마음에 가까운 것 (여러 개 골라도 좋아요)</div>' +
    '<div class="pjm-chips" role="group" aria-label="마음의 결">' + chips + '</div>' +
    '<label class="pjm-label" for="pjmNote">하고 싶은 말 (선택)</label>' +
    '<textarea id="pjmNote" class="pjm-note" maxlength="1200" placeholder="떠오르는 생각을 자유롭게 적어 보세요. 비워 두어도 괜찮아요.">' + esc2(st.note || '') + '</textarea>' +
    '<p class="pjm-privacy">🔒 이 기록은 이 기기(브라우저)에만 저장돼요. 다른 화면과 창세기 50장 엔딩에 자동으로 보이지 않고, 일지 탭의 나의 기록장에서 언제든 고치거나 지울 수 있어요.</p>' +
    '<div class="pjm-actions">' +
      '<button class="clay-btn clay-gold" type="button" data-pj="save" id="pjmSave">기록하기</button>' +
      '<button class="clay-btn clay-sage" type="button" data-pj="later" id="pjmLater">나중에 작성하기</button>' +
      '<button class="btn-ghost" type="button" data-pj="continue" id="pjmContinue">계속하기</button>' +
    '</div>' +
    '<p class="pjm-status" id="pjmStatus" role="status"></p></div>';
  m.innerHTML = h;
}
function pjStatus(msg) { const el = $('#pjmStatus'); if (el) el.textContent = msg || ''; }
function pjEmotionSelected() { const box = journalModal; return box ? Array.from(box.querySelectorAll('.pjm-chip[aria-pressed="true"]')).map(function (b) { return b.dataset.v; }) : []; }
function pjNoteValue() { const t = $('#pjmNote'); return t ? String(t.value || '').trim().slice(0, 1200) : ''; }
function pjOpenModal(o) {
  if (!journalModal) return;
  pjState = Object.assign({ mode: 'new', key: '', emotions: [], note: '', returnTo: '' }, o || {});
  if (pjState.mode === 'edit' && pjState.key) { const e = pjFind(pjState.key); if (e) { pjState.emotions = (e.emotions || []).slice(); pjState.note = e.note || ''; } }
  try { keys.clear(); } catch (e) {}                 /* 기록장을 여는 순간 걷기 키를 멈춘다 */
  pjRenderModal(); journalModal.hidden = false; journalModal.scrollTop = 0; sfx('page');
}
function pjOpenRecall() {
  if (!journalModal) return;
  pjState = { mode: 'recall', returnTo: '' };
  try { keys.clear(); } catch (e) {}
  pjRenderModal(); journalModal.hidden = false; journalModal.scrollTop = 0; sfx('page');
}
function closePersonalJournal() {
  const prev = pjState; pjState = null;
  if (journalModal) { journalModal.hidden = true; journalModal.innerHTML = ''; }
  return prev;
}
function pjSaveNow() {
  if (!pjState || pjState.mode === 'recall') return false;
  const emotions = pjEmotionSelected(), note = pjNoteValue();
  if (!emotions.length && !note) { pjStatus('마음에 가까운 칩을 고르거나, 하고 싶은 말을 한 줄 적어 주세요.'); return false; }
  const now = Date.now();
  const key = pjState.key || [pjState.sceneId || 'free', pjState.ifId || '', pjState.followupId || 'x'].join('|');
  const rec = {
    key: key, chapter: (pjState.chapter == null ? 0 : (pjState.chapter | 0)), chapterLabel: pjState.chapterLabel || '',
    sceneId: pjState.sceneId || 'free', sceneTitle: pjState.sceneTitle || '', ifId: pjState.ifId || '', label: pjState.label || '',
    followupId: pjState.followupId || '', followupLabel: pjState.followupLabel || '',
    emotions: emotions, note: note, prompt: pjState.prompt || '', savedAt: now
  };
  pjUpsert(rec);
  if (G.tab === 'journal') renderPanel(true);
  ifPilotRefreshSaved();
  updateBadges();
  return true;
}
function pjModalAction(act, el) {
  if (act === 'close' || act === 'later') {
    closePersonalJournal();
    return;
  }
  if (act === 'emotion') {
    if (!el || !pjState) return;
    const on = el.getAttribute('aria-pressed') === 'true';
    el.setAttribute('aria-pressed', on ? 'false' : 'true');
    const v = el.dataset.v; const arr = (pjState.emotions || []).slice(); const i = arr.indexOf(v);
    if (on && i >= 0) arr.splice(i, 1); else if (!on && i < 0) arr.push(v);
    pjState.emotions = arr; sfx('tick');
    return;
  }
  if (act === 'save') {
    if (pjSaveNow()) {
      const prev = closePersonalJournal();
      toast('나의 기록장에 남겼어요');
      if (prev && prev.returnTo === 'journal' && G.tab === 'journal') renderPanel(true);
    }
    return;
  }
  if (act === 'continue') {
    const prev = closePersonalJournal();
    if (prev && prev.returnTo === 'ifstage' && ifPilot) { onIfPilotAction('scripture'); return; }
    if (G.tab === 'journal') renderPanel(true);
    return;
  }
  if (act === 'edit' || act === 'del' || act === 'recall' || act === 'new') {
    pjPanelAction(act, el ? (el.dataset.key || '') : '');
    return;
  }
}
function pjPanelAction(act, key) {
  if (act === 'recall') { pjOpenRecall(); return; }
  if (act === 'new') {
    pjOpenModal({ mode: 'new', key: 'free|' + Date.now(), chapter: 0, chapterLabel: '자유 기록', sceneId: 'free', sceneTitle: '', ifId: '', label: '', followupId: '', followupLabel: '', prompt: '지금 마음에 남아 있는 생각', returnTo: 'journal' });
    return;
  }
  if (act === 'edit') {
    const e = pjFind(key); if (!e) return;
    pjOpenModal({ mode: 'edit', key: e.key, chapter: e.chapter, chapterLabel: e.chapterLabel, sceneId: e.sceneId, sceneTitle: e.sceneTitle, ifId: e.ifId, label: e.label, followupId: e.followupId, followupLabel: e.followupLabel, prompt: e.prompt || IFPILOT.journalPrompt || '그때 무엇이 가장 마음에 걸렸을까?', returnTo: (journalModal && !journalModal.hidden && pjState && pjState.mode === 'recall') ? 'recall' : 'journal' });
    return;
  }
  if (act === 'del') {
    if (pjDelArmed !== key) {
      pjDelArmed = key; clearTimeout(pjDelArmT);
      pjDelArmT = setTimeout(function () { pjDelArmed = ''; if (journalModal && !journalModal.hidden && pjState) { pjRenderModal(); } if (G.tab === 'journal') renderPanel(true); }, 3200);
      if (G.tab === 'journal') renderPanel(true);
      if (journalModal && !journalModal.hidden && pjState) pjRenderModal();
      toast('한 번 더 누르면 이 기록을 지웁니다');
      return;
    }
    pjRemove(key); pjDelArmed = ''; clearTimeout(pjDelArmT);
    if (G.tab === 'journal') renderPanel(true);
    if (journalModal && !journalModal.hidden && pjState) pjRenderModal();
    ifPilotRefreshSaved();
    toast('기록을 지웠어요');
    return;
  }
}
function personalJournalHTML() {
  const list = pjAll().slice().sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); });
  let h = '<div class="pj-sec"><div class="pj-sec-head"><span class="p-kicker">나의 기록장</span><span class="pj-count">' + list.length + '개</span></div>' +
    '<p class="pj-sec-note">나의 기록장 — 만약의 장면 뒤에 남긴 내 생각이에요. 이 기기에만 저장되고, 엔딩에 자동으로 나오지 않아요. 여기서 고치거나 지울 수 있어요.</p>';
  if (!list.length) h += '<p class="empty-note">아직 남긴 내 생각이 없어요. 만약의 장면에서 [내 생각 남기기]를 눌러 남길 수 있어요.</p>';
  list.forEach(function (e) {
    h += '<div class="pj-entry" data-pjkey="' + esc(e.key) + '">' +
      '<div class="pj-top"><span>' + esc(e.chapterLabel || ((e.chapter ? ('창세기 ' + e.chapter + '장') : '자유 기록'))) + (e.sceneTitle ? ' · ' + esc(e.sceneTitle) : '') + '</span><span>' + esc(pjDate(e.savedAt)) + '</span></div>' +
      '<div class="pj-if">만약 · ' + esc(e.label || '오늘 마음') + (e.followupLabel ? ' → ' + esc(e.followupLabel) : '') + '</div>' +
      ((e.emotions && e.emotions.length) ? '<div class="pj-em">' + e.emotions.map(function (x) { return '<span class="pj-chip">' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      (e.note ? '<div class="pj-note-text">' + esc(e.note).replace(/\n/g, '<br>') + '</div>' : '') +
      '<div class="pj-btns"><button class="pj-edit" type="button" data-pj="edit" data-key="' + esc(e.key) + '">고치기</button>' +
      '<button class="pj-del" type="button" data-pj="del" data-key="' + esc(e.key) + '">' + (pjDelArmed === e.key ? '정말 지우기' : '지우기') + '</button></div></div>';
  });
  h += '<button class="btn-ghost pj-add" type="button" data-pj="new">✏️ 오늘 마음 새로 남기기</button></div><hr class="divider">';
  return h;
}
function journalHTML() {
  let h = personalJournalHTML();
  h += '<div class="p-kicker">일지</div><div class="p-title">걸어온 기록</div>';
  if (!G.journal.length) return h + '<p class="empty-note">아직 기록이 없어요. 첫 선택을 고르면 이곳에 남습니다.</p>';
  const arr = G.journal.slice(-120).reverse();
  arr.forEach(e => {
    const ch = VIEW_BY_ID[e.ch]; const label = ch ? ch.num + ' · ' + ch.name : '';
    const kind = e.kind === 'harv' ? '채집' : e.kind === 'help' ? '🤝 이웃 돕기' : e.kind === 'pin' ? '발견 지점' : e.kind === 'npc' ? '동행과의 대화' : e.kind === 'memory' ? ('🌙 마음 남기기 · ' + (e.memLabel || '기억')) : '장면 ' + ((e.scene | 0) + 1);
    h += '<div class="j-entry"><div class="j-top"><span>' + esc(label) + '</span><span>' + esc(kind) + '</span></div>' +
      '<div class="j-title">' + esc(e.title || '') + '</div>' +
      (e.choice && e.kind !== 'pin' ? '<div class="j-res">▸ ' + esc(e.choice) + '</div>' : '') +
      (e.result ? '<div class="j-res">' + esc(e.result) + '</div>' : '') +
      jVerse(e.verse) + '</div>';
  });
  return h;
}
function storyHTML() {
  switch (G.phase) {
    case 'title': return titleHTML();
    case 'pick': return pickHTML();
    case 'prologue': return prologueHTML();
    case 'intro': return introHTML();
    case 'scene': return sceneHTML();
    case 'result': return resultHTML();
    case 'crisis': return crisisHTML();
    case 'checkpoint': return checkpointHTML();
    case 'explore': return exploreHTML();
    default: return titleHTML();
  }
}

/* ============================================================
   render
   ============================================================ */
let curImgSrc = '', curViewId = '';
let sceneKeyCur = '';
function renderStage() {
  const view = curView();
  syncEdenEye();
  if (curImgSrc !== view.image) { curImgSrc = view.image; diorama.src = 'bg/' + view.image; }
  app.dataset.mood = currentMood(); app.dataset.screen = G.phase;
  syncProSkipSpace();
  app.dataset.ending = (G.phase === 'checkpoint' && G.tab === 'story') ? '1' : '0';
  setTone(toneForState());
  applyStagePalette(); ambientEnsure(); updateKeyDubUI();
  if (G.phase === 'title' || G.phase === 'prologue' || G.phase === 'pick') clearStageFocus();
  const cine = (G.phase === 'prologue' || G.phase === 'title') ? '1' : '0';
  if (app.dataset.cinema !== cine) { app.dataset.cinema = cine; layout(); }   /* cinema mode: panel hidden, stage fills the screen */
  if (curViewId !== view.id) { curViewId = view.id; actor._placedFor = null; closePinCard(); closeNpcCard(); closeQuestCard(); npcBuiltFor = ''; cam.init = false; clearStageFocus(); if (auto.on) stopAuto(); }
  if (G.phase !== 'scene' && G.phase !== 'prologue') { if (godWordKey) abortGodWord(); hideDivine(); }
  const sk = G.ch + '-' + G.scene;
  if (sceneKeyCur !== sk) { sceneKeyCur = sk; if (godWordKey) abortGodWord(); if (G.phase === 'scene') { hideDivine(); } if (voice.key && voice.key.indexOf('key_') === 0) voiceStop('scene-change'); resetSceneCue(); const qp0 = $('#quietPause'); if (qp0 && !qp0.hidden) { qp0.classList.remove('on'); qp0.hidden = true; } }
  if (G.phase !== 'scene') { resetSceneCue(); if (voice.key && voice.key.indexOf('key_') === 0) voiceStop('leave-scene'); }
  if (!(G.phase === 'scene' && G.ch === 0 && G.scene === 0)) stopSceneFx(true);
  if (!(G.phase === 'scene' && G.ch === 0 && G.scene === 4)) { const eb0 = $('#eveBeat'); if (eb0 && !eb0.hidden) finishEveBeat(true); hideSleepLid(true); }
  syncProStage();
  syncSceneMedia();
  syncEdenScene();
  syncActor(); buildNpcs(false); renderPins(); renderHarv(); renderSpotPill(); renderOccluders();
}
/* 에덴동산을 살아 움직이게: 미니앱은 애니메이션 WebP, PC/웹은 eden_loop.mp4 (재생 실패 시 WebP로 자동 폴백) */
let edenVidState = 0, edenVidT = 0;
function syncSceneMedia() {
  const anim = $('#sceneAnim'), video = $('#sceneVideo');
  const inEden = !edenEyeVisible() && curView().id === 'eden' && figurinesAllowed() && G.phase !== 'pick' && !proReduce();
  if (!video) {
    if (!anim) return;
    const h = !inEden;
    if (!h) { const src = 'bg/eden_loop.webp'; if (anim.getAttribute('src') !== src) anim.src = src; }
    if (anim.hidden !== h) anim.hidden = h;
    return;
  }
  if (!video._bound) {
    video._bound = true;
    const fail = function () { if (edenVidState === 2) return; edenVidState = 2; try { video.pause(); } catch (e) {} video.hidden = true; syncSceneMedia(); };
    video.addEventListener('error', fail, true);
    const srcEl = video.querySelector('source'); if (srcEl) srcEl.addEventListener('error', fail);
    video.addEventListener('loadeddata', function () { edenVidState = 1; });
  }
  const useAnim = !inEden || edenVidState === 2;
  if (anim) {
    if (inEden && useAnim) { const src = 'bg/eden_loop.webp'; if (anim.getAttribute('src') !== src) anim.src = src; }
    const h = !(inEden && useAnim);
    if (anim.hidden !== h) anim.hidden = h;
  }
  if (!inEden || edenVidState === 2) { try { video.pause(); } catch (e) {} if (!video.hidden) video.hidden = true; clearTimeout(edenVidT); return; }
  if (video.error || video.networkState === 3) { edenVidState = 2; video.hidden = true; syncSceneMedia(); return; }
  if (video.hidden) video.hidden = false;
  if (video.paused) {
    try { const pr = video.play(); if (pr && pr.catch) pr.catch(function () { if (edenVidState !== 1) { edenVidState = 2; video.hidden = true; syncSceneMedia(); } }); } catch (e) { edenVidState = 2; video.hidden = true; syncSceneMedia(); }
  }
  clearTimeout(edenVidT);
  edenVidT = setTimeout(function () { if (edenVidState !== 1 && video.readyState < 2 && curView().id === 'eden' && figurinesAllowed()) { edenVidState = 2; video.hidden = true; syncSceneMedia(); } }, 1300);
}
/* ============================================================
   Stage 4 — 제1장 에덴 장면별 일체형 클레이 일러스트 (스티커 0)
   · 0-2 선악과 빈터 · 0-3 동물 초원 · 0-4 여자(창 2:23) · 0-5 뱀과 열매
   · 0-6·0-7 숨은 저녁 · 0-8 책망 앞의 두 사람 · 0-9 닫힌 에덴 문
   · 0-5-0 연출 컷: 열매 따서 먹기 → 아담에게 건넴(창 3:6)
   · 세로 9:16 / 가로 16:9 일러스트를 방향에 맞춰 A/B 크로스페이드 교체
   ============================================================ */
const EDEN_SCENE_ART = {
  2: { land: 'bg/eden_tree_clearing.webp', port: 'bg/eden_tree_clearing_portrait.webp' },
  3: { land: 'bg/eden_animals_meadow.webp', port: 'bg/eden_animals_meadow_portrait.webp' },
  4: { land: 'bg/eden_meet_woman.webp', port: 'bg/eden_meet_woman_portrait.webp' },
  5: { land: 'bg/eden_woman_serpent_tree.webp', port: 'bg/eden_woman_serpent_tree_portrait.webp' },
  6: { land: 'bg/eden_hiding_evening.webp', port: 'bg/eden_hiding_evening_portrait.webp' },
  7: { land: 'bg/eden_hiding_evening.webp', port: 'bg/eden_hiding_evening_portrait.webp' },
  8: { land: 'bg/eden_guilt_confront.webp', port: 'bg/eden_guilt_confront_portrait.webp' },
  9: { land: 'bg/eden_outside_gate.webp', port: 'bg/eden_outside_gate_portrait.webp' }
};
const EDEN_CUT_ART = {
  pick_bite: { land: 'bg/eden_pick_bite_fruit.webp', port: 'bg/eden_pick_bite_fruit_portrait.webp' },
  hand_fruit: { land: 'bg/eden_hand_fruit_adam.webp', port: 'bg/eden_hand_fruit_adam_portrait.webp' }
};
const EDEN_ZOOM_CLASSES = ['zoom-wide', 'zoom-center', 'zoom-tree', 'zoom-woman', 'zoom-deer', 'zoom-sheep', 'zoom-thicket', 'zoom-gate'];
let edenSceneKey = '', edenBgSrcCur = '', edenBgFlip = false, edenGazeT = 0, edenPreload = false;
function edenArtUrl(art) {
  if (!art) return '';
  return (app.dataset.layout === 'portrait') ? art.port : art.land;
}
function edenBgArtKey() {
  /* 5단계-D: 구 Stage 4 에덴 일러스트(bg/eden_*.webp, 비-GPT 그림체)는 무대에 더 내보내지 않는다.
     제1장 0-0~0-9 도 GPT 클레이 키프레임(img/kf/sc/*.webp)이 맡으므로, 선택 연출 컷(#edenCut)과
     0-5-0 결과 중에도 그림체가 번쩍 바뀌지 않는다. (hotfix1 은 CSS display:none 로 그대로 유지) */
  return '';
}
function edenBgArtForKey(key) {
  if (!key) return null;
  if (key.indexOf('cut:') === 0) return EDEN_CUT_ART[key.slice(4)] || null;
  return EDEN_SCENE_ART[+key.slice(1)] || null;
}
function edenClearingOn() { return edenBgArtKey() !== ''; }
function edenPreloadAssets() {
  edenPreload = true;   /* 5단계-D: 구 bg/eden_*.webp 일러스트는 더 쓰지 않으므로 미리 받지 않는다 */
}
function edenTriggerGaze() {
  const bg = $('#edenBg');
  if (!bg || app.dataset.layout !== 'portrait' || !bg.classList.contains('on')) return;
  clearTimeout(edenGazeT);
  bg.classList.remove('gaze'); void bg.offsetWidth; bg.classList.add('gaze');
  edenGazeT = setTimeout(function () { bg.classList.remove('gaze'); }, 3000);
}
function syncEdenZoom() {
  const bg = $('#edenBg'), eye = $('#edenEye');
  const z = (edenCut && edenCut.zoom) ? ('zoom-' + edenCut.zoom) : '';
  [bg, eye].forEach(function (el) {
    if (!el) return;
    EDEN_ZOOM_CLASSES.forEach(function (c) { if (c !== z && el.classList.contains(c)) el.classList.remove(c); });
    if (z && !el.classList.contains(z)) el.classList.add(z);
  });
}
function syncEdenBg() {
  const bg = $('#edenBg'); if (!bg) return;
  const imgA = $('#edenBgA'), imgB = $('#edenBgB');
  /* hotfix1: 타이틀·서막(흑암)·피규어 선택에서는 .55s 페이드 잔상도 없이 즉시 끈다 — 0-2 선악과 나무가 오프닝 흑암 위로 새어 나오지 않게 */
  const hard = G.phase === 'title' || G.phase === 'prologue' || G.phase === 'pick';
  const key = hard ? '' : edenBgArtKey();
  const art = edenBgArtForKey(key);
  const url = edenArtUrl(art);
  const on = !!url && !hard;
  if (bg.classList.contains('on') !== on) bg.classList.toggle('on', on);
  bg.dataset.on = on ? '1' : '0';
  bg.dataset.art = key;
  const clearAttr = on ? '1' : '0';
  if (app.dataset.edenclearing !== clearAttr) app.dataset.edenclearing = clearAttr;
  if (!imgA || !imgB) return;
  if (hard) {
    bg.classList.remove('gaze');
    edenBgSrcCur = ''; edenSceneKey = '';
    imgA.classList.remove('on'); imgB.classList.remove('on');
    if (edenCut) clearEdenCut();
    return;
  }
  if (on && url !== edenBgSrcCur) {
    const nextEl = edenBgFlip ? imgA : imgB, curEl = edenBgFlip ? imgB : imgA;
    edenBgFlip = !edenBgFlip;
    edenBgSrcCur = url;
    const swap = function () { nextEl.classList.add('on'); curEl.classList.remove('on'); };
    if (nextEl.getAttribute('src') === url && nextEl.complete && nextEl.naturalWidth) { nextEl.classList.remove('on'); void nextEl.offsetWidth; swap(); }
    else {
      nextEl.classList.remove('on');
      nextEl.onload = function () { nextEl.onload = null; if (edenBgSrcCur === url) swap(); };
      nextEl.onerror = function () { nextEl.onerror = null; };
      nextEl.setAttribute('src', url);
      if (nextEl.complete && nextEl.naturalWidth) { nextEl.onload = null; swap(); }
    }
  }
  if (!on) { edenBgSrcCur = ''; imgA.classList.remove('on'); imgB.classList.remove('on'); }
  if (key !== edenSceneKey) {
    const prev = edenSceneKey; edenSceneKey = key;
    if (key && key !== prev) edenTriggerGaze();
  }
}
function syncEdenScene() {
  if (G.ch === 0 && G.scene >= 1) edenPreloadAssets();
  syncEdenBg();
  syncEdenZoom();
  syncKfStage();
  syncSceneBridge();              /* 6단계: 장면이 바뀌면 잔잔한 전환 호흡(#sceneBridge) — 탭하면 즉시 건너뛰기 */
}

/* ============================================================
   5단계-C — 살아 있는 클레이 키프레임 무대 (#kfStage)  ·  5단계-D 부드러운 모션·GPT 그림체 통일
   · GPT 클레이 키프레임(scene_keyframes 79 + chapter_keyframes 50)을
     장면마다 A/B 크로스페이드로 보여 주는 그림책 무대다.
     (실시간 3D 스켈레탈 메시 엔진이 아니다 — 정지 클레이 키프레임 + 움직이는 그림책 연출)
   · motion_manifest.json(window.CLAY_MOTION_MANIFEST)의 idle 묘사를 읽어
     아주 잔잔한 CSS Ken Burns(중앙 기준 미세 줌)를 고른다.
   · hotfix1: 타이틀·서막(흑암)·피규어 선택에서는 즉시 숨기고(resetKfStage),
     자유 탐험(걷는 디오라마)에는 양보한다.
   · 5단계-D: 제1장 선택 연출 컷(#edenCut · 0-5-0 결과)에서도 구 #edenBg(bg/eden/*.webp)로
     넘어가지 않고 GPT 0-5.webp 키프레임을 그대로 무대에 둔다 — 그림체가 바뀌는 순간 0
   ============================================================ */
let kfCurUrl = '', kfCurId = '', kfCurKind = '', kfCurIdx = -1, kfPresetNow = '', kfFadeT = 0;
const kfFail = {};
function kfPad2(n) { n = n | 0; return (n < 10 ? '0' : '') + n; }
function kfChapterUrl(genCh) { return 'img/kf/ch/GEN_' + kfPad2(clamp(genCh | 0, 1, 50)) + '.webp'; }
function kfHardOff() { return G.phase === 'title' || G.phase === 'prologue' || G.phase === 'pick'; }
function kfReduced() { try { if (G.prefs && G.prefs.reduce) return true; return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
function kfYieldEdenCut() {
  /* 5단계-D: 양보하지 않는다 — 0-5-0 열매 선택(따서 먹기→건네기)과 결과 묵상 중에도
     구 bg/eden/*.webp 일러스트를 번쩍 띄우지 않고 지금의 GPT 클레이 키프레임(img/kf/sc/0-5.webp) 위에
     이야기 문장(#edenCut .ec-bar)만 입힌다. GPT 추가 컷 요청 목록: downloads/GPT_추가컷_요청목록.md */
  return false;
}
function kfTarget() {
  if (kfHardOff()) return null;
  if (G.phase === 'explore') return null;            /* 자유 탐험은 직접 걷는 디오라마 그대로 */
  if (kfYieldEdenCut()) return null;
  if (G.phase === 'checkpoint') return { id: 'GEN_50', kind: 'chapter', url: kfChapterUrl(50), fb: '' };
  const sid = (G.ch | 0) + '-' + (G.scene | 0);
  const rec = KF_REC[sid];
  if (rec && rec.reference_image) {
    const file = String(rec.reference_image).split('/').pop();
    if (/^[0-9a-zA-Z-]+\.webp$/.test(file)) return { id: sid, kind: 'scene', url: 'img/kf/sc/' + file, fb: kfChapterUrl(+KF_VIEW_GEN[G.ch | 0] || 1) };
  }
  const gen = +KF_VIEW_GEN[G.ch | 0] || 1;
  return { id: 'GEN_' + kfPad2(gen), kind: 'chapter', url: kfChapterUrl(gen), fb: '' };
}
function kfHash(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
function kfPresetFor(id) {
  /* motion_manifest 의 idle 묘사 키워드(물·바람·빛·생명)를 움직임 결로 옮기고, scene_id 해시로 장면마다 하나를 고른다 */
  const rec = KF_REC[id];
  if (!rec) return ['kfZoomIn', 'kfZoomOut', 'kfPanL', 'kfPanR'][kfHash(String(id)) % 4];
  let idle = '';
  (rec.motion_timeline || []).forEach(function (t) { if (t && t.phase === 'idle') idle += ' ' + (t.description || ''); });
  const hay = (rec.title || '') + ' ' + idle;
  const clean = hay.replace(/동물|새끼|사람들?|인물|아내의/g, ' ');
  const c = [];
  if (/물결|물이|물을|물가|물속|물에|강물|개울|시냇|샘물|파도|홍수|수면|잔물결|흐르는 물|비,|비가|우물/.test(clean)) c.push('kfDriftUp', 'kfPanR');
  if (/바람|풀 |풀,|풀\.|풀 흔|잎 흔들|나뭇잎|나뭇가지|천막|옷감|옷자락|옷\/|천\/|천 |천,|깃발|연기|횃불|촛불/.test(hay)) c.push('kfSway', 'kfZoomIn');
  if (/노을|석양|자연광|광원|노출|별|구름|하늘|안개|먼지|새벽 빛|아침 빛|따뜻한 빛|불빛/.test(hay)) c.push('kfZoomOut', 'kfDriftUp');
  if (/양 |양의|양,|양 보|가축|무리|보행|행렬|호흡|인물|사람/.test(hay)) c.push('kfPanL', 'kfPanR');
  c.push('kfZoomIn', 'kfZoomOut', 'kfPanL', 'kfPanR');
  return c[kfHash(String(id)) % c.length];
}
function kfPlayMotion(el, preset) {
  kfPresetNow = preset; el.dataset.kfMotion = preset;
  const anim = preset + ' ' + (KF_DUR[preset] || 16) + 's ease-in-out infinite alternate both';
  if (kfReduced()) { el.style.animation = 'none'; return; }
  /* 5단계-D: void offsetWidth 강제 리플로 없이 — 새 레이어(이전 애니메이션 none)에는 바로 걸고,
     이전에 돌던 레이어를 빠른 전환으로 다시 쓸 때만 한 프레임(레이어 opacity 0) 뒤에 새로 건다 */
  const had = !!(el.style.animation && el.style.animation !== 'none');
  el.style.animation = 'none';
  if (had) requestAnimationFrame(function () { if (el.dataset.kfMotion === preset) el.style.animation = anim; });
  else el.style.animation = anim;
}
function kfPreload(url) {
  if (!url || kfFail[url]) return;
  const im = new Image(); im.onerror = function () { kfFail[url] = 1; }; im.src = url;
}
function kfPreloadNext() {
  /* 지금 장면 다음의 키프레임을 미리 받아 두어 장면 전환 때 빈틈이 없다 */
  const ch = curChapter(); if (!ch) return;
  const n = (ch.scenes || []).length;
  let sid = '';
  if ((G.scene | 0) < n - 1) sid = (G.ch | 0) + '-' + ((G.scene | 0) + 1);
  else if ((G.ch | 0) < CHAPTERS.length - 1) sid = ((G.ch | 0) + 1) + '-0';
  if (sid && KF_REC[sid]) kfPreload('img/kf/sc/' + sid + '.webp');
}
function resetKfStage() {
  clearTimeout(kfFadeT); kfFadeT = 0;
  kfCurUrl = ''; kfCurId = ''; kfCurKind = ''; kfCurIdx = -1; kfPresetNow = '';
  const layer = $('#kfStage');
  if (layer) { layer.classList.remove('on'); layer.dataset.on = '0'; layer.dataset.kfId = ''; layer.dataset.kfKind = ''; layer.hidden = true; }
  ['#kfA', '#kfB'].forEach(function (s) {
    const im = $(s); if (!im) return;
    im.onload = null; im.onerror = null; im.classList.remove('on'); im.style.animation = 'none'; im.style.zIndex = ''; im.removeAttribute('src'); im.removeAttribute('data-kf-motion'); delete im.dataset.kfId; delete im.dataset.kfKind;
  });
  if (app.dataset.kf !== '0') app.dataset.kf = '0';
  if (app.dataset.kfpause !== '0') app.dataset.kfpause = '0';
}
function syncKfPause() {
  /* 하나님의 말씀 자막(divine.word) · 장 마무리 말씀(chverse)처럼 말씀을 읽는 동안에만 잠시 멈춘다.
     5단계-D: 결과 카드(result)·묵상·고요한 쉼표(data-kfpause)에서는 멈추지 않는다 —
     장면·결과가 바뀔 때마다 play-state 가 paused↔running 으로 튀면 모션이 '툭 툭' 끊겨 보인다 */
  const paused = godWordBusy() || app.dataset.chverse === '1';
  const v = paused ? '1' : '0';
  if (app.dataset.kfpause !== v) app.dataset.kfpause = v;
}
function kfActivate(layer) {
  if (!layer) return;
  if (layer.hidden) layer.hidden = false;
  if (!layer.classList.contains('on')) layer.classList.add('on');
  layer.dataset.on = '1';
  if (app.dataset.kf !== '1') app.dataset.kf = '1';
}
function kfSwapTo(url, id, kind, fb) {
  const imgs = [$('#kfA'), $('#kfB')];
  const cur = kfCurIdx >= 0 ? imgs[kfCurIdx] : null;
  const nxtIdx = kfCurIdx === 0 ? 1 : 0;
  const nxt = imgs[nxtIdx]; if (!nxt) return;
  kfCurUrl = url; kfCurId = id; kfCurKind = kind; kfCurIdx = nxtIdx;
  const preset = kfPresetFor(id);
  const apply = function () {
    if (kfCurUrl !== url || kfCurIdx !== nxtIdx) return;
    nxt.onload = null; nxt.onerror = null;
    if (cur) cur.style.zIndex = '1';
    nxt.style.zIndex = '2';
    nxt.dataset.kfId = id; nxt.dataset.kfKind = kind;
    nxt.classList.remove('on');
    kfPlayMotion(nxt, preset);
    nxt.classList.add('on');
    kfActivate($('#kfStage'));
    clearTimeout(kfFadeT);
    /* 5단계-D: 0.75s 크로스페이드가 끝날 때까지 나가는 이미지(cur)는 그 아래에 그대로 둔다 — 빈 화면·급전환 0 */
    kfFadeT = setTimeout(function () {
      if (cur && cur !== imgs[kfCurIdx] && kfCurIdx === nxtIdx) { cur.classList.remove('on'); cur.style.animation = 'none'; }
    }, 780);
  };
  if (!kfFail[url] && nxt.getAttribute('src') === url && nxt.complete && nxt.naturalWidth) { apply(); return; }
  nxt.classList.remove('on');
  nxt.onload = function () { apply(); };
  nxt.onerror = function () {
    nxt.onerror = null; nxt.onload = null; kfFail[url] = 1;
    if (kfCurUrl !== url) return;
    if (fb && fb !== url && !kfFail[fb]) { kfSwapTo(fb, 'GEN_FB', 'chapter', ''); return; }
    kfCurUrl = ''; kfCurId = '';
    const layer = $('#kfStage'); if (layer) { layer.classList.remove('on'); layer.dataset.on = '0'; }
    if (app.dataset.kf !== '0') app.dataset.kf = '0';
  };
  nxt.setAttribute('src', url);
  if (nxt.complete && nxt.naturalWidth) { apply(); }
}
function syncKfStage() {
  const layer = $('#kfStage'); if (!layer) return;
  syncKfPause();
  if (kfHardOff()) { resetKfStage(); return; }
  const tg = kfTarget();
  if (!tg) {
    /* 지금은 키프레임이 앞에 나서지 않는 순간(자유 탐험 · 제1장 선택 연출 컷) — 부드럽게 물러난다 */
    clearTimeout(kfFadeT); kfFadeT = 0; kfCurUrl = ''; kfCurId = ''; kfCurKind = ''; kfCurIdx = -1; kfPresetNow = '';
    layer.classList.remove('on'); layer.dataset.on = '0';
    ['#kfA', '#kfB'].forEach(function (s) { const im = $(s); if (im) im.classList.remove('on'); });
    if (app.dataset.kf !== '0') app.dataset.kf = '0';
    return;
  }
  layer.dataset.kfId = tg.id; layer.dataset.kfKind = tg.kind;
  /* 5단계-D: 같은 장면을 다시 그릴 때(같은 url·같은 id)는 레이어/애니메이션을 건드리지 않는다 — 툭 하고 처음으로 되감기지 않게 */
  if (tg.url === kfCurUrl) { if (tg.id !== kfCurId) { kfCurId = tg.id; kfCurKind = tg.kind; } kfActivate(layer); return; }
  kfSwapTo(tg.url, tg.id, tg.kind, tg.fb);
  kfPreloadNext();
}

/* ============================================================
   6단계 — 장면 전환 호흡(#sceneBridge) · 4박자 동작 스트립(#kfBeats)
   · data/continuity_manifest.js(window.CLAY_CONTINUITY_MANIFEST)의 316 동작 비트(장면마다 4 shots)를 읽어
     ① 장면이 바뀔 때 1.1초의 잔잔한 전환 안내(#sceneBridge)를 띄운다 — 탭·클릭하면 즉시 건너뛰고 막지 않는다.
        선호 전환(preferred_transition)이 explicit_temporal_or_pov_transition 이면 '시간이 흐릅니다'로 결을 달리한다.
        타이틀·서막·피규어 선택·IF 무대·자유 탐험·모션 줄이기(prefers-reduced-motion 포함)에서는 표시하지 않는다.
     ② 장면 카드 안에는 4박자(1 준비 → 2 행동 → 3 반응 → 4 마무리) 동작 스트립(#kfBeats)을 한 줄로 조용히 보여 준다.
        장면 → 선택지 등장 → 선택 결과 순서로 활성 박자가 천천히 넘어간다.
   · 실시간 3D 스켈레탈 메시 엔진이 아니라 '살아 있는 그림책' 연출을 잇는 보조 장치다.
   ============================================================ */
const SB_HOLD_MS = 1100;           /* 전환 안내 총 길이 — 0.34s 페이드인 + 머무름 + 0.34s 페이드아웃 */
let sbActive = false, sbTimer = 0, sbOutT = 0, sbLastKey = '', sbInfo = null;
let kfBeatKey = '', kfBeatIdx = -1, kfBeatT = 0, kfBeatsOpen = false;   /* 6단계: 기본은 접힌 한 줄(4박자 칩) — 탭하면 동작 설명까지 펼친다 */
function ctRec(sid) { return CONT_REC[sid] || null; }
function sbFrameOf(sc) { return (sc && sc.frame && typeof sc.frame === 'object') ? sc.frame : null; }
function sbReduced() { return kfReduced() || proReduce(); }
function sbBlocked(sc) {
  return kfHardOff() || G.phase !== 'scene' || G.tab !== 'story' || app.dataset.ifstage === '1' || bridge.on || !!edenCut
    || wakePending() || evePending() || godWordBusy() || !!(sc && sc.divine && sc.divine.word)
    || (G.ch === 0 && G.scene === 0) || sbReduced();
}
function sceneBridgeInfo(sid) {
  const rec = ctRec(sid); if (!rec || !Array.isArray(rec.shots) || !rec.shots.length) return null;
  const ch = curChapter(), sc = curScene(), fr = sbFrameOf(sc);
  const b1 = rec.shots[0] || {};
  const trans = b1.preferred_transition === 'explicit_temporal_or_pov_transition' ? 'time' : 'flow';
  const ref = String(rec.bible_ref || '').trim();
  const kicker = (fr && fr.kicker) ? fr.kicker : ((ch.num || '') + ' ' + (ch.name || '') + (ref ? ' · ' + ref : ''));
  const sub = (fr && fr.note) ? fr.note : String(b1.visual_action || '');
  return { sid: sid, kind: (fr && fr.kind) ? fr.kind : trans, trans: trans, kicker: kicker, title: (sc && sc.title) || '', sub: sub };
}
function showSceneBridge(info) {
  if (!sceneBridgeEl || !info) return;
  clearTimeout(sbTimer); clearTimeout(sbOutT); sbTimer = 0; sbOutT = 0;
  sbInfo = info; sbActive = true;
  if (sbKicker) sbKicker.textContent = info.kicker || '';
  if (sbTitle) sbTitle.textContent = info.title || '';
  if (sbSub) sbSub.textContent = info.sub || '';
  sceneBridgeEl.dataset.sbKind = info.trans || 'flow';
  sceneBridgeEl.dataset.sbFrame = info.kind || '';
  sceneBridgeEl.hidden = false;
  sceneBridgeEl.classList.remove('on', 'out');
  void sceneBridgeEl.offsetWidth;
  sceneBridgeEl.classList.add('on');
  app.dataset.sceneBridge = '1';
  sbTimer = setTimeout(function () { dismissSceneBridge(false); }, SB_HOLD_MS);
}
function dismissSceneBridge(instant) {
  clearTimeout(sbTimer); sbTimer = 0;
  if (app.dataset.sceneBridge) delete app.dataset.sceneBridge;
  sbActive = false; sbInfo = null;
  const el = sceneBridgeEl; if (!el) return;
  el.classList.remove('on');
  clearTimeout(sbOutT); sbOutT = 0;
  if (instant || sbReduced()) { el.hidden = true; el.classList.remove('out'); return; }
  el.classList.add('out');
  sbOutT = setTimeout(function () { sbOutT = 0; if (!sbActive && el.classList.contains('out')) { el.hidden = true; el.classList.remove('out'); } }, 220);
}
function syncSceneBridge() {
  if (!sceneBridgeEl) return;
  if (G.phase !== 'scene' || G.tab !== 'story') { if (sbActive) dismissSceneBridge(true); return; }
  const sid = (G.ch | 0) + '-' + (G.scene | 0);
  const sc = curScene();
  if (sbBlocked(sc)) { if (sbActive) dismissSceneBridge(true); sbLastKey = sid; return; }
  if (sid === sbLastKey) return;
  sbLastKey = sid;
  const info = sceneBridgeInfo(sid);
  if (info) showSceneBridge(info);
}
function kfBeatsFor(sid) {
  const rec = ctRec(sid); if (!rec || !Array.isArray(rec.shots) || rec.shots.length < 4) return null;
  return rec.shots.slice(0, 4).map(function (s, i) { return { label: BEAT_LABELS[i] || String(i + 1), text: String(s.visual_action || '') }; });
}
function kfBeatsHTML() {
  if (!(G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis')) return '';
  const sid = (G.ch | 0) + '-' + (G.scene | 0), list = kfBeatsFor(sid); if (!list) return '';
  const sc = curScene(), fr = sbFrameOf(sc);
  let idx = (kfBeatIdx >= 0 && kfBeatKey === sid) ? kfBeatIdx : (G.phase === 'result' ? 2 : G.phase === 'crisis' ? 3 : 1);
  if (idx < 0 || idx > 3) idx = 0;
  let h = '<div id="kfBeats" data-open="' + (kfBeatsOpen ? '1' : '0') + '" data-active="' + idx + '" data-scene="' + esc(sid) + '" data-beats="4" aria-label="장면 동작 4박자">';
  if (fr && fr.kicker) h += '<div class="kb-frow"><span class="kb-frame" data-kind="' + esc(fr.kind || '') + '">' + esc(fr.kicker) + '</span></div>';
  h += '<div class="kb-head"><ol class="kb-list">';
  list.forEach(function (b, i) {
    h += '<li class="kb-b' + (i === idx ? ' on' : (i < idx ? ' done' : '')) + '" data-i="' + i + '"' + (i === idx ? ' aria-current="step"' : '') + '><b>' + (i + 1) + '</b>' + esc(b.label) + '</li>';
  });
  h += '</ol><button class="kb-toggle" type="button" data-kb="toggle" aria-expanded="' + (kfBeatsOpen ? 'true' : 'false') + '" aria-label="4박자 동작 접기 또는 펼치기">' + (kfBeatsOpen ? '▾' : '▸') + '</button></div>';
  if (fr && fr.note) h += '<p class="kb-note">' + esc(fr.note) + '</p>';
  if (fr && Array.isArray(fr.steps) && fr.steps.length) h += '<p class="kb-steps">' + fr.steps.map(function (s) { return esc(s); }).join(' <span aria-hidden="true">→</span> ') + '</p>';
  const cur = list[idx];
  h += '<p class="kb-cap"><b>' + (idx + 1) + ' ' + esc(cur.label) + '</b>' + esc(cur.text) + '</p>';
  h += '</div>';
  return h;
}
function applyKfBeatDom(i) {
  const el = $('#kfBeats'); if (!el) return;
  el.dataset.active = String(i);
  const list = kfBeatsFor(el.dataset.scene || ''); if (!list) return;
  $$('.kb-b', el).forEach(function (b) {
    const k = +b.dataset.i;
    b.classList.toggle('on', k === i);
    b.classList.toggle('done', k < i);
    if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
  const cap = el.querySelector('.kb-cap');
  const cur = list[i] || list[0];
  if (cap && cur) cap.innerHTML = '<b>' + (i + 1) + ' ' + esc(cur.label) + '</b>' + esc(cur.text);
}
function setKfBeat(i) {
  if (i < 0 || i > 3) return;
  kfBeatIdx = i; applyKfBeatDom(i);
}
function syncKfBeats() {
  clearTimeout(kfBeatT); kfBeatT = 0;
  const el = $('#kfBeats'); if (!el) return;
  const sid = (G.ch | 0) + '-' + (G.scene | 0);
  kfBeatKey = sid;
  let idx = 0;
  if (G.phase === 'result') idx = 2;
  else if (G.phase === 'crisis') idx = 3;
  else idx = choicesPending() ? 0 : 1;
  kfBeatIdx = idx; applyKfBeatDom(idx);
  if (G.phase === 'result') {
    const pend = G.pending;
    kfBeatT = setTimeout(function () {
      if (G.phase === 'result' && G.pending === pend && kfBeatKey === sid && kfBeatIdx === 2) setKfBeat(3);
    }, 720);
  }
}
function toggleKfBeats() {
  kfBeatsOpen = !kfBeatsOpen;
  const el = $('#kfBeats'); if (!el) return;
  el.dataset.open = kfBeatsOpen ? '1' : '0';
  const btn = el.querySelector('.kb-toggle');
  if (btn) { btn.setAttribute('aria-expanded', kfBeatsOpen ? 'true' : 'false'); btn.textContent = kfBeatsOpen ? '▾' : '▸'; }
}

/* ============================================================
   Stage 4 — 제1장 → 제2장 정착 다리 (3컷: 동산 밖 첫 저녁 → 땅 가는 첫 수고 → 생명의 이어짐)
   · 0-9 마지막 선택 결과 → 장 마무리 말씀(창 3:15) → 다리 3컷 → 제2장 가인과 아벨
   · 탭 · 버튼 · Enter/Space 로 다음 컷, Escape·건너뛰기로 제2장으로
   ============================================================ */
const BRIDGE_STEPS = [
  {
    id: 'camp', land: 'bg/bridge_camp_hearth.webp', port: 'bg/bridge_camp_hearth_portrait.webp', kf: 'img/kf/sc/bridge-home.webp',
    kicker: '동산 밖 · 첫 저녁', title: '닫힌 문 너머, 첫 저녁',
    text: '무겁게 닫힌 에덴 문이 뒤로 멀어집니다. 아담과 하와는 풀밭에 돌을 모아 작은 불자리를 만들고, 나뭇가지와 돌로 몸을 누일 자그마한 움막을 세웁니다. 별이 뜨는 들판에 두 사람의 첫 불빛이 살아납니다.',
    verse: '창세기 3:24 · 하나님이 사람을 쫓아내시고, 에덴 동산 동쪽에 그룹들과 두루 도는 불 칼을 두어 생명 나무의 길을 지키게 하셨다'
  },
  {
    id: 'soil', land: 'bg/bridge_tilling_soil.webp', port: 'bg/bridge_tilling_soil_portrait.webp', kf: 'img/kf/sc/bridge-soil.webp',
    kicker: '땅을 가는 첫 수고', title: '흙 묻은 두 손, 첫 새싹',
    text: '세월이 흐르고 두 사람은 들판에 터를 잡습니다. 흙 묻은 두 손으로 고랑을 고르고 씨를 뿌리자, 단단한 흙 사이로 연둣빛 새싹이 하나둘 고개를 밀어 올립니다. 아담의 이마에는 땀방울이 맺히고, 하와의 손끝에는 흙내음이 묻습니다.',
    verse: '창세기 3:23 · 여호와 하나님이 사람을 에덴 동산에서 내보내어 그가 지은 땅을 경작하게 하셨다'
  },
  {
    id: 'hand', land: 'bg/bridge_newborn_hand.webp', port: 'bg/bridge_newborn_hand_portrait.webp', kf: 'img/kf/sc/bridge-hand.webp',
    kicker: '생명의 이어짐 · 창세기 4:1', title: '여린 손가락이 감싼 첫 약속',
    text: '어느 따뜻한 새벽, 작은 집에 첫 아기가 울음을 터뜨립니다. 갓 태어난 여린 손가락이 아담의 거친 손가락을 힘껏 감쌉니다. “내가 여호와로 말미암아 득남하였다.” 하와가 그 아이의 이름을 가인이라 부릅니다.',
    verse: '창세기 4:1 · 아담이 아내 하와와 동침하매 하와가 아들을 낳고 “내가 여호와로 말미암아 득남하였다” 하였다'
  }
];
const bridge = { on: false, i: 0, next: null };
function bridgeArtUrl(st) { return st.kf || (app.dataset.layout === 'portrait' ? st.port : st.land); }
function syncBridge() {
  if (!bridge.on) return;
  const el = $('#bridgeSeq'); if (!el) return;
  const st = BRIDGE_STEPS[bridge.i]; if (!st) return;
  const img = $('#bridgeImg'), url = bridgeArtUrl(st);
  if (img) {
    if (img.getAttribute('src') !== url) {
      img.setAttribute('src', url);
      img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    }
  }
  const set = function (id, txt) { const e = $(id); if (e) e.textContent = txt || ''; };
  set('#bridgeKicker', st.kicker);
  set('#bridgeStep', (bridge.i + 1) + ' / ' + BRIDGE_STEPS.length);
  set('#bridgeTitle', st.title);
  set('#bridgeText', st.text);
  set('#bridgeVerse', '성경 이야기 · ' + st.verse);
  const nb = $('#btnBridgeNext');
  if (nb) nb.textContent = (bridge.i === BRIDGE_STEPS.length - 1) ? '가인과 아벨 이야기로 →' : '다음 ›';
  el.dataset.step = st.id;
  const card = el.querySelector('.br-card');
  if (card) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; }
}
function startBridge(nextFn) {
  const el = $('#bridgeSeq');
  if (!el) { if (nextFn) nextFn(); return; }
  bridge.on = true; bridge.i = 0; bridge.next = nextFn || null;
  app.dataset.bridge = '1';
  el.hidden = false; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  el.setAttribute('aria-hidden', 'false');
  if (G.cardOpen) { G.cardOpen = false; syncCardChrome(); }
  if (objBannerEl) { objBannerEl.hidden = true; objBannerEl.classList.remove('on'); }
  if (monologueEl) { monologueEl.hidden = true; monologueEl.classList.remove('on'); }
  if (actionCueEl) { actionCueEl.hidden = true; actionCueEl.classList.remove('on'); }
  syncBridge();
  sfx('chime');
}
function bridgeNext() {
  if (!bridge.on) return;
  if (bridge.i < BRIDGE_STEPS.length - 1) { bridge.i++; syncBridge(); sfx('page'); return; }
  finishBridge(false);
}
function finishBridge(skip) {
  if (!bridge.on) return;
  bridge.on = false;
  const el = $('#bridgeSeq');
  if (el) { el.hidden = true; el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); }
  if (app.dataset.bridge) delete app.dataset.bridge;
  const fn = bridge.next; bridge.next = null;
  if (typeof fn === 'function') fn();
}
/* ============================================================
   서술형 상태 HUD — 숫자 대신 3단계 상태 문구 (Muse copy v1)
   · 체력(여유/보통/지침) · 남은 식량(넉넉함/보통/부족함) · 마음 상태(수치 없음)
   ============================================================ */
const HANDOFF_LINE = '이야기는 다음 사람의 삶으로 이어집니다. 몸과 양식은 그 사람의 것으로 새로 시작합니다.';
const HP_TIERS = [
  { key: 'rest', word: '여유', line: '몸이 가볍다. 오늘은 멀리까지 걸을 수 있겠다.' },
  { key: 'ok', word: '보통', line: '조금 피곤하지만 걸을 만하다.' },
  { key: 'low', word: '지침', line: '다리가 무겁다. 잠시 앉아야겠다.' }
];
const FOOD_TIERS = [
  { key: 'full', word: '넉넉함', line: '며칠은 걱정 없이 먹을 수 있다.' },
  { key: 'ok', word: '보통', line: '오늘 먹을 만큼 있음' },
  { key: 'low', word: '부족함', line: '남은 것이 얼마 없다. 아껴 먹어야겠다.' }
];
function hpTier(v) { v = +v || 0; return v >= 70 ? HP_TIERS[0] : v >= 40 ? HP_TIERS[1] : HP_TIERS[2]; }
function foodTier(v) { v = +v || 0; return v >= 70 ? FOOD_TIERS[0] : v >= 40 ? FOOD_TIERS[1] : FOOD_TIERS[2]; }
const MIND_LINES = {
  '두려움': '앞이 보이지 않아 발걸음이 조심스러워진다.',
  '망설임': '어느 쪽으로 가야 할지, 한참을 서 있다.',
  '안도': '긴장이 풀리며 어깨가 내려간다.',
  '분노': '얼굴이 뜨거워지고, 말이 목까지 차오른다.',
  '외로움': '곁에 아무도 없다는 것이 크게 느껴진다.',
  '감사': '받은 것이 떠올라 마음이 따뜻해진다.',
  '부끄러움': '고개를 들기 어려워 시선이 땅으로 향한다.',
  '기다림': '아직 오지 않은 것을 바라보며 시간을 보낸다.'
};
const MIND_RULES = [
  ['분노', /분을 참지|분노|참지 못|성내|화를|쳐 죽/],
  ['부끄러움', /부끄|숨었|숨는다|가리|숨김/],
  ['두려움', /두려|무서|떨|겁/],
  ['외로움', /외로|동산 밖|놋 땅/],
  ['기다림', /기다|새벽|때를/],
  ['망설임', /망설|머뭇|주저|물러|멈춰/],
  ['안도', /안도|한숨|놓여|내려놓|평안/],
  ['감사', /감사|찬양|축복|노래/]
];
function mindForChoice(c) {
  if (!c) return '';
  const t = String(c.text || '');
  for (let i = 0; i < MIND_RULES.length; i++) if (MIND_RULES[i][1].test(t)) return MIND_RULES[i][0];
  if (c.flag === 'ate_fruit') return '부끄러움';
  return ({ heart: '감사', kind: '안도' })[c.tag] || '';
}
function mindState() {
  if (['title', 'prologue', 'pick', 'checkpoint'].includes(G.phase)) return null;
  let w = G.mind || '';
  if (!w && (G.phase === 'scene' || G.phase === 'intro')) {
    const m = G.phase === 'scene' ? ((curScene() || {}).mood || '') : ((curChapter() || {}).mood || '');
    if (m === 'danger' || m === 'tension' || m === 'storm') w = '두려움';
    else if (m === 'dawn') w = '기다림';
  }
  return (w && MIND_LINES[w]) ? { word: w, line: MIND_LINES[w] } : null;
}
/* 성경 이야기(bible_summary) — 직접 인용이 아닌 본문 요약임을 화면에서 분명히 밝힌다 */
function verseHasRef(v) { return /\d+:\d+/.test(String(v || '')); }
function verseBlock(v, cls) {
  if (!v) return '';
  const tag = verseHasRef(v) ? '<span class="v-tag">성경 이야기</span>' : '';
  return '<blockquote class="verse bible-summary' + (cls ? ' ' + cls : '') + '">' + tag + esc(v) + '</blockquote>';
}
function jVerse(v) {
  if (!v) return '';
  const tag = verseHasRef(v) ? '<span class="v-tag">성경 이야기</span>' : '';
  return '<div class="j-verse">' + tag + esc(v) + '</div>';
}
function renderHUD() {
  const view = curView();
  hudChapNum.textContent = view.num || ''; hudChapName.textContent = view.name || '';
  let step = '';
  if (G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis') step = '장면 ' + (G.scene + 1) + '/' + curChapter().scenes.length;
  else if (G.phase === 'intro') step = '장 시작';
  else if (G.phase === 'explore') step = '자유 탐험';
  else if (G.phase === 'checkpoint') step = '창세기 1~50장 완주';
  else if (G.phase === 'prologue') step = '서막';
  else if (G.phase === 'pick') step = '피규어 선택';
  else step = '시작 전';
  if (G.phase !== 'explore' && G.phase !== 'checkpoint' && G.phase !== 'prologue' && G.phase !== 'pick' && G.phase !== 'title' && G.ch === 0) step = '아담 · ' + step;
  hudStep.textContent = step;
  const hp = G.hasSave ? G.hp : 0, food = G.hasSave ? G.food : 0;
  const ht = hpTier(hp), ft = foodTier(food), mt = mindState();
  if (tHp) tHp.textContent = ht.word; if (tFood) tFood.textContent = ft.word;
  const hs = $('#hudStats'); if (hs) hs.hidden = !G.hasSave;
  if (hs) { hs.setAttribute('data-hptier', ht.key); hs.setAttribute('data-foodtier', ft.key); }
  if (hudNarr) {
    hudNarr.hidden = !G.hasSave;
    hudNarr.innerHTML = G.hasSave
      ? '<span class="hn-row" data-k="hp"><i>체력</i>' + esc(ht.line) + '</span>' +
        '<span class="hn-row" data-k="food"><i>남은 식량</i>' + esc(ft.line) + '</span>' +
        (mt ? '<span class="hn-row mind" data-k="mind"><i>마음</i><b>' + esc(mt.word) + '</b> — ' + esc(mt.line) + '</span>' : '')
      : '';
  }
  renderQuestPill();
  syncHudNarrSpace();   /* 5단계-D: 목표 알약 문구가 갱신된 뒤에 --narrH·--hudBottom 을 다시 잰다 */
  syncFloatsPos();
}
function renderPanel(keepScroll) {
  const sc = panelScroll; const top = keepScroll ? sc.scrollTop : 0;
  if (G.tab === 'bag') sc.innerHTML = bagHTML();
  else if (G.tab === 'journal') sc.innerHTML = journalHTML();
  else sc.innerHTML = storyHTML();
  $$('.tab', tabsEl).forEach(b => b.setAttribute('aria-selected', b.dataset.tab === G.tab ? 'true' : 'false'));
  /* 하단 도크: 선택지 줄은 스크롤 영역 밖(도크 하단 고정)으로 옮겨 질문이 길어도 항상 보이게 */
  const dc = $('#dockChoices');
  if (dc) {
    dc.innerHTML = ''; dc.hidden = true;
    if (dockMode()) {
      const chBox = sc.querySelector('#choices');
      if (chBox) { dc.appendChild(chBox); dc.hidden = false; }
    }
  }
  sc.scrollTop = top;
  syncDockHead();
  updateBadges();
  armSceneChoices();
  syncKfBeats();                      /* 6단계: 4박자 스트립의 활성 박자를 지금 단계에 맞춘다 */
  if (dockMode()) { measureDock(); scheduleDockLayout(); }
}
/* 질문 먼저 → 선택지 나중에: 장면 카드가 열리면 질문/상황이 먼저 보이고,
   약 0.72초의 짧은 호흡 뒤(또는 질문을 탭하면 즉시) 선택지 버튼이 부드럽게 나타난다. */
let choicesTimer = 0, choicesShownFor = '', choicesArmAt = 0, choicesRevealMs = null;
function sceneChoiceKey() { return (G.ch | 0) + '-' + (G.scene | 0); }
function choicesPending() { const b = $('#choices'); return !!(b && b.classList.contains('pending')); }
function revealSceneChoices() {
  clearTimeout(choicesTimer); choicesTimer = 0;
  const box = $('#choices'); if (!box) return;
  if (box.classList.contains('pending')) { box.classList.remove('pending'); choicesShownFor = sceneChoiceKey(); choicesRevealMs = choicesArmAt ? Math.round(performance.now() - choicesArmAt) : null;
    /* 6단계: 선택지가 나타나면 4박자 스트립이 1 준비 → 2 행동으로 살짝 넘어간다 */
    if (G.phase === 'scene' && kfBeatIdx === 0 && kfBeatKey === sceneChoiceKey()) setKfBeat(1);
  }
}
function armSceneChoices() {
  clearTimeout(choicesTimer); choicesTimer = 0;
  const box = $('#choices'), ps = $('#panelScroll');
  if (!box || G.phase !== 'scene' || G.tab !== 'story') { if (ps) ps.classList.remove('ask-first'); return; }
  if (choicesShownFor === sceneChoiceKey()) { box.classList.remove('pending'); if (ps) ps.classList.remove('ask-first'); return; }
  choicesArmAt = performance.now(); choicesRevealMs = null;
  if (!box.classList.contains('pending')) box.classList.add('pending');
  if (ps) { ps.classList.remove('ask-first'); void ps.offsetWidth; ps.classList.add('ask-first'); }
  choicesTimer = setTimeout(revealSceneChoices, 720);
}
function renderAll() {
  if (edenChoiceAction && (G.phase !== 'result' || G.pending !== edenChoiceAction)) clearEdenChoiceAction();
  const ck = cardKey();
  if (ck !== _cardKey) {
    _cardKey = ck;
    /* 선택·대화·목표 안내가 필요한 순간에만 중앙 클레이 카드를 연다 (평소엔 100% 풀스크린 무대) */
    G.cardOpen = !isCinemaPhase() && (cardPhases().includes(G.phase) || G.tab !== 'story');
    /* 에덴 1인칭 기상(첫 장면)은 카드 없이 손+풀밭 → 시점 상승 → 독백까지 보여 준 뒤 카드를 연다 */
    if (wakePending()) G.cardOpen = false;
    /* 하와 창조 장면은 영상(또는 WebP) 1회 재생 뒤에 카드를 연다 */
    if (evePending()) G.cardOpen = false;
    /* 하나님의 말씀 시퀀스(0-2 · 0-7)는 말씀이 끝난 뒤에 카드(선택지)를 연다 */
    if (godWordPending()) G.cardOpen = false;
  }
  if (edenChoiceAction) G.cardOpen = false;
  syncNarrativeView();                      /* 제1장 에덴(0~9)=항상 1인칭 · 장2부터는 수동 시점 유지 */
  syncViewUI();                             /* data-edenpov(제1장 3인칭 UI 숨김) 반영 */
  syncCardChrome();
  app.dataset.quiet = edenQuiet() ? '1' : '0';
  renderStage(); renderHUD(); renderPanel(); updateSoundUI(); updateBadges(); syncBgm();
  renderTitleScreen(); syncHudSpace(); syncSceneMedia();
  placeIfBadge();
  if (G.phase === 'scene') sceneCues();
  if (G.phase === 'prologue') proBeatFx();
  syncScrim();
}
function showFloats(d, item) {
  if (d) {
    const names = { hp: '체력', food: '식량' };
    for (const k of ['hp', 'food']) {
      if (!d[k]) continue;
      const el = document.createElement('div'); el.className = 'float ' + (d[k] > 0 ? 'up' : 'down');
      el.textContent = (d[k] > 0 ? '+' : '−') + names[k] + ' ' + Math.abs(d[k]); floatsEl.appendChild(el); setTimeout(() => el.remove(), 1550);
    }
  }
  if (item && ITEMS[item]) { const el = document.createElement('div'); el.className = 'float item'; el.textContent = '✦ ' + ITEMS[item].name; floatsEl.appendChild(el); setTimeout(() => el.remove(), 1550); }
}
function toast(msg) {
  toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
}
function toggleTab(tab) {
  if (edenChoiceAction) return;
  if (godWordBusy()) return;
  if (!['story', 'bag', 'journal'].includes(tab)) return;
  if (isCinemaPhase()) return;                     /* 시작 화면·서막에서는 카드 없음 */
  G.tab = (G.tab === tab) ? 'story' : tab;
  if (!G.cardOpen) { G.cardOpen = true; }          /* 가방·일지·이야기는 중앙 카드로 보여 준다 */
  _cardKey = cardKey();
  sfx('page'); renderAll();
}
function useItem(id) {
  if (!G.items.includes(id) || !ITEMS[id]) return;
  if (!G.hasSave) { toast('자유 탐험 중에는 쓸 수 없어요'); return; }
  G.items = G.items.filter(x => x !== id); G.used.push(id);
  const d = applyFx(ITEMS[id].use || {}); sfx('harvest'); saveAll(); renderHUD(); showFloats(d); toast(ITEMS[id].name + ' 사용 · ' + (ITEMS[id].useText || '')); updateBadges(); renderPanel(true);
}
/* ---------- 풀스크린 무대 + 중앙 클레이 카드 UI ---------- */
let _cardKey = '';
function isCinemaPhase() { return G.phase === 'title' || G.phase === 'prologue'; }
function cardPhases() { return ['intro', 'scene', 'result', 'crisis', 'checkpoint', 'explore', 'pick']; }
function wakePending() {
  return G.phase === 'scene' && G.ch === 0 && G.scene === 0 && !_seenCue['wake:done'] && !_seenCue['arrive:eden:0'];
}
/* 에덴 1장 첫 장면(흙에서 숨이 들어온 첫 아침): 방금 태어난 첫 아침을 숨 쉬어 경험하도록 퀘스트·목표·탐험 UI를 숨긴다 — 장면 2(동산을 맡기심)부터 켜진다 */
function edenQuiet() {
  if (G.ch !== 0) return false;
  if (G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis') return G.scene === 0;
  if (G.phase === 'explore') return (G.exploreCh | 0) === 1;
  return false;
}
function cardKey() { return G.phase + '|' + G.ch + '|' + G.scene + '|' + G.tab + '|' + (G.pending || '') + '|' + (G.phase === 'explore' ? G.exploreCh : '') + '|' + (G.phase === 'pick' ? (G.pickBack ? 'b' : 'n') : ''); }
function syncCardChrome() {
  app.dataset.actionPlaying = edenChoiceAction ? '1' : '0';
  const open = !!G.cardOpen && !isCinemaPhase();
  if (app.dataset.card !== (open ? '1' : '0')) app.dataset.card = open ? '1' : '0';
  const col = (!open) ? '1' : '0';
  if (app.dataset.collapsed !== col) app.dataset.collapsed = col;
  G.collapsed = col === '1';
  const mode = dockMode() ? 'dock' : 'sheet';
  if (app.dataset.cardmode !== mode) app.dataset.cardmode = mode;
  syncScrim();
  renderQuestPill();
  scheduleDockLayout();
}
function syncScrim() {
  if (!cardScrim) return;
  const anyFloat = !pinCard.hidden || !npcCard.hidden || !questCard.hidden;
  /* 하단 대화 도크는 중앙 어두운 스크림을 쓰지 않는다 (가방·일지 sheet 카드와 대화·퀘스트 카드만) */
  const mainOpen = app.dataset.card === '1' && app.dataset.cardmode !== 'dock';
  const show = !isCinemaPhase() && (anyFloat || mainOpen);
  if (cardScrim.hidden === show) cardScrim.hidden = !show;
  app.dataset.scrim = show ? '1' : '0';
}
function setCard(open) {
  if (edenChoiceAction) return;
  if (godWordBusy()) return;                  /* 말씀 시퀀스 중에는 카드를 열지 않는다 */
  if (isCinemaPhase()) { G.cardOpen = false; syncCardChrome(); return; }
  const wasOpen = !!G.cardOpen;
  G.cardOpen = !!open;
  /* 카드가 새로 열리는 순간: 질문 먼저 → 선택지 나중에 연출을 다시 무장 */
  if (G.cardOpen && !wasOpen) choicesShownFor = '';
  syncCardChrome();
  if (G.cardOpen) renderPanel(true);
  else { const obj = currentObjective(); if (obj) showObjective(obj, 3200); }   /* 무대 보기로 닫으면 지금 목표를 잠시 띄운다 */
  renderHUD();
  scheduleDockLayout();
}
function currentObjective() {
  let ch = -1, sc = 0;
  if (G.phase === 'explore') { ch = (G.exploreCh | 0) - 1; sc = 0; }
  else if (G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis') { ch = G.ch; sc = G.scene; }
  if (ch < 0) return '';
  const cue = cueForScene(ch, sc);
  return (cue && cue.objective_banner) ? cue.objective_banner : '';
}
/* ---------- 👁 시점 전환 (1인칭 ↔ 3인칭) ---------- */
/* 제1장 에덴(10장면, index 0~9)은 항상 1인칭(pov) — 바깥 3인칭은 오프닝 영상과 #eveBeat 덮개 안에서만.
   장면 자유 탐험(explore)은 직접 흙길을 걷는 별도 모드라 제외한다. */
function edenPovMode() {
  return (G.ch | 0) === 0 && (G.phase === 'intro' || G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis');
}
function edenEyeVisible() {
  return !!(edenEye && edenEye.complete && edenEye.naturalWidth && G.prefs.view === 'pov' && edenPovMode());
}
function syncEdenEye() {
  if (edenEye) edenEye.hidden = !edenEyeVisible();
}
function syncViewUI() {
  const pov = G.prefs.view === 'pov';
  app.dataset.view = pov ? 'pov' : 'third';
  const ep = edenPovMode() ? '1' : '0';
  if (app.dataset.edenpov !== ep) app.dataset.edenpov = ep;
  syncEdenEye();
  const bv = $('#btnView');
  if (bv) {
    bv.setAttribute('aria-pressed', pov ? 'true' : 'false');
    bv.setAttribute('aria-label', pov ? '3인칭 시점으로 전환' : '1인칭 시점으로 전환');
    bv.title = pov ? '👁 1인칭 시점 · 누르면 3인칭' : '👁 시점 전환 · 1인칭으로 보기';
    const l = bv.querySelector('.vw-lbl'); if (l) l.textContent = pov ? '1인칭' : '시점 전환';
  }
}
function toggleView() {
  if (edenChoiceAction) return;
  if (edenPovMode()) return;                 /* 제1장은 항상 1인칭 — 👁 시점 전환은 제1장에서 숨겨 둔다 */
  if (isCinemaPhase()) { toast('여정을 시작하면 시점을 바꿀 수 있어요'); return; }
  G.prefs.view = G.prefs.view === 'pov' ? 'third' : 'pov';
  savePrefs(); syncViewUI(); syncSceneMedia(); layout(); sfx('page');
  const message = edenEyeVisible() ? '👁 아담의 눈으로 동산을 봅니다 · 이동하려면 3인칭으로 전환하세요' : G.prefs.view === 'pov' ? '👁 1인칭 시점 — 내 피규어를 숨기고 눈으로 걷습니다' : '👁 3인칭 시점 — 피규어와 함께 걷습니다';
  toast(message);
}
/* ---------- 서사 시점: 제1장 에덴(장면 0~9)은 항상 1인칭(pov) — 3인칭 지도·피규어·걷기는 제1장에서 숨긴다.
   바깥 3인칭은 오프닝 영상과 #eveBeat 덮개 안에서만. 제1장을 마치고 제2장으로 가면 3인칭으로 자동 복귀. ---------- */
let narrViewKey = '';
function narrativeDesiredView() {
  if (!(G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis' || G.phase === 'intro')) return null;
  if ((G.ch | 0) === 0) return 'pov';
  /* 6단계: 창세기 50장 요셉의 마지막 유언·임종(10-3)은 관람형 — 요셉 1인칭 손으로 자기 임종을 보는 구조를 막는다 */
  if ((G.ch | 0) === 10 && (G.scene | 0) === 3) return 'third';
  if (narrViewKey && narrViewKey.indexOf('narr|0|') === 0) return 'third';   /* 제1장 → 제2장: 피규어와 걷는 3인칭으로 복귀 */
  return null;
}
function syncNarrativeView() {
  const want = narrativeDesiredView();
  if (!want) { narrViewKey = ''; return; }
  const key = 'narr|' + G.ch + '|' + want;
  if (key === narrViewKey) return;
  narrViewKey = key;
  if (G.prefs.view !== want) { G.prefs.view = want; savePrefs(); syncViewUI(); layout(); }
}
function toggleCollapse(force) {
  /* force=true → 카드 닫고 풀스크린 무대 / force=false → 카드 열기 / undefined → 토글 */
  setCard(force === undefined ? !G.cardOpen : !force);
}

/* ============================================================
   깊이·가림 — 나무 수관/기둥·아치·문 뒤로 지날 때만 앞쪽 조각이 인물을 덮음
   · 각 조각은 무대와 '같은 프레임'(정지 배경 · 에덴 루프 영상 · 미니앱 WebP)을
     알파 마스크(bg/occ/*.png, 실루엣 안쪽에서 부드럽게 사라지는 feather)로 잘라 복사한 캔버스
     → 배경과 픽셀이 100% 같으므로 사각형·하드 클립 경계가 절대 보이지 않는다.
   · z = 나무 기둥 밑동(base) 기준:
       feet y <  base (뒤) → 인물 z < 가림 z  → 수관/기둥이 인물을 덮는다 (나무 위에 올라탄 느낌 0)
       feet y >= base (앞) → 인물 z > 가림 z  → 인물이 온전히 앞에 그려진다
   ============================================================ */
const OCCLUDERS = {
  eden: [
    { id: "arch", base: 34.6, box: [47.0, 7.0, 63.0, 36.0], mask: 'bg/occ/eden_arch.png' },
    { id: "t1", base: 33.5, box: [26.0, 7.0, 42.0, 35.0], mask: 'bg/occ/eden_t1.png' },
    { id: "t2", base: 28.9, box: [35.0, 1.0, 50.0, 31.0], mask: 'bg/occ/eden_t2.png' },
    { id: "t3", base: 46.6, box: [17.0, 19.0, 33.0, 48.0], mask: 'bg/occ/eden_t3.png' },
    { id: "t4", base: 70.4, box: [0.0, 42.0, 13.0, 72.0], mask: 'bg/occ/eden_t4.png' },
    { id: "t5", base: 62.6, box: [34.0, 32.0, 53.0, 64.0], mask: 'bg/occ/eden_t5.png' },
    { id: "t6", base: 88.6, box: [24.0, 65.0, 37.0, 90.0], mask: 'bg/occ/eden_t6.png' },
    { id: "t7", base: 75.4, box: [65.0, 50.0, 79.0, 77.0], mask: 'bg/occ/eden_t7.png' },
    { id: "t8", base: 96.4, box: [85.0, 59.0, 100.0, 97.0], mask: 'bg/occ/eden_t8.png' },
  ],
  babel: [
    { id: "tower", base: 81.2, box: [35.0, 54.0, 67.0, 83.0], mask: 'bg/occ/babel_tower.png' },
  ],
  ark: [
    { id: "ark", base: 53.5, box: [47.0, 30.0, 71.0, 55.0], mask: 'bg/occ/ark_ark.png' },
  ],
  joseph: [
    { id: "gate", base: 71.4, box: [55.0, 52.0, 69.0, 73.0], mask: 'bg/occ/joseph_gate.png' },
  ],
  cain_abel: [
    { id: "altar", base: 44.5, box: [51.0, 32.0, 70.0, 46.0], mask: 'bg/occ/cain_abel_altar.png' },
  ],
};
/* 충돌(보행 차단)은 실제 나무 기둥 밑동(trunk base)만: 그림자·수관은 장애물이 아니라 밟고 지나간다 */
const TRUNK_BLOCKS = {
  eden: [
    { id: 't1', x: 33.5, y: 33.5, rx: 2.0, ry: 1.5 },
    { id: 't2', x: 41.65, y: 28.9, rx: 1.7, ry: 1.3 },
    { id: 't3', x: 25.1, y: 46.6, rx: 2.1, ry: 1.5 },
    { id: 't4', x: 5.9, y: 70.4, rx: 2.7, ry: 1.5 },
    { id: 't5', x: 42.9, y: 62.6, rx: 2.8, ry: 1.7 },
    { id: 't6', x: 31.0, y: 88.6, rx: 2.1, ry: 1.7 },
    { id: 't7', x: 71.8, y: 75.4, rx: 2.1, ry: 1.5 },
    { id: 't8', x: 92.9, y: 96.4, rx: 3.3, ry: 1.9 }
  ]
};
function trunkClamp(id, x, y) {
  const list = TRUNK_BLOCKS[id]; if (!list) return { x: x, y: y, hit: false };
  for (let i = 0; i < list.length; i++) {
    const t = list[i];
    const dx = (x - t.x) / t.rx, dy = (y - t.y) / t.ry, d = Math.hypot(dx, dy);
    if (d < 1) { const k = 1 / Math.max(d, 0.0001); return { x: t.x + dx * k * t.rx, y: t.y + dy * k * t.ry, hit: true }; }
  }
  return { x: x, y: y, hit: false };
}
let occBuiltFor = '', occDirty = false, occItems = [], occLastDraw = 0;
function occMood() { return app.dataset.mood || 'calm'; }
function occluderMedia() {
  const v = $('#sceneVideo'), a = $('#sceneAnim'), d = $('#diorama');
  if (v && !v.hidden && v.readyState >= 2 && v.videoWidth) return v;
  if (a && !a.hidden && a.naturalWidth) return a;
  return (d && d.naturalWidth) ? d : null;
}
function renderOccluders() {
  const view = curView();
  const on = figurinesAllowed() && G.phase !== 'pick';
  const list = on ? (OCCLUDERS[view.id] || []) : [];
  const key = view.id + '|' + (on ? '1' : '0') + '|' + occMood();
  occDirty = true;
  if (occBuiltFor === key) return;
  occBuiltFor = key; occItems = [];
  $$('#world > .fgocc').forEach(e => e.remove());
  if (!list.length) return;
  list.forEach(function (o) {
    const bx = o.box;
    const cv = document.createElement('canvas'); cv.className = 'fgocc'; cv.setAttribute('aria-hidden', 'true');
    cv.style.left = bx[0] + '%'; cv.style.top = bx[1] + '%';
    cv.style.width = (bx[2] - bx[0]) + '%'; cv.style.height = (bx[3] - bx[1]) + '%';
    cv.style.zIndex = String(charZ(o.base, 100) - 1);
    const cw = Math.max(2, Math.round((bx[2] - bx[0]) / 100 * W)), ch = Math.max(2, Math.round((bx[3] - bx[1]) / 100 * H));
    cv.width = cw; cv.height = ch;
    const it = { def: o, id: o.id, base: o.base, box: bx, cv: cv, ctx: cv.getContext('2d'), cw: cw, ch: ch, mask: null, drawn: 0 };
    const img = new Image();
    img.onload = function () { it.mask = img; occDirty = true; };
    img.src = o.mask;
    world.appendChild(cv); occItems.push(it);
  });
  bindOccVideo();
}
/* 무대의 #world::after 분위기 그라디언트를 가림 캔버스에도 똑같이 입혀 같은 무드 톤을 유지 */
function occAtmo(ctx, it) {
  const mood = occMood(), y0 = it.box[1], y1 = it.box[3], cw = it.cw, ch = it.ch;
  const vstops = function (stops) {
    const g = ctx.createLinearGradient(0, (0 - y0) / (y1 - y0) * ch, 0, (100 - y0) / (y1 - y0) * ch);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g;
  };
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';   /* 마스크가 있는 픽셀에만 분위기 톤 — 투명 영역은 그대로 투명(사각형 경계 0) */
  if (mood === 'storm') {
    ctx.fillStyle = vstops([[0, 'rgba(18,30,48,.34)'], [0.45, 'rgba(8,12,22,.08)'], [1, 'rgba(12,18,30,.42)']]); ctx.fillRect(0, 0, cw, ch);
    const cx = (50 - it.box[0]) / (it.box[2] - it.box[0]) * cw, cy = (45 - y0) / (y1 - y0) * ch;
    const rx = 0.5 / ((it.box[2] - it.box[0]) / 100) * cw, ry = 0.55 / ((y1 - y0) / 100) * ch;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(rx, ry);
    const rg = ctx.createRadialGradient(0, 0, 0.34, 0, 0, 1); rg.addColorStop(0, 'rgba(4,8,14,0)'); rg.addColorStop(1, 'rgba(4,8,14,.42)');
    ctx.fillStyle = rg; ctx.fillRect(-3, -3, 6, 6); ctx.restore();
  } else if (mood === 'tension') {
    ctx.fillStyle = vstops([[0, 'rgba(20,10,8,.30)'], [0.30, 'rgba(0,0,0,0)'], [1, 'rgba(16,8,6,.42)']]); ctx.fillRect(0, 0, cw, ch);
  } else if (mood === 'night') {
    const cx = (50 - it.box[0]) / (it.box[2] - it.box[0]) * cw, cy = (30 - y0) / (y1 - y0) * ch;
    const rx = 0.5 / ((it.box[2] - it.box[0]) / 100) * cw, ry = 0.7 / ((y1 - y0) / 100) * ch;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(rx, ry);
    const rg = ctx.createRadialGradient(0, 0, 0.46, 0, 0, 1); rg.addColorStop(0, 'rgba(4,6,16,0)'); rg.addColorStop(1, 'rgba(4,6,16,.42)');
    ctx.fillStyle = rg; ctx.fillRect(-3, -3, 6, 6); ctx.restore();
  } else {
    ctx.fillStyle = vstops([[0, 'rgba(8,6,4,.30)'], [0.18, 'rgba(8,6,4,0)'], [0.76, 'rgba(8,6,4,0)'], [1, 'rgba(8,6,4,.42)']]); ctx.fillRect(0, 0, cw, ch);
  }
  ctx.restore();
}
function drawOccItems(src, now) {
  if (!occItems.length || !src) return;
  occDirty = false; occLastDraw = now;
  const sw = src.videoWidth || src.naturalWidth || W, sh = src.videoHeight || src.naturalHeight || H;
  for (let i = 0; i < occItems.length; i++) {
    const it = occItems[i]; if (!it.mask) continue;
    const ctx = it.ctx, bx = it.box;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, it.cw, it.ch);
    try { ctx.drawImage(src, bx[0] / 100 * sw, bx[1] / 100 * sh, (bx[2] - bx[0]) / 100 * sw, (bx[3] - bx[1]) / 100 * sh, 0, 0, it.cw, it.ch); } catch (e) { continue; }
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(it.mask, 0, 0, it.cw, it.ch);
    ctx.globalCompositeOperation = 'source-over';
    occAtmo(ctx, it);
    it.drawn++;
  }
}
/* 에덴 루프 <video>는 새 프레임이 화면에 올라오는 바로 그 순간(requestVideoFrameCallback)에 복사해야
   가림 조각과 무대 영상의 밝기·빛이 한 프레임도 어긋나지 않는다 (rAF에서 그리면 이전 프레임이 복사됨) */
let occVfcId = 0, occVfcEl = null;
function bindOccVideo() {
  const v = $('#sceneVideo');
  if (occVfcEl === v) return;
  if (occVfcEl && occVfcId && occVfcEl.cancelVideoFrameCallback) { try { occVfcEl.cancelVideoFrameCallback(occVfcId); } catch (e) {} }
  occVfcEl = v; occVfcId = 0;
  if (v && v.requestVideoFrameCallback) {
    const cb = function () {
      occVfcId = 0;
      if (occVfcEl !== v) return;
      /* 가시 영역 밖이거나 paused·탭 숨김일 땐 프레임 복사를 즉시 건너뛴다 (rVFC 프레임마다 과한 CPU 방지) */
      if (!document.hidden && !v.paused && !v.ended && v.readyState >= 2 && v.getClientRects().length && occItems.length && occluderMedia() === v) {
        try { drawOccItems(v, performance.now()); } catch (e) {}
      }
      if (occVfcEl === v) occVfcId = v.requestVideoFrameCallback(cb);
    };
    try { occVfcId = v.requestVideoFrameCallback(cb); } catch (e) {}
  }
}
function tickOccluders(now) {
  if (!occItems.length) return;
  const src = occluderMedia(); if (!src) return;
  const live = (src === $('#sceneVideo')) || (src === $('#sceneAnim'));
  if (src === occVfcEl && src.requestVideoFrameCallback) { if (occDirty) drawOccItems(src, now); return; }   /* 영상 프레임 콜백이 동기 복사 */
  if (!occDirty && !live && now - occLastDraw < 350) return;   /* 정지 배경·웹P: 바뀔 때마다 / 매 프레임 */
  drawOccItems(src, now);
}
/* ---------- 시작 화면(타이틀) ---------- */
function renderTitleScreen() {
  if (!titleScreen) return;
  const on = G.phase === 'title';
  if (titleScreen.hidden === on) titleScreen.hidden = !on;
  if (!on) return;
  if (btnResume) btnResume.hidden = !G.hasSave;
  if (tsResumeNote) { tsResumeNote.hidden = !G.hasSave; tsResumeNote.textContent = G.hasSave ? ('저장된 여정 · ' + resumeLabel().replace(/^이어하기 · /, '')) : ''; }
  if (tsIfCount) tsIfCount.textContent = IFSTORE_TOTAL ? (IFSTORE_TOTAL + '갈래') : (ifCount() + '/' + IF_ORDER.length);
  if (btnIfStore) btnIfStore.setAttribute('aria-label', 'IF 저장소 · 창세기 1~50장 ' + IFSTORE_TOTAL + '갈래 탐색');
}
function startFromTitle() {
  if (G.phase !== 'title') return;
  closeMenu(); closePinCard(); closeNpcCard(); hideDivine();
  sndUnlock();
  proUnlockVideo();                     /* 첫 사용자 탭 제스처: 단일 <video> 재생 준비 */
  proSubReset();
  G.phase = 'prologue'; G.proBeat = 0; G._proFx = -1; G.tab = 'story';
  resetOpeningStage();                  /* hotfix1: 오프닝 흑암 위로 에덴 장면(나무)이 남지 않게 초기화 */
  renderAll(); proBeatFx();
  proUnlockVideo();                     /* 1편 로드 직후 같은 제스처 안에서 재생 시작 */
  if (G.prefs.sound) syncBgm();
}
/* ---------- 접힌 패널: 현재 목표 1줄 칩 + 맵 위 금빛 목표 링 ---------- */
function activeQuestTarget() {
  const view = curView(); const items = questItems();
  for (let i = 0; i < items.length; i++) {
    const q = items[i]; if (q.done) continue;
    if (q.kind === 'help' && npcState[q.i]) return { q: q, npc: npcState[q.i] };
    if (q.kind === 'pins') { const hs = view.hotspots || []; for (let k = 0; k < hs.length; k++) if (!G.found[view.id + ':' + k]) return { q: q, x: hs[k].x, y: hs[k].y }; }
    if (q.kind === 'harv') { const hs = view.harvest || []; for (let k = 0; k < hs.length; k++) if (!G.harv[view.id + ':' + k]) return { q: q, x: hs[k].x, y: hs[k].y }; }
  }
  return null;
}
function questPillOn() { return !edenQuiet() && !!G.collapsed && ['intro', 'scene', 'result', 'crisis', 'explore'].includes(G.phase) && actorVisible(); }
function renderQuestPill() {
  if (!questPill) return;
  const on = questPillOn();
  const obj = on ? currentObjective() : '';
  const tg = (on && !obj) ? activeQuestTarget() : null;
  const txt = obj || (tg ? (tg.q.title + (tg.q.sub ? ' · ' + tg.q.sub : '')) : '');
  const wantHidden = !txt;
  if (questPill.hidden !== wantHidden) questPill.hidden = wantHidden;
  if (txt) questPillText.textContent = txt;
}
function tickQuestHalo(t) {
  if (!questHalo) return;
  const tg = (questPillOn() && !anyModalOpen()) ? activeQuestTarget() : null;
  if (!tg) { if (!questHalo.hidden) questHalo.hidden = true; return; }
  if (questHalo.hidden) questHalo.hidden = false;
  let x = tg.x, y = tg.y;
  if (tg.npc) { x = tg.npc.x + (tg.npc.ox || 0); y = tg.npc.y + (tg.npc.oy || 0) - 6.4; }
  questHalo.style.left = x.toFixed(2) + '%'; questHalo.style.top = y.toFixed(2) + '%';
}

/* ============================================================
   ↻ 가로 화면 — force-rotate the whole shell 90° (portrait-locked Android WebView)
   ============================================================ */
function syncRotate() {
  const portraitVp = window.innerHeight > window.innerWidth;
  const rot = !!G.prefs.landscape && portraitVp;
  const want = rot ? '1' : '0';
  if ((app.dataset.rotate || '0') !== want) { app.dataset.rotate = want; document.documentElement.dataset.rotate = want; cam.init = false; }
  const br = $('#btnRotate');
  if (br) {
    br.hidden = !(portraitVp || rot);
    br.setAttribute('aria-pressed', rot ? 'true' : 'false');
    br.setAttribute('aria-label', rot ? '세로 화면으로 돌아가기' : '가로 화면으로 회전');
    br.title = rot ? '↻ 세로로' : '↻ 가로 화면';
    const l = br.querySelector('.rot-lbl'); if (l) l.textContent = rot ? '세로로' : '가로 화면';
  }
  const mi = $('#miRotate');
  if (mi) {
    mi.hidden = !(portraitVp || rot);
    mi.setAttribute('aria-pressed', rot ? 'true' : 'false');
    const t = $('#miRotateTxt'); if (t) t.textContent = rot ? '↻ 세로로 돌아가기' : '↻ 가로 화면';
    const ml = $('#miRotateLbl'); if (ml) ml.textContent = rot ? '세로 고정으로 복귀' : '90° 회전 · 세로 고정 화면용';
  }
  layout();
}
function toggleRotate() {
  const portraitVp = window.innerHeight > window.innerWidth;
  if (rotOn()) G.prefs.landscape = false;
  else {
    if (!portraitVp) { toast('이미 가로 화면이에요'); return; }
    G.prefs.landscape = true;
  }
  savePrefs(); syncRotate(); sfx('page');
  toast(G.prefs.landscape && portraitVp ? '↻ 가로 화면 전환 · 다시 누르면 세로로 돌아갑니다' : '세로 화면으로 돌아왔어요');
}

/* ============================================================
   IF modal & menu
   ============================================================ */
function openIf(id) {
  const b = IFS[id]; if (!b) return;
  ifStoreOpen = false;
  if (!G.ifs.includes(id)) { G.ifs.push(id); saveAll(); updateBadges(); }
  ifModal.innerHTML = '<div class="if-sheet"><div class="if-head"><span class="if-kicker">만약의 선택 · IF (' + ifCount() + '/' + IF_ORDER.length + ')</span>' +
    '<button class="if-x" type="button" data-if-close aria-label="닫기">×</button></div>' +
    '<h3 class="if-q">만약, ' + esc(b.q) + '</h3>' +
    '<p class="if-story">' + esc(b.story) + '</p>' +
    '<div class="if-compare"><div class="if-compare-head">📖 실제 성경과 이렇게 달랐어요</div><p>' + esc(b.compare) + '</p>' +
    (b.verse ? verseBlock(b.verse) : '') + '</div>' +
    '<button class="btn-primary" type="button" data-if-close id="ifContinue">실제 성경 이야기로 계속 걷기 →</button></div>';
  ifModal.hidden = false; ifModal.scrollTop = 0; sfx('bell');
  if (G.phase === 'scene' || G.phase === 'result') playActorAction('hop', '이런 길도 있었구나…');
}
function openIfBook() {
  ifStoreOpen = false;
  const found = ifCount(), total = IF_ORDER.length;
  let h = '<div class="if-sheet"><div class="if-head"><span class="if-kicker">IF 저장소</span><button class="if-x" type="button" data-if-close aria-label="닫기">×</button></div>' +
    '<h3 class="if-title">이런 선택을 했을 때 마주한 결말</h3>' +
    '<p class="if-count">발견한 갈래 <b>' + found + ' / ' + total + '</b> · 저장된 기록에서 불러왔어요. 만나지 못한 갈래는 이 장의 ✦ IF 선택지에서 열립니다.</p>';
  const groups = [];
  VIEWS.forEach(function (v) { const ids = IF_ORDER.filter(id => IFS[id] && IFS[id].ch === v.id && !IFS[id]._shown); if (ids.length) { ids.forEach(id => { IFS[id]._shown = 1; }); groups.push({ num: v.num, name: v.name, ids: ids }); } });
  const rest = IF_ORDER.filter(id => IFS[id] && !IFS[id]._shown);
  if (rest.length) groups.push({ num: '기타', name: '', ids: rest });
  IF_ORDER.forEach(id => { if (IFS[id]) delete IFS[id]._shown; });
  groups.forEach(function (g) {
    const gotN = g.ids.filter(id => G.ifs.includes(id)).length;
    h += '<div class="if-group"><div class="if-group-head"><span>' + esc(g.num) + (g.name ? ' · ' + esc(g.name) : '') + '</span><small>' + gotN + ' / ' + g.ids.length + '</small></div>';
    g.ids.forEach(function (id) {
      const b = IFS[id], got = G.ifs.includes(id);
      if (got) {
        h += '<article class="if-card got">' +
          '<div class="if-q">만약, ' + esc(b.q) + '</div>' +
          '<p class="if-story">' + esc(b.story || '') + '</p>' +
          '<div class="if-compare"><div class="if-compare-head">실제 성경은 이렇게 흘렀습니다</div><p>' + esc(b.compare || '') + '</p>' +
          (b.verse ? verseBlock(b.verse) : '') + '</div></article>';
      } else {
        h += '<div class="if-card locked"><span class="if-lock" aria-hidden="true">?</span>' +
          '<span class="if-lock-body"><b>아직 만나지 못한 갈래</b><span>' + esc(g.num) + (g.name ? ' · ' + esc(g.name) : '') + '에 숨어 있는 ✦ IF 선택지를 골라 보세요.</span></span></div>';
      }
    });
    h += '</div>';
  });
  h += '<button class="btn-primary" type="button" data-if-close>닫기</button></div>';
  ifModal.innerHTML = h; ifModal.hidden = false; ifModal.scrollTop = 0;
}
let ifStoreOpen = false, ifStoreCh = 1;
function statHintHTML(sh) {
  if (!sh) return '';
  const arrow = { '증가': '▲', '감소': '▼', '유지': '−' };
  const cls = { '증가': 'up', '감소': 'down', '유지': 'zero' };
  let out = '<div class="ifs-stats"><span class="ifs-stats-k">이 선택이 남기는 변화</span>';
  ['생명', '식량'].forEach(function (k) {
    if (sh[k] == null) return;
    out += '<span class="ifs-stat ' + (cls[sh[k]] || 'zero') + '"><b>' + esc(k) + '</b>' + (arrow[sh[k]] || '') + ' ' + esc(sh[k]) + '</span>';
  });
  return out + '</div>';
}
function renderIfStore() {
  const chs = IFSTORE_CH; if (!chs.length) { ifModal.innerHTML = '<div class="if-sheet"><div class="if-head"><span class="if-kicker">IF 저장소</span><button class="if-x" type="button" data-if-close aria-label="닫기">×</button></div><p class="if-count">IF 저장소 데이터를 불러오지 못했어요.</p></div>'; ifModal.hidden = false; return; }
  ifStoreCh = clamp(ifStoreCh, chs[0].chapter, chs[chs.length - 1].chapter);
  const cur = chs.find(function (c) { return c.chapter === ifStoreCh; }) || chs[0];
  const first = chs[0].chapter, last = chs[chs.length - 1].chapter;
  let h = '<div class="if-sheet ifs-sheet"><div class="if-head"><span class="if-kicker">IF 저장소 · 창세기 1~50장</span><button class="if-x" type="button" data-if-close aria-label="닫기">×</button></div>' +
    '<h3 class="if-title">' + esc(IFSTORE.title || '내가 이런 상황이면 나는 어땠을까?') + '</h3>' +
    '<p class="if-count">장별 선택지와 IF <b>' + IFSTORE_TOTAL + '갈래</b> · ' + chs.length + '개 장 — 실제 성경 본문과 만약의 결말을 나란히 비교해 보세요.</p>' +
    (IFSTORE.notes && IFSTORE.notes.length ? '<p class="ifs-note">' + esc(IFSTORE.notes[0]) + '</p>' : '') +
    '<div class="ifs-nav" role="tablist" aria-label="창세기 장 선택">' +
    '<button class="ifs-step" type="button" data-ifnav="-1" aria-label="이전 장"' + (ifStoreCh <= first ? ' disabled' : '') + '>‹</button>' +
    '<div class="ifs-chips">' + chs.map(function (c) { return '<button class="ifs-chip" type="button" role="tab" data-ifch="' + c.chapter + '" aria-selected="' + (c.chapter === ifStoreCh ? 'true' : 'false') + '">' + c.chapter + '장</button>'; }).join('') + '</div>' +
    '<button class="ifs-step" type="button" data-ifnav="1" aria-label="다음 장"' + (ifStoreCh >= last ? ' disabled' : '') + '>›</button></div>' +
    '<div class="ifs-chap-head"><span class="ifs-chap-num">창세기 ' + cur.chapter + '장</span><span class="ifs-ref">' + esc(cur.reference) + '</span></div>' +
    '<div class="ifs-bible"><div class="ifs-col-head">📖 실제 성경 본문</div><p>' + esc(cur.bible_choice) + '</p></div>' +
    '<div class="ifs-cards">';
  (cur.if_choices || []).forEach(function (it, k) {
    h += '<article class="ifs-card" data-ifid="' + esc(it.id) + '">' +
      '<div class="ifs-tag">만약 ' + (k + 1) + ' · ' + esc(it.id) + '</div>' +
      '<div class="ifs-q">' + esc(it.question) + '</div>' +
      '<button class="btn-ghost ifs-stage-btn" type="button" data-ifstage-show="' + esc(it.id) + '" data-if-ch="' + cur.chapter + '">🎭 무대로 보기</button>' +
      '<div class="ifs-out"><div class="ifs-col-head">✨ 만약의 결말</div><p>' + esc(it.outcome).replace(/\n/g, '<br>') + '</p></div>' +
      statHintHTML(it.stat_hint) +
      '<div class="ifs-compare-box"><div class="ifs-col-head">⚖ 실제 성경은 이렇게 흘렀습니다</div><p>' + esc(it.bible_contrast).replace(/\n/g, '<br>') + '</p></div></article>';
  });
  h += '</div>';
  h += '<div class="ifs-foot"><button class="btn-ghost ifs-prev" type="button" data-ifnav="-1"' + (ifStoreCh <= first ? ' disabled' : '') + '>‹ ' + (ifStoreCh - 1) + '장</button>' +
    '<button class="btn-primary ifs-next" type="button" data-ifnav="1"' + (ifStoreCh >= last ? ' disabled' : '') + '>' + (ifStoreCh + 1) + '장 ›</button></div>' +
    '<button class="btn-primary" type="button" data-if-close>닫기</button></div>';
  ifModal.innerHTML = h; ifModal.hidden = false; ifModal.scrollTop = 0; ifStoreOpen = true;
  try {
    const act = ifModal.querySelector('.ifs-chip[aria-selected="true"]'), wrap = ifModal.querySelector('.ifs-chips');
    if (act && wrap) {
      const aw = wrap.getBoundingClientRect(), ac2 = act.getBoundingClientRect();
      if (ac2.left < aw.left || ac2.right > aw.right) wrap.scrollLeft += (ac2.left - aw.left) - (aw.width - ac2.width) / 2;
    }
  } catch (e) {}
}
function openIfStore(chapter) {
  ifStoreOpen = true;
  if (chapter) ifStoreCh = chapter | 0;
  else if (G.phase === 'scene' || G.phase === 'result' || G.phase === 'crisis' || G.phase === 'explore') ifStoreCh = (G.ch | 0) + 1;
  else if (G.phase === 'checkpoint') ifStoreCh = CHAPTERS.length;
  renderIfStore(); sfx('bell');
}
function closeIf() { ifModal.hidden = true; ifModal.innerHTML = ''; ifStoreOpen = false; }

/* ============================================================
   IF(만약의 장면) 무대 시각 연출 — 카드 대신 무대 전체의 분위기·조명·자막·버튼
   (성경 장절·비교 문구는 무대에 절대 띄우지 않는다 — 비교는 IF 저장소 안에서만)
   ============================================================ */
const IF_MOOD_OVERRIDE = { eden_no_fruit: 'grace' };
const IF_STAGE_TEXT = {
  eden_no_fruit: '두 사람이 손을 잡고 돌아서자, 숲을 감싸던 낯선 속삭임이 잦아들었습니다. 닫히지 않은 동산의 문 너머로 아침 햇살이 길게 이어졌습니다.'
};
const IF_END_LABELS = { eden_no_fruit: '— 에덴의 평안한 이야기 끝 —' };
/* 실제 성경과 어긋나는 충실한 IF — 결과를 보여 준 뒤 이 한 줄을 거쳐 선택지로 돌아간다(다음 장면으로 넘어가지 않음) */
const IF_RETURN_NOTE = { eden_refuse_snake: '성경의 이야기에서는 열매를 먹었습니다' };
const IF_GRACE_WORDS = ['평안','감사','용서','화해','나란히','따뜻','회복','사랑','함께','웃','축복','평화','쉼','안식','기쁨','손을 잡','길게 이어'];
const IF_WARN_WORDS = ['경고','어긋','심판','멸망','죽','슬픔','외로','두려','어둠','교만','후회','눈물','상처','저주','무너','홍수','잃','그치지','불에','벼랑'];
let ifStageState = null, ifStageEndT = 0;
function ifMoodFor(id, text) {
  if (IF_MOOD_OVERRIDE[id]) return IF_MOOD_OVERRIDE[id];
  const s = String(text || ''); let g = 0, w = 0;
  IF_GRACE_WORDS.forEach(function (k) { if (s.indexOf(k) >= 0) g++; });
  IF_WARN_WORDS.forEach(function (k) { if (s.indexOf(k) >= 0) w++; });
  if (g > w) return 'grace';
  if (w > g) return 'warn';
  return 'wonder';
}
function openIfStage(o) {
  const st = $('#ifStage'), sw = $('#stageWrap'); if (!st || !sw) return;
  clearTimeout(ifStageEndT);
  closeIfMemory();
  ifPilot = null;
  let mood = o.mood || 'wonder';
  const pilotBranch = o.pilot ? ifPilotBranch(o.pilot.sceneId, o.pilot.branchId) : null;
  if (o.pilot && pilotBranch) mood = ifPilotMood(pilotBranch);
  sw.setAttribute('data-if-mood', mood);
  const q = $('#ifStageQ'), body = $('#ifStageStory'), end = $('#ifStageEnd'), acts = $('#ifStageActions');
  if (q) q.textContent = o.q || '';
  if (body) { body.textContent = o.text || ''; body.hidden = false; }
  const note = o.returnNote || '';
  if (end) { end.hidden = !(o.endLabel || note); end.textContent = o.endLabel || note || ''; }
  const imagRow0 = $('#ifStageImag'), followEl0 = $('#ifStageFollow'), reactEl0 = $('#ifStageReact'), outLabel0 = $('#ifStageOutcomeLabel');
  if (imagRow0) imagRow0.hidden = !(o.pilot && pilotBranch);
  if (followEl0) { followEl0.hidden = true; const fb = $('#ifStageFollowBtns'); if (fb) fb.innerHTML = ''; }
  if (reactEl0) reactEl0.hidden = true;
  if (outLabel0) { outLabel0.hidden = false; outLabel0.textContent = '만약의 결과'; }
  const btns = [];
  const memPoint = !!(o.source === 'choice' && MEMORY_POINTS[o.id]);
  const lastScene = G.phase === 'scene' && G.scene === curChapter().scenes.length - 1;
  if (o.pilot && pilotBranch) {
    /* IF 확장 파일럿(gen-01~gen-04 · 0-5-2): 결과 → 2단 후속 선택 → 반응 → 내 생각 남기기 · 다른 길 보기 · 성경 이야기 이어가기 */
    ifPilot = { sceneId: o.pilot.sceneId, branchId: o.pilot.branchId, fromIfId: o.pilot.fromIfId || o.id || '', source: o.source || 'store', chapter: o.chapter || 0, step: '', followupId: '' };
    ifStageState = o;
    renderIfPilotStep('outcome');
  } else if (o.source === 'choice') {
    if (o.endLabel && memPoint) {
      /* 독립 결말 IF(에덴의 평안한 이야기) — 타이틀로 + 선택적 마음 남기기 */
      btns.push('<button class="clay-btn clay-gold" type="button" data-ifstage="title">타이틀로</button>');
      btns.push('<button class="clay-btn clay-sage ifs-memory-open" type="button" data-ifstage="memory"><span aria-hidden="true">🌙</span> 마음 남기기 <small>(선택)</small></button>');
      btns.push('<button class="ifs-back-link" type="button" data-ifstage="back">← 갈림길로 돌아가기</button>');
    } else if (o.endLabel) {
      btns.push('<button class="clay-btn clay-sage" type="button" data-ifstage="back">갈림길로 돌아가기</button>');
      btns.push('<button class="clay-btn clay-gold" type="button" data-ifstage="title">타이틀로</button>');
    } else if (note) {
      /* 0-5-2 — 충실한 선택의 IF 결과를 본 뒤에는 선택지(갈림길)로만 돌아간다 */
      btns.push('<button class="clay-btn clay-sage" type="button" data-ifstage="back">← 갈림길로 돌아가기</button>');
    } else if (lastScene) {
      btns.push('<button class="clay-btn clay-gold" type="button" data-ifstage="next">갈림길로 돌아가기</button>');
      if (memPoint) btns.push('<button class="clay-btn clay-sage ifs-memory-open" type="button" data-ifstage="memory"><span aria-hidden="true">🌙</span> 마음 남기기 <small>(선택)</small></button>');
    } else if (memPoint) {
      /* 큰 전환점 IF — 조용한 두 갈래: 그대로 계속 걷기(기본) / 마음 남기기(선택) + 작은 돌아가기 */
      btns.push('<button class="clay-btn clay-gold ifs-walk" type="button" data-ifstage="next">그대로 계속 걷기</button>');
      btns.push('<button class="clay-btn clay-sage ifs-memory-open" type="button" data-ifstage="memory"><span aria-hidden="true">🌙</span> 마음 남기기 <small>(선택)</small></button>');
      btns.push('<button class="ifs-back-link" type="button" data-ifstage="back">← 갈림길로 돌아가기</button>');
    } else {
      btns.push('<button class="clay-btn clay-sage" type="button" data-ifstage="back">갈림길로 돌아가기</button>');
      btns.push('<button class="clay-btn clay-gold" type="button" data-ifstage="next">이대로 계속 걷기</button>');
    }
  } else if (!o.pilot) {
    btns.push('<button class="clay-btn clay-gold" type="button" data-ifstage="store">IF 저장소로 돌아가기</button>');
  }
  if (acts && !(o.pilot && pilotBranch)) acts.innerHTML = btns.join('');
  ifStageState = o;
  /* IF 무대 연출을 온전히 보도록 중앙 카드는 잠시 내린다 */
  if (G.cardOpen) { G.cardOpen = false; syncCardChrome(); }
  setTone('');                            /* IF 무대에서는 전용 분위기(data-if-mood)만 */
  /* IF 무대 위에 남는 목표·독백·연출 배너·목표 배지가 IF 자막과 겹치지 않게 잠시 내린다 */
  if (monologueEl) { monologueEl.hidden = true; monologueEl.classList.remove('on'); }
  if (objBannerEl) { objBannerEl.hidden = true; objBannerEl.classList.remove('on'); }
  if (actionCueEl) { actionCueEl.hidden = true; actionCueEl.classList.remove('on'); }
  if (!(o.pilot && pilotBranch) && o.source === 'store') st.style.background = ifChapterBackdrop(o.chapter || 1);
  app.dataset.ifstage = '1';
  st.hidden = false; st.classList.remove('ending'); void st.offsetWidth; st.classList.add('open');
  st.setAttribute('aria-hidden', 'false');
  placeIfBadge(); requestAnimationFrame(placeIfBadge);
  /* 연출 큐 v2: IF 선택 — camera_beats.if(경계 clamp) · actor_beats.if(방향·안전영역 한 걸음; 기둥·문 제약 우선) */
  const stDir = stageDirNow();
  if (stDir && G.phase === 'scene') {
    const cb = stDir.camera_beats && stDir.camera_beats.if;
    if (cb) { const c = stageCamBeat(cb); setStageFocus(c.x, c.y, c.zoom, c.ms + 1200, 'dir-if'); stageRecordBeat('camera', { key: 'if', x: c.x, y: c.y, zoom: c.zoom, why: 'if-stage' }); }
    const ab = stDir.actor_beats && stDir.actor_beats.if;
    if (ab && actorVisible() && !proReduce()) {
      const f = ab.face === 'left' ? -1 : ab.face === 'right' ? 1 : null;
      if (f && actor.face !== f) turnFace(actor, actorEl, f);
      if (ab.step_pct && (ab.step_pct.dx || ab.step_pct.dy)) {
        const sx = clamp(actor.x + clamp(ab.step_pct.dx || 0, -3, 3), SDIR_ACTOR_SAFE.x_min, SDIR_ACTOR_SAFE.x_max);
        const sy = clamp(actor.y + clamp(ab.step_pct.dy || 0, -3, 3), SDIR_ACTOR_SAFE.y_min, SDIR_ACTOR_SAFE.y_max);
        const want = nearestOnWalk(curView().id, sx, sy);
        if (want.x >= SDIR_ACTOR_SAFE.x_min - 0.01 && want.x <= SDIR_ACTOR_SAFE.x_max + 0.01 && want.y >= SDIR_ACTOR_SAFE.y_min - 0.01 && want.y <= SDIR_ACTOR_SAFE.y_max + 0.01) {
          const dcl = doorClamp(curView().id, want.x, want.y), tcl = trunkClamp(curView().id, want.x, want.y);
          if (!dcl.hit && !tcl.hit && Math.hypot(want.x - actor.x, want.y - actor.y) > 0.35) actorWalkTo(want.x, want.y);
        }
      }
      stageRecordBeat('actor', { key: 'if', face: ab.face, step: ab.step_pct || null, bubble: ab.bubble || '' });
    }
  }
  /* 캐릭터 반응: 긍정=기쁨/기도, 경고=숙임, 호기심=반짝 */
  if (actorVisible()) {
    if (mood === 'grace') playActorAction('cheer', '이런 길도 있었구나!', 1600);
    else if (mood === 'warn') playActorAction('pray', null, 1900);
    else playActorAction('hop', null, 1300);
  }
  if (mood === 'warn') ifStageEndT = setTimeout(function () { if (ifStageState) { const s2 = $('#ifStage'); if (s2) s2.classList.add('ending'); } }, 2600);
}
function ifStageClose() {
  document.getElementById("ifStage").style.removeProperty("background");
  const st = $('#ifStage'); if (!st) return;
  clearTimeout(ifStageEndT);
  closeIfMemory();
  st.hidden = true; st.classList.remove('open', 'ending', 'composing'); st.setAttribute('aria-hidden', 'true');
  if (st.dataset.pilotStep) delete st.dataset.pilotStep;
  const sw = $('#stageWrap'); if (sw) sw.removeAttribute('data-if-mood');
  ifStageState = null; ifPilot = null;
  resetIfPilotUI();
  delete app.dataset.ifstage;
  setTone(toneForState());
  syncKfStage();                  /* 5단계-C: IF 무대를 닫으면 키프레임 무대를 현재 화면 상태에 맞게 되돌린다(타이틀이면 완전히 지움) */
}
function openIfBranchStage(id) {
  const b = IFS[id]; if (!b) return;
  if (voice.key && voice.key.indexOf('key_') === 0) voiceStop('if-open');
  if (G.cardOpen) { G.cardOpen = false; syncCardChrome(); } else updateKeyDubUI();
  if (!G.ifs.includes(id)) { G.ifs.push(id); saveAll(); updateBadges(); }
  const text = IF_STAGE_TEXT[id] || b.story || '';
  const map = (IFPILOT.choiceMap || {})[id];
  if (map && ifPilotBranch(map.sceneId, map.branchId)) {
    /* 0-5-2 (eden_refuse_snake) — IF 확장 파일럿 2단 후속 선택 무대 */
    openIfStage({ id: id, q: '만약, ' + (b.q || ''), text: '', mood: ifMoodFor(id, (b.q || '') + ' ' + text), source: 'choice', endLabel: '', returnNote: IF_RETURN_NOTE[id] || '', pilot: { sceneId: map.sceneId, branchId: map.branchId, fromIfId: id } });
  } else {
    openIfStage({ id: id, q: '만약, ' + (b.q || ''), text: text, mood: ifMoodFor(id, (b.q || '') + ' ' + text), source: 'choice', endLabel: IF_END_LABELS[id] || '', returnNote: IF_RETURN_NOTE[id] || '' });
  }
  sfx('bell');
}
function ifStageNext(o) {
  if (!o) return;
  ifStageClose();
  const ch = curChapter();
  if (G.phase === 'scene' && G.scene < ch.scenes.length - 1) {
    G.picks++;
    if (o.id && !G.journal.some(function (j) { return j.kind === 'if' && j.ifId === o.id; })) { G.journal.push({ kind: 'if', ch: ch.id, scene: G.scene, title: '만약의 장면', choice: o.q || '', result: o.text || '', verse: '' }); }
    warmTransition(function () { G.scene++; G.pending = null; G.pendingDelta = null; G.phase = 'scene'; G.tab = 'story'; closeNpcCard(); saveAll(); renderAll(); sceneCues(); scheduleDockLayout(); });
  } else if (G.phase === 'scene') {
    /* 장의 마지막 장면에 있는 IF(예: 9-3 요셉, 10-3 고센)나 독립 결말 IF — IF 무대를 닫고 갈림길로 돌아가 실제 선택을 이어 가게 한다 (마음을 남겼다면 여운 배너) */
    G.cardOpen = true; _cardKey = ''; renderAll(); applySceneFocus(); scheduleDockLayout();
    if (G.afterglow) { const ag = G.afterglow; G.afterglow = null; setTimeout(function () { if (G.phase === 'scene') showAfterglow(ag); }, proReduce() ? 80 : 900); }
  }
}
function onIfStageBtn(act) {
  const o = ifStageState; if (!o) return;
  if (act === 'back') { ifStageClose(); if (G.phase === 'scene') { G.cardOpen = true; _cardKey = ''; renderAll(); applySceneFocus(); scheduleDockLayout(); } return; }
  if (act === 'next') { ifStageNext(o); return; }
  if (act === 'memory') { openIfMemory(); return; }
  if (act === 'title') { ifStageClose(); closeMenu(); G.phase = 'title'; G.tab = 'story'; G.cardOpen = false; _cardKey = ''; renderAll(); return; }
  if (act === 'store') { const chNo = o.chapter || 1; ifStageClose(); openIfStore(chNo); return; }
}
/* ============================================================
   IF 확장 파일럿 무대 (gen-01~gen-04 · 0-5-2)
   결과(+상상 이야기 배지) → 2단 후속 선택 → 반응 → 내 생각 남기기 · 다른 길 보기 · 성경 이야기 이어가기
   ============================================================ */
let ifPilot = null;
function ifPilotScene(id) { return IFPILOT_SCENES[id] || null; }
function ifPilotBranch(sceneId, branchId) { const sc = ifPilotScene(sceneId); if (!sc) return null; return (sc.branches || []).find(function (b) { return b.id === branchId; }) || null; }
function ifPilotMood(branch) {
  const m = branch && branch.outcome && branch.outcome.mood;
  if (m === 'warning' || m === 'conflict' || m === 'warn') return 'warn';
  if (m === 'grace') return 'grace';
  return 'wonder';
}
function ifPilotStoreBranch(branchId) {
  for (let i = 0; i < IFPILOT_STAGE_ORDER.length; i++) {
    const sc = ifPilotScene(IFPILOT_STAGE_ORDER[i]); if (!sc) continue;
    const b = (sc.branches || []).find(function (x) { return x.id === branchId; });
    if (b) return { sceneId: sc.id, branchId: b.id };
  }
  return null;
}
function resetIfPilotUI() {
  const imagRow = $('#ifStageImag'); if (imagRow) imagRow.hidden = true;
  const f = $('#ifStageFollow'); if (f) { f.hidden = true; const fb = $('#ifStageFollowBtns'); if (fb) fb.innerHTML = ''; }
  const r = $('#ifStageReact'); if (r) { r.hidden = true; const rk = $('#ifStageReactKicker'), rt = $('#ifStageReactText'); if (rk) rk.textContent = ''; if (rt) rt.textContent = ''; }
  const ol = $('#ifStageOutcomeLabel'); if (ol) { ol.hidden = false; ol.textContent = '만약의 결과'; }
  const st = $('#ifStageStory'); if (st) st.hidden = false;
  const end = $('#ifStageEnd'); if (end) end.hidden = true;
}
function ifPilotSaved(P) {
  if (!P) return false;
  return pjForIf(P.sceneId, P.branchId).some(function (e) { return (e.followupId || '') === (P.followupId || ''); });
}
function ifPilotReaction(f) {
  return f.resultLine || f.portraitBeat || f.reaction || "";
}
function ifPilotRefreshSaved() {
  if (!ifPilot) return;
  if (ifPilot.step === 'reaction') renderIfPilotStep('reaction', ifPilot.followupId);
}
function renderIfPilotStep(step, followupId) {
  const P = ifPilot; if (!P) return;
  const sc = ifPilotScene(P.sceneId), br = ifPilotBranch(P.sceneId, P.branchId); if (!sc || !br) return;
  const stEl = $('#ifStage'); if (stEl) stEl.dataset.pilotStep = step || '';
  const q = $('#ifStageQ'), body = $('#ifStageStory'), end = $('#ifStageEnd'), acts = $('#ifStageActions');
  const imagRow = $('#ifStageImag'), followEl = $('#ifStageFollow'), followBtns = $('#ifStageFollowBtns'), followPrompt = $('#ifStageFollowPrompt');
  const reactEl = $('#ifStageReact'), reactKicker = $('#ifStageReactKicker'), reactText = $('#ifStageReactText'), outLabel = $('#ifStageOutcomeLabel');
  if (imagRow) { const n = imagRow.querySelector('.ifs-imag-badge'), t = imagRow.querySelector('.ifs-imag-note'); if (n) n.textContent = '✦ ' + (IFPILOT.imaginaryBadge || '상상 이야기'); if (t) t.textContent = IFPILOT.imaginaryNote || '성경 본문이 아닌, 만약의 이야기예요'; }
  P.step = step; if (followupId) P.followupId = followupId;
  if (step === 'outcome') {
    P.followupId = '';
    if (imagRow) imagRow.hidden = false;
    if (outLabel) { outLabel.hidden = false; outLabel.textContent = '만약의 결과'; }
    if (q) q.textContent = '만약, ' + (sc.question || '');
    if (body) { body.hidden = false; body.textContent = ((br.outcome && br.outcome.subtitle) || ''); }
    if (reactEl) reactEl.hidden = true;
    if (end) end.hidden = true;
    if (followEl) followEl.hidden = false;
    if (followPrompt) followPrompt.textContent = sc.followupPrompt || IFPILOT.followupPrompt || '그 뒤, 어떻게 하시겠어요?';
    if (followBtns) followBtns.innerHTML = (br.followups || []).map(function (f, i) {
      return '<button class="ifp-follow-btn" type="button" data-ifp="follow" data-id="' + esc(f.id) + '"><b>' + (i + 1) + '</b><span>' + esc(f.label || '') + '</span></button>';
    }).join('');
    const backTxt = P.source === 'choice' ? '← 갈림길로 돌아가기' : '← IF 저장소로 돌아가기';
    if (acts) acts.innerHTML = '<button class="ifs-back-link" type="button" data-ifp="' + (P.source === 'choice' ? 'back' : 'store') + '">' + backTxt + '</button>';
    return;
  }
  if (step === 'reaction') {
    const f = (br.followups || []).find(function (x) { return x.id === P.followupId; }) || (br.followups || [])[0];
    if (!f) return;
    P.followupId = f.id;
    if (imagRow) imagRow.hidden = false;
    if (outLabel) outLabel.hidden = true;
    if (q) q.textContent = br.label;
    if (body) { body.hidden = false; body.textContent = ((br.outcome && br.outcome.subtitle) || ''); }
    if (followEl) followEl.hidden = true;
    if (reactEl) reactEl.hidden = false;
    if (reactKicker) reactKicker.textContent = '내 선택의 결과' + ' · ' + (f.label || '');
    if (reactText) reactText.textContent = ifPilotReaction(f);
    if (end) end.hidden = true;
    const saved = ifPilotSaved(P);
    if (acts) {
      acts.innerHTML =
        '<button class="clay-btn clay-gold ifp-write' + (saved ? ' saved' : '') + '" type="button" data-ifp="write">내 생각 남기기' + (saved ? '<span class="ifp-saved-dot">✓ 기록됨</span>' : '') + '</button>' +
        '<button class="clay-btn clay-sage" type="button" data-ifp="other">다른 길 보기</button>' +
        '<button class="clay-btn clay-clay" type="button" data-ifp="scripture">성경 이야기 이어가기</button>';
    }
    return;
  }
  if (step === 'scripture') {
    const scr = sc.scripture || {};
    if (imagRow) imagRow.hidden = true;
    if (outLabel) outLabel.hidden = true;
    if (q) q.textContent = '📖 ' + (IFPILOT.scriptureKicker || '성경 이야기') + ' · ' + (scr.reference || '');
    if (body) { body.hidden = false; body.textContent = scr.summary || ''; }
    if (followEl) followEl.hidden = true;
    if (reactEl) reactEl.hidden = true;
    const note = (ifStageState && ifStageState.returnNote) || '';
    if (end) { const line = note; end.hidden = !line; end.textContent = line; }
    if (acts) {
      const doneTxt = P.source === 'choice' ? '← 갈림길로 돌아가기' : 'IF 저장소로 돌아가기';
      acts.innerHTML =
        '<button class="clay-btn clay-gold" type="button" data-ifp="finish">' + doneTxt + '</button>' +
        '<button class="ifs-back-link" type="button" data-ifp="review">내 선택의 결과 다시 보기</button>';
    }
    return;
  }
}
/* 5단계-C: IF 저장소에서 연 IF 무대의 장 미리보기 배경 — 창세기 1~50장 장별 클레이 키프레임(chapter_keyframes GEN_XX) */
function ifChapterBackdrop(chNo) {
  return 'center / cover no-repeat url("' + kfChapterUrl(clamp(chNo | 0, 1, 50)) + '")';
}
function openIfPilotStage(sceneId, branchId, opts) {
  const sc = ifPilotScene(sceneId), br = ifPilotBranch(sceneId, branchId); if (!sc || !br) return;
  const o = opts || {};
  if (o.source === 'store') {
    $('#ifStage').style.background = ifChapterBackdrop(sc.chapter);
  }
  openIfStage({ id: br.id, q: '만약, ' + (sc.question || ''), text: ((br.outcome && br.outcome.subtitle) || ''), mood: ifPilotMood(br), source: o.source || 'store', chapter: o.chapter || sc.chapter || 0, endLabel: '', returnNote: '', pilot: { sceneId: sceneId, branchId: branchId, fromIfId: br.id } });
}
function openPjFromIfPilot() {
  const P = ifPilot, o = ifStageState; if (!P) return;
  const sc = ifPilotScene(P.sceneId), br = ifPilotBranch(P.sceneId, P.branchId); if (!sc || !br) return;
  const f = (br.followups || []).find(function (x) { return x.id === P.followupId; }) || null;
  const key = [P.sceneId, P.branchId, P.followupId || 'x'].join('|');
  const existing = pjFind(key);
  pjOpenModal({
    mode: existing ? 'edit' : 'new', key: key,
    chapter: sc.chapter | 0, chapterLabel: '창세기 ' + (sc.chapter | 0) + '장',
    sceneId: P.sceneId, sceneTitle: sc.title || '',
    ifId: P.branchId, label: br.label || '',
    followupId: P.followupId || '', followupLabel: f ? f.label : '',
    prompt: (sc.reflection && sc.reflection.prompt) || IFPILOT.journalPrompt || '그때 무엇이 가장 마음에 걸렸을까?',
    returnTo: 'ifstage'
  });
}
function onIfPilotAction(act, data) {
  const P = ifPilot, o = ifStageState; if (!P || !o) return;
  if (act === 'review') { renderIfPilotStep('reaction', P.followupId); return; }
  if (act === 'follow') { renderIfPilotStep('reaction', data && data.id); sfx('pluck'); return; }
  if (act === 'other') {
    if (P.source === 'choice') {
      ifStageClose();
      if (G.phase === 'scene') { G.cardOpen = true; _cardKey = ''; renderAll(); applySceneFocus(); scheduleDockLayout(); }
      return;
    }
    renderIfPilotStep('outcome'); sfx('page'); return;
  }
  if (act === 'write') { openPjFromIfPilot(); return; }
  if (act === 'scripture') { renderIfPilotStep('scripture'); sfx('page'); return; }
  if (act === 'finish') {
    if (P.source === 'choice') {
      const ch = curChapter(); const ifId = P.fromIfId || P.branchId;
      if (ifId && !G.journal.some(function (j) { return j.kind === 'if' && j.ifId === ifId; })) { G.journal.push({ kind: 'if', ch: ch ? ch.id : '', scene: G.scene, title: '만약의 장면', choice: o.q || '', result: ifPilotBranch(P.sceneId, P.branchId).outcome.subtitle + ' ' + (ifPilotBranch(P.sceneId, P.branchId).followups.find(f => f.id === P.followupId)?.resultLine || ''), verse: '' }); saveAll(); updateBadges(); }
      ifStageClose();
      if (G.phase === 'scene') { G.cardOpen = true; _cardKey = ''; renderAll(); applySceneFocus(); scheduleDockLayout(); }
      return;
    }
    const chNo = o.chapter || ifStoreCh || 1; ifStageClose(); openIfStore(chNo); return;
  }
  if (act === 'back') { onIfStageBtn('back'); return; }
  if (act === 'store') { onIfStageBtn('store'); return; }
}
/* IF 배지(#ifStage .ifs-badge)를 상단 좌측 칩(#hud) · 우측 아이콘(#hudBtns)과 겹치지 않는 자리에 놓는다 (360·390·844·1024·1280 모두 0px 겹침) */
function placeIfBadge() {
  const st = $('#ifStage'); if (!st || st.hidden) return;
  const badge = st.querySelector('.ifs-badge'); if (!badge) return;
  badge.style.left = ''; badge.style.top = ''; badge.style.transform = '';
  const sw = localRect(stageWrap);
  const br = localRect(badge);
  if (!br.width || !br.height) return;
  const gap = 4;
  const obs = [];
  const add = function (el) { if (!el || !el.getClientRects || !el.getClientRects().length) return; const r = localRect(el); if (r.width > 0 && r.height > 0) obs.push(r); };
  $$('#hud .chap-badge, #hud .step-pill, #hud .stat, #hudBtns .icon-btn').forEach(add);
  const hit = function (r) { return obs.some(function (o) { return Math.min(r.right, o.right) - Math.max(r.left, o.left) > -gap && Math.min(r.bottom, o.bottom) - Math.max(r.top, o.top) > -gap; }); };
  const w = br.width, h = br.height;
  const cx = sw.left + (sw.width - w) / 2;
  let y = sw.top + 14;
  let r = { left: cx, right: cx + w, top: y, bottom: y + h };
  if (!hit(r)) return;                      /* 기본: 상단 가운데 (CSS 기본값) */
  /* 상단 칩·버튼 줄 바로 아래, 가운데 정렬 */
  let bottomMax = sw.top + 6;
  obs.forEach(function (o) { if (o.top < sw.top + 96) bottomMax = Math.max(bottomMax, o.bottom); });
  y = bottomMax + 8;
  r = { left: cx, right: cx + w, top: y, bottom: y + h };
  let guard = 0;
  while (hit(r) && guard++ < 14) { y += 8; r = { left: cx, right: cx + w, top: y, bottom: y + h }; }
  badge.style.left = Math.round(cx - sw.left) + 'px';
  badge.style.top = Math.round(y - sw.top) + 'px';
  badge.style.transform = 'none';
}
/* ---------- 핵심 순간 3초의 고요한 쉼표 + 장 끝 이어지는 약속 한 줄 ---------- */
const QP_LINES = {
  '0-3': '혼자라고 느낀 자리에도 빛은 머물러 있습니다.',
  '5-7': '메마른 광야에도, 지켜보는 눈은 머물러 있습니다.',
  '8-0': '홀로 남은 밤에도, 빛은 함께 씨름하고 있습니다.'
};
let qpT = 0;
function showQuietPause(text) {
  const qp = $('#quietPause'), ln = $('#quietPauseLine'); if (!qp || !ln) return;
  /* 고요한 쉼표 동안에는 중앙 카드를 잠시 내려 무대의 빛줄기와 한 줄을 온전히 보여 준다 */
  const reopen = !!G.cardOpen;
  if (reopen) { G.cardOpen = false; syncCardChrome(); }
  ln.textContent = text || ''; qp.hidden = false; qp.classList.remove('on'); void qp.offsetWidth; qp.classList.add('on');
  syncKfPause();
  if (G.prefs.sound) sndDuck(true, 2600);
  clearTimeout(qpT); qpT = setTimeout(function () {
    qp.classList.remove('on');
    syncKfPause();
    setTimeout(function () {
      if (!qp.classList.contains('on')) qp.hidden = true;
      if (reopen && G.phase === 'scene' && !G.cardOpen && !anyModalOpen()) { G.cardOpen = true; syncCardChrome(); renderPanel(true); layout(); }
    }, 900);
  }, 3000);
}
const PROMISE_LINES = {
  ark: '물이 덮은 땅 위에도 언약의 씨앗은 남아 있었습니다.',
  babel: '이름을 높이려던 자리에서도, 부르심은 다시 시작됩니다.',
  abraham: '길을 떠나는 사람에게 약속은 먼저 도착해 있었습니다.',
  sodom: '심판의 자리에도 기도하는 사람의 발걸음이 남았습니다.',
  moriah: '순종의 길 끝에서, 약속은 숫양으로 이어졌습니다.',
  jacob_ladder: '홀로 잠든 밤에도 하늘의 사닥다리는 열려 있었습니다.',
  jabbok: '흔들린 밤이 지나고, 새 이름으로 아침이 밝았습니다.',
  joseph: '버려진 자리를 지나, 생명의 곡식이 쌓였습니다.',
  goshen: '약속의 땅을 향한 길은, 아직 끝나지 않았습니다.'
};

let wipeArmed = false, wipeArmT = 0;
function openMenu() { menuPop.hidden = false; btnMenu.setAttribute('aria-expanded', 'true'); updateSoundUI(); updateBadges(); updateQuestUI(); const ml = $('#miPickFigLbl'); if (ml) ml.textContent = (G.trait && TRAITS[G.trait]) ? TRAITS[G.trait].name : '피규어 선택'; }
function closeMenu() { menuPop.hidden = true; btnMenu.setAttribute('aria-expanded', 'false'); wipeArmed = false; $('#miWipe').textContent = '저장된 여정 지우기'; }
function onMenuAction(act) {
  if (act === 'explore') { closeMenu(); const back = G.phase === 'explore' ? G.exploreBack : (G.phase === 'title' || G.phase === 'pick' || G.phase === 'prologue' ? 'title' : G.phase); enterExplore(G.phase === 'explore' ? G.exploreCh : (['intro', 'scene', 'result', 'crisis'].includes(G.phase) ? displayViewIdx() : 0), back); return; }
  if (act === 'ifbook') { closeMenu(); openIfBook(); return; }
  if (act === 'ifstore') { closeMenu(); openIfStore(); return; }
  if (act === 'quest') { closeMenu(); openQuestCard(); return; }
  if (act === 'sound') { toggleSound(); return; }
  if (act === 'reduce') { G.prefs.reduce = !G.prefs.reduce; savePrefs(); updateSoundUI(); return; }
  if (act === 'rotate') { toggleRotate(); return; }
  if (act === 'pickfig') {
    closeMenu();
    const inRun = G.hasSave && G.trait && ['intro', 'scene', 'result', 'crisis', 'checkpoint', 'explore'].includes(G.phase);
    G.pickBack = inRun ? G.phase : null;
    if (G.phase !== 'prologue') { G.phase = 'pick'; G.tab = 'story'; renderAll(); }
    return;
  }
  if (act === 'wipe') {
    if (!wipeArmed) { wipeArmed = true; $('#miWipe').textContent = '한 번 더 누르면 지워집니다'; clearTimeout(wipeArmT); wipeArmT = setTimeout(() => { wipeArmed = false; $('#miWipe').textContent = '저장된 여정 지우기'; }, 3000); return; }
    wipeArmed = false; wipeSave(); return;
  }
}

/* ============================================================
   tick loop — actor route/manual walking & NPCs
   ============================================================ */
const keys = new Set();
function anyModalOpen() { const is = $('#ifStage'); return !ifModal.hidden || !menuPop.hidden || !pinCard.hidden || !npcCard.hidden || !questCard.hidden || !!(is && !is.hidden); }
function tickActor(dt) {
  if (!actorVisible()) return;
  const now = performance.now();
  const mx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const my = (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0);
  const wantKey = !!(mx || my) && !edenEyeVisible() && !anyModalOpen() && G.tab === 'story';
  if (wantKey) {
    if (actor.moving) { actor.moving = null; actor.pendingAfter = null; actor.spd = 0; }
    actor._still = false;
    const len = Math.hypot(mx, my); actor.dirX = mx / len; actor.dirY = my / len;
    actor.keyMoveUntil = now + 130;
    if (actor._lookFace) endGlance(actorEl, actor);
    setAnim('walk');
  }
  /* keyboard walk: eased ramp-up, soft glide-out (no robotic instant start/stop) */
  if (!actor.moving) {
    const gliding = !wantKey && actor.spd > 0.02 && now < actor.keyMoveUntil;
    if (wantKey) actor.spd = Math.min(1, (actor.spd || 0) + dt / 0.20);
    else actor.spd = Math.max(0, (actor.spd || 0) - dt / 0.24);
    if (wantKey || gliding) {
      const view = curView(); const k = easeInOut(actor.spd); const sp = ACTOR_V * k * dt;
      const nx = actor.x + actor.dirX * sp / W * 100, ny = actor.y + actor.dirY * sp / H * 100;
      let p = projectWalk(view.id, nx, ny), moved = false;
      if (p && p.dpx <= 30) { actor.x = p.x; actor.y = p.y; moved = true; }
      else {
        if (actor.dirX) { const q = projectWalk(view.id, nx, actor.y); if (q && q.dpx <= 30) { actor.x = q.x; actor.y = q.y; moved = true; } }
        if (!moved && actor.dirY) { const q = projectWalk(view.id, actor.x, ny); if (q && q.dpx <= 30) { actor.x = q.x; actor.y = q.y; moved = true; } }
      }
      if (moved) {
        const tb = trunkClamp(view.id, actor.x, actor.y); if (tb.hit) { actor.x = tb.x; actor.y = tb.y; }   /* 기둥 밑동만 짧게 비켜 감 (그림자·수관은 그대로 걸음) */
        if (Math.abs(actor.dirX) > 0.35) faceFollow(actor, actorEl, actor.dirX * 200 * dt + (actor.dirX < 0 ? -1 : 1) * 22 * dt);
        setAnim('walk'); setStride(actorEl, k); applyActorPos();
        actor.walkAcc += sp; if (actor.walkAcc > STRIDE) { actor.walkAcc = 0; footStrike(false); }
        if (!wantKey) actor.keyMoveUntil = now + 130;
        return;
      }
      actor.spd = 0; actor.keyMoveUntil = 0;
    }
    if (actor.spd <= 0.02 && actorEl.dataset.anim === 'walk' && now >= actor.keyMoveUntil) { actor.spd = 0; actor.keyMoveUntil = 0; setAnim('idle'); }
    return;
  }
  /* route walk (tap / 자동 탐험 / 이웃 돕기): ease-in at start, ease-out into the arrival point */
  const m = actor.moving; const remain = Math.max(0, m.rt.total - m.s);
  m.spd = Math.min(1, (m.spd || 0) + dt / 0.24);
  const k = easeInOut(m.spd) * (0.16 + 0.84 * easeInOut(clamp(remain / 46, 0, 1)));
  m.k = k;
  m.s = Math.min(m.rt.total, m.s + ACTOR_V * k * dt);
  const p = routePos(m.rt, m.s);
  const dchk = doorClamp(curView().id, p.x, p.y);
  if (dchk.hit) {
    /* 닫힌 문 안쪽에 닿으면 문 앞 안전 지점에서 멈춘다 */
    actor.x = dchk.x; actor.y = dchk.y; applyActorPos();
    actor.moving = null; actor.walkAcc = 0; actor.spd = 0; const afterD = actor.pendingAfter; actor.pendingAfter = null; setAnim('idle');
    if (afterD) { try { afterD(); } catch (e) {} }
    return;
  }
  if (actor._turning) { /* 회전 중에는 새 방향으로 바로 뒤집지 않고 기다린다 */ }
  else {
    const dx = p.x - actor.x; if (Math.abs(dx) > 0.02) faceFollow(actor, actorEl, dx / 100 * W);
  }
  /* 기둥 밑동 밖으로만 살짝 밀어 낸다 — 길 자체는 그대로 이어 걸어간다 */
  const tbk = trunkClamp(curView().id, p.x, p.y);
  actor.x = tbk.hit ? tbk.x : p.x; actor.y = tbk.hit ? tbk.y : p.y; actor.spd = 0;
  setStride(actorEl, k); applyActorPos();
  if (m.s - m.last > STRIDE) { m.last = m.s; footStrike(segClimb(p.seg)); }
  if (actor.moving && (m.rt.total - m.s <= 0.6 || remain <= 0.6)) {
    const pe = routePos(m.rt, m.rt.total); actor.x = pe.x; actor.y = pe.y; applyActorPos();
    actor.moving = null; actor.walkAcc = 0; actor.spd = 0; const after = actor.pendingAfter; actor.pendingAfter = null; setAnim('idle');
    if (after) { try { after(); } catch (e) {} }
  }
}
function tickNpcs(t, dt) {
  tickLangChaos(t);
  const nearActor = actorVisible();
  for (let ni = 0; ni < npcState.length; ni++) {
    const st = npcState[ni];
    const bb = st.el.querySelector('.npc-bubble');
    if (bb && !bb.hidden && st.bubbleUntil && t >= st.bubbleUntil) {
      bb.hidden = true; bb.classList.remove('lang'); st.bubbleUntil = 0;
      if (bubbleOwner === st) bubbleOwner = null;
      placeNpc(st);
    }
    if (!st.path) continue;
    if (t < st.pauseUntil) { if (st.el.dataset.anim !== 'idle') st.el.dataset.anim = 'idle'; st.v = Math.max(0, (st.v || 0) - dt / 0.18); continue; }
    /* head-on yield: pause briefly when the player (or a lower-index companion) is right in front */
    if (nearActor && Math.abs(st.x - actor.x) < 5.2 && Math.abs(st.y - actor.y) < 3.0) { st.pauseUntil = t + 700; st.el.dataset.anim = 'idle'; continue; }
    let yieldTo = false;
    for (let oi = 0; oi < ni; oi++) { const o = npcState[oi]; if (o.path && Math.abs(st.x - o.x) < 3.8 && Math.abs(st.y - o.y) < 2.2) { yieldTo = true; break; } }
    if (yieldTo) { st.pauseUntil = t + 480; st.el.dataset.anim = 'idle'; continue; }
    if (st._lookFace) endGlance(st.el, st);
    st.v = Math.min(1, (st.v || 0) + dt / 0.30);
    /* distance left before the next turn-around → ease out into the stop */
    const lastIdx = st.path.length - 1;
    let endRemain = Infinity;
    if (st.dir > 0 && st.seg + 1 === lastIdx) endRemain = (1 - st.u) * Math.hypot((st.path[lastIdx][0] - st.path[st.seg][0]) / 100 * W, (st.path[lastIdx][1] - st.path[st.seg][1]) / 100 * H);
    else if (st.dir < 0 && st.seg === 0) endRemain = st.u * Math.hypot((st.path[1][0] - st.path[0][0]) / 100 * W, (st.path[1][1] - st.path[0][1]) / 100 * H);
    const endK = isFinite(endRemain) ? clamp(endRemain / 22, 0, 1) : 1;
    const k = easeInOut(st.v) * (0.22 + 0.78 * easeInOut(endK));
    let remPx = (st.def.speed || 1.4) * 64 * k * dt;
    let reachedEnd = false;
    let guard = 0;
    while (remPx > 0.0001 && guard++ < 80) {
      let b = st.path[st.seg + st.dir];
      if (!b) { st.dir *= -1; b = st.path[st.seg + st.dir]; if (!b) break; }
      const a = st.path[st.seg];
      const segLen = Math.hypot((b[0] - a[0]) / 100 * W, (b[1] - a[1]) / 100 * H) || 0.001;
      const left = segLen * (1 - st.u);
      if (remPx < left) { st.u += remPx / segLen; remPx = 0; break; }
      remPx -= left; st.seg += st.dir; st.u = 0;
      if (st.seg <= 0 || st.seg >= lastIdx) {
        const atBack = st.seg <= 0;
        const node = atBack ? st.path[0] : st.path[lastIdx];
        if (atBack) { st.seg = 0; st.dir = 1; } else { st.seg = lastIdx - 1; st.dir = -1; }
        st.x = node[0]; st.y = node[1]; st.pauseUntil = t + (st.def.pause || 3600) + rnd(0, 800);
        st.v = 0; st.el.dataset.anim = 'idle'; reachedEnd = true; remPx = 0; break;
      }
    }
    if (!reachedEnd) {
      const pa = st.path[st.seg], pb = st.path[st.seg + st.dir] || pa;
      if (Math.abs(pb[0] - pa[0]) > 0.05) { const f = pb[0] < pa[0] ? -1 : 1; if (f !== st.face) { st._turnAcc = (st._turnAcc || 0) + Math.abs(pb[0] - pa[0]) / 100 * W; if (st._turnAcc >= TURN_PX) { st._turnAcc = 0; turnFace(st, st.el, f); } } else st._turnAcc = 0; }
      st.x = pa[0] + (pb[0] - pa[0]) * st.u; st.y = pa[1] + (pb[1] - pa[1]) * st.u;
      st.el.dataset.anim = 'walk'; setStride(st.el, k);
    }
    placeNpc(st);
  }
}
/* soft actor-to-actor separation: side-step offsets (percent of stage) so figures never merge */
const SEP_X = 7.0, SEP_Y = 6.8;              /* overlap band (percent of stage) */
const SEP_MIN_X = 6.4, SEP_MIN_Y = 5.2;      /* figures need this gap on at least one axis */
function tickSeparation(dt) {
  const list = [];
  if (actorVisible()) list.push(actor);
  for (const st of npcState) list.push(st);
  const n = list.length;
  if (n < 2) { for (const o of list) { o.ox = 0; o.oy = 0; } applyActorPos(); for (const st of npcState) placeNpc(st); return; }
  /* depth-first relaxation: companions sidestep in depth (y) so they pass each other cleanly, x only as fallback */
  const vx = new Array(n), vy = new Array(n), isA = new Array(n), mx = new Array(n), my = new Array(n), touched = new Array(n).fill(false);
  for (let i = 0; i < n; i++) {
    const o = list[i];
    vx[i] = o.x + (o.ox || 0); vy[i] = o.y + (o.oy || 0); isA[i] = o === actor;
    mx[i] = SEP_X * (isA[i] ? 0.44 : 0.78); my[i] = SEP_Y * (isA[i] ? 0.45 : 0.68);
  }
  const clampI = i => { vx[i] = clamp(vx[i], list[i].x - mx[i], list[i].x + mx[i]); vy[i] = clamp(vy[i], list[i].y - my[i], list[i].y + my[i]); };
  for (let it = 0; it < 6; it++) {
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const dx = vx[i] - vx[j], dy = vy[i] - vy[j];
      const adx = Math.abs(dx), ady = Math.abs(dy);
      if (adx >= SEP_X || ady >= SEP_Y) continue;
      if (adx >= SEP_MIN_X || ady >= SEP_MIN_Y) continue;
      touched[i] = touched[j] = true;
      const sI = isA[i] ? 0.35 : (isA[j] ? 0.65 : 0.5), sJ = 1 - sI;
      if (ady < SEP_MIN_Y) {
        const short = SEP_MIN_Y - ady;
        let dir;
        if (ady > 0.2) dir = dy > 0 ? 1 : -1;
        else { const po = (list[i].oy || 0) - (list[j].oy || 0); dir = Math.abs(po) > 0.05 ? (po > 0 ? 1 : -1) : ((i + j) % 2 ? 1 : -1); }
        vy[i] += dir * short * sI; vy[j] -= dir * short * sJ; clampI(i); clampI(j);
      }
      const ndx = Math.abs(vx[i] - vx[j]), ndy = Math.abs(vy[i] - vy[j]);
      if (ndx < SEP_MIN_X && ndy < SEP_MIN_Y - 0.1) {
        const short = SEP_MIN_X - ndx;
        let dir;
        if (ndx > 0.25) dir = (vx[i] - vx[j]) > 0 ? 1 : -1;
        else { const po = (list[i].ox || 0) - (list[j].ox || 0); dir = Math.abs(po) > 0.05 ? (po > 0 ? 1 : -1) : ((i + j) % 2 ? 1 : -1); }
        vx[i] += dir * short * sI; vx[j] -= dir * short * sJ; clampI(i); clampI(j);
      }
    }
  }
  const k = Math.min(1, dt * 14);
  for (let i = 0; i < n; i++) {
    const o = list[i];
    const txi = touched[i] ? clamp(vx[i] - o.x, -mx[i], mx[i]) : 0;
    const tyi = touched[i] ? clamp(vy[i] - o.y, -my[i], my[i]) : 0;
    o.ox = (o.ox || 0) + (txi - (o.ox || 0)) * k;
    o.oy = (o.oy || 0) + (tyi - (o.oy || 0)) * k;
    if (Math.abs(o.ox - txi) < 0.02) o.ox = txi;
    if (Math.abs(o.oy - tyi) < 0.02) o.oy = tyi;
  }
  applyActorPos();
  for (const st of npcState) placeNpc(st);
}
/* declutter: dim ✦ pins that a character, speech bubble or HUD chip currently covers */
let declutterAcc = 0;
function tickDeclutter(dt) {
  declutterAcc += dt; if (declutterAcc < 0.14) return; declutterAcc = 0;
  const blockers = [];
  const add = el => { if (el && el.getClientRects().length) blockers.push(localRect(el)); };
  add(actorEl);
  for (const st of npcState) add(st.el);
  add(actorBubble);
  for (const st of npcState) add(st.el.querySelector('.npc-bubble'));
  for (const el of $$('#hud .chap-badge, #hud .step-pill, #hud .stat, #hudBtns .icon-btn')) add(el);
  const covers = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
  for (const p of $$('#pins .pin')) {
    const pr = localRect(p);
    let dim = false;
    for (const br of blockers) { if (covers(pr, br)) { dim = true; break; } }
    if (p.classList.contains('dim') !== dim) p.classList.toggle('dim', dim);
  }
  /* keep the single active speech bubble inside the stage bounds and off other figures' faces */
  const sr = localRect(stageWrap);
  const fixBubble = (bb, ownEl) => {
    if (!bb || !bb.getClientRects().length) return;
    bb.style.setProperty('--bx', '0px'); bb.style.setProperty('--by', '0px');
    let r = localRect(bb); const pad = 6;
    let dx = 0, dy = 0;
    for (let pass = 0; pass < 3; pass++) {
      let moved = false;
      for (const el of $$('#npcs .npc, #actor')) {
        if (el === ownEl || !el.getClientRects().length) continue;
        const im = el.querySelector('.actor-img'); if (!im) continue;
        const ir = localRect(im);
        const hb = { l: ir.left - 2, r: ir.right + 2, t: ir.top - 2, b: ir.top + (ir.bottom - ir.top) * 0.45 };
        const ox = Math.min(r.right, hb.r) - Math.max(r.left, hb.l), oy = Math.min(r.bottom, hb.b) - Math.max(r.top, hb.t);
        if (ox <= 0 || oy <= 0) continue;
        const opts = [];
        const needR = hb.r - r.left + 4; if (r.right + needR <= sr.right - pad) opts.push({ d: needR, up: false });
        const needL = r.right - hb.l + 4; if (r.left - needL >= sr.left + pad) opts.push({ d: -needL, up: false });
        const needU = r.bottom - (hb.t - 4); if (r.top - needU >= sr.top + pad) opts.push({ d: -needU, up: true });
        if (!opts.length) continue;
        opts.sort((a, b2) => Math.abs(a.d) - Math.abs(b2.d));
        const pk = opts[0];
        if (pk.up) { dy += pk.d; r = { left: r.left, right: r.right, top: r.top + pk.d, bottom: r.bottom + pk.d }; }
        else { dx += pk.d; r = { left: r.left + pk.d, right: r.right + pk.d, top: r.top, bottom: r.bottom }; }
        moved = true;
      }
      if (!moved) break;
    }
    if (r.left < sr.left + pad) dx += sr.left + pad - r.left;
    else if (r.right > sr.right - pad) dx += sr.right - pad - r.right;
    if (r.top < sr.top + pad) dy += sr.top + pad - r.top;
    else if (r.bottom > sr.bottom - pad) dy += sr.bottom - pad - r.bottom;
    if (dx) bb.style.setProperty('--bx', dx.toFixed(1) + 'px');
    if (dy) bb.style.setProperty('--by', dy.toFixed(1) + 'px');
  };
  fixBubble(actorBubble, actorEl);
  for (const st of npcState) fixBubble(st.el.querySelector('.npc-bubble'), st.el);
}
let lastT = 0;
function loop(t) {
  const dt = Math.min(0.05, Math.max(0.001, (t - lastT) / 1000 || 0.016)); lastT = t;     /* dt 상한 0.05 — 이동·애니메이션이 툭 튀지 않게 */
  tickActor(dt); tickNpcs(t, dt); tickSeparation(dt); tickSpots(dt); tickAuto(t); tickDeclutter(dt); updateCamera(dt); tickIdleLife(t); tickQuestHalo(t); tickOccluders(t); tickAmbient(t);
  requestAnimationFrame(loop);
}

/* ============================================================
   events
   ============================================================ */
function onPanelClick(e) {
  const kbBtn = e.target.closest('[data-kb="toggle"]'); if (kbBtn) { toggleKfBeats(); return; }   /* 6단계: 4박자 스트립 접기/펼치기 */
  if (choicesPending() && e.target.closest('#panelScroll .p-text, #panelScroll .p-title')) { revealSceneChoices(); return; }   /* 질문을 탭하면 선택지가 즉시 나타난다 */
  const chBtn = e.target.closest('[data-choice]'); if (chBtn) { if (choicesPending()) { revealSceneChoices(); return; } choose(chBtn.dataset.choice); return; }
  const useBtn = e.target.closest('[data-use]'); if (useBtn) { useItem(useBtn.dataset.use); return; }
  const pjBtn = e.target.closest('[data-pj]'); if (pjBtn) { pjModalAction(pjBtn.dataset.pj, pjBtn); return; }
  const actEl = e.target.closest('[data-act]'); if (!actEl) return;
  const act = actEl.dataset.act;
  switch (act) {
    case 'newrun': newRunFlow(); break;
    case 'resume': resumeSaved(); break;
    case 'explore': {
      if (G.phase === 'checkpoint') enterExplore(VIEWS.length - 1, 'checkpoint');
      else if (['intro', 'scene', 'result', 'crisis'].includes(G.phase)) enterExplore(displayViewIdx(), G.phase);
      else enterExplore(0, 'title');
      break;
    }
    case 'ifbook': openIfBook(); break;
    case 'pick-trait': pickTrait(actEl.dataset.trait); break;
    case 'to-title': G.phase = 'title'; G.tab = 'story'; renderAll(); break;
    case 'pick-back': {
      const back = G.pickBack; G.pickBack = null;
      G.phase = back || 'title'; G.tab = 'story'; renderAll(); if (G.phase === 'scene') sceneCues();
      break;
    }
    case 'pro-skip': proSkip(); break;
    case 'pro-next': proNext(); break;
    case 'begin': beginChapter(); break;
    case 'advance': advance(); break;
    case 'next-book': if (CHAPTERS[G.ch + 1]) { enterChapter(G.ch + 1); } break;
    case 'retry': retryChapter(); break;
    case 'ex-go': enterExplore(+actEl.dataset.i, G.exploreBack); break;
    case 'ex-exit': exitExplore(); break;
    case 'journal': toggleTab('journal'); break;
    case 'ifstore': openIfStore(); break;
  }
}
function onStageClick(e) {
  /* 6단계: 장면 전환 호흡(#sceneBridge)이 떠 있으면 탭으로 즉시 건너뛴다 — 다른 동작을 가로채지 않는다 */
  if (sbActive) { dismissSceneBridge(false); return; }
  /* Stage 4: 제1→2장 정착 다리 — 건너뛰기 · 탭으로 다음 컷 */
  if (e.target.closest('#btnBridgeSkip')) { finishBridge(true); return; }
  if (bridge.on) { bridgeNext(); return; }
  /* Stage 4: 선택 연출 컷 — 탭하면 다음 컷 / 결과로 */
  if (edenCut) { edenCutNext(); return; }
  if (edenChoiceAction) return;
  if (e.target.closest('#chVerse')) { finishChapterOutro(true); return; }
  if (e.target.closest('#btnDubReplay')) return;
  /* IF 확장 파일럿(2단 후속 선택 · 내 생각 남기기 · 성경 이야기 이어가기) */
  const ifpEl = e.target.closest('#ifStage [data-ifp]');
  if (ifpEl) { onIfPilotAction(ifpEl.dataset.ifp, ifpEl.dataset); return; }
  const ifm = e.target.closest('#ifMemory [data-ifmem]');
  if (ifm) {
    const a = ifm.dataset.ifmem;
    if (a === 'tab') setIfMemoryTab(ifm.dataset.tab);
    else if (a === 'rec') { const inp = $('#ifmInput'); const mp = MEMORY_POINTS[memState.ifId] || {}; const line = (mp.rec && mp.rec[memState.tab]) || ''; if (line) { memState.text = line; if (inp) inp.value = line; } sfx('tick'); }
    else if (a === 'save') saveIfMemory();
    else if (a === 'close' || a === 'cancel') closeIfMemory();
    return;
  }
  if (e.target.closest('#ifMemory')) return;
  const ifb = e.target.closest('#ifStage [data-ifstage]');
  if (ifb) { onIfStageBtn(ifb.dataset.ifstage); return; }
  if (e.target.closest('#ifStage')) return;
  if (e.target.closest('#povBeat')) return;
  if (e.target.closest('#eveBeat')) return;
  if (e.target.closest('#proSub')) {
    const pa = e.target.closest('[data-act]');
    if (pa) { if (pa.dataset.act === 'pro-next') proNext(); else if (pa.dataset.act === 'pro-skip') proSkip(); }
    return;
  }
  if (e.target.closest('#pinCard')) {
    const a = e.target.closest('[data-act]'); if (a) { if (a.dataset.act === 'pin-claim') claimPin(); else if (a.dataset.act === 'pin-close') closePinCard(); } return;
  }
  if (e.target.closest('#npcCard')) {
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'npc-close') closeNpcCard();
    else if (a.dataset.act === 'npc-reply') npcReply(+a.dataset.i);
    else if (a.dataset.act === 'npc-help') { const i = npcOpenIdx; closeNpcCard(); onHelpTap(i); }
    return;
  }
  if (e.target.closest('#questCard')) {
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'quest-close') closeQuestCard();
    else if (a.dataset.act === 'quest-go') questGo(a.dataset.kind, a.dataset.i === '' ? -1 : +a.dataset.i);
    return;
  }
  if (e.target.closest('#hud') || e.target.closest('#hudBtns') || e.target.closest('#spotPill') || e.target.closest('#btnExpand') || e.target.closest('#divine')) return;
  if (auto.on) stopAuto('자동 탐험을 멈췄어요');
  const pin = e.target.closest('.pin'); if (pin) { onPinTap(+pin.dataset.i); return; }
  const hv = e.target.closest('.harv'); if (hv) { onHarvTap(+hv.dataset.i); return; }
  if (e.target.closest('.npc')) return;
  if (!pinCard.hidden) closePinCard(); if (!npcCard.hidden) closeNpcCard(); if (!questCard.hidden) closeQuestCard();
  if (edenEyeVisible()) { if (!G.cardOpen && !anyModalOpen()) setCard(true); return; }
  if (app.dataset.kf === '1') { if (!G.cardOpen && !anyModalOpen() && G.phase === 'scene') setCard(true); return; }   /* 5단계-C: 키프레임 무대 탭 → 이야기 카드 열기 */
  if (!actorVisible()) return;
  const r = localRect(world), pt = localPoint(e.clientX, e.clientY);
  if (pt.x < r.left || pt.x > r.right || pt.y < r.top || pt.y > r.bottom) return;
  const x = (pt.x - r.left) / r.width * 100, y = (pt.y - r.top) / r.height * 100;
  const t = nearestOnWalk(curView().id, x, y); actorWalkTo(t.x, t.y);
}
/* ---------- 키보드 초점 내비게이션 (선택지 도크 · IF 후속 버튼) ---------- */
function kbdVisible(el) {
  if (!el || el.disabled || !el.getClientRects().length) return false;
  const cs = getComputedStyle(el);
  return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.01;
}
function kbdChoiceButtons() {
  if (journalModal && !journalModal.hidden) return [];
  if (G.phase !== 'scene' || G.tab !== 'story' || isCinemaPhase() || choicesPending() || godWordBusy()) return [];
  if (!ifModal.hidden || !menuPop.hidden || !pinCard.hidden || !npcCard.hidden || !questCard.hidden) return [];
  const dc = $('#dockChoices');
  const box = (dc && !dc.hidden) ? dc : $('#panel');
  return $$('[data-choice]', box).filter(kbdVisible);
}
function kbdIfButtons() {
  const st = $('#ifStage'); if (!st || st.hidden) return [];
  const fb = $$('#ifStageFollowBtns button').filter(kbdVisible);
  if (fb.length) return fb;                  /* 결과 → 2단 후속 선택 */
  return $$('#ifStageActions button').filter(kbdVisible);   /* 반응 → 내 생각 남기기 · 다른 길 보기 · 성경 이야기 이어가기 */
}
function kbdFocusList() {
  if (journalModal && !journalModal.hidden) return [];
  const ifb = kbdIfButtons(); if (ifb.length) return ifb;
  return kbdChoiceButtons();
}
function kbdMoveFocus(code) {
  const list = kbdFocusList(); if (!list.length) return false;
  const cur = list.indexOf(document.activeElement);
  const back = (code === 'ArrowUp' || code === 'ArrowLeft');
  const nx = cur < 0 ? (back ? list.length - 1 : 0) : (cur + (back ? -1 : 1) + list.length) % list.length;
  const el = list[nx];
  try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
  sfx('tick');
  return true;
}
function onKeyDown(e) {
  /* 나의 기록장 모달이 열려 있으면 게임 단축키를 전부 끈다 (Escape는 capture 핸들러가 닫는다) */
  if (journalModal && !journalModal.hidden) { keys.clear(); return; }
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
  const k = e.key, code = e.code;
  if (povBeatEl && !povBeatEl.hidden) {
    if (code === 'Enter' || code === 'NumpadEnter' || code === 'Space') {
      if (e.target && e.target.id === 'btnPovReplay') return;
      e.preventDefault(); finishPov(false); return;
    }
    if (k >= '1' && k <= '5') return;
  }
  /* Stage 4: 정착 다리 · 선택 연출 컷 — Enter/Space 로 다음 컷, Escape·건너뛰기로 넘어간다 */
  if (bridge.on) {
    if (code === 'Enter' || code === 'NumpadEnter' || code === 'Space') { e.preventDefault(); bridgeNext(); return; }
    if (code === 'Escape') { e.preventDefault(); finishBridge(true); return; }
    return;
  }
  if (edenCut) {
    if (code === 'Enter' || code === 'NumpadEnter' || code === 'Space') { e.preventDefault(); edenCutNext(); return; }
    return;
  }
  /* ↑↓←→: 선택지 도크나 IF 후속 버튼이 보이면 초점 이동, 없으면 아래에서 걷기로 넘어간다 */
  if (code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight') {
    if (kbdMoveFocus(code)) { e.preventDefault(); return; }
  }
  /* Enter: 초점이 선택지·IF 버튼 위에 있을 때만 그 버튼을 한 번 누른다 (기본 클릭 차단 → 1회만 발동) */
  if (code === 'Enter' || code === 'NumpadEnter') {
    const list = kbdFocusList();
    if (list.length && list.indexOf(document.activeElement) >= 0) { e.preventDefault(); document.activeElement.click(); return; }
  }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code) || k === ' ') { if (G.phase !== 'title') e.preventDefault(); }
  if (k === 'm' || k === 'M') { e.preventDefault(); sfx('tick'); toggleSound(); return; }
  if (k === 'Escape') {
    if (memState.open) { closeIfMemory(); return; }
    if (outro.on) { finishChapterOutro(true); return; }
    if (!ifModal.hidden) { closeIf(); return; }
    if (!menuPop.hidden) { closeMenu(); return; }
    if (!pinCard.hidden) { closePinCard(); return; }
    if (!npcCard.hidden) { closeNpcCard(); return; }
    if (!questCard.hidden) { closeQuestCard(); return; }
    if (G.cardOpen && !isCinemaPhase() && cardPhases().includes(G.phase)) { setCard(false); return; }
    return;
  }
  if (!ifModal.hidden) { if (code === 'Enter' || code === 'Space' || code === 'NumpadEnter') { e.preventDefault(); closeIf(); } return; }
  if (!menuPop.hidden) return;
  if (outro.on) { if (code === 'Enter' || code === 'NumpadEnter' || code === 'Space') { e.preventDefault(); finishChapterOutro(true); } return; }
  if (memState.open) { if (code === 'Enter' || code === 'NumpadEnter') { e.preventDefault(); saveIfMemory(); } return; }
  if (k === 'v' || k === 'V') { e.preventDefault(); toggleView(); return; }
  if (k === 'j' || k === 'J') { e.preventDefault(); toggleTab('journal'); return; }
  if (k === 'b' || k === 'B') { e.preventDefault(); toggleTab('bag'); return; }
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) { if (auto.on) stopAuto('자동 탐험을 멈췄어요'); keys.add(code); return; }
  if (G.phase === 'scene' && G.tab === 'story' && pinCard.hidden && npcCard.hidden) {
    if (k >= '1' && k <= '5') { e.preventDefault(); if (choicesPending()) { revealSceneChoices(); return; } const vc = visibleChoices(curScene()); const c = vc[(+k) - 1]; if (c) { choose(c._id); } return; }
  }
  if (G.phase === 'result' && G.tab === 'story' && (code === 'Space' || code === 'Enter' || code === 'NumpadEnter')) { e.preventDefault(); advance(); return; }
  if (G.phase === 'intro' && (code === 'Space' || code === 'Enter' || code === 'NumpadEnter')) { e.preventDefault(); beginChapter(); return; }
  if (G.phase === 'prologue' && (code === 'Space' || code === 'Enter' || code === 'NumpadEnter')) { e.preventDefault(); sfx('tick'); proNext(); return; }
  if (G.phase === 'title' && (code === 'Enter' || code === 'NumpadEnter')) { e.preventDefault(); sfx('start'); startFromTitle(); return; }
  if (G.phase === 'pick' && k >= '1' && k <= '5') { const t = TRAIT_KEYS[(+k) - 1]; if (t) { e.preventDefault(); pickTrait(t); } return; }
}
function onKeyUp(e) { keys.delete(e.code); }

/* ============================================================
   화면 회전·크기 변경 이어 가기 (Stage 3)
   · 같은 장면·분기·IF 단계·후속 선택·기록장 모달과 입력 중인 글을 그대로 둔다
   · renderAll / renderIfPilotStep / pjRenderModal 을 다시 부르지 않는다 (진행률·입력 초기화 금지)
   · resize 와 orientationchange 가 겹쳐 와도 rAF 한 번으로 합쳐 같은 동작을 두 번 처리하지 않는다
   ============================================================ */
let _vpRaf = 0, _vpTrailT = 0;
function syncViewportLayout() {
  syncRotate();                 /* app.clientWidth/Height 기준 layout() 재계산 (카메라만 다시 맞춤) */
  measureDock();
  scheduleDockLayout();
  placeIfBadge();
  syncEdenScene();              /* 세로 9:16 ↔ 가로 16:9 장면 일러스트만 교체 — 장면·분기·모달 상태 유지 */
  syncBridge();                 /* 정착 다리 위에서 회전해도 같은 컷 유지 · 그림만 방향별 교체 */
  syncSceneMedia();             /* 재생 중인 영상은 그대로 — 처음부터 다시 시작하지 않는다 */
  placeIfBadge();
}
function onViewportChange() {
  if (!_vpRaf) {
    _vpRaf = requestAnimationFrame(function () { _vpRaf = 0; syncViewportLayout(); });
  }
  /* 일부 브라우저는 회전 직후 한 박자 늦게 크기가 확정된다 — 한 번만 조용히 따라잡는다 */
  clearTimeout(_vpTrailT);
  _vpTrailT = setTimeout(function () { _vpTrailT = 0; if (!_vpRaf) syncViewportLayout(); }, 220);
}

function bind() {
  btnSound.innerHTML = svg('soundOn'); btnJournal.innerHTML = svg('journal'); btnBag.innerHTML = svg('bag'); btnIf.innerHTML = svg('ifbook'); btnMenu.innerHTML = svg('menu');
  initLife(actorEl);
  if (btnStart) btnStart.addEventListener('click', startFromTitle);
  if (btnResume) btnResume.addEventListener('click', resumeSaved);
  if (btnIfStore) btnIfStore.addEventListener('click', function () { openIfStore(); });
  if (btnView) btnView.addEventListener('click', toggleView);
  if (cardScrim) cardScrim.addEventListener('click', function () {
    if (!pinCard.hidden || !npcCard.hidden || !questCard.hidden) { closePinCard(); closeNpcCard(); closeQuestCard(); return; }
    if (G.cardOpen && cardPhases().includes(G.phase)) setCard(false);
  });
  if (edenEye) edenEye.addEventListener('load', function () { syncEdenEye(); syncSceneMedia(); });
  const btnPov = $('#btnPovAnswer');
  if (btnPov) btnPov.addEventListener('click', function (e) { e.stopPropagation(); finishPov(false); });
  const btnReplay = $('#btnPovReplay');
  if (btnReplay) btnReplay.addEventListener('click', function (e) { e.stopPropagation(); voicePlay('breath', { replay: true }); });
  const btnEve = $('#btnEveSkip');
  if (btnEve) btnEve.addEventListener('click', function (e) { e.stopPropagation(); finishEveBeat(false); });
  const btnDub = $('#btnDubReplay');
  if (btnDub) btnDub.addEventListener('click', function (e) { e.stopPropagation(); replayKeyDub(); });
  const chvEl = $('#chVerse');
  if (chvEl) chvEl.addEventListener('click', function (e) { e.stopPropagation(); finishChapterOutro(true); });
  const ifmInp = $('#ifmInput');
  if (ifmInp) ifmInp.addEventListener('input', function () { ifMemoryInput(ifmInp.value); });
  if (questPill) questPill.addEventListener('click', function () { closeMenu(); openQuestCard(); });
  /* 손맛 있는 UI 클릭음: 모든 버튼에 부드러운 클레이 ‘톡’ (시작하기는 두 음 차임) */
  document.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!b || b.disabled) return;
    if (b.dataset && b.dataset.sfx === 'none') return;
    if (b.id === 'btnStart') sfx('start'); else sfx('tick');
  }, true);
  const pnEl = $('#panel'); if (pnEl) pnEl.addEventListener('click', onPanelClick);
  tabsEl.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) toggleTab(b.dataset.tab); });
  stageWrap.addEventListener('click', onStageClick);
  btnSound.addEventListener('click', toggleSound);
  btnJournal.addEventListener('click', () => toggleTab('journal'));
  btnBag.addEventListener('click', () => toggleTab('bag'));
  btnIf.addEventListener('click', () => openIfBook());
  btnMenu.addEventListener('click', () => { if (menuPop.hidden) openMenu(); else closeMenu(); });
  const btnRotate = $('#btnRotate'); if (btnRotate) btnRotate.addEventListener('click', toggleRotate);
  btnExpand.addEventListener('click', () => toggleCollapse(false));
  btnCollapse.addEventListener('click', () => toggleCollapse(true));
  btnNextSpot.addEventListener('click', nextSpot);
  if (btnAuto) btnAuto.addEventListener('click', toggleAuto);
  if (btnQuest) btnQuest.addEventListener('click', () => { if (questCard.hidden) openQuestCard(); else closeQuestCard(); });
  if (journalModal) journalModal.addEventListener('click', function (e) {
    if (e.target === journalModal) { closePersonalJournal(); return; }
    const b = e.target.closest('[data-pj]'); if (b) pjModalAction(b.dataset.pj, b);
  });
  if (journalModal) journalModal.addEventListener('input', function (e) {
    /* 입력 중인 초안을 pjState 에도 살려 둔다 — 회전·크기 변경·다시 그리기에도 글 유지 */
    if (pjState && e.target && e.target.id === 'pjmNote') pjState.note = String(e.target.value || '');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && journalModal && !journalModal.hidden) { e.stopImmediatePropagation(); e.preventDefault(); closePersonalJournal(); }
  }, true);
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) { try { document.fonts.ready.then(function () { placeIfBadge(); }); } catch (e) {} }
  ifModal.addEventListener('click', e => {
    if (e.target === ifModal || e.target.closest('[data-if-close]')) { closeIf(); return; }
    const chBtn = e.target.closest('[data-ifch]');
    if (chBtn) { ifStoreCh = +chBtn.dataset.ifch; renderIfStore(); sfx('page'); return; }
    const nav = e.target.closest('[data-ifnav]');
    if (nav && !nav.disabled) { const i = IFSTORE_CH.findIndex(c => c.chapter === ifStoreCh); const nx = IFSTORE_CH[clamp(i + (+nav.dataset.ifnav), 0, IFSTORE_CH.length - 1)]; if (nx) { ifStoreCh = nx.chapter; renderIfStore(); sfx('page'); } }
    const sbtn = e.target.closest('[data-ifstage-show]');
    if (sbtn) {
      const id = sbtn.dataset.ifstageShow, chNo = +sbtn.dataset.ifCh;
      const chd = IFSTORE_CH.find(function (c) { return c.chapter === chNo; });
      const it = chd && (chd.if_choices || []).find(function (x) { return x.id === id; });
      if (it) {
        const pm = ifPilotStoreBranch(id);
        closeIf();
        if (pm) openIfPilotStage(pm.sceneId, pm.branchId, { source: 'store', chapter: chNo });
        else openIfStage({ id: id, q: '만약, ' + it.question, text: it.outcome, mood: ifMoodFor(id, (it.question || '') + ' ' + (it.outcome || '')), source: 'store', chapter: chNo });
        sfx('bell');
      }
      return;
    }
  });
  menuPop.addEventListener('click', e => { const b = e.target.closest('[data-menu]'); if (b) onMenuAction(b.dataset.menu); });
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => keys.clear());
  window.addEventListener('resize', onViewportChange);
  if (window.ResizeObserver) {
    try { const ro = new ResizeObserver(function () { if (dockMode()) scheduleDockLayout(); syncHudNarrSpace(); }); const pn = $('#panel'); if (pn) ro.observe(pn); if (hudNarr) ro.observe(hudNarr); if (questPill) ro.observe(questPill); } catch (e) {}
  }
  window.addEventListener('orientationchange', onViewportChange);
  if (window.visualViewport && window.visualViewport.addEventListener) { try { window.visualViewport.addEventListener('resize', onViewportChange); } catch (e) {} }
  const unlock = () => sndUnlock();
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock);
  document.addEventListener('visibilitychange', () => {
    const pv = proVideoEl();
    if (document.hidden) {
      voiceStop('hidden'); if (snd.cur) { try { snd.cur.pause(); } catch (e) {} }
      if (G.phase === 'prologue' && pv && !pv.paused && !pv.ended) { try { pv.pause(); } catch (e) {} proResumeOnShow = true; }
      return;
    }
    if (G.phase === 'prologue' && proResumeOnShow) { proResumeOnShow = false; if (pv && !pv.ended) proPlayVideo(); }
    if (G.prefs.sound) {
      syncBgm();
      if (G.phase === 'prologue' && !proIsCard(G.proBeat | 0)) {
        if (proVideoUsable() && pv) voiceDuckSet(true);
        else voicePlay('pro' + clamp(G.proBeat | 0, 0, PRO_CLIPS.length - 1));
      }
    }
  });
}

/* ============================================================
   debug / inspection hooks (read-only helpers for automated checks)
   ============================================================ */
window.__clay = {
  state: function () {
    return { phase: G.phase, ch: G.ch, scene: G.scene, trait: G.trait, hp: G.hp, food: G.food, mind: G.mind || '', hasSave: G.hasSave,
      completed: G.completed, pending: G.pending, tab: G.tab, collapsed: G.collapsed, layout: app.dataset.layout, picks: G.picks,
      ifs: G.ifs.slice(), helped: G.helped.slice(), flags: Object.keys(G.flags), items: G.items.slice(), basket: Object.assign({}, G.basket),
      found: Object.keys(G.found), harv: Object.keys(G.harv), journal: G.journal.length, proBeat: G.proBeat, prefs: Object.assign({}, G.prefs),
      sound: G.prefs.sound, mood: app.dataset.mood, viewId: curView().id, rotated: app.dataset.rotate === '1', cinema: app.dataset.cinema === '1', compact: app.dataset.compact === '1', reduce: app.dataset.reduce === '1', memories: (G.memories || []).length, ending: app.dataset.ending === '1', chverse: app.dataset.chverse === '1' };
  },
  views: function () { return { views: VIEWS.map(v => ({ id: v.id, num: v.num, name: v.name, scenes: (v.scenes || []).length, hotspots: (v.hotspots || []).length, harvest: (v.harvest || []).length, npcs: (v.npcs || []).length, walks: (v.walks || []).length })), ifs: IF_ORDER, ifCount: IF_ORDER.length, totalScenes: TOTAL_SCENES }; },
  choices: function () { return G.phase === 'scene' ? visibleChoices(curScene()).map(c => ({ id: c._id, text: c.text, tag: c.tag, ifId: c.ifId || null, req: c.req || null })) : []; },
  actor: function () { return { x: actor.x, y: actor.y, face: actor.face, moving: !!actor.moving, visible: actorVisible(), anim: actorEl.dataset.anim, shown: !actorEl.hidden, ox: actor.ox || 0, oy: actor.oy || 0, spd: Math.round((actor.moving ? (actor.moving.k || 0) : (actor.spd || 0)) * 100) / 100, look: actor._lookFace || 0 }; },
  auto: function () { return { on: auto.on, viewId: auto.viewId, remain: autoTargets().length }; },
  quest: function () { return questItems(); },
  say: function (i, text, ms) { if (npcState[i]) npcSay(npcState[i], text || '안녕!', ms || 2500); return i; },
  walkTo: function (x, y) { return actorWalkTo(x, y); },
  put: function (x, y) { actor.moving = null; actor.pendingAfter = null; actor._still = false; actor.x = x; actor.y = y; applyActorPos(); return { x: actor.x, y: actor.y, z: actorEl.style.zIndex }; },
  npcPut: function (i, x, y) { const st = npcState[i]; if (!st) return null; st.pauseUntil = performance.now() + 99999; st.x = x; st.y = y; placeNpc(st); return { x: st.x, y: st.y, z: st.el.style.zIndex }; },
  cam: function () { const t = camTarget(); return { x: cam.x, y: cam.y, s: cam.s, tx: t.x, ty: t.y, ts: t.s, sw: cam.sw, sh: cam.sh, ww: cam.ww, wh: cam.wh, cover: world.classList.contains('cover'), focus: camFocus() }; },
  npcs: function () { return npcState.map(s => ({ id: s.def.id, fig: s.fig, x: s.x, y: s.y, ox: s.ox || 0, oy: s.oy || 0, z: s.el.style.zIndex, anim: s.el.dataset.anim, bubbleUntil: s.bubbleUntil || 0 })); },
  walk: function (id, fx, fy, tx, ty) { return walkPath(id, { x: fx, y: fy }, { x: tx, y: ty }); },
  project: function (id, x, y) { return projectWalk(id, x, y); },
  bgm: function () { return { key: snd.key, src: snd.cur ? snd.cur.src.split('/').pop() : '', paused: snd.cur ? snd.cur.paused : null, t: snd.cur ? Math.round((snd.cur.currentTime || 0) * 100) / 100 : null, vol: snd.cur ? snd.cur.volume : null, duck: snd.duck, sound: G.prefs.sound, blocked: !!snd.blocked }; },
  sfx: function (k) { sfx(k); return String(k); },
  audioCtx: function () { const c = ac(); return c ? c.state : 'none'; },
  goto: function (ch, scene, phase) { if (typeof ch === 'number') { G.ch = clamp(ch, 0, CHAPTERS.length - 1); G.scene = clamp(scene | 0, 0, curChapter().scenes.length - 1); } G.phase = phase || 'scene'; G.tab = 'story'; renderAll(); if (G.phase === 'scene') sceneCues(); },
  openIf: function (id) { openIf(id); }, openIfBook: function () { openIfBook(); }, closeIf: function () { closeIf(); }, openIfStore: function (ch) { openIfStore(ch); return { open: !ifModal.hidden && ifStoreOpen, chapter: ifStoreCh }; },
  ifStore: function () { const cards = ifModal.querySelectorAll('.ifs-card'); return { open: !ifModal.hidden && ifStoreOpen, chapter: ifStoreCh, chapters: IFSTORE_CH.length, total: IFSTORE_TOTAL, cards: cards.length, sheetTitle: (ifModal.querySelector('.if-title') ? ifModal.querySelector('.if-title').textContent : ''), firstQuestion: cards.length ? cards[0].querySelector('.ifs-q').textContent : '', hasBible: !!ifModal.querySelector('.ifs-bible'), hasCompare: !!ifModal.querySelector('.ifs-compare-box') }; },
  card: function () { const p = $('#panel'), sc = $('#cardScrim'), ex = $('#btnExpand'); const cw = $('#choices'); const pr = p ? p.getBoundingClientRect() : null; const sr = stageWrap ? stageWrap.getBoundingClientRect() : null; const vh = innerHeight || 1; return { open: G.cardOpen, shown: app.dataset.card === '1', collapsed: app.dataset.collapsed === '1', mode: app.dataset.cardmode || '', scrim: !!sc && !sc.hidden, panelVisible: !!(p && p.getClientRects().length), expandVisible: !!(ex && ex.getClientRects().length), width: pr ? Math.round(pr.width) : 0, height: pr ? Math.round(pr.height) : 0, rect: pr ? { left: Math.round(pr.left), top: Math.round(pr.top), right: Math.round(pr.right), bottom: Math.round(pr.bottom), w: Math.round(pr.width), h: Math.round(pr.height), hPct: Math.round(pr.height / vh * 1000) / 10 } : null, stage: sr ? { top: Math.round(sr.top), h: Math.round(sr.height), hPct: Math.round(sr.height / vh * 1000) / 10 } : null, dockH: G._dockH || 0, dockHead: (function () { const t = $('#dockTitle'), w = $('#dockWho'); return { title: t ? t.textContent : '', who: w ? w.textContent : '' }; })(), spotPillVisible: !!(spotPill && !spotPill.hidden && spotPill.getClientRects().length), hasChoice: !!document.querySelector('#panel [data-choice]'), choicesPending: !!(cw && cw.classList.contains('pending')), choicesOpacity: cw ? +getComputedStyle(cw).opacity : null, choicesRevealMs: choicesRevealMs, choicesCount: cw ? cw.querySelectorAll('[data-choice]').length : 0, hasAdvance: !!document.querySelector('#panelScroll #btnAdvance'), tab: G.tab }; },
  dock: function () { const p = $('#panel'), sr = stageWrap.getBoundingClientRect(); const pr = p && p.getClientRects().length ? p.getBoundingClientRect() : null; const vh = innerHeight || 1; const hd = $('#hud'); const hr = hd ? hd.getBoundingClientRect() : null; const fl = floatsEl ? floatsEl.getBoundingClientRect() : null; return { mode: app.dataset.cardmode || '', open: app.dataset.card === '1', dockH: G._dockH || 0, panel: pr ? { top: Math.round(pr.top), h: Math.round(pr.height), hPct: Math.round(pr.height / vh * 1000) / 10, wPct: Math.round(pr.width / (innerWidth || 1) * 1000) / 10 } : null, stage: { top: Math.round(sr.top), h: Math.round(sr.height), hPct: Math.round(sr.height / vh * 1000) / 10 }, scrim: app.dataset.scrim === '1', spotPill: !!(spotPill && !spotPill.hidden && spotPill.getClientRects().length), toastTop: toastEl ? getComputedStyle(toastEl).bottom : '', floats: { top: fl ? Math.round(fl.top) : null, hudBottom: hr ? Math.round(hr.bottom) : null, overlapHud: !!(fl && hr && fl.top < hr.bottom - 1 && fl.height > 0) }, unlocked: proUnlocked }; },
  react: function () { return { last: lastReact, focus: stageFocus ? Object.assign({}, stageFocus, { active: performance.now() < stageFocus.until }) : null, tone: app.dataset.tone || '', mood: app.dataset.mood || '', camTarget: camTarget(), cam: { x: cam.x, y: cam.y, s: cam.s }, nps: npcState.map(function (s) { return { id: s.def.id, face: s.face, anim: s.el.dataset.anim }; }) }; },
  actorScreen: function () { if (!actorVisible() || actorEl.hidden) return null; const r = actorEl.getBoundingClientRect(), sr = stageWrap.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), centerY: Math.round((r.top + r.bottom) / 2), stageTop: Math.round(sr.top), stageBottom: Math.round(sr.bottom), inStage: r.bottom <= sr.bottom + 1 && r.top >= sr.top - 1, cx: Math.round((r.left + r.right) / 2), left: Math.round(r.left), right: Math.round(r.right) }; },
  reactTable: function () { const out = {}; Object.keys(CHOICE_REACT).forEach(function (k) { out[k] = CHOICE_REACT[k]; }); return out; },
  reactFor: function (ch, sc, ci) { const chd = CHAPTERS[clamp(ch | 0, 0, CHAPTERS.length - 1)]; const c = chd.scenes[clamp(sc | 0, 0, chd.scenes.length - 1)].choices[clamp(ci | 0, 0, 2)]; return reactForChoice(c, ci); },
  focusAt: function (ch, sc) { return focusForScene(ch, sc); },
  constraints: function () { const id = curView().id; const d = doorClamp(id, actor.x, actor.y); const t = trunkClamp(id, actor.x, actor.y); return { id: id, x: actor.x, y: actor.y, doorHit: !!d.hit, trunkHit: !!t.hit }; },
  viewMode: function () { return { mode: app.dataset.view || 'third', pov: G.prefs.view === 'pov', btn: !!btnView && !!btnView.getClientRects().length, btnText: btnView ? btnView.innerText.replace(/\s+/g, ' ').trim() : '', actorOpacity: actorEl ? +getComputedStyle(actorEl).opacity : null, zoom: cam.s, edenpov: app.dataset.edenpov === '1', eye: edenEyeVisible() }; },
  godWord: function () { const d = $('#divine'); return { busy: godWordBusy(), key: godWordKey || '', attr: app.dataset.godword || '', visible: !!(d && !d.hidden && d.getClientRects().length), on: !!(d && d.classList.contains('on')), word: !!(d && d.classList.contains('word')), header: divRef ? divRef.textContent : '', say: divSay ? divSay.innerText.replace(/\s+/g, ' ').trim() : '', lines: Array.from(document.querySelectorAll('#divSay .dw-line')).map(function (e) { return e.textContent; }), card: !!G.cardOpen, optionalDubs: Object.keys(OPTIONAL_DUBS) }; },
  explore: function (i, back) { enterExplore(i | 0, back || 'title'); },
  checkpoint: function () { finishGenesis(); },
  future: function () { return { enabled: !!(FUTURE_ENDINGS && FUTURE_ENDINGS.enabled), scenes: Object.keys((FUTURE_ENDINGS && FUTURE_ENDINGS.scenes) || {}), bg: ['heaven.webp', 'hell.webp'] }; },
  rotate: function () { toggleRotate(); return app.dataset.rotate === '1'; },
  walkInfo: function (id) { const g = walkGraph(id), wc = walkComp(id); let mx = -1; for (let i = 0; i < wc.comp.length; i++) if (wc.comp[i] > mx) mx = wc.comp[i]; return { nodes: g.nodes.length, lines: g.lines.length, comps: mx + 1 }; },
  local: function (cx, cy) { return localPoint(cx, cy); },
  pro: function () {
    const A = $('#proSegA'), B = $('#proSegB'), v = proVideoEl(), an = $('#proAnim'), pc = $('#proCard');
    const curBeat = G.proBeat | 0, ct = v ? Math.round((v.currentTime || 0) * 100) / 100 : null;
    const dotsEl = $('#proDots');
    return { beat: G.proBeat, beats: PROLOGUE_BEATS.length, clips: PRO_CLIPS.length, card: proIsCard(curBeat), cardShown: !!(pc && getComputedStyle(pc).display !== 'none'),
      cardText: (pc && getComputedStyle(pc).display !== 'none') ? pc.innerText.replace(/\s+/g, ' ').trim() : '', subHidden: !$('#proSub') || $('#proSub').hidden,
      a: A ? A.innerText.replace(/\s+/g, ' ').trim() : '', b: B ? B.innerText.replace(/\s+/g, ' ').trim() : '', showA: !!(A && A.classList.contains('show')), showB: !!(B && B.classList.contains('show')),
      aOp: A ? Math.round((+getComputedStyle(A).opacity) * 100) / 100 : null, bOp: B ? Math.round((+getComputedStyle(B).opacity) * 100) / 100 : null,
      bar: document.querySelector('#proSub .pro-bar') ? 'present' : '', hasBar: !!document.querySelector('#proSub .pro-bar'), fxHidden: !$('#proFx') || $('#proFx').hidden, animVisible: !!an && !an.hidden, animSrc: an ? (an.getAttribute('src') || '') : '',
      videoCount: document.querySelectorAll('#proVideo, #proVideoB').length, allVideos: document.querySelectorAll('video').length, videoVisible: !!v && !v.hidden && app.dataset.screen === 'prologue',
      videoSrc: v ? String(v.currentSrc || v.src || '').split('/').pop() : '', videoTime: ct, videoDuration: v && isFinite(v.duration) ? Math.round(v.duration * 100) / 100 : null,
      videoEnded: v ? v.ended : null, videoPaused: v ? v.paused : null, videoReady: v ? v.readyState : null, videoMuted: v ? v.muted : null, videoSeeking: v ? v.seeking : null, videoErr: v && v.error ? v.error.code : 0,
      beatTs: PRO_BEAT_TS.slice(), fullDur: PRO_FULL_DUR, beatAtTime: ct != null ? proBeatAt(ct) : -1, subWant: proSubWant, subBeat: proSubBeat, subSecond: proSubSecond, subActive: proSubActive,
      dots: dotsEl ? dotsEl.children.length : 0, dotOn: dotsEl ? Array.from(dotsEl.children).findIndex(function (x) { return x.classList.contains('on'); }) : -1,
      nextLabel: $('#btnProNext') ? $('#btnProNext').textContent : '', unlocked: proUnlocked, failed: proVidFailed, activeBeat: proVidActiveBeat,
      proCanvas: (function () { const c = $('#proCanvas'); return c ? { w: c.width, h: c.height, dprIs1: c.width <= (world.clientWidth || 1) } : null; })(),
      log: proSwapLog.slice(-40), subLog: proSwapLog.filter(function (x) { return x.ev === 'sub'; }).slice(-12),
      events: proSwapLog.filter(function (x) { return x.ev === 'play' || x.ev === 'ended' || x.ev === 'beat' || x.ev === 'seek' || x.ev === 'activate' || x.ev === 'play-blocked' || x.ev === 'stall-skip' || x.ev === 'fallback' || x.ev === 'video-error'; }).slice(-24),
      stalls: proSwapLog.filter(function (x) { return x.ev === 'waiting' || x.ev === 'stalled'; }).length,
      swapLog: proSwapLog.slice(-24) };
  },
  pins: function () { return Array.from(document.querySelectorAll('#pins .pin')).map(function (el) { return { i: +el.dataset.i, gone: el.classList.contains('gone'), opacity: getComputedStyle(el).opacity }; }); },
  title: function () { const ts = $('#titleScreen'); return { visible: !!(ts && !ts.hidden), buttons: Array.from(document.querySelectorAll('#titleScreen button')).filter(function (b) { return !b.hidden && getComputedStyle(b).display !== 'none'; }).map(function (b) { const r = b.getBoundingClientRect(); return { id: b.id, text: b.innerText.replace(/\s+/g, ' ').trim(), w: Math.round(Math.min(r.width, r.height)), visible: !!(b.getClientRects().length) }; }).filter(function (b) { return b.visible; }) }; },
  occ: function () { return Array.from(document.querySelectorAll('#world > .fgocc')).map(function (e) { const it = occItems.find(function (x) { return x.cv === e; }) || {}; return { id: it.id || '', base: it.base || 0, z: e.style.zIndex, box: it.box || null, mask: it.def ? it.def.mask : '', hasMask: !!it.mask, drawn: it.drawn || 0, w: e.width, h: e.height }; }); },
  voice: function () { return { key: voice.key, src: voice.el ? String(voice.el.currentSrc || voice.el.src || '').split('/').pop() : '', playing: voice.playing, paused: voice.el ? voice.el.paused : null, t: voice.el ? Math.round(voice.el.currentTime * 100) / 100 : null, dur: voice.el && isFinite(voice.el.duration) ? Math.round(voice.el.duration * 100) / 100 : null, duck: !!snd.duck, bgmKey: snd.key, bgmVol: snd.cur ? Math.round(snd.cur.volume * 1000) / 1000 : null, bgmBase: snd.vol, ratio: (snd.cur && snd.vol) ? Math.round((snd.cur.volume / snd.vol) * 100) / 100 : null, ok: Object.assign({}, voice.ok), fail: Object.assign({}, voice.fail), log: voice.log.slice(-14) }; },
  pov: function () { const pb = $('#povBeat'); const ra = _seenCue['pov:riseAt'] || 0, ha = _seenCue['pov:hiddenAt'] || 0; return { on: !!(pb && !pb.hidden), out: !!(pb && pb.classList.contains('out')), riseAt: ra, hiddenAt: ha, riseMs: (ra && ha) ? (ha - ra) : null, sinceRise: ra ? Math.round(performance.now() - ra) : -1, riseCfg: { ms: POV_RISE_MS, arrive: POV_RISE_MS + 80 } }; },
  trunk: function (id, x, y) { return trunkClamp(id || curView().id, x, y); },
  cue: function () { const fx = $('#sceneFx'); const pb = $('#povBeat'); const ob = $('#objBanner'); const mo = $('#monologue'); const ac = $('#actionCue'); const bc = $('#bgCueFx'); const pg = document.querySelector('#povBeat .pov-ground'); const ph = document.querySelector('#povBeat .pov-hands'); const cq = curCue(); return { fxOn: !!(fx && !fx.hidden && fx.classList.contains('on')), fxHidden: !fx || fx.hidden, actorCue: actorEl.classList.contains('cue-hands'), povOn: !!(pb && !pb.hidden), povOpen: !!(pb && pb.classList.contains('open')), povOut: !!(pb && pb.classList.contains('out')), povQa: (function () { const q = document.querySelector('#povBeat .pov-qa'); return q ? Math.round((+getComputedStyle(q).opacity) * 100) / 100 : null; })(), povBtn: !!(document.getElementById('btnPovAnswer') && document.getElementById('btnPovAnswer').getClientRects().length), ifs: (function () { const st = $('#ifStage'), sw = $('#stageWrap'); return { open: !!(st && !st.hidden), mood: sw ? (sw.getAttribute('data-if-mood') || '') : '', ending: !!(st && st.classList.contains('ending')), q: $('#ifStageQ') ? $('#ifStageQ').textContent : '', story: $('#ifStageStory') ? $('#ifStageStory').textContent : '', end: ($('#ifStageEnd') && !$('#ifStageEnd').hidden) ? $('#ifStageEnd').textContent : '', buttons: Array.from(document.querySelectorAll('#ifStageActions button')).map(function (b) { return b.textContent; }), badge: document.querySelector('#ifStage .ifs-badge') ? document.querySelector('#ifStage .ifs-badge').innerText.replace(/\s+/g, ' ').trim() : '' }; })(), quiet: (function () { const q = $('#quietPause'); return { on: !!(q && !q.hidden && q.classList.contains('on')), line: $('#quietPauseLine') ? $('#quietPauseLine').textContent : '' }; })(), eve: (function () { const eb = $('#eveBeat'), ev = $('#eveVideo'), ea = $('#eveAnim'); return { on: !!(eb && !eb.hidden), cls: eb ? eb.className : '', video: ev ? { vis: !!(ev && !ev.hidden && ev.getClientRects().length), src: ev ? String(ev.currentSrc || ev.src || '').split('/').pop() : '', t: ev ? Math.round((ev.currentTime || 0) * 100) / 100 : null, dur: ev && isFinite(ev.duration) ? Math.round(ev.duration * 100) / 100 : null, loop: ev ? ev.loop : null, ended: ev ? ev.ended : null, paused: ev ? ev.paused : null } : null, anim: ea ? { vis: !!(ea && !ea.hidden && ea.getClientRects().length), src: ea ? (ea.getAttribute('src') || '') : '' } : null, skip: !!(document.getElementById('btnEveSkip') && document.getElementById('btnEveSkip').getClientRects().length) }; })(), povGroundSrc: pg ? (pg.getAttribute('src') || '') : '', povHandsSrc: ph ? (ph.getAttribute('src') || '') : '', povGroundOpacity: pg ? Math.round((+getComputedStyle(pg.closest('.pov-ground-wrap') || pg).opacity) * 100) / 100 : null, povWrapFilter: pg ? (getComputedStyle(pg.closest('.pov-ground-wrap') || pg).filter || '') : '', povFocusOpacity: pg ? Math.round((+getComputedStyle(pg.closest('.pov-ground-wrap') || pg, '::after').opacity) * 100) / 100 : null, povFocusFilter: pg ? (getComputedStyle(pg.closest('.pov-ground-wrap') || pg, '::after').filter || '') : '', povWrapTransform: pg ? (getComputedStyle(pg.closest('.pov-ground-wrap') || pg).transform || '') : '', povHandsOpacity: ph ? Math.round((+getComputedStyle(ph).opacity) * 100) / 100 : null, banner: ob && !ob.hidden ? ob.innerText.replace(/\s+/g, ' ').trim() : null, mono: mo && !mo.hidden ? mo.innerText.replace(/\s+/g, ' ').trim() : null, actionCue: ac && !ac.hidden ? ac.innerText.replace(/\s+/g, ' ').trim() : null, shot: app.dataset.shot || '', bgcue: app.dataset.bgcue || '', bgcueFxOn: !!(bc && !bc.hidden), shotFxOn: !!(shotFxEl && !shotFxEl.hidden), cueNo: cq ? cq.no : null, cueMode: cq ? cq.camera_mode : null, zoom: Math.round(cam.s * 1000) / 1000, bubble: !actorBubble.hidden ? actorBubble.textContent : null, questPill: questPill ? (!questPill.hidden ? questPill.innerText.trim() : null) : null, qhalo: questHalo && !questHalo.hidden ? { x: questHalo.style.left, y: questHalo.style.top } : null, sceneAnim: (function () { const a = $('#sceneAnim'); return a ? { hidden: a.hidden, src: (a.getAttribute('src') || '') } : null; })() }; },
  figs: function () { const vis = el => !!(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && +getComputedStyle(el).opacity > 0.01); return { npcs: $$('#npcs .npc').length, npcsVisible: $$('#npcs .npc').filter(vis).length, actorVisible: vis(actorEl), actorFigVisible: vis(actorFig), pins: $$('#pins .pin').length, bubbles: $$('.actor-bubble, .npc-bubble').filter(function (b) { return !b.hidden && b.getClientRects().length; }).length }; },
  /* ---- 2차 통합 패치 검증용 ---- */
  stageDir: function () {
    const cv = $('#ambientFx'), mf = $('#moodFx'), st = stageDirNow();
    const key = stageDirId();
    const cfg = st && st.ambient_fx ? st.ambient_fx.reduce(function (a, f) { return a + (f.count | 0); }, 0) : 0;
    return { stage: key, mapped: key ? (SDIR_MAP[curView().id] || '') : '', on: SD.on, particles: SD.count, configured: cfg, types: SD.types.slice(),
      cap: SDIR_RENDER.max_particles || 40, fpsCap: SDIR_RENDER.fps_cap || 30, blend: SDIR_RENDER.particle_blend || 'source-over',
      reduced: proReduce(), lowEnd: lowEndDevice(), dpr: SD.dpr, canvas: cv ? { w: cv.width, h: cv.height, hidden: cv.hidden } : null,
      mood: SD.mood, palette: SD.palette ? Object.assign({}, SD.palette) : null, hasStage: !!st,
      moodFx: mf ? { opacity: mf.style.opacity, bg: mf.style.backgroundColor, blend: mf.style.mixBlendMode, mood: mf.dataset.mood || '', tempK: mf.dataset.tempK || '' } : null,
      lastBeat: SD.lastBeat ? Object.assign({}, SD.lastBeat) : null, lastOutro: SD.lastOutro ? Object.assign({}, SD.lastOutro) : null,
      stages: Object.keys(SDIR_STAGES), map: SDIR_MAP };
  },
  keyDub: function () {
    const kd = currentKeyDub(), btn = $('#btnDubReplay'), v = voice;
    return { ch: G.ch, scene: G.scene, key: kd ? kd.key : '', file: kd ? kd.file : '', title: kd ? kd.title : '',
      btnVisible: !!(btn && !btn.hidden && btn.getClientRects().length), btnText: btn ? btn.innerText.replace(/\s+/g, ' ').trim() : '',
      dataKey: app.dataset.keydub || '', playing: v.key === (kd && kd.key) && v.playing, voiceKey: v.key, voiceSrc: v.el ? String(v.el.currentSrc || v.el.src || '').split('/').pop() : '',
      duck: !!snd.duck, ratio: (snd.cur && snd.vol) ? Math.round((snd.cur.volume / snd.vol) * 100) / 100 : null,
      files: Object.keys(DUB_FILES).length, keyFiles: KEY_DUBS.map(function (k) { return DUB_FILES[k.key] || ''; }) };
  },
  chVerse: function () {
    const el = $('#chVerse'); const t = $('#chVerseText'), r = $('#chVerseRef'), k = $('#chVerseKicker');
    return { on: outro.on, visible: !!(el && !el.hidden && el.getClientRects().length), onClass: !!(el && el.classList.contains('on')), ch: outro.ch, dur: outro.dur,
      kicker: k ? k.textContent : '', text: t ? t.textContent : '', ref: r ? r.textContent : '', zoom: Math.round(cam.s * 1000) / 1000, auto: outro.auto, clicked: outro.clicked, data: app.dataset.chverse || '',
      last: SD.lastOutro ? Object.assign({}, SD.lastOutro) : null, verses: Object.keys(CHAPTER_VERSES) };
  },
  memory: function () {
    const box = $('#ifMemory'), st = $('#ifStage');
    return { points: TURNING_IF_IDS.slice(), open: memState.open, ifId: memState.ifId, tab: memState.tab, text: memState.text,
      boxVisible: !!(box && !box.hidden && box.getClientRects().length), composing: !!(st && st.classList.contains('composing')),
      tabs: MEMORY_TABS.map(function (t) { return t.label; }),
      rec: (function () { const mp = MEMORY_POINTS[memState.ifId] || {}; return (mp.rec && mp.rec[memState.tab]) || ''; })(),
      inputValue: (function () { const i = $('#ifmInput'); return i ? i.value : ''; })(),
      memories: (G.memories || []).slice(), stored: readLS(LSK.memories, []), afterglow: lastAfterglow ? Object.assign({}, lastAfterglow) : null,
      journalMem: (G.journal || []).filter(function (j) { return j.kind === 'memory'; }).slice(-12), journalCount: (G.journal || []).length,
      afterBannerVisible: (function () { const e = $('#afterBanner'); return !!(e && !e.hidden && e.getClientRects().length); })(),
      afterBannerText: (function () { const e = $('#afterBanner'); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; })() };
  },
  ending: function () {
    const panel = $('#panel'), ps = $('#panelScroll');
    const st = G.phase === 'checkpoint' ? endingStats() : null;
    const btns = ps ? Array.from(ps.querySelectorAll('.cp-actions button, .cp-ifstore-row button')).map(function (b) { return b.innerText.replace(/\s+/g, ' ').trim(); }) : [];
    const sc = $('#cardScrim');
    return { phase: G.phase, ending: app.dataset.ending === '1', mode: app.dataset.cardmode || '', cardOpen: !!G.cardOpen, cardShown: app.dataset.card === '1',
      panelH: panel && panel.getClientRects().length ? Math.round(panel.getBoundingClientRect().height) : 0,
      scrim: !!(sc && !sc.hidden), zoom: Math.round(cam.s * 1000) / 1000, stats: st,
      hasVerse: !!(ps && ps.querySelector('#cpEndingVerse')), verseText: (ps && ps.querySelector('#cpEndingVerse p')) ? ps.querySelector('#cpEndingVerse p').textContent : '',
      verseRef: (ps && ps.querySelector('#cpEndingVerse small')) ? ps.querySelector('#cpEndingVerse small').textContent : '',
      hasMemories: !!(ps && ps.querySelector('#cpMemories')), memCount: ps ? ps.querySelectorAll('#cpMemories .cp-mem').length : 0,
      openEnding: (ps && ps.querySelector('#cpOpenEnding')) ? ps.querySelector('#cpOpenEnding').textContent : '',
      buttons: btns, panelText: ps ? ps.innerText.replace(/\s+/g, ' ').trim().slice(0, 900) : '' };
  },
  edenScene: function () {
    const bg = $('#edenBg'), a = $('#edenBgA'), b = $('#edenBgB'), cutLayer = $('#edenCut');
    const vis = function (el) { return !!(el && !el.hidden && el.getClientRects().length && getComputedStyle(el).display !== 'none' && +getComputedStyle(el).opacity > 0.05); };
    const rect = function (el) { const r = localRect(el); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
    const active = (a && a.classList.contains('on')) ? a : ((b && b.classList.contains('on')) ? b : null);
    const stickers = Array.from(document.querySelectorAll('#edenScene img, #edenScene span, #esDeer, #esSheep, #esBird, #esEveCalm, #esEveCurious, #esEveSorrow, #esSerpentHide, #esSerpentDown, #esHandRest, #esHandReach')).filter(vis);
    return { clearing: edenClearingOn(), bgOn: !!(bg && bg.classList.contains('on')),
      bgSrc: active ? (active.getAttribute('src') || '') : '',
      bgSrcA: a ? (a.getAttribute('src') || '') : '', bgSrcB: b ? (b.getAttribute('src') || '') : '',
      artKey: bg ? (bg.dataset.art || '') : '',
      zoom: bg ? (Array.from(bg.classList).filter(function (c) { return c.indexOf('zoom-') === 0; })[0] || '') : '',
      gaze: !!(bg && bg.classList.contains('gaze')),
      natureHidden: (function () { const n = $('#edenNature'); return !n || getComputedStyle(n).display === 'none'; })(),
      stickerCount: stickers.length,
      stickerIds: stickers.map(function (e) { return e.id || e.className; }),
      edenSceneInDom: !!document.getElementById('edenScene'),
      cut: (function () { const l = cutLayer; return { hidden: !l || l.hidden, step: l ? (l.dataset.step || '') : '', stepId: l ? (l.dataset.stepId || '') : '', text: ($('#edenCutText') || {}).textContent || '', ref: ($('#edenCutRef') || {}).textContent || '', hintVisible: (function () { const h = $('#edenCutHint'); return !!(h && !h.hidden && h.getClientRects().length); })() }; })(),
      cutActive: edenCut ? { id: edenCut.id, i: edenCut.i, total: edenCut.steps.length, art: edenCut.art || '', zoom: edenCut.zoom || '' } : null,
      el: {} };
  },
  bridge: function () {
    const el = $('#bridgeSeq'), img = $('#bridgeImg');
    const txt = function (id) { const e = $(id); return e ? e.textContent : ''; };
    return { on: bridge.on, i: bridge.i, total: BRIDGE_STEPS.length, step: el ? (el.dataset.step || '') : '',
      visible: !!(el && !el.hidden && el.getClientRects().length), onClass: !!(el && el.classList.contains('on')), dataAttr: app.dataset.bridge || '',
      img: img ? (img.getAttribute('src') || '') : '', kicker: txt('#bridgeKicker'), stepTxt: txt('#bridgeStep'), title: txt('#bridgeTitle'), text: txt('#bridgeText'), verse: txt('#bridgeVerse'), next: txt('#btnBridgeNext'),
      cardVisible: !!(el && el.querySelector('.br-card') && el.querySelector('.br-card').getClientRects().length),
      skipVisible: !!(document.getElementById('btnBridgeSkip') && document.getElementById('btnBridgeSkip').getClientRects().length),
      steps: BRIDGE_STEPS.map(function (s) { return s.id; }) };
  },
  kf: function () {
    const layer = $('#kfStage'), a = $('#kfA'), b = $('#kfB');
    /* 5단계-D: 크로스페이드 중에는 두 레이어가 잠시 함께 .on —— 위에 쌓인(z-index 높은) 새 레이어를 활성으로 본다 */
    const ons = [a, b].filter(function (im) { return !!(im && im.classList.contains('on')); });
    ons.sort(function (x, y) { return (+getComputedStyle(y).zIndex || 0) - (+getComputedStyle(x).zIndex || 0); });
    const act = ons[0] || null;
    const cs = act ? getComputedStyle(act) : null;
    const lcs = layer ? getComputedStyle(layer) : null;
    return { has: !!layer, on: !!(layer && layer.classList.contains('on')), shown: !!(layer && layer.getClientRects().length && lcs && lcs.display !== 'none' && (+lcs.opacity > 0.05)),
      attr: app.dataset.kf || '', pause: app.dataset.kfpause || '', id: act ? (act.dataset.kfId || '') : '', kind: act ? (act.dataset.kfKind || '') : '', wantId: layer ? (layer.dataset.kfId || '') : '',
      src: act ? (act.getAttribute('src') || '') : '', srcA: a ? (a.getAttribute('src') || '') : '', srcB: b ? (b.getAttribute('src') || '') : '',
      aOn: !!(a && a.classList.contains('on')), bOn: !!(b && b.classList.contains('on')),
      complete: !!(act && act.complete), natural: act ? (act.naturalWidth || 0) : 0, opacity: act ? Math.round((+getComputedStyle(act).opacity) * 100) / 100 : 0,
      layerOpacity: layer ? Math.round((+lcs.opacity) * 100) / 100 : 0, display: lcs ? lcs.display : '',
      motion: act ? (act.dataset.kfMotion || '') : '', anim: (cs && cs.animationName) || '', filter: (cs && cs.filter) || '',
      playState: cs ? cs.animationPlayState : '', preset: kfPresetNow, curUrl: kfCurUrl, manifest: !!KFM, records: Object.keys(KF_REC).length, reduced: kfReduced() };
  },
  sceneBridge: function () {
    const el = $('#sceneBridge'); const cs = el ? getComputedStyle(el) : null;
    const r = el && el.getClientRects().length ? el.getBoundingClientRect() : null;
    return { active: sbActive, hidden: !el || el.hidden, visible: !!(r && r.width > 0 && r.height > 0 && cs && cs.display !== 'none'), on: !!(el && el.classList.contains('on')),
      opacity: cs ? Math.round((+cs.opacity) * 100) / 100 : 0, kind: el ? (el.dataset.sbKind || '') : '', frame: el ? (el.dataset.sbFrame || '') : '',
      kicker: sbKicker ? sbKicker.textContent : '', title: sbTitle ? sbTitle.textContent : '', sub: sbSub ? sbSub.textContent : '',
      info: sbInfo ? Object.assign({}, sbInfo) : null, lastKey: sbLastKey, dataAttr: app.dataset.sceneBridge || '',
      manifest: !!CONT_MAN, records: Object.keys(CONT_REC).length, holdMs: SB_HOLD_MS, reduced: sbReduced() };
  },
  beats: function () {
    const el = $('#kfBeats'); const cs = el ? getComputedStyle(el) : null;
    const r = el && el.getClientRects().length ? el.getBoundingClientRect() : null;
    const sid = el ? (el.dataset.scene || '') : ''; const list = sid ? kfBeatsFor(sid) : null;
    const cap = el ? el.querySelector('.kb-cap') : null;
    return { present: !!el, visible: !!(r && r.width > 0 && r.height > 0 && cs && cs.display !== 'none'), scene: sid, active: el ? +(el.dataset.active || -1) : -1, beats: el ? +(el.dataset.beats || 0) : 0,
      open: !!(el && el.dataset.open === '1'), labels: list ? list.map(function (b) { return b.label; }) : [], texts: list ? list.map(function (b) { return b.text; }) : [],
      chips: el ? $$('.kb-b', el).map(function (b) { return { i: +b.dataset.i, label: b.textContent.trim(), on: b.classList.contains('on'), done: b.classList.contains('done') }; }) : [],
      caption: cap ? cap.textContent : '', frameTag: el && el.querySelector('.kb-frame') ? el.querySelector('.kb-frame').textContent : '',
      frameKind: el && el.querySelector('.kb-frame') ? (el.querySelector('.kb-frame').dataset.kind || '') : '', note: el && el.querySelector('.kb-note') ? el.querySelector('.kb-note').textContent : '',
      steps: el && el.querySelector('.kb-steps') ? el.querySelector('.kb-steps').textContent : '', h: r ? Math.round(r.height) : 0, stateKey: kfBeatKey, idx: kfBeatIdx };
  },
  ifPilot: function () {
    const st = $('#ifStage');
    const txt = function (sel) { const e = document.querySelector(sel); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; };
    return { open: !!(st && !st.hidden), step: (ifPilot && ifPilot.step) || '', sceneId: ifPilot ? ifPilot.sceneId : '', branchId: ifPilot ? ifPilot.branchId : '', followupId: ifPilot ? ifPilot.followupId : '', source: ifPilot ? ifPilot.source : '',
      imagVisible: (function () { const e = $('#ifStageImag'); return !!(e && !e.hidden && e.getClientRects().length); })(), imagText: txt('#ifStageImag'),
      q: txt('#ifStageQ'), story: txt('#ifStageStory'), outcomeLabel: txt('#ifStageOutcomeLabel'),
      followPrompt: txt('#ifStageFollowPrompt'), followVisible: (function () { const e = $('#ifStageFollow'); return !!(e && !e.hidden && e.getClientRects().length); })(),
      followBtns: Array.from(document.querySelectorAll('#ifStageFollowBtns button')).map(function (b) { return { id: b.dataset.id, text: b.innerText.replace(/\s+/g, ' ').trim() }; }),
      reactVisible: (function () { const e = $('#ifStageReact'); return !!(e && !e.hidden && e.getClientRects().length); })(), reactKicker: txt('#ifStageReactKicker'), reactText: txt('#ifStageReactText'),
      end: (function () { const e = $('#ifStageEnd'); return (e && !e.hidden) ? e.textContent : ''; })(),
      actions: Array.from(document.querySelectorAll('#ifStageActions button')).map(function (b) { return { act: b.dataset.ifp || b.dataset.ifstage || '', text: b.innerText.replace(/\s+/g, ' ').trim() }; }) };
  },
  ifAll: function () {
    const ids = IFPILOT_STAGE_ORDER.slice(); const scenes = IFPILOT_SCENES; let branches = 0, followups = 0, withReaction = 0, withBothBeats = 0, missing = [];
    ids.forEach(function (id) {
      const sc = scenes[id]; if (!sc) { missing.push(id); return; }
      (sc.branches || []).forEach(function (b) { branches++; (b.followups || []).forEach(function (f) { followups++; if (f.reaction) withReaction++; if (f.portraitBeat && f.landscapeBeat) withBothBeats++; }); });
    });
    return { source: window.CLAY_IFALL ? 'CLAY_IFALL' : (window.CLAY_IFPILOT ? 'CLAY_IFPILOT' : ''), version: IFPILOT.version || 0,
      scenes: Object.keys(scenes).length, order: IFPILOT_ORDER.length, stageOrder: ids.length, branches: branches, followups: followups, withReaction: withReaction, withBothBeats: withBothBeats, missing: missing,
      first: ids[0], last: ids[ids.length - 1], chapterOfLast: scenes[ids[ids.length - 1]] ? scenes[ids[ids.length - 1]].chapter : null,
      viaLegacyAlias: !!(window.CLAY_IFPILOT && window.CLAY_IFALL && window.CLAY_IFPILOT === window.CLAY_IFALL), emotionChips: IFPILOT_EMOTIONS.length, journalKey: pjKey(), recall: pjRecall().pill || '' };
  },
  badge: function () {
    const st = $('#ifStage'); const b = st ? st.querySelector('.ifs-badge') : null;
    if (!b || !b.getClientRects().length) return null;
    const br = localRect(b); const out = { rect: { l: Math.round(br.left), t: Math.round(br.top), r: Math.round(br.right), b: Math.round(br.bottom) }, overlaps: [] };
    $$('#hud .chap-badge, #hud .step-pill, #hud .stat, #hudBtns .icon-btn').forEach(function (el) {
      if (!el.getClientRects().length) return; const r = localRect(el);
      const ox = Math.min(br.right, r.right) - Math.max(br.left, r.left), oy = Math.min(br.bottom, r.bottom) - Math.max(br.top, r.top);
      if (ox > 0 && oy > 0) out.overlaps.push({ id: el.id || el.className, ox: Math.round(ox), oy: Math.round(oy) });
    });
    return out;
  },
  pj: function () {
    const m = journalModal;
    return { key: pjKey(), stored: pjAll(), modalOpen: !!(m && !m.hidden), mode: pjState ? pjState.mode : '', returnTo: pjState ? pjState.returnTo : '',
      draft: (function () { const t = $('#pjmNote'); return t ? String(t.value || '') : ''; })(), stateNote: pjState ? (pjState.note || '') : '',
      emotions: (function () { return (m && !m.hidden) ? Array.from(m.querySelectorAll('.pjm-chip[aria-pressed="true"]')).map(function (b) { return b.dataset.v; }) : []; })(),
      modalText: m && !m.hidden ? m.innerText.replace(/\s+/g, ' ').trim().slice(0, 700) : '', journalEntries: $$('#panelScroll .pj-entry').length,
      recallPill: (function () { const e = $('#pjRecallPill'); return { present: !!e, visible: !!(e && e.getClientRects().length), text: e ? e.innerText.trim() : '' }; })(),
      atGenesis37: atGenesis37() };
  }
};

/* ============================================================
   boot
   ============================================================ */
loadPrefs();
loadSave();
bind();
try { if (window.matchMedia && (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(hover: none)').matches)) app.dataset.touch = '1'; } catch (e) {}
layout();
syncRotate();
syncViewUI();
G.phase = 'title'; G.tab = 'story';
renderAll();
requestAnimationFrame(loop);

})();
