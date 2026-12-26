/* ============================================================
   BOOKS 레지스트리 — 새 성경 권을 붙일 때 이 배열에 한 항목만 추가하면 됩니다.
   status: 'ready' (플레이 가능) | 'planned' (준비 중 카드로 표시)
   ============================================================ */
window.CLAY_BOOKS = [
 {
  "id": "genesis",
  "order": 1,
  "num": "창세기",
  "label": "제1권 · 창세기",
  "file": "data/genesis.js",
  "status": "ready",
  "note": "창세기 1–50장 완결 · 서막 천지창조 포함"
 },
 {
  "id": "exodus",
  "order": 2,
  "num": "출애굽기",
  "label": "제2권 · 출애굽기",
  "file": null,
  "status": "planned",
  "note": "다음 권 · 출애굽기 준비 중"
 }
];
