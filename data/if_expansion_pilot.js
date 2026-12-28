/* ============================================================
   IF 확장 파일럿 — 창세기 1~4장 (gen-01~gen-04: branches·outcome·followups·reaction)
   + 기록장 콜백 (gen-37: 가인 때 남긴 내 기록)
   · 원본: 창세기 1~50장 IF 확장 시나리오 JSON (gen-01~gen-04, gen-37)
   · 후속 반응 일부: 창세기 1~50장 시점과 선택 이후 진행 설계 MD
   · 모든 결과와 후속 반응은 성경 본문이 아닌 "상상 이야기"입니다.
   ============================================================ */
window.CLAY_IFPILOT = {
 "version": 1,
 "note": "IF 확장 파일럿 — 창세기 1~4장(gen-01~gen-04, gen-01..gen-04 branches + followup reactions)과 기록장 콜백용 창세기 37(gen-37). 출처: 창세기 1~50장 IF 확장 시나리오 JSON · 창세기 1~50장 시점과 선택 이후 진행 설계 MD. 모든 결과와 후속 반응은 성경 본문이 아닌 상상 이야기입니다.",
 "imaginaryBadge": "상상 이야기",
 "imaginaryNote": "성경 본문이 아닌, 만약의 이야기예요",
 "reactionKicker": "이어진 장면",
 "scriptureKicker": "성경 이야기",
 "emotionChips": [
  "억울함",
  "질투",
  "서운함",
  "인정받고 싶은 마음",
  "두려움",
  "감사",
  "궁금함"
 ],
 "journalKey": "bible_clay_personal_journal_v1",
 "journalPrompt": "그때 무엇이 가장 마음에 걸렸을까?",
 "order": [
  "gen-01",
  "gen-02",
  "gen-03",
  "gen-04",
  "gen-37"
 ],
 "stageOrder": [
  "gen-01",
  "gen-02",
  "gen-03",
  "gen-04"
 ],
 "choiceMap": {
  "eden_refuse_snake": {
   "sceneId": "gen-03",
   "branchId": "gen-03-1"
  }
 },
 "recall": {
  "fromGenesis": 4,
  "pill": "가인 때 남긴 내 기록 보기",
  "title": "가인 때 남긴 내 기록",
  "sub": "창세기 37 · 요셉의 형제들 앞에서 — 그때 가인의 자리에 두었던 내 생각을 다시 꺼내 봅니다.",
  "toChapterId": "jabbok",
  "toSceneTitle": "창세기 37 — 요셉의 꿈과 채색옷, 그리고 보디발에게"
 },
 "scenes": {
  "gen-01": {
   "id": "gen-01",
   "chapter": 1,
   "title": "빈손에서 첫 끼니",
   "pov": "사람",
   "observe": "열매 하나를 쪼개 씨가 든 속을 살핀다",
   "question": "내일 먹을 몫까지 지금 챙겨 둘까?",
   "branches": [
    {
     "id": "gen-01-1",
     "label": "익은 열매를 한꺼번에 따 둔다",
     "outcome": {
      "mood": "warning",
      "subtitle": "며칠 뒤 담아 둔 열매가 물러집니다. 손에 든 열매를 내려놓고 남은 것을 셉니다."
     },
     "followups": [
      {
       "id": "gen-01-1-a",
       "label": "무른 것을 골라 씨를 남긴다",
       "route": "reflection",
       "reaction": "무른 열매를 하나씩 열어 보니 단단한 씨가 고스란히 나옵니다. 손바닥에 모아 흙 곁에 내려놓습니다."
      },
      {
       "id": "gen-01-1-b",
       "label": "남은 것을 곁에 있는 사람과 나눈다",
       "route": "reflection",
       "reaction": "남은 열매를 반으로 나누자 곁에 있던 이의 얼굴이 환해집니다. 두 사람의 손에 오늘 몫이 들립니다."
      }
     ]
    },
    {
     "id": "gen-01-2",
     "label": "오늘 먹을 만큼 따고 씨를 심는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "한동안 흙만 보입니다. 작은 싹이 올라오자 그 앞에 쪼그려 앉습니다."
     },
     "followups": [
      {
       "id": "gen-01-2-a",
       "label": "싹을 둘러 작은 돌을 놓는다",
       "route": "reflection",
       "reaction": "작은 돌을 하나씩 올려 두르자 싹이 바람에 흔들리지 않습니다. 흙 위에 작은 울타리가 생깁니다."
      },
      {
       "id": "gen-01-2-b",
       "label": "곁에 있는 사람을 불러 함께 본다",
       "route": "reflection",
       "reaction": "부름에 곁의 사람이 와서 나란히 앉습니다. 두 그림자가 작은 싹 위로 길게 드리웁니다."
      }
     ]
    }
   ],
   "reflection": {
    "optional": true,
    "prompt": "그때 무엇이 가장 마음에 걸렸을까?",
    "actions": [
     "write",
     "replay",
     "return_to_scripture"
    ]
   },
   "scripture": {
    "reference": "창세기 1:29",
    "summary": "하나님은 씨 맺는 채소와 열매 맺는 나무를 사람에게 먹을거리로 주셨습니다.",
    "bridge": "안식의 저녁을 거쳐 동산의 첫 아침을 다시 비춘다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-02"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-02": {
   "id": "gen-02",
   "chapter": 2,
   "title": "동물에게 이름 붙이기",
   "pov": "아담",
   "observe": "두 동물이 비슷한 울음으로 다가온다",
   "question": "둘을 구별할 자신이 없는데 어떻게 부를까?",
   "branches": [
    {
     "id": "gen-02-1",
     "label": "잘못 부를까 봐 이름 붙이기를 미룬다",
     "outcome": {
      "mood": "warning",
      "subtitle": "어제 본 동물이 다시 옵니다. 부를 이름이 없어 손가락으로 가리킵니다."
     },
     "followups": [
      {
       "id": "gen-02-1-a",
       "label": "울음에 귀를 기울인다",
       "route": "reflection",
       "reaction": "눈을 감고 울음을 따라가 보니, 한 마리는 길게 울고 한 마리는 짧게 답합니다. 두 소리가 또렷이 갈라집니다."
      },
      {
       "id": "gen-02-1-b",
       "label": "가까이 오는 한 마리부터 부른다",
       "route": "reflection",
       "reaction": "가까이 온 한 마리의 얼굴을 마주 보자, 그 모습에서 이름이 먼저 떠오릅니다."
      }
     ]
    },
    {
     "id": "gen-02-2",
     "label": "비슷해 보이는 동물은 같은 이름으로 부른다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "같은 이름을 부르자 두 마리가 돌아봅니다. 가리키려던 한 마리를 찾아 발자국을 살핍니다."
     },
     "followups": [
      {
       "id": "gen-02-2-a",
       "label": "걸음걸이를 따라가 본다",
       "route": "reflection",
       "reaction": "한 마리는 발끝을 짧게 떼고 한 마리는 발을 넓게 디딥니다. 걸음마다 다른 발자국이 풀밭에 남습니다."
      },
      {
       "id": "gen-02-2-b",
       "label": "서로 다른 이름을 시험한다",
       "route": "reflection",
       "reaction": "한 마리에게 새 이름을 불러 보니 귀를 기울입니다. 다른 이름을 들은 두 마리가 서로 다른 얼굴로 돌아봅니다."
      }
     ]
    }
   ],
   "reflection": {
    "optional": true,
    "prompt": "그때 무엇이 가장 마음에 걸렸을까?",
    "actions": [
     "write",
     "replay",
     "return_to_scripture"
    ]
   },
   "scripture": {
    "reference": "창세기 2:19–20",
    "summary": "하나님이 동물들을 사람에게 데려오셨고, 사람은 저마다 이름을 붙였습니다.",
    "bridge": "함께 돌아가는 짐승 뒤에 혼자 남는다. 깊은 잠과 여자의 창조를 거쳐 둘이 동산을 걷는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-03"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-03": {
   "id": "gen-03",
   "chapter": 3,
   "title": "나무 앞에서",
   "pov": "여자",
   "observe": "뱀이 가지를 타고 내려온다. 곁에 남편이 있다",
   "question": "내가 들었던 말씀과 다른데, 누구에게 물어볼까?",
   "branches": [
    {
     "id": "gen-03-1",
     "label": "열매를 먹지 않고 돌아서서 하나님께 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "하와는 손을 거두고 나무에서 돌아섭니다. 열매는 가지에 남아 있습니다."
     },
     "followups": [
      {
       "id": "gen-03-1-a",
       "label": "남편에게 들은 말을 되짚어 본다",
       "route": "reflection",
       "reaction": "아담에게서 들은 “먹지 말라”는 말이 귓가에 다시 떠오릅니다. 남편이 곁에서 고개를 끄덕입니다."
      },
      {
       "id": "gen-03-1-b",
       "label": "함께 나무에서 멀어진다",
       "route": "reflection",
       "reaction": "두 사람의 발소리 뒤로 뱀의 목소리가 멎는다"
      }
     ]
    },
    {
     "id": "gen-03-2",
     "label": "먼저 혼자 맛보고 아담에게는 건네지 않는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "아담이 무슨 일이냐고 묻습니다. 하와는 한입 베어 문 열매를 든 채 대답하지 못합니다."
     },
     "followups": [
      {
       "id": "gen-03-2-a",
       "label": "내가 먹었다고 말한다",
       "route": "reflection",
       "reaction": "한입 베어 문 열매를 내밀고 “내가 먹었어요” 하고 말합니다. 아담의 눈이 열매로, 다시 하와의 얼굴로 옮겨 갑니다."
      },
      {
       "id": "gen-03-2-b",
       "label": "열매를 내려놓고 곁에 있어 달라고 한다",
       "route": "reflection",
       "reaction": "열매를 풀숲에 내려놓자 아담이 한 걸음 다가와 곁에 섭니다. 아무 말 없는 침묵이 나무 아래 오래 머뭅니다."
      }
     ]
    }
   ],
   "reflection": {
    "optional": true,
    "prompt": "그때 무엇이 가장 마음에 걸렸을까?",
    "actions": [
     "write",
     "replay",
     "return_to_scripture"
    ]
   },
   "scripture": {
    "reference": "창세기 3:1–6",
    "summary": "뱀의 말을 들은 여자는 그 나무의 열매를 따 먹었고, 남자에게도 주었습니다. 남자도 먹었습니다.",
    "bridge": "여자의 대답과 두 사람에게 주어진 말씀, 하와의 이름과 가죽옷, 동산 밖 경작과 두 아이의 출생을 잇는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-04"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-04": {
   "id": "gen-04",
   "chapter": 4,
   "title": "화가 가라앉지 않을 때",
   "pov": "가인",
   "observe": "내가 거둔 곡식과 동생의 양을 본다. 내 얼굴이 굳는다",
   "question": "지금 아벨을 보면 무슨 말이 먼저 나올까?",
   "branches": [
    {
     "id": "gen-04-1",
     "label": "혼자 걸으면서 화가 가라앉기를 기다린다",
     "outcome": {
      "mood": "grace",
      "subtitle": "가인은 한 바퀴를 돌고 살아 있는 아벨을 다시 마주합니다. 입을 열기 전에 숨을 고릅니다."
     },
     "followups": [
      {
       "id": "gen-04-1-a",
       "label": "동생에게 내 속상함을 말한다",
       "route": "reflection",
       "reaction": "아벨이 발을 멈추고 가인의 말을 기다린다"
      },
      {
       "id": "gen-04-1-b",
       "label": "아직 혼자 있고 싶다고 말한다",
       "route": "reflection",
       "reaction": "아벨이 고개를 끄덕이고 한 걸음 물러섭니다. 가인은 혼자 남아 천천히 숨을 고릅니다."
      }
     ]
    },
    {
     "id": "gen-04-2",
     "label": "하나님께 왜 내 제물을 받지 않으셨는지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "가인은 아벨에게 향하던 발을 멈춥니다. 그날 아벨은 살아서 집으로 돌아옵니다."
     },
     "followups": [
      {
       "id": "gen-04-2-a",
       "label": "아벨의 하루를 물어본다",
       "route": "reflection",
       "reaction": "아벨이 오늘 양 떼를 어디에 두었는지 이야기합니다. 가인은 처음으로 동생의 말을 끝까지 듣습니다."
      },
      {
       "id": "gen-04-2-b",
       "label": "내가 드린 것을 다시 살펴본다",
       "route": "reflection",
       "reaction": "아벨이 돌아온 집으로 가니 문 안에서 아벨의 목소리가 들린다"
      }
     ]
    }
   ],
   "reflection": {
    "optional": true,
    "prompt": "그때 무엇이 가장 마음에 걸렸을까?",
    "actions": [
     "write",
     "replay",
     "return_to_scripture"
    ]
   },
   "scripture": {
    "reference": "창세기 4:5–8",
    "summary": "하나님은 화가 난 가인에게 말을 건네셨고, 가인은 뒤에 들에서 아벨을 쳐 죽였습니다.",
    "bridge": "가인의 떠남과 그 후손의 삶, 셋과 에노스의 탄생을 두 갈래 가족 이야기로 잇는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-05"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-37": {
   "id": "gen-37",
   "chapter": 37,
   "title": "구덩이 앞의 형제들",
   "pov": "르우벤",
   "observe": "구덩이에서 동생 목소리가 들린다. 형제들의 표정을 본다",
   "question": "혼자 반대했다가 형제들마저 잃게 되면 어떡할까?",
   "branches": [
    {
     "id": "gen-37-1",
     "label": "그 자리에서 요셉을 아버지에게 데려가겠다고 말한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "뒤에서 성난 목소리가 들리지만 르우벤은 요셉과 집으로 향합니다. 요셉은 그날 상인들에게 넘겨지지 않습니다."
     },
     "followups": [
      {
       "id": "gen-37-1-a",
       "label": "아버지에게 사실대로 말한다",
       "route": "reflection",
       "reaction": "야곱이 밖으로 나와 요셉을 끌어안는다"
      },
      {
       "id": "gen-37-1-b",
       "label": "요셉의 말을 먼저 듣는다",
       "route": "reflection",
       "reaction": "요셉이 구덩이에서 나와 형의 말을 가만히 듣습니다. 성난 목소리가 조금 멀어집니다."
      }
     ]
    },
    {
     "id": "gen-37-2",
     "label": "믿을 만한 형제 한 사람에게 함께 나서 달라고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "한 사람이 르우벤 옆에 섭니다. 두 사람은 요셉을 혼자 두지 않고 아버지에게 데려갑니다."
     },
     "followups": [
      {
       "id": "gen-37-2-a",
       "label": "함께 나선 형제와 나머지를 만나러 간다",
       "route": "reflection",
       "reaction": "나머지 형제들이 두 사람 앞에 모입니다. 짐승을 몰던 손이 하나둘 멈춥니다."
      },
      {
       "id": "gen-37-2-b",
       "label": "요셉에게 곁에 있어 주면 좋을 사람을 묻는다",
       "route": "reflection",
       "reaction": "요셉이 잠시 생각하다 한 형제의 이름을 댑니다. 그 이름이 들판에 조용히 울립니다."
      }
     ]
    }
   ],
   "reflection": {
    "optional": true,
    "prompt": "그때 무엇이 가장 마음에 걸렸을까?",
    "actions": [
     "write",
     "replay",
     "return_to_scripture"
    ]
   },
   "scripture": {
    "reference": "창세기 37:21–22, 29–30",
    "summary": "르우벤은 형제들에게 요셉의 목숨을 해치지 말자고 했고, 나중에 요셉을 아버지에게 돌려보낼 생각이었습니다. 돌아와 보니 구덩이에 요셉이 없었습니다.",
    "bridge": "본문에서 르우벤이 빈 구덩이를 발견하는 순간과 야곱의 슬픔을 보인 뒤 유다의 집으로 옮긴다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-38"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  }
 }
};
