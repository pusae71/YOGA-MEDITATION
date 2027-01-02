/* 명상 가이드 자료
   - 모든 문구는 앱을 위해 새로 쓴 한국어 안내와 요약이에요. 경전이나 논문의 직접 인용이 아니에요.
   - 경전 요약은 공개된 영어 번역(Johnston, Pancham Sinh, Telang)을 바탕으로 했어요.
   - steps: [시작 비율, 안내]. 비율은 마무리 단계 전까지의 시간 기준이고, END는 마무리 단계예요. */
window.MED = (() => {
  const END = -1;
  const R = {
    ys: ['요가 수트라', '파탄잘리 『요가 수트라』, Charles Johnston 영역 (Project Gutenberg)', 'https://www.gutenberg.org/files/2526/2526-h/2526-h.htm', 'text'],
    vyasa: ['비야사 주석 2.46', '『요가 수트라』 2.46 비야사 주석, Rama Prasada 영역 (Wisdom Library)', 'https://www.wisdomlib.org/hinduism/book/yoga-sutras-with-commentaries/d/doc1216697.html', 'text'],
    hyp1: ['하타 요가 프라디피카 1장', '스바트마라마 『하타 요가 프라디피카』 1장(아사나), Pancham Sinh 영역 1914', 'https://sacred-texts.com/hin/hyp/hyp03.htm', 'text'],
    hyp2: ['하타 요가 프라디피카 2장', '스바트마라마 『하타 요가 프라디피카』 2장(호흡), Pancham Sinh 영역 1914', 'https://sacred-texts.com/hin/hyp/hyp04.htm', 'text'],
    hyp4: ['하타 요가 프라디피카 4장', '『하타 요가 프라디피카』 4장(삼매, 나다 아누산다나), Pancham Sinh 영역 1914', 'https://sacred-texts.com/hin/hyp/hyp06.htm', 'text'],
    gita: ['바가바드 기타 6장', '『바가바드 기타』 6장, K. T. Telang 영역 (Sacred Books of the East 8권)', 'https://sacred-texts.com/hin/sbe08/index.htm', 'text'],
    lutz: ['Lutz 외 2008', 'Lutz, Slagter, Dunne, Davidson (2008). Attention regulation and monitoring in meditation. Trends in Cognitive Sciences', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2693206/', 'paper'],
    goyal: ['Goyal 외 2014', 'Goyal 외 (2014). Meditation programs for psychological stress and well-being: a systematic review and meta-analysis. JAMA Internal Medicine', 'https://pubmed.ncbi.nlm.nih.gov/24395196/', 'paper'],
    lev: ['Levinson 외 2014', 'Levinson, Stoll, Kindy, Merry, Davidson (2014). A mind you can count on: validating breath counting as a behavioral measure of mindfulness. Frontiers in Psychology', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4208398/', 'paper'],
    zac: ['Zaccaro 외 2018', 'Zaccaro 외 (2018). How breath-control can change your life: a systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6137615/', 'paper'],
    bal: ['Balban 외 2023', 'Balban 외 (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947/', 'paper'],
    hof: ['Hofmann 외 2011', 'Hofmann, Grossman, Hinton (2011). Loving-kindness and compassion meditation: potential for psychological interventions. Clinical Psychology Review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3176989/', 'paper'],
    kz: ['Kabat-Zinn 1982', 'Kabat-Zinn (1982). An outpatient program in behavioral medicine for chronic pain patients based on the practice of mindfulness meditation. General Hospital Psychiatry', 'https://pubmed.ncbi.nlm.nih.gov/7042457/', 'paper'],
    nccih: ['NCCIH 2022', '미국 국립보건원 NCCIH, Meditation and Mindfulness: Effectiveness and Safety (2022년 6월 갱신)', 'https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety', 'paper'],
    far: ['Farias 외 2020', 'Farias 외 (2020). Adverse events in meditation practices and meditation-based therapies: a systematic review. Acta Psychiatrica Scandinavica', 'https://pubmed.ncbi.nlm.nih.gov/32820538/', 'paper'],
    mind: ['Mindful.org', 'Mindful.org, How to Meditate', 'https://www.mindful.org/how-to-meditate/', 'guide'],
    nhs: ['NHS Sheffield', 'NHS Sheffield Talking Therapies, First steps to mindfulness', 'https://www.sheffieldtalkingtherapies.nhs.uk/first-steps-mindfulness-audio', 'guide'],
    /* 48주 과정에서 더한 자료 */
    sati: ['사티파타나 경', '『사티파타나 경』(맛지마 니카야 10), Bhikkhu Sujato 영역 (SuttaCentral)', 'https://suttacentral.net/mn10/en/sujato', 'text'],
    anapana: ['아나파나사티 경', '『아나파나사티 경』(맛지마 니카야 118), Bhikkhu Sujato 영역 (SuttaCentral)', 'https://suttacentral.net/mn118/en/sujato', 'text'],
    metta: ['자애경', '『자애경』(숫타니파타 1.8), Bhikkhu Sujato 영역 (SuttaCentral)', 'https://suttacentral.net/snp1.8/en/sujato', 'text'],
    vism: ['청정도론 9장', '붓다고사 『청정도론』 9장(네 가지 무량한 마음), Bhikkhu Ñāṇamoli 영역 The Path of Purification (Access to Insight)', 'https://www.accesstoinsight.org/lib/authors/nanamoli/PathofPurification2011.pdf', 'text'],
    dahl: ['Dahl 외 2015', 'Dahl, Lutz, Davidson (2015). Reconstructing and deconstructing the self: cognitive mechanisms in meditation practice. Trends in Cognitive Sciences', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4595910/', 'paper'],
    kuy: ['Kuyken 외 2016', 'Kuyken 외 (2016). Efficacy of mindfulness-based cognitive therapy in prevention of depressive relapse: an individual patient data meta-analysis from randomized trials. JAMA Psychiatry', 'https://pubmed.ncbi.nlm.nih.gov/27119968/', 'paper'],
    pars: ['Parsons 외 2017', 'Parsons 외 (2017). Home practice in mindfulness-based cognitive therapy and mindfulness-based stress reduction: a systematic review and meta-analysis. Behaviour Research and Therapy', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5501725/', 'paper'],
    lehr: ['Lehrer·Gevirtz 2014', 'Lehrer, Gevirtz (2014). Heart rate variability biofeedback: how and why does it work? Frontiers in Psychology', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', 'paper'],
    lieb: ['Lieberman 외 2007', 'Lieberman 외 (2007). Putting feelings into words: affect labeling disrupts amygdala activity in response to affective stimuli. Psychological Science', 'https://pubmed.ncbi.nlm.nih.gov/17576282/', 'paper'],
    kill: ['Killingsworth·Gilbert 2010', 'Killingsworth, Gilbert (2010). A wandering mind is an unhappy mind. Science', 'https://pubmed.ncbi.nlm.nih.gov/21071660/', 'paper'],
    fred: ['Fredrickson 외 2008', 'Fredrickson 외 (2008). Open hearts build lives: positive emotions, induced through loving-kindness meditation, build consequential personal resources. Journal of Personality and Social Psychology', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3156028/', 'paper'],
    neff: ['Neff·Germer 2013', 'Neff, Germer (2013). A pilot study and randomized controlled trial of the Mindful Self-Compassion program. Journal of Clinical Psychology', 'https://pubmed.ncbi.nlm.nih.gov/23070875/', 'paper'],
    klim: ['Klimecki 외 2014', 'Klimecki 외 (2014). Differential pattern of functional brain plasticity after compassion and empathy training. Social Cognitive and Affective Neuroscience', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4040103/', 'paper'],
    weng: ['Weng 외 2013', 'Weng 외 (2013). Compassion training alters altruism and neural responses to suffering. Psychological Science', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3713090/', 'paper'],
    emm: ['Emmons·McCullough 2003', 'Emmons, McCullough (2003). Counting blessings versus burdens: an experimental investigation of gratitude and subjective well-being in daily life. Journal of Personality and Social Psychology', 'https://pubmed.ncbi.nlm.nih.gov/12585811/', 'paper'],
    desb: ['Desbordes 외 2015', 'Desbordes 외 (2015). Moving beyond mindfulness: defining equanimity as an outcome measure in meditation and contemplative research. Mindfulness', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4350240/', 'paper'],
    lind: ['Lindahl 외 2017', 'Lindahl 외 (2017). The varieties of contemplative experience: a mixed-methods study of meditation-related challenges in Western Buddhists. PLoS ONE', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5443484/', 'paper'],
    brit: ['Britton 외 2021', 'Britton 외 (2021). Defining and measuring meditation-related adverse effects in mindfulness-based programs. Clinical Psychological Science', 'https://pubmed.ncbi.nlm.nih.gov/35174010/', 'paper'],
    nidra: ['요가 니드라 리뷰', 'Pandi-Perumal 외 (2022). The origin and clinical relevance of Yoga Nidra. Sleep and Vigilance', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9033521/', 'paper'],
    space3: ['3분 숨 공간', 'Williams, Penman, Frantic World, The Three-Minute Breathing Space', 'https://franticworld.com/free-meditations-from-mindfulness/', 'guide'],
    mahasi: ['마하시 사야도', 'Mahasi Sayadaw, Satipatthana Vipassana: Insight through Mindfulness (Access to Insight)', 'https://www.accesstoinsight.org/lib/authors/mahasi/wheel370.html', 'guide'],
    ggwalk: ['걷기 명상 안내', 'Greater Good in Action (UC Berkeley), Walking Meditation', 'https://ggia.berkeley.edu/practice/walking_meditation', 'guide'],
    rain: ['Tara Brach · RAIN', 'Tara Brach, RAIN: A Practice of Radical Compassion', 'https://www.tarabrach.com/rain/', 'guide'],
    msc: ['Kristin Neff · 자기 연민', 'Kristin Neff, Self-Compassion Break', 'https://self-compassion.org/exercises/exercise-2-self-compassion-break/', 'guide'],
    tong: ['Pema Chödrön · 주고받기', "Pema Chödrön, How to Practice Tonglen (Lion's Roar)", 'https://www.lionsroar.com/how-to-practice-tonglen/', 'guide'],
    /* 주차별 교재 읽기: 출판사·공식 기관과 학술지/초록 링크 */
    tnhMir: ["틱낫한 · 틱낫한 명상 (The Miracle of Mindfulness)", "Thich Nhat Hanh, The Miracle of Mindfulness: An Introduction to the Practice of Meditation (1975 원저; Beacon Press 영어판). 한국어판: 『틱낫한 명상』, 이현주 옮김, 불광출판사 (2013).", "https://www.beacon.org/The-Miracle-of-Mindfulness-P194.aspx", "book"],
    tnhBre: ["틱낫한 · Breathe, You Are Alive", "Thich Nhat Hanh, Breathe, You Are Alive: Sutra on the Full Awareness of Breathing (20주년 개정판, Parallax Press).", "https://www.parallax.org/product/breathe-you-are-alive-2008/", "book"],
    kzFull: ["존 카밧진 · 마음챙김 명상과 자기치유", "Jon Kabat-Zinn, Full Catastrophe Living (1990 초판; 2013 개정판, Bantam). 한국어 개정판: 『마음챙김 명상과 자기치유』 상·하, 김교헌·김정호·장현갑 공역, 학지사 (2017).", "https://www.penguinrandomhouse.com/books/89149/full-catastrophe-living-revised-edition-by-jon-kabat-zinn-preface-by-thich-nhat-hanh-foreword-by-joan-borysenko/9780345536938/", "book"],
    kzWhere: ["존 카밧진 · Wherever You Go, There You Are", "Jon Kabat-Zinn, Wherever You Go, There You Are: Mindfulness Meditation in Everyday Life (1994 초판; Hachette 30주년판).", "https://www.hachettebookgroup.com/titles/jon-kabat-zinn-phd/wherever-you-go-there-you-are/9780306832017/", "book"],
    gun: ["헤네폴라 구나라타나 · Mindfulness in Plain English", "Bhante Henepola Gunaratana, Mindfulness in Plain English (Wisdom Publications, 20주년 확장판).", "https://wisdomexperience.org/product/mindfulness-plain-english/", "book"],
    gun4: ["헤네폴라 구나라타나 · Four Foundations", "Bhante Henepola Gunaratana, The Four Foundations of Mindfulness in Plain English (Wisdom Publications).", "https://wisdomexperience.org/product/four-foundations-mindfulness-plain-english/", "book"],
    salz: ["샤론 잘츠버그 · Lovingkindness", "Sharon Salzberg, Lovingkindness: The Revolutionary Art of Happiness (Shambhala 25주년판).", "https://www.shambhala.com/products/lovingkindness-the-revolutionary-art-of-happiness", "book"],
    neffBook: ["네프·거머 · Mindful Self-Compassion Workbook", "Kristin Neff & Christopher Germer (2018). The Mindful Self-Compassion Workbook. Guilford Press.", "https://www.guilford.com/books/The-Mindful-Self-Compassion-Workbook/Neff-Germer/9781462526789", "book"],
    wpBook: ["윌리엄스·펜먼 · Finding Peace in a Frantic World", "Mark Williams & Danny Penman, Mindfulness: A Practical Guide to Finding Peace in a Frantic World (2011).", "https://franticworld.com/peace/", "book"],
    plum: ["플럼빌리지 · 일상 마음챙김", "Plum Village, The Art of Mindful Living (공식 수행 안내).", "https://plumvillage.org/mindfulness/mindfulness-practice", "guide"],
    brown: ["Brown · MBSR", "Brown University, Mindfulness-Based Stress Reduction (8주 지도자 진행 교육 프로그램 공식 안내).", "https://professional.brown.edu/academics/mindfulness-education/mindfulness-based-stress-reduction", "guide"],
    brownShort: ["Brown · Finding Peace in a Frantic World", "Brown University, Finding Peace in a Frantic World: 8주 입문 과정, 가정 수련 하루 10–15분.", "https://execeducation.professional.brown.edu/search/publicCourseSearchDetails.do?courseId=1185717&method=load&selectedProgramAreaId=1087650", "guide"],
    holzel: ["Hölzel 외 2011 · 작동 기전", "Hölzel et al. (2011). How does mindfulness meditation work? Perspectives on Psychological Science, 6(6), 537–559. DOI 10.1177/1745691611419671.", "https://pubmed.ncbi.nlm.nih.gov/26168376/", "paper"],
    galante: ["Galante 외 2021 · 비임상 성인", "Galante et al. (2021). Mindfulness-based programmes for mental health promotion in adults in nonclinical settings: systematic review and meta-analysis of randomised controlled trials. PLOS Medicine.", "https://pubmed.ncbi.nlm.nih.gov/33428616/", "paper"],
    kirby: ["Kirby 외 2017 · 연민 중재", "Kirby, Tellegen, Steindl (2017). A meta-analysis of compassion-based interventions. Behavior Therapy, 48(6), 778–792. DOI 10.1016/j.beth.2017.06.003.", "https://pubmed.ncbi.nlm.nih.gov/29029675/", "paper"]
  };

  const G = [
    {
      id: 'breath', name: '호흡 알아차림', kind: '집중', mins: 5,
      pick: '숨을 바꾸지 않고 그대로 느끼기. 처음이라면 여기서',
      intro: '숨을 조절하지 않고 있는 그대로 느끼는 기본 연습이에요. 딴생각으로 간 걸 알아차리고 숨으로 돌아오는 것, 그 되풀이가 연습의 전부예요.',
      steps: [
        [0, '편히 앉아 눈을 감거나 시선을 바닥에 내려 두세요. 몸이 바닥이나 의자에 닿는 곳을 느껴 보세요.'],
        [.12, '숨이 가장 또렷하게 느껴지는 곳을 한 군데 고르세요. 콧가일 수도, 가슴이나 배일 수도 있어요.'],
        [.3, '숨을 바꾸려 하지 말고 들어오고 나가는 감각만 따라가세요.'],
        [.55, '딴생각을 알아차렸다면 잘한 거예요. 마음속으로 ‘생각’ 하고 가볍게 이름 붙인 뒤 숨으로 돌아오세요.'],
        [.8, '들숨과 날숨 사이의 짧은 쉼도 느껴 보세요.'],
        [END, '숨에서 주의를 넓혀 몸 전체와 주변 소리를 느껴 보세요. 준비되면 천천히 눈을 뜨세요.']
      ],
      why: '한 대상에 주의를 두고, 흩어진 걸 알아차리고, 다시 돌아오는 과정을 되풀이하는 ‘집중 명상’이에요. Lutz 외(2008)는 이 되풀이가 주의가 어디 있는지 살피고 되돌리는 능력을 기른다고 정리했어요.',
      trad: '『요가 수트라』 3.1이 말하는 다라나, 곧 한곳에 주의를 묶어 두는 연습에 가까워요.',
      refs: ['lutz', 'ys', 'mind', 'nhs'], focus: '호흡',
      q: '주의가 다른 곳으로 갔을 때, 무엇이 돌아오는 데 도움이 됐나요?'
    },
    {
      id: 'count', name: '호흡 세기', kind: '집중', mins: 10,
      pick: '1부터 9까지 숨을 세기. 딴생각이 많은 날에',
      intro: '숨에 숫자를 붙이면 주의가 어디 있는지 알아차리기 쉬워요. 숫자를 놓쳐도 괜찮아요. 놓친 걸 알아차린 그 순간이 바로 연습이에요.',
      steps: [
        [0, '편히 앉아 숨이 저절로 오가게 두세요. 처음 몇 번은 세지 말고 숨만 느껴 보세요.'],
        [.1, '숨을 내쉴 때마다 마음속으로 하나, 둘, 셋… 아홉까지 세고, 다시 하나로 돌아가세요.'],
        [.35, '세다가 놓쳤거나 아홉을 넘겼다면 탓하지 말고 하나부터 다시 세세요.'],
        [.6, '숫자는 작게, 숨의 감각은 크게. 숫자가 숨을 끌고 가지 않게 하세요.'],
        [.82, '이제 숫자를 내려놓고 숨만 따라가 보세요.'],
        [END, '몸 전체를 한 번 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Levinson 외(2014)는 숨을 1부터 9까지 되풀이해 세고, 놓치면 다시 1부터 세는 과제를 연구에 썼어요. 정확하게 센 사람일수록 딴생각이 적고 알아차림이 높았고, 4주 동안 숨 세기를 연습한 집단은 비교 집단보다 딴생각이 줄었어요. 날숨에 세는 건 앱이 고른 방식이에요.',
      trad: '숨 세기는 요가 경전보다 불교 좌선에서 널리 써 온 방법이에요. 요가 쪽에서 보면 『요가 수트라』 3.1의 다라나(한곳에 주의를 묶어 두기)에 해당해요.',
      refs: ['lev', 'lutz', 'ys'], focus: '호흡 세기 (1–9)',
      q: '숫자를 몇 번쯤 놓쳤나요? 놓친 걸 알아차리기까지 얼마나 걸렸나요?'
    },
    {
      id: 'slow', name: '느린 호흡', kind: '호흡 조절', mins: 5,
      pick: '원을 따라 1분에 6번쯤. 긴장될 때',
      intro: '화면의 원을 따라 1분에 6번쯤 천천히 숨 쉬어요. 숨을 멈추는 구간은 없고, 힘주지 않아요.',
      paces: [
        { l: '4초 · 6초', s: '날숨을 길게 · 1분에 6번', ph: [['in', 4, '들이쉬기'], ['out', 6, '내쉬기']] },
        { l: '5초 · 5초', s: '같은 길이로 · 1분에 6번', ph: [['in', 5, '들이쉬기'], ['out', 5, '내쉬기']] },
        { l: '4초 · 4초', s: '더 편하게 · 1분에 7.5번', ph: [['in', 4, '들이쉬기'], ['out', 4, '내쉬기']] }
      ],
      steps: [
        [0, '등을 세우고 어깨를 내려놓으세요. 처음 몇 번은 평소대로 숨 쉬어요.'],
        [.1, '원이 커질 때 코로 들이쉬고, 작아질 때 천천히 내쉬세요. 숨을 참는 구간은 없어요.'],
        [.35, '배와 옆구리가 부드럽게 부풀었다 가라앉는 걸 느껴 보세요.'],
        [.6, '숨이 가쁘거나 어지러우면 원은 신경 쓰지 말고 편한 숨으로 돌아오세요.'],
        [END, '원을 놓고 자연스러운 숨으로 돌아오세요. 몸이 어떻게 달라졌는지 살펴보세요.']
      ],
      why: 'Zaccaro 외(2018)는 1분에 10번보다 느린 호흡을 다룬 연구 15편을 검토했어요. 느린 호흡은 심박변이도 증가 같은 부교감 신경 활동, 편안함과 이완감 증가, 불안과 분노 감소와 관련이 있었어요. 포함된 연구의 절반쯤이 1분에 6번 속도를 썼어요. 다만 건강한 성인을 대상으로 한 작은 연구가 많고 방법이 제각각이었어요.',
      trad: '『요가 수트라』 2.50은 숨을 길고 미세하게 다루는 법을 말하고, 『하타 요가 프라디피카』 2.2는 숨이 흔들리면 마음도 흔들리고 숨을 다스리면 마음이 안정된다고 말해요. 같은 장 2.15–2.18은 호흡 수련을 서두르거나 억지로 하지 말라고 거듭 당부해요. 이 가이드에는 숨을 멈추는 쿰바카를 넣지 않았어요.',
      refs: ['zac', 'ys', 'hyp2'], focus: '느린 호흡',
      q: '시작할 때와 끝날 때, 몸의 긴장이 어떻게 달랐나요?'
    },
    {
      id: 'sigh', name: '긴 날숨 호흡', kind: '호흡 조절', mins: 5,
      pick: '두 번 들이쉬고 길게 내쉬기. 하루 5분',
      intro: '코로 들이쉬고, 끝에서 한 번 더 짧게 들이마셔 폐를 채운 뒤, 입으로 천천히 길게 내쉬어요. 연구에서는 ‘사이클릭 사이(cyclic sighing)’라고 불렀어요.',
      paces: [
        { l: '기본', s: '2초 + 1초 들숨 · 6초 날숨', ph: [['in', 2, '코로 들이쉬기'], ['in2', 1, '한 번 더'], ['out', 6, '입으로 길게 내쉬기']] },
        { l: '짧게', s: '2초 + 1초 들숨 · 4초 날숨', ph: [['in', 2, '코로 들이쉬기'], ['in2', 1, '한 번 더'], ['out', 4, '입으로 길게 내쉬기']] }
      ],
      steps: [
        [0, '앉거나 누워 편하게 자리 잡으세요.'],
        [.08, '코로 들이쉬고, 끝에서 한 번 더 짧게 들이마셔 폐를 가득 채우세요.'],
        [.2, '입으로 천천히, 끝까지 내쉬세요. 날숨이 들숨보다 길어요.'],
        [.5, '힘을 빼고 되풀이하세요. 숨이 차거나 어지러우면 잠시 평소 숨으로 쉬어도 돼요.'],
        [END, '평소 숨으로 돌아와 지금 기분이 어떤지 살펴보세요.']
      ],
      why: 'Balban 외(2023)는 111명에게 한 달 동안 하루 5분씩 세 가지 호흡법 가운데 하나나 마음챙김 명상을 하게 한 원격 무작위 연구예요. 호흡법 집단은 마음챙김 명상 집단보다 기분이 더 좋아지고 호흡수가 더 줄었고, 그중 이 호흡이 긍정적인 기분을 가장 크게 높였어요. 탐색적 연구예요. 날숨 길이는 연구에서 정하지 않아 앱이 기본값을 정했어요.',
      trad: '『요가 수트라』 1.34는 숨을 내보내고 머무르게 하는 것으로 마음을 고요하게 하는 방법을 말해요. Johnston은 이를 ‘고르게 다스린 숨’으로 풀었어요. 이 가이드는 숨을 멈추지 않고 날숨만 길게 해요.',
      refs: ['bal', 'ys'], focus: '긴 날숨',
      q: '5분 전과 비교해 기분이 어떤가요?'
    },
    {
      id: 'body', name: '몸 훑기', kind: '몸', mins: 10, pose: 'LOY-200',
      pick: '발끝부터 머리까지 차례로. 누워서도 좋아요',
      intro: '주의를 몸의 한 곳씩 옮기며 그곳의 감각을 있는 그대로 느껴요. 아무 느낌이 없다면 ‘느낌 없음’을 알아차린 것도 연습이에요.',
      steps: [
        [0, '등을 대고 눕거나 편히 앉으세요. 몸 전체가 바닥에 기대는 무게를 느껴 보세요.'],
        [.07, '두 발. 발가락, 발바닥, 뒤꿈치에 닿는 감각을 느껴 보세요.'],
        [.18, '발목, 종아리, 무릎, 허벅지로 천천히 올라오세요.'],
        [.3, '골반과 엉덩이. 바닥에 닿은 부분의 무게를 느껴 보세요.'],
        [.4, '배와 허리. 숨에 따라 배가 오르내리는 걸 느껴 보세요.'],
        [.5, '가슴과 등. 갈비뼈가 넓어지고 좁아지는 움직임을 느껴 보세요.'],
        [.6, '손가락, 손바닥, 손목, 팔꿈치, 위팔까지 두 팔을 느껴 보세요.'],
        [.7, '어깨와 목. 힘이 들어간 곳이 있다면 고치려 하지 말고 알아차리기만 하세요.'],
        [.8, '턱, 입, 눈 주변, 이마, 머리. 얼굴의 작은 근육들을 느껴 보세요.'],
        [.9, '이제 몸 전체를 한꺼번에, 숨 쉬는 하나의 몸으로 느껴 보세요.'],
        [END, '손가락과 발가락을 살짝 움직이고, 옆으로 돌아누웠다가 천천히 일어나세요.']
      ],
      why: '몸 훑기는 Jon Kabat-Zinn이 만든 마음챙김 기반 스트레스 완화(MBSR) 프로그램의 대표 연습이에요. 1982년 첫 보고는 기존 치료로 나아지지 않던 만성 통증 환자 51명이 10주 프로그램에 참여한 예비 연구였고, 비교 집단은 없었어요. 8주 안팎의 마음챙김 프로그램을 모은 Goyal 외(2014)는 불안, 우울, 통증이 조금 줄어든다는 중간 수준의 근거를 보고했어요.',
      trad: '감각을 바깥 대상에서 거두어 안으로 향하게 하는 프라티아하라(『요가 수트라』 2.54)와 이어지는 연습이에요. 수련 끝의 샤바사나(200)에서 해도 좋아요.',
      refs: ['kz', 'goyal', 'ys'], focus: '몸 감각',
      q: '감각이 또렷한 곳과 흐릿한 곳은 어디였나요?'
    },
    {
      id: 'sound', name: '소리 듣기', kind: '열린 알아차림', mins: 10, pose: 'LOY-046',
      pick: '소리 하나에서 방 전체의 소리로',
      intro: '가까운 소리 하나에서 시작해 들리는 모든 소리로 귀를 넓혀요. 소리에 이름을 붙이거나 좋고 싫음을 가리지 않고 그냥 들어요.',
      steps: [
        [0, '편히 앉아 눈을 감으세요. 지금 들리는 소리를 하나 골라 보세요.'],
        [.12, '그 소리가 시작되고 커지고 잦아드는 변화를 따라가세요. 무슨 소리인지 알아맞히지 않아도 돼요.'],
        [.35, '가까운 소리, 먼 소리, 몸 안의 소리까지 귀를 넓혀 보세요.'],
        [.55, '소리와 소리 사이의 조용함도 들어 보세요.'],
        [.72, '원하면 엄지로 귀를 살며시 막고 안쪽에서 울리는 소리를 들어 보세요. 손이 불편하면 그대로 들어도 돼요.'],
        [END, '손을 내리고 방 전체의 소리를 한꺼번에 들은 뒤 천천히 눈을 뜨세요.']
      ],
      why: 'Lutz 외(2008)의 구분으로 보면, 소리 하나를 따라가는 앞부분은 집중 명상에, 들리는 모든 소리를 반응 없이 지켜보는 뒷부분은 열린 알아차림 명상에 가까워요.',
      trad: '『하타 요가 프라디피카』 4장은 나다 아누산다나(안에서 울리는 소리 듣기)를 여러 삼매 수행 가운데 으뜸으로 꼽고, 손가락으로 귀를 막고 들리는 소리에 마음을 머물게 하라고 안내해요. 손가락으로 귀·눈·코·입을 덮는 샨무키 무드라(046)와 이어져요.',
      refs: ['lutz', 'hyp4'], focus: '소리',
      q: '가장 오래 머문 소리는 무엇이었나요?'
    },
    {
      id: 'open', name: '열린 알아차림', kind: '열린 알아차림', mins: 15,
      pick: '떠오르는 것을 붙잡지 않고 지켜보기',
      intro: '한 대상에 머무는 대신, 지금 떠오르는 생각·소리·몸의 느낌을 알아차리고 붙잡지 않고 흘려보내요. 처음에는 숨으로 마음을 모은 뒤 넓혀요.',
      steps: [
        [0, '숨 몇 번으로 마음을 모으세요. 숨이 닻이 되어 줄 거예요.'],
        [.15, '이제 주의를 넓혀 지금 가장 두드러진 것을 알아차리세요. 소리일 수도, 몸의 느낌이나 생각일 수도 있어요.'],
        [.32, '알아차린 것에 ‘생각’, ‘소리’, ‘느낌’처럼 짧게 이름 붙이고 놓아주세요. 따라가지도 밀어내지도 않아요.'],
        [.55, '어떤 생각에 휩쓸렸다면, 휩쓸렸다는 걸 알아차린 것도 알아차림이에요. 숨으로 잠시 돌아왔다가 다시 넓히세요.'],
        [.78, '이름 붙이기도 내려놓고, 떠오르고 사라지는 흐름 자체를 지켜보세요.'],
        [END, '다시 숨으로 돌아와 몇 번 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Lutz 외(2008)는 명상을 크게 집중 명상과 열린 알아차림 명상으로 나눴어요. 열린 알아차림은 정해진 대상 없이 순간순간의 경험을 반응하지 않고 지켜보는 방식이고, 보통 집중 명상으로 마음이 어느 정도 안정된 뒤에 연습해요.',
      trad: '『요가 수트라』 1.12는 마음의 움직임을 꾸준한 수련(아비야사)과 놓아줌(바이라갸)으로 다스린다고 말해요. 이름 붙이고 놓아주는 이 연습은 그 ‘놓아줌’을 작게 연습하는 셈이에요.',
      refs: ['lutz', 'ys'], focus: '떠오르는 것들',
      q: '오늘 가장 자주 떠오른 것은 생각, 소리, 몸의 느낌 가운데 무엇이었나요?'
    },
    {
      id: 'kind', name: '자애', kind: '마음 가꾸기', mins: 10,
      pick: '나와 다른 이에게 좋은 마음 보내기',
      intro: '짧은 문장을 마음속으로 되뇌며 나, 아끼는 사람, 잘 모르는 사람, 모든 존재에게 차례로 좋은 마음을 보내요. 따뜻한 느낌이 일어나지 않아도 괜찮아요. 문장을 천천히 되뇌는 것으로 충분해요.',
      steps: [
        [0, '편히 앉아 손을 가슴에 얹거나 무릎에 두세요. 숨 몇 번으로 자리 잡으세요.'],
        [.1, '나에게: ‘내가 평안하기를. 내가 건강하기를. 내가 편안히 지내기를.’ 천천히 되뇌어 보세요.'],
        [.3, '고마운 사람이나 아끼는 사람을 떠올리세요. ‘당신이 평안하기를. 건강하기를. 편안히 지내기를.’'],
        [.5, '오늘 스친 잘 모르는 사람을 떠올리고 같은 문장을 보내 보세요.'],
        [.66, '원하면 마음이 불편한 사람에게도 보내 보세요. 어렵다면 다시 나에게 돌아와도 괜찮아요.'],
        [.82, '이제 모든 존재에게: ‘모두가 평안하기를. 모두가 건강하기를. 모두가 편안히 지내기를.’'],
        [END, '문장을 내려놓고 지금 마음이 어떤지 느껴 본 뒤 눈을 뜨세요.']
      ],
      why: 'Hofmann 외(2011)는 자애·연민 명상 연구를 검토해, 이 연습이 긍정적인 감정을 늘리고 부정적인 감정을 줄이는 것과 관련된다고 보고했어요. 체계적 검토가 아닌 서술적 리뷰여서 근거는 아직 예비 단계예요.',
      trad: '『요가 수트라』 1.33은 행복한 이에게 우정(마이트리), 괴로운 이에게 연민(카루나), 선한 이에게 기쁨(무디타), 그릇된 이에게 평정(우페크샤)을 기르면 마음이 맑고 고요해진다고 말해요.',
      refs: ['hof', 'ys'], focus: '자애의 문장',
      q: '누구에게 보낼 때 가장 쉬웠고, 누구에게 가장 어려웠나요?'
    },
    {
      id: 'move', name: '움직임', kind: '움직임', mins: 10,
      pick: '익숙한 동작 하나에서 감각 느끼기',
      intro: '익숙하고 통증 없이 할 수 있는 동작 하나를 골라, 천천히 들어가고 머물고 풀면서 손발이 바닥에 닿는 감각과 숨을 느껴요.',
      steps: [
        [0, '고른 동작으로 천천히 들어가세요. 손이나 발이 바닥에 닿는 곳을 느껴 보세요.'],
        [.2, '자세에 머물며 숨이 몸 어디로 들어오는지 살펴보세요.'],
        [.4, '힘이 필요한 곳과 쉬어도 되는 곳을 구분해, 쉬어도 되는 곳은 내려놓으세요.'],
        [.6, '천천히 자세를 풀며 감각이 어떻게 달라지는지 느껴 보세요. 원하면 다시 들어가 되풀이해요.'],
        [END, '편히 앉거나 누워 몸에 남은 느낌을 살펴보세요.']
      ],
      why: 'Lutz 외(2008)의 구분으로는 몸의 감각을 대상으로 삼는 집중 명상이에요.',
      trad: '『요가 수트라』 2.46–2.47은 자세가 안정되고 편안해야 하며, 지나치게 애쓰지 않는 꾸준한 노력 속에서 자리 잡힌다고 말해요.',
      refs: ['lutz', 'ys', 'mind'], focus: '',
      q: '자세를 풀 때 감각이 어떻게 달라졌나요?'
    },
    {
      id: 'walk', name: '걷기 명상', kind: '움직임', mins: 10,
      pick: '천천히 오가며 발바닥 느끼기. 졸린 날에',
      intro: '5–10걸음쯤 되는 거리를 천천히 오가며 발바닥의 감각과 걸음의 움직임을 알아차려요. 앉기 어려운 날이나 졸린 날에 좋아요.',
      steps: [
        [0, '5–10걸음쯤 걸을 수 있는 곳에 서세요. 두 발바닥에 실린 몸의 무게를 느껴 보세요.'],
        [.1, '평소보다 천천히 걷기 시작하세요. 발이 바닥에 닿고 떨어지는 감각에 주의를 두어요. 손은 앞이나 뒤에서 가볍게 모아도 돼요.'],
        [.3, '한 걸음을 ‘들고, 옮기고, 놓고’로 나누어 느껴 보세요. 마음속으로 짧게 이름 붙여도 좋아요.'],
        [.5, '끝에 닿으면 잠시 멈춰 서세요. 돌고 싶은 마음을 알아차린 뒤 천천히 돌아서요.'],
        [.68, '딴생각을 알아차리면 그 자리에 멈춰 서서 발바닥을 느끼고, 다시 걸어요.'],
        [.85, '속도를 조금 높여 평소 걸음에 가깝게 걸어 보세요. 빨라져도 감각을 놓치지 않는지 살펴보세요.'],
        [END, '멈춰 서서 두 발로 선 몸 전체를 느껴 보세요.']
      ],
      why: 'Lutz 외(2008)의 구분으로는 걸음의 감각을 대상으로 삼는 집중 명상이에요. 마음챙김 프로그램에서 앉는 명상과 번갈아 하는 기본 연습이에요.',
      trad: '『사티파타나 경』은 걸을 때 걷고 있음을 알라고 말해요. 마하시 사야도의 위빠사나 전통은 앉기와 걷기를 번갈아 하며, 한 걸음을 드는 것, 옮기는 것, 놓는 것으로 나누어 알아차려요.',
      refs: ['lutz', 'sati', 'mahasi', 'ggwalk'], focus: '걸음',
      q: '발바닥에서 어떤 감각이 느껴졌나요? 속도를 늦추자 무엇이 달라졌나요?'
    },
    {
      id: 'space', name: '3분 숨 공간', kind: '집중', mins: 3,
      pick: '넓게 살피고, 숨에 모으고, 다시 넓히기',
      intro: '지금 마음과 몸을 넓게 살피고, 숨으로 좁게 모았다가, 다시 몸 전체로 넓히는 짧은 연습이에요. 모래시계 모양을 떠올리면 쉬워요. 바쁜 날, 하루 중 아무 때나 할 수 있어요.',
      steps: [
        [0, '등을 세우고 앉거나 선 채로 잠시 멈추세요. 지금 어떤 생각이 지나가나요? 기분은 어떻고, 몸에는 어떤 느낌이 있나요? 바꾸려 하지 말고 알아차리기만 해요.'],
        [.33, '이제 주의를 숨으로 모으세요. 배가 부풀고 가라앉는 걸 따라가요. 숨이 닻이 되어 줄 거예요.'],
        [.66, '주의를 숨에서 몸 전체로 넓히세요. 자세와 얼굴 표정까지, 숨 쉬는 몸 전체를 느껴 보세요.'],
        [END, '넓어진 알아차림을 안고 하던 일로 돌아가세요.']
      ],
      why: '마음챙김 기반 인지치료(MBCT)의 대표 연습이에요. MBCT는 우울을 여러 번 겪은 사람의 재발 위험을 낮춘다는 근거가 있어요(Kuyken 외 2016). 다만 이 3분 연습만 떼어 효과를 본 연구는 많지 않아요.',
      trad: '숨에 주의를 모았다가 몸 전체로 넓히는 흐름은 『아나파나사티 경』에서 숨의 길이를 알다가 온몸을 느끼며 숨 쉬는 단계로 넓혀 가는 순서와 닮았어요.',
      refs: ['space3', 'kuy', 'anapana'], focus: '숨 공간',
      q: '멈추기 전과 뒤, 무엇이 달랐나요?'
    },
    {
      id: 'nadi', name: '교대 콧구멍 호흡', kind: '호흡 조절', mins: 5,
      pick: '좌우 콧구멍으로 번갈아. 멈춤 없이',
      intro: '오른손 엄지와 약지로 콧구멍을 번갈아 막으며, 한쪽으로 들이쉬고 반대쪽으로 내쉬어요. 원래 수련에는 숨 멈춤이 있지만, 이 가이드는 멈춤 없이 해요. 코가 막힌 날은 쉬어요.',
      paces: [
        { l: '4초 · 4초', s: '한쪽으로 들이쉬고 반대쪽으로 내쉬기', ph: [['in', 4, '왼쪽으로 들이쉬기'], ['out', 4, '오른쪽으로 내쉬기'], ['in', 4, '오른쪽으로 들이쉬기'], ['out', 4, '왼쪽으로 내쉬기']] },
        { l: '4초 · 6초', s: '날숨을 길게', ph: [['in', 4, '왼쪽으로 들이쉬기'], ['out', 6, '오른쪽으로 내쉬기'], ['in', 4, '오른쪽으로 들이쉬기'], ['out', 6, '왼쪽으로 내쉬기']] }
      ],
      steps: [
        [0, '등을 세우고 앉아 왼손은 무릎에 두세요. 오른손 검지와 중지를 접고, 엄지와 약지로 콧구멍을 번갈아 막을 준비를 해요.'],
        [.08, '엄지로 오른쪽 콧구멍을 막고 왼쪽으로 들이쉬세요. 약지로 왼쪽을 막고 엄지를 떼어 오른쪽으로 내쉬어요.'],
        [.2, '이번엔 오른쪽으로 들이쉬고, 오른쪽을 막은 뒤 왼쪽으로 내쉬어요. 여기까지가 한 바퀴예요. 원을 따라 되풀이하세요.'],
        [.45, '숨은 소리 없이 부드럽게 쉬어요. 숨을 참는 구간은 없어요. 좌우 콧구멍을 지나는 숨의 차이를 느껴 보세요.'],
        [.7, '팔이 힘들면 손을 내리고, 숨이 지나는 쪽만 마음으로 따라가도 돼요.'],
        [END, '손을 내리고 두 콧구멍으로 자연스럽게 숨 쉬세요. 숨과 마음이 어떤지 살펴보세요.']
      ],
      why: 'Zaccaro 외(2018)는 1분에 10번보다 느린 호흡이 부교감 신경 활동과 이완감과 관련된다고 정리했어요. 교대 콧구멍 호흡만 따로 본 연구는 대부분 규모가 작아서, 이 가이드는 느린 호흡의 한 방식으로 소개해요.',
      trad: '『하타 요가 프라디피카』 2.7–2.10은 왼쪽으로 들이쉬고 오른쪽으로 내쉬고, 다시 오른쪽으로 들이쉬고 왼쪽으로 내쉬는 나디 쇼다나(나디를 맑게 하는 호흡)를 설명해요. 원문에는 숨을 멈추는 쿰바카가 들어 있지만, 서두르거나 억지로 하지 말라는 2.15–2.18의 당부에 따라 이 가이드는 멈춤을 뺐어요.',
      refs: ['hyp2', 'zac'], focus: '교대 콧구멍 호흡',
      q: '좌우 콧구멍의 숨이 어떻게 달랐나요?'
    },
    {
      id: 'bee', name: '벌 소리 호흡', kind: '호흡 조절', mins: 5,
      pick: '음— 하고 길게 내쉬기. 소리 뒤의 고요',
      intro: '코로 들이쉬고, 입을 다문 채 ‘음—’ 하고 벌이 붕붕거리는 듯한 낮은 소리를 내며 길게 내쉬어요. 소리가 멈춘 뒤의 고요에도 머물러 봐요.',
      paces: [
        { l: '4초 · 8초', s: '날숨을 길게 · 1분에 5번', ph: [['in', 4, '코로 들이쉬기'], ['out', 8, '음— 하며 내쉬기']] },
        { l: '4초 · 6초', s: '더 편하게 · 1분에 6번', ph: [['in', 4, '코로 들이쉬기'], ['out', 6, '음— 하며 내쉬기']] }
      ],
      steps: [
        [0, '편히 앉아 입술을 가볍게 다물고, 윗니와 아랫니 사이를 살짝 띄우세요.'],
        [.08, '코로 편하게 들이쉬고, 입을 다문 채 ‘음—’ 하고 낮게 소리 내며 내쉬세요. 소리는 작고 편하게 내요.'],
        [.3, '머리와 얼굴, 가슴에 울리는 떨림을 느껴 보세요.'],
        [.5, '원하면 엄지로 귀를 살며시 막고 안에서 울리는 소리를 들어 보세요. 손이 불편하면 그냥 해도 돼요.'],
        [.75, '이제 소리를 멈추고 조용히 숨 쉬세요. 소리가 사라진 뒤의 고요에 귀 기울여 보세요.'],
        [END, '손을 내리고 자연스러운 숨으로 돌아와 천천히 눈을 뜨세요.']
      ],
      why: '날숨을 들숨보다 길게 하는 느린 호흡이에요. Zaccaro 외(2018)가 정리한 느린 호흡 연구들과 같은 방향이지만, 벌 소리 호흡만 따로 본 연구는 아직 적고 규모가 작아요.',
      trad: '『하타 요가 프라디피카』 2.68은 벌이 붕붕거리는 소리를 내며 숨 쉬는 브라마리를 설명해요. 이 가이드는 더 쉽게 날숨에만 소리를 내요. 소리에 마음을 머물게 하는 4장의 나다 수행, 바깥 감각을 거두는 프라티아하라(『요가 수트라』 2.54)와 이어져요.',
      refs: ['hyp2', 'hyp4', 'zac', 'ys'], focus: '벌 소리 호흡',
      q: '소리가 멈춘 뒤의 고요는 어떤 느낌이었나요?'
    },
    {
      id: 'nidra', name: '요가 니드라', kind: '몸', mins: 20, pose: 'LOY-200',
      pick: '누워서 깨어 있는 채로 깊이 쉬기',
      intro: '누워서 안내를 따라 몸 곳곳으로 주의를 옮기며 깊이 쉬어요. 잠들지 않고 깨어 있는 채로 쉬는 게 목표지만, 잠들어도 괜찮아요.',
      steps: [
        [0, '등을 대고 누워 팔은 몸 옆에, 손바닥은 위로 두세요. 담요를 덮어도 좋아요. 몸을 바닥에 맡기세요.'],
        [.05, '짧은 다짐(산칼파)을 하나 정해 마음속으로 세 번 되뇌세요. 예: ‘나는 편안하다.’ ‘나는 나를 돌본다.’'],
        [.1, '주의를 빠르게 옮겨요. 오른손 엄지, 검지, 중지, 약지, 새끼손가락, 손바닥, 손등, 손목, 팔꿈치, 어깨. 오른쪽 옆구리, 허리, 엉덩이, 허벅지, 무릎, 종아리, 발목, 발가락.'],
        [.22, '이제 왼쪽. 왼손 엄지와 손가락들, 손바닥, 손목, 팔, 어깨, 옆구리, 허리, 엉덩이, 허벅지, 무릎, 종아리, 발, 발가락.'],
        [.34, '등과 뒤통수, 이마, 눈썹, 눈, 코, 볼, 입술, 턱. 그리고 몸 전체를 한꺼번에 느껴 보세요.'],
        [.45, '숨을 세어요. 날숨마다 거꾸로 27부터 1까지. 놓치면 다시 27부터 세면 돼요.'],
        [.6, '몸이 아주 무겁다고 느껴 보세요. 바닥으로 가라앉을 만큼 무거운 몸. 이제 아주 가볍다고 느껴 보세요. 떠오를 만큼 가벼운 몸.'],
        [.72, '따뜻함을 느껴 보세요. 햇볕 아래 누운 듯 따뜻한 몸. 이제 서늘함을 느껴 보세요.'],
        [.84, '처음 정한 다짐을 다시 세 번 마음속으로 되뇌세요.'],
        [END, '숨을 조금 깊게 쉬고 손발을 천천히 움직여요. 옆으로 돌아누웠다가 천천히 일어나세요.']
      ],
      why: '요가 니드라를 다룬 연구들은 스트레스, 불안, 수면에 도움이 될 가능성을 보고하지만, 대부분 규모가 작고 방법이 제각각이라 근거는 아직 예비 단계예요.',
      trad: '스와미 사티아난다 사라스와티가 20세기 중반에 정리해 널리 알린 연습이에요. 다짐(산칼파), 몸 곳곳으로 의식 옮기기, 숨 세기, 무거움과 가벼움 같은 대비 감각으로 이어져요. 감각을 안으로 거두는 프라티아하라(『요가 수트라』 2.54)의 연습으로 소개되고, 수련 끝 샤바사나(200)에서 해도 좋아요.',
      refs: ['nidra', 'ys'], focus: '요가 니드라',
      q: '몸의 어느 곳이 가장 먼저, 가장 늦게 풀렸나요?'
    },
    {
      id: 'mantra', name: '만트라', kind: '집중', mins: 15,
      pick: '짧은 말을 숨에 실어 마음속으로',
      intro: '짧은 말을 숨에 실어 마음속으로 되뇌어요. 들숨에 ‘소’, 날숨에 ‘함’이 기본이고, ‘옴’이나 ‘고요’처럼 뜻이 단순한 말을 써도 돼요.',
      steps: [
        [0, '편히 앉아 숨 몇 번으로 자리 잡으세요. 쓸 말을 하나 고르세요. 들숨에 ‘소’, 날숨에 ‘함’, 또는 ‘옴’이나 ‘고요’.'],
        [.1, '숨은 바꾸지 말고, 들숨과 날숨에 맞춰 마음속으로 조용히 되뇌세요.'],
        [.3, '말이 숨을 끌고 가지 않게, 숨이 말을 싣고 가게 하세요. 마음속 소리는 점점 작게.'],
        [.5, '딴생각을 알아차리면 탓하지 말고 다음 숨에서 다시 되뇌어요.'],
        [.72, '말의 울림과 그 뜻이 마음에 스며드는 걸 느껴 보세요.'],
        [.88, '이제 말을 내려놓고, 말이 사라진 자리에 남은 고요와 숨을 느껴 보세요.'],
        [END, '몸 전체를 한 번 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Lutz 외(2008)의 구분으로는 마음속으로 되뇌는 말을 대상으로 삼는 집중 명상이에요. 숨과 말을 함께 쓰는 건 앱이 고른 방식이에요. 붙잡을 곳이 하나 더 있어서, 숨만 볼 때보다 덜 흩어지는 사람이 많아요.',
      trad: '『요가 수트라』 1.27–1.28은 옴(프라나바)을 되뇌며 그 뜻을 새기라고 말하고, 1.29는 그로써 마음이 안으로 향하고 장애가 사라진다고 말해요.',
      refs: ['ys', 'lutz'], focus: '만트라',
      q: '되뇌던 말이 사라지고 숨만 남는 순간이 있었나요?'
    },
    {
      id: 'gaze', name: '응시', kind: '집중', mins: 5,
      pick: '한 점을 바라보고, 눈 감고 잔상 보기',
      intro: '눈높이에 둔 작은 점이나 촛불을 편하게 바라보다가, 눈을 감고 남은 잔상을 지켜봐요. 눈이 편한 만큼만 짧게 해요. 녹내장 같은 눈 질환이나 빛에 민감한 뇌전증이 있다면 촛불 대신 벽의 점을 보거나 건너뛰세요.',
      steps: [
        [0, '눈높이, 1m쯤 앞에 작은 점이나 촛불을 두세요. 등을 세우고 앉아 숨을 몇 번 고르세요.'],
        [.08, '눈에 힘을 빼고 한 점을 부드럽게 바라보세요. 눈을 깜박여도 괜찮아요. 눈물이 나거나 따가우면 바로 감으세요.'],
        [.4, '눈을 감으세요. 눈앞에 남은 잔상을 지켜보며, 그것이 흐려지고 사라지는 과정을 따라가요.'],
        [.6, '잔상이 사라졌다면 다시 눈을 뜨고 같은 점을 부드럽게 바라보세요.'],
        [.8, '다시 눈을 감고 남은 상을, 그리고 그것이 사라진 어둠을 지켜보세요.'],
        [END, '두 손바닥을 비벼 따뜻하게 한 뒤 눈 위에 가볍게 얹고, 천천히 눈을 뜨세요.']
      ],
      why: 'Lutz 외(2008)의 구분으로는 눈으로 보는 대상을 쓰는 집중 명상이에요. 촛불 응시의 효과를 본 연구는 아직 적고 규모가 작아요.',
      trad: '『하타 요가 프라디피카』 2.31–2.32는 작은 점을 눈물이 날 때까지 흔들림 없이 바라보는 트라타카를 설명해요. 이 가이드는 눈에 무리가 가지 않게 짧게, 깜박임을 허용해서 해요.',
      refs: ['hyp2', 'lutz'], focus: '응시',
      q: '눈을 감았을 때 남은 잔상이 사라지는 과정은 어땠나요?'
    },
    {
      id: 'feel', name: '느낌 보기', kind: '열린 알아차림', mins: 15,
      pick: '좋음·싫음·덤덤함 알아차리기',
      intro: '소리, 몸의 감각, 생각마다 함께 오는 ‘좋음, 싫음, 덤덤함’의 느낌을 알아차려요. 느낌을 바꾸려 하지 않고, 그 뒤에 따라오는 끌림이나 밀어냄을 지켜봐요.',
      steps: [
        [0, '숨 몇 번으로 마음을 모으세요.'],
        [.12, '지금 가장 두드러진 감각 하나를 알아차리세요. 그 감각이 좋은지, 싫은지, 덤덤한지 살펴보세요.'],
        [.3, '마음속으로 짧게 ‘좋음’, ‘싫음’, ‘덤덤함’ 하고 이름 붙이세요. 덤덤한 느낌은 알아차리기 어려우니 천천히 살펴요.'],
        [.5, '좋은 느낌 뒤에 더 원하는 마음이, 싫은 느낌 뒤에 밀어내는 마음이 오는지 지켜보세요. 그 마음도 그냥 알아차려요.'],
        [.72, '소리와 생각에도 똑같이 해 보세요. 생각 하나에도 좋음이나 싫음의 색깔이 묻어 있어요.'],
        [END, '숨으로 돌아와 몇 번 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Lutz 외(2008)의 구분으로는 정한 대상 없이 경험을 지켜보는 열린 알아차림에 가까워요. 좋고 싫음을 알아차리는 순간과 그에 반응하는 순간 사이를 살펴요.',
      trad: '『사티파타나 경』이 말하는 네 가지 알아차림 가운데 둘째, 느낌(웨다나)의 알아차림이에요. 『요가 수트라』 2.7–2.8도 즐거움에 머무는 마음(라가)과 괴로움을 밀어내는 마음(드웨샤)을 괴로움의 뿌리(클레샤)로 꼽아요.',
      refs: ['sati', 'ys', 'lutz'], focus: '느낌',
      q: '덤덤한 느낌은 언제 알아차렸나요?'
    },
    {
      id: 'note', name: '이름 붙이기', kind: '열린 알아차림', mins: 15,
      pick: '두드러진 경험에 한 단어로 이름',
      intro: '지금 가장 두드러진 경험에 ‘들림’, ‘생각’, ‘가려움’처럼 한 단어로 가볍게 이름 붙여요. 이름은 작게, 경험은 크게.',
      steps: [
        [0, '배가 부풀고 꺼지는 움직임에 주의를 두세요. 마음속으로 ‘부풂’, ‘꺼짐’ 하고 이름 붙여요.'],
        [.15, '다른 것이 더 두드러지면 그쪽으로 옮겨 이름 붙이세요. 소리면 ‘들림’, 생각이면 ‘생각’, 가려우면 ‘가려움’.'],
        [.35, '이름은 작고 부드럽게, 경험의 한 귀퉁이에만 붙여요. 정확한 말을 찾지 않아도 돼요.'],
        [.55, '감정에도 이름 붙여 보세요. ‘짜증’, ‘지루함’, ‘편안함’. 이름 붙인 뒤 그 감정이 어떻게 변하는지 지켜보세요.'],
        [.75, '두드러진 것이 사라지면 다시 배의 움직임으로 돌아와요.'],
        [END, '이름 붙이기를 내려놓고, 숨과 몸 전체를 느낀 뒤 천천히 눈을 뜨세요.']
      ],
      why: 'Lieberman 외(2007)에서는 괴로운 감정이 담긴 사진을 보며 그 감정에 말로 이름 붙였을 때 편도체 반응이 줄었어요. 명상 중의 이름 붙이기와 같은 연습은 아니지만, 비슷한 원리로 설명되곤 해요.',
      trad: '미얀마의 마하시 사야도가 널리 알린 위빠사나 방식이에요. 배의 부풂과 꺼짐을 기본 대상으로 두고, 두드러지는 경험에 짧게 이름 붙여요. 『사티파타나 경』의 몸, 느낌, 마음의 알아차림을 일상의 말로 연습하는 방법이에요.',
      refs: ['mahasi', 'lieb', 'sati'], focus: '이름 붙이기',
      q: '가장 자주 붙인 이름은 무엇이었나요?'
    },
    {
      id: 'think', name: '생각 지켜보기', kind: '열린 알아차림', mins: 15,
      pick: '생각이 오가는 걸 바깥에서 보기',
      intro: '생각 속으로 들어가지 않고, 생각이 떠오르고 머물고 사라지는 걸 바깥에서 지켜봐요. 하늘의 구름이나 시냇물 위의 나뭇잎을 보듯이요.',
      steps: [
        [0, '숨 몇 번으로 마음을 모으세요.'],
        [.12, '이제 숨을 배경으로 두고, 생각이 떠오르기를 기다려 보세요. 영화관 스크린을 보듯이요.'],
        [.3, '생각이 떠오르면 ‘생각’ 하고 알아차리고, 시냇물 위의 나뭇잎처럼 흘러가게 두세요.'],
        [.48, '생각에 빠져 있었다는 걸 알아차리면 그 순간이 연습이에요. 무슨 생각이었는지 ‘계획’, ‘걱정’, ‘기억’처럼 종류만 알아보세요.'],
        [.68, '생각은 사실이 아니라 마음에 일어난 일이에요. 같은 생각이 돌아오면 ‘또 왔구나’ 하고 알아봐 주세요.'],
        [.85, '생각과 생각 사이의 빈틈도 살펴보세요.'],
        [END, '숨으로 돌아와 몸 전체를 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Killingsworth와 Gilbert(2010)의 조사에서 사람들은 깨어 있는 시간의 절반 가까이를 딴생각으로 보냈고, 딴생각을 할 때 덜 행복하다고 답했어요. MBCT는 생각을 사실이 아닌 마음의 일로 보는 연습을 하고, 우울을 여러 번 겪은 사람의 재발 위험을 낮춘다는 근거가 있어요(Kuyken 외 2016).',
      trad: '『요가 수트라』 1.2는 요가를 마음의 움직임(브리티)이 잦아드는 것이라 말하고, 1.5–1.11은 그 움직임을 다섯 가지로 나눠요. 생각을 종류별로 알아보는 이 연습은 그 구분을 작게 해 보는 셈이에요.',
      refs: ['kill', 'kuy', 'ys'], focus: '생각',
      q: '같은 생각이 몇 번이나 돌아왔나요? 지켜볼 때 그 생각의 힘이 어떻게 달라졌나요?'
    },
    {
      id: 'aware', name: '알아차림 알아차리기', kind: '열린 알아차림', mins: 15,
      pick: '알고 있다는 사실 자체에 머물기',
      intro: '무엇을 알아차리는지가 아니라, 알아차리고 있다는 사실 자체에 주의를 돌려요. 어렵게 느껴지면 열린 알아차림을 해도 충분해요.',
      steps: [
        [0, '숨 몇 번으로 마음을 모으세요.'],
        [.1, '열린 알아차림처럼, 소리와 몸의 느낌과 생각이 오가는 걸 붙잡지 않고 지켜보세요.'],
        [.3, '소리 하나를 들으며 물어보세요. ‘이 소리를 알고 있는 건 무엇일까?’ 답을 찾지 말고, 물음 뒤에 오는 느낌만 살펴보세요.'],
        [.5, '경험은 오고 가지만, 알고 있음은 계속 여기 있어요. 그 알고 있음 자체에 잠시 기대어 쉬어 보세요.'],
        [.7, '무언가를 찾으려는 마음이 올라오면 그 마음도 알아차리고 놓아주세요.'],
        [.86, '애쓰지 않고, 그냥 알고 있는 채로 머물러요.'],
        [END, '숨으로 돌아와 몸을 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Dahl 외(2015)는 명상을 주의 계열, 마음을 짓는 계열, 경험을 해체해 살피는 계열로 나눴어요. 대상 없이 앎 자체에 머무는 연습은 주의 계열에, 마하무드라나 족첸 같은 비이원 수행은 해체 계열에 넣었어요. 이 연습만 따로 본 연구는 아직 적어요.',
      trad: '『요가 수트라』 1.3은 마음의 움직임이 잦아들면 보는 이가 제 본래 모습에 머문다고 말하고, 2.20은 보는 이를 보는 힘 그 자체라고 설명해요.',
      refs: ['dahl', 'ys'], focus: '알아차림',
      q: '‘알고 있음’ 그 자체는 어떤 느낌이었나요?'
    },
    {
      id: 'rain', name: 'RAIN', kind: '마음 가꾸기', mins: 10,
      pick: '어려운 감정을 알아보고 돌보는 네 걸음',
      intro: '어려운 감정이 올라올 때 알아보고(R), 그대로 두고(A), 몸에서 살펴보고(I), 친절로 돌보는(N) 네 걸음이에요. 처음에는 10점 만점에 2–3점쯤의 작은 감정으로 연습해요.',
      steps: [
        [0, '편히 앉아 숨 몇 번으로 자리 잡으세요. 요즘 마음에 걸리는 작은 일을 하나 떠올리세요. 너무 크지 않은 것으로요.'],
        [.12, '알아보기(R). 지금 어떤 감정이 있나요? ‘불안’, ‘서운함’처럼 이름 붙여 보세요.'],
        [.3, '그대로 두기(A). 그 감정을 없애거나 고치려 하지 말고, ‘지금 이게 있구나’ 하고 머물게 두세요.'],
        [.48, '살펴보기(I). 그 감정이 몸의 어디에서 느껴지나요? 가슴, 목, 배에서 조임이나 열감, 무거움 같은 감각을 부드럽게 살펴보세요.'],
        [.66, '돌보기(N). 그 자리에 손을 얹고, 지금 나에게 필요한 말을 건네 보세요. ‘괜찮아.’ ‘힘들었구나.’'],
        [.84, '감정이 어떻게 변했는지, 혹은 그대로인지 살펴보세요. 어느 쪽이든 괜찮아요.'],
        [END, '감정이 너무 커졌다면 눈을 뜨고 발바닥과 바닥의 감촉을 느끼세요. 숨 몇 번 쉬고 천천히 마무리해요.']
      ],
      why: '명상 지도자 Tara Brach가 정리한 연습이에요. RAIN만 따로 효과를 본 연구는 아직 적어요. 감정에 이름 붙이기(Lieberman 외 2007), 자기 연민(Neff와 Germer 2013) 연구와 이어지는 연습이에요.',
      trad: '『요가 수트라』 2.33은 해로운 생각이 일어날 때 그 반대 마음을 기르라고 말해요. RAIN의 마지막 걸음인 돌보기와 같은 방향이에요.',
      refs: ['rain', 'lieb', 'neff', 'ys'], focus: '어려운 감정',
      q: '감정이 몸의 어디에서 느껴졌나요? 친절을 보냈을 때 무엇이 달라졌나요?'
    },
    {
      id: 'self', name: '자기 연민', kind: '마음 가꾸기', mins: 10,
      pick: '힘든 순간, 나를 친구처럼 대하기',
      intro: '힘든 순간에 나를 좋은 친구처럼 대하는 연습이에요. 지금 힘들다는 걸 알아보고, 누구나 겪는 일임을 떠올리고, 나에게 친절한 말을 건네요.',
      steps: [
        [0, '편히 앉아 한 손을 가슴이나 뺨에 얹으세요. 손의 따뜻함을 느껴 보세요.'],
        [.1, '요즘 조금 힘든 일을 하나 떠올리세요. 몸 어디에서 그 힘듦이 느껴지나요?'],
        [.25, '알아차리기: ‘지금 힘든 순간이구나.’ 마음속으로 조용히 말해 보세요.'],
        [.42, '누구나 겪는 일: ‘힘든 건 나만이 아니야. 누구나 이런 순간을 겪어.’'],
        [.58, '친절: ‘내가 나에게 다정하기를.’ 아끼는 친구에게 하듯, 지금 나에게 필요한 말을 찾아 건네 보세요.'],
        [.76, '말이 어색하면 손의 따뜻함만 느껴도 충분해요. 받아들이기 어려운 마음이 올라오면 그것도 알아봐 주세요.'],
        [END, '손을 내리고 숨 몇 번 쉰 뒤 천천히 눈을 뜨세요.']
      ],
      why: 'Kristin Neff는 자기 연민을 마음챙김, 누구나 겪는 일이라는 앎, 나에게 친절함의 세 가지로 설명해요. Neff와 Germer(2013)의 무작위 대조 시험에서 8주 자기 연민(MSC) 프로그램 참가자들은 대기 집단보다 자기 연민, 마음챙김, 웰빙이 더 많이 늘었고, 그 효과가 1년 뒤까지 이어졌어요.',
      trad: '『요가 수트라』 1.33의 연민(카루나)을 나에게 먼저 돌리는 연습이에요. 『청정도론』 9장도 자애를 나에게서 시작하라고 말해요.',
      refs: ['msc', 'neff', 'ys', 'vism'], focus: '자기 연민',
      q: '힘들었던 순간, 나에게 어떤 말을 건넸나요?'
    },
    {
      id: 'comp', name: '연민', kind: '마음 가꾸기', mins: 15,
      pick: '괴로움 곁에 따뜻한 마음 두기',
      intro: '괴로워하는 누군가를 떠올리고, 그 괴로움 곁에 따뜻한 마음을 두어요. 아픔을 함께 짊어지는 게 아니라, 괴로움이 덜어지기를 바라는 마음을 기르는 연습이에요.',
      steps: [
        [0, '편히 앉아 손을 가슴에 얹으세요. 숨 몇 번으로 마음을 부드럽게 하세요.'],
        [.1, '아끼는 사람이 힘들어하던 때를 떠올리세요. 그 사람을 향해 자연스럽게 일어나는 따뜻함을 느껴 보세요.'],
        [.25, '‘당신의 괴로움이 덜어지기를. 당신이 평안하기를.’ 천천히 되뇌어 보세요.'],
        [.42, '이번엔 나에게: ‘나의 괴로움도 덜어지기를. 나도 평안하기를.’'],
        [.58, '오늘 스친 잘 모르는 사람을 떠올리세요. 그 사람도 나처럼 괴로움을 겪고 행복을 바라요. 같은 문장을 보내 보세요.'],
        [.74, '원하면 마음이 불편한 사람에게도, 그리고 모든 존재에게로 넓혀 보세요.'],
        [END, '마음이 무거워졌다면 나에게 연민을 보내며 마무리해요. 숨 몇 번 쉬고 눈을 뜨세요.']
      ],
      why: 'Klimecki 외(2014)에서 남의 아픔을 함께 느끼는 공감 훈련은 괴로운 감정을 늘렸지만, 그 뒤의 연민 훈련은 긍정적인 감정을 늘렸어요. Weng 외(2013)에서는 하루 30분씩 2주 동안 연민 명상을 한 사람들이, 다른 마음 훈련을 한 사람들보다 부당한 일을 당한 사람에게 자기 돈을 더 많이 나눠 줬어요.',
      trad: '『요가 수트라』 1.33은 괴로워하는 이에게 연민(카루나)을 가지라고 말해요. 불교에서는 자애, 연민, 함께 기뻐함, 평정을 네 가지 무량한 마음(브라마비하라)이라 부르고, 『청정도론』 9장이 그 닦는 법을 자세히 설명해요.',
      refs: ['klim', 'weng', 'ys', 'vism'], focus: '연민',
      q: '괴로움을 떠올렸을 때와 연민을 보냈을 때 몸의 느낌이 어떻게 달랐나요?'
    },
    {
      id: 'joy', name: '함께 기뻐함', kind: '마음 가꾸기', mins: 10,
      pick: '다른 이의 좋은 일을 내 일처럼',
      intro: '다른 이의 좋은 일과 행복을 떠올리고, 그것을 내 일처럼 기뻐하는 마음을 길러요. 시샘이 섞여 올라와도 괜찮아요. 그것도 알아차리면 돼요.',
      steps: [
        [0, '편히 앉아 숨 몇 번으로 자리 잡으세요. 오늘 고마웠던 일 하나를 떠올려 보세요.'],
        [.12, '요즘 좋은 일이 있었던 가까운 사람을 떠올리세요. 그 사람이 기뻐하는 얼굴을 그려 보세요.'],
        [.28, '‘당신의 기쁨이 오래가기를. 당신의 좋은 일이 더 커지기를.’ 천천히 되뇌어 보세요.'],
        [.45, '내 안의 작은 좋은 점과 좋은 일에도 같은 마음을 보내 보세요.'],
        [.6, '잘 모르는 사람, 조금 불편한 사람의 좋은 일에도 기뻐해 보세요. 시샘이 올라오면 ‘시샘’ 하고 알아봐 주세요.'],
        [.8, '세상 어딘가에서 지금 기뻐하고 있을 모든 존재를 떠올리며 마음을 넓혀요.'],
        [END, '마음에 남은 느낌을 살펴보고 천천히 눈을 뜨세요.']
      ],
      why: 'Emmons와 McCullough(2003)의 실험에서 고마운 일을 꾸준히 적은 사람들은 귀찮은 일이나 평범한 일을 적은 사람들보다 여러(전부는 아닌) 지표에서 더 잘 지냈고, 특히 긍정적인 기분이 늘었어요. Fredrickson 외(2008)에서는 자애 명상을 한 사람들의 긍정적인 감정이 늘었어요.',
      trad: '『요가 수트라』 1.33은 선한 이를 보면 기뻐하라(무디타)고 말해요. 불교의 네 가지 무량한 마음에서 무디타는 다른 이의 행복과 성공을 함께 기뻐하는 마음이에요.',
      refs: ['emm', 'fred', 'ys', 'vism'], focus: '함께 기뻐함',
      q: '남의 좋은 일을 떠올릴 때 시샘과 기쁨이 어떻게 섞여 있었나요?'
    },
    {
      id: 'equa', name: '평정', kind: '마음 가꾸기', mins: 15,
      pick: '좋고 싫음에 휩쓸리지 않는 넓은 마음',
      intro: '좋고 싫음에 휩쓸리지 않고 모든 경험과 사람을 고르게 대하는 넓은 마음을 길러요. 평정은 무관심이 아니라, 아끼면서도 붙잡지 않는 마음이에요.',
      steps: [
        [0, '편히 앉아 숨 몇 번으로 자리 잡으세요. 몸의 무게가 바닥에 고르게 실리는 걸 느껴 보세요.'],
        [.1, '잘 모르는 사람 한 명을 떠올리세요. 좋지도 싫지도 않은 그 마음을 느껴 보세요. 평정은 여기서 시작해요.'],
        [.25, '‘모든 이는 자기 삶의 주인이에요. 당신이 잘되기를 바라지만, 당신의 삶을 대신 살 수는 없어요.’ 천천히 되뇌어 보세요.'],
        [.42, '이제 아끼는 사람을 떠올리고 같은 문장을 보내 보세요. 사랑하면서도 붙잡지 않는 마음을 느껴 보세요.'],
        [.58, '조금 불편한 사람에게도 같은 문장을 보내 보세요.'],
        [.74, '좋은 일과 싫은 일, 칭찬과 비난을 떠올리고, 그 모두가 오가는 것을 넓은 하늘처럼 지켜보세요.'],
        [END, '숨으로 돌아와 몸 전체를 느끼고 천천히 눈을 뜨세요.']
      ],
      why: 'Desbordes 외(2015)는 평정을 좋든 싫든 덤덤하든, 모든 경험을 고르게 대하는 마음 상태나 성향으로 정의하고, 명상 연구에서 따로 재야 할 결과로 제안했어요.',
      trad: '『요가 수트라』 1.33은 그릇된 이에게 평정(우페크샤)을 가지라고 말해요. 『청정도론』 9장은 평정을 네 가지 무량한 마음의 마지막에 두고, 앞의 세 마음을 닦은 뒤에 기르라고 설명해요.',
      refs: ['desb', 'ys', 'vism'], focus: '평정',
      q: '무관심과 평정의 차이를 어디서 느꼈나요?'
    },
    {
      id: 'tong', name: '주고받기', kind: '마음 가꾸기', mins: 10,
      pick: '들숨에 받아들이고 날숨에 보내기',
      intro: '들숨에 괴로움을 받아들이고, 날숨에 편안함을 내보내는 티베트 전통의 연습(통렌)이에요. 자기 연민과 연민에 익숙해진 뒤에 짧게 해요. 지금 큰 상실이나 상처를 겪고 있다면 자기 연민으로 대신하세요.',
      steps: [
        [0, '편히 앉아 숨 몇 번으로 마음을 고요히 하세요. 마음이 넓고 환하게 열려 있다고 떠올려 보세요.'],
        [.1, '들숨에 무겁고 뜨겁고 어두운 느낌을 받아들이고, 날숨에 가볍고 시원하고 밝은 느낌을 내보내요. 숨에 그 느낌만 실어 보세요.'],
        [.28, '지금 내가 겪는 작은 괴로움을 떠올리세요. 들숨에 그것을 받아들이고, 날숨에 나에게 편안함을 보내세요.'],
        [.46, '같은 괴로움을 겪고 있을 다른 사람들을 떠올리세요. 들숨에 그들의 괴로움을, 날숨에 편안함과 따뜻함을 보내요.'],
        [.66, '아끼는 사람, 잘 모르는 사람, 그리고 모든 존재로 넓혀 보세요.'],
        [.84, '무거워지면 언제든 날숨에 나에게 편안함을 보내는 것으로 돌아와요.'],
        [END, '숨을 자연스럽게 두고, 마음에 남은 느낌을 살펴본 뒤 천천히 눈을 뜨세요.']
      ],
      why: 'Klimecki 외(2014)에서 남의 아픔을 함께 느끼기만 하는 공감 훈련은 괴로운 감정을 늘렸지만, 연민 훈련은 긍정적인 감정을 늘렸어요. 주고받기에서 괴로움을 받아들이는 데 머물지 않고 편안함을 보내는 쪽을 꼭 함께 하는 이유예요.',
      trad: '티베트 불교의 로종(마음 닦기) 전통에서 전해 오는 연습으로, 페마 쵸드론 같은 현대 지도자들이 널리 알렸어요.',
      refs: ['tong', 'klim'], focus: '주고받기',
      q: '들숨에 받아들일 때와 날숨에 보낼 때 마음이 어떻게 달랐나요?'
    },
    {
      id: 'free', name: '안내 없이', kind: '자유', mins: 10,
      pick: '타이머만. 끝날 때 싱잉볼이 울려요',
      intro: '안내 없이 타이머만 써요. 끝날 때 싱잉볼이 울려요.',
      steps: [], refs: [], focus: '',
      q: '주의가 다른 곳으로 갔을 때, 무엇이 돌아오는 데 도움이 됐나요?'
    }
  ];

  /* 이해하기 화면 */
  const FAMILIES = [
    ['집중', 'Focused attention', '숨, 숫자, 몸의 한 곳, 되뇌는 말처럼 정한 대상에 주의를 두고, 흩어지면 알아차리고 돌아와요. 요가의 다라나에 가까워요.', ['breath', 'count', 'space', 'mantra', 'gaze', 'body', 'nidra', 'move', 'walk']],
    ['열린 알아차림', 'Open monitoring', '대상을 정하지 않고, 떠오르는 생각·소리·느낌을 붙잡지 않고 지켜봐요.', ['sound', 'open', 'feel', 'note', 'think', 'aware']],
    ['호흡 조절', 'Paced breathing', '숨의 속도와 길이를 일부러 바꿔요. 요가의 프라나야마와 같은 방향이에요.', ['slow', 'sigh', 'nadi', 'bee']],
    ['마음 가꾸기', 'Loving-kindness & compassion', '좋은 마음을 담은 짧은 문장을 되뇌거나 어려운 감정을 친절하게 돌보며 나와 다른 이를 향한 마음을 길러요. 『요가 수트라』 1.33의 네 마음가짐과 같은 방향이에요.', ['kind', 'self', 'comp', 'joy', 'equa', 'tong', 'rain']]
  ];
  const SEAT = {
    text: [
      ['바가바드 기타 6.11–6.13', '깨끗한 곳에 너무 높지도 낮지도 않은 자리를 단단히 마련하고, 몸통과 머리와 목을 곧고 흔들림 없이 두라고 말해요.', 'gita'],
      ['요가 수트라 2.46–2.47', '자세는 안정되고 편안해야 하고, 지나치게 애쓰지 않는 꾸준한 노력 속에서 자리 잡힌다고 말해요.', 'ys']
    ],
    tips: [
      '방석이나 접은 담요에 앉아 골반이 무릎보다 조금 높게 하면 허리를 세우기 쉬워요.',
      '의자도 좋아요. 발바닥을 바닥에 붙이고 등받이에서 살짝 떨어져 앉아요.',
      '눈은 감거나, 1~2m 앞 바닥에 부드럽게 내려 두어요. 손은 무릎이나 허벅지 위에 편하게 두어요.',
      '다리가 저리거나 아프면 언제든 자세를 바꿔도 돼요. 몸 훑기와 긴 날숨 호흡은 누워서 해도 좋아요.'
    ],
    /* 프라나야마할 때 앉는 다섯 자세: [자세, 그림, 한 줄 안내] */
    prana: [
      ['ADD-007', 'asanas/v2/ADD-007.png', '두 정강이를 앞에서 포개고 편하게 앉아요. 허리가 말리면 방석이나 담요 위에 앉아요.'],
      ['LOY-039', 'asanas/v2/LOY-039.png', '한 발 뒤꿈치를 몸 가까이 두고 다른 발을 그 앞에 포개요.'],
      ['LOY-040', 'asanas/v2/LOY-040.png', '무릎을 꿇고 두 발 사이에 앉아요. 엉덩이가 뜨면 블록이나 접은 담요를 받쳐요.'],
      ['LOY-045', 'asanas/v2/LOY-045.png', '두 발을 반대쪽 허벅지 위에 올려요. 무릎이 아프면 싯다사나로 바꿔요.'],
      ['LOY-044', 'asanas/v2/SEAT-044.png', '두 발바닥을 맞대고 등을 세워요. 허리가 말리면 담요 위에 앉아요.']
    ],
    pranaText: [
      ['요가 수트라 2.46 · 2.49', '자세가 안정되고 편안해진 다음에 프라나야마를 한다고 말해요. 수트라 본문에는 자세 이름이 나오지 않아요.', 'ys'],
      ['비야사의 주석 2.46', '파드마사나, 비라사나, 바드라사나 등을 예로 들어요. 바드라사나는 두 발바닥을 맞대는 자세라 밧다 코나사나와 비슷해요. 주석의 비라사나는 지금과 모양이 조금 달라요.', 'vyasa'],
      ['하타 요가 프라디피카 1장', '중요한 네 좌법으로 싯다사나, 파드마사나, 심하사나, 바드라사나를 꼽아요.', 'hyp1'],
      ['요가 디피카 549–571쪽', '프라나야마를 설명하며 파드마아사나, 싣다아사나, 비라아사나 가운데 편한 자세로 앉으라고 해요. 밧다 코나사나는 이 부분에 나오지 않아요.', '', '책'],
      ['수카사나', '위에 적은 좌법에는 들어 있지 않지만, 다리를 편하게 포개는 쉬운 자세라 처음 앉을 때 좋아요. ‘수카’는 편안함이라는 뜻이에요.', '', '앱']
    ],
    poses: ['LOY-200']
  };
  const HOWLONG = {
    text: ['요가 수트라 1.13–1.14', '수련은 오래, 끊김 없이, 정성껏 이어질 때 단단히 자리 잡는다고 말해요.', 'ys'],
    research: [
      ['Goyal 외 2014', '무작위 대조 시험 47개(3,515명)를 모은 메타분석이에요. 8주 안팎의 마음챙김 명상 프로그램은 불안, 우울, 통증을 조금(작은 효과 크기) 줄인다는 중간 수준의 근거가 있었어요. 스트레스와 삶의 질은 근거가 약했고, 기분 좋은 감정, 주의력, 수면 등은 효과를 판단할 근거가 부족했어요.', 'goyal'],
      ['Balban 외 2023', '하루 5분, 한 달 동안의 연습만으로도 기분과 호흡수에 변화가 있었어요.', 'bal']
    ],
    tips: [
      '처음에는 5분으로 시작해 매일 비슷한 시간에 해 보세요. 길이보다 꾸준함이 먼저예요.',
      '효과는 크지 않지만 쌓여요. 하루의 느낌을 기대하기보다 몇 주의 흐름을 기록으로 돌아보세요.'
    ]
  };
  const SAFE = {
    research: [
      ['NCCIH 2022 · 부작용', '명상과 마음챙김은 대체로 위험이 적다고 여겨지지만, 해로운 영향을 따로 살핀 연구는 많지 않아요. 83개 연구(6,703명)를 검토한 2020년 리뷰에서는 참가자의 약 8%가 원치 않는 경험을 했고, 불안과 우울이 가장 흔했어요. 심리치료에서 보고되는 비율과 비슷한 수준이에요.', 'nccih'],
      ['NCCIH 2022 · 치료와의 관계', '명상을 기존 치료 대신 쓰거나, 건강 문제로 진료받는 걸 미루는 이유로 삼지 말라고 권해요.', 'nccih']
    ],
    text: ['하타 요가 프라디피카 2.15–2.18', '호흡 수련은 사나운 짐승을 길들이듯 천천히 해야 하고, 서두르거나 억지로 하면 오히려 해가 된다고 말해요.', 'hyp2'],
    tips: [
      '불안해지거나 숨이 가쁘거나 어지러우면 눈을 뜨고 자연스러운 숨으로 돌아오세요. 언제든 멈춰도 괜찮아요.',
      '트라우마 경험이 있거나 정신건강 치료를 받고 있다면 담당 전문가와 먼저 이야기해 보세요.',
      '임신 중이거나 호흡기·심장 질환이 있다면 호흡 조절 가이드는 의료진과 상의한 뒤에 해 보세요.'
    ]
  };

  /* 48주 과정: 앱이 자료를 바탕으로 짠 순서. 여섯 단계 × 8주.
     plan: [가이드, 분, 언제], seq: plan을 차례로, opt: 필요할 때, life: 이번 주 일상 연습,
     long: 긴 수련 { t, seq: [[가이드, 분]…], note }, safe: 안전 안내 */
  const COURSE = {
    intro: '몸과 숨에서 시작해 집중, 알아차림, 마음 가꾸기를 거쳐 나만의 수련으로 이어지는 1년 과정이에요. 8주씩 여섯 단계로 나뉘어요. 주 5–6일, 5분부터 시작해 하루 10–20분 내에서 편안하게 이어 가요. 기존 긴 연습은 선택이에요.',
    basis: [
      ['구성', '여섯 단계를 8주씩 묶었어요. MBSR, MBCT, 자기 연민(MSC) 같은 마음챙김 프로그램이 8주 형식이고, 8주 안팎의 프로그램을 모은 Goyal 외(2014) 메타분석도 참고했어요. 단계마다 마지막 주는 정리하고 길게 앉아 보는 주예요.', ['goyal', 'kuy', 'neff']],
      ['순서', '한 대상에 주의를 두는 집중 연습을 먼저 익히고, 열린 알아차림, 마음 가꾸기, 앎 자체를 살피는 연습으로 넓혀요. Lutz 외(2008)와 Dahl 외(2015)의 분류, 그리고 『요가 수트라』의 여덟 단계(2.29), 네 마음가짐(1.33), 크리야 요가(2.1)의 순서를 따랐어요.', ['lutz', 'dahl', 'ys']],
      ['속도', '하루 5분부터 시작하고 10–20분의 생활 수련을 기본으로 삼아요. 더 오래 하는 것은 선택이에요. 오래, 끊김 없이 이어 가라는 『요가 수트라』 1.14와, 서두르지 말라는 『하타 요가 프라디피카』 2.15를 따랐어요. MBSR·MBCT 연구들에서 집에서 한 연습의 양은 결과와 조금 관련이 있었어요(Parsons 외 2017). 연구가 10–20분의 최적 시간을 입증한 것은 아니에요. 이 시간은 지속 가능한 앱의 제안이고 못 채워도 괜찮아요.', ['ys', 'hyp2', 'pars']],
      ['교재와 논문', '틱낫한의 일상 마음챙김, 존 카밧진의 MBSR 기반 저서, 구나라타나의 명상 입문서, 잘츠버그의 자애, 네프·거머의 자기 연민을 교재 축으로 삼았어요. 책은 수행 관점·읽을 주제, 학술지 논문은 연구 설계·효과·한계를 구별해서 읽어요. Brown의 짧은 입문 과정은 하루 10–15분 연습을 안내하지만 이 앱은 그 공식 과정의 복제판이 아니에요.', ['tnhMir', 'kzFull', 'gun', 'salz', 'neffBook', 'brownShort', 'galante']],
      ['안전', '숨을 멈추는 연습은 넣지 않았고, 응시, 주고받기, 긴 수련처럼 강도 높은 연습은 짧게 하거나 고를 수 있게 두었어요. 명상 중 힘든 경험이 드물지 않다는 보고가 있어서(Lindahl 외 2017, Britton 외 2021) 주마다 언제 멈추고 어디로 돌아갈지 적었어요.', ['far', 'lind', 'brit']]
    ],
    note: '연구로 효과가 검증된 1년 프로그램을 옮긴 것이 아니라, 위 자료를 바탕으로 앱이 짠 과정이에요. 빠진 날이 있어도 괜찮고, 한 주를 더 이어 가도 돼요. 넘어가지 않으면 이번 주가 계속돼요. 바쁜 날은 3분 숨 공간만 해도 그날 연습을 한 거예요. 길거나 깊은 수련을 혼자 무리해서 하지 않아도 돼요. 불안·현실이 낯선 느낌·수면 변화·과도한 각성이 생기면 그날 중단하고, 지속되면 담당 전문가와 상의하세요.',
    phases: [
      { n: 1, t: '자리 잡기', from: 1, to: 8, mins: '5–15분 생활 수련', d: '몸(아사나)에서 숨(프라나야마), 감각 거두기(프라티아하라), 주의(다라나), 명상(디야나), 자애로 나아가는 첫 8주예요. 길이보다 매일 앉는 습관이 먼저예요.' },
      { n: 2, t: '몸과 숨 깊이', from: 9, to: 16, mins: '10–20분 생활 수련', d: '앉아서 하던 연습을 걷고 먹고 일하는 일상으로 넓히고, 하타 요가의 호흡법과 요가 니드라로 몸과 숨을 더 깊이 다뤄요.' },
      { n: 3, t: '집중 깊이', from: 17, to: 24, mins: '10–20분 생활 수련', d: '한 대상을 정하고 더 오래 머물러요. 요가의 다라나, 불교의 사마타(고요 명상)에 해당해요. 흩어지거나 가라앉는 마음을 다루는 법도 익혀요.' },
      { n: 4, t: '알아차림과 통찰', from: 25, to: 32, mins: '10–20분 생활 수련', d: '대상을 하나로 좁히지 않고, 몸·느낌·마음·생각이 일어나고 사라지는 걸 지켜봐요. 『사티파타나 경』의 네 가지 알아차림을 따라가요.' },
      { n: 5, t: '마음 가꾸기', from: 33, to: 40, mins: '10–20분 생활 수련', d: '『요가 수트라』 1.33의 네 마음가짐인 우정, 연민, 함께 기뻐함, 평정을 차례로 길러요. 불교에서는 네 가지 무량한 마음이라 불러요.' },
      { n: 6, t: '나의 수련', from: 41, to: 48, mins: '10–20분 생활 수련', d: '『요가 수트라』 2.1의 크리야 요가를 따라 요가 수련과 하루와 명상을 하나로 묶고, 과정이 끝나도 이어 갈 나만의 수련을 만들어요.' }
    ],
    weeks: [
      /* 1단계 · 자리 잡기 (처음의 8주 과정 그대로) */
      { t: '자리 잡기', limb: '아사나 · 안정되고 편안한 자리', goal: '매일 비슷한 시간, 같은 자리에서 5분 앉기',
        plan: [['breath', 5, '매일']],
        why: '『요가 수트라』 2.46은 자세가 안정되고 편안해야 한다고 말해요. 첫 주는 명상 기술보다 앉을 자리와 시간을 정하는 데 집중해요. Balban 외(2023)도 하루 5분씩 한 달 동안의 연습을 연구했어요.', refs: ['ys', 'gita', 'bal'],
        tip: '‘이해하기’의 앉는 자리 안내를 먼저 읽고 방석이나 의자를 정해 두세요. 아침 세수 뒤처럼 이미 하는 일 바로 뒤에 붙이면 잊지 않기 쉬워요.',
        q: '어떤 자리와 자세가 가장 편했나요? 언제 앉는 게 잘 맞았나요?' },
      { t: '숨 세기', limb: '다라나 · 한곳에 주의를 묶기', goal: '딴생각을 알아차리고 돌아오는 순간 익히기',
        plan: [['count', 5, '1–3일째'], ['count', 10, '4일째부터']],
        why: 'Lutz 외(2008)는 집중 명상이 흩어짐을 알아차리고 되돌아오는 능력을 기른다고 정리했어요. Levinson 외(2014)에서는 4주 동안 숨 세기를 연습한 집단의 딴생각이 줄었어요.', refs: ['lutz', 'lev'],
        tip: '숫자를 놓치는 건 실패가 아니라 연습 그 자체예요. 소감에 놓친 횟수를 적어 두면 주마다 달라지는 걸 볼 수 있어요.',
        q: '숫자를 놓친 걸 알아차리는 순간이 빨라졌나요?' },
      { t: '숨 고르기', limb: '프라나야마 · 숨 다루기', goal: '숨을 천천히 고른 뒤 그대로 앉아 있기',
        plan: [['slow', 5, '먼저'], ['breath', 5, '이어서']], seq: true, opt: [['sigh', 5, '긴장되는 날 따로']],
        why: '『하타 요가 프라디피카』 2.2는 숨이 흔들리면 마음도 흔들리고, 숨을 다스리면 마음이 안정된다고 말해요. 여덟 단계에서 프라나야마가 다라나 앞에 오듯, 숨을 먼저 고른 뒤 앉아요. Zaccaro 외(2018)는 느린 호흡이 이완감과 관련된다고 정리했어요.', refs: ['hyp2', 'zac', 'bal'],
        tip: '숨은 억지로 늘리지 마세요. 어지러우면 바로 평소 숨으로 돌아와요. 이 과정에는 숨을 멈추는 연습이 없어요.',
        q: '숨을 고른 뒤 앉았을 때, 고르기 전과 무엇이 달랐나요?' },
      { t: '몸 훑기', limb: '프라티아하라 · 감각을 안으로', goal: '몸의 감각을 한 곳씩 알아차리기',
        plan: [['body', 10, '주 3–4번'], ['count', 10, '다른 날']],
        why: '몸 훑기는 MBSR의 대표 연습이에요. 바깥으로 향하던 감각을 안으로 거두는 프라티아하라(『요가 수트라』 2.54)와 이어져요.', refs: ['kz', 'ys'],
        tip: '요가 수련 끝 샤바사나에서 해도 좋아요. 누우면 잠들기 쉬우니, 졸리면 앉아서 해 보세요.',
        q: '감각이 잘 느껴지지 않던 곳은 어디였나요? 주말쯤에는 달라졌나요?' },
      { t: '소리 듣기', limb: '프라티아하라에서 다라나로', goal: '소리를 밀어내지 않고 들어 보기',
        plan: [['sound', 10, '주 3–4번'], ['breath', 10, '다른 날']],
        why: '『하타 요가 프라디피카』 4장은 소리에 마음을 머물게 하는 나다 아누산다나를 으뜸 수행으로 꼽아요. 소리 하나에서 들리는 모든 소리로 넓히는 연습은 7주차의 열린 알아차림을 준비해요.', refs: ['hyp4', 'lutz'],
        tip: '시끄러운 곳도 연습 장소가 돼요. 방해라고 여기던 소리를 그냥 소리로 들어 보세요.',
        q: '방해라고 여겼던 소리가 어떻게 들렸나요?' },
      { t: '오래 머물기', limb: '다라나에서 디야나로', goal: '한 대상에 15분 머물기',
        plan: [['breath', 15, '매일'], ['move', 10, '몸이 무거운 날']],
        why: '『요가 수트라』 3.1–3.2는 한곳에 주의를 묶는 다라나가 끊김 없이 이어질 때 디야나가 된다고 말해요. 1.14는 수련이 오래, 끊김 없이 이어질 때 단단해진다고 해요.', refs: ['ys'],
        tip: '시간이 길어져 몸이 불편하면 자세를 바꿔도 괜찮아요. 바꾸고 싶은 마음과 움직임도 알아차리며 바꿔 보세요.',
        q: '주의가 이어지는 시간이 조금이라도 길어졌나요?' },
      { t: '열린 알아차림', limb: '디야나 · 지켜보기', goal: '붙잡지도 밀어내지도 않고 지켜보기',
        plan: [['open', 15, '매일']], opt: [['count', 5, '많이 흩어지는 날 먼저']],
        why: 'Lutz 외(2008)에 따르면 열린 알아차림은 보통 집중 명상으로 마음이 어느 정도 안정된 뒤에 연습해요. 지난 6주의 집중 연습이 이번 주의 닻이 돼요. 『요가 수트라』 1.12의 놓아줌(바이라갸)을 작게 연습하는 주예요.', refs: ['lutz', 'ys'],
        tip: '흐트러지면 숨으로 돌아왔다가 다시 넓히세요. 이름 붙이기는 한두 단어로 짧게 해요.',
        q: '가장 자주 떠오른 것은 무엇이었고, 그것을 어떻게 지켜보았나요?' },
      { t: '자애와 나의 수련', limb: '마음가짐 · 자애', goal: '좋은 마음을 기르고, 앞으로 이어 갈 나만의 수련 정하기',
        plan: [['kind', 10, '주 3번'], ['free', 15, '다른 날, 잘 맞았던 방식으로']],
        why: '『요가 수트라』 1.33은 우정·연민·기쁨·평정의 마음가짐이 마음을 맑고 고요하게 한다고 말해요. Hofmann 외(2011)는 자애 명상이 긍정적인 감정과 관련된다고 보고했어요.', refs: ['ys', 'hof'],
        tip: '잘 맞았던 가이드 한두 개를 기억해 두세요. 2단계부터는 하루 15–20분으로 늘고, 걷기와 일상 연습이 더해져요.',
        q: '8주 동안 무엇이 달라졌나요? 다음 단계에서 이어 가고 싶은 연습은 무엇인가요?' },
      /* 2단계 · 몸과 숨 깊이 */
      { t: '걷기 명상', limb: '아사나에서 일상으로', goal: '걸음 하나하나의 감각을 알아차리기',
        plan: [['walk', 10, '주 3번'], ['breath', 15, '다른 날']],
        why: '걷기 명상은 마음챙김 프로그램에서 앉는 명상과 번갈아 하는 기본 연습이에요. 『사티파타나 경』은 걸을 때 걷고 있음을 알라고 말하고, 마하시 사야도의 전통에서는 한 걸음을 드는 것, 옮기는 것, 놓는 것으로 나누어 알아차려요. 앉기 어려운 날이나 졸린 날의 좋은 대안이 돼요.', refs: ['sati', 'mahasi', 'ggwalk'],
        tip: '실내에서 5–10걸음을 천천히 오가요. 방향을 바꿀 때 돌고 싶은 마음도 알아차려 보세요.',
        q: '발바닥에서 어떤 감각이 느껴졌나요? 속도를 늦추자 무엇이 달라졌나요?' },
      { t: '먹고 씻는 일상', limb: '일상 연습', goal: '늘 자동으로 하던 일 하나를 처음 하듯 해 보기',
        plan: [['breath', 15, '매일']],
        life: '하루 한 끼의 첫 세 입, 또는 양치나 설거지 한 번을 처음 하듯 알아차리며 해요.',
        why: '『사티파타나 경』은 먹고 마시고 씹고 맛볼 때도 분명히 알며 하라고 말해요. 『바가바드 기타』 6.16–6.17은 지나치게 먹거나 굶는 사람, 지나치게 자거나 깨어 있는 사람에게는 요가가 이루어지지 않고, 알맞게 먹고 쉬고 움직이는 사람에게 요가가 괴로움을 덜어 준다고 말해요.', refs: ['sati', 'gita'],
        tip: '명상 기록의 소감에 ‘오늘의 일상 연습’을 한 줄 남겨 보세요.',
        q: '늘 하던 일에서 새로 보인 것은 무엇이었나요?' },
      { t: '3분 숨 공간', limb: '일상 연습', goal: '바쁜 중에도 잠깐 멈추는 습관 들이기',
        plan: [['breath', 15, '매일'], ['space', 3, '아침·점심·저녁']],
        life: '커피 내리기, 회의 전, 퇴근길처럼 이미 하는 일에 3분 숨 공간을 붙여 하루 세 번 해 보세요.',
        why: '마음챙김 기반 인지치료(MBCT)의 대표 연습이에요. 넓게 살피고, 숨에 모으고, 다시 넓히는 모래시계 모양의 3분이에요. MBCT는 우울을 여러 번 겪은 사람의 재발 위험을 낮춘다는 근거가 있어요(Kuyken 외 2016).', refs: ['space3', 'kuy'],
        tip: '알림을 맞추기보다 이미 하는 일 뒤에 붙이면 잊지 않기 쉬워요. 세 번을 못 채워도 한 번이면 충분해요.',
        q: '바쁜 순간의 3분이 그다음에 어떤 차이를 만들었나요?' },
      { t: '공명 호흡', limb: '프라나야마 · 숨 다루기', goal: '1분에 6번쯤 숨 쉬는 속도를 몸에 익히기',
        plan: [['slow', 10, '먼저'], ['breath', 10, '이어서']], seq: true,
        why: '심박 변이도 연구에서는 1분에 6번 안팎으로 숨 쉴 때 심박 변이도가 가장 커지는 사람이 많다고 보고해요(Lehrer와 Gevirtz 2014). Zaccaro 외(2018)도 느린 호흡이 이완감과 관련된다고 정리했어요. 『하타 요가 프라디피카』 2.2처럼, 숨이 고요하면 마음도 고요해져요.', refs: ['lehr', 'zac', 'hyp2'],
        tip: '3주차의 느린 호흡을 10분으로 늘린 주예요. 숨이 차거나 어지러우면 바로 평소 숨으로 돌아와요.',
        q: '10분 동안 몸과 마음의 속도가 어떻게 바뀌었나요?' },
      { t: '교대 콧구멍 호흡', limb: '프라나야마 · 좌우 숨 고르기', goal: '좌우 숨의 흐름을 고르게 느끼기',
        plan: [['nadi', 5, '먼저'], ['breath', 10, '이어서']], seq: true,
        why: '『하타 요가 프라디피카』 2.7–2.10의 나디 쇼다나예요. 원문에는 숨 멈춤이 들어 있지만, 이 과정에서는 멈춤 없이 들숨과 날숨만 번갈아 해요. 느린 호흡이 이완감과 관련된다는 Zaccaro 외(2018)의 정리와 같은 방향이에요.', refs: ['hyp2', 'zac'],
        tip: '코가 막힌 날은 느린 호흡으로 대신해요. 손이 힘들면 손 없이 숨이 지나는 쪽만 느껴도 돼요.',
        q: '좌우 콧구멍의 숨이 어떻게 달랐나요?' },
      { t: '벌 소리 호흡', limb: '프라티아하라 · 감각을 안으로', goal: '바깥 소리에서 안의 소리로, 다시 고요로',
        plan: [['bee', 5, '먼저'], ['sound', 10, '이어서']], seq: true,
        why: '『하타 요가 프라디피카』 2.68의 브라마리는 벌 소리를 내며 숨 쉬어요. 소리가 멈춘 뒤의 고요에 머무는 것은 감각을 안으로 거두는 프라티아하라(『요가 수트라』 2.54), 소리에 마음을 두는 나다 수행(『하타 요가 프라디피카』 4장)으로 이어져요.', refs: ['hyp2', 'hyp4', 'ys'],
        tip: '소리는 작고 편하게 내요. 귀를 막는 손은 고를 수 있어요. 함께 사는 사람이 있다면 아주 작은 소리로도 충분해요.',
        q: '소리가 멈춘 뒤의 고요는 어떤 느낌이었나요?' },
      { t: '요가 니드라', limb: '프라티아하라 · 깨어 있는 휴식', goal: '누워서 몸 전체를 차례로 쉬게 하기',
        plan: [['nidra', 20, '주 2–3번, 누워서'], ['body', 15, '다른 날, 앉아서']],
        why: '스와미 사티아난다 사라스와티가 정리해 널리 알린 연습이에요. 다짐(산칼파), 몸 곳곳으로 의식 옮기기, 숨 세기, 무거움과 가벼움 같은 대비 감각으로 이어져요. 연구는 아직 규모가 작아서 효과는 조심스럽게 봐요.', refs: ['nidra', 'ys'],
        tip: '요가 수련 끝 샤바사나에서 해도 좋아요. 잠들어도 괜찮지만, 목표는 깨어 있는 채로 쉬는 거예요.',
        q: '몸의 어느 곳이 가장 먼저, 가장 늦게 풀렸나요?' },
      { t: '정리: 나에게 맞는 몸과 숨', limb: '정리하는 주', goal: '2단계 연습 가운데 나에게 맞는 것을 골라 두기',
        plan: [['free', 20, '그날 고른 방식으로 · 매일']],
        long: { t: '주말 긴 수련', seq: [['move', 10], ['slow', 5], ['breath', 15], ['body', 10]] },
        why: '『요가 수트라』 2.29의 여덟 단계에서 아사나와 프라나야마가 다라나 앞에 오듯, 몸을 움직이고 숨을 고른 뒤 앉고, 몸 훑기로 마무리하는 순서로 2단계 연습을 이어 붙여 봐요.', refs: ['ys', 'hyp2'],
        tip: '긴장된 날, 졸린 날, 흩어진 날에 각각 맞았던 연습을 돌아보기에 적어 두면, 6단계에서 나만의 일과를 짤 때 도움이 돼요.',
        q: '긴장된 날, 졸린 날, 흩어진 날에 각각 어떤 연습이 잘 맞았나요?' },
      /* 3단계 · 집중 깊이 */
      { t: '나의 대상 고르기', limb: '다라나 · 한 대상', goal: '앞으로 8주 동안 머물 닻 하나 정하기',
        plan: [['breath', 20, '1–2일째'], ['sound', 20, '3–4일째'], ['body', 20, '5–6일째']],
        why: '『요가 수트라』 1.32는 흩어짐을 막으려면 한 대상에 꾸준히 마음을 두라고 말하고, 1.39는 마음이 끌리는 대상에 머물러도 좋다고 말해요.', refs: ['ys'],
        tip: '마지막 날에는 가장 편했던 대상 하나를 골라 20분 해 보세요. 3단계 동안 이 대상을 ‘고른 대상’으로 써요. 호흡 세기나 만트라를 골라도 돼요.',
        q: '어떤 대상에서 마음이 가장 편하게 머물렀나요?' },
      { t: '만트라', limb: '다라나 · 되뇌는 말', goal: '소리 없이 되뇌는 말에 주의를 싣기',
        plan: [['mantra', 20, '매일']],
        why: '『요가 수트라』 1.27–1.28은 옴(프라나바)을 되뇌며 그 뜻을 새기라고 말하고, 1.29는 그로써 마음이 안으로 향하고 장애가 사라진다고 말해요. 숨과 말을 함께 쓰면 숨만 볼 때보다 붙잡을 곳이 하나 더 생겨요.', refs: ['ys', 'lutz'],
        tip: '종교적인 말이 불편하면 ‘들숨/날숨’, ‘고요/편안’처럼 뜻이 단순한 말을 써도 돼요. 한 주 동안 같은 말을 쓰세요.',
        q: '되뇌던 말이 사라지고 숨만 남는 순간이 있었나요?' },
      { t: '응시', limb: '다라나 · 눈으로 모으기', goal: '눈을 뜬 채로 한 점에 주의 모으기',
        plan: [['gaze', 5, '주 4–5번, 먼저'], ['breath', 15, '이어서']], seq: true,
        why: '『하타 요가 프라디피카』 2.31–2.32의 트라타카예요. 원문은 눈물이 날 때까지 바라보라고 하지만, 이 과정에서는 눈이 편한 만큼만 짧게 해요.', refs: ['hyp2'],
        safe: '녹내장 같은 눈 질환이나 빛에 민감한 뇌전증이 있다면 촛불 대신 벽의 점을 보거나 이 주를 건너뛰어요. 눈이 아프면 바로 감아요.',
        tip: '촛불은 바람이 없는 곳에, 불이 옮겨붙지 않게 두세요. 벽에 붙인 작은 점으로도 충분해요.',
        q: '눈을 감았을 때 남은 잔상이 사라지는 과정은 어땠나요?' },
      { t: '걸림돌 알아보기', limb: '다라나 · 장애 다루기', goal: '나를 자주 막는 것을 알아보고 맞는 대처 찾기',
        plan: [['free', 20, '고른 대상으로 · 매일']],
        life: '앉은 뒤 오늘 만난 걸림돌을 한 단어로 소감에 적어요. 졸음, 들뜸, 지루함, 의심처럼요.',
        why: '『요가 수트라』 1.30–1.31은 수련을 막는 아홉 가지(병, 무기력, 의심, 부주의, 게으름, 탐닉, 잘못 봄, 단계에 이르지 못함, 머물지 못함)와 그에 따르는 괴로움, 낙담, 몸의 떨림, 거친 숨을 꼽아요. 『사티파타나 경』은 감각적 욕망, 악의, 졸음, 들뜸, 의심의 다섯 가지 덮개를 알아차리라고 말해요.', refs: ['ys', 'sati'],
        tip: '앱의 제안: 졸릴 때는 눈을 뜨고 허리를 세우거나 걷기 명상으로 바꾸고, 들뜰 때는 날숨을 길게 하고 시선을 낮춰요. 안내가 필요하면 고른 대상의 가이드를 20분으로 해도 돼요.',
        q: '나에게 가장 자주 오는 걸림돌은 무엇이고, 무엇이 도움이 됐나요?' },
      { t: '들숨 날숨 1: 몸', limb: '아나파나사티 1–4단계', goal: '숨의 길이와 온몸의 숨을 알기',
        plan: [['breath', 25, '매일']],
        why: '『아나파나사티 경』은 숨을 16단계로 나누어 연습해요. 첫 네 단계는 긴 숨을 길다고, 짧은 숨을 짧다고 알고, 온몸을 느끼며 숨 쉬고, 몸의 움직임을 고요하게 하며 숨 쉬는 거예요.', refs: ['anapana'],
        tip: '하루마다 초점을 하나씩 옮겨 봐요. 숨의 길이 알기, 온몸으로 숨 느끼기, 몸이 잦아드는 것 느끼기.',
        q: '온몸으로 숨을 느낄 때, 한 곳에서 느낄 때와 무엇이 달랐나요?' },
      { t: '들숨 날숨 2: 느낌', limb: '아나파나사티 5–8단계', goal: '고요해진 숨에서 오는 편안함을 알아차리기',
        plan: [['breath', 25, '매일']],
        why: '『아나파나사티 경』의 다섯째부터 여덟째 단계는 기쁨과 행복을 느끼며, 마음의 움직임을 느끼고 그것을 고요하게 하며 숨 쉬는 거예요. 기쁨이 오지 않아도 실패가 아니에요. 아주 작은 편안함이라도 있는지 살펴보는 연습이에요.', refs: ['anapana'],
        tip: '‘편안해야 한다’는 기대가 생기면 그 기대도 알아차려요. 편안함은 만들어 내는 게 아니라 알아보는 거예요.',
        q: '숨이 고요해질 때 마음에서 무엇이 함께 잦아들었나요?' },
      { t: '30분 앉기', limb: '다라나에서 디야나로', goal: '30분 동안 한 대상에 머물기',
        plan: [['free', 30, '고른 대상으로 · 주 4번'], ['walk', 10, '다른 날, 먼저'], ['breath', 15, '다른 날, 이어서']],
        why: '『바가바드 기타』 6.26은 마음이 흩어질 때마다 거기서 다시 데려오라고 말하고, 6.19는 바람 없는 곳의 등불처럼 흔들리지 않는 마음을 그려요. 『요가 수트라』 1.14는 수련이 오래, 끊김 없이 이어질 때 단단해진다고 말해요.', refs: ['gita', 'ys'],
        tip: '20분쯤 오는 지루함이나 몸의 불편함을 알아차리는 것도 이번 주의 연습이에요. 싱잉볼 알람의 ‘중간에’를 10분마다로 맞추면 시간의 흐름을 알 수 있어요.',
        q: '30분 가운데 어느 구간이 가장 어려웠고, 어떻게 지나갔나요?' },
      { t: '정리와 반나절 수련', limb: '정리하는 주', goal: '3단계의 집중을 길게 이어 보기',
        plan: [['free', 25, '고른 대상으로 · 주 5일']],
        long: { t: '반나절 수련', seq: [['free', 25], ['walk', 15], ['free', 25], ['nidra', 20], ['free', 25]], note: '주말 하루, 알림을 끄고' },
        why: '『요가 수트라』 3.1–3.2는 한곳에 주의를 묶는 다라나가 끊김 없이 이어질 때 디야나가 된다고 말해요. 앉기와 걷기를 번갈아 이어 가며 주의가 길게 이어지는 경험을 해 봐요.', refs: ['ys'],
        tip: '순서 사이에 물을 마시고 몸을 풀어도 돼요. 2시간이 어렵다면 앞의 세 순서만 해도 좋아요.',
        q: '17주와 비교해 주의가 머무는 시간과 돌아오는 속도가 어떻게 달라졌나요?' },
      /* 4단계 · 알아차림과 통찰 */
      { t: '몸의 알아차림', limb: '사티파타나 1 · 몸', goal: '자세와 움직임을 하루 내내 알아차리기',
        plan: [['body', 15, '먼저'], ['open', 10, '이어서, 몸의 감각만']], seq: true,
        life: '앉고, 서고, 걷고, 누울 때마다 지금 자세를 알아차려요.',
        why: '『사티파타나 경』이 말하는 네 가지 알아차림 가운데 첫째예요. 숨, 자세, 움직임, 몸의 부분들을 알아차리라고 말해요. 걸을 때 걷고 있음을, 앉을 때 앉아 있음을 아는 것도 여기에 들어가요.', refs: ['sati'],
        tip: '손 씻기, 계단 오르기처럼 하루 중 자주 하는 움직임 하나를 정해 두면 잊지 않기 쉬워요.',
        q: '하루 중 몸을 가장 잊고 지낸 때는 언제였나요?' },
      { t: '느낌의 색깔', limb: '사티파타나 2 · 느낌', goal: '경험마다 붙는 좋음·싫음·덤덤함 알아차리기',
        plan: [['feel', 25, '매일']],
        why: '『사티파타나 경』의 둘째 알아차림인 느낌(웨다나)이에요. 『요가 수트라』 2.7–2.8도 즐거움에 머무는 마음(라가)과 괴로움을 밀어내는 마음(드웨샤)을 괴로움의 뿌리로 꼽아요. 좋음과 싫음을 알아차리면, 그 느낌과 그다음 반응 사이에 틈이 생겨요.', refs: ['sati', 'ys'],
        tip: '하루 중에도 ‘이건 좋음, 이건 싫음’ 하고 짧게 알아차려 보세요. 덤덤함은 가장 놓치기 쉬워요.',
        q: '덤덤한 느낌은 언제 알아차렸나요?' },
      { t: '이름 붙이기', limb: '사티파타나 3 · 마음', goal: '지금 일어나는 것에 한 단어로 이름 붙이기',
        plan: [['note', 25, '매일']],
        why: '마하시 사야도가 널리 알린 이름 붙이기(노팅) 수행이에요. Lieberman 외(2007)에서는 사진 속 괴로운 감정에 말로 이름 붙였을 때 편도체 반응이 줄었어요.', refs: ['mahasi', 'lieb'],
        tip: '이름은 작고 부드럽게 붙여요. 이름 붙이기가 바빠지면 숨으로 돌아와 잠시 쉬어요.',
        q: '가장 자주 붙인 이름은 무엇이었나요?' },
      { t: '생각을 생각으로', limb: '사티파타나 3 · 마음', goal: '생각에 빠지지 않고 생각이 오가는 것을 보기',
        plan: [['think', 25, '매일']],
        why: '『요가 수트라』 1.2는 요가를 마음의 움직임(브리티)이 잦아드는 것이라 말해요. MBCT는 생각을 사실이 아닌 마음의 일로 보는 연습을 해요(Kuyken 외 2016). Killingsworth와 Gilbert(2010)의 조사에서 사람들은 깨어 있는 시간의 절반 가까이를 딴생각으로 보냈어요.', refs: ['ys', 'kuy', 'kill'],
        tip: '같은 생각이 자주 돌아오면 ‘걱정 라디오’처럼 별명을 붙여 보세요. 생각과 싸우지 않고 알아보는 거예요.',
        q: '같은 생각이 몇 번이나 돌아왔나요? 지켜볼 때 그 생각의 힘이 어떻게 달라졌나요?' },
      { t: '어려운 감정과 함께', limb: '사티파타나 3 · 마음', goal: '어려운 감정을 밀어내지도 빠지지도 않고 머물기',
        plan: [['rain', 15, '주 4번, 먼저'], ['breath', 10, '이어서']], seq: true, opt: [['open', 25, '다른 날']],
        why: '명상 지도자 Tara Brach가 정리한 RAIN이에요. 알아보고(R), 그대로 두고(A), 몸에서 살펴보고(I), 친절로 돌봐요(N). 감정에 이름 붙이기(Lieberman 외 2007)와 이어지는 연습이에요.', refs: ['rain', 'lieb'],
        safe: '처음에는 10점 만점에 2–3점쯤의 작은 감정으로 연습해요. 감당하기 어려우면 눈을 뜨고 발바닥과 바닥의 감촉으로 돌아와요. 트라우마 경험이 있다면 전문가와 먼저 이야기하거나, 이 주는 호흡 알아차림으로 대신해도 돼요.',
        tip: '큰 감정은 이 연습보다 믿을 만한 사람이나 전문가와 나누는 게 먼저예요.',
        q: '감정이 몸의 어디에서 느껴졌나요? 친절을 보냈을 때 무엇이 달라졌나요?' },
      { t: '생겨나고 사라짐', limb: '사티파타나 4 · 현상', goal: '소리와 감각이 시작되고 끝나는 순간 보기',
        plan: [['open', 30, '매일, 시작과 끝에 초점']],
        why: '『사티파타나 경』은 몸, 느낌, 마음, 현상 모두에서 생겨남과 사라짐을 보라고 되풀이해요. Dahl 외(2015)는 경험이 어떻게 이루어지는지 살피는 이런 연습을 해체 계열로 묶었어요.', refs: ['sati', 'dahl', 'lind'],
        safe: '공허함, 세상이 낯설게 느껴짐, 두려움이나 불안 같은 힘든 경험이 올 수 있어요(Lindahl 외 2017). 그럴 때는 호흡 세기나 걷기 명상으로 돌아가고, 오래가면 쉬면서 전문가와 이야기해요.',
        tip: '소리 하나가 끝나는 순간을 잡아 보세요. 끝을 보면 다음 소리의 시작도 보여요.',
        q: '끝나는 순간을 알아차렸을 때 어떤 느낌이 들었나요?' },
      { t: '선택 없는 알아차림', limb: '디야나 · 지켜보기', goal: '대상을 고르지 않고 오는 대로 알아차리기',
        plan: [['open', 30, '매일']],
        why: 'Lutz 외(2008)가 말하는 열린 알아차림을 가장 넓게 해 보는 주예요. 처음 몇 분은 숨에 머물러 마음을 모은 뒤, 대상을 고르지 않고 무엇이든 오는 대로 알아차려요.', refs: ['lutz'],
        tip: '흩어짐이 너무 크면 숨으로 돌아와도 돼요. 숨으로 돌아오는 것도 선택 없는 알아차림의 일부예요.',
        q: '아무것도 고르지 않을 때 주의는 어디로 가장 자주 갔나요?' },
      { t: '정리와 반나절 수련', limb: '정리하는 주', goal: '4단계를 길게 이어 보기',
        plan: [['open', 25, '주 5일']],
        long: { t: '반나절 수련', seq: [['breath', 25], ['walk', 15], ['note', 25], ['open', 30], ['nidra', 20]], note: '가능하면 휴대폰 없이, 간식은 천천히 알아차리며' },
        why: '4단계에서 익힌 몸, 느낌, 마음, 현상의 알아차림을 한자리에 이어 붙여 봐요. 『사티파타나 경』은 앉아 있을 때뿐 아니라 걷고 먹고 마실 때도 알아차리라고 말해요.', refs: ['sati'],
        tip: '반나절이 어렵다면 앞의 세 순서만 해도 좋아요.',
        q: '느낌, 생각, 감정 가운데 무엇이 가장 잘 보이게 되었나요?' },
      /* 5단계 · 마음 가꾸기 */
      { t: '나에게 자애', limb: '마이트리 · 우정', goal: '나에게 좋은 마음 보내기',
        plan: [['kind', 20, '매일, 나에게만']],
        why: '『청정도론』 9장은 자애를 나에게서 시작하라고 말해요. Fredrickson 외(2008)에서는 몇 주 동안 자애 명상을 한 사람들의 긍정적인 감정이 늘었어요.', refs: ['vism', 'fred'],
        tip: '자애 가이드의 첫 단계를 20분 동안 이어 가요. 나에게 보내기가 어색하면, 나를 아껴 준 사람이 나에게 보내는 마음을 받는 것부터 해요.',
        q: '나에게 좋은 말을 건넬 때 마음에서 무엇이 올라왔나요?' },
      { t: '넓혀 가는 자애', limb: '마이트리 · 우정', goal: '자애를 여러 사람에게 차례로 넓히기',
        plan: [['kind', 25, '매일']],
        why: '나, 아끼는 사람, 잘 모르는 사람, 어려운 사람, 모든 존재로 넓혀 가는 순서는 『청정도론』 9장을 따랐어요. 『자애경』은 어머니가 하나뿐인 자식을 목숨 걸고 지키듯, 모든 존재를 향해 끝없는 마음을 기르라고 말해요.', refs: ['vism', 'metta'],
        tip: '어려운 사람은 아주 조금 불편한 사람부터 골라요. 크게 상처 준 사람은 이 과정에서 고르지 않아도 돼요.',
        q: '어느 사람에게서 마음이 막혔나요? 막혔을 때 어떻게 했나요?' },
      { t: '자기 연민', limb: '카루나 · 나에게 연민', goal: '힘든 순간에 나를 친구처럼 대하기',
        plan: [['self', 20, '매일']],
        life: '힘든 순간에 손을 가슴에 얹고 ‘지금 힘든 순간이구나. 누구나 이런 때가 있어. 나에게 다정하기를’ 하고 1분 쉬어요.',
        why: 'Kristin Neff는 자기 연민을 마음챙김, 누구나 겪는 일이라는 앎, 나에게 친절함의 세 가지로 설명해요. Neff와 Germer(2013)의 연구에서 8주 자기 연민(MSC) 프로그램 참가자들은 대기 집단보다 자기 연민, 마음챙김, 웰빙이 더 많이 늘었어요.', refs: ['msc', 'neff'],
        tip: '손을 가슴이나 뺨에 얹는 것도 연습의 일부예요. 문장은 내 말로 바꿔도 돼요.',
        q: '이번 주 힘들었던 순간, 나에게 어떤 말을 건넸나요?' },
      { t: '연민', limb: '카루나 · 다른 이에게 연민', goal: '다른 이의 괴로움을 보되 지치지 않기',
        plan: [['comp', 20, '매일']],
        why: 'Klimecki 외(2014)에서 남의 아픔을 함께 느끼는 공감 훈련은 괴로운 감정을 늘렸지만, 그 뒤의 연민 훈련은 긍정적인 감정을 늘렸어요. Weng 외(2013)에서는 하루 30분씩 2주 동안 연민 명상을 한 사람들이, 다른 마음 훈련을 한 사람들보다 부당한 일을 당한 사람에게 자기 돈을 더 많이 나눠 줬어요.', refs: ['klim', 'weng'],
        tip: '아픔을 함께 지는 게 아니라 아픔 곁에 따뜻함을 두는 연습이에요. 무거워지면 나에게 연민을 먼저 보내요.',
        q: '괴로움을 떠올렸을 때와 연민을 보냈을 때 몸의 느낌이 어떻게 달랐나요?' },
      { t: '함께 기뻐함과 감사', limb: '무디타 · 함께 기뻐함', goal: '다른 이의 좋은 일을 내 일처럼 기뻐하기',
        plan: [['joy', 15, '매일']],
        life: '자기 전에 오늘 고마웠던 일 세 가지를 적어요.',
        why: '『요가 수트라』 1.33은 선한 이를 보면 기뻐하라(무디타)고 말해요. Emmons와 McCullough(2003)의 실험에서 고마운 일을 꾸준히 적은 사람들은 긍정적인 기분이 더 늘었어요.', refs: ['ys', 'emm'],
        tip: '고마운 일은 작을수록 좋아요. 따뜻한 커피, 제때 온 버스처럼요.',
        q: '남의 좋은 일을 떠올릴 때 시샘과 기쁨이 어떻게 섞여 있었나요?' },
      { t: '평정', limb: '우페크샤 · 평정', goal: '좋고 싫음에 휩쓸리지 않는 넓은 마음 기르기',
        plan: [['equa', 25, '매일']],
        why: '평정은 무관심이 아니라, 좋든 싫든 덤덤하든 모든 경험을 고르게 대하는 마음이에요(Desbordes 외 2015). 『청정도론』 9장은 평정을 네 가지 무량한 마음의 마지막에 두고, 앞의 세 마음을 닦은 뒤에 기르라고 설명해요.', refs: ['desb', 'vism', 'ys'],
        tip: '평정이 차갑게 느껴지면 자애로 잠시 돌아갔다가 다시 해요. 평정은 아끼는 마음 위에 서 있어요.',
        q: '무관심과 평정의 차이를 어디서 느꼈나요?' },
      { t: '반대 마음 기르기', limb: '크리야 · 마음 돌리기', goal: '해로운 생각이 일어날 때 반대되는 마음 떠올리기',
        plan: [['kind', 20, '매일, 번갈아'], ['comp', 20, '매일, 번갈아']], opt: [['tong', 15, '익숙해졌다면']],
        life: '화나 미움이 올라오면 그 반대 마음을 한 문장으로 떠올려요. ‘저 사람도 편안하기를.’',
        why: '『요가 수트라』 2.33–2.34의 프라티팍샤 바바나예요. 해로운 생각이 일어나면 그 반대를 떠올리고, 그런 생각이 결국 괴로움과 어리석음을 낳는다는 걸 새기라고 말해요. 주고받기(통렌)는 들숨에 괴로움을 받아들이고 날숨에 편안함을 보내는 티베트 전통의 연습이에요.', refs: ['ys', 'tong'],
        safe: '주고받기는 지금 큰 상실이나 상처를 겪고 있다면 건너뛰고 자기 연민으로 대신해요.',
        tip: '반대 마음이 진심으로 느껴지지 않아도 괜찮아요. 문장을 떠올리는 것만으로도 생각의 흐름이 바뀌어요.',
        q: '반대 마음을 떠올렸을 때 원래 감정은 어떻게 되었나요?' },
      { t: '정리와 반나절 수련', limb: '정리하는 주 · 말하고 듣기', goal: '네 마음가짐을 대화 속으로 가져가기',
        plan: [['kind', 20, '주 5일']],
        life: '하루 한 번, 말하기 전에 숨 한 번 쉬고 상대의 말을 끝까지 들어요.',
        long: { t: '반나절 수련', seq: [['breath', 25], ['kind', 25], ['walk', 15], ['comp', 20], ['equa', 25]] },
        why: '『요가 수트라』 1.33의 네 마음가짐은 혼자 앉아 있을 때보다 사람을 만날 때 쓰여요. 이번 주는 그 마음을 대화 속으로 가져가 봐요.', refs: ['ys'],
        tip: '대화가 끝난 뒤 내 말투와 몸의 긴장을 한 번 돌아보세요.',
        q: '네 마음가짐 가운데 나에게 가장 필요한 것은 무엇이었나요?' },
      /* 6단계 · 나의 수련 */
      { t: '알아차림 알아차리기', limb: '디야나 · 보는 이', goal: '보고 있다는 사실 자체를 느껴 보기',
        plan: [['aware', 25, '매일']],
        why: '『요가 수트라』 1.3은 마음의 움직임이 잦아들면 보는 이가 제 본래 모습에 머문다고 말해요. Dahl 외(2015)는 대상 없이 앎 자체에 머무는 연습을 주의 계열에 넣었어요.', refs: ['ys', 'dahl'],
        tip: '어렵게 느껴지면 그냥 열린 알아차림을 해도 충분해요. 무언가를 찾으려는 마음을 알아차리는 것도 연습이에요.',
        q: '‘알고 있음’ 그 자체는 어떤 느낌이었나요?' },
      { t: '움직이는 명상', limb: '아사나로 돌아가기', goal: '요가 수련을 명상처럼 하기',
        plan: [['move', 15, '먼저'], ['breath', 15, '이어서']], seq: true,
        life: '요가 수련 때 숨과 동작을 맞추고, 자세마다 세 숨 동안 감각을 알아차려요.',
        why: '『요가 수트라』 2.46–2.48은 자세가 안정되고 편안해야 하고, 지나치게 애쓰지 않는 노력 속에서 자리 잡으며, 그러면 더위와 추위 같은 맞서는 것들에 흔들리지 않는다고 말해요. 1년 전 1주차의 ‘자리 잡기’로 돌아가는 주예요.', refs: ['ys'],
        tip: '수련 기록에 ‘가장 생생했던 자세 하나’를 적어 보세요.',
        q: '명상하듯 한 수련은 평소 수련과 무엇이 달랐나요?' },
      { t: '스스로 살피기', limb: '크리야 · 스바디야야', goal: '지난 기록을 다시 읽고 나의 흐름 보기',
        plan: [['free', 25, '매일, 끝나고 5분 쓰기']],
        life: '주말에 1–42주의 돌아보기와 명상 소감을 다시 읽어요.',
        why: '『요가 수트라』 2.1은 꾸준한 노력(타파스), 스스로 공부하기(스바디야야), 이슈바라에게 내맡기기(이슈바라 프라니다나)를 크리야 요가로 꼽아요. 6단계의 세 주가 이 셋을 하나씩 다뤄요.', refs: ['ys'],
        tip: '‘명상 기록’에서 지난 소감을 볼 수 있어요. 자주 나온 말을 세 개만 골라 적어 보세요.',
        q: '1년 동안 소감에서 가장 자주 나온 말은 무엇이었나요?' },
      { t: '불편함과 함께', limb: '크리야 · 타파스', goal: '지루함과 불편함 속에서도 자리 지키기',
        plan: [['free', 40, '고른 대상으로 · 주 2번'], ['free', 25, '다른 날']],
        why: '『요가 수트라』 2.43은 꾸준한 노력(타파스)으로 몸과 감각이 맑아진다고 말하고, 2.47은 그 노력이 지나치게 애쓰지 않아야 한다고 덧붙여요. 움직이고 싶은 마음을 알아차리고, 그 마음이 지나가는지 지켜봐요.', refs: ['ys'],
        safe: '날카로운 통증이나 저림은 참지 말고 자세를 바꿔요. 참는 게 목표가 아니에요.',
        tip: '‘그만하고 싶다’는 마음이 오면 숨 세 번만 더 머물러 보고, 그래도 힘들면 끝내도 돼요.',
        q: '‘그만하고 싶다’는 마음은 몇 분쯤에 왔고, 어떻게 지나갔나요?' },
      { t: '하루를 명상으로', limb: '일상 연습', goal: '정해진 신호에 맞춰 하루 중 여러 번 알아차리기',
        plan: [['free', 25, '고른 대상으로 · 매일'], ['space', 3, '하루 중 필요할 때']],
        life: '문손잡이, 신호등, 휴대폰 알림 소리 가운데 하나를 ‘숨 한 번’ 신호로 정해요.',
        why: '『사티파타나 경』은 앞으로 가고 돌아올 때, 옷을 입고 먹고 마실 때도 분명히 알며 하라고 말해요. 앉는 연습을 하루 전체로 넓히는 주예요.', refs: ['sati'],
        tip: '신호는 하나만 정해 일주일 동안 써 보세요. 많으면 금방 잊어요.',
        q: '어떤 신호가 가장 잘 맞았나요?' },
      { t: '내맡기기', limb: '크리야 · 이슈바라 프라니다나', goal: '결과에 대한 기대를 내려놓고 연습 자체를 하기',
        plan: [['open', 30, '매일']],
        why: '『요가 수트라』 1.23과 2.45는 이슈바라에게 내맡기는 것으로 삼매에 이른다고 말해요. 『바가바드 기타』 6.1도 결과에 기대지 않고 해야 할 일을 하는 사람을 요가 수행자라 불러요. 종교가 없다면 좋은 일을 바라는 마음으로 마무리해도 돼요.', refs: ['ys', 'gita'],
        tip: '연습을 마칠 때 1분 동안, 이 연습을 나보다 큰 것에 돌려 보세요. 사람들, 삶, 내가 믿는 것 무엇이든 좋아요.',
        q: '잘하려는 마음을 내려놓았을 때 연습이 어떻게 달라졌나요?' },
      { t: '나만의 일과 짜기', limb: '혼자 이어 가기 준비', goal: '과정이 끝나도 이어 갈 한 주의 일과 정하기',
        plan: [['free', 25, '직접 짠 일과로 · 매일']],
        life: '예: 매일 기본 20–30분, 주 1번 긴 수련 40분, 힘든 날 3분 숨 공간, 요가 수련 때 움직이는 명상.',
        why: 'MBSR·MBCT 연구들에서 집에서 스스로 한 연습의 양은 결과와 조금 관련이 있었어요(Parsons 외 2017). 과정이 끝나도 이어 갈 틀을 미리 만들어 두는 주예요.', refs: ['pars'],
        tip: '‘명상하기’에서 잘 맞았던 가이드와 시간을 정해 두세요. 이번 주 돌아보기에 일과를 적어 두면 다음 해에 다시 볼 수 있어요.',
        q: '직접 짠 일과에서 지키기 쉬운 것과 어려운 것은 무엇이었나요?' },
      { t: '돌아보기와 하루 수련', limb: '마무리', goal: '1년을 돌아보고 다음 해의 수련 정하기',
        plan: [['free', 25, '나의 일과로 · 주 5일']],
        life: '1주차 돌아보기와 지금의 돌아보기를 나란히 읽어 보세요.',
        long: { t: '하루 수련', seq: [['breath', 30], ['walk', 20], ['move', 20], ['kind', 20], ['open', 30], ['nidra', 25]], note: '가능하면 침묵 속에서, 사이사이 쉬며' },
        why: '『요가 수트라』 1.14처럼 수련은 오래, 끊김 없이, 정성껏 이어질 때 단단해져요. 과정은 끝나도 연습은 이어져요.', refs: ['ys', 'lind'],
        safe: '다음 단계로 며칠 넘게 이어지는 집중 수행을 생각한다면, 경험 있는 지도자가 있는 곳을 고르세요. Lindahl 외(2017)는 수행의 양과 강도를, 다른 요인과 겹칠 때 힘든 경험이 생기는 위험 요인으로 꼽았어요.',
        tip: '하루 수련을 다 하지 않아도 괜찮아요. 순서 가운데 몇 개만 골라도 돼요.',
        q: '1년 전의 나에게 무엇을 말해 주고 싶나요? 다음 1년의 수련은 무엇인가요?' }
    ]
  };

  /* 현대 교재·연구 읽기를 각 주의 기존 수련과 연결한다. 같은 출처를 재독할 수 있다. */
  const COURSE_READING = [
    {"n":1,"books":["tnhMir","kzWhere"],"paper":"bal","read":"일상에서 앉고 숨을 알아차리는 일이 별도의 성취가 아니라는 관점.","evidence":"5분 개입을 비교한 원격 무작위 연구를 읽되, 모든 명상이나 장기 효과에 옮기지 않아요.","daily":["breath",5,"자리의 접촉과 자연스러운 숨을 번갈아 느껴요."]},
    {"n":2,"books":["gun","kzWhere"],"paper":"lev","read":"주의가 흩어질 때 실패라 판단하지 않고 되돌아오는 태도.","evidence":"숨 세기 훈련 연구는 4주 뒤 마음방황 감소를 보고했지만 숫자 정확도가 명상의 성공 점수는 아니에요.","daily":["count",10,"놓친 숫자를 탓하지 말고 처음으로 돌아와요."]},
    {"n":3,"books":["tnhBre","kzFull"],"paper":"zac","read":"자연 호흡을 관찰하는 것과 의도적으로 속도를 바꾸는 방법을 구분해 읽어요.","evidence":"느린 호흡 리뷰는 주로 건강한 성인을 다뤘고 특정 속도가 모두에게 적합하다는 연구는 아니에요.","daily":["breath",10,"편한 숨에 주의를 두세요. 조절은 선택이고 어지러우면 멈춰요."]},
    {"n":4,"books":["kzFull","tnhMir"],"paper":"holzel","read":"몸 감각에 주의를 주는 바디 스캔, 불편한 곳을 고치려 하지 않는 태도.","evidence":"작동 기전을 제안한 리뷰의 신체 알아차림과 주의 조절 부분을 읽어요. 개인별 통증 효과의 보장은 아니에요.","daily":["body",10,"접촉되는 감각부터 시작하고 불편한 부위는 건너뛰어도 돼요."]},
    {"n":5,"books":["kzWhere","gun"],"paper":"lutz","read":"소리로 인해 집중이 끊겼다고 판단하기보다 들리는 경험을 대상으로 삼는 관점.","evidence":"집중(FA)과 열린 알아차림(OM)을 구별한 이론·리뷰예요. 소리 하나의 치료 효과를 입증한 건 아니에요.","daily":["sound",10,"안전하고 정지한 곳에서 가까운 소리와 먼 소리를 관찰해요."]},
    {"n":6,"books":["gun","kzWhere"],"paper":"pars","read":"시간이나 특별한 체험보다 규칙적으로 돌아오는 것이 중요하다는 수련 태도.","evidence":"가정 연습량과 결과의 작은 상관을 다룬 리뷰예요. 더 오래 하면 반드시 좋아진다는 인과는 아니에요.","daily":["breath",15,"15분이 부담스러우면 5분에서 끝내도 좋아요."]},
    {"n":7,"books":["kzWhere","gun"],"paper":"lutz","read":"한 대상으로 돌아오다가 주변 감각과 생각을 판단하지 않고 관찰하는 전환.","evidence":"FA/OM의 구분을 읽고, 반드시 특정 순서가 모든 수련자에게 맞는다고 보지 않아요.","daily":["open",10,"열린 주의가 불편하면 소리나 접촉 감각 한 곳으로 돌아와요."]},
    {"n":8,"books":["salz","neffBook"],"paper":"kirby","read":"친절한 마음과 자기 비난 없는 수련을 연결해 읽어요.","evidence":"다양한 연민 기반 중재의 메타분석이며 자애 명상 한 종류의 동일한 효과를 보장하지 않아요.","daily":["kind",10,"먼저 편안한 사람이나 자신에게 작은 친절의 마음을 보내요."]},
    {"n":9,"books":["tnhMir","kzWhere"],"paper":"lutz","read":"걷는 데 목적지만 있는 것이 아니라 그 과정에 주의를 기울이는 수행.","evidence":"주의 조절과 관찰의 틀을 적용하는 주예요. 걷기만의 효능 비교 연구는 아니에요.","daily":["walk",10,"눈을 뜨고 안전한 평지에서 발의 접촉을 알아차려요."]},
    {"n":10,"books":["tnhMir","wpBook"],"paper":"galante","read":"한 끼, 설거지, 차 마시기 같은 일상에서 자동운전을 벗어나는 의미.","evidence":"비임상 성인 프로그램의 종합 연구를 읽어요. 다양한 프로그램 결과이며 특정 식사법 효과는 아니에요.","daily":["breath",10,"명상 뒤 일상 행동 하나를 천천히 느껴요."]},
    {"n":11,"books":["wpBook","kzWhere"],"paper":"kuy","read":"바쁜 하루 가운데 짧게 멈추고 몸과 마음을 살피는 생활 연습.","evidence":"MBCT 재발 예방 메타분석은 재발성 우울증 대상의 구조화된 치료에 대한 근거이지 3분 연습 단독 검증이 아니에요.","daily":["space",3,"3분만 해도 충분해요. 원하면 다른 때 10분 자연 호흡을 더해요."]},
    {"n":12,"books":["kzFull","tnhBre"],"paper":"lehr","read":"몸과 숨의 상호작용, 숨을 조절하기보다 편안함을 살피는 태도.","evidence":"HRV 바이오피드백 기전 리뷰와 관련 기존 느린 호흡 리뷰를 함께 읽어요. 개인의 최적 호흡수를 추정하지 않아요.","daily":["breath",10,"리듬을 정해 맞추기보다 편한 숨을 관찰해요."]},
    {"n":13,"books":["tnhBre","kzFull"],"paper":"zac","read":"자연스러운 호흡 관찰과 하타 요가의 호흡 기술이 같은 것은 아님을 구별해요.","evidence":"느린 호흡 일반 리뷰를 교대 콧구멍 호흡의 직접 효과로 인용하지 않아요.","daily":["breath",10,"교대 호흡은 코가 편하고 지도받은 경우만 선택해요. 기본은 자연 호흡."]},
    {"n":14,"books":["tnhMir","kzWhere"],"paper":"lutz","read":"소리를 들으면서 몸의 긴장과 소리에 붙이는 판단을 알아차리는 주.","evidence":"주의 대상이 달라져도 알아차림과 돌아오기라는 공통 원리를 적용할 수 있지만 벌 소리 호흡 효과를 이 논문이 검증한 것은 아니에요.","daily":["sound",10,"눈을 뜨거나 편한 시선에서 소리를 듣고, 발이나 의자 감촉을 느껴요."]},
    {"n":15,"books":["kzFull","wpBook"],"paper":"nidra","read":"바디 스캔과 누워 쉬는 연습을 비교하되 요가 니드라가 곧 MBSR이라는 뜻은 아니에요.","evidence":"요가 니드라의 기원·임상적 관련성 리뷰로 근거 범위와 한계를 읽어요. 수면이나 질환 치료 효과를 단정하지 않아요.","daily":["body",10,"편안히 누우거나 앉아 몸을 훑고 졸려도 괜찮아요."]},
    {"n":16,"books":["tnhMir","kzFull"],"paper":"galante","read":"앉기, 걷기, 일상 알아차림에서 자신이 편한 방식을 고르는 정리.","evidence":"비임상 프로그램의 효과는 상황에 따라 달랐어요. 개인 기록은 관찰이지 자기 효과 검증 실험이 아니에요.","daily":["free",15,"지금까지 편했던 한 가지 연습을 15분 골라 해요."]},
    {"n":17,"books":["gun","kzWhere"],"paper":"lutz","read":"호흡, 소리, 접촉 중 자신이 편한 주의 대상을 선택하는 원리.","evidence":"FA의 주의 유지와 주의가 흩어진 뒤 돌아오는 기능을 구분해요. 특정 닻의 우월성은 결론내리지 않아요.","daily":["sound",15,"안전한 장소에서 소리를 닻으로 해 보고, 숨이나 접촉으로 바꿔도 돼요."]},
    {"n":18,"books":["kzWhere","gun"],"paper":"lutz","read":"말이나 몸 감각을 주의 대상으로 삼을 때 집중과 알아차림을 구별해요.","evidence":"FA/OM 분류는 만트라가 특별한 효능을 낸다는 실험 결과가 아니에요.","daily":["mantra",10,"익숙한 단어나 자연 호흡을 사용하고 반복이 부담되면 멈춰요."]},
    {"n":19,"books":["gun","kzWhere"],"paper":"lutz","read":"집중 대상을 선택하고 지나치게 힘을 주지 않는 태도를 읽어요.","evidence":"FA 리뷰는 촛불 응시의 안과적 안전성이나 효과를 입증하지 않아요.","daily":["breath",10,"촛불은 생략해요. 시선을 편하게 두고 주변 접촉과 자연 숨을 느껴요."]},
    {"n":20,"books":["gun","wpBook"],"paper":"holzel","read":"졸림, 산만함, 의심 같은 경험을 알아차리는 태도.","evidence":"주의·정서 조절은 제안된 작동 기전이에요. 산만함 자체를 병리적으로 판정하지 않아요.","daily":["count",10,"하나씩 세다가 놓치면 다시 돌아오고, 졸리면 눈을 떠요."]},
    {"n":21,"books":["tnhBre","gun4"],"paper":"lutz","read":"아나파나사티의 몸과 숨에 관한 전통적 주제를 읽고 자연 호흡의 관찰을 선택해요.","evidence":"FA/OM 리뷰는 전통 경전의 단계나 깨달음에 대한 실증 검증이 아니에요.","daily":["breath",15,"숨 길이를 만들지 않고 자연스럽게 짧고 긴 숨이 있음을 알아차려요."]},
    {"n":22,"books":["tnhBre","kzWhere"],"paper":"holzel","read":"숨과 느낌을 함께 알아차리되 기쁨이 반드시 생겨야 한다는 기대를 놓아요.","evidence":"정서 조절과 신체 감각이라는 제안된 기전을 읽고 특별한 긍정 감정을 강요하지 않아요.","daily":["breath",10,"편안함이 없어도 괜찮아요. 일어난 경험을 고치려 하지 않아요."]},
    {"n":23,"books":["kzWhere","gun"],"paper":"pars","read":"오래 앉는 것보다 지속 가능한 방식으로 수련하는 태도를 읽어요.","evidence":"연습량의 상관은 최적 시간을 정해 주지 않아요. 30분 목표는 선택이고 짧은 연습도 수련이에요.","daily":["free",15,"15분의 짧은 앉기나 걷기를 선택해요."]},
    {"n":24,"books":["kzFull","tnhMir"],"paper":"far","read":"기본 수련을 일상 속에서 이어 가는 법과 불편한 경험의 가능성을 함께 읽어요.","evidence":"명상 이상 경험의 빈도는 연구 설계마다 달랐어요. 혼자 긴 수행을 꼭 할 필요는 없어요.","daily":["walk",15,"반나절 대신 걷기나 자연 호흡 15분으로 정리해도 돼요."]},
    {"n":25,"books":["gun4","kzFull"],"paper":"holzel","read":"네 가지 알아차림 가운데 몸, 자세와 접촉 감각에 대한 읽기.","evidence":"몸 알아차림은 제안된 기전 하나예요. 몸에 집중할수록 모두가 편해지는 것은 아니에요.","daily":["body",10,"몸의 한 곳 또는 외부 접촉 감각을 고르고 불편하면 눈을 떠요."]},
    {"n":26,"books":["gun4","tnhBre"],"paper":"holzel","read":"즐거움, 불쾌함, 중립적 느낌을 판단과 행동에서 분리하는 전통적 관점.","evidence":"정서 조절의 개념적 기전을 읽되 느낌이 행동을 단독으로 결정한다는 뜻은 아니에요.","daily":["feel",10,"감각의 느낌만 살펴보고 설명이나 평가를 만들지 않아도 돼요."]},
    {"n":27,"books":["gun4","wpBook"],"paper":"lieb","read":"일어나는 경험에 짧게 이름을 붙이고 그것이 경험 자체와 같지 않다고 보는 관점.","evidence":"감정에 이름 붙이기 실험은 신경 반응을 다룬 과제이며 명상 전체의 효과 검증은 아니에요.","daily":["note",10,"소리, 생각, 감각을 한 단어로만 부르고 다시 주변 감각으로 돌아와요."]},
    {"n":28,"books":["wpBook","kzWhere"],"paper":"kuy","read":"생각이 사실 자체가 아닐 수 있음을 알아차리는 MBCT 계열의 관점.","evidence":"재발성 우울증에 대한 구조화된 MBCT 연구예요. 모든 생각 변화나 개인별 결과로 확대하지 않아요.","daily":["think",10,"생각의 내용과 그것을 알아차린 순간을 분리해 봐요."]},
    {"n":29,"books":["neffBook","kzFull"],"paper":"far","read":"불편한 감정을 밀어내지 않되 감당할 수 있는 범위에서 자신을 돌보는 태도.","evidence":"Farias 등의 이상 경험 리뷰를 읽고 감정을 깊이 불러내는 연습이 필수 아님을 기억해요.","daily":["self",10,"힘든 기억을 일부러 떠올리지 말고 중립적인 상황에서 친절한 태도를 연습해요."]},
    {"n":30,"books":["gun4","tnhBre"],"paper":"lind","read":"소리와 몸 감각이 달라지고 지나가는 일상적 현상, 불변의 결론을 내리지 않는 관찰.","evidence":"Lindahl 등의 선택 표집 질적 연구는 어려운 경험의 유형을 보여 주지만 발생률을 추정할 수 없어요.","daily":["sound",10,"소리의 시작과 끝만 관찰해요. 낯설거나 불안하면 멈추고 주변을 봐요."]},
    {"n":31,"books":["kzWhere","gun4"],"paper":"lutz","read":"하나에 고정된 주의와 열린 알아차림을 필요에 따라 구분하기.","evidence":"FA/OM 연구 틀은 수행 간 차이를 설명하며 특정 고급 단계가 더 효과적이라는 뜻은 아니에요.","daily":["open",10,"불편하면 눈을 뜨고 소리나 의자 감촉 한 곳으로 돌아와요."]},
    {"n":32,"books":["kzFull","tnhMir"],"paper":"far","read":"지속할 수 있는 일상 수련과 긴 집중 수행은 구분하고 안전을 읽어요.","evidence":"이상 경험 리뷰에서 한계와 다양한 경험을 함께 살피는 정리 주예요.","daily":["walk",15,"혼자 반나절 수행 대신 짧은 걷기나 안정적인 닻을 골라요."]},
    {"n":33,"books":["salz","neffBook"],"paper":"kirby","read":"자애의 대상에 자신도 포함시키는 연습, 특정 감정을 억지로 만들어 내지 않는 태도.","evidence":"연민 기반 중재에 관한 종합 결과는 다양한 프로그램 평균이며 자애 한 세션과 같지 않아요.","daily":["kind",10,"내게 작은 친절을 보내되 어색하면 중립적인 사람부터 시작해요."]},
    {"n":34,"books":["salz","tnhMir"],"paper":"fred","read":"사람을 차례로 넓혀 보는 자애의 전통적 틀과 일상에서의 선의.","evidence":"Fredrickson 등의 자애 훈련 연구는 집단 차이를 보고했지만 누구에게나 긍정감이 생긴다는 뜻은 아니에요.","daily":["kind",15,"친근한 사람, 중립적인 사람까지만. 갈등 상대는 선택이에요."]},
    {"n":35,"books":["neffBook","salz"],"paper":"neff","read":"자기 비난을 알아차리고 힘든 순간에 지지적인 태도를 선택하는 연습.","evidence":"MSC 전체 8주 과정의 예비 연구·RCT로 단독 앱 연습의 치료 효과를 입증한 것은 아니에요.","daily":["self",10,"자신에게 친절한 한 문장을 직접 만들어 보세요."]},
    {"n":36,"books":["salz","neffBook"],"paper":"kirby","read":"연민은 고통을 똑같이 떠안는 것과 다르며 자기 돌봄과 경계를 포함한다는 관점.","evidence":"다양한 연민 중재를 종합한 연구예요. 모든 사람의 괴로움을 직접 느껴야 한다는 처방은 아니에요.","daily":["comp",10,"가벼운 상황의 사람에게 도움이 되기를 바라고, 버거우면 자신으로 돌아와요."]},
    {"n":37,"books":["salz","tnhMir"],"paper":"emm","read":"타인의 기쁨과 이미 있는 감사의 순간을 알아차리는 태도.","evidence":"감사 기록 실험은 감사의 일부 결과를 다루며 무디타 전통의 직접 검증은 아니에요.","daily":["joy",10,"작은 기쁜 일 하나를 떠올리고 좋다고 느낄 필요는 없어요."]},
    {"n":38,"books":["salz","gun4"],"paper":"desb","read":"평정은 무관심이나 감정 억압이 아니라 호의와 경계를 함께 유지하는 마음.","evidence":"평정을 연구의 측정 개념으로 제안한 논문이에요. 특정 감정을 없애는 처방은 아니에요.","daily":["equa",10,"좋고 싫음 모두를 알아차리고 쉬고 싶으면 멈춰요."]},
    {"n":39,"books":["neffBook","salz"],"paper":"kirby","read":"부정적 생각을 억누르기보다 다른 태도를 선택할 수 있다는 관점.","evidence":"연민 중재 메타분석은 강한 통렌 실습의 독립 효과나 적합성을 보장하지 않아요.","daily":["kind",10,"통렌은 생략하고 친절·경계를 함께 연습해요."]},
    {"n":40,"books":["tnhMir","salz"],"paper":"galante","read":"일상 대화에서 경청, 친절, 이해와 경계를 함께 가져가는 연습.","evidence":"비임상 프로그램의 평균 효과를 대화 개선의 직접 근거로 확대하지 않아요.","daily":["kind",15,"앉기 10–15분 후 대화 하나에서 상대 말의 속도를 관찰해요."]},
    {"n":41,"books":["gun4","kzWhere"],"paper":"dahl","read":"주의, 경험, 관점의 차이를 구분하고 자신에 관한 철학적 결론을 성급히 내리지 않기.","evidence":"Dahl 등의 인지기전 분류는 개념적인 틀이에요. 자기감 해체를 목표로 삼을 이유가 없어요.","daily":["breath",10,"호흡과 주변을 동시에 가볍게 느껴요. 낯설면 바로 일상 활동으로 돌아와요."]},
    {"n":42,"books":["tnhMir","kzFull"],"paper":"holzel","read":"움직이면서 몸의 감각과 주의를 연결하는 마음챙김의 일상 적용.","evidence":"신체 알아차림은 제안 기전이며 특정 요가 자세를 권하는 안전 기준은 아니에요.","daily":["walk",15,"편한 걷기나 익숙하고 무리 없는 움직임을 알아차려요."]},
    {"n":43,"books":["kzWhere","gun"],"paper":"pars","read":"수련을 결과 점수가 아니라 반복해서 돌아오는 생활의 방식으로 읽어요.","evidence":"연습량과 결과의 상관을 개인 기록의 원인 규명으로 오해하지 않아요.","daily":["free",15,"편한 한 가지를 하고 느낌, 방해, 다음 선택을 한 줄 기록해요."]},
    {"n":44,"books":["kzFull","neffBook"],"paper":"far","read":"불편함을 관찰하는 것과 통증을 견디거나 강요하는 것을 구분해요.","evidence":"이상 경험 종합과 안전 안내를 읽고 불편을 참는 것이 목표가 아님을 확인해요.","daily":["body",10,"통증·저림·불안은 참지 말고 자세를 바꾸거나 끝내요."]},
    {"n":45,"books":["tnhMir","wpBook"],"paper":"galante","read":"하루에 있는 짧은 틈, 식사와 이동, 일과 사이에 마음챙김을 가져오기.","evidence":"비임상 프로그램 효과는 이질성이 크고 개별 짧은 습관의 효능은 아직 불확실해요.","daily":["space",3,"하루 1–2번 짧게 멈춰도 충분해요. 여유 있으면 10분 앉아요."]},
    {"n":46,"books":["kzWhere","tnhMir"],"paper":"holzel","read":"성과를 만들기 위해 애쓰기보다 관찰의 태도를 일상에 남기는 관점.","evidence":"자기에 관한 관점 변화는 이론적 기전이며 어떤 종교적 깨달음의 검증은 아니에요.","daily":["breath",15,"특정한 기분이나 상태를 만들려고 하지 않아요."]},
    {"n":47,"books":["wpBook","kzWhere"],"paper":"pars","read":"자신에게 맞는 시간대로 지속할 수 있는 생활 수련을 설계해요.","evidence":"자기보고 연습량과 결과의 작은 상관은 일률적 최적 시간이나 인과를 말해 주지 않아요.","daily":["free",15,"다음 주를 위해 5분 최소·10–20분 기본 일과를 정해요."]},
    {"n":48,"books":["tnhMir","kzFull"],"paper":"far","read":"1년의 기록을 다시 보며 더 깊은 수련보다 지속 가능성과 안정적인 생활을 우선해요.","evidence":"이상 경험 리뷰는 위험을 정량 예측하지 못해요. 긴 집중 수련은 경험 있는 지도자와 상의하고 혼자 필수로 하지 않아요.","daily":["walk",15,"익숙한 걷기·앉기 중 하나로 마무리하고 다음 달 연습을 정해요."]}
  ];
  COURSE.readingIntro = "기존 48주 수행 순서는 유지하면서 매주 교재 읽기, 연구 논문 읽기, 짧은 생활 수련을 추가했어요. 원문·판본을 확인할 수 있는 링크와 읽을 주제를 제시하며, 책의 문장을 복제하거나 확인하지 않은 쪽수를 쓰지 않아요. 공식 MBSR·MBCT·MSC 과정이나 지도자 자격교육을 대신하지 않아요.";
  COURSE.library = ["tnhMir", "tnhBre", "kzFull", "kzWhere", "gun", "gun4", "salz", "neffBook", "wpBook"];
  COURSE_READING.forEach((s, i) => { COURSE.weeks[i].study = s; });

  const byId = id => G.find(g => g.id === id);
  // 마무리 단계 시작 시각(초): 끝나기 1분 전, 짧은 세션은 15% 전
  const endAt = dur => dur - Math.min(60, dur * .15);
  const times = (g, dur) => g.steps.map(([f], i) => Math.round(f === END ? endAt(dur) : f * endAt(dur)));
  function stepAt(g, dur, sec) {
    const ts = times(g, dur); let k = -1;
    ts.forEach((t, i) => { if (sec >= t) k = i; });
    return k;
  }
  // 호흡 페이서: 지금 단계와 원 크기(0.55~1)
  function phase(pc, sec) {
    const cyc = pc.ph.reduce((a, p) => a + p[1], 0), t = ((sec % cyc) + cyc) % cyc;
    let acc = 0, from = .55;
    for (let i = 0; i < pc.ph.length; i++) {
      const [k, d, txt] = pc.ph[i], to = k === 'out' ? .55 : (pc.ph[i + 1] && pc.ph[i + 1][0] === 'in2' ? .86 : 1);
      if (t < acc + d) { const u = (t - acc) / d, e = .5 - Math.cos(Math.PI * u) / 2; return { i, k, txt, left: Math.ceil(acc + d - t), scale: from + (to - from) * e, n: Math.floor(sec / cyc) }; }
      acc += d; from = to;
    }
    return { i: 0, k: 'in', txt: pc.ph[0][2], left: pc.ph[0][1], scale: .55, n: 0 };
  }
  /* 음성 안내 문장. 앱과 녹음 도구(tools/voice)가 같은 문장과 같은 열쇠를 써요.
     문장을 고치면 열쇠가 달라져 녹음이 없는 문장이 되므로, tools/voice로 다시 만들어 주세요. */
  const weekIntro = n => { const w = COURSE.weeks[n - 1], g = w && w.goal.replace(/[.。]$/, ''); return w ? `${n}주차, ${w.t}. 이번 주 목표는 ${g}${/기$/.test(g) ? '예요' : ''}.` : ''; };
  const weekAsk = n => { const w = COURSE.weeks[n - 1]; return w && w.q ? '오늘의 돌아보기. ' + w.q : ''; };
  const SAY = { on: '음성 안내를 켰어요.', rate: '숨을 편안히 내쉬어 보세요.', test: '편히 앉아 숨을 느껴 보세요.' };
  const sayAll = () => [...Object.values(SAY), ...G.flatMap(g => g.steps.map(s => s[1])), ...COURSE.weeks.flatMap((w, i) => [weekIntro(i + 1), weekAsk(i + 1)])].filter(Boolean);
  const sayKey = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  return { R, G, END, FAMILIES, SEAT, HOWLONG, SAFE, COURSE, byId, times, stepAt, phase, weekIntro, weekAsk, SAY, sayAll, sayKey };
})();
