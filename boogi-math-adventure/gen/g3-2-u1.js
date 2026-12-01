// 스쿨 go 문제 생성기 — 초3 2학기 1단원 「곱셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-2] 01. 곱셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// (세 자리 수)×(한 자리 수), (두 자리 수)×(두 자리 수) 범위예요. 모든 수는 10000 이하예요.
const GEN_3_2_1 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const FS = ' ';   // 숫자 너비 빈칸 (세로셈 자리 맞춤)
  const padL = (s, w) => FS.repeat(Math.max(0, w - String(s).length)) + s;
  const ex = (x, y) => `${x} × ${y}`;
  const digs = n => String(n).split('').map(Number).reverse();   // 일의 자리부터
  // 올림 횟수 (가장 높은 자리에서 올림하여 자리 수가 늘어나는 것도 1번으로 세요)
  const cc = (a, n) => { let c = 0, k = 0; for (const d of digs(a)) { c = Math.floor((d * n + c) / 10); if (c) k++; } return k; };
  // 올림을 빠뜨리고 자리마다 따로 곱한 틀린 값: 316 × 3 → 938
  const nc = (a, n) => { const d = digs(a); return d.reduce((s, v, i) => s + (i === d.length - 1 ? v * n : (v * n) % 10) * 10 ** i, 0); };
  // 세 자리 수 × 한 자리 수를 올림 횟수별로 모아 둬요
  const L = { 1: [], 2: [], 3: [] };
  for (let a = 101; a <= 999; a++) for (let n = 2; n <= 9; n++) { const k = cc(a, n); if (k) L[k].push([a, n]); }
  const byP = k => { const m = {}; L[k].forEach(([a, n]) => (m[a * n] = m[a * n] || []).push([a, n])); return Object.values(m).filter(g => g.length >= 3); };
  const G3 = { 1: byP(1), 3: byP(3) };
  const numW = (p, lo = 1, hi = 10000) => shuffle([p - 10, p + 10, p - 100, p + 100, p - 1000, p + 1000, p - 20, p + 20]).filter(v => v >= lo && v <= hi);
  // 세로셈 글로 나타내기
  const vert = (top, bot, rows, total, head) => { const w = Math.max(...[top, bot, total, ...rows.map(r => r[0])].map(v => String(v).length)) + 2, line = '─'.repeat(w);
    return [...(head ? [padL(head, w)] : []), padL(top, w), '×' + padL(bot, w - 1), line, ...rows.map(r => padL(r[0], w) + (r[1] || '')), ...(rows.length > 1 || total !== '' ? [line, padL(total, w)] : [])].join('\n'); };

  // 1·2: 올림이 없는 (세 자리 수)×(한 자리 수)
  const noCarry = () => { const n = R(2, 4), m = Math.floor(9 / n), h = R(1, m), t = R(0, m), o = R(1, m); return [h * 100 + t * 10 + o, n, h, t, o]; };
  // 4·9: 계산 결과가 다른 하나
  const oddOne = k => () => { const g = sample(pick(G3[k]), 3), P = g[0][0] * g[0][1], used = new Set(g.map(v => v.join()));
    const cand = L[k].filter(([a, n]) => a * n !== P && Math.abs(a * n - P) <= 150 && !used.has([a, n].join())), o = pick(cand);
    return mk('다음 중 계산 결과가 다른 하나는 어느 것일까요?', ex(...o), g.map(v => ex(...v)), `${g.map(v => `${ex(...v)} = ${P}`).join(', ')}이고 ${ex(...o)} = ${Y(o[0] * o[1])}. 계산 결과가 다른 하나는 ${ex(...o)}${J(o[1], '이에요', '예요')}.`); };
  // 18·19: (몇)×(몇십몇)
  const oneByTwo = (aLo, aHi, bLo, bHi) => () => { let a, b, c; do { a = R(aLo, aHi); b = R(bLo, bHi); c = R(2, 9); } while (a * c < 10); const n = b * 10 + c, p = a * n, p1 = a * c, p2 = a * b * 10;
    return mk(`${vert(a, n, [['□']], '')}\n□ 안에 알맞은 수는 어느 것일까요?`, p, [a * b * 10 + p1 % 10, p1 + a * b, +`${a * b}${p1}`, p2, ...numW(p)].filter(v => v > 0 && v <= 10000), `${a} × ${c} = ${p1}, ${a} × ${b * 10} = ${p2}이므로 ${a} × ${n} = ${p1} + ${p2} = ${p}${J(p, '이에요', '예요')}.`); };
  // 20·21·23·24·25: (몇십몇)×(몇십몇)에서 둘째 줄이 나타내는 곱
  const pair2 = many => { let x, y; do { x = R(12, 98); y = R(12, 98); } while (x === y || x % 10 === 0 || y % 10 === 0 || y < 20 || (many ? cc(x, y % 10) + cc(x, Math.floor(y / 10)) < 2 || y % 10 < 2 : cc(x, y % 10) + cc(x, Math.floor(y / 10)) !== 1)); return [x, y]; };
  const secondRow = (many, hide) => () => { const [x, y] = pair2(many), c = Math.floor(y / 10), d = y % 10, a = Math.floor(x / 10), b = x % 10, p1 = x * d, p2 = x * c * 10, ok = [x, c * 10];
    const ws = shuffle([[x, d], [x, c], [y, b], [y, a], [y, a * 10], [a * 10, c * 10], [x, 10]]).filter(v => v[0] * v[1] !== p2).map(v => ex(...v));
    const q = hide ? `${vert(x, y, [[p1], ['□']], x * y)}\n□ 안에 들어갈 수는 실제로 어떤 두 수의 곱일까요?` : `${vert(x, y, [[p1], [p2, ' ← ㉠']], x * y)}\n㉠에 알맞은 곱셈식은 어느 것일까요?`;
    return mk(q, ex(...ok), ws, `${hide ? '□ 안에 들어갈 수는' : '㉠은'} ${x}에 ${y}의 십의 자리 수 ${c * 10}을 곱한 값이에요. → ${ex(...ok)} = ${p2}`); };

  const T = {
    1: () => { const [a, n, h, t, o] = noCarry(), p = a * n, f = (x, y, z) => h * 100 * (x ? n : 1) + t * 10 * (y ? n : 1) + o * (z ? n : 1);
      return mk(`백 모형 ${h}개, 십 모형 ${t}개, 일 모형 ${o}개가 한 묶음이에요. 이런 묶음이 ${n}묶음 있어요.\n${a} × ${n} = □\n□ 안에 알맞은 수는 어느 것일까요?`, p, [...shuffle([f(1, 1, 0), f(1, 0, 1), f(0, 1, 1), f(1, 0, 0)]), p + 10, p + 100, p + 1], `${a} × ${n} = ${h * 100} × ${n} + ${t * 10} × ${n} + ${o} × ${n} = ${h * 100 * n} + ${t * 10 * n} + ${o * n} = ${p}`); },
    2: () => { const [a, n] = noCarry(), p = a * n, f = (x, y, z) => `㉠ = ${x}, ㉡ = ${y}, ㉢ = ${z}`;
      return mk(`${Array(n).fill(a).join(' + ')}\n위 덧셈식을 곱셈식 ㉠ × ㉡ = ㉢으로 나타내려고 해요. ㉠, ㉡, ㉢에 알맞은 수로 짝 지어진 것은 어느 것일까요?`, f(a, n, p), [f(a, n + 1, a * (n + 1)), f(a, n, p - 100), f(a, n - 1, a * (n - 1)), f(a, n, a + n), f(a, n + 1, p)], `${J(a, '을', '를')} ${n}번 더했으므로 ${Array(n).fill(a).join(' + ')} = ${a} × ${n} = ${p}${J(p, '이에요', '예요')}.`); },
    3: () => { const n = R(2, 9), as = L[1].filter(v => v[1] === n).map(v => v[0]), i = R(0, as.length - 1), win = as.slice(Math.max(0, i - 6), i + 7), four = sample(win, 4), nm = sample(NAMES, 4), P = four[0] * n, ord = shuffle([0, 1, 2, 3]);
      return mk(`${ord.map(k => `${nm[k]}: ${four[k]} × ${n}`).join('\n')}\n계산 결과가 ${P}인 친구는 누구일까요?`, nm[0], nm.slice(1), `${ord.map(k => `${four[k]} × ${n} = ${four[k] * n}`).join(', ')}이므로 계산 결과가 ${P}인 친구는 ${Y(nm[0])}.`); },
    4: oddOne(1),
    5: () => { let a, n, h, t, o; do { [a, n] = pick(L[1]); [o, t, h] = digs(a); } while (!t || !o || t === o || n > 4); const s = h * 100 + o * 10 + t, p = a * n, f = (x, v) => `${x} × ${n} = ${v}`;
      return mk(`백 모형 ${h}개, 십 모형 ${t}개, 일 모형 ${o}개가 한 묶음이에요. 이런 묶음이 ${n}묶음 있어요.\n수 모형을 보고 알맞은 곱셈식을 고르면 어느 것일까요?`, f(a, p), [f(a, nc(a, n) !== p ? nc(a, n) : p - 100), f(s, s * n), f(s, nc(s, n) !== s * n ? nc(s, n) : s * n + 10), f(a, p + 10)], `수 모형이 나타내는 수는 ${a}이고 ${n}묶음이므로 ${a} × ${n} = ${h * 100 * n} + ${t * 10 * n} + ${o * n} = ${p}${J(p, '이에요', '예요')}.`); },
    6: () => { const [a, n] = pick(L[2]), p = a * n; return mk(`${a} × ${n}의 곱은 얼마일까요?`, p, [nc(a, n), ...numW(p)].filter(v => v > 0), `일의 자리부터 차례로 올림에 주의하여 계산하면 ${a} × ${n} = ${p}${J(p, '이에요', '예요')}.`); },
    7: () => { let a, n, part, v, g, d; do { [a, n] = pick(L[2]); d = digs(a); part = pick([1, 1, 2]); v = d[part] * n; g = pick([Math.floor(v / 10), v % 10]); } while (v < 10 || !g || Math.floor(v / 10) === v % 10);
      const unit = 10 ** part, POS = ['일의 자리', '십의 자리', '백의 자리', '천의 자리'], pos = POS[part + (g === Math.floor(v / 10) && g !== v % 10 ? 1 : 0)];
      return mk(`${vert(a, n, [['□']], '')}\n위 곱셈을 할 때 ${d[part] * unit} × ${n} = ${v * unit}의 ${J(g, '은', '는')} 어느 자리에 써야 할까요?`, pos, POS.filter(x => x !== pos), `${d[part] * unit} × ${n} = ${v * unit}이므로 ${J(g, '은', '는')} ${pos}에 써야 해요. ${a} × ${n} = ${a * n}`); },
    8: () => { let a, n, d; do { [a, n] = pick(L[2]); d = digs(a); } while (d.includes(0) || new Set(d).size < 3); const [o, t, h] = d, mark = pick([1, 1, 2]), rows = [[o * n], [t * 10 * n], [h * 100 * n]]; rows[mark][1] = ' ← ㉠';
      const ok = mark === 1 ? ex(t * 10, n) : ex(h * 100, n), ws = mark === 1 ? [ex(t, n), ex(o, n), ex(t * 10 + o, n), ex(h * 100, n), ex(t * 100, n)] : [ex(h, n), ex(h * 10, n), ex(t * 10, n), ex(a, n), ex(o, n)];
      return mk(`${vert(a, n, rows, a * n)}\n㉠은 실제로 어떤 수의 곱일까요?`, ok, ws, `${a}의 ${mark === 1 ? '십' : '백'}의 자리 숫자 ${J(mark === 1 ? t : h, '은', '는')} ${mark === 1 ? t * 10 : h * 100}을 나타내요. ㉠ ${J(rows[mark][0], '은', '는')} ${ok}${J(n, '을', '를')} 나타내요.`); },
    9: oddOne(3),
    10: () => { const [a, n] = pick(L[3]), [o, t, h] = digs(a), c1 = Math.floor(o * n / 10), v2 = t * n + c1, c2 = Math.floor(v2 / 10), hi = Math.random() < 0.6, c = hi ? c2 : c1, ans = hi ? c2 * 100 : c1 * 10;
      const q = `${vert(a, n, [[a * n]], '', `${c2}${c1}${FS}`)}\n위 곱셈에서 ${hi ? '백' : '십'}의 자리 숫자 ${hi ? h : t} 위에 작게 쓴 숫자 ${J(c, '이', '가')} 실제로 나타내는 수는 어느 것일까요?`;
      return mk(q, ans, [c, hi ? c * 10 : c * 100, c2 * 10 + c1, c * 1000, c2 * 100 + c1 * 10 + (o * n) % 10], hi ? `십의 자리 계산 ${t * 10} × ${n} + ${c1 * 10} = ${v2 * 10}에서 ${J(c2 * 100, '을', '를')} 올림한 것이므로 ${J(c, '은', '는')} ${J(ans, '을', '를')} 나타내요.` : `일의 자리 계산 ${o} × ${n} = ${o * n}에서 ${J(c1 * 10, '을', '를')} 올림한 것이므로 ${J(c, '은', '는')} ${J(ans, '을', '를')} 나타내요.`); },
    11: () => { const ps = []; while (ps.length < 4) { const a = R(2, 9), b = R(2, 9); if ((a > 2 || b > 2) && !ps.some(v => v[0] * v[1] === a * b)) ps.push([a, b]); }
      const f = (v, val) => `${v[0] * 10} × ${v[1] * 10} = ${val}`, bad = v => { const p = v[0] * v[1] * 100; return pick([p / 10, (v[0] + v[1]) * 100, p + 100, p - 100].filter(x => x !== p && x > 0)); };
      return mk('바르게 계산한 것은 어느 것일까요?', f(ps[0], ps[0][0] * ps[0][1] * 100), ps.slice(1).map(v => f(v, bad(v))), `(몇십)×(몇십)은 (몇)×(몇)의 곱 뒤에 0을 2개 붙여요. ${ps[0][0]} × ${ps[0][1]} = ${ps[0][0] * ps[0][1]}이므로 ${f(ps[0], ps[0][0] * ps[0][1] * 100)}이에요.`); },
    12: () => { const a = R(2, 9), b = R(2, 9), p = a * b, P = p * 100, oks = [`100 × ${p}`, `100 × ${a} × ${b}`, `${a} × ${b * 100}`, `${a * 10} × 10 × ${b}`, ...(b % 2 === 0 && a <= 4 ? [ex(a * 20, b * 5)] : [])].filter(s => s !== '100 × 2 × 2');
      const ws = [[ex(a * 10, b), p * 10], [`10 × ${p}`, p * 10], [ex(a, b * 10), p * 10], [`10 × ${a} × ${b}`, p * 10], ...(b > a + 1 || b < a ? [[ex(a * 10 + 10, b * 10 - 10), (a + 1) * (b - 1) * 100]] : [])].filter(v => v[1] > 0 && !/ 0$| 100$/.test(v[0])), ok = pick(oks), w3 = sample(ws, 3);
      return mk(`다음 중 ${a * 10} × ${b * 10}과 곱이 같은 것은 어느 것일까요?`, ok, w3.map(v => v[0]), `${a * 10} × ${b * 10} = ${P}이에요. ${ok} = ${P}이고, ${w3.map(v => `${v[0]} = ${v[1]}`).join(', ')}이에요.`); },
    13: () => { const a = R(2, 9), b = R(2, 9), p = a * b, P = p * 100, same = sample([`${a} × 10 × ${b * 10}`, `${a} × ${b * 100}`, `${a} × ${b} × 100`, `${a * 10} × ${b} × 10`, `100 × ${p}`], 3), dif = pick([`${p} × 10`, ex(a, b * 10), ex(a * 10, b), `10 × ${a} × ${b}`]);
      return mk(`다음 중 ${a * 10} × ${b * 10}과 곱이 다른 하나는 어느 것일까요?`, dif, same, `${a * 10} × ${b * 10} = ${P}이고, ${dif} = ${p * 10}이에요. 나머지는 모두 ${P}이에요.`); },
    14: () => { let x, c; do { x = R(12, 98); c = R(2, 9); } while (x % 10 === 0 || cc(x, c) === 0); const p = x * c * 10;
      return mk(`${x} × ${c * 10} = □\n□ 안에 알맞은 수는 어느 것일까요?`, p, [x * c, nc(x, c) * 10, nc(x, c), ...numW(p)].filter(v => v > 0 && v <= 10000), `${x} × ${c} = ${x * c}이고, ${x} × ${c * 10}은 그 10배이므로 ${p}${J(p, '이에요', '예요')}.`); },
    15: () => { let m, d, q; do { d = R(2, 4); q = R(1, Math.floor(9 / d)); m = R(11, Math.floor(99 / d)); } while (m % 10 === 0 || (m * d) % 10 === 0); let A = [m * d, q * 10], B = [m, q * d * 10]; if (Math.random() < 0.5) [A, B] = [B, A]; const Tv = A[0] * A[1], [x, y] = B, sw = (x % 10) * 10 + Math.floor(x / 10);
      const ws = shuffle([[x + 1, y], [x - 1, y], [x, y + 10], [x, y - 10], [x + 10, y], [x - 10, y], [sw, y]]).filter(v => v[0] >= 11 && v[0] <= 99 && v[1] >= 10 && v[1] <= 90 && v[0] * v[1] !== Tv && v.join() !== A.join()), w3 = ws.slice(0, 3);
      return mk(`${J(ex(...A), '과', '와')} 계산 결과가 같은 것은 어느 것일까요?`, ex(x, y), w3.map(v => ex(...v)), `${ex(...A)} = ${Tv}이고 ${ex(x, y)} = ${Tv}${J(Tv, '이에요', '예요')}. ${w3.map(v => `${ex(...v)} = ${v[0] * v[1]}`).join(', ')}${J(w3[2][0] * w3[2][1], '이에요', '예요')}.`); },
    16: () => { let x; do { x = R(12, 98); } while (x % 10 === 0); const c = R(2, 9), c0 = c * 10, t = Math.floor(x / 10) * 10, b = x % 10, nm = sample(NAMES, 4);
      const good = sample([`${ex(t, c0)}과 ${ex(b, c0)}을 더하면 돼.`, `${J(ex(x, c), '을', '를')} 먼저 계산한 다음 그 값의 10배를 하면 돼.`, `${ex(x, c)}의 곱 뒤에 0을 1개 붙이면 돼.`, `${ex(x, 10)}을 먼저 계산한 다음 그 값에 ${J(c, '을', '를')} 곱하면 돼.`], 3);
      const bad = pick([`${J(ex(t, c), '과', '와')} ${ex(b, c0)}을 더하면 돼.`, `${ex(t, c0)}과 ${J(ex(b, c), '을', '를')} 더하면 돼.`, `${J(ex(x, c), '을', '를')} 먼저 계산한 다음 그 값의 100배를 하면 돼.`, `${ex(x, c)}의 곱 뒤에 0을 2개 붙이면 돼.`]), ord = shuffle([0, 1, 2, 3]), st = [bad, ...good];
      return mk(`${ord.map(k => `${nm[k]}: ${st[k]}`).join('\n')}\n${ex(x, c0)}을 계산하는 과정을 잘못 설명한 친구는 누구일까요?`, nm[0], nm.slice(1), `${x} = ${t} + ${b}이므로 ${ex(x, c0)}은 ${ex(t, c0)}과 ${ex(b, c0)}을 더하거나, ${ex(x, c)}의 10배로 구할 수 있어요. 잘못 설명한 친구는 ${Y(nm[0])}.`); },
    17: () => { const a = R(3, 9), [b, c] = sample(range(2, 9), 2), n = b * 10 + c, ans = a * b * 10;
      return mk(`${vert(a, n, [[a * n]], '')}\n위 곱셈식을 계산할 때 ${J(a, '과', '와')} ${n}의 십의 자리 숫자 ${b}의 곱이 실제로 나타내는 값은 어느 것일까요?`, ans, [a * b, a + b, a * b * 100, a * c, a * c * 10, a * n].filter(v => v !== ans), `${n}에서 ${J(b, '은', '는')} 십의 자리 수이므로 ${b * 10}을 나타내요. 그래서 ${a} × ${b * 10} = ${J(ans, '을', '를')} 나타내요.`); },
    18: oneByTwo(6, 9, 3, 9), 19: oneByTwo(2, 4, 1, 2),
    20: secondRow(false, true), 21: secondRow(false, true),
    22: () => { const ps = []; while (ps.length < 4) { const v = pair2(false); if (v[1] % 10 >= 2 && !ps.some(u => u.join() === v.join())) ps.push(v); }
      const parts = ([x, y]) => [x * (y % 10), x * Math.floor(y / 10) * 10, x * Math.floor(y / 10)], f = (v, p1, p2) => `${ex(...v)} → ${p1} + ${p2} = ${p1 + p2}`, [p1, p2] = parts(ps[0]);
      const bads = shuffle([v => { const [a, , r] = parts(v); return f(v, a, r); }, v => { const [a, b] = parts(v); return f(v, a + 10, b); }, v => { const [a, b] = parts(v); return `${ex(...v)} → ${a} + ${b} = ${a + b + 100}`; }]);
      return mk('(몇십몇)×(몇십몇)을 「일의 자리 수를 곱한 값 + 십의 자리 수를 곱한 값 = 결과」의 차례로 계산했어요. 바르게 계산한 것은 어느 것일까요?', f(ps[0], p1, p2), ps.slice(1).map((v, i) => bads[i](v)), `${ex(ps[0][0], ps[0][1] % 10)} = ${p1}, ${ex(ps[0][0], Math.floor(ps[0][1] / 10) * 10)} = ${p2}이므로 ${ex(...ps[0])} = ${p1} + ${p2} = ${p1 + p2}${J(p1 + p2, '이에요', '예요')}.`); },
    23: secondRow(true, false), 24: secondRow(true, false), 25: secondRow(true, false),
    26: () => { const ones = [1, 2, 3, 4, 6, 7, 8, 9], a = R(1, 8) * 10 + pick(ones), b = R(1, 8) * 10 + pick(ones), fl = v => Math.floor(v / 10) * 10, rd = v => Math.round(v / 10) * 10, f = (x, y) => `${x}, ${y}, ${x * y}`, ra = rd(a), rb = rd(b), oa = ra === fl(a) ? ra + 10 : ra - 10, ob = rb === fl(b) ? rb + 10 : rb - 10;
      return mk(`${J(ex(a, b), '을', '를')} 몇십으로 어림하여 계산하려고 해요.\n「${J(a, '과', '와')} ${J(b, '을', '를')} 가장 가까운 몇십으로 어림하여 계산하면 □ × □ = □예요.」\n□ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`, f(ra, rb), [[oa, rb], [ra, ob], [oa, ob], [ra, rb + 10], [ra + 10, rb]].filter(v => v[0] > 0 && v[1] > 0).map(v => f(...v)), `${J(a, '과', '와')} ${J(b, '을', '를')} 가장 가까운 몇십으로 어림하면 각각 ${J(ra, '과', '와')} ${rb}이므로 ${ex(ra, rb)} = ${ra * rb}, 약 ${ra * rb}${J(ra * rb, '이에요', '예요')}.`); },
    27: () => { const x = R(1, 8) * 10 + R(1, 9), c0 = R(2, 9) * 10, lo = Math.floor(x / 10) * 10, hi = lo + 10, Lo = lo * c0, Hi = hi * c0, e = ex(x, c0);
      const s = (big, wrong) => big ? `${J(x, '은', '는')} ${hi}보다 작고 ${ex(hi, c0)} = ${Hi}이니까 ${e}은 ${Hi}보다 ${wrong ? '커요' : '작아요'}.` : `${J(x, '은', '는')} ${lo}보다 크고 ${ex(lo, c0)} = ${Lo}이니까 ${e}은 ${Lo}보다 ${wrong ? '작아요' : '커요'}.`, wb = Math.random() < 0.5, bad = s(wb, true);
      return mk(`${J(e, '을', '를')} 어림셈을 이용하여 구하려고 해요. 잘못 설명한 것은 어느 것일까요?`, bad, [s(true, false), s(false, false), `${e}은 ${Lo}보다 크고 ${Hi}보다 작아요.`], `${s(wb, false)} 그래서 「${bad}」는 잘못된 설명이에요.`); },
    28: () => { const ones = [1, 2, 3, 7, 8, 9], gen = () => [R(2, 8) * 10 + pick(ones), R(2, 8) * 10 + pick(ones)], fl = v => Math.floor(v / 10) * 10, rd = v => Math.round(v / 10) * 10, nm = sample(NAMES, 4), ps = []; while (ps.length < 4) { const v = gen(); if (!ps.some(u => u.join() === v.join())) ps.push(v); }
      const S = { ap: ([a, b], N) => `${J(ex(a, b), '을', '를')} 어림하여 계산하면 약 ${N}일 것 같아.`, lt: ([a, b], N) => `${ex(a, b)}${J(b, '은', '는').slice(-1)} ${N}보다 작을 것 같아.`, gt: ([a, b], N) => `${ex(a, b)}${J(b, '은', '는').slice(-1)} ${N}보다 클 것 같아.` };
      const tk = pick(['ap', 'lt', 'gt']), [a, b] = ps[0], N = tk === 'ap' ? rd(a) * rd(b) : tk === 'lt' ? (fl(a) + 10) * (fl(b) + 10) : fl(a) * fl(b);
      const fk = shuffle(['ap', 'lt', 'gt']), st = [S[tk](ps[0], N), ...ps.slice(1).map((v, i) => { const [p, q] = v, k = fk[i]; return S[k](v, k === 'ap' ? pick([(rd(p) - 10) * rd(q), rd(p) * (rd(q) + 10)]) : k === 'lt' ? fl(p) * fl(q) : (fl(p) + 10) * (fl(q) + 10)); })], ord = shuffle([0, 1, 2, 3]);
      const why = tk === 'ap' ? `${J(a, '은', '는')} 약 ${rd(a)}, ${J(b, '은', '는')} 약 ${rd(b)}이므로 ${ex(rd(a), rd(b))} = ${N}, 약 ${N}이에요.` : tk === 'lt' ? `${J(a, '은', '는')} ${fl(a) + 10}보다 작고 ${J(b, '은', '는')} ${fl(b) + 10}보다 작으므로 ${ex(a, b)}${J(b, '은', '는').slice(-1)} ${ex(fl(a) + 10, fl(b) + 10)} = ${N}보다 작아요.` : `${J(a, '은', '는')} ${fl(a)}보다 크고 ${J(b, '은', '는')} ${fl(b)}보다 크므로 ${ex(a, b)}${J(b, '은', '는').slice(-1)} ${ex(fl(a), fl(b))} = ${N}보다 커요.`;
      return mk(`${ord.map(k => `${nm[k]}: ${st[k]}`).join('\n')}\n바르게 어림한 친구는 누구일까요?`, nm[0], nm.slice(1), `${why} 바르게 어림한 친구는 ${Y(nm[0])}.`); },
    29: () => { let a, k; do { a = R(112, 299); k = R(3, 4); } while (cc(a, k) < 2 || a % 10 === 0); const p = a * k;
      return mk(`0에서 시작하여 ${a}씩 ${k}번 뛰어 세었어요.\n0${` →(+${a})→ ○`.repeat(k - 1)} →(+${a})→ □\n□에 알맞은 수는 얼마일까요?`, p, [nc(a, k), p - a, p + a, ...numW(p)].filter(v => v > 0 && v <= 10000), `${a}씩 ${k}번 뛰어 세면 ${a} × ${k} = ${p}이므로 □에 알맞은 수는 ${Y(p)}.`); },
    30: () => { let m, d, n; do { d = R(2, 5); m = R(11, Math.floor(99 / d)); n = R(2, 9) * 10; } while (n % d || m % 10 === 0 || (m * d) % 10 === 0 && Math.random() < 0.7); const x = n / d, P = m * n;
      return mk(`${ex(m, n)} = ${ex(m * d, '□')}\n□ 안에 알맞은 수는 어느 것일까요?`, x, shuffle([n, x + 5, x - 5, x + 10, x - 10, n * d, d]).filter(v => v > 0 && v !== x), `${ex(m, n)} = ${P}이므로 ${ex(m * d, '□')} = ${P}${J(P, '이에요', '예요')}. ${ex(m * d, x)} = ${P}이므로 □ = ${Y(x)}.`); }
  };
  const META = { 1: ['올림이 없는 (세 자리 수)×(한 자리 수)', 95], 2: ['올림이 없는 (세 자리 수)×(한 자리 수)', 90], 3: ['올림이 한 번 있는 (세 자리 수)×(한 자리 수)', 90], 4: ['올림이 한 번 있는 (세 자리 수)×(한 자리 수)', 81], 5: ['올림이 한 번 있는 (세 자리 수)×(한 자리 수)', 87],
    6: ['올림이 두 번 있는 (세 자리 수)×(한 자리 수)', 92], 7: ['올림이 두 번 있는 (세 자리 수)×(한 자리 수)', 84], 8: ['올림이 두 번 있는 (세 자리 수)×(한 자리 수)', 85], 9: ['올림이 세 번 있는 (세 자리 수)×(한 자리 수)', 83], 10: ['올림이 세 번 있는 (세 자리 수)×(한 자리 수)', 87],
    11: ['(몇십)×(몇십)', 87], 12: ['(몇십)×(몇십)', 57], 13: ['(몇십)×(몇십)', 74], 14: ['(몇십몇)×(몇십)', 86], 15: ['(몇십몇)×(몇십)', 76], 16: ['(몇십몇)×(몇십)', 80], 17: ['(몇)×(몇십몇)', 75], 18: ['(몇)×(몇십몇)', 87], 19: ['(몇)×(몇십몇)', 91], 20: ['올림이 한 번 있는 (몇십몇)×(몇십몇)', 73],
    21: ['올림이 한 번 있는 (몇십몇)×(몇십몇)', 74], 22: ['올림이 한 번 있는 (몇십몇)×(몇십몇)', 76], 23: ['올림이 여러 번 있는 (몇십몇)×(몇십몇)', 74], 24: ['올림이 여러 번 있는 (몇십몇)×(몇십몇)', 82], 25: ['올림이 여러 번 있는 (몇십몇)×(몇십몇)', 74], 26: ['곱셈의 어림셈하기', 85], 27: ['곱셈의 어림셈하기', 76], 28: ['곱셈의 어림셈하기', 82], 29: ['뛰어 세기', 90], 30: ['모르는 수가 있는 곱셈식', 78] };
  return C.unit({ unit: '곱셈', key: '3-2-0', max: 10000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_2_1;
