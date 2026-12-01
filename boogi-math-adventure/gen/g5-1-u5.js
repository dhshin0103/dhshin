// 스쿨 go 문제 생성기 — 초5 1학기 5단원 「분수의 덧셈과 뺄셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-1] 05. 분수의 덧셈과 뺄셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 분수는 [3/4], 대분수는 1[3/4]처럼 써요. 계산은 분자·분모 정수로 정확히 하고, 답은 기약분수(1보다 크면 대분수)로 나타내요.
// 보기는 모두 기약분수 꼴로 만들고, 값이 정답과 같은 오답은 곱셈 비교(n1×d2 = n2×d1)로 걸러요.
const GEN_5_1_5 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const F = (n, d) => `[${n}/${d}]`;
  const M = (w, n, d) => w ? (n ? `${w}[${n}/${d}]` : `${w}`) : `[${n}/${d}]`;   // 대분수 (자연수 부분이 0이면 진분수, 분자가 0이면 자연수)
  const U = (n, d) => M(Math.floor(n / d), n % d, d);   // n/d를 약분하지 않고 대분수로
  const S = (n, d) => { const k = gcd(n, d); return U(n / k, d / k); };   // n/d를 기약분수(대분수)로
  const Ms = t => M(t[0], t[1], t[2]);   // 항 [자연수, 분자, 분모]
  const sym = sg => sg > 0 ? '+' : '-';
  // 분수는 「7분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const tail = s => { const m = /\[(\d+)\/\d+\]$/.exec(String(s)); return m ? m[1] : String(s); };
  const jo = (s, a, b) => `${s}${C.hasBat(tail(s)) ? a : b}`;
  const ye = s => jo(s, '이에요', '예요');
  const chain = st => st.filter((s, i) => i === 0 || s !== st[i - 1]).join(' = ');

  // 분모 쌍 (최소공배수 60 이하)
  const PAIRS = []; for (let a = 2; a <= 15; a++) for (let b = 2; b <= 15; b++) if (a !== b && lcm(a, b) <= 60) PAIRS.push([a, b]);
  const CO = PAIRS.filter(([a, b]) => gcd(a, b) === 1);   // 서로 공약수가 1뿐인 분모
  const DIV = PAIRS.filter(([a, b]) => a % b === 0 || b % a === 0);   // 한 분모가 다른 분모의 배수
  const SH = PAIRS.filter(([a, b]) => gcd(a, b) > 1 && a % b && b % a);   // 공약수가 있는 분모
  const NC = [...SH, ...DIV];
  const pr = d => pick(range(1, d - 1).filter(n => gcd(n, d) === 1));   // 기약 진분수의 분자

  // 두 항의 계산: 통분 → (받아올림·받아내림) → 기약분수. V/L이 계산 결과예요
  const mop = (x, y, sg) => { const [w1, n1, d1] = x, [w2, n2, d2] = y, L = lcm(d1, d2), a = n1 * L / d1, b = n2 * L / d2, V = w1 * L + a + sg * (w2 * L + b), ex = `${Ms(x)} ${sym(sg)} ${Ms(y)}`;
    if (V <= 0) return { V, L };
    const st = [ex, `${M(w1, a, L)} ${sym(sg)} ${M(w2, b, L)}`];
    if (sg > 0) st.push(M(w1 + w2, a + b, L)); else if (a < b) st.push(`${M(w1 - 1, a + L, L)} - ${M(w2, b, L)}`);
    st.push(U(V, L), S(V, L));
    const k = gcd(V, L);
    return { x, y, sg, L, a, b, V, ex, s: S(V, L), why: chain(st), t: [Math.floor(V / L), (V % L) / k, L / k] }; };
  // 조건에 맞는 두 항의 식 (결과가 자연수가 되는 것은 빼요)
  const gen = (pool, sg, cond, ws) => { for (;;) { const [d1, d2] = pick(pool), [w1, w2] = ws ? ws() : [0, 0], r = mop([w1, pr(d1), d1], [w2, pr(d2), d2], sg);
    if (r.V > 0 && r.V % r.L !== 0 && cond(r)) return r; } };
  const lt = r => r.a + r.b < r.L, gt = r => r.a + r.b > r.L, noBo = r => r.a > r.b, bo = r => r.a < r.b;
  const wAdd = hi => () => [R(1, hi), R(1, hi)];
  const wSub = (lo, hi, gap) => () => { const w1 = R(lo, hi); return [w1, R(1, w1 - gap)]; };
  const wOne = () => { const w = R(1, 5); return [w + 1, w]; };   // 자연수 부분의 차가 1
  // 세 분수의 계산 (앞에서부터 차례로)
  const tri = (sg1, sg2, ws) => { for (;;) { const L0 = pick([12, 18, 20, 24, 30]), ds = sample(range(2, L0).filter(v => L0 % v === 0), 3), w = ws ? ws() : [0, 0, 0], ts = ds.map((d, i) => [w[i], pr(d), d]);
    const r1 = mop(ts[0], ts[1], sg1); if (r1.V <= 0 || r1.V % r1.L === 0) continue;
    const r2 = mop(r1.t, ts[2], sg2); if (r2.V <= 0 || r2.V % r2.L === 0) continue;
    return { ts, r1, r2, V: r2.V, L: r2.L, s: r2.s, ex: `${Ms(ts[0])} ${sym(sg1)} ${Ms(ts[1])} ${sym(sg2)} ${Ms(ts[2])}`, why: `${r1.why}, ${r2.why}`,
      short: `(${r1.ex}) ${sym(sg2)} ${Ms(ts[2])} = ${r2.ex} = ${r2.s}` }; } };
  const distinct = (n, f) => { for (;;) { const a = Array.from({ length: n }, f); if (new Set(a.map(o => o.ex)).size === n) return a; } };

  // 값을 고르는 문제: 정답 V/L, 오답은 [분자, 분모] 쌍 (값이 정답과 같으면 빼요)
  const val = (q, V, L, extra, e) => mk(q, S(V, L), [...extra, ...shuffle([[V + 1, L], [V - 1, L], [V + L, L], [V - L, L], [V + 2, L], [V - 2, L]])].filter(([n, d]) => n > 0 && n * L !== V * d).map(([n, d]) => S(n, d)), e);
  const naive = r => [(r.x[0] + r.sg * r.y[0]) * (r.x[2] + r.y[2]) + r.x[1] + r.y[1], r.x[2] + r.y[2]];   // 분자끼리, 분모끼리 더한 실수
  // 틀린 계산 결과
  const wrongS = o => S(pick([o.V + 1, o.V - 1, o.V + o.L, o.V - o.L, o.V + 2].filter(v => v > 0 && v % o.L !== 0)), o.L);
  const line = (o, s) => `${o.ex} = ${s}`;

  // 공통분모 문제
  const cms = L => [L, 2 * L, 3 * L];
  const nonCM = (d1, d2, L) => shuffle([...new Set([...range(1, 12).flatMap(k => [d1 * k, d2 * k]), d1 + d2, L + d1, L + d2])].filter(v => v % L !== 0 && v <= 200));
  const cmWhy = r => `공통분모가 될 수 있는 수는 ${J(r.x[2], '과', '와')} ${r.y[2]}의 공배수인 ${cms(r.L).join(', ')}, …예요.`;
  const cdCan = (pool, sg, cond, ws) => () => { const r = gen(pool, sg, cond, ws), ans = r.L * R(1, 3);
    return mk(`${jo(r.ex, '을', '를')} 계산할 때 공통분모가 될 수 있는 수는 어느 것일까요?`, ans, nonCM(r.x[2], r.y[2], r.L), `${cmWhy(r)} 그래서 알맞은 수는 ${Y(ans)}.`); };
  const cdNot = (pool, sg, cond, ws) => () => { const r = gen(pool, sg, cond, ws), ans = nonCM(r.x[2], r.y[2], r.L)[0];
    return mk(`${jo(r.ex, '을', '를')} 계산할 때 공통분모가 될 수 없는 수는 어느 것일까요?`, ans, cms(r.L), `${cmWhy(r)} ${J(ans, '은', '는')} 공배수가 아니므로 공통분모가 될 수 없어요.`); };
  const cdBest = () => { const r = gen(SH, -1, noBo), d1 = r.x[2], d2 = r.y[2], L = r.L;
    return mk(`${jo(r.ex, '을', '를')} 계산하려고 해요. 공통분모를 얼마로 하는 것이 계산이 가장 간단할까요?`, L, shuffle([d1 * d2, 2 * L, 3 * L, gcd(d1, d2), d1 + d2]),
      `${J(d1, '과', '와')} ${d2}의 최소공배수인 ${J(L, '을', '를')} 공통분모로 하여 통분하면 계산이 가장 간단해요.`); };
  // 바르게 계산한 것 찾기
  const rightOne = mkLines => () => { const os = mkLines(), ok = os[0];
    return mk('다음 중 바르게 계산한 것은 어느 것일까요?', line(ok, ok.s), os.slice(1).map(o => line(o, Math.random() < 0.4 && o.sg > 0 ? Ms([o.x[0] + o.y[0], o.x[1] + o.y[1], o.x[2] + o.y[2]]) : wrongS(o))),
      `통분한 뒤 자연수는 자연수끼리, 분수는 분수끼리 더해요. ${ye(ok.why)}.`); };
  // 계산 결과가 진분수인 것 찾기
  const properOne = (okF, badFs) => () => { const [ok, ...bad] = distinct(4, (() => { let i = 0; const fs = [okF, ...sample(badFs, 3)]; return () => fs[i++ % 4](); })());
    return mk('계산 결과가 진분수인 것은 어느 것일까요?', ok.ex, bad.map(o => o.ex), `${jo(ok.why, '이고', '이고')} 1보다 작으므로 진분수예요. 나머지 식의 계산 결과는 모두 1보다 커요.`); };
  const bigAdd = () => gen(PAIRS, 1, gt), bigSubNo = () => gen(PAIRS, -1, noBo, wOne), bigSubBo = () => gen(PAIRS, -1, bo, () => { const w = R(1, 4); return [w + 2, w]; }), bigMix = () => gen(PAIRS, 1, lt, wAdd(2));
  const calc = (pool, sg, cond, ws, q, tip, extra) => () => { const r = gen(pool, sg, cond, ws);
    return val(`${q}\n${r.ex}`, r.V, r.L, extra(r).filter(([n]) => n > 0), `${tip} ${ye(r.why)}.`); };

  const T = {
    1: () => { const r = gen(CO.filter(([a, b]) => a * b <= 24), 1, lt), [, n1, d1] = r.x, [, n2, d2] = r.y, { a, b, L } = r, bar = (n, d) => `${F(n, d)}: ${rp('🟨', n)}${rp('⬜', d - n)}`;
      return mk(`${jo(r.ex, '을', '를')} 그림으로 나타내려고 해요.\n${bar(n1, d1)}\n${bar(n2, d2)}\n전체를 똑같이 ${L}칸으로 나누어 색칠하면 모두 몇 칸을 색칠해야 할까요?`, `${a + b}칸`,
        shuffle([n1 + n2, a, b, a + b + 1, a + b - 1, d1 + d2]).filter(v => v > 0 && v <= L).map(v => `${v}칸`),
        `전체를 ${L}칸으로 나누면 ${F(n1, d1)} = ${jo(F(a, L), '이므로', '이므로')} ${a}칸, ${F(n2, d2)} = ${jo(F(b, L), '이므로', '이므로')} ${b}칸이에요. 모두 ${a} + ${b} = ${a + b}(칸)을 색칠해요.`); },
    2: cdCan(CO, 1, lt),
    3: cdNot(SH, 1, lt),
    4: () => { const os = distinct(4, () => gen(pick([CO, CO, NC]), 1, lt)), bad = os[0];
      return mk('다음 중 잘못 계산한 것은 어느 것일까요?', line(bad, wrongS(bad)), os.slice(1).map(o => line(o, o.s)), `통분하여 분자끼리 더해요. 바르게 계산하면 ${ye(bad.why)}.`); },
    5: () => { for (;;) { const os = distinct(4, () => gen(pick([DIV, DIV, SH, CO]), 1, lt)).sort((p, q) => q.V * p.L - p.V * q.L);
      if (os[0].V * os[1].L === os[1].V * os[0].L) continue;
      return mk('계산 결과가 가장 큰 것은 어느 것일까요?', os[0].ex, os.slice(1).map(o => o.ex),
        `각각 계산하면 ${shuffle(os).map(o => line(o, o.s)).join(', ')}이므로 가장 큰 것은 ${ye(os[0].ex)}.`); } },
    6: cdNot(SH, 1, gt),
    7: cdNot(NC, 1, gt),
    8: () => { const r = gen(CO, 1, gt), d1 = r.x[2], d2 = r.y[2], L = r.L;
      return mk(`${jo(r.ex, '을', '를')} 계산하려고 해요. 공통분모가 될 수 있는 수 중 가장 작은 수는 어느 것일까요?`, L, shuffle([d1, d2, 2 * L, 3 * L, d1 + d2]),
        `두 분모의 최소공배수를 공통분모로 하면 공통분모가 가장 작아요. ${J(d1, '과', '와')} ${d2}의 최소공배수는 ${Y(L)}.`); },
    9: calc(DIV, 1, gt, null, '다음을 계산한 값은 어느 것일까요?', '분모를 같게 통분하여 더한 뒤 가분수를 대분수로 바꿔요.', r => [naive(r), [r.x[1] + r.y[1], r.L]]),
    10: calc(CO, 1, gt, null, '다음을 계산한 값은 어느 것일까요?', '두 분모의 곱을 공통분모로 하여 통분해요.', r => [naive(r), [r.V - r.L, r.L]]),
    11: calc(PAIRS, 1, lt, wAdd(6), '다음을 계산한 값은 어느 것일까요?', '통분한 뒤 자연수는 자연수끼리, 분수는 분수끼리 더해요.', r => [naive(r), [r.V + r.L, r.L]]),
    12: rightOne(() => distinct(4, () => gen(PAIRS, 1, gt, Math.random() < 0.2 ? () => [0, R(1, 4)] : wAdd(5)))),
    13: rightOne(() => shuffle(distinct(4, (() => { let i = 0; return () => i++ % 2 ? gen(PAIRS, 1, pick([lt, gt])) : gen(PAIRS, 1, gt, wAdd(4)); })()))),
    14: cdBest,
    15: cdBest,
    16: cdCan(SH, -1, noBo),
    17: () => { const r = gen(PAIRS, -1, noBo);
      return mk(`${r.ex}처럼 분모가 다른 진분수의 뺄셈을 할 때 가장 먼저 해야 할 일은 어느 것일까요?`, '공통분모를 구해요.',
        sample(['분자끼리 빼요.', '분모끼리 빼요.', '분모의 최대공약수를 구해요.', '분자의 최대공약수를 구해요.', '분자끼리 곱해요.', '분자의 최소공배수를 구해요.'], 3),
        `분모가 다른 진분수의 뺄셈은 먼저 분모의 곱이나 최소공배수를 공통분모로 하여 통분해야 해요. ${ye(r.why)}.`); },
    18: cdNot(DIV, -1, noBo, wSub(3, 9, 1)),
    19: cdNot(CO, -1, noBo, wSub(3, 9, 1)),
    20: calc(NC, -1, bo, wSub(4, 9, 2), '다음을 바르게 계산한 값은 어느 것일까요?', '분수끼리 뺄 수 없으면 자연수에서 1만큼을 분수로 바꾸어 빼요.', r => [[r.V + r.L, r.L], [(r.x[0] - r.y[0]) * r.L + r.b - r.a, r.L]]),
    21: calc(CO, -1, bo, wSub(8, 15, 2), '다음 식의 계산 결과는 얼마일까요?', '통분한 뒤 자연수에서 1만큼을 분수로 바꾸어 빼요.', r => [[r.V + r.L, r.L], [(r.x[0] - r.y[0]) * r.L + r.b - r.a, r.L]]),
    22: properOne(() => gen(PAIRS, 1, lt), [bigAdd, bigAdd, bigSubNo, bigSubBo]),
    23: properOne(() => gen(PAIRS, -1, bo, wOne), [bigAdd, bigAdd, bigSubNo, bigSubBo]),
    24: properOne(() => gen(PAIRS, -1, bo, wOne), [bigAdd, bigMix, bigSubNo, bigSubBo]),
    25: () => { const o = tri(1, 1);
      return val(`다음을 계산한 값은 어느 것일까요?\n${o.ex}`, o.V, o.L, [[o.ts[0][1] + o.ts[1][1] + o.ts[2][1], o.ts[0][2] + o.ts[1][2] + o.ts[2][2]]], `앞에서부터 두 분수씩 차례로 통분하여 더해요. ${ye(o.why)}.`); },
    26: () => { const o = tri(1, -1, () => [R(1, 3), R(1, 3), R(1, 2)]), alt = mop(o.r1.t, o.ts[2], 1);
      return val(`다음을 계산한 값은 어느 것일까요?\n${o.ex}`, o.V, o.L, [[alt.V, alt.L]], `앞에서부터 차례로 계산해요. ${ye(o.why)}.`); },
    27: () => { const X = tri(1, -1), o = tri(-1, 1), alt = mop(o.r1.t, o.ts[2], -1);
      return val(`〈보기〉와 같이 계산한 값은 어느 것일까요?\n〈보기〉 ${X.ex} = ${X.short}\n${o.ex}`, o.V, o.L, alt.V > 0 ? [[alt.V, alt.L]] : [], `앞의 두 분수를 먼저 계산해요. ${o.ex} = ${ye(o.short)}.`); },
    28: () => { const os = distinct(4, (() => { let i = 0; const fs = shuffle([() => tri(1, 1), () => tri(-1, -1), () => gen(PAIRS, 1, pick([lt, gt])), () => gen(PAIRS, -1, pick([noBo, bo]), wSub(2, 5, 1))]); return () => fs[i++ % 4](); })()), bad = os[0];
      return mk('다음 중 계산이 잘못된 것은 어느 것일까요?', line(bad, wrongS(bad)), os.slice(1).map(o => line(o, o.s)), `바르게 계산하면 ${ye(bad.why)}.`); },
    29: () => { const o = tri(-1, -1, () => [R(6, 9), R(1, 3), R(1, 2)]), alt = mop(o.r1.t, o.ts[2], 1), [x, y, z] = o.ts.map(Ms);
      return val(`${x}에서 ${jo(y, '을', '를')} 빼고, 그 수에서 다시 ${jo(z, '을', '를')} 뺀 수가 ㉠이에요. ㉠에 알맞은 수는 얼마일까요?`, o.V, o.L, [[alt.V, alt.L], [o.V + o.L, o.L]], `앞에서부터 차례로 빼요. ${ye(o.why)}.`); },
    30: () => { const o = tri(1, -1), { r1, r2 } = o, [x, y, z] = o.ts.map(Ms), f = (p, q) => `${p}, ${q}`, alts = r => shuffle([r.V + 1, r.V - 1, r.V + 2].filter(v => v > 0)).map(v => S(v, r.L)), a = alts(r1), b = alts(r2);
      return mk(`㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${x} →(+ ${y})→ ㉠ →(- ${z})→ ㉡`, f(r1.s, r2.s), shuffle([f(r1.s, b[0]), f(a[0], r2.s), f(a[0], b[0]), f(r1.s, b[1]), f(a[1], b[1])]),
        `차례로 계산해요. ㉠: ${r1.why}, ㉡: ${ye(r2.why)}.`); }
  };
  const A1 = '합이 1보다 작은 분모가 다른 진분수의 덧셈 알아보기', A2 = '합이 1보다 큰 분모가 다른 진분수의 덧셈 알아보기', A3 = '분수 부분의 합이 1보다 작은 분모가 다른 대분수의 덧셈 알아보기', A4 = '분수 부분의 합이 1보다 큰 분모가 다른 대분수의 덧셈 알아보기',
    B1 = '분모가 다른 진분수의 뺄셈 알아보기', B2 = '분수 부분끼리 뺄 수 있는 분모가 다른 대분수의 뺄셈 알아보기', B3 = '분수 부분끼리 뺄 수 없는 분모가 다른 대분수의 뺄셈 알아보기', D = '세 분수의 계산';
  const META = { 1: [A1, 79], 2: [A1, 90], 3: [A1, 87], 4: [A1, 81], 5: [A1, 83], 6: [A2, 85], 7: [A2, 88], 8: [A2, 92], 9: [A2, 88], 10: [A2, 88],
    11: [A3, 87], 12: [A4, 79], 13: [A4, 83], 14: [B1, 85], 15: [B1, 92], 16: [B1, 91], 17: [B1, 81], 18: [B2, 88], 19: [B2, 90], 20: [B3, 90],
    21: [B3, 87], 22: [B3, 77], 23: [B3, 76], 24: [B3, 77], 25: [D, 87], 26: [D, 81], 27: [D, 80], 28: [D, 75], 29: [D, 86], 30: [D, 77] };
  return C.unit({ unit: '분수의 덧셈과 뺄셈', key: '5-1-4', max: 200, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_1_5;
