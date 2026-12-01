// 스쿨 go 문제 생성기 — 초4 2학기 1단원 「분수의 덧셈과 뺄셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-2] 01. 분수의 덧셈과 뺄셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 분수는 [2/7], 대분수는 3[2/7]처럼 써요. 분수 안의 빈칸은 「7분의 □」처럼 말로 썼어요. 보기끼리 크기가 같은 수(예: [8/4]와 2)가 나오지 않게 값으로 걸러요.
const GEN_4_2_1 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const F = (n, d) => `[${n}/${d}]`;
  const M = (w, n, d) => w ? (n ? `${w}[${n}/${d}]` : `${w}`) : `[${n}/${d}]`;   // 대분수 (자연수 부분이 0이면 진분수, 분자가 0이면 자연수)
  const toM = (v, d) => M(Math.floor(v / d), v % d, d);   // [1/d]이 v개인 수
  // 분수는 「7분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const tail = s => { const m = /\[(\d+)\/\d+\]$/.exec(String(s)); return m ? m[1] : String(s); };
  const jo = (s, a, b) => `${s}${C.hasBat(tail(s)) ? a : b}`;
  const ye = s => jo(s, '이에요', '예요');
  const ro = s => `${s}${[0, 3, 6].includes(+tail(s).slice(-1)) ? '으로' : '로'}`;   // [6/6]으로 / [8/8]로
  // 보기가 [글, 값] 쌍일 때: 정답과 값이 같은 오답은 빼요
  const mkv = (q, ans, wrongs, e) => mk(q, ans[0], wrongs.filter(w => Math.abs(w[1] - ans[1]) > 1e-9).map(w => w[0]), e);
  const mv = (w, n, d) => [M(w, n, d), w + n / d];
  // 대분수 W[N/d] 가까운 오답 (모두 자연수 + 진분수 꼴)
  const nearMix = (W, N, d, extra = []) => [...extra, ...shuffle([[W + 1, N], [W - 1, N], [W, N + 1], [W, N - 1], [W + 1, N + 1], [W - 1, N - 1], [W + 2, N]])].filter(([w, n]) => w >= 0 && n >= 1 && n < d).map(([w, n]) => mv(w, n, d));
  const alts = (W, N, d, extra = []) => [...new Set(shuffle([...extra, [W + 1, N], [W - 1, N], [W, N + 1], [W, N - 1]]).filter(([w, n]) => w >= 0 && n >= 1 && n < d && !(w === W && n === N)).map(([w, n]) => M(w, n, d)))];
  // (1), (2) 두 식의 값을 차례로 쓴 것 고르기
  const two = (q, A, B, e) => { const f = (a, b) => `(1) ${a}  (2) ${b}`, a = A.bad, b = B.bad;
    return mk(q, f(A.s, B.s), shuffle([f(a[0], B.s), f(A.s, b[0]), f(a[0], b[0]), f(a[1], B.s), f(A.s, b[1]), f(a[1], b[1])]), e); };

  // 받아올림이 없는 대분수의 덧셈
  const addNo = (dLo, dHi, wHi) => { const d = R(dLo, dHi), n1 = R(1, d - 2), n2 = R(1, d - 1 - n1), w1 = R(1, wHi), w2 = R(1, wHi), W = w1 + w2, N = n1 + n2;
    return { d, w1, w2, n1, n2, W, N, ex: `${M(w1, n1, d)} + ${M(w2, n2, d)}`, s: M(W, N, d), bad: alts(W, N, d), why: `${M(w1, n1, d)} + ${M(w2, n2, d)} = ${W} + ${F(N, d)} = ${M(W, N, d)}` }; };
  // 분수 부분의 합이 1보다 큰 대분수의 덧셈
  const addUp = (dLo, dHi, wHi) => { const d = R(dLo, dHi), n1 = R(2, d - 1), n2 = R(d - n1 + 1, d - 1), w1 = R(1, wHi), w2 = R(1, wHi), S = n1 + n2, W = w1 + w2 + 1, N = S - d;
    return { d, w1, w2, n1, n2, S, W, N, ex: `${M(w1, n1, d)} + ${M(w2, n2, d)}`, s: M(W, N, d), bad: alts(W, N, d), why: `${M(w1, n1, d)} + ${M(w2, n2, d)} = ${w1 + w2} + ${F(S, d)} = ${M(W, N, d)}` }; };
  // 분수 부분끼리 뺄 수 있는 대분수의 뺄셈
  const subNo = (dLo, dHi, wHi) => { const d = R(dLo, dHi), n1 = R(2, d - 1), n2 = R(1, n1 - 1), w1 = R(2, wHi), w2 = R(1, w1 - 1), W = w1 - w2, N = n1 - n2;
    return { d, w1, w2, n1, n2, W, N, ex: `${M(w1, n1, d)} - ${M(w2, n2, d)}`, s: M(W, N, d), bad: alts(W, N, d, [[W, n1]]),
      imp: `${M(w1, n1, d)} - ${M(w2, n2, d)} = ${F(w1 * d + n1, d)} - ${F(w2 * d + n2, d)} = ${F(W * d + N, d)} = ${M(W, N, d)}` }; };
  // 분수 부분끼리 뺄 수 없는 대분수의 뺄셈
  const subBo = (dLo, dHi) => { const d = R(dLo, dHi), n1 = R(1, d - 2), n2 = R(n1 + 1, d - 1), w1 = R(4, 9), w2 = R(1, w1 - 2), W = w1 - 1 - w2, N = n1 + d - n2;
    return { d, w1, w2, n1, n2, W, N, ex: `${M(w1, n1, d)} - ${M(w2, n2, d)}`, s: M(W, N, d), why: `${M(w1, n1, d)} - ${M(w2, n2, d)} = ${w1 - 1}${F(n1 + d, d)} - ${M(w2, n2, d)} = ${M(W, N, d)}` }; };

  // 1·2번: 계산 결과가 주어진 분수가 되는 덧셈 찾기
  const sumIs = (dLo, dHi) => () => { const d = R(dLo, dHi), n = R(4, d - 1), a = R(1, n - 1), ex = (x, y) => `${F(x, d)} + ${F(y, d)}`;
    const wr = shuffle([n - 2, n - 1, n + 1, n + 2].filter(s => s >= 2 && s <= d - 1).flatMap(s => range(1, s - 1).map(x => ex(x, s - x))));
    return mk(`계산 결과가 ${F(n, d)}인 분수의 덧셈은 어느 것일까요?`, ex(a, n - a), wr,
      `분모는 그대로 두고 분자끼리 더해요. ${a} + ${n - a} = ${n}이므로 ${ex(a, n - a)} = ${ye(F(n, d))}.`); };
  // 13·14번: 더 큰 분수와 더 작은 분수
  const moreLess = same => () => { let d, a, c1, c2;
    if (same) { d = R(5, 9); a = R(Math.ceil((d + 2) / 2), d - 1); c1 = c2 = R(d - a + 1, a - 1); }
    else { d = R(5, 9); a = R(3, d - 1); c1 = R(d - a + 1, d - 1); c2 = pick(range(1, a - 1).filter(v => v !== c1)); }
    const r = a + c1 - d, sm = a - c2, big = M(1, r, d), small = F(sm, d), f = (x, y) => `${x}, ${y}`;
    const bb = shuffle([F(r, d), ...[r - 1, r + 1].filter(v => v >= 1 && v < d).map(v => M(1, v, d)), M(2, r, d)]);
    const ss = shuffle([...[sm - 1, sm + 1].filter(v => v >= 1 && v < d).map(v => F(v, d)), M(1, sm, d)]);
    return mk(`${F(a, d)}보다 ${F(c1, d)}만큼 더 큰 분수와 ${F(c2, d)}만큼 더 작은 분수를 차례로 쓴 것은 어느 것일까요?`, f(big, small),
      shuffle([f(bb[0], small), f(big, ss[0]), f(bb[0], ss[0]), f(bb[1], small), f(big, ss[1]), f(bb[1], ss[1])]),
      `더 큰 분수는 덧셈으로, 더 작은 분수는 뺄셈으로 구해요. ${F(a, d)} + ${F(c1, d)} = ${F(a + c1, d)} = ${big}, ${F(a, d)} - ${F(c2, d)} = ${ye(small)}.`); };
  // 21·22번: 자연수 − 진분수
  const natFrac = (form) => () => { const W = R(2, 6), d = R(5, 9), n = R(1, d - 1), k = d - n, ex = `${W} - ${F(n, d)}`;
    const wr = [...shuffle([mv(W, n, d), mv(W - 1, n, d), mv(W, k, d), mv(W - 2, k, d)]), ...[k - 1, k + 1].filter(v => v >= 1 && v < d).map(v => mv(W - 1, v, d))];
    return mkv(form ? `다음 식의 계산 결과는 얼마일까요?\n${ex}` : `${jo(ex, '을', '를')} 계산하면 얼마일까요?`, mv(W - 1, k, d), wr,
      form ? `${W}에서 1만큼을 ${ro(F(d, d))} 바꾸어 계산해요. ${ex} = ${W - 1}${F(d, d)} - ${F(n, d)} = ${ye(M(W - 1, k, d))}.`
        : `자연수를 가분수로 바꾸어 계산해요. ${ex} = ${F(W * d, d)} - ${F(n, d)} = ${F(W * d - n, d)} = ${ye(M(W - 1, k, d))}.`); };
  // 29·30번: 1을 두 진분수의 합으로
  const oneIs = (lo, hiOff) => () => { const d = R(5, 12), k = R(lo, Math.max(lo, hiOff ? d - hiOff : 2)), ans = d - k, nm = pick(NAMES);
    return mk(`${J(nm, '은', '는')} 1을 분모가 ${d}인 진분수의 합으로 나타내려고 해요.\n1 = 「${d}분의 □」 + ${F(k, d)}\n□ 안에 알맞은 수는 어느 것일까요?`, ans,
      [...shuffle([ans - 1, ans + 1, d, k]), ans + 2, ans - 2].filter(v => v > 0),
      `1 = ${F(d, d)}이므로 □ + ${k} = ${d}예요. 그래서 □ 안에 알맞은 수는 ${Y(ans)}.`.replace(/(\d+)예요\. 그/, (x, v) => `${Y(v)}. 그`)); };

  const T = {
    1: sumIs(9, 15),
    2: sumIs(6, 9),
    3: () => { const d = R(7, 13), n = R(4, d - 1), a = R(1, n - 1), b = n - a, a2 = pick(range(1, n - 1).filter(v => v !== a && v !== b).concat(a === b ? [] : [])) || pick(range(1, n - 1).filter(v => v !== a)), ex = (x, y) => `${F(x, d)} + ${F(y, d)}`;
      const wr = shuffle([n - 2, n - 1, n + 1, n + 2].filter(s => s >= 2 && s <= d - 1).flatMap(s => range(1, s - 1).map(x => ex(x, s - x))));
      return mk(`${jo(ex(a, b), '과', '와')} 계산 결과가 같은 것은 어느 것일까요?`, ex(a2, n - a2), wr,
        `${ex(a, b)} = ${F(n, d)}이고, ${ex(a2, n - a2)} = ${F(n, d)}이므로 계산 결과가 같아요.`); },
    4: () => { const d = R(4, 9), a = R(2, d - 1), b = R(d - a + 1, d - 1), s = a + b, ex = `${F(a, d)} + ${F(b, d)}`, tv = v => [toM(v, d), v / d];
      return mkv(`${jo(ex, '을', '를')} 계산하면 얼마일까요?`, tv(s),
        [[`1${F(s, d)}`, 1 + s / d], [F(s, 2 * d), s / (2 * d)], ...shuffle([tv(s + d), tv(s + 1), tv(s - 1), [F(s - d, d), (s - d) / d]])],
        `분모는 그대로 두고 분자끼리 더해요. ${ex} = ${F(s, d)} = ${ye(toM(s, d))}.`); },
    5: () => { const g = () => { const d = R(5, 9), a = R(3, d - 1), b = R(d - a + 1, d - 1); return { d, s: a + b, r: a + b - d, L: `${F(a, d)} + ${F(b, d)}` }; };
      const o = g(), ok = `${o.L} = ${F(o.s, o.d)} = ${toM(o.s, o.d)}`;
      const bad = [x => `${x.L} = ${F(x.s, 2 * x.d)}`, x => `${x.L} = ${F(x.s, x.d)} = ${M(1, x.r > 1 && Math.random() < 0.5 ? x.r - 1 : x.r + 1, x.d)}`,
        x => `${x.L} = ${F(x.s + 1, x.d)} = ${toM(x.s + 1, x.d)}`, x => `${x.L} = ${F(x.s, x.d)} = ${M(2, x.r, x.d)}`];
      return mk('바르게 계산한 것은 어느 것일까요?', ok, sample(bad, 3).map(f => f(g())),
        `분모가 같은 분수의 덧셈은 분모는 그대로 두고 분자끼리 더해요. 바르게 계산한 것은 ${ye(ok)}.`); },
    6: () => { const X = addNo(5, 9, 5), A = addNo(4, 6, 5), B = addNo(8, 12, 8);
      return two(`〈보기〉와 같이 계산했을 때, (1)과 (2)의 값을 차례로 쓴 것은 어느 것일까요?\n〈보기〉 ${X.why}\n(1) ${A.ex}\n(2) ${B.ex}`, A, B,
        `자연수는 자연수끼리, 분수는 분수끼리 더해요. (1) ${A.why}, (2) ${ye(B.why)}.`); },
    7: () => { const o = addNo(4, 9, 5);
      return mkv(`${jo(o.ex, '을', '를')} 계산하면 얼마일까요?`, mv(o.W, o.N, o.d), [...nearMix(o.W, o.N, o.d), [`${o.W + 1}`, o.W + 1]],
        `${o.ex} = (${o.w1} + ${o.w2}) + (${F(o.n1, o.d)} + ${F(o.n2, o.d)}) = ${o.W} + ${F(o.N, o.d)} = ${ye(o.s)}.`); },
    8: () => { const d = R(6, 12), V = R(d + 3, 2 * d - 2), U = V + pick([-1, 1]);
      const forms = { f3: v => { const a = R(1, Math.min(d - 1, v - d)), b = R(Math.max(1, v - a - (d - 1)), Math.min(d - 1, v - a - 1)); return `${F(a, d)} + ${F(b, d)} + ${F(v - a - b, d)}`; },
        f2: v => Math.random() < 0.5 ? `${F(d, d)} + ${F(v - d, d)}` : (a => `${F(a, d)} + ${F(v - a, d)}`)(R(v - d + 1, d - 1)),
        imp: v => F(v, d), mix: v => M(1, v - d, d), mf: v => { const x = R(1, v - d - 1); return `${M(1, x, d)} + ${F(v - d - x, d)}`; } };
      const ks = sample(Object.keys(forms), 4), odd = ks[0], oddS = forms[odd](U), rest = ks.slice(1).map(k => forms[k](V));
      return mk('나타내는 수가 나머지 셋과 다른 것은 어느 것일까요?', oddS, rest,
        `나머지 셋은 모두 ${jo(F(V, d), '과', '와')} 같은 수예요. ${odd === 'imp' ? `${oddS}만 달라요` : `${oddS} = ${jo(F(U, d), '이므로', '이므로')} 달라요`}.`); },
    9: () => { const o = addUp(5, 9, 6), { d, w1, w2, n1, n2, S, N } = o, W0 = w1 + w2, f = (...a) => a.join(', ');
      return mk(`${o.ex} = (${w1} + □) + (${F(n1, d)} + □) = □ + □ = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(w2, F(n2, d), W0, F(S, d), M(W0 + 1, N, d)),
        shuffle([f(w2, F(n2, d), W0, F(S, d), M(W0, N, d)), f(w2, F(n2 - 1, d), W0, F(S - 1, d), toM(W0 * d + S - 1, d)), f(w2, F(n2 + 1, d), W0, F(S + 1, d), toM(W0 * d + S + 1, d)),
          f(w2, F(n2, d), W0 + 1, F(S, d), M(W0 + 2, N, d)), f(w2, F(n2, d), W0, F(S, d), M(W0 + 1, N + 1 < d ? N + 1 : N - 1, d))]),
        `${o.ex} = (${w1} + ${w2}) + (${F(n1, d)} + ${F(n2, d)}) = ${W0} + ${F(S, d)} = ${ye(o.s)}. ${F(S, d)} = ${jo(M(1, N, d), '이기', '이기')} 때문이에요.`); },
    10: () => { const g = (dLo, dHi) => { for (;;) { const d = R(dLo, dHi), n1 = R(1, d - 1), w1 = R(1, 8), w2 = R(1, 8), W = w1 + w2; if (W !== d && W + 1 !== d) return { d, W, ex: `${M(w1, n1, d)} + ${M(w2, d - n1, d)}` }; } };
      const A = g(5, 9), B = g(11, 15), t = (a, b) => `(1) ${a.join(', ')}  (2) ${b.join(', ')}`, ok = o => [o.W, o.d, o.W + 1];
      const p1 = o => [o.d, o.W, o.W + 1], p2 = o => [o.d, o.W + 1, o.W], p3 = o => [o.W + 1, o.d, o.W], p4 = o => [o.W, o.d, o.W + 2], p5 = o => [o.W, o.d, o.W];
      return mk(`□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n(1) ${A.ex} = □ + 「${A.d}분의 □」 = □\n(2) ${B.ex} = □ + 「${B.d}분의 □」 = □`, t(ok(A), ok(B)),
        shuffle([t(p1(A), p1(B)), t(p2(A), p2(B)), t(p3(A), p3(B)), t(ok(A), p4(B)), t(p4(A), ok(B)), t(p5(A), p5(B))]),
        `자연수끼리, 분수끼리 더해요. (1) ${A.ex} = ${A.W} + ${F(A.d, A.d)} = ${A.W + 1}, (2) ${B.ex} = ${B.W} + ${F(B.d, B.d)} = ${Y(B.W + 1)}.`); },
    11: () => { const A = addUp(5, 9, 8), B = addUp(11, 25, 6);
      return two(`분수의 덧셈을 계산한 값을 차례로 쓴 것은 어느 것일까요?\n(1) ${A.ex}\n(2) ${B.ex}`, A, B, `자연수끼리, 분수끼리 더한 뒤 가분수를 대분수로 바꿔요. (1) ${A.why}, (2) ${ye(B.why)}.`); },
    12: () => { const d = R(7, 13), k = R(1, d - 4), u = pick([k - 1, k + 1].filter(v => v >= 1)), ex = (a, v) => ({ s: `${F(a, d)} - ${F(a - v, d)}`, v });
      const rest = sample(range(k + 1, d - 1), 3).map(a => ex(a, k)), odd = ex(R(u + 1, d - 1), u);
      return mk('계산 결과가 나머지 셋과 다른 것은 어느 것일까요?', odd.s, rest.map(o => o.s),
        `분모는 그대로 두고 분자끼리 빼요. ${rest.map(o => o.s).join(', ')}의 계산 결과는 모두 ${jo(F(k, d), '이고', '이고')}, ${odd.s} = ${ye(F(u, d))}.`); },
    13: moreLess(false),
    14: moreLess(true),
    15: () => { const X = subNo(5, 9, 9), o = subNo(5, 9, 9), { d, w1, w2, n1, n2 } = o, sy = ['㉠', '㉡', '㉢', '㉣'];
      const tr = [w2, F(n2, d), o.W, F(o.N, d)], fa = [w1, F(n1, d), w1 + w2, F(n1 + n2, d)], k = R(0, 3), st = (i, v) => `${sy[i]} = ${v}`;
      return mk(`${jo(o.ex, '을', '를')} 〈보기〉와 같이 계산하려고 해요. ㉠~㉣에 들어갈 수를 바르게 나타낸 것은 어느 것일까요?\n〈보기〉 ${X.ex} = (${X.w1} - ${X.w2}) + (${F(X.n1, X.d)} - ${F(X.n2, X.d)}) = ${X.W} + ${F(X.N, X.d)}\n${o.ex} = (${w1} - ㉠) + (${F(n1, d)} - ㉡) = ㉢ + ㉣`,
        st(k, tr[k]), [0, 1, 2, 3].filter(i => i !== k).map(i => st(i, fa[i])),
        `자연수 부분끼리, 진분수 부분끼리 빼요. ${o.ex} = (${w1} - ${w2}) + (${F(n1, d)} - ${F(n2, d)}) = ${o.W} + ${jo(F(o.N, d), '이므로', '이므로')} 바른 것은 ${ye(st(k, tr[k]))}.`); },
    16: () => { const X = subNo(8, 10, 6), A = subNo(8, 10, 6), B = subNo(5, 9, 6);
      return two(`〈보기〉와 같이 가분수로 고쳐서 계산했을 때, (1)과 (2)의 값을 차례로 쓴 것은 어느 것일까요?\n〈보기〉 ${X.imp}\n(1) ${A.ex}\n(2) ${B.ex}`, A, B,
        `대분수를 가분수로 고쳐서 계산한 뒤 다시 대분수로 나타내요. (1) ${A.imp}, (2) ${ye(B.imp)}.`); },
    17: () => { const o = subNo(4, 9, 9), { d, W, N } = o;
      return mkv(`다음 식을 계산한 값은 얼마일까요?\n${o.ex}`, mv(W, N, d), nearMix(W, N, d, [[0, N], [W, o.n1 + o.n2], [W, o.n1]]),
        `자연수는 자연수끼리, 분수는 분수끼리 빼요. ${o.ex} = ${W} + ${F(N, d)} = ${ye(o.s)}.`); },
    18: () => { const d = R(7, 12), k = R(2, d - 3), u = k + pick([-1, 1]);
      const forms = [v => (a => `${F(a, d)} - ${F(a - v, d)}`)(R(v + 1, d - 1)), v => `1 - ${F(d - v, d)}`, v => (a => `${M(1, a, d)} - ${M(1, a - v, d)}`)(R(v + 1, d - 1)), v => (a => `${M(2, a, d)} - ${M(2, a - v, d)}`)(R(v + 1, d - 1))];
      const i = R(0, 3), odd = forms[i](u), rest = forms.filter((f, j) => j !== i).map(f => f(k));
      return mk('계산 결과가 나머지 셋과 다른 것은 어느 것일까요?', odd, rest,
        `1은 ${ro(F(d, d))} 바꾸어 계산해요. 나머지 셋의 계산 결과는 모두 ${jo(F(k, d), '이고', '이고')}, ${odd} = ${ye(F(u, d))}.`); },
    19: () => { const d = R(4, 10), n = R(1, d - 1), c = pick(['🟩', '🟦', '🟨', '🟧', '🟪']), bar = k => `${rp(c, k)} (${k}칸)`;
      return mk(`${jo(`1 - ${F(n, d)}`, '을', '를')} 계산하려고 해요. 1을 바르게 바꾼 것은 어느 것일까요?\n(띠 하나가 1이고, 똑같은 크기의 칸으로 나누었어요.)`, bar(d),
        shuffle([d - 1, d + 1, d - 2, d + 2, n, d - n].filter(v => v >= 2 && v !== d)).map(bar),
        `${jo(F(n, d), '과', '와')} 분모가 같게 1을 ${ro(F(d, d))} 바꾸어야 해요. 그래서 똑같이 ${d}칸으로 나눈 것을 골라요.`); },
    20: () => { const d = R(4, 12), n = R(1, d - 1);
      return mkv(`${jo(`1 - ${F(n, d)}`, '을', '를')} 계산하려고 해요. 1을 바르게 바꾼 것은 어느 것일까요?`, [F(d, d), 1],
        shuffle([[F(n, d), n / d], [F(d - n, d), (d - n) / d], [F(d + 1, d), 2], [F(d - 1, d), 0], [F(1, d), 0], ...(n > 1 ? [[F(d, n), d / n]] : [])]),
        `${jo(F(n, d), '과', '와')} 분모가 같게 바꾸어야 해요. 1 = ${jo(F(d, d), '이므로', '이므로')} 1 - ${F(n, d)} = ${F(d, d)} - ${F(n, d)}${ro('').slice(0, 0)}로 계산해요.`); },
    21: natFrac(true),
    22: natFrac(false),
    23: () => { const W = R(3, 6), d = R(5, 9), n = R(1, d - 1), A = W * d, Cc = A - n, sy = ['㉠', '㉡', '㉢', '㉣', '㉤'], ex = `${W} - ${F(n, d)}`, u = F(1, d);
      const tr = [A, n, Cc, W - 1, d - n], fa = [pick([Cc, A - 1, W + d].filter(v => v !== A)), d - n !== n ? d - n : n + 1, pick([A + n, Cc - 1, Cc + 1]), W, n !== d - n ? n : d - n + 1];
      const k = R(0, 4), st = (i, v) => `${sy[i]} = ${v}`;
      return mk(`${jo(ex, '을', '를')} 계산하려고 해요. ㉠~㉤에 들어갈 수를 바르게 나타낸 것은 어느 것일까요?\n${J(W, '은', '는')} ${F(A, d)}이므로 ${u}이 ㉠개, ${jo(F(n, d), '은', '는')} ${u}이 ㉡개이므로 ${jo(ex, '은', '는')} ${u}이 ㉢개예요.\n→ 계산 결과를 대분수로 나타내면 자연수 부분은 ㉣, 분자는 ㉤이에요.`,
        st(k, tr[k]), sample([0, 1, 2, 3, 4].filter(i => i !== k), 3).map(i => st(i, fa[i])),
        `${J(W, '은', '는')} ${u}이 ${A}개, ${jo(F(n, d), '은', '는')} ${u}이 ${n}개이므로 ${jo(ex, '은', '는')} ${u}이 ${Cc}개예요. ${ex} = ${F(Cc, d)} = ${jo(M(W - 1, d - n, d), '이므로', '이므로')} 바른 것은 ${ye(st(k, tr[k]))}.`); },
    24: () => { const g = () => { const W = R(6, 15), w = R(2, W - 2), d = R(5, 9), n = R(1, d - 1); return { W, w, d, n, m: M(w, n, d) }; }, X = g(), o = g(), { W, w, d, n, m } = o;
      const ln = (a, rw, rn) => `${a}${F(d, d)} - ${m} = ${M(rw, rn, d)}`, ok = ln(W - 1, W - 1 - w, d - n);
      return mk(`〈보기〉와 같은 방법으로 ${jo(`${W} - ${m}`, '을', '를')} 바르게 계산한 것은 어느 것일까요?\n〈보기〉 ${X.W} - ${X.m} = ${X.W - 1}${F(X.d, X.d)} - ${X.m} = ${M(X.W - 1 - X.w, X.d - X.n, X.d)}`, ok,
        shuffle([ln(W, W - w, d - n), ln(W - 1, W - w, d - n), ln(W - 1, W - 2 - w, d - n), ...(n !== d - n ? [ln(W - 1, W - 1 - w, n)] : [])]),
        `${W}에서 1만큼을 ${ro(F(d, d))} 바꾸면 ${W} = ${W - 1}${jo(F(d, d), '이에요', '예요')}. 그래서 ${W} - ${m} = ${ye(ok)}.`); },
    25: () => { const g = () => { for (;;) { const W = R(4, 9), w = R(1, W - 2), d = R(4, 9), n = R(1, d - 1); if (n * 2 !== d) return { W, w, d, n, m: M(w, n, d), L: `${W} - ${M(w, n, d)}` }; } };
      const okL = o => `${o.L} = ${o.W - 1}${F(o.d, o.d)} - ${o.m} = ${M(o.W - 1 - o.w, o.d - o.n, o.d)}`;
      const badL = [o => `${o.L} = (${o.W} - ${o.w}) + ${F(o.n, o.d)} = ${M(o.W - o.w, o.n, o.d)}`, o => `${o.L} = ${o.W - 1}${F(o.d, o.d)} - ${o.m} = ${M(o.W - o.w, o.d - o.n, o.d)}`, o => `${o.L} = ${o.W - 1}${F(o.d, o.d)} - ${o.m} = ${M(o.W - 1 - o.w, o.n, o.d)}`];
      const ns = sample(NAMES, 4), os = ns.map(g), i = R(0, 3), bf = pick(badL);
      return mk(`친구들이 계산한 과정과 결과예요. 잘못 계산한 친구는 누구일까요?\n${ns.map((nm, j) => `${nm}: ${j === i ? bf(os[j]) : okL(os[j])}`).join('\n')}`, ns[i], ns.filter((x, j) => j !== i),
        `잘못 계산한 친구는 ${Y(ns[i])}. 자연수에서 1만큼을 분수로 바꾸어 ${ye(okL(os[i]))}.`); },
    26: () => { const X = subBo(4, 9), o = subBo(5, 20), { d, W, N, n1, n2 } = o;
      return mkv(`〈보기〉와 같이 계산하면 얼마일까요?\n〈보기〉 ${X.why}\n${o.ex}`, mv(W, N, d),
        [...shuffle([mv(W + 1, N, d), mv(W + 1, n2 - n1, d), mv(W, n2 - n1, d)]), ...nearMix(W, N, d).slice(1)],
        `분수끼리 뺄 수 없으면 자연수에서 1만큼을 분수로 바꾸어 빼요. ${ye(o.why)}.`); },
    27: () => { const o = subBo(3, 9), { d, w1, w2, n1, n2, W, N } = o, m2 = M(w2, n2, d), V = W * d + N;
      const okA = `= ${w1 - 1}${F(n1 + d, d)} - ${m2} = ${o.s}`, okB = `= ${F(w1 * d + n1, d)} - ${F(w2 * d + n2, d)} = ${F(V, d)} = ${o.s}`, ok = pick([okA, okB]);
      const wr = [`= ${w1}${F(n1 + d, d)} - ${m2} = ${M(W + 1, N, d)}`, `= ${F(w1 * d + n1, d)} - ${F(w2 * d + n2, d)} = ${F(V, d)} = ${M(W + 1, N, d)}`, `= ${F(w1 * d, d)} - ${F(w2 * d, d)} = ${F((w1 - w2) * d, d)} = ${w1 - w2}`,
        ...(d !== 10 ? [`= ${w1 - 1}${F(n1 + 10, d)} - ${m2} = ${W}${F(n1 + 10 - n2, d)}`] : []), ...(n2 - n1 !== N ? [`= ${w1 - 1}${F(n1 + d, d)} - ${m2} = ${M(W, n2 - n1, d)}`] : [])];
      return mk(`${jo(o.ex, '을', '를')} 계산한 것이에요. 바르게 계산한 것은 어느 것일까요?\n${o.ex}`, ok, shuffle(wr),
        `자연수에서 1만큼을 분수로 바꾸거나, 대분수를 가분수로 고쳐서 계산해요. ${o.ex} ${ye(ok)}.`); },
    28: () => { const d = R(5, 9), W = R(2, 5), N = R(2, d - 2), V = W * d + N;
      const fA = v => { const w = Math.floor(v / d), n = v % d, x = R(1, n - 1), w2 = R(1, 4); return { s: `${M(w + 1 + w2, x, d)} - ${M(w2, x + d - n, d)}`, why: `${w + w2}${F(x + d, d)} - ${M(w2, x + d - n, d)}` }; };
      const fB = v => { const w = Math.floor(v / d), n = v % d; return { s: `${w + 1} - ${F(d - n, d)}`, why: `${w}${F(d, d)} - ${F(d - n, d)}` }; };
      const fC = v => { const w = Math.floor(v / d), n = v % d, w2 = R(1, 4); return { s: `${w + 1 + w2} - ${M(w2, d - n, d)}`, why: `${w + w2}${F(d, d)} - ${M(w2, d - n, d)}` }; };
      const mkF = v => pick(v % d >= 2 ? [fA, fA, fB, fC] : [fB, fC])(v), ok = mkF(V), wr = sample([V + 1, V - 1, V + d, V - d], 3).map(mkF);
      return mk(`계산 결과가 ${toM(V, d)}인 것은 어느 것일까요?`, ok.s, wr.map(o => o.s),
        `자연수에서 1만큼을 분수로 바꾸어 계산해요. ${ok.s} = ${ok.why} = ${ye(toM(V, d))}.`); },
    29: oneIs(1, 0),
    30: oneIs(3, 2)
  };
  const META = { 1: ['합이 1보다 작은 진분수의 덧셈', 93], 2: ['합이 1보다 작은 진분수의 덧셈', 95], 3: ['합이 1보다 작은 진분수의 덧셈', 93], 4: ['합이 1보다 크거나 같은 진분수의 덧셈', 91], 5: ['합이 1보다 크거나 같은 진분수의 덧셈', 86],
    6: ['분수 부분의 합이 1보다 작은 대분수의 덧셈', 85], 7: ['분수 부분의 합이 1보다 작은 대분수의 덧셈', 95], 8: ['분수 부분의 합이 1보다 작은 대분수의 덧셈', 86], 9: ['분수 부분의 합이 1보다 크거나 같은 대분수의 덧셈', 82], 10: ['분수 부분의 합이 1보다 크거나 같은 대분수의 덧셈', 72],
    11: ['분수 부분의 합이 1보다 크거나 같은 대분수의 덧셈', 84], 12: ['진분수의 뺄셈', 93], 13: ['진분수의 뺄셈', 72], 14: ['진분수의 뺄셈', 78], 15: ['분수 부분끼리 뺄 수 있는 대분수의 뺄셈', 86],
    16: ['분수 부분끼리 뺄 수 있는 대분수의 뺄셈', 88], 17: ['분수 부분끼리 뺄 수 있는 대분수의 뺄셈', 94], 18: ['1과 진분수의 뺄셈', 91], 19: ['1과 진분수의 뺄셈', 82], 20: ['1과 진분수의 뺄셈', 92],
    21: ['자연수와 진분수의 뺄셈', 89], 22: ['자연수와 진분수의 뺄셈', 88], 23: ['자연수와 진분수의 뺄셈', 89], 24: ['자연수와 대분수의 뺄셈', 78], 25: ['자연수와 대분수의 뺄셈', 77],
    26: ['분수 부분끼리 뺄 수 없는 대분수의 뺄셈', 81], 27: ['분수 부분끼리 뺄 수 없는 대분수의 뺄셈', 84], 28: ['분수 부분끼리 뺄 수 없는 대분수의 뺄셈', 76], 29: ['자연수를 두 분수의 합으로 나타내기', 85], 30: ['자연수를 두 분수의 합으로 나타내기', 88] };
  return C.unit({ unit: '분수의 덧셈과 뺄셈', key: '4-2-0', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_2_1;
