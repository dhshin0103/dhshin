// 스쿨 go 문제 생성기 — 초6 1학기 1단원 「분수의 나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-1] 01. 분수의 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 분수는 [3/4], 대분수는 1[3/4]처럼 써요. 계산은 분자·분모 정수로 정확히 하고, 답은 기약분수(1보다 크면 대분수)로 나타내요.
// 분자·분모에 식이나 빈칸이 들어가는 분수는 그릴 수 없어서 「5분의 (12 ÷ 4)」, 「4분의 ㉠」처럼 읽는 순서대로 써요.
const GEN_6_1_1 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const F = (n, d) => `[${n}/${d}]`;
  const M = (w, n, d) => w ? (n ? `${w}[${n}/${d}]` : `${w}`) : `[${n}/${d}]`;   // 대분수 (자연수 부분이 0이면 분수, 분자가 0이면 자연수)
  const U = (n, d) => M(Math.floor(n / d), n % d, d);   // n/d를 약분하지 않고 대분수로
  const S = (n, d) => { const k = gcd(n, d); return U(n / k, d / k); };   // n/d를 기약분수(대분수)로
  const Ms = t => M(t[0], t[1], t[2]);   // 항 [자연수, 분자, 분모]. 가분수는 [0, 분자, 분모]
  const imp = t => t[0] * t[2] + t[1];   // 가분수로 고친 분자
  // 분수는 「7분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const tail = s => { const m = /\[(\d+)\/\d+\]$/.exec(String(s)); return m ? m[1] : String(s); };
  const jo = (s, a, b) => `${s}${C.hasBat(tail(s)) ? a : b}`;
  const ye = s => jo(s, '이에요', '예요');
  const chain = st => st.filter((s, i) => i === 0 || s !== st[i - 1]).join(' = ');
  const pr = (d, lo = 1, hi = d - 1) => pick(range(lo, hi).filter(n => gcd(n, d) === 1));   // d와 서로소인 분자
  const until = (f, ok) => { for (;;) { const o = f(); if (ok(o)) return o; } };
  const distinct = (n, f) => { for (;;) { const a = Array.from({ length: n }, f); if (new Set(a.map(o => o.ex)).size === n) return a; } };
  // (분수) ÷ (자연수): t = [자연수, 분자, 분모]. 분자가 나누는 수의 배수이면 분자를 나누고, 아니면 곱셈으로 바꿔요
  const dv = (t, k) => { const im = imp(t), d = t[2], g = gcd(im, d * k), N = im / g, D = d * k / g, ex = `${Ms(t)} ÷ ${k}`, st = [ex];
    if (t[0]) st.push(`${F(im, d)} ÷ ${k}`);
    if (im % k === 0) st.push(`${d}분의 (${im} ÷ ${k})`); else st.push(`${F(im, d)} × ${F(1, k)}`, F(im, d * k));
    if (D > 1) st.push(F(N, D));
    st.push(S(N, D));
    return { t, k, im, d, N, D, ex, s: S(N, D), why: chain(st) }; };
  // 값을 고르는 문제: 정답 N/D(기약), 오답은 [분자, 분모] 쌍 (값이 정답과 같으면 빼요)
  const val = (q, o, extra, e) => { const V = o.N, L = o.D;
    return mk(q, S(V, L), [...shuffle(extra), ...shuffle([[V + 1, L], [V - 1, L], [V + L, L], [V - L, L], [V + 2, L], [V - 2, L]])].filter(([n, d]) => n > 0 && d > 0 && n * L !== V * d).map(([n, d]) => S(n, d)), e); };
  const mixed = (wlo, whi, dlo, dhi) => { const d = R(dlo, dhi); return [R(wlo, whi), pr(d), d]; };
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 2로 / 3으로
  const bar = (d, n) => `0 ${rp('🟧', n)}${rp('⬜', d - n)} 1`;

  // 1 ÷ (자연수) 식 4개 중 하나만 틀리게 / 하나만 맞게
  const unitBad = k => pick([`${k}`, `${k}`, F(1, k + 1), `1${F(1, k)}`]);
  const unitOdd = (wrongOne, bad) => () => { const ks = sample(range(2, 15), 4), ex = k => `1 ÷ ${k} = `, k = ks[0];
    return wrongOne
      ? mk('다음 중 나눗셈의 몫을 잘못 구한 것은 어느 것일까요?', ex(k) + bad(k), ks.slice(1).map(v => ex(v) + F(1, v)), `1 ÷ (자연수)의 몫은 1이 분자, 나누는 수가 분모인 분수예요. 1 ÷ ${k} = ${ye(F(1, k))}.`)
      : mk('다음 중 나눗셈의 몫을 바르게 구한 것은 어느 것일까요?', ex(k) + F(1, k), ks.slice(1).map(v => ex(v) + bad(v)), `1 ÷ (자연수)의 몫은 1이 분자, 나누는 수가 분모인 분수예요. 1 ÷ ${k} = ${ye(F(1, k))}.`); };
  // (자연수) ÷ (자연수), 몫이 1보다 큼
  const nn = () => { const b = R(2, 7), a = until(() => R(b + 1, 19), v => gcd(v, b) === 1); return { a, b, q: Math.floor(a / b), r: a % b, ex: `${a} ÷ ${b}`, s: S(a, b) }; };
  const same = kind => () => { const { a, b, q, r, ex, s } = nn(), ok = kind ? [`${a} × ${F(1, b)}`, s] : [F(a, b), `${F(1, b)} × ${a}`];
    return mk(`${jo(ex, '과', '와')} 몫이 같은 것은 어느 것일까요?`, pick(ok),
      shuffle([F(b, a), `${b} × ${F(1, a)}`, `${F(1, a)} × ${b}`, `${F(1, a)} × ${F(1, b)}`, M(q, r, a), M(q + 1, r, b)]),
      `(자연수) ÷ (자연수)는 나누어지는 수를 분자, 나누는 수를 분모로 나타내요. ${ex} = ${a} × ${F(1, b)} = ${ye(chain([F(a, b), s]))}.`); };
  // 띠 그림: d칸 중 n칸 색칠 = [nk/d] ÷ k
  const strip = arcs => () => { const d = pick([7, 11, 13]), [n, k] = until(() => [R(2, 4), R(2, 4)], ([x, y]) => x * y < d), m = n * k, f = (x, y) => `${F(x, d)} ÷ ${y}`;
    const wr = [[n, k], [m, n], [m, k + 1], [m + n, k], [m - 1, k], [n + k, k], [m - n, k], [m, k - 1]].filter(([x, y]) => x > 0 && x < d && y >= 2 && x !== n * y).map(([x, y]) => f(x, y));
    return mk((arcs ? `0부터 1까지를 똑같이 ${d}칸으로 나눈 띠예요. 앞에서부터 ${m}칸을 ${n}칸씩 ${k}묶음으로 묶고, 그중 한 묶음(🟧)만 색칠했어요.` : `0부터 1까지를 똑같이 ${d}칸으로 나눈 띠에서 ${n}칸(🟧)을 색칠했어요.`) + `\n${bar(d, n)}\n색칠한 부분이 나타내는 분수를 몫으로 가지는 나눗셈식은 어느 것일까요?`,
      f(m, k), shuffle(wr), `색칠한 부분이 나타내는 분수는 ${ye(F(n, d))}. ${f(m, k)} = ${d}분의 (${m} ÷ ${k}) = ${jo(F(n, d), '이므로', '이므로')} 알맞은 식은 ${ye(f(m, k))}.`); };
  // 분자가 자연수의 배수인 (진분수) ÷ (자연수)
  const mult = () => { const d = R(5, 19), [n, k] = until(() => [R(1, 6), R(2, 6)], ([x, y]) => x * y < d && gcd(x * y, d) === 1); return dv([0, n * k, d], k); };
  // 분자가 자연수의 배수가 아닌 (분수) ÷ (자연수): 크기가 같은 분수로 바꿔서 분자를 나눠요
  const nonMult = (dlo, dhi, klo, khi, improper) => () => { const [d, k, n] = until(() => { const d = R(dlo, dhi); return [d, R(klo, khi), improper ? pr(d, d + 1, 2 * d + 3) : pr(d, 2)]; }, ([, y, v]) => gcd(v, y) === 1), o = dv([0, n, d], k);
    return val(`□ 안에 알맞은 분수는 어느 것일까요?\n${o.ex} = □`, o, [[n, d], [k, d], [1, d * k], [n * k, d], [n, d * (k + 1)], [n, d + k]],
      `분자가 ${k}의 배수가 아니므로 크기가 같은 분수로 바꿔서 계산해요. ${o.ex} = ${F(n * k, d * k)} ÷ ${k} = ${d * k}분의 (${n * k} ÷ ${k}) = ${ye(chain([F(n, d * k), o.s]))}.`); };
  const mixMult = (whi, dlo, dhi) => until(() => dv(mixed(1, whi, dlo, dhi), R(2, 6)), o => o.im % o.k === 0 && o.D > 1);   // 가분수로 고친 분자가 나누는 수의 배수

  const T = {
    1: () => { const k = R(2, 15);
      return mk(`1 ÷ ${k}의 몫을 분수로 나타낸 것은 어느 것일까요?`, F(1, k), shuffle([`${k}`, F(1, k + 1), F(k, k + 1), `1${F(1, k)}`, ...(k > 2 ? [F(1, k - 1), F(k - 1, k)] : [])]),
        `1 ÷ (자연수)의 몫은 1이 분자, 나누는 수가 분모인 분수예요. 1 ÷ ${k} = ${ye(F(1, k))}.`); },
    2: unitOdd(true, k => `${k}`),
    3: unitOdd(false, k => pick([...(k % 2 === 0 && k >= 4 ? [F(1, k / 2)] : []), F(k - 1, k), `${k}`, F(1, k + 1)])),
    4: unitOdd(true, unitBad),
    5: () => { const os = distinct(4, nn), ok = os[0], bad = o => `${o.ex} = ${pick([F(o.b, o.a), F(o.b, o.a), M(o.q + 1, o.r, o.b), M(o.q, o.r, o.a)])}`;
      return mk('다음 중 바르게 계산한 것은 어느 것일까요?', `${ok.ex} = ${ok.s}`, os.slice(1).map(bad), `(자연수) ÷ (자연수)는 나누어지는 수를 분자, 나누는 수를 분모로 나타내요. ${ok.ex} = ${ye(chain([F(ok.a, ok.b), ok.s]))}.`); },
    6: same(1),
    7: same(0),
    8: strip(true),
    9: strip(false),
    10: () => { const o = mult(), n = o.N, d = o.D, k = o.k;
      return val(`□ 안에 알맞은 분수는 어느 것일까요?\n${o.ex} = □`, o, [[k, d], [n * k - k, d]], `분자가 ${k}의 배수이므로 분자를 ${ro(k)} 나눠요. ${ye(o.why)}.`); },
    11: () => { const o = mult(), n = o.N, d = o.D, k = o.k;
      return mk(`${o.ex}의 몫을 분수로 나타낸 것은 어느 것일까요?`, o.s, shuffle([[n * k, d], [n, d * k], [n * k * k, d], [n + 1, d], [n * k, d * k + 1]].filter(([x, y]) => x * d !== n * y).map(([x, y]) => S(x, y))),
        `(분수) ÷ (자연수)에서 분자가 자연수의 배수일 때에는 분자를 자연수로 나눠요. ${ye(o.why)}.`); },
    12: nonMult(3, 7, 5, 9),
    13: nonMult(5, 11, 2, 3),
    14: nonMult(8, 12, 3, 5),
    15: nonMult(2, 6, 2, 5, true),
    16: () => { const [k, d, n] = until(() => { const k = R(2, 4), d = pick(range(3, 7).filter(v => v !== k)); return [k, d, pr(d, 2)]; }, ([x, , v]) => gcd(v, x) === 1), A = F(n, d), f = (x, y) => `${x}, ${y}`;
      return mk(`직사각형을 세로로 똑같이 ${d}칸으로 나눈 것 중 ${n}칸(전체의 ${A})을 다시 가로로 똑같이 ${k}줄로 나누고, 그중 한 줄(🟩)만 색칠했어요.\n${[...Array(k - 1).fill(rp('⬜', d)), rp('🟩', n) + rp('⬜', d - n)].join('\n')}\n그림을 보고 ㉠, ㉡에 알맞은 분수를 차례로 쓴 것은 어느 것일까요?\n${A} ÷ ${k} = ${A} × ㉠ = ㉡`,
        f(F(1, k), F(n, d * k)), shuffle([f(F(1, k), F(1, d * k)), f(F(1, d), F(n, d * k)), f(F(1, k + 1), F(n, d * (k + 1))), f(F(1, k), F(n, d + k)), f(F(1, d), F(n, d * d)), f(F(1, k), S(n * k, d))]),
        `색칠한 부분은 ${jo(A, '을', '를')} 똑같이 ${k}줄로 나눈 것 중의 한 줄이므로 ${A}의 ${ye(F(1, k))}. ${A} ÷ ${k} = ${A} × ${F(1, k)} = ${ye(F(n, d * k))}.`); },
    17: () => { const d = R(3, 9), n = pr(d, 2), k = until(() => R(2, 6), v => v !== d && v !== n), A = F(n, d), pre = `${A} ÷ ${k} = `, ok = [`${A} × ${F(1, k)}`, `(${d} × ${k})분의 ${n}`];
      return mk('다음 중 옳은 것은 어느 것일까요?', pre + pick(ok), shuffle([`${F(d, n)} × ${F(1, k)}`, `${d}분의 (${n} × ${k})`, `${F(d, n)} × ${k}`, `${A} × ${k}`, `${A} × ${F(1, d)}`]).map(s => pre + s),
        `(진분수) ÷ (자연수)는 (진분수) × ${jo('(자연수)분의 1', '으로', '로')} 바꿔서 계산해요. ${pre}${ok[0]} = ${ok[1]} = ${ye(S(n, d * k))}.`); },
    18: () => { const kA = () => { const b = R(3, 9), a = pr(b, 2); return { ex: `${a} ÷ ${b}`, ok: F(a, b), no: F(b, a), why: `${a} ÷ ${b} = ${a} × ${F(1, b)} = ${F(a, b)}` }; };
      const kB = () => { const d = R(3, 9), n = pr(d), k = until(() => R(2, 6), v => v + d !== v * d), o = dv([0, n, d], k); return { ex: o.ex, ok: o.s, no: pick([F(n, d + k), ...(n > 1 && gcd(n, k) > 1 ? [F(n, d * k / gcd(n, k))] : []), F(n, d * k + d)]), why: o.why }; };
      const kC = () => { const o = nn(); return { ex: o.ex, ok: o.s, no: pick([M(o.q + 1, o.r, o.b), M(o.q, o.r, o.a), F(o.b, o.a)]), why: `${o.ex} = ${o.a} × ${F(1, o.b)} = ${chain([F(o.a, o.b), o.s])}` }; };
      const os = until(() => shuffle([kA(), kB(), kB(), kC()]), a => new Set(a.map(o => o.ex)).size === 4), ok = os[0];
      return mk('다음 중 계산을 바르게 한 것은 어느 것일까요?', `${ok.ex} = ${ok.ok}`, os.slice(1).map(o => `${o.ex} = ${o.no}`), `나눗셈을 곱셈으로 바꿔서 계산해요. ${ye(ok.why)}.`); },
    19: () => { const [k1, k2] = sample(range(2, 5), 2), d1 = until(() => R(3, 9), v => gcd(v, k2) === 1 && v !== k1), D = d1 * k1;
      if (gcd(k1, k2) > 1) return T[19]();
      const ns = range(1, d1 - 1).filter(v => gcd(v, D) === 1 && v * k2 < D && gcd(v * k2, D) === 1);
      if (ns.length < 2) return T[19]();
      const [n, n2] = sample(ns, 2), f = (x, y, z) => `${F(x, y)} ÷ ${z}`, base = f(n, d1, k1), ans = f(n * k2, D, k2);
      return mk(`${jo(base, '과', '와')} 몫이 같은 나눗셈은 어느 것일까요?`, ans, shuffle([f(n, d1, k2), f(n * k2, D, k1), f(n, D, k2), f(n, D, k1), f(n2, d1, k1), f(n2 * k2, D, k2)]),
        `${base} = ${F(n, d1)} × ${F(1, k1)} = ${F(n, D)}이고, ${ans} = ${D}분의 (${n * k2} ÷ ${k2}) = ${jo(F(n, D), '이므로', '이므로')} 두 나눗셈의 몫이 같아요.`); },
    20: () => { const d = R(2, 6), k = pick(range(2, 5).filter(v => v !== d)), n = until(() => pr(d, d + 1, 2 * d + 3), v => gcd(v, k) === 1), A = F(n, d), f = (a, b, c) => `${a}, ${b}, ${c}`, r = F(n, d * k);
      return mk(`㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${A} ÷ ${k}의 몫은 ${jo(A, '을', '를')} 똑같이 ㉠으로 나눈 것 중의 하나예요.\n이것은 ${A}의 ㉡이므로 ${A} × ㉡이에요.\n→ ${A} ÷ ${k} = ${A} × ㉡ = ㉢`, f(k, F(1, k), r),
        shuffle([f(F(1, k), F(1, k), r), f(d, F(1, k), F(n, d * d)), f(F(1, d), F(1, d), F(n, d * d)), f(k, F(1, k), S(n * k, d)), f(d, F(1, d), r), f(k, F(1, d), r)]),
        `${A} ÷ ${k}의 몫은 ${jo(A, '을', '를')} 똑같이 ${ro(k)} 나눈 것 중의 하나이므로 ${A}의 ${ye(F(1, k))}. ${A} ÷ ${k} = ${A} × ${F(1, k)} = ${ye(r)}.`); },
    21: () => { const item = () => { if (Math.random() < 0.25) { const k = R(2, 9), a = pick(range(2, 12).filter(v => v !== k)); return { ex: `${a} ÷ ${k}`, ok: `${a} × ${F(1, k)}`, no: [`${a} × ${k}`, `${F(1, a)} × ${k}`, `${F(1, a)} × ${F(1, k)}`] }; }
        const d = R(2, 9), n = pr(d, d + 1, 2 * d + 3), k = pick(range(2, 9).filter(v => v !== d)), A = F(n, d);
        return { ex: `${A} ÷ ${k}`, ok: `${A} × ${F(1, k)}`, no: [`${F(d, n)} × ${F(1, k)}`, `${F(d, n)} × ${F(1, k)}`, `${A} × ${k}`, `${A} × ${F(1, d)}`] }; };
      const os = distinct(4, item), bad = os[0];
      return mk('나눗셈을 곱셈으로 잘못 나타낸 것은 어느 것일까요?', `${bad.ex} = ${pick(bad.no)}`, os.slice(1).map(o => `${o.ex} = ${o.ok}`),
        `나누는 수가 자연수이면 ${jo('× (자연수)분의 1', '으로', '로')} 바꿔요. 나누어지는 수는 그대로 두어야 하므로 ${bad.ex} = ${ye(bad.ok)}.`); },
    22: () => { const d = R(2, 6), n = pr(d, d + 1, 2 * d + 3), k = until(() => R(2, 7), v => v !== d), o = dv([0, n, d], k);
      return val(`${o.ex}의 몫을 분수로 나타낸 것은 어느 것일까요?`, o, [[d, n * k], [n * k, d], [n, d + k], [n, d], [1, d * k]],
        `(가분수) ÷ (자연수)는 (가분수) × ${jo('(자연수)분의 1', '으로', '로')} 바꿔서 계산해요. ${ye(o.why)}.`); },
    23: () => { const d = R(2, 6), k = until(() => R(2, 9), v => gcd(v, d) === 1), m = until(() => pr(d, d + 1, 4 * d + 3), v => v * k <= 99), o = dv([0, m * k, d], k);
      return val(`다음 나눗셈을 계산한 값은 어느 것일까요?\n${o.ex}`, o, [[1, d], [m * k, d * d], [m + 3 * d, d]], `분자가 ${k}의 배수이므로 분자를 자연수로 나눠요. ${ye(o.why)}.`); },
    24: () => { const o = mixMult(4, 2, 7), [w, n, d] = o.t, k = o.k, im = o.im, m = im / k, f = (a, b) => `${a}, ${b}`;
      return mk(`분수의 분자를 자연수로 나누어 (대분수) ÷ (자연수)를 계산하는 과정이에요. ㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${o.ex} = ${d}분의 ㉠ ÷ ${k} = ${d}분의 (㉠ ÷ ${k}) = ${d}분의 ㉡`, f(im, m),
        shuffle([f(im, k), f(w, im), f(im, m + 1), f(im + k, m + 1), f(w * d, m), f(im, im * k), ...(m > 1 ? [f(im - k, m - 1)] : [])]),
        `대분수를 가분수로 바꾼 다음 분자를 자연수로 나눠요. ${Ms(o.t)} = ${jo(F(im, d), '이므로', '이므로')} ㉠ = ${im}, ${im} ÷ ${k} = ${m}이므로 ㉡ = ${Y(m)}.`); },
    25: () => { const o = until(() => dv(mixed(1, 3, 2, 7), R(2, 6)), v => gcd(v.im, v.k) === 1), [w, n, d] = o.t, k = o.k, im = o.im, f = (a, b, c) => `${a}, ${b}, ${c}`;
      return mk(`분수의 곱셈으로 나타내어 (대분수) ÷ (자연수)를 계산하는 과정이에요. ㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${o.ex} = ${d}분의 ㉠ ÷ ${k} = ${d}분의 ㉠ × ㉡분의 1 = ㉢분의 ${im}`, f(im, k, d * k),
        shuffle([f(im, 1, d * k), f(im - 1, k, d * k), f(im, k, d), f(w * n, k, d * k), ...(d + k !== d * k ? [f(im, k, d + k)] : []), ...(d !== k ? [f(im, d, d * k)] : []), f(im + 1, k, d * k)]),
        `대분수를 가분수로 나타낸 다음 분수의 곱셈으로 나타내어 계산해요. ${o.ex} = ${F(im, d)} ÷ ${k} = ${F(im, d)} × ${F(1, k)} = ${jo(F(im, d * k), '이므로', '이므로')} ㉠ = ${im}, ㉡ = ${k}, ㉢ = ${Y(d * k)}.`); },
    26: () => { const o = mixMult(5, 3, 9), [w, n, d] = o.t;
      return val(`나눗셈의 몫은 어느 것일까요?\n${o.ex}`, o, [[w * d * o.k + n, d * o.k], [o.im, d], [n, d]], `대분수를 가분수로 바꾼 다음 계산해요. ${ye(o.why)}.`); },
    27: () => { const os = distinct(4, () => until(() => dv(mixed(1, 5, 2, 6), R(2, 5)), v => v.D > 1 && (v.im % v.k === 0 || Math.random() < 0.4))), bad = os[0], [w, n, d] = bad.t;
      return mk('다음 중 잘못 계산한 것은 어느 것일까요?', `${bad.ex} = ${pick([M(w, n, d * bad.k), S(bad.N + bad.D, bad.D), M(w, n, d * bad.k)])}`, os.slice(1).map(o => `${o.ex} = ${o.s}`),
        `대분수를 가분수로 바꾼 다음 계산해요. ${ye(bad.why)}.`); },
    28: () => { const b = R(2, 4), B = [R(1, 3), pr(b), b], P = imp(B), e = R(2, 5), dA = R(3, 7), t = R(1, 4), imA = P * t;
      if (gcd(imA, dA) > 1 || imA <= dA || imA >= 10 * dA) return T[28]();
      const A = [Math.floor(imA / dA), imA % dA, dA], g = gcd(t, dA * e), o = { N: t / g, D: dA * e / g };
      return val(`다음을 계산한 값은 어느 것일까요?\n${Ms(A)} ÷ (${Ms(B)} × ${b}) ÷ ${e}`, o, [[t, dA], [t * e, dA], [t * b * b, dA * e], [t, dA * e * b], [imA, dA * e]],
        `괄호 안을 먼저 계산하면 ${Ms(B)} × ${b} = ${F(P, b)} × ${b} = ${Y(P)}. ${Ms(A)} ÷ ${P} ÷ ${e} = ${F(imA, dA)} × ${F(1, P)} × ${F(1, e)} = ${ye(chain([F(t, dA * e), S(t, dA * e)]))}.`); },
    29: () => { const A = mixed(1, 4, 2, 7), [k, m] = sample(range(2, 6), 2), im = imp(A), d = A[2], g = gcd(im * m, d * k), o = { N: im * m / g, D: d * k / g };
      if (gcd(im, k) === 1 || o.D === 1 || o.N >= 10 * o.D) return T[29]();
      return val(`다음을 계산한 값은 어느 것일까요?\n${Ms(A)} ÷ ${k} × ${m}`, o, [[im, d * k * m], [im, d * k], [im * k * m, d], [im * k, d * m]],
        `대분수를 가분수로, 나눗셈을 곱셈으로 바꿔서 앞에서부터 차례로 계산해요. ${Ms(A)} ÷ ${k} × ${m} = ${F(im, d)} × ${F(1, k)} × ${m} = ${ye(chain([F(im * m, d * k), F(o.N, o.D), S(o.N, o.D)]))}.`); },
    30: () => { const A = mixed(1, 4, 2, 10), [k, m] = sample(range(2, 9), 2), im = imp(A), d = A[2], g = gcd(im * m, d * k), o = { N: im * m / g, D: d * k / g };
      if (gcd(im, k) === 1 || gcd(m, d) === 1 || o.D === 1 || o.N >= 10 * o.D) return T[30]();
      return val(`다음을 계산한 값은 어느 것일까요?\n${Ms(A)} × ${m} ÷ ${k}`, o, [[im, d * k * m], [im, d * k], [im * m, d], [im * k, d * m]],
        `대분수를 가분수로, 나눗셈을 곱셈으로 바꿔서 앞에서부터 차례로 계산해요. ${Ms(A)} × ${m} ÷ ${k} = ${F(im, d)} × ${m} × ${F(1, k)} = ${ye(chain([F(im * m, d * k), F(o.N, o.D), S(o.N, o.D)]))}.`); }
  };
  const A1 = '1÷(자연수)의 몫을 분수로 나타내기', A2 = '몫이 1보다 큰 (자연수)÷(자연수)의 몫을 분수로 나타내기', B1 = '분수의 분자가 자연수의 배수인 (진분수)÷(자연수), (가분수)÷(자연수)', B2 = '분수의 분자가 자연수의 배수가 아닌 (진분수)÷(자연수), (가분수)÷(자연수)',
    D1 = '(진분수)÷(자연수)를 분수의 곱셈으로 나타내기', D2 = '(가분수)÷(자연수)를 분수의 곱셈으로 나타내기', E = '(대분수)÷(자연수)', G = '분수와 자연수의 혼합 계산';
  const META = { 1: [A1, 96], 2: [A1, 95], 3: [A1, 95], 4: [A1, 97], 5: [A2, 93], 6: [A2, 83], 7: [A2, 83], 8: [B1, 72], 9: [B1, 67], 10: [B1, 95],
    11: [B1, 96], 12: [B2, 95], 13: [B2, 96], 14: [B2, 94], 15: [B2, 93], 16: [D1, 90], 17: [D1, 72], 18: [D1, 91], 19: [D1, 90], 20: [D2, 81],
    21: [D2, 80], 22: [D2, 95], 23: [D2, 95], 24: [E, 91], 25: [E, 85], 26: [E, 93], 27: [E, 88], 28: [G, 79], 29: [G, 86], 30: [G, 85] };
  return C.unit({ unit: '분수의 나눗셈', key: '6-1-0', max: 200, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_1_1;
