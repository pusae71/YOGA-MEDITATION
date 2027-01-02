/* Light on Yoga 항목 001–200.
   필드: 번호|로마자 이름|한글 검색용 음역|구분|별칭 또는 구별 메모(쉼표 구분)
   색인 번호는 Light on Yoga의 항목 번호(1979 Schocken 개정 문고판 기반 공개 색인)이며
   도판 번호·페이지·난이도와 별개입니다. 한글은 검색용 음역입니다. */
const POSE_TABLE = `001|Tadasana|타다사나|아사나|산 자세,사마스티티
002|Vrksasana|브륵샤사나|아사나|나무 자세,브릭샤사나
003|Utthita Trikonasana|웃티타 트리코나사나|아사나|뻗은 삼각 자세
004|Parivrtta Trikonasana|파리브리타 트리코나사나|아사나|회전 삼각 자세
005|Utthita Parsvakonasana|웃티타 파르스바코나사나|아사나|뻗은 측각 자세
006|Parivrtta Parsvakonasana|파리브리타 파르스바코나사나|아사나|회전 측각 자세
007|Virabhadrasana I|비라바드라사나 Ⅰ|아사나|전사 1,전사 1번
008|Virabhadrasana II|비라바드라사나 Ⅱ|아사나|전사 2,전사 2번
009|Virabhadrasana III|비라바드라사나 Ⅲ|아사나|전사 3,전사 3번
010|Ardha Chandrasana|아르다 찬드라사나|아사나|반달 자세
011|Utthita Hasta Padangusthasana|웃티타 하스타 파당구스타사나|아사나|
012|Parsvottanasana|파르스보타나사나|아사나|피라미드 자세
013|Prasarita Padottanasana I|프라사리타 파도타나사나 Ⅰ|아사나|프라사리타 파도타나사나 A,양손 바닥
014|Prasarita Padottanasana II|프라사리타 파도타나사나 Ⅱ|아사나|
015|Parighasana|파리가사나|아사나|빗장 자세
016|Ustrasana|우스트라사나|아사나|낙타 자세
017|Utkatasana|웃카타사나|아사나|의자 자세
018|Padangusthasana|파당구스타사나|아사나|
019|Padahastasana|파다하스타사나|아사나|
020|Uttanasana|웃타나사나|아사나|서서 앞으로 굽히기,우타나사나
021|Urdhva Prasarita Ekapadasana|우르드바 프라사리타 에카파다사나|아사나|스탠딩 스플릿
022|Ardha Baddha Padmottanasana|아르다 밧다 파드모타나사나|아사나|
023|Garudasana|가루다사나|아사나|독수리 자세
024|Vatayanasana|바타야나사나|아사나|
025|Salabhasana|살라바사나|아사나|메뚜기 자세
026|Makarasana|마카라사나|아사나|악어 자세
027|Dhanurasana|다누라사나|아사나|활 자세
028|Parsva Dhanurasana|파르스바 다누라사나|아사나|옆 활 자세
029|Chaturanga Dandasana|차투랑가 단다사나|아사나|네 팔다리 막대 자세,차투랑가
030|Nakrasana|나크라사나|아사나|
031|Bhujangasana I|부장가사나 Ⅰ|아사나|코브라 1
032|Urdhva Mukha Svanasana|우르드바 무카 스바나사나|아사나|업독,위로 향한 개
033|Adho Mukha Svanasana|아도 무카 스바나사나|아사나|다운독,아래로 향한 개,아도 무카 슈바나사나
034|Paripurna Navasana|파리푸르나 나바사나|아사나|완전한 보트 자세,배 자세
035|Dandasana|단다사나|아사나|막대 자세,지팡이 자세
036|Ardha Navasana|아르다 나바사나|아사나|반 보트 자세
037|Gomukhasana|고무카사나|아사나|소머리 자세
038|Lolasana|롤라사나|아사나|
039|Siddhasana|싯다사나|아사나|달인 자세,싣다사나,싣다아사나
040|Virasana|비라사나|아사나|영웅 자세,비라아사나
041|Supta Virasana|숩타 비라사나|아사나|누운 영웅 자세
042|Paryankasana|파리앙카사나|아사나|
043|Bhekasana|베카사나|아사나|개구리 자세
044|Baddha Konasana|밧다 코나사나|아사나|나비 자세,바운드 앵글,받다 코나사나,받다 코나아사나
045|Padmasana|파드마사나|아사나|연꽃 자세,결가부좌,파드마아사나
046|Shanmukhi Mudra|샨무키 무드라|무드라|산무키 무드라,Shanmukhi
047|Parvatasana|파르바타사나|아사나|산 자세 변형,연꽃 좌법에서 양팔 올리기
048|Tolasana|톨라사나|아사나|
049|Simhasana I|심하사나 Ⅰ|아사나|사자 자세 1
050|Simhasana II|심하사나 Ⅱ|아사나|사자 자세 2
051|Matsyasana|마츠야사나|아사나|물고기 자세
052|Kukkutasana|쿡쿠타사나|아사나|수탉 자세
053|Garbha Pindasana|가르바 핀다사나|아사나|
054|Goraksasana|고락샤사나|아사나|
055|Baddha Padmasana|밧다 파드마사나|아사나|묶은 연꽃 자세
056|Yoga Mudrasana|요가 무드라사나|아사나|
057|Supta Vajrasana|숩타 바즈라사나|아사나|
058|Maha Mudra|마하 무드라|무드라|
059|Janu Sirsasana|자누 시르샤사나|아사나|머리를 무릎으로 향하는 자세
060|Parivrtta Janu Sirsasana|파리브리타 자누 시르샤사나|아사나|
061|Ardha Baddha Padma Paschimottanasana|아르다 밧다 파드마 파스치모타나사나|아사나|
062|Trianga Mukhaikapada Paschimottanasana|트리앙가 무카이카파다 파스치모타나사나|아사나|
063|Krounchasana|크라운차사나|아사나|
064|Marichyasana I|마리치아사나 Ⅰ|아사나|
065|Marichyasana II|마리치아사나 Ⅱ|아사나|
066|Upavistha Konasana|우파비스타 코나사나|아사나|앉아 다리 벌리기
067|Paschimottanasana|파스치모타나사나|아사나|앉아 앞으로 굽히기,파스치모타나아사나
068|Parivrtta Paschimottanasana|파리브리타 파스치모타나사나|아사나|
069|Urdhva Mukha Paschimottanasana I|우르드바 무카 파스치모타나사나 Ⅰ|아사나|
070|Ubhaya Padangusthasana|우바야 파당구스타사나|아사나|
071|Urdhva Mukha Paschimottanasana II|우르드바 무카 파스치모타나사나 Ⅱ|아사나|
072|Purvottanasana|푸르보타나사나|아사나|리버스 플랭크
073|Akarna Dhanurasana|아카르나 다누라사나|아사나|
074|Salamba Sirsasana I|살람바 시르샤사나 Ⅰ|아사나|머리서기 1
075|Urdhva Dandasana|우르드바 단다사나|아사나|
076|Salamba Sirsasana II|살람바 시르샤사나 Ⅱ|아사나|머리서기 2
077|Salamba Sirsasana III|살람바 시르샤사나 Ⅲ|아사나|머리서기 3
078|Baddha Hasta Sirsasana|밧다 하스타 시르샤사나|아사나|
079|Mukta Hasta Sirsasana|묵타 하스타 시르샤사나|아사나|
080|Parsva Sirsasana|파르스바 시르샤사나|아사나|
081|Parivrttaikapada Sirsasana|파리브리타이카파다 시르샤사나|아사나|
082|Eka Pada Sirsasana|에카 파다 시르샤사나|아사나|머리서기에서 한 다리 내리기,도판 209
083|Parsvaika Pada Sirsasana|파르스바이카 파다 시르샤사나|아사나|
084|Urdhva Padmasana in Sirsasana|우르드바 파드마사나 인 시르샤사나|아사나|
085|Parsva Urdhva Padmasana in Sirsasana|파르스바 우르드바 파드마사나 인 시르샤사나|아사나|
086|Pindasana in Sirsasana|핀다사나 인 시르샤사나|아사나|
087|Salamba Sarvangasana I|살람바 사르방가사나 Ⅰ|아사나|어깨서기 1
088|Salamba Sarvangasana II|살람바 사르방가사나 Ⅱ|아사나|어깨서기 2
089|Niralamba Sarvangasana I|니랄람바 사르방가사나 Ⅰ|아사나|
090|Niralamba Sarvangasana II|니랄람바 사르방가사나 Ⅱ|아사나|
091|Halasana|할라사나|아사나|쟁기 자세
092|Karnapidasana|카르나피다사나|아사나|귀 압박 자세
093|Supta Konasana|숩타 코나사나|아사나|
094|Parsva Halasana|파르스바 할라사나|아사나|
095|Eka Pada Sarvangasana|에카 파다 사르방가사나|아사나|
096|Parsvaika Pada Sarvangasana|파르스바이카 파다 사르방가사나|아사나|
097|Parsva Sarvangasana|파르스바 사르방가사나|아사나|
098|Setu Bandha Sarvangasana|세투 반다 사르방가사나|아사나|다리 자세,브리지,세투 반다 사르반가사나
099|Eka Pada Setu Bandha Sarvangasana|에카 파다 세투 반다 사르방가사나|아사나|한 다리 브리지
100|Urdhva Padmasana in Sarvangasana|우르드바 파드마사나 인 사르방가사나|아사나|
101|Parsva Urdhva Padmasana in Sarvangasana|파르스바 우르드바 파드마사나 인 사르방가사나|아사나|
102|Uttana Padma Mayurasana|웃타나 파드마 마유라사나|아사나|
103|Pindasana in Sarvangasana|핀다사나 인 사르방가사나|아사나|
104|Parsva Pindasana in Sarvangasana|파르스바 핀다사나 인 사르방가사나|아사나|
105|Jathara Parivartanasana|자타라 파리바르타나사나|아사나|
106|Urdhva Prasarita Padasana|우르드바 프라사리타 파다사나|아사나|
107|Chakrasana|차크라사나|아사나|
108|Supta Padangusthasana|숩타 파당구스타사나|아사나|누워서 엄지발가락 잡기
109|Anantasana|아난타사나|아사나|
110|Uttana Padasana|웃타나 파다사나|아사나|
111|Setu Bandhasana|세투 반다사나|아사나|
112|Bharadvajasana I|바라드바자사나 Ⅰ|아사나|
113|Bharadvajasana II|바라드바자사나 Ⅱ|아사나|
114|Marichyasana III|마리치아사나 Ⅲ|아사나|
115|Marichyasana IV|마리치아사나 Ⅳ|아사나|
116|Ardha Matsyendrasana I|아르다 마첸드라사나 Ⅰ|아사나|
117|Malasana I|말라사나 Ⅰ|아사나|화환 자세 1
118|Malasana II|말라사나 Ⅱ|아사나|화환 자세 2
119|Pasasana|파샤사나|아사나|올가미 자세
120|Ardha Matsyendrasana II|아르다 마첸드라사나 Ⅱ|아사나|
121|Ardha Matsyendrasana III|아르다 마첸드라사나 Ⅲ|아사나|
122|Paripurna Matsyendrasana|파리푸르나 마첸드라사나|아사나|
123|Astavakrasana|아슈타바크라사나|아사나|여덟 각도 자세
124|Eka Hasta Bhujasana|에카 하스타 부자사나|아사나|
125|Dvi Hasta Bhujasana|드비 하스타 부자사나|아사나|
126|Bhujapidasana|부자피다사나|아사나|
127|Mayurasana|마유라사나|아사나|공작 자세
128|Padma Mayurasana|파드마 마유라사나|아사나|
129|Hamsasana|함사사나|아사나|백조 자세
130|Pincha Mayurasana|핀차 마유라사나|아사나|팔뚝서기,공작 깃털 자세
131|Sayanasana|샤야나사나|아사나|
132|Adho Mukha Vrksasana|아도 무카 브륵샤사나|아사나|물구나무서기,핸드스탠드
133|Kurmasana|쿠르마사나|아사나|거북 자세
134|Supta Kurmasana|숩타 쿠르마사나|아사나|잠든 거북 자세
135|Eka Pada Sirsasana|에카 파다 시르샤사나|아사나|앉아서 한 다리를 머리 뒤로 둔 자세,도판 371
136|Skandasana|스칸다사나|아사나|
137|Buddhasana|붓다사나|아사나|
138|Kapilasana|카필라사나|아사나|
139|Bhairavasana|바이라바사나|아사나|
140|Kala Bhairavasana|칼라 바이라바사나|아사나|
141|Chakorasana|차코라사나|아사나|
142|Durvasasana|두르바사사나|아사나|
143|Ruchikasana|루치카사나|아사나|
144|Viranchyasana I|비란치사나 Ⅰ|아사나|
145|Viranchyasana II|비란치사나 Ⅱ|아사나|
146|Yoganidrasana|요가니드라사나|아사나|요가 수면 자세
147|Dvi Pada Sirsasana|드비 파다 시르샤사나|아사나|
148|Tittibhasana|티티바사나|아사나|반딧불이 자세
149|Vasisthasana|바시스타사나|아사나|사이드 플랭크
150|Kasyapasana|카샤파사나|아사나|
151|Visvamitrasana|비슈바미트라사나|아사나|
152|Bakasana|바카사나|아사나|학 자세,크레인
153|Parsva Bakasana|파르스바 바카사나|아사나|옆 학 자세
154|Urdhva Kukkutasana|우르드바 쿡쿠타사나|아사나|
155|Parsva Kukkutasana|파르스바 쿡쿠타사나|아사나|
156|Galavasana|갈라바사나|아사나|
157|Eka Pada Galavasana|에카 파다 갈라바사나|아사나|
158|Dvi Pada Koundinyasana|드비 파다 카운디냐사나|아사나|
159|Eka Pada Koundinyasana I|에카 파다 카운디냐사나 Ⅰ|아사나|
160|Eka Pada Koundinyasana II|에카 파다 카운디냐사나 Ⅱ|아사나|
161|Eka Pada Bakasana I|에카 파다 바카사나 Ⅰ|아사나|
162|Eka Pada Bakasana II|에카 파다 바카사나 Ⅱ|아사나|
163|Yogadandasana|요가단다사나|아사나|
164|Supta Bhekasana|숩타 베카사나|아사나|
165|Mulabandhasana|물라반다사나|아사나|
166|Vamadevasana I|바마데바사나 Ⅰ|아사나|
167|Vamadevasana II|바마데바사나 Ⅱ|아사나|
168|Kandasana|칸다사나|아사나|
169|Hanumanasana|하누만사나|아사나|앞뒤 다리 찢기,하누마나사나
170|Samakonasana|사마코나사나|아사나|옆으로 다리 찢기
171|Supta Trivikramasana|숩타 트리비크라마사나|아사나|
172|Urdhva Dhanurasana I|우르드바 다누라사나 Ⅰ|아사나|휠 자세,위로 향한 활
173|Viparita Chakrasana in Urdhva Dhanurasana|비파리타 차크라사나 인 우르드바 다누라사나|아사나|
174|Eka Pada Urdhva Dhanurasana|에카 파다 우르드바 다누라사나|아사나|한 다리 휠
175|Kapotasana|카포타사나|아사나|비둘기 자세
176|Laghu Vajrasana|라구 바즈라사나|아사나|
177|Dvi Pada Viparita Dandasana|드비 파다 비파리타 단다사나|아사나|
178|Eka Pada Viparita Dandasana I|에카 파다 비파리타 단다사나 Ⅰ|아사나|
179|Eka Pada Viparita Dandasana II|에카 파다 비파리타 단다사나 Ⅱ|아사나|
180|Chakra Bandhasana|차크라 반다사나|아사나|
181|Mandalasana|만달라사나|아사나|
182|Vrschikasana I|브리슈치카사나 Ⅰ|아사나|전갈 자세 1
183|Vrschikasana II|브리슈치카사나 Ⅱ|아사나|전갈 자세 2
184|Eka Pada Rajakapotasana I|에카 파다 라자카포타사나 Ⅰ|아사나|한 다리 왕비둘기 1
185|Valakhilyasana|발라킬야사나|아사나|
186|Eka Pada Rajakapotasana II|에카 파다 라자카포타사나 Ⅱ|아사나|한 다리 왕비둘기 2
187|Eka Pada Rajakapotasana III|에카 파다 라자카포타사나 Ⅲ|아사나|한 다리 왕비둘기 3
188|Eka Pada Rajakapotasana IV|에카 파다 라자카포타사나 Ⅳ|아사나|한 다리 왕비둘기 4
189|Bhujangasana II|부장가사나 Ⅱ|아사나|코브라 2
190|Rajakapotasana|라자카포타사나|아사나|왕비둘기 자세
191|Padangustha Dhanurasana|파당구스타 다누라사나|아사나|
192|Gherandasana I|게란다사나 Ⅰ|아사나|
193|Gherandasana II|게란다사나 Ⅱ|아사나|
194|Kapinjalasana|카핀잘라사나|아사나|
195|Sirsa Padasana|시르샤 파다사나|아사나|
196|Ganda Bherundasana|간다 베룬다사나|아사나|
197|Viparita Salabhasana|비파리타 살라바사나|아사나|
198|Tiriang Mukhottanasana|티리앙 무코타나사나|아사나|
199|Natarajasana|나타라자사나|아사나|춤의 왕 자세,댄서
200|Savasana|샤바사나|아사나|송장 자세,사바사나,이완 자세,Mrtasana`;

/* 같은 이름을 가진 항목, 성격이 다른 항목을 구별하는 부제 */
const POSE_SUB = {
  46: '무드라 · 명상 세션으로 따로 세지 않아요',
  58: '무드라 · 명상 세션으로 따로 세지 않아요',
  82: '머리서기 변형 · 한 다리는 위로, 다른 다리는 앞쪽 바닥으로',
  135: '앉은 자세 · 한 다리를 머리 뒤로 두고 합장',
  200: '이완 자세 · 명상 시간에 더하지 않아요'
};

const POSES = POSE_TABLE.split('\n').map(line => {
  const [no, roman, ko, kind, al] = line.split('|');
  const n = +no;
  return {
    key: 'LOY-' + no, n, no, roman, ko, kind,
    aliases: al ? al.split(',').map(s => s.trim()).filter(Boolean) : [],
    sub: POSE_SUB[n] || ''
  };
});
/* 추가 자세: Light on Yoga의 001–200에 따로 번호가 없는 자세. 번호(201부터)는 앱 안에서만 쓰고 화면에는 ‘추가’로 보여 줌.
   ord는 번호순 목록에서의 자리(1.5면 001 다음). posemeta.js에도 같은 번호로 설명을 넣어 주세요. */
[
  { key: 'ADD-001', n: 201, ord: 1.5, roman: 'Urdhva Hastasana', ko: '우르드바 하스타사나', aliases: ['우르드바하스타사나', '우르드바 하스타아사나', '위로 손 뻗기', '팔 들어 올린 산 자세', 'Urdhva Hasta Tadasana'] },
  { key: 'ADD-004', n: 204, ord: 14.3, roman: 'Prasarita Padottanasana C', ko: '프라사리타 파도타나사나 Ⅲ', sub: '아쉬탕가 C · 등 뒤 깍지', aliases: ['프라사리타 파도타나사나 3', 'Prasarita Padottanasana III', '프라사리타 파도타나사나 C', '프라사리타 파도타나사나 씨', '등 뒤로 깍지', '넓은 다리 전굴'] },
  { key: 'ADD-005', n: 205, ord: 14.6, roman: 'Prasarita Padottanasana D', ko: '프라사리타 파도타나사나 Ⅳ', sub: '아쉬탕가 D · 양쪽 엄지발가락 잡기', aliases: ['프라사리타 파도타나사나 4', 'Prasarita Padottanasana IV', '프라사리타 파도타나사나 D', '프라사리타 파도타나사나 디', '엄지발가락 잡기', '넓은 다리 전굴'] },
  { key: 'ADD-006', n: 206, ord: 42.5, roman: 'Balasana', ko: '발라사나', sub: '양팔을 몸 옆에 두는 변형', aliases: ['아기 자세', '아기자세', '아이 자세', '차일드 포즈', "Child's Pose"] },
  { key: 'ADD-007', n: 207, ord: 38.5, roman: 'Sukhasana', ko: '수카사나', aliases: ['수카아사나', '쉬운 자세', '편한 자세', '편안한 자세', '책상다리', '양반다리', 'Easy Pose'] },
  // 연속 동작: steps는 [자세, 호흡]. 처음과 끝은 번호 없이, 나머지는 그림의 번호(빈야사 순서)와 같음
  { key: 'ADD-002', n: 202, ord: .1, roman: 'Surya Namaskara A', ko: '수리야 나마스카라 A', aliases: ['태양 경배 A', '수르야 나마스카라 A', '수리야 나마스카라 에이', '아쉬탕가', 'Sun Salutation A'],
    steps: [['사마스티티', ''], ['우르드바 하스타사나', '들숨'], ['웃타나사나', '날숨'], ['아르다 웃타나사나', '들숨'], ['차투랑가 단다사나', '날숨'], ['우르드바 무카 스바나사나', '들숨'], ['아도 무카 스바나사나', '날숨 · 5호흡'], ['아르다 웃타나사나', '들숨'], ['웃타나사나', '날숨'], ['우르드바 하스타사나', '들숨'], ['사마스티티', '날숨']] },
  { key: 'ADD-003', n: 203, ord: .2, roman: 'Surya Namaskara B', ko: '수리야 나마스카라 B', aliases: ['태양 경배 B', '수르야 나마스카라 B', '수리야 나마스카라 비', '아쉬탕가', 'Sun Salutation B'],
    steps: [['사마스티티', ''], ['웃카타사나', '들숨'], ['웃타나사나', '날숨'], ['아르다 웃타나사나', '들숨'], ['차투랑가 단다사나', '날숨'], ['우르드바 무카 스바나사나', '들숨'], ['아도 무카 스바나사나', '날숨'], ['비라바드라사나 Ⅰ · 오른발', '들숨'], ['차투랑가 단다사나', '날숨'], ['우르드바 무카 스바나사나', '들숨'], ['아도 무카 스바나사나', '날숨'], ['비라바드라사나 Ⅰ · 왼발', '들숨'], ['차투랑가 단다사나', '날숨'], ['우르드바 무카 스바나사나', '들숨'], ['아도 무카 스바나사나', '날숨 · 5호흡'], ['아르다 웃타나사나', '들숨'], ['웃타나사나', '날숨'], ['웃카타사나', '들숨'], ['사마스티티', '날숨']] }
].forEach(x => POSES.push({ no: String(x.n), kind: '아사나', sub: '', extra: true, ...x }));

/* 자세 그림: asanas/v2/<key>.png (512×512, 글자 없음, 흰 바탕), 이름이 들어간 큰 그림: asanas/v2/card/<key>.png. 키로만 연결해요.
   폰은 받은 그림을 저장해 두고 쓰므로 그림을 바꿀 때는 파일 이름도 새로 지어야 해요. 많이 바꿀 때는 폴더를 v3처럼 새로 만들고 여기 POSE_DIR만 고쳐요(예전 폴더의 그림은 sw.js가 폰에서 지움).
   파일을 못 불러오면 figures.js의 그림이 대신 나와요. */
const POSE_DIR = 'asanas/v2/';
// 한두 장만 바꿀 때: 새 이름(-2)으로 넣고 여기에 적어요
const POSE_NEW = Object.fromEntries('012 018 019 020 021 022 041 063 072 093 106 110 143 144 145 146 164 176'.split(' ').map(n => [`LOY-${n}`, `LOY-${n}-2`]));
const poseFile = p => `${POSE_NEW[p.key] || p.key}.png`;
const poseImg = p => POSE_DIR + poseFile(p);
// 수리야 나마스카라 A·B와 우르드바 하스타사나는 이름이 들어간 그림이 따로 없음
const poseCard = p => /^LOY-/.test(p.key) || ['ADD-004', 'ADD-005', 'ADD-006', 'ADD-007'].includes(p.key) ? `${POSE_DIR}card/${poseFile(p)}` : '';

/* 먼저 검토할 그림: 번호와 확인할 점 */
const POSE_REVIEW = {
  4: '회전 시 바닥에 닿는 손과 앞발의 관계',
  6: '비튼 몸통과 팔꿈치의 위치',
  11: '다리를 옆으로 든 변형과 책의 최종 자세 대조',
  13: '손바닥과 발의 간격',
  14: '등 뒤로 모은 손의 손가락 방향',
  19: '손바닥과 발바닥의 접촉',
  21: '들어 올린 다리의 각도',
  22: '반연꽃 다리와 등 뒤로 뻗는 팔',
  24: '무릎을 바닥에 댄 쪽의 발 위치',
  28: '옆으로 누운 활 자세에서 양손과 양발의 연결',
  30: '점프하는 연속 동작 중 한 장면',
  32: '발등과 허벅지의 지지 상태',
  37: '등 뒤에서 양손이 맞닿는지 확인',
  39: '다른 좌법과 구별되는 발뒤꿈치 위치',
  42: '팔과 머리의 지지점',
  43: '엎드린 상태에서 양손과 발등의 접촉',
  46: '얼굴에 닿는 손가락 배치',
  48: '연꽃을 유지한 채 팔로 지지하는지 확인',
  49: '혀와 발의 위치',
  50: '팔 지지와 상체의 방향',
  52: '허벅지와 종아리 사이로 팔이 나오는 위치',
  53: '다리 사이로 나온 팔과 귀의 위치',
  54: '무릎으로 균형을 잡는 모습과 발의 방향',
  55: '등 뒤에서 엄지발가락을 잡는 손',
  56: '등 뒤로 감은 팔의 위치',
  57: '발을 잡는 손과 팔꿈치 위치',
  58: '상체 기울기와 턱 위치',
  60: '팔을 뻗는 방향과 몸통의 회전',
  61: '반연꽃 발과 손의 연결',
  62: '접은 다리의 위치',
  64: '전굴 각도 및 등 뒤 손잡기',
  65: '반연꽃과 전굴 구분',
  68: '가슴의 회전과 양손 교차',
  71: '발의 방향 및 몸통과의 거리',
  77: '손바닥과 팔꿈치 위치',
  78: '팔꿈치가 바닥을 지지하는 위치',
  79: '팔을 뻗는 방향과 손바닥',
  80: '다른 머리서기와 구분되는 회전',
  81: '다리를 가르며 회전하는 각도',
  82: '내린 다리와 바닥의 접촉',
  83: '옆으로 내린 다리의 방향',
  86: '접힌 다리와 몸통의 거리',
  88: '등 뒤 손깍지',
  94: '척추의 회전과 발의 방향',
  95: '어깨 지지와 내린 다리의 방향',
  96: '옆으로 내린 다리와 머리의 거리',
  97: '골반을 받치는 손과 옆으로 기운 다리',
  98: '등 지지 및 다리 각도',
  99: '등을 받치는 손의 위치',
  101: '골반을 받치는 손과 연꽃 다리의 회전',
  102: '다리 교차와 무릎의 위치',
  103: '연꽃을 유지한 다리와 감싼 팔',
  104: '양 무릎과 귀의 위치',
  105: '시선과 바닥에 닿는 양쪽 어깨',
  107: '구르는 동작 중 한 장면',
  110: '머리 정수리와 팔의 방향',
  111: '정수리와 발, 팔의 위치',
  112: '등 뒤 팔과 손의 연결',
  113: '반연꽃과 등 뒤 손의 위치',
  114: '무릎을 감싸는 팔',
  115: '반연꽃과 팔의 연결',
  116: '다리의 교차와 몸통 회전',
  117: '등 뒤 팔과 바닥 사이의 거리',
  118: '발목을 잡는 손의 위치',
  119: '무릎을 모으고 비트는 방향',
  120: '등 뒤로 감은 팔과 손 위치',
  121: '122번과 다른 손과 발의 연결',
  122: '121번과 다른 손과 발의 연결',
  123: '발목 교차 및 다리를 뻗는 방향',
  124: '한쪽 허벅지를 지지하는 팔',
  128: '연꽃 다리 교차',
  129: '손끝의 방향과 팔 지지점',
  131: '팔꿈치와 턱을 지지하는 손',
  134: '등 뒤 양손과 발목 교차',
  137: '등 뒤로 깍지를 낀 손과 종아리 위치',
  138: '접은 무릎과 발목 위치',
  139: '등과 머리의 지지 위치',
  140: '목 뒤로 넘긴 다리와 아래쪽 팔의 지지',
  141: '목 뒤의 발과 몸통을 지지하는 손',
  142: '선 자세에서 목 뒤로 넘긴 다리',
  143: '목 뒤 발의 노출과 무릎의 방향',
  144: '아래쪽 반연꽃 다리와 등 뒤 양손',
  145: '아래쪽 영웅 자세의 발 위치와 등 뒤 양손',
  146: '양 발목 교차와 팔 위치',
  147: '발목을 머리 뒤로 넘긴 상태에서 손 위치',
  148: '다리 펴는 각도',
  150: '위쪽 다리를 접은 형태와 발을 잡는 손',
  151: '지지하는 팔과 허벅지 위치',
  154: '연꽃 다리와 팔의 접점',
  155: '한쪽 팔에 놓이는 두 다리와 회전',
  156: '155번과 다른 지지 위치',
  158: '두 다리를 뻗는 방향과 회전',
  159: '반대편 팔 위로 넘기는 다리 위치',
  160: '같은 쪽 팔에 올린 다리 위치',
  162: '굽힌 다리와 팔의 접점',
  163: '겨드랑이 방향으로 당긴 발과 회전',
  164: '뒤로 접은 다리와 양손의 접촉',
  165: '발꿈치 방향과 골반의 위치',
  166: '반연꽃과 반대 발 위치',
  167: '두 발바닥의 접촉 및 손 위치',
  168: '발바닥을 모으고 끌어올린 높이',
  171: '다리를 머리 쪽으로 당기는 각도',
  173: '연속 동작의 중간 모습',
  174: '지지하는 다리 각도',
  175: '발을 잡는 손과 팔꿈치 위치',
  176: '무릎을 잡는 양손과 머리 위치',
  177: '다리 각도와 팔꿈치 지지',
  178: '지지하는 발과 머리 사이 거리',
  179: '발목을 잡는 손과 바닥의 접촉',
  180: '발목을 잡는 손과 머리 위치',
  181: '회전 동작 중 한 장면',
  182: '발과 머리의 간격',
  183: '손으로 서는 변형과 발의 위치',
  184: '앞다리와 머리 뒤 손의 위치',
  185: '뒷다리를 펴는 방향과 잡는 위치',
  186: '앞발에 체중을 싣는 지점',
  187: '앞다리를 접는 쪽과 발목 위치',
  188: '뒤로 뻗은 팔과 발의 연결',
  189: '등 뒤로 뻗은 손과 무릎의 거리',
  190: '무릎을 잡는 손과 양발의 위치',
  191: '발목과 엄지발가락 중 잡는 지점',
  192: '비대칭 동작의 양손과 양발 연결',
  193: '반대편 발을 잡는 손 및 몸의 방향',
  194: '위쪽 발과 팔의 연결',
  195: '정수리 지지 및 양발 위치',
  196: '가슴과 턱의 지지 및 양발의 위치',
  197: '다리와 발끝의 높이',
  198: '다리 각도와 발목을 잡는 위치'
};
