/* ============================================================
   IF 확장 파일럿 → 전체 확장 호환 별칭 (Stage 3)
   · 실제 데이터는 data/if_expansion_all.js (window.CLAY_IFALL) 에 있습니다.
   · 예전 이름 window.CLAY_IFPILOT 을 참조하는 코드가 있어도 같은 객체를 보도록 연결합니다.
   ============================================================ */
window.CLAY_IFPILOT = window.CLAY_IFALL || window.CLAY_IFPILOT || {
  version: 1, scenes: {}, order: [], stageOrder: [], choiceMap: {},
  emotionChips: ['억울함', '질투', '서운함', '인정받고 싶은 마음', '두려움', '감사', '궁금함'],
  journalKey: 'bible_clay_personal_journal_v1'
};
