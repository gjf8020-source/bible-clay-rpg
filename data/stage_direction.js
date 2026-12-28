/* ============================================================
   무대 연출 큐 v2 — 10개 무대(eden·cain·ark·babel·sodom·moriah·jacob_ladder·jabbok·joseph·goshen)
   ambient_fx(Canvas 2D 경량 입자 ≤40·30fps·source-over) · mood_palette(기본/긴장/은혜/새벽)
   camera_beats / actor_beats — 기존 SCENE_FOCUS·CHOICE_REACT와 결합 (경계 clamp·trunkClamp·DOOR_BLOCKS 유지)
   원문: attachments/2026-12-27/stage_direction-1f7af45e1c35424299e52157b119f1a8.json (보존)
   ============================================================ */
window.CLAY_STAGE_DIRECTION = {
 "version": 1,
 "source": "클로드 무대 연출 큐 v2 (stage_direction.json) · 10무대",
 "map": {
  "eden": "eden",
  "cain_abel": "cain",
  "ark": "ark",
  "babel": "babel",
  "sodom": "sodom",
  "moriah": "moriah",
  "jacob_ladder": "jacob_ladder",
  "jabbok": "jabbok",
  "joseph": "joseph",
  "goshen": "goshen",
  "abraham": "abraham"
 },
 "meta": {
  "version": 1,
  "triggers": {
   "stage_enter": {
    "ambient_fx": "start",
    "mood": "default",
    "camera": "enter"
   },
   "tension_start": {
    "mood": "tension"
   },
   "choice_selected": {
    "camera": "선택 성향 키",
    "actor": "선택 성향 키",
    "then": "bubble_ms 후 camera enter 복귀"
   },
   "grace_result": {
    "mood": "grace"
   },
   "stage_clear": {
    "mood": "dawn",
    "hold_ms": 1500,
    "then": "ambient_fx 정지 후 다음 무대의 stage_enter"
   }
  },
  "units": "x,y,region,step: 화면 대비 %. ms: 전환 시간",
  "camera": {
   "meaning": "x,y는 확대 후 화면 중심",
   "clamp": "50/zoom <= x,y <= 100-50/zoom",
   "easing": "easeInOutCubic",
   "return_to": "enter"
  },
  "actor": {
   "safe_area_pct": {
    "x_min": 38,
    "x_max": 62,
    "y_min": 52,
    "y_max": 78
   },
   "rule": "이동 후 좌표를 safe_area로 제한하고 기존 충돌 판정을 우선 적용",
   "face": "up=화면 안쪽, down=카메라 쪽",
   "bubble_ms": 1600
  },
  "render": {
   "max_particles": 40,
   "particle_blend": "source-over",
   "fps_cap": 30,
   "low_end": "count 50% 적용",
   "reduced_motion": "입자와 카메라 이동 끄기",
   "mood_transition_ms": 700
  }
 },
 "stages": {
  "eden": {
   "ambient_fx": [
    {
     "type": "golden_motes",
     "intensity": "low",
     "count": 16,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      4,
      10
     ],
     "alpha": [
      0.2,
      0.5
     ],
     "color": "#E8CF8E",
     "region_pct": {
      "x": 20,
      "y": 15,
      "w": 60,
      "h": 60
     }
    },
    {
     "type": "water_shimmer",
     "intensity": "low",
     "count": 10,
     "size_px": [
      6,
      14
     ],
     "speed_px_s": [
      2,
      5
     ],
     "alpha": [
      0.15,
      0.3
     ],
     "color": "#D6ECE4",
     "region_pct": {
      "x": 30,
      "y": 68,
      "w": 40,
      "h": 18
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 5600,
     "overlay": "#F3E3B8",
     "alpha": 0.08,
     "blend": "soft-light",
     "vignette": 0.1
    },
    "tension": {
     "temp_k": 4600,
     "overlay": "#8A7A5C",
     "alpha": 0.14,
     "blend": "multiply",
     "vignette": 0.2
    },
    "grace": {
     "temp_k": 5000,
     "overlay": "#F6D99A",
     "alpha": 0.12,
     "blend": "soft-light",
     "vignette": 0.08
    },
    "dawn": {
     "temp_k": 6200,
     "overlay": "#C9D8E6",
     "alpha": 0.1,
     "blend": "soft-light",
     "vignette": 0.12
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 900
    },
    "bold": {
     "x": 52,
     "y": 51,
     "zoom": 1.12,
     "ms": 600
    },
    "wise": {
     "x": 47,
     "y": 50,
     "zoom": 1.08,
     "ms": 900
    },
    "if": {
     "x": 50,
     "y": 48,
     "zoom": 1.06,
     "ms": 1000
    },
    "heart": {
     "x": 50,
     "y": 47,
     "zoom": 1.1,
     "ms": 800
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": 0
     },
     "bubble": "가까이 볼래"
    },
    "wise": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 2
     },
     "bubble": "잠깐 멈추자"
    },
    "if": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 0
     },
     "bubble": "만약 먹으면?"
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -2
     },
     "bubble": "말씀을 믿어요"
    }
   }
  },
  "cain": {
   "ambient_fx": [
    {
     "type": "dust",
     "intensity": "low",
     "count": 18,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      6,
      14
     ],
     "alpha": [
      0.2,
      0.4
     ],
     "color": "#B59A78",
     "region_pct": {
      "x": 15,
      "y": 55,
      "w": 70,
      "h": 35
     }
    },
    {
     "type": "embers",
     "intensity": "low",
     "count": 6,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      10,
      20
     ],
     "alpha": [
      0.3,
      0.55
     ],
     "color": "#D98A4E",
     "region_pct": {
      "x": 40,
      "y": 40,
      "w": 20,
      "h": 30
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 4800,
     "overlay": "#D9BC90",
     "alpha": 0.09,
     "blend": "soft-light",
     "vignette": 0.14
    },
    "tension": {
     "temp_k": 3600,
     "overlay": "#6E4A3C",
     "alpha": 0.18,
     "blend": "multiply",
     "vignette": 0.26
    },
    "grace": {
     "temp_k": 4600,
     "overlay": "#EBCB98",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.1
    },
    "dawn": {
     "temp_k": 6000,
     "overlay": "#B8C4D4",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.14
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 900
    },
    "bold": {
     "x": 53,
     "y": 52,
     "zoom": 1.14,
     "ms": 500
    },
    "wise": {
     "x": 47,
     "y": 51,
     "zoom": 1.08,
     "ms": 900
    },
    "if": {
     "x": 50,
     "y": 50,
     "zoom": 1.06,
     "ms": 1100
    },
    "heart": {
     "x": 50,
     "y": 49,
     "zoom": 1.1,
     "ms": 900
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": 0
     },
     "bubble": "내가 말할게"
    },
    "wise": {
     "face": "down",
     "step_pct": {
      "dx": -2,
      "dy": 1
     },
     "bubble": "화를 가라앉혀"
    },
    "if": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 0
     },
     "bubble": "함께였다면"
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -2
     },
     "bubble": "정성껏 드려요"
    }
   }
  },
  "ark": {
   "ambient_fx": [
    {
     "type": "rain",
     "intensity": "mid",
     "count": 32,
     "size_px": [
      8,
      14
     ],
     "speed_px_s": [
      320,
      420
     ],
     "alpha": [
      0.2,
      0.4
     ],
     "color": "#AFC2CF",
     "region_pct": {
      "x": 0,
      "y": 0,
      "w": 100,
      "h": 100
     }
    },
    {
     "type": "water_shimmer",
     "intensity": "low",
     "count": 8,
     "size_px": [
      8,
      18
     ],
     "speed_px_s": [
      3,
      8
     ],
     "alpha": [
      0.15,
      0.3
     ],
     "color": "#C7DCE0",
     "region_pct": {
      "x": 10,
      "y": 74,
      "w": 80,
      "h": 20
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 5800,
     "overlay": "#AEBFC8",
     "alpha": 0.1,
     "blend": "soft-light",
     "vignette": 0.14
    },
    "tension": {
     "temp_k": 7200,
     "overlay": "#3F5266",
     "alpha": 0.18,
     "blend": "multiply",
     "vignette": 0.26
    },
    "grace": {
     "temp_k": 4800,
     "overlay": "#E9D3A0",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.1
    },
    "dawn": {
     "temp_k": 5400,
     "overlay": "#E6C9B4",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.1
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 1000
    },
    "bold": {
     "x": 53,
     "y": 50,
     "zoom": 1.13,
     "ms": 600
    },
    "wise": {
     "x": 47,
     "y": 52,
     "zoom": 1.1,
     "ms": 800
    },
    "if": {
     "x": 50,
     "y": 47,
     "zoom": 1.08,
     "ms": 1200
    },
    "heart": {
     "x": 50,
     "y": 48,
     "zoom": 1.1,
     "ms": 900
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": -1
     },
     "bubble": "문을 살피자"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 1
     },
     "bubble": "먹이부터 챙겨"
    },
    "if": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -2
     },
     "bubble": "비가 안 오면?"
    },
    "heart": {
     "face": "right",
     "step_pct": {
      "dx": 2,
      "dy": 0
     },
     "bubble": "끝까지 지을게"
    }
   }
  },
  "babel": {
   "ambient_fx": [
    {
     "type": "dust",
     "intensity": "mid",
     "count": 30,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      8,
      22
     ],
     "alpha": [
      0.2,
      0.45
     ],
     "color": "#C4A47E",
     "region_pct": {
      "x": 10,
      "y": 30,
      "w": 80,
      "h": 60
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 4700,
     "overlay": "#D8B98C",
     "alpha": 0.09,
     "blend": "soft-light",
     "vignette": 0.14
    },
    "tension": {
     "temp_k": 3900,
     "overlay": "#7A5A45",
     "alpha": 0.17,
     "blend": "multiply",
     "vignette": 0.24
    },
    "grace": {
     "temp_k": 5200,
     "overlay": "#EFD9AE",
     "alpha": 0.1,
     "blend": "soft-light",
     "vignette": 0.08
    },
    "dawn": {
     "temp_k": 6100,
     "overlay": "#BFC9D8",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.12
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 1000
    },
    "bold": {
     "x": 50,
     "y": 45,
     "zoom": 1.16,
     "ms": 800
    },
    "wise": {
     "x": 46,
     "y": 50,
     "zoom": 1.1,
     "ms": 900
    },
    "if": {
     "x": 53,
     "y": 48,
     "zoom": 1.08,
     "ms": 1000
    },
    "heart": {
     "x": 50,
     "y": 52,
     "zoom": 1.08,
     "ms": 900
    }
   },
   "actor_beats": {
    "bold": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -3
     },
     "bubble": "올라가 볼게"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -3,
      "dy": 0
     },
     "bubble": "말부터 듣자"
    },
    "if": {
     "face": "right",
     "step_pct": {
      "dx": 2,
      "dy": 0
     },
     "bubble": "말이 통하면?"
    },
    "heart": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 2
     },
     "bubble": "탑은 멈출래"
    }
   }
  },
  "sodom": {
   "ambient_fx": [
    {
     "type": "embers",
     "intensity": "mid",
     "count": 24,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      14,
      30
     ],
     "alpha": [
      0.25,
      0.5
     ],
     "color": "#D87C45",
     "region_pct": {
      "x": 10,
      "y": 10,
      "w": 80,
      "h": 55
     }
    },
    {
     "type": "dust",
     "intensity": "low",
     "count": 12,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      8,
      16
     ],
     "alpha": [
      0.15,
      0.3
     ],
     "color": "#9C8270",
     "region_pct": {
      "x": 10,
      "y": 60,
      "w": 80,
      "h": 30
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 4200,
     "overlay": "#C99A74",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.18
    },
    "tension": {
     "temp_k": 3000,
     "overlay": "#6B3428",
     "alpha": 0.18,
     "blend": "multiply",
     "vignette": 0.28
    },
    "grace": {
     "temp_k": 5000,
     "overlay": "#E8CDA4",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.12
    },
    "dawn": {
     "temp_k": 6400,
     "overlay": "#AFBDD0",
     "alpha": 0.12,
     "blend": "soft-light",
     "vignette": 0.14
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 900
    },
    "bold": {
     "x": 53,
     "y": 49,
     "zoom": 1.14,
     "ms": 500
    },
    "wise": {
     "x": 47,
     "y": 52,
     "zoom": 1.1,
     "ms": 700
    },
    "if": {
     "x": 53,
     "y": 48,
     "zoom": 1.08,
     "ms": 1100
    },
    "heart": {
     "x": 46,
     "y": 50,
     "zoom": 1.1,
     "ms": 800
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": 0
     },
     "bubble": "어서 나가요!"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 1
     },
     "bubble": "손 꼭 잡아"
    },
    "if": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -1
     },
     "bubble": "열 명 있다면?"
    },
    "heart": {
     "face": "left",
     "step_pct": {
      "dx": -3,
      "dy": 0
     },
     "bubble": "뒤돌지 않아"
    }
   }
  },
  "moriah": {
   "ambient_fx": [
    {
     "type": "mist",
     "intensity": "low",
     "count": 8,
     "size_px": [
      40,
      90
     ],
     "speed_px_s": [
      3,
      8
     ],
     "alpha": [
      0.06,
      0.14
     ],
     "color": "#D9DDD8",
     "region_pct": {
      "x": 5,
      "y": 55,
      "w": 90,
      "h": 35
     }
    },
    {
     "type": "golden_motes",
     "intensity": "low",
     "count": 12,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      3,
      8
     ],
     "alpha": [
      0.2,
      0.45
     ],
     "color": "#E6CB8A",
     "region_pct": {
      "x": 30,
      "y": 10,
      "w": 40,
      "h": 45
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 5400,
     "overlay": "#D6CDB8",
     "alpha": 0.08,
     "blend": "soft-light",
     "vignette": 0.12
    },
    "tension": {
     "temp_k": 3800,
     "overlay": "#5E5260",
     "alpha": 0.17,
     "blend": "multiply",
     "vignette": 0.26
    },
    "grace": {
     "temp_k": 4700,
     "overlay": "#F0D599",
     "alpha": 0.13,
     "blend": "soft-light",
     "vignette": 0.08
    },
    "dawn": {
     "temp_k": 6300,
     "overlay": "#C4D0E0",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.12
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 1200
    },
    "bold": {
     "x": 52,
     "y": 50,
     "zoom": 1.1,
     "ms": 700
    },
    "wise": {
     "x": 48,
     "y": 52,
     "zoom": 1.08,
     "ms": 900
    },
    "if": {
     "x": 50,
     "y": 48,
     "zoom": 1.06,
     "ms": 1200
    },
    "heart": {
     "x": 50,
     "y": 45,
     "zoom": 1.14,
     "ms": 1100
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 2,
      "dy": -2
     },
     "bubble": "먼저 오를게"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 0
     },
     "bubble": "아들을 살피자"
    },
    "if": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 1
     },
     "bubble": "양이 있다면?"
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -2
     },
     "bubble": "주께 맡겨요"
    }
   }
  },
  "jacob_ladder": {
   "ambient_fx": [
    {
     "type": "star_twinkle",
     "intensity": "mid",
     "count": 28,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      0,
      0
     ],
     "alpha": [
      0.25,
      0.6
     ],
     "color": "#E8E4D0",
     "region_pct": {
      "x": 5,
      "y": 3,
      "w": 90,
      "h": 38
     }
    },
    {
     "type": "golden_motes",
     "intensity": "low",
     "count": 10,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      6,
      12
     ],
     "alpha": [
      0.2,
      0.4
     ],
     "color": "#E3C886",
     "region_pct": {
      "x": 38,
      "y": 18,
      "w": 24,
      "h": 50
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 7500,
     "overlay": "#3E4A6B",
     "alpha": 0.13,
     "blend": "multiply",
     "vignette": 0.18
    },
    "tension": {
     "temp_k": 8500,
     "overlay": "#2B3350",
     "alpha": 0.18,
     "blend": "multiply",
     "vignette": 0.28
    },
    "grace": {
     "temp_k": 4800,
     "overlay": "#E4CC94",
     "alpha": 0.13,
     "blend": "soft-light",
     "vignette": 0.12
    },
    "dawn": {
     "temp_k": 5200,
     "overlay": "#E3C3B0",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.1
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 1200
    },
    "bold": {
     "x": 52,
     "y": 46,
     "zoom": 1.14,
     "ms": 900
    },
    "wise": {
     "x": 47,
     "y": 52,
     "zoom": 1.08,
     "ms": 900
    },
    "if": {
     "x": 50,
     "y": 47,
     "zoom": 1.08,
     "ms": 1300
    },
    "heart": {
     "x": 50,
     "y": 45,
     "zoom": 1.16,
     "ms": 1400
    }
   },
   "actor_beats": {
    "bold": {
     "face": "up",
     "step_pct": {
      "dx": 2,
      "dy": -2
     },
     "bubble": "올라가 볼까?"
    },
    "wise": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 2
     },
     "bubble": "여길 기억하자"
    },
    "if": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 0
     },
     "bubble": "꿈이 아니면?"
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -2
     },
     "bubble": "함께하시네요"
    }
   }
  },
  "jabbok": {
   "ambient_fx": [
    {
     "type": "water_shimmer",
     "intensity": "mid",
     "count": 18,
     "size_px": [
      8,
      20
     ],
     "speed_px_s": [
      6,
      14
     ],
     "alpha": [
      0.18,
      0.35
     ],
     "color": "#B9D0DC",
     "region_pct": {
      "x": 10,
      "y": 66,
      "w": 80,
      "h": 24
     }
    },
    {
     "type": "mist",
     "intensity": "low",
     "count": 8,
     "size_px": [
      50,
      100
     ],
     "speed_px_s": [
      4,
      10
     ],
     "alpha": [
      0.06,
      0.14
     ],
     "color": "#AEB9C4",
     "region_pct": {
      "x": 0,
      "y": 50,
      "w": 100,
      "h": 30
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 7200,
     "overlay": "#4A5874",
     "alpha": 0.12,
     "blend": "multiply",
     "vignette": 0.18
    },
    "tension": {
     "temp_k": 8000,
     "overlay": "#2E3448",
     "alpha": 0.18,
     "blend": "multiply",
     "vignette": 0.28
    },
    "grace": {
     "temp_k": 4900,
     "overlay": "#E6CFA0",
     "alpha": 0.12,
     "blend": "soft-light",
     "vignette": 0.1
    },
    "dawn": {
     "temp_k": 4400,
     "overlay": "#EDB99A",
     "alpha": 0.13,
     "blend": "soft-light",
     "vignette": 0.1
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 1000
    },
    "bold": {
     "x": 52,
     "y": 52,
     "zoom": 1.16,
     "ms": 500
    },
    "wise": {
     "x": 46,
     "y": 51,
     "zoom": 1.1,
     "ms": 900
    },
    "if": {
     "x": 53,
     "y": 50,
     "zoom": 1.08,
     "ms": 1100
    },
    "heart": {
     "x": 50,
     "y": 48,
     "zoom": 1.1,
     "ms": 900
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": 0
     },
     "bubble": "끝까지 버틴다"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 1
     },
     "bubble": "먼저 화해하자"
    },
    "if": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 2
     },
     "bubble": "돌아간다면?"
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -1
     },
     "bubble": "놓지 않을게요"
    }
   }
  },
  "joseph": {
   "ambient_fx": [
    {
     "type": "dust",
     "intensity": "low",
     "count": 16,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      5,
      12
     ],
     "alpha": [
      0.2,
      0.4
     ],
     "color": "#C9AC82",
     "region_pct": {
      "x": 15,
      "y": 35,
      "w": 70,
      "h": 50
     }
    },
    {
     "type": "golden_motes",
     "intensity": "low",
     "count": 10,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      3,
      8
     ],
     "alpha": [
      0.18,
      0.4
     ],
     "color": "#E5C77F",
     "region_pct": {
      "x": 30,
      "y": 12,
      "w": 40,
      "h": 45
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 4900,
     "overlay": "#DDC08E",
     "alpha": 0.09,
     "blend": "soft-light",
     "vignette": 0.12
    },
    "tension": {
     "temp_k": 6800,
     "overlay": "#46465A",
     "alpha": 0.17,
     "blend": "multiply",
     "vignette": 0.26
    },
    "grace": {
     "temp_k": 4500,
     "overlay": "#F1D08F",
     "alpha": 0.12,
     "blend": "soft-light",
     "vignette": 0.08
    },
    "dawn": {
     "temp_k": 6000,
     "overlay": "#C6CEDA",
     "alpha": 0.1,
     "blend": "soft-light",
     "vignette": 0.1
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 900
    },
    "bold": {
     "x": 53,
     "y": 50,
     "zoom": 1.12,
     "ms": 600
    },
    "wise": {
     "x": 47,
     "y": 49,
     "zoom": 1.1,
     "ms": 900
    },
    "if": {
     "x": 50,
     "y": 52,
     "zoom": 1.08,
     "ms": 1100
    },
    "heart": {
     "x": 50,
     "y": 47,
     "zoom": 1.1,
     "ms": 900
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": 0
     },
     "bubble": "제가 나설게요"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 0
     },
     "bubble": "곡식을 모으자"
    },
    "if": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 2
     },
     "bubble": "용서한다면?"
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -2
     },
     "bubble": "꿈을 믿어요"
    }
   }
  },
  "goshen": {
   "ambient_fx": [
    {
     "type": "star_twinkle",
     "intensity": "low",
     "count": 16,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      0,
      0
     ],
     "alpha": [
      0.2,
      0.5
     ],
     "color": "#E9E2C8",
     "region_pct": {
      "x": 5,
      "y": 3,
      "w": 90,
      "h": 30
     }
    },
    {
     "type": "embers",
     "intensity": "low",
     "count": 8,
     "size_px": [
      1,
      2
     ],
     "speed_px_s": [
      8,
      16
     ],
     "alpha": [
      0.25,
      0.45
     ],
     "color": "#D9924F",
     "region_pct": {
      "x": 30,
      "y": 58,
      "w": 40,
      "h": 22
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 4300,
     "overlay": "#C9A278",
     "alpha": 0.1,
     "blend": "soft-light",
     "vignette": 0.16
    },
    "tension": {
     "temp_k": 7800,
     "overlay": "#2F3446",
     "alpha": 0.18,
     "blend": "multiply",
     "vignette": 0.28
    },
    "grace": {
     "temp_k": 3900,
     "overlay": "#E8BC7C",
     "alpha": 0.13,
     "blend": "soft-light",
     "vignette": 0.1
    },
    "dawn": {
     "temp_k": 5300,
     "overlay": "#E5C6AE",
     "alpha": 0.11,
     "blend": "soft-light",
     "vignette": 0.1
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 50,
     "zoom": 1,
     "ms": 900
    },
    "bold": {
     "x": 52,
     "y": 49,
     "zoom": 1.12,
     "ms": 600
    },
    "wise": {
     "x": 47,
     "y": 50,
     "zoom": 1.08,
     "ms": 900
    },
    "if": {
     "x": 50,
     "y": 48,
     "zoom": 1.06,
     "ms": 1100
    },
    "heart": {
     "x": 50,
     "y": 53,
     "zoom": 1.12,
     "ms": 900
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 3,
      "dy": 0
     },
     "bubble": "이웃도 부를게"
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -2,
      "dy": 0
     },
     "bubble": "짐을 꾸려 두자"
    },
    "if": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -1
     },
     "bubble": "내일 떠난다면?"
    },
    "heart": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 1
     },
     "bubble": "문 안에 있자"
    }
   }
  },
  "abraham": {
   "ambient_fx": [
    {
     "type": "dust",
     "intensity": "low",
     "count": 13,
     "size_px": [
      1,
      3
     ],
     "speed_px_s": [
      4,
      10
     ],
     "alpha": [
      0.1,
      0.23
     ],
     "color": "#E2CCA3",
     "region_pct": {
      "x": 13,
      "y": 39,
      "w": 73,
      "h": 44
     }
    }
   ],
   "mood_palette": {
    "default": {
     "temp_k": 5100,
     "overlay": "#C7A574",
     "alpha": 0.1,
     "blend": "soft-light",
     "vignette": 0.12
    },
    "tension": {
     "temp_k": 7300,
     "overlay": "#4A4549",
     "alpha": 0.16,
     "blend": "multiply",
     "vignette": 0.24
    },
    "grace": {
     "temp_k": 4400,
     "overlay": "#E9CB8C",
     "alpha": 0.14,
     "blend": "soft-light",
     "vignette": 0.08
    },
    "dawn": {
     "temp_k": 5200,
     "overlay": "#E9C0A3",
     "alpha": 0.12,
     "blend": "soft-light",
     "vignette": 0.07
    }
   },
   "camera_beats": {
    "enter": {
     "x": 50,
     "y": 53,
     "zoom": 1.03,
     "ms": 950
    },
    "bold": {
     "x": 55,
     "y": 52,
     "zoom": 1.13,
     "ms": 700
    },
    "wise": {
     "x": 47,
     "y": 54,
     "zoom": 1.09,
     "ms": 850
    },
    "if": {
     "x": 50,
     "y": 54,
     "zoom": 1.08,
     "ms": 950
    },
    "heart": {
     "x": 50,
     "y": 47,
     "zoom": 1.1,
     "ms": 850
    }
   },
   "actor_beats": {
    "bold": {
     "face": "right",
     "step_pct": {
      "dx": 2,
      "dy": 0
     }
    },
    "wise": {
     "face": "left",
     "step_pct": {
      "dx": -1,
      "dy": 0
     }
    },
    "if": {
     "face": "down",
     "step_pct": {
      "dx": 0,
      "dy": 1
     }
    },
    "heart": {
     "face": "up",
     "step_pct": {
      "dx": 0,
      "dy": -1
     }
    }
   }
  }
 },
 "loop_video_priority": [
  {
   "rank": 1,
   "stage": "ark",
   "reason": "비, 물결, 방주의 느린 흔들림이 동시에 필요해 입자만으로는 수면의 부피감을 내기 어려움",
   "loop_sec": 6,
   "with_video": "rain count 16, water_shimmer 끄기"
  },
  {
   "rank": 2,
   "stage": "jabbok",
   "reason": "강물의 연속 흐름이 무대의 핵심이며 물안개와 함께 밤 씨름의 긴장을 지속시킴",
   "loop_sec": 8,
   "with_video": "water_shimmer 끄기, mist 유지"
  },
  {
   "rank": 3,
   "stage": "jacob_ladder",
   "reason": "사다리를 오르내리는 존재와 구름의 느린 움직임이 장면의 의미를 직접 전달함",
   "loop_sec": 8,
   "with_video": "golden_motes 끄기, star_twinkle 유지"
  }
 ]
};
