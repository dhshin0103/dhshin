// 스쿨 go 문제 생성기 — 초5 1학기 2단원 「약수와 배수」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-1] 02. 약수와 배수」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수가 바뀌고, 모든 수는 1~1000 안에서만 나와요. 약수·최대공약수·최소공배수는 모두 코드로 계산해요.
const GEN_5_1_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const MAX = 1000;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 2로 / 3으로 / 10으로
  const until = (gen, cond) => { let v; do { v = gen(); } while (!cond(v)); return v; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const lcm = (a, b) => a / gcd(a, b) * b;
  const divs = n => range(1, n).filter(d => n % d === 0);
  const pf = n => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };   // 12 → [2, 2, 3]
  const X = a => a.join(' × ');
  const ok = v => v >= 1 && v <= MAX;
  const gw = (a, b) => `${J(a, '과', '와')} ${b}`;   // 16과 28
  const dots = a => `${a.join(', ')}, …${C.hasBat(a[a.length - 1]) ? '이에요' : '예요'}`;   // 30, 60, 90, …이에요
  const CIRC = ['㉠', '㉡', '㉢', '㉣', '㉤'];
  // 최대공약수가 g인 두 수 (hi 이하, 어느 한쪽이 다른 쪽의 배수가 아님)
  const pairOf = (g, hi = 99) => until(() => sample(range(2, 9), 2), ([x, y]) => gcd(x, y) === 1 && g * x <= hi && g * y <= hi).map(v => v * g);
  // 공약수로 나누기: 가장 작은 공통 소수로 차례로 나눠요
  const lad = (a, b) => { const steps = []; for (let g = gcd(a, b); g > 1; g = gcd(a, b)) { const p = pf(g)[0]; steps.push([p, a, b]); a /= p; b /= p; } return { steps, x: a, y: b, ps: steps.map(s => s[0]) }; };
  const ladText = (a, b) => { const L = lad(a, b); return `${L.steps.map(([p, m, n]) => `${p} ) ${m} ${n}`).join('\n')}\n　　${L.x} ${L.y}`; };
  const ladE = (a, b) => { const L = lad(a, b), n = L.steps.length;   // 16과 28을 2로 나누면 8과 14, 다시 2로 나누면 4와 7이에요.
    return L.steps.map(([p, m, k], i) => { const m2 = m / p, k2 = k / p; return `${i ? '다시 ' : `${J(m, '과', '와')} ${J(k, '을', '를')} `}${ro(p)} 나누면 ${J(m2, '과', '와')} ${i === n - 1 ? Y(k2) : k2}`; }).join(', ') + '.'; };
  // 최대공약수가 소수 2개의 곱인 두 수
  const G2 = [4, 6, 9, 10, 14, 15];
  const pair2 = (hi = 99) => { const g = pick(G2), [a, b] = pairOf(g, hi); return { g, a, b, L: lcm(a, b), ...lad(a, b) }; };

  // n의 약수가 아닌 것 (1, 2)
  const notDiv = (pool, withEq) => () => { const n = pick(pool), D = divs(n), ans = pick(range(2, n - 1).filter(v => n % v));
    return mk(withEq ? `${D.map(d => `${n} ÷ ${d} = ${n / d}`).join('\n')}\n위 나눗셈식을 보고, ${n}의 약수가 아닌 것은 어느 것일까요?` : `다음 중에서 ${n}의 약수가 아닌 것은 어느 것일까요?`, ans, sample(D, 3),
      `${n}의 약수는 ${J(n, '을', '를')} 나누어떨어지게 하는 수로 ${Y(D.join(', '))}. 그래서 ${J(ans, '은', '는')} ${n}의 약수가 아니에요.`); };
  // 약수의 개수 (4, 5)
  const cntDiv = pool => () => { const n = pick(pool), D = divs(n), c = D.length, f = v => `${v}개`;
    return mk(`${n}의 약수는 모두 몇 개일까요?`, f(c), shuffle([c - 1, c + 1, c - 2, c + 2, c + 3]).filter(v => v >= 1).map(f), `${J(n, '을', '를')} 나누어떨어지게 하는 수를 찾으면 ${Y(D.join(', '))}. 그래서 ${n}의 약수는 모두 ${c}개예요.`); };
  // 최대공약수가 g일 때 공약수가 아닌 것 (13, 14)
  const notCD = (pool, sel) => () => { const g = pick(pool), D = divs(g), ans = pick(sel(g, range(2, g - 1).filter(v => g % v)));
    return mk(`어떤 두 수의 최대공약수가 ${J(g, '이라고', '라고')} 할 때, 이 두 수의 공약수가 아닌 것은 어느 것일까요?`, ans, sample(D, 3), `두 수의 공약수는 두 수의 최대공약수의 약수예요. ${g}의 약수는 ${D.join(', ')}이므로 ${J(ans, '은', '는')} 공약수가 아니에요.`); };
  // 곱셈식으로 최대공약수 구하기 (15, 16)
  const mulG = named => () => { const { g, x, y, a, b } = until(() => { const cs = named ? sample([2, 2, 3, 3, 5, 7], 2) : sample([2, 2, 3, 3, 3, 5], pick([2, 3, 3])), g = cs.reduce((p, v) => p * v, 1), [x, y] = sample([2, 3, 5, 7], 2); return { g, x, y, a: g * x, b: g * y }; }, v => Math.max(v.a, v.b) <= (named ? 99 : 300));
    const [na, nb] = named ? [a, b] : ['◎', '●'], uq = [...new Set(pf(g))], dp = uq.reduce((p, v) => p * v, 1);
    return mk(named ? `다음은 ${gw(a, J(b, '을', '를'))} 곱셈식으로 나타낸 것이에요.\n${a} = ${X(pf(a))}\n${b} = ${X(pf(b))}\n${gw(a, b)}의 최대공약수는 어느 것일까요?` : `◎ = ${X(pf(a))}\n● = ${X(pf(b))}\n두 수 ◎와 ●의 최대공약수는 얼마일까요?`, g,
      [...shuffle([...uq.map(p => g / p), g * x, g * y]), dp, uq[0] + uq[uq.length - 1], g + 1, g + 2].filter(v => v > 1 && v !== g), `두 수에 공통으로 들어 있는 수의 곱을 구하면 돼요. 최대공약수는 ${pf(g).length > 1 ? `${X(pf(g))} = ` : ''}${Y(g)}.`); };
  // 최소공배수가 L일 때 공배수가 아닌 것 (23, 24)
  const notCM = offs => () => { const L = R(6, 15), k = R(2, 5), ans = L * k + pick(offs(L).filter(d => d > 0 && d < L)), ms = range(1, 4).map(j => L * j);
    return mk(`어떤 두 수의 최소공배수가 ${J(L, '이라고', '라고')} 할 때, 이 두 수의 공배수가 아닌 것은 어느 것일까요?`, ans, sample(range(1, 6).map(j => L * j), 3), `두 수의 공배수는 두 수의 최소공배수의 배수예요. ${L}의 배수는 ${ms.join(', ')}, …이므로 ${J(ans, '은', '는')} 공배수가 아니에요.`); };

  const D4 = range(6, 39).filter(n => divs(n).length === 4);
  const T = {
    1: notDiv(D4, true),
    2: notDiv(range(12, 60).filter(n => divs(n).length >= 5), false),
    3: () => { const f = (m, n) => `(${m}, ${n})`, b = R(6, 29), k = R(3, 6), a = b * k;
      const bad = () => until(() => { const n = R(6, 29), q = R(2, 6); return Math.random() < 0.3 ? [n, n * q] : [n * q + R(1, n - 1), n]; }, ([m, n]) => m % n !== 0 && m <= 150 && n <= 150);
      const ws = until(() => [bad(), bad(), bad()], w => new Set(w.map(p => f(...p))).size === 3);
      return mk('두 수의 짝 중에서 오른쪽 수가 왼쪽 수의 약수가 되는 것은 어느 것일까요?', f(a, b), ws.map(p => f(...p)), `${a} ÷ ${b} = ${ro(k)} 나누어떨어지므로 ${J(b, '은', '는')} ${a}의 약수예요.`); },
    4: cntDiv(D4.filter(n => n >= 10)),
    5: cntDiv(range(12, 50).filter(n => divs(n).length >= 5)),
    6: () => { const n = Math.random() < 0.4 ? null : R(2, 9), s = n ? J(n, '을', '를') : '어떤 수를', o = n ? `${n}의` : '그 수의', first = Math.random() < 0.5;
      const m = `${s} 1배, 2배, 3배, 4배, … 한 수를 ${o} □라고 해요.`, d = `${s} 나누어떨어지게 하는 수를 ${o} □라고 해요.`, ans = first ? '배수, 약수' : '약수, 배수';
      return mk(`${first ? m : d}\n${first ? d : m}\n□ 안에 알맞은 말을 차례대로 쓴 것은 어느 것일까요?`, ans, shuffle(['배수, 약수', '약수, 배수', '배수, 배수', '약수, 약수', '약수, 홀수', '짝수, 배수']),
        `${s} 1배, 2배, 3배, … 한 수를 ${o} 배수라 하고, ${s} 나누어떨어지게 하는 수를 ${o} 약수라고 해요.`); },
    7: () => { const d = pick([4, 6, 7, 8, 9, 11, 12, 13]), k = until(() => R(2, 15), v => d * v >= 12 && d * v <= 99), ans = d * k;
      const ws = until(() => [0, 1, 2, 3].map(() => d * R(2, Math.floor(99 / d)) + pick([-2, -1, 1, 2, 3])), w => w.every(v => v >= 11 && v <= 99 && v % d) && new Set(w).size === 4);
      return mk(`다음 중 ${d}의 배수는 어느 것일까요?`, ans, ws, `${d} × ${k} = ${ans}이므로 ${J(ans, '은', '는')} ${d}의 배수예요.`); },
    8: () => { const d = R(3, 9), ans = until(() => R(12, 99), v => v % d), ms = range(2, Math.floor(99 / d)).map(k => d * k).filter(v => v >= 12);
      return mk(`다음 중 ${d}의 배수가 아닌 것은 어느 것일까요?`, ans, sample(ms, 3), `${ans} ÷ ${d} = ${Math.floor(ans / d)} ⋯ ${Y(ans % d)}. ${J(ans, '은', '는')} ${ro(d)} 나누어떨어지지 않으므로 ${d}의 배수가 아니에요.`); },
    9: () => { const d = pick([6, 7, 8, 9, 9]), ans = d * R(Math.ceil(101 / d), Math.floor(999 / d));
      const ws = until(() => [0, 1, 2].map(() => R(101, 999)), w => w.every(v => v % d) && new Set(w).size === 3);
      return mk(`다음 중 ${d}의 배수는 어느 것일까요?`, ans, ws, `${ans} ÷ ${d} = ${ro(ans / d)} 나누어떨어지므로 ${J(ans, '은', '는')} ${d}의 배수예요. ${ws.map(v => `${v} ÷ ${d} = ${Math.floor(v / d)} ⋯ ${v % d}`).join(', ')}처럼 나머지 수는 나누어떨어지지 않아요.`); },
    10: () => { const f = (m, n) => `(${m}, ${n})`;
      const rel = () => { const a = R(3, 19), k = until(() => R(2, 5), v => a * v <= 99); return { p: Math.random() < 0.5 ? [a, a * k] : [a * k, a], e: `${a} × ${k} = ${a * k}` }; };
      const rs = until(() => [rel(), rel(), rel()], w => new Set(w.flatMap(r => r.p)).size === 6);
      const [m, n] = until(() => { const s = R(6, 19), q = R(2, 5), v = [s, s * q + R(1, s - 1)]; return Math.random() < 0.5 ? v : v.reverse(); }, v => Math.max(...v) <= 99 && !rs.some(r => r.p.includes(v[0]) || r.p.includes(v[1])));
      const lo = Math.min(m, n), hi = Math.max(m, n);
      return mk('다음 중에서 두 수가 서로 약수와 배수의 관계가 아닌 것은 어느 것일까요?', f(m, n), rs.map(r => f(...r.p)), `${rs.map(r => r.e).join(', ')}이므로 나머지 세 쌍은 약수와 배수의 관계예요. ${hi} ÷ ${lo} = ${Math.floor(hi / lo)} ⋯ ${hi % lo}${ro(hi % lo).slice(String(hi % lo).length)} 나누어떨어지지 않으므로 ${f(m, n)}의 두 수는 약수와 배수의 관계가 아니에요.`); },
    11: () => { const g = pick([6, 8, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30]), [a, b] = pairOf(g), D = divs(g);
      const one = [...new Set([...divs(a), ...divs(b)])].filter(v => g % v), small = one.filter(v => v < Math.min(a, b)), ans = pick(small.length ? small : one);
      return mk(`${gw(a, b)}의 공약수가 아닌 것은 어느 것일까요?`, ans, sample(D, 3), `${gw(a, b)}의 공약수는 두 수를 모두 나누어떨어지게 하는 수로 ${Y(D.join(', '))}. ${J(ans, '은', '는')} ${a % ans ? a : b}의 약수가 아니므로 공약수가 아니에요.`); },
    12: () => { const g = pick([3, 4, 5, 6, 7, 8, 9, 10, 12]), [a, b] = pairOf(g), D = divs(g), ans = pick([g, g, ...D.filter(v => v > 1)]);
      const one = [...new Set([...divs(a), ...divs(b)])].filter(v => g % v && v <= 30), ws = [...sample(one, 2), ...shuffle(range(2, 15).filter(v => g % v))];
      return mk(`${a}의 약수이면서 ${b}의 약수인 수는 어느 것일까요?`, ans, ws, `${a}의 약수이면서 ${b}의 약수인 수는 ${gw(a, b)}의 공약수예요. ${gw(a, b)}의 공약수는 ${Y(D.join(', '))}.`); },
    13: notCD([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48], (g, N) => { const s = N.filter(v => gcd(v, g) > 1 && v > 5); return s.length ? s : N; }),
    14: notCD([12, 18, 20, 24, 30, 36], (g, N) => N.filter(v => v <= 9)),
    15: mulG(false), 16: mulG(true),
    17: () => { const { g, a, b, ps: [p, q], x, y } = pair2(), f = v => v.join(', ');
      return mk(`${gw(a, b)}의 최대공약수를 두 가지 방법으로 구하려고 해요.\n[방법 1]\n${a} = ${X(pf(a))}\n${b} = ${X(pf(b))}\n최대공약수: □ × □ = □\n[방법 2]\n${ladText(a, b)}\n최대공약수: □ × □ = □\n두 방법의 □ 안에 공통으로 들어갈 수를 차례대로 쓴 것은 어느 것일까요?`, f([p, q, g]),
        shuffle([[p, q, p + q], [p, q + 1, p * (q + 1)], [p, x, p * x], [p, y, p * y], [p, q, g * 2], [p, q + 2, p * (q + 2)]].filter(v => v[2] !== g)).map(f),
        `두 방법 모두 두 수에 공통으로 들어 있는 ${p} × ${J(q, '을', '를')} 찾아요. 최대공약수는 ${p} × ${q} = ${Y(g)}. → ${f([p, q, g])}`); },
    18: () => { const E = pair2(), P = until(pair2, v => v.a !== E.a && v.a !== E.b && v.b !== E.a && v.b !== E.b), { g, a, b, ps } = P;
      return mk(`[보기]\n${ladText(E.a, E.b)}\n최대공약수: ${X(E.ps)} = ${E.g}\n[보기]와 같은 방법으로 ${gw(a, b)}의 최대공약수를 구하면 얼마일까요?`, g,
        [...shuffle([ps[0], ps[1], Math.abs(a - b), g * 2, P.x * P.y]), g + 1, g + 2, g + 3].filter(v => v > 1 && v !== g), `${ladE(a, b)} 최대공약수는 ${X(ps)} = ${Y(g)}.`); },
    19: () => { const g = R(2, 9), [a, b] = pairOf(g);
      return mk(`${gw(a, b)}의 최대공약수는 얼마일까요?`, g, [1, ...shuffle(range(2, 9).filter(v => v !== g))], `${ladE(a, b)} 최대공약수는 ${pf(g).length > 1 ? `${X(pf(g))} = ` : ''}${Y(g)}.`); },
    20: () => { const g = pick([4, 6, 8, 9, 10, 12, 14, 15, 16]), [a, b] = pairOf(g);
      return mk(`${a}, ${b}\n두 수의 최대공약수는 얼마일까요?`, g, [...shuffle(divs(g).filter(v => v > 1 && v < g)), ...shuffle([3, g * 2, g + 4, g + 1])].filter(v => v !== g), `${ladE(a, b)} 최대공약수는 ${X(pf(g))} = ${Y(g)}.`); },
    21: () => { const [a, b] = pick([[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [9, 15], [6, 10], [12, 18], [4, 10], [8, 10], [6, 15], [12, 16], [10, 12]]), L = lcm(a, b);
      const ans = pick([...range(2, 4 * L / a).map(k => a * k), ...range(2, 4 * L / b).map(k => b * k)].filter(v => v % L && v > b)), who = ans % a ? b : a, not = ans % a ? a : b;
      return mk(`${gw(a, b)}의 공배수가 아닌 것은 어느 것일까요?`, ans, sample(range(1, 5).map(k => L * k), 3), `${gw(a, b)}의 최소공배수는 ${L}이고, 공배수는 ${dots([L, L * 2, L * 3])}. ${J(ans, '은', '는')} ${who}의 배수이지만 ${not}의 배수가 아니에요.`); },
    22: () => { const [a, b] = until(() => sample(range(2, 30), 2), ([m, n]) => lcm(m, n) <= 60 && gcd(m, n) > 1), L = lcm(a, b), s = Math.min(a, b), f = v => `${v.join(', ')}, …`;
      return mk(`${gw(a, b)}의 공배수를 작은 수부터 차례대로 쓴 것은 어느 것일까요?`, f([L, 2 * L, 3 * L]), shuffle([[L, 2 * L, 3 * L - s], [L, 2 * L - s, 3 * L], [s, 2 * L, 3 * L], [L, 2 * L + s, 3 * L], [L, L + s, 2 * L]]).map(f),
        `${gw(a, b)}의 최소공배수는 ${L}이므로 공배수는 ${L}의 배수인 ${dots([L, 2 * L, 3 * L])}.`); },
    23: notCM(L => [Math.floor(L / 2), 5, 3]),
    24: notCM(L => [L - 2, 2, 1, L - 1]),
    25: () => { const { c1, c2, x, y, a, b } = until(() => { const [c1, c2] = [pick([2, 3]), pick([2, 3, 5])].sort((m, n) => m - n), [x, y] = sample([2, 3, 5, 7], 2); return { c1, c2, x, y, a: c1 * c2 * x, b: c1 * c2 * y }; }, v => Math.max(v.a, v.b) <= 99), L = c1 * c2 * x * y, d = Math.abs(x - y);
      return mk(`${gw(a, b)}의 최소공배수를 구하려고 해요.\n${a} = ${X(pf(a))}\n${b} = ${X(pf(b))}\n최소공배수: ${c1} × 가 × 나 × ${c2} = ${L}\n가와 나에 알맞은 수의 차는 얼마일까요?`, d,
        [...shuffle([x + y, x * y, ...range(1, 6)]), 7, 8].filter(v => v !== d && v !== x * y - 1), `공통으로 들어 있는 ${c1} × ${c2}에 남은 수 ${J(x, '과', '와')} ${J(y, '을', '를')} 곱하면 최소공배수가 돼요. 가와 나는 ${J(x, '과', '와')} ${y}이므로 차는 ${Math.max(x, y)} − ${Math.min(x, y)} = ${Y(d)}.`); },
    26: () => { const { g, x, y, a, b, L } = until(() => { const g = pick([4, 6, 9, 10, 15]), x = pick([2, 3, 4, 5, 6, 7, 10, 14]), y = pick([2, 3, 5, 7, 11]); return { g, x, y, a: g * x, b: g * y, L: g * x * y }; }, v => gcd(v.x, v.y) === 1 && v.L <= 900);
      return mk(`${X(pf(a))}${C.hasBat(pf(a).pop()) ? '과' : '와'} ${X(pf(b))}의 최소공배수는 어느 것일까요?`, L, [...shuffle([a * b, g, L / pf(L)[0], L * 2]), a + b, L + g, Math.max(a, b)].filter(v => ok(v) && v !== L),
        `최소공배수는 공통으로 들어 있는 수의 곱에 남은 수들을 곱해요. ${X(pf(g))} × ${X(pf(x))} × ${X(pf(y))} = ${Y(L)}.`); },
    27: () => { const { g, a, b, L, ps: [p, q], x, y } = pair2(60), i = R(1, 4), right = [p, q, x, y, L], f = (k, v) => `${CIRC[k]}: ${v}`;
      const wv = [0, q + 1, x + 1, y + pick(y > 2 ? [-1, 1] : [1]), pick([g, a * b].filter(ok))][i];
      return mk(`${gw(a, b)}의 최소공배수를 구하려고 해요.\n㉠ ) ${a} ${b}\n㉡ ) ${a / p} ${b / p}\n　　㉢ ㉣\n최소공배수: ㉤\n㉠~㉤에 들어갈 수로 틀린 것은 어느 것일까요?`, f(i, wv), shuffle([0, 1, 2, 3, 4].filter(k => k !== i)).map(k => f(k, right[k])),
        `${ladE(a, b)} 최소공배수는 ${p} × ${q} × ${x} × ${y} = ${Y(L)}. 그래서 ${CIRC[i]}에 들어갈 수는 ${wv}${C.hasBat(wv) ? '이' : '가'} 아니라 ${Y(right[i])}.`); },
    28: () => { const { g, a, b, L, ps: [p, q], x, y } = pair2(60), ans = `${p} × ${q} × ${x} × ${y}`;
      const ws = [[`${p} × ${q}`, g], [`${p} × ${q} × ${x}`, g * x], [`${p} × ${q} × ${y}`, g * y], [`${p} + ${q} + ${x} + ${y}`, p + q + x + y], [`${p} + ${q} + ${x}`, p + q + x], [`${x} × ${y}`, x * y]].filter(w => w[1] !== L).map(w => w[0]);
      return mk(`${ladText(a, b)}\n위와 같이 ${gw(a, J(b, '을', '를'))} 공약수로 나누었어요. ${gw(a, b)}의 최소공배수를 구하는 식을 바르게 나타낸 것은 어느 것일까요?`, ans, shuffle(ws),
        `공약수가 1뿐일 때까지 나눈 다음, 나눈 공약수와 밑에 남은 수를 모두 곱해요. ${ans} = ${L}${C.hasBat(L) ? '이' : '가'} ${gw(a, b)}의 최소공배수예요.`); },
    29: () => { const g = R(2, 6), [x, y] = until(() => sample(range(2, 5), 2), ([m, n]) => gcd(m, n) === 1), a = g * x, b = g * y, L = g * x * y;
      return mk(`${gw(a, b)}의 최소공배수는 어느 것일까요?`, L, [...shuffle([g, a * b, L * 2]), ...shuffle([a, b, a + b])].filter(v => v !== L), `${ladE(a, b)} 최소공배수는 ${X(pf(g))} × ${x} × ${y} = ${Y(L)}.`); },
    30: () => { const { g, a, b, L, ps: [p, q], x, y } = pair2(60), f = (m, n) => `${m}, ${n}`, lo = Math.min(a, b), hi = Math.max(a, b);
      return mk(`${gw(a, b)}의 최대공약수와 최소공배수를 차례대로 쓴 것은 어느 것일까요?`, f(g, L), [...shuffle([f(q, lo), f(q, hi), f(g, hi), f(lo, L), f(q, L)]), ...(ok(a * b) ? [f(g, a * b)] : [])],
        `${ladE(a, b)} 최대공약수는 ${p} × ${q} = ${g}, 최소공배수는 ${p} × ${q} × ${x} × ${y} = ${Y(L)}.`); }
  };
  const A = '약수 구하기', B = '약수의 개수와 합 구하기', D = '배수 구하기', E = '배수 관계인 수', F = '공약수와 최대공약수 알기', G = '공약수와 최대공약수의 관계', H = '곱셈식을 이용하여 최대공약수 구하기', I = '공약수로 나누어 최대공약수 구하기', K = '최대공약수 구하기',
    M = '공배수와 최소공배수 알기', N = '공배수와 최소공배수의 관계', O = '곱셈식을 이용하여 최소공배수 구하기', P = '공약수로 나누어 최소공배수 구하기', Q = '최소공배수 구하기';
  const META = { 1: [A, 92], 2: [A, 92], 3: ['약수 관계인 수', 70], 4: [B, 87], 5: [B, 83], 6: [D, 93], 7: [D, 92], 8: [E, 93], 9: [E, 76], 10: ['나누어떨어지는지 보고 약수와 배수의 관계 알아보기', 80],
    11: [F, 89], 12: [F, 88], 13: [G, 91], 14: [G, 93], 15: [H, 80], 16: [H, 86], 17: [I, 88], 18: [I, 88], 19: [K, 93], 20: [K, 89],
    21: [M, 78], 22: [M, 89], 23: [N, 92], 24: [N, 91], 25: [O, 83], 26: [O, 82], 27: [P, 86], 28: [P, 90], 29: [Q, 85], 30: [Q, 82] };
  return C.unit({ unit: '약수와 배수', key: '5-1-1', max: MAX, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_1_2;
