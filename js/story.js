// 장면 진행과 문구. DOM·three.js와 무관한 순수 로직.
// open: 우표 그림이 깊어진다 / live: 눈, 안개, 촛불, 썰매 / message: 이름 문구
export const DURATION = 22;   // 문구가 다 뜬 뒤(19초) 3초 동안 읽을 시간을 준다
const PHASES = [['open', 0, 3], ['live', 3, 14], ['message', 14, 22]];
const FALLBACK = '소중한 사람';

export const cleanName = (name) => [...String(name ?? '').trim()].slice(0, 12).join('');
export const messageLines = (name) => [`${cleanName(name) || FALLBACK}에게`, '눈처럼 쌓인 마음을 전해보세요'];
export const messageFor = (name) => messageLines(name).join(' ');

export function phaseAt(t) {
  for (const [phase, a, b] of PHASES) if (t < b) return { phase, p: Math.max(0, (t - a) / (b - a)) };
  return { phase: 'done', p: 1 };
}

export const nameHash = (name) => `#to=${encodeURIComponent(name)}`;
export function readName(hash) {
  const m = /^#to=(.*)$/.exec(hash || '');
  try { return m ? cleanName(decodeURIComponent(m[1])) : ''; } catch { return ''; }   // 깨진 주소는 이름 없음으로
}
