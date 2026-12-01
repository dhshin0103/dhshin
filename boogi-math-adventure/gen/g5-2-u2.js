// 스쿨 go 문제 생성기 — 초5 2학기 2단원 「분수의 곱셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-2] 02. 분수의 곱셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 분수는 [3/4], 대분수는 1[3/4]처럼 써요. 계산은 분자·분모 정수로 정확히 하고, 답은 기약분수(1보다 크면 대분수)로 나타내요.
// 분자·분모에 식이나 빈칸이 들어가는 분수는 그릴 수 없어서 「5분의 (3 × 4)」, 「5분의 ㉠」처럼 읽는 순서대로 써요.
const GEN_5_2_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const F = (n, d) => `[${n}/${d}]`;
  const M = (w, n, d) => w ? (n ? `${w}[${n}/${d}]` : `${w}`) : `[${n}/${d}]`;   // 대분수 (자연수 부분이 0이면 진분수, 분자가 0이면 자연수)
  const U = (n, d) => M(Math.floor(n / d), n % d, d);   // n/d를 약분하지 않고 대분수로
  const S = (n, d) => { const k = gcd(n, d); return U(n / k, d / k); };   // n/d를 기약분수(대분수)로
  const Ms = t => M(t[0], t[1], t[2]);   // 항 [자연수, 분자, 분모]. 자연수 k는 [k, 0, 1]
  const imp = t => t[0] * t[2] + t[1];   // 가분수로 고친 분자
  // 분수는 「7분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const tail = s => { const m = /\[(\d+)\/\d+\]$/.exec(String(s)); return m ? m[1] : String(s); };
  const jo = (s, a, b) => `${s}${C.hasBat(tail(s)) ? a : b}`;
  const ye = s => jo(s, '이에요', '예요');
  const chain = st => st.filter((s, i) => i === 0 || s !== st[i - 1]).join(' = ');
  const pr = (d, lo = 1) => pick(range(lo, d - 1).filter(n => gcd(n, d) === 1));   // 기약 진분수의 분자
  const pf = (dlo, dhi, lo = 1) => { const d = R(dlo, dhi); return [0, pr(d, lo), d]; };   // 진분수
  const mx = (wlo, whi, dlo, dhi) => { const d = R(dlo, dhi); return [R(wlo, whi), pr(d), d]; };   // 대분수
  const nat = k => [k, 0, 1];
  // 곱셈: 대분수는 가분수로 고쳐서 곱하고 기약분수로. raw이면 약분하기 전 곱도 풀이에 보여요
  const P = (ts, raw) => { const n0 = ts.reduce((a, t) => a * imp(t), 1), d0 = ts.reduce((a, t) => a * t[2], 1), g = gcd(n0, d0), N = n0 / g, D = d0 / g;
    const ex = ts.map(Ms).join(' × '), st = [ex, ts.map(t => t[2] === 1 ? `${t[0]}` : F(imp(t), t[2])).join(' × ')];
    if (raw) st.push(d0 === 1 ? `${n0}` : F(n0, d0));
    if (D > 1) st.push(F(N, D));
    st.push(S(N, D));
    return { ts, n0, d0, g, N, D, ex, s: S(N, D), why: chain(st) }; };
  const until = (f, ok) => { for (;;) { const o = f(); if (ok(o)) return o; } };
  const distinct = (n, f) => { for (;;) { const a = Array.from({ length: n }, f); if (new Set(a.map(o => o.ex)).size === n) return a; } };
  const notNat = o => o.D > 1;
  // 값을 고르는 문제: 정답 V/L(기약), 오답은 [분자, 분모] 쌍 (값이 정답과 같으면 빼요)
  const val = (q, o, extra, e) => { const V = o.N, L = o.D;
    return mk(q, S(V, L), [...shuffle(extra), ...shuffle([[V + 1, L], [V - 1, L], [V + L, L], [V - L, L], [V + 2, L], [V - 2, L]])].filter(([n, d]) => n > 0 && d > 0 && n * L !== V * d).map(([n, d]) => S(n, d)), e); };
  const classic = o => { const [a, b] = o.ts; return [a[0] * b[0] * a[2] * b[2] + a[1] * b[1], a[2] * b[2]]; };   // 자연수끼리, 분수끼리 곱한 실수
  const grid = (a, b, n, e) => [...Array(b - 1).fill(rp('⬜', a)), rp(e, n) + rp('⬜', a - n)].join('\n');   // 가로 a칸, 세로 b칸. 맨 아래 줄 n칸 색칠
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 2로 / 3으로
  const fracOf = (d, n) => `${d}분의 ${n}`;

  const mixNat = (wlo, whi, dlo, dhi, klo, khi, raw) => until(() => P([mx(wlo, whi, dlo, dhi), nat(R(klo, khi))], raw), notNat);
  const pp = (dlo, dhi, raw) => until(() => P([pf(dlo, dhi, 2), pf(dlo, dhi)].sort(() => Math.random() - 0.5), raw), o => o.ts[0][2] !== o.ts[1][2] || o.ts[0][1] !== o.ts[1][1]);
  const ppCut = () => until(() => pp(4, 12), o => o.g > 1);   // 약분이 되는 진분수의 곱
  const mm = (whi, dlo, dhi, raw) => P([mx(1, whi, dlo, dhi), mx(1, whi, dlo, dhi)], raw);
  const mmCut = () => until(() => mm(4, 2, 9), o => o.g > 1 && o.N / o.D < 30);
  const three = (dlo, dhi, raw) => P([pf(dlo, dhi), pf(dlo, dhi), pf(dlo, dhi)], raw);
  const unitFill = same => () => { const a = R(3, 7), b = same ? a : pick(range(3, 8).filter(v => v !== a)), n = pr(b, 2), g = gcd(n, a);
    if (g > 1) return unitFill(same)();
    const ans = F(n, a * b);
    return mk(`㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${F(1, a)} × ${F(n, b)} = (㉡ × ${b})분의 (1 × ㉠) = ㉢`, `${n}, ${a}, ${ans}`,
      [`1, ${a}, ${F(1, a * b)}`, `${a}, ${n}, ${S(a, n * b)}`, `${n}, ${b}, ${F(n, b * b)}`, `${n}, ${a}, ${F(n, a + b)}`, `${n}, ${a}, ${F(n + 1, a * b)}`, `1, ${n}, ${F(1, n * b)}`],
      `분자는 분자끼리, 분모는 분모끼리 곱해요. ${F(1, a)} × ${F(n, b)} = (${a} × ${b})분의 (1 × ${n}) = ${jo(ans, '이므로', '이므로')} ㉠ = ${n}, ㉡ = ${a}, ㉢ = ${ye(ans)}.`); };
  const picCalc = unit => () => { const a = unit ? R(2, 5) : R(3, 6), b = pick(range(2, 5).filter(v => v !== a)), n = unit ? 1 : pr(a, 2);
    if (gcd(n, b) > 1) return picCalc(unit)();
    const A = F(n, a), B = F(1, b), pre = `${A} × ${B} = `;
    return mk(`전체의 ${jo(A, '을', '를')} 다시 똑같이 ${ro(b)} 나눈 것 중의 1(🟪)을 색칠했어요.\n${grid(a, b, n, '🟪')}\n그림을 보고 ${A} × ${jo(B, '을', '를')} 바르게 계산한 것은 어느 것일까요?`,
      `${pre}(${a} × ${b})분의 (${n} × 1) = ${F(n, a * b)}`,
      [`${pre}(${a} + ${b})분의 (${n} + 1) = ${F(n + 1, a + b)}`, `${pre}(${a} + ${b})분의 (${n} × 1) = ${F(n, a + b)}`, `${pre}(${a} × ${b})분의 (${n} + 1) = ${F(n + 1, a * b)}`, `${pre}(${a} × 1)분의 (${n} × ${b}) = ${F(n * b, a)}`],
      `분자는 분자끼리, 분모는 분모끼리 곱해요. 색칠한 부분은 전체 ${a * b}칸 중 ${n}칸이므로 ${A} × ${B} = ${ye(F(n, a * b))}.`); };

  const T = {
    1: () => { const [d, n, k] = until(() => { const d = R(3, 9); return [d, pr(d), R(3, 7)]; }, ([d, n, k]) => n * k > d && (n * k) % d !== 0), A = F(n, d), s = S(n * k, d), f = v => `${v}, ${n * k}, ${s}`;
      return mk(`□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${Array(k).fill(A).join(' + ')}\n= ${A} × □ = ${d}분의 □ = □`, f(k), shuffle([k - 1, k + 1, k - 2, k + 2, k + 3]).map(f),
        `${jo(A, '을', '를')} ${k}번 더한 것이므로 ${A} × ${k} = ${ye(chain([F(n * k, d), s]))}.`); },
    2: () => { const d = R(4, 9), n = pr(d, 2), k = until(() => R(2, 5), v => v !== n && v < d && (n * v) % d !== 0), A = F(n, d), s = S(n * k, d), kind = R(0, 2), add = m => Array(m).fill(A).join(' + ');
      const ans = [`${F(k, d)} × ${n}`, s, add(k)][kind];
      const tip = [`${F(k, d)} × ${n}도 ${chain([F(k * n, d), s])}이므로 계산 결과가 같아요.`, `그래서 계산 결과가 같은 것은 ${ye(s)}.`, `${jo(A, '을', '를')} ${k}번 더한 것과도 같아요.`][kind];
      return mk(`${A} × ${J(k, '과', '와')} 계산 결과가 같은 것은 어느 것일까요?`, ans,
        shuffle([`${k}${A}`, `(${d} × ${k})분의 (${n} × ${k})`, add(k - 1), add(k + 1), `${A} + ${k}`, S(n * k + d, d), S(n * (k + 1), d), `${F(k, d)} × ${n + 1}`]),
        `${A} × ${k} = ${ye(chain([F(n * k, d), s]))}. ${tip}`); },
    3: () => { const d = R(3, 9), n = pr(d), k = until(() => R(2, 5), v => !(v === 2 && n === 2)), A = F(n, d), adds = Array(k).fill(n).join(' + '), ok = [`${d}분의 (${n} × ${k})`, `${d}분의 (${adds})`];
      return mk(`${A}의 ${k}배와 같은 것은 어느 것일까요?`, pick(ok),
        shuffle([`${A} + ${k}`, `(${d} × ${k})분의 ${n}`, `(${d} × ${k})분의 (${n} × ${k})`, `${d}분의 (${n} + ${k})`, `(${Array(k).fill(d).join(' + ')})분의 (${adds})`]),
        `${A}의 ${k}배는 ${A} × ${Y(k)}. 분모는 그대로 두고 분자에만 ${J(k, '을', '를')} 곱하므로 ${ok[0]} = ${ok[1]} = ${ye(chain([F(n * k, d), S(n * k, d)]))}.`); },
    4: () => { const o = mixNat(2, 5, 3, 9, 2, 9, true), [w, n, d] = o.ts[0], k = o.ts[1][0];
      return val(`다음을 계산한 값은 어느 것일까요?\n${o.ex}`, o, [[w * k * d + n, d], [w * d + n * k, d], [w * k * d + n * k + d, d]], `대분수를 가분수로 고쳐서 계산해요. ${ye(o.why)}.`); },
    5: () => { const o = until(() => mixNat(1, 3, 4, 9, 2, 12), v => gcd(v.ts[1][0], v.ts[0][2]) > 1), [w, n, d] = o.ts[0], k = o.ts[1][0], im = imp(o.ts[0]), c = 10 * w + n, pre = `${o.ex} = `;
      const wrong = [pre + chain([F(im, d * k), S(im, d * k)]), pre + M(w * k, n, d), `${pre}${F(im, d)} × ${k} = ${S(im * k + d, d)}`];
      if (c !== im) wrong.push(`${pre}${F(c, d)} × ${k} = ${S(c * k, d)}`);
      return mk(`${jo(o.ex, '을', '를')} 바르게 계산한 것은 어느 것일까요?`, `${pre}${F(im, d)} × ${k} = ${o.s}`, shuffle(wrong), `대분수를 가분수로 고친 다음 분자에 자연수를 곱해요. ${ye(o.why)}.`); },
    6: () => { const os = distinct(4, () => mixNat(1, 4, 3, 8, 2, 11)), ok = os[0];
      const bad = o => { const [w, n, d] = o.ts[0], k = o.ts[1][0]; return `${o.ex} = ${pick([M(w * k, n, d), S(w * d + n * k, d), S(o.N + o.D, o.D), M(w * k, n, d)])}`; };
      return mk('다음 중 바르게 계산한 것은 어느 것일까요?', `${ok.ex} = ${ok.s}`, os.slice(1).map(bad), `대분수를 가분수로 고쳐서 계산해요. ${ye(ok.why)}.`); },
    7: () => { const o = until(() => P([nat(R(2, 9)), pf(3, 9, 2)], true), notNat), k = o.ts[0][0], [, n, d] = o.ts[1], pre = `${o.ex} = `, line = (a, b) => pre + chain([F(a, b), S(a, b)]);
      return mk(`다음 중 ${jo(o.ex, '을', '를')} 바르게 계산한 것은 어느 것일까요?`, line(k * n, d),
        shuffle([[n, k * d], [k + n, k + d], [n, k + d], [k + n, d]].filter(([a, b]) => a * d !== k * n * b)).map(([a, b]) => line(a, b)),
        `자연수와 진분수의 곱은 분모는 그대로 두고 자연수를 분자에 곱해요. ${ye(o.why)}.`); },
    8: () => { const os = distinct(4, () => { const d = R(3, 9), m = R(2, 5), n = pr(d, 2); return { d, m, n, ex: `${d * m} × ${F(n, d)}` }; }), bad = os[0], v = bad.m * bad.n;
      return mk('다음 중 잘못 계산한 것은 어느 것일까요?', `${bad.ex} = ${pick([v + bad.m, v - bad.m, v + bad.n, v + 2])}`, os.slice(1).map(o => `${o.ex} = ${o.m * o.n}`),
        `자연수와 분모를 약분하여 계산해요. ${bad.ex} = ${bad.m} × ${bad.n} = ${Y(v)}.`); },
    9: () => { const d = R(4, 6), m = R(2, 5), N = d * m, [a1, a2, a3] = sample(range(1, d - 1), 3), f = a => F(a, d), kind = R(0, 1);
      const of = (a, v) => `${N}의 ${jo(f(a), '은', '는')} ${Y(v)}.`, by = (a, v) => `${N} × ${jo(f(a), '은', '는')} ${Y(v)}.`, cmp = (a, w) => `${N} × ${jo(f(a), '은', '는')} ${N}보다 ${w}.`;
      const ans = kind ? of(a2, m * a2 + m) : cmp(a1, '커요'), tr = kind ? [of(a1, m * a1), by(a3, m * a3), cmp(a1, '작아요')] : [of(a2, m * a2), by(a3, m * a3), of(a1, m * a1)];
      return mk(`0부터 ${N}까지를 똑같이 ${d}칸으로 나눈 띠예요. (한 칸의 크기는 ${m})\n0 ${rp('🟨', d)} ${N}\n띠를 보고 잘못 설명한 것은 어느 것일까요?`, ans, tr,
        kind ? `${N}의 ${jo(f(a2), '은', '는')} ${m}씩 ${a2}칸이므로 ${N} × ${f(a2)} = ${Y(m * a2)}.` : `${N} × ${f(a1)} = ${m * a1}이므로 ${N}보다 작아요. 자연수에 진분수를 곱하면 처음 수보다 작아져요.`); },
    10: () => { const k = R(2, 5), t = until(() => mx(1, 3, 3, 9), v => gcd(k, v[2]) === 1), d = t[2], im = imp(t), f = (i, p) => `${i}, ${p}, ${Math.floor(p / d)}, ${p % d}`;
      return mk(`㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${k} × ${Ms(t)} = ${k} × ${fracOf(d, '㉠')} = ${fracOf(d, '㉡')} = ㉢와 ${fracOf(d, '㉣')}`, f(im, k * im),
        shuffle([f(im - 1, k * (im - 1)), f(im, k + im), f(im - 1, k + im - 1), f(im + 1, k * (im + 1)), f(t[0] * d, k * t[0] * d)]),
        `${k} × ${Ms(t)} = ${k} × ${F(im, d)} = ${F(k * im, d)} = ${jo(U(k * im, d), '이므로', '이므로')} ㉠ = ${im}, ㉡ = ${k * im}, ㉢ = ${Math.floor(k * im / d)}, ㉣ = ${Y(k * im % d)}.`); },
    11: () => { const k = R(2, 6), t = until(() => mx(1, 3, 3, 9), v => gcd(k, v[2]) === 1), o = P([nat(k), t], true);
      return mk(`(자연수) × (대분수)의 계산에 대한 설명이에요. □ 안에 공통으로 들어갈 말은 어느 것일까요?\n예: ${o.ex}\n· 대분수는 □로 고쳐서 계산해요.\n· 계산 결과가 □이면 대분수로 고쳐요.`, '가분수',
        sample(['진분수', '대분수', '기약분수', '단위분수', '자연수'], 3), `대분수는 가분수로 고쳐서 계산하고, 계산 결과가 가분수이면 대분수로 고쳐요. ${ye(o.why)}.`); },
    12: () => { const os = distinct(4, () => { const [a, b] = sample(range(2, 9), 2); return { a, b, ex: `${F(1, a)} × ${F(1, b)}` }; }), bad = os[0];
      return mk('다음 중 잘못 계산한 것은 어느 것일까요?', `${bad.ex} = ${F(1, pick([bad.a + bad.b, bad.a + bad.b, Math.max(bad.a, bad.b), bad.a * bad.b + 1]))}`, os.slice(1).map(o => `${o.ex} = ${F(1, o.a * o.b)}`),
        `단위분수끼리의 곱은 분자는 1이고 분모는 두 분모의 곱이에요. ${bad.ex} = ${ye(F(1, bad.a * bad.b))}.`); },
    13: () => { const a = R(2, 6), b = R(2, 6), f = (x, y) => `${F(1, x)} × ${F(1, y)}`;
      return mk(`한 변의 길이가 1인 정사각형의 가로를 ${a}칸, 세로를 ${b}칸으로 똑같이 나누고 한 칸(🟩)만 색칠했어요.\n${grid(a, b, 1, '🟩')}\n색칠한 부분을 곱셈식으로 바르게 나타낸 것은 어느 것일까요?`, f(a, b),
        shuffle([[a - 1, b], [a, b - 1], [a + 1, b], [a, b + 1], [a + 1, b + 1], [a, a], [b, b], [2, a + b]]).filter(([x, y]) => x >= 2 && y >= 2 && x * y !== a * b).map(([x, y]) => f(x, y)),
        `색칠한 부분은 가로가 ${F(1, a)}, 세로가 ${F(1, b)}이므로 ${f(a, b)} = ${ye(F(1, a * b))}.`); },
    14: picCalc(true),
    15: picCalc(false),
    16: unitFill(true),
    17: unitFill(false),
    18: () => { const o = pp(3, 9, true), [[, n1, d1], [, n2, d2]] = o.ts;
      return val(`다음을 계산하면 얼마일까요?\n${o.ex}`, o, [[n1 * d2, d1 * n2], [n2, d1], [n1, d2], [n1 + n2, d1 + d2]], `분자는 분자끼리, 분모는 분모끼리 곱해요. ${ye(o.why)}.`); },
    19: () => { const os = distinct(4, ppCut), bad = os[0];
      return mk('다음 중 계산이 틀린 것은 어느 것일까요?', `${bad.ex} = ${S(pick([bad.N + 1, bad.N - 1].filter(v => v > 0)), bad.D)}`, os.slice(1).map(o => `${o.ex} = ${o.s}`), `약분하여 계산하면 ${ye(bad.why)}.`); },
    20: () => { const os = distinct(4, () => pp(3, 9)), ok = os[0], q = o => o.ts.map(t => [t[1], t[2]]);
      const ways = sample([(n1, d1, n2, d2) => `(${d1} × ${d2})분의 (${n1} + ${n2})`, (n1, d1, n2, d2) => `(${d1} + ${d2})분의 (${n1} + ${n2})`, (n1, d1, n2, d2) => `(${d1} × ${n2})분의 (${n1} × ${d2})`, (n1, d1, n2, d2) => `(${d1} + ${d2})분의 (${n1} × ${n2})`], 3);
      const [[n1, d1], [n2, d2]] = q(ok), right = `(${d1} × ${d2})분의 (${n1} × ${n2})`;
      return mk('다음 중 진분수의 곱셈 방법을 바르게 나타낸 것은 어느 것일까요?', `${ok.ex} = ${right}`, os.slice(1).map((o, i) => { const [[a, b], [c, e]] = q(o); return `${o.ex} = ${ways[i](a, b, c, e)}`; }),
        `진분수의 곱셈은 분모는 분모끼리, 분자는 분자끼리 곱해요. ${ok.ex} = ${right} = ${ye(chain([F(ok.n0, ok.d0), ok.s]))}.`); },
    21: () => { const o = until(() => three(2, 6, true), v => v.ts.filter(t => t[1] === 1).length >= 1), [a, b, c] = o.ts, pair = (x, y) => [x[1] * y[1], x[2] * y[2]];
      return val(`다음을 계산한 값은 어느 것일까요?\n${o.ex}`, o, [pair(a, b), pair(b, c), [o.n0, o.D], [a[1] + b[1] + c[1], a[2] + b[2] + c[2]], [o.N, o.D * 2]], `분자는 분자끼리, 분모는 분모끼리 곱해요. ${ye(o.why)}.`); },
    22: () => { const os = until(() => distinct(3, () => until(() => three(2, 9), v => v.g > 1 && v.D <= 100)), a => new Set(a.map(o => o.s)).size === 3);
      const lab = ['가', '나', '다'], mark = ['㉠', '㉡', '㉢'], p = shuffle([0, 1, 2]), res = []; p.forEach((pos, i) => { res[pos] = os[i].s; });
      const f = q => lab.map((l, i) => `${l}-${mark[q[i]]}`).join(', '), all = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
      return mk(`계산 결과를 찾아 바르게 이은 것은 어느 것일까요?\n${os.map((o, i) => `${lab[i]}: ${o.ex}`).join('\n')}\n${res.map((s, i) => `${mark[i]} ${s}`).join('   ')}`, f(p), shuffle(all.map(f)),
        `약분하여 계산하면 ${ye(os.map((o, i) => `${lab[i]}: ${o.ex} = ${o.s}`).join(', '))}.`); },
    23: () => { const o = until(() => three(5, 17), v => v.g > 1 && v.D <= 150 && new Set(v.ts.map(t => t[2])).size === 3), [a, b, c] = o.ts, pair = (x, y) => [x[1] * y[1], x[2] * y[2]];
      return val(`세 분수의 곱은 얼마일까요?\n${o.ts.map(Ms).join('     ')}`, o, [pair(a, b), pair(b, c), pair(a, c), [o.N * 2, o.D]], `세 분수를 곱할 때 약분하여 계산해요. ${ye(o.why)}.`); },
    24: () => { const o = until(() => mm(2, 3, 7, true), v => v.ts[0][2] !== v.ts[1][2] && v.D > 1), [x, y] = o.ts;
      return val(`㉮에 알맞은 수는 어느 것일까요?\n${o.ex} = ${fracOf(x[2], '□')} × ${fracOf(y[2], '□')} = ${fracOf(o.d0, '□')} = ㉮`, o, [classic(o), [(x[0] + y[0]) * o.d0 + x[1] * y[1], o.d0], [x[0] * y[0] * o.d0 + x[1] * y[2] + y[1] * x[2], o.d0]],
        `대분수를 가분수로 고쳐서 계산해요. ${ye(o.why)}.`); },
    25: () => { const os = distinct(4, mmCut), ok = os[0], bad = o => `${o.ex} = ${S(...pick([classic(o), classic(o), [o.N + o.D, o.D], [o.N > o.D ? o.N - o.D : o.N + 2 * o.D, o.D]]))}`;
      return mk('다음 중 계산이 옳은 것은 어느 것일까요?', `${ok.ex} = ${ok.s}`, os.slice(1).map(bad), `대분수를 가분수로 고친 다음 약분하여 계산해요. ${ye(ok.why)}.`); },
    26: () => { const o = until(mmCut, v => v.ts[0][0] <= 3 && v.ts[1][0] <= 3), [x, y] = o.ts;
      return val(`다음을 바르게 계산한 값은 어느 것일까요?\n${o.ex}`, o, [classic(o), [x[0] * y[0] * o.d0 + x[1] * y[2] + y[1] * x[2], o.d0], [(x[0] + y[0]) * o.d0 + x[1] * y[1], o.d0]], `대분수를 가분수로 고친 다음 약분하여 계산해요. ${ye(o.why)}.`); },
    27: () => { const k = R(2, 6), o = until(() => P([mx(1, 3, 2, 6), mx(1, 3, 2, 6), nat(k)]), v => v.ts[0][2] !== v.ts[1][2]), [x, y] = o.ts, two = P([x, y]), cl = classic(two);
      return val(`다음을 계산한 값은 어느 것일까요?\n${o.ex}`, o, [[two.N, two.D], [cl[0] * k, cl[1]], [imp(x) * k, x[2]], [x[0] * y[0] * k * o.d0 + x[1] * y[1], o.d0]], `대분수를 가분수로 고쳐서 차례로 곱해요. ${ye(o.why)}.`); },
    28: () => { const k = R(2, 9), x = mx(1, 2, 3, 9), c = R(2, 9), o = P([x, [0, 1, c], nat(k)]);
      return val(`다음을 계산한 값은 어느 것일까요?\n${o.ex}`, o, [[imp(x), x[2] * c], [imp(x) * k, x[2]], [k, x[2] * c], [x[0] * x[2] * c * k + x[1] * k, x[2] * c]], `대분수를 가분수로 고친 다음 분자는 분자끼리, 분모는 분모끼리 곱해요. ${ye(o.why)}.`); },
    29: () => { for (;;) { const k = R(2, 5), [b, d] = sample(range(2, 6), 2), a = pr(b), c = pr(d), L = b * d / gcd(b, d), x = a * L / b - c * L / d, e = R(2, 4), t = mx(1, 3, 2, 5), im = imp(t), f = t[2];
      if (x <= 0) continue;
      const o = { N: (k * L + x) * im, D: L * e * f }, g = gcd(o.N, o.D); o.N /= g; o.D /= g;
      if (o.D > 120 || o.D === 1) continue;
      const mid = S(x, L), inn = F(k * L + x, L);
      return val(`다음을 계산한 값은 어느 것일까요?\n{${k} + (${F(a, b)} - ${F(c, d)})} × ${F(1, e)} × ${Ms(t)}`, o, [[x * im, L * e * f], [k * L + x, L], [(k * L + x) * im, L * f], [(k * L + x), L * e], [(k * L + a * L / b + c * L / d) * im, L * e * f]],
        `괄호 안을 먼저 계산해요. ${F(a, b)} - ${F(c, d)} = ${chain([`${F(a * L / b, L)} - ${F(c * L / d, L)}`, F(x, L), mid])}이고 ${k} + ${mid} = ${jo(inn, '이므로', '이므로')} ${inn} × ${F(1, e)} × ${F(im, f)} = ${ye(chain([F(o.N, o.D), S(o.N, o.D)]))}.`); } },
    30: () => { const w = R(1, 2), d = pick([2, 3, 4, 5, 6, 10, 12, 15, 20, 30]), n = pr(d), m = n * 60 / d, t = [w, n, d], tot = w * 60 + m, f = (h, v) => `${h}시간 ${v}분`;
      return mk(`${Ms(t)}시간은 몇 시간 몇 분일까요?`, f(w, m),
        shuffle([[w === 1 ? 3 : 1, m], [w, n], [w, m + 10], [w, m - 10], [w, m + 20], [w, m - 20], [w + 1, m], [w, d]].filter(([h, v]) => v > 0 && v < 60)).map(([h, v]) => f(h, v)),
        `1시간은 60분이므로 ${Ms(t)} × 60 = ${F(imp(t), d)} × 60 = ${tot}(분)이에요. ${tot} ÷ 60 = ${w} … ${m}이므로 ${ye(f(w, m))}.`); }
  };
  const A1 = '(진분수)×(자연수) 알아보기', A2 = '(대분수)×(자연수) 알아보기', A3 = '(자연수)×(진분수) 알아보기', A4 = '(자연수)×(대분수) 알아보기', B1 = '(단위분수)×(단위분수) 알아보기', B2 = '(단위분수)×(진분수)',
    B3 = '(진분수)×(진분수) 알아보기', D = '세 분수의 곱셈', E = '(대분수)×(대분수) 알아보기', G = '여러 가지 분수의 곱셈';
  const META = { 1: [A1, 94], 2: [A1, 81], 3: [A1, 87], 4: [A2, 88], 5: [A2, 86], 6: [A2, 79], 7: [A3, 93], 8: [A3, 88], 9: [A3, 86], 10: [A4, 90],
    11: [A4, 93], 12: [B1, 94], 13: [B1, 86], 14: [B1, 96], 15: [B2, 94], 16: [B2, 89], 17: [B2, 88], 18: [B3, 93], 19: [B3, 81], 20: [B3, 89],
    21: [D, 92], 22: [D, 86], 23: [D, 85], 24: [E, 88], 25: [E, 71], 26: [E, 85], 27: [G, 83], 28: [G, 85], 29: [G, 73], 30: ['시간 문제 해결하기', 82] };
  return C.unit({ unit: '분수의 곱셈', key: '5-2-1', max: 200, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_2_2;
