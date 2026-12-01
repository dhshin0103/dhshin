// 스쿨 go 문제 생성기 — 초6 2학기 1단원 「분수의 나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-2] 01. 분수의 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 분수는 [3/4], 대분수는 1[3/4]처럼 써요. 계산은 분자·분모 정수로 정확히 하고, 답은 기약분수(1보다 크면 대분수)로 나타내요.
// 분자·분모에 빈칸이나 기호가 들어가는 분수는 그릴 수 없어서 「15분의 ㉠」, 「□분의 △」처럼 읽는 순서대로 써요.
const GEN_6_2_1 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const F = (n, d) => `[${n}/${d}]`;
  const M = (w, n, d) => w ? (n ? `${w}[${n}/${d}]` : `${w}`) : `[${n}/${d}]`;   // 대분수 (자연수 부분이 0이면 분수, 분자가 0이면 자연수)
  const U = (n, d) => M(Math.floor(n / d), n % d, d);   // n/d를 약분하지 않고 대분수로
  const S = (n, d) => { const k = gcd(n, d); return U(n / k, d / k); };   // n/d를 기약분수(대분수)로
  const red = (n, d) => { const k = gcd(n, d); return [n / k, d / k]; };
  // 분수는 「7분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const tail = s => { const m = /\[(\d+)\/\d+\]$/.exec(String(s)); return m ? m[1] : String(s); };
  const jo = (s, a, b) => `${s}${C.hasBat(tail(s)) ? a : b}`;
  const ye = s => jo(s, '이에요', '예요');
  const chain = st => st.filter((s, i) => i === 0 || s !== st[i - 1]).join(' = ');
  const steps = (n, d) => { const [N, D] = red(n, d); return chain([F(n, d), ...(D > 1 ? [F(N, D)] : []), S(N, D)]); };   // [35/6] = 5[5/6]
  const pr = (d, lo = 1, hi = d - 1) => pick(range(lo, hi).filter(n => gcd(n, d) === 1));   // d와 서로소인 분자
  // 조건이 맞을 때까지 다시 뽑아요. 끝없이 돌지 않게 횟수를 정해 두고, 넘으면 오류를 내서 core가 다시 만들게 해요
  const until = (f, ok) => { for (let i = 0; i < 3000; i++) { const o = f(); if (ok(o)) return o; } throw new Error('조건에 맞는 수를 찾지 못했어요'); };
  const distinct = (n, f) => until(() => Array.from({ length: n }, f), a => new Set(a.map(o => o.ex)).size === n);
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 2로 / 3으로
  const dx = (a, b, c, d) => `${F(a, b)} ÷ ${F(c, d)}`;
  // 값을 고르는 문제: 정답 N/D(기약), 오답은 [분자, 분모] 쌍 (값이 정답과 같으면 빼요)
  const val = (q, N, D, extra, e, suf = '') => mk(q, S(N, D) + suf,
    [...shuffle(extra), ...shuffle([[N + 1, D], [N - 1, D], [N + D, D], [N - D, D], [D, N], [N + 2, D]])].filter(([n, d]) => n > 0 && d > 0 && n * D !== N * d).map(([n, d]) => S(n, d) + suf), e);
  // 분모가 같고 분자끼리 나누어떨어지지 않는 (분수) ÷ (분수). 몫의 자연수 부분이 wlo 이상
  const sameDen = (dlo, dhi, wlo, tag, extra) => () => { const [d, a, b] = until(() => { const d = R(dlo, dhi), b = R(2, d - 2); return [d, R(b + 1, d - 1), b]; }, ([, a, b]) => gcd(a, b) === 1 && Math.floor(a / b) >= wlo), ex = dx(a, d, b, d);
    return val(`${tag}\n${ex}${tag.includes('□') ? ' = □' : ''}`, a, b, extra(a, b, d), `분모가 같으면 분자끼리 나눠요. ${ex} = ${a} ÷ ${b} = ${ye(steps(a, b))}.`); };
  // 띠 그림: d칸 중 m칸 색칠, a칸씩 묶기 → [m/d] ÷ [a/d] = ㉠ ÷ ㉡ = ㉢
  const strip = unitDiv => () => { const [d, a, k] = unitDiv ? (() => { const d = R(4, 9); return [d, 1, R(2, d - 1)]; })() : until(() => [R(5, 12), R(2, 4), R(2, 5)], ([d, a, k]) => a * k < d), m = a * k, f = (x, y, z) => `${x}, ${y}, ${z}`, ex = dx(m, d, a, d), e = unitDiv ? '🟩' : '🟨';
    return mk(`0부터 1까지를 똑같이 ${d}칸으로 나눈 띠에서 ${m}칸(${e})을 색칠하고, ${a}칸씩 묶어 보았어요.\n0 ${rp(e, m)}${rp('⬜', d - m)} 1\n㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${ex} = ㉠ ÷ ㉡ = ㉢`, f(m, a, k),
      shuffle([f(m, d, S(m, d)), f(d, a, S(d, a)), f(a, m, S(a, m)), f(m, a, S(a, m)), f(d, m, S(d, m))]),
      `${jo(F(m, d), '은', '는')} ${jo(F(1, d), '이', '가')} ${m}개이${unitDiv ? '므로' : `고 ${jo(F(a, d), '은', '는')} ${jo(F(1, d), '이', '가')} ${a}개이므로`} ${ex}의 몫은 ${m} ÷ ${ro(a)} 계산할 수 있어요. ${m} ÷ ${a} = ${Y(k)}.`); };
  // 수직선: [1/k]만큼이 n이면 1만큼은 n × k
  const unitLine = times => () => { const n = R(2, 9), k = R(2, 9), p = n * k, u = F(1, k), f = (x, y, z) => `${x}, ${y}, ${z}`;
    return mk(`${times ? `수직선에서 ${u}만큼에 해당하는 수가 ${n}이면, 1만큼에 해당하는 수는 ${n}의 ${k}배인 ㉠이에요.` : `수직선에서 ${u}만큼에 해당하는 수가 ${n}일 때, 1만큼에 해당하는 수는 ㉠이에요.`}\n㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${n} ÷ ${u} = ${n} × ㉡ = ㉢`, f(p, k, p),
      shuffle(times ? [f(p, u, S(n, k)), f(n + k, k, n + k), f(p, k, S(n, k)), f(p, u, p), f(S(n, k), u, S(n, k))] : [f(p, u, S(n, k)), f(S(n, k), u, S(n, k)), f(n + k, k, n + k), f(p, u, p), f(S(n, k), k, p)]),
      `${u}만큼이 ${n}이면 1만큼은 ${n}의 ${k}배예요. ${n} ÷ ${u} = ${n} × ${k} = ${p}이므로 ㉠ = ${p}, ㉡ = ${k}, ㉢ = ${Y(p)}.`); };
  // (자연수) ÷ (단위분수) = (자연수) × (분모). 곱이 P가 되는 (자연수, 분모) 쌍
  const pairs = P => range(2, 12).filter(n => P % n === 0 && P / n >= 2 && P / n <= 18).map(n => [n, P / n]);
  const ud = ([n, k]) => `${n} ÷ ${F(1, k)}`;
  // (자연수) ÷ (진분수), 자연수가 분자의 배수
  const natDiv = thi => { const a = R(2, 5), d = until(() => R(a + 1, 9), v => gcd(v, a) === 1), t = R(2, thi); return { a, d, t, n: a * t, ans: t * d, ex: `${a * t} ÷ ${F(a, d)}` }; };
  // (분수) ÷ (분수) 한 쌍 (기약분수, 분자는 2 이상)
  const pairFr = () => { const b = R(2, 9), d = R(2, 9), a = pr(b, 2, 9), c = pr(d, 2, 9); return { a, b, c, d, ex: dx(a, b, c, d), A: F(a, b), ok: `${F(a, b)} × ${F(d, c)}` }; };
  const pairOK = o => o.a !== undefined && !(o.a === o.c && o.b === o.d);
  // (가분수)는 (진분수)의 몇 배
  const timesQ = (lo, hi) => () => { const [A, b, c, d] = until(() => { const b = R(2, 9), d = pick(range(2, 9).filter(v => v !== b)); return [pr(b, b + 1, 2 * b + 3), b, pr(d), d]; }, ([A, b, c, d]) => A * d >= lo * b * c && A * d < hi * b * c && (A * d) % (b * c) !== 0), [N, D] = red(A * d, b * c);
    return val(`${jo(F(A, b), '은', '는')} ${F(c, d)}의 몇 배일까요?`, N, D, [[A * c, b * d], [b * c, A * d], [A * b, c * d]],
      `나누는 분수의 분모와 분자를 바꾸어 곱해요. ${dx(A, b, c, d)} = ${F(A, b)} × ${F(d, c)} = ${steps(A * d, b * c)}(배)예요.`, '배'); };
  // 세 분수의 계산: [a/b] ÷ [c/d] (÷ 또는 ×) [e/f]
  const three = div2 => () => { const fr = () => { const d = R(2, 15); return [pr(d), d]; };
    const [[a, b], [c, d], [e, f], N, D] = until(() => { const x = fr(), y = fr(), z = fr(), [N, D] = div2 ? red(x[0] * y[1] * z[1], x[1] * y[0] * z[0]) : red(x[0] * y[1] * z[0], x[1] * y[0] * z[1]); return [x, y, z, N, D]; },
      ([x, y, z, N, D]) => x[0] > 1 && y[0] > 1 && z[0] > 1 && new Set([x[1], y[1], z[1]]).size === 3 && D > 1 && D <= 60 && N <= 99 && N < 6 * D && x[0] * y[1] * Math.max(z[0], z[1]) <= 900);
    const ex = `${F(a, b)} ÷ ${F(c, d)} ${div2 ? '÷' : '×'} ${F(e, f)}`;
    return div2
      ? val(`분수의 나눗셈의 몫은 얼마일까요?\n${ex}`, N, D, [[a * d * e, b * c * f], [a * c * e, b * d * f], [a * c * f, b * d * e]], `나눗셈을 곱셈으로 바꿔서 한꺼번에 계산해요. ${ex} = ${F(a, b)} × ${F(d, c)} × ${F(f, e)} = ${ye(chain([F(N, D), S(N, D)]))}.`)
      : val(`다음을 계산한 값은 어느 것일까요?\n${ex}`, N, D, [[a * d * f, b * c * e], [a * c * e, b * d * f], [a * c * f, b * d * e]], `나눗셈을 곱셈으로 바꿔서 한꺼번에 계산해요. ${ex} = ${F(a, b)} × ${F(d, c)} × ${F(e, f)} = ${ye(chain([F(N, D), S(N, D)]))}.`); };

  const T = {
    1: () => { const os = distinct(4, () => { const d = R(3, 13), b = R(1, Math.floor((d - 1) / 2)), k = R(2, Math.floor((d - 1) / b)); return { a: b * k, b, d, k, ex: dx(b * k, d, b, d) }; }), bad = os[0];
      return mk('다음 중 잘못 계산한 것은 어느 것일까요?', `${bad.ex} = ${pick([F(bad.k, bad.d), F(bad.a - bad.b, bad.d), F(bad.b, bad.d)])}`, os.slice(1).map(o => `${o.ex} = ${o.k}`),
        `분모가 같으면 분자끼리 나눠요. ${bad.ex} = ${bad.a} ÷ ${bad.b} = ${Y(bad.k)}.`); },
    2: () => { const d = R(4, 9), n = R(2, d - 1), th = pick(['끈', '리본', '철사', '색 테이프', '털실']), A = F(n, d), u = F(1, d), f = (x, y) => `${x}, ${y}`;
      return mk(`길이가 ${A} m인 ${J(th, '을', '를')} ${u} m씩 자르려고 해요.\n0 ${rp('🟦', n)}${rp('⬜', d - n)} 1 m\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n· ${A} m를 ${u} m씩 자르면 □도막이 돼요.\n· ${jo(A, '은', '는')} ${jo(u, '이', '가')} ${n}개이므로 ${A} ÷ ${u} = □`, f(n, n),
        shuffle([f(n, 1), f(1, n), f(d, n), f(n, d), f(d, d), f(n, F(n, d))]),
        `${A} m를 ${u} m씩 자르면 ${n}도막이 돼요. ${jo(A, '은', '는')} ${jo(u, '이', '가')} ${n}개이므로 ${A} ÷ ${u} = ${n} ÷ 1 = ${Y(n)}.`); },
    3: strip(false),
    4: strip(true),
    5: sameDen(5, 10, 1, '□ 안에 알맞은 수는 어느 것일까요?', (a, b, d) => [[b, a], [a, 2 * d], [a - b, b]]),
    6: sameDen(7, 12, 2, '□ 안에 알맞은 수를 바르게 구한 것은 어느 것일까요?', (a, b) => [[b, a], [a + 2 * b, b]]),
    7: sameDen(9, 15, 1, '분수의 나눗셈을 계산한 값은 어느 것일까요?', (a, b, d) => [[b, a], [d + b, d]]),
    8: () => { const [p, q] = until(() => sample(range(2, 7), 2), ([x, y]) => gcd(x, y) === 1), hi = Math.max(p, q), lo = Math.min(p, q), it = (a, b, c, d) => ({ a, b, c, d, ex: dx(a, b, c, d) });
      const k = R(2, 3), d = R(hi * k + 1, hi * k + 4), d1 = R(hi + 1, hi + 3), m = R(2, 3), dd = R(hi * 2 + 1, hi * 2 + 3), d2 = R(hi + 1, hi + 3), same = Math.random() < 0.4;
      const ans = same ? it(p * k, d, q * k, d) : it(p, d1, q * m, d1 * m);
      const why = same ? `분모가 같으면 분자끼리 나눠요. ${ans.ex} = ${p * k} ÷ ${q * k} = ${p} ÷ ${Y(q)}.` : `분모를 같게 통분하여 분자끼리 나눠요. ${ans.ex} = ${dx(p * m, d1 * m, q * m, d1 * m)} = ${p * m} ÷ ${q * m} = ${p} ÷ ${Y(q)}.`;
      return mk(`${J(`${p} ÷ ${q}`, '과', '와')} 몫이 같은 식은 어느 것일까요?`, ans.ex,
        shuffle([it(q * 2, dd, p * 2, dd), it(p, d2, q, d2 + 1), it(R(1, lo - 1), p, 0, q), it(p * 2, dd, q, dd), it(p, d2, q * 2, d2)].map(o => o.c ? o : it(o.a, p, o.a, q)).filter(o => o.a * o.d * q !== o.b * o.c * p)).map(o => o.ex), why); },
    9: () => { const [b, d] = until(() => sample(range(3, 12), 2), ([x, y]) => x % y && y % x && x * y / gcd(x, y) <= 60), L = b * d / gcd(b, d), a = pr(b), c = pr(d), x = a * L / b, y = c * L / d, [N, D] = red(x, y);
      return val(`㉠은 ㉡의 몇 배일까요?\n㉠ ${F(a, b)}　　㉡ ${F(c, d)}`, N, D, [[a * c, b * d], [D, N], [a + c, b + d]],
        `㉠ ÷ ㉡을 통분하여 분자끼리 나눠요. ${dx(a, b, c, d)} = ${dx(x, L, y, L)} = ${x} ÷ ${y} = ${steps(x, y)}(배)예요.`, '배'); },
    10: () => { const b = R(2, 6), m = R(2, 3), a = pr(b), c = pr(b * m, 2), x = a * m, [N, D] = red(x, c);
      return val(`㉡은 ㉠의 몇 배일까요?\n㉠ ${F(c, b * m)}　　㉡ ${F(a, b)}`, N, D, [[D, N], [a * c, b * b * m], [a, c]],
        `㉡ ÷ ㉠을 통분하여 분자끼리 나눠요. ${dx(a, b, c, b * m)} = ${dx(x, b * m, c, b * m)} = ${x} ÷ ${c} = ${steps(x, c)}(배)예요.`, '배'); },
    11: unitLine(false),
    12: unitLine(true),
    13: () => { const n = R(2, 9), [k1, k2] = sample(range(2, 10), 2), f = (x, y) => `${x}, ${y}`;
      return mk(`㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${n} ÷ ${F(1, k1)} = ㉠\n${n} ÷ ${F(1, k2)} = ㉡`, f(n * k1, n * k2),
        shuffle([f(S(n, k1), S(n, k2)), f(n * k1, S(n, k2)), f(S(n, k1), n * k2), f(n * k2, n * k1), f(n + k1, n + k2)]),
        `(자연수) ÷ (단위분수)는 자연수에 단위분수의 분모를 곱해요. ㉠ = ${n} × ${k1} = ${n * k1}, ㉡ = ${n} × ${k2} = ${Y(n * k2)}.`); },
    14: () => { const P = pick([12, 18, 20, 24, 30, 36, 40, 48, 60, 72]), ps = sample(pairs(P), 4), [n, k0] = ps[3], k = pick([k0 - 1, k0 + 1].filter(v => v >= 2));
      return mk('나눗셈의 몫이 다른 하나는 어느 것일까요?', ud([n, k]), ps.slice(0, 3).map(ud),
        `(자연수) ÷ (단위분수)는 자연수에 단위분수의 분모를 곱해요. ${ud([n, k])} = ${n} × ${k} = ${n * k}이고, 나머지는 모두 몫이 ${Y(P)}.`); },
    15: () => { const { a, d, t, n, ans, ex } = natDiv(5), s = d + ans;
      return mk(`${jo(ex, '을', '를')} 계산하는 과정이에요. ㉠, ㉡에 알맞은 수의 합은 얼마일까요?\n${ex} = (${n} ÷ ${a}) × ㉠ = ㉡`, s,
        shuffle([ans, a + ans, t + ans, s + d, s + a, d + n * a].filter(v => v <= 100)),
        `${ex} = (${n} ÷ ${a}) × ${d} = ${t} × ${d} = ${Y(ans)}. ㉠ = ${d}, ㉡ = ${ans}이므로 합은 ${d} + ${ans} = ${Y(s)}.`); },
    16: () => { const a = R(2, 8), d = until(() => R(a + 1, 9), v => gcd(v, a) === 1), n = until(() => R(2, 7), v => gcd(v, a) === 1), ex = `${n} ÷ ${F(a, d)}`, f = (x, y, z) => `${x}, ${y}, ${z}`;
      return mk(`㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${ex} = ${n} × (㉡분의 ㉠) = ㉢`, f(d, a, S(n * d, a)),
        shuffle([f(a, d, S(n * a, d)), f(a, d, S(n * d, a)), f(d, a, S(n * a, d)), f(d, a, S(d, n * a)), f(a, d, S(a, n * d))]),
        `나누는 분수의 분모와 분자를 바꾸어 곱해요. ${ex} = ${n} × ${F(d, a)} = ${jo(steps(n * d, a), '이므로', '이므로')} ㉠ = ${d}, ㉡ = ${a}, ㉢ = ${ye(S(n * d, a))}.`); },
    17: () => { const { a, d, ans, n, ex } = natDiv(9);
      return mk(`다음 분수의 나눗셈을 계산한 값은 어느 것일까요?\n${ex}`, ans, shuffle([`${ans - 2}[1/2]`, `${ans - 1}[1/2]`, `${ans}[1/2]`, `${ans + 1}`, `${ans - 1}`, S(n * a, d)]),
        `자연수와 진분수의 나눗셈은 나누는 분수의 분모와 분자를 바꾸어 자연수에 곱해요. ${ex} = ${n} × ${F(d, a)} = ${Y(ans)}.`); },
    18: () => { const { a, d, n, ex } = natDiv(8), ok = `(${n} ÷ ${a}) × ${d}`;
      return mk(`${jo(ex, '과', '와')} 계산 결과가 같은 식은 어느 것일까요?`, ok, shuffle([`(${n} ÷ ${d}) × ${a}`, `(${n} × ${a}) ÷ ${d}`, `${n} ÷ (${a} × ${d})`, `(${n} ÷ ${a}) ÷ ${d}`, `${n} × ${a} × ${d}`]),
        `(자연수) ÷ (분수)는 자연수를 분수의 분자로 나눈 다음 분모를 곱해요. ${ex} = (${n} ÷ ${a}) × ${Y(d)}.`); },
    19: () => { const os = distinct(4, () => until(pairFr, pairOK)), bad = os[0], good = o => `${o.ex} = ${o.ok} = ${steps(o.a * o.d, o.b * o.c)}`;
      const wrong = pick([`${bad.A} × ${F(bad.c, bad.d)} = ${steps(bad.a * bad.c, bad.b * bad.d)}`, `${F(bad.b, bad.a)} × ${F(bad.d, bad.c)} = ${steps(bad.b * bad.d, bad.a * bad.c)}`]);
      return mk('다음 중 잘못 계산한 것은 어느 것일까요?', `${bad.ex} = ${wrong}`, os.slice(1).map(good),
        `나누어지는 수는 그대로 두고, 나누는 분수의 분모와 분자를 바꾸어 곱해야 해요. ${ye(good(bad))}.`); },
    20: () => { const q = R(2, 5), p = pr(q, q + 1, 9), m = R(2, 4), dd = R(p + 2, p + 4), e = pick(range(3, 9).filter(v => gcd(v, 2 * p) === 1)), it = (a, b, c, d) => ({ a, b, c, d, ex: dx(a, b, c, d) }), ans = it(p, q * m, 1, m);
      return mk(`${J(`${p} ÷ ${q}`, '과', '와')} 몫이 같은 식은 어느 것일까요?`, ans.ex,
        shuffle([it(q, dd, 1, dd), it(p, dd, q + 1, dd), it(p + 1, dd, q, dd), it(2 * p, e, p, 2 * e), it(p, q * m, 1, q)].filter(o => o.a * o.d * q !== o.b * o.c * p)).map(o => o.ex),
        `${p} ÷ ${q} = ${steps(p, q)}이고, ${ans.ex} = ${F(p, q * m)} × ${m} = ${jo(steps(p, q), '이므로', '이므로')} 두 식의 몫이 같아요.`); },
    21: () => { const [a, b, c, d] = sample(['○', '△', '□', '★', '◇', '♡'], 4), g = (n1, d1, n2, d2) => `(${d1}분의 ${n1}) × (${d2}분의 ${n2})`;
      return mk(`다음 식과 계산한 값이 같은 것은 어느 것일까요? (기호는 모두 서로 다른 자연수예요.)\n(${b}분의 ${a}) ÷ (${d}분의 ${c})`, g(a, b, d, c),
        shuffle([g(a, b, c, d), g(b, a, d, c), g(b, a, c, d), g(c, b, a, d), g(d, a, b, c)]),
        `나누어지는 수는 그대로 두고, 나누는 분수의 분모와 분자를 바꾸어 곱해요. (${b}분의 ${a}) ÷ (${d}분의 ${c}) = ${g(a, b, d, c)}`.replace(/$/, '이에요.')); },
    22: () => { const os = distinct(4, () => until(pairFr, pairOK)), ok = os[0];
      const bad = o => `${o.ex} = ${pick([`${o.A} × ${F(o.c, o.d)}`, `${F(o.b, o.a)} × ${F(o.d, o.c)}`, `${F(o.b, o.a)} × ${F(o.c, o.d)}`, `${o.A} × ${F(o.c, o.d)}`])}`;
      return mk('나눗셈을 곱셈식으로 고친 것이에요. 바르게 나타낸 것은 어느 것일까요?', `${ok.ex} = ${ok.ok}`, os.slice(1).map(bad),
        `나누어지는 수는 그대로 두고, 나누는 분수의 분모와 분자를 바꾸어 곱해요. ${ok.ex} = ${ye(ok.ok)}.`); },
    23: () => { const [b, m, A, c] = until(() => { const b = R(2, 5), m = R(2, 5), A = pr(b, b + 1, 3 * b); return [b, m, A, pick(range(2, b * m - 1).filter(v => (A * m) % v === 0 && gcd(v, b * m) === 1).concat([0]))]; }, o => o[3] > 0 && o[3] !== o[2] * o[1]);
      const D = b * m, P = A * m, r = P / c, f = (x, y) => `${x}, ${y}`, ex = dx(A, b, c, D);
      return mk(`${jo(ex, '을', '를')} 분모를 같게 하여 계산하는 과정이에요. ㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${ex} = ${D}분의 ㉠ ÷ ${F(c, D)} = ㉠ ÷ ${c} = ㉡`, f(P, r),
        shuffle([f(A * b, S(A * b, c)), f(A, S(A, c)), f(P, r + 1), f(A + m, S(A + m, c)), f(P + c, r + 1), f(P, c)]),
        `분모를 ${ro(D)} 같게 하면 ${F(A, b)} = ${jo(F(P, D), '이므로', '이므로')} ㉠ = ${Y(P)}. ${dx(P, D, c, D)} = ${P} ÷ ${c} = ${r}이므로 ㉡ = ${Y(r)}.`); },
    24: timesQ(1, 2),
    25: timesQ(2, 6),
    26: () => { const fr = () => { const d = R(2, 10); return [pr(d, d + 1, 3 * d), d]; }, dv = (x, y) => red(x[0] * y[1], x[1] * y[0]), fine = ([N, D]) => D > 1 && D <= 20 && N <= 60 && N < 6 * D;
      const [A, B, Cc, Dd] = until(() => [fr(), fr(), fr(), fr()], ([a, b, c, d]) => new Set([a, b, c, d].map(String)).size === 4 && [dv(a, b), dv(c, d), dv(a, c), dv(b, d)].every(fine));
      const P = x => F(x[0], x[1]), rs = [dv(Cc, Dd), dv(A, Cc), dv(B, Dd)], s = rs.map(([N, D]) => S(N, D));
      const alt = ([N, D]) => S(...pick([[N + 1, D], [N - 1, D], [N + D, D], [N - D, D], [D, N]].filter(([n, d]) => n > 0 && n * D !== N * d))), w = rs.map(alt), f = (x, y, z) => `㉠ ${x}, ㉡ ${y}, ㉢ ${z}`;
      const line = (x, y) => `${P(x)} ÷ ${P(y)} = ${P(x)} × ${F(y[1], y[0])} = ${steps(x[0] * y[1], x[1] * y[0])}`;
      return mk(`→ 방향과 ↓ 방향으로 나눗셈을 해서 빈칸을 채우려고 해요. ㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n→ ${P(A)} ÷ ${P(B)} = ${S(...dv(A, B))}\n→ ${P(Cc)} ÷ ${P(Dd)} = ㉠\n↓ ${P(A)} ÷ ${P(Cc)} = ㉡\n↓ ${P(B)} ÷ ${P(Dd)} = ㉢`, f(s[0], s[1], s[2]),
        shuffle([f(w[0], s[1], s[2]), f(s[0], w[1], s[2]), f(s[0], s[1], w[2]), f(w[0], w[1], s[2]), f(s[0], w[1], w[2]), f(w[0], s[1], w[2])]),
        `나누는 분수의 분모와 분자를 바꾸어 곱해요. ㉠ ${line(Cc, Dd)}, ㉡ ${line(A, Cc)}, ㉢ ${ye(line(B, Dd))}.`); },
    27: () => { const P = pick([12, 16, 18, 20, 24, 30, 36, 40, 48]), [base, ok, ...rest] = shuffle(pairs(P)), src = [base, ok, ...rest];
      const wr = shuffle(src.flatMap(([x, y]) => [[x, y + 1], [x, y - 1], [x + 1, y], [x - 1, y]]).filter(([x, y]) => x >= 2 && y >= 2 && x * y !== P)).map(ud);
      return mk(`${jo(ud(base), '과', '와')} 계산 결과가 같은 것은 어느 것일까요?`, ud(ok), wr,
        `(자연수) ÷ (단위분수)는 자연수에 단위분수의 분모를 곱해요. ${ud(base)} = ${base[0]} × ${base[1]} = ${P}이고, ${ud(ok)} = ${ok[0]} × ${ok[1]} = ${P}이므로 계산 결과가 같아요.`); },
    28: three(true),
    29: three(false),
    30: () => { const [a, b, w, c, d] = until(() => { const b = R(3, 9), d = R(2, 7); return [pr(b), b, R(1, 3), pr(d), d]; }, ([a, b, w, c, d]) => a > 1 && b !== d && b * (w * d + c) / gcd(a * d, b * (w * d + c)) <= 60), im = w * d + c, [N, D] = red(a * d, b * im), ex = `${F(a, b)} ÷ ${M(w, c, d)}`;
      return val(`□ 안에 알맞은 수는 어느 것일까요?\n${ex} = □`, N, D, [[a * im, b * d], [a * d, b * c], [b * im, a * d], [a * w * d + a * c, b * d * 2]],
        `대분수를 가분수로 바꾼 다음 나누는 분수의 분모와 분자를 바꾸어 곱해요. ${ex} = ${dx(a, b, im, d)} = ${F(a, b)} × ${F(d, im)} = ${ye(steps(a * d, b * im))}.`); }
  };
  const A1 = '분모가 같고 분자끼리 나누어떨어지는 (분수)÷(분수) 알아보기', A2 = '분모가 같고 분자끼리 나누어떨어지지 않는 (분수)÷(분수) 알아보기', B = '분모가 다른 (분수)÷(분수) 알아보기', D1 = '(자연수)÷(단위분수) 알아보기',
    D2 = '(자연수)÷(분수) 알아보기', E = '(분수)÷(분수)를 곱셈으로 나타내어 계산하기', G = '(가분수)÷(분수)', H = '(대분수)÷(분수)';
  const META = { 1: [A1, 93], 2: [A1, 95], 3: [A1, 96], 4: [A1, 94], 5: [A2, 93], 6: [A2, 94], 7: [A2, 94], 8: [B, 69], 9: [B, 84], 10: [B, 70],
    11: [D1, 88], 12: [D1, 92], 13: [D1, 89], 14: [D1, 90], 15: [D2, 82], 16: [D2, 87], 17: [D2, 95], 18: [D2, 88], 19: [E, 89], 20: [E, 89],
    21: [E, 93], 22: [E, 92], 23: [G, 91], 24: [G, 88], 25: [G, 88], 26: [G, 84], 27: [H, 90], 28: [H, 81], 29: [H, 88], 30: [H, 89] };
  return C.unit({ unit: '분수의 나눗셈', key: '6-2-0', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_2_1;
