// 스쿨 go 문제 생성기 공통 도구 — 단원 파일(g1-1-u1.js, g1-2.js …)이 함께 써요
// 문제 1개: { id, type, diff: '하'|'중', q, c: [보기 4개], a: 정답 번호(0~3), e: 해설 }
// 난이도: 원본 정답률 80% 이상 = 하, 80% 미만 = 중
const GENCORE = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[R(0, arr.length - 1)];
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const SINO = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
  const COUNT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'];   // 한 개, 두 개 …
  const ORD = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
  const TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
  const native2 = n => TENS[Math.floor(n / 10)] + NATIVE[n % 10];   // 79 → 일흔아홉
  const BAT = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0];   // 숫자를 읽었을 때 받침이 있는지 (영 일 이 삼 사 오 육 칠 팔 구). 10·20…·100도 받침이 있어요
  const hasBat = w => { const s = String(w), ch = s[s.length - 1]; if (/\d/.test(ch)) return !!BAT[+ch]; const c = ch.charCodeAt(0); return c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 > 0 : false; };
  const J = (w, a, b) => `${w}${hasBat(w) ? a : b}`;   // J('사과', '은', '는') → 사과는
  const Y = w => J(w, '이에요', '예요');   // 4예요 / 3이에요
  const NAMES = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '서아', '지호', '태오', '유나', '시우'];
  const THINGS = [{ n: '사과', e: '🍎', u: '개' }, { n: '귤', e: '🍊', u: '개' }, { n: '야구공', e: '⚾', u: '개' }, { n: '자동차', e: '🚗', u: '대' }, { n: '자전거', e: '🚲', u: '대' },
    { n: '당근', e: '🥕', u: '개' }, { n: '도토리', e: '🌰', u: '개' }, { n: '쿠키', e: '🍪', u: '개' }, { n: '풍선', e: '🎈', u: '개' }, { n: '연필', e: '✏️', u: '자루' }, { n: '별', e: '⭐', u: '개' }, { n: '꽃', e: '🌷', u: '송이' }];
  const ANIMALS = [{ n: '고양이', e: '🐱' }, { n: '벌', e: '🐝' }, { n: '참새', e: '🐦' }, { n: '나비', e: '🦋' }, { n: '다람쥐', e: '🐿️' }, { n: '토끼', e: '🐰' }, { n: '거북', e: '🐢' }, { n: '강아지', e: '🐶' }];
  const BEADS = [{ n: '빨간색', e: '🔴' }, { n: '노란색', e: '🟡' }, { n: '파란색', e: '🔵' }, { n: '초록색', e: '🟢' }, { n: '보라색', e: '🟣' }, { n: '검은색', e: '⚫' }, { n: '주황색', e: '🟠' }];
  const rep = (e, n) => n ? Array(n).fill(e).join('') : '(없음)';
  const clamp = v => Math.max(0, Math.min(9, v));
  // 정답 1개 + 오답 후보에서 겹치지 않는 3개를 골라 섞어요
  const mk = (q, ans, wrongs, e) => {
    const A = String(ans), W = [...new Set(wrongs.map(String))].filter(w => w !== A).slice(0, 3);
    if (W.length < 3) throw new Error('오답이 모자라요: ' + q);
    const c = shuffle([A, ...W]);
    return { q, c, a: c.indexOf(A), e };
  };
  const near = (n, lo = 0, hi = 9) => shuffle([n - 1, n + 1, n - 2, n + 2, n + 3, n - 3].filter(v => v >= lo && v <= hi));   // 가까운 수부터 오답 후보
  const REG = {};
  const strip = ({ q, c, a, e }) => ({ q, c, a, e });
  // 단원 만들기. T: 유형 번호 → 만드는 함수, META: 유형 번호 → [유형 이름, 원본 정답률], bands: 게임용 6묶음(앞일수록 쉬움)
  const unit = ({ unit: name, key, max, T, META, bands, allowDecimal }) => {
    const ids = Object.keys(T).map(Number);
    // 드물게 오답 후보가 겹쳐 실패하면 수를 다시 뽑아요 (게임에서 문제가 비지 않도록). strict: 검증할 때는 다시 뽑지 않고 실패를 그대로 알려요
    const make = (id, strict) => { const [type, rate] = META[id]; for (let t = 0; ; t++) { try { return { id, type, diff: rate >= 80 ? '하' : '중', ...T[id]() }; } catch (e) { if (strict || t >= 20) throw e; } } };
    const all = () => ids.map(make);
    // 묶음을 따로 주지 않으면 정답률이 높은(쉬운) 유형부터 6묶음으로 나눠요. 유형이 적으면 같은 유형이 여러 묶음에 들어가요
    const B = bands || (() => { const so = ids.slice().sort((x, y) => META[y][1] - META[x][1]), n = so.length;
      return [0, 1, 2, 3, 4, 5].map(b => { const lo = Math.floor(b * n / 6), hi = Math.max(lo + 1, Math.floor((b + 1) * n / 6)); return so.slice(lo, hi); }); })();
    // 게임용: 6묶음 × 2세트 (세트 = 같은 유형의 문제 2개: 본 문제 + 쌍둥이 문제)
    // prev: 지난번 유형 번호(6×2), keep: 유형을 그대로 둘 자리('묶음-세트', 예: 오답으로 남은 문제). 수는 부를 때마다 새로 뽑아요
    const stages = (prev, keep) => B.map((b, bi) => { const old = (prev && prev[bi]) || [], held = k => !!(keep && keep.has(`${bi}-${k}`) && b.includes(old[k]));
      const got = [null, null]; [0, 1].forEach(k => { if (held(k)) got[k] = old[k]; });
      [0, 1].forEach(k => { if (got[k] === null) { const free = b.filter(v => !got.includes(v)); got[k] = pick(free.length ? free : b); } });
      return got.map(id => { const m = make(id); let t = make(id); for (let i = 0; i < 8 && t.q === m.q && t.c.join() === m.c.join(); i++) t = make(id); return { main: strip(m), twin: strip(t), gen: id }; }); });
    const U = { unit: name, key, max, allowDecimal: !!allowDecimal, ids, make, all, stages, META, bands: B };
    REG[key] = U;   // 단원 파일을 불러오기만 하면 여기에 등록돼요 (게임이 이 목록을 읽어요)
    return U;
  };
  return { R, pick, shuffle, sample, SINO, NATIVE, COUNT, ORD, TENS, native2, hasBat, J, Y, NAMES, THINGS, ANIMALS, BEADS, rep, clamp, mk, near, unit, REG };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = GENCORE;
