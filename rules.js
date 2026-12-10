// Proof Desk v0.5.0 — 120-question TOEIC RC Master Bank + 200+ Wordbook.
// Pure deterministic engine for both browser (window.__GA__) and headless Node VM (ga env).
(() => {
  const TIERS = [
    { id: 0, label: 'Warmup', deckTier: 0, docs: 15, target: 4, time: 40, maxClaims: 13 },
    { id: 1, label: '600-700', deckTier: 0, docs: 15, target: 11, time: 34, maxClaims: 4 },
    { id: 2, label: '750-850+', deckTier: 1, docs: 15, target: 12, time: 30, maxClaims: 3 },
    { id: 3, label: 'Vocab', deckTier: 2, docs: 15, target: 11, time: 32, maxClaims: 4 },
  ];

  const config = {
    browserTier: 2,
    tiers: TIERS,
    stampCost: 1,
    reworkCost: 2,
    inspectCost: 1,
    waitCost: 2,
    streakInterval: 3,
    rules: ['K1', 'K2', 'K3', 'K4', 'K5'],
  };

  const BANK = [
  {
    "id": "t0-k1-01",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "HR MEMO",
    "meta": "TO: All Staff  ·  FROM: Payroll Office  ·  RE: Annual Transit Stipend",
    "before": "Beginning next month, Alder Publishing will expand its commuter benefit program to cover regional rail passes as well as subway cards. Eligible employees may claim up to $140 per month for work-related travel. To enroll for the May billing cycle, please submit your signed ",
    "after": " to the payroll office before 5:00 P.M. this Friday. Late forms will be processed in June instead.",
    "highlight": "your signed",
    "clueKo": "소유격(your) + 분사(signed) 뒤 목적어 → 명사 자리",
    "clueEn": "Object after \"your signed\" → Noun",
    "obsCue": {
      "rule": "K1",
      "need": "noun"
    },
    "choices": [
      {
        "word": "application",
        "feat": {
          "pos": "noun"
        },
        "ok": true
      },
      {
        "word": "apply",
        "feat": {
          "pos": "verb"
        }
      },
      {
        "word": "applicable",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "applicably",
        "feat": {
          "pos": "adv"
        }
      }
    ],
    "noteKo": "소유격(your)과 형용사적 분사(signed) 뒤 목적어 자리에는 명사 application이 필요합니다.",
    "noteEn": "The object slot after \"your signed\" requires the noun \"application\".",
    "vocab": [
      {
        "word": "stipend",
        "pos": "n.",
        "ko": "정기 수당, 보조금",
        "phrase": "annual transit stipend"
      },
      {
        "word": "enroll",
        "pos": "v.",
        "ko": "등록하다, 가입하다",
        "phrase": "enroll for the billing cycle"
      }
    ]
  },
  {
    "id": "t0-k1-02",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "CLIENT EMAIL",
    "meta": "TO: M. Lin, Harbor Books  ·  FROM: Fulfillment Desk  ·  RE: Order #4812",
    "before": "Thank you for letting us know that two pallets of hardcover catalogs arrived with damp outer wrapping yesterday morning. As soon as your warehouse photos reached our desk, our logistics team responded ",
    "after": " to arrange a replacement shipment at no extra cost. A courier van will deliver fresh boxes by 10:30 A.M. tomorrow.",
    "highlight": "responded",
    "clueKo": "동사(responded) 수식 → 부사 자리",
    "clueEn": "Modifies verb \"responded\" → Adverb",
    "obsCue": {
      "rule": "K1",
      "need": "adv"
    },
    "choices": [
      {
        "word": "promptly",
        "feat": {
          "pos": "adv"
        },
        "ok": true
      },
      {
        "word": "prompt",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "promptness",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "prompted",
        "feat": {
          "pos": "verb"
        }
      }
    ],
    "noteKo": "자동사 responded를 수식하는 자리이므로 부사 promptly(신속하게)가 정답입니다.",
    "noteEn": "Use adverb \"promptly\" to modify the verb \"responded\".",
    "vocab": [
      {
        "word": "promptly",
        "pos": "adv.",
        "ko": "신속하게, 즉시",
        "phrase": "respond promptly to an inquiry"
      },
      {
        "word": "replacement",
        "pos": "n.",
        "ko": "교체품, 대체",
        "phrase": "arrange a replacement shipment"
      }
    ]
  },
  {
    "id": "t0-k1-03",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "SAFETY NOTICE",
    "meta": "TO: Plant Visitors  ·  FROM: Operations  ·  RE: Press Floor Access",
    "before": "Over the past quarter, our bindery and offset press rooms installed faster paper feeders and automated cutting lines. Because heavy pallets move continuously between loading bays, wearing a high-visibility identification badge is ",
    "after": " for all visitors entering the printing floor. Temporary passes are issued at the lobby desk.",
    "highlight": "is",
    "clueKo": "be동사(is) 뒤 주격보어 → 형용사 자리",
    "clueEn": "Complement after \"is\" → Adjective",
    "obsCue": {
      "rule": "K1",
      "need": "adj"
    },
    "choices": [
      {
        "word": "mandatory",
        "feat": {
          "pos": "adj"
        },
        "ok": true
      },
      {
        "word": "mandate",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "mandatorily",
        "feat": {
          "pos": "adv"
        }
      },
      {
        "word": "mandating",
        "feat": {
          "pos": "verb"
        }
      }
    ],
    "noteKo": "be동사(is) 뒤 주격보어 자리이므로 형용사 mandatory(필수적인)가 필요합니다.",
    "noteEn": "After linking verb \"is\", the complement requires adjective \"mandatory\".",
    "vocab": [
      {
        "word": "mandatory",
        "pos": "adj.",
        "ko": "의무적인, 필수의",
        "phrase": "mandatory for all visitors"
      },
      {
        "word": "contractor",
        "pos": "n.",
        "ko": "계약업체, 도급업자",
        "phrase": "plant visitors and contractors"
      }
    ]
  },
  {
    "id": "t0-k1-04",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "FINANCE BRIEF",
    "meta": "TO: Accounting Staff  ·  FROM: Audit Lead  ·  RE: Quarterly Receipts",
    "before": "All branch offices must upload scanned hotel and airfare receipts to the expense portal by 6:00 P.M. today. Tomorrow morning, Ms. Park will ",
    "after": " every quarterly expense claim before releasing direct-deposit payments on Friday.",
    "highlight": "will",
    "clueKo": "조동사(will) 뒤 → 동사원형 자리",
    "clueEn": "After modal \"will\" → Base verb",
    "obsCue": {
      "rule": "K1",
      "need": "verb"
    },
    "choices": [
      {
        "word": "verify",
        "feat": {
          "pos": "verb"
        },
        "ok": true
      },
      {
        "word": "verification",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "verifiable",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "verifiably",
        "feat": {
          "pos": "adv"
        }
      }
    ],
    "noteKo": "조동사 will 뒤에는 본동사 원형 verify가 와야 합니다.",
    "noteEn": "Modal \"will\" must be followed by the base verb \"verify\".",
    "vocab": [
      {
        "word": "verify",
        "pos": "v.",
        "ko": "확인하다, 검증하다",
        "phrase": "verify expense claims"
      },
      {
        "word": "quarterly",
        "pos": "adj.",
        "ko": "분기별의",
        "phrase": "quarterly expense report"
      }
    ]
  },
  {
    "id": "t0-k1-05",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "PRODUCT LAUNCH",
    "meta": "TO: Print Buyers  ·  FROM: Ink Division  ·  RE: Eco-Pigment Series",
    "before": "Publishers switching to recycled paper often worry about dull photographs and uneven ink absorption. After two years of laboratory trials, our newest soy-based ink cartridge delivers ",
    "after": " color consistency across uncoated recycled stocks at no added cost.",
    "highlight": "color consistency",
    "clueKo": "명사구(color consistency) 앞 수식 → 형용사 자리",
    "clueEn": "Before noun phrase → Adjective",
    "obsCue": {
      "rule": "K1",
      "need": "adj"
    },
    "choices": [
      {
        "word": "exceptional",
        "feat": {
          "pos": "adj"
        },
        "ok": true
      },
      {
        "word": "exception",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "exceptionally",
        "feat": {
          "pos": "adv"
        }
      },
      {
        "word": "excepted",
        "feat": {
          "pos": "verb"
        }
      }
    ],
    "noteKo": "명사구 color consistency를 앞에서 수식하는 형용사 exceptional(뛰어난)이 정답입니다.",
    "noteEn": "An adjective (\"exceptional\") modifies the noun phrase \"color consistency\".",
    "vocab": [
      {
        "word": "exceptional",
        "pos": "adj.",
        "ko": "뛰어난, 예외적인",
        "phrase": "exceptional color consistency"
      },
      {
        "word": "consistency",
        "pos": "n.",
        "ko": "일관성, 균일성",
        "phrase": "maintain quality consistency"
      }
    ]
  },
  {
    "id": "t0-k1-06",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "HR ONBOARDING",
    "meta": "TO: New Editors  ·  FROM: IT Desk  ·  RE: Workstation Setup",
    "before": "Your new laptop comes pre-loaded with our style-guide plug-in and cloud archive client. If you encounter any login trouble while configuring the VPN by ",
    "after": ", please dial extension 4100 so a technician can walk you through the steps.",
    "highlight": "by",
    "clueKo": "\"혼자서/스스로\" → by + 재귀대명사(yourself)",
    "clueEn": "\"Alone / on your own\" → \"by yourself\"",
    "obsCue": {
      "rule": "K1",
      "need": "reflexive"
    },
    "choices": [
      {
        "word": "yourself",
        "feat": {
          "pos": "reflexive"
        },
        "ok": true
      },
      {
        "word": "you",
        "feat": {
          "pos": "obj"
        }
      },
      {
        "word": "your",
        "feat": {
          "pos": "poss"
        }
      },
      {
        "word": "yours",
        "feat": {
          "pos": "poss-pron"
        }
      }
    ],
    "noteKo": "주어(you)와 전치사 by의 목적어가 동일하며 \"혼자 힘으로\"라는 관용 표현이므로 재귀대명사 yourself가 정답입니다.",
    "noteEn": "\"By yourself\" is a fixed reflexive idiom meaning without assistance.",
    "vocab": [
      {
        "word": "encounter",
        "pos": "v.",
        "ko": "(문제 등에) 직면하다, 마주치다",
        "phrase": "encounter login trouble"
      },
      {
        "word": "configure",
        "pos": "v.",
        "ko": "(시스템을) 설정하다",
        "phrase": "configure the VPN"
      }
    ]
  },
  {
    "id": "t0-k1-07",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "SALES NOTICE",
    "meta": "TO: Retail Accounts  ·  FROM: Order Desk  ·  RE: Holiday Catalogs",
    "before": "Holiday gift-book orders are already running twenty percent ahead of last year’s pace. To ensure timely shelf stocking before November 20, please send ",
    "after": " purchase order to our regional office no later than next Wednesday.",
    "highlight": "purchase order",
    "clueKo": "명사구(purchase order) 앞 한정 → 소유격 대명사(your)",
    "clueEn": "Determiner before noun phrase → Possessive \"your\"",
    "obsCue": {
      "rule": "K1",
      "need": "poss"
    },
    "choices": [
      {
        "word": "your",
        "feat": {
          "pos": "poss"
        },
        "ok": true
      },
      {
        "word": "yours",
        "feat": {
          "pos": "poss-pron"
        }
      },
      {
        "word": "yourself",
        "feat": {
          "pos": "reflexive"
        }
      },
      {
        "word": "you",
        "feat": {
          "pos": "obj"
        }
      }
    ],
    "noteKo": "명사구 purchase order 앞에서 소유를 나타내는 소유격 your가 와야 합니다.",
    "noteEn": "Before noun phrase \"purchase order\", use possessive determiner \"your\".",
    "vocab": [
      {
        "word": "timely",
        "pos": "adj.",
        "ko": "적시의, 제때의",
        "phrase": "ensure timely stocking"
      },
      {
        "word": "pace",
        "pos": "n.",
        "ko": "속도, 페이스",
        "phrase": "ahead of last year’s pace"
      }
    ]
  },
  {
    "id": "t0-k1-08",
    "tier": 0,
    "rule": "K1",
    "part": "part6",
    "dept": "OFFICE MEMO",
    "meta": "TO: Copy Desk  ·  FROM: Managing Editor  ·  RE: Proofing Checklist",
    "before": "Last month’s special issue received praise from subscribers for its crisp layout and accurate footnotes. ",
    "after": ", the entire editorial desk completed final page checks two hours ahead of the midnight deadline.",
    "highlight": ", the entire editorial desk",
    "clueKo": "문장 맨 앞 콤마(,) 앞 → 문장 전체 수식 부사",
    "clueEn": "Sentence-initial modifier before comma → Adverb",
    "obsCue": {
      "rule": "K1",
      "need": "adv"
    },
    "choices": [
      {
        "word": "Remarkably",
        "feat": {
          "pos": "adv"
        },
        "ok": true
      },
      {
        "word": "Remarkable",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "Remark",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "Remarked",
        "feat": {
          "pos": "verb"
        }
      }
    ],
    "noteKo": "콤마(,) 앞에서 문장 전체를 수식하는 자리에는 부사 Remarkably(놀랍게도)가 와야 합니다.",
    "noteEn": "A sentence-initial modifier before a comma takes the adverb \"Remarkably\".",
    "vocab": [
      {
        "word": "remarkably",
        "pos": "adv.",
        "ko": "놀랍게도, 두드러지게",
        "phrase": "remarkably fast turnaround"
      },
      {
        "word": "praise",
        "pos": "n.",
        "ko": "칭찬, 호평",
        "phrase": "receive praise from subscribers"
      }
    ]
  },
  {
    "id": "t0-k2-01",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "TRAINING NOTICE",
    "meta": "TO: Branch Coordinators  ·  FROM: Learning & Dev  ·  RE: Spring Workshops",
    "before": "This spring we are offering hands-on sessions covering spreadsheet automation and quality assurance. Sessions are held in small groups so every attendee can practice. The updated schedule of regional workshops ",
    "after": " posted on the staff portal every Monday morning at 8:00 A.M.",
    "highlight": "The updated schedule ... every Monday morning",
    "clueKo": "핵심 주어 The updated schedule(단수) + every Monday(현재)",
    "clueEn": "Singular head noun \"schedule\" + habitual present",
    "obsCue": {
      "rule": "K2",
      "need": "sg-pres"
    },
    "choices": [
      {
        "word": "is",
        "feat": {
          "agr": "sg-pres"
        },
        "ok": true
      },
      {
        "word": "are",
        "feat": {
          "agr": "pl-pres"
        }
      },
      {
        "word": "were",
        "feat": {
          "agr": "pl-past"
        }
      },
      {
        "word": "being",
        "feat": {
          "agr": "nonfinite"
        }
      }
    ],
    "noteKo": "전치사구(of regional workshops)를 빼면 단수 주어 The updated schedule이고, 매주 반복(every Monday)이므로 is가 맞습니다.",
    "noteEn": "Singular head noun \"schedule\" with recurring \"every Monday\" takes \"is\".",
    "vocab": [
      {
        "word": "correspondence",
        "pos": "n.",
        "ko": "서신, 업무 연락",
        "phrase": "client correspondence"
      },
      {
        "word": "attendee",
        "pos": "n.",
        "ko": "참석자",
        "phrase": "every workshop attendee"
      }
    ]
  },
  {
    "id": "t0-k2-02",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "DISPATCH REPORT",
    "meta": "TO: Quality Control  ·  FROM: East Depot  ·  RE: Storm Damage Audit",
    "before": "Heavy rain flooded the exterior loading dock shortly after Truck #14 unloaded its afternoon run. To verify whether moisture reached any boxed textbooks, all damp parcels ",
    "after": " by the warehouse supervisor yesterday afternoon before leaving the bay.",
    "highlight": "by the warehouse supervisor yesterday afternoon",
    "clueKo": "복수 주어 + by 행위자 + yesterday → 과거 수동태",
    "clueEn": "Plural subject + \"by\" + \"yesterday\" → Past passive",
    "obsCue": {
      "rule": "K2",
      "need": "pl-past-pass"
    },
    "choices": [
      {
        "word": "were inspected",
        "feat": {
          "agr": "pl-past-pass"
        },
        "ok": true
      },
      {
        "word": "inspected",
        "feat": {
          "agr": "past-act"
        }
      },
      {
        "word": "have inspected",
        "feat": {
          "agr": "perf-act"
        }
      },
      {
        "word": "was inspected",
        "feat": {
          "agr": "sg-past-pass"
        }
      }
    ],
    "noteKo": "복수 주어 all damp parcels가 점검을 \"받은\" 수동(by ~)이고 과거 시점 yesterday이므로 were inspected가 정답입니다.",
    "noteEn": "Plural subject + \"by\" agent + \"yesterday\" requires past passive \"were inspected\".",
    "vocab": [
      {
        "word": "inspection",
        "pos": "n.",
        "ko": "점검, 검사",
        "phrase": "pass final inspection"
      },
      {
        "word": "moisture",
        "pos": "n.",
        "ko": "습기, 수분",
        "phrase": "protect boxes from moisture"
      }
    ]
  },
  {
    "id": "t0-k2-03",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "DESIGN UPDATE",
    "meta": "TO: Retail Partners  ·  FROM: Product Studio  ·  RE: Eco Packaging Line",
    "before": "Retailers across Europe and East Asia have asked for lighter cartons that cut shipping emissions without sacrificing durability. Since last October, our design studio ",
    "after": " four recycled-board packaging lines specifically for international export orders.",
    "highlight": "Since last October",
    "clueKo": "Since + 과거 시점 → 현재완료 능동태",
    "clueEn": "\"Since + past point\" → Present perfect active",
    "obsCue": {
      "rule": "K2",
      "need": "sg-perf-act"
    },
    "choices": [
      {
        "word": "has launched",
        "feat": {
          "agr": "sg-perf-act"
        },
        "ok": true
      },
      {
        "word": "launched",
        "feat": {
          "agr": "past-act"
        }
      },
      {
        "word": "will launch",
        "feat": {
          "agr": "fut-act"
        }
      },
      {
        "word": "launching",
        "feat": {
          "agr": "nonfinite"
        }
      }
    ],
    "noteKo": "Since last October는 과거부터 현재까지 이어지므로 단수 주어에 맞는 현재완료 has launched를 씁니다.",
    "noteEn": "\"Since last October\" pairs with present perfect \"has launched\".",
    "vocab": [
      {
        "word": "durability",
        "pos": "n.",
        "ko": "내구성",
        "phrase": "shelf durability"
      },
      {
        "word": "emission",
        "pos": "n.",
        "ko": "배출(가스)",
        "phrase": "lower shipping emissions"
      }
    ]
  },
  {
    "id": "t0-k2-04",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "PRESS POLICY",
    "meta": "TO: Pressroom Crew  ·  FROM: Shift Manager  ·  RE: Ink Tracking",
    "before": "Accurate daily ink logs help our procurement desk reorder cyan and black drums before stock runs low. Effective Monday, each press operator ",
    "after": " to record cartridge levels on the wall tablet before clocking out.",
    "highlight": "each press operator",
    "clueKo": "each + 단수명사 → 단수 동사 + 수동(요구받다)",
    "clueEn": "\"Each + singular noun\" → Singular passive",
    "obsCue": {
      "rule": "K2",
      "need": "sg-pres-pass"
    },
    "choices": [
      {
        "word": "is required",
        "feat": {
          "agr": "sg-pres-pass"
        },
        "ok": true
      },
      {
        "word": "are required",
        "feat": {
          "agr": "pl-pres-pass"
        }
      },
      {
        "word": "require",
        "feat": {
          "agr": "pl-pres-act"
        }
      },
      {
        "word": "requiring",
        "feat": {
          "agr": "nonfinite"
        }
      }
    ],
    "noteKo": "each + 단수명사는 항상 단수 취급하며 \"~하도록 요구받다\"이므로 is required가 정답입니다.",
    "noteEn": "\"Each\" always takes a singular verb; passive \"is required\" pairs with \"to record\".",
    "vocab": [
      {
        "word": "effective",
        "pos": "adj.",
        "ko": "(법·규정이) 발효되는, 시행되는",
        "phrase": "effective Monday"
      },
      {
        "word": "operator",
        "pos": "n.",
        "ko": "기사, 작업자",
        "phrase": "press operator"
      }
    ]
  },
  {
    "id": "t0-k2-05",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "BOARD MEMO",
    "meta": "TO: Division Heads  ·  FROM: Finance  ·  RE: Q4 Travel Budget",
    "before": "Airfare and hotel rates for overseas book fairs have climbed steadily since spring. To ensure regional teams have adequate funding, the board of directors ",
    "after": " the revised travel budget at next Tuesday’s meeting and announce final allocations by Friday.",
    "highlight": "next Tuesday’s meeting",
    "clueKo": "미래 시점(next Tuesday) + 목적어(budget) → 미래 능동",
    "clueEn": "Future marker + direct object → Future active",
    "obsCue": {
      "rule": "K2",
      "need": "fut-act"
    },
    "choices": [
      {
        "word": "will review",
        "feat": {
          "agr": "fut-act"
        },
        "ok": true
      },
      {
        "word": "will be reviewed",
        "feat": {
          "agr": "fut-pass"
        }
      },
      {
        "word": "reviewed",
        "feat": {
          "agr": "past-act"
        }
      },
      {
        "word": "reviewing",
        "feat": {
          "agr": "nonfinite"
        }
      }
    ],
    "noteKo": "미래 시점(next Tuesday)이며 뒤에 목적어(the revised travel budget)가 있으므로 능동 미래 will review가 정답입니다.",
    "noteEn": "Future marker with direct object \"the revised travel budget\" takes active \"will review\".",
    "vocab": [
      {
        "word": "adequate",
        "pos": "adj.",
        "ko": "충분한, 적절한",
        "phrase": "adequate funding"
      },
      {
        "word": "allocation",
        "pos": "n.",
        "ko": "배분, 할당량",
        "phrase": "final budget allocations"
      }
    ]
  },
  {
    "id": "t0-k2-06",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "INCIDENT LOG",
    "meta": "TO: IT Security  ·  FROM: Network Ops  ·  RE: Brief Outage Report",
    "before": "Our automated monitoring log shows that a sudden voltage drop triggered the backup battery switch in Server Room B. Fortunately, the minor outage ",
    "after": " at 3:14 A.M. when zero customer orders were being processed, so no transactions were lost.",
    "highlight": "at 3:14 A.M.",
    "clueKo": "자동사 occur(발생하다)는 수동태 불가! + 과거 시점",
    "clueEn": "Intransitive verb \"occur\" cannot be passive → Simple past",
    "obsCue": {
      "rule": "K2",
      "need": "intrans-past"
    },
    "choices": [
      {
        "word": "occurred",
        "feat": {
          "agr": "intrans-past"
        },
        "ok": true
      },
      {
        "word": "was occurred",
        "feat": {
          "agr": "bad-pass"
        }
      },
      {
        "word": "occurring",
        "feat": {
          "agr": "nonfinite"
        }
      },
      {
        "word": "has been occurred",
        "feat": {
          "agr": "bad-pass"
        }
      }
    ],
    "noteKo": "occur(발생하다)는 대표적인 완전자동사로 절대로 수동태(be occurred)로 쓰지 않습니다! 과거 시점(3:14 A.M.)이므로 occurred가 정답입니다.",
    "noteEn": "\"Occur\" is intransitive and can never be passive; use simple past \"occurred\".",
    "vocab": [
      {
        "word": "outage",
        "pos": "n.",
        "ko": "정전, 서비스 중단",
        "phrase": "a minor server outage"
      },
      {
        "word": "transaction",
        "pos": "n.",
        "ko": "거래, 처리 내역",
        "phrase": "no transactions were lost"
      }
    ]
  },
  {
    "id": "t0-k2-07",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "HR REMINDER",
    "meta": "TO: All Managers  ·  FROM: HR Office  ·  RE: Performance Appraisals",
    "before": "Annual staff reviews help employees set training goals and qualify for merit raises in January. Please remember that all signed appraisal packets must ",
    "after": " to the Human Resources desk before 5:00 P.M. on December 18.",
    "highlight": "must ... to the Human Resources desk",
    "clueKo": "조동사(must) + 목적어 없음(서류가 제출됨) → 조동사 수동태",
    "clueEn": "Modal \"must\" + passive subject (packets) → \"be submitted\"",
    "obsCue": {
      "rule": "K2",
      "need": "modal-pass"
    },
    "choices": [
      {
        "word": "be submitted",
        "feat": {
          "agr": "modal-pass"
        },
        "ok": true
      },
      {
        "word": "submit",
        "feat": {
          "agr": "base-act"
        }
      },
      {
        "word": "submitting",
        "feat": {
          "agr": "nonfinite"
        }
      },
      {
        "word": "submitted",
        "feat": {
          "agr": "past-act"
        }
      }
    ],
    "noteKo": "조동사 must 뒤이며 주어(appraisal packets)가 \"제출되는\" 대상(뒤에 목적어 없음)이므로 be submitted가 정답입니다.",
    "noteEn": "After modal \"must\", passive subject \"packets\" requires \"be submitted\".",
    "vocab": [
      {
        "word": "appraisal",
        "pos": "n.",
        "ko": "평가, 고과",
        "phrase": "performance appraisal"
      },
      {
        "word": "merit",
        "pos": "n.",
        "ko": "공로, 성과",
        "phrase": "qualify for merit raises"
      }
    ]
  },
  {
    "id": "t0-k2-08",
    "tier": 0,
    "rule": "K2",
    "part": "part6",
    "dept": "PRODUCT SPEC",
    "meta": "TO: Bookstore Buyers  ·  FROM: Catalog Team  ·  RE: Collector Box Set",
    "before": "Our twentieth-anniversary architecture box set was designed for university libraries and studio reference shelves. Each linen-bound slipcase ",
    "after": " of four illustrated volumes plus a folded foldout map of historic bridges.",
    "highlight": "Each linen-bound slipcase ... of",
    "clueKo": "자동사 consist of(~로 구성되다, 수동 불가) + 단수 주어",
    "clueEn": "Intransitive \"consist of\" (never passive) + singular subject",
    "obsCue": {
      "rule": "K2",
      "need": "sg-intrans"
    },
    "choices": [
      {
        "word": "consists",
        "feat": {
          "agr": "sg-intrans"
        },
        "ok": true
      },
      {
        "word": "is consisted",
        "feat": {
          "agr": "bad-pass"
        }
      },
      {
        "word": "consist",
        "feat": {
          "agr": "pl-pres-act"
        }
      },
      {
        "word": "consisting",
        "feat": {
          "agr": "nonfinite"
        }
      }
    ],
    "noteKo": "consist of(~로 구성되다)는 수동태가 불가능한 자동사 숙어이며 단수 주어(Each slipcase)이므로 consists가 정답입니다.",
    "noteEn": "\"Consist of\" is never passive; singular subject \"Each slipcase\" takes \"consists\".",
    "vocab": [
      {
        "word": "consist of",
        "pos": "phr.",
        "ko": "~로 구성되다 (수동 불가)",
        "phrase": "consists of four volumes"
      },
      {
        "word": "edition",
        "pos": "n.",
        "ko": "판본, 에디션",
        "phrase": "anniversary edition"
      }
    ]
  },
  {
    "id": "t0-k3-01",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "LOGISTICS MEMO",
    "meta": "TO: Regional Managers  ·  FROM: Fleet Dispatch  ·  RE: Weekly Delivery Summary",
    "before": "Strong coastal winds slowed highway traffic along Route 9 throughout Wednesday morning, forcing several freight companies to postpone drop-offs. ",
    "after": " the sudden rainstorm, all twelve of our courier vans reached their bookstore destinations ahead of schedule.",
    "highlight": "the sudden rainstorm,",
    "clueKo": "명사구(동사 없음) 앞 → 양보 전치사 Despite",
    "clueEn": "Before noun phrase → Preposition \"Despite\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-concessive"
    },
    "choices": [
      {
        "word": "Despite",
        "feat": {
          "cat": "prep-concessive"
        },
        "ok": true
      },
      {
        "word": "Although",
        "feat": {
          "cat": "conj-concessive"
        }
      },
      {
        "word": "Even though",
        "feat": {
          "cat": "conj-concessive"
        }
      },
      {
        "word": "Whereas",
        "feat": {
          "cat": "conj-contrast"
        }
      }
    ],
    "noteKo": "빈칸 뒤에 동사 없는 명사구(the sudden rainstorm)만 오므로 전치사 Despite가 정답입니다.",
    "noteEn": "\"The sudden rainstorm\" is a noun phrase, requiring preposition \"Despite\".",
    "vocab": [
      {
        "word": "postpone",
        "pos": "v.",
        "ko": "연기하다, 미루다",
        "phrase": "postpone morning drop-offs"
      },
      {
        "word": "ahead of schedule",
        "pos": "phr.",
        "ko": "예정보다 앞서",
        "phrase": "arrive ahead of schedule"
      }
    ]
  },
  {
    "id": "t0-k3-02",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "SERVICE NOTICE",
    "meta": "TO: Freight Clients  ·  FROM: Customer Care  ·  RE: Route Advisory #22",
    "before": "Customers awaiting deliveries in the southern valley may notice a slight update on their live tracking pages this morning. Our overnight freight truck was rerouted via the northern bridge ",
    "after": " the coastal highway was closed for emergency surface repairs.",
    "highlight": "the coastal highway was closed",
    "clueKo": "주어+동사 절 앞 → 이유 접속사 because",
    "clueEn": "Before full clause (S+V) → Conjunction \"because\"",
    "obsCue": {
      "rule": "K3",
      "need": "conj-cause"
    },
    "choices": [
      {
        "word": "because",
        "feat": {
          "cat": "conj-cause"
        },
        "ok": true
      },
      {
        "word": "because of",
        "feat": {
          "cat": "prep-cause"
        }
      },
      {
        "word": "due to",
        "feat": {
          "cat": "prep-cause"
        }
      },
      {
        "word": "owing to",
        "feat": {
          "cat": "prep-cause"
        }
      }
    ],
    "noteKo": "빈칸 뒤에 주어(the coastal highway) + 동사(was closed) 완전한 절이 오므로 접속사 because가 정답입니다.",
    "noteEn": "A full clause (\"the coastal highway was closed\") takes conjunction \"because\".",
    "vocab": [
      {
        "word": "reroute",
        "pos": "v.",
        "ko": "우회시키다, 경로 변경하다",
        "phrase": "rerouted via the bridge"
      },
      {
        "word": "advisory",
        "pos": "n.",
        "ko": "안내문, 주의보",
        "phrase": "route advisory"
      }
    ]
  },
  {
    "id": "t0-k3-03",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "FACILITIES MEMO",
    "meta": "TO: Building Tenants  ·  FROM: Property Office  ·  RE: Parking Garage Work",
    "before": "Contractors will begin sealing the concrete deck on Levels 2 and 3 next Monday at 7:00 A.M. To avoid fumes and heavy machinery, staff may park free in Lot B ",
    "after": " the main garage undergoes resurfacing. Normal badge entry resumes Friday.",
    "highlight": "the main garage undergoes",
    "clueKo": "주어+동사 절 동시 진행 → 접속사 while",
    "clueEn": "Before ongoing clause → Conjunction \"while\"",
    "obsCue": {
      "rule": "K3",
      "need": "conj-time"
    },
    "choices": [
      {
        "word": "while",
        "feat": {
          "cat": "conj-time"
        },
        "ok": true
      },
      {
        "word": "during",
        "feat": {
          "cat": "prep-time"
        }
      },
      {
        "word": "within",
        "feat": {
          "cat": "prep-range"
        }
      },
      {
        "word": "throughout",
        "feat": {
          "cat": "prep-time"
        }
      }
    ],
    "noteKo": "빈칸 뒤에 주어+동사 절(the main garage undergoes)이 이어지므로 접속사 while이 정답입니다.",
    "noteEn": "Use conjunction \"while\" before a clause (preposition \"during\" takes a noun phrase).",
    "vocab": [
      {
        "word": "undergo",
        "pos": "v.",
        "ko": "겪다, (보수·검사를) 받다",
        "phrase": "undergo resurfacing"
      },
      {
        "word": "resume",
        "pos": "v.",
        "ko": "재개하다",
        "phrase": "normal entry will resume"
      }
    ]
  },
  {
    "id": "t0-k3-04",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "SAFETY DRILL",
    "meta": "TO: All Floor Staff  ·  FROM: Building Security  ·  RE: Fire Alarm Test",
    "before": "Municipal safety inspectors will test our sprinkler pressure valves and hallway strobes tomorrow from 10:00 to 10:30 A.M. Visitors and delivery drivers must wait in the ground-floor lobby ",
    "after": " the thirty-minute fire alarm inspection so hallways remain completely clear.",
    "highlight": "the thirty-minute fire alarm inspection",
    "clueKo": "특정 기간·행사 명사구 앞 → 전치사 during",
    "clueEn": "Before event noun phrase → Preposition \"during\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-time"
    },
    "choices": [
      {
        "word": "during",
        "feat": {
          "cat": "prep-time"
        },
        "ok": true
      },
      {
        "word": "while",
        "feat": {
          "cat": "conj-time"
        }
      },
      {
        "word": "when",
        "feat": {
          "cat": "conj-time"
        }
      },
      {
        "word": "since",
        "feat": {
          "cat": "conj-cause"
        }
      }
    ],
    "noteKo": "행사 명사구(the thirty-minute fire alarm inspection) 앞에는 전치사 during을 씁니다.",
    "noteEn": "Before an event noun phrase, use preposition \"during\" (not \"while\").",
    "vocab": [
      {
        "word": "inspector",
        "pos": "n.",
        "ko": "검사관, 감독관",
        "phrase": "municipal safety inspectors"
      },
      {
        "word": "valve",
        "pos": "n.",
        "ko": "밸브",
        "phrase": "test sprinkler valves"
      }
    ]
  },
  {
    "id": "t0-k3-05",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "ACCOUNTING POLICY",
    "meta": "TO: Project Coordinators  ·  FROM: Treasury  ·  RE: Vendor Payment Approval",
    "before": "To prevent duplicate payouts and keep quarterly budgets on track, every contractor bill over $500 requires two levels of sign-off. Accounts Payable cannot issue payment ",
    "after": " the department director signs and dates the original voucher.",
    "highlight": "the department director signs",
    "clueKo": "부정 조건 절(\"~하지 않는 한\") → 접속사 unless",
    "clueEn": "Negative condition clause → Conjunction \"unless\"",
    "obsCue": {
      "rule": "K3",
      "need": "conj-cond-neg"
    },
    "choices": [
      {
        "word": "unless",
        "feat": {
          "cat": "conj-cond-neg"
        },
        "ok": true
      },
      {
        "word": "without",
        "feat": {
          "cat": "prep-neg"
        }
      },
      {
        "word": "except for",
        "feat": {
          "cat": "prep-excl"
        }
      },
      {
        "word": "besides",
        "feat": {
          "cat": "prep-add"
        }
      }
    ],
    "noteKo": "\"~하지 않는 한\"의 조건으로 뒤에 주어+동사 절을 이끄는 접속사 unless가 정답입니다. (without은 전치사)",
    "noteEn": "Conjunction \"unless\" introduces the conditional clause; \"without\" takes a noun phrase.",
    "vocab": [
      {
        "word": "duplicate",
        "pos": "adj.",
        "ko": "중복된, 이중의",
        "phrase": "prevent duplicate payouts"
      },
      {
        "word": "voucher",
        "pos": "n.",
        "ko": "지출 증빙서, 상품권",
        "phrase": "sign the original voucher"
      }
    ]
  },
  {
    "id": "t0-k3-06",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "CONTEST NOTICE",
    "meta": "TO: Freelance Writers  ·  FROM: Editorial Desk  ·  RE: Essay Deadline",
    "before": "We are accepting submissions for our annual Travel & Architecture Essay Prize through the online portal. All manuscripts must be uploaded ",
    "after": " Friday at 11:59 P.M. to be included in this year’s judging round.",
    "highlight": "must be uploaded ... Friday at 11:59 P.M.",
    "clueKo": "완료 기한(\"~까지 제출 완료\") → 전치사 by (until은 지속 동작)",
    "clueEn": "Completion deadline → Preposition \"by\" (vs. continuous \"until\")",
    "obsCue": {
      "rule": "K3",
      "need": "prep-by"
    },
    "choices": [
      {
        "word": "by",
        "feat": {
          "cat": "prep-by"
        },
        "ok": true
      },
      {
        "word": "until",
        "feat": {
          "cat": "prep-until"
        }
      },
      {
        "word": "since",
        "feat": {
          "cat": "prep-since"
        }
      },
      {
        "word": "within",
        "feat": {
          "cat": "prep-range"
        }
      }
    ],
    "noteKo": "업로드·제출처럼 특정 시점까지 \"완료\"되는 동작의 마감 기한에는 until이 아니라 by를 씁니다! (토익 단골 함정)",
    "noteEn": "Use \"by\" for a completion deadline (\"uploaded by Friday\"); \"until\" marks a continuous state.",
    "vocab": [
      {
        "word": "submission",
        "pos": "n.",
        "ko": "제출물, 응모작",
        "phrase": "accepting essay submissions"
      },
      {
        "word": "manuscript",
        "pos": "n.",
        "ko": "원고",
        "phrase": "upload manuscripts by Friday"
      }
    ]
  },
  {
    "id": "t0-k3-07",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "HR BENEFITS",
    "meta": "TO: New Staff  ·  FROM: People Ops  ·  RE: Wellness Perks",
    "before": "Alder Publishing invests in a healthy workplace for every full-time and part-time team member. ",
    "after": " comprehensive dental and vision coverage, all employees receive a free annual membership to the fitness center next door.",
    "highlight": "comprehensive dental and vision coverage,",
    "clueKo": "명사구 앞 \"~에 더하여/뿐만 아니라\" → 전치사구 In addition to",
    "clueEn": "Before noun phrase (\"besides\") → \"In addition to\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-add"
    },
    "choices": [
      {
        "word": "In addition to",
        "feat": {
          "cat": "prep-add"
        },
        "ok": true
      },
      {
        "word": "In addition",
        "feat": {
          "cat": "adv-add"
        }
      },
      {
        "word": "Moreover",
        "feat": {
          "cat": "adv-add"
        }
      },
      {
        "word": "Furthermore",
        "feat": {
          "cat": "adv-add"
        }
      }
    ],
    "noteKo": "뒤에 명사구(comprehensive dental and vision coverage)를 바로 목적어로 받으므로 전치사구 In addition to가 정답입니다. (In addition/Moreover는 부사)",
    "noteEn": "Before a noun phrase, use prepositional phrase \"In addition to\" (not adverbs \"Moreover\" or \"In addition\").",
    "vocab": [
      {
        "word": "comprehensive",
        "pos": "adj.",
        "ko": "포괄적인, 종합적인",
        "phrase": "comprehensive dental coverage"
      },
      {
        "word": "coverage",
        "pos": "n.",
        "ko": "(보험) 보장 범위, 보도",
        "phrase": "vision coverage"
      }
    ]
  },
  {
    "id": "t0-k3-08",
    "tier": 0,
    "rule": "K3",
    "part": "part6",
    "dept": "EVENT ADVISORY",
    "meta": "TO: Outdoor Fair Exhibitors  ·  FROM: Events Desk  ·  RE: Rain Plan",
    "before": "Our autumn book market is scheduled for the riverside plaza from 9:00 A.M. to 5:00 P.M. this Saturday. ",
    "after": " severe thunder or heavy rain, all exhibitor booths will relocate indoors to Exhibition Hall C.",
    "highlight": "severe thunder or heavy rain,",
    "clueKo": "명사구 앞 \"~의 경우에 대비하여\" → 전치사구 In case of",
    "clueEn": "Before noun phrase (\"in the event of\") → \"In case of\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-cond"
    },
    "choices": [
      {
        "word": "In case of",
        "feat": {
          "cat": "prep-cond"
        },
        "ok": true
      },
      {
        "word": "In case",
        "feat": {
          "cat": "conj-cond"
        }
      },
      {
        "word": "If",
        "feat": {
          "cat": "conj-cond"
        }
      },
      {
        "word": "Provided that",
        "feat": {
          "cat": "conj-cond"
        }
      }
    ],
    "noteKo": "빈칸 뒤에 동사 없는 명사구(severe thunder or heavy rain)가 오므로 전치사구 In case of가 정답입니다. (In case/If 뒤에는 절)",
    "noteEn": "Before a noun phrase, use \"In case of\" (conjunction \"In case\" or \"If\" requires a full clause).",
    "vocab": [
      {
        "word": "relocate",
        "pos": "v.",
        "ko": "이전하다, 옮기다",
        "phrase": "relocate booths indoors"
      },
      {
        "word": "exhibitor",
        "pos": "n.",
        "ko": "전시 참가업체",
        "phrase": "book fair exhibitors"
      }
    ]
  },
  {
    "id": "t0-k4-01",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "IT MAINTENANCE",
    "meta": "TO: Editorial Floor  ·  FROM: Tech Support  ·  RE: Second-Floor Printer",
    "before": "Technicians are replacing the worn fuser roller inside our primary second-floor laser printer this morning, so the device will remain offline until 3:00 P.M. ",
    "after": ", please route any urgent client contracts to the high-speed copier near the third-floor staircase.",
    "highlight": "remain offline until 3:00 P.M.",
    "clueKo": "원인(프린터 중단) → 결과 대안 안내 → Therefore",
    "clueEn": "Cause → Practical consequence → \"Therefore\"",
    "obsCue": {
      "rule": "K4",
      "need": "trans-result"
    },
    "choices": [
      {
        "word": "Therefore",
        "feat": {
          "mod": "trans-result"
        },
        "ok": true
      },
      {
        "word": "However",
        "feat": {
          "mod": "trans-contrast"
        }
      },
      {
        "word": "Otherwise",
        "feat": {
          "mod": "trans-alt"
        }
      },
      {
        "word": "Similarly",
        "feat": {
          "mod": "trans-sim"
        }
      }
    ],
    "noteKo": "앞 문장의 원인(프린터 중단)에 따른 자연스러운 대안을 연결하므로 Therefore(따라서)가 정답입니다.",
    "noteEn": "The second sentence states the action resulting from the outage → \"Therefore\".",
    "vocab": [
      {
        "word": "maintenance",
        "pos": "n.",
        "ko": "유지보수, 점검",
        "phrase": "offline for maintenance"
      },
      {
        "word": "urgent",
        "pos": "adj.",
        "ko": "긴급한",
        "phrase": "route urgent contracts"
      }
    ]
  },
  {
    "id": "t0-k4-02",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "PROCUREMENT EMAIL",
    "meta": "TO: Finance Team  ·  FROM: Buying Desk  ·  RE: Q2 Paper Pricing",
    "before": "Earlier this winter, industry analysts warned that pulp shortages would push book-paper prices up by nearly fifteen percent before April. We prepared our budget expecting costs to rise sharply. ",
    "after": ", our longtime mill supplier offered us a ten-percent loyalty discount for renewing early.",
    "highlight": "expecting costs to rise sharply.",
    "clueKo": "비용 상승 예상 ↔ 10% 할인 획득 → 역접 However",
    "clueEn": "Expected higher costs vs. 10% discount → \"However\"",
    "obsCue": {
      "rule": "K4",
      "need": "trans-contrast"
    },
    "choices": [
      {
        "word": "However",
        "feat": {
          "mod": "trans-contrast"
        },
        "ok": true
      },
      {
        "word": "Consequently",
        "feat": {
          "mod": "trans-result"
        }
      },
      {
        "word": "Furthermore",
        "feat": {
          "mod": "trans-add"
        }
      },
      {
        "word": "Accordingly",
        "feat": {
          "mod": "trans-result"
        }
      }
    ],
    "noteKo": "가격 상승을 예상했으나 반대로 할인을 받았으므로 역접 전환어 However가 정답입니다.",
    "noteEn": "A loyalty discount directly contrasts with expecting sharp price hikes → \"However\".",
    "vocab": [
      {
        "word": "shortage",
        "pos": "n.",
        "ko": "부족, 품귀",
        "phrase": "pulp shortages"
      },
      {
        "word": "renew",
        "pos": "v.",
        "ko": "갱신하다",
        "phrase": "renew an annual contract"
      }
    ]
  },
  {
    "id": "t0-k4-03",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "HR SEMINAR",
    "meta": "TO: Editorial Staff  ·  FROM: Human Resources  ·  RE: Copyright Workshop",
    "before": "Next Thursday afternoon, senior counsel Clara Cho will host a 90-minute briefing on photo licensing and fair-use documentation. Employees ",
    "after": " wish to join the seminar should reserve a seat on the intranet calendar before noon on Tuesday.",
    "highlight": "Employees",
    "clueKo": "사람 선행사(Employees) + 뒤 동사(wish) → 주격 who",
    "clueEn": "Person antecedent + verb \"wish\" → Subject \"who\"",
    "obsCue": {
      "rule": "K4",
      "need": "rel-person-subj"
    },
    "choices": [
      {
        "word": "who",
        "feat": {
          "mod": "rel-person-subj"
        },
        "ok": true
      },
      {
        "word": "which",
        "feat": {
          "mod": "rel-thing"
        }
      },
      {
        "word": "whose",
        "feat": {
          "mod": "rel-poss"
        }
      },
      {
        "word": "whom",
        "feat": {
          "mod": "rel-obj"
        }
      }
    ],
    "noteKo": "선행사가 사람(Employees)이고 뒤에 동사(wish)가 바로 오므로 주격 관계대명사 who가 정답입니다.",
    "noteEn": "Person antecedent followed directly by verb \"wish\" takes subject pronoun \"who\".",
    "vocab": [
      {
        "word": "refreshments",
        "pos": "n.",
        "ko": "다과, 음료",
        "phrase": "refreshments provided"
      },
      {
        "word": "attendance",
        "pos": "n.",
        "ko": "참석, 출석",
        "phrase": "everyone in attendance"
      }
    ]
  },
  {
    "id": "t0-k4-04",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "PRINT SPEC",
    "meta": "TO: Art Desk  ·  FROM: Bindery Lead  ·  RE: Spring Catalog Final Check",
    "before": "Our proofreaders corrected three typo errors on page 14 and updated the retail price table on the back cover. Please review the ",
    "after": " brochure one last time before uploading the PDF to the bindery server.",
    "highlight": "brochure",
    "clueKo": "수정 \"된\" 브로셔 → 수동 과거분사 revised",
    "clueEn": "Brochure that was revised → Past participle \"revised\"",
    "obsCue": {
      "rule": "K4",
      "need": "part-past"
    },
    "choices": [
      {
        "word": "revised",
        "feat": {
          "mod": "part-past"
        },
        "ok": true
      },
      {
        "word": "revising",
        "feat": {
          "mod": "part-pres"
        }
      },
      {
        "word": "revise",
        "feat": {
          "mod": "verb-base"
        }
      },
      {
        "word": "revision",
        "feat": {
          "mod": "noun"
        }
      }
    ],
    "noteKo": "브로셔는 \"수정된\" 대상이므로 수동 의미의 과거분사 revised가 명사를 꾸밉니다.",
    "noteEn": "The brochure receives the action of revising, so use past participle \"revised\".",
    "vocab": [
      {
        "word": "revise",
        "pos": "v.",
        "ko": "수정하다, 개정하다",
        "phrase": "review the revised brochure"
      },
      {
        "word": "brochure",
        "pos": "n.",
        "ko": "안내 책자, 브로슈어",
        "phrase": "spring catalog brochure"
      }
    ]
  },
  {
    "id": "t0-k4-05",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "PARTNER EMAIL",
    "meta": "TO: Bookstore Owners  ·  FROM: Distribution  ·  RE: Autumn Display Kit",
    "before": "To help independent stores showcase our new travel series, we are shipping free wooden countertop stands with every order of twenty or more titles. Our promotional kit includes both window posters ",
    "after": " full-color bookmarks printed on thick cotton cardstock.",
    "highlight": "both window posters",
    "clueKo": "상관접속사 both A and B (A와 B 둘 다)",
    "clueEn": "Correlative conjunction \"both A and B\"",
    "obsCue": {
      "rule": "K4",
      "need": "corr-and"
    },
    "choices": [
      {
        "word": "and",
        "feat": {
          "mod": "corr-and"
        },
        "ok": true
      },
      {
        "word": "or",
        "feat": {
          "mod": "corr-or"
        }
      },
      {
        "word": "nor",
        "feat": {
          "mod": "corr-nor"
        }
      },
      {
        "word": "but",
        "feat": {
          "mod": "corr-but"
        }
      }
    ],
    "noteKo": "앞의 both와 짝을 이루는 상관접속사 구문은 both A and B입니다. (either A or B / neither A nor B 구분 필수!)",
    "noteEn": "\"Both A and B\" is a fixed correlative pair (not \"both... or\").",
    "vocab": [
      {
        "word": "showcase",
        "pos": "v.",
        "ko": "선보이다, 진열하다",
        "phrase": "showcase our new series"
      },
      {
        "word": "promotional",
        "pos": "adj.",
        "ko": "판촉의, 홍보용의",
        "phrase": "promotional display kit"
      }
    ]
  },
  {
    "id": "t0-k4-06",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "CLIENT SURVEY",
    "meta": "TO: Support Team  ·  FROM: Customer Experience  ·  RE: Q1 Feedback",
    "before": "Last month we reduced live-chat hold times from six minutes to under ninety seconds. According to our latest reader survey, ninety-four percent of subscribers were ",
    "after": " with the speed and clarity of our customer service representatives.",
    "highlight": "subscribers were ... with",
    "clueKo": "사람 주어(구독자들)가 만족을 \"느낌\" → 과거분사 satisfied",
    "clueEn": "People feeling satisfaction → Past participle \"satisfied\"",
    "obsCue": {
      "rule": "K4",
      "need": "part-feeling"
    },
    "choices": [
      {
        "word": "satisfied",
        "feat": {
          "mod": "part-feeling"
        },
        "ok": true
      },
      {
        "word": "satisfying",
        "feat": {
          "mod": "part-cause"
        }
      },
      {
        "word": "satisfy",
        "feat": {
          "mod": "verb-base"
        }
      },
      {
        "word": "satisfaction",
        "feat": {
          "mod": "noun"
        }
      }
    ],
    "noteKo": "사람 주어(subscribers)가 만족감을 \"느끼는\" 수동 감정 분사이므로 be satisfied with가 정답입니다.",
    "noteEn": "People experiencing a feeling take the -ed participle: \"satisfied with\".",
    "vocab": [
      {
        "word": "clarity",
        "pos": "n.",
        "ko": "명확성, 명료함",
        "phrase": "speed and clarity"
      },
      {
        "word": "subscriber",
        "pos": "n.",
        "ko": "구독자",
        "phrase": "reader survey of subscribers"
      }
    ]
  },
  {
    "id": "t0-k4-07",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "OFFICE GUIDE",
    "meta": "TO: Visiting Authors  ·  FROM: Hospitality Desk  ·  RE: Press Tour",
    "before": "When you arrive at our headquarters on Friday morning, our receptionist will escort you past the historic bindery gallery. The third-floor reading lounge is the quiet space ",
    "after": " authors and editors meet to discuss cover layouts over coffee.",
    "highlight": "the quiet space",
    "clueKo": "장소 선행사 + 뒤 완전한 절(S+V) → 관계부사 where",
    "clueEn": "Place antecedent + complete clause → Relative adverb \"where\"",
    "obsCue": {
      "rule": "K4",
      "need": "rel-where"
    },
    "choices": [
      {
        "word": "where",
        "feat": {
          "mod": "rel-where"
        },
        "ok": true
      },
      {
        "word": "which",
        "feat": {
          "mod": "rel-thing"
        }
      },
      {
        "word": "who",
        "feat": {
          "mod": "rel-person-subj"
        }
      },
      {
        "word": "what",
        "feat": {
          "mod": "rel-what"
        }
      }
    ],
    "noteKo": "장소 선행사(the quiet space) 뒤에 완전한 절(authors and editors meet...)이 이어지므로 관계부사 where가 정답입니다.",
    "noteEn": "Place antecedent followed by a complete clause requires relative adverb \"where\".",
    "vocab": [
      {
        "word": "escort",
        "pos": "v.",
        "ko": "안내하다, 동행하다",
        "phrase": "escort visitors to the gallery"
      },
      {
        "word": "headquarters",
        "pos": "n.",
        "ko": "본사, 본부",
        "phrase": "arrive at our headquarters"
      }
    ]
  },
  {
    "id": "t0-k4-08",
    "tier": 0,
    "rule": "K4",
    "part": "part6",
    "dept": "TECH UPGRADE",
    "meta": "TO: All Staff  ·  FROM: IT Dept  ·  RE: Cloud Backup Migration",
    "before": "Over the weekend we migrated our manuscript archive from local tape drives to encrypted fiber-optic storage. Searching archived issues from the past decade is now ",
    "after": " faster than it was on the legacy server, cutting lookup times to two seconds.",
    "highlight": "faster than",
    "clueKo": "비교급(faster) 강조 부사 → much (very는 원급만 수식!)",
    "clueEn": "Intensifier for comparative \"faster\" → \"much\" (never \"very\")",
    "obsCue": {
      "rule": "K4",
      "need": "comp-much"
    },
    "choices": [
      {
        "word": "much",
        "feat": {
          "mod": "comp-much"
        },
        "ok": true
      },
      {
        "word": "very",
        "feat": {
          "mod": "pos-very"
        }
      },
      {
        "word": "so",
        "feat": {
          "mod": "pos-so"
        }
      },
      {
        "word": "too",
        "feat": {
          "mod": "pos-too"
        }
      }
    ],
    "noteKo": "비교급(faster) 앞에는 very를 절대 쓸 수 없고 much / even / far / a lot / still 중 하나를 씁니다! (토익 단골 함정)",
    "noteEn": "Never use \"very\" before a comparative (\"faster\"); use \"much\", \"even\", or \"far\".",
    "vocab": [
      {
        "word": "migrate",
        "pos": "v.",
        "ko": "(데이터·시스템을) 이전하다",
        "phrase": "migrate the archive to cloud"
      },
      {
        "word": "encrypted",
        "pos": "adj.",
        "ko": "암호화된",
        "phrase": "encrypted cloud storage"
      }
    ]
  },
  {
    "id": "t0-k5-01",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "VENDOR POLICY",
    "meta": "TO: External Print Vendors  ·  FROM: Compliance  ·  RE: Security Audit 2026",
    "before": "Protecting reader payment records and mailing addresses remains our highest priority. Effective July 1, every external contractor and print vendor must ",
    "after": " with our updated data-privacy guidelines before accessing shared file servers.",
    "highlight": "with our updated data-privacy guidelines",
    "clueKo": "전치사 with + 규정 → comply with (~을 준수하다)",
    "clueEn": "Fixed collocation: \"comply with\" guidelines",
    "obsCue": {
      "rule": "K5",
      "need": "comply-with"
    },
    "choices": [
      {
        "word": "comply",
        "feat": {
          "colloc": "comply-with"
        },
        "ok": true
      },
      {
        "word": "follow",
        "feat": {
          "colloc": "follow-obj"
        }
      },
      {
        "word": "obey",
        "feat": {
          "colloc": "obey-obj"
        }
      },
      {
        "word": "submit",
        "feat": {
          "colloc": "submit-to"
        }
      }
    ],
    "noteKo": "전치사 with와 결합해 \"규정을 준수하다\"를 이루는 연어는 comply with입니다. (follow/obey는 타동사)",
    "noteEn": "\"Comply\" pairs with \"with\"; \"follow\" and \"obey\" take direct objects without \"with\".",
    "vocab": [
      {
        "word": "comply with",
        "pos": "phr.",
        "ko": "~을 준수하다, 따르다",
        "phrase": "comply with privacy guidelines"
      },
      {
        "word": "priority",
        "pos": "n.",
        "ko": "우선순위",
        "phrase": "remain our highest priority"
      }
    ]
  },
  {
    "id": "t0-k5-02",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "TRAVEL POLICY",
    "meta": "TO: Field Sales & Editors  ·  FROM: Accounting  ·  RE: Book Fair Expenses",
    "before": "Several editors will represent Alder Publishing at the Busan Book Fair later this month. Please retain itemized receipts for train tickets and lodging. Within ten business days, the company will ",
    "after": " staff for all approved hotel and rail expenses by direct deposit.",
    "highlight": "for all approved hotel and rail expenses",
    "clueKo": "출장 경비를 사후 변제·환급하다 → reimburse A for B",
    "clueEn": "Repay business expenses → \"reimburse A for B\"",
    "obsCue": {
      "rule": "K5",
      "need": "reimburse"
    },
    "choices": [
      {
        "word": "reimburse",
        "feat": {
          "colloc": "reimburse"
        },
        "ok": true
      },
      {
        "word": "donate",
        "feat": {
          "colloc": "donate"
        }
      },
      {
        "word": "withdraw",
        "feat": {
          "colloc": "withdraw"
        }
      },
      {
        "word": "deposit",
        "feat": {
          "colloc": "deposit"
        }
      }
    ],
    "noteKo": "직원이 먼저 지출한 출장 경비를 돌려주는 토익 최빈출 동사는 reimburse (A for B)입니다.",
    "noteEn": "\"Reimburse [staff] for [expenses]\" is the standard workplace collocation.",
    "vocab": [
      {
        "word": "reimburse",
        "pos": "v.",
        "ko": "(경비를) 변제하다, 환급하다",
        "phrase": "reimburse staff for expenses"
      },
      {
        "word": "itemized",
        "pos": "adj.",
        "ko": "항목별로 상세히 적힌",
        "phrase": "retain itemized receipts"
      }
    ]
  },
  {
    "id": "t0-k5-03",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "CONFERENCE DESK",
    "meta": "TO: Registered Speakers  ·  FROM: Events Team  ·  RE: Draft Program",
    "before": "We have attached a preliminary room assignment chart so you can review your panel details. Please note that the workshop timetable is still ",
    "after": " and may change before Monday once international travel arrivals are confirmed.",
    "highlight": "preliminary ... may change before Monday",
    "clueKo": "예비의/변경될 수 있는 → \"잠정적인\" tentative",
    "clueEn": "\"Preliminary / may change\" → \"tentative\"",
    "obsCue": {
      "rule": "K5",
      "need": "tentative"
    },
    "choices": [
      {
        "word": "tentative",
        "feat": {
          "colloc": "tentative"
        },
        "ok": true
      },
      {
        "word": "permanent",
        "feat": {
          "colloc": "permanent"
        }
      },
      {
        "word": "vacant",
        "feat": {
          "colloc": "vacant"
        }
      },
      {
        "word": "abundant",
        "feat": {
          "colloc": "abundant"
        }
      }
    ],
    "noteKo": "preliminary와 may change before Monday 단서가 \"잠정적인\" 뜻의 tentative를 정확히 가리킵니다.",
    "noteEn": "Clues \"preliminary\" and \"may change\" point directly to \"tentative\".",
    "vocab": [
      {
        "word": "tentative",
        "pos": "adj.",
        "ko": "잠정적인, 임시의",
        "phrase": "a tentative timetable"
      },
      {
        "word": "preliminary",
        "pos": "adj.",
        "ko": "예비의, 사전의",
        "phrase": "preliminary room chart"
      }
    ]
  },
  {
    "id": "t0-k5-04",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "MEMBER OFFER",
    "meta": "TO: Library Subscribers  ·  FROM: Circulation  ·  RE: Digital Archive Bonus",
    "before": "Thank you for renewing your annual institutional print subscription with Alder Publishing. As a loyalty benefit, your library will receive full access to our searchable digital archive completely free of ",
    "after": " for the next twelve months.",
    "highlight": "free of",
    "clueKo": "무료로 → free of charge 관용구",
    "clueEn": "At no cost → \"free of charge\"",
    "obsCue": {
      "rule": "K5",
      "need": "free-of-charge"
    },
    "choices": [
      {
        "word": "charge",
        "feat": {
          "colloc": "free-of-charge"
        },
        "ok": true
      },
      {
        "word": "bill",
        "feat": {
          "colloc": "bill"
        }
      },
      {
        "word": "fare",
        "feat": {
          "colloc": "fare"
        }
      },
      {
        "word": "wage",
        "feat": {
          "colloc": "wage"
        }
      }
    ],
    "noteKo": "\"무료로\"를 뜻하는 토익 최빈출 고정 표현은 free of charge입니다.",
    "noteEn": "\"Free of charge\" is a fixed business idiom meaning at no cost.",
    "vocab": [
      {
        "word": "free of charge",
        "pos": "phr.",
        "ko": "무료로",
        "phrase": "digital access free of charge"
      },
      {
        "word": "institutional",
        "pos": "adj.",
        "ko": "기관의, 단체의",
        "phrase": "institutional subscription"
      }
    ]
  },
  {
    "id": "t0-k5-05",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "HOTEL DESK",
    "meta": "TO: Conference Guests  ·  FROM: Grand Harbor Hotel  ·  RE: Group Booking",
    "before": "We are delighted to host attendees of the Publishing Forum next month. Our newly expanded banquet hall can comfortably ",
    "after": " up to 450 seated dinner guests with full audiovisual staging and translation booths.",
    "highlight": "up to 450 seated dinner guests",
    "clueKo": "(장소가 인원을) 수용하다 → accommodate",
    "clueEn": "Hold or seat a number of guests → \"accommodate\"",
    "obsCue": {
      "rule": "K5",
      "need": "accommodate"
    },
    "choices": [
      {
        "word": "accommodate",
        "feat": {
          "colloc": "accommodate"
        },
        "ok": true
      },
      {
        "word": "accumulate",
        "feat": {
          "colloc": "accumulate"
        }
      },
      {
        "word": "accompany",
        "feat": {
          "colloc": "accompany"
        }
      },
      {
        "word": "accomplish",
        "feat": {
          "colloc": "accomplish"
        }
      }
    ],
    "noteKo": "장소가 특정 인원을 \"수용하다\" 또는 요청을 \"수용/맞추다\"는 토익 단골 동사 accommodate입니다.",
    "noteEn": "\"Accommodate up to 450 guests\" means having space to seat or host them.",
    "vocab": [
      {
        "word": "accommodate",
        "pos": "v.",
        "ko": "수용하다, (요구를) 맞추어 주다",
        "phrase": "accommodate up to 450 guests"
      },
      {
        "word": "banquet",
        "pos": "n.",
        "ko": "연회, 만찬",
        "phrase": "expanded banquet hall"
      }
    ]
  },
  {
    "id": "t0-k5-06",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "SUBSCRIPTION ALERT",
    "meta": "TO: Print Readers  ·  FROM: Member Services  ·  RE: Account Renewal",
    "before": "Our records show that your two-year magazine membership is scheduled to ",
    "after": " on May 31. Renew online before the end of the month to lock in your current rate and avoid missing the summer special issue.",
    "highlight": "on May 31. Renew online",
    "clueKo": "계약·구독·쿠폰이 \"만료되다\" → expire",
    "clueEn": "Come to the end of its valid period → \"expire\"",
    "obsCue": {
      "rule": "K5",
      "need": "expire"
    },
    "choices": [
      {
        "word": "expire",
        "feat": {
          "colloc": "expire"
        },
        "ok": true
      },
      {
        "word": "export",
        "feat": {
          "colloc": "export"
        }
      },
      {
        "word": "expand",
        "feat": {
          "colloc": "expand"
        }
      },
      {
        "word": "exceed",
        "feat": {
          "colloc": "exceed"
        }
      }
    ],
    "noteKo": "구독권·면허·쿠폰의 유효기간이 \"만료되다\"를 뜻하는 핵심 동사는 expire입니다.",
    "noteEn": "Memberships, leases, and coupons \"expire\" on a set end date.",
    "vocab": [
      {
        "word": "expire",
        "pos": "v.",
        "ko": "(기간이) 만료되다",
        "phrase": "membership expires on May 31"
      },
      {
        "word": "lock in",
        "pos": "phr.",
        "ko": "(가격·조건을) 고정하다, 확보하다",
        "phrase": "lock in your current rate"
      }
    ]
  },
  {
    "id": "t0-k5-07",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "CUSTOMER CARE",
    "meta": "TO: Online Shoppers  ·  FROM: Returns Desk  ·  RE: Damaged Order #9012",
    "before": "We sincerely apologize that your hardcover art book arrived with a bent spine. Once our warehouse scans your prepaid return label, we will issue a full ",
    "after": " to your original credit card within three business days.",
    "highlight": "issue a full ... to your original credit card",
    "clueKo": "전액 환불을 처리하다 → issue a full refund",
    "clueEn": "Return payment in full → \"issue a full refund\"",
    "obsCue": {
      "rule": "K5",
      "need": "refund"
    },
    "choices": [
      {
        "word": "refund",
        "feat": {
          "colloc": "refund"
        },
        "ok": true
      },
      {
        "word": "budget",
        "feat": {
          "colloc": "budget"
        }
      },
      {
        "word": "receipt",
        "feat": {
          "colloc": "receipt"
        }
      },
      {
        "word": "profit",
        "feat": {
          "colloc": "profit"
        }
      }
    ],
    "noteKo": "\"전액 환불을 해주다\"는 토익 고객서비스 지문 최빈출 표현 issue a full refund입니다.",
    "noteEn": "\"Issue a full refund to your credit card\" is a core customer-service collocation.",
    "vocab": [
      {
        "word": "refund",
        "pos": "n.",
        "ko": "환불(금)",
        "phrase": "issue a full refund"
      },
      {
        "word": "prepaid",
        "pos": "adj.",
        "ko": "선불의, 요금 지불 완료된",
        "phrase": "prepaid return label"
      }
    ]
  },
  {
    "id": "t0-k5-08",
    "tier": 0,
    "rule": "K5",
    "part": "part7",
    "dept": "IT SERVICE",
    "meta": "TO: All Branch Staff  ·  FROM: System Admin  ·  RE: Scheduled Downtime",
    "before": "Our cloud accounting server will undergo a security patch this Sunday between 1:00 and 3:00 A.M. We will ",
    "after": " all department heads by email as soon as normal invoicing services are restored.",
    "highlight": "all department heads by email",
    "clueKo": "사람에게 (~을) 알리다/통지하다 → notify A of/by",
    "clueEn": "Inform people formally → \"notify [person]\"",
    "obsCue": {
      "rule": "K5",
      "need": "notify"
    },
    "choices": [
      {
        "word": "notify",
        "feat": {
          "colloc": "notify"
        },
        "ok": true
      },
      {
        "word": "notice",
        "feat": {
          "colloc": "notice"
        }
      },
      {
        "word": "explain",
        "feat": {
          "colloc": "explain"
        }
      },
      {
        "word": "announce",
        "feat": {
          "colloc": "announce"
        }
      }
    ],
    "noteKo": "사람 목적어(all department heads)를 바로 취해 \"통지하다\"를 뜻하는 동사는 notify입니다. (announce/explain 뒤엔 사람 직접목적어 불가!)",
    "noteEn": "\"Notify [person]\" takes a person directly; \"announce\" and \"explain\" do not.",
    "vocab": [
      {
        "word": "notify",
        "pos": "v.",
        "ko": "알리다, 통지하다 (+ 사람)",
        "phrase": "notify department heads by email"
      },
      {
        "word": "restore",
        "pos": "v.",
        "ko": "복구하다, 되돌리다",
        "phrase": "services are restored"
      }
    ]
  },
  {
    "id": "t1-k1-01",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "AUDIT BRIEFING",
    "meta": "TO: Branch Controllers  ·  FROM: CFO Office  ·  RE: Q3 Reporting Standards",
    "before": "External auditors praised the accuracy of our domestic ledgers but noted inconsistent formatting across our three overseas subsidiaries. To prepare for year-end consolidation, the CFO emphasized the need for ",
    "after": " transparent reporting across all international offices.",
    "highlight": "transparent reporting",
    "clueKo": "전치사 for의 목적어는 reporting → 형용사(transparent) 수식 부사",
    "clueEn": "Noun is \"reporting\"; modify adjective \"transparent\" → Adverb",
    "obsCue": {
      "rule": "K1",
      "need": "adv"
    },
    "choices": [
      {
        "word": "consistently",
        "feat": {
          "pos": "adv"
        },
        "ok": true
      },
      {
        "word": "consistent",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "consistency",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "consist",
        "feat": {
          "pos": "verb"
        }
      }
    ],
    "noteKo": "전치사 for만 보고 명사(consistency)를 고르기 쉬운 함정! 뒤에 명사 reporting과 형용사 transparent가 있으므로 부사 consistently가 정답입니다.",
    "noteEn": "\"For\" already governs \"reporting\"; modify adjective \"transparent\" with adverb \"consistently\".",
    "vocab": [
      {
        "word": "subsidiary",
        "pos": "n.",
        "ko": "자회사",
        "phrase": "overseas subsidiaries"
      },
      {
        "word": "consolidation",
        "pos": "n.",
        "ko": "통합, 연결 결산",
        "phrase": "year-end consolidation"
      }
    ]
  },
  {
    "id": "t1-k1-02",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "SUPPLY CHAIN",
    "meta": "TO: Executive Board  ·  FROM: Print Procurement  ·  RE: Regional Edition Costs",
    "before": "Imported cotton-rag paper and specialty soy inks have risen nearly 28 percent due to tight freight capacity. Although readers loved our pocket travel guides, rising production costs made the smaller print run financially ",
    "after": " for regional distributors. We recommend bundling two guides into one volume.",
    "highlight": "made the smaller print run financially",
    "clueKo": "5형식 make + O + [형용사 보어] (부사 financially 수식)",
    "clueEn": "\"make + object + [adjective complement]\"",
    "obsCue": {
      "rule": "K1",
      "need": "adj"
    },
    "choices": [
      {
        "word": "unviable",
        "feat": {
          "pos": "adj"
        },
        "ok": true
      },
      {
        "word": "unviably",
        "feat": {
          "pos": "adv"
        }
      },
      {
        "word": "viability",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "viablely",
        "feat": {
          "pos": "nonword"
        }
      }
    ],
    "noteKo": "5형식 동사 make의 목적격보어 자리(부사 financially 수식)에는 형용사 unviable이 와야 합니다.",
    "noteEn": "\"Make + object + complement\" requires adjective \"unviable\" after \"financially\".",
    "vocab": [
      {
        "word": "unviable",
        "pos": "adj.",
        "ko": "실행 불가능한, 채산성 없는",
        "phrase": "financially unviable"
      },
      {
        "word": "procurement",
        "pos": "n.",
        "ko": "조달, 구매",
        "phrase": "print procurement"
      }
    ]
  },
  {
    "id": "t1-k1-03",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "LEGAL COMPLIANCE",
    "meta": "TO: Editorial & IT Staff  ·  FROM: General Counsel  ·  RE: Subscriber Privacy",
    "before": "Every employee with access to our circulation database signed a confidentiality agreement during onboarding. Subscriber lists are strictly proprietary company assets. Unauthorized ",
    "after": " of subscriber records to outside marketing firms will result in immediate termination.",
    "highlight": "Unauthorized ... of subscriber records",
    "clueKo": "형용사 뒤 + 전치사 of 앞 → 순수 명사 주어 자리",
    "clueEn": "Between adjective and \"of\" → Abstract noun",
    "obsCue": {
      "rule": "K1",
      "need": "noun"
    },
    "choices": [
      {
        "word": "disclosure",
        "feat": {
          "pos": "noun"
        },
        "ok": true
      },
      {
        "word": "disclose",
        "feat": {
          "pos": "verb"
        }
      },
      {
        "word": "disclosing",
        "feat": {
          "pos": "part"
        }
      },
      {
        "word": "disclosed",
        "feat": {
          "pos": "adj"
        }
      }
    ],
    "noteKo": "형용사 Unauthorized의 수식을 받고 전치사 of 앞에 위치하는 주어 자리이므로 명사 disclosure가 정답입니다.",
    "noteEn": "Between adjective \"Unauthorized\" and \"of\", use abstract noun \"disclosure\".",
    "vocab": [
      {
        "word": "proprietary",
        "pos": "adj.",
        "ko": "독점적인, 소유권이 있는",
        "phrase": "proprietary company assets"
      },
      {
        "word": "disclosure",
        "pos": "n.",
        "ko": "공개, 누설, 공시",
        "phrase": "unauthorized disclosure"
      }
    ]
  },
  {
    "id": "t1-k1-04",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "HR TRAINING",
    "meta": "TO: Department Staff  ·  FROM: Talent Team  ·  RE: Mentorship Cohort",
    "before": "Our autumn leadership fellowship pairs junior editors with veteran managing directors for six months of hands-on coaching. ",
    "after": " who complete all four workshops and submit a capstone project will earn priority consideration for senior roles.",
    "highlight": "who complete all four workshops",
    "clueKo": "\"~하는 사람들\" → those who (they who 불가!)",
    "clueEn": "\"People who...\" → \"Those who\" (never \"They who\")",
    "obsCue": {
      "rule": "K1",
      "need": "those-who"
    },
    "choices": [
      {
        "word": "Those",
        "feat": {
          "pos": "those-who"
        },
        "ok": true
      },
      {
        "word": "They",
        "feat": {
          "pos": "pron-they"
        }
      },
      {
        "word": "Them",
        "feat": {
          "pos": "pron-them"
        }
      },
      {
        "word": "Who",
        "feat": {
          "pos": "rel-who"
        }
      }
    ],
    "noteKo": "관계대명사 who의 수식을 받아 \"~하는 사람들\"을 나타낼 때는 They가 아니라 반드시 Those who를 씁니다! (토익 초빈출)",
    "noteEn": "Use \"Those who...\" for \"people who...\" — English never uses \"They who\".",
    "vocab": [
      {
        "word": "veteran",
        "pos": "adj.",
        "ko": "경험 많은, 베테랑의",
        "phrase": "veteran managing directors"
      },
      {
        "word": "consideration",
        "pos": "n.",
        "ko": "고려, 검토",
        "phrase": "priority consideration"
      }
    ]
  },
  {
    "id": "t1-k1-05",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "INVENTORY MEMO",
    "meta": "TO: Depot Supervisors  ·  FROM: Warehouse Ops  ·  RE: Barcode Scanners",
    "before": "We ordered forty handheld laser scanners to speed up pallet intake across our four distribution hubs. Because the eastern hub already received twenty units, the remaining scanners will be shipped to ",
    "after": " three regional depots before Monday morning.",
    "highlight": "the remaining scanners ... three regional depots",
    "clueKo": "전체 4곳 중 1곳 제외 \"나머지 전부(3곳)\" → the other + 복수명사",
    "clueEn": "Remaining specific depots → \"the other\" + plural noun",
    "obsCue": {
      "rule": "K1",
      "need": "the-other"
    },
    "choices": [
      {
        "word": "the other",
        "feat": {
          "pos": "the-other"
        },
        "ok": true
      },
      {
        "word": "another",
        "feat": {
          "pos": "another"
        }
      },
      {
        "word": "others",
        "feat": {
          "pos": "others"
        }
      },
      {
        "word": "each other",
        "feat": {
          "pos": "reciprocal"
        }
      }
    ],
    "noteKo": "4개 물류센터 중 1곳을 뺀 \"정해진 나머지 3곳\"이며 뒤에 명사(three regional depots)가 있으므로 the other가 정답입니다. (others는 대명사라 명사 수식 불가)",
    "noteEn": "Before a specific remaining noun phrase (\"three regional depots\"), use \"the other\".",
    "vocab": [
      {
        "word": "handheld",
        "pos": "adj.",
        "ko": "휴대용의, 손에 들고 쓰는",
        "phrase": "handheld laser scanners"
      },
      {
        "word": "remaining",
        "pos": "adj.",
        "ko": "남아 있는",
        "phrase": "the remaining units"
      }
    ]
  },
  {
    "id": "t1-k1-06",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "R&D REPORT",
    "meta": "TO: Product Leads  ·  FROM: Lab Testing  ·  RE: Humidity Trial Results",
    "before": "Paper warping during coastal summers has historically been our top cause of bookstore returns. In thirty-day chamber trials, our new matte-laminated cover performed ",
    "after": " better than the legacy stock, reducing curl by more than sixty percent.",
    "highlight": "better than",
    "clueKo": "비교급(better) 강조 부사 → substantially (상당히)",
    "clueEn": "Intensifies comparative \"better\" → Adverb \"substantially\"",
    "obsCue": {
      "rule": "K1",
      "need": "adv"
    },
    "choices": [
      {
        "word": "substantially",
        "feat": {
          "pos": "adv"
        },
        "ok": true
      },
      {
        "word": "substantial",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "substance",
        "feat": {
          "pos": "noun"
        }
      },
      {
        "word": "substantiate",
        "feat": {
          "pos": "verb"
        }
      }
    ],
    "noteKo": "비교급 better를 강조 수식하는 자리이므로 부사 substantially(상당히)가 정답입니다.",
    "noteEn": "Use adverb \"substantially\" to intensify comparative \"better\".",
    "vocab": [
      {
        "word": "substantially",
        "pos": "adv.",
        "ko": "상당히, 대폭",
        "phrase": "perform substantially better"
      },
      {
        "word": "legacy",
        "pos": "adj.",
        "ko": "기존의, 구형의",
        "phrase": "the legacy stock / system"
      }
    ]
  },
  {
    "id": "t1-k1-07",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "SALES RANKING",
    "meta": "TO: Marketing Team  ·  FROM: Analytics  ·  RE: Best-Selling Imprints",
    "before": "Thanks to strong word-of-mouth among architecture students and studio designers, Alder Monographs has become one of the fastest-growing ",
    "after": " in the university textbook market over the last three years.",
    "highlight": "one of the fastest-growing",
    "clueKo": "one of the + 최상급 + 복수명사! (단수명사 함정 주의)",
    "clueEn": "\"One of the + superlative + PLURAL noun\"",
    "obsCue": {
      "rule": "K1",
      "need": "pl-noun"
    },
    "choices": [
      {
        "word": "publishers",
        "feat": {
          "pos": "pl-noun"
        },
        "ok": true
      },
      {
        "word": "publisher",
        "feat": {
          "pos": "sg-noun"
        }
      },
      {
        "word": "publishing",
        "feat": {
          "pos": "gerund"
        }
      },
      {
        "word": "published",
        "feat": {
          "pos": "adj"
        }
      }
    ],
    "noteKo": "\"one of the + (최상급) + 복수명사(~들 중 하나)\" 구문이므로 반드시 복수명사 publishers가 와야 합니다!",
    "noteEn": "\"One of the [superlative]...\" always requires a plural noun (\"publishers\").",
    "vocab": [
      {
        "word": "imprint",
        "pos": "n.",
        "ko": "출판사 브랜드(임프린트)",
        "phrase": "best-selling imprints"
      },
      {
        "word": "monograph",
        "pos": "n.",
        "ko": "전문 연구서, 단행본",
        "phrase": "architecture monographs"
      }
    ]
  },
  {
    "id": "t1-k1-08",
    "tier": 1,
    "rule": "K1",
    "part": "part6",
    "dept": "IT POLICY",
    "meta": "TO: All Contractors  ·  FROM: Security Desk  ·  RE: Server Room Credentials",
    "before": "Because external consultants occasionally need to calibrate color servers on site, our operations desk has streamlined visitor clearance. Please remember that authorized ",
    "after": " to the main data vault is strictly logged by biometric badge.",
    "highlight": "authorized ... to the main data vault is",
    "clueKo": "불가산명사 access (+ to) + 단수 동사(is)",
    "clueEn": "Uncountable noun \"access\" (pairs with \"to\") + singular \"is\"",
    "obsCue": {
      "rule": "K1",
      "need": "uncount-noun"
    },
    "choices": [
      {
        "word": "access",
        "feat": {
          "pos": "uncount-noun"
        },
        "ok": true
      },
      {
        "word": "accessible",
        "feat": {
          "pos": "adj"
        }
      },
      {
        "word": "accesses",
        "feat": {
          "pos": "pl-verb"
        }
      },
      {
        "word": "accessing",
        "feat": {
          "pos": "gerund"
        }
      }
    ],
    "noteKo": "형용사 authorized의 수식을 받으며 전치사 to와 결합하는 불가산명사 access(접근 권한)가 정답입니다.",
    "noteEn": "\"Access to [a place/system]\" is an uncountable noun modified by \"authorized\".",
    "vocab": [
      {
        "word": "credentials",
        "pos": "n.",
        "ko": "자격 증명, 출입 인증 정보",
        "phrase": "server room credentials"
      },
      {
        "word": "clearance",
        "pos": "n.",
        "ko": "허가, 통관, 승인",
        "phrase": "visitor security clearance"
      }
    ]
  },
  {
    "id": "t1-k2-01",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "PRODUCTION LOG",
    "meta": "TO: Account Manager  ·  FROM: Night Bindery  ·  RE: Sovereign Hotel Brochure",
    "before": "The color plates for the Sovereign Hotel’s autumn brochure passed press-check at 6:15 P.M., and both folding machines are running smoothly. By the time the client arrives at 9:00 A.M. tomorrow, all 4,000 proofs ",
    "after": " and bound into presentation folders.",
    "highlight": "By the time the client arrives ... tomorrow",
    "clueKo": "By the time + 미래 시점 + 수동 주어 → 미래완료 수동태",
    "clueEn": "\"By the time\" future + passive subject → Future perfect passive",
    "obsCue": {
      "rule": "K2",
      "need": "fut-perf-pass"
    },
    "choices": [
      {
        "word": "will have been printed",
        "feat": {
          "agr": "fut-perf-pass"
        },
        "ok": true
      },
      {
        "word": "will have printed",
        "feat": {
          "agr": "fut-perf-act"
        }
      },
      {
        "word": "had been printed",
        "feat": {
          "agr": "past-perf-pass"
        }
      },
      {
        "word": "are printing",
        "feat": {
          "agr": "prog-act"
        }
      }
    ],
    "noteKo": "By the time + 미래 시점까지 완료될 수동 동작이므로 미래완료 수동태 will have been printed가 정답입니다.",
    "noteEn": "\"By the time\" + future deadline with passive \"proofs\" needs \"will have been printed\".",
    "vocab": [
      {
        "word": "bindery",
        "pos": "n.",
        "ko": "제본소",
        "phrase": "night bindery crew"
      },
      {
        "word": "proof",
        "pos": "n.",
        "ko": "교정쇄, 시험 인쇄본",
        "phrase": "presentation proofs"
      }
    ]
  },
  {
    "id": "t1-k2-02",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "IT OPERATIONS",
    "meta": "TO: Department Leads  ·  FROM: Helpdesk Analytics  ·  RE: Q1 Support Metrics",
    "before": "In January, our engineering group rolled out a self-service password portal across all six branch offices. Staff adoption exceeded eighty percent. As a result, the number of routine support tickets ",
    "after": " steadily since the automated helpdesk launched.",
    "highlight": "the number of ... since",
    "clueKo": "The number of (~의 수, 단수) + since(현재완료)",
    "clueEn": "\"The number of\" (singular) + \"since\" → Present perfect",
    "obsCue": {
      "rule": "K2",
      "need": "sg-perf-act"
    },
    "choices": [
      {
        "word": "has declined",
        "feat": {
          "agr": "sg-perf-act"
        },
        "ok": true
      },
      {
        "word": "have declined",
        "feat": {
          "agr": "pl-perf-act"
        }
      },
      {
        "word": "declined",
        "feat": {
          "agr": "past-act"
        }
      },
      {
        "word": "are declining",
        "feat": {
          "agr": "pl-prog"
        }
      }
    ],
    "noteKo": "\"The number of + 복수명사\"는 단수 취급(vs A number of는 복수)이며 since와 함께 현재완료 has declined를 씁니다.",
    "noteEn": "\"The number of\" is singular, and \"since\" requires present perfect \"has declined\".",
    "vocab": [
      {
        "word": "exceed",
        "pos": "v.",
        "ko": "초과하다, 넘다",
        "phrase": "exceed eighty percent"
      },
      {
        "word": "steadily",
        "pos": "adv.",
        "ko": "꾸준히, 착실하게",
        "phrase": "decline steadily"
      }
    ]
  },
  {
    "id": "t1-k2-03",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "BOARD MINUTES",
    "meta": "TO: Facility Supervisors  ·  FROM: Risk Committee  ·  RE: Winter Power Readiness",
    "before": "Last December’s ice storm disrupted municipal power lines for nine hours at our northern hub. To prevent similar bottlenecks this year, the risk committee recommends that every regional branch ",
    "after": " its backup diesel generator under full load before November 15.",
    "highlight": "recommends that every regional branch",
    "clueKo": "제안·요구 동사(recommends) + that절 → 당위 가정법 동사원형",
    "clueEn": "Mandative subjunctive after \"recommends that\" → Bare verb",
    "obsCue": {
      "rule": "K2",
      "need": "subjunctive-base"
    },
    "choices": [
      {
        "word": "test",
        "feat": {
          "agr": "subjunctive-base"
        },
        "ok": true
      },
      {
        "word": "tests",
        "feat": {
          "agr": "sg-pres-act"
        }
      },
      {
        "word": "tested",
        "feat": {
          "agr": "past-act"
        }
      },
      {
        "word": "testing",
        "feat": {
          "agr": "nonfinite"
        }
      }
    ],
    "noteKo": "recommend/suggest/insist/request + that절은 당위 가정법으로 주어 인칭과 무관하게 동사원형 test를 씁니다!",
    "noteEn": "After \"recommends that\", the mandative subjunctive takes bare infinitive \"test\".",
    "vocab": [
      {
        "word": "disrupt",
        "pos": "v.",
        "ko": "방해하다, 중단시키다",
        "phrase": "disrupt municipal power lines"
      },
      {
        "word": "bottleneck",
        "pos": "n.",
        "ko": "병목 현상, 정체",
        "phrase": "prevent similar bottlenecks"
      }
    ]
  },
  {
    "id": "t1-k2-04",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "HR POLICY",
    "meta": "TO: Event Staff  ·  FROM: Venue Coordinator  ·  RE: Banquet Room Shift",
    "before": "Because a plumbing repair closed Salon A late Thursday evening, the awards breakfast was moved to the rooftop conservatory. Unfortunately, neither the regional director nor the two coordinators ",
    "after": " notified of the room change until they arrived at the lobby.",
    "highlight": "neither the regional director nor the two coordinators",
    "clueKo": "Neither A nor B → 동사에 가까운 B(복수)에 수 일치",
    "clueEn": "\"Neither A nor B\" agrees with nearer subject B (plural)",
    "obsCue": {
      "rule": "K2",
      "need": "pl-past-pass"
    },
    "choices": [
      {
        "word": "were",
        "feat": {
          "agr": "pl-past-pass"
        },
        "ok": true
      },
      {
        "word": "was",
        "feat": {
          "agr": "sg-past-pass"
        }
      },
      {
        "word": "has been",
        "feat": {
          "agr": "sg-perf-pass"
        }
      },
      {
        "word": "is",
        "feat": {
          "agr": "sg-pres-pass"
        }
      }
    ],
    "noteKo": "Neither A nor B 구문은 동사에 가까운 B(the two coordinators, 복수)에 수를 맞추고 과거 시점이므로 were가 정답입니다.",
    "noteEn": "In \"Neither A nor B\", the verb agrees with B (\"the two coordinators\", plural) → \"were\".",
    "vocab": [
      {
        "word": "venue",
        "pos": "n.",
        "ko": "행사장, 개최지",
        "phrase": "venue coordinator"
      },
      {
        "word": "conservatory",
        "pos": "n.",
        "ko": "온실, 전망 홀",
        "phrase": "rooftop conservatory"
      }
    ]
  },
  {
    "id": "t1-k2-05",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "CLIENT SUPPORT",
    "meta": "TO: Corporate Accounts  ·  FROM: Billing Team  ·  RE: Annual Invoice Inquiry",
    "before": "Enclosed please find your consolidated statement covering all hardcover and digital orders placed during the first half of the fiscal year. ",
    "after": " you require an itemized breakdown by department code, please contact our accounting desk at extension 204.",
    "highlight": "you require an itemized breakdown ... please contact",
    "clueKo": "if 생략 조건절 도치! \"Should + 주어 + 동사원형\" (= If you should...)",
    "clueEn": "Inverted conditional without \"if\" → \"Should + S + base verb\"",
    "obsCue": {
      "rule": "K2",
      "need": "inv-should"
    },
    "choices": [
      {
        "word": "Should",
        "feat": {
          "agr": "inv-should"
        },
        "ok": true
      },
      {
        "word": "Could",
        "feat": {
          "agr": "modal-could"
        }
      },
      {
        "word": "Would",
        "feat": {
          "agr": "modal-would"
        }
      },
      {
        "word": "Have",
        "feat": {
          "agr": "aux-have"
        }
      }
    ],
    "noteKo": "토익 800+ 최빈출 도치 구문! \"If you should require ~\"에서 if를 생략하고 도치한 \"Should you require ~ (혹시 ~가 필요하시면)\"가 정답입니다.",
    "noteEn": "\"Should you require...\" is the formal inverted conditional for \"If you should require...\".",
    "vocab": [
      {
        "word": "breakdown",
        "pos": "n.",
        "ko": "세부 내역, 분석표",
        "phrase": "an itemized breakdown"
      },
      {
        "word": "fiscal year",
        "pos": "n.",
        "ko": "회계 연도",
        "phrase": "first half of the fiscal year"
      }
    ]
  },
  {
    "id": "t1-k2-06",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "EXECUTIVE MEMO",
    "meta": "TO: All Staff  ·  FROM: Archive Curator  ·  RE: Atrium Exhibition",
    "before": "For the past decade, our rare-map vault has been open only to visiting historians by appointment. Starting May 1, a curated collection of archival maps from three branch libraries ",
    "after": " on public display in the sunlit main atrium for six weeks.",
    "highlight": "a curated collection ... Starting May 1",
    "clueKo": "핵심 주어 a curated collection(단수) + 미래 시점(Starting May 1)",
    "clueEn": "Singular head noun \"collection\" + future date → \"will be\"",
    "obsCue": {
      "rule": "K2",
      "need": "fut-be"
    },
    "choices": [
      {
        "word": "will be",
        "feat": {
          "agr": "fut-be"
        },
        "ok": true
      },
      {
        "word": "have been",
        "feat": {
          "agr": "pl-perf"
        }
      },
      {
        "word": "are",
        "feat": {
          "agr": "pl-pres"
        }
      },
      {
        "word": "were",
        "feat": {
          "agr": "pl-past"
        }
      }
    ],
    "noteKo": "전치사구(of archival maps from three branch libraries)를 빼면 단수 주어 a curated collection이고 미래 시점이므로 will be가 정답입니다.",
    "noteEn": "Head noun \"collection\" is singular and \"Starting May 1\" calls for future \"will be\".",
    "vocab": [
      {
        "word": "curated",
        "pos": "adj.",
        "ko": "엄선된, 기획 전시된",
        "phrase": "a curated collection"
      },
      {
        "word": "on display",
        "pos": "phr.",
        "ko": "전시 중인",
        "phrase": "on public display"
      }
    ]
  },
  {
    "id": "t1-k2-07",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "HR AWARD",
    "meta": "TO: Design Dept  ·  FROM: Executive Office  ·  RE: Book Cover Prize",
    "before": "At last night’s National Design Gala, judges praised our minimalist typography and hand-stitched linen bindings. Senior art director Hana Seo ",
    "after": " the Best Monograph Design Award for her work on our architectural series.",
    "highlight": "the Best Monograph Design Award",
    "clueKo": "4형식 동사(award/offer/grant)의 수동태 → 뒤에 직접목적어(상)가 남아도 수동!",
    "clueEn": "Ditransitive passive (\"be awarded [prize]\") keeps direct object!",
    "obsCue": {
      "rule": "K2",
      "need": "sg-past-pass"
    },
    "choices": [
      {
        "word": "was awarded",
        "feat": {
          "agr": "sg-past-pass"
        },
        "ok": true
      },
      {
        "word": "awarded",
        "feat": {
          "agr": "past-act"
        }
      },
      {
        "word": "awarding",
        "feat": {
          "agr": "nonfinite"
        }
      },
      {
        "word": "has awarded",
        "feat": {
          "agr": "sg-perf-act"
        }
      }
    ],
    "noteKo": "4형식 동사(award/offer/grant/give)는 수동태가 되어도 뒤에 직접목적어(the Award)가 그대로 남습니다! 서하나 디렉터가 상을 \"수여받은\" 것이므로 was awarded가 정답입니다.",
    "noteEn": "Ditransitive verbs (\"award/grant/offer\") keep their direct object in the passive: \"was awarded the Award\".",
    "vocab": [
      {
        "word": "award",
        "pos": "v.",
        "ko": "(상·계약을) 수여하다",
        "phrase": "be awarded a design prize"
      },
      {
        "word": "minimalist",
        "pos": "adj.",
        "ko": "미니멀한, 간결한",
        "phrase": "minimalist typography"
      }
    ]
  },
  {
    "id": "t1-k2-08",
    "tier": 1,
    "rule": "K2",
    "part": "part6",
    "dept": "LOGISTICS AUDIT",
    "meta": "TO: Fleet Ops  ·  FROM: East Hub  ·  RE: Storm Delivery Timeline",
    "before": "By the time the coastal bridge reopened at 4:00 P.M. yesterday, our dispatchers ",
    "after": " all urgent hospital manuals onto inland express vans so not a single shipment missed its deadline.",
    "highlight": "By the time the coastal bridge reopened ... yesterday",
    "clueKo": "By the time + 과거 시점 → 대과거(과거완료 had + p.p.)",
    "clueEn": "\"By the time\" + past event → Past perfect \"had + p.p.\"",
    "obsCue": {
      "rule": "K2",
      "need": "past-perf-act"
    },
    "choices": [
      {
        "word": "had transferred",
        "feat": {
          "agr": "past-perf-act"
        },
        "ok": true
      },
      {
        "word": "will have transferred",
        "feat": {
          "agr": "fut-perf-act"
        }
      },
      {
        "word": "transfer",
        "feat": {
          "agr": "pl-pres-act"
        }
      },
      {
        "word": "are transferring",
        "feat": {
          "agr": "pl-prog"
        }
      }
    ],
    "noteKo": "과거 시점(어제 오후 4시에 다리가 다시 열렸을 때)보다 \"그 이전에 이미\" 옮겨 놓은 동작이므로 과거완료 had transferred가 정답입니다.",
    "noteEn": "An action completed prior to a past point (\"reopened yesterday\") takes past perfect \"had transferred\".",
    "vocab": [
      {
        "word": "dispatcher",
        "pos": "n.",
        "ko": "배차 담당자, 발송 관리자",
        "phrase": "fleet dispatchers"
      },
      {
        "word": "transfer",
        "pos": "v.",
        "ko": "옮기다, 이송하다, 전근하다",
        "phrase": "transfer manuals onto vans"
      }
    ]
  },
  {
    "id": "t1-k3-01",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "PRODUCTION CONTRACT",
    "meta": "TO: Art Direction  ·  FROM: Plate Room  ·  RE: Autumn Anthology Sign-Off",
    "before": "We have completed color-proof adjustments for all twelve photographic plates. Please review the spreads on the light table by 3:00 P.M. today. ",
    "after": " the final galley is approved by your lead editor, aluminum production plates will be etched immediately.",
    "highlight": "the final galley is approved by your lead editor,",
    "clueKo": "완전한 절(S+V) 앞 → 접속사 Once (~하자마자/일단)",
    "clueEn": "Before full clause → Conjunction \"Once\"",
    "obsCue": {
      "rule": "K3",
      "need": "conj-once"
    },
    "choices": [
      {
        "word": "Once",
        "feat": {
          "cat": "conj-once"
        },
        "ok": true
      },
      {
        "word": "Upon",
        "feat": {
          "cat": "prep-upon"
        }
      },
      {
        "word": "Following",
        "feat": {
          "cat": "prep-after"
        }
      },
      {
        "word": "Given",
        "feat": {
          "cat": "prep-given"
        }
      }
    ],
    "noteKo": "뒤에 주어+동사 절(the final galley is approved)이 오므로 접속사 Once가 정답입니다. Upon/Following은 전치사입니다.",
    "noteEn": "A full clause requires conjunction \"Once\" (not prepositions \"Upon\" or \"Following\").",
    "vocab": [
      {
        "word": "adjustment",
        "pos": "n.",
        "ko": "조정, 수정",
        "phrase": "color-proof adjustments"
      },
      {
        "word": "galley",
        "pos": "n.",
        "ko": "교정쇄(인쇄 전 확인본)",
        "phrase": "approve the final galley"
      }
    ]
  },
  {
    "id": "t1-k3-02",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "CUSTOMS ALERT",
    "meta": "TO: Export Desk  ·  FROM: Port Logistics  ·  RE: Container #908 Delay",
    "before": "Our freight forwarder notified us that our Singapore-bound container did not clear port inspection on Tuesday. Two export pallets were temporarily held at customs ",
    "after": " an incomplete commercial declaration form submitted by the previous broker.",
    "highlight": "an incomplete commercial declaration form",
    "clueKo": "submitted는 과거분사 수식 → 빈칸 뒤는 명사구! 이유 전치사 owing to",
    "clueEn": "Noun phrase (\"submitted\" is participle) → Preposition \"owing to\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-cause"
    },
    "choices": [
      {
        "word": "owing to",
        "feat": {
          "cat": "prep-cause"
        },
        "ok": true
      },
      {
        "word": "since",
        "feat": {
          "cat": "conj-cause"
        }
      },
      {
        "word": "now that",
        "feat": {
          "cat": "conj-cause"
        }
      },
      {
        "word": "inasmuch as",
        "feat": {
          "cat": "conj-cause"
        }
      }
    ],
    "noteKo": "submitted는 form을 꾸미는 과거분사이므로 빈칸 뒤 전체가 명사구입니다! 따라서 전치사구 owing to가 정답입니다.",
    "noteEn": "\"Submitted by...\" is a participle modifying \"form\", so the complement is a noun phrase → \"owing to\".",
    "vocab": [
      {
        "word": "owing to",
        "pos": "prep.",
        "ko": "~때문에 (= due to)",
        "phrase": "held at customs owing to"
      },
      {
        "word": "tariff",
        "pos": "n.",
        "ko": "관세, 요금표",
        "phrase": "harmonized tariff codes"
      }
    ]
  },
  {
    "id": "t1-k3-03",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "QUARTERLY REVIEW",
    "meta": "TO: Publishing Board  ·  FROM: Strategy Group  ·  RE: Channel Split",
    "before": "Our third-quarter circulation report shows a sharp divergence between home-market digital bundles and international print distribution. Domestic magazine subscriptions rose twelve percent, ",
    "after": " overseas print orders remained flat across almost every European wholesale partner.",
    "highlight": "overseas print orders remained flat",
    "clueKo": "두 완전한 절의 대조 → 접속사 whereas (~인 반면에)",
    "clueEn": "Contrasting two clauses → Conjunction \"whereas\"",
    "obsCue": {
      "rule": "K3",
      "need": "conj-contrast"
    },
    "choices": [
      {
        "word": "whereas",
        "feat": {
          "cat": "conj-contrast"
        },
        "ok": true
      },
      {
        "word": "unlike",
        "feat": {
          "cat": "prep-contrast"
        }
      },
      {
        "word": "instead of",
        "feat": {
          "cat": "prep-alt"
        }
      },
      {
        "word": "contrary to",
        "feat": {
          "cat": "prep-contrast"
        }
      }
    ],
    "noteKo": "뒤에 주어+동사 절(overseas print orders remained flat)이 대조되므로 접속사 whereas가 정답입니다.",
    "noteEn": "Contrast two clauses with conjunction \"whereas\" (not prepositions \"unlike\" or \"contrary to\").",
    "vocab": [
      {
        "word": "divergence",
        "pos": "n.",
        "ko": "차이, 분기, 격차",
        "phrase": "a sharp divergence"
      },
      {
        "word": "wholesale",
        "pos": "adj.",
        "ko": "도매의",
        "phrase": "European wholesale partner"
      }
    ]
  },
  {
    "id": "t1-k3-04",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "SECURITY BRIEF",
    "meta": "TO: New Hires  ·  FROM: InfoSec  ·  RE: Hardware Token Activation",
    "before": "Every editor working remotely will receive a hardware security key in tomorrow’s interoffice mail pouch. ",
    "after": " receiving your encrypted USB token, please reset your temporary six-digit PIN within twenty-four hours.",
    "highlight": "receiving your encrypted USB token,",
    "clueKo": "동명사구(receiving ~) 앞 → 전치사 Upon (~하자마자)",
    "clueEn": "Before gerund phrase → Preposition \"Upon\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-upon"
    },
    "choices": [
      {
        "word": "Upon",
        "feat": {
          "cat": "prep-upon"
        },
        "ok": true
      },
      {
        "word": "As soon as",
        "feat": {
          "cat": "conj-time"
        }
      },
      {
        "word": "Provided that",
        "feat": {
          "cat": "conj-cond"
        }
      },
      {
        "word": "Unless",
        "feat": {
          "cat": "conj-cond-neg"
        }
      }
    ],
    "noteKo": "빈칸 뒤에 동명사구(receiving ~)가 바로 오므로 \"Upon + -ing (~하자마자)\" 전치사 구문이 정답입니다.",
    "noteEn": "\"Upon + gerund\" (\"Upon receiving\") means immediately after; \"As soon as\" takes a clause.",
    "vocab": [
      {
        "word": "upon",
        "pos": "prep.",
        "ko": "~하자마자 (+ 명사/동명사)",
        "phrase": "upon receiving your token"
      },
      {
        "word": "interoffice",
        "pos": "adj.",
        "ko": "사내 부서 간의",
        "phrase": "interoffice mail pouch"
      }
    ]
  },
  {
    "id": "t1-k3-05",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "LEASE NOTICE",
    "meta": "TO: Studio Tenants  ·  FROM: Property Management  ·  RE: Renewal Option",
    "before": "Thank you for five smooth years in our Harborview loft space. Under Clause 9, your studio lease will renew automatically at the current monthly rate ",
    "after": " written confirmation is submitted to our office at least thirty days before expiration.",
    "highlight": "written confirmation is submitted",
    "clueKo": "조건 절(S+V) 앞 \"~한다는 조건으로\" → 접속사 provided that",
    "clueEn": "Before conditional clause → Conjunction \"provided that\"",
    "obsCue": {
      "rule": "K3",
      "need": "conj-cond"
    },
    "choices": [
      {
        "word": "provided that",
        "feat": {
          "cat": "conj-cond"
        },
        "ok": true
      },
      {
        "word": "in case of",
        "feat": {
          "cat": "prep-cond"
        }
      },
      {
        "word": "regardless of",
        "feat": {
          "cat": "prep-concessive"
        }
      },
      {
        "word": "prior to",
        "feat": {
          "cat": "prep-time"
        }
      }
    ],
    "noteKo": "\"~한다는 조건으로\" 뜻으로 완전한 절(written confirmation is submitted)을 이끄는 조건 접속사 provided that이 정답입니다.",
    "noteEn": "Conjunction \"provided that\" introduces a conditional clause; \"in case of\" takes a noun phrase.",
    "vocab": [
      {
        "word": "provided that",
        "pos": "conj.",
        "ko": "~한다는 조건으로 (= if)",
        "phrase": "provided that notice is given"
      },
      {
        "word": "expiration",
        "pos": "n.",
        "ko": "만료, 종료",
        "phrase": "30 days before expiration"
      }
    ]
  },
  {
    "id": "t1-k3-06",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "POLICY MEMO",
    "meta": "TO: All Authors  ·  FROM: Royalty Desk  ·  RE: Direct Deposit Setup",
    "before": "Our finance team has retired paper royalty checks in favor of faster international wire transfers. All contributors must verify their banking coordinates ",
    "after": " the June 15 quarterly payout so funds are not returned by clearing banks.",
    "highlight": "the June 15 quarterly payout",
    "clueKo": "명사구 앞 \"~이전에\" → 전치사구 prior to",
    "clueEn": "Before noun phrase (\"before\") → \"prior to\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-prior"
    },
    "choices": [
      {
        "word": "prior to",
        "feat": {
          "cat": "prep-prior"
        },
        "ok": true
      },
      {
        "word": "previously",
        "feat": {
          "cat": "adv-prev"
        }
      },
      {
        "word": "earlier",
        "feat": {
          "cat": "adv-prev"
        }
      },
      {
        "word": "already",
        "feat": {
          "cat": "adv-prev"
        }
      }
    ],
    "noteKo": "명사구(the June 15 quarterly payout) 앞에서 \"~이전에\"를 뜻하는 토익 최빈출 전치사구는 prior to입니다. (previously/earlier는 부사)",
    "noteEn": "Before a noun phrase, use preposition \"prior to\" (not adverbs \"previously\" or \"earlier\").",
    "vocab": [
      {
        "word": "prior to",
        "pos": "prep.",
        "ko": "~이전에 (= before)",
        "phrase": "prior to the quarterly payout"
      },
      {
        "word": "contributor",
        "pos": "n.",
        "ko": "기고가, 기여자",
        "phrase": "all book contributors"
      }
    ]
  },
  {
    "id": "t1-k3-07",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "HR EQUITY",
    "meta": "TO: Hiring Managers  ·  FROM: People Ops  ·  RE: Bonus Eligibility",
    "before": "Our annual profit-sharing pool rewards collective editorial excellence across every imprint. Every permanent staff member receives an equal share of the holiday bonus ",
    "after": " job title or length of tenure, provided they joined before October 1.",
    "highlight": "job title or length of tenure",
    "clueKo": "명사구 앞 \"~에 상관없이\" → 전치사구 regardless of",
    "clueEn": "Before noun phrase (\"irrespective of\") → \"regardless of\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-regardless"
    },
    "choices": [
      {
        "word": "regardless of",
        "feat": {
          "cat": "prep-regardless"
        },
        "ok": true
      },
      {
        "word": "even though",
        "feat": {
          "cat": "conj-concessive"
        }
      },
      {
        "word": "no matter how",
        "feat": {
          "cat": "conj-concessive"
        }
      },
      {
        "word": "whereas",
        "feat": {
          "cat": "conj-contrast"
        }
      }
    ],
    "noteKo": "명사구(job title or length of tenure) 앞에서 \"~에 관계없이\"를 뜻하는 전치사구 regardless of가 정답입니다.",
    "noteEn": "Before a noun phrase, use \"regardless of\" (not conjunctions \"even though\" or \"whereas\").",
    "vocab": [
      {
        "word": "regardless of",
        "pos": "prep.",
        "ko": "~에 상관없이",
        "phrase": "regardless of job title"
      },
      {
        "word": "tenure",
        "pos": "n.",
        "ko": "재직 기간, 임기",
        "phrase": "length of tenure"
      }
    ]
  },
  {
    "id": "t1-k3-08",
    "tier": 1,
    "rule": "K3",
    "part": "part6",
    "dept": "CLIENT DESK",
    "meta": "TO: Wholesale Partners  ·  FROM: Accounts Desk  ·  RE: Bulk Order Inquiries",
    "before": "We have updated our regional freight schedule for the upcoming academic semester. Please direct any questions ",
    "after": " volume discounts or custom pallet labeling to your assigned account representative.",
    "highlight": "questions ... volume discounts",
    "clueKo": "명사구 앞 \"~에 관하여\" → 전치사 regarding (= concerning)",
    "clueEn": "Before noun phrase (\"about\") → Preposition \"regarding\"",
    "obsCue": {
      "rule": "K3",
      "need": "prep-regarding"
    },
    "choices": [
      {
        "word": "regarding",
        "feat": {
          "cat": "prep-regarding"
        },
        "ok": true
      },
      {
        "word": "regarded",
        "feat": {
          "cat": "part-past"
        }
      },
      {
        "word": "regardless",
        "feat": {
          "cat": "adv-neg"
        }
      },
      {
        "word": "regards",
        "feat": {
          "cat": "noun-regards"
        }
      }
    ],
    "noteKo": "\"~에 관한 질문\"을 뜻할 때 명사구 앞에서 전치사 역할을 하는 regarding(= concerning)이 정답입니다!",
    "noteEn": "\"Questions regarding [topic]\" uses the preposition \"regarding\" (= about).",
    "vocab": [
      {
        "word": "regarding",
        "pos": "prep.",
        "ko": "~에 관하여 (= concerning)",
        "phrase": "inquiries regarding discounts"
      },
      {
        "word": "bulk",
        "pos": "n.",
        "ko": "대량, 대다수",
        "phrase": "bulk order discounts"
      }
    ]
  },
  {
    "id": "t1-k4-01",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "HR RECRUITMENT",
    "meta": "TO: Hiring Panel  ·  FROM: Talent Desk  ·  RE: Illustrator Screening",
    "before": "We received over ninety applications for the two editorial illustrator openings posted last month. Each candidate uploaded a resume along with six book-cover samples. Applicants ",
    "after": " portfolios pass this week’s blind screening will be invited to a paid studio workshop.",
    "highlight": "Applicants ... portfolios pass",
    "clueKo": "선행사 + 무관사 명사(portfolios) 소유 관계 → whose",
    "clueEn": "Possession linking \"Applicants\" and \"portfolios\" → \"whose\"",
    "obsCue": {
      "rule": "K4",
      "need": "rel-poss"
    },
    "choices": [
      {
        "word": "whose",
        "feat": {
          "mod": "rel-poss"
        },
        "ok": true
      },
      {
        "word": "who",
        "feat": {
          "mod": "rel-person-subj"
        }
      },
      {
        "word": "which",
        "feat": {
          "mod": "rel-thing"
        }
      },
      {
        "word": "whom",
        "feat": {
          "mod": "rel-obj"
        }
      }
    ],
    "noteKo": "지원자들의 포트폴리오(소유 관계)이며 뒤에 관사 없는 명사 portfolios가 오므로 소유격 관계대명사 whose가 정답입니다.",
    "noteEn": "Possessive relative \"whose\" links \"Applicants\" to the noun \"portfolios\".",
    "vocab": [
      {
        "word": "opening",
        "pos": "n.",
        "ko": "공석, 채용 자리",
        "phrase": "illustrator openings"
      },
      {
        "word": "screening",
        "pos": "n.",
        "ko": "심사, 선별",
        "phrase": "blind portfolio screening"
      }
    ]
  },
  {
    "id": "t1-k4-02",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "ENGINEERING BRIEF",
    "meta": "TO: Pressroom Leads  ·  FROM: R&D Lab  ·  RE: Optical Alignment Trial",
    "before": "Setting color registration manually across four-cylinder offset presses normally consumes twenty-five minutes. Over the past month, engineers ",
    "after": " the new optical press calibration tool reported thirty percent faster setup times.",
    "highlight": "the new optical press calibration tool reported",
    "clueKo": "본동사(reported) 존재 + 뒤 목적어(tool) → 능동 현재분사 testing",
    "clueEn": "Main verb \"reported\" + direct object → Present participle",
    "obsCue": {
      "rule": "K4",
      "need": "part-pres"
    },
    "choices": [
      {
        "word": "testing",
        "feat": {
          "mod": "part-pres"
        },
        "ok": true
      },
      {
        "word": "tested",
        "feat": {
          "mod": "part-past"
        }
      },
      {
        "word": "test",
        "feat": {
          "mod": "verb-base"
        }
      },
      {
        "word": "testable",
        "feat": {
          "mod": "adj"
        }
      }
    ],
    "noteKo": "본동사 reported가 뒤에 있고 빈칸 바로 뒤에 목적어(tool)가 있으므로 능동 현재분사 testing이 정답입니다.",
    "noteEn": "With main verb \"reported\" and direct object \"tool\", use active participle \"testing\".",
    "vocab": [
      {
        "word": "calibration",
        "pos": "n.",
        "ko": "보정, 눈금 조정",
        "phrase": "optical calibration tool"
      },
      {
        "word": "consume",
        "pos": "v.",
        "ko": "소비하다, 소요하다",
        "phrase": "consume twenty-five minutes"
      }
    ]
  },
  {
    "id": "t1-k4-03",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "BUILDING SECURITY",
    "meta": "TO: All Employees  ·  FROM: Facilities Security  ·  RE: Badge Renewal",
    "before": "Old magnetic keycards are being retired next Monday morning. Please sign and return your updated badge renewal form to Reception by Friday at 4:00 P.M. ",
    "after": ", your current access badge will be automatically deactivated over the weekend.",
    "highlight": "by Friday at 4:00 P.M.",
    "clueKo": "기한 불이행 시 불이익 연결 → Otherwise (그렇지 않으면)",
    "clueEn": "Consequence of missing deadline → \"Otherwise\"",
    "obsCue": {
      "rule": "K4",
      "need": "trans-alt"
    },
    "choices": [
      {
        "word": "Otherwise",
        "feat": {
          "mod": "trans-alt"
        },
        "ok": true
      },
      {
        "word": "Meanwhile",
        "feat": {
          "mod": "trans-sim"
        }
      },
      {
        "word": "Likewise",
        "feat": {
          "mod": "trans-add"
        }
      },
      {
        "word": "Nevertheless",
        "feat": {
          "mod": "trans-contrast"
        }
      }
    ],
    "noteKo": "앞 문장의 기한을 지키지 않을 때 생기는 불이익(출입증 정지)을 연결하므로 Otherwise가 정답입니다.",
    "noteEn": "\"Otherwise\" introduces the penalty of failing to submit the form in time.",
    "vocab": [
      {
        "word": "deactivate",
        "pos": "v.",
        "ko": "비활성화하다, 정지시키다",
        "phrase": "badge will be deactivated"
      },
      {
        "word": "otherwise",
        "pos": "adv.",
        "ko": "그렇지 않으면",
        "phrase": "return by Friday; otherwise..."
      }
    ]
  },
  {
    "id": "t1-k4-04",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "PRESS DISPATCH",
    "meta": "TO: Billing Clerks  ·  FROM: Accounts Payable  ·  RE: Daily Cutoff",
    "before": "Our automated bank batch closes promptly at five o’clock each weekday afternoon. All vendor invoices ",
    "after": " after 5:00 P.M. will be queued and processed on the next business day.",
    "highlight": "All vendor invoices ... after 5:00 P.M.",
    "clueKo": "본동사(will be queued) 별도 존재 + 목적어 없음(수동) → 과거분사 submitted",
    "clueEn": "Passive post-modifier (no direct object) → Past participle",
    "obsCue": {
      "rule": "K4",
      "need": "part-past"
    },
    "choices": [
      {
        "word": "submitted",
        "feat": {
          "mod": "part-past"
        },
        "ok": true
      },
      {
        "word": "submitting",
        "feat": {
          "mod": "part-pres"
        }
      },
      {
        "word": "submit",
        "feat": {
          "mod": "verb-base"
        }
      },
      {
        "word": "submission",
        "feat": {
          "mod": "noun"
        }
      }
    ],
    "noteKo": "이미 본동사 will be queued가 있고 청구서는 \"제출되는\" 수동 관계(뒤에 목적어 없음)이므로 과거분사 submitted가 정답입니다.",
    "noteEn": "Main verb is \"will be queued\"; passive post-modifier on \"invoices\" takes \"submitted\".",
    "vocab": [
      {
        "word": "cutoff",
        "pos": "n.",
        "ko": "마감 시간, 기준선",
        "phrase": "daily 5:00 P.M. cutoff"
      },
      {
        "word": "queue",
        "pos": "v.",
        "ko": "대기열에 넣다, 줄 세우다",
        "phrase": "queued for the next business day"
      }
    ]
  },
  {
    "id": "t1-k4-05",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "PRODUCTION BRIEF",
    "meta": "TO: Managing Editor  ·  FROM: Night Shift  ·  RE: Parallel Progress",
    "before": "Our bindery crew is calibrating the folding rollers upstairs for the 64-page photography supplement. ",
    "after": ", the art desk downstairs is finalizing the foil-stamped cover proofs for client sign-off.",
    "highlight": "is calibrating ... is finalizing",
    "clueKo": "동시에 진행되는 두 작업 연결 → Meanwhile (그동안/한편)",
    "clueEn": "Two simultaneous ongoing tasks → \"Meanwhile\"",
    "obsCue": {
      "rule": "K4",
      "need": "trans-sim"
    },
    "choices": [
      {
        "word": "Meanwhile",
        "feat": {
          "mod": "trans-sim"
        },
        "ok": true
      },
      {
        "word": "Consequently",
        "feat": {
          "mod": "trans-result"
        }
      },
      {
        "word": "Otherwise",
        "feat": {
          "mod": "trans-alt"
        }
      },
      {
        "word": "Instead",
        "feat": {
          "mod": "trans-contrast"
        }
      }
    ],
    "noteKo": "위층 제본팀과 아래층 디자인팀이 동시에 각자 작업 중이므로 Meanwhile(한편/그동안에)이 정확합니다.",
    "noteEn": "Two parallel ongoing tasks connect naturally with \"Meanwhile\".",
    "vocab": [
      {
        "word": "meanwhile",
        "pos": "adv.",
        "ko": "한편, 그동안에",
        "phrase": "meanwhile, the art desk is..."
      },
      {
        "word": "supplement",
        "pos": "n.",
        "ko": "별책 부록, 보충물",
        "phrase": "photography supplement"
      }
    ]
  },
  {
    "id": "t1-k4-06",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "EQUIPMENT SPEC",
    "meta": "TO: Branch Directors  ·  FROM: Facilities  ·  RE: New Conference Suites",
    "before": "All three renovated boardrooms on the sixth floor open for booking next Monday. ",
    "after": " with dual 4K projectors and acoustic wall panels, each suite supports hybrid international calls seamlessly.",
    "highlight": "with dual 4K projectors ... each suite",
    "clueKo": "주어(each suite)가 장비를 \"갖춘\" 수동 분사구문 → Equipped (with)",
    "clueEn": "Passive participle clause (\"Equipped with...\") modifying \"each suite\"",
    "obsCue": {
      "rule": "K4",
      "need": "part-equipped"
    },
    "choices": [
      {
        "word": "Equipped",
        "feat": {
          "mod": "part-equipped"
        },
        "ok": true
      },
      {
        "word": "Equipping",
        "feat": {
          "mod": "part-pres"
        }
      },
      {
        "word": "Equipment",
        "feat": {
          "mod": "noun"
        }
      },
      {
        "word": "Equip",
        "feat": {
          "mod": "verb-base"
        }
      }
    ],
    "noteKo": "주절 주어(each suite)가 장비를 \"갖춘 상태(be equipped with)\"이므로 과거분사 분사구문 Equipped with가 정답입니다!",
    "noteEn": "Reduced passive clause \"(Being) Equipped with...\" modifies subject \"each suite\".",
    "vocab": [
      {
        "word": "equipped with",
        "pos": "phr.",
        "ko": "~을 갖춘, 장착한",
        "phrase": "equipped with dual projectors"
      },
      {
        "word": "seamlessly",
        "pos": "adv.",
        "ko": "매끄럽게, 끊김 없이",
        "phrase": "supports calls seamlessly"
      }
    ]
  },
  {
    "id": "t1-k4-07",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "SALES REPORT",
    "meta": "TO: Executive Board  ·  FROM: E-Commerce  ·  RE: Mobile Checkout Launch",
    "before": "In March we introduced one-tap mobile checkout for returning readers, ",
    "after": " lifted smartphone conversion rates by nineteen percent within just three weeks.",
    "highlight": ", ... lifted smartphone conversion rates",
    "clueKo": "콤마(,) 뒤 앞 절 전체를 받는 계속적 용법 관계대명사 → which (that 불가!)",
    "clueEn": "Non-restrictive relative clause after comma → \"which\" (never \"that\")",
    "obsCue": {
      "rule": "K4",
      "need": "rel-which-cont"
    },
    "choices": [
      {
        "word": "which",
        "feat": {
          "mod": "rel-which-cont"
        },
        "ok": true
      },
      {
        "word": "that",
        "feat": {
          "mod": "rel-that"
        }
      },
      {
        "word": "what",
        "feat": {
          "mod": "rel-what"
        }
      },
      {
        "word": "who",
        "feat": {
          "mod": "rel-person-subj"
        }
      }
    ],
    "noteKo": "콤마(,) 뒤에서 앞 절 전체를 선행사로 받는 계속적 용법에는 that을 쓸 수 없고 반드시 which를 씁니다! (토익 단골)",
    "noteEn": "After a comma referring back to the whole clause, only \"which\" is grammatical (never \"that\").",
    "vocab": [
      {
        "word": "conversion rate",
        "pos": "n.",
        "ko": "구매 전환율",
        "phrase": "lift conversion rates by 19%"
      },
      {
        "word": "checkout",
        "pos": "n.",
        "ko": "결제 과정, 계산대",
        "phrase": "one-tap mobile checkout"
      }
    ]
  },
  {
    "id": "t1-k4-08",
    "tier": 1,
    "rule": "K4",
    "part": "part6",
    "dept": "CLIENT MEMO",
    "meta": "TO: Keynote Speakers  ·  FROM: Program Office  ·  RE: Revised Flight Option",
    "before": "Our travel agency initially reserved the 6:40 A.M. commuter flight for your departure to Osaka. Because that itinerary leaves little margin for airport security, we booked the 9:15 A.M. direct express ",
    "after": " so you can enjoy breakfast before heading to the terminal.",
    "highlight": "initially reserved ... booked the 9:15 A.M. direct express",
    "clueKo": "앞의 대안을 대체해 \"그 대신에\" → 문장 끝 부사 instead",
    "clueEn": "Replacing the earlier option at sentence end → Adverb \"instead\"",
    "obsCue": {
      "rule": "K4",
      "need": "trans-instead"
    },
    "choices": [
      {
        "word": "instead",
        "feat": {
          "mod": "trans-instead"
        },
        "ok": true
      },
      {
        "word": "instead of",
        "feat": {
          "mod": "prep-instead-of"
        }
      },
      {
        "word": "however",
        "feat": {
          "mod": "trans-contrast"
        }
      },
      {
        "word": "therefore",
        "feat": {
          "mod": "trans-result"
        }
      }
    ],
    "noteKo": "뒤에 목적어 명사 없이 단독으로 \"그 대신에\"를 나타내므로 전치사구 instead of가 아니라 부사 instead가 정답입니다.",
    "noteEn": "With no noun object following, use standalone adverb \"instead\" (not \"instead of\").",
    "vocab": [
      {
        "word": "itinerary",
        "pos": "n.",
        "ko": "여행 일정표",
        "phrase": "flight itinerary"
      },
      {
        "word": "margin",
        "pos": "n.",
        "ko": "여유, 여백, 마진",
        "phrase": "leave little margin for security"
      }
    ]
  },
  {
    "id": "t1-k5-01",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "FINANCE AUDIT",
    "meta": "TO: Vendor Billing  ·  FROM: Accounts Payable  ·  RE: Invoice #7731 Hold",
    "before": "We compared each line item on your bindery invoice against our signed purchase order. While paper quantities match, our senior accountant flagged a $420 ",
    "after": " between the quoted freight fee and the surcharge billed on the final invoice.",
    "highlight": "between the quoted freight fee and the surcharge billed",
    "clueKo": "두 금액/서류 사이의 \"불일치/차이\" → discrepancy",
    "clueEn": "Mismatch between two figures → \"discrepancy\"",
    "obsCue": {
      "rule": "K5",
      "need": "discrepancy"
    },
    "choices": [
      {
        "word": "discrepancy",
        "feat": {
          "colloc": "discrepancy"
        },
        "ok": true
      },
      {
        "word": "compliment",
        "feat": {
          "colloc": "compliment"
        }
      },
      {
        "word": "proximity",
        "feat": {
          "colloc": "proximity"
        }
      },
      {
        "word": "warranty",
        "feat": {
          "colloc": "warranty"
        }
      }
    ],
    "noteKo": "발주서와 청구서 사이의 금액 \"불일치/차이\"를 가리키는 토익 회계 핵심 명사는 discrepancy입니다.",
    "noteEn": "\"Discrepancy between A and B\" is the exact accounting term for a billing mismatch.",
    "vocab": [
      {
        "word": "discrepancy",
        "pos": "n.",
        "ko": "불일치, 차이",
        "phrase": "flag a $420 discrepancy"
      },
      {
        "word": "surcharge",
        "pos": "n.",
        "ko": "추가 요금, 할증료",
        "phrase": "surcharge billed on the invoice"
      }
    ]
  },
  {
    "id": "t1-k5-02",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "OPS STRATEGY",
    "meta": "TO: Warehouse Directors  ·  FROM: COO  ·  RE: Hub Consolidation",
    "before": "Operating three separate stockrooms has forced our fulfillment teams to split bookstore orders across multiple trucks. Consolidating inventory into a single automated central hub will ",
    "after": " order fulfillment and cut transit errors by nearly forty percent.",
    "highlight": "order fulfillment and cut transit errors",
    "clueKo": "업무·물류 절차를 \"간소화·효율화하다\" → streamline",
    "clueEn": "Make a workflow faster and simpler → \"streamline\"",
    "obsCue": {
      "rule": "K5",
      "need": "streamline"
    },
    "choices": [
      {
        "word": "streamline",
        "feat": {
          "colloc": "streamline"
        },
        "ok": true
      },
      {
        "word": "hesitate",
        "feat": {
          "colloc": "hesitate"
        }
      },
      {
        "word": "accumulate",
        "feat": {
          "colloc": "accumulate"
        }
      },
      {
        "word": "fluctuate",
        "feat": {
          "colloc": "fluctuate"
        }
      }
    ],
    "noteKo": "분산된 물류·업무 과정을 \"효율화·간소화하다\"를 뜻하는 토익 800+ 필수 동사는 streamline입니다.",
    "noteEn": "\"Streamline order fulfillment\" means simplifying and speeding up an operational process.",
    "vocab": [
      {
        "word": "streamline",
        "pos": "v.",
        "ko": "간소화하다, 효율화하다",
        "phrase": "streamline order fulfillment"
      },
      {
        "word": "fulfillment",
        "pos": "n.",
        "ko": "주문 이행, 배송 처리",
        "phrase": "order fulfillment"
      }
    ]
  },
  {
    "id": "t1-k5-03",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "REGULATORY NOTICE",
    "meta": "TO: Packaging Team  ·  FROM: Legal Affairs  ·  RE: Export Label Revision",
    "before": "Last month the Municipal Trade Bureau updated its recycling-symbol size and ink-toxicity disclosure requirements. To keep shipments moving cleanly through port inspections, all export carton labels were revised in ",
    "after": " with the new municipal safety standard.",
    "highlight": "in ... with the new municipal safety standard",
    "clueKo": "~에 따라/부합하여 → in accordance with 고정 표현",
    "clueEn": "Fixed regulatory idiom: \"in accordance with\"",
    "obsCue": {
      "rule": "K5",
      "need": "in-accordance-with"
    },
    "choices": [
      {
        "word": "accordance",
        "feat": {
          "colloc": "in-accordance-with"
        },
        "ok": true
      },
      {
        "word": "attendance",
        "feat": {
          "colloc": "attendance"
        }
      },
      {
        "word": "allowance",
        "feat": {
          "colloc": "allowance"
        }
      },
      {
        "word": "appearance",
        "feat": {
          "colloc": "appearance"
        }
      }
    ],
    "noteKo": "\"in accordance with + 규정/표준(~에 따라)\"은 토익 Part 6·7 단골 고정 표현입니다.",
    "noteEn": "\"In accordance with [a standard]\" is a classic regulatory collocation.",
    "vocab": [
      {
        "word": "in accordance with",
        "pos": "phr.",
        "ko": "~에 따라, ~에 부합하여",
        "phrase": "in accordance with standards"
      },
      {
        "word": "discard",
        "pos": "v.",
        "ko": "폐기하다, 버리다",
        "phrase": "discard leftover rolls"
      }
    ]
  },
  {
    "id": "t1-k5-04",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "POLICY FOOTER",
    "meta": "TO: Ticket Holders  ·  FROM: Festival Office  ·  RE: Author Signing Terms",
    "before": "We look forward to welcoming over two thousand readers to this weekend’s Literature Fair at Central Hall. Please note that all outdoor speaker times and signing-table locations are ",
    "after": " to change without prior notice in the event of inclement weather.",
    "highlight": "are ... to change without prior notice",
    "clueKo": "변경될 수 있는 / 승인 대상인 → be subject to (change/approval)",
    "clueEn": "Fixed idiom: \"subject to change without notice\"",
    "obsCue": {
      "rule": "K5",
      "need": "subject-to"
    },
    "choices": [
      {
        "word": "subject",
        "feat": {
          "colloc": "subject-to"
        },
        "ok": true
      },
      {
        "word": "object",
        "feat": {
          "colloc": "object"
        }
      },
      {
        "word": "direct",
        "feat": {
          "colloc": "direct"
        }
      },
      {
        "word": "project",
        "feat": {
          "colloc": "project"
        }
      }
    ],
    "noteKo": "\"be subject to change / approval (변경될 수 있다 / 승인을 요한다)\"는 토익 공지문 최빈출 표현입니다!",
    "noteEn": "\"Subject to change without notice\" is one of the highest-frequency TOEIC notice idioms.",
    "vocab": [
      {
        "word": "subject to",
        "pos": "phr.",
        "ko": "~의 대상인, ~될 수 있는",
        "phrase": "subject to change / approval"
      },
      {
        "word": "inclement",
        "pos": "adj.",
        "ko": "(날씨가) 궂은, 악천후의",
        "phrase": "in the event of inclement weather"
      }
    ]
  },
  {
    "id": "t1-k5-05",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "GALLERY SIGN",
    "meta": "TO: Archive Visitors  ·  FROM: Rare Books Wing  ·  RE: Reading Room Rules",
    "before": "Many of the nineteenth-century botanical folios in our reading room contain delicate hand-tinted inks that fade under camera flashes. Guests are kindly asked to ",
    "after": " from taking flash photographs or bringing beverages into the archival wing.",
    "highlight": "asked to ... from taking flash photographs",
    "clueKo": "~을 삼가다/자제하다 → refrain from -ing",
    "clueEn": "Fixed collocation: \"refrain from -ing\"",
    "obsCue": {
      "rule": "K5",
      "need": "refrain-from"
    },
    "choices": [
      {
        "word": "refrain",
        "feat": {
          "colloc": "refrain-from"
        },
        "ok": true
      },
      {
        "word": "retain",
        "feat": {
          "colloc": "retain"
        }
      },
      {
        "word": "obtain",
        "feat": {
          "colloc": "obtain"
        }
      },
      {
        "word": "sustain",
        "feat": {
          "colloc": "sustain"
        }
      }
    ],
    "noteKo": "전치사 from + -ing와 결합해 \"~을 삼가다/자제하다\"를 뜻하는 토익 공지문 단골 동사는 refrain from입니다! (retain 보유하다와 혼동 주의)",
    "noteEn": "\"Refrain from -ing\" means politely avoiding an action (don’t confuse with \"retain\").",
    "vocab": [
      {
        "word": "refrain from",
        "pos": "phr.",
        "ko": "~을 삼가다, 자제하다",
        "phrase": "refrain from flash photography"
      },
      {
        "word": "delicate",
        "pos": "adj.",
        "ko": "섬세한, 손상되기 쉬운",
        "phrase": "delicate hand-tinted inks"
      }
    ]
  },
  {
    "id": "t1-k5-06",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "SALES BREAKDOWN",
    "meta": "TO: Board Members  ·  FROM: Revenue Team  ·  RE: Annual Channel Share",
    "before": "Although print hardcovers remain our flagship prestige format, our digital audio and e-book catalog grew rapidly this year. Digital subscriptions now ",
    "after": " for nearly thirty-eight percent of total annual revenue across all regions.",
    "highlight": "for nearly thirty-eight percent of total annual revenue",
    "clueKo": "전체에서 특정 비율을 \"차지하다\" → account for (+ %)",
    "clueEn": "Make up a percentage share → \"account for\"",
    "obsCue": {
      "rule": "K5",
      "need": "account-for"
    },
    "choices": [
      {
        "word": "account",
        "feat": {
          "colloc": "account-for"
        },
        "ok": true
      },
      {
        "word": "amount",
        "feat": {
          "colloc": "amount-to"
        }
      },
      {
        "word": "apply",
        "feat": {
          "colloc": "apply-for"
        }
      },
      {
        "word": "allow",
        "feat": {
          "colloc": "allow-for"
        }
      }
    ],
    "noteKo": "전치사 for와 결합해 통계·매출에서 \"비율을 차지하다 / 원인을 설명하다\"를 뜻하는 핵심 동사구는 account for입니다! (amount는 to와 결합)",
    "noteEn": "\"Account for 38% of revenue\" means making up that share (\"amount\" pairs with \"to\").",
    "vocab": [
      {
        "word": "account for",
        "pos": "phr.",
        "ko": "(비율을) 차지하다, 설명하다",
        "phrase": "account for 38% of revenue"
      },
      {
        "word": "revenue",
        "pos": "n.",
        "ko": "매출, 수익",
        "phrase": "total annual revenue"
      }
    ]
  },
  {
    "id": "t1-k5-07",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "OFFICIAL LETTER",
    "meta": "TO: Literary Guild  ·  FROM: Deputy Director  ·  RE: Keynote Acceptance",
    "before": "Our chief editor is currently attending the Frankfurt Book Fair and asked me to convey our warm gratitude in her absence. On ",
    "after": " of the entire Alder Publishing team, I am honored to accept this year’s Independent Press Award.",
    "highlight": "On ... of the entire Alder Publishing team",
    "clueKo": "~을 대표하여/대신하여 → on behalf of",
    "clueEn": "Representing a group → \"on behalf of\"",
    "obsCue": {
      "rule": "K5",
      "need": "on-behalf-of"
    },
    "choices": [
      {
        "word": "behalf",
        "feat": {
          "colloc": "on-behalf-of"
        },
        "ok": true
      },
      {
        "word": "basis",
        "feat": {
          "colloc": "basis"
        }
      },
      {
        "word": "benefit",
        "feat": {
          "colloc": "benefit"
        }
      },
      {
        "word": "behest",
        "feat": {
          "colloc": "behest"
        }
      }
    ],
    "noteKo": "\"~을 대표하여/대신하여\"를 뜻하는 비즈니스 서신 필수 관용구는 on behalf of입니다.",
    "noteEn": "\"On behalf of [the team]\" is the standard formal phrase for speaking as a representative.",
    "vocab": [
      {
        "word": "on behalf of",
        "pos": "phr.",
        "ko": "~을 대표하여, 대신하여",
        "phrase": "on behalf of the entire team"
      },
      {
        "word": "convey",
        "pos": "v.",
        "ko": "(감정·메시지를) 전달하다",
        "phrase": "convey our warm gratitude"
      }
    ]
  },
  {
    "id": "t1-k5-08",
    "tier": 1,
    "rule": "K5",
    "part": "part7",
    "dept": "HR RECRUITMENT",
    "meta": "TO: Senior Applicants  ·  FROM: Compensation Desk  ·  RE: Offer Package",
    "before": "Alder Publishing is recruiting a Lead Production Engineer to oversee our four automated printing lines. We offer comprehensive health benefits and a competitive salary ",
    "after": " with the candidate’s industry experience and technical certifications.",
    "highlight": "a competitive salary ... with the candidate’s industry experience",
    "clueKo": "경력·역량에 \"상응하는/비례하는\" → commensurate with",
    "clueEn": "Proportional to experience → \"commensurate with\"",
    "obsCue": {
      "rule": "K5",
      "need": "commensurate-with"
    },
    "choices": [
      {
        "word": "commensurate",
        "feat": {
          "colloc": "commensurate-with"
        },
        "ok": true
      },
      {
        "word": "compatible",
        "feat": {
          "colloc": "compatible"
        }
      },
      {
        "word": "complimentary",
        "feat": {
          "colloc": "complimentary"
        }
      },
      {
        "word": "consecutive",
        "feat": {
          "colloc": "consecutive"
        }
      }
    ],
    "noteKo": "채용 공고에서 \"경력에 상응하는 급여(salary commensurate with experience)\"는 토익 850+ 단골 핵심 연어입니다!",
    "noteEn": "\"Salary commensurate with experience\" is a signature TOEIC job-posting collocation.",
    "vocab": [
      {
        "word": "commensurate",
        "pos": "adj.",
        "ko": "(경력 등에) 상응하는 (+ with)",
        "phrase": "salary commensurate with experience"
      },
      {
        "word": "oversee",
        "pos": "v.",
        "ko": "감독하다, 총괄하다",
        "phrase": "oversee four printing lines"
      }
    ]
  },
  {
    "id": "v-k1-01",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · REAL ESTATE",
    "meta": "TO: Visitors  ·  FROM: Front Desk  ·  RE: Showroom Parking",
    "before": "Our renovated architectural bookshop opens this Saturday morning on Maple Avenue. For guests arriving by car, a three-story municipal parking deck sits directly ",
    "after": " to our east courtyard entrance, with free validation for purchases over $25.",
    "highlight": "directly ... to our east courtyard entrance",
    "clueKo": "to와 함께 \"~에 인접한/바로 옆의\" → adjacent (to)",
    "clueEn": "Right next to (\"... to our entrance\") → \"adjacent\"",
    "obsCue": {
      "rule": "K1",
      "need": "adjacent"
    },
    "choices": [
      {
        "word": "adjacent",
        "feat": {
          "pos": "adjacent"
        },
        "ok": true
      },
      {
        "word": "remote",
        "feat": {
          "pos": "remote"
        }
      },
      {
        "word": "vacant",
        "feat": {
          "pos": "vacant"
        }
      },
      {
        "word": "reluctant",
        "feat": {
          "pos": "reluctant"
        }
      }
    ],
    "noteKo": "전치사 to와 결합해 \"~에 인접한, 바로 옆의\"를 뜻하는 토익 최빈출 형용사는 adjacent to입니다.",
    "noteEn": "\"Adjacent to [a location]\" is a classic TOEIC spatial collocation meaning right next to.",
    "vocab": [
      {
        "word": "adjacent",
        "pos": "adj.",
        "ko": "인접한, 바로 옆의 (+ to)",
        "phrase": "adjacent to the entrance"
      },
      {
        "word": "validation",
        "pos": "n.",
        "ko": "(주차권) 인증, 확인",
        "phrase": "free parking validation"
      }
    ]
  },
  {
    "id": "v-k1-02",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · PRODUCT",
    "meta": "TO: Sales Team  ·  FROM: Merchandising  ·  RE: Modular Display Stands",
    "before": "Independent bookstores often have narrow aisles and changing window themes. Our new aluminum book display rack is remarkably ",
    "after": ", easily converting from a countertop easel into a four-tier floor stand in under two minutes without tools.",
    "highlight": "converting from a countertop easel into a four-tier floor stand",
    "clueKo": "다용도의, 다재다능한 → versatile",
    "clueEn": "Adaptable to many uses → \"versatile\"",
    "obsCue": {
      "rule": "K1",
      "need": "versatile"
    },
    "choices": [
      {
        "word": "versatile",
        "feat": {
          "pos": "versatile"
        },
        "ok": true
      },
      {
        "word": "fragile",
        "feat": {
          "pos": "fragile"
        }
      },
      {
        "word": "obsolete",
        "feat": {
          "pos": "obsolete"
        }
      },
      {
        "word": "rigid",
        "feat": {
          "pos": "rigid"
        }
      }
    ],
    "noteKo": "탁상용에서 스탠드형으로 자유롭게 변형되는 \"다용도의\" 제품은 versatile입니다.",
    "noteEn": "Converting easily between formats directly defines \"versatile\".",
    "vocab": [
      {
        "word": "versatile",
        "pos": "adj.",
        "ko": "다용도의, 다재다능한",
        "phrase": "a remarkably versatile stand"
      },
      {
        "word": "obsolete",
        "pos": "adj.",
        "ko": "구식의, 쓸모없어진",
        "phrase": "replace obsolete equipment"
      }
    ]
  },
  {
    "id": "v-k1-03",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · STRATEGY",
    "meta": "TO: Investors  ·  FROM: Corporate Dev  ·  RE: Audiobook Partnership",
    "before": "Subscriber demand for narrated business and history titles grew by 44 percent last year. Partnering with SonicLeaf Studios opens a highly ",
    "after": " revenue stream while requiring minimal upfront studio capital from our balance sheet.",
    "highlight": "revenue stream while requiring minimal upfront studio capital",
    "clueKo": "수익성이 높은, 돈이 되는 → lucrative",
    "clueEn": "Highly profitable revenue stream → \"lucrative\"",
    "obsCue": {
      "rule": "K1",
      "need": "lucrative"
    },
    "choices": [
      {
        "word": "lucrative",
        "feat": {
          "pos": "lucrative"
        },
        "ok": true
      },
      {
        "word": "negligible",
        "feat": {
          "pos": "negligible"
        }
      },
      {
        "word": "redundant",
        "feat": {
          "pos": "redundant"
        }
      },
      {
        "word": "tentative",
        "feat": {
          "pos": "tentative"
        }
      }
    ],
    "noteKo": "적은 초기 자본으로 높은 수익을 내는 \"수익성 높은\" 사업/시장은 lucrative입니다. (negligible은 미미한)",
    "noteEn": "High growth + low capital points to a \"lucrative\" (profitable) revenue stream.",
    "vocab": [
      {
        "word": "lucrative",
        "pos": "adj.",
        "ko": "수익성이 높은, 수지맞는",
        "phrase": "a lucrative revenue stream"
      },
      {
        "word": "negligible",
        "pos": "adj.",
        "ko": "무시해도 될 정도의, 미미한",
        "phrase": "negligible cost impact"
      }
    ]
  },
  {
    "id": "v-k1-04",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · COMPLIANCE",
    "meta": "TO: Print Suppliers  ·  FROM: Quality Office  ·  RE: Ink Safety Rules",
    "before": "Because our children’s picture books are exported to Europe and Japan, every pigment lot must pass heavy-metal lab checks. Our board has adopted ",
    "after": " quality standards that exceed both domestic and international safety thresholds.",
    "highlight": "quality standards that exceed both domestic and international safety thresholds",
    "clueKo": "규정·기준이 \"엄격한/까다로운\" → stringent",
    "clueEn": "Strict and rigorous standards → \"stringent\"",
    "obsCue": {
      "rule": "K1",
      "need": "stringent"
    },
    "choices": [
      {
        "word": "stringent",
        "feat": {
          "pos": "stringent"
        },
        "ok": true
      },
      {
        "word": "lenient",
        "feat": {
          "pos": "lenient"
        }
      },
      {
        "word": "complimentary",
        "feat": {
          "pos": "complimentary"
        }
      },
      {
        "word": "vacant",
        "feat": {
          "pos": "vacant"
        }
      }
    ],
    "noteKo": "안전 기준이나 규정이 \"엄격한/까다로운\"을 뜻하는 토익 800+ 핵심 형용사는 stringent입니다. (lenient는 관대한)",
    "noteEn": "\"Stringent quality standards\" means strict, rigorous rules (\"lenient\" is the opposite).",
    "vocab": [
      {
        "word": "stringent",
        "pos": "adj.",
        "ko": "(규정·기준이) 엄격한, 까다로운",
        "phrase": "adopt stringent safety standards"
      },
      {
        "word": "threshold",
        "pos": "n.",
        "ko": "기준치, 한계점",
        "phrase": "exceed safety thresholds"
      }
    ]
  },
  {
    "id": "v-k1-05",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · HOSPITALITY",
    "meta": "TO: VIP Subscribers  ·  FROM: Member Lounge  ·  RE: Book Launch Reception",
    "before": "Thank you for supporting Alder Publishing for over five consecutive years. Please show your gold membership pass at the lobby desk to receive a ",
    "after": " copy of our hardcover anniversary anthology plus two refreshment vouchers.",
    "highlight": "show your gold membership pass ... to receive a ... copy",
    "clueKo": "무료로 제공되는(증정의) → complimentary (complementary 보완적인과 구분!)",
    "clueEn": "Free of charge / courtesy gift → \"complimentary\"",
    "obsCue": {
      "rule": "K1",
      "need": "complimentary"
    },
    "choices": [
      {
        "word": "complimentary",
        "feat": {
          "pos": "complimentary"
        },
        "ok": true
      },
      {
        "word": "complementary",
        "feat": {
          "pos": "complementary"
        }
      },
      {
        "word": "compulsory",
        "feat": {
          "pos": "compulsory"
        }
      },
      {
        "word": "prohibitive",
        "feat": {
          "pos": "prohibitive"
        }
      }
    ],
    "noteKo": "complimentary(i)는 \"무료의/증정의\", complementary(e)는 \"상호 보완적인\"! 토익 어휘 최빈출 혼동 쌍입니다.",
    "noteEn": "\"Complimentary\" (with an \"i\") means free/courtesy; \"complementary\" (with an \"e\") means matching/completing.",
    "vocab": [
      {
        "word": "complimentary",
        "pos": "adj.",
        "ko": "무료의, 증정의",
        "phrase": "a complimentary copy / breakfast"
      },
      {
        "word": "complementary",
        "pos": "adj.",
        "ko": "상호 보완적인",
        "phrase": "complementary skill sets"
      }
    ]
  },
  {
    "id": "v-k1-06",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · BUDGET",
    "meta": "TO: Operations Team  ·  FROM: Finance  ·  RE: Air-Freight Quote",
    "before": "Shipping ten tons of hardcover encyclopedias by charter plane would shave two weeks off delivery time. Unfortunately, the $95,000 air-freight quote is ",
    "after": " for our mid-year margin, so we will keep using ocean containers instead.",
    "highlight": "the $95,000 air-freight quote is ... for our mid-year margin",
    "clueKo": "가격이 엄두도 못 낼 정도로 \"터무니없이 비싼\" → prohibitive",
    "clueEn": "Too expensive to afford → \"prohibitive\"",
    "obsCue": {
      "rule": "K1",
      "need": "prohibitive"
    },
    "choices": [
      {
        "word": "prohibitive",
        "feat": {
          "pos": "prohibitive"
        },
        "ok": true
      },
      {
        "word": "affordable",
        "feat": {
          "pos": "affordable"
        }
      },
      {
        "word": "feasible",
        "feat": {
          "pos": "feasible"
        }
      },
      {
        "word": "nominal",
        "feat": {
          "pos": "nominal"
        }
      }
    ],
    "noteKo": "비용이 너무 비싸서 감당할 수 없을 때 쓰는 토익 850+ 필수 형용사는 prohibitive(엄두도 못 낼 가격의)입니다.",
    "noteEn": "\"Prohibitive cost/quote\" means so high that it prevents buying or proceeding.",
    "vocab": [
      {
        "word": "prohibitive",
        "pos": "adj.",
        "ko": "(가격이) 엄두도 못 낼 정도로 비싼",
        "phrase": "prohibitive shipping costs"
      },
      {
        "word": "nominal",
        "pos": "adj.",
        "ko": "명목상의, 아주 적은(소액의)",
        "phrase": "for a nominal fee"
      }
    ]
  },
  {
    "id": "v-k1-07",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · PLANNING",
    "meta": "TO: Editorial Board  ·  FROM: Tech Lead  ·  RE: Print-on-Demand Study",
    "before": "Our engineering team spent four weeks evaluating whether small-batch digital presses could match offset book quality. Their cost-benefit report concludes that local print-on-demand is both technically and financially ",
    "after": " for backlist titles selling fewer than 500 copies a year.",
    "highlight": "both technically and financially",
    "clueKo": "실현 가능한, 실행할 수 있는 → feasible",
    "clueEn": "Practical and achievable → \"feasible\"",
    "obsCue": {
      "rule": "K1",
      "need": "feasible"
    },
    "choices": [
      {
        "word": "feasible",
        "feat": {
          "pos": "feasible"
        },
        "ok": true
      },
      {
        "word": "imminent",
        "feat": {
          "pos": "imminent"
        }
      },
      {
        "word": "obsolete",
        "feat": {
          "pos": "obsolete"
        }
      },
      {
        "word": "prevalent",
        "feat": {
          "pos": "prevalent"
        }
      }
    ],
    "noteKo": "계획이나 기술이 \"실현 가능한/타당한\"을 뜻하는 토익 비즈니스 보고서 단골 형용사는 feasible입니다.",
    "noteEn": "\"Technically and financially feasible\" is a core business-report collocation.",
    "vocab": [
      {
        "word": "feasible",
        "pos": "adj.",
        "ko": "실현 가능한, 타당한",
        "phrase": "financially feasible"
      },
      {
        "word": "backlist",
        "pos": "n.",
        "ko": "구간(기존 출간) 도서 목록",
        "phrase": "backlist titles"
      }
    ]
  },
  {
    "id": "v-k1-08",
    "tier": 2,
    "rule": "K1",
    "part": "vocab",
    "dept": "VOCAB · PRESS RELEASE",
    "meta": "TO: Media Contacts  ·  FROM: PR Office  ·  RE: Record Sales Milestone",
    "before": "Within forty-eight hours of release, our illustrated climate atlas sold out its entire first printing of 50,000 copies nationwide. Driven by this ",
    "after": " reader demand, we have contracted two additional binderies for an immediate second run.",
    "highlight": "sold out its entire first printing of 50,000 copies ... demand",
    "clueKo": "전례 없는, 유례없는 → unprecedented",
    "clueEn": "Never seen before / record-breaking → \"unprecedented\"",
    "obsCue": {
      "rule": "K1",
      "need": "unprecedented"
    },
    "choices": [
      {
        "word": "unprecedented",
        "feat": {
          "pos": "unprecedented"
        },
        "ok": true
      },
      {
        "word": "subsequent",
        "feat": {
          "pos": "subsequent"
        }
      },
      {
        "word": "negligible",
        "feat": {
          "pos": "negligible"
        }
      },
      {
        "word": "redundant",
        "feat": {
          "pos": "redundant"
        }
      }
    ],
    "noteKo": "기록적인 판매량·수요를 수식하는 \"전례 없는\"은 토익 고빈출 형용사 unprecedented입니다.",
    "noteEn": "\"Unprecedented demand\" describes record-setting demand never seen before.",
    "vocab": [
      {
        "word": "unprecedented",
        "pos": "adj.",
        "ko": "전례 없는, 사상 초유의",
        "phrase": "unprecedented reader demand"
      },
      {
        "word": "subsequent",
        "pos": "adj.",
        "ko": "그 다음의, 차후의",
        "phrase": "subsequent print runs"
      }
    ]
  },
  {
    "id": "v-k2-01",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · MANAGEMENT",
    "meta": "TO: Project Leads  ·  FROM: PMO  ·  RE: Workflow Audit",
    "before": "Our internal survey revealed that editors were entering identical ISBN metadata into three separate spreadsheets every Friday. Merging those trackers into one shared dashboard eliminates ",
    "after": " data entry and saves every team nearly four hours per week.",
    "highlight": "entering identical ISBN metadata into three separate spreadsheets",
    "clueKo": "불필요하게 중복되는 → redundant",
    "clueEn": "Unnecessarily duplicated → \"redundant\"",
    "obsCue": {
      "rule": "K2",
      "need": "redundant"
    },
    "choices": [
      {
        "word": "redundant",
        "feat": {
          "agr": "redundant"
        },
        "ok": true
      },
      {
        "word": "essential",
        "feat": {
          "agr": "essential"
        }
      },
      {
        "word": "concise",
        "feat": {
          "agr": "concise"
        }
      },
      {
        "word": "tangible",
        "feat": {
          "agr": "tangible"
        }
      }
    ],
    "noteKo": "똑같은 데이터를 3곳에 반복 입력하는 \"중복된/불필요한\" 업무는 redundant입니다.",
    "noteEn": "Entering identical data three times is \"redundant\" (needlessly duplicated).",
    "vocab": [
      {
        "word": "redundant",
        "pos": "adj.",
        "ko": "중복되는, 불필요한",
        "phrase": "eliminate redundant work"
      },
      {
        "word": "concise",
        "pos": "adj.",
        "ko": "간결한",
        "phrase": "a concise executive summary"
      }
    ]
  },
  {
    "id": "v-k2-02",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · GOVERNANCE",
    "meta": "TO: All Divisions  ·  FROM: Executive Office  ·  RE: Green Paper Charter",
    "before": "Following a two-hour presentation on forest-certified mills and soy-based inks, all seven members of the board of trustees voted ",
    "after": " to adopt the sustainable procurement charter. Not a single objection was recorded.",
    "highlight": "all seven members ... Not a single objection",
    "clueKo": "단 한 표의 반대도 없이 \"만장일치로\" → unanimously",
    "clueEn": "All members agree with zero objections → \"unanimously\"",
    "obsCue": {
      "rule": "K2",
      "need": "unanimously"
    },
    "choices": [
      {
        "word": "unanimously",
        "feat": {
          "agr": "unanimously"
        },
        "ok": true
      },
      {
        "word": "barely",
        "feat": {
          "agr": "barely"
        }
      },
      {
        "word": "reluctantly",
        "feat": {
          "agr": "reluctantly"
        }
      },
      {
        "word": "abruptly",
        "feat": {
          "agr": "abruptly"
        }
      }
    ],
    "noteKo": "전원 찬성(all seven members / not a single objection)의 맥락이므로 \"만장일치로\" unanimously가 정답입니다.",
    "noteEn": "Zero objections from all seven trustees directly calls for \"unanimously\".",
    "vocab": [
      {
        "word": "unanimously",
        "pos": "adv.",
        "ko": "만장일치로",
        "phrase": "voted unanimously to adopt"
      },
      {
        "word": "reluctantly",
        "pos": "adv.",
        "ko": "마지못해, 꺼리며",
        "phrase": "agree reluctantly"
      }
    ]
  },
  {
    "id": "v-k2-03",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · RISK",
    "meta": "TO: Supply Team  ·  FROM: Risk Office  ·  RE: Dual-Mill Sourcing",
    "before": "Relying on a single paper mill left our autumn catalog vulnerable when spring floods stalled rail freight. Splitting orders across two geographically separate mills will ",
    "after": " supply-chain risks during severe weather seasons.",
    "highlight": "supply-chain risks during severe weather seasons",
    "clueKo": "위험·피해를 \"완화하다/줄이다\" → mitigate (risks)",
    "clueEn": "Reduce the severity of risk → \"mitigate\"",
    "obsCue": {
      "rule": "K2",
      "need": "mitigate"
    },
    "choices": [
      {
        "word": "mitigate",
        "feat": {
          "agr": "mitigate"
        },
        "ok": true
      },
      {
        "word": "escalate",
        "feat": {
          "agr": "escalate"
        }
      },
      {
        "word": "instigate",
        "feat": {
          "agr": "instigate"
        }
      },
      {
        "word": "violate",
        "feat": {
          "agr": "violate"
        }
      }
    ],
    "noteKo": "리스크나 피해를 \"완화하다/경감하다\"를 뜻하는 비즈니스 최빈출 연어는 mitigate risks입니다.",
    "noteEn": "\"Mitigate supply-chain risks\" is a cornerstone business collocation.",
    "vocab": [
      {
        "word": "mitigate",
        "pos": "v.",
        "ko": "(위험·피해를) 완화하다, 경감하다",
        "phrase": "mitigate supply-chain risks"
      },
      {
        "word": "vulnerable",
        "pos": "adj.",
        "ko": "취약한",
        "phrase": "vulnerable to delays"
      }
    ]
  },
  {
    "id": "v-k2-04",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · FINANCE",
    "meta": "TO: Department Heads  ·  FROM: Budget Committee  ·  RE: Q3 Capital Plan",
    "before": "Strong first-half audiobook sales generated $180,000 in surplus cash flow. Next week the finance committee will ",
    "after": " additional funds to our translation desk and regional marketing teams.",
    "highlight": "additional funds to our translation desk",
    "clueKo": "예산·자원을 \"배분하다/할당하다\" → allocate (funds to)",
    "clueEn": "Distribute budget or resources → \"allocate\"",
    "obsCue": {
      "rule": "K2",
      "need": "allocate"
    },
    "choices": [
      {
        "word": "allocate",
        "feat": {
          "agr": "allocate"
        },
        "ok": true
      },
      {
        "word": "deplete",
        "feat": {
          "agr": "deplete"
        }
      },
      {
        "word": "curtail",
        "feat": {
          "agr": "curtail"
        }
      },
      {
        "word": "revoke",
        "feat": {
          "agr": "revoke"
        }
      }
    ],
    "noteKo": "예산·인력·시간을 특정 부서에 \"배분/할당하다\"는 토익 단골 동사 allocate (A to B)입니다.",
    "noteEn": "\"Allocate funds to [department]\" means assigning budget resources.",
    "vocab": [
      {
        "word": "allocate",
        "pos": "v.",
        "ko": "(예산·자원을) 배분하다, 할당하다",
        "phrase": "allocate funds to marketing"
      },
      {
        "word": "surplus",
        "pos": "n.",
        "ko": "잉여, 흑자",
        "phrase": "surplus cash flow"
      }
    ]
  },
  {
    "id": "v-k2-05",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · DIGITAL",
    "meta": "TO: Web Team  ·  FROM: Brand Director  ·  RE: Online Store Refresh",
    "before": "Customer heatmaps showed that mobile shoppers struggled to filter books by genre on our five-year-old storefront. We hired a boutique UX agency to completely ",
    "after": " the website’s navigation and checkout flow before the autumn launch.",
    "highlight": "the website’s navigation and checkout flow",
    "clueKo": "웹사이트·시스템·정책을 \"전면 개편하다\" → revamp",
    "clueEn": "Overhaul and modernize → \"revamp\"",
    "obsCue": {
      "rule": "K2",
      "need": "revamp"
    },
    "choices": [
      {
        "word": "revamp",
        "feat": {
          "agr": "revamp"
        },
        "ok": true
      },
      {
        "word": "deteriorate",
        "feat": {
          "agr": "deteriorate"
        }
      },
      {
        "word": "disperse",
        "feat": {
          "agr": "disperse"
        }
      },
      {
        "word": "deplete",
        "feat": {
          "agr": "deplete"
        }
      }
    ],
    "noteKo": "낡은 웹사이트나 제도를 \"전면 개편/쇄신하다\"는 토익 IT·마케팅 지문 빈출 동사 revamp입니다.",
    "noteEn": "\"Revamp the website\" means overhauling and improving its design or structure.",
    "vocab": [
      {
        "word": "revamp",
        "pos": "v.",
        "ko": "전면 개편하다, 쇄신하다",
        "phrase": "revamp the website navigation"
      },
      {
        "word": "deteriorate",
        "pos": "v.",
        "ko": "악화되다, 질이 떨어지다",
        "phrase": "conditions deteriorate"
      }
    ]
  },
  {
    "id": "v-k2-06",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · QA DESK",
    "meta": "TO: Client Care  ·  FROM: Operations  ·  RE: Invoice Misprint",
    "before": "A software rounding glitch printed the wrong tax rate on twelve wholesale statements mailed yesterday. Our billing engineers have already patched the script to ",
    "after": " the calculation error and will email corrected invoices by noon.",
    "highlight": "the calculation error and will email corrected invoices",
    "clueKo": "오류·결함을 \"바로잡다/시정하다\" → rectify",
    "clueEn": "Fix or correct an error → \"rectify\"",
    "obsCue": {
      "rule": "K2",
      "need": "rectify"
    },
    "choices": [
      {
        "word": "rectify",
        "feat": {
          "agr": "rectify"
        },
        "ok": true
      },
      {
        "word": "ratify",
        "feat": {
          "agr": "ratify"
        }
      },
      {
        "word": "amplify",
        "feat": {
          "agr": "amplify"
        }
      },
      {
        "word": "falsify",
        "feat": {
          "agr": "falsify"
        }
      }
    ],
    "noteKo": "오류나 문제를 \"시정하다/바로잡다\"는 rectify입니다. (ratify 비준하다 / falsify 위조하다와 구분!)",
    "noteEn": "\"Rectify an error\" means correcting a mistake (\"ratify\" means formally approving a treaty/deal).",
    "vocab": [
      {
        "word": "rectify",
        "pos": "v.",
        "ko": "(오류·상황을) 바로잡다, 시정하다",
        "phrase": "rectify a calculation error"
      },
      {
        "word": "glitch",
        "pos": "n.",
        "ko": "(기계·소프트웨어의) 일시적 오류",
        "phrase": "a software rounding glitch"
      }
    ]
  },
  {
    "id": "v-k2-07",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · FEEDBACK",
    "meta": "TO: Store Managers  ·  FROM: Merchandising  ·  RE: Reader Survey",
    "before": "Before finalizing our spring pocket-edition cover colors, our editorial board wants direct input from frontline booksellers. We will ",
    "after": " feedback from fifty partner shops through a short online poll this week.",
    "highlight": "feedback from fifty partner shops",
    "clueKo": "의견·피드백·지원을 \"요청하다/구하다\" → solicit",
    "clueEn": "Actively ask for input or support → \"solicit\"",
    "obsCue": {
      "rule": "K2",
      "need": "solicit"
    },
    "choices": [
      {
        "word": "solicit",
        "feat": {
          "agr": "solicit"
        },
        "ok": true
      },
      {
        "word": "withhold",
        "feat": {
          "agr": "withhold"
        }
      },
      {
        "word": "curtail",
        "feat": {
          "agr": "curtail"
        }
      },
      {
        "word": "vacate",
        "feat": {
          "agr": "vacate"
        }
      }
    ],
    "noteKo": "의견·피드백·제안을 적극적으로 \"구하다/요청하다\"는 토익 고난도 빈출 동사 solicit (feedback/input)입니다.",
    "noteEn": "\"Solicit feedback from partner shops\" means formally asking for input.",
    "vocab": [
      {
        "word": "solicit",
        "pos": "v.",
        "ko": "(의견·지원·주문을) 요청하다, 구하다",
        "phrase": "solicit customer feedback"
      },
      {
        "word": "frontline",
        "pos": "adj.",
        "ko": "현장의, 최전선의",
        "phrase": "frontline booksellers"
      }
    ]
  },
  {
    "id": "v-k2-08",
    "tier": 2,
    "rule": "K2",
    "part": "vocab",
    "dept": "VOCAB · COST CUT",
    "meta": "TO: All Branches  ·  FROM: Operations  ·  RE: Energy Savings",
    "before": "With utility tariffs expected to climb fifteen percent this summer, our green committee has drafted a building efficiency plan. Automatic motion lighting and weekend HVAC setbacks will ",
    "after": " non-essential electricity consumption without affecting weekday pressroom comfort.",
    "highlight": "non-essential electricity consumption",
    "clueKo": "지출·소비·운영을 \"축소하다/삭감하다\" → curtail",
    "clueEn": "Cut back or reduce spending/usage → \"curtail\"",
    "obsCue": {
      "rule": "K2",
      "need": "curtail"
    },
    "choices": [
      {
        "word": "curtail",
        "feat": {
          "agr": "curtail"
        },
        "ok": true
      },
      {
        "word": "augment",
        "feat": {
          "agr": "augment"
        }
      },
      {
        "word": "foster",
        "feat": {
          "agr": "foster"
        }
      },
      {
        "word": "endorse",
        "feat": {
          "agr": "endorse"
        }
      }
    ],
    "noteKo": "불필요한 지출·소비·생산량을 \"줄이다/삭감하다\"는 curtail입니다. (augment는 늘리다로 반의어)",
    "noteEn": "\"Curtail consumption/spending\" means cutting back (\"augment\" means increasing).",
    "vocab": [
      {
        "word": "curtail",
        "pos": "v.",
        "ko": "(지출·소비·규모를) 축소하다, 삭감하다",
        "phrase": "curtail non-essential spending"
      },
      {
        "word": "augment",
        "pos": "v.",
        "ko": "늘리다, 증대시키다",
        "phrase": "augment seasonal capacity"
      }
    ]
  },
  {
    "id": "v-k3-01",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · RISK PLAN",
    "meta": "TO: Operations Leads  ·  FROM: Supply Continuity  ·  RE: Port Strike Readiness",
    "before": "Labor negotiations at the western port remain unresolved with one week left before our spring textbook shipment sails. Please review our ",
    "after": " plan for air-freighting core university titles if docks close.",
    "highlight": "if docks close",
    "clueKo": "비상 사태에 대비한 \"비상/대비 계획\" → contingency (plan)",
    "clueEn": "Backup plan for unexpected disruption → \"contingency\"",
    "obsCue": {
      "rule": "K3",
      "need": "contingency"
    },
    "choices": [
      {
        "word": "contingency",
        "feat": {
          "cat": "contingency"
        },
        "ok": true
      },
      {
        "word": "complacency",
        "feat": {
          "cat": "complacency"
        }
      },
      {
        "word": "redundancy",
        "feat": {
          "cat": "redundancy"
        }
      },
      {
        "word": "transparency",
        "feat": {
          "cat": "transparency"
        }
      }
    ],
    "noteKo": "파업·재난 등 만일의 사태에 대비하는 \"비상 계획\"은 토익 필수 연어 contingency plan입니다.",
    "noteEn": "\"Contingency plan\" is the standard phrase for a backup plan during disruption.",
    "vocab": [
      {
        "word": "contingency",
        "pos": "n.",
        "ko": "비상 사태, 만일의 경우",
        "phrase": "contingency plan"
      },
      {
        "word": "unresolved",
        "pos": "adj.",
        "ko": "미해결의",
        "phrase": "negotiations remain unresolved"
      }
    ]
  },
  {
    "id": "v-k3-02",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · HR BENEFITS",
    "meta": "TO: Newly Hired Staff  ·  FROM: Benefits Desk  ·  RE: Tuition Assistance",
    "before": "Alder Publishing encourages editors and designers to keep sharpening their skills through evening courses. Full-time employees become ",
    "after": " for up to $2,000 in annual tuition reimbursement after completing their 90-day probationary period.",
    "highlight": "for up to $2,000 in annual tuition reimbursement",
    "clueKo": "전치사 for와 결합 → \"~의 자격이 있는\" eligible (for)",
    "clueEn": "Qualified to receive a benefit (\"... for\") → \"eligible\"",
    "obsCue": {
      "rule": "K3",
      "need": "eligible"
    },
    "choices": [
      {
        "word": "eligible",
        "feat": {
          "cat": "eligible"
        },
        "ok": true
      },
      {
        "word": "capable",
        "feat": {
          "cat": "capable"
        }
      },
      {
        "word": "aware",
        "feat": {
          "cat": "aware"
        }
      },
      {
        "word": "familiar",
        "feat": {
          "cat": "familiar"
        }
      }
    ],
    "noteKo": "전치사 for와 함께 \"~을 받을 자격이 있는\"을 이루는 핵심 연어는 eligible for입니다.",
    "noteEn": "\"Eligible for [a benefit]\" pairs with \"for\" (unlike \"capable of\", \"aware of\", \"familiar with\").",
    "vocab": [
      {
        "word": "eligible",
        "pos": "adj.",
        "ko": "자격이 있는 (+ for)",
        "phrase": "eligible for tuition reimbursement"
      },
      {
        "word": "probationary",
        "pos": "adj.",
        "ko": "수습(기간)의",
        "phrase": "90-day probationary period"
      }
    ]
  },
  {
    "id": "v-k3-03",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · SAFETY RULES",
    "meta": "TO: Lab Technicians  ·  FROM: Compliance  ·  RE: Chemical Handling",
    "before": "Every ink-mixing technician completed updated solvent-ventilation training earlier this quarter. All floor personnel must strictly ",
    "after": " to the posted safety checklist whenever opening pressurized ink drums.",
    "highlight": "must strictly ... to the posted safety checklist",
    "clueKo": "전치사 to와 결합해 \"규칙을 철저히 지키다\" → adhere to (= comply with)",
    "clueEn": "Follow rules strictly (\"... to\") → \"adhere to\"",
    "obsCue": {
      "rule": "K3",
      "need": "adhere"
    },
    "choices": [
      {
        "word": "adhere",
        "feat": {
          "cat": "adhere"
        },
        "ok": true
      },
      {
        "word": "comply",
        "feat": {
          "cat": "comply"
        }
      },
      {
        "word": "abide",
        "feat": {
          "cat": "abide"
        }
      },
      {
        "word": "observe",
        "feat": {
          "cat": "observe"
        }
      }
    ],
    "noteKo": "전치사 짝꿍 암기 필수! adhere TO / comply WITH / abide BY / observe (타동사) — 빈칸 뒤에 to가 있으므로 adhere가 정답입니다!",
    "noteEn": "Preposition pairs: \"adhere to\", \"comply with\", \"abide by\", \"observe [object]\".",
    "vocab": [
      {
        "word": "adhere to",
        "pos": "phr.",
        "ko": "(규칙·원칙을) 고수하다, 준수하다",
        "phrase": "strictly adhere to the checklist"
      },
      {
        "word": "abide by",
        "pos": "phr.",
        "ko": "(법·결정을) 따르다, 지키다",
        "phrase": "abide by company policy"
      }
    ]
  },
  {
    "id": "v-k3-04",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · TAX POLICY",
    "meta": "TO: Nonprofit Libraries  ·  FROM: Billing  ·  RE: Tax-Free Certificate",
    "before": "Registered public universities and accredited municipal libraries qualify for state sales-tax relief on textbook purchases. Organizations that upload a valid charity certificate are ",
    "after": " from local sales tax on all print and digital orders.",
    "highlight": "are ... from local sales tax",
    "clueKo": "전치사 from과 함께 \"세금·의무가 면제된\" → exempt (from)",
    "clueEn": "Freed from a tax or duty (\"... from\") → \"exempt\"",
    "obsCue": {
      "rule": "K3",
      "need": "exempt"
    },
    "choices": [
      {
        "word": "exempt",
        "feat": {
          "cat": "exempt"
        },
        "ok": true
      },
      {
        "word": "subject",
        "feat": {
          "cat": "subject"
        }
      },
      {
        "word": "liable",
        "feat": {
          "cat": "liable"
        }
      },
      {
        "word": "prone",
        "feat": {
          "cat": "prone"
        }
      }
    ],
    "noteKo": "\"be exempt from + 세금/의무 (~가 면제되다)\"는 토익 세무·규정 지문 핵심 연어입니다!",
    "noteEn": "\"Exempt from sales tax\" means freed from having to pay it.",
    "vocab": [
      {
        "word": "exempt",
        "pos": "adj.",
        "ko": "(세금·의무가) 면제된 (+ from)",
        "phrase": "exempt from sales tax"
      },
      {
        "word": "liable",
        "pos": "adj.",
        "ko": "법적 책임이 있는 (+ for)",
        "phrase": "liable for damages"
      }
    ]
  },
  {
    "id": "v-k3-05",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · INVENTORY",
    "meta": "TO: Purchasing Desk  ·  FROM: Bindery  ·  RE: Linen Cloth Alert",
    "before": "Unexpectedly brisk orders for our spring travel guides have consumed seventy percent of our cream bookbinding cloth in just ten days. Without an emergency reorder, we will completely ",
    "after": " our warehouse stock before the May production run begins.",
    "highlight": "consumed seventy percent ... our warehouse stock",
    "clueKo": "재고·자원을 \"고갈시키다/다 써버리다\" → deplete",
    "clueEn": "Use up a supply completely → \"deplete\"",
    "obsCue": {
      "rule": "K3",
      "need": "deplete"
    },
    "choices": [
      {
        "word": "deplete",
        "feat": {
          "cat": "deplete"
        },
        "ok": true
      },
      {
        "word": "replenish",
        "feat": {
          "cat": "replenish"
        }
      },
      {
        "word": "bolster",
        "feat": {
          "cat": "bolster"
        }
      },
      {
        "word": "sustain",
        "feat": {
          "cat": "sustain"
        }
      }
    ],
    "noteKo": "재고나 자원을 \"고갈시키다\"는 deplete입니다. (replenish는 보충하다로 정반대! 둘 다 토익 필수 단어)",
    "noteEn": "\"Deplete warehouse stock\" means using it up (\"replenish\" means restocking it).",
    "vocab": [
      {
        "word": "deplete",
        "pos": "v.",
        "ko": "고갈시키다, 다 써버리다",
        "phrase": "deplete warehouse stock"
      },
      {
        "word": "replenish",
        "pos": "v.",
        "ko": "(재고 등을) 다시 채우다, 보충하다",
        "phrase": "replenish inventory"
      }
    ]
  },
  {
    "id": "v-k3-06",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · HR CULTURE",
    "meta": "TO: Team Leads  ·  FROM: CEO Office  ·  RE: Cross-Team Fridays",
    "before": "Historically, our print designers and mobile app developers worked on separate floors with little informal interaction. Launching monthly cross-department demo lunches is designed to ",
    "after": " stronger collaboration and faster idea sharing across the company.",
    "highlight": "stronger collaboration and faster idea sharing",
    "clueKo": "협력·성장·혁신을 \"촉진하다/조성하다\" → foster",
    "clueEn": "Encourage the growth of collaboration → \"foster\"",
    "obsCue": {
      "rule": "K3",
      "need": "foster"
    },
    "choices": [
      {
        "word": "foster",
        "feat": {
          "cat": "foster"
        },
        "ok": true
      },
      {
        "word": "hinder",
        "feat": {
          "cat": "hinder"
        }
      },
      {
        "word": "deter",
        "feat": {
          "cat": "deter"
        }
      },
      {
        "word": "impede",
        "feat": {
          "cat": "impede"
        }
      }
    ],
    "noteKo": "협력·혁신·관계를 \"촉진하다/육성하다\"를 뜻하는 토익 기업문화 단골 동사는 foster입니다. (hinder/impede는 방해하다)",
    "noteEn": "\"Foster collaboration / innovation\" means encouraging it to grow.",
    "vocab": [
      {
        "word": "foster",
        "pos": "v.",
        "ko": "(협력·성장을) 촉진하다, 조성하다",
        "phrase": "foster collaboration"
      },
      {
        "word": "impede",
        "pos": "v.",
        "ko": "방해하다, 지연시키다",
        "phrase": "impede progress"
      }
    ]
  },
  {
    "id": "v-k3-07",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · TRENDS",
    "meta": "TO: Strategy Desk  ·  FROM: Market Research  ·  RE: Hybrid Work Survey",
    "before": "Across major publishing hubs in Seoul, London, and New York, three-day in-office schedules have rapidly shifted from rare experiments to standard policy. Flexible hybrid arrangements are now ",
    "after": " throughout the creative and media industries.",
    "highlight": "shifted from rare experiments to standard policy",
    "clueKo": "널리 퍼진, 일반적인 → prevalent",
    "clueEn": "Widespread and common → \"prevalent\"",
    "obsCue": {
      "rule": "K3",
      "need": "prevalent"
    },
    "choices": [
      {
        "word": "prevalent",
        "feat": {
          "cat": "prevalent"
        },
        "ok": true
      },
      {
        "word": "scarce",
        "feat": {
          "cat": "scarce"
        }
      },
      {
        "word": "dormant",
        "feat": {
          "cat": "dormant"
        }
      },
      {
        "word": "obscure",
        "feat": {
          "cat": "obscure"
        }
      }
    ],
    "noteKo": "업계 전반에 \"널리 퍼진/일반적인\"을 뜻하는 토익 800+ 핵심 형용사는 prevalent입니다. (scarce는 드문)",
    "noteEn": "\"Prevalent throughout the industry\" means widespread and common.",
    "vocab": [
      {
        "word": "prevalent",
        "pos": "adj.",
        "ko": "널리 퍼진, 일반적인",
        "phrase": "prevalent throughout the industry"
      },
      {
        "word": "scarce",
        "pos": "adj.",
        "ko": "부족한, 드문",
        "phrase": "scarce resources"
      }
    ]
  },
  {
    "id": "v-k3-08",
    "tier": 2,
    "rule": "K3",
    "part": "vocab",
    "dept": "VOCAB · LAUNCH",
    "meta": "TO: Retail Partners  ·  FROM: Press Office  ·  RE: Embargo Notice",
    "before": "Final trucks carrying our mystery novelist’s long-awaited sequel are already parked at regional distribution hubs. With the official Tuesday release now ",
    "after": ", bookstores must keep shipping cartons sealed in backrooms until 9:00 A.M. on launch day.",
    "highlight": "already parked ... official Tuesday release now",
    "clueKo": "일이 곧 닥친, \"임박한\" → imminent",
    "clueEn": "About to happen very soon → \"imminent\"",
    "obsCue": {
      "rule": "K3",
      "need": "imminent"
    },
    "choices": [
      {
        "word": "imminent",
        "feat": {
          "cat": "imminent"
        },
        "ok": true
      },
      {
        "word": "eminent",
        "feat": {
          "cat": "eminent"
        }
      },
      {
        "word": "permanent",
        "feat": {
          "cat": "permanent"
        }
      },
      {
        "word": "lenient",
        "feat": {
          "cat": "lenient"
        }
      }
    ],
    "noteKo": "imminent는 \"임박한(곧 닥칠)\", eminent는 \"저명한/뛰어난\"! 토익 스펠링 혼동 최빈출 쌍입니다.",
    "noteEn": "\"Imminent\" means about to happen; \"eminent\" means famous/distinguished.",
    "vocab": [
      {
        "word": "imminent",
        "pos": "adj.",
        "ko": "임박한, 곧 닥칠",
        "phrase": "with the launch now imminent"
      },
      {
        "word": "eminent",
        "pos": "adj.",
        "ko": "저명한, 뛰어난",
        "phrase": "an eminent historian"
      }
    ]
  },
  {
    "id": "v-k4-01",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · MARKETING",
    "meta": "TO: PR Agency  ·  FROM: Brand Desk  ·  RE: Chef Cookbook Launch",
    "before": "Ahead of next month’s hardcover launch of \"Seasonal Pantry,\" we sent advance review copies to culinary critics. Three Michelin-starred chefs have already agreed to ",
    "after": " the book with cover quotes and short video interviews for our online store.",
    "highlight": "with cover quotes and short video interviews",
    "clueKo": "제품·책을 공식 \"추천/지지하다\" → endorse (enforce/enclose 주의!)",
    "clueEn": "Publicly recommend a product → \"endorse\"",
    "obsCue": {
      "rule": "K4",
      "need": "endorse"
    },
    "choices": [
      {
        "word": "endorse",
        "feat": {
          "mod": "endorse"
        },
        "ok": true
      },
      {
        "word": "enforce",
        "feat": {
          "mod": "enforce"
        }
      },
      {
        "word": "enclose",
        "feat": {
          "mod": "enclose"
        }
      },
      {
        "word": "endure",
        "feat": {
          "mod": "endure"
        }
      }
    ],
    "noteKo": "유명인이 책이나 제품을 공식 \"추천·지지하다\"는 endorse입니다. (enforce 시행하다 / enclose 동봉하다 구분 필수!)",
    "noteEn": "\"Endorse\" means recommending publicly; don’t confuse with \"enforce\" or \"enclose\".",
    "vocab": [
      {
        "word": "endorse",
        "pos": "v.",
        "ko": "추천하다, 지지하다",
        "phrase": "endorse a cookbook"
      },
      {
        "word": "enclose",
        "pos": "v.",
        "ko": "(서류 등을) 동봉하다",
        "phrase": "enclose a signed receipt"
      }
    ]
  },
  {
    "id": "v-k4-02",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · ANALYTICS",
    "meta": "TO: Editorial Board  ·  FROM: Reader Insights  ·  RE: Newsletter Redesign",
    "before": "Six weeks ago we shortened our weekly book-preview newsletter and added direct sample-chapter buttons. The redesign has produced ",
    "after": " results: click-through rates jumped 27 percent and hardcover pre-orders doubled.",
    "highlight": "click-through rates jumped 27 percent and hardcover pre-orders doubled",
    "clueKo": "수치로 증명되는 \"뚜렷한/실질적인\" 성과 → tangible",
    "clueEn": "Concrete, measurable results → \"tangible\"",
    "obsCue": {
      "rule": "K4",
      "need": "tangible"
    },
    "choices": [
      {
        "word": "tangible",
        "feat": {
          "mod": "tangible"
        },
        "ok": true
      },
      {
        "word": "ambiguous",
        "feat": {
          "mod": "ambiguous"
        }
      },
      {
        "word": "marginal",
        "feat": {
          "mod": "marginal"
        }
      },
      {
        "word": "fragile",
        "feat": {
          "mod": "fragile"
        }
      }
    ],
    "noteKo": "클릭률 27% 상승·사전주문 2배 같은 \"뚜렷하고 실질적인(유형의)\" 성과는 tangible results입니다.",
    "noteEn": "\"Tangible results\" means concrete, measurable gains.",
    "vocab": [
      {
        "word": "tangible",
        "pos": "adj.",
        "ko": "실질적인, 뚜렷한, 유형의",
        "phrase": "produce tangible results"
      },
      {
        "word": "ambiguous",
        "pos": "adj.",
        "ko": "모호한, 애매한",
        "phrase": "avoid ambiguous wording"
      }
    ]
  },
  {
    "id": "v-k4-03",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · ECONOMICS",
    "meta": "TO: Purchasing Team  ·  FROM: Treasury  ·  RE: Currency Hedging",
    "before": "Because we buy binding cloth from Milan and paper pulp from Finland, euro exchange rates directly affect printing cost. Although raw-material prices tend to ",
    "after": " throughout the year, locking in a six-month forward rate keeps our retail prices predictable.",
    "highlight": "throughout the year, locking in a six-month forward rate",
    "clueKo": "가격·환율이 수시로 \"변동하다/오르내리다\" → fluctuate",
    "clueEn": "Rise and fall irregularly → \"fluctuate\"",
    "obsCue": {
      "rule": "K4",
      "need": "fluctuate"
    },
    "choices": [
      {
        "word": "fluctuate",
        "feat": {
          "mod": "fluctuate"
        },
        "ok": true
      },
      {
        "word": "stabilize",
        "feat": {
          "mod": "stabilize"
        }
      },
      {
        "word": "accumulate",
        "feat": {
          "mod": "accumulate"
        }
      },
      {
        "word": "consolidate",
        "feat": {
          "mod": "consolidate"
        }
      }
    ],
    "noteKo": "원자재 가격이나 환율이 연중 \"변동하다/오르내리다\"는 토익 경제 지문 단골 동사 fluctuate입니다.",
    "noteEn": "\"Prices fluctuate throughout the year\" contrasts with locking in a predictable rate.",
    "vocab": [
      {
        "word": "fluctuate",
        "pos": "v.",
        "ko": "변동하다, 오르내리다",
        "phrase": "prices tend to fluctuate"
      },
      {
        "word": "predictable",
        "pos": "adj.",
        "ko": "예측 가능한",
        "phrase": "keep retail prices predictable"
      }
    ]
  },
  {
    "id": "v-k4-04",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · EXECUTIVE",
    "meta": "TO: Project Analysts  ·  FROM: Managing Editor  ·  RE: Board Slides",
    "before": "Our directors only have fifteen minutes to review each imprint’s quarterly performance during Tuesday’s meeting. Please keep your executive summary ",
    "after": " so the board can grasp key sales trends on a single printed page.",
    "highlight": "grasp key sales trends on a single printed page",
    "clueKo": "요점만 담아 \"간결한\" → concise",
    "clueEn": "Brief and clear without extra words → \"concise\"",
    "obsCue": {
      "rule": "K4",
      "need": "concise"
    },
    "choices": [
      {
        "word": "concise",
        "feat": {
          "mod": "concise"
        },
        "ok": true
      },
      {
        "word": "lengthy",
        "feat": {
          "mod": "lengthy"
        }
      },
      {
        "word": "vague",
        "feat": {
          "mod": "vague"
        }
      },
      {
        "word": "tedious",
        "feat": {
          "mod": "tedious"
        }
      }
    ],
    "noteKo": "한 페이지에 핵심만 담아내는 \"간결한\" 요약은 concise summary입니다.",
    "noteEn": "\"Keep your summary concise\" means brief, clear, and to the point.",
    "vocab": [
      {
        "word": "grasp",
        "pos": "v.",
        "ko": "파악하다, 이해하다",
        "phrase": "grasp key sales trends"
      },
      {
        "word": "vague",
        "pos": "adj.",
        "ko": "막연한, 불명확한",
        "phrase": "vague instructions"
      }
    ]
  },
  {
    "id": "v-k4-05",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · MERGER",
    "meta": "TO: All Regional Offices  ·  FROM: Operations  ·  RE: Warehouse Unification",
    "before": "Running four small leased stockrooms in the metro area has led to overlapping courier routes and higher rent. Next quarter we will ",
    "after": " all four storage sites into one modern central facility near the freight rail line.",
    "highlight": "all four storage sites into one modern central facility",
    "clueKo": "여러 부서·시설·데이터를 하나로 \"통합하다\" → consolidate",
    "clueEn": "Combine several units into one → \"consolidate\"",
    "obsCue": {
      "rule": "K4",
      "need": "consolidate"
    },
    "choices": [
      {
        "word": "consolidate",
        "feat": {
          "mod": "consolidate"
        },
        "ok": true
      },
      {
        "word": "disperse",
        "feat": {
          "mod": "disperse"
        }
      },
      {
        "word": "segregate",
        "feat": {
          "mod": "segregate"
        }
      },
      {
        "word": "fragment",
        "feat": {
          "mod": "fragment"
        }
      }
    ],
    "noteKo": "분산된 여러 창고나 부서를 하나로 \"통합하다\"는 consolidate입니다. (disperse는 흩어지게 하다로 반의어)",
    "noteEn": "\"Consolidate four sites into one\" means merging them into a single hub.",
    "vocab": [
      {
        "word": "consolidate",
        "pos": "v.",
        "ko": "통합하다, 합병하다",
        "phrase": "consolidate storage sites"
      },
      {
        "word": "disperse",
        "pos": "v.",
        "ko": "분산시키다, 흩어지다",
        "phrase": "disperse crowds / inventory"
      }
    ]
  },
  {
    "id": "v-k4-06",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · HR LETTER",
    "meta": "TO: All Staff  ·  FROM: CEO  ·  RE: Leadership Transition",
    "before": "After eighteen remarkable years leading our editorial board, Dr. Yun is retiring at the end of June. The trustees have selected deputy director Minji Han as his ",
    "after": " to guide the publishing house into its next chapter.",
    "highlight": "retiring at the end of June ... selected deputy director Minji Han as his",
    "clueKo": "전임자의 뒤를 잇는 \"후임자\" → successor (predecessor는 전임자)",
    "clueEn": "The person taking over a role next → \"successor\"",
    "obsCue": {
      "rule": "K4",
      "need": "successor"
    },
    "choices": [
      {
        "word": "successor",
        "feat": {
          "mod": "successor"
        },
        "ok": true
      },
      {
        "word": "predecessor",
        "feat": {
          "mod": "predecessor"
        }
      },
      {
        "word": "supervisor",
        "feat": {
          "mod": "supervisor"
        }
      },
      {
        "word": "sponsor",
        "feat": {
          "mod": "sponsor"
        }
      }
    ],
    "noteKo": "은퇴하는 리더의 뒤를 잇는 \"후임자\"는 successor, 앞선 \"전임자\"는 predecessor! 토익 인사 발령 공고 단골 쌍입니다.",
    "noteEn": "\"Successor\" follows a retiring leader; \"predecessor\" held the position earlier.",
    "vocab": [
      {
        "word": "successor",
        "pos": "n.",
        "ko": "후임자, 계승자",
        "phrase": "name a successor"
      },
      {
        "word": "predecessor",
        "pos": "n.",
        "ko": "전임자, 이전 모델",
        "phrase": "faster than its predecessor"
      }
    ]
  },
  {
    "id": "v-k4-07",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · EDITORIAL",
    "meta": "TO: Book Reviewers  ·  FROM: Publicity  ·  RE: Award Shortlist",
    "before": "Professor Kang’s biography of modern Korean architects earned glowing reviews from both academic journals and general weekend readers. Critics particularly praised her ",
    "after": " research and rare archival photographs.",
    "highlight": "earned glowing reviews ... research and rare archival photographs",
    "clueKo": "꼼꼼하고 빈틈없는, \"철저한\" → thorough (through와 스펠링 주의!)",
    "clueEn": "Careful, complete, and detailed → \"thorough\"",
    "obsCue": {
      "rule": "K4",
      "need": "thorough"
    },
    "choices": [
      {
        "word": "thorough",
        "feat": {
          "mod": "thorough"
        },
        "ok": true
      },
      {
        "word": "superficial",
        "feat": {
          "mod": "superficial"
        }
      },
      {
        "word": "hasty",
        "feat": {
          "mod": "hasty"
        }
      },
      {
        "word": "partial",
        "feat": {
          "mod": "partial"
        }
      }
    ],
    "noteKo": "조사·검토가 빈틈없이 \"철저한\"을 뜻하는 토익 빈출 형용사는 thorough입니다. (superficial은 피상적인/겉핥기식의)",
    "noteEn": "\"Thorough research / inspection\" means complete and painstakingly careful.",
    "vocab": [
      {
        "word": "thorough",
        "pos": "adj.",
        "ko": "철저한, 빈틈없는",
        "phrase": "thorough archival research"
      },
      {
        "word": "superficial",
        "pos": "adj.",
        "ko": "피상적인, 표면적인",
        "phrase": "only superficial damage"
      }
    ]
  },
  {
    "id": "v-k4-08",
    "tier": 2,
    "rule": "K4",
    "part": "vocab",
    "dept": "VOCAB · CONTRACT",
    "meta": "TO: Print Vendors  ·  FROM: Legal  ·  RE: Exclusive Licensing",
    "before": "Under our new distribution partnership with Harbor Books, no competing wholesaler may stock the numbered collector’s edition during its first ninety days. Harbor Books holds ",
    "after": " retail rights across all coastal provinces through September 30.",
    "highlight": "no competing wholesaler may stock ... retail rights",
    "clueKo": "타사를 배제한 \"독점적인\" 권리 → exclusive",
    "clueEn": "Sole / not shared with competitors → \"exclusive\"",
    "obsCue": {
      "rule": "K4",
      "need": "exclusive"
    },
    "choices": [
      {
        "word": "exclusive",
        "feat": {
          "mod": "exclusive"
        },
        "ok": true
      },
      {
        "word": "excessive",
        "feat": {
          "mod": "excessive"
        }
      },
      {
        "word": "inclusive",
        "feat": {
          "mod": "inclusive"
        }
      },
      {
        "word": "elusive",
        "feat": {
          "mod": "elusive"
        }
      }
    ],
    "noteKo": "경쟁사 없이 단독으로 갖는 \"독점적인 권리\"는 exclusive rights입니다. (excessive 과도한 / inclusive 포함하는과 구분!)",
    "noteEn": "\"Exclusive retail rights\" means sole rights not granted to competitors.",
    "vocab": [
      {
        "word": "exclusive",
        "pos": "adj.",
        "ko": "독점적인, 전용의",
        "phrase": "exclusive retail rights"
      },
      {
        "word": "excessive",
        "pos": "adj.",
        "ko": "과도한, 지나친",
        "phrase": "avoid excessive charges"
      }
    ]
  },
  {
    "id": "v-k5-01",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · FINANCE",
    "meta": "TO: Subscription Clients  ·  FROM: Billing Desk  ·  RE: Late Fee Policy",
    "before": "Because our automated payment portal experienced a brief outage over the holiday weekend, several clients could not pay on time. As a gesture of goodwill, our billing office has decided to ",
    "after": " all late-payment fees for accounts settled before May 10.",
    "highlight": "all late-payment fees",
    "clueKo": "수수료·권리·요건을 \"면제하다\" → waive (fees)",
    "clueEn": "Cancel or excuse a fee → \"waive\"",
    "obsCue": {
      "rule": "K5",
      "need": "waive"
    },
    "choices": [
      {
        "word": "waive",
        "feat": {
          "colloc": "waive"
        },
        "ok": true
      },
      {
        "word": "inflate",
        "feat": {
          "colloc": "inflate"
        }
      },
      {
        "word": "impose",
        "feat": {
          "colloc": "impose"
        }
      },
      {
        "word": "deprive",
        "feat": {
          "colloc": "deprive"
        }
      }
    ],
    "noteKo": "연체료나 수수료를 \"면제하다\"를 뜻하는 토익 최빈출 동사는 waive입니다. (impose는 부과하다로 정반대)",
    "noteEn": "\"Waive late-payment fees\" means excusing a charge (\"impose\" is the opposite).",
    "vocab": [
      {
        "word": "waive",
        "pos": "v.",
        "ko": "(수수료·권리를) 면제하다",
        "phrase": "waive late-payment fees"
      },
      {
        "word": "impose",
        "pos": "v.",
        "ko": "(세금·벌금을) 부과하다",
        "phrase": "impose a penalty fee"
      }
    ]
  },
  {
    "id": "v-k5-02",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · LOGISTICS",
    "meta": "TO: VIP Bookstores  ·  FROM: Express Fulfillment  ·  RE: Rush Printing",
    "before": "We understand your author signing event was moved forward by four days. Our night bindery crew has moved your 1,500-copy order to Priority Lane 1 to ",
    "after": " customs clearance and air-freight delivery before doors open.",
    "highlight": "moved your 1,500-copy order to Priority Lane 1",
    "clueKo": "절차·배송을 \"신속히 처리하다/앞당기다\" → expedite",
    "clueEn": "Speed up a shipment or process → \"expedite\"",
    "obsCue": {
      "rule": "K5",
      "need": "expedite"
    },
    "choices": [
      {
        "word": "expedite",
        "feat": {
          "colloc": "expedite"
        },
        "ok": true
      },
      {
        "word": "obstruct",
        "feat": {
          "colloc": "obstruct"
        }
      },
      {
        "word": "postpone",
        "feat": {
          "colloc": "postpone"
        }
      },
      {
        "word": "withhold",
        "feat": {
          "colloc": "withhold"
        }
      }
    ],
    "noteKo": "배송·통관·업무 처리를 \"신속히 앞당겨 처리하다\"는 토익 800+ 핵심 동사 expedite입니다.",
    "noteEn": "\"Expedite delivery / clearance\" means accelerating an urgent process.",
    "vocab": [
      {
        "word": "expedite",
        "pos": "v.",
        "ko": "신속히 처리하다, 촉진하다",
        "phrase": "expedite customs clearance"
      },
      {
        "word": "withhold",
        "pos": "v.",
        "ko": "보류하다, 주지 않고 두다",
        "phrase": "withhold final payment"
      }
    ]
  },
  {
    "id": "v-k5-03",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · OPERATIONS",
    "meta": "TO: Plant Supervisors  ·  FROM: Facilities  ·  RE: Summer Cooling Upgrade",
    "before": "Extended heat waves last July raised pressroom humidity and caused subtle curling on newsprint rolls. Installing two high-efficiency dehumidifiers next week should ",
    "after": " paper-jam disruptions during peak afternoon shifts.",
    "highlight": "paper-jam disruptions",
    "clueKo": "문제·고통·혼잡을 \"완화하다/덜다\" → alleviate",
    "clueEn": "Reduce or ease a problem → \"alleviate\"",
    "obsCue": {
      "rule": "K5",
      "need": "alleviate"
    },
    "choices": [
      {
        "word": "alleviate",
        "feat": {
          "colloc": "alleviate"
        },
        "ok": true
      },
      {
        "word": "aggravate",
        "feat": {
          "colloc": "aggravate"
        }
      },
      {
        "word": "fabricate",
        "feat": {
          "colloc": "fabricate"
        }
      },
      {
        "word": "duplicate",
        "feat": {
          "colloc": "duplicate"
        }
      }
    ],
    "noteKo": "문제나 부담을 \"완화하다\"는 alleviate입니다. (aggravate는 악화시키다로 반의어)",
    "noteEn": "\"Alleviate disruptions\" means easing a problem (\"aggravate\" makes it worse).",
    "vocab": [
      {
        "word": "alleviate",
        "pos": "v.",
        "ko": "(문제·부담을) 완화하다",
        "phrase": "alleviate disruptions / traffic"
      },
      {
        "word": "aggravate",
        "pos": "v.",
        "ko": "악화시키다",
        "phrase": "aggravate the shortage"
      }
    ]
  },
  {
    "id": "v-k5-04",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · LEGAL",
    "meta": "TO: Licensing Desk  ·  FROM: Contracts Team  ·  RE: Translation Rights",
    "before": "Before signing the Japanese translation contract with Kyoto Press, please double-check Section 4 on royalty dates. The revised agreement clearly ",
    "after": " that quarterly sales statements must be audited and transmitted within thirty days.",
    "highlight": "Section 4 ... clearly ... that quarterly sales statements must",
    "clueKo": "계약서·규정이 조건을 \"명시하다/규정하다\" → stipulates",
    "clueEn": "State a binding requirement in a contract → \"stipulates\"",
    "obsCue": {
      "rule": "K5",
      "need": "stipulates"
    },
    "choices": [
      {
        "word": "stipulates",
        "feat": {
          "colloc": "stipulates"
        },
        "ok": true
      },
      {
        "word": "speculates",
        "feat": {
          "colloc": "speculates"
        }
      },
      {
        "word": "fluctuates",
        "feat": {
          "colloc": "fluctuates"
        }
      },
      {
        "word": "hesitates",
        "feat": {
          "colloc": "hesitates"
        }
      }
    ],
    "noteKo": "계약서나 정책이 의무 조건을 \"명시하다/규정하다\"는 stipulate(that ~)입니다. (speculate는 추측하다)",
    "noteEn": "Contracts \"stipulate\" binding terms; \"speculate\" means merely guessing.",
    "vocab": [
      {
        "word": "stipulate",
        "pos": "v.",
        "ko": "(계약·규정에) 명시하다, 규정하다",
        "phrase": "the contract stipulates that"
      },
      {
        "word": "speculate",
        "pos": "v.",
        "ko": "추측하다, 투기하다",
        "phrase": "analysts speculate on rates"
      }
    ]
  },
  {
    "id": "v-k5-05",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · AUDIT",
    "meta": "TO: Senior Reviewers  ·  FROM: Editorial Board  ·  RE: Medical Fact-Check",
    "before": "Because dosage tables in our pharmacology handbook will be used by nursing students nationwide, even a single misplaced decimal point is unacceptable. Two specialists will ",
    "after": " every chart and citation before the manuscript is cleared for press.",
    "highlight": "even a single misplaced decimal point is unacceptable",
    "clueKo": "오류를 찾기 위해 \"면밀히 검토하다\" → scrutinize",
    "clueEn": "Examine closely and thoroughly → \"scrutinize\"",
    "obsCue": {
      "rule": "K5",
      "need": "scrutinize"
    },
    "choices": [
      {
        "word": "scrutinize",
        "feat": {
          "colloc": "scrutinize"
        },
        "ok": true
      },
      {
        "word": "neglect",
        "feat": {
          "colloc": "neglect"
        }
      },
      {
        "word": "improvise",
        "feat": {
          "colloc": "improvise"
        }
      },
      {
        "word": "abbreviate",
        "feat": {
          "colloc": "abbreviate"
        }
      }
    ],
    "noteKo": "문서·수치·계약을 \"면밀히 정밀 검토하다\"를 뜻하는 핵심 동사는 scrutinize입니다.",
    "noteEn": "\"Scrutinize every chart\" means inspecting with extreme care.",
    "vocab": [
      {
        "word": "scrutinize",
        "pos": "v.",
        "ko": "면밀히 검토하다, 정밀 조사하다",
        "phrase": "scrutinize every figure"
      },
      {
        "word": "citation",
        "pos": "n.",
        "ko": "인용, 출처 표기",
        "phrase": "verify academic citations"
      }
    ]
  },
  {
    "id": "v-k5-06",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · PARTNERSHIP",
    "meta": "TO: Regional Distributors  ·  FROM: Sales Ops  ·  RE: Seasonal Staffing",
    "before": "Holiday textbook orders double our normal daily packing volume between November 15 and December 20. To keep overnight dispatch on time, we will ",
    "after": " our full-time warehouse crew with twenty trained seasonal packers.",
    "highlight": "our full-time warehouse crew with twenty trained seasonal packers",
    "clueKo": "기존 인력·수입을 \"보강하다/늘리다\" → augment (A with B)",
    "clueEn": "Increase or supplement existing staff/supply → \"augment\"",
    "obsCue": {
      "rule": "K5",
      "need": "augment"
    },
    "choices": [
      {
        "word": "augment",
        "feat": {
          "colloc": "augment"
        },
        "ok": true
      },
      {
        "word": "diminish",
        "feat": {
          "colloc": "diminish"
        }
      },
      {
        "word": "abolish",
        "feat": {
          "colloc": "abolish"
        }
      },
      {
        "word": "suspend",
        "feat": {
          "colloc": "suspend"
        }
      }
    ],
    "noteKo": "기존 인력·예산·수입을 추가로 \"늘리다/보강하다\"는 augment입니다. (diminish는 줄이다)",
    "noteEn": "\"Augment the crew with seasonal packers\" means expanding existing capacity.",
    "vocab": [
      {
        "word": "diminish",
        "pos": "v.",
        "ko": "줄어들다, 감소시키다",
        "phrase": "diminish in value"
      },
      {
        "word": "suspend",
        "pos": "v.",
        "ko": "일시 중단하다",
        "phrase": "temporarily suspend service"
      }
    ]
  },
  {
    "id": "v-k5-07",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · HR UPDATE",
    "meta": "TO: All Employees  ·  FROM: Training Office  ·  RE: Certification Bonus",
    "before": "Editors who pass the accredited copy-editing exam bring measurable quality gains to our technical imprint. To reward dedication, the company will ",
    "after": " all exam registration fees and grant two paid study days before the test.",
    "highlight": "all exam registration fees and grant two paid study days",
    "clueKo": "비용을 회사가 \"부담하다/지원하다\" → cover / subsidize (여기선 subsidize)",
    "clueEn": "Financially support or pay part/all of a cost → \"subsidize\"",
    "obsCue": {
      "rule": "K5",
      "need": "subsidize"
    },
    "choices": [
      {
        "word": "subsidize",
        "feat": {
          "colloc": "subsidize"
        },
        "ok": true
      },
      {
        "word": "penalize",
        "feat": {
          "colloc": "penalize"
        }
      },
      {
        "word": "jeopardize",
        "feat": {
          "colloc": "jeopardize"
        }
      },
      {
        "word": "monopolize",
        "feat": {
          "colloc": "monopolize"
        }
      }
    ],
    "noteKo": "회사나 정부가 비용을 \"보조하다/지원하다\"는 subsidize입니다. (jeopardize 위태롭게 하다 / penalize 불이익을 주다 구분!)",
    "noteEn": "\"Subsidize exam fees\" means helping pay for them (\"jeopardize\" means endangering).",
    "vocab": [
      {
        "word": "subsidize",
        "pos": "v.",
        "ko": "(비용을) 보조하다, 지원하다",
        "phrase": "subsidize training fees"
      },
      {
        "word": "jeopardize",
        "pos": "v.",
        "ko": "위태롭게 하다, 손상시키다",
        "phrase": "jeopardize the deadline"
      }
    ]
  },
  {
    "id": "v-k5-08",
    "tier": 2,
    "rule": "K5",
    "part": "vocab",
    "dept": "VOCAB · DELIVERY",
    "meta": "TO: Bookstore Clients  ·  FROM: Logistics  ·  RE: Signed Delivery Note",
    "before": "Every pallet leaving our central hub is sealed with tamper-evident strapping and weighed before dispatch. Upon arrival, your receiving clerk should sign the manifest to ",
    "after": " that all cartons arrived intact and free of transit damage.",
    "highlight": "sign the manifest to ... that all cartons arrived intact",
    "clueKo": "수령·사실을 공식 \"인정하다/확인하다\" → acknowledge",
    "clueEn": "Confirm receipt or state officially → \"acknowledge\"",
    "obsCue": {
      "rule": "K5",
      "need": "acknowledge"
    },
    "choices": [
      {
        "word": "acknowledge",
        "feat": {
          "colloc": "acknowledge"
        },
        "ok": true
      },
      {
        "word": "contradict",
        "feat": {
          "colloc": "contradict"
        }
      },
      {
        "word": "overlook",
        "feat": {
          "colloc": "overlook"
        }
      },
      {
        "word": "postpone",
        "feat": {
          "colloc": "postpone"
        }
      }
    ],
    "noteKo": "서류·물품의 수령이나 사실을 공식적으로 \"확인하다/인정하다\"는 토익 비즈니스 필수 동사 acknowledge입니다.",
    "noteEn": "\"Acknowledge that cartons arrived intact\" means officially confirming receipt/condition.",
    "vocab": [
      {
        "word": "acknowledge",
        "pos": "v.",
        "ko": "(수령·사실을) 확인하다, 인정하다",
        "phrase": "acknowledge receipt of payment"
      },
      {
        "word": "intact",
        "pos": "adj.",
        "ko": "손상되지 않은, 온전한",
        "phrase": "cartons arrived intact"
      }
    ]
  }
];

  const WORDBOOK = [];
  const seenWords = new Set();
  for (const item of BANK) {
    for (const v of item.vocab || []) {
      const key = v.word.toLowerCase();
      if (seenWords.has(key)) continue;
      seenWords.add(key);
      WORDBOOK.push({ ...v, tier: item.tier, rule: item.rule });
    }
  }

  const clone = (v) => JSON.parse(JSON.stringify(v));
  const cap = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function shuffle(arr, rand) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function buildDeck(deckTier, docsCount, rand) {
    const pool = BANK.filter((item) => item.tier === deckTier);
    const perRule = Math.floor(docsCount / config.rules.length);
    const chosen = [];
    const extras = [];
    for (const rule of config.rules) {
      const group = shuffle(pool.filter((item) => item.rule === rule), rand);
      for (let i = 0; i < perRule && i < group.length; i++) chosen.push(group[i]);
      for (let i = perRule; i < group.length; i++) extras.push(group[i]);
    }
    const need = Math.max(0, docsCount - chosen.length);
    const bonus = shuffle(extras, rand).slice(0, need);
    const ordered = shuffle([...chosen, ...bonus], rand);
    return ordered.map((item) => {
      const shuffledChoices = shuffle(item.choices, rand);
      const answerIndex = shuffledChoices.findIndex((c) => c.ok);
      return {
        id: item.id,
        tier: item.tier,
        rule: item.rule,
        part: item.part,
        dept: item.dept,
        meta: item.meta,
        before: item.before,
        after: item.after,
        highlight: item.highlight,
        clueKo: item.clueKo,
        clueEn: item.clueEn,
        obsCue: clone(item.obsCue),
        choices: shuffledChoices.map((c) => ({ word: c.word, feat: clone(c.feat) })),
        answerIndex,
        answerWord: shuffledChoices[answerIndex].word,
        noteKo: item.noteKo,
        noteEn: item.noteEn,
        vocab: clone(item.vocab || []),
      };
    });
  }

  function makeState(seed, tier, rand) {
    const spec = TIERS[tier] ?? TIERS[2];
    const deck = buildDeck(spec.deckTier, spec.docs, rand);
    const ruleStats = {};
    for (const r of config.rules) ruleStats[r] = { right: 0, total: 0 };
    const shiftVocab = [];
    const seen = new Set();
    for (const d of deck) {
      for (const v of d.vocab) {
        if (!seen.has(v.word.toLowerCase())) {
          seen.add(v.word.toLowerCase());
          shiftVocab.push({ ...v, rule: d.rule });
        }
      }
    }
    return {
      seed,
      tier: spec.id,
      tierLabel: spec.label,
      totalDocs: spec.docs,
      target: spec.target,
      timeMax: spec.time,
      time: spec.time,
      maxClaims: spec.maxClaims,
      claims: 0,
      docIndex: 0,
      good: 0,
      bad: 0,
      streak: 0,
      maxStreak: 0,
      inspected: false,
      inspectCount: 0,
      last: '',
      notice: '',
      lastFailure: '',
      lastRuling: null,
      solvedIds: [],
      events: [],
      ok: true,
      streakBonus: false,
      ruleStats,
      mistakes: [],
      shiftVocab,
      current: deck[0],
      future: deck.slice(1),
    };
  }

  function status(S) {
    if (S.claims >= S.maxClaims) return 'lost';
    if (S.docIndex >= S.totalDocs) return S.good >= S.target ? 'won' : 'lost';
    if (S.time <= 0) return S.good >= S.target ? 'won' : 'lost';
    return 'playing';
  }

  function actions(S) {
    const list = [0, 1, 2, 3].map((i) => ({
      id: 'block-' + i,
      type: 'block',
      label: S.current?.choices[i]?.word ?? ('block-' + i),
    }));
    if (!S.inspected && S.time > config.inspectCost) {
      list.push({ id: 'inspect', type: 'inspect', label: 'Inspect' });
    }
    list.push({ id: 'wait', type: 'wait', idle: true, label: 'Wait' });
    return list;
  }

  function tags(S, a) {
    if (!S.current) return [];
    if (a.id === 'wait' || a.id === 'inspect') return [];
    if (a.id.startsWith('block-')) {
      const idx = Number(a.id.slice(6));
      const right = idx === S.current.answerIndex;
      return [`${S.current.rule}:${right ? 'follow' : 'violate'}`];
    }
    return [];
  }

  function apply(S, a) {
    const doc = S.current;
    S.streakBonus = false;
    S.last = a.id;

    if (a.id === 'inspect') {
      S.time = Math.max(0, S.time - config.inspectCost);
      S.inspected = true;
      S.inspectCount += 1;
      S.ok = true;
      S.notice = 'inspected';
      S.events = ['inspected'];
      return;
    }

    if (a.id === 'wait') {
      S.time = Math.max(0, S.time - config.waitCost);
      S.ok = false;
      S.notice = 'timeSpent';
      S.events = ['timeSpent'];
      if (S.time <= 0 && S.good < S.target) S.lastFailure = 'outOfTime';
      return;
    }

    if (a.id.startsWith('block-') && doc) {
      const idx = Number(a.id.slice(6));
      const picked = doc.choices[idx]?.word ?? '';
      const right = idx === doc.answerIndex;
      S.ruleStats[doc.rule].total += 1;

      if (right) {
        S.time = Math.max(0, S.time - config.stampCost);
        S.good += 1;
        S.streak += 1;
        if (S.streak > S.maxStreak) S.maxStreak = S.streak;
        S.ruleStats[doc.rule].right += 1;
        S.solvedIds.push(doc.id);
        if (S.streak > 0 && S.streak % config.streakInterval === 0 && S.docIndex + 1 < S.totalDocs) {
          S.time = Math.min(S.timeMax, S.time + 1);
          S.streakBonus = true;
        }
        S.ok = true;
        S.notice = S.streakBonus ? 'streakBonus' : 'approved';
        S.events = [S.notice];
      } else {
        S.time = Math.max(0, S.time - config.reworkCost);
        S.bad += 1;
        S.claims += 1;
        S.streak = 0;
        S.ok = false;
        S.notice = 'rework';
        S.events = ['rework'];
        S.mistakes.push({
          id: doc.id,
          dept: doc.dept,
          part: doc.part,
          rule: doc.rule,
          before: doc.before,
          after: doc.after,
          picked,
          correct: doc.answerWord,
          noteKo: doc.noteKo,
          noteEn: doc.noteEn,
        });
      }

      S.lastRuling = {
        ok: right,
        rule: doc.rule,
        picked,
        correct: doc.answerWord,
        noteKo: doc.noteKo,
        noteEn: doc.noteEn,
      };

      S.docIndex += 1;
      S.inspected = false;
      if (S.future.length) {
        S.current = S.future.shift();
      } else {
        S.current = null;
      }

      if (S.claims >= S.maxClaims) S.lastFailure = 'tooManyClaims';
      else if (S.time <= 0 && S.good < S.target) S.lastFailure = 'outOfTime';
      else if (S.docIndex >= S.totalDocs && S.good < S.target) S.lastFailure = 'quotaMissed';
    }
  }

  function observe(S) {
    const doc = S.current;
    return {
      tier: S.tier,
      docIndex: S.docIndex,
      totalDocs: S.totalDocs,
      good: S.good,
      bad: S.bad,
      claims: S.claims,
      maxClaims: S.maxClaims,
      target: S.target,
      time: S.time,
      streak: S.streak,
      inspected: S.inspected,
      part: doc ? doc.part : 'done',
      cueRule: doc ? doc.obsCue.rule : 'none',
      cueNeed: doc ? doc.obsCue.need : '',
      blocks: doc
        ? doc.choices.map((c) => ({
            word: c.word,
            pos: c.feat.pos || '',
            agr: c.feat.agr || '',
            cat: c.feat.cat || '',
            mod: c.feat.mod || '',
            colloc: c.feat.colloc || '',
          }))
        : [],
    };
  }

  function phase(S) {
    if (S.docIndex < 5) return 'opening';
    if (S.docIndex < 10) return 'rush';
    return 'deadline';
  }

  window.GAME_RULES = {
    config,
    tiers: TIERS,
    wordbook: WORDBOOK,
    bankStats: {
      total: BANK.length,
      perDeck: [40, 40, 40],
      vocabCount: WORDBOOK.length,
    },
    setBrowserTier(tier) {
      const idx = Number(tier);
      if (idx === 0 || idx === 1 || idx === 2 || idx === 3) config.browserTier = idx;
    },
    init(seed, tools) {
      return makeState(seed, config.browserTier, tools.rand);
    },
    status,
    actions,
    apply,
    tags,
    phase,
    progress(S) {
      return cap(S.good / S.target, 0, 1);
    },
    env: {
      observe,
      task({ difficulty }, random) {
        const tier = difficulty === 0 ? 0 : difficulty === 2 ? 2 : 1;
        return { tier, offset: 1 + Math.floor(random() * 997) };
      },
      setup(S, task) {
        let word = (S.seed ^ Math.imul(task.spec.offset, 2654435761)) >>> 0;
        const random = () => {
          word = (Math.imul(word, 1664525) + 1013904223) >>> 0;
          return word / 4294967296;
        };
        Object.assign(S, makeState(S.seed, task.spec.tier, random));
      },
      verify(S) {
        const outcome = status(S);
        return {
          success: outcome === 'won',
          outcome,
          score: S.good,
          metrics: {
            approved: S.good,
            claims: S.claims,
            target: S.target,
            maxStreak: S.maxStreak,
            timeLeft: S.time,
          },
        };
      },
      counterfactual(S) {
        const copy = clone(S);
        copy._rng = (copy._rng ^ 0x5a5a5a5a) >>> 0;
        if (copy.future.length > 1) {
          copy.future = [copy.future[copy.future.length - 1], ...copy.future.slice(0, -1)];
        }
        return [copy];
      },
    },
  };
})();
