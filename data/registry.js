/* ============================================================
   CLAY registry — 모든 성경 권(book)이 스스로 등록하는 아주 작은 레지스트리.
   새 권 파일(data/exodus.js 등)은 window.CLAY.registerBook({...}) 를 호출합니다.
   ============================================================ */
(function () {
  var CLAY = window.CLAY = window.CLAY || { books: [], byId: {}, prologue: null };
  CLAY.registerBook = function (def) {
    if (!def || !def.id) { try { console.warn('[CLAY] registerBook: id 가 없습니다'); } catch (e) {} return; }
    if (CLAY.byId[def.id]) return;
    def.chapters = def.chapters || [];
    CLAY.books.push(def);
    CLAY.byId[def.id] = def;
    if (def.prologue && !CLAY.prologue) CLAY.prologue = def.prologue;
  };
})();
