// 스쿨 go 문제 생성기 — 초6 2학기 2단원 「소수의 나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-2] 02. 소수의 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 모든 소수는 (자연수, 소수점 아래 자리 수)로 다뤄요. (몫 × 나누는 수)를 자연수로 먼저 만든 다음 소수점 자리만 정해 글자로 바꾸고, 반올림은 자연수 나눗셈으로 자리 숫자를 구해요. 실수 계산은 쓰지 않아요.
const GEN_6_2_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  // fx(605, 2) → 6.05 (끝자리 0을 남겨요), st(1070, 2) → 10.7 (끝자리 0을 지워요), f(714, -1) → 7140
  const fx = (n, p) => { if (!p) return String(n); const s = String(n).padStart(p + 1, '0'); return `${s.slice(0, -p)}.${s.slice(-p)}`; };
  const st = (n, p) => { while (p > 0 && n % 10 === 0) { n /= 10; p--; } return fx(n, p); };
  const f = (n, p) => p < 0 ? String(n * 10 ** -p) : fx(n, p);
  const nz = (lo, hi) => { let v; do { v = R(lo, hi); } while (v % 10 === 0); return v; };   // 끝자리가 0이 아닌 수
  const ro = w => `${w}${'036'.includes(String(w).slice(-1)) ? '으로' : '로'}`;   // 7로 / 3으로 / 0.38로
  const find = (gen, ok, fb) => { for (let i = 0; i < 500; i++) { const v = gen(); if (ok(v)) return v; } return fb; };   // 조건에 맞을 때까지 다시 뽑아요 (끝이 있어요)
  const ex = (N, b, pa, pb) => `${f(N, pa)} ÷ ${f(b, pb)}`;   // 소수점 자리만 바꾼 나눗셈식
  const exs = (N, b, L) => L.map(([pa, pb]) => ex(N, b, pa, pb));
  const SAME = '나누는 수와 나누어지는 수에 같은 수를 곱하면 몫은 변하지 않아요.';
  // 나누어떨어지는 나눗셈: 나누는 수 b(blo~bhi), 몫 q(qlo~qhi), 나누어지는 수 N = b × q (nlo~nhi, 끝자리 0 아님)
  const exact = (blo, bhi, qlo, qhi, nlo, nhi, fb) => find(() => { const b = nz(blo, bhi), q = R(qlo, qhi); return { b, q, N: b * q }; }, v => v.N >= nlo && v.N <= nhi && v.N % 10 !== 0, fb);
  // 자연수의 나눗셈을 이용한 소수의 나눗셈 (7, 8번): N ÷ b = K/10
  const useNat = (blo, bhi, kgen, fb, ask) => () => { const { b, K, N } = find(() => { const b = nz(blo, bhi), K = kgen(); return { b, K, N: K * b / 10 }; }, v => Number.isInteger(v.N) && v.N >= 1000 && v.N <= 9999 && v.N % 10 !== 0, fb);
    const A = fx(N, 2), B = fx(b, 2), ans = st(K, 1);
    return mk(ask(N, b, ans, A, B), ans, shuffle([st(K, 2), String(K), st(K, 3), String(K * 10)]),
      `${SAME} ${A} ÷ ${B} = ${N} ÷ ${b}이므로 몫은 ${Y(ans)}.`); };
  // 몫을 반올림하여 소수 둘째 자리까지 나타내기 (19~21번). 몫 = n × 10^(pb - pn) ÷ b 를 자연수 나눗셈으로 소수 셋째 자리까지 구해요
  const rnd = (n, pn, b, pb) => { const num = n * 10 ** (3 + pb - pn), K3 = Math.floor(num / b), up = K3 % 10 >= 5, K2 = Math.floor(K3 / 10) + (up ? 1 : 0), K1 = Math.floor(K3 / 100) + (Math.floor(K3 / 10) % 10 >= 5 ? 1 : 0);
    return { K3, K2, K1, up, whole: num % b === 0, ok: !(num % b === 0 && K3 % 10 === 0) && K2 % 10 !== 0 && K2 >= 101 && K2 <= 9989 }; };
  const rndQ = (gen, fb, wr) => () => { const v = find(() => { const g = gen(); return { ...g, r: rnd(g.n, g.pn, g.b, g.pb) }; }, x => x.r.ok, fb), { K3, K2, up, whole } = v.r, A = fx(v.n, v.pn), B = fx(v.b, v.pb), d3 = K3 % 10;
    return mk(`${A} ÷ ${B}의 몫을 반올림하여 소수 둘째 자리까지 나타내면 얼마일까요?`, fx(K2, 2), wr(v.r).filter(x => x > 0 && x <= 9999).map(x => fx(x, 2)).concat(fx(v.r.K1, 1)),
      `${A} ÷ ${B} = ${whole ? Y(fx(K3, 3)) : `${fx(K3, 3)}……이에요`}. 소수 셋째 자리 숫자가 ${d3}이므로 ${up ? '올려서' : '버려서'} ${Y(fx(K2, 2))}.`); };
  // 몫을 자연수까지 구하고 남는 양 (22~25번): 나누어지는 수 A = d × q + r/10, 틀린 나머지 r2
  const rem = (qlo, qhi) => { const d = R(2, 9), q = R(qlo, qhi), r = nz(1, d * 10 - 1), r2 = r >= 10 ? r - 10 : r + 10; return { d, q, r, r2, A: fx(d * q * 10 + r, 1) }; };
  // 곱셈을 이용한 어림 (28, 29번)
  const near = (b, m, sg) => { let dl = R(Math.ceil(b / 2), b * 4); if ((b * m * 10 + sg * dl) % 10 === 0) dl++; return b * m * 10 + sg * dl; };

  const T = {
    1: () => { const b = R(2, 9), q = find(() => R(2, 12), v => (v * b) % 10 !== 0 && v * b > 10, 7), N = q * b, A = fx(N, 1), ans = 2 * N + b + q;
      return mk(`㉠, ㉡, ㉢, ㉣에 알맞은 수의 합은 얼마일까요?\n${A} ÷ 0.${b} = (10분의 ㉠) ÷ [${b}/10] = ㉡ ÷ ㉢ = ㉣`, ans, [st(N + 10 * (N + b + q), 1), N + b + q, 2 * N + 10 + q, ...shuffle([ans + 10, ans - 10, ans + N])],
        `${A} ÷ 0.${b} = [${N}/10] ÷ [${b}/10] = ${N} ÷ ${b} = ${q}이므로 ㉠ = ${N}, ㉡ = ${N}, ㉢ = ${b}, ㉣ = ${Y(q)}. 합은 ${N} + ${N} + ${b} + ${q} = ${Y(ans)}.`); },
    2: () => { const N = nz(101, 999), d = R(2, 9), A = ex(N, d, 1, 1);
      return mk(`${J(A, '을', '를')} 계산하기 위해 소수점을 바르게 옮긴 것은 어느 것일까요?`, ex(N, d, 0, 0), shuffle(exs(N, d, [[2, 1], [0, 1], [2, 0], [1, 0]])),
        `나누어지는 수와 나누는 수에 각각 10을 곱하여 자연수의 나눗셈으로 고쳐 계산해요. ${A} = ${ex(N, d, 0, 0)}`); },
    3: () => { const { b, N } = exact(2, 9, 12, 499, 101, 999, { b: 6, q: 119, N: 714 }), A = ex(N, b, 1, 1);
      return mk(`${J(A, '과', '와')} 몫이 같은 나눗셈은 어느 것일까요?`, ex(N, b, 0, 0), shuffle(exs(N, b, [[-1, 0], [0, 1], [1, 2], [2, 1]])),
        `${SAME} ${A} = ${ex(N, b, 0, 0)}`); },
    4: () => { const { a, b, K } = find(() => { const a = nz(11, 99), b = nz(11, 99); return { a, b, K: a * 100 / b }; }, v => Number.isInteger(v.K) && v.K >= 101 && v.K <= 999, { a: 45, b: 36, K: 125 }), ans = st(K, 2);
      return mk(`자연수의 나눗셈을 이용하여 소수의 나눗셈을 계산하려고 해요.\n${a} ÷ ${b} = ${ans}  →  ${fx(a, 1)} ÷ ${fx(b, 1)} = □\n□ 안에 알맞은 수는 얼마일까요?`, ans, shuffle([st(K, 1), st(K, 0), st(K, 3), st(K, 4)]),
        `${fx(a, 1)} ÷ ${fx(b, 1)}의 나누는 수와 나누어지는 수에 똑같이 10을 곱하면 ${a} ÷ ${Y(b)}. ${a} ÷ ${b} = ${ans}이므로 ${fx(a, 1)} ÷ ${fx(b, 1)} = ${Y(ans)}.`); },
    5: () => { const { b, q, N } = exact(101, 499, 2, 9, 201, 999, { b: 316, q: 3, N: 948 }), pr = (x, y) => `${x}, ${y}`;
      return mk(`${N} ÷ ${b} = ${q}임을 이용하여 □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${fx(N, 2)} ÷ ${fx(b, 2)} = □\n${fx(N, 1)} ÷ ${fx(b, 1)} = □`, pr(q, q), shuffle([pr(q, q * 10), pr(st(q, 1), q), pr(st(q, 2), st(q, 1)), pr(q, st(q, 1)), pr(q * 100, q * 10)]),
        `나누는 수와 나누어지는 수에 각각 100 또는 10을 곱하면 모두 ${N} ÷ ${J(b, '이', '가')} 되므로 두 나눗셈의 몫은 모두 ${Y(q)}.`); },
    6: () => { const { b, N } = exact(11, 49, 11, 89, 101, 999, { b: 12, q: 14, N: 168 }), A = ex(N, b, 2, 2), ok = pick([[0, 0], [1, 1]]);
      return mk(`${J(A, '과', '와')} 몫이 같은 나눗셈은 어느 것일까요?`, ex(N, b, ...ok), shuffle(exs(N, b, [[1, 2], [1, 0], [0, 2], [0, 1], [2, 1], [2, 0]])),
        `${SAME} ${A} = ${ex(N, b, 1, 1)} = ${ex(N, b, 0, 0)}`); },
    7: useNat(101, 199, () => R(1, 9) * 100 + R(1, 9), { b: 148, K: 605, N: 8954 },
      (N, b, ans, A, B) => `${N} ÷ ${b} = ${J(ans, '을', '를')} 이용하여 □ 안에 알맞은 수를 구하면 얼마일까요?\n${A} ÷ ${B} = □`),
    8: useNat(201, 299, () => R(1, 3) * 100 + R(1, 9) * 10 + R(1, 9), { b: 226, K: 185, N: 4181 },
      (N, b, ans, A, B) => `자연수의 나눗셈을 이용하여 소수의 나눗셈을 계산하려고 해요.\n${N} ÷ ${b} = ${ans}\n${A} ÷ ${B}의 몫은 얼마일까요?`),
    9: () => { const N = nz(101, 999), b = nz(11, 99), A = ex(N, b, 2, 1), ok = pick([[1, 0], [0, -1]]);
      return mk(`나눗셈의 소수점을 바르게 옮긴 것은 어느 것일까요?\n${A}`, ex(N, b, ...ok), shuffle(exs(N, b, [[0, 2], [1, 1], [3, 0], [0, 0], [2, 0]])),
        `나누는 수와 나누어지는 수의 소수점을 똑같이 옮겨서 계산해야 해요. ${A} = ${ex(N, b, 1, 0)} = ${ex(N, b, 0, -1)}`); },
    10: () => { const { b, N } = exact(101, 299, 11, 49, 1001, 9999, { b: 123, q: 12, N: 1476 }), v = (pb, pa) => `${f(b, pb)} ) ${f(N, pa)}`;
      return mk(`${fx(N, 2)} ÷ ${J(fx(b, 1), '을', '를')} 세로로 계산하려고 해요.\n${v(1, 2)}\n소수점을 바르게 옮긴 것은 어느 것일까요?`, v(0, 1), shuffle([v(0, 0), v(0, 2), v(2, 1), v(0, 3), v(1, 1)]),
        `나누는 수가 자연수가 되려면 소수점을 오른쪽으로 한 자리 옮겨야 하므로 나누어지는 수의 소수점도 오른쪽으로 한 자리 옮겨요. → ${v(0, 1)}`); },
    11: () => { const L = sample(Array.from({ length: 78 }, (_, i) => i + 12).filter(v => v % 10), 4).map(q => { const b = pick([R(2, 9), nz(12, 89)]); return { q, b, N: q * b }; }), o = L[0];
      const head = v => `${st(v.N, 2)} ÷ ${fx(v.b, 1)}`, bad = `${head(o)} = ${pick([st(o.q, 2), String(o.q)])}`;
      return mk('다음 중 계산이 잘못된 것은 어느 것일까요?', bad, L.slice(1).map(v => `${head(v)} = ${st(v.q, 1)}`),
        `${head(o)} = ${st(o.N, 1)} ÷ ${o.b} = ${Y(st(o.q, 1))}. 그래서 계산이 잘못된 것은 「${bad}」${C.hasBat(bad) ? '이에요' : '예요'}.`); },
    12: () => { const { b: d, q, N } = exact(2, 9, 11, 99, 11, 891, { b: 5, q: 25, N: 125 }), A = fx(N, 2), ans = st(q, 1);
      return mk(`빈칸에 알맞은 수는 얼마일까요?\n${A}  —( ÷ 0.${d} )→  □`, ans, [st(q, 2), String(q), ...shuffle([String(q * 10), st(q + 10, 1), st(q - 10, 1)])],
        `${A} ÷ 0.${d} = ${fx(N, 1)} ÷ ${d} = ${Y(ans)}.`); },
    13: () => { const DV = [[45, 1], [75, 1], [65, 1], [25, 1], [15, 1], [35, 1], [5, 1], [55, 1], [12, 1], [24, 1], [8, 1], [25, 2], [75, 2], [125, 2]], used = new Set();
      const one = Q => { for (const [b, p] of shuffle(DV)) { const t = 10 ** p, N = Q * b / t; if (used.has(b + '/' + p) || !Number.isInteger(N) || N < 2 || N * t > 9999) continue; used.add(b + '/' + p); return { s: `${N} ÷ ${fx(b, p)}`, w: `${N} ÷ ${fx(b, p)} = ${N * t} ÷ ${b} = ${Q}` }; } throw new Error('나눗셈을 못 만들었어요'); };
      const Q0 = pick([4, 6, 8, 12]), [Q1, Q2] = sample([Q0 * 10, Q0 * 5, Q0 * 2, Q0 + 2], 2), LB = ['㉠', '㉡', '㉢', '㉣'];
      const E = shuffle([{ ...one(Q0), ok: 1 }, { ...one(Q0), ok: 1 }, one(Q1), one(Q2)]), P = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([x, y]) => ({ s: `${LB[x]}, ${LB[y]}`, ok: E[x].ok && E[y].ok })), ans = P.find(v => v.ok).s;
      return mk(`다음 중 몫이 같은 두 나눗셈을 찾아 기호를 쓴 것은 어느 것일까요?\n${E.map((v, i) => `${LB[i]} ${v.s}`).join('\n')}`, ans, shuffle(P.filter(v => !v.ok).map(v => v.s)),
        `${E.map((v, i) => `${LB[i]} ${v.w}`).join(', ')}. 몫이 같은 두 나눗셈은 ${ans}이에요.`); },
    14: () => { const N = nz(11, 99), b = nz(101, 999), v = (pb, pa) => `${f(b, pb)} ) ${f(N, pa)}`;
      return mk(`${N} ÷ ${J(fx(b, 2), '을', '를')} 세로로 계산하려고 해요.\n${v(2, 0)}\n소수점을 바르게 옮긴 것은 어느 것일까요?`, v(0, -2), shuffle([v(0, 0), v(0, -1), v(0, 1), v(1, -2), v(2, -2)]),
        `나누는 수가 자연수가 되도록 소수점을 오른쪽으로 두 자리 옮기므로 나누어지는 수의 소수점도 오른쪽으로 두 자리 옮겨요. 옮길 자리가 없으면 0을 붙여요. → ${v(0, -2)}`); },
    15: () => { const { b: d, N: M } = exact(2, 9, 2, 9, 12, 81, { b: 9, q: 8, N: 72 }), base = ex(M, d, -1, 0), ok = pick([[0, 1], [1, 2]]);
      return mk(`몫이 ${J(base, '과', '와')} 같은 것은 어느 것일까요?`, ex(M, d, ...ok), shuffle([...exs(M, d, [[0, 2], [2, 2], [1, 3], [1, 1], [0, 0]]), `${fx(d, 1)} ÷ ${fx(M, 1)}`]),
        `나누는 수를 자연수가 되게 고쳐 ${J(base, '이', '가')} 되는 것을 찾아요. ${ex(M, d, ...ok)} = ${base}`); },
    16: () => { const { b, N } = exact(101, 499, 11, 89, 1001, 9999, { b: 318, q: 27, N: 8586 }), A = ex(N, b, 3, 2), ok = pick([[1, 0], [2, 1]]);
      return mk(`${J(A, '과', '와')} 몫이 같은 것은 어느 것일까요?`, ex(N, b, ...ok), shuffle(exs(N, b, [[0, 0], [2, 3], [3, 1], [2, 0], [1, 1], [3, 3]])),
        `${SAME} ${A} = ${ex(N, b, 2, 1)} = ${ex(N, b, 1, 0)}`); },
    17: () => { const { b, N } = exact(11, 49, 11, 89, 101, 999, { b: 16, q: 37, N: 592 }), A = ex(N, b, 2, 2);
      return mk(`다음 나눗셈과 몫이 같은 것은 어느 것일까요?\n${A}`, ex(N, b, 0, 0), shuffle(exs(N, b, [[1, 0], [-1, 0], [2, 1], [1, 2], [0, 1]])),
        `나누는 수가 자연수가 되도록 나누어지는 수와 나누는 수의 소수점을 오른쪽으로 같은 자리만큼씩 옮겨요. ${A} = ${ex(N, b, 0, 0)}`); },
    18: () => { const { b, N } = exact(11, 49, 11, 89, 101, 999, { b: 17, q: 34, N: 578 }), A = ex(N, b, 2, 1);
      return mk(`다음 중 ${J(A, '과', '와')} 몫이 같은 것은 어느 것일까요?`, ex(N, b, 1, 0), shuffle(exs(N, b, [[3, 0], [2, 0], [0, 0], [-1, 0]])),
        `나누는 수를 10배 하면 나누어지는 수도 10배 해야 몫이 같아요. ${A} = ${ex(N, b, 1, 0)}`); },
    19: rndQ(() => ({ n: nz(1001, 9999), pn: 2, b: nz(11, 99), pb: 1 }), { n: 5936, pn: 2, b: 82, pb: 1, r: { K3: 7239, K2: 724, K1: 72, up: true, whole: false } },
      r => [r.K2 + (r.up ? -1 : 1), ...shuffle([r.K2 + 10, r.K2 - 10, r.K2 + 100, r.K2 - 100])]),
    20: rndQ(() => ({ n: nz(101, 999), pn: 1, b: R(2, 9), pb: 1 }), { n: 257, pn: 1, b: 8, pb: 1, r: { K3: 32125, K2: 3213, K1: 321, up: true, whole: true } },
      r => shuffle([r.K2 + 100, r.K2 - 100, r.K2 + 200, r.K2 - 200, r.K2 + 300])),
    21: rndQ(() => ({ n: nz(1001, 9999), pn: 2, b: nz(11, 99), pb: 1 }), { n: 6236, pn: 2, b: 79, pb: 1, r: { K3: 7893, K2: 789, K1: 79, up: false, whole: false } },
      r => [r.K2 + (r.up ? -1 : 1), r.K2 + (r.up ? 1 : -1), ...shuffle([r.K2 + 2, r.K2 - 2])]),
    22: () => { const { d, q, r, A } = rem(2, 9), t = (x, y, z) => `${x}, ${y}, ${z}`, R1 = st(r, 1);
      return mk(`${A} ÷ ${d}의 몫을 자연수 부분까지 구하고 나머지를 알아보려고 해요.\n몫: ㉠\n${d} × ㉠ = ㉡\n${A} - ㉡ = ㉢ (나머지)\n㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, t(q, d * q, R1),
        shuffle([t(st(q, 1), st(d * q, 1), R1), t(q, d * q, r), t(q, d * q, fx(r, 2)), t(q, st(d * q, 1), R1), t(st(q, 1), d * q, R1)]),
        `${A} ÷ ${d}의 몫을 자연수 부분까지 구하면 ${q}이고, ${d} × ${q} = ${d * q}, ${A} - ${d * q} = ${R1}이므로 나머지는 ${Y(R1)}.`); },
    23: () => { const { d, q, r, r2, A } = rem(3, 12), t = (x, y) => `몫: ${x}, 나머지: ${y}`, R1 = st(r, 1);
      return mk(`${A} ÷ ${d}의 몫을 자연수까지 구했을 때 몫과 나머지를 바르게 구한 것은 어느 것일까요?`, t(q, R1), shuffle([t(q, st(r2, 1)), t(q - 1, R1), t(q - 1, st(r2, 1)), t(q, fx(r, 2)), t(q, r)]),
        `${A} ÷ ${d}의 몫을 자연수까지 구하면 ${q}이고, ${A} - ${d * q} = ${J(R1, '이', '가')} 남아요. 나머지의 소수점은 나누어지는 수의 소수점 위치에 맞추어 찍어요.`); },
    24: () => { const { d, q, r, r2, A } = rem(2, 9), [it, box] = pick([['사과', '상자'], ['감자', '상자'], ['고구마', '상자'], ['쌀', '봉지'], ['밀가루', '봉지'], ['콩', '자루']]), t = (x, y) => `${x}${box}, ${y} kg`, R1 = st(r, 1);
      return mk(`${it} ${A} kg을 한 ${box}에 ${d} kg씩 나누어 담으려고 해요.\n나누어 담을 수 있는 ${box} 수와 남는 ${it}의 무게를 차례로 쓴 것은 어느 것일까요?`, t(q, R1), shuffle([t(q + 1, R1), t(q, st(r2, 1)), t(q + 1, st(r2, 1)), t(q, fx(r, 2)), t(q - 1, R1)]),
        `${A}에서 ${J(d, '을', '를')} ${q}번 빼면 ${J(R1, '이', '가')} 남아요. 따라서 ${q}${box}에 나누어 담을 수 있고, 남는 ${J(it, '은', '는')} ${R1} kg이에요.`); },
    25: () => { const { d, q, r, r2, A } = rem(3, 6), t = (x, y) => `▲: ${x}, ■: ${y}`, R1 = st(r, 1), chain = `${A}${` - ${d}`.repeat(q)}`;
      return mk(`▲와 ■에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${chain} = ■\n→ ${A}에서 ${J(d, '을', '를')} ▲번 빼면 ■가 남아요.`, t(q, R1), shuffle([t(q + 1, R1), t(q, st(r2, 1)), t(q + 1, st(r2, 1)), t(q, fx(r, 2)), t(q - 1, R1)]),
        `${chain} = ${Y(R1)}. → ${A}에서 ${J(d, '을', '를')} ${q}번 빼면 ${J(R1, '이', '가')} 남아요.`); },
    26: () => { const A = pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 48, 54, 56, 63, 72]), [b1, b2] = sample([2, 3, 4, 5, 6, 7, 8, 9].filter(d => A % d === 0), 2), b3 = pick([b1, b2]), A3 = A + pick([-1, 1]) * b3;
      const dec = x => st(x * 100 + pick([-1, 1]) * pick([R(1, 4) * 10, nz(2, 39)]), 2), LB = ['㉠', '㉡', '㉢'], RB = ['가', '나', '다'];
      const Lf = shuffle([[A, b1], [A, b2], [A3, b3]]).map(([x, y]) => ({ k: `${x} ÷ ${y}`, s: `${dec(x)} ÷ ${dec(y)}` })), Rt = shuffle(Lf.map(v => v.k));
      const line = pm => pm.map((j, i) => `${LB[i]} → ${RB[j]}`).join(', '), ok = Lf.map(v => Rt.indexOf(v.k));
      return mk(`어림셈을 하기 위한 식을 찾아 바르게 이은 것은 어느 것일까요?\n${Lf.map((v, i) => `${LB[i]} ${v.s}`).join('\n')}\n${Rt.map((s, i) => `${RB[i]}: ${s}`).join('    ')}`, line(ok), shuffle([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(line)),
        `소수를 반올림하여 자연수로 나타내면 ${Lf.map(v => `${v.s} → ${v.k}`).join(', ')}처럼 어림할 수 있어요.`); },
    27: () => { const { b, k } = find(() => ({ b: R(2, 9), k: R(2, 9) }), v => v.b * v.k >= 10, { b: 9, k: 3 }), M = b * k, A = fx(M * 10 + pick([-1, 1]) * R(1, 4), 1), B = fx(b * 10 + pick([-1, 1]) * R(1, 4), 1);
      const ns = sample(NAMES, 4), vs = shuffle([String(k), st(k, 1), String(k * 10), st(k, 2)]), who = ns[vs.indexOf(String(k))];
      return mk(`네 친구가 ${A} ÷ ${B}의 몫을 어림셈으로 구했어요.\n어림셈으로 몫을 바르게 구한 친구는 누구일까요?\n${ns.map((n, i) => `${n}: 어림셈으로 구했더니 몫이 약 ${Y(vs[i]).replace(/에요$/, '야').replace(/예요$/, '야')}.`).join('\n')}`, who, ns.filter(n => n !== who),
        `${J(A, '을', '를')} ${ro(M)}, ${J(B, '을', '를')} ${ro(b)} 어림하면 ${A} ÷ ${B}의 몫은 ${M} ÷ ${b} = ${ro(k)} 어림할 수 있어요. 바르게 구한 친구는 ${Y(who)}.`); },
    28: () => { const b = nz(12, 98), k = R(3, 7), j = R(0, 3), m = k - 1 + j, sg = j === 0 ? 1 : j === 3 ? -1 : pick([-1, 1]), N = near(b, m, sg), A = fx(N, 2), B = fx(b, 1), pd = x => st(b * x, 1);
      return mk(`곱셈을 이용하여 ${A} ÷ ${B}의 몫을 어림하려고 해요.\n${[0, 1, 2, 3].map(i => `${B} × ${k - 1 + i} = ${pd(k - 1 + i)}`).join('\n')}\n${A} ÷ ${B}의 몫은 어느 수에 가장 가까울까요?`, m, [0, 1, 2, 3].map(i => k - 1 + i),
        `${J(A, '은', '는')} 네 곱 중 ${B} × ${m} = ${pd(m)}에 가장 가까워요. 따라서 ${A} ÷ ${B}의 몫은 ${m}에 가장 가까워요.`); },
    29: () => { const b = nz(12, 98), k = R(3, 7), hi = Math.random() < 0.5, m = hi ? k + 1 : k, N = near(b, m, hi ? -1 : 1), A = fx(N, 2), B = fx(b, 1), pd = x => st(b * x, 1);
      return mk(`곱셈을 이용하여 ${A} ÷ ${B}의 몫을 어림하려고 해요.\n${B} × ${k} = ${pd(k)}\n${B} × ${k + 1} = ${pd(k + 1)}\n${A} ÷ ${B}의 몫은 어느 자연수에 더 가까울까요?`, m, [k - 1, k, k + 1, k + 2],
        `${J(A, '은', '는')} ${J(pd(k), '과', '와')} ${pd(k + 1)} 중 ${pd(m)}에 더 가까운 수예요. ${B} × ${m} = ${pd(m)}이므로 ${A} ÷ ${B}의 몫은 ${m}에 더 가까워요.`); },
    30: () => { const { b, N } = exact(101, 999, 2, 9, 1001, 9999, { b: 625, q: 7, N: 4375 }), pb = pick([0, 0, 1]), A = fx(N, 2), B = fx(b, 2), ans = fx(N, pb), tm = pb ? 10 : 100;
      return mk(`□ 안에 알맞은 수는 어느 것일까요?\n${A} ÷ ${B} = □ ÷ ${fx(b, pb)}`, ans, shuffle([0, 1, 2, 3, 4].filter(p => p !== pb).map(p => fx(N, p))),
        `나누는 수 ${J(B, '이', '가')} ${ro(fx(b, pb))} ${tm}배가 되었으므로 나누어지는 수도 ${tm}배가 되어야 해요. ${A}의 ${tm}배는 ${Y(ans)}.`); }
  };
  const A1 = '(소수 한 자리 수)÷(소수 한 자리 수)', A5 = '(소수 두 자리 수)÷(소수 두 자리 수)', A9 = '자릿수가 다른 (소수)÷(소수) 알아보기', A13 = '(자연수)÷(소수 두 자리 수)', A15 = '나누어지는 수, 나누는 수, 몫의 관계', A19 = '몫을 반올림하여 나타내기', A22 = '나누어 주고 남는 양 알아보기', A26 = '소수의 나눗셈의 어림셈하기';
  const META = { 1: [A1, 91], 2: [A1, 92], 3: [A1, 93], 4: [A1, 82], 5: [A5, 93], 6: [A5, 93], 7: [A5, 76], 8: [A5, 79], 9: [A9, 84], 10: [A9, 83],
    11: [A9, 82], 12: [A9, 88], 13: [A13, 81], 14: [A13, 81], 15: [A15, 83], 16: [A15, 81], 17: [A15, 90], 18: [A15, 84], 19: [A19, 85], 20: [A19, 90],
    21: [A19, 74], 22: [A22, 87], 23: [A22, 91], 24: [A22, 91], 25: [A22, 89], 26: [A26, 89], 27: [A26, 87], 28: [A26, 85], 29: [A26, 81], 30: ['모르는 수 구하기', 91] };
  return C.unit({ unit: '소수의 나눗셈', key: '6-2-1', max: 10000, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_2_2;
