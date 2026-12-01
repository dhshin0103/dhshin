// 스쿨 go 문제 생성기 — 초4 1학기 3단원 「곱셈과 나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-1] 03. 곱셈과 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수가 바뀌고, 모든 수는 0~100000 안에서만 나와요. 나머지는 「몫 ⋯ 나머지」로 써요.
const GEN_4_1_3 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const MAX = 100000;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 300으로 / 7로 / 22로
  const dv = (n, d) => `${n} ÷ ${d}`;
  const Q = (n, d) => Math.floor(n / d);
  const res = (n, d) => { const q = Q(n, d), r = n % d; return r ? `${q} ⋯ ${r}` : `${q}`; };
  const full = (n, d) => `${dv(n, d)} = ${res(n, d)}`;
  const fullY = (n, d) => `${dv(n, d)} = ${n % d ? `${Q(n, d)} ⋯ ${Y(n % d)}` : Y(Q(n, d))}`;   // … = 7 ⋯ 64예요
  const CIRC = ['㉠', '㉡', '㉢', '㉣', '㉤'];
  const PLACES = ['일의 자리', '십의 자리', '백의 자리', '천의 자리', '만의 자리'];
  const ok = v => v > 0 && v <= MAX;
  const until = (gen, cond) => { let v; do { v = gen(); } while (!cond(v)); return v; };
  // 몫이 한 자리 수이고 나누어떨어지는 (세 자리 수)÷(두 자리 수)
  const P31 = []; for (let d = 12; d <= 99; d++) for (let q = 2; q <= 9; q++) if (d * q >= 100 && d * q <= 999) P31.push([d * q, d]);
  // 나누어떨어지는 (두 자리 수)÷(두 자리 수)
  const P22 = []; for (let d = 11; d <= 49; d++) for (let q = 2; q <= 8; q++) if (d * q <= 99) P22.push([d * q, d]);

  // 곱셈의 어림셈 (9, 10). style 1: 천 단위로 가까운 오답, style 2: 한쪽을 잘못 어림한 오답
  const estMul = style => () => { const H = R(2, 9) * 100, Tn = R(2, 9) * 10, n = H + pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), m = Tn + pick([-1, 1]), ans = H * Tn, real = n * m, f = v => `약 ${v}`;
    const c = style === 1 ? shuffle([ans + 1000, ans - 1000, ans + 2000, ans - 2000]) : shuffle([(H - 100) * Tn, H * (Tn + 10), (H + 100) * Tn, H * (Tn - 10), (H - 100) * (Tn + 10)]);
    const ws = [...c, ...shuffle([ans + 3000, ans - 3000, ans + 5000])].filter(v => ok(v) && v !== ans && Math.abs(real - ans) < Math.abs(real - v));   // 실제 곱이 정답에 가장 가깝도록
    return mk(`${J(n, '과', '와')} ${m}의 곱은 약 몇으로 어림할 수 있을까요?`, f(ans), ws.map(f),
      `${J(n, '은', '는')} 약 ${ro(H)}, ${J(m, '은', '는')} 약 ${ro(Tn)} 어림할 수 있어요. ${n} × ${m} → ${H} × ${Tn} = ${ans}이므로 약 ${ro(ans)} 어림할 수 있어요.`); };
  // 몫을 구하는 데 필요한 곱셈식 고르기 (11~14, 16)
  const qexp = (gen, withProd, head, tip) => () => { const [n, d] = gen(), q = Q(n, d), r = n % d, f = k => withProd ? `${d} × ${k} = ${d * k}` : `${d} × ${k}`;
    return mk(`${dv(n, d)}\n${head}`, f(q), [q - 1, q + 1, ...shuffle([q - 2, q + 2, q + 3])].filter(k => k >= 1).map(f),
      `${tip ? tip + ' ' : ''}${r ? `${d} × ${q} = ${d * q}, ${d} × ${q + 1} = ${d * (q + 1)}이고 ${d * q} < ${n} < ${d * (q + 1)}이므로 ${fullY(n, d)}` : `${d} × ${q} = ${n}이므로 ${fullY(n, d)}`}. 필요한 곱셈식은 ${withProd ? `${d} × ${q} = ${Y(d * q)}` : `${d} × ${Y(q)}`}.`); };
  const gTens = () => until(() => { const d = R(2, 9) * 10, q = R(2, 9); return [d * q + R(1, d - 1), d]; }, ([n]) => n >= 100 && n <= 999);          // (세 자리 수)÷(몇십)
  const g22 = (rlo, rhi) => () => until(() => { const d = R(11, 45), q = R(2, 8); return [d * q + R(rlo, Math.min(d - 1, rhi)), d]; }, ([n]) => n <= 99);   // (두 자리 수)÷(두 자리 수)
  const g22r = () => until(() => { const d = R(12, 29), q = R(2, 7), r = R(2, d - 1); return [d * q + r, d]; }, ([n, d]) => n <= 99 && d - n % d !== n % d);
  // 나눗셈과 확인하는 곱셈식 한 줄 (19, 20)
  const chk = (n, d, k) => `${dv(n, d)} = ${k} → ${d} × ${k} = ${n}`;
  const badQ = (n, d) => { const q = n / d; return pick([q + 1, q - 1, q + 1, q - 1, q * 10]); };
  // 표를 보고 몫 구하기 (21, 22)
  const tbl = (plo, phi) => () => { const [n, d] = until(() => { const d = R(12, 99), q = R(2, 9); return [d * q + R(1, d - 1), d]; }, ([n]) => n >= 100 && n <= 999), q = Q(n, d), s = Math.max(2, q - R(plo, phi)), ks = range(s, s + 3);
    return mk(`${ks.map(k => `${d} × ${k} = ${d * k}`).join('\n')}\n위의 곱셈식을 보고 ${dv(n, J(d, '을', '를'))} 계산하려고 해요. 몫은 얼마일까요?`, q, [...shuffle(ks.filter(k => k !== q)), s + 4, s - 1].filter(k => k >= 1),
      `(나누는 수) × (몫)이 나누어지는 수보다 크지 않으면서 가장 가까워야 해요. ${d} × ${q} = ${d * q}, ${d} × ${q + 1} = ${d * (q + 1)}이고 ${d * q} < ${n} < ${d * (q + 1)}이므로 ${fullY(n, d)}.`); };
  // 나머지가 될 수 없는 수 (29, 30)
  const noRem = (lo, hi, offs) => () => { const d = R(lo, hi), ans = d + pick(offs);
    return mk(`어떤 수를 ${ro(d)} 나누었을 때, 나머지가 될 수 없는 수는 어느 것일까요?`, ans, [d - R(1, 3), ...sample(range(1, d - 4), 3)], `나머지는 나누는 수 ${d}보다 항상 작아야 해요. 그래서 ${J(ans, '은', '는')} 나머지가 될 수 없어요.`); };

  const T = {
    1: () => { const [a, b] = until(() => [R(2, 9), R(2, 9)], ([x, y]) => x * y >= 10 && (x * y) % 10 !== 0 && (x * y) % 11 !== 0), p = a * b, askO = Math.random() < 0.6, dg = askO ? p % 10 : Math.floor(p / 10), ans = askO ? '천의 자리' : '만의 자리';
      return mk(`${a} × ${b} = ${Y(p)}. ${a}00 × ${b}0을 계산할 때, 숫자 ${J(dg, '은', '는')} 어느 자리에 써야 할까요?`, ans, shuffle(PLACES.filter(x => x !== ans)), `${a} × ${b} = ${p}이므로 ${a}00 × ${b}0 = ${p}000이에요. 그래서 숫자 ${J(dg, '은', '는')} ${ans}에 써야 해요.`); },
    2: () => { const a = R(2, 9), b = R(2, 9), p = a * b, s = a + b;
      return mk(`${a}00 × ${b}0을 계산하면 얼마일까요?`, p * 1000, [p * 100, s * 100, p * 10, s * 10, s * 1000, p * 10000].filter(ok), `${a} × ${b} = ${p}이고, 곱하는 두 수의 0이 모두 3개이므로 ${p} 뒤에 0을 3개 붙여요. ${a}00 × ${b}0 = ${Y(p * 1000)}.`); },
    3: () => { const a = R(2, 9), b = R(2, 9), it = [[a, b], [a * 10, b], [a * 10, b * 10], [a * 100, b], [a * 100, b * 10]], bi = R(1, 4), [x, y] = it[bi], t = x * y, wv = bi === 4 ? t / 10 : pick([t * 10, t / 10]), f = (p, q, v) => `${p} × ${q} = ${v}`;
      return mk('다음 중 계산 결과가 옳지 않은 것은 어느 것일까요?', f(x, y, wv), sample(it.filter((_, i) => i !== bi), 3).map(([p, q]) => f(p, q, p * q)), `${a} × ${b} = ${a * b}에 곱하는 두 수의 0의 개수만큼 0을 붙여요. 바르게 계산하면 ${x} × ${y} = ${Y(t)}.`); },
    4: () => { const d = R(2, 9), n = until(() => R(112, 987), v => { const s = String(v * d); return [...s].some(c => c !== '0' && s.split(c).length === 2); }), P = n * d, s = String(P), S = String(P * 10);
      const dg = pick([...s].filter(c => c !== '0' && s.split(c).length === 2)), ans = PLACES[S.length - 1 - S.indexOf(dg)];
      return mk(`${n} × ${d} = ${P}임을 이용하여 ${n} × ${d}0을 계산하려고 해요. 숫자 ${J(dg, '은', '는')} 어느 자리에 써야 할까요?`, ans, shuffle(PLACES.filter(x => x !== ans)), `${n} × ${d} = ${P}이므로 ${n} × ${d}0 = ${Y(P * 10)}. 그래서 숫자 ${J(dg, '은', '는')} ${ans}에 써야 해요.`); },
    5: () => { const [n, d] = until(() => [R(112, 987), R(2, 9)], ([x, y]) => x * y >= 1000), P = n * d, S = String(P * 10), i = R(0, 4), f = (k, c) => `${CIRC[k]}: ${c}`;
      const wrong = k => { const o = shuffle([...S].filter(c => c !== S[k])); return f(k, o.length ? o[0] : (+S[k] + 1) % 10); };
      return mk(`${n} × ${d} = ${P}임을 이용하여 ${n} × ${d}0을 계산하려고 해요.\n${n} × ${d}0 = ㉠㉡㉢㉣㉤\n각 자리에 알맞은 숫자를 바르게 짝 지은 것은 어느 것일까요?`, f(i, S[i]), shuffle([0, 1, 2, 3, 4].filter(k => k !== i)).map(wrong),
        `${n} × ${d} = ${P}이므로 ${n} × ${d}0 = ${Y(P * 10)}. 그래서 ${CIRC[i]}에 알맞은 숫자는 ${Y(+S[i])}.`); },
    6: () => { const d = R(2, 9), n = Math.random() < 0.5 ? R(1, 9) * 100 + R(1, 9) : R(112, 987), P = n * d, A = P * 10;
      return mk(`${n} × ${d}0은 얼마일까요?`, A, [P, ...shuffle([A + 2000, A - 2000, A + 1000, A - 1000]), P + 200, P - 200].filter(ok), `${n} × ${d} = ${P}이므로 ${n} × ${d}0 = ${Y(A)}.`); },
    7: () => { const n = R(112, 987), t = R(2, 9), o = R(2, 9), m = t * 10 + o, A = n * t * 10, B = n * o, A2 = A - 1000, B2 = B > 700 ? B - 600 : B + 600, f = (x, y) => `㉠ ${x}, ㉡ ${y}, ㉢ ${x + y}`;
      return mk(`${n} × ${J(m, '을', '를')} 구하는 방법이에요.\n${n} × ${m} = ${n} × ${t * 10} + ${n} × ${o}\n= ㉠ + ㉡\n= ㉢\n㉠, ㉡, ㉢에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, f(A, B), shuffle([f(A2, B), f(A, B2), f(A2, B2), f(A + 100, B), f(A + 100, B2)]),
        `${n} × ${m} = ${n} × ${t * 10} + ${n} × ${o} = ${A} + ${B} = ${Y(A + B)}.`); },
    8: () => { const one = () => until(() => { const k = R(0, 2), n = R(105, 895), m = R(12, 88);
        if (k === 0) return [[R(2, 9) * 100, R(2, 9) * 10], [R(2, 9) * 10, R(2, 9) * 100]];
        if (k === 1) return [[n, m], [Math.max(1, Math.round(n / 100) + pick([-1, 0, 0, 1])) * 100, Math.max(1, Math.round(m / 10) + pick([-1, 0, 0, 1])) * 10]];
        return [[n, m], [n + R(1, 3), m - 1]]; }, ([x, y]) => x[0] * x[1] !== y[0] * y[1]);
      const ps = until(() => [one(), one(), one(), one()], a => new Set(a.map(p => p.flat().join())).size === 4), pr = p => p[0] * p[1];
      const line = ([x, y], right) => { const lt = pr(x) < pr(y); return `${x[0]} × ${x[1]} ${lt === right ? '<' : '>'} ${y[0]} × ${y[1]}`; }, [x, y] = ps[0];
      return mk('다음 중 곱의 크기를 바르게 비교한 것은 어느 것일까요?', line(ps[0], true), ps.slice(1).map(p => line(p, false)),
        `${x[0]} × ${x[1]} = ${pr(x)}, ${y[0]} × ${y[1]} = ${pr(y)}이고 ${pr(x)} ${pr(x) < pr(y) ? '<' : '>'} ${pr(y)}이므로 ${line(ps[0], true)}${Y(y[1]).slice(String(y[1]).length)}.`); },
    9: estMul(1), 10: estMul(2),
    11: qexp(gTens, false, '위 나눗셈의 몫을 구하는 곱셈식으로 알맞은 것은 어느 것일까요?', ''),
    12: qexp(gTens, true, '위 나눗셈의 몫을 구하는 곱셈식으로 알맞은 것은 어느 것일까요?', ''),
    13: qexp(gTens, false, '위 나눗셈의 몫을 구하는 곱셈식으로 알맞은 것은 어느 것일까요?', '곱이 나누어지는 수와 같거나 작으면서 나누어지는 수에 가장 가까워야 해요.'),
    14: qexp(g22(0, 3), true, '위 나눗셈의 몫을 구하는 데 필요한 식은 어느 것일까요?', ''),
    15: () => { const ps = until(() => sample(P22, 3), a => new Set(a.map(p => p[0] / p[1])).size === 3 && new Set(a.map(p => p[0])).size === 3), q = ps.map(p => p[0] / p[1]), f = a => a.join(', ');
      return mk(`${ps.map(p => dv(...p)).join('\n')}\n위 나눗셈의 몫을 위에서부터 차례대로 쓴 것은 어느 것일까요?`, f(q), shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).map(o => f(o.map(i => q[i]))), `${ps.map(p => full(...p)).join(', ').replace(/(\d+)$/, v => Y(+v))}.`); },
    16: qexp(g22(1, 99), false, '위 나눗셈의 몫을 구하는 곱셈식으로 옳은 것은 어느 것일까요?', ''),
    17: () => { const [n, d] = g22r(), q = Q(n, d), r = n % d, f = (k, a) => `${d} × ${k} = ${d * k}, ${d * k} + ${a} = ${n}`;
      return mk(`${dv(n, J(d, '을', '를'))} 계산했을 때, 맞게 계산했는지 확인하는 식으로 알맞은 것은 어느 것일까요?`, f(q, r), shuffle([f(q - 1, r + d), f(q, r - 1), f(q + 1, r), f(q + 1, d - r), f(q, r + 1)]),
        `나누는 수와 몫의 곱에 나머지를 더하면 나누어지는 수가 되고, 나머지는 나누는 수보다 작아야 해요. ${full(n, d)}이므로 확인하는 식은 ${d} × ${q} = ${d * q}, ${d * q} + ${r} = ${Y(n)}.`); },
    18: () => { const [n, d] = g22r(), q = Q(n, d), r = n % d, f = (a, b) => `㉠: ${a}, ㉡: ${b}`;
      return mk(`${dv(n, d)} = ㉠ ⋯ ㉡\n나눗셈의 몫을 ㉠, 나머지를 ㉡에 써넣으려고 해요. ㉠, ㉡에 알맞은 수를 바르게 구한 것은 어느 것일까요?`, f(q, r), shuffle([f(q + 1, d - r), f(q - 1, r + d), f(r, q), f(q, r + 1), f(q, r - 1)]),
        `${d} × ${q} = ${d * q}, ${n} − ${d * q} = ${r}이므로 ${fullY(n, d)}. → ㉠: ${q}, ㉡: ${r}`); },
    19: () => { const ps = sample(P31, 4), [n, d] = ps[0];
      return mk('나눗셈을 하고 곱셈으로 확인했어요. 계산이 옳은 것은 어느 것일까요?', chk(n, d, n / d), ps.slice(1).map(([a, b]) => chk(a, b, badQ(a, b))), `${d} × ${n / d} = ${n}이므로 ${fullY(n, d)}. 나머지 식을 바르게 계산하면 ${ps.slice(1).map(p => full(...p)).join(', ').replace(/(\d+)$/, v => Y(+v))}.`); },
    20: () => { const ps = sample(P31, 4), [n, d] = ps[0], k = pick([n / d + 1, n / d - 1]);
      return mk('나눗셈을 하고 곱셈으로 확인했어요. 계산이 틀린 것은 어느 것일까요?', chk(n, d, k), ps.slice(1).map(([a, b]) => chk(a, b, a / b)), `${d} × ${k} = ${d * k}이고, ${d} × ${n / d} = ${Y(n)}. 바르게 계산하면 ${fullY(n, d)}.`); },
    21: tbl(1, 2), 22: tbl(0, 1),
    23: () => { const [n, d] = pick(P31), q = n / d, two = until(() => [0, 1, 2].map(() => { const b = R(12, 45), k = R(11, 45); return [b * k, b]; }), a => a.every(p => p[0] <= 999 && p[0] !== n) && new Set(a.map(p => p[0])).size === 3);
      const all = shuffle([[n, d], ...two]), ai = all.findIndex(p => p[0] === n), L = CIRC[ai], O = shuffle([0, 1, 2, 3].filter(i => i !== ai)).map(i => CIRC[i]), alt = pick([q + 1, q + 2, q - 1].filter(v => v >= 2)), f = (l, v) => `${l}, ${v}`;
      return mk(`${all.map((p, i) => `${CIRC[i]} ${dv(...p)}`).join('\n')}\n나눗셈의 몫이 한 자리 수인 것을 찾아 그 몫을 바르게 구한 것은 어느 것일까요?`, f(L, q), shuffle([f(L, alt), f(O[0], q), f(O[0], alt), f(O[1], q), f(O[1], alt)]),
        `나누어지는 수의 왼쪽 두 자리 수가 나누는 수보다 작으면 몫은 한 자리 수예요. 몫이 한 자리 수인 나눗셈은 ${L} ${dv(n, d)}이고, ${dv(n, d)} = ${q}이므로 몫은 ${Y(q)}.`); },
    24: () => { const [d, q] = until(() => [R(12, 45), R(11, 39)], ([x, y]) => y % 10 !== 0 && x * y <= 999), n = d * q, qt = Math.floor(q / 10), qo = q % 10, b = d * qt * 10, c = n - b;
      const f = (x, y, z) => `㉠ ${d} × ${x}, ㉡ ${n} − ${y}, ㉢ ${d} × ${z}`;
      return mk(`${dv(n, d)} = ${J(q, '을', '를')} 세로로 계산했어요.\n처음에 뺀 수: ${b} ← ㉠\n빼고 남은 수: ${c} ← ㉡\n두 번째로 뺀 수: ${c} ← ㉢\n㉠, ㉡, ㉢에 알맞은 식을 바르게 짝 지은 것은 어느 것일까요?`, f(qt * 10, b, qo),
        shuffle([f(qt, d * qt, qo), f(qt, b, qo * 10), f(qt * 10, d * qt, qo), f(qt * 10, b, qo * 10), f(qt, d * qt, qo * 10)]),
        `몫의 십의 자리 수가 ${qt}이므로 처음에 뺀 ${J(b, '은', '는')} ${d} × ${qt * 10}이에요. 남은 수는 ${n} − ${b} = ${c}이고, 두 번째로 뺀 ${J(c, '은', '는')} ${d} × ${Y(qo)}.`); },
    25: () => { const two = () => until(() => [R(100, 999), R(12, 89)], ([n, d]) => Math.floor(n / 10) >= d), one = () => until(() => [R(100, 999), R(12, 89)], ([n, d]) => Math.floor(n / 10) < d), three = () => until(() => [R(100, 999), R(2, 9)], ([n, d]) => Math.floor(n / 100) >= d);
      const [n, d] = two(), h = Math.floor(n / 10), ws = until(() => [one(), one(), one(), one()], a => new Set(a.map(p => p[0])).size === 4);
      return mk('다음 나눗셈 중에서 몫이 두 자리 수가 되는 식은 어느 것일까요?', dv(n, d), shuffle([...ws.slice(0, 3), ...(Math.random() < 0.6 ? [three()] : [ws[3]])]).map(p => dv(...p)),
        `나누어지는 수의 왼쪽 두 자리 수가 나누는 수와 같거나 크면 몫은 두 자리 수예요. ${dv(n, d)}에서 ${h} ${h === d ? '=' : '>'} ${d}이므로 몫이 두 자리 수예요.`); },
    26: () => { const mul = () => [R(112, 987), R(12, 98)], div = () => until(() => [R(100, 999), R(12, 45)], ([n, d]) => Math.floor(n / 10) >= d && n % d !== 0);
      const [m1, m2, d1, d2] = until(() => [mul(), mul(), div(), div()], a => new Set([a[0][0] * a[0][1], a[1][0] * a[1][1], Q(...a[2]), Q(...a[3])]).size === 4);
      const v = [m1[0] * m1[1], m2[0] * m2[1], Q(...d1), Q(...d2)];
      const fake = until(() => pick([v[2] + pick([-2, -1, 1, 2]), v[3] + pick([-2, -1, 1, 2]), v[2] + v[3], v[0] + pick([-1000, -100, 100, 1000]), v[1] + pick([-1000, -100, 100, 1000]), d1[0] % d1[1] + 100, d2[0] % d2[1] + 100]), x => ok(x) && !v.includes(x));
      return mk(`${m1[0]} × ${m1[1]}\n${m2[0]} × ${m2[1]}\n${dv(...d1)}\n${dv(...d2)}\n위의 네 식을 계산했을 때, 나오는 값이 아닌 것은 어느 것일까요? (단, 나눗셈은 몫만 생각해요.)`, fake, sample(v, 3),
        `${m1[0]} × ${m1[1]} = ${v[0]}, ${m2[0]} × ${m2[1]} = ${v[1]}, ${full(...d1)}, ${full(...d2)}이므로 나오는 값이 아닌 것은 ${Y(fake)}.`); },
    27: () => { const [D, k] = until(() => [R(2, 9) * 10, R(2, 9)], ([x, y]) => x * y >= 100), N = D * k, d = D + pick([-1, 1]), n = N + pick([-4, -3, -2, -1, 1, 2, 3, 4]), x = n / d, f = v => `약 ${v}`;
      return mk(`${dv(n, d)}의 몫을 어림하여 계산해 보려고 해요. 어림한 몫으로 가장 적당한 것은 어느 것일까요?`, f(k), [...shuffle([k - 2, k + 2]), ...shuffle([k + 4, k - 4, k + 3, k - 3]), k + 5].filter(v => v >= 1 && Math.abs(x - k) < Math.abs(x - v)).map(f),
        `${J(n, '은', '는')} 약 ${N}, ${J(d, '은', '는')} 약 ${Y(D)}. ${dv(N, D)} = ${k}이므로 ${dv(n, d)}의 몫을 약 ${ro(k)} 어림할 수 있어요.`); },
    28: () => { const [D, k] = pick([[20, 2], [20, 3], [20, 4], [30, 2], [30, 3], [40, 2]]), N = D * k, d = D + pick([-1, 1]), n = N + pick([-3, -2, -1, 1, 2, 3]), x = n / d, f = v => `약 ${v}`;
      return mk(`${dv(n, d)}\n어림한 나눗셈의 몫으로 가장 적절한 것은 어느 것일까요?`, f(k), [...shuffle([k + 1, k - 1, k + 3, k * 10, (k + 1) * 10]), k + 2].filter(v => v >= 1 && Math.abs(x - k) < Math.abs(x - v)).map(f),
        `${J(n, '은', '는')} 약 ${N}, ${J(d, '은', '는')} 약 ${Y(D)}. ${dv(N, D)} = ${k}이므로 ${dv(n, d)}의 몫을 약 ${ro(k)} 어림할 수 있어요.`); },
    29: noRem(31, 95, [1, 2, 3, 4, 5]),
    30: noRem(12, 30, [0, 0, 1, 1, 2])
  };
  const A = '(몇백)×(몇십)', B = '(세 자리 수)×(몇십)', D = '(세 자리 수)×(몇십몇)', E = '곱셈의 어림셈하기', F = '(세 자리 수)÷(몇십)', G = '나머지가 없는 (두 자리 수)÷(두 자리 수)', H = '나머지가 있는 (두 자리 수)÷(두 자리 수)', S = ' (세 자리 수)÷(두 자리 수)',
    I = '몫이 한 자리 수이고 나누어떨어지는' + S, K = '몫이 한 자리 수이고 나머지가 있는' + S, L = '몫이 두 자리 수이고 나누어떨어지는' + S, M = '몫이 두 자리 수이고 나머지가 있는' + S, N = '나눗셈의 어림셈하기', O = '나머지가 될 수 있는 수';
  const META = { 1: [A, 90], 2: [A, 92], 3: [A, 92], 4: [B, 89], 5: [B, 87], 6: [B, 88], 7: [D, 81], 8: [D, 65], 9: [E, 79], 10: [E, 83],
    11: [F, 84], 12: [F, 92], 13: [F, 89], 14: [G, 93], 15: [G, 84], 16: [H, 85], 17: [H, 82], 18: [H, 86], 19: [I, 81], 20: [I, 84],
    21: [K, 91], 22: [K, 88], 23: [L, 81], 24: [L, 83], 25: [M, 67], 26: [M, 69], 27: [N, 82], 28: [N, 85], 29: [O, 89], 30: [O, 89] };
  return C.unit({ unit: '곱셈과 나눗셈', key: '4-1-2', max: MAX, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_1_3;
