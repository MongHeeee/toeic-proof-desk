// Proof Desk v0.4.0 — Pure deterministic long-form TOEIC RC Part 6/7 + Vocab Drill rules engine.
// Runs identically in browser (window.__GA__) and headless Node VM (ga env).
(() => {
  const TIERS = [
    { id: 0, label: 'Warmup', deckTier: 0, docs: 12, target: 3, time: 34, maxClaims: 10 },
    { id: 1, label: '600-700', deckTier: 0, docs: 12, target: 9, time: 28, maxClaims: 3 },
    { id: 2, label: '750-850', deckTier: 1, docs: 12, target: 10, time: 24, maxClaims: 3 },
    { id: 3, label: 'Vocab', deckTier: 2, docs: 12, target: 9, time: 26, maxClaims: 3 },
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

  // 45 full multi-sentence TOEIC RC business memos/emails:
  // 15 for deckTier 0 (600-700 기초), 15 for deckTier 1 (750-850 실전), 15 for deckTier 2 (핵심 어휘 특훈).
  const BANK = [
    // ==================== DECK 0 (600-700 기초) ====================
    {
      id: 't0-k1-01', tier: 0, rule: 'K1', part: 'part6', dept: 'HR MEMO',
      meta: 'TO: All Staff  ·  FROM: Payroll Office  ·  RE: Annual Transit Stipend',
      before: 'Beginning next month, Alder Publishing will expand its commuter benefit program to cover regional rail passes as well as subway cards. Eligible employees may claim up to $140 per month for work-related travel. To enroll for the May billing cycle, please submit your signed ',
      after: ' to the payroll office before 5:00 P.M. this Friday. Late forms will still be accepted, but reimbursements will begin in June instead.',
      highlight: 'your signed',
      clueKo: '소유격(your) + 분사(signed) 뒤 목적어 → 명사 자리',
      clueEn: 'Object slot after "your signed" → Noun required',
      obsCue: { rule: 'K1', need: 'noun' },
      choices: [
        { word: 'application', feat: { pos: 'noun' }, ok: true },
        { word: 'apply', feat: { pos: 'verb' } },
        { word: 'applicable', feat: { pos: 'adj' } },
        { word: 'applicably', feat: { pos: 'adv' } },
      ],
      noteKo: '소유격(your)과 형용사적 분사(signed) 뒤 목적어 자리에는 명사 application이 필요합니다.',
      noteEn: 'After determiner "your signed", the direct object slot requires the noun "application".',
      vocab: [
        { word: 'stipend', pos: 'n.', ko: '정기 수당, 보조금', phrase: 'annual transit stipend' },
        { word: 'enroll', pos: 'v.', ko: '등록하다, 가입하다', phrase: 'enroll for the billing cycle' },
      ],
    },
    {
      id: 't0-k1-02', tier: 0, rule: 'K1', part: 'part6', dept: 'CLIENT EMAIL',
      meta: 'TO: M. Lin, Harbor Books  ·  FROM: Fulfillment Desk  ·  RE: Order #4812',
      before: 'Thank you for letting us know that two pallets of hardcover catalogs arrived with damp outer wrapping yesterday morning. As soon as your warehouse photos reached our desk, our logistics team responded ',
      after: ' to arrange a replacement shipment at no extra cost. A courier van is scheduled to deliver the fresh boxes by 10:30 A.M. tomorrow and collect the damaged cartons at the same time.',
      highlight: 'responded',
      clueKo: '동사(responded) 뒤 수식 → 부사 자리',
      clueEn: 'Modifies the verb "responded" → Adverb required',
      obsCue: { rule: 'K1', need: 'adv' },
      choices: [
        { word: 'promptly', feat: { pos: 'adv' }, ok: true },
        { word: 'prompt', feat: { pos: 'adj' } },
        { word: 'promptness', feat: { pos: 'noun' } },
        { word: 'prompted', feat: { pos: 'verb' } },
      ],
      noteKo: '자동사 responded를 수식하는 자리이므로 부사 promptly(신속하게)가 정답입니다.',
      noteEn: 'Use the adverb "promptly" to modify the verb "responded".',
      vocab: [
        { word: 'promptly', pos: 'adv.', ko: '신속하게, 즉시', phrase: 'respond promptly to an inquiry' },
        { word: 'replacement', pos: 'n.', ko: '교체품, 대체', phrase: 'arrange a replacement shipment' },
      ],
    },
    {
      id: 't0-k1-03', tier: 0, rule: 'K1', part: 'part6', dept: 'SAFETY NOTICE',
      meta: 'TO: Plant Visitors & Contractors  ·  FROM: Operations  ·  RE: Press Floor Access',
      before: 'Over the past quarter, our bindery and offset press rooms have installed faster paper feeders and automated cutting lines. Because heavy pallets move continuously between loading bays, wearing a high-visibility identification badge is ',
      after: ' for all visitors entering the printing floor. Temporary passes can be collected from the security desk in the main lobby upon presenting a photo ID.',
      highlight: 'is',
      clueKo: 'be동사(is) 뒤 주격보어 → 형용사 자리',
      clueEn: 'Subject complement after linking verb "is" → Adjective',
      obsCue: { rule: 'K1', need: 'adj' },
      choices: [
        { word: 'mandatory', feat: { pos: 'adj' }, ok: true },
        { word: 'mandate', feat: { pos: 'noun' } },
        { word: 'mandatorily', feat: { pos: 'adv' } },
        { word: 'mandating', feat: { pos: 'verb' } },
      ],
      noteKo: 'be동사(is) 뒤에서 주어를 설명하는 주격보어 자리이므로 형용사 mandatory(필수적인)가 필요합니다.',
      noteEn: 'After linking verb "is", the subject complement requires the adjective "mandatory".',
      vocab: [
        { word: 'mandatory', pos: 'adj.', ko: '의무적인, 필수의', phrase: 'mandatory for all visitors' },
        { word: 'contractor', pos: 'n.', ko: '계약업체, 도급업자', phrase: 'visitors and contractors' },
      ],
    },
    {
      id: 't0-k2-01', tier: 0, rule: 'K2', part: 'part6', dept: 'TRAINING NOTICE',
      meta: 'TO: Branch Coordinators  ·  FROM: Learning & Dev  ·  RE: Spring Workshops',
      before: 'This spring we are offering hands-on sessions covering spreadsheet automation, client correspondence, and quality assurance. Sessions are held in small groups so every attendee can practice on a workstation. The updated schedule of regional workshops ',
      after: ' posted on the staff portal every Monday morning at 8:00 A.M. Please remind new hires to reserve a seat at least three days in advance.',
      highlight: 'The updated schedule ... every Monday morning',
      clueKo: '핵심 주어 The updated schedule(단수) + every Monday(현재 수동)',
      clueEn: 'Head noun "schedule" (singular) + recurring habit → Present passive',
      obsCue: { rule: 'K2', need: 'sg-pres' },
      choices: [
        { word: 'is', feat: { agr: 'sg-pres' }, ok: true },
        { word: 'are', feat: { agr: 'pl-pres' } },
        { word: 'were', feat: { agr: 'pl-past' } },
        { word: 'being', feat: { agr: 'nonfinite' } },
      ],
      noteKo: '전치사구(of regional workshops)를 빼면 단수 주어 The updated schedule이고, 반복 습관(every Monday)이므로 단수 현재 is가 맞습니다.',
      noteEn: 'Ignore "of regional workshops": singular subject "schedule" with "every Monday" takes "is".',
      vocab: [
        { word: 'correspondence', pos: 'n.', ko: '서신, 업무 연락', phrase: 'client correspondence' },
        { word: 'in advance', pos: 'phr.', ko: '미리, 사전에', phrase: 'reserve a seat in advance' },
      ],
    },
    {
      id: 't0-k2-02', tier: 0, rule: 'K2', part: 'part6', dept: 'DISPATCH REPORT',
      meta: 'TO: Quality Control  ·  FROM: East Depot  ·  RE: Storm Damage Audit',
      before: 'Heavy rain flooded the exterior loading dock shortly after Truck #14 unloaded its afternoon run. To verify whether moisture reached any boxed textbooks, all damp parcels ',
      after: ' by the warehouse supervisor yesterday afternoon before leaving the bay. Fortunately, the inner plastic liners protected the books, and every single title passed final inspection.',
      highlight: 'by the warehouse supervisor yesterday afternoon',
      clueKo: '복수 주어 + by 행위자 + yesterday → 과거 수동태',
      clueEn: 'Plural subject + "by" agent + "yesterday" → Past passive',
      obsCue: { rule: 'K2', need: 'pl-past-pass' },
      choices: [
        { word: 'were inspected', feat: { agr: 'pl-past-pass' }, ok: true },
        { word: 'inspected', feat: { agr: 'past-act' } },
        { word: 'have inspected', feat: { agr: 'perf-act' } },
        { word: 'was inspected', feat: { agr: 'sg-past-pass' } },
      ],
      noteKo: '복수 주어 all damp parcels가 점검을 "받은" 수동 관계(by ~)이고 과거 시점 yesterday이므로 were inspected가 정답입니다.',
      noteEn: 'Plural subject + "by" agent + past marker "yesterday" requires "were inspected".',
      vocab: [
        { word: 'verify', pos: 'v.', ko: '확인하다, 검증하다', phrase: 'verify whether moisture reached' },
        { word: 'inspection', pos: 'n.', ko: '점검, 검사', phrase: 'pass final inspection' },
      ],
    },
    {
      id: 't0-k2-03', tier: 0, rule: 'K2', part: 'part6', dept: 'DESIGN UPDATE',
      meta: 'TO: Retail Partners  ·  FROM: Product Studio  ·  RE: Eco Packaging Line',
      before: 'Retailers across Europe and East Asia have asked for lighter retail cartons that lower shipping emissions without sacrificing shelf durability. Since last October, our design studio ',
      after: ' four recycled-board packaging lines specifically for international export orders. Sample kits are now available to request through your regional account representative.',
      highlight: 'Since last October',
      clueKo: 'Since + 과거 시점 → 현재완료 능동태',
      clueEn: '"Since + past point" + direct object → Present perfect active',
      obsCue: { rule: 'K2', need: 'sg-perf-act' },
      choices: [
        { word: 'has launched', feat: { agr: 'sg-perf-act' }, ok: true },
        { word: 'launched', feat: { agr: 'past-act' } },
        { word: 'will launch', feat: { agr: 'fut-act' } },
        { word: 'launching', feat: { agr: 'nonfinite' } },
      ],
      noteKo: 'Since last October는 과거부터 현재까지의 지속/완료를 나타내므로 단수 주어에 맞는 현재완료 has launched를 씁니다.',
      noteEn: '"Since last October" pairs with present perfect "has launched" (with direct object).',
      vocab: [
        { word: 'durability', pos: 'n.', ko: '내구성', phrase: 'without sacrificing durability' },
        { word: 'representative', pos: 'n.', ko: '담당자, 대리인', phrase: 'account representative' },
      ],
    },
    {
      id: 't0-k3-01', tier: 0, rule: 'K3', part: 'part6', dept: 'LOGISTICS MEMO',
      meta: 'TO: Regional Managers  ·  FROM: Fleet Dispatch  ·  RE: Weekly Delivery Summary',
      before: 'Strong coastal winds slowed highway traffic along Route 9 throughout Wednesday morning, forcing several freight companies to postpone morning drop-offs. ',
      after: ' the sudden rainstorm, all twelve of our courier vans reached their bookstore destinations ahead of schedule. We appreciate the extra planning our drivers put into choosing inland bypass roads.',
      highlight: 'the sudden rainstorm,',
      clueKo: '동사 없는 명사구(the sudden rainstorm) 앞 → 양보 전치사',
      clueEn: 'Before noun phrase (no verb) → Concessive preposition',
      obsCue: { rule: 'K3', need: 'prep-concessive' },
      choices: [
        { word: 'Despite', feat: { cat: 'prep-concessive' }, ok: true },
        { word: 'Although', feat: { cat: 'conj-concessive' } },
        { word: 'Even though', feat: { cat: 'conj-concessive' } },
        { word: 'Whereas', feat: { cat: 'conj-contrast' } },
      ],
      noteKo: '빈칸 뒤에 동사 없는 명사구(the sudden rainstorm)만 오므로 전치사 Despite가 정답입니다.',
      noteEn: '"The sudden rainstorm" is a noun phrase, so use preposition "Despite" rather than "Although".',
      vocab: [
        { word: 'postpone', pos: 'v.', ko: '연기하다, 미루다', phrase: 'postpone morning drop-offs' },
        { word: 'ahead of schedule', pos: 'phr.', ko: '예정보다 앞서', phrase: 'arrive ahead of schedule' },
      ],
    },
    {
      id: 't0-k3-02', tier: 0, rule: 'K3', part: 'part6', dept: 'SERVICE NOTICE',
      meta: 'TO: Freight Clients  ·  FROM: Customer Care  ·  RE: Route Advisory #22',
      before: 'Customers awaiting deliveries in the southern valley may notice a slight update on their live tracking pages this morning. Our overnight freight truck was rerouted via the northern bridge ',
      after: ' the coastal highway was closed for emergency surface repairs. All scheduled morning drop-offs are still expected to arrive before 2:00 P.M.',
      highlight: 'the coastal highway was closed',
      clueKo: '주어 + 동사(절) 앞 → 이유 접속사',
      clueEn: 'Before full clause (S+V) → Causal conjunction',
      obsCue: { rule: 'K3', need: 'conj-cause' },
      choices: [
        { word: 'because', feat: { cat: 'conj-cause' }, ok: true },
        { word: 'because of', feat: { cat: 'prep-cause' } },
        { word: 'due to', feat: { cat: 'prep-cause' } },
        { word: 'owing to', feat: { cat: 'prep-cause' } },
      ],
      noteKo: '빈칸 뒤에 주어(the coastal highway) + 동사(was closed) 완전한 절이 이어지므로 접속사 because가 정답입니다.',
      noteEn: 'A full clause ("the coastal highway was closed") requires conjunction "because".',
      vocab: [
        { word: 'reroute', pos: 'v.', ko: '우회시키다, 경로를 변경하다', phrase: 'rerouted via the northern bridge' },
        { word: 'advisory', pos: 'n.', ko: '안내문, 주의보', phrase: 'route advisory' },
      ],
    },
    {
      id: 't0-k3-03', tier: 0, rule: 'K3', part: 'part6', dept: 'FACILITIES MEMO',
      meta: 'TO: All Building Tenants  ·  FROM: Property Office  ·  RE: Parking Garage Work',
      before: 'Contractors will begin sealing the concrete deck on Levels 2 and 3 of the main parking garage next Monday at 7:00 A.M. To avoid paint fumes and heavy machinery, staff members may park free of charge in Lot B ',
      after: ' the main garage undergoes resurfacing. Normal badge entry to the indoor garage will resume at 6:00 A.M. on Friday.',
      highlight: 'the main garage undergoes',
      clueKo: '주어 + 동사(절) 동시 기간 → 접속사 while',
      clueEn: 'Before ongoing clause (S+V) → Conjunction "while"',
      obsCue: { rule: 'K3', need: 'conj-time' },
      choices: [
        { word: 'while', feat: { cat: 'conj-time' }, ok: true },
        { word: 'during', feat: { cat: 'prep-time' } },
        { word: 'within', feat: { cat: 'prep-range' } },
        { word: 'throughout', feat: { cat: 'prep-time' } },
      ],
      noteKo: '빈칸 뒤에 주어(the main garage) + 동사(undergoes) 절이 오므로 전치사 during이 아니라 접속사 while이 정답입니다.',
      noteEn: 'Because a subject + verb clause follows, use conjunction "while" instead of preposition "during".',
      vocab: [
        { word: 'undergo', pos: 'v.', ko: '겪다, (보수·검사를) 받다', phrase: 'undergo resurfacing' },
        { word: 'resume', pos: 'v.', ko: '재개하다', phrase: 'normal entry will resume' },
      ],
    },
    {
      id: 't0-k4-01', tier: 0, rule: 'K4', part: 'part6', dept: 'IT MAINTENANCE',
      meta: 'TO: Editorial Floor  ·  FROM: Tech Support  ·  RE: Second-Floor Printer',
      before: 'Technicians are replacing the worn fuser roller inside our primary second-floor laser printer this morning, so the device will remain offline until 3:00 P.M. ',
      after: ', please route any urgent client contracts and galley proofs to the high-speed copier near the third-floor staircase. We will send an all-clear alert as soon as test prints look crisp.',
      highlight: 'remain offline until 3:00 P.M.',
      clueKo: '앞 문장(프린터 중단) → 대안 안내(결과) 연결 부사',
      clueEn: 'Outage in sentence 1 → Practical consequence in sentence 2',
      obsCue: { rule: 'K4', need: 'trans-result' },
      choices: [
        { word: 'Therefore', feat: { mod: 'trans-result' }, ok: true },
        { word: 'However', feat: { mod: 'trans-contrast' } },
        { word: 'Otherwise', feat: { mod: 'trans-alt' } },
        { word: 'Similarly', feat: { mod: 'trans-sim' } },
      ],
      noteKo: '앞 문장의 원인(2층 프린터 점검 중단)에 따른 자연스러운 대안(3층 복사기 이용)을 연결하므로 Therefore가 정답입니다.',
      noteEn: 'The second sentence gives the direct action resulting from the outage, matching "Therefore".',
      vocab: [
        { word: 'maintenance', pos: 'n.', ko: '유지보수, 점검', phrase: 'offline for maintenance' },
        { word: 'urgent', pos: 'adj.', ko: '긴급한', phrase: 'route urgent contracts' },
      ],
    },
    {
      id: 't0-k4-02', tier: 0, rule: 'K4', part: 'part6', dept: 'PROCUREMENT EMAIL',
      meta: 'TO: Finance Team  ·  FROM: Buying Desk  ·  RE: Q2 Paper Pricing',
      before: 'Earlier this winter, industry analysts warned that pulp shortages would push uncoated book-paper prices up by nearly fifteen percent before April. We prepared our second-quarter print budget expecting costs to rise sharply. ',
      after: ', our longtime mill supplier offered us a ten-percent loyalty discount for renewing our annual contract early. This unexpected savings lets us upgrade the cover stock on our autumn catalog.',
      highlight: 'expecting costs to rise sharply.',
      clueKo: '비용 상승 예상 ↔ 10% 할인 획득 (문맥 역접)',
      clueEn: 'Expected higher costs vs. unexpected 10% discount → Contrast',
      obsCue: { rule: 'K4', need: 'trans-contrast' },
      choices: [
        { word: 'However', feat: { mod: 'trans-contrast' }, ok: true },
        { word: 'Consequently', feat: { mod: 'trans-result' } },
        { word: 'Furthermore', feat: { mod: 'trans-add' } },
        { word: 'Accordingly', feat: { mod: 'trans-result' } },
      ],
      noteKo: '가격 상승을 예상했으나 반대로 10% 충성 고객 할인을 받았으므로 역접 전환어 However가 정확합니다.',
      noteEn: 'Receiving a discount directly contrasts with expecting sharp price hikes, requiring "However".',
      vocab: [
        { word: 'shortage', pos: 'n.', ko: '부족, 품귀', phrase: 'pulp shortages' },
        { word: 'renew', pos: 'v.', ko: '갱신하다', phrase: 'renew an annual contract' },
      ],
    },
    {
      id: 't0-k4-03', tier: 0, rule: 'K4', part: 'part6', dept: 'HR SEMINAR',
      meta: 'TO: All Editorial Staff  ·  FROM: Human Resources  ·  RE: Copyright Workshop',
      before: 'Next Thursday afternoon, senior counsel Clara Cho will host a 90-minute briefing on international photo licensing and fair-use documentation. Refreshments and printed reference checklists will be provided for everyone in attendance. Employees ',
      after: ' wish to join the seminar should reserve a seat on the intranet calendar before noon on Tuesday. Space in Conference Room B is limited to thirty participants.',
      highlight: 'Employees',
      clueKo: '사람 선행사(Employees) + 바로 뒤 동사(wish) → 주격 관계대명사',
      clueEn: 'Person antecedent + immediate verb "wish" → Subject relative pronoun',
      obsCue: { rule: 'K4', need: 'rel-person-subj' },
      choices: [
        { word: 'who', feat: { mod: 'rel-person-subj' }, ok: true },
        { word: 'which', feat: { mod: 'rel-thing' } },
        { word: 'whose', feat: { mod: 'rel-poss' } },
        { word: 'whom', feat: { mod: 'rel-obj' } },
      ],
      noteKo: '선행사가 사람(Employees)이고 빈칸 뒤에 주어가 없는 동사(wish)가 바로 오므로 주격 관계대명사 who가 정답입니다.',
      noteEn: 'Person antecedent followed directly by verb "wish" takes subject pronoun "who".',
      vocab: [
        { word: 'refreshments', pos: 'n.', ko: '다과, 음료', phrase: 'refreshments will be provided' },
        { word: 'attendance', pos: 'n.', ko: '참석, 출석', phrase: 'everyone in attendance' },
      ],
    },
    {
      id: 't0-k5-01', tier: 0, rule: 'K5', part: 'part7', dept: 'VENDOR POLICY',
      meta: 'TO: External Print Vendors  ·  FROM: Compliance  ·  RE: Security Audit 2026',
      before: 'As our digital subscription platform grows, protecting reader payment records and mailing addresses remains our highest priority. Effective July 1, every external contractor and print vendor must ',
      after: ' with our updated data-privacy guidelines before accessing shared file servers. Partners who need a copy of the revised security checklist can download it from the supplier portal.',
      highlight: 'with our updated data-privacy guidelines',
      clueKo: '전치사 with + 규정 → "규정을 준수하다" comply with 연어',
      clueEn: 'Fixed business collocation: "comply with" guidelines',
      obsCue: { rule: 'K5', need: 'comply-with' },
      choices: [
        { word: 'comply', feat: { colloc: 'comply-with' }, ok: true },
        { word: 'follow', feat: { colloc: 'follow-obj' } },
        { word: 'obey', feat: { colloc: 'obey-obj' } },
        { word: 'submit', feat: { colloc: 'submit-to' } },
      ],
      noteKo: '전치사 with와 함께 "규정을 준수하다"를 이루는 고정 연어는 comply with입니다. (follow/obey는 전치사 없이 목적어를 취함)',
      noteEn: '"Comply" pairs with "with" ("comply with guidelines"); "follow" and "obey" take direct objects.',
      vocab: [
        { word: 'comply with', pos: 'phr.', ko: '~을 준수하다, 따르다', phrase: 'comply with privacy guidelines' },
        { word: 'priority', pos: 'n.', ko: '우선순위', phrase: 'remain our highest priority' },
      ],
    },
    {
      id: 't0-k5-02', tier: 0, rule: 'K5', part: 'part7', dept: 'TRAVEL POLICY',
      meta: 'TO: Field Sales & Editors  ·  FROM: Accounting  ·  RE: Book Fair Expenses',
      before: 'Several editors will represent Alder Publishing at the Busan Book Fair later this month. Please retain itemized paper or digital receipts for all train tickets, lodging, and client meals during the trip. Within ten business days of submitting an expense log, the company will ',
      after: ' staff for all approved hotel and rail expenses by direct deposit. Personal entertainment charges are excluded from coverage.',
      highlight: 'for all approved hotel and rail expenses',
      clueKo: '출장 경비를 사후 환급/변제하다 → reimburse A for B',
      clueEn: 'Repay business travel expenses → "reimburse A for B"',
      obsCue: { rule: 'K5', need: 'reimburse' },
      choices: [
        { word: 'reimburse', feat: { colloc: 'reimburse' }, ok: true },
        { word: 'donate', feat: { colloc: 'donate' } },
        { word: 'withdraw', feat: { colloc: 'withdraw' } },
        { word: 'deposit', feat: { colloc: 'deposit' } },
      ],
      noteKo: '직원이 선결제한 출장비(hotel and rail expenses)를 영수증 확인 후 돌려주는 동사는 reimburse (A for B)입니다.',
      noteEn: '"Reimburse [staff] for [expenses]" is the standard workplace collocation for expense repayment.',
      vocab: [
        { word: 'reimburse', pos: 'v.', ko: '(경비를) 변제하다, 환급하다', phrase: 'reimburse staff for expenses' },
        { word: 'itemized', pos: 'adj.', ko: '항목별로 상세히 적힌', phrase: 'retain itemized receipts' },
      ],
    },
    {
      id: 't0-k5-03', tier: 0, rule: 'K5', part: 'part7', dept: 'CONFERENCE DESK',
      meta: 'TO: Registered Speakers  ·  FROM: Events Team  ·  RE: Draft Program Schedule',
      before: 'Thank you for sending your session abstract and speaker biography for next month’s Publishing Forum. We have attached a preliminary room assignment chart so you can check your panel topic and moderator details. Please note that the workshop timetable is still ',
      after: ' and may change before Monday once all international travel arrivals are confirmed. A finalized PDF program will be emailed next Tuesday.',
      highlight: 'preliminary ... may change before Monday',
      clueKo: 'preliminary / may change 단서 → "잠정적인" tentative',
      clueEn: 'Clues "preliminary" & "may change" → "tentative"',
      obsCue: { rule: 'K5', need: 'tentative' },
      choices: [
        { word: 'tentative', feat: { colloc: 'tentative' }, ok: true },
        { word: 'permanent', feat: { colloc: 'permanent' } },
        { word: 'vacant', feat: { colloc: 'vacant' } },
        { word: 'abundant', feat: { colloc: 'abundant' } },
      ],
      noteKo: '앞의 preliminary(예비의)와 뒤의 may change before Monday(변경될 수 있음)가 "잠정적인" 뜻의 tentative를 정확히 가리킵니다.',
      noteEn: 'Context clues "preliminary" and "may change before Monday" point directly to "tentative".',
      vocab: [
        { word: 'tentative', pos: 'adj.', ko: '잠정적인, 임시의', phrase: 'a tentative timetable' },
        { word: 'preliminary', pos: 'adj.', ko: '예비의, 사전의', phrase: 'preliminary assignment chart' },
      ],
    },

    // ==================== DECK 1 (750-850 실전) ====================
    {
      id: 't1-k1-01', tier: 1, rule: 'K1', part: 'part6', dept: 'AUDIT BRIEFING',
      meta: 'TO: Branch Controllers  ·  FROM: Office of the CFO  ·  RE: Q3 Reporting Standards',
      before: 'During last week’s quarterly review, external auditors praised the accuracy of our domestic ledgers but noted inconsistent formatting across our three overseas subsidiaries. To prepare smoothly for year-end consolidation, the CFO emphasized the need for ',
      after: ' transparent reporting across all international offices. A unified chart of accounts and sample monthly template have been uploaded to the finance intranet.',
      highlight: 'transparent reporting',
      clueKo: '전치사 for의 목적어는 reporting → 형용사(transparent) 수식 부사 자리',
      clueEn: 'Noun is "reporting"; modify adjective "transparent" → Adverb',
      obsCue: { rule: 'K1', need: 'adv' },
      choices: [
        { word: 'consistently', feat: { pos: 'adv' }, ok: true },
        { word: 'consistent', feat: { pos: 'adj' } },
        { word: 'consistency', feat: { pos: 'noun' } },
        { word: 'consist', feat: { pos: 'verb' } },
      ],
      noteKo: '전치사 for만 보고 명사(consistency)를 고르기 쉬운 함정! 뒤에 명사 reporting과 형용사 transparent가 이미 있으므로 형용사를 꾸미는 부사 consistently가 정답입니다.',
      noteEn: 'Trap alert: "for" already governs "reporting"; modify adjective "transparent" with adverb "consistently".',
      vocab: [
        { word: 'subsidiary', pos: 'n.', ko: '자회사', phrase: 'overseas subsidiaries' },
        { word: 'consolidation', pos: 'n.', ko: '통합, 연결 결산', phrase: 'year-end consolidation' },
      ],
    },
    {
      id: 't1-k1-02', tier: 1, rule: 'K1', part: 'part6', dept: 'SUPPLY CHAIN MEMO',
      meta: 'TO: Executive Board  ·  FROM: Print Procurement  ·  RE: Regional Edition Costs',
      before: 'Over the past six months, imported cotton-rag paper and specialty soy inks have risen nearly 28 percent due to tight maritime freight capacity. Although readers responded warmly to our pocket-sized travel guides, rising production costs made the smaller print run financially ',
      after: ' for regional distributors. We therefore recommend bundling the next two city guides into a single omnibus edition.',
      highlight: 'made the smaller print run financially',
      clueKo: '5형식 make + 목적어 + [형용사 보어] (부사 financially 수식)',
      clueEn: '"make + object + [adjective complement]" after adverb "financially"',
      obsCue: { rule: 'K1', need: 'adj' },
      choices: [
        { word: 'unviable', feat: { pos: 'adj' }, ok: true },
        { word: 'unviably', feat: { pos: 'adv' } },
        { word: 'viability', feat: { pos: 'noun' } },
        { word: 'viablely', feat: { pos: 'nonword' } },
      ],
      noteKo: '5형식 동사 make의 목적격보어 자리이며 앞의 부사 financially의 수식을 받으므로 형용사 unviable(실행 불가능한)이 정답입니다.',
      noteEn: '"Make + object + complement" requires an adjective ("unviable") modified by "financially".',
      vocab: [
        { word: 'unviable', pos: 'adj.', ko: '실행 불가능한, 채산성이 없는', phrase: 'financially unviable' },
        { word: 'procurement', pos: 'n.', ko: '조달, 구매', phrase: 'print procurement' },
      ],
    },
    {
      id: 't1-k1-03', tier: 1, rule: 'K1', part: 'part6', dept: 'LEGAL COMPLIANCE',
      meta: 'TO: Editorial & IT Staff  ·  FROM: General Counsel  ·  RE: Subscriber Privacy',
      before: 'Every employee with access to our circulation database signed a confidentiality agreement during onboarding. Please remember that subscriber lists and institutional billing histories are strictly proprietary company assets. Unauthorized ',
      after: ' of subscriber records to outside marketing firms will result in immediate termination and potential legal action. Report any suspicious file requests to InfoSec right away.',
      highlight: 'Unauthorized ... of subscriber records',
      clueKo: '형용사(Unauthorized) 뒤 + 전치사(of) 앞 → 순수 명사 주어 자리',
      clueEn: 'Between adjective "Unauthorized" and "of" → Abstract noun',
      obsCue: { rule: 'K1', need: 'noun' },
      choices: [
        { word: 'disclosure', feat: { pos: 'noun' }, ok: true },
        { word: 'disclose', feat: { pos: 'verb' } },
        { word: 'disclosing', feat: { pos: 'part' } },
        { word: 'disclosed', feat: { pos: 'adj' } },
      ],
      noteKo: '형용사 Unauthorized의 수식을 받고 전치사 of 앞에 위치하는 주어 자리이므로 명사 disclosure(공개/유출)가 정답입니다.',
      noteEn: 'Between adjective "Unauthorized" and "of", use the abstract noun "disclosure".',
      vocab: [
        { word: 'proprietary', pos: 'adj.', ko: '독점적인, 소유권이 있는', phrase: 'proprietary company assets' },
        { word: 'disclosure', pos: 'n.', ko: '공개, 누설, 공시', phrase: 'unauthorized disclosure' },
      ],
    },
    {
      id: 't1-k2-01', tier: 1, rule: 'K2', part: 'part6', dept: 'PRODUCTION LOG',
      meta: 'TO: Account Manager  ·  FROM: Night Bindery  ·  RE: Sovereign Hotel Brochure',
      before: 'The color plates for the Sovereign Hotel’s autumn brochure passed press-check at 6:15 P.M., and our night crew has already loaded the matte paper reels. Both folding machines are running smoothly with zero registration drift. By the time the client arrives for inspection at 9:00 A.M. tomorrow, all 4,000 proofs ',
      after: ' and bound into presentation folders. Feel free to invite their art director straight into Viewing Room 2.',
      highlight: 'By the time the client arrives ... tomorrow',
      clueKo: 'By the time + 미래 시점 + 목적어 없음 → 미래완료 수동태',
      clueEn: '"By the time" future deadline + passive subject → Future perfect passive',
      obsCue: { rule: 'K2', need: 'fut-perf-pass' },
      choices: [
        { word: 'will have been printed', feat: { agr: 'fut-perf-pass' }, ok: true },
        { word: 'will have printed', feat: { agr: 'fut-perf-act' } },
        { word: 'had been printed', feat: { agr: 'past-perf-pass' } },
        { word: 'are printing', feat: { agr: 'prog-act' } },
      ],
      noteKo: 'By the time + 미래 시점(내일 오전 9시)까지 완료될 동작이고 주어(proofs)가 인쇄되는 대상이므로 미래완료 수동태 will have been printed가 정답입니다.',
      noteEn: '"By the time" + future deadline with passive subject "proofs" calls for "will have been printed".',
      vocab: [
        { word: 'brochure', pos: 'n.', ko: '안내 책자, 브로슈어', phrase: 'autumn brochure' },
        { word: 'proof', pos: 'n.', ko: '교정쇄, 시험 인쇄본', phrase: 'bound proofs into folders' },
      ],
    },
    {
      id: 't1-k2-02', tier: 1, rule: 'K2', part: 'part6', dept: 'IT OPERATIONS',
      meta: 'TO: Department Leads  ·  FROM: Helpdesk Analytics  ·  RE: Q1 Support Metrics',
      before: 'In January, our engineering group rolled out a self-service password portal and searchable printer troubleshooting guide across all six branch offices. Staff adoption exceeded eighty percent within the first month. As a result, the number of routine remote support tickets ',
      after: ' steadily since the automated helpdesk launched, allowing technicians to focus on critical server upgrades.',
      highlight: 'the number of ... since',
      clueKo: 'The number of (~의 수, 단수) + since(현재완료)',
      clueEn: '"The number of" (singular) + "since" → Singular present perfect',
      obsCue: { rule: 'K2', need: 'sg-perf-act' },
      choices: [
        { word: 'has declined', feat: { agr: 'sg-perf-act' }, ok: true },
        { word: 'have declined', feat: { agr: 'pl-perf-act' } },
        { word: 'declined', feat: { agr: 'past-act' } },
        { word: 'are declining', feat: { agr: 'pl-prog' } },
      ],
      noteKo: '"The number of + 복수명사"는 "~의 수"로 단수 취급하며 since와 함께 현재완료 has declined를 씁니다. (A number of는 복수)',
      noteEn: '"The number of" takes a singular verb, and "since" calls for present perfect "has declined".',
      vocab: [
        { word: 'exceed', pos: 'v.', ko: '초과하다, 넘다', phrase: 'adoption exceeded 80%' },
        { word: 'steadily', pos: 'adv.', ko: '꾸준히, 착실하게', phrase: 'decline steadily' },
      ],
    },
    {
      id: 't1-k2-03', tier: 1, rule: 'K2', part: 'part6', dept: 'BOARD MINUTES',
      meta: 'TO: Facility Supervisors  ·  FROM: Risk Committee  ·  RE: Winter Power Readiness',
      before: 'Last December’s ice storm disrupted municipal power lines for nearly nine hours at our northern distribution hub, delaying overnight press runs. To prevent similar bottlenecks this year, the risk committee recommends that every regional branch ',
      after: ' its backup diesel generator under full load before November 15. Maintenance logs must be signed and uploaded to the safety dashboard.',
      highlight: 'recommends that every regional branch',
      clueKo: '제안·권고 동사(recommends) + that절 → 당위 가정법 동사원형',
      clueEn: 'Mandative subjunctive after "recommends that" → Bare verb',
      obsCue: { rule: 'K2', need: 'subjunctive-base' },
      choices: [
        { word: 'test', feat: { agr: 'subjunctive-base' }, ok: true },
        { word: 'tests', feat: { agr: 'sg-pres-act' } },
        { word: 'tested', feat: { agr: 'past-act' } },
        { word: 'testing', feat: { agr: 'nonfinite' } },
      ],
      noteKo: 'recommend/suggest/insist + that절에서는 주어(every branch)가 3인칭 단수라도 should가 생략된 동사원형 test를 씁니다.',
      noteEn: 'After "recommends that", the mandative subjunctive uses bare infinitive "test" regardless of subject number.',
      vocab: [
        { word: 'disrupt', pos: 'v.', ko: '방해하다, 중단시키다', phrase: 'disrupt municipal power lines' },
        { word: 'bottleneck', pos: 'n.', ko: '병목 현상, 정체 구간', phrase: 'prevent similar bottlenecks' },
      ],
    },
    {
      id: 't1-k3-01', tier: 1, rule: 'K3', part: 'part6', dept: 'PRODUCTION CONTRACT',
      meta: 'TO: Art Direction  ·  FROM: Plate Room  ·  RE: Autumn Anthology Sign-Off',
      before: 'We have completed color-proof adjustments for all twelve photographic plates in the Autumn Architecture Anthology. Please review the updated spreads on the calibrated light table by 3:00 P.M. today. ',
      after: ' the final galley is approved by your lead editor, aluminum production plates will be etched immediately so the overnight run stays on schedule.',
      highlight: 'the final galley is approved by your lead editor,',
      clueKo: '완전한 절(S+V) 앞 → 시간/조건 접속사 Once (~하자마자/일단)',
      clueEn: 'Before full clause (S+V) → Conjunction "Once"',
      obsCue: { rule: 'K3', need: 'conj-once' },
      choices: [
        { word: 'Once', feat: { cat: 'conj-once' }, ok: true },
        { word: 'Upon', feat: { cat: 'prep-upon' } },
        { word: 'Following', feat: { cat: 'prep-after' } },
        { word: 'Given', feat: { cat: 'prep-given' } },
      ],
      noteKo: '뒤에 주어+동사 절(the final galley is approved)이 오므로 접속사 Once가 정답입니다. Upon/Following은 전치사입니다.',
      noteEn: 'A full clause requires conjunction "Once"; "Upon" and "Following" are prepositions.',
      vocab: [
        { word: 'adjustment', pos: 'n.', ko: '조정, 수정', phrase: 'color-proof adjustments' },
        { word: 'immediately', pos: 'adv.', ko: '즉시, 곧바로', phrase: 'etched immediately' },
      ],
    },
    {
      id: 't1-k3-02', tier: 1, rule: 'K3', part: 'part6', dept: 'CUSTOMS ALERT',
      meta: 'TO: Export Desk  ·  FROM: Port Logistics  ·  RE: Container #908 Delay',
      before: 'Our freight forwarder notified us this morning that the Singapore-bound container carrying our academic journals did not clear port inspection on Tuesday. Two export pallets were temporarily held at customs ',
      after: ' an incomplete commercial declaration form submitted by the previous broker. Our compliance officer has already faxed the corrected harmonized tariff codes to release the cargo today.',
      highlight: 'an incomplete commercial declaration form',
      clueKo: '본동사 없는 명사구(submitted는 과거분사 수식) 앞 → 이유 전치사 owing to',
      clueEn: 'Before noun phrase ("submitted" is a participle) → Preposition "owing to"',
      obsCue: { rule: 'K3', need: 'prep-cause' },
      choices: [
        { word: 'owing to', feat: { cat: 'prep-cause' }, ok: true },
        { word: 'since', feat: { cat: 'conj-cause' } },
        { word: 'now that', feat: { cat: 'conj-cause' } },
        { word: 'inasmuch as', feat: { cat: 'conj-cause' } },
      ],
      noteKo: 'submitted는 form을 꾸미는 과거분사이므로 빈칸 뒤 전체가 명사구입니다! 따라서 접속사(since 등)가 아니라 전치사구 owing to가 정답입니다.',
      noteEn: '"Submitted by..." is a participle phrase modifying "form", so the complement is a noun phrase requiring "owing to".',
      vocab: [
        { word: 'owing to', pos: 'prep.', ko: '~때문에 (= due to)', phrase: 'held at customs owing to' },
        { word: 'tariff', pos: 'n.', ko: '관세, 요금표', phrase: 'harmonized tariff codes' },
      ],
    },
    {
      id: 't1-k3-03', tier: 1, rule: 'K3', part: 'part6', dept: 'QUARTERLY REVIEW',
      meta: 'TO: Publishing Board  ·  FROM: Strategy Group  ·  RE: Subscription Channel Split',
      before: 'Our third-quarter circulation report shows a sharp divergence between home-market digital bundles and international print distribution. Domestic magazine subscriptions rose twelve percent after our spring campaign, ',
      after: ' overseas print orders remained flat across almost every European wholesale partner. Next quarter’s marketing budget will therefore shift toward localized digital trials abroad.',
      highlight: 'overseas print orders remained flat',
      clueKo: '두 완전한 절의 대조 → 접속사 whereas (~인 반면에)',
      clueEn: 'Contrasting two full clauses → Conjunction "whereas"',
      obsCue: { rule: 'K3', need: 'conj-contrast' },
      choices: [
        { word: 'whereas', feat: { cat: 'conj-contrast' }, ok: true },
        { word: 'unlike', feat: { cat: 'prep-contrast' } },
        { word: 'instead of', feat: { cat: 'prep-alt' } },
        { word: 'contrary to', feat: { cat: 'prep-contrast' } },
      ],
      noteKo: '뒤에 주어(overseas print orders) + 동사(remained) 절이 앞 절과 대조되므로 접속사 whereas가 정답입니다.',
      noteEn: 'Two contrasting clauses require conjunction "whereas" ("unlike" and "contrary to" take noun phrases).',
      vocab: [
        { word: 'divergence', pos: 'n.', ko: '차이, 분기, 격차', phrase: 'a sharp divergence between' },
        { word: 'wholesale', pos: 'adj.', ko: '도매의', phrase: 'wholesale partner' },
      ],
    },
    {
      id: 't1-k4-01', tier: 1, rule: 'K4', part: 'part6', dept: 'HR RECRUITMENT',
      meta: 'TO: Hiring Panel  ·  FROM: Talent Desk  ·  RE: Junior Illustrator Screening',
      before: 'We received over ninety applications for the two editorial illustrator openings posted on our careers page last month. Each candidate uploaded a resume along with six book-cover samples. Applicants ',
      after: ' portfolios pass this week’s blind artistic screening will be invited to a paid studio workshop next Thursday. Final hiring offers will go out by the end of the month.',
      highlight: 'Applicants ... portfolios pass',
      clueKo: '선행사(Applicants) + 무관사 명사(portfolios) 소유 관계 → whose',
      clueEn: 'Possession linking "Applicants" and noun "portfolios" → "whose"',
      obsCue: { rule: 'K4', need: 'rel-poss' },
      choices: [
        { word: 'whose', feat: { mod: 'rel-poss' }, ok: true },
        { word: 'who', feat: { mod: 'rel-person-subj' } },
        { word: 'which', feat: { mod: 'rel-thing' } },
        { word: 'whom', feat: { mod: 'rel-obj' } },
      ],
      noteKo: '선행사 Applicants의 소유(지원자들의 포트폴리오)를 나타내며 뒤에 관사 없는 명사 portfolios가 바로 오므로 소유격 관계대명사 whose가 정답입니다.',
      noteEn: 'Possessive relative "whose" connects "Applicants" to the noun "portfolios".',
      vocab: [
        { word: 'opening', pos: 'n.', ko: '공석, 채용 자리', phrase: 'illustrator openings' },
        { word: 'screening', pos: 'n.', ko: '심사, 선별', phrase: 'pass initial screening' },
      ],
    },
    {
      id: 't1-k4-02', tier: 1, rule: 'K4', part: 'part6', dept: 'ENGINEERING BRIEF',
      meta: 'TO: Pressroom Leads  ·  FROM: R&D Lab  ·  RE: Optical Alignment Field Trial',
      before: 'Setting color registration manually across four-cylinder offset presses normally consumes nearly twenty-five minutes between book runs. Over the past month, engineers ',
      after: ' the new optical press calibration tool reported thirty percent faster setup times and far less wasted proof paper. Full installation across all four press lines begins next week.',
      highlight: 'the new optical press calibration tool reported',
      clueKo: '본동사(reported) 별도 존재 + 뒤에 목적어(tool) 있음 → 능동 현재분사',
      clueEn: 'Main verb is "reported" + direct object follows → Present participle',
      obsCue: { rule: 'K4', need: 'part-pres' },
      choices: [
        { word: 'testing', feat: { mod: 'part-pres' }, ok: true },
        { word: 'tested', feat: { mod: 'part-past' } },
        { word: 'test', feat: { mod: 'verb-base' } },
        { word: 'testable', feat: { mod: 'adj' } },
      ],
      noteKo: '문장의 본동사 reported가 뒤에 있고 빈칸 바로 뒤에 목적어(the new optical press calibration tool)가 있으므로 능동 현재분사 testing이 정답입니다.',
      noteEn: 'With main verb "reported" and direct object "tool", use active participle "testing".',
      vocab: [
        { word: 'calibration', pos: 'n.', ko: '보정, 눈금 조정', phrase: 'press calibration tool' },
        { word: 'consume', pos: 'v.', ko: '소비하다, 소요하다', phrase: 'consume twenty-five minutes' },
      ],
    },
    {
      id: 't1-k4-03', tier: 1, rule: 'K4', part: 'part6', dept: 'BUILDING SECURITY',
      meta: 'TO: All Employees  ·  FROM: Facilities Security  ·  RE: Badge Renewal Deadline',
      before: 'As part of our building-wide access upgrade, old magnetic keycards are being retired next Monday morning. Please sign and return your updated locker and badge renewal form to Reception by Friday at 4:00 P.M. ',
      after: ', your current access badge will be automatically deactivated over the weekend, and you will need to check in as a temporary visitor on Monday.',
      highlight: 'by Friday at 4:00 P.M.',
      clueKo: '기한 불이행 시 불이익(출입증 비활성화) 연결 → Otherwise',
      clueEn: 'Negative consequence if deadline is missed → "Otherwise"',
      obsCue: { rule: 'K4', need: 'trans-alt' },
      choices: [
        { word: 'Otherwise', feat: { mod: 'trans-alt' }, ok: true },
        { word: 'Meanwhile', feat: { mod: 'trans-sim' } },
        { word: 'Likewise', feat: { mod: 'trans-add' } },
        { word: 'Nevertheless', feat: { mod: 'trans-contrast' } },
      ],
      noteKo: '앞 문장의 요청(금요일 4시까지 양식 제출)을 지키지 않을 경우의 결과(출입증 정지)를 이어주므로 Otherwise(그렇지 않으면)가 정답입니다.',
      noteEn: '"Otherwise" introduces the penalty of failing to return the form by Friday at 4:00 P.M.',
      vocab: [
        { word: 'deactivate', pos: 'v.', ko: '비활성화하다, 정지시키다', phrase: 'badge will be deactivated' },
        { word: 'otherwise', pos: 'adv.', ko: '그렇지 않으면', phrase: 'submit by Friday; otherwise...' },
      ],
    },
    {
      id: 't1-k5-01', tier: 1, rule: 'K5', part: 'part7', dept: 'FINANCE AUDIT',
      meta: 'TO: Vendor Billing  ·  FROM: Accounts Payable  ·  RE: Invoice #7731 Hold',
      before: 'We received your final invoice for the March hardcover bindery run and compared each line item against our signed purchase order. While paper quantities and labor hours match, our senior accountant flagged a $420 ',
      after: ' between the quoted freight fee on the purchase order and the surcharge billed on the final invoice. Please issue a revised statement so we can release payment this Friday.',
      highlight: 'between the quoted freight fee ... and the surcharge billed',
      clueKo: '발주서와 청구서 사이의 금액 불일치/차이 → discrepancy',
      clueEn: 'Mismatch between two financial figures → "discrepancy"',
      obsCue: { rule: 'K5', need: 'discrepancy' },
      choices: [
        { word: 'discrepancy', feat: { colloc: 'discrepancy' }, ok: true },
        { word: 'compliment', feat: { colloc: 'compliment' } },
        { word: 'proximity', feat: { colloc: 'proximity' } },
        { word: 'warranty', feat: { colloc: 'warranty' } },
      ],
      noteKo: '발주서(purchase order)와 청구서(invoice) 사이의 금액 "불일치/차이"를 가리키는 토익 회계 핵심 명사는 discrepancy입니다.',
      noteEn: '"Discrepancy between A and B" is the precise accounting term for a billing mismatch.',
      vocab: [
        { word: 'discrepancy', pos: 'n.', ko: '불일치, 차이', phrase: 'flag a $420 discrepancy' },
        { word: 'surcharge', pos: 'n.', ko: '추가 요금, 할증료', phrase: 'surcharge billed on the invoice' },
      ],
    },
    {
      id: 't1-k5-02', tier: 1, rule: 'K5', part: 'part7', dept: 'OPS STRATEGY',
      meta: 'TO: Warehouse Directors  ·  FROM: Chief Operating Officer  ·  RE: Hub Consolidation',
      before: 'Operating three separate regional stockrooms has forced our fulfillment teams to split bookstore orders across multiple trucks, driving up packing time and misrouted boxes. Consolidating inventory into a single automated central hub will ',
      after: ' order fulfillment and cut transit errors by nearly forty percent over the coming year. Transition schedules for each depot are attached below.',
      highlight: 'order fulfillment and cut transit errors',
      clueKo: '복잡한 물류·업무 절차를 간소화·효율화하다 → streamline',
      clueEn: 'Make an operational workflow faster & simpler → "streamline"',
      obsCue: { rule: 'K5', need: 'streamline' },
      choices: [
        { word: 'streamline', feat: { colloc: 'streamline' }, ok: true },
        { word: 'hesitate', feat: { colloc: 'hesitate' } },
        { word: 'accumulate', feat: { colloc: 'accumulate' } },
        { word: 'fluctuate', feat: { colloc: 'fluctuate' } },
      ],
      noteKo: '분산된 물류/업무 과정을 "효율화·간소화하다"를 뜻하는 토익 800+ 필수 동사는 streamline입니다.',
      noteEn: '"Streamline order fulfillment" means simplifying and speeding up an operational process.',
      vocab: [
        { word: 'streamline', pos: 'v.', ko: '간소화하다, 효율화하다', phrase: 'streamline order fulfillment' },
        { word: 'fulfillment', pos: 'n.', ko: '주문 이행, 배송 처리', phrase: 'order fulfillment' },
      ],
    },
    {
      id: 't1-k5-03', tier: 1, rule: 'K5', part: 'part7', dept: 'REGULATORY NOTICE',
      meta: 'TO: Packaging Team  ·  FROM: Legal Affairs  ·  RE: Export Label Revision',
      before: 'Last month the Municipal Trade Bureau updated its recycling-symbol size and ink-toxicity disclosure requirements for all imported printed goods. To keep our autumn shipments moving cleanly through port inspections, all export carton labels were revised in ',
      after: ' with the new municipal safety standard. Please discard any leftover rolls of the old shipping stickers immediately.',
      highlight: 'in ... with the new municipal safety standard',
      clueKo: '~에 따라/부합하여 → in accordance with 고정 연어',
      clueEn: 'Fixed regulatory idiom: "in accordance with" a standard',
      obsCue: { rule: 'K5', need: 'in-accordance-with' },
      choices: [
        { word: 'accordance', feat: { colloc: 'in-accordance-with' }, ok: true },
        { word: 'attendance', feat: { colloc: 'attendance' } },
        { word: 'allowance', feat: { colloc: 'allowance' } },
        { word: 'appearance', feat: { colloc: 'appearance' } },
      ],
      noteKo: '"in accordance with + 규정/표준(~에 따라)"은 토익 Part 6·7 규정 공지문에서 매우 자주 출제되는 고정 표현입니다.',
      noteEn: '"In accordance with [a standard]" is a classic regulatory collocation.',
      vocab: [
        { word: 'in accordance with', pos: 'phr.', ko: '~에 따라, ~에 부합하여', phrase: 'in accordance with safety standards' },
        { word: 'discard', pos: 'v.', ko: '폐기하다, 버리다', phrase: 'discard leftover stickers' },
      ],
    },

    // ==================== DECK 2 (핵심 어휘 특훈 · Vocab Drill) ====================
    {
      id: 'v-k5-01', tier: 2, rule: 'K5', part: 'vocab', dept: 'VOCAB · FINANCE',
      meta: 'TO: Subscription Clients  ·  FROM: Billing Desk  ·  RE: Late Fee Policy',
      before: 'Because our automated payment portal experienced a brief outage over the holiday weekend, several institutional clients were unable to settle their invoices on time. As a gesture of goodwill, our billing office has decided to ',
      after: ' all late-payment fees for accounts settled before May 10. No extra form is needed—your balance has already been adjusted.',
      highlight: 'all late-payment fees',
      clueKo: '수수료·권리·요건을 "면제하다" → waive (fees)',
      clueEn: 'Cancel or excuse a fee/requirement → "waive"',
      obsCue: { rule: 'K5', need: 'waive' },
      choices: [
        { word: 'waive', feat: { colloc: 'waive' }, ok: true },
        { word: 'inflate', feat: { colloc: 'inflate' } },
        { word: 'impose', feat: { colloc: 'impose' } },
        { word: 'deprive', feat: { colloc: 'deprive' } },
      ],
      noteKo: '연체료나 수수료를 "면제하다"를 뜻하는 토익 최빈출 동사는 waive입니다. (impose는 부과하다로 정반대)',
      noteEn: '"Waive a fee" means to remove or excuse a charge; "impose" means the opposite.',
      vocab: [
        { word: 'waive', pos: 'v.', ko: '(수수료·권리를) 면제하다, 포기하다', phrase: 'waive late-payment fees' },
        { word: 'settle', pos: 'v.', ko: '(대금을) 정산하다, 해결하다', phrase: 'settle an invoice' },
      ],
    },
    {
      id: 'v-k5-02', tier: 2, rule: 'K5', part: 'vocab', dept: 'VOCAB · LOGISTICS',
      meta: 'TO: VIP Bookstores  ·  FROM: Express Fulfillment  ·  RE: Rush Printing',
      before: 'We understand that your flagship store’s author signing event was moved forward by four days. Our night bindery crew has already moved your 1,500-copy order to Priority Lane 1 to ',
      after: ' customs clearance and air-freight delivery. Your books will arrive at least 24 hours before the doors open.',
      highlight: 'moved your 1,500-copy order to Priority Lane 1',
      clueKo: '절차·배송을 "신속히 처리하다/앞당기다" → expedite',
      clueEn: 'Speed up a shipment or process → "expedite"',
      obsCue: { rule: 'K5', need: 'expedite' },
      choices: [
        { word: 'expedite', feat: { colloc: 'expedite' }, ok: true },
        { word: 'obstruct', feat: { colloc: 'obstruct' } },
        { word: 'postpone', feat: { colloc: 'postpone' } },
        { word: 'withhold', feat: { colloc: 'withhold' } },
      ],
      noteKo: '배송·통관·업무 처리를 "신속히 앞당겨 처리하다"는 토익 800+ 핵심 동사 expedite입니다.',
      noteEn: '"Expedite delivery / clearance" means accelerating an urgent process.',
      vocab: [
        { word: 'expedite', pos: 'v.', ko: '신속히 처리하다, 촉진하다', phrase: 'expedite customs clearance' },
        { word: 'flagship', pos: 'adj.', ko: '대표적인, 주력(매장)의', phrase: 'flagship store' },
      ],
    },
    {
      id: 'v-k5-03', tier: 2, rule: 'K5', part: 'vocab', dept: 'VOCAB · OPERATIONS',
      meta: 'TO: Plant Supervisors  ·  FROM: Facilities  ·  RE: Summer Cooling Upgrade',
      before: 'Extended heat waves last July raised pressroom humidity and caused subtle curling on lightweight newsprint rolls. Installing two high-efficiency dehumidifiers next week should ',
      after: ' paper-jam disruptions during peak afternoon shifts. Maintenance will test both units on Sunday morning.',
      highlight: 'paper-jam disruptions',
      clueKo: '문제·고통·혼잡을 "완화하다/덜다" → alleviate',
      clueEn: 'Reduce or ease a problem/strain → "alleviate"',
      obsCue: { rule: 'K5', need: 'alleviate' },
      choices: [
        { word: 'alleviate', feat: { colloc: 'alleviate' }, ok: true },
        { word: 'aggravate', feat: { colloc: 'aggravate' } },
        { word: 'fabricate', feat: { colloc: 'fabricate' } },
        { word: 'duplicate', feat: { colloc: 'duplicate' } },
      ],
      noteKo: '문제나 부담을 "완화하다"는 alleviate입니다. (aggravate는 악화시키다로 반의어)',
      noteEn: '"Alleviate disruptions" means easing a problem; "aggravate" means making it worse.',
      vocab: [
        { word: 'alleviate', pos: 'v.', ko: '(문제·부담을) 완화하다', phrase: 'alleviate disruptions / congestion' },
        { word: 'aggravate', pos: 'v.', ko: '악화시키다', phrase: 'aggravate the shortage' },
      ],
    },
    {
      id: 'v-k5-04', tier: 2, rule: 'K5', part: 'vocab', dept: 'VOCAB · LEGAL',
      meta: 'TO: Licensing Desk  ·  FROM: Contracts Team  ·  RE: Translation Rights',
      before: 'Before signing the Japanese translation contract with Kyoto Press, please double-check Section 4 on royalty reporting dates. The revised agreement clearly ',
      after: ' that quarterly sales statements must be audited and transmitted within thirty days of each quarter’s close.',
      highlight: 'Section 4 ... clearly ... that quarterly sales statements must',
      clueKo: '계약서·규정이 조건을 "명시하다/규정하다" → stipulates',
      clueEn: 'State a binding requirement in a contract → "stipulates"',
      obsCue: { rule: 'K5', need: 'stipulates' },
      choices: [
        { word: 'stipulates', feat: { colloc: 'stipulates' }, ok: true },
        { word: 'speculates', feat: { colloc: 'speculates' } },
        { word: 'fluctuates', feat: { colloc: 'fluctuates' } },
        { word: 'hesitates', feat: { colloc: 'hesitates' } },
      ],
      noteKo: '계약서나 정책이 의무 조건을 "명시하다/규정하다"는 stipulate(that ~)입니다. (speculate는 추측하다)',
      noteEn: 'Contracts "stipulate" binding terms; "speculate" means merely guessing.',
      vocab: [
        { word: 'stipulate', pos: 'v.', ko: '(계약·규정에) 명시하다, 규정하다', phrase: 'the contract stipulates that' },
        { word: 'transmit', pos: 'v.', ko: '전송하다, 보내다', phrase: 'transmit quarterly statements' },
      ],
    },
    {
      id: 'v-k5-05', tier: 2, rule: 'K5', part: 'vocab', dept: 'VOCAB · AUDIT',
      meta: 'TO: Senior Reviewers  ·  FROM: Editorial Board  ·  RE: Medical Textbook Fact-Check',
      before: 'Because dosage tables in our upcoming pharmacology handbook will be used by nursing students nationwide, even a single misplaced decimal point is unacceptable. Two independent specialists will ',
      after: ' every chart and citation before the manuscript is cleared for press.',
      highlight: 'even a single misplaced decimal point is unacceptable',
      clueKo: '오류를 찾기 위해 "면밀히 검토하다/정밀 조사하다" → scrutinize',
      clueEn: 'Examine closely and thoroughly → "scrutinize"',
      obsCue: { rule: 'K5', need: 'scrutinize' },
      choices: [
        { word: 'scrutinize', feat: { colloc: 'scrutinize' }, ok: true },
        { word: 'neglect', feat: { colloc: 'neglect' } },
        { word: 'improvise', feat: { colloc: 'improvise' } },
        { word: 'abbreviate', feat: { colloc: 'abbreviate' } },
      ],
      noteKo: '문서·수치·계약을 "면밀히 정밀 검토하다"를 뜻하는 핵심 동사는 scrutinize입니다.',
      noteEn: '"Scrutinize every chart" means inspecting with extreme care.',
      vocab: [
        { word: 'scrutinize', pos: 'v.', ko: '면밀히 검토하다, 정밀 조사하다', phrase: 'scrutinize every chart' },
        { word: 'citation', pos: 'n.', ko: '인용, 출처 표기', phrase: 'verify citations' },
      ],
    },
    {
      id: 'v-k1-01', tier: 2, rule: 'K1', part: 'vocab', dept: 'VOCAB · REAL ESTATE',
      meta: 'TO: Visitors  ·  FROM: Front Desk  ·  RE: New Showroom Parking',
      before: 'Our renovated architectural bookshop opens this Saturday morning on Maple Avenue. For guests arriving by car, a three-story municipal parking deck sits directly ',
      after: ' to our east courtyard entrance, with free validation for purchases over $25.',
      highlight: 'directly ... to our east courtyard entrance',
      clueKo: 'to와 함께 "~에 인접한/바로 옆의" → adjacent (to)',
      clueEn: 'Right next to ("... to our entrance") → "adjacent"',
      obsCue: { rule: 'K1', need: 'adjacent' },
      choices: [
        { word: 'adjacent', feat: { pos: 'adjacent' }, ok: true },
        { word: 'remote', feat: { pos: 'remote' } },
        { word: 'vacant', feat: { pos: 'vacant' } },
        { word: 'reluctant', feat: { pos: 'reluctant' } },
      ],
      noteKo: '전치사 to와 결합해 "~에 인접한, 바로 옆의"를 뜻하는 토익 최빈출 형용사는 adjacent to입니다.',
      noteEn: '"Adjacent to [a location]" is a classic TOEIC spatial collocation meaning right next to.',
      vocab: [
        { word: 'adjacent', pos: 'adj.', ko: '인접한, 바로 옆의 (+ to)', phrase: 'adjacent to the entrance' },
        { word: 'validation', pos: 'n.', ko: '(주차권) 인증, 확인', phrase: 'free parking validation' },
      ],
    },
    {
      id: 'v-k1-02', tier: 2, rule: 'K1', part: 'vocab', dept: 'VOCAB · PRODUCT',
      meta: 'TO: Sales Team  ·  FROM: Merchandising  ·  RE: Modular Display Stands',
      before: 'Independent bookstores often have narrow aisles and constantly changing window themes. Our new aluminum book display rack is remarkably ',
      after: ', easily converting from a countertop easel into a four-tier floor stand in under two minutes without tools.',
      highlight: 'converting from a countertop easel into a four-tier floor stand',
      clueKo: '다용도의, 다재다능한 → versatile',
      clueEn: 'Adaptable to many uses → "versatile"',
      obsCue: { rule: 'K1', need: 'versatile' },
      choices: [
        { word: 'versatile', feat: { pos: 'versatile' }, ok: true },
        { word: 'fragile', feat: { pos: 'fragile' } },
        { word: 'obsolete', feat: { pos: 'obsolete' } },
        { word: 'rigid', feat: { pos: 'rigid' } },
      ],
      noteKo: '탁상용에서 스탠드형으로 자유롭게 변형되는 "다용도의" 제품은 versatile입니다.',
      noteEn: 'Converting easily between multiple formats directly defines "versatile".',
      vocab: [
        { word: 'versatile', pos: 'adj.', ko: '다용도의, 다재다능한', phrase: 'a remarkably versatile stand' },
        { word: 'obsolete', pos: 'adj.', ko: '구식의, 쓸모없어진', phrase: 'replace obsolete equipment' },
      ],
    },
    {
      id: 'v-k1-03', tier: 2, rule: 'K1', part: 'vocab', dept: 'VOCAB · STRATEGY',
      meta: 'TO: Investors  ·  FROM: Corporate Dev  ·  RE: Audiobook Partnership',
      before: 'Subscriber demand for narrated business and history titles grew by 44 percent across North America last year. Partnering with SonicLeaf Studios opens a highly ',
      after: ' revenue stream while requiring minimal upfront studio capital from our balance sheet.',
      highlight: 'revenue stream while requiring minimal upfront studio capital',
      clueKo: '수익성이 높은, 돈이 되는 → lucrative',
      clueEn: 'Highly profitable revenue stream → "lucrative"',
      obsCue: { rule: 'K1', need: 'lucrative' },
      choices: [
        { word: 'lucrative', feat: { pos: 'lucrative' }, ok: true },
        { word: 'negligible', feat: { pos: 'negligible' } },
        { word: 'redundant', feat: { pos: 'redundant' } },
        { word: 'tentative', feat: { pos: 'tentative' } },
      ],
      noteKo: '적은 초기 자본으로 높은 수익을 내는 "수익성 높은" 사업/시장은 lucrative입니다. (negligible은 미미한)',
      noteEn: 'High growth + low capital points to a "lucrative" (profitable) revenue stream.',
      vocab: [
        { word: 'lucrative', pos: 'adj.', ko: '수익성이 높은, 수지맞는', phrase: 'a lucrative revenue stream' },
        { word: 'negligible', pos: 'adj.', ko: '무시해도 될 정도의, 미미한', phrase: 'negligible cost impact' },
      ],
    },
    {
      id: 'v-k2-01', tier: 2, rule: 'K2', part: 'vocab', dept: 'VOCAB · MANAGEMENT',
      meta: 'TO: Project Leads  ·  FROM: PMO  ·  RE: Workflow Audit',
      before: 'Our internal survey revealed that editors were entering identical ISBN metadata into three separate spreadsheets every Friday. Merging those trackers into one shared dashboard eliminates ',
      after: ' data entry and saves every team nearly four hours per week.',
      highlight: 'entering identical ISBN metadata into three separate spreadsheets',
      clueKo: '불필요하게 중복되는 → redundant',
      clueEn: 'Unnecessarily duplicated work → "redundant"',
      obsCue: { rule: 'K2', need: 'redundant' },
      choices: [
        { word: 'redundant', feat: { agr: 'redundant' }, ok: true },
        { word: 'essential', feat: { agr: 'essential' } },
        { word: 'concise', feat: { agr: 'concise' } },
        { word: 'tangible', feat: { agr: 'tangible' } },
      ],
      noteKo: '똑같은 데이터를 3곳에 반복 입력하는 "중복된/불필요한" 업무를 뜻하는 단어는 redundant입니다.',
      noteEn: 'Entering identical data three times is "redundant" (needlessly duplicated).',
      vocab: [
        { word: 'redundant', pos: 'adj.', ko: '중복되는, 불필요한', phrase: 'eliminate redundant data entry' },
        { word: 'concise', pos: 'adj.', ko: '간결한', phrase: 'a concise summary' },
      ],
    },
    {
      id: 'v-k2-02', tier: 2, rule: 'K2', part: 'vocab', dept: 'VOCAB · GOVERNANCE',
      meta: 'TO: All Divisions  ·  FROM: Executive Office  ·  RE: Green Paper Charter',
      before: 'Following a two-hour presentation on forest-certified mills and soy-based inks, all seven members of the board of trustees voted ',
      after: ' to adopt the sustainable procurement charter starting next quarter. Not a single objection was recorded in the minutes.',
      highlight: 'all seven members ... Not a single objection',
      clueKo: '단 한 표의 반대도 없이 "만장일치로" → unanimously',
      clueEn: 'All members agree with zero objections → "unanimously"',
      obsCue: { rule: 'K2', need: 'unanimously' },
      choices: [
        { word: 'unanimously', feat: { agr: 'unanimously' }, ok: true },
        { word: 'barely', feat: { agr: 'barely' } },
        { word: 'reluctantly', feat: { agr: 'reluctantly' } },
        { word: 'abruptly', feat: { agr: 'abruptly' } },
      ],
      noteKo: '전원 찬성(all seven members / not a single objection)의 맥락이므로 "만장일치로"를 뜻하는 unanimously가 정답입니다.',
      noteEn: 'Zero objections from all seven trustees directly calls for "unanimously".',
      vocab: [
        { word: 'unanimously', pos: 'adv.', ko: '만장일치로', phrase: 'voted unanimously to adopt' },
        { word: 'reluctantly', pos: 'adv.', ko: '마지못해, 꺼리며', phrase: 'agree reluctantly' },
      ],
    },
    {
      id: 'v-k3-01', tier: 2, rule: 'K3', part: 'vocab', dept: 'VOCAB · RISK PLAN',
      meta: 'TO: Operations Leads  ·  FROM: Supply Continuity  ·  RE: Port Strike Readiness',
      before: 'Labor negotiations at the western port remain unresolved with one week left before our spring textbook shipment sails. Please review our ',
      after: ' plan for air-freighting core university titles so campuses experience zero classroom delays if docks close.',
      highlight: 'if docks close',
      clueKo: '비상 사태에 대비한 "비상/대비 계획" → contingency (plan)',
      clueEn: 'Backup plan for an unexpected event → "contingency"',
      obsCue: { rule: 'K3', need: 'contingency' },
      choices: [
        { word: 'contingency', feat: { cat: 'contingency' }, ok: true },
        { word: 'complacency', feat: { cat: 'complacency' } },
        { word: 'redundancy', feat: { cat: 'redundancy' } },
        { word: 'transparency', feat: { cat: 'transparency' } },
      ],
      noteKo: '파업·재난 등 만일의 사태에 대비하는 "비상 계획"은 토익 필수 연어 contingency plan입니다.',
      noteEn: '"Contingency plan" is the standard business phrase for a backup plan in case of disruption.',
      vocab: [
        { word: 'contingency', pos: 'n.', ko: '비상 사태, 만일의 경우', phrase: 'contingency plan' },
        { word: 'unresolved', pos: 'adj.', ko: '미해결의', phrase: 'negotiations remain unresolved' },
      ],
    },
    {
      id: 'v-k3-02', tier: 2, rule: 'K3', part: 'vocab', dept: 'VOCAB · HR BENEFITS',
      meta: 'TO: Newly Hired Staff  ·  FROM: Benefits Desk  ·  RE: Tuition Assistance',
      before: 'Alder Publishing encourages editors and designers to keep sharpening their professional skills through accredited evening courses. Full-time employees become ',
      after: ' for up to $2,000 in annual tuition reimbursement once they complete their 90-day probationary period.',
      highlight: 'for up to $2,000 in annual tuition reimbursement',
      clueKo: '전치사 for와 결합 → "~의 자격이 있는" eligible (for)',
      clueEn: 'Qualified to receive a benefit ("... for") → "eligible"',
      obsCue: { rule: 'K3', need: 'eligible' },
      choices: [
        { word: 'eligible', feat: { cat: 'eligible' }, ok: true },
        { word: 'capable', feat: { cat: 'capable' } },
        { word: 'aware', feat: { cat: 'aware' } },
        { word: 'familiar', feat: { cat: 'familiar' } },
      ],
      noteKo: '전치사 for와 함께 "~을 받을 자격이 있는"을 이루는 핵심 연어는 eligible for입니다.',
      noteEn: '"Eligible for [a benefit]" pairs with "for" (unlike "capable of", "aware of", "familiar with").',
      vocab: [
        { word: 'eligible', pos: 'adj.', ko: '자격이 있는 (+ for)', phrase: 'eligible for reimbursement' },
        { word: 'probationary', pos: 'adj.', ko: '수습(기간)의', phrase: '90-day probationary period' },
      ],
    },
    {
      id: 'v-k4-01', tier: 2, rule: 'K4', part: 'vocab', dept: 'VOCAB · MARKETING',
      meta: 'TO: PR Agency  ·  FROM: Brand Desk  ·  RE: Chef Cookbook Launch',
      before: 'Ahead of next month’s hardcover launch of "Seasonal Pantry," we sent advance review copies to culinary critics and restaurateurs across Seoul and Tokyo. Three Michelin-starred chefs have already agreed to ',
      after: ' the book with cover quotes and short video interviews for our online store.',
      highlight: 'with cover quotes and short video interviews',
      clueKo: '제품·책을 공식적으로 "추천/지지하다" → endorse',
      clueEn: 'Publicly recommend or support a product → "endorse"',
      obsCue: { rule: 'K4', need: 'endorse' },
      choices: [
        { word: 'endorse', feat: { mod: 'endorse' }, ok: true },
        { word: 'enforce', feat: { mod: 'enforce' } },
        { word: 'enclose', feat: { mod: 'enclose' } },
        { word: 'endure', feat: { mod: 'endure' } },
      ],
      noteKo: '유명인이 책이나 제품을 공식 "추천·지지하다"는 endorse입니다. (enforce 시행하다 / enclose 동봉하다 — 스펠링 혼동 주의!)',
      noteEn: '"Endorse" means publicly recommending; watch out for look-alikes "enforce" and "enclose".',
      vocab: [
        { word: 'endorse', pos: 'v.', ko: '추천하다, 지지하다, 배서하다', phrase: 'endorse a book / product' },
        { word: 'enclose', pos: 'v.', ko: '(서류 등을) 동봉하다', phrase: 'enclosed please find...' },
      ],
    },
    {
      id: 'v-k4-02', tier: 2, rule: 'K4', part: 'vocab', dept: 'VOCAB · ANALYTICS',
      meta: 'TO: Editorial Board  ·  FROM: Reader Insights  ·  RE: Newsletter Redesign',
      before: 'Six weeks ago we shortened our weekly book-preview newsletter and added direct sample-chapter buttons beneath each title. The redesign has produced ',
      after: ' results: click-through rates jumped 27 percent and direct hardcover pre-orders doubled compared with last quarter.',
      highlight: 'click-through rates jumped 27 percent and ... pre-orders doubled',
      clueKo: '수치로 만져지듯 "뚜렷한/실질적인" 성과 → tangible',
      clueEn: 'Concrete, measurable results → "tangible"',
      obsCue: { rule: 'K4', need: 'tangible' },
      choices: [
        { word: 'tangible', feat: { mod: 'tangible' }, ok: true },
        { word: 'ambiguous', feat: { mod: 'ambiguous' } },
        { word: 'marginal', feat: { mod: 'marginal' } },
        { word: 'fragile', feat: { mod: 'fragile' } },
      ],
      noteKo: '클릭률 27% 상승·사전주문 2배 같은 "뚜렷하고 실질적인(유형의)" 성과는 tangible results입니다.',
      noteEn: '"Tangible results" means concrete, measurable gains (unlike "ambiguous" or "marginal").',
      vocab: [
        { word: 'tangible', pos: 'adj.', ko: '실질적인, 뚜렷한, 유형의', phrase: 'produce tangible results' },
        { word: 'ambiguous', pos: 'adj.', ko: '모호한, 애매한', phrase: 'ambiguous wording' },
      ],
    },
    {
      id: 'v-k4-03', tier: 2, rule: 'K4', part: 'vocab', dept: 'VOCAB · ECONOMICS',
      meta: 'TO: Purchasing Team  ·  FROM: Treasury  ·  RE: Currency Hedging',
      before: 'Because we buy specialty binding cloth from mills in Milan and paper pulp from suppliers in Finland, euro exchange rates directly affect our unit printing cost. Although raw-material prices tend to ',
      after: ' throughout the year, locking in a six-month forward rate keeps our catalog retail prices predictable.',
      highlight: 'throughout the year, locking in a six-month forward rate',
      clueKo: '가격·환율이 수시로 "오르내리다/변동하다" → fluctuate',
      clueEn: 'Rise and fall irregularly → "fluctuate"',
      obsCue: { rule: 'K4', need: 'fluctuate' },
      choices: [
        { word: 'fluctuate', feat: { mod: 'fluctuate' }, ok: true },
        { word: 'stabilize', feat: { mod: 'stabilize' } },
        { word: 'accumulate', feat: { mod: 'accumulate' } },
        { word: 'consolidate', feat: { mod: 'consolidate' } },
      ],
      noteKo: '원자재 가격이나 환율이 연중 "변동하다/오르내리다"는 토익 경제 지문 단골 동사 fluctuate입니다.',
      noteEn: '"Prices fluctuate throughout the year" contrasts cleanly with locking in a predictable rate.',
      vocab: [
        { word: 'fluctuate', pos: 'v.', ko: '변동하다, 오르내리다', phrase: 'prices tend to fluctuate' },
        { word: 'predictable', pos: 'adj.', ko: '예측 가능한', phrase: 'keep retail prices predictable' },
      ],
    },
  ];

  // Collect deduplicated full wordbook across all 45 memos for the built-in Vocab Notebook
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

  function buildDeck(deckTier, rand) {
    const pool = BANK.filter((item) => item.tier === deckTier);
    const chosen = [];
    const extras = [];
    for (const rule of config.rules) {
      const group = shuffle(pool.filter((item) => item.rule === rule), rand);
      if (group[0]) chosen.push(group[0]);
      if (group[1]) chosen.push(group[1]);
      for (let i = 2; i < group.length; i++) extras.push(group[i]);
    }
    const need = Math.max(0, 12 - chosen.length);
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
    const deck = buildDeck(spec.deckTier, rand);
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
    if (S.docIndex < 4) return 'opening';
    if (S.docIndex < 8) return 'rush';
    return 'deadline';
  }

  window.GAME_RULES = {
    config,
    tiers: TIERS,
    wordbook: WORDBOOK,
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
