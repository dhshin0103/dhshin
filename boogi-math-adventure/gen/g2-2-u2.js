// 스쿨 go 문제 생성기 — 초2 2학기 2단원 「곱셈구구」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 02. 곱셈구구」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수·사물이 바뀌고, 모든 수는 0~100 안에서만 나와요.
const GEN_2_2_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, rep, mk } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const chunk = (arr, k) => range(0, Math.ceil(arr.length / k) - 1).map(i => arr.slice(i * k, i * k + k));
  // 그림: a개씩 n묶음. 5개까지는 이모지를 그대로, 6개부터는 [🍬 7개] 상자로 보여 줘요
  const pic = (t, a, n) => chunk(Array(n).fill(a <= 5 ? rep(t.e, a) : `[${t.e} ${a}개]`), a <= 3 ? 5 : 3).map(r => r.join('   ')).join('\n');
  const TH = {
    2: [{ n: '야구공', e: '⚾', g: '묶음' }, { n: '테니스공', e: '🎾', g: '묶음' }, { n: '구슬', e: '🔵', g: '묶음' }, { n: '도토리', e: '🌰', g: '묶음' }],
    3: [{ n: '풍선', e: '🎈', g: '묶음' }, { n: '딸기', e: '🍓', g: '접시' }, { n: '사탕', e: '🍬', g: '봉지' }, { n: '버섯', e: '🍄', g: '묶음' }],
    5: [{ n: '귤', e: '🍊', g: '접시' }, { n: '사과', e: '🍎', g: '접시' }, { n: '쿠키', e: '🍪', g: '접시' }, { n: '딸기', e: '🍓', g: '접시' }],
    6: [{ n: '쿠키', e: '🍪', g: '상자' }, { n: '달걀', e: '🥚', g: '상자' }, { n: '도넛', e: '🍩', g: '상자' }],
    7: [{ n: '사탕', e: '🍬', g: '봉지' }, { n: '초콜릿', e: '🍫', g: '상자' }, { n: '구슬', e: '🔵', g: '주머니' }],
    9: [{ n: '구슬', e: '🔵', g: '상자' }, { n: '초콜릿', e: '🍫', g: '상자' }, { n: '사탕', e: '🍬', g: '상자' }]
  };
  const say = (t, a, n) => `${J(t.n, '이', '가')} ${a}개씩 ${n}${t.g}이므로 ${a} × ${n} = ${a * n}(개)예요.`;
  // 같은 단의 가까운 곱 (오답 후보)
  const mults = (a, n) => [...shuffle([n - 1, n + 1]), ...shuffle([n - 2, n + 2]), ...shuffle([n - 3, n + 3])].filter(m => m >= 1 && m <= 9).map(m => a * m);

  // 1·4·6·8·14·15: 그림을 보고 a × □ = □
  const picEq = (a, mode) => () => { const n = R(2, 9), P = a * n, t = pick(TH[a]), f = (x, y) => `${x}, ${y}`;
    const ws = mode === 'n' ? [...shuffle([n - 1, n + 1]), ...shuffle([n - 2, n + 2]), n + 3, n - 3].filter(m => m >= 1).map(m => f(m, P))
      : mode === 'p' ? shuffle([P - 1, P + 1, P - 2, P + 2]).map(v => f(n, v))
      : shuffle([f(n - 1, P), f(n + 1, P), f(n, P - a), f(n, P + a), f(n - 1, P - a), f(n + 1, P + a)]);
    return mk(`${pic(t, a, n)}\n그림을 보고, ${a} × □ = □ 의 □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(n, P), ws, say(t, a, n)); };
  // 2·3·7·10·13·17: a × n = □
  const plain = (a, mode, star) => () => { const n = R(2, 9), P = a * n;
    const ws = mode === 'near' ? shuffle([P - 1, P + 1, P - 2, P + 2]) : mults(a, n);
    return mk(`${star ? `${pic({ e: '⭐' }, a, n)}\n` : ''}${a} × ${n} = □\n□ 안에 알맞은 수는 어느 것일까요?`, P, ws, star ? `별이 ${a}개씩 ${n}묶음이므로 ${a} × ${n} = ${P}(개)예요.` : `${a}단 곱셈구구를 외워 보면 ${a} × ${n} = ${Y(P)}.`); };
  // 5·9·12: 곱셈 두 개
  const pairQ = (a, b, style, mode) => () => { const [p, q0] = sample(range(2, 9), 2), q = a === b ? q0 : R(2, 9), x = a * p, y = b * q;
    const f = style === 'list' ? (u, v) => `${u}, ${v}` : (u, v) => `(1) ${u} (2) ${v}`;
    const ws = mode === 'near' ? shuffle([[x, y - 1], [x, y + 1], [x, y - 2], [x, y + 2]])
      : shuffle([[x - a, y], [x + a, y], [x, y - b], [x, y + b], [x + a, y + b], [x - a, y - b]]).filter(([u, v]) => u <= a * 9 && v <= b * 9);
    const head = style === 'list' ? `${a} × ${p} = □      ${b} × ${q} = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?` : `(1) ${a} × ${p}      (2) ${b} × ${q}\n곱셈을 바르게 한 것은 어느 것일까요?`;
    return mk(head, f(x, y), ws.map(w => f(...w)), a === b ? `${a}단 곱셈구구를 외워 보면 ${a} × ${p} = ${x}, ${a} × ${q} = ${Y(y)}.` : `${a} × ${p} = ${x}, ${b} × ${q} = ${Y(y)}.`); };
  // 22·23: □ × n = n
  const one = (lo, hi, both) => () => { const n = R(lo, hi), front = !both || Math.random() < 0.5;
    return mk(`${front ? `□ × ${n}` : `${n} × □`} = ${n}\n□ 안에 알맞은 수는 어느 것일까요?`, 1, shuffle(uniq([0, n, 2, 3, 4, 5]).filter(v => v !== 1)), front ? `1 × (어떤 수) = (어떤 수)예요. → 1 × ${n} = ${n}` : `(어떤 수) × 1 = (어떤 수)예요. → ${n} × 1 = ${n}`); };
  // 26·27: 두 수를 바꾸어 곱하기
  const swapQ = (lo, hi) => () => { const a = R(lo, hi), b = R(a + 1, 9);
    return mk(`${Array(a).fill(rep('★', b)).join('\n')}\n${a} × ${b} = □ × ${a}\n□ 안에 알맞은 수는 어느 것일까요?`, b, [a, ...shuffle([b - 1, b + 1, b - 2, b + 2])].filter(v => v >= 1), `두 수를 바꾸어 곱해도 곱은 같아요. ${a} × ${b} = ${b} × ${a}`); };
  // 28·29: 길이
  const lenWrong = (L, n) => uniq([L + n, ...shuffle([L * (n - 1), L * (n + 1), L * 10 + n, (L + 1) * n, (L - 1) * n])]).filter(v => v > 0 && v <= 100).map(v => `${v} cm`);

  const T = {
    1: picEq(2, 'mix'), 2: plain(2, 'mult', true), 3: plain(2, 'near', true),
    4: picEq(5, 'mix'), 5: pairQ(5, 5, 'list', 'mult'),
    6: picEq(3, 'mix'), 7: plain(3, 'mult'),
    8: picEq(6, 'mix'), 9: pairQ(6, 6, 'num', 'mult'),
    10: plain(4, 'mult'),
    11: () => { const s = R(1, 6), v = range(s, s + 3).map(k => 4 * k), f = a => a.join(', ');
      return mk(`4 × ${s} = □      4 × ${s + 1} = □\n4 × ${s + 2} = □      4 × ${s + 3} = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(v), shuffle([[v[0], v[1], v[2], v[3] + 2], [v[0], v[1], v[2], v[3] - 2], [v[0], v[1], v[2] - 2, v[3] - 2], [s, v[1], v[2], v[3]], [v[0], v[1] - 2, v[2] - 2, v[3] - 4]]).map(f), `4단 곱셈구구를 외워 보면 ${range(s, s + 3).map(k => `4 × ${k} = ${4 * k}`).join(', ')}${J(v[3], '이에요', '예요').replace(/^\d+/, '')}. 곱이 4씩 커져요.`); },
    12: pairQ(4, 8, 'num', 'near'), 13: plain(8, 'mult'),
    14: picEq(7, 'n'), 15: picEq(7, 'p'),
    16: () => { const n = R(2, 9), P = 9 * n, t = pick(TH[9]), f = (a, b, c) => `${a}, ${b}, ${c}`;
      return mk(`${pic(t, 9, n)}\n그림을 보고, □ × □ = □ 의 □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(9, n, P), shuffle([f(9, n - 1, P - 9), f(8, n, 8 * n), f(9, n, P - 2), f(9, n, P + 2), ...(n > 2 ? [f(9, n - 2, P - 18)] : []), f(9, n - 1, P)]), say(t, 9, n)); },
    17: plain(9, 'mult'),
    18: () => { const n = R(2, 9), t = pick([{ n: '수박', e: '🍉' }, { n: '사과', e: '🍎' }, { n: '귤', e: '🍊' }, { n: '참외', e: '🍈' }, { n: '복숭아', e: '🍑' }]);
      return mk(`${rep(t.e, n)}\n${t.n}의 수를 세려고 해요.\n1 × □ = □(개) 의 □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${n}, ${n}`, shuffle([n - 1, n + 1, n - 2, n + 2, n + 3, n - 3].filter(k => k >= 1 && k <= 9)).map(k => `${k}, ${k}`), `${J(t.n, '을', '를')} 1개씩 묶어 보면 ${n}묶음이 돼요. → 1 × ${n} = ${n}`); },
    19: () => { const [a, b] = sample(range(2, 9), 2), f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`곱셈을 하여 빈칸을 채우려고 해요.\n가로(→): 1 × ${a} = ㉠\n세로(↓): 1 × ${b} = ㉡\n㉠과 ㉡에 들어갈 수끼리 바르게 짝 지은 것은 어느 것일까요?`, f(a, b), shuffle([f(b, a), f(a + 1, b + 1), f(1, 1), f(a, b + 1), f(a + 1, b), f(a, 1), f(1, b)]), `㉠에 들어갈 수는 1 × ${a} = ${a}이고, ㉡에 들어갈 수는 1 × ${b} = ${Y(b)}.`); },
    20: () => { const n = R(2, 9), front = Math.random() < 0.5;
      return mk(`${front ? `□ × ${n}` : `${n} × □`} = 0\n□ 안에 알맞은 수는 어느 것일까요?`, 0, [1, ...shuffle(uniq([n, 2, 3, 4]))], front ? `0 × (어떤 수) = 0이에요. → 0 × ${n} = 0` : `(어떤 수) × 0 = 0이에요. → ${n} × 0 = 0`); },
    21: () => { const a = R(2, 9), b = R(2, 9), f1 = Math.random() < 0.5, f2 = Math.random() < 0.5, f = (x, y) => `(1) ${x} (2) ${y}`;
      return mk(`(1) ${f1 ? `□ × ${a}` : `${a} × □`} = ${a}      (2) ${f2 ? `${b} × □` : `□ × ${b}`} = 0\n□ 안에 알맞은 수끼리 짝 지은 것은 어느 것일까요?`, f(1, 0), shuffle([f(1, 1), f(0, 0), f(0, 1), f(a, 0), f(1, b)]), `(1) 1과 어떤 수의 곱은 항상 어떤 수예요. → ${f1 ? `1 × ${a}` : `${a} × 1`} = ${a}  (2) 0과 어떤 수의 곱은 항상 0이에요. → ${f2 ? `${b} × 0` : `0 × ${b}`} = 0`); },
    22: one(6, 9, false), 23: one(2, 5, true),
    24: () => { const s = R(2, 6), d = range(s, s + 3), diag = d.map(k => k * k).join(', '), [k1, k2] = sample(d, 2), [x, y] = sample(d, 2), ev = d.find(k => k % 2 === 0);
      const line = `점선(${diag}${J(d[3] * d[3], '을', '를').replace(/^\d+/, '')} 지나는 선)`, od = pick(d.filter(k => k % 2 === 1)), kw = k1 + pick([1, -1]);
      const [bad, why, tag] = pick([
        [`${k1}단 곱셈구구는 곱이 ${kw}씩 커져요.`, `${k1}단 곱셈구구는 곱이 ${k1}씩 커져요.`, 'step'],
        [`${line}을 따라 접었을 때 만나는 수는 서로 달라요.`, `점선을 따라 접었을 때 만나는 수는 ${x} × ${J(y, '과', '와')} ${y} × ${x}처럼 두 수를 바꾸어 곱한 것이라서 서로 같아요.`, 'fold'],
        [`${od}단 곱셈구구의 곱은 모두 홀수예요.`, `${od} × ${ev} = ${od * ev}처럼 ${od}단 곱셈구구에는 짝수인 곱도 있어요.`, 'odd']]);
      const good = shuffle([`${k2}단 곱셈구구는 곱이 ${k2}씩 커져요.`, ...(tag !== 'fold' ? [`${line}을 따라 접었을 때 만나는 수는 서로 같아요.`] : []), `${ev}단 곱셈구구의 곱은 모두 짝수예요.`, `${x} × ${J(y, '과', '와')} ${y} × ${x}의 곱은 같아요.`, ...(d.includes(5) ? ['5단 곱셈구구의 곱은 일의 자리 숫자가 5 또는 0이에요.'] : [])]);
      return mk(`× | ${d.join('  ')}\n${d.map(r => `${r} | ${d.map(c => r * c).join('  ')}`).join('\n')}\n(점선: 왼쪽 위에서 오른쪽 아래로 ${diag}${J(d[3] * d[3], '을', '를').replace(/^\d+/, '')} 지나는 선)\n곱셈표를 보고 설명한 것 중 틀린 것은 어느 것일까요?`, bad, good, why); },
    25: () => { const r0 = R(2, 7), rows = range(r0, r0 + 2), m = pick(rows);
      return mk(`× | ${range(1, 7).join('  ')}\n${rows.map(r => `${r} | ${range(1, 7).map(c => r * c).join('  ')}${r === m ? '  ◀' : ''}`).join('\n')}\n곱셈표에서 ◀ 표시한 줄의 수들은 어떤 규칙이 있는지 바르게 설명한 것은 어느 것일까요?`, `${m}씩 커져요.`, shuffle([m - 1, m + 1, m - 2, m + 2, m + 3].filter(v => v >= 1)).map(v => `${v}씩 커져요.`), `${m}단 곱셈구구라서 ${m}씩 커지는 규칙이 있어요.`); },
    26: swapQ(4, 6), 27: swapQ(2, 3),
    28: () => { const L = R(3, 9), n = R(2, 9), P = L * n, t = pick(['지우개', '클립', '블록', '나무 막대', '과자']);
      return mk(`${t} 한 개의 길이가 ${L} cm예요. ${t} ${n}개를 겹치지 않게 한 줄로 이어 놓은 길이는 몇 cm일까요?`, `${P} cm`, lenWrong(L, n), `${L} × ${n} = ${P}이므로 ${t} ${n}개의 길이는 ${P} cm예요.`); },
    29: () => { const L = R(2, 9), n = R(3, 7), P = L * n, [t, u] = pick([['색 테이프', '장'], ['리본', '개'], ['종이띠', '장']]);
      return mk(`${Array(n).fill(`[${L} cm]`).join('')}\n길이가 ${L} cm인 ${t} ${n}${J(u, '을', '를')} 겹치지 않게 이어 붙였어요. 전체 길이는 몇 cm일까요?`, `${P} cm`, lenWrong(L, n), `${L} cm씩 ${n}${u}이므로 ${L} × ${n} = ${P}(cm)예요.`); },
    30: () => { const FAC = { 12: [[2, 6], [6, 2], [3, 4], [4, 3]], 16: [[2, 8], [8, 2], [4, 4]], 18: [[2, 9], [9, 2], [3, 6], [6, 3]], 24: [[3, 8], [8, 3], [4, 6], [6, 4]], 36: [[4, 9], [9, 4], [6, 6]] };
      const N = +pick(Object.keys(FAC)), c = R(1, FAC[N].length), L = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
      const off = shuffle(range(2, 9).flatMap(a => range(2, 9).map(b => [a, b])).filter(([a, b]) => a * b !== N)).sort((p, q) => Math.abs(p[0] * p[1] - N) - Math.abs(q[0] * q[1] - N)).slice(0, 12);
      const ex = shuffle([...sample(FAC[N], c), ...sample(off, 6 - c)]), hit = L.filter((_, i) => ex[i][0] * ex[i][1] === N);
      return mk(`${chunk(ex.map(([a, b], i) => `${L[i]} ${a} × ${b}`), 2).map(r => r.join('      ')).join('\n')}\n${J(N, '을', '를')} 나타내는 곱셈식은 모두 몇 개일까요?`, `${c}개`, shuffle(range(1, 5).filter(v => v !== c)).map(v => `${v}개`), `${ex.map(([a, b], i) => `${L[i]} ${a} × ${b} = ${a * b}`).join(', ')}. ${J(N, '을', '를')} 나타내는 곱셈식은 ${hit.join(', ')}, 모두 ${c}개예요.`); }
  };
  const Z = '0의 곱 알아보기', O = '1단 곱셈구구와 0의 곱의 활용', G = '곱셈표에서 규칙 찾기', S = '두 수를 바꾸어 곱하기', W = '곱셈구구를 이용한 문제 해결';
  const d = k => `${k}단 곱셈구구 알아보기`;
  const META = { 1: [d(2), 93], 2: [d(2), 95], 3: [d(2), 94], 4: [d(5), 88], 5: [d(5), 90], 6: [d(3), 94], 7: [d(3), 93], 8: [d(6), 88], 9: [d(6), 88], 10: [d(4), 90],
    11: [d(4), 92], 12: [d(8), 89], 13: [d(8), 93], 14: [d(7), 93], 15: [d(7), 91], 16: [d(9), 91], 17: [d(9), 90], 18: [d(1), 91], 19: [d(1), 82], 20: [Z, 93],
    21: [Z, 92], 22: [O, 92], 23: [O, 93], 24: [G, 79], 25: [G, 93], 26: [S, 91], 27: [S, 92], 28: [W, 81], 29: [W, 91], 30: ['여러 가지 곱셈식으로 나타내기', 85] };
  return C.unit({ unit: '곱셈구구', key: '2-2-1', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_2;
