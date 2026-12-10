// Proof Desk — Pure deterministic TOEIC RC Part 5 & Part 6 rules engine.
// Runs identically in browser (window.__GA__) and headless Node VM (ga env).
(() => {
  const TIERS = [
    { id: 0, label: 'Warmup', deckTier: 0, docs: 10, target: 2, time: 28, maxClaims: 9 },
    { id: 1, label: '600-700', deckTier: 0, docs: 10, target: 8, time: 24, maxClaims: 3 },
    { id: 2, label: '750-850', deckTier: 1, docs: 10, target: 9, time: 20, maxClaims: 3 },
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

  // 48 authored TOEIC RC Part 5 & Part 6 items: 24 for Tier 0 (600-700), 24 for Tier 1 (750-850).
  const BANK = [
    // ==================== TIER 0 (600-700 기초) ====================
    // K1: Word Form / POS Slot (5)
    {
      id: 't0-k1-01', tier: 0, rule: 'K1', part: 'part5', dept: 'HR MEMO',
      before: 'Please submit your signed ',
      after: ' to the payroll office before Friday afternoon.',
      highlight: 'your signed',
      clueKo: '소유격 + 분사 뒤 → 명사 자리', clueEn: 'After determiner + participle → Noun slot',
      obsCue: { rule: 'K1', need: 'noun' },
      choices: [
        { word: 'application', feat: { pos: 'noun' }, ok: true },
        { word: 'apply', feat: { pos: 'verb' } },
        { word: 'applicable', feat: { pos: 'adj' } },
        { word: 'applicably', feat: { pos: 'adv' } },
      ],
      noteKo: '소유격(your)과 형용사적 분사(signed) 뒤 목적어 자리에는 명사 application이 와야 합니다.',
      noteEn: 'The object slot after "your signed" requires the noun "application".',
    },
    {
      id: 't0-k1-02', tier: 0, rule: 'K1', part: 'part5', dept: 'CLIENT EMAIL',
      before: 'The logistics team responded ',
      after: ' to the supplier inquiry about delayed crates.',
      highlight: 'responded',
      clueKo: '완전자동사 수식 → 부사 자리', clueEn: 'Modifies intransitive verb → Adverb slot',
      obsCue: { rule: 'K1', need: 'adv' },
      choices: [
        { word: 'promptly', feat: { pos: 'adv' }, ok: true },
        { word: 'prompt', feat: { pos: 'adj' } },
        { word: 'promptness', feat: { pos: 'noun' } },
        { word: 'prompted', feat: { pos: 'verb' } },
      ],
      noteKo: '동사 responded를 수식하는 자리이므로 부사 promptly가 정답입니다.',
      noteEn: 'Use the adverb "promptly" to modify the verb "responded".',
    },
    {
      id: 't0-k1-03', tier: 0, rule: 'K1', part: 'part5', dept: 'SAFETY NOTICE',
      before: 'Wearing an identification badge is ',
      after: ' for all visitors entering the printing floor.',
      highlight: 'is',
      clueKo: 'be동사 보어 → 형용사 자리', clueEn: 'Subject complement after "is" → Adjective slot',
      obsCue: { rule: 'K1', need: 'adj' },
      choices: [
        { word: 'mandatory', feat: { pos: 'adj' }, ok: true },
        { word: 'mandate', feat: { pos: 'noun' } },
        { word: 'mandatorily', feat: { pos: 'adv' } },
        { word: 'mandating', feat: { pos: 'verb' } },
      ],
      noteKo: 'be동사(is) 뒤에서 주어를 설명하는 주격보어 자리이므로 형용사 mandatory가 필요합니다.',
      noteEn: 'After the linking verb "is", the complement requires the adjective "mandatory".',
    },
    {
      id: 't0-k1-04', tier: 0, rule: 'K1', part: 'part5', dept: 'FINANCE BRIEF',
      before: 'Ms. Park will ',
      after: ' the quarterly expense receipts during tomorrow morning’s audit.',
      highlight: 'will',
      clueKo: '조동사 will 뒤 → 동사원형 자리', clueEn: 'After modal "will" → Base verb slot',
      obsCue: { rule: 'K1', need: 'verb' },
      choices: [
        { word: 'verify', feat: { pos: 'verb' }, ok: true },
        { word: 'verification', feat: { pos: 'noun' } },
        { word: 'verifiable', feat: { pos: 'adj' } },
        { word: 'verifiably', feat: { pos: 'adv' } },
      ],
      noteKo: '조동사 will 뒤에는 본동사 원형(verify)이 와야 합니다.',
      noteEn: 'Modal "will" must be followed by a base verb ("verify").',
    },
    {
      id: 't0-k1-05', tier: 0, rule: 'K1', part: 'part5', dept: 'MARKETING MEMO',
      before: 'Our newest ink cartridge delivers ',
      after: ' color consistency across recycled paper stocks.',
      highlight: 'color consistency',
      clueKo: '명사구 앞 수식 → 형용사 자리', clueEn: 'Before noun phrase → Adjective slot',
      obsCue: { rule: 'K1', need: 'adj' },
      choices: [
        { word: 'exceptional', feat: { pos: 'adj' }, ok: true },
        { word: 'exception', feat: { pos: 'noun' } },
        { word: 'exceptionally', feat: { pos: 'adv' } },
        { word: 'excepted', feat: { pos: 'verb' } },
      ],
      noteKo: '명사구 color consistency를 앞에서 꾸미므로 형용사 exceptional이 와야 합니다.',
      noteEn: 'An adjective ("exceptional") is needed before the noun phrase "color consistency".',
    },

    // K2: Subject-Verb Agreement, Voice & Tense (5)
    {
      id: 't0-k2-01', tier: 0, rule: 'K2', part: 'part5', dept: 'OPS REPORT',
      before: 'The schedule of regional workshops ',
      after: ' posted on the staff portal every Monday.',
      highlight: 'The schedule',
      clueKo: '핵심 주어 The schedule(단수) + 수동태', clueEn: 'Head subject "schedule" (singular) + passive',
      obsCue: { rule: 'K2', need: 'sg-pres' },
      choices: [
        { word: 'is', feat: { agr: 'sg-pres' }, ok: true },
        { word: 'are', feat: { agr: 'pl-pres' } },
        { word: 'were', feat: { agr: 'pl-past' } },
        { word: 'being', feat: { agr: 'nonfinite' } },
      ],
      noteKo: '전치사구(of regional workshops)를 빼면 진짜 주어는 단수 The schedule이므로 단수동사 is가 맞습니다.',
      noteEn: 'Ignore "of regional workshops": singular subject "The schedule" takes singular "is".',
    },
    {
      id: 't0-k2-02', tier: 0, rule: 'K2', part: 'part5', dept: 'DISPATCH NOTE',
      before: 'All damaged parcels ',
      after: ' by the warehouse supervisor yesterday afternoon.',
      highlight: 'by the warehouse supervisor yesterday',
      clueKo: '목적어 없음 + by 행위자 + yesterday → 과거 수동태', clueEn: '"by" agent + "yesterday" → Past passive',
      obsCue: { rule: 'K2', need: 'pl-past-pass' },
      choices: [
        { word: 'were inspected', feat: { agr: 'pl-past-pass' }, ok: true },
        { word: 'inspected', feat: { agr: 'past-act' } },
        { word: 'have inspected', feat: { agr: 'perf-act' } },
        { word: 'was inspected', feat: { agr: 'sg-past-pass' } },
      ],
      noteKo: '복수 주어 All damaged parcels가 점검을 "받은" 대상(by ~)이고 과거 시점 yesterday이므로 were inspected가 정답입니다.',
      noteEn: 'Plural subject + "by" agent + "yesterday" requires past passive "were inspected".',
    },
    {
      id: 't0-k2-03', tier: 0, rule: 'K2', part: 'part5', dept: 'HR UPDATE',
      before: 'Since last October, the design studio ',
      after: ' four new packaging lines for export.',
      highlight: 'Since last October',
      clueKo: 'Since + 과거 시점 → 현재완료 시제', clueEn: '"Since + past point" → Present perfect',
      obsCue: { rule: 'K2', need: 'sg-perf-act' },
      choices: [
        { word: 'has launched', feat: { agr: 'sg-perf-act' }, ok: true },
        { word: 'launched', feat: { agr: 'past-act' } },
        { word: 'will launch', feat: { agr: 'fut-act' } },
        { word: 'launching', feat: { agr: 'nonfinite' } },
      ],
      noteKo: 'Since + 과거 시점은 현재까지 이어지는 동작을 나타내므로 현재완료 has launched를 씁니다.',
      noteEn: '"Since last October" pairs with present perfect "has launched".',
    },
    {
      id: 't0-k2-04', tier: 0, rule: 'K2', part: 'part5', dept: 'PRESS NOTICE',
      before: 'Each press operator ',
      after: ' to log ink consumption before ending the shift.',
      highlight: 'Each press operator',
      clueKo: 'Each + 단수명사 → 단수 동사', clueEn: '"Each + singular noun" → Singular verb',
      obsCue: { rule: 'K2', need: 'sg-pres-pass' },
      choices: [
        { word: 'is required', feat: { agr: 'sg-pres-pass' }, ok: true },
        { word: 'are required', feat: { agr: 'pl-pres-pass' } },
        { word: 'require', feat: { agr: 'pl-pres-act' } },
        { word: 'requiring', feat: { agr: 'nonfinite' } },
      ],
      noteKo: 'Each + 단수명사는 항상 단수 취급하며, "요구받다"의 수동 의미이므로 is required가 맞습니다.',
      noteEn: '"Each" always takes a singular verb; passive "is required" fits "to log".',
    },
    {
      id: 't0-k2-05', tier: 0, rule: 'K2', part: 'part5', dept: 'SALES MEMO',
      before: 'The board of directors ',
      after: ' the revised travel budget at next Tuesday’s meeting.',
      highlight: 'next Tuesday’s meeting',
      clueKo: '미래 시점 + 목적어(budget) → 미래 능동태', clueEn: 'Future marker + object → Future active',
      obsCue: { rule: 'K2', need: 'fut-act' },
      choices: [
        { word: 'will review', feat: { agr: 'fut-act' }, ok: true },
        { word: 'will be reviewed', feat: { agr: 'fut-pass' } },
        { word: 'reviewed', feat: { agr: 'past-act' } },
        { word: 'reviewing', feat: { agr: 'nonfinite' } },
      ],
      noteKo: '미래 시점(next Tuesday)이며 뒤에 목적어(the revised travel budget)가 있으므로 능동 미래 will review가 정답입니다.',
      noteEn: 'Future time marker with direct object "the revised travel budget" needs active "will review".',
    },

    // K3: Conjunction vs. Preposition (5)
    {
      id: 't0-k3-01', tier: 0, rule: 'K3', part: 'part5', dept: 'LOGISTICS MEMO',
      before: '',
      after: ' the sudden rainstorm, all courier vans arrived on time.',
      highlight: 'the sudden rainstorm,',
      clueKo: '명사구(동사 없음) 앞 → 전치사 자리', clueEn: 'Before noun phrase (no verb) → Preposition',
      obsCue: { rule: 'K3', need: 'prep-concessive' },
      choices: [
        { word: 'Despite', feat: { cat: 'prep-concessive' }, ok: true },
        { word: 'Although', feat: { cat: 'conj-concessive' } },
        { word: 'Even though', feat: { cat: 'conj-concessive' } },
        { word: 'Whereas', feat: { cat: 'conj-contrast' } },
      ],
      noteKo: '빈칸 뒤에 동사 없이 명사구(the sudden rainstorm)만 오므로 전치사 Despite가 정답입니다.',
      noteEn: '"The sudden rainstorm" is a noun phrase, so use preposition "Despite" (not "Although").',
    },
    {
      id: 't0-k3-02', tier: 0, rule: 'K3', part: 'part5', dept: 'FACILITIES',
      before: 'Visitors must remain in the lobby ',
      after: ' the fire alarm inspection.',
      highlight: 'the fire alarm inspection',
      clueKo: '기간 명사구 앞 → 전치사 during', clueEn: 'Before event noun phrase → Preposition "during"',
      obsCue: { rule: 'K3', need: 'prep-time' },
      choices: [
        { word: 'during', feat: { cat: 'prep-time' }, ok: true },
        { word: 'while', feat: { cat: 'conj-time' } },
        { word: 'when', feat: { cat: 'conj-time' } },
        { word: 'until', feat: { cat: 'prep-limit' } },
      ],
      noteKo: '행사/기간 명사구(the fire alarm inspection) 앞에는 전치사 during을 씁니다. while/when 뒤에는 절이 옵니다.',
      noteEn: 'Use preposition "during" before a noun phrase like "the fire alarm inspection".',
    },
    {
      id: 't0-k3-03', tier: 0, rule: 'K3', part: 'part5', dept: 'SERVICE NOTICE',
      before: 'The shipment was rerouted ',
      after: ' the coastal highway was closed for repairs.',
      highlight: 'the coastal highway was closed',
      clueKo: '주어 + 동사(절) 앞 → 이유 접속사', clueEn: 'Before full clause (S+V) → Causal conjunction',
      obsCue: { rule: 'K3', need: 'conj-cause' },
      choices: [
        { word: 'because', feat: { cat: 'conj-cause' }, ok: true },
        { word: 'because of', feat: { cat: 'prep-cause' } },
        { word: 'due to', feat: { cat: 'prep-cause' } },
        { word: 'owing to', feat: { cat: 'prep-cause' } },
      ],
      noteKo: '빈칸 뒤에 주어(the coastal highway) + 동사(was closed) 절이 이어지므로 접속사 because가 정답입니다.',
      noteEn: 'A full clause ("the coastal highway was closed") requires conjunction "because".',
    },
    {
      id: 't0-k3-04', tier: 0, rule: 'K3', part: 'part5', dept: 'POLICY BRIEF',
      before: 'Invoices cannot be paid ',
      after: ' the department head signs the voucher.',
      highlight: 'the department head signs',
      clueKo: '부정 조건 절(S+V) → 접속사 unless', clueEn: 'Before negative condition clause → "unless"',
      obsCue: { rule: 'K3', need: 'conj-cond-neg' },
      choices: [
        { word: 'unless', feat: { cat: 'conj-cond-neg' }, ok: true },
        { word: 'without', feat: { cat: 'prep-neg' } },
        { word: 'except for', feat: { cat: 'prep-excl' } },
        { word: 'besides', feat: { cat: 'prep-add' } },
      ],
      noteKo: '"~하지 않는 한" 의미로 뒤에 주어+동사 절을 이끄는 조건 접속사 unless가 맞습니다.',
      noteEn: 'Conjunction "unless" introduces the conditional clause "the department head signs...".',
    },
    {
      id: 't0-k3-05', tier: 0, rule: 'K3', part: 'part5', dept: 'OFFICE MEMO',
      before: 'Staff members may park in Lot B ',
      after: ' the main garage undergoes resurfacing.',
      highlight: 'the main garage undergoes',
      clueKo: '주어 + 동사(절) 동시 진행 → 접속사 while', clueEn: 'Before ongoing clause (S+V) → Conjunction "while"',
      obsCue: { rule: 'K3', need: 'conj-time' },
      choices: [
        { word: 'while', feat: { cat: 'conj-time' }, ok: true },
        { word: 'during', feat: { cat: 'prep-time' } },
        { word: 'within', feat: { cat: 'prep-range' } },
        { word: 'throughout', feat: { cat: 'prep-time' } },
      ],
      noteKo: '빈칸 뒤에 주어(the main garage) + 동사(undergoes) 절이 오므로 접속사 while이 정답입니다.',
      noteEn: 'Because a full clause follows, choose conjunction "while" instead of "during".',
    },

    // K4: Participles, Relatives & Part 6 Cohesion (4)
    {
      id: 't0-k4-01', tier: 0, rule: 'K4', part: 'part5', dept: 'HR EMAIL',
      before: 'Employees ',
      after: ' wish to join the seminar should register by noon.',
      highlight: 'Employees',
      clueKo: '사람 선행사 + 주격 관계대명사', clueEn: 'Person antecedent + subject relative pronoun',
      obsCue: { rule: 'K4', need: 'rel-person-subj' },
      choices: [
        { word: 'who', feat: { mod: 'rel-person-subj' }, ok: true },
        { word: 'which', feat: { mod: 'rel-thing' } },
        { word: 'whose', feat: { mod: 'rel-poss' } },
        { word: 'whom', feat: { mod: 'rel-obj' } },
      ],
      noteKo: '선행사가 사람(Employees)이고 뒤에 동사(wish)가 바로 이어지므로 주격 관계대명사 who가 정답입니다.',
      noteEn: 'Person antecedent + following verb ("wish") calls for subject relative pronoun "who".',
    },
    {
      id: 't0-k4-02', tier: 0, rule: 'K4', part: 'part5', dept: 'PRINT SPEC',
      before: 'Please check the ',
      after: ' brochure before sending the file to the bindery.',
      highlight: 'brochure',
      clueKo: '수정 "된" 브로셔 → 수동 과거분사', clueEn: 'A brochure that was revised → Past participle',
      obsCue: { rule: 'K4', need: 'part-past' },
      choices: [
        { word: 'revised', feat: { mod: 'part-past' }, ok: true },
        { word: 'revising', feat: { mod: 'part-pres' } },
        { word: 'revise', feat: { mod: 'verb-base' } },
        { word: 'revision', feat: { mod: 'noun' } },
      ],
      noteKo: '브로셔는 "수정된" 대상이므로 수동 의미의 과거분사 revised가 명사를 꾸밉니다.',
      noteEn: 'The brochure receives the action of revising, so use past participle "revised".',
    },
    {
      id: 't0-k4-03', tier: 0, rule: 'K4', part: 'part6', dept: 'PART 6 · MEMO',
      before: 'The main printer is offline for maintenance today. ',
      after: ', please route urgent contracts to the third-floor copier.',
      highlight: 'offline for maintenance today.',
      clueKo: '원인 → 결과 연결 부사 (Part 6)', clueEn: 'Cause → Result transition (Part 6)',
      obsCue: { rule: 'K4', need: 'trans-result' },
      choices: [
        { word: 'Therefore', feat: { mod: 'trans-result' }, ok: true },
        { word: 'However', feat: { mod: 'trans-contrast' } },
        { word: 'Otherwise', feat: { mod: 'trans-alt' } },
        { word: 'Besides', feat: { mod: 'trans-add' } },
      ],
      noteKo: '앞 문장(프린터 점검 중)의 자연스러운 결과/대안을 안내하므로 Therefore(따라서)가 적절합니다.',
      noteEn: 'The second sentence states the practical consequence of the outage, fitting "Therefore".',
    },
    {
      id: 't0-k4-04', tier: 0, rule: 'K4', part: 'part6', dept: 'PART 6 · EMAIL',
      before: 'We expected paper costs to rise sharply this spring. ',
      after: ', our supplier offered a ten-percent loyalty discount.',
      highlight: 'expected paper costs to rise',
      clueKo: '예상과 반대되는 결과 → 역접 연결어 (Part 6)', clueEn: 'Unexpected contrast → Adversative transition',
      obsCue: { rule: 'K4', need: 'trans-contrast' },
      choices: [
        { word: 'However', feat: { mod: 'trans-contrast' }, ok: true },
        { word: 'Consequently', feat: { mod: 'trans-result' } },
        { word: 'Furthermore', feat: { mod: 'trans-add' } },
        { word: 'Similarly', feat: { mod: 'trans-sim' } },
      ],
      noteKo: '가격 상승을 예상했으나 반대로 할인을 받았으므로 역접 접속부사 However가 정답입니다.',
      noteEn: 'A loyalty discount contrasts with expecting higher costs, requiring "However".',
    },

    // K5: Business Collocations & Vocabulary (5)
    {
      id: 't0-k5-01', tier: 0, rule: 'K5', part: 'part5', dept: 'COMPLIANCE',
      before: 'Every vendor must ',
      after: ' with our updated data-privacy guidelines.',
      highlight: 'with our updated data-privacy guidelines',
      clueKo: '~을 준수하다 → comply with 연어', clueEn: 'Fixed collocation: "comply with" guidelines',
      obsCue: { rule: 'K5', need: 'comply-with' },
      choices: [
        { word: 'comply', feat: { colloc: 'comply-with' }, ok: true },
        { word: 'follow', feat: { colloc: 'follow-obj' } },
        { word: 'obey', feat: { colloc: 'obey-obj' } },
        { word: 'submit', feat: { colloc: 'submit-to' } },
      ],
      noteKo: '전치사 with와 함께 "규정을 준수하다"를 이루는 토익 최빈출 연어는 comply with입니다. (follow/obey는 타동사)',
      noteEn: '"Comply" pairs with "with" ("comply with guidelines"); "follow" and "obey" take direct objects.',
    },
    {
      id: 't0-k5-02', tier: 0, rule: 'K5', part: 'part5', dept: 'HR BENEFITS',
      before: 'Full-time editors are ',
      after: ' for annual commuter reimbursement after 90 days.',
      highlight: 'for annual commuter reimbursement',
      clueKo: '~할 자격이 있는 → eligible for 연어', clueEn: 'Fixed collocation: "eligible for" benefits',
      obsCue: { rule: 'K5', need: 'eligible-for' },
      choices: [
        { word: 'eligible', feat: { colloc: 'eligible-for' }, ok: true },
        { word: 'capable', feat: { colloc: 'capable-of' } },
        { word: 'aware', feat: { colloc: 'aware-of' } },
        { word: 'familiar', feat: { colloc: 'familiar-with' } },
      ],
      noteKo: '전치사 for와 결합해 "~의 자격이 있다"를 뜻하는 be eligible for가 정답입니다.',
      noteEn: '"Eligible for" means qualified to receive a benefit ("capable of", "aware of", "familiar with").',
    },
    {
      id: 't0-k5-03', tier: 0, rule: 'K5', part: 'part5', dept: 'FINANCE MEMO',
      before: 'The company will ',
      after: ' staff for approved hotel and rail expenses.',
      highlight: 'for approved hotel and rail expenses',
      clueKo: '비용을 환급/변제하다 → reimburse A for B', clueEn: 'Pay back expenses → "reimburse A for B"',
      obsCue: { rule: 'K5', need: 'reimburse' },
      choices: [
        { word: 'reimburse', feat: { colloc: 'reimburse' }, ok: true },
        { word: 'donate', feat: { colloc: 'donate' } },
        { word: 'withdraw', feat: { colloc: 'withdraw' } },
        { word: 'deposit', feat: { colloc: 'deposit' } },
      ],
      noteKo: '직원의 출장 경비를 사후 정산해 돌려주는 동사는 reimburse (A for B)입니다.',
      noteEn: '"Reimburse [person] for [expense]" is the standard workplace collocation for expense repayment.',
    },
    {
      id: 't0-k5-04', tier: 0, rule: 'K5', part: 'part5', dept: 'EVENT DESK',
      before: 'Please note that the workshop timetable is still ',
      after: ' and may change before Monday.',
      highlight: 'may change before Monday',
      clueKo: '바뀔 수 있는(잠정적인) 일정 → tentative', clueEn: 'Subject to change → "tentative"',
      obsCue: { rule: 'K5', need: 'tentative' },
      choices: [
        { word: 'tentative', feat: { colloc: 'tentative' }, ok: true },
        { word: 'permanent', feat: { colloc: 'permanent' } },
        { word: 'vacant', feat: { colloc: 'vacant' } },
        { word: 'abundant', feat: { colloc: 'abundant' } },
      ],
      noteKo: '뒤에 "월요일 전에 바뀔 수 있다"는 단서가 있으므로 "잠정적인" 뜻의 tentative가 정확합니다.',
      noteEn: '"May change before Monday" directly points to "tentative" (provisional).',
    },
    {
      id: 't0-k5-05', tier: 0, rule: 'K5', part: 'part5', dept: 'TRAVEL DESK',
      before: 'Travelers should confirm their flight itineraries at least 24 hours in ',
      after: '.',
      highlight: 'in',
      clueKo: '미리, 사전에 → in advance 관용구', clueEn: 'Ahead of time → "in advance"',
      obsCue: { rule: 'K5', need: 'in-advance' },
      choices: [
        { word: 'advance', feat: { colloc: 'in-advance' }, ok: true },
        { word: 'progress', feat: { colloc: 'in-progress' } },
        { word: 'charge', feat: { colloc: 'in-charge' } },
        { word: 'return', feat: { colloc: 'in-return' } },
      ],
      noteKo: '시간 표현 뒤에서 "미리/사전에"를 뜻하는 고정 표현은 in advance입니다.',
      noteEn: '"24 hours in advance" is a fixed business idiom meaning ahead of time.',
    },

    // ==================== TIER 1 (750-850 실전) ====================
    // K1: Word Form / POS Slot (5)
    {
      id: 't1-k1-01', tier: 1, rule: 'K1', part: 'part5', dept: 'AUDIT MEMO',
      before: 'The CFO emphasized the need for ',
      after: ' transparent reporting across all overseas branches.',
      highlight: 'transparent reporting',
      clueKo: '형용사(transparent) 수식 → 부사 자리 (함정: 전치사 for)', clueEn: 'Modifies adjective "transparent" → Adverb',
      obsCue: { rule: 'K1', need: 'adv' },
      choices: [
        { word: 'consistently', feat: { pos: 'adv' }, ok: true },
        { word: 'consistent', feat: { pos: 'adj' } },
        { word: 'consistency', feat: { pos: 'noun' } },
        { word: 'consist', feat: { pos: 'verb' } },
      ],
      noteKo: '전치사 for의 목적어는 reporting이고, 그 앞 형용사 transparent를 수식하는 자리이므로 부사 consistently가 정답입니다.',
      noteEn: 'The noun is already "reporting"; modify adjective "transparent" with adverb "consistently".',
    },
    {
      id: 't1-k1-02', tier: 1, rule: 'K1', part: 'part5', dept: 'LEGAL NOTICE',
      before: 'Unauthorized ',
      after: ' of subscriber records will result in immediate termination.',
      highlight: 'Unauthorized ... of subscriber records',
      clueKo: '형용사 뒤 + 전치사 of 앞 → 명사 자리', clueEn: 'Between adjective and "of" → Noun slot',
      obsCue: { rule: 'K1', need: 'noun' },
      choices: [
        { word: 'disclosure', feat: { pos: 'noun' }, ok: true },
        { word: 'disclose', feat: { pos: 'verb' } },
        { word: 'disclosing', feat: { pos: 'part' } },
        { word: 'disclosed', feat: { pos: 'adj' } },
      ],
      noteKo: '형용사 Unauthorized의 수식을 받고 전치사 of 앞에 위치하므로 순수 명사 disclosure가 필요합니다.',
      noteEn: 'Between adjective "Unauthorized" and "of", use the abstract noun "disclosure".',
    },
    {
      id: 't1-k1-03', tier: 1, rule: 'K1', part: 'part5', dept: 'SUPPLY CHAIN',
      before: 'Rising pulp prices made the smaller print run financially ',
      after: ' for regional distributors.',
      highlight: 'made the smaller print run financially',
      clueKo: '5형식 make + O + [목적격보어 형용사]', clueEn: 'make + Object + [Adjective complement]',
      obsCue: { rule: 'K1', need: 'adj' },
      choices: [
        { word: 'unviable', feat: { pos: 'adj' }, ok: true },
        { word: 'unviably', feat: { pos: 'adv' } },
        { word: 'viability', feat: { pos: 'noun' } },
        { word: 'viablely', feat: { pos: 'nonword' } },
      ],
      noteKo: '5형식 동사 make의 목적격보어 자리(부사 financially의 수식)에는 형용사 unviable이 와야 합니다.',
      noteEn: '"Make + object + complement" requires an adjective ("unviable") after adverb "financially".',
    },
    {
      id: 't1-k1-04', tier: 1, rule: 'K1', part: 'part5', dept: 'R&D BRIEF',
      before: 'The prototype performed ',
      after: ' better than the legacy model in humidity trials.',
      highlight: 'better than',
      clueKo: '비교급(better) 강조 → 부사 자리', clueEn: 'Intensifies comparative "better" → Adverb',
      obsCue: { rule: 'K1', need: 'adv' },
      choices: [
        { word: 'substantially', feat: { pos: 'adv' }, ok: true },
        { word: 'substantial', feat: { pos: 'adj' } },
        { word: 'substance', feat: { pos: 'noun' } },
        { word: 'substantiate', feat: { pos: 'verb' } },
      ],
      noteKo: '비교급 better를 강조 수식하는 자리에는 부사 substantially가 들어갑니다.',
      noteEn: 'Use adverb "substantially" to intensify the comparative "better".',
    },
    {
      id: 't1-k1-05', tier: 1, rule: 'K1', part: 'part5', dept: 'PROCUREMENT',
      before: 'We require written ',
      after: ' from both division chiefs prior to equipment installation.',
      highlight: 'written ... from',
      clueKo: '분사 형용사(written) 뒤 목적어 → 명사 자리', clueEn: 'Object after "written" → Noun slot',
      obsCue: { rule: 'K1', need: 'noun' },
      choices: [
        { word: 'authorization', feat: { pos: 'noun' }, ok: true },
        { word: 'authorize', feat: { pos: 'verb' } },
        { word: 'authoritative', feat: { pos: 'adj' } },
        { word: 'authoritatively', feat: { pos: 'adv' } },
      ],
      noteKo: '동사 require의 목적어로 형용사 written의 수식을 받는 명사 authorization이 와야 합니다.',
      noteEn: '"Require written [noun]" takes the noun "authorization".',
    },

    // K2: Subject-Verb Agreement, Voice & Tense (5)
    {
      id: 't1-k2-01', tier: 1, rule: 'K2', part: 'part5', dept: 'EXECUTIVE MEMO',
      before: 'A collection of archival maps from three branch libraries ',
      after: ' on display in the atrium next month.',
      highlight: 'A collection ... next month',
      clueKo: '핵심 주어 A collection(단수) + 미래 시제', clueEn: 'Head noun "A collection" (singular) + future',
      obsCue: { rule: 'K2', need: 'fut-be' },
      choices: [
        { word: 'will be', feat: { agr: 'fut-be' }, ok: true },
        { word: 'have been', feat: { agr: 'pl-perf' } },
        { word: 'are', feat: { agr: 'pl-pres' } },
        { word: 'were', feat: { agr: 'pl-past' } },
      ],
      noteKo: '전치사구(of archival maps from three branch libraries)를 빼면 단수 주어 A collection이며, 미래 시점 next month이므로 will be가 정답입니다.',
      noteEn: 'Head noun "A collection" is singular and "next month" indicates future "will be".',
    },
    {
      id: 't1-k2-02', tier: 1, rule: 'K2', part: 'part5', dept: 'PRODUCTION LOG',
      before: 'By the time the client arrives tomorrow, the proofs ',
      after: ' and bound into folders.',
      highlight: 'By the time the client arrives tomorrow',
      clueKo: 'By the time + 미래 시점 + 목적어 없음 → 미래완료 수동태', clueEn: '"By the time" future + no object → Future perfect passive',
      obsCue: { rule: 'K2', need: 'fut-perf-pass' },
      choices: [
        { word: 'will have been printed', feat: { agr: 'fut-perf-pass' }, ok: true },
        { word: 'will have printed', feat: { agr: 'fut-perf-act' } },
        { word: 'had been printed', feat: { agr: 'past-perf-pass' } },
        { word: 'are printing', feat: { agr: 'prog-act' } },
      ],
      noteKo: 'By the time + 미래 완료 시점이며 주어(the proofs)가 인쇄되는 대상이므로 미래완료 수동태 will have been printed가 정답입니다.',
      noteEn: '"By the time" + future deadline with passive subject "proofs" needs "will have been printed".',
    },
    {
      id: 't1-k2-03', tier: 1, rule: 'K2', part: 'part5', dept: 'HR POLICY',
      before: 'Neither the regional director nor the two coordinators ',
      after: ' notified of the venue change.',
      highlight: 'nor the two coordinators',
      clueKo: 'Neither A nor B → B(복수)에 수 일치', clueEn: '"Neither A nor B" agrees with nearer subject B (plural)',
      obsCue: { rule: 'K2', need: 'pl-past-pass' },
      choices: [
        { word: 'were', feat: { agr: 'pl-past-pass' }, ok: true },
        { word: 'was', feat: { agr: 'sg-past-pass' } },
        { word: 'has been', feat: { agr: 'sg-perf-pass' } },
        { word: 'is', feat: { agr: 'sg-pres-pass' } },
      ],
      noteKo: 'Neither A nor B 구문은 동사에 가까운 B(the two coordinators, 복수)에 수를 일치시키므로 were가 정답입니다.',
      noteEn: 'In "Neither A nor B", the verb agrees with B ("the two coordinators", plural) → "were".',
    },
    {
      id: 't1-k2-04', tier: 1, rule: 'K2', part: 'part5', dept: 'IT DISPATCH',
      before: 'The number of remote support tickets ',
      after: ' steadily since the automated helpdesk launched.',
      highlight: 'The number of ... since',
      clueKo: 'The number of (~의 수, 단수) + since(현재완료)', clueEn: '"The number of" (singular) + "since" (present perfect)',
      obsCue: { rule: 'K2', need: 'sg-perf-act' },
      choices: [
        { word: 'has declined', feat: { agr: 'sg-perf-act' }, ok: true },
        { word: 'have declined', feat: { agr: 'pl-perf-act' } },
        { word: 'declined', feat: { agr: 'past-act' } },
        { word: 'are declining', feat: { agr: 'pl-prog' } },
      ],
      noteKo: '"The number of + 복수명사"는 "~의 수"로 단수 취급하며 since와 함께 현재완료 has declined를 씁니다. (A number of는 복수)',
      noteEn: '"The number of" is singular (unlike "A number of"), and "since" calls for "has declined".',
    },
    {
      id: 't1-k2-05', tier: 1, rule: 'K2', part: 'part5', dept: 'BOARD MINUTES',
      before: 'The committee recommends that every branch ',
      after: ' its backup generator before winter.',
      highlight: 'recommends that every branch',
      clueKo: '제안/요구 동사(recommend) + that절 → 동사원형(should 생략)', clueEn: 'Subjunctive after "recommends that" → Base verb',
      obsCue: { rule: 'K2', need: 'subjunctive-base' },
      choices: [
        { word: 'test', feat: { agr: 'subjunctive-base' }, ok: true },
        { word: 'tests', feat: { agr: 'sg-pres-act' } },
        { word: 'tested', feat: { agr: 'past-act' } },
        { word: 'testing', feat: { agr: 'nonfinite' } },
      ],
      noteKo: '제안·권고 동사(recommend/insist/suggest) 뒤 that절은 당위 가정법으로 주어 인칭과 무관하게 동사원형 test를 씁니다.',
      noteEn: 'Mandative subjunctive after "recommends that" requires the bare infinitive "test".',
    },

    // K3: Conjunction vs. Preposition (5)
    {
      id: 't1-k3-01', tier: 1, rule: 'K3', part: 'part5', dept: 'CONTRACT NOTE',
      before: '',
      after: ' the final galley is approved, production plates will be etched immediately.',
      highlight: 'the final galley is approved,',
      clueKo: '조건/시간 절(S+V) → 접속사 Once (~하자마자/일단)', clueEn: 'Before full clause (S+V) → Conjunction "Once"',
      obsCue: { rule: 'K3', need: 'conj-once' },
      choices: [
        { word: 'Once', feat: { cat: 'conj-once' }, ok: true },
        { word: 'Upon', feat: { cat: 'prep-upon' } },
        { word: 'Following', feat: { cat: 'prep-after' } },
        { word: 'Given', feat: { cat: 'prep-given' } },
      ],
      noteKo: '뒤에 주어+동사 절(the final galley is approved)이 오므로 접속사 Once가 맞습니다. Upon/Following은 전치사입니다.',
      noteEn: 'Use conjunction "Once" before a clause; "Upon" and "Following" are prepositions.',
    },
    {
      id: 't1-k3-02', tier: 1, rule: 'K3', part: 'part5', dept: 'SHIPPING ALERT',
      before: 'Export pallets were held at customs ',
      after: ' an incomplete declaration form.',
      highlight: 'an incomplete declaration form',
      clueKo: '원인 명사구 앞 → 전치사구 owing to', clueEn: 'Before causal noun phrase → Preposition "owing to"',
      obsCue: { rule: 'K3', need: 'prep-cause' },
      choices: [
        { word: 'owing to', feat: { cat: 'prep-cause' }, ok: true },
        { word: 'since', feat: { cat: 'conj-cause' } },
        { word: 'now that', feat: { cat: 'conj-cause' } },
        { word: 'inasmuch as', feat: { cat: 'conj-cause' } },
      ],
      noteKo: '빈칸 뒤가 동사 없는 명사구(an incomplete declaration form)이므로 이유 전치사 owing to가 정답입니다.',
      noteEn: 'Before a noun phrase, choose causal preposition "owing to" (not conjunctions "since" or "now that").',
    },
    {
      id: 't1-k3-03', tier: 1, rule: 'K3', part: 'part5', dept: 'SALES REVIEW',
      before: 'Domestic subscriptions rose 12 percent, ',
      after: ' overseas print orders remained flat.',
      highlight: 'overseas print orders remained flat',
      clueKo: '두 절의 대조 → 접속사 whereas', clueEn: 'Contrasting two clauses → Conjunction "whereas"',
      obsCue: { rule: 'K3', need: 'conj-contrast' },
      choices: [
        { word: 'whereas', feat: { cat: 'conj-contrast' }, ok: true },
        { word: 'unlike', feat: { cat: 'prep-contrast' } },
        { word: 'instead of', feat: { cat: 'prep-alt' } },
        { word: 'contrary to', feat: { cat: 'prep-contrast' } },
      ],
      noteKo: '뒤에 주어+동사 절(overseas print orders remained flat)이 대조되므로 접속사 whereas(~인 반면에)가 필요합니다.',
      noteEn: 'Contrast two full clauses with conjunction "whereas" ("unlike" and "contrary to" take noun phrases).',
    },
    {
      id: 't1-k3-04', tier: 1, rule: 'K3', part: 'part5', dept: 'POLICY UPDATE',
      before: '',
      after: ' receiving your security token, please reset the temporary PIN.',
      highlight: 'receiving your security token',
      clueKo: '동명사구(receiving ~) 앞 → 전치사 Upon (~하자마자)', clueEn: 'Before gerund phrase → Preposition "Upon"',
      obsCue: { rule: 'K3', need: 'prep-upon' },
      choices: [
        { word: 'Upon', feat: { cat: 'prep-upon' }, ok: true },
        { word: 'As soon as', feat: { cat: 'conj-time' } },
        { word: 'Provided that', feat: { cat: 'conj-cond' } },
        { word: 'Unless', feat: { cat: 'conj-cond-neg' } },
      ],
      noteKo: '빈칸 뒤에 동명사구(receiving ~)가 바로 오므로 "Upon + -ing (~하자마자)" 전치사 구문이 정답입니다.',
      noteEn: '"Upon + gerund" ("Upon receiving") means immediately after; "As soon as" requires a clause.',
    },
    {
      id: 't1-k3-05', tier: 1, rule: 'K3', part: 'part5', dept: 'LEGAL BRIEF',
      before: 'The lease will renew automatically ',
      after: ' written notice is submitted 30 days ahead.',
      highlight: 'written notice is submitted',
      clueKo: '조건 절(S+V) → 접속사 provided that', clueEn: 'Before conditional clause (S+V) → "provided that"',
      obsCue: { rule: 'K3', need: 'conj-cond' },
      choices: [
        { word: 'provided that', feat: { cat: 'conj-cond' }, ok: true },
        { word: 'in case of', feat: { cat: 'prep-cond' } },
        { word: 'regardless of', feat: { cat: 'prep-concessive' } },
        { word: 'prior to', feat: { cat: 'prep-time' } },
      ],
      noteKo: '"~한다는 조건으로" 의미의 조건 접속사 provided that 뒤에 완전한 절(written notice is submitted)이 옵니다.',
      noteEn: 'Conjunction "provided that" introduces the condition clause; "in case of" takes a noun phrase.',
    },

    // K4: Participles, Relatives & Part 6 Cohesion (5)
    {
      id: 't1-k4-01', tier: 1, rule: 'K4', part: 'part5', dept: 'HR DIRECTORY',
      before: 'Applicants ',
      after: ' portfolios pass initial screening will be invited to a workshop.',
      highlight: 'Applicants ... portfolios',
      clueKo: '명사(portfolios) 앞 소유 관계 → 소유격 관계대명사 whose', clueEn: 'Possession before noun "portfolios" → "whose"',
      obsCue: { rule: 'K4', need: 'rel-poss' },
      choices: [
        { word: 'whose', feat: { mod: 'rel-poss' }, ok: true },
        { word: 'who', feat: { mod: 'rel-person-subj' } },
        { word: 'which', feat: { mod: 'rel-thing' } },
        { word: 'whom', feat: { mod: 'rel-obj' } },
      ],
      noteKo: '선행사 Applicants의 소유(지원자들의 포트폴리오)를 나타내며 뒤에 관사 없는 명사 portfolios가 오므로 whose가 정답입니다.',
      noteEn: 'Possessive relative "whose" links "Applicants" to the following noun "portfolios".',
    },
    {
      id: 't1-k4-02', tier: 1, rule: 'K4', part: 'part5', dept: 'PRESS DISPATCH',
      before: 'All invoices ',
      after: ' after 5:00 P.M. will be processed on the next business day.',
      highlight: 'All invoices ... after 5:00 P.M.',
      clueKo: '목적어 없음 + 수동 후치수식 → 과거분사 submitted', clueEn: 'Passive post-modifier (no object) → Past participle',
      obsCue: { rule: 'K4', need: 'part-past' },
      choices: [
        { word: 'submitted', feat: { mod: 'part-past' }, ok: true },
        { word: 'submitting', feat: { mod: 'part-pres' } },
        { word: 'submit', feat: { mod: 'verb-base' } },
        { word: 'submission', feat: { mod: 'noun' } },
      ],
      noteKo: '이미 본동사 will be processed가 있으므로 분사 자리이며, 청구서가 "제출된" 수동 관계이므로 submitted가 맞습니다.',
      noteEn: 'Main verb is "will be processed"; use passive participle "submitted" to modify "invoices".',
    },
    {
      id: 't1-k4-03', tier: 1, rule: 'K4', part: 'part5', dept: 'TECH MEMO',
      before: 'Engineers ',
      after: ' the new press calibration tool reported 30% faster setup.',
      highlight: 'the new press calibration tool reported',
      clueKo: '뒤에 목적어(tool) 있음 + 능동 후치수식 → 현재분사 testing', clueEn: 'Active post-modifier with object → Present participle',
      obsCue: { rule: 'K4', need: 'part-pres' },
      choices: [
        { word: 'testing', feat: { mod: 'part-pres' }, ok: true },
        { word: 'tested', feat: { mod: 'part-past' } },
        { word: 'test', feat: { mod: 'verb-base' } },
        { word: 'testable', feat: { mod: 'adj' } },
      ],
      noteKo: '본동사 reported가 뒤에 있고 빈칸 뒤에 목적어(the new press calibration tool)가 있으므로 능동 현재분사 testing이 정답입니다.',
      noteEn: 'Engineers actively test the tool (followed by direct object), requiring present participle "testing".',
    },
    {
      id: 't1-k4-04', tier: 1, rule: 'K4', part: 'part6', dept: 'PART 6 · NOTICE',
      before: 'Please return your signed locker form by Friday at 4:00 P.M. ',
      after: ', your access badge will be deactivated over the weekend.',
      highlight: 'by Friday at 4:00 P.M.',
      clueKo: '조건 불이행 시 결과 → Otherwise (그렇지 않으면)', clueEn: 'Consequence of non-compliance → "Otherwise"',
      obsCue: { rule: 'K4', need: 'trans-alt' },
      choices: [
        { word: 'Otherwise', feat: { mod: 'trans-alt' }, ok: true },
        { word: 'Meanwhile', feat: { mod: 'trans-sim' } },
        { word: 'Likewise', feat: { mod: 'trans-add' } },
        { word: 'Nevertheless', feat: { mod: 'trans-contrast' } },
      ],
      noteKo: '앞 문장의 기한을 지키지 않을 때 생기는 불이익(출입증 비활성화)을 연결하므로 Otherwise(그렇지 않으면)가 정답입니다.',
      noteEn: '"Otherwise" introduces the negative consequence of failing to return the form on time.',
    },
    {
      id: 't1-k4-05', tier: 1, rule: 'K4', part: 'part6', dept: 'PART 6 · BRIEF',
      before: 'The bindery crew is calibrating the folding rollers upstairs. ',
      after: ', the art desk is finalizing the cover proofs for sign-off.',
      highlight: 'is calibrating ... is finalizing',
      clueKo: '동시에 진행되는 두 작업 → Meanwhile (그동안 한편)', clueEn: 'Two simultaneous tasks → "Meanwhile"',
      obsCue: { rule: 'K4', need: 'trans-sim' },
      choices: [
        { word: 'Meanwhile', feat: { mod: 'trans-sim' }, ok: true },
        { word: 'Consequently', feat: { mod: 'trans-result' } },
        { word: 'Otherwise', feat: { mod: 'trans-alt' } },
        { word: 'Instead', feat: { mod: 'trans-contrast' } },
      ],
      noteKo: '두 팀이 동시에 각자의 작업을 진행하는 흐름이므로 Meanwhile(한편/그동안에)이 정확합니다.',
      noteEn: 'Two parallel ongoing actions connect naturally with "Meanwhile".',
    },

    // K5: Business Collocations & Vocabulary (4)
    {
      id: 't1-k5-01', tier: 1, rule: 'K5', part: 'part5', dept: 'AUDIT REPORT',
      before: 'The accountant flagged a $420 ',
      after: ' between the purchase order and the final invoice.',
      highlight: 'between the purchase order and the final invoice',
      clueKo: '두 서류 간의 금액 불일치/차이 → discrepancy', clueEn: 'Mismatch between two figures → "discrepancy"',
      obsCue: { rule: 'K5', need: 'discrepancy' },
      choices: [
        { word: 'discrepancy', feat: { colloc: 'discrepancy' }, ok: true },
        { word: 'compliment', feat: { colloc: 'compliment' } },
        { word: 'proximity', feat: { colloc: 'proximity' } },
        { word: 'warranty', feat: { colloc: 'warranty' } },
      ],
      noteKo: '발주서와 청구서 사이의 "불일치/차이"를 가리키는 회계·감사 핵심 어휘는 discrepancy입니다.',
      noteEn: '"Discrepancy between A and B" is the exact business term for a mismatch in records.',
    },
    {
      id: 't1-k5-02', tier: 1, rule: 'K5', part: 'part5', dept: 'OPS STRATEGY',
      before: 'Consolidating our regional warehouses will ',
      after: ' order fulfillment and cut transit errors.',
      highlight: 'order fulfillment and cut transit errors',
      clueKo: '업무 절차를 간소화·효율화하다 → streamline', clueEn: 'Make a workflow more efficient → "streamline"',
      obsCue: { rule: 'K5', need: 'streamline' },
      choices: [
        { word: 'streamline', feat: { colloc: 'streamline' }, ok: true },
        { word: 'hesitate', feat: { colloc: 'hesitate' } },
        { word: 'accumulate', feat: { colloc: 'accumulate' } },
        { word: 'fluctuate', feat: { colloc: 'fluctuate' } },
      ],
      noteKo: '절차나 물류를 "효율화·간소화하다"를 뜻하는 토익 800+ 필수 동사는 streamline입니다.',
      noteEn: '"Streamline order fulfillment" means making an operational process faster and simpler.',
    },
    {
      id: 't1-k5-03', tier: 1, rule: 'K5', part: 'part5', dept: 'BOARD RESOLUTION',
      before: 'The seven trustees voted ',
      after: ' to adopt the green-paper procurement charter.',
      highlight: 'voted',
      clueKo: '만장일치로 투표하다 → vote unanimously', clueEn: 'All members agree in a vote → "unanimously"',
      obsCue: { rule: 'K5', need: 'unanimously' },
      choices: [
        { word: 'unanimously', feat: { colloc: 'unanimously' }, ok: true },
        { word: 'barely', feat: { colloc: 'barely' } },
        { word: 'abruptly', feat: { colloc: 'abruptly' } },
        { word: 'marginally', feat: { colloc: 'marginally' } },
      ],
      noteKo: '이사회 표결(voted)과 자주 결합하는 부사로 "만장일치로"를 뜻하는 unanimously가 정답입니다.',
      noteEn: '"Voted unanimously" is a classic business collocation meaning full agreement.',
    },
    {
      id: 't1-k5-04', tier: 1, rule: 'K5', part: 'part5', dept: 'REGULATORY MEMO',
      before: 'All export labels were revised in ',
      after: ' with the new municipal safety standard.',
      highlight: 'in ... with the new municipal safety standard',
      clueKo: '~에 따라/부합하여 → in accordance with', clueEn: 'Fixed phrase: "in accordance with" a standard',
      obsCue: { rule: 'K5', need: 'in-accordance-with' },
      choices: [
        { word: 'accordance', feat: { colloc: 'in-accordance-with' }, ok: true },
        { word: 'attendance', feat: { colloc: 'attendance' } },
        { word: 'allowance', feat: { colloc: 'allowance' } },
        { word: 'appearance', feat: { colloc: 'appearance' } },
      ],
      noteKo: '"in accordance with + 규정/표준(~에 따라)"은 토익 Part 5·6 단골 고정 표현입니다.',
      noteEn: '"In accordance with [a standard]" is a high-frequency regulatory phrase.',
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
    // Guarantee 2 docs from each of the 5 TOEIC RC rules (K1..K5) per 10-doc shift.
    for (const rule of config.rules) {
      const group = shuffle(pool.filter((item) => item.rule === rule), rand);
      chosen.push(group[0], group[1]);
    }
    const ordered = shuffle(chosen, rand);
    return ordered.map((item) => {
      const shuffledChoices = shuffle(item.choices, rand);
      const answerIndex = shuffledChoices.findIndex((c) => c.ok);
      return {
        id: item.id,
        tier: item.tier,
        rule: item.rule,
        part: item.part,
        dept: item.dept,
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
    const spec = TIERS[tier] ?? TIERS[1];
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

  // Public observation for agents — exposes sentence structural cues and visible block features,
  // never the answer index or future unseen documents.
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
    if (S.docIndex < 3) return 'opening';
    if (S.docIndex < 7) return 'rush';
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
        // Reorder private unrevealed future documents and mutate RNG without touching the current desk view.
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
