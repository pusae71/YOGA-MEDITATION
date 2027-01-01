/* 앱이 읽어 줄 문장을 [열쇠, 원문, 읽는 문장]으로 뽑아요. 읽는 문장은 숫자와 기호를 한글로 풀어 쓴 것이에요. */
const fs = require('fs'), path = require('path');
global.window = {};
eval(fs.readFileSync(path.join(__dirname, '../../meditation.js'), 'utf8'));
eval(fs.readFileSync(path.join(__dirname, '../../pranayama.js'), 'utf8'));
const M = window.MED;
const D = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const sino = n => { n = +n; const t = Math.floor(n / 10), o = n % 10; return (t ? (t > 1 ? D[t] : '') + '십' : '') + (o ? D[o] : ''); };
const NAT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
const FIX = [
  ['5–10걸음쯤', '다섯 걸음에서 열 걸음쯤'], ['27부터 1까지', '이십칠부터 일까지'], ['다시 27부터', '다시 이십칠부터'], ['1m쯤', '일 미터쯤'],
  ['들숨 날숨 1:', '들숨 날숨, 첫 번째,'], ['들숨 날숨 2:', '들숨 날숨, 두 번째,'], ['17주와', '십칠 주차와'], ['2단계 연습', '두 번째 단계 연습'], ['3단계의', '세 번째 단계의'], ['4단계를', '네 번째 단계를'],
  // ‘자애’만 말하면 ‘자해’로 잘못 들릴 수 있어(‘자애로운’도 마찬가지) 뜻을 풀어 읽음
  ['자애와 나의', '사랑과 친절, 그리고 나의'], ['나에게 자애', '나에게 보내는 사랑과 친절'], ['넓혀 가는 자애', '넓혀 가는 사랑과 친절'], ['자애를', '사랑과 친절을'],
  ['다짐(산칼파)을', '다짐, 산칼파를'], ['‘음—’', '음'], ['예: ', '예를 들면, '], ['다시 고요로.', '다시 고요로 옮겨 가기예요.']
];
function spoken(s) {
  FIX.forEach(([a, b]) => { s = s.split(a).join(b); });
  return s.replace(/\s?\([A-Z]\)/g, '')
    .replace(/(\d+)번/g, (_, n) => NAT[n] + ' 번')
    .replace(/(\d+)\s?(주차|주|분|년|단계)/g, (_, n, u) => sino(n) + ' ' + u)
    .replace(/[‘’“”'"]/g, '').replace(/\s?[:·]\s?/g, ', ').replace(/\s?…\s?/g, ', ').replace(/[—–]/g, ', ')
    .replace(/\s+/g, ' ').replace(/ ,/g, ',').replace(/,+/g, ',').trim();
}
const seen = new Map();
[...M.sayAll(), ...window.PRA.sayAll()].forEach(t => { const k = M.sayKey(t); if (seen.has(k) && seen.get(k)[1] !== t) throw new Error('열쇠가 겹쳐요: ' + t); seen.set(k, [k, t, spoken(t)]); });
module.exports = [...seen.values()];
if (require.main === module) process.stdout.write(JSON.stringify(module.exports));
