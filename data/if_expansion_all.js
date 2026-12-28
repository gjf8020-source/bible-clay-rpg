/* ============================================================
   IF 확장 전체 — 창세기 1~50장 (50 scenes · 100 IF branches · 200 followups)
   · 원본: 창세기 IF_태블릿과 컴퓨터 연출표.json (rules·scenes)
   · 결과(subtitle)와 후속 반응 자막(portraitBeat / landscapeBeat)을 그대로 담았다.
   · 모든 결과와 후속 반응은 성경 본문이 아닌 "상상 이야기"입니다.
   · window.CLAY_IFALL · window.CLAY_IFPILOT(구 이름 호환)
   ============================================================ */
window.CLAY_IFALL = {
 "version": 2,
 "source": "창세기 IF_태블릿과 컴퓨터 연출표.json",
 "note": "창세기 1~50장 IF 확장 전체 — 50 scenes · 100 IF branches · 200 followup actions + 반응 자막(portraitBeat·landscapeBeat). 모든 결과와 후속 반응은 성경 본문이 아닌 상상 이야기입니다.",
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
 "followupPrompt": "그 뒤, 어떻게 하시겠어요?",
 "order": [
  "gen-01",
  "gen-02",
  "gen-03",
  "gen-04",
  "gen-05",
  "gen-06",
  "gen-07",
  "gen-08",
  "gen-09",
  "gen-10",
  "gen-11",
  "gen-12",
  "gen-13",
  "gen-14",
  "gen-15",
  "gen-16",
  "gen-17",
  "gen-18",
  "gen-19",
  "gen-20",
  "gen-21",
  "gen-22",
  "gen-23",
  "gen-24",
  "gen-25",
  "gen-26",
  "gen-27",
  "gen-28",
  "gen-29",
  "gen-30",
  "gen-31",
  "gen-32",
  "gen-33",
  "gen-34",
  "gen-35",
  "gen-36",
  "gen-37",
  "gen-38",
  "gen-39",
  "gen-40",
  "gen-41",
  "gen-42",
  "gen-43",
  "gen-44",
  "gen-45",
  "gen-46",
  "gen-47",
  "gen-48",
  "gen-49",
  "gen-50"
 ],
 "stageOrder": [
  "gen-01",
  "gen-02",
  "gen-03",
  "gen-04",
  "gen-05",
  "gen-06",
  "gen-07",
  "gen-08",
  "gen-09",
  "gen-10",
  "gen-11",
  "gen-12",
  "gen-13",
  "gen-14",
  "gen-15",
  "gen-16",
  "gen-17",
  "gen-18",
  "gen-19",
  "gen-20",
  "gen-21",
  "gen-22",
  "gen-23",
  "gen-24",
  "gen-25",
  "gen-26",
  "gen-27",
  "gen-28",
  "gen-29",
  "gen-30",
  "gen-31",
  "gen-32",
  "gen-33",
  "gen-34",
  "gen-35",
  "gen-36",
  "gen-37",
  "gen-38",
  "gen-39",
  "gen-40",
  "gen-41",
  "gen-42",
  "gen-43",
  "gen-44",
  "gen-45",
  "gen-46",
  "gen-47",
  "gen-48",
  "gen-49",
  "gen-50"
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
       "resultLine": "무른 열매에서도 다음에 심을 씨를 얻었다.",
       "route": "reflection",
       "reaction": "왼손의 씨와 오른쪽에 쌓인 과육을 나란히 본다",
       "portraitBeat": "과육을 밀어내자 손금에 씨가 남는다",
       "landscapeBeat": "왼손의 씨와 오른쪽에 쌓인 과육을 나란히 본다"
      },
      {
       "id": "gen-01-1-b",
       "label": "남은 것을 곁에 있는 사람과 나눈다",
       "resultLine": "내 바구니는 가벼워지고 옆 사람의 빈 그릇이 찼다.",
       "route": "reflection",
       "reaction": "오른쪽에서 다가온 손이 열매 절반을 받아 간다",
       "portraitBeat": "내민 손 위로 다른 손이 포개지고 열매가 반으로 갈린다",
       "landscapeBeat": "오른쪽에서 다가온 손이 열매 절반을 받아 간다"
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
       "resultLine": "지나가던 발이 돌 앞에서 멈췄다. 싹은 꺾이지 않았다.",
       "route": "reflection",
       "reaction": "돌을 왼쪽부터 놓아 가운데 싹에 햇빛이 남는다",
       "portraitBeat": "마지막 돌 옆으로 작은 잎이 흔들린다",
       "landscapeBeat": "돌을 왼쪽부터 놓아 가운데 싹에 햇빛이 남는다"
      },
      {
       "id": "gen-01-2-b",
       "label": "곁에 있는 사람을 불러 함께 본다",
       "resultLine": "다음 날엔 그 사람이 먼저 싹에 물을 주었다.",
       "route": "reflection",
       "reaction": "옆 사람의 그림자가 오른쪽에서 들어와 내 그림자와 만난다",
       "portraitBeat": "옆에 무릎 꿇은 사람의 그림자가 싹 바로 앞에 멈춘다",
       "landscapeBeat": "옆 사람의 그림자가 오른쪽에서 들어와 내 그림자와 만난다"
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
       "resultLine": "울음이 달라 풀숲에 숨은 두 마리를 구별할 수 있었다.",
       "route": "reflection",
       "reaction": "왼쪽 풀숲이 먼저 흔들리고 오른쪽 귀가 뒤늦게 움직인다",
       "portraitBeat": "눈을 감았다 뜨면 왼쪽 풀숲만 움직인다",
       "landscapeBeat": "왼쪽 풀숲이 먼저 흔들리고 오른쪽 귀가 뒤늦게 움직인다"
      },
      {
       "id": "gen-02-1-b",
       "label": "가까이 오는 한 마리부터 부른다",
       "resultLine": "이제 한 마리는 부르면 내 쪽을 바라본다.",
       "route": "reflection",
       "reaction": "가까운 동물은 멈추고 뒤쪽 무리는 계속 걷는다",
       "portraitBeat": "앞의 한 마리만 귀를 세우고 돌아본다",
       "landscapeBeat": "가까운 동물은 멈추고 뒤쪽 무리는 계속 걷는다"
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
       "resultLine": "발자국 크기가 달라 찾던 한 마리를 따라갈 수 있었다.",
       "route": "reflection",
       "reaction": "갈라진 자국을 따라 한쪽으로 천천히 돌아본다",
       "portraitBeat": "큰 발자국에서 작은 발자국이 갈라진다",
       "landscapeBeat": "갈라진 자국을 따라 한쪽으로 천천히 돌아본다"
      },
      {
       "id": "gen-02-2-b",
       "label": "서로 다른 이름을 시험한다",
       "resultLine": "같은 이름에 몰려오던 두 마리가 제각기 고개를 들었다.",
       "route": "reflection",
       "reaction": "이름마다 반응한 쪽으로만 초점을 바꾼다",
       "portraitBeat": "두 번째 이름에 뒤쪽 동물이 고개를 든다",
       "landscapeBeat": "이름마다 반응한 쪽으로만 초점을 바꾼다"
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
       "resultLine": "남편과 들은 말씀을 되짚는 동안 열매는 가지에 남았다.",
       "route": "reflection",
       "reaction": "열매를 시야 끝에 남기고 왼쪽으로 고개를 돌린다",
       "portraitBeat": "나뭇가지에서 남편에게 시선을 돌리자 그도 열매를 바라본다",
       "landscapeBeat": "열매를 시야 끝에 남기고 왼쪽으로 고개를 돌린다"
      },
      {
       "id": "gen-03-1-b",
       "label": "함께 나무에서 멀어진다",
       "resultLine": "우리는 열매를 따지 않고 나란히 동산 길로 돌아왔다.",
       "route": "reflection",
       "reaction": "둘이 물러나며 오른쪽 가지와의 거리가 벌어진다",
       "portraitBeat": "나란한 두 그림자가 멀어지고 가지가 제자리로 튄다",
       "landscapeBeat": "둘이 물러나며 오른쪽 가지와의 거리가 벌어진다"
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
       "resultLine": "남편도 내가 먹었다는 걸 알게 됐다. 그의 손은 아직 비어 있다.",
       "route": "reflection",
       "reaction": "가운데 베어 문 자국 너머로 왼쪽 손이 멎는다",
       "portraitBeat": "베어 문 자국을 내보이자 남편의 손이 허공에서 멈춘다",
       "landscapeBeat": "가운데 베어 문 자국 너머로 왼쪽 손이 멎는다"
      },
      {
       "id": "gen-03-2-b",
       "label": "열매를 내려놓고 곁에 있어 달라고 한다",
       "resultLine": "열매는 바닥에 남았다. 남편은 떠나지 않고 내 곁에 앉았다.",
       "route": "reflection",
       "reaction": "열매는 오른쪽으로 굴러가고 왼쪽 동행의 발은 남는다",
       "portraitBeat": "풀 위로 열매가 구르고 곁에 발 한 쌍이 남는다",
       "landscapeBeat": "열매는 오른쪽으로 굴러가고 왼쪽 동행의 발은 남는다"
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
       "resultLine": "아벨은 지팡이를 내려놓고 내 말을 끝까지 들었다. 나는 아직 속이 상했다.",
       "route": "reflection",
       "reaction": "아벨의 얼굴과 내려가는 지팡이 끝을 같이 잡는다",
       "portraitBeat": "말이 막힌 순간 아벨이 들고 있던 지팡이를 내려놓는다",
       "landscapeBeat": "아벨의 얼굴과 내려가는 지팡이 끝을 같이 잡는다"
      },
      {
       "id": "gen-04-1-b",
       "label": "아직 혼자 있고 싶다고 말한다",
       "resultLine": "아벨은 먼저 집으로 갔다. 숨은 고르게 돌아왔지만 할 말은 남았다.",
       "route": "reflection",
       "reaction": "카메라는 남고 아벨이 오른쪽 길로 물러난다",
       "portraitBeat": "아벨이 물러난다. 멀어진 발소리 뒤로 내 숨이 들린다",
       "landscapeBeat": "카메라는 남고 아벨이 오른쪽 길로 물러난다"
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
       "resultLine": "아벨이 다친 양 이야기를 꺼냈다. 우리는 함께 양을 보러 갔다.",
       "route": "reflection",
       "reaction": "지팡이가 가리키는 오른쪽 양까지 시선을 따라간다",
       "portraitBeat": "아벨이 다친 양을 가리킨다. 시선이 양의 다리로 옮겨간다",
       "landscapeBeat": "지팡이가 가리키는 오른쪽 양까지 시선을 따라간다"
      },
      {
       "id": "gen-04-2-b",
       "label": "내가 드린 것을 다시 살펴본다",
       "resultLine": "내가 거둔 곡식은 그대로였다. 왜 받아들여지지 않았는지는 여전히 몰랐다.",
       "route": "reflection",
       "reaction": "손바닥을 왼쪽 곡식 위로 펴고 먼 양 떼는 흐리게 둔다",
       "portraitBeat": "곡식 한 줌을 펴자 낟알 몇 개가 손가락 사이로 떨어진다",
       "landscapeBeat": "손바닥을 왼쪽 곡식 위로 펴고 먼 양 떼는 흐리게 둔다"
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
  "gen-05": {
   "id": "gen-05",
   "chapter": 5,
   "title": "에녹의 하루",
   "pov": "에녹",
   "observe": "아이를 재운 뒤 끝나지 않은 집안일을 본다",
   "question": "오늘 하루를 누구와 어떻게 나눌까?",
   "branches": [
    {
     "id": "gen-05-1",
     "label": "집안일을 먼저 끝내고 하나님께 마음을 돌리는 일은 미룬다",
     "outcome": {
      "mood": "warning",
      "subtitle": "일은 하나씩 끝납니다. 며칠 뒤 조용히 앉아 보니 하나님께 무슨 말부터 할지 어색합니다."
     },
     "followups": [
      {
       "id": "gen-05-1-a",
       "label": "늦었어도 한마디 건넨다",
       "resultLine": "잠들기 전에 미뤄 둔 말을 한마디라도 꺼낼 수 있었다.",
       "route": "reflection",
       "reaction": "심지 옆에서 멎은 손 너머 잠든 아이가 보인다",
       "portraitBeat": "불을 끄려던 손을 멈추고 조용히 첫마디를 꺼낸다",
       "landscapeBeat": "심지 옆에서 멎은 손 너머 잠든 아이가 보인다"
      },
      {
       "id": "gen-05-1-b",
       "label": "가족에게 일을 나눠 달라고 한다",
       "resultLine": "가족이 바구니를 나눠 들자 잠시 쉴 틈이 생겼다.",
       "route": "reflection",
       "reaction": "양쪽에서 잡은 바구니가 수평을 이룬다",
       "portraitBeat": "한 사람이 바구니 반대쪽 손잡이를 잡는다",
       "landscapeBeat": "양쪽에서 잡은 바구니가 수평을 이룬다"
      }
     ]
    },
    {
     "id": "gen-05-2",
     "label": "일이 풀리지 않는 날의 답답함도 하나님께 말한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "해가 져도 손볼 일은 남아 있습니다. 에녹은 남은 일 곁에서 내일도 하나님께 말을 건넬 수 있겠다고 생각합니다."
     },
     "followups": [
      {
       "id": "gen-05-2-a",
       "label": "가족에게도 어려움을 털어놓는다",
       "resultLine": "가족 한 사람이 내 곁에 앉았다. 혼자 품던 걱정을 나눴다.",
       "route": "reflection",
       "reaction": "빈 오른편에 가족이 앉으며 등불을 함께 받는다",
       "portraitBeat": "잔을 건네던 가족이 내 옆에 자리를 잡는다",
       "landscapeBeat": "빈 오른편에 가족이 앉으며 등불을 함께 받는다"
      },
      {
       "id": "gen-05-2-b",
       "label": "말없이 잠시 걷는다",
       "resultLine": "집에 돌아올 즈음엔 가빴던 숨이 조금 가라앉았다.",
       "route": "reflection",
       "reaction": "등불이 왼쪽 뒤로 사라지고 길이 앞으로 열린다",
       "portraitBeat": "등불이 멀어지고 걸음과 숨의 간격이 고르게 맞는다",
       "landscapeBeat": "등불이 왼쪽 뒤로 사라지고 길이 앞으로 열린다"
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
    "reference": "창세기 5:21–24",
    "summary": "본문은 에녹이 하나님과 동행했다고 전합니다. 하나님이 그를 데려가셨습니다.",
    "bridge": "에녹과 므두셀라, 라멕, 노아의 이름을 세대별로 잇는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-06"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-06": {
   "id": "gen-06",
   "chapter": 6,
   "title": "방주를 짓기 전에",
   "pov": "노아",
   "observe": "평소 쓰던 연장 옆에 방주를 만들 목재를 놓는다",
   "question": "오늘 먹을 것과 오래 걸릴 일을 어떻게 나눌까?",
   "branches": [
    {
     "id": "gen-06-1",
     "label": "평소 하던 일을 하며 방주 짓기를 미룬다",
     "outcome": {
      "mood": "warning",
      "subtitle": "물이 불어나는데 배의 뼈대만 서 있습니다. 노아는 가족이 들어갈 자리를 바라봅니다."
     },
     "followups": [
      {
       "id": "gen-06-1-a",
       "label": "가족을 불러 높은 곳을 찾는다",
       "resultLine": "가족은 비탈에 모였다. 아래엔 지붕 없는 방주가 남았다.",
       "route": "reflection",
       "reaction": "비탈을 오르다 왼쪽 아래 남은 골조를 돌아본다",
       "portraitBeat": "가족이 손을 맞잡고 비탈을 오른다. 아래에 미완성 배가 보인다",
       "landscapeBeat": "비탈을 오르다 왼쪽 아래 남은 골조를 돌아본다"
      },
      {
       "id": "gen-06-1-b",
       "label": "남은 목재를 묶어 본다",
       "resultLine": "판자는 묶였지만 온 가족을 태울 배는 아직 없었다.",
       "route": "reflection",
       "reaction": "판자 양끝이 동시에 모이는 폭을 보여 준다",
       "portraitBeat": "매듭을 당기자 흩어진 판자가 한쪽으로 모인다",
       "landscapeBeat": "판자 양끝이 동시에 모이는 폭을 보여 준다"
      }
     ]
    },
    {
     "id": "gen-06-2",
     "label": "먹을 몫을 줄이고 방주를 먼저 완성한다",
     "outcome": {
      "mood": "warning",
      "subtitle": "배는 완성됩니다. 안에서 보내는 날이 길어지자 노아는 매 끼니 남은 자루를 셉니다."
     },
     "followups": [
      {
       "id": "gen-06-2-a",
       "label": "식구들과 한 끼 몫을 다시 정한다",
       "resultLine": "오늘 몫은 정했다. 자루에 남은 양은 여전히 적었다.",
       "route": "reflection",
       "reaction": "국자를 따라 빈 그릇까지 천천히 훑는다",
       "portraitBeat": "그릇 사이를 오가던 국자가 마지막 그릇 위에서 멈춘다",
       "landscapeBeat": "국자를 따라 빈 그릇까지 천천히 훑는다"
      },
      {
       "id": "gen-06-2-b",
       "label": "일손을 나눠 먹을 것을 구한다",
       "resultLine": "먹을 것을 구하러 나간 동안 배를 돌볼 손이 줄었다.",
       "route": "reflection",
       "reaction": "가족이 양쪽으로 갈라져 각자 일을 시작한다",
       "portraitBeat": "빈 바구니를 든 이와 연장을 든 이가 서로 다른 길로 향한다",
       "landscapeBeat": "가족이 양쪽으로 갈라져 각자 일을 시작한다"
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
    "reference": "창세기 6:13–22",
    "summary": "노아는 하나님의 말씀대로 방주를 만들고 먹을거리를 모으라는 지시를 따랐습니다.",
    "bridge": "나무가 쌓이고 계절이 바뀌어 방주가 완성된다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-07"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-07": {
   "id": "gen-07",
   "chapter": 7,
   "title": "닫히기 전의 문",
   "pov": "노아",
   "observe": "문턱에서 집 쪽과 가족 쪽의 소리를 번갈아 듣는다",
   "question": "안에 있는 가족이 부른다. 지금 무엇을 붙잡을까?",
   "branches": [
    {
     "id": "gen-07-1",
     "label": "두고 온 짐을 챙기러 돌아간다",
     "outcome": {
      "mood": "warning",
      "subtitle": "노아는 짐을 찾았지만 돌아오는 길이 물에 잘렸습니다. 손에 든 짐이 유난히 무겁습니다."
     },
     "followups": [
      {
       "id": "gen-07-1-a",
       "label": "짐을 놓고 가족을 부른다",
       "resultLine": "짐은 떠내려갔다. 건너편 가족이 내 목소리를 듣고 손을 흔들었다.",
       "route": "reflection",
       "reaction": "떠밀리는 짐과 문에서 손짓하는 사람을 함께 둔다",
       "portraitBeat": "짐이 떠내려가고 물 건너에서 팔 하나가 높이 올라온다",
       "landscapeBeat": "떠밀리는 짐과 문에서 손짓하는 사람을 함께 둔다"
      },
      {
       "id": "gen-07-1-b",
       "label": "높은 자리에서 돌아갈 길을 찾는다",
       "resultLine": "길이 끊긴 곳을 찾았다. 돌아가려면 다른 길이 필요했다.",
       "route": "reflection",
       "reaction": "물에 끊긴 두 길 끝을 한눈에 보여 준다",
       "portraitBeat": "바위 위에서 내려다보니 길 가운데가 물에 잠겼다",
       "landscapeBeat": "물에 끊긴 두 길 끝을 한눈에 보여 준다"
      }
     ]
    },
    {
     "id": "gen-07-2",
     "label": "가족을 먼저 들여보내고 바깥에 더 머문다",
     "outcome": {
      "mood": "warning",
      "subtitle": "문밖에 남은 노아의 발밑으로 물살이 거세집니다. 안에서 가족이 부르는 소리가 멀어집니다."
     },
     "followups": [
      {
       "id": "gen-07-2-a",
       "label": "안으로 손을 뻗는다",
       "resultLine": "문 안에서 손을 뻗어 왔다. 손끝은 아직 닿지 않았다.",
       "route": "reflection",
       "reaction": "오른쪽 문에서 뻗은 손과 내 손 사이에 물보라가 오른다",
       "portraitBeat": "문 안의 손과 내 손 사이로 물보라가 튄다",
       "landscapeBeat": "오른쪽 문에서 뻗은 손과 내 손 사이에 물보라가 오른다"
      },
      {
       "id": "gen-07-2-b",
       "label": "발을 디딜 곳을 살핀다",
       "resultLine": "판자 한쪽이 들렸다. 그대로 발을 옮겼다면 물에 빠질 뻔했다.",
       "route": "reflection",
       "reaction": "한쪽을 밟을 때 반대쪽이 들리는 판자를 옆으로 길게 담는다",
       "portraitBeat": "발끝으로 판자를 누르자 한쪽 끝이 들린다",
       "landscapeBeat": "한쪽을 밟을 때 반대쪽이 들리는 판자를 옆으로 길게 담는다"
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
    "reference": "창세기 7:7, 13–16",
    "summary": "노아와 가족은 방주에 들어갔고, 하나님이 문을 닫으셨습니다.",
    "bridge": "문이 닫힌 뒤 빗소리가 지붕을 채운다. 비가 그친 뒤에도 물은 오래 남는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-08"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-08": {
   "id": "gen-08",
   "chapter": 8,
   "title": "비둘기가 돌아온 뒤",
   "pov": "노아",
   "observe": "비둘기 발밑의 작은 잎을 살피고 창밖을 본다",
   "question": "잎 하나로 밖이 안전하다고 알 수 있을까?",
   "branches": [
    {
     "id": "gen-08-1",
     "label": "다음 날 비둘기를 다시 보낸다",
     "outcome": {
      "mood": "warning",
      "subtitle": "비둘기는 또 빈 부리로 돌아옵니다. 노아는 창을 닫고 더 기다립니다."
     },
     "followups": [
      {
       "id": "gen-08-1-a",
       "label": "기다린 날을 새긴다",
       "resultLine": "눈금 덕분에 얼마나 기다렸는지 셀 수 있게 됐다.",
       "route": "reflection",
       "reaction": "창틀을 따라 이전 눈금부터 새 자국까지 짚는다",
       "portraitBeat": "창틀의 마지막 눈금에 나무 가루가 맺힌다",
       "landscapeBeat": "창틀을 따라 이전 눈금부터 새 자국까지 짚는다"
      },
      {
       "id": "gen-08-1-b",
       "label": "가족과 다음 확인 날짜를 정한다",
       "resultLine": "다음에 창을 열 날을 정하자 가족도 함께 날을 세기 시작했다.",
       "route": "reflection",
       "reaction": "가족이 맞은편에서 돌을 같은 방향으로 센다",
       "portraitBeat": "바닥에 작은 돌을 늘어놓고 마지막 돌을 함께 짚는다",
       "landscapeBeat": "가족이 맞은편에서 돌을 같은 방향으로 센다"
      }
     ]
    },
    {
     "id": "gen-08-2",
     "label": "비둘기 대신 내가 밖을 확인한다",
     "outcome": {
      "mood": "warning",
      "subtitle": "내디딘 발이 진흙에 빠집니다. 노아는 방주 쪽으로 손을 내밉니다."
     },
     "followups": [
      {
       "id": "gen-08-2-a",
       "label": "가족에게 손을 빌린다",
       "resultLine": "가족이 손목을 잡아 주어 방주 안으로 돌아올 수 있었다.",
       "route": "reflection",
       "reaction": "오른쪽에서 팔이 들어오며 기울어진 시야가 돌아온다",
       "portraitBeat": "손목을 잡아 주는 힘에 기울던 시야가 바로 선다",
       "landscapeBeat": "오른쪽에서 팔이 들어오며 기울어진 시야가 돌아온다"
      },
      {
       "id": "gen-08-2-b",
       "label": "젖은 흙을 살펴본다",
       "resultLine": "흙에서 물이 배어 나왔다. 짐승들이 디디기엔 아직 물렀다.",
       "route": "reflection",
       "reaction": "손에서 흐른 물을 따라 시선을 내린 뒤 배 쪽으로 돌린다",
       "portraitBeat": "쥔 흙에서 물이 배어 나온다. 시선이 방주로 돌아간다",
       "landscapeBeat": "손에서 흐른 물을 따라 시선을 내린 뒤 배 쪽으로 돌린다"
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
    "reference": "창세기 8:8–12",
    "summary": "비둘기가 처음 돌아오자 노아는 이레를 더 기다렸다가 다시 내보냈습니다.",
    "bridge": "까마귀와 비둘기의 여러 차례 비행, 마른 땅, 하선과 제단, 무지개를 나눠 보여준다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-09"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-09": {
   "id": "gen-09",
   "chapter": 9,
   "title": "덮을 것을 들고",
   "pov": "셈",
   "observe": "장막 입구에 놓인 옷이 눈에 들어온다",
   "question": "가족의 난처한 모습을 알게 됐다. 누구에게 말할까?",
   "branches": [
    {
     "id": "gen-09-1",
     "label": "아버지를 깨워 무슨 일인지 묻는다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "노아는 눈을 뜨고 옷을 찾습니다. 질문하던 아들은 말끝을 낮춥니다."
     },
     "followups": [
      {
       "id": "gen-09-1-a",
       "label": "먼저 옷을 건넨다",
       "resultLine": "아버지가 옷을 받아 몸을 가렸다. 더 묻던 말을 멈췄다.",
       "route": "reflection",
       "reaction": "안으로 당겨진 옷 끝이 시야 왼쪽에서 사라진다",
       "portraitBeat": "천 가장자리만 보이다가 안쪽에서 조용히 당겨진다",
       "landscapeBeat": "안으로 당겨진 옷 끝이 시야 왼쪽에서 사라진다"
      },
      {
       "id": "gen-09-1-b",
       "label": "다른 식구가 들어오지 않게 기다린다",
       "resultLine": "다른 식구들이 돌아서서 아버지가 옷을 입을 시간을 벌었다.",
       "route": "reflection",
       "reaction": "오른쪽에서 다가오던 그림자가 옆으로 돌아간다",
       "portraitBeat": "입구의 그림자가 멈췄다가 옆으로 비켜 간다",
       "landscapeBeat": "오른쪽에서 다가오던 그림자가 옆으로 돌아간다"
      }
     ]
    },
    {
     "id": "gen-09-2",
     "label": "자리를 비우고 다른 가족이 살피길 기다린다",
     "outcome": {
      "mood": "warning",
      "subtitle": "한참이 지나도 장막은 고요합니다. 문 앞에는 가져다 놓을 수 있었던 옷이 그대로 있습니다."
     },
     "followups": [
      {
       "id": "gen-09-2-a",
       "label": "옷을 들고 돌아간다",
       "resultLine": "돌아온 내 손에 옷이 있었다. 이제 직접 덮어 드릴 수 있었다.",
       "route": "reflection",
       "reaction": "등을 돌리는 동안 천의 양끝이 시야를 채운다",
       "portraitBeat": "접힌 옷을 펴며 장막 입구에서 등을 돌린다",
       "landscapeBeat": "등을 돌리는 동안 천의 양끝이 시야를 채운다"
      },
      {
       "id": "gen-09-2-b",
       "label": "형제 한 명에게만 도움을 구한다",
       "resultLine": "야벳이 다른 끝을 잡았다. 둘이 함께 옷을 펼 수 있었다.",
       "route": "reflection",
       "reaction": "야벳이 반대편 끝을 잡아 옷이 넓게 펴진다",
       "portraitBeat": "야벳이 옷의 다른 끝을 조용히 잡는다",
       "landscapeBeat": "야벳이 반대편 끝을 잡아 옷이 넓게 펴진다"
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
    "reference": "창세기 9:20–23",
    "summary": "함이 아버지 노아의 모습을 보고 형제들에게 알렸습니다. 셈과 야벳은 뒤로 걸어 들어가 아버지의 몸을 덮었습니다.",
    "bridge": "장막에서 나온 세 아들의 가계가 여러 지역으로 이어진다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-10"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-10": {
   "id": "gen-10",
   "chapter": 10,
   "title": "친족의 새 터",
   "pov": "한 가족 곁",
   "observe": "식구들의 짐과 가축이 한 우물 앞에 모인다",
   "question": "가까이 살고 싶은 마음과 식구들 형편을 어떻게 맞출까?",
   "branches": [
    {
     "id": "gen-10-1",
     "label": "친족 모두 익숙한 땅에 남는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "부르면 바로 올 수 있지만, 식량이 모자라는 철에는 나눌 몫도 줄어듭니다."
     },
     "followups": [
      {
       "id": "gen-10-1-a",
       "label": "함께 나눌 몫을 센다",
       "resultLine": "고르게 나눠도 한 집의 그릇이 비었다.",
       "route": "reflection",
       "reaction": "줄 끝의 빈 그릇과 비어 버린 바구니를 함께 본다",
       "portraitBeat": "바구니가 빈 뒤에도 그릇 하나가 남는다",
       "landscapeBeat": "줄 끝의 빈 그릇과 비어 버린 바구니를 함께 본다"
      },
      {
       "id": "gen-10-1-b",
       "label": "새 우물을 찾을 사람을 모은다",
       "resultLine": "함께 물을 찾으러 갈 사람들이 모였다. 물이 나올지는 아직 모른다.",
       "route": "reflection",
       "reaction": "서로 다른 쪽에서 물길 그림으로 손이 모인다",
       "portraitBeat": "막대기로 그린 물길에 사람들이 돌을 얹는다",
       "landscapeBeat": "서로 다른 쪽에서 물길 그림으로 손이 모인다"
      }
     ]
    },
    {
     "id": "gen-10-2",
     "label": "새 터로 가되 수확 뒤 친족을 찾아간다",
     "outcome": {
      "mood": "grace",
      "subtitle": "먼저 떠난 식구는 한 철 만에 친족의 문을 두드립니다. 서로 남는 먹을거리를 마당에 펼칩니다."
     },
     "followups": [
      {
       "id": "gen-10-2-a",
       "label": "다음에 만날 철을 정한다",
       "resultLine": "다음 수확 때 두 집이 다시 만나기로 했다.",
       "route": "reflection",
       "reaction": "이삭 너머 친족의 고개가 끄덕인다",
       "portraitBeat": "익은 이삭을 들어 보이자 친족이 고개를 끄덕인다",
       "landscapeBeat": "이삭 너머 친족의 고개가 끄덕인다"
      },
      {
       "id": "gen-10-2-b",
       "label": "부족한 집에 먼저 가져다준다",
       "resultLine": "한 집의 빈 그릇이 찼다. 우리 손에 남은 몫도 줄었다.",
       "route": "reflection",
       "reaction": "한쪽 더미에서 다른 집 그릇으로 곡식이 옮겨진다",
       "portraitBeat": "빈 그릇 안에 곡식이 차오른다",
       "landscapeBeat": "한쪽 더미에서 다른 집 그릇으로 곡식이 옮겨진다"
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
    "reference": "창세기 10:2–5",
    "summary": "야벳 계열의 후손들은 여러 지역에 퍼져 살았습니다. 본문은 그들을 땅과 언어와 종족으로 구분해 기록합니다.",
    "bridge": "여러 민족을 훑은 뒤 시날 평지의 한 언어를 쓰던 때로 돌아간다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-11"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-11": {
   "id": "gen-11",
   "chapter": 11,
   "title": "탑을 올리기 전에",
   "pov": "벽돌공",
   "observe": "벽돌을 건네는 손 너머로 집터와 탑이 함께 보인다",
   "question": "다들 탑을 원한다는데, 나는 무엇을 짓고 싶을까?",
   "branches": [
    {
     "id": "gen-11-1",
     "label": "왜 이름을 내야 하는지 일손을 멈추고 묻는다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "핀잔을 듣고 벽돌을 내려놓습니다. 옆 사람이 탑보다 식구가 지낼 집이 먼저라고 조용히 말합니다."
     },
     "followups": [
      {
       "id": "gen-11-1-a",
       "label": "집터로 벽돌을 옮기자고 한다",
       "resultLine": "한 사람이 첫 벽돌을 옮겼다. 다른 이들은 탑을 계속 쌓았다.",
       "route": "reflection",
       "reaction": "벽돌 한 장이 평소와 반대로 왼쪽으로 향한다",
       "portraitBeat": "한 사람이 줄을 벗어나 집터에 첫 벽돌을 놓는다",
       "landscapeBeat": "벽돌 한 장이 평소와 반대로 왼쪽으로 향한다"
      },
      {
       "id": "gen-11-1-b",
       "label": "탑을 짓는 이들의 이유를 듣는다",
       "resultLine": "같은 벽돌을 쌓아도 저마다 바라는 것이 달랐다.",
       "route": "reflection",
       "reaction": "두 팔이 가리키는 탑과 집을 차례로 본다",
       "portraitBeat": "서로 다른 방향을 가리키는 두 일꾼의 손을 따라본다",
       "landscapeBeat": "두 팔이 가리키는 탑과 집을 차례로 본다"
      }
     ]
    },
    {
     "id": "gen-11-2",
     "label": "가족과 함께 다른 터를 찾아 나선다",
     "outcome": {
      "mood": "grace",
      "subtitle": "낯선 터에 닿자 누구에게 도움을 구해야 할지 막막합니다. 이웃이 우물에서 물을 뜨는 법을 보여 줍니다."
     },
     "followups": [
      {
       "id": "gen-11-2-a",
       "label": "새 이웃에게 물을 길어 준다",
       "resultLine": "이웃이 물통 한쪽을 잡아 주었다. 둘이 한 통을 함께 날랐다.",
       "route": "reflection",
       "reaction": "이웃이 건너편 손잡이를 들어 물통이 바로 선다",
       "portraitBeat": "물이 차오르자 이웃이 무거운 통을 함께 든다",
       "landscapeBeat": "이웃이 건너편 손잡이를 들어 물통이 바로 선다"
      },
      {
       "id": "gen-11-2-b",
       "label": "남은 가족에게 길을 알려 준다",
       "resultLine": "아이가 길을 되짚었다. 떨어져 살아도 찾아올 길이 생겼다.",
       "route": "reflection",
       "reaction": "아이 손이 흙 위 길을 따라 화면 안쪽까지 간다",
       "portraitBeat": "흙 위에 그린 길을 아이가 손끝으로 되짚는다",
       "landscapeBeat": "아이 손이 흙 위 길을 따라 화면 안쪽까지 간다"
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
    "reference": "창세기 11:1–9",
    "summary": "사람들은 흩어지지 않으려고 성읍과 탑을 세워 이름을 내자고 했습니다. 하나님이 언어를 뒤섞으시자 공사가 멈췄고 사람들은 흩어졌습니다.",
    "bridge": "말이 통하지 않는 작업장을 지나 셈의 계보와 데라 가족의 하란 이주를 보여준다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-12"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-12": {
   "id": "gen-12",
   "chapter": 12,
   "title": "고향을 떠나라",
   "pov": "아브람",
   "observe": "익숙한 문설주에 손을 얹고 묶인 짐을 본다",
   "question": "어디까지 가게 될지 모르는데 오늘 떠날 수 있을까?",
   "branches": [
    {
     "id": "gen-12-1",
     "label": "도착할 곳이 정해질 때까지 집에 남는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "짐을 다시 풉니다. 날이 어두워져도 발은 익숙한 집 안에 머뭅니다."
     },
     "followups": [
      {
       "id": "gen-12-1-a",
       "label": "떠나기 힘든 이유를 말한다",
       "resultLine": "가족은 내가 왜 집을 떠나지 못했는지 처음 들었다.",
       "route": "reflection",
       "reaction": "문을 붙든 손에 사래의 손이 옆에서 닿는다",
       "portraitBeat": "문기둥을 붙든 손 위에 사래가 손을 얹는다",
       "landscapeBeat": "문을 붙든 손에 사래의 손이 옆에서 닿는다"
      },
      {
       "id": "gen-12-1-b",
       "label": "길을 먼저 살펴본다",
       "resultLine": "갈림길이 둘이었다. 어디로 가야 할지는 아직 알 수 없었다.",
       "route": "reflection",
       "reaction": "언덕을 넘으며 갈림길 양쪽이 서서히 열린다",
       "portraitBeat": "언덕 건너로 갈라진 길이 드러난다",
       "landscapeBeat": "언덕을 넘으며 갈림길 양쪽이 서서히 열린다"
      }
     ]
    },
    {
     "id": "gen-12-2",
     "label": "떠나기 전에 사래에게 두렵다고 말한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "사래도 가장 걱정되는 일을 말합니다. 두 사람은 말을 마저 나눈 뒤 함께 짐을 듭니다."
     },
     "followups": [
      {
       "id": "gen-12-2-a",
       "label": "사래의 걱정도 듣는다",
       "resultLine": "사래도 이 집을 두고 가는 일이 두렵다는 걸 알았다.",
       "route": "reflection",
       "reaction": "사래가 바라보는 집 안쪽으로 시선을 옮긴다",
       "portraitBeat": "사래가 두고 가야 할 집 안을 오래 바라본다",
       "landscapeBeat": "사래가 바라보는 집 안쪽으로 시선을 옮긴다"
      },
      {
       "id": "gen-12-2-b",
       "label": "둘이 첫 야영지를 의논한다",
       "resultLine": "첫날 밤 어디서 쉴지 정하고 함께 짐을 멨다.",
       "route": "reflection",
       "reaction": "같은 언덕을 짚는 두 손 사이로 길이 남는다",
       "portraitBeat": "두 사람이 짐 위에 물주머니를 묶고 같은 언덕을 짚는다",
       "landscapeBeat": "같은 언덕을 짚는 두 손 사이로 길이 남는다"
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
    "reference": "창세기 12:1–5",
    "summary": "하나님은 아브람에게 고향을 떠나 보여 주실 땅으로 가라고 하셨습니다. 아브람은 사래와 롯과 함께 길을 떠났습니다.",
    "bridge": "가나안의 제단, 기근과 애굽에서의 사건, 돌아오는 많은 가축을 잇는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-13"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-13": {
   "id": "gen-13",
   "chapter": 13,
   "title": "먼저 고를 땅",
   "pov": "아브람",
   "observe": "양 떼가 우물가에서 밀리고 목자들의 목소리가 높아진다",
   "question": "먼저 고를 수 있다면 누구의 형편부터 볼까?",
   "branches": [
    {
     "id": "gen-13-1",
     "label": "내가 물 넉넉한 들을 먼저 고른다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "가축을 몰 들은 넉넉합니다. 롯은 요단 들을 두고 다른 방향으로 떠납니다."
     },
     "followups": [
      {
       "id": "gen-13-1-a",
       "label": "롯에게 물길 하나를 내준다",
       "resultLine": "롯의 양들도 물을 마셨다. 우리 쪽 물줄기는 가늘어졌다.",
       "route": "reflection",
       "reaction": "물 흐름을 따라 롯의 떼까지 낮게 돌아본다",
       "portraitBeat": "돌을 옮기자 가는 물줄기가 롯의 떼 쪽으로 흐른다",
       "landscapeBeat": "물 흐름을 따라 롯의 떼까지 낮게 돌아본다"
      },
      {
       "id": "gen-13-1-b",
       "label": "떠나는 롯을 배웅한다",
       "resultLine": "마지막 양이 떠났다. 이제 목자들이 마주칠 일도 줄었다.",
       "route": "reflection",
       "reaction": "언덕을 넘는 마지막 양을 따라가다 빈 길에 멈춘다",
       "portraitBeat": "마지막 양이 언덕을 넘고 딸랑임이 멀어진다",
       "landscapeBeat": "언덕을 넘는 마지막 양을 따라가다 빈 길에 멈춘다"
      }
     ]
    },
    {
     "id": "gen-13-2",
     "label": "물과 풀밭을 번갈아 쓰자고 한다",
     "outcome": {
      "mood": "warning",
      "subtitle": "며칠은 차례대로 물을 긷습니다. 물이 줄자 누가 먼저 양을 데려올지 다시 말이 오갑니다."
     },
     "followups": [
      {
       "id": "gen-13-2-a",
       "label": "두 집 목자를 함께 부른다",
       "resultLine": "두 목자가 처음으로 같은 자리에서 필요한 물의 양을 말했다.",
       "route": "reflection",
       "reaction": "두 목자가 양쪽에서 우물 앞으로 걸어온다",
       "portraitBeat": "서로 마주 보던 목자들이 우물 곁에 나란히 선다",
       "landscapeBeat": "두 목자가 양쪽에서 우물 앞으로 걸어온다"
      },
      {
       "id": "gen-13-2-b",
       "label": "한 계절만 시험해 본다",
       "resultLine": "이번 철의 순서는 정했다. 다음 철엔 다시 의논해야 한다.",
       "route": "reflection",
       "reaction": "표시한 돌 양쪽에서 한 떼만 움직인다",
       "portraitBeat": "돌 하나로 순서를 표시하자 한 무리가 뒤로 빠진다",
       "landscapeBeat": "표시한 돌 양쪽에서 한 떼만 움직인다"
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
    "reference": "창세기 13:5–12",
    "summary": "아브람과 롯의 목자들이 다투자 아브람은 롯에게 먼저 갈 곳을 고르라고 했습니다. 롯은 물이 넉넉한 요단 들을 택했습니다.",
    "bridge": "갈라진 두 길 가운데 롯의 길을 따라가 전쟁과 포로 소식을 듣는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-14"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-14": {
   "id": "gen-14",
   "chapter": 14,
   "title": "왕이 내미는 물품",
   "pov": "아브람",
   "observe": "구출된 사람과 돌아온 물품을 일행과 함께 확인한다",
   "question": "내 몫과 동료들 몫을 내가 함께 결정해도 될까?",
   "branches": [
    {
     "id": "gen-14-1",
     "label": "수고한 대가로 물품을 받는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "빈자리는 물품으로 채워집니다. 얼마 뒤 살림이 왕 덕에 늘었다는 말이 들립니다."
     },
     "followups": [
      {
       "id": "gen-14-1-a",
       "label": "받은 몫을 사람들 앞에서 밝힌다",
       "resultLine": "무엇을 받았는지 모두 보았다. 왕에게 받았다는 말도 남았다.",
       "route": "reflection",
       "reaction": "천 위로 쌓이는 물건 뒤에 증인들이 보인다",
       "portraitBeat": "펼친 천 위에 물건을 하나씩 놓자 웅성임이 줄어든다",
       "landscapeBeat": "천 위로 쌓이는 물건 뒤에 증인들이 보인다"
      },
      {
       "id": "gen-14-1-b",
       "label": "동료와 다시 나눈다",
       "resultLine": "함께 수고한 사람에게 몫이 돌아갔다.",
       "route": "reflection",
       "reaction": "몫이 사람 사이를 옆으로 건너간다",
       "portraitBeat": "동료가 자기 앞의 물건 일부를 다른 사람에게 민다",
       "landscapeBeat": "몫이 사람 사이를 옆으로 건너간다"
      }
     ]
    },
    {
     "id": "gen-14-2",
     "label": "함께 간 사람들에게도 받지 말자고 한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "내 뜻은 전했지만 한 사람이 집에 가져갈 몫을 기다렸다고 말합니다. 아브람은 빈손을 내려다봅니다."
     },
     "followups": [
      {
       "id": "gen-14-2-a",
       "label": "각자 뜻을 묻는다",
       "resultLine": "어떤 동료는 받았고 어떤 동료는 사양했다.",
       "route": "reflection",
       "reaction": "짐을 드는 동료와 손을 젓는 동료를 같은 거리에 둔다",
       "portraitBeat": "한 명은 짐을 들고 다른 한 명은 손을 젓는다",
       "landscapeBeat": "짐을 드는 동료와 손을 젓는 동료를 같은 거리에 둔다"
      },
      {
       "id": "gen-14-2-b",
       "label": "내 몫만 따로 정한다",
       "resultLine": "나는 빈손으로 돌아갔다. 동료들은 각자 정할 수 있었다.",
       "route": "reflection",
       "reaction": "내 앞의 빈칸과 이웃의 몫을 나란히 남긴다",
       "portraitBeat": "내 몫을 옆으로 밀어도 동료들의 몫은 그대로 남는다",
       "landscapeBeat": "내 앞의 빈칸과 이웃의 몫을 나란히 남긴다"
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
    "reference": "창세기 14:21–24",
    "summary": "소돔 왕이 물품을 가지라고 했지만 아브람은 자기 몫을 거절했습니다. 함께 간 사람들의 몫은 따로 남겨 두었습니다.",
    "bridge": "멜기세덱을 만난 뒤의 귀갓길에서 빈 장막과 밤하늘을 본다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-15"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-15": {
   "id": "gen-15",
   "chapter": 15,
   "title": "별 아래의 질문",
   "pov": "아브람",
   "observe": "장막에 남은 살림과 그것을 맡은 사람을 본다",
   "question": "약속을 들었지만 아이가 없다. 무엇을 더 묻고 싶을까?",
   "branches": [
    {
     "id": "gen-15-1",
     "label": "집을 이을 사람을 내 선에서 정한다",
     "outcome": {
      "mood": "warning",
      "subtitle": "집안일을 상의할 사람은 정해집니다. 홀로 남은 밤, 서운하다는 말은 여전히 꺼내기 어렵습니다."
     },
     "followups": [
      {
       "id": "gen-15-1-a",
       "label": "사래와 내 결정을 의논한다",
       "resultLine": "사래에게도 이 결정이 어떤 의미인지 듣게 됐다.",
       "route": "reflection",
       "reaction": "사래의 눈길이 닿는 빈자리를 화면 한쪽에 남긴다",
       "portraitBeat": "사래가 말을 듣다 빈자리를 내려다본다",
       "landscapeBeat": "사래의 눈길이 닿는 빈자리를 화면 한쪽에 남긴다"
      },
      {
       "id": "gen-15-1-b",
       "label": "결정을 잠시 거둔다",
       "resultLine": "집을 이을 사람을 알리는 일이 잠시 멈췄다.",
       "route": "reflection",
       "reaction": "멀어지는 사람을 부르면 화면 끝에서 돌아본다",
       "portraitBeat": "결정을 알리러 가던 사람을 손짓으로 멈춘다",
       "landscapeBeat": "멀어지는 사람을 부르면 화면 끝에서 돌아본다"
      }
     ]
    },
    {
     "id": "gen-15-2",
     "label": "얼마나 기다려야 하는지 한 번 더 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "언제냐고 묻다가 오래 기다리느라 힘들었다는 말이 먼저 나옵니다. 아브람은 별 아래에 잠시 더 서 있습니다."
     },
     "followups": [
      {
       "id": "gen-15-2-a",
       "label": "사래를 불러 별을 본다",
       "resultLine": "사래도 같은 별을 보았다. 기다릴 날은 알 수 없었다.",
       "route": "reflection",
       "reaction": "두 사람의 그림자가 나란해진 뒤 하늘을 올려다본다",
       "portraitBeat": "장막 자락이 걷히고 두 그림자 위로 별이 드러난다",
       "landscapeBeat": "두 사람의 그림자가 나란해진 뒤 하늘을 올려다본다"
      },
      {
       "id": "gen-15-2-b",
       "label": "기다리기 힘들다고 말한다",
       "resultLine": "말을 꺼낸 뒤에도 밤은 길었다. 답답함을 숨기지는 않았다.",
       "route": "reflection",
       "reaction": "고개를 고정해 별 아래 긴 숨을 기다린다",
       "portraitBeat": "마지막 말 뒤 숨을 길게 내쉰다. 밤하늘을 그대로 둔다",
       "landscapeBeat": "고개를 고정해 별 아래 긴 숨을 기다린다"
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
    "reference": "창세기 15:1–6",
    "summary": "아브람은 하나님께 자신에게 자식이 없다는 사정을 말했습니다. 하나님이 그에게서 날 자손을 약속하시자 아브람은 그 말씀을 믿었습니다.",
    "bridge": "언약과 후손의 먼 미래를 지나 사래가 견딘 긴 기다림을 보여준다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-16"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-16": {
   "id": "gen-16",
   "chapter": 16,
   "title": "광야의 샘",
   "pov": "하갈",
   "observe": "샘에서 손을 적시고 달아온 길을 돌아본다",
   "question": "지친 내가 지금 가장 먼저 하고 싶은 말은 뭘까?",
   "branches": [
    {
     "id": "gen-16-1",
     "label": "말할 힘이 없어 샘 곁에서 잠시 쉰다",
     "outcome": {
      "mood": "grace",
      "subtitle": "하갈은 샘 곁에 앉아 숨을 고릅니다. 갈 곳을 정하기 전에 물소리가 먼저 들립니다."
     },
     "followups": [
      {
       "id": "gen-16-1-a",
       "label": "물을 마시고 일어난다",
       "resultLine": "갈증이 조금 가셨다. 어디로 갈지는 더 생각할 수 있었다.",
       "route": "reflection",
       "reaction": "일어날 때 샘 너머 길이 눈높이에 들어온다",
       "portraitBeat": "손에서 물이 떨어지고 천천히 수평선이 올라온다",
       "landscapeBeat": "일어날 때 샘 너머 길이 눈높이에 들어온다"
      },
      {
       "id": "gen-16-1-b",
       "label": "떠나온 이유를 이야기한다",
       "resultLine": "도망쳐 나온 까닭을 처음부터 말할 수 있었다.",
       "route": "reflection",
       "reaction": "잔물결이 얼굴에서 길의 반사까지 퍼진다",
       "portraitBeat": "말이 끊기는 동안 물에 비친 얼굴이 잔물결에 흔들린다",
       "landscapeBeat": "잔물결이 얼굴에서 길의 반사까지 퍼진다"
      }
     ]
    },
    {
     "id": "gen-16-2",
     "label": "두려운 곳으로 돌아가야 하는지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "하갈이 두렵다고 말하자 막혔던 말이 조금씩 나옵니다. 샘 곁에는 들어 주는 이가 있습니다."
     },
     "followups": [
      {
       "id": "gen-16-2-a",
       "label": "무엇이 두려운지 더 말한다",
       "resultLine": "돌아가는 길에서 무엇이 두려운지 하나씩 짚었다.",
       "route": "reflection",
       "reaction": "손이 옷자락을 쥘 때 길은 시야 끝에 남는다",
       "portraitBeat": "떨리던 손으로 옷자락을 모아 쥔다",
       "landscapeBeat": "손이 옷자락을 쥘 때 길은 시야 끝에 남는다"
      },
      {
       "id": "gen-16-2-b",
       "label": "아이의 앞날을 묻는다",
       "resultLine": "내 걱정이 뱃속 아이의 삶에까지 닿아 있음을 깨달았다.",
       "route": "reflection",
       "reaction": "배에 손을 얹고 물가의 풀을 함께 본다",
       "portraitBeat": "배에 얹은 손이 호흡에 맞춰 오르내린다",
       "landscapeBeat": "배에 손을 얹고 물가의 풀을 함께 본다"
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
    "reference": "창세기 16:6–8, 13",
    "summary": "사래가 하갈을 괴롭게 하자 하갈은 달아났습니다. 광야에서 하나님의 사자를 만난 하갈은 자신에게 말씀하신 하나님을 자신을 보시는 분이라 불렀습니다.",
    "bridge": "이스마엘의 출생을 보여주고 아브람이 아흔아홉 살이 된 때로 건너간다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-17"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-17": {
   "id": "gen-17",
   "chapter": 17,
   "title": "두 아들의 앞날",
   "pov": "아브라함",
   "observe": "새 이름을 듣고 장막 밖 이스마엘을 바라본다",
   "question": "앞으로 태어날 아이와 이미 곁에 있는 아이를 어떻게 품을까?",
   "branches": [
    {
     "id": "gen-17-1",
     "label": "새 약속만 듣고 이스마엘 이야기는 꺼내지 않는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "기쁜 소식을 듣고 돌아섰다가 이스마엘과 마주칩니다. 미처 묻지 못한 말이 떠오릅니다."
     },
     "followups": [
      {
       "id": "gen-17-1-a",
       "label": "돌아서서 다시 여쭙는다",
       "resultLine": "이번에는 묻지 못했던 이스마엘의 이름을 입에 올렸다.",
       "route": "reflection",
       "reaction": "이름을 부르며 소년이 사라진 쪽으로 돌아본다",
       "portraitBeat": "멀어지던 발소리에 몸을 돌려 이스마엘의 이름을 부른다",
       "landscapeBeat": "이름을 부르며 소년이 사라진 쪽으로 돌아본다"
      },
      {
       "id": "gen-17-1-b",
       "label": "이스마엘 곁에 앉는다",
       "resultLine": "이스마엘이 자리를 내주었다. 한동안 둘이 같이 앉았다.",
       "route": "reflection",
       "reaction": "앉으며 소년과 같은 높이에서 긴 선을 긋는다",
       "portraitBeat": "소년이 옆자리를 비우고 함께 땅에 선을 긋는다",
       "landscapeBeat": "앉으며 소년과 같은 높이에서 긴 선을 긋는다"
      }
     ]
    },
    {
     "id": "gen-17-2",
     "label": "새 약속이 믿기 어렵다고 솔직히 말한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "기대와 두려움이 있다는 말이 함께 나옵니다. 아브라함은 애써 웃지 않고 그 자리에 섭니다."
     },
     "followups": [
      {
       "id": "gen-17-2-a",
       "label": "사라에게 들은 말을 전한다",
       "resultLine": "사라도 내게 어떤 약속이 주어졌는지 알게 됐다.",
       "route": "reflection",
       "reaction": "풀린 실이 사라의 양손 사이에 늘어진다",
       "portraitBeat": "사라의 손에서 실이 풀리고 시선이 마주친다",
       "landscapeBeat": "풀린 실이 사라의 양손 사이에 늘어진다"
      },
      {
       "id": "gen-17-2-b",
       "label": "이스마엘을 위해 간구한다",
       "resultLine": "새로 태어날 아이를 생각하면서도 이스마엘을 위해 기도했다.",
       "route": "reflection",
       "reaction": "기도 후 장막 틈에 소년이 다시 들어온다",
       "portraitBeat": "기도가 끝나자 멀리 있던 소년이 다시 화면에 들어온다",
       "landscapeBeat": "기도 후 장막 틈에 소년이 다시 들어온다"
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
    "reference": "창세기 17:15–21",
    "summary": "하나님이 사라에게서 아들이 날 것이라고 하시자 아브라함은 웃었습니다. 아브라함이 이스마엘을 위해 말하자 하나님은 이스마엘에게도 복을 주겠다고 하셨습니다.",
    "bridge": "언약의 표를 지나 한낮 장막 앞에 낯선 세 사람이 선다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-18"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-18": {
   "id": "gen-18",
   "chapter": 18,
   "title": "소돔을 두고",
   "pov": "아브라함",
   "observe": "손님들이 떠난 뒤 멀리 성이 보인다",
   "question": "성 안에 내가 아는 사람이 없다 해도 말을 걸까?",
   "branches": [
    {
     "id": "gen-18-1",
     "label": "이미 정해진 일이라 여겨 돌아선다",
     "outcome": {
      "mood": "warning",
      "subtitle": "저녁이 되어도 소돔 쪽이 눈에 밟힙니다. 아브라함은 한마디도 묻지 못한 채 자리를 비웠습니다."
     },
     "followups": [
      {
       "id": "gen-18-1-a",
       "label": "돌아서서 다시 다가간다",
       "resultLine": "떠나던 발길을 돌려 성을 두고 다시 말할 기회를 얻었다.",
       "route": "reflection",
       "reaction": "등졌던 성이 천천히 다시 시야에 들어온다",
       "portraitBeat": "발길을 돌려 언덕 끝에 멈추고 입을 연다",
       "landscapeBeat": "등졌던 성이 천천히 다시 시야에 들어온다"
      },
      {
       "id": "gen-18-1-b",
       "label": "가족에게 소식을 전한다",
       "resultLine": "집에 있던 사람들도 성의 소식을 함께 기다렸다.",
       "route": "reflection",
       "reaction": "가족들 시선이 먼 성 쪽으로 모인다",
       "portraitBeat": "가족들이 하던 일을 멈추고 성 쪽을 본다",
       "landscapeBeat": "가족들 시선이 먼 성 쪽으로 모인다"
      }
     ]
    },
    {
     "id": "gen-18-2",
     "label": "소돔에 사는 롯의 안부부터 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "롯의 이름을 입에 올립니다. 곧 그 이웃에게도 기다리는 사람이 있겠다는 생각이 듭니다."
     },
     "followups": [
      {
       "id": "gen-18-2-a",
       "label": "롯의 이웃들도 떠올린다",
       "resultLine": "롯의 집 말고도 그곳에 사는 여러 가족이 떠올랐다.",
       "route": "reflection",
       "reaction": "한 집에서 이웃집 연기로 천천히 눈길을 옮긴다",
       "portraitBeat": "성 안의 여러 집에서 피어오르는 연기를 차례로 본다",
       "landscapeBeat": "한 집에서 이웃집 연기로 천천히 눈길을 옮긴다"
      },
      {
       "id": "gen-18-2-b",
       "label": "성을 위해 한 번 더 간구한다",
       "resultLine": "마지막으로 한 번 더 간구하고 언덕에 남았다.",
       "route": "reflection",
       "reaction": "멀리 남은 성을 고정한 채 기도 끝을 기다린다",
       "portraitBeat": "한 번 삼킨 숨 뒤에 다시 말을 꺼낸다. 성을 오래 비춘다",
       "landscapeBeat": "멀리 남은 성을 고정한 채 기도 끝을 기다린다"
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
    "reference": "창세기 18:23–33",
    "summary": "아브라함은 소돔에 의로운 사람이 있다면 그들을 함께 쓸어버리시겠느냐고 하나님께 물었습니다. 그는 의로운 사람이 열 명만 있어도 그곳을 살려 주실지 물었습니다.",
    "bridge": "언덕에서 성문으로 시선을 넘겨 저녁에 롯이 손님을 맞게 한다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-19"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-19": {
   "id": "gen-19",
   "chapter": 19,
   "title": "성 밖으로",
   "pov": "롯",
   "observe": "새벽빛이 문틈으로 비치고 가족이 머뭇거린다",
   "question": "지금 떠나야 한다는데 내 발을 붙드는 건 뭘까?",
   "branches": [
    {
     "id": "gen-19-1",
     "label": "가족과 집에 조금 더 머문다",
     "outcome": {
      "mood": "warning",
      "subtitle": "날이 밝고 나서야 롯은 식구들을 돌아봅니다. 문을 나설 때는 가까운 성으로 갈 틈을 놓쳤습니다."
     },
     "followups": [
      {
       "id": "gen-19-1-a",
       "label": "짐을 놓고 손을 잡는다",
       "resultLine": "짐을 두고 나오자 한 손으로 가족을 붙들 수 있었다.",
       "route": "reflection",
       "reaction": "놓은 짐이 뒤로 밀리고 가족 손이 옆에 남는다",
       "portraitBeat": "바닥에 묶음이 떨어지고 빈손으로 가족의 손을 잡는다",
       "landscapeBeat": "놓은 짐이 뒤로 밀리고 가족 손이 옆에 남는다"
      },
      {
       "id": "gen-19-1-b",
       "label": "가족이 다 있는지 부른다",
       "resultLine": "뒤에서 답하는 소리가 들렸다. 흩어진 식구들이 다시 모였다.",
       "route": "reflection",
       "reaction": "한쪽부터 식구를 세며 마지막 빈자리에서 멎는다",
       "portraitBeat": "한 명씩 돌아보며 마지막 발소리가 닿을 때까지 기다린다",
       "landscapeBeat": "한쪽부터 식구를 세며 마지막 빈자리에서 멎는다"
      }
     ]
    },
    {
     "id": "gen-19-2",
     "label": "가까운 성을 청하지 않고 산으로 간다",
     "outcome": {
      "mood": "warning",
      "subtitle": "산길이 이어질수록 가족의 걸음이 느려집니다. 롯은 숨소리가 들리는 곳에서 멈춰 섭니다."
     },
     "followups": [
      {
       "id": "gen-19-2-a",
       "label": "느린 사람 곁에 선다",
       "resultLine": "앞사람들과 거리는 벌어졌지만 뒤처진 사람은 혼자가 아니었다.",
       "route": "reflection",
       "reaction": "앞선 무리는 작아지고 옆 사람은 같은 크기로 걷는다",
       "portraitBeat": "앞서가던 일행과 거리가 벌어지고 곁의 숨이 고르게 된다",
       "landscapeBeat": "앞선 무리는 작아지고 옆 사람은 같은 크기로 걷는다"
      },
      {
       "id": "gen-19-2-b",
       "label": "쉴 곳을 먼저 찾는다",
       "resultLine": "그늘에서 숨을 돌렸다. 가야 할 산길은 남았다.",
       "route": "reflection",
       "reaction": "바위 그늘을 따라 가족이 차례로 앉는다",
       "portraitBeat": "바위 그늘에 앉자 일행의 굽은 등이 조금 펴진다",
       "landscapeBeat": "바위 그늘을 따라 가족이 차례로 앉는다"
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
    "reference": "창세기 19:15–22",
    "summary": "롯이 머뭇거리자 두 천사는 롯과 아내와 두 딸의 손을 잡아 성 밖으로 이끌었습니다. 롯은 가까운 성으로 피하게 해 달라고 청했습니다.",
    "bridge": "소알과 롯의 아내, 아브라함이 본 연기, 동굴 이후의 후손을 구분해 전한다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-20"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-20": {
   "id": "gen-20",
   "chapter": 20,
   "title": "그랄에서의 대답",
   "pov": "아브라함",
   "observe": "그랄 길목에서 사라와 낯선 성을 본다",
   "question": "내가 두려워서 하려는 말이 사라에게 어떤 일이 될까?",
   "branches": [
    {
     "id": "gen-20-1",
     "label": "그랄에 들어가기 전에 사라와 머물 곳을 의논한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "사라는 자신이 걱정하는 일을 말합니다. 두 사람은 길을 조금 돌아가 함께 머물 곳을 고릅니다."
     },
     "followups": [
      {
       "id": "gen-20-1-a",
       "label": "사라가 고른 길로 간다",
       "resultLine": "사라가 고른 길을 둘이 함께 걸었다.",
       "route": "reflection",
       "reaction": "먼저 걷는 사라 쪽으로 시선을 돌리고 보폭을 맞춘다",
       "portraitBeat": "사라가 앞장서고 뒤따라가는 발이 같은 길로 접어든다",
       "landscapeBeat": "먼저 걷는 사라 쪽으로 시선을 돌리고 보폭을 맞춘다"
      },
      {
       "id": "gen-20-1-b",
       "label": "함께 쉴 곳을 찾는다",
       "resultLine": "어디서 머물지 두 사람이 함께 정했다.",
       "route": "reflection",
       "reaction": "서로 다른 쪽을 살피다 한곳에서 눈이 마주친다",
       "portraitBeat": "두 사람이 짐을 풀 수 있는 빈 곳을 함께 살핀다",
       "landscapeBeat": "서로 다른 쪽을 살피다 한곳에서 눈이 마주친다"
      }
     ]
    },
    {
     "id": "gen-20-2",
     "label": "아비멜렉이 따져 묻자 변명하기 전에 사라의 말을 듣는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "사라가 말을 시작하자 아브라함은 준비한 대답을 멈춥니다. 그날의 일을 사라의 말로 처음 듣습니다."
     },
     "followups": [
      {
       "id": "gen-20-2-a",
       "label": "사라에게 먼저 사과한다",
       "resultLine": "사라는 사과를 들었다. 대답은 조금 더 기다려야 했다.",
       "route": "reflection",
       "reaction": "사라가 몸을 돌릴 공간을 남기고 기다린다",
       "portraitBeat": "말을 마쳐도 사라의 얼굴을 서둘러 돌려세우지 않는다",
       "landscapeBeat": "사라가 몸을 돌릴 공간을 남기고 기다린다"
      },
      {
       "id": "gen-20-2-b",
       "label": "왕에게 사실을 직접 말한다",
       "resultLine": "왕은 내 입으로 사실을 들었다. 해명할 책임이 내게 돌아왔다.",
       "route": "reflection",
       "reaction": "한 걸음 비켜서며 왕과 사라 사이가 열린다",
       "portraitBeat": "사라 앞을 가리던 몸을 비키자 왕의 시선이 둘 사이를 오간다",
       "landscapeBeat": "한 걸음 비켜서며 왕과 사라 사이가 열린다"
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
    "reference": "창세기 20:9–13",
    "summary": "아비멜렉이 따져 묻자 아브라함은 그곳에서 자신이 죽을까 두려웠으며, 사라에게 자신을 오라비라고 말해 달라고 했다고 밝혔습니다.",
    "bridge": "사라의 귀환과 아브라함의 기도를 거쳐 약속한 때에 아이 울음이 들린다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-21"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-21": {
   "id": "gen-21",
   "chapter": 21,
   "title": "물이 떨어진 뒤",
   "pov": "하갈",
   "observe": "빈 가죽 부대와 아이가 누운 그늘을 번갈아 본다",
   "question": "아이 곁에 있는 것과 물을 찾는 일을 어떻게 함께 할까?",
   "branches": [
    {
     "id": "gen-21-1",
     "label": "아이 곁에 앉아 손을 잡는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "하갈은 옆에 앉아 아이의 이름을 부릅니다. 아이는 눈을 뜨고 잡힌 손을 봅니다."
     },
     "followups": [
      {
       "id": "gen-21-1-a",
       "label": "아이에게 말을 건다",
       "resultLine": "아이가 내 쪽을 봤다. 목마름은 여전히 가시지 않았다.",
       "route": "reflection",
       "reaction": "아이의 손가락과 고개 움직임을 한 번에 본다",
       "portraitBeat": "아이의 손가락이 내 손을 약하게 감싼다",
       "landscapeBeat": "아이의 손가락과 고개 움직임을 한 번에 본다"
      },
      {
       "id": "gen-21-1-b",
       "label": "곁에서 주변을 살핀다",
       "resultLine": "아이를 혼자 두지 않고 가까운 곳부터 살폈다.",
       "route": "reflection",
       "reaction": "아이를 한쪽에 남기고 바위 틈을 천천히 살핀다",
       "portraitBeat": "그늘 안에 아이를 두고 눈으로 바위 사이를 훑는다",
       "landscapeBeat": "아이를 한쪽에 남기고 바위 틈을 천천히 살핀다"
      }
     ]
    },
    {
     "id": "gen-21-2",
     "label": "물이 조금 남았을 때 그늘과 물을 구할 곳을 살핀다",
     "outcome": {
      "mood": "grace",
      "subtitle": "그늘에서 남은 물을 나눠 마시자 아이의 숨이 가라앉습니다. 하갈은 한낮의 더위가 누그러지기를 기다립니다."
     },
     "followups": [
      {
       "id": "gen-21-2-a",
       "label": "쉬는 동안 남은 물을 나눈다",
       "resultLine": "한 모금씩 나눴다. 이제 부대는 거의 비었다.",
       "route": "reflection",
       "reaction": "부대 끝과 잔에 떨어지는 물을 나란히 잡는다",
       "portraitBeat": "부대를 기울여 작은 잔에 떨어지는 물을 본다",
       "landscapeBeat": "부대 끝과 잔에 떨어지는 물을 나란히 잡는다"
      },
      {
       "id": "gen-21-2-b",
       "label": "그늘 사이로 갈 길을 찾는다",
       "resultLine": "다음에 쉴 그늘을 찾았다. 거기까지 걸을 힘을 모았다.",
       "route": "reflection",
       "reaction": "두 그늘 사이 햇볕에 드러난 거리를 따라본다",
       "portraitBeat": "두 그늘 사이 햇빛을 손으로 가늠하고 짐을 든다",
       "landscapeBeat": "두 그늘 사이 햇볕에 드러난 거리를 따라본다"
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
    "reference": "창세기 21:14–19",
    "summary": "광야에서 물이 떨어지자 하갈은 아이와 떨어져 앉아 울었습니다. 하나님은 아이의 울음소리를 들으셨고, 하갈은 우물을 보고 물을 길어 아이에게 먹였습니다.",
    "bridge": "하갈과 이스마엘의 이후 삶, 브엘세바의 언약을 거쳐 자란 이삭을 만난다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-22"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-22": {
   "id": "gen-22",
   "chapter": 22,
   "title": "산에서 내려가기 전",
   "pov": "아브라함",
   "observe": "숫양을 드린 뒤 내려갈 길에 이삭이 서 있다",
   "question": "함께 산을 내려가며 아들에게 무슨 말을 할까?",
   "branches": [
    {
     "id": "gen-22-1",
     "label": "숫양을 드린 뒤 이름을 붙이지 않고 내려간다",
     "outcome": {
      "mood": "warning",
      "subtitle": "두 사람은 말없이 산길을 내려옵니다. 집 가까이에 와서야 산 위에서 무슨 일이 있었는지 떠올립니다."
     },
     "followups": [
      {
       "id": "gen-22-1-a",
       "label": "산을 한 번 더 돌아본다",
       "resultLine": "산 위에서 있었던 일을 돌아보고 이삭 뒤를 따라 내려갔다.",
       "route": "reflection",
       "reaction": "산마루에서 돌아오며 이삭의 등을 다시 찾는다",
       "portraitBeat": "시선이 산마루에 머물다 앞서가는 이삭에게 돌아온다",
       "landscapeBeat": "산마루에서 돌아오며 이삭의 등을 다시 찾는다"
      },
      {
       "id": "gen-22-1-b",
       "label": "이삭의 보폭에 맞춘다",
       "resultLine": "아들이 더는 내 걸음을 쫓아 뛰지 않아도 됐다.",
       "route": "reflection",
       "reaction": "발이 번갈아 화면 아래로 들어와 박자가 맞는다",
       "portraitBeat": "두 사람의 발소리가 한 박자씩 맞는다",
       "landscapeBeat": "발이 번갈아 화면 아래로 들어와 박자가 맞는다"
      }
     ]
    },
    {
     "id": "gen-22-2",
     "label": "숫양을 드린 뒤 이삭에게 어떤 마음이었는지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "이삭은 한동안 말이 없습니다. 아브라함은 발걸음을 멈추고 아들이 입을 열 때까지 기다립니다."
     },
     "followups": [
      {
       "id": "gen-22-2-a",
       "label": "말없이 기다린다",
       "resultLine": "한참 뒤 이삭이 먼저 입을 열었다.",
       "route": "reflection",
       "reaction": "옆얼굴을 시야 안쪽에 두고 빈 산길을 남긴다",
       "portraitBeat": "이삭이 숨을 들이쉬고 입을 열 때까지 옆에 선다",
       "landscapeBeat": "옆얼굴을 시야 안쪽에 두고 빈 산길을 남긴다"
      },
      {
       "id": "gen-22-2-b",
       "label": "내가 두려웠던 순간도 나눈다",
       "resultLine": "아들도 내가 두려웠다는 사실을 알게 됐다.",
       "route": "reflection",
       "reaction": "이삭의 시선이 돌아왔다 다시 길로 향한다",
       "portraitBeat": "아들이 잠깐 나를 본 뒤 나란히 다시 걷는다",
       "landscapeBeat": "이삭의 시선이 돌아왔다 다시 길로 향한다"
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
    "reference": "창세기 22:11–14",
    "summary": "하나님의 사자가 이삭에게 손대지 말라고 하자 아브라함은 멈췄습니다. 그는 이삭 대신 숫양을 제물로 드리고 그곳에 하나님이 마련하신다는 뜻의 이름을 붙였습니다.",
    "bridge": "약속을 다시 듣고 나홀의 가족과 리브가의 이름을 소개한 뒤 사라를 떠나보낸다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-23"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-23": {
   "id": "gen-23",
   "chapter": 23,
   "title": "사라를 모실 자리",
   "pov": "아브라함",
   "observe": "사라를 떠나보내고 낯선 땅의 사람들 앞에 선다",
   "question": "오늘 모실 곳과 훗날 가족이 돌아올 곳을 어떻게 정할까?",
   "branches": [
    {
     "id": "gen-23-1",
     "label": "에브론이 밭과 굴을 주겠다는 말을 받아들인다",
     "outcome": {
      "mood": "grace",
      "subtitle": "사라를 모신 뒤 사람들이 하나둘 돌아갑니다. 아브라함은 훗날 다시 올 수 있는지를 물어봅니다."
     },
     "followups": [
      {
       "id": "gen-23-1-a",
       "label": "증인들 앞에서 조건을 확인한다",
       "resultLine": "다시 찾아올 때 어떤 약속이 있었는지 증인들이 함께 들었다.",
       "route": "reflection",
       "reaction": "증인 손끝을 따라 굴과 밭 끝을 본다",
       "portraitBeat": "증인들이 밭과 굴의 경계를 차례로 가리킨다",
       "landscapeBeat": "증인 손끝을 따라 굴과 밭 끝을 본다"
      },
      {
       "id": "gen-23-1-b",
       "label": "값을 치르겠다고 다시 말한다",
       "resultLine": "값을 다시 의논하게 됐다. 저울 위에 은이 놓였다.",
       "route": "reflection",
       "reaction": "저울 양쪽 접시가 같은 높이에 오는 순간을 기다린다",
       "portraitBeat": "저울 위에 은이 놓이며 추의 흔들림이 줄어든다",
       "landscapeBeat": "저울 양쪽 접시가 같은 높이에 오는 순간을 기다린다"
      }
     ]
    },
    {
     "id": "gen-23-2",
     "label": "다른 집의 무덤을 이번 한 번만 빌린다",
     "outcome": {
      "mood": "warning",
      "subtitle": "밭값은 남았지만 사라의 무덤은 남의 땅에 있습니다. 다시 찾을 때마다 먼저 문을 두드립니다."
     },
     "followups": [
      {
       "id": "gen-23-2-a",
       "label": "다음 방문을 의논한다",
       "resultLine": "다음에 올 날은 정했지만 무덤은 여전히 빌린 자리였다.",
       "route": "reflection",
       "reaction": "문 옆을 비켜 준 주인 너머로 길이 보인다",
       "portraitBeat": "집주인이 문을 열고 다시 찾아올 길을 가리킨다",
       "landscapeBeat": "문 옆을 비켜 준 주인 너머로 길이 보인다"
      },
      {
       "id": "gen-23-2-b",
       "label": "가족의 터를 따로 찾는다",
       "resultLine": "가족이 함께 둘러볼 땅을 찾았다. 아직 우리 땅은 아니다.",
       "route": "reflection",
       "reaction": "언덕 능선을 훑다 가족이 멈춘 자리에 선다",
       "portraitBeat": "가족이 발걸음을 멈춘 언덕에서 묘지로 쓸 땅을 본다",
       "landscapeBeat": "언덕 능선을 훑다 가족이 멈춘 자리에 선다"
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
    "reference": "창세기 23:7–20",
    "summary": "에브론은 아브라함에게 밭과 굴을 주겠다고 했습니다. 아브라함은 밭값을 치러 막벨라 밭과 굴을 얻고 그곳에 사라를 장사했습니다.",
    "bridge": "막벨라에서 돌아온 아브라함이 늙은 종을 부른다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-24"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-24": {
   "id": "gen-24",
   "chapter": 24,
   "title": "지금 갈 것인가",
   "pov": "리브가",
   "observe": "낙타가 기다리는 아침에 가족들이 내 뜻을 묻는다",
   "question": "먼 길을 떠나기 전에 꼭 확인하고 싶은 것은 뭘까?",
   "branches": [
    {
     "id": "gen-24-1",
     "label": "가족과 인사할 며칠만 더 달라고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "떠날 날을 정해 두고 못 했던 이야기를 하나씩 꺼냅니다. 리브가는 미리 고른 날에 길을 나섭니다."
     },
     "followups": [
      {
       "id": "gen-24-1-a",
       "label": "집안 사람들과 작별한다",
       "resultLine": "한 사람씩 인사를 마친 뒤 정한 날에 길을 떠났다.",
       "route": "reflection",
       "reaction": "멀어지며 문가의 마지막 손짓까지 본다",
       "portraitBeat": "손을 놓은 뒤에도 문간의 사람이 손을 흔든다",
       "landscapeBeat": "멀어지며 문가의 마지막 손짓까지 본다"
      },
      {
       "id": "gen-24-1-b",
       "label": "길에서 필요한 것을 배운다",
       "resultLine": "물주머니를 혼자 묶을 수 있게 됐다.",
       "route": "reflection",
       "reaction": "옆에서 보여 준 매듭과 내 매듭을 나란히 둔다",
       "portraitBeat": "물주머니 매듭을 직접 묶고 당겨 본다",
       "landscapeBeat": "옆에서 보여 준 매듭과 내 매듭을 나란히 둔다"
      }
     ]
    },
    {
     "id": "gen-24-2",
     "label": "떠나겠다고 답하기 전에 종에게 이삭을 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "종의 말에서 처음으로 이삭이 사는 집을 그려 봅니다. 만나면 물어보고 싶은 말이 하나 생깁니다."
     },
     "followups": [
      {
       "id": "gen-24-2-a",
       "label": "이삭에게 물어볼 말을 정한다",
       "resultLine": "길 끝에서 이삭을 만나면 무엇부터 물을지 정했다.",
       "route": "reflection",
       "reaction": "오른쪽 종을 향해 고개를 돌려 작은 목소리로 연습한다",
       "portraitBeat": "종에게 첫 질문을 작게 연습하다 웃음을 삼킨다",
       "landscapeBeat": "오른쪽 종을 향해 고개를 돌려 작은 목소리로 연습한다"
      },
      {
       "id": "gen-24-2-b",
       "label": "내가 바라는 생활도 말한다",
       "resultLine": "종도 내가 어떤 삶을 바라는지 듣고 길을 나섰다.",
       "route": "reflection",
       "reaction": "길을 가리키던 팔이 내려가며 눈이 마주친다",
       "portraitBeat": "종이 길을 가리키던 손을 거두고 듣는다",
       "landscapeBeat": "길을 가리키던 팔이 내려가며 눈이 마주친다"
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
    "reference": "창세기 24:54–61",
    "summary": "리브가의 가족은 리브가가 며칠 더 머물기를 바랐습니다. 함께 가겠느냐는 물음에 리브가는 가겠다고 답하고 길을 떠났습니다.",
    "bridge": "들에서 이삭을 만난 뒤 아브라함의 죽음과 이스마엘의 계보, 쌍둥이 출생을 잇는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-25"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-25": {
   "id": "gen-25",
   "chapter": 25,
   "title": "팥죽 한 그릇",
   "pov": "에서",
   "observe": "지친 손으로 그릇을 향해 손을 내민다. 야곱이 조건을 건다",
   "question": "너무 배고픈 지금, 나중의 일을 결정할 수 있을까?",
   "branches": [
    {
     "id": "gen-25-1",
     "label": "장자의 권리는 그대로 두고 죽만 달라고 한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "에서는 죽을 얻지 못한 채 빈손으로 일어섭니다. 장자의 권리를 넘기는 말도 하지 않습니다."
     },
     "followups": [
      {
       "id": "gen-25-1-a",
       "label": "다른 음식을 찾아본다",
       "resultLine": "다른 그릇에 곡식이 조금 남아 있었다. 장자의 권리는 내게 남았다.",
       "route": "reflection",
       "reaction": "그릇들을 하나씩 열며 남은 양을 비교한다",
       "portraitBeat": "뚜껑을 하나씩 들자 바닥에 남은 곡식이 보인다",
       "landscapeBeat": "그릇들을 하나씩 열며 남은 양을 비교한다"
      },
      {
       "id": "gen-25-1-b",
       "label": "야곱에게 다시 부탁한다",
       "resultLine": "야곱이 국자를 멈췄다. 죽을 줄지는 아직 정해지지 않았다.",
       "route": "reflection",
       "reaction": "국자가 빈 그릇으로 오다 둘 사이에서 멎는다",
       "portraitBeat": "야곱의 국자가 그릇과 솥 사이에 멈춘다",
       "landscapeBeat": "국자가 빈 그릇으로 오다 둘 사이에서 멎는다"
      }
     ]
    },
    {
     "id": "gen-25-2",
     "label": "권리 대신 내일 일을 도와주겠다고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "야곱은 잠시 생각하다 그릇을 내줍니다. 에서는 장자의 권리를 가진 채 죽을 먹습니다."
     },
     "followups": [
      {
       "id": "gen-25-2-a",
       "label": "약속한 일을 하러 간다",
       "resultLine": "다음 날 야곱과 일을 나눴다. 죽 한 그릇의 약속을 지켰다.",
       "route": "reflection",
       "reaction": "다음 날 두 사람 앞에 일감이 나뉜다",
       "portraitBeat": "아침빛 속에서 야곱이 일감을 반으로 나눈다",
       "landscapeBeat": "다음 날 두 사람 앞에 일감이 나뉜다"
      },
      {
       "id": "gen-25-2-b",
       "label": "왜 그 권리가 필요한지 묻는다",
       "resultLine": "야곱이 불을 줄이고 마주 앉았다. 동생의 속내를 들을 기회가 생겼다.",
       "route": "reflection",
       "reaction": "불길이 낮아지고 야곱의 얼굴이 맞은편에 들어온다",
       "portraitBeat": "야곱이 불을 줄이고 맞은편에 앉는다",
       "landscapeBeat": "불길이 낮아지고 야곱의 얼굴이 맞은편에 들어온다"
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
    "reference": "창세기 25:29–34",
    "summary": "배고픈 에서가 야곱에게 음식을 달라고 했습니다. 에서는 장자의 권리를 야곱에게 팔겠다고 맹세하고 빵과 팥죽을 먹었습니다.",
    "bridge": "형제 사이에 남은 말을 뒤로하고 기근 속 이삭의 그랄 생활을 보여준다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-26"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-26": {
   "id": "gen-26",
   "chapter": 26,
   "title": "물이 있는 자리",
   "pov": "이삭",
   "observe": "물을 찾은 순간 다른 목자들이 우물을 가리킨다",
   "question": "다시 팔 힘이 얼마나 남았을까?",
   "branches": [
    {
     "id": "gen-26-1",
     "label": "먼저 판 우물이라며 그 자리에 남는다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "길러 갈 물은 있지만 양쪽 사람들이 우물마다 모여듭니다. 이삭은 물동이가 돌아올 때까지 자리를 뜨지 못합니다."
     },
     "followups": [
      {
       "id": "gen-26-1-a",
       "label": "밤샘을 나눠 맡는다",
       "resultLine": "번갈아 쉬게 됐다. 우물을 둘러싼 다툼은 남았다.",
       "route": "reflection",
       "reaction": "횃불이 옆 손으로 건너가고 빈자리를 채운다",
       "portraitBeat": "다음 목자가 다가와 횃불을 건네받는다",
       "landscapeBeat": "횃불이 옆 손으로 건너가고 빈자리를 채운다"
      },
      {
       "id": "gen-26-1-b",
       "label": "다른 터를 찾아본다",
       "resultLine": "다른 곳에서 축축한 흙을 찾았다. 다시 파야 한다.",
       "route": "reflection",
       "reaction": "우물에서 돌아서며 다른 흙빛의 터를 본다",
       "portraitBeat": "발끝으로 흙을 헤치자 축축한 흙이 보인다",
       "landscapeBeat": "우물에서 돌아서며 다른 흙빛의 터를 본다"
      }
     ]
    },
    {
     "id": "gen-26-2",
     "label": "물 긷는 순서를 함께 정하자고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "양쪽이 가축을 데려올 때를 정합니다. 다음 날 마주쳐도 고함 대신 차례를 알리는 말이 들립니다."
     },
     "followups": [
      {
       "id": "gen-26-2-a",
       "label": "먼저 지킬 차례를 맡는다",
       "resultLine": "다른 목자들이 쉬러 갔다. 내 차례 동안은 자리를 지켜야 한다.",
       "route": "reflection",
       "reaction": "팽팽한 줄 뒤로 동료들이 앉는다",
       "portraitBeat": "내 손으로 밧줄을 붙들고 다른 이들을 쉬게 한다",
       "landscapeBeat": "팽팽한 줄 뒤로 동료들이 앉는다"
      },
      {
       "id": "gen-26-2-b",
       "label": "상대 목자에게 먼저 물을 긷게 한다",
       "resultLine": "상대 목자가 물을 길었다. 우리 양들은 다음 차례를 기다렸다.",
       "route": "reflection",
       "reaction": "반대편 목자가 줄을 받아 당긴다",
       "portraitBeat": "건네준 두레박이 물에 닿고 뒤의 무리가 간격을 좁힌다",
       "landscapeBeat": "반대편 목자가 줄을 받아 당긴다"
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
    "reference": "창세기 26:19–22",
    "summary": "그랄의 목자들과 우물을 두고 다투자 이삭은 자리를 옮겼습니다. 더 옮겨서 판 우물에서는 다툼이 일어나지 않았습니다.",
    "bridge": "르호봇과 브엘세바의 언약 뒤 늙은 이삭이 에서를 부른다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-27"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-27": {
   "id": "gen-27",
   "chapter": 27,
   "title": "누구냐는 물음",
   "pov": "야곱",
   "observe": "아버지의 목소리가 들리고 손에 든 음식이 식어 간다",
   "question": "내 이름을 말하면 누구를 실망시킬까?",
   "branches": [
    {
     "id": "gen-27-1",
     "label": "들어가기 전 내 이름으로 말씀드리겠다고 한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "리브가는 잠시 아무 말도 하지 않습니다. 야곱은 제 이름으로 아버지 앞에 서고, 에서에게 줄 축복은 받지 않습니다."
     },
     "followups": [
      {
       "id": "gen-27-1-a",
       "label": "어머니에게 돌아간다",
       "resultLine": "음식을 그대로 가져왔다. 어머니도 내가 형의 축복을 받지 않았음을 알았다.",
       "route": "reflection",
       "reaction": "쟁반을 시야 아래 남기고 리브가에게 돌아선다",
       "portraitBeat": "음식을 그대로 든 채 돌아오자 리브가가 자리를 내준다",
       "landscapeBeat": "쟁반을 시야 아래 남기고 리브가에게 돌아선다"
      },
      {
       "id": "gen-27-1-b",
       "label": "내게도 해 줄 말씀이 있는지 묻는다",
       "resultLine": "아버지가 내 손등을 짚었다. 내 이름으로 대화를 시작했다.",
       "route": "reflection",
       "reaction": "아버지 손이 침상에서 내 손등까지 다가온다",
       "portraitBeat": "아버지가 손을 뻗어 내 손등을 더듬는다",
       "landscapeBeat": "아버지 손이 침상에서 내 손등까지 다가온다"
      }
     ]
    },
    {
     "id": "gen-27-2",
     "label": "이미 들어갔어도 다시 묻는 순간 이름을 밝힌다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "이삭의 손이 야곱의 팔에서 떨어집니다. 야곱은 대답을 고치고 축복을 받지 않은 채 물러납니다."
     },
     "followups": [
      {
       "id": "gen-27-2-a",
       "label": "형을 기다린다",
       "resultLine": "형의 발소리가 가까워졌다. 직접 설명할 기회가 남았다.",
       "route": "reflection",
       "reaction": "문 쪽 그림자가 길어져도 발은 멈춰 있다",
       "portraitBeat": "문 너머 발소리가 들려도 자리를 지킨다",
       "landscapeBeat": "문 쪽 그림자가 길어져도 발은 멈춰 있다"
      },
      {
       "id": "gen-27-2-b",
       "label": "아버지께 경위를 말씀드린다",
       "resultLine": "가죽을 벗어 놓자 아버지가 내가 어떻게 꾸몄는지 알게 됐다.",
       "route": "reflection",
       "reaction": "팔에서 푼 가죽과 음식 접시를 함께 둔다",
       "portraitBeat": "팔을 가린 가죽을 풀어 아버지 손 가까이 놓는다",
       "landscapeBeat": "팔에서 푼 가죽과 음식 접시를 함께 둔다"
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
    "reference": "창세기 27:5–13, 18–29",
    "summary": "리브가는 야곱에게 에서인 것처럼 꾸며 이삭에게 가라고 했습니다. 야곱은 자신을 에서라고 말하고 이삭의 축복을 받았습니다.",
    "bridge": "에서의 울음과 분노를 거쳐 집을 떠나는 야곱의 빈손을 비춘다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-28"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-28": {
   "id": "gen-28",
   "chapter": 28,
   "title": "돌베개를 세우기 전",
   "pov": "야곱",
   "observe": "잠에서 깨어 머리맡의 돌에 손을 댄다",
   "question": "오늘 밤 들은 약속을 어떻게 기억할까?",
   "branches": [
    {
     "id": "gen-28-1",
     "label": "돌을 세우지 않고 아침 일찍 걸음을 재촉한다",
     "outcome": {
      "mood": "warning",
      "subtitle": "해가 높기 전에 먼 곳까지 갑니다. 다시 길이 막막할 때는 그 새벽에 들은 말을 떠올리기 어렵습니다."
     },
     "followups": [
      {
       "id": "gen-28-1-a",
       "label": "걸음을 멈추고 되뇐다",
       "resultLine": "잊힐 듯했던 말 한마디를 길 위에서 다시 떠올렸다.",
       "route": "reflection",
       "reaction": "멈춰 선 채 어깨 너머 돌을 본다",
       "portraitBeat": "발소리가 멎고 뒤편 돌에 시선이 머문다",
       "landscapeBeat": "멈춰 선 채 어깨 너머 돌을 본다"
      },
      {
       "id": "gen-28-1-b",
       "label": "돌아가 자리를 표시한다",
       "resultLine": "돌이 있는 자리에 돌아와 알아볼 표시를 남겼다.",
       "route": "reflection",
       "reaction": "작은 돌들이 머리맡 돌 둘레를 채운다",
       "portraitBeat": "주변의 작은 돌을 모아 머리맡 자리를 표시한다",
       "landscapeBeat": "작은 돌들이 머리맡 돌 둘레를 채운다"
      }
     ]
    },
    {
     "id": "gen-28-2",
     "label": "서원을 하기보다 지금 두렵다고 하나님께 말한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "겁이 난다고 입 밖에 내고 한 걸음을 뗍니다. 오늘 걷는 길은 혼자만의 길처럼 느껴지지 않습니다."
     },
     "followups": [
      {
       "id": "gen-28-2-a",
       "label": "두려운 일을 하나씩 말한다",
       "resultLine": "막연하던 두려움을 하나씩 말할 수 있었다.",
       "route": "reflection",
       "reaction": "두 손이 풀리며 사이로 먼 길이 보인다",
       "portraitBeat": "말 한마디마다 쥔 손이 조금씩 풀린다",
       "landscapeBeat": "두 손이 풀리며 사이로 먼 길이 보인다"
      },
      {
       "id": "gen-28-2-b",
       "label": "돌을 세우고 길을 나선다",
       "resultLine": "돌은 그 자리에 남았다. 나는 다시 길을 떠났다.",
       "route": "reflection",
       "reaction": "걸음을 떼며 옆으로 멀어지는 돌을 남긴다",
       "portraitBeat": "세운 돌이 뒤로 작아지고 앞에 긴 길이 열린다",
       "landscapeBeat": "걸음을 떼며 옆으로 멀어지는 돌을 남긴다"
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
    "reference": "창세기 28:10–22",
    "summary": "야곱은 꿈에서 하나님이 함께하시고 돌아오게 하시겠다는 말씀을 들었습니다. 아침에 돌을 세우고 그곳을 벧엘이라 부르며 서원했습니다.",
    "bridge": "길 끝 우물에서 라헬을 만나고 칠 년의 노동과 혼인, 다시 이어지는 노동을 나눈다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-29"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-29": {
   "id": "gen-29",
   "chapter": 29,
   "title": "레아가 부른 이름",
   "pov": "레아",
   "observe": "아이를 안고 이름을 부른 뒤 장막 밖 발소리를 듣는다",
   "question": "아이를 얻은 기쁨과 사랑받고 싶은 마음을 누구에게 말할까?",
   "branches": [
    {
     "id": "gen-29-1",
     "label": "기쁜 얼굴만 보이고 속상함은 속으로 삼킨다",
     "outcome": {
      "mood": "warning",
      "subtitle": "사람들 앞에서 웃으며 아이를 보여 줍니다. 아이가 잠들고 나서야 마음이 무거워집니다."
     },
     "followups": [
      {
       "id": "gen-29-1-a",
       "label": "믿는 사람을 부른다",
       "resultLine": "장막에 누군가 찾아왔다. 내 마음을 말할 사람이 생겼다.",
       "route": "reflection",
       "reaction": "천이 옆으로 조금 열리고 방문객이 기다린다",
       "portraitBeat": "가까운 사람이 장막을 살짝 들추고 눈으로 허락을 구한다",
       "landscapeBeat": "천이 옆으로 조금 열리고 방문객이 기다린다"
      },
      {
       "id": "gen-29-1-b",
       "label": "혼자 쉴 시간을 청한다",
       "resultLine": "장막이 조용해졌다. 아이와 단둘이 쉴 수 있었다.",
       "route": "reflection",
       "reaction": "장막이 닫히며 옆에서 들어오던 빛이 좁아진다",
       "portraitBeat": "장막이 닫히고 아이와 내 숨소리만 남는다",
       "landscapeBeat": "장막이 닫히며 옆에서 들어오던 빛이 좁아진다"
      }
     ]
    },
    {
     "id": "gen-29-2",
     "label": "기쁨과 서운함을 함께 하나님께 말한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "레아는 아이 얼굴을 보다가 홀로 울던 날을 말합니다. 품 안의 아이가 잠들 때까지 말을 서두르지 않습니다."
     },
     "followups": [
      {
       "id": "gen-29-2-a",
       "label": "아이에게 이름의 뜻을 들려준다",
       "resultLine": "아이를 부를 때마다 그 이름에 담은 마음이 떠올랐다.",
       "route": "reflection",
       "reaction": "아이 얼굴과 손가락을 한 시야에 담는다",
       "portraitBeat": "이름을 속삭이자 아이가 손가락을 움직인다",
       "landscapeBeat": "아이 얼굴과 손가락을 한 시야에 담는다"
      },
      {
       "id": "gen-29-2-b",
       "label": "야곱에게 마음을 전한다",
       "resultLine": "야곱이 걸음을 멈추고 앉았다. 서운함을 말할 틈이 생겼다.",
       "route": "reflection",
       "reaction": "야곱이 문가에서 돌아와 눈높이를 맞춘다",
       "portraitBeat": "떠나려던 야곱이 몸을 돌리고 앉는다",
       "landscapeBeat": "야곱이 문가에서 돌아와 눈높이를 맞춘다"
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
    "reference": "창세기 29:31–35",
    "summary": "하나님은 레아가 사랑받지 못하는 것을 보셨습니다. 레아는 네 번째 아들을 낳고 하나님을 찬송하겠다고 하며 이름을 유다라고 지었습니다.",
    "bridge": "가족이 늘어나는 과정을 어머니별로 짚고 요셉의 출생 뒤 고향 이야기가 나온다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-30"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-30": {
   "id": "gen-30",
   "chapter": 30,
   "title": "고향으로 갈 때",
   "pov": "야곱",
   "observe": "고향으로 향한 길과 가족의 살림을 본다",
   "question": "빈손으로라도 지금 떠나는 게 좋을까?",
   "branches": [
    {
     "id": "gen-30-1",
     "label": "품삯을 더 정하지 않고 지금 떠난다",
     "outcome": {
      "mood": "warning",
      "subtitle": "첫 야영지에서 먹을 자루가 생각보다 빨리 줄어듭니다. 야곱은 아이들이 잠든 뒤 다음에 먹을 몫을 셉니다."
     },
     "followups": [
      {
       "id": "gen-30-1-a",
       "label": "양식을 나눠 센다",
       "resultLine": "남은 양으로 몇 끼를 먹을 수 있는지 알게 됐다.",
       "route": "reflection",
       "reaction": "두 끼 분량을 나란히 비교한다",
       "portraitBeat": "저녁 몫을 덜자 내일 쓸 자루의 바닥이 보인다",
       "landscapeBeat": "두 끼 분량을 나란히 비교한다"
      },
      {
       "id": "gen-30-1-b",
       "label": "가까운 마을을 찾는다",
       "resultLine": "연기가 보이는 곳을 찾았다. 일행이 그쪽으로 길을 잡았다.",
       "route": "reflection",
       "reaction": "언덕 너머 연기가 오르는 쪽으로 몸을 돌린다",
       "portraitBeat": "언덕 뒤에서 연기 한 줄기가 보인다",
       "landscapeBeat": "언덕 너머 연기가 오르는 쪽으로 몸을 돌린다"
      }
     ]
    },
    {
     "id": "gen-30-2",
     "label": "품삯을 정하기 전에 가족이 언제 떠나고 싶은지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "당장 가자는 사람과 더 준비하자는 사람이 모두 말을 꺼냅니다. 야곱은 품삯 이야기만으로는 정하기 어려웠던 이유를 듣습니다."
     },
     "followups": [
      {
       "id": "gen-30-2-a",
       "label": "출발 날짜를 함께 정한다",
       "resultLine": "언제 떠날지 가족이 함께 정했다.",
       "route": "reflection",
       "reaction": "달 모양 주위로 여러 손이 모인다",
       "portraitBeat": "가족이 달의 모양을 흙 위에 함께 그린다",
       "landscapeBeat": "달 모양 주위로 여러 손이 모인다"
      },
      {
       "id": "gen-30-2-b",
       "label": "떠날 조건을 라반에게 전한다",
       "resultLine": "라반이 양 떼를 살폈다. 이제 내 조건을 두고 다시 의논해야 한다.",
       "route": "reflection",
       "reaction": "라반의 지팡이 너머에 양 떼가 보인다",
       "portraitBeat": "라반이 지팡이를 세우고 양 떼를 바라본다",
       "landscapeBeat": "라반의 지팡이 너머에 양 떼가 보인다"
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
    "reference": "창세기 30:25–34",
    "summary": "요셉이 태어난 뒤 야곱은 라반에게 고향으로 보내 달라고 했습니다. 라반이 품삯을 정하라고 하자 야곱은 가축 떼에서 자신이 받을 몫을 제안했습니다.",
    "bridge": "품삯이 바뀌고 양 떼가 늘어난다. 떠나라는 말씀 뒤 두 아내를 들로 부른다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-31"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-31": {
   "id": "gen-31",
   "chapter": 31,
   "title": "돌무더기의 경계",
   "pov": "야곱",
   "observe": "라반이 뒤쫓아 온 산길에 돌이 흩어져 있다",
   "question": "다시 만나지 않아도 지켜야 할 약속이 있을까?",
   "branches": [
    {
     "id": "gen-31-1",
     "label": "약속을 맺지 않고 곧장 떠난다",
     "outcome": {
      "mood": "warning",
      "subtitle": "길은 빨리 나섰지만 뒤에서 조금만 소리가 나도 멈춥니다. 야곱은 라반이 다시 오는지 몇 번이나 돌아봅니다."
     },
     "followups": [
      {
       "id": "gen-31-1-a",
       "label": "돌아가 할 말을 남긴다",
       "resultLine": "라반이 돌아봤다. 떠나기 전에 내 뜻을 전했다.",
       "route": "reflection",
       "reaction": "돌아오던 방향과 반대로 라반이 몸을 돌린다",
       "portraitBeat": "돌아온 발소리에 라반이 뒤를 본다",
       "landscapeBeat": "돌아오던 방향과 반대로 라반이 몸을 돌린다"
      },
      {
       "id": "gen-31-1-b",
       "label": "아이들 곁에서 밤을 보낸다",
       "resultLine": "아이들은 잠들었다. 나는 밤새 먼 불빛을 살폈다.",
       "route": "reflection",
       "reaction": "옆에 누운 아이 너머로 먼 횃불이 작아진다",
       "portraitBeat": "아이의 이불을 덮고 멀리 횃불이 사라지는 것을 본다",
       "landscapeBeat": "옆에 누운 아이 너머로 먼 횃불이 작아진다"
      }
     ]
    },
    {
     "id": "gen-31-2",
     "label": "경계를 지키되 가족의 안부를 전할 길은 남긴다",
     "outcome": {
      "mood": "grace",
      "subtitle": "두 사람은 쉽게 왕래하지 않기로 합니다. 그래도 딸들과 손주들의 안부를 누구 편에 전할지는 정해 둡니다."
     },
     "followups": [
      {
       "id": "gen-31-2-a",
       "label": "연락할 사람을 정한다",
       "resultLine": "안부를 전할 사람이 생겼다. 경계에 관한 약속은 지키기로 했다.",
       "route": "reflection",
       "reaction": "양쪽 사이에 연락할 사람이 선다",
       "portraitBeat": "두 집안을 오갈 사람이 앞으로 한 걸음 나온다",
       "landscapeBeat": "양쪽 사이에 연락할 사람이 선다"
      },
      {
       "id": "gen-31-2-b",
       "label": "딸들이 직접 작별하게 한다",
       "resultLine": "딸들이 아버지에게 자기 말로 작별했다.",
       "route": "reflection",
       "reaction": "한 걸음 물러나 딸들과 라반이 마주할 자리를 연다",
       "portraitBeat": "시야를 비켜 주자 두 딸이 아버지께 다가간다",
       "landscapeBeat": "한 걸음 물러나 딸들과 라반이 마주할 자리를 연다"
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
    "reference": "창세기 31:44–55",
    "summary": "야곱과 라반은 돌무더기를 경계의 증거로 삼고, 서로 해치려고 그 경계를 넘지 않기로 했습니다. 라반은 이튿날 가족에게 인사하고 돌아갔습니다.",
    "bridge": "라반이 떠난 뒤 에서가 사백 명과 온다는 전갈이 닿는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-32"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-32": {
   "id": "gen-32",
   "chapter": 32,
   "title": "에서가 온다",
   "pov": "야곱",
   "observe": "강 건너에 가족이 있고 형의 소식이 들린다",
   "question": "형이 온다는 말에 내가 제일 먼저 지키려는 것은 뭘까?",
   "branches": [
    {
     "id": "gen-32-1",
     "label": "사람을 나누는 준비만 하고 밤을 보낸다",
     "outcome": {
      "mood": "warning",
      "subtitle": "어느 쪽에 누가 있는지는 다 챙겼습니다. 그런데 누워서도 형의 얼굴이 떠나지 않습니다."
     },
     "followups": [
      {
       "id": "gen-32-1-a",
       "label": "가족 곁을 돌아본다",
       "resultLine": "마지막 식구가 건넌 것을 확인했다. 이제 나만 남았다.",
       "route": "reflection",
       "reaction": "마지막 횃불이 건너편 줄과 만난다",
       "portraitBeat": "마지막 식구가 건너는 동안 횃불을 높인다",
       "landscapeBeat": "마지막 횃불이 건너편 줄과 만난다"
      },
      {
       "id": "gen-32-1-b",
       "label": "혼자 남아 기도한다",
       "resultLine": "준비를 잠시 멈추고 형을 만나는 두려움을 기도로 털어놓았다.",
       "route": "reflection",
       "reaction": "빈 강변과 건너편 불빛을 함께 남긴다",
       "portraitBeat": "등 뒤의 걸음이 멎고 혼자 물가에 무릎을 댄다",
       "landscapeBeat": "빈 강변과 건너편 불빛을 함께 남긴다"
      }
     ]
    },
    {
     "id": "gen-32-2",
     "label": "기도한 뒤 가족에게 형과의 지난 일을 말한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "야곱은 형이 왜 화가 났는지 말하다가 자기가 한 일까지 털어놓습니다. 가족은 이제 왜 서둘렀는지 묻고 들을 수 있습니다."
     },
     "followups": [
      {
       "id": "gen-32-2-a",
       "label": "아이들의 질문을 듣는다",
       "resultLine": "아이들도 왜 서둘러 떠났는지 물을 수 있었다.",
       "route": "reflection",
       "reaction": "아이와 눈높이를 맞추며 뒤의 어른들은 흐려진다",
       "portraitBeat": "아이의 눈높이로 몸을 낮춘 뒤 이야기를 듣는다",
       "landscapeBeat": "아이와 눈높이를 맞추며 뒤의 어른들은 흐려진다"
      },
      {
       "id": "gen-32-2-b",
       "label": "형에게 할 말을 연습한다",
       "resultLine": "몇 번을 멈춘 끝에 형에게 건넬 첫마디를 정했다.",
       "route": "reflection",
       "reaction": "강 건너를 바라보며 두 번째 부름까지 기다린다",
       "portraitBeat": "형이라 부르다 멈추고 다시 한 번 입을 연다",
       "landscapeBeat": "강 건너를 바라보며 두 번째 부름까지 기다린다"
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
    "reference": "창세기 32:6–12",
    "summary": "에서가 사백 명을 거느리고 온다는 소식을 듣고 야곱은 두려워했습니다. 그는 일행을 두 떼로 나누고 하나님께 에서의 손에서 건져 달라고 기도했습니다.",
    "bridge": "홀로 남은 밤의 씨름과 새 이름을 거쳐 절뚝이며 아침을 맞는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-33"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-33": {
   "id": "gen-33",
   "chapter": 33,
   "title": "나란히 갈 속도",
   "pov": "야곱",
   "observe": "형이 길을 앞장서고 어린 양이 뒤처진다",
   "question": "반가운 형과 지친 가족 사이에서 어떤 속도로 걸을까?",
   "branches": [
    {
     "id": "gen-33-1",
     "label": "형이 서운해할까 봐 형의 걸음에 맞춘다",
     "outcome": {
      "mood": "warning",
      "subtitle": "얼마 동안은 나란히 갑니다. 아이들이 자꾸 주저앉아 물을 찾자 모두 걸음을 멈춥니다."
     },
     "followups": [
      {
       "id": "gen-33-1-a",
       "label": "형을 불러 멈춘다",
       "resultLine": "형이 멈춰 섰다. 뒤처진 아이들이 따라올 시간을 얻었다.",
       "route": "reflection",
       "reaction": "에서의 손짓이 행렬 뒤까지 전달된다",
       "portraitBeat": "에서가 팔을 들어 뒤따르는 행렬을 멈춘다",
       "landscapeBeat": "에서의 손짓이 행렬 뒤까지 전달된다"
      },
      {
       "id": "gen-33-1-b",
       "label": "아이에게 물을 건넨다",
       "resultLine": "아이는 물을 마셨다. 앞서가던 무리와는 거리가 벌어졌다.",
       "route": "reflection",
       "reaction": "멈춘 아이 옆으로 지나가는 발들이 보인다",
       "portraitBeat": "아이의 두 손 아래로 물주머니를 받쳐 준다",
       "landscapeBeat": "멈춘 아이 옆으로 지나가는 발들이 보인다"
      }
     ]
    },
    {
     "id": "gen-33-2",
     "label": "따로 가기 전에 다시 만날 날을 정하자고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "오늘 모든 말을 마쳐야 할 것 같던 마음이 조금 풀립니다. 야곱은 아이들과 자기 속도로 걷기 시작합니다."
     },
     "followups": [
      {
       "id": "gen-33-2-a",
       "label": "다음 만날 곳을 가리킨다",
       "resultLine": "다시 만날 곳을 둘 다 알아볼 수 있게 됐다.",
       "route": "reflection",
       "reaction": "두 손끝이 같은 언덕을 향한다",
       "portraitBeat": "저쪽 언덕을 가리키자 형이 같은 곳을 짚는다",
       "landscapeBeat": "두 손끝이 같은 언덕을 향한다"
      },
      {
       "id": "gen-33-2-b",
       "label": "헤어지기 전 한 번 더 안는다",
       "resultLine": "우리는 한 번 더 안은 뒤 각자의 속도로 길을 떠났다.",
       "route": "reflection",
       "reaction": "포옹 뒤 한쪽 길씩 서로의 동선이 갈린다",
       "portraitBeat": "어깨가 가까워지고 잠시 뒤 두 길로 발이 갈린다",
       "landscapeBeat": "포옹 뒤 한쪽 길씩 서로의 동선이 갈린다"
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
    "reference": "창세기 33:4, 12–17",
    "summary": "에서는 달려와 야곱을 안았습니다. 함께 가자는 에서의 말에 야곱은 아이들과 가축의 걸음에 맞춰 가겠다고 했고, 두 사람은 따로 길을 갔습니다.",
    "bridge": "숙곳의 우리와 세겜에 산 땅을 보여준다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-34"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-34": {
   "id": "gen-34",
   "chapter": 34,
   "title": "디나의 자리",
   "pov": "야곱",
   "observe": "집에 소식이 닿고 밖에서 가족들의 언성이 높아진다",
   "question": "지금 누구의 목소리가 묻혀 있을까?",
   "branches": [
    {
     "id": "gen-34-1",
     "label": "누가 곁에 있어 주면 좋을지 디나에게 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "디나는 겪은 일을 되풀이해 말하지 않고도 곁에 둘 사람을 고릅니다. 그 사람이 말없이 옆자리에 앉습니다."
     },
     "followups": [
      {
       "id": "gen-34-1-a",
       "label": "원하는 사람만 남긴다",
       "resultLine": "디나가 원한 사람만 남았다. 더 설명하라고 재촉하는 사람이 없었다.",
       "route": "reflection",
       "reaction": "허락받은 사람만 안에 남고 나머지는 물러난다",
       "portraitBeat": "디나의 의사를 기다리고 지목한 사람만 자리를 지킨다",
       "landscapeBeat": "허락받은 사람만 안에 남고 나머지는 물러난다"
      },
      {
       "id": "gen-34-1-b",
       "label": "혼자 있고 싶은지도 묻는다",
       "resultLine": "디나가 혼자 있을지 곁에 누군가를 둘지 직접 정할 수 있게 했다.",
       "route": "reflection",
       "reaction": "문 옆으로 비켜서며 대답을 기다린다",
       "portraitBeat": "대답할 시간을 주며 문가까지 물러난다",
       "landscapeBeat": "문 옆으로 비켜서며 대답을 기다린다"
      }
     ]
    },
    {
     "id": "gen-34-2",
     "label": "아들들에게 따지러 가기 전에 디나가 쉴 곳부터 찾자고 한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "바로 가자고 하는 사람도 있었지만 가족은 디나에게 머물 곳을 마련합니다. 그날 누구도 디나의 대답을 재촉하지 않습니다."
     },
     "followups": [
      {
       "id": "gen-34-2-a",
       "label": "문밖의 사람들을 물린다",
       "resultLine": "문 앞에서 언성이 멀어졌다. 디나가 쉴 자리가 생겼다.",
       "route": "reflection",
       "reaction": "양옆으로 그림자가 흩어지고 문 앞이 빈다",
       "portraitBeat": "문 앞 그림자와 목소리가 멀어지며 안쪽이 조용해진다",
       "landscapeBeat": "양옆으로 그림자가 흩어지고 문 앞이 빈다"
      },
      {
       "id": "gen-34-2-b",
       "label": "필요한 도움을 조용히 준비한다",
       "resultLine": "물과 깨끗한 천이 손 닿는 곳에 놓였다. 필요할 때 쓸 수 있다.",
       "route": "reflection",
       "reaction": "문 안 가까운 곳에 물과 천을 놓고 물러난다",
       "portraitBeat": "깨끗한 천과 물을 손이 닿을 곳에 놓고 비켜선다",
       "landscapeBeat": "문 안 가까운 곳에 물과 천을 놓고 물러난다"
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
    "reference": "창세기 34:1–7",
    "summary": "세겜이 디나에게 성폭력을 저질렀습니다. 야곱은 그 일을 듣고 들에 나가 있던 아들들이 돌아올 때까지 말을 하지 않았습니다.",
    "bridge": "디나에게 가해진 폭력과 형제들의 보복을 화면 밖에서 전하고 가족이 떠날 채비를 한다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-35"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-35": {
   "id": "gen-35",
   "chapter": 35,
   "title": "다시 벧엘로",
   "pov": "야곱",
   "observe": "떠날 짐 속에서 낯선 신상이 나온다",
   "question": "서둘러야 하는데 가족에게 무엇부터 설명할까?",
   "branches": [
    {
     "id": "gen-35-1",
     "label": "빨리 떠나려고 신상을 짐에 그대로 둔다",
     "outcome": {
      "mood": "warning",
      "subtitle": "벧엘까지 짐을 옮깁니다. 거기에서도 가족은 남겨 온 물건을 어떻게 할지 서로 눈치를 봅니다."
     },
     "followups": [
      {
       "id": "gen-35-1-a",
       "label": "짐을 다시 푼다",
       "resultLine": "짐을 다시 여니 그대로 가져가려던 물건이 보였다.",
       "route": "reflection",
       "reaction": "풀린 천 양옆에 손을 내려놓는다",
       "portraitBeat": "끈을 풀자 감춘 물건이 천 위에 남는다",
       "landscapeBeat": "풀린 천 양옆에 손을 내려놓는다"
      },
      {
       "id": "gen-35-1-b",
       "label": "짐 주인과 따로 이야기한다",
       "resultLine": "다른 사람들 앞에서 설명하지 않아도 사정을 들을 수 있었다.",
       "route": "reflection",
       "reaction": "일행을 등지고 한 사람과 같은 높이로 선다",
       "portraitBeat": "사람들 시선을 피해 짐 주인 옆에 앉는다",
       "landscapeBeat": "일행을 등지고 한 사람과 같은 높이로 선다"
      }
     ]
    },
    {
     "id": "gen-35-2",
     "label": "왜 벧엘에 제단을 쌓는지 먼저 가족에게 들려준다",
     "outcome": {
      "mood": "grace",
      "subtitle": "도망치던 밤에 들은 약속을 가족에게 말해 줍니다. 식구들은 짐을 묶고 함께 길에 오릅니다."
     },
     "followups": [
      {
       "id": "gen-35-2-a",
       "label": "가족의 질문을 받는다",
       "resultLine": "아이의 질문을 듣느라 짐 싸는 일이 잠시 멈췄다.",
       "route": "reflection",
       "reaction": "가족의 손이 일제히 멈춘다",
       "portraitBeat": "아이의 질문에 가족들이 하던 매듭을 멈춘다",
       "landscapeBeat": "가족의 손이 일제히 멈춘다"
      },
      {
       "id": "gen-35-2-b",
       "label": "함께 물건을 정리한다",
       "resultLine": "함께 내려놓은 물건들이 나무 아래 모였다.",
       "route": "reflection",
       "reaction": "여러 손을 거친 물건이 나무 아래 놓인다",
       "portraitBeat": "손에서 손으로 물건이 건너가 나무 아래 모인다",
       "landscapeBeat": "여러 손을 거친 물건이 나무 아래 놓인다"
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
    "reference": "창세기 35:1–7",
    "summary": "하나님은 야곱에게 벧엘로 올라가 제단을 쌓으라고 하셨습니다. 야곱은 가족이 내놓은 이방 신상과 귀고리를 세겜 근처 나무 아래 묻고 벧엘로 올라갔습니다.",
    "bridge": "벧엘에서의 말씀과 드보라의 죽음, 라헬과 이삭의 죽음을 각각 구분한다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-36"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-36": {
   "id": "gen-36",
   "chapter": 36,
   "title": "함께 살기 좁은 땅",
   "pov": "에서",
   "observe": "가축 떼가 풀밭을 채우고 두 집안이 모인다",
   "question": "가까이 살기 위해 무엇까지 줄일 수 있을까?",
   "branches": [
    {
     "id": "gen-36-1",
     "label": "가축을 줄이고 야곱 가까이에 남는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "도움을 청할 곳은 가깝습니다. 가축이 줄고 나니 식구가 나눠 마실 젖도 적어집니다."
     },
     "followups": [
      {
       "id": "gen-36-1-a",
       "label": "젖을 나눌 방법을 찾는다",
       "resultLine": "두 집이 조금씩 나눴다. 두 그릇 모두 가득 차지는 않았다.",
       "route": "reflection",
       "reaction": "그릇을 번갈아 채워 남은 젖이 보이게 한다",
       "portraitBeat": "두 집의 작은 그릇에 번갈아 젖을 따른다",
       "landscapeBeat": "그릇을 번갈아 채워 남은 젖이 보이게 한다"
      },
      {
       "id": "gen-36-1-b",
       "label": "떼를 나눠 다른 풀밭에 보낸다",
       "resultLine": "한 풀밭에 몰린 가축이 줄었다. 돌볼 사람도 나뉘었다.",
       "route": "reflection",
       "reaction": "떼가 갈라지며 풀밭 한가운데 빈 길이 생긴다",
       "portraitBeat": "양 떼가 갈라지고 발굽 소리도 두 방향으로 퍼진다",
       "landscapeBeat": "떼가 갈라지며 풀밭 한가운데 빈 길이 생긴다"
      }
     ]
    },
    {
     "id": "gen-36-2",
     "label": "몇 사람이 새 터의 물과 풀부터 살피게 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "기다리는 동안 좁은 풀밭을 나눠 씁니다. 먼저 다녀온 사람은 물이 나는 자리를 알려 줍니다."
     },
     "followups": [
      {
       "id": "gen-36-2-a",
       "label": "가족과 새 터를 본다",
       "resultLine": "가족들이 물과 풀을 직접 보고 갈 곳을 의논했다.",
       "route": "reflection",
       "reaction": "새 물가를 본 가족이 옆으로 나란히 선다",
       "portraitBeat": "가족의 발치에 풀과 물이 함께 들어온다",
       "landscapeBeat": "새 물가를 본 가족이 옆으로 나란히 선다"
      },
      {
       "id": "gen-36-2-b",
       "label": "먼저 옮길 무리를 정한다",
       "resultLine": "먼저 떠날 무리가 정해졌다. 나머지는 더 기다리기로 했다.",
       "route": "reflection",
       "reaction": "표시를 단 가축만 한쪽 길로 빠져나간다",
       "portraitBeat": "먼저 떠날 가축에 끈을 묶자 목자가 앞에 선다",
       "landscapeBeat": "표시를 단 가축만 한쪽 길로 빠져나간다"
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
    "reference": "창세기 36:6–8",
    "summary": "에서와 야곱의 가축과 재산이 많아 같은 땅에서 함께 살기 어려웠습니다. 에서는 가족과 가축을 데리고 떠나 세일 산지에 자리 잡았습니다.",
    "bridge": "세일의 에서 후손을 지나 가나안에 사는 야곱 가족으로 돌아온다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-37"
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
       "resultLine": "아버지는 요셉이 돌아온 이유와 형들이 한 일을 함께 알게 됐다.",
       "route": "reflection",
       "reaction": "아버지의 눈길을 따라 옆의 동생을 본다",
       "portraitBeat": "말이 끝나자 야곱의 시선이 내게서 요셉에게 옮겨간다",
       "landscapeBeat": "아버지의 눈길을 따라 옆의 동생을 본다"
      },
      {
       "id": "gen-37-1-b",
       "label": "요셉의 말을 먼저 듣는다",
       "resultLine": "요셉이 자기 입으로 겪은 일을 말할 수 있었다.",
       "route": "reflection",
       "reaction": "소매 쥔 손과 형들을 보는 눈이 함께 보인다",
       "portraitBeat": "요셉이 자기 소매를 쥐고 형들을 돌아본다",
       "landscapeBeat": "소매 쥔 손과 형들을 보는 눈이 함께 보인다"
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
       "resultLine": "둘이 함께 형제들 앞에 섰다. 남은 다툼을 이제 마주해야 했다.",
       "route": "reflection",
       "reaction": "함께 온 형제를 옆에 두고 맞은편 무리에 다가간다",
       "portraitBeat": "두 사람이 함께 나타나자 형제들 사이의 말소리가 멎는다",
       "landscapeBeat": "함께 온 형제를 옆에 두고 맞은편 무리에 다가간다"
      },
      {
       "id": "gen-37-2-b",
       "label": "요셉에게 곁에 있어 주면 좋을 사람을 묻는다",
       "resultLine": "요셉이 바라본 형이 옆으로 왔다. 동생은 혼자 남지 않았다.",
       "route": "reflection",
       "reaction": "요셉이 바라본 쪽에서 형 하나가 가까이 온다",
       "portraitBeat": "요셉이 한 사람을 바라본다. 그가 옆에 자리를 잡는다",
       "landscapeBeat": "요셉이 바라본 쪽에서 형 하나가 가까이 온다"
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
  },
  "gen-38": {
   "id": "gen-38",
   "chapter": 38,
   "title": "다말이 내민 물건",
   "pov": "유다",
   "observe": "내 도장과 끈과 지팡이가 눈앞에 놓인다",
   "question": "사실을 말하지 않으면 누가 그 대가를 치를까?",
   "branches": [
    {
     "id": "gen-38-1",
     "label": "체면이 상할까 봐 자리를 피한다",
     "outcome": {
      "mood": "warning",
      "subtitle": "유다는 시선을 피해 밖으로 나갑니다. 그가 멈출 수 있었던 위험은 여전히 다말 앞에 있습니다."
     },
     "followups": [
      {
       "id": "gen-38-1-a",
       "label": "돌아가 사람들을 멈춰 세운다",
       "resultLine": "사람들의 발길이 멈췄다. 사실을 밝힐 시간이 생겼다.",
       "route": "reflection",
       "reaction": "시야 가운데로 나서며 양옆 사람들의 발이 멎는다",
       "portraitBeat": "내가 길에 서자 앞사람의 발이 멈춘다",
       "landscapeBeat": "시야 가운데로 나서며 양옆 사람들의 발이 멎는다"
      },
      {
       "id": "gen-38-1-b",
       "label": "물건이 내 것임을 전한다",
       "resultLine": "내 물건임을 밝히자 사람들이 다말 앞에서 비켜섰다.",
       "route": "reflection",
       "reaction": "도장을 내밀자 가로막은 줄이 열린다",
       "portraitBeat": "도장과 내 손을 번갈아 보던 사람들이 길을 내준다",
       "landscapeBeat": "도장을 내밀자 가로막은 줄이 열린다"
      }
     ]
    },
    {
     "id": "gen-38-2",
     "label": "잘못을 인정하고 다말이 앞으로 어떻게 지내고 싶은지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "다말은 생각할 시간을 달라고 합니다. 유다는 답을 재촉하지 않고 한 걸음 물러납니다."
     },
     "followups": [
      {
       "id": "gen-38-2-a",
       "label": "다말이 말할 자리를 마련한다",
       "resultLine": "다말이 직접 말할지 쉬어 갈지 정할 수 있었다.",
       "route": "reflection",
       "reaction": "군중이 비켜서고 다말 앞에 빈 공간이 생긴다",
       "portraitBeat": "다말 앞에 모인 사람들을 물리고 그녀의 의사를 기다린다",
       "landscapeBeat": "군중이 비켜서고 다말 앞에 빈 공간이 생긴다"
      },
      {
       "id": "gen-38-2-b",
       "label": "사람들 앞에서 책임을 밝힌다",
       "resultLine": "모두 내 잘못을 들었다. 다말 혼자 해명할 필요가 없어졌다.",
       "route": "reflection",
       "reaction": "두 손에 물건을 든 채 사람들과 눈을 맞춘다",
       "portraitBeat": "물건을 받아 들고 고개를 들자 군중의 소리가 낮아진다",
       "landscapeBeat": "두 손에 물건을 든 채 사람들과 눈을 맞춘다"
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
    "reference": "창세기 38:24–26",
    "summary": "다말이 내보인 물건을 유다는 자기 것이라고 알아보았습니다. 그는 다말이 자신보다 옳으며, 자신이 아들 셀라를 다말에게 주지 않았다고 인정했습니다.",
    "bridge": "베레스와 세라의 출생 뒤 애굽으로 팔려간 요셉의 시점으로 돌아간다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-39"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-39": {
   "id": "gen-39",
   "chapter": 39,
   "title": "감옥에서 맡은 일",
   "pov": "요셉",
   "observe": "감옥의 문소리가 멎고 새 일을 맡아 달라는 부탁을 듣는다",
   "question": "억울한 마음이 남았는데 다른 사람의 일까지 맡을 수 있을까?",
   "branches": [
    {
     "id": "gen-39-1",
     "label": "지금은 일을 맡기 어렵다고 말한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "요셉은 쉴 시간을 얻습니다. 며칠 뒤에도 억울함은 가시지 않았지만 할 수 있는 일을 헤아려 봅니다."
     },
     "followups": [
      {
       "id": "gen-39-1-a",
       "label": "작은 일부터 맡는다",
       "resultLine": "그릇 하나를 채워 건넸다. 오늘 할 수 있는 일이 생겼다.",
       "route": "reflection",
       "reaction": "그릇을 받아 든 손이 옆 사람에게 길을 내준다",
       "portraitBeat": "빈 그릇 하나를 채워 기다리던 사람에게 건넨다",
       "landscapeBeat": "그릇을 받아 든 손이 옆 사람에게 길을 내준다"
      },
      {
       "id": "gen-39-1-b",
       "label": "하루 더 생각할 시간을 청한다",
       "resultLine": "맡을 일을 하루 뒤에 다시 의논하기로 했다.",
       "route": "reflection",
       "reaction": "내 앞을 떠난 물건이 옆 선반에 놓인다",
       "portraitBeat": "맡기려던 물건이 선반에 다시 놓인다",
       "landscapeBeat": "내 앞을 떠난 물건이 옆 선반에 놓인다"
      }
     ]
    },
    {
     "id": "gen-39-2",
     "label": "일을 맡되 혼자 감당하기 어려운 일은 함께 하자고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "곁에 있던 사람이 할 수 있는 일을 하나 말합니다. 닫힌 감옥 안에서 둘이 나란히 일을 시작합니다."
     },
     "followups": [
      {
       "id": "gen-39-2-a",
       "label": "일을 나눠 맡는다",
       "resultLine": "둘이 들자 혼자 옮기기 힘들던 바구니가 움직였다.",
       "route": "reflection",
       "reaction": "맞은편 손이 바구니를 잡아 기울기가 줄어든다",
       "portraitBeat": "옆 사람이 무거운 바구니 반대편을 잡는다",
       "landscapeBeat": "맞은편 손이 바구니를 잡아 기울기가 줄어든다"
      },
      {
       "id": "gen-39-2-b",
       "label": "먼저 어려운 곳을 묻는다",
       "resultLine": "줄 끝까지 물이 닿지 않았다는 걸 알았다.",
       "route": "reflection",
       "reaction": "시선을 줄 끝의 빈 물통으로 옮긴다",
       "portraitBeat": "줄 끝에 서 있던 사람이 빈 물통을 가리킨다",
       "landscapeBeat": "시선을 줄 끝의 빈 물통으로 옮긴다"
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
    "reference": "창세기 39:13–23",
    "summary": "보디발의 아내가 요셉을 거짓으로 고발한 뒤 요셉은 감옥에 갇혔습니다. 본문은 하나님이 요셉과 함께하셨다고 전하며, 간수장이 감옥의 일을 요셉에게 맡겼다고 기록합니다.",
    "bridge": "감옥의 일상이 반복되는 사이 두 관원이 들어온다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-40"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-40": {
   "id": "gen-40",
   "chapter": 40,
   "title": "감옥에 남은 부탁",
   "pov": "요셉",
   "observe": "두 사람의 얼굴이 어제와 다르다",
   "question": "내 사정도 답답한데 먼저 말을 건넬까?",
   "branches": [
    {
     "id": "gen-40-1",
     "label": "내 사정도 벅차서 두 사람을 지나친다",
     "outcome": {
      "mood": "warning",
      "subtitle": "요셉은 혼자 자기 일을 마칩니다. 저녁에 다시 마주쳐도 말을 붙이기 어렵습니다."
     },
     "followups": [
      {
       "id": "gen-40-1-a",
       "label": "저녁에 다시 찾아간다",
       "resultLine": "두 사람이 고개를 들었다. 아침에 놓친 이야기를 다시 물을 수 있었다.",
       "route": "reflection",
       "reaction": "등불이 닿는 순서로 두 얼굴이 올라온다",
       "portraitBeat": "등불을 들고 돌아오자 두 사람이 얼굴을 든다",
       "landscapeBeat": "등불이 닿는 순서로 두 얼굴이 올라온다"
      },
      {
       "id": "gen-40-1-b",
       "label": "옆에 앉아 기다린다",
       "resultLine": "한 사람이 내 자리를 비워 주었다. 말없이 함께 앉았다.",
       "route": "reflection",
       "reaction": "두 사람 사이가 벌어져 앉을 자리가 생긴다",
       "portraitBeat": "한 사람이 몸을 옆으로 옮겨 앉을 자리를 만든다",
       "landscapeBeat": "두 사람 사이가 벌어져 앉을 자리가 생긴다"
      }
     ]
    },
    {
     "id": "gen-40-2",
     "label": "꿈은 풀어 주되 나를 기억해 달라는 말은 꺼내지 않는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "관원이 떠난 뒤 감옥 문이 닫힙니다. 요셉은 정작 자기 이야기는 들려주지 못한 채 안에 남습니다."
     },
     "followups": [
      {
       "id": "gen-40-2-a",
       "label": "떠나는 날 다시 부탁한다",
       "resultLine": "관원이 돌아보았다. 부탁은 전했지만 기억해 줄지는 모른다.",
       "route": "reflection",
       "reaction": "닫히는 문틈에 관원의 옆얼굴이 잠시 남는다",
       "portraitBeat": "문이 닫히기 직전 관원이 뒤돌아본다",
       "landscapeBeat": "닫히는 문틈에 관원의 옆얼굴이 잠시 남는다"
      },
      {
       "id": "gen-40-2-b",
       "label": "다른 수감자의 이야기를 듣는다",
       "resultLine": "다른 사람의 사정을 들었다. 내 이야기는 아직 감옥 안에 남았다.",
       "route": "reflection",
       "reaction": "건너편 벽에 길게 이어진 날수를 훑는다",
       "portraitBeat": "건너편 수감자가 벽에 새긴 날수를 손으로 짚는다",
       "landscapeBeat": "건너편 벽에 길게 이어진 날수를 훑는다"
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
    "reference": "창세기 40:5–23",
    "summary": "요셉은 두 관원이 근심하는 모습을 보고 이유를 물었습니다. 그는 꿈의 해석이 하나님께 속한다고 말하고 꿈을 풀어 주었습니다. 복직한 술 맡은 관원은 요셉을 잊었습니다.",
    "bridge": "관원들의 서로 다른 결말과 잊힌 두 해를 지나 바로가 꿈에서 깬다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-41"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-41": {
   "id": "gen-41",
   "chapter": 41,
   "title": "풍년 때 모을 것",
   "pov": "요셉",
   "observe": "꿈 이야기가 끝난 뒤 바로와 신하들이 나를 본다",
   "question": "뜻만 전할까, 앞으로 할 일까지 말할까?",
   "branches": [
    {
     "id": "gen-41-1",
     "label": "꿈 풀이만 하고 곡식을 모으자는 말은 하지 않는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "흉년이 오자 창고가 비고 곡식 파는 자리가 비었습니다. 풍년 때 남겼어야 할 몫을 이제는 거둘 수 없습니다."
     },
     "followups": [
      {
       "id": "gen-41-1-a",
       "label": "남은 식량을 조사한다",
       "resultLine": "남은 식량으로 버틸 날이 얼마 되지 않는 걸 알았다.",
       "route": "reflection",
       "reaction": "연달아 문이 열리며 빈칸이 늘어난다",
       "portraitBeat": "문을 열 때마다 빈 바닥이 길게 드러난다",
       "landscapeBeat": "연달아 문이 열리며 빈칸이 늘어난다"
      },
      {
       "id": "gen-41-1-b",
       "label": "가장 급한 가족부터 찾는다",
       "resultLine": "빈 자루를 든 가족을 찾았다. 건넬 곡식은 아직 구하지 못했다.",
       "route": "reflection",
       "reaction": "사람들이 비켜서고 빈 자루를 든 가족이 보인다",
       "portraitBeat": "빈 자루를 끌어안은 가족 앞에 발이 멈춘다",
       "landscapeBeat": "사람들이 비켜서고 빈 자루를 든 가족이 보인다"
      }
     ]
    },
    {
     "id": "gen-41-2",
     "label": "곡식을 모으면서 먼 마을에도 내줄 자리를 마련하자고 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "설치할 곳을 살피느라 손이 더 듭니다. 흉년에는 멀리 걸을 힘이 없는 사람도 가까운 곳에서 곡식을 받습니다."
     },
     "followups": [
      {
       "id": "gen-41-2-a",
       "label": "배급처 사이의 거리를 확인한다",
       "resultLine": "먼 마을에서 걷는 거리를 줄일 배급처를 찾았다.",
       "route": "reflection",
       "reaction": "두 마을 사이를 손끝으로 재며 돌을 옮긴다",
       "portraitBeat": "지도 위 돌을 옮겨 가장 먼 마을까지의 길을 줄인다",
       "landscapeBeat": "두 마을 사이를 손끝으로 재며 돌을 옮긴다"
      },
      {
       "id": "gen-41-2-b",
       "label": "창고마다 남은 양을 맞춰 본다",
       "resultLine": "다른 곳보다 곡식이 적게 남은 창고를 찾아냈다.",
       "route": "reflection",
       "reaction": "같은 높이에서 돌을 늘어놓아 짧은 줄을 찾는다",
       "portraitBeat": "창고별로 세어 둔 돌 중 한 줄이 짧다",
       "landscapeBeat": "같은 높이에서 돌을 늘어놓아 짧은 줄을 찾는다"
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
    "reference": "창세기 41:25–36, 46–49",
    "summary": "요셉은 바로의 꿈을 풀어 풍년 뒤에 기근이 올 것이라고 말했습니다. 그는 풍년 동안 곡식을 거두어 두자고 제안했고, 뒤에 그 일을 맡아 곡식을 저장했습니다.",
    "bridge": "풍년의 수확과 흉년의 빈 이삭을 거쳐 가나안에서 내려오는 형들을 보여준다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-42"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-42": {
   "id": "gen-42",
   "chapter": 42,
   "title": "형들이 하는 말",
   "pov": "요셉",
   "observe": "통역하는 사람 곁에서 익숙한 말이 들린다",
   "question": "나를 알아보지 못한 형들에게 지금 이름을 밝힐까?",
   "branches": [
    {
     "id": "gen-42-1",
     "label": "형들의 말이 들리는 자리에서 곧장 내 이름을 밝힌다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "형들의 말이 끊기고 식구들은 서로 얼굴만 봅니다. 베냐민이 오기도 전에 요셉의 이름이 드러납니다."
     },
     "followups": [
      {
       "id": "gen-42-1-a",
       "label": "아버지의 안부를 묻는다",
       "resultLine": "형들이 내 이름을 알고 아버지 이야기를 꺼내기 시작했다.",
       "route": "reflection",
       "reaction": "한 형의 눈길을 옆 형까지 따라간다",
       "portraitBeat": "형 하나가 대답하려다 다른 형제를 바라본다",
       "landscapeBeat": "한 형의 눈길을 옆 형까지 따라간다"
      },
      {
       "id": "gen-42-1-b",
       "label": "형들이 먼저 말하게 기다린다",
       "resultLine": "당황한 형들 중 한 사람이 먼저 앞으로 나섰다.",
       "route": "reflection",
       "reaction": "뒤에 선 형이 앞으로 나오도록 기다린다",
       "portraitBeat": "당황한 형들 사이에서 한 사람이 조심스럽게 나선다",
       "landscapeBeat": "뒤에 선 형이 앞으로 나오도록 기다린다"
      }
     ]
    },
    {
     "id": "gen-42-2",
     "label": "조금 더 듣고 어떤 일을 기억하는지 살핀다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "형들이 기억하는 일이 한 가지씩 나옵니다. 요셉은 그 말을 듣고도 바로 입을 열 수 없습니다."
     },
     "followups": [
      {
       "id": "gen-42-2-a",
       "label": "잠시 자리를 비운다",
       "resultLine": "형들은 잠시 나를 볼 수 없었다. 나는 숨을 돌렸다.",
       "route": "reflection",
       "reaction": "기둥 뒤로 물러나며 시야가 좁아진다",
       "portraitBeat": "기둥 뒤로 물러나자 형들의 말이 멀어진다",
       "landscapeBeat": "기둥 뒤로 물러나며 시야가 좁아진다"
      },
      {
       "id": "gen-42-2-b",
       "label": "막내 이야기를 더 듣는다",
       "resultLine": "막내 소식을 더 들었다. 형들은 여전히 내가 누구인지 몰랐다.",
       "route": "reflection",
       "reaction": "듣는 동안 손이 굳고 형들의 입이 계속 움직인다",
       "portraitBeat": "막내 이야기에 움켜쥔 손이 잠시 멎는다",
       "landscapeBeat": "듣는 동안 손이 굳고 형들의 입이 계속 움직인다"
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
    "reference": "창세기 42:7–8, 21–24",
    "summary": "요셉은 형들을 알아보았지만 형들은 그를 알아보지 못했습니다. 형들은 요셉이 애원할 때 듣지 않았던 일을 떠올렸고, 그 말을 들은 요셉은 자리를 돌려 울었습니다.",
    "bridge": "시므온이 남고 돈이 든 자루가 집에 도착한다. 양식이 줄어 다시 떠나야 한다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-43"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-43": {
   "id": "gen-43",
   "chapter": 43,
   "title": "베냐민의 그릇",
   "pov": "요셉",
   "observe": "오랜만에 본 동생이 식탁 가까이 온다",
   "question": "눈물이 나려는데 지금 동생에게 다가갈까?",
   "branches": [
    {
     "id": "gen-43-1",
     "label": "그 자리에서 식사를 잠시 미뤄 달라고 한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "형제들은 무슨 일인지 몰라 기다립니다. 요셉은 베냐민 앞에서 숨을 가라앉힙니다."
     },
     "followups": [
      {
       "id": "gen-43-1-a",
       "label": "잠시 밖으로 나간다",
       "resultLine": "문을 닫고 혼자 숨을 고를 수 있었다.",
       "route": "reflection",
       "reaction": "문이 닫히며 긴 식탁이 사라진다",
       "portraitBeat": "문이 닫히자 식탁 소리가 작아지고 고른 숨이 돌아온다",
       "landscapeBeat": "문이 닫히며 긴 식탁이 사라진다"
      },
      {
       "id": "gen-43-1-b",
       "label": "동생 곁에 자리를 마련한다",
       "resultLine": "베냐민이 가까이 앉았다. 아직 내 정체는 모른다.",
       "route": "reflection",
       "reaction": "옆자리 그릇을 옮긴 뒤 동생이 가까워진다",
       "portraitBeat": "옆 그릇을 치우자 베냐민이 자리를 옮긴다",
       "landscapeBeat": "옆자리 그릇을 옮긴 뒤 동생이 가까워진다"
      }
     ]
    },
    {
     "id": "gen-43-2",
     "label": "음식은 똑같이 내주고 나중에 베냐민에게 말을 걸 틈을 본다",
     "outcome": {
      "mood": "grace",
      "subtitle": "그릇은 모두 같은 양으로 채워집니다. 식사가 끝난 뒤 베냐민과 눈이 마주치지만, 요셉은 여전히 말을 고릅니다."
     },
     "followups": [
      {
       "id": "gen-43-2-a",
       "label": "어머니 이야기를 묻는다",
       "resultLine": "베냐민이 어머니 이야기를 꺼냈다. 나는 내 이름을 밝히지 않았다.",
       "route": "reflection",
       "reaction": "숟가락 든 손에서 동생의 표정으로 초점을 옮긴다",
       "portraitBeat": "베냐민이 숟가락을 내려놓고 오래된 기억을 더듬는다",
       "landscapeBeat": "숟가락 든 손에서 동생의 표정으로 초점을 옮긴다"
      },
      {
       "id": "gen-43-2-b",
       "label": "식사를 마칠 때까지 기다린다",
       "resultLine": "식탁이 비었다. 이제 따로 말을 걸 수 있었다.",
       "route": "reflection",
       "reaction": "그릇은 줄어도 동생 옆자리는 남는다",
       "portraitBeat": "그릇이 치워질 때까지 동생의 빈 옆자리가 남아 있다",
       "landscapeBeat": "그릇은 줄어도 동생 옆자리는 남는다"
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
    "reference": "창세기 43:29–34",
    "summary": "요셉은 베냐민을 보고 울 곳을 찾아 자리를 떴다가 얼굴을 씻고 돌아와 형제들에게 음식을 내주었습니다. 베냐민의 몫은 다른 형제의 다섯 배였습니다.",
    "bridge": "떠나는 형제들의 짐에 은잔이 들어가고 길에서 수색이 시작된다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-44"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-44": {
   "id": "gen-44",
   "chapter": 44,
   "title": "베냐민 대신",
   "pov": "유다",
   "observe": "은잔이 나온 자루 앞에서 막내가 굳어 있다",
   "question": "아버지께 한 약속 때문에 내 삶까지 내놓을 수 있을까?",
   "branches": [
    {
     "id": "gen-44-1",
     "label": "베냐민을 남기고 나머지 형제와 돌아간다",
     "outcome": {
      "mood": "warning",
      "subtitle": "베냐민이 빠진 무리가 길에 오릅니다. 유다는 집이 가까워질수록 아버지 앞에서 꺼낼 말을 찾지 못합니다."
     },
     "followups": [
      {
       "id": "gen-44-1-a",
       "label": "발을 돌려 다시 찾아간다",
       "resultLine": "집에 도착하기 전에 길을 돌렸다. 베냐민을 위해 다시 부탁할 기회가 생겼다.",
       "route": "reflection",
       "reaction": "돌아선 길 끝에서 문이 다시 커진다",
       "portraitBeat": "익숙한 문 앞에 다시 선 발에 먼지가 내려앉는다",
       "landscapeBeat": "돌아선 길 끝에서 문이 다시 커진다"
      },
      {
       "id": "gen-44-1-b",
       "label": "형제들에게 사실을 전할 말을 묻는다",
       "resultLine": "형제들이 멈췄다. 누구도 아버지에게 쉽게 말할 수 없었다.",
       "route": "reflection",
       "reaction": "앞서 가던 사람들이 돌아서며 반원을 만든다",
       "portraitBeat": "형제들이 가던 길을 멈추고 원을 좁힌다",
       "landscapeBeat": "앞서 가던 사람들이 돌아서며 반원을 만든다"
      }
     ]
    },
    {
     "id": "gen-44-2",
     "label": "형제들에게 함께 남아 다시 부탁하자고 한다",
     "outcome": {
      "mood": "conflict",
      "subtitle": "집에 남은 식구의 끼니가 걱정된다는 말이 나옵니다. 그래도 떠나기 전에 형제들은 베냐민 곁에 다시 모입니다."
     },
     "followups": [
      {
       "id": "gen-44-2-a",
       "label": "함께 사정을 설명한다",
       "resultLine": "형제들이 한 줄로 섰다. 베냐민 혼자 사정을 설명하지 않아도 됐다.",
       "route": "reflection",
       "reaction": "막내가 혼자 서 있던 줄을 형들이 채운다",
       "portraitBeat": "한 명씩 앞으로 나와 막내와 같은 줄에 선다",
       "landscapeBeat": "막내가 혼자 서 있던 줄을 형들이 채운다"
      },
      {
       "id": "gen-44-2-b",
       "label": "막내의 말을 먼저 듣는다",
       "resultLine": "형제들이 물러서서 베냐민이 먼저 말할 자리를 내줬다.",
       "route": "reflection",
       "reaction": "양옆이 비고 막내가 말할 때까지 기다린다",
       "portraitBeat": "모두 한 걸음 물러나고 베냐민의 목소리가 또렷해진다",
       "landscapeBeat": "양옆이 비고 막내가 말할 때까지 기다린다"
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
    "reference": "창세기 44:18–34",
    "summary": "유다는 베냐민 없이 돌아가면 아버지가 견디기 어려울 것이라고 말했습니다. 그는 베냐민 대신 자신이 종으로 남게 해 달라고 요셉에게 부탁했습니다.",
    "bridge": "유다가 아버지와 막내 이야기를 꺼낼 때 요셉의 표정으로 넘어간다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-45"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-45": {
   "id": "gen-45",
   "chapter": 45,
   "title": "이름을 밝힐 때",
   "pov": "요셉",
   "observe": "곁에서 일하던 사람들이 나가고 형제들만 남았다",
   "question": "내가 누구인지 밝히면 형들은 내 곁에 남을까?",
   "branches": [
    {
     "id": "gen-45-1",
     "label": "내가 누구인지는 숨긴 채 가족에게 곡식만 보낸다",
     "outcome": {
      "mood": "warning",
      "subtitle": "곡식은 가나안으로 떠나지만 요셉의 이름은 전해지지 않습니다. 아버지는 아들이 살아 있다는 소식을 듣지 못합니다."
     },
     "followups": [
      {
       "id": "gen-45-1-a",
       "label": "사람을 보내 가족의 소식을 묻는다",
       "resultLine": "가족의 소식을 물을 전령이 떠났다. 아버지께 내 이름은 전하지 못했다.",
       "route": "reflection",
       "reaction": "길에서 전령이 수레 옆으로 붙을 때까지 본다",
       "portraitBeat": "전령이 길을 따라 먼저 달려가 수레를 따라잡는다",
       "landscapeBeat": "길에서 전령이 수레 옆으로 붙을 때까지 본다"
      },
      {
       "id": "gen-45-1-b",
       "label": "다음에 전할 말을 적어 둔다",
       "resultLine": "전하고 싶은 말은 적었지만 아직 아버지께 닿지 않았다.",
       "route": "reflection",
       "reaction": "기록하던 손과 출발하는 수레를 함께 둔다",
       "portraitBeat": "적던 손이 아버지라는 말 위에 멈춘다",
       "landscapeBeat": "기록하던 손과 출발하는 수레를 함께 둔다"
      }
     ]
    },
    {
     "id": "gen-45-2",
     "label": "이름부터 밝히고 그날은 형들이 하는 말을 듣는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "형제들이 한참 뒤에야 고개를 듭니다. 아버지의 거처는 다음 날 의논하기로 하고 그날은 이야기를 듣습니다."
     },
     "followups": [
      {
       "id": "gen-45-2-a",
       "label": "형들에게 가까이 오라고 한다",
       "resultLine": "한 형이 먼저 다가왔다. 나머지 형들도 조금씩 거리를 좁혔다.",
       "route": "reflection",
       "reaction": "한 형이 가까이 오자 뒤편 형들의 표정이 보인다",
       "portraitBeat": "형 하나가 거리를 좁히고 뒤의 형제도 조심히 따라온다",
       "landscapeBeat": "한 형이 가까이 오자 뒤편 형들의 표정이 보인다"
      },
      {
       "id": "gen-45-2-b",
       "label": "아버지께 누가 전할지 의논한다",
       "resultLine": "아버지께 직접 소식을 전할 사람이 정해졌다.",
       "route": "reflection",
       "reaction": "고삐가 옆 사람의 손으로 넘어간다",
       "portraitBeat": "수레 앞에 모여 한 사람이 고삐를 받아 든다",
       "landscapeBeat": "고삐가 옆 사람의 손으로 넘어간다"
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
    "reference": "창세기 45:1–11",
    "summary": "요셉은 형제들에게 자신이 요셉이라고 밝히고, 형들이 자신을 팔았던 일과 하나님이 생명을 살리려고 자신을 먼저 보내셨다는 말을 함께 했습니다. 그는 아버지와 가족을 데려오라고 했습니다.",
    "bridge": "수레가 가나안에 닿고 믿지 못하던 야곱이 짐을 본다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-46"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-46": {
   "id": "gen-46",
   "chapter": 46,
   "title": "브엘세바에서",
   "pov": "야곱",
   "observe": "브엘세바 길목에 수레가 멈춘다",
   "question": "아들을 만나러 가면 고향에 돌아올 수 있을까?",
   "branches": [
    {
     "id": "gen-46-1",
     "label": "요셉이 보고 싶어 브엘세바를 지나쳐 간다",
     "outcome": {
      "mood": "warning",
      "subtitle": "발걸음은 빨라지지만 낯선 길에 들어서자 마음은 자꾸 뒤를 돌아봅니다. 야곱은 갖고 온 보따리를 고쳐 쥡니다."
     },
     "followups": [
      {
       "id": "gen-46-1-a",
       "label": "멈춰 가족을 기다린다",
       "resultLine": "뒤처진 수레가 따라왔다. 다시 함께 출발할 수 있었다.",
       "route": "reflection",
       "reaction": "뒤처진 수레가 옆자리를 채운다",
       "portraitBeat": "뒤처졌던 수레가 다가와 같은 자리에 멈춘다",
       "landscapeBeat": "뒤처진 수레가 옆자리를 채운다"
      },
      {
       "id": "gen-46-1-b",
       "label": "무엇이 두려운지 털어놓는다",
       "resultLine": "가족이 내 걱정을 들었다. 한 사람이 내 짐을 나눠 들었다.",
       "route": "reflection",
       "reaction": "옆에서 내 보따리를 받아 자기 짐 위에 놓는다",
       "portraitBeat": "옆 사람이 내 손에서 보따리를 들어 준다",
       "landscapeBeat": "옆에서 내 보따리를 받아 자기 짐 위에 놓는다"
      }
     ]
    },
    {
     "id": "gen-46-2",
     "label": "말씀을 들은 뒤 가족도 무엇이 두려운지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "한 사람은 고향이 그립고 다른 사람은 의지할 이가 없을까 걱정됩니다. 야곱은 각자의 말을 듣고 함께 길에 오릅니다."
     },
     "followups": [
      {
       "id": "gen-46-2-a",
       "label": "가장 뒤에 선 사람의 말을 듣는다",
       "resultLine": "맨 뒤에 서 있던 식구의 사정도 들을 수 있었다.",
       "route": "reflection",
       "reaction": "행렬을 거슬러 마지막 사람 곁에 멈춘다",
       "portraitBeat": "뒤쪽으로 걸어가자 작은 목소리가 선명해진다",
       "landscapeBeat": "행렬을 거슬러 마지막 사람 곁에 멈춘다"
      },
      {
       "id": "gen-46-2-b",
       "label": "갈 길을 함께 확인한다",
       "resultLine": "서로 갈 길을 확인했다. 앞선 사람과 뒤따를 사람이 같은 길을 알게 됐다.",
       "route": "reflection",
       "reaction": "가족의 손끝을 따라 갈 길이 보인다",
       "portraitBeat": "길을 가리키던 손들이 한 방향으로 모인다",
       "landscapeBeat": "가족의 손끝을 따라 갈 길이 보인다"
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
    "reference": "창세기 46:1–7",
    "summary": "야곱은 브엘세바에서 제사를 드렸습니다. 하나님이 애굽으로 가기를 두려워하지 말라며 함께 가겠다고 하시자 야곱은 가족과 함께 떠났습니다.",
    "bridge": "이주하는 가족의 이름과 고센에서의 포옹을 거쳐 바로 앞에 선다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-47"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-47": {
   "id": "gen-47",
   "chapter": 47,
   "title": "곡식과 땅",
   "pov": "요셉",
   "observe": "빵을 구하러 온 사람들이 내놓을 것이 없다",
   "question": "오늘의 허기와 다음 농사를 어떻게 함께 지킬까?",
   "branches": [
    {
     "id": "gen-47-1",
     "label": "땅을 넘겨받기 전에 곡식과 씨앗을 먼저 준다",
     "outcome": {
      "mood": "grace",
      "subtitle": "곡식을 받은 집은 끼니를 잇고 자기 밭에 뿌릴 씨앗을 남깁니다. 창고에서는 남은 곡식 자루를 다시 셉니다."
     },
     "followups": [
      {
       "id": "gen-47-1-a",
       "label": "씨앗이 남았는지 확인한다",
       "resultLine": "다음에 심을 씨앗을 따로 남겼다. 오늘 나눌 양은 줄었다.",
       "route": "reflection",
       "reaction": "씨앗 그릇을 식량 자루와 떨어뜨려 놓는다",
       "portraitBeat": "곡식 더미에서 파종할 몫을 덜어 별도 그릇에 담는다",
       "landscapeBeat": "씨앗 그릇을 식량 자루와 떨어뜨려 놓는다"
      },
      {
       "id": "gen-47-1-b",
       "label": "배급을 기다리는 줄을 살핀다",
       "resultLine": "모퉁이 뒤에도 곡식을 기다리는 사람들이 더 있었다.",
       "route": "reflection",
       "reaction": "모퉁이 너머 줄이 길게 이어지는 것을 본다",
       "portraitBeat": "문밖으로 나서자 줄의 끝이 모퉁이 너머로 이어진다",
       "landscapeBeat": "모퉁이 너머 줄이 길게 이어지는 것을 본다"
      }
     ]
    },
    {
     "id": "gen-47-2",
     "label": "수확이 적은 해에는 내는 몫을 줄이자고 정한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "땅을 부치는 집은 흉작이 든 해에도 먹을 몫을 조금 더 남깁니다. 창고지기는 마을마다 수확을 다시 살핍니다."
     },
     "followups": [
      {
       "id": "gen-47-2-a",
       "label": "작황이 나쁜 마을을 찾아간다",
       "resultLine": "수확이 적은 이유를 밭에서 직접 확인했다.",
       "route": "reflection",
       "reaction": "갈라진 밭 너머까지 마른 이삭이 이어진다",
       "portraitBeat": "발밑의 갈라진 흙에서 마른 이삭을 들어 본다",
       "landscapeBeat": "갈라진 밭 너머까지 마른 이삭이 이어진다"
      },
      {
       "id": "gen-47-2-b",
       "label": "마을 사람들의 사정을 듣는다",
       "resultLine": "그 집이 내고 나면 먹을 몫이 얼마나 되는지 들었다.",
       "route": "reflection",
       "reaction": "농부의 손에 든 이삭과 뒤편 밭을 함께 둔다",
       "portraitBeat": "한 농부가 빈 손바닥에 남은 이삭을 올려놓는다",
       "landscapeBeat": "농부의 손에 든 이삭과 뒤편 밭을 함께 둔다"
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
    "reference": "창세기 47:13–26",
    "summary": "기근으로 사람들이 돈과 가축을 다 쓰자 요셉은 곡식과 맞바꾸어 땅을 바로의 소유로 삼았습니다. 그는 씨앗을 주고 수확의 오분의 일을 바로에게 내도록 했습니다.",
    "bridge": "고센에서 보낸 열일곱 해 뒤 야곱이 요셉에게 장지를 부탁한다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-48"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-48": {
   "id": "gen-48",
   "chapter": 48,
   "title": "엇갈린 두 손",
   "pov": "요셉",
   "observe": "아버지의 오른손이 둘째 아이의 머리로 향한다",
   "question": "내가 생각한 순서와 다르다. 지금 손을 옮겨야 할까?",
   "branches": [
    {
     "id": "gen-48-1",
     "label": "손을 옮기기 전에 왜 둘째에게 오른손을 얹는지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "요셉은 두 아이를 다 보고 있었다는 아버지의 말을 듣고 손을 거둡니다. 옆에 선 므낫세도 그 말을 듣습니다."
     },
     "followups": [
      {
       "id": "gen-48-1-a",
       "label": "두 아이와 함께 이유를 듣는다",
       "resultLine": "므낫세도 할아버지에게서 직접 그 이유를 들었다.",
       "route": "reflection",
       "reaction": "두 아이가 동시에 할아버지를 올려다본다",
       "portraitBeat": "엇갈린 두 손 아래로 아이들이 고개를 들어 할아버지를 본다",
       "landscapeBeat": "두 아이가 동시에 할아버지를 올려다본다"
      },
      {
       "id": "gen-48-1-b",
       "label": "내가 장자에게 기대한 것을 말한다",
       "resultLine": "므낫세가 내가 자신에게 품었던 기대를 알게 됐다.",
       "route": "reflection",
       "reaction": "므낫세 쪽으로 시선만 움직인다",
       "portraitBeat": "내가 장남 쪽을 보자 아이의 시선이 돌아온다",
       "landscapeBeat": "므낫세 쪽으로 시선만 움직인다"
      }
     ]
    },
    {
     "id": "gen-48-2",
     "label": "축복 뒤에 므낫세가 어떻게 느꼈는지 묻는다",
     "outcome": {
      "mood": "grace",
      "subtitle": "므낫세는 한참 뒤에 자기 이름도 분명히 불렸는지 묻습니다. 요셉은 아이와 눈높이를 맞춥니다."
     },
     "followups": [
      {
       "id": "gen-48-2-a",
       "label": "아이의 말을 끝까지 듣는다",
       "resultLine": "므낫세는 자기 마음을 형제 앞에서 끝까지 말할 수 있었다.",
       "route": "reflection",
       "reaction": "다른 아이도 시야에 남겨 함께 듣게 한다",
       "portraitBeat": "아이 눈높이에 머물며 마지막 말까지 기다린다",
       "landscapeBeat": "다른 아이도 시야에 남겨 함께 듣게 한다"
      },
      {
       "id": "gen-48-2-b",
       "label": "형제를 나란히 안아 준다",
       "resultLine": "두 아이가 함께 품에 안겼다. 축복의 순서는 그대로였다.",
       "route": "reflection",
       "reaction": "양쪽에서 두 아이가 가까워지며 어깨에 손이 닿는다",
       "portraitBeat": "두 아이가 품에 들어오고 한쪽 어깨에 손이 닿는다",
       "landscapeBeat": "양쪽에서 두 아이가 가까워지며 어깨에 손이 닿는다"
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
    "reference": "창세기 48:13–20",
    "summary": "야곱은 둘째 손자 에브라임의 머리에 오른손을 얹었습니다. 요셉은 아버지의 손을 맏이 므낫세에게 옮기려 했지만, 야곱은 그대로 두고 두 손자를 축복했습니다.",
    "bridge": "요셉의 두 아들을 축복한 뒤 나머지 아들들을 부른다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-49"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-49": {
   "id": "gen-49",
   "chapter": 49,
   "title": "아들들을 부르다",
   "pov": "야곱",
   "observe": "아들들이 침상 앞에 한 명씩 모인다",
   "question": "마지막으로 남길 말에 오래된 잘못도 담아야 할까?",
   "branches": [
    {
     "id": "gen-49-1",
     "label": "마지막 자리가 불편할까 봐 지난 잘못은 말하지 않는다",
     "outcome": {
      "mood": "warning",
      "subtitle": "인사는 조용히 끝나고 방이 빕니다. 야곱은 꼭 해 두고 싶었던 말을 아무도 듣지 못했다는 걸 느낍니다."
     },
     "followups": [
      {
       "id": "gen-49-1-a",
       "label": "따로 불러 하지 못한 말을 한다",
       "resultLine": "다른 형제들이 없는 자리에서 하지 못한 말을 전했다.",
       "route": "reflection",
       "reaction": "한 아들만 가까이 남고 다른 이들이 뒤로 간다",
       "portraitBeat": "나머지 발소리가 멀어진 뒤 한 아들이 침상 쪽으로 몸을 기울인다",
       "landscapeBeat": "한 아들만 가까이 남고 다른 이들이 뒤로 간다"
      },
      {
       "id": "gen-49-1-b",
       "label": "서로에게 하고 싶은 말을 묻는다",
       "resultLine": "아들들이 나를 보던 눈을 돌려 서로에게 말을 건넸다.",
       "route": "reflection",
       "reaction": "서로를 바라보는 두 사람 사이에서 시선을 멈춘다",
       "portraitBeat": "엇갈리던 시선이 맞닿고 한 사람이 입을 연다",
       "landscapeBeat": "서로를 바라보는 두 사람 사이에서 시선을 멈춘다"
      }
     ]
    },
    {
     "id": "gen-49-2",
     "label": "가족이 모이기 전에 어려운 이야기는 한 사람씩 먼저 한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "아들마다 묻고 싶은 말이 다릅니다. 야곱은 내보내려던 손짓을 멈추고 각자의 이야기를 듣습니다."
     },
     "followups": [
      {
       "id": "gen-49-2-a",
       "label": "가족 모두에게 부탁을 남긴다",
       "resultLine": "모든 아들이 같은 자리에서 마지막 부탁을 들었다.",
       "route": "reflection",
       "reaction": "빈자리가 줄어들며 가족이 침상 가까이 모인다",
       "portraitBeat": "흩어져 있던 아들들이 침상 앞으로 가까이 온다",
       "landscapeBeat": "빈자리가 줄어들며 가족이 침상 가까이 모인다"
      },
      {
       "id": "gen-49-2-b",
       "label": "대답할 시간을 준다",
       "resultLine": "기다리자 아들 한 사람이 먼저 대답했다.",
       "route": "reflection",
       "reaction": "거둔 손 너머에서 답하는 아들을 본다",
       "portraitBeat": "재촉하던 손짓을 거두자 방 안에서 작은 대답이 들린다",
       "landscapeBeat": "거둔 손 너머에서 답하는 아들을 본다"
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
    "reference": "창세기 49:1–7, 28",
    "summary": "야곱은 아들들을 불러 저마다에게 말을 남겼습니다. 그는 그 자리에서 르우벤이 아버지의 침상에 오른 일과 시므온과 레위의 폭력도 언급했습니다.",
    "bridge": "장지에 대한 당부와 야곱의 죽음, 애도와 장례 행렬을 천천히 잇는다",
    "route": {
     "type": "continue_main",
     "scene_id": "gen-50"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  },
  "gen-50": {
   "id": "gen-50",
   "chapter": 50,
   "title": "다시 찾아온 형들",
   "pov": "요셉",
   "observe": "아버지를 묻고 돌아온 뒤 형들이 다시 내 앞에 엎드린다",
   "question": "해치지 않겠다는 말만으로 형들이 내일도 안심할 수 있을까?",
   "branches": [
    {
     "id": "gen-50-1",
     "label": "해치지는 않겠다고만 말하고 보낸다",
     "outcome": {
      "mood": "warning",
      "subtitle": "형들은 한숨을 돌리고 나갑니다. 며칠 뒤 먹을 것이 떨어지자 다시 와도 되는지 문 앞에서 망설입니다."
     },
     "followups": [
      {
       "id": "gen-50-1-a",
       "label": "문까지 따라가 다시 부른다",
       "resultLine": "형 한 명이 돌아섰다. 헤어지기 전에 다시 말할 수 있었다.",
       "route": "reflection",
       "reaction": "앞서 간 형들과 돌아본 형의 거리가 벌어진다",
       "portraitBeat": "문밖에서 발이 멈추고 맨 뒤의 형이 돌아선다",
       "landscapeBeat": "앞서 간 형들과 돌아본 형의 거리가 벌어진다"
      },
      {
       "id": "gen-50-1-b",
       "label": "다음 식사에 함께하자고 한다",
       "resultLine": "다음 식사 때 형들이 앉을 그릇이 놓였다. 다시 올 자리가 생겼다.",
       "route": "reflection",
       "reaction": "같은 식탁 구도에서 해가 지고 자리가 채워진다",
       "portraitBeat": "저녁빛으로 넘어가 식탁에 그릇이 하나씩 더 놓인다",
       "landscapeBeat": "같은 식탁 구도에서 해가 지고 자리가 채워진다"
      }
     ]
    },
    {
     "id": "gen-50-2",
     "label": "먼저 식량을 보내고 지난 일을 이야기할 날을 정한다",
     "outcome": {
      "mood": "grace",
      "subtitle": "아이들에게 먹을 것이 먼저 닿습니다. 며칠 뒤 형제들은 함께 앉아 그때 있었던 일을 한 사람씩 이야기합니다."
     },
     "followups": [
      {
       "id": "gen-50-2-a",
       "label": "형들이 기억하는 날을 끝까지 듣는다",
       "resultLine": "한 형이 말하는 동안 다른 형들도 기다렸다. 서로 다르게 기억한 일을 들었다.",
       "route": "reflection",
       "reaction": "말하는 형과 말을 삼키는 형을 한눈에 둔다",
       "portraitBeat": "다른 형이 끼어들려다 멈추고 하던 이야기가 이어진다",
       "landscapeBeat": "말하는 형과 말을 삼키는 형을 한눈에 둔다"
      },
      {
       "id": "gen-50-2-b",
       "label": "아이들까지 돌볼 방법을 의논한다",
       "resultLine": "아이들 몫을 함께 챙겼다. 형들은 다음에 가져갈 양도 알게 됐다.",
       "route": "reflection",
       "reaction": "양끝을 함께 든 자루 너머로 아이들이 다가온다",
       "portraitBeat": "아이들 몫까지 자루를 채우고 형제들이 함께 들어 올린다",
       "landscapeBeat": "양끝을 함께 든 자루 너머로 아이들이 다가온다"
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
    "reference": "창세기 50:15–21",
    "summary": "야곱이 죽은 뒤 형제들은 요셉이 자신들에게 앙갚음할까 두려워했습니다. 요셉은 형들이 했던 일과 하나님이 그 일로 많은 생명을 살리신 일을 함께 말하고, 형들과 그 자녀를 돌보겠다고 했습니다.",
    "bridge": "가족을 돌본 세월과 요셉의 마지막 부탁을 보여 준 뒤 개인 기록장을 연다",
    "route": {
     "type": "main_ending"
    }
   },
   "followupPrompt": "그 뒤, 어떻게 하시겠어요?"
  }
 }
};
window.CLAY_IFPILOT = window.CLAY_IFALL;
