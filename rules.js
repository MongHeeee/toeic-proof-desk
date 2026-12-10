// Proof Desk v0.2.0 — Pure deterministic long-form TOEIC RC Part 6 & Part 7 rules engine.
// Runs identically in browser (window.__GA__) and headless Node VM (ga env).
(() => {
  const TIERS = [
    { id: 0, label: 'Warmup', deckTier: 0, docs: 12, target: 3, time: 34, maxClaims: 10 },
    { id: 1, label: '600-700', deckTier: 0, docs: 12, target: 9, time: 28, maxClaims: 3 },
    { id: 2, label: '750-850', deckTier: 1, docs: 12, target: 10, time: 24, maxClaims: 3 },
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

  // 30 full multi-sentence TOEIC RC Part 6 & Part 7 business memos/emails:
  // 15 for Tier 0 (600-700 기초) + 15 for Tier 1 (750-850 실전), 3 per rule K1..K5 per tier.
  const BANK = [
    // ==================== TIER 0 (600-700 기초 · Long Passages) ====================
    // K1: Word Form & POS Slot (3)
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
    },

    // K2: Subject-Verb Agreement, Voice & Tense (3)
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
    },

    // K3: Conjunction vs. Preposition (3)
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
    },

    // K4: Participles, Relatives & Part 6 Cohesion (3)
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
    },

    // K5: Business Collocations & Vocabulary (3)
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
    },

    // ==================== TIER 1 (750-850 실전 · Long Passages) ====================
    // K1: Word Form & POS Slot (3)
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
    },

    // K2: Subject-Verb Agreement, Voice & Tense (3)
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
    },

    // K3: Conjunction vs. Preposition (3)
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
    },

    // K4: Participles, Relatives & Part 6 Cohesion (3)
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
    },

    // K5: Business Collocations & Vocabulary (3)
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
    },
  ];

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

  function buildDeck(tier, rand) {
    const pool = BANK.filter((item) => item.tier === tier);
    const chosen = [];
    const extras = [];
    // Guarantee at least 2 docs from each of K1..K5 (= 10), plus 2 additional docs (= 12 total).
    for (const rule of config.rules) {
      const group = shuffle(pool.filter((item) => item.rule === rule), rand);
      chosen.push(group[0], group[1]);
      if (group[2]) extras.push(group[2]);
    }
    const bonus = shuffle(extras, rand).slice(0, 2);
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
      };
    });
  }

  function makeState(seed, tier, rand) {
    const spec = TIERS[tier] ?? TIERS[2];
    const deck = buildDeck(spec.deckTier, rand);
    const ruleStats = {};
    for (const r of config.rules) ruleStats[r] = { right: 0, total: 0 };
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
    setBrowserTier(tier) {
      const idx = Number(tier);
      if (idx === 0 || idx === 1 || idx === 2) config.browserTier = idx;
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
