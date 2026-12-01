// 스쿨 go 문제 생성기 — 초3 2학기 2단원 「나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-2] 02. 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수·사물·이름이 바뀌고, 모든 수는 0~1000 안에서만 나와요. 나머지는 「몫 ⋯ 나머지」로 써요.
const GEN_3_2_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 3으로 / 4로 / 8로
  const dv = (n, d) => `${n} ÷ ${d}`;
  const res = (n, d) => { const q = Math.floor(n / d), r = n % d; return r ? `${q} ⋯ ${r}` : `${q}`; };
  const full = (n, d) => `${dv(n, d)} = ${res(n, d)}`;
  const list = arr => arr.map(([n, d]) => full(n, d)).join(', ');
  const pairs = (lo, hi, ok) => { const out = []; for (let n = lo; n <= hi; n++) for (let d = 2; d <= 9; d++) if (ok(n, d, Math.floor(n / 10), n % d)) out.push([n, d]); return out; };
  const P_T = pairs(20, 90, (n, d, t, r) => n % 10 === 0 && t % d === 0);                               // 내림이 없는 (몇십)÷(몇)
  const P_CT = pairs(20, 90, (n, d, t, r) => n % 10 === 0 && r === 0 && t % d !== 0 && t >= d);          // 내림이 있는 (몇십)÷(몇)
  const P_N2 = pairs(11, 99, (n, d, t, r) => n % 10 !== 0 && t % d === 0 && (n % 10) % d === 0);         // 내림이 없는 (몇십몇)÷(몇)
  const P_C2 = pairs(11, 99, (n, d, t, r) => n % 10 !== 0 && r === 0 && t % d !== 0 && t >= d);          // 내림이 있는 (몇십몇)÷(몇)
  const P_CR = pairs(11, 99, (n, d, t, r) => r > 0 && t % d !== 0 && t >= d);                            // 내림이 있고 나머지가 있는 (몇십몇)÷(몇)
  const Q = (n, d) => Math.floor(n / d);
  const CIRC = ['㉠', '㉡', '㉢', '㉣', '㉤'];

  // 세로셈 과정을 글로 풀어 쓴 문제 (6, 18)
  const vert = rem => () => { const [n, d] = pick(rem ? P_CR : P_CT), q = Q(n, d), r = n % d, qt = Math.floor(q / 10), qo = q % 10, b = d * qt * 10, c = n - b, e4 = d * qo;
    const v = [q, b, c, e4, r], alt = [[q + 1, q - 1], [d * qt, b + 10], rem ? [c + 10, c - 10] : [0, c + 10], [e4 + d, e4 - d], rem ? [r + 1, r + 2, r - 1] : [d, 10, qo]];
    const bi = R(0, 4), wv = pick(alt[bi].filter(x => x !== v[bi] && x >= 0)), f = (i, x) => `${CIRC[i]} = ${x}`;
    return mk(`${dv(n, J(d, '을', '를'))} 세로로 계산하는 과정을 차례대로 썼어요.\n${dv(n, d)} = ㉠${rem ? ' ⋯ ㉤' : ''}\n${d} × ${qt * 10} = ㉡\n${n} − ㉡ = ㉢\n${d} × ${qo} = ㉣\n㉢ − ㉣ = ㉤\n㉠~㉤에 알맞은 수가 잘못 짝 지어진 것은 어느 것일까요?`,
      f(bi, wv), shuffle([0, 1, 2, 3, 4].filter(i => i !== bi)).map(i => f(i, v[i])),
      `${d} × ${qt * 10} = ${b}, ${n} − ${b} = ${c}, ${d} × ${qo} = ${e4}, ${c} − ${e4} = ${r}이므로 ${full(n, d)}${Y(rem ? r : q).slice(String(rem ? r : q).length)}. ${CIRC[bi]}에 알맞은 수는 ${Y(v[bi])}.`); };
  // 실생활: 똑같이 나누는 식 고르기 (7, 8)
  const share = things => () => { const [n, d] = pick(P_CT), [t, u] = pick(things);
    return mk(`${J(t, '이', '가')} ${n}${u} 있어요. 친구 ${d}명이 똑같이 나누어 가지려고 할 때, 한 명이 몇 ${u}씩 가지게 되는지 구하는 알맞은 식은 어느 것일까요?`, dv(n, d), shuffle([`${n} + ${d}`, `${n} − ${d}`, dv(d, n), `${n} × ${d}`, `${d} × ${n}`]),
      `(한 명이 가지게 되는 ${t} 수) = (전체 ${t} 수) ÷ (나누어 가지는 친구 수) = ${dv(n, d)}`); };
  // 세로셈에서 두 번째로 빼는 수를 구하는 식 (10, 11)
  const step2 = () => { const [n, d] = pick(P_C2), q = Q(n, d), qt = Math.floor(q / 10), qo = q % 10, b = d * qt * 10, c = n - b, f = x => `${d} × ${x}`;
    return mk(`${dv(n, d)} = ${J(q, '을', '를')} 세로로 계산하는 과정이에요.\n① ${n}에서 ${J(b, '을', '를')} 빼요. → ${c}\n② ${c}에서 □를 빼요. → 0\n□ 안의 수를 구하는 식으로 알맞은 것은 어느 것일까요?`, f(qo), [f(qt), f(qt * 10), f(q), f(qo * 10), f(n)],
      `①에서 뺀 ${J(b, '은', '는')} ${d} × ${qt * 10}이고, ②에서 빼는 수는 ${d} × ${qo} = ${Y(c)}.`); };
  // 친구들의 설명 중 바른 것 고르기 (15, 16)
  const talk = (head, trues, falses, e) => { const nm = sample(NAMES, 4), st = shuffle([pick(trues), ...sample(falses, 3)].map((s, i) => [s, i === 0])), ok = nm[st.findIndex(x => x[1])];
    return mk(`${head}\n${st.map((x, i) => `${nm[i]}: ${x[0]}`).join('\n')}`, ok, nm.filter(x => x !== ok), `${e} 바르게 말한 사람은 ${Y(ok)}.`); };
  const iya = x => J(x, '이야', '야');
  const fig3 = (lo = 100, hi = 999) => { const d = R(2, 9), n = R(lo, hi); return [n, d]; };

  const T = {
    1: () => { const ps = sample(P_T, 4), [n, d] = ps[0], bad = ([a, b]) => { const q = a / b; return `${dv(a, b)} = ${pick([q / 10, q + 10, q * 10].filter(v => v !== q))}`; };
      return mk('나눗셈 중에서 바르게 계산한 것은 어느 것일까요?', full(n, d), ps.slice(1).map(bad), `${Y(full(n, d))}. 나머지 식을 바르게 계산하면 ${Y(list(ps.slice(1)))}.`); },
    2: () => { const cq = pick([10, 10, 20]), same = sample(P_T.filter(([n, d]) => n / d === cq), 3), odd = pick(P_T.filter(([n, d]) => n / d !== cq));
      return mk('다음 중 몫이 다른 하나는 어느 것일까요?', dv(...odd), same.map(p => dv(...p)), `${Y(list([...same, odd]))}. 몫이 다른 하나는 ${dv(odd[0], Y(odd[1]))}.`); },
    3: () => { const d = R(2, 9), k = R(1, Math.floor(9 / d)), a = d * k, f = (x, y, z) => `${x}, ${y}, ${z}`;
      return mk(`${dv(a, d)} = □\n${dv(a * 10, d)} = □\n${dv(a * 100, d)} = □\n□ 안에 알맞은 수를 위에서부터 차례대로 쓴 것은 어느 것일까요?`, f(k, k * 10, k * 100), [f(k, k, k), f(k, k * 10, k * 10), f(k * 10, k * 10, k * 10), f(k * 100, k * 10, k), f(k, k * 100, k * 100)],
        `나누는 수가 같고 나누어지는 수가 10배, 100배가 되면 몫도 10배, 100배가 돼요. ${dv(a, d)} = ${k}, ${dv(a * 10, d)} = ${k * 10}, ${dv(a * 100, d)} = ${Y(k * 100)}.`); },
    4: () => { const ps = sample(P_N2, 4), [n, d] = ps[0], sw = q => (q % 10) * 10 + Math.floor(q / 10), bad = ([a, b]) => { const q = a / b; return `${dv(a, b)} = ${pick([q + 2, q + 1, q - 1, q + 10, sw(q)].filter(v => v !== q && v > 0))}`; };
      return mk('나눗셈 중에서 바르게 계산한 것은 어느 것일까요?', full(n, d), ps.slice(1).map(bad), `${Y(full(n, d))}. 나머지 식을 바르게 계산하면 ${Y(list(ps.slice(1)))}.`); },
    5: () => { let ps; do { ps = sample(P_CT, 4); } while (new Set(ps.map(p => Q(...p))).size < 4);
      const nm = sample(NAMES, 4), q = Q(...ps[0]), ord = shuffle([0, 1, 2, 3]);
      return mk(`${ord.map(i => `${nm[i]}: ${dv(...ps[i])}`).join('\n')}\n몫이 ${q}인 나눗셈을 들고 있는 사람은 누구일까요?`, nm[0], nm.slice(1), `${list(ord.map(i => ps[i]))}이므로 몫이 ${q}인 나눗셈을 들고 있는 사람은 ${Y(nm[0])}.`); },
    6: vert(false),
    7: share([['구슬', '개'], ['사탕', '개'], ['색종이', '장'], ['딱지', '장'], ['연필', '자루'], ['젤리', '개']]),
    8: share([['사과', '개'], ['귤', '개'], ['딸기', '개'], ['밤', '개'], ['방울토마토', '개'], ['쿠키', '개']]),
    9: () => { const ans = pick(P_C2), q = Q(...ans), nearQ = P_C2.filter(p => Q(...p) !== q && Math.abs(Q(...p) - q) <= 12), ws = sample(nearQ.length >= 3 ? nearQ : P_C2.filter(p => Q(...p) !== q), 3), all = shuffle([ans, ...ws]);
      return mk(`몫이 ${q}인 나눗셈은 어느 것일까요?`, dv(...ans), ws.map(p => dv(...p)), `${list(all)}이므로 몫이 ${q}인 나눗셈은 ${dv(ans[0], Y(ans[1]))}.`); },
    10: step2, 11: step2,
    12: () => { const d = R(2, 8), k = R(1, Math.floor(9 / d)), o = pick(range(d + 1, 9).filter(v => v % d)), T0 = d * k * 10, n = T0 + o, A = k * 10, b = Q(o, d), c = o % d, D = A + b, f = a => a.join(', '), A2 = A > 10 ? A - 10 : A + 10;
      return mk(`${dv(T0, d)} = ㉠\n${dv(o, d)} = ㉡ ⋯ ㉢\n${dv(n, d)} = ㉣ ⋯ ㉤\n㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`, f([A, b, c, D, c]),
        shuffle([f([A2, b, c, A2 + b, c]), f([k, b, c, k + b, c]), f([A, b, c, D + 1, c]), f([A, b, c, D, c + 1]), f([A, b + 1, c, D + 1, c]), f([A, b, c, D - 1, c + d])]),
        `${J(n, '은', '는')} ${J(T0, '과', '와')} ${o}의 합이므로 ${dv(n, d)}의 몫과 나머지는 ${dv(T0, d)}${J(o, '과', '와')} ${dv(o, d)}의 몫과 나머지의 합과 같아요. ${full(T0, d)}, ${full(o, d)} → ${full(n, d)}`); },
    13: () => { const d = R(3, 9), q = R(3, 5), r = pick(range(1, d - 1).filter(v => v !== q)), n = d * q + r, f = s => `${dv(n, d)} = ${s}`;
      return mk(`${n}${` − ${d}`.repeat(q)} = ${r}\n위의 뺄셈식을 나눗셈식으로 바르게 나타낸 것은 어느 것일까요?`, f(`${q} ⋯ ${r}`), shuffle([f(r), f(q), f(`${r} ⋯ ${q}`), f(`${r} ⋯ ${r}`), f(`${q - 1} ⋯ ${r}`), f(`${q + 1} ⋯ ${r}`)]),
        `${n}에서 ${J(d, '을', '를')} ${q}번 뺐더니 ${J(r, '이', '가')} 남았어요. → ${Y(full(n, d))}.`); },
    14: () => { const d = R(4, 9), r = R(1, d - 1), a = d * R(3, 9) + r, ns = shuffle([a, ...sample([-3, -2, -1, 1, 2, 3], 3).map(v => a + v)]), nm = sample(NAMES, 4), ok = nm[ns.indexOf(a)];
      return mk(`${ns.map((v, i) => `${nm[i]}: ${v}`).join('\n')}\n${ro(d)} 나누었을 때 나머지가 ${r}인 수를 들고 있는 사람은 누구일까요?`, ok, nm.filter(x => x !== ok), `${ns.map((v, i) => `${nm[i]}: ${full(v, d)}`).join(', ')}이므로 나머지가 ${r}인 수를 들고 있는 사람은 ${Y(ok)}.`); },
    15: () => { const d = R(2, 8), qt = R(1, Math.floor(9 / d)), o = pick(range(1, 9).filter(v => v % d)), n = d * qt * 10 + o, q = Q(n, d), r = n % d;
      return talk(`나눗셈 ${dv(n, d)}에 대하여 바르게 설명한 사람은 누구일까요?`, [`나머지는 ${iya(r)}.`, `몫은 ${iya(q)}.`, '나누어떨어지지 않는 나눗셈이야.', ...(q > 10 ? ['몫은 10보다 커.'] : [])],
        ['몫은 10보다 작아.', '나누어떨어지는 나눗셈이야.', `나머지는 ${iya(r + 1)}.`, `몫은 ${iya(q + pick([-1, 1]))}.`, '나머지는 없어.'], `${full(n, d)}이므로 몫은 ${q}, 나머지는 ${Y(r)}.`); },
    16: () => { const d = R(3, 9), q = R(3, 9), r = R(1, d - 1), n = d * q + r;
      return talk(`${dv(n, d)} = □ ⋯ □\n나눗셈식을 보고 바르게 말한 사람은 누구일까요?`, ['나누어떨어지지 않아.', `몫은 ${q - 1}보다 커.`, `나머지는 ${iya(r)}.`, `몫은 ${iya(q)}.`],
        [`몫은 ${q}보다 커.`, '나머지는 없어.', `몫은 ${q}보다 작아.`, `나머지는 ${iya(r + 1)}.`, '나누어떨어져.'], `${full(n, d)}이므로 몫은 ${q}이고, 나머지는 ${r}이어서 나누어떨어지지 않아요.`); },
    17: () => { const r = pick([1, 1, 2, 2, 3]), same = sample(P_CR.filter(p => p[0] % p[1] === r), 3), odd = pick(P_CR.filter(p => p[0] % p[1] !== r));
      return mk('나눗셈 중에서 나머지가 다른 하나는 어느 것일까요?', dv(...odd), same.map(p => dv(...p)), `${Y(list([...same, odd]))}. 나머지가 다른 하나는 ${dv(odd[0], Y(odd[1]))}.`); },
    18: vert(true),
    19: () => { const [n, d] = pick(P_CR), q = Q(n, d), r = n % d, t = pick(['쿠키', '사탕', '구슬', '젤리', '초콜릿', '딸기', '붙임딱지']), f = (a, b) => `한 명에게 ${a}개씩 줄 수 있고, ${b}개가 남아요.`;
      return mk(`${t} ${n}개를 ${d}명에게 똑같이 나누어 주려고 해요. ${J(t, '을', '를')} 한 명에게 몇 개씩 줄 수 있고, 몇 개가 남는지 바르게 구한 것은 어느 것일까요?`, f(q, r),
        shuffle([[q - 1, r], [q, r + 1], [q, r - 1], [q + 1, r], [q - 1, r + 1], [q + 1, r + 1]].filter(x => x[1] >= 1).map(x => f(...x))), `${full(n, d)}이므로 ${J(t, '을', '를')} 한 명에게 ${q}개씩 줄 수 있고, ${r}개가 남아요.`); },
    20: () => { const d = R(3, 9), q = R(3, 9), r = R(1, d - 1), n = d * q + r, v = [q, r, d, r, n], alt = [[q + 1, q - 1], [r + 1, r - 1], [d + 1, d - 1, q], [r + 1, r - 1], [d * q, n + r, n + 1]];
      const bi = R(0, 4), wv = pick(alt[bi].filter(x => x !== v[bi] && x > 0)), f = (i, x) => `${CIRC[i]} = ${x}`;
      return mk(`${dv(n, d)} = ㉠ ⋯ ㉡\n확인: ㉢ × ${q} = ${d * q}, ${d * q} + ㉣ = ㉤\n㉠~㉤에 알맞은 수 중 잘못된 것은 어느 것일까요?`, f(bi, wv), shuffle([0, 1, 2, 3, 4].filter(i => i !== bi)).map(i => f(i, v[i])),
        `${full(n, d)} → 확인: ${d} × ${q} = ${d * q}, ${d * q} + ${r} = ${Y(n)}. ${CIRC[bi]}에 알맞은 수는 ${Y(v[bi])}.`); },
    21: () => { const used = new Set(), one = () => { let d, q, r, n; do { d = R(2, 9); q = R(12, 99); r = R(1, d - 1); n = d * q + r; } while (n < 100 || n > 999 || used.has(n)); used.add(n); return { d, q, r, n }; };
      const a = one(), bad = () => { const x = one(), c = [[x.q + 1, x.r], [x.q - 1, x.r], ...(x.d >= 3 ? [[x.q, x.r === 1 ? 2 : x.r - 1]] : [])], [q2, r2] = pick(c); return `${dv(x.n, x.d)} = ${q2} ⋯ ${r2}`; };
      return mk('나눗셈의 계산 결과가 맞는지 확인해 보려고 해요. 바르게 계산한 것은 어느 것일까요?', full(a.n, a.d), [bad(), bad(), bad()],
        `나누는 수와 몫의 곱에 나머지를 더하면 나누어지는 수가 되어야 해요. 확인: ${a.d} × ${a.q} = ${a.d * a.q}, ${a.d * a.q} + ${a.r} = ${a.n} → ${Y(full(a.n, a.d))}.`); },
    22: () => { const d = R(3, 9), q = R(11, 19), r = R(1, d - 1), p = d * q, n = p + r;
      return mk(`나눗셈을 하고 계산 결과가 맞는지 확인한 식이에요. (나누는 수 × 몫의 순서로 썼어요.)\n확인: ${d} × ${q} = ${p}, ${p} + ${r} = ${n}\n나눗셈의 몫과 나머지를 차례대로 쓴 것은 어느 것일까요?`, `${q}, ${r}`, shuffle([`${d}, ${q}`, `${d}, ${p}`, `${q}, ${d}`, `${n}, ${d}`, `${p}, ${r}`]),
        `${d} × ${q} = ${p}, ${p} + ${r} = ${n} → ${full(n, d)}. 그래서 몫은 ${q}, 나머지는 ${Y(r)}.`); },
    23: () => { const q = R(30, 97), ok3 = v => v >= 100 && v <= 999, ad = pick(range(2, 9).filter(d => ok3(d * q))), ans = [ad * q, ad];
      const cand = []; for (const off of [-2, -1, 1, 2]) for (let d = 2; d <= 9; d++) if (ok3(d * (q + off))) cand.push([d * (q + off), d]);
      const ws = sample(cand, 3), all = shuffle([ans, ...ws]);
      return mk(`몫이 ${q}인 나눗셈은 어느 것일까요?`, dv(...ans), ws.map(p => dv(...p)), `${list(all)}이므로 몫이 ${q}인 나눗셈은 ${dv(ans[0], Y(ans[1]))}.`); },
    24: () => { let n0, d0; do { [n0, d0] = fig3(); } while (n0 % d0 === 0);
      const r = n0 % d0, ds = range(r + 1, 9).filter(d => d >= 2), d1 = pick(ds.filter(d => d !== d0).length ? ds.filter(d => d !== d0) : ds);
      let n1; do { n1 = d1 * R(Math.ceil(100 / d1), Math.floor((999 - r) / d1)) + r; } while (n1 === n0 || n1 < 100);
      const ws = []; while (ws.length < 3) { const [n, d] = fig3(); if (n % d !== r && n !== n0 && n !== n1 && !ws.some(w => w[0] === n)) ws.push([n, d]); }
      const all = shuffle([[n1, d1], ...ws]);
      return mk(`${dv(n0, d0)}${J(d0, '과', '와').slice(String(d0).length)} 나머지가 같은 나눗셈식은 어느 것일까요?`, dv(n1, d1), ws.map(p => dv(...p)), `${Y(full(n0, d0))}. ${list(all)}이므로 나머지가 같은 나눗셈식은 ${dv(n1, Y(d1))}.`); },
    25: () => { const two = Math.random() < 0.5, g = isTwo => { const d = isTwo ? R(2, 9) : R(2, 8), h = isTwo ? R(1, d - 1) : R(d, 9); return [h * 100 + R(1, 99), d]; };
      const ans = g(two), ws = []; while (ws.length < 3) { const w = g(!two); if (w[0] !== ans[0] && !ws.some(x => x[0] === w[0])) ws.push(w); }
      const h = Math.floor(ans[0] / 100), d = ans[1];
      return mk(`다음 중 몫이 ${two ? '두' : '세'} 자리 수인 나눗셈은 어느 것일까요?`, dv(...ans), ws.map(p => dv(...p)),
        `나누어지는 수의 백의 자리 수가 나누는 수보다 작으면 몫은 두 자리 수이고, 같거나 크면 몫은 세 자리 수예요. ${dv(...ans)}에서 백의 자리 수 ${J(h, '은', '는')} 나누는 수 ${d}보다 ${two ? '작으므로' : h === d ? '작지 않으므로' : '크므로'} 몫이 ${two ? '두' : '세'} 자리 수예요.`); },
    26: () => { let n, d; do { [n, d] = fig3(); } while (n % d === 0 || Math.floor(n / 100) >= d);
      const q = Q(n, d), r = n % d, qt = Math.floor(q / 10), qo = q % 10, h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, f = (a, b) => `몫: ${a}, 나머지: ${b}`;
      const parts = [[h, '백'], [t, '십'], [o, '일']].filter(x => x[0]).map(x => `${x[1]} 모형 ${x[0]}개`).join(', ');
      return mk(`수 모형(${parts})을 ${d}묶음으로 똑같이 나누었더니, 한 묶음에 십 모형 ${qt}개${qo ? `와 일 모형 ${qo}개` : ''}씩 놓이고 일 모형 ${r}개가 남았어요.\n${dv(n, d)}의 몫과 나머지를 바르게 짝 지은 것은 어느 것일까요?`, f(q, r),
        shuffle([f(qt, r), f(qt, r + 1), f(q, r + 1), f(q - 1, r + 2), f(q + 1, r), f(q - 1, r)]), `한 묶음에 십 모형이 ${qt}개${qo ? `, 일 모형이 ${qo}개` : ''}씩이고 일 모형 ${r}개가 남아요. ${full(n, d)}이므로 몫은 ${q}, 나머지는 ${Y(r)}.`); },
    27: () => { const d = R(3, 9), B = 10 * d * R(Math.ceil(14 / d), Math.floor(90 / d)), n = B + pick([-4, -3, -2, -1, 1, 2, 3, 4]), H = Math.round(n / 100) * 100;
      return mk(`${dv(n, J(d, '을', '를'))} 어림하여 계산하려고 해요. 어림셈을 하기 위한 가장 적절한 나눗셈은 어느 것일까요?`, dv(B, d), shuffle([B + 10, B - 10, B + 10 * d, B - 10 * d, H, B + 20, B - 20].filter(v => v >= 100 && v <= 990 && v !== B)).map(v => dv(v, d)),
        `${J(n, '은', '는')} ${J(B, '과', '와')} 가장 가깝고, ${dv(B, d)} = ${ro(B / d)} 쉽게 계산할 수 있어요. 그래서 어림셈을 하기 위한 가장 적절한 나눗셈은 ${dv(B, Y(d))}.`); },
    28: () => { let d, N; do { d = R(2, 9); N = 10 * R(11, 99); } while (N % d);
      const n = N + pick([-4, -3, -2, -1, 1, 2, 3, 4]), ans = N / d, H = Math.round(n / 100) * 100, f = v => `약 ${v}`;
      return mk(`${dv(n, d)}의 몫을 가장 정확하게 어림한 것은 어느 것일까요?`, f(ans), [...(H % d === 0 && H > 0 ? [H / d] : []), ...shuffle([ans + 10, ans - 10, ans + 5, ans - 5, ans + 20])].filter(v => v > 0 && v !== ans).map(f),
        `${J(n, '을', '를')} 몇백몇십으로 어림하면 약 ${Y(N)}. ${dv(N, d)} = ${ans}이므로 ${dv(n, d)}의 몫은 약 ${Y(ans)}.`); },
    29: () => { const [N, d] = pick(pairs(20, 90, (n, dd, t, r) => n % 10 === 0 && r === 0)), n = N + pick([-2, -1, 1, 2].filter(v => N + v <= 99)), ans = N / d, f = v => `약 ${v}`;
      return mk(`${J(n, '을', '를')} 몇십으로 어림하여 계산하면 ${dv(n, J(d, '은', '는'))} 약 얼마일까요?`, f(ans), near(ans, 1, 99).map(f), `${J(n, '은', '는')} 약 ${ro(N)} 어림할 수 있어요. ${dv(n, d)} → ${dv(N, d)} = 약 ${Y(ans)}.`); },
    30: () => { const d = R(3, 9), ans = pick([d, d, d + 1, d + 2]);
      return mk(`어떤 수를 ${ro(d)} 나누었을 때 나머지가 될 수 없는 수는 어느 것일까요?`, ans, sample(range(0, d - 1), 3), `나머지는 나누는 수보다 항상 작아요. 그래서 어떤 수를 ${ro(d)} 나누었을 때 나머지는 ${J(ans, '이', '가')} 될 수 없어요.`); }
  };
  const A = '내림이 없는 (몇십)÷(몇)', B = '내림이 있는 (몇십)÷(몇)', D = '내림이 있는 (몇십몇)÷(몇)', E = '내림이 없고 나머지가 있는 (몇십몇)÷(몇)', F = '내림이 있고 나머지가 있는 (몇십몇)÷(몇)', G = '계산 결과가 맞는지 확인하기', S = ' 실생활 문제 해결하기';
  const META = { 1: [A, 89], 2: [A, 93], 3: [A, 92], 4: ['내림이 없는 (몇십몇)÷(몇)', 86], 5: [B, 89], 6: [B, 84], 7: [B + S, 92], 8: [B + S, 91], 9: [D, 87], 10: [D, 89],
    11: [D, 90], 12: [E, 85], 13: [E, 73], 14: [E, 84], 15: [E + S, 85], 16: [E + S, 84], 17: [F, 81], 18: [F, 83], 19: [F + S, 86], 20: [G, 77],
    21: [G, 79], 22: [G, 69], 23: ['나머지가 없는 (세 자리 수)÷(한 자리 수)', 74], 24: ['나머지가 없는 (세 자리 수)÷(한 자리 수)', 78], 25: ['나머지가 있는 (세 자리 수)÷(한 자리 수)', 82], 26: ['나머지가 있는 (세 자리 수)÷(한 자리 수)', 89], 27: ['나눗셈의 어림셈하기', 83], 28: ['나눗셈의 어림셈하기', 73], 29: ['나눗셈의 어림셈하기', 68], 30: ['나누는 수와 나머지의 관계', 83] };
  return C.unit({ unit: '나눗셈', key: '3-2-1', max: 1000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_2_2;
