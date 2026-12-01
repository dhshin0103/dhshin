// 스쿨 go 문제 생성기 — 초5 1학기 4단원 「약분과 통분」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-1] 04. 약분과 통분」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 분수는 [3/4], 대분수는 1[3/4]처럼 써요. 분수 안의 빈칸·식은 「8분의 □」, 「(8 × 2)분의 (3 × □)」처럼 말로 썼어요.
// 분수의 크기는 곱셈(a×d 와 c×b)으로, 소수는 정수(10·100·1000배 한 수)로만 계산해요. 값이 같은 보기는 걸러요.
const GEN_5_1_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
  const F = (n, d) => `[${n}/${d}]`;
  const M = (w, n, d) => `${w}[${n}/${d}]`;
  // 분수는 「7분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const tail = s => { const m = /\[(\d+)\/\d+\]$/.exec(String(s)); return m ? m[1] : String(s); };
  const jo = (s, a, b) => `${s}${C.hasBat(tail(s)) ? a : b}`;
  const ye = s => jo(s, '이에요', '예요');
  const ro = n => `${n}${[0, 3, 6].includes(+String(n).slice(-1)) ? '으로' : '로'}`;   // 6으로 / 4로 / 7로
  const cmp = (a, b, c, d) => a * d > c * b ? '>' : a * d < c * b ? '<' : '=';   // [a/b] ○ [c/d]
  const flip = s => s === '>' ? '<' : s === '<' ? '>' : '=';
  // 기약분수인 진분수 (분모 lo~hi)
  const rf = (lo, hi) => { for (;;) { const q = R(lo, hi), p = R(1, q - 1); if (gcd(p, q) === 1) return [p, q]; } };
  // 보기가 [분자, 분모]일 때: 정답과 크기가 같은 오답은 빼요
  const mkf = (q, ans, wrongs, e) => mk(q, F(ans[0], ans[1]), wrongs.filter(([n, d]) => n > 0 && d > 0 && n * ans[1] !== ans[0] * d).map(([n, d]) => F(n, d)), e);
  // v ÷ (10을 p번 곱한 수)를 소수로 (정수 계산만 해요). dec(875, 3) → 0.875
  const dec = (v, p) => { const s = String(v).padStart(p + 1, '0'); return (s.slice(0, -p) + '.' + s.slice(-p)).replace(/0+$/, '').replace(/\.$/, ''); };
  const norm = s => s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s;
  const okNum = s => (s.match(/\d+/g) || []).every(v => +v <= 1000);
  const thong = (a, b, c, d) => { const L = lcm(b, d); return `(${F(a * L / b, L)}, ${F(c * L / d, L)})`; };   // 통분한 두 분수
  const divs = n => range(1, n).filter(v => n % v === 0);

  // 13·14번: 기약분수로 나타내기
  const lowest = (pq, gs) => () => { const [p, q] = pq(), g = pick(gs), n = p * g, d = q * g;
    return mkf(`다음 분수를 기약분수로 나타낸 것은 어느 것일까요?\n${F(n, d)}`, [p, q],
      [...shuffle([[p - 1, q], [p + 1, q], [p, q + 1], [p, q - 1], [1, q]]), [p + 1, q + 1], [p, q + 2], [p + 2, q + 1]].filter(([x, y]) => x >= 1 && x < y),
      `${J(n, '과', '와')} ${d}의 최대공약수는 ${Y(g)}. 분모와 분자를 ${ro(g)} 나누면 ${F(n, d)} = ${ye(F(p, q))}.`); };
  // 18·19번: 공통분모가 될 수 없는 수
  const notCommon = (gs, hi) => () => { let b, d, L;
    for (;;) { const g = pick(gs), [x, y] = sample(range(2, 5), 2); b = g * x; d = g * y; L = lcm(b, d); if (gcd(x, y) === 1 && b <= hi && d <= hi && L <= 72) break; }
    const [a] = rfD(b), [c] = rfD(d);
    const cands = [...new Set([...range(2, Math.floor(5 * L / b)).map(k => b * k), ...range(2, Math.floor(5 * L / d)).map(k => d * k)])].filter(v => v % L !== 0 && v > Math.max(b, d));
    const X = pick(cands);
    return mk(`${jo(F(a, b), '과', '와')} ${jo(F(c, d), '을', '를')} 통분하려고 해요. 공통분모가 될 수 없는 수는 어느 것일까요?`, X, sample([1, 2, 3, 4, 5], 4).map(k => L * k),
      `공통분모는 두 분모 ${J(b, '과', '와')} ${d}의 공배수예요. 두 수의 최소공배수가 ${L}이므로 공통분모는 ${L}의 배수여야 해요. ${J(X, '은', '는')} ${L}의 배수가 아니에요.`); };
  const rfD = d => { for (;;) { const n = R(1, d - 1); if (gcd(n, d) === 1) return [n, d]; } };   // 분모가 d인 기약분수
  // 29·30번: 분수와 소수의 크기 비교 (p: 소수 자리 수)
  const fdItem = p => { const T10 = p === 2 ? 100 : 1000;
    for (;;) { const d = pick(p === 2 ? [2, 4, 5, 10, 20, 25, 50] : [8, 40, 125, 200, 250, 500]), n = R(1, d - 1), t = n * T10 / d;
      const t2 = p === 2 ? pick(range(1, 9).map(v => v * 10).filter(v => Math.abs(v - t) <= 20)) : t + pick([0, 0, 2, 3, 5, 10, 25, -2, -3, -5, -10, -25]);
      if (!t2 || t2 < 1 || t2 >= T10) continue;
      const fs = F(n, d), ds = dec(t2, p), fv = dec(t, p), left = Math.random() < 0.5;   // left: 소수가 왼쪽
      const s = left ? (t2 > t ? '>' : t2 < t ? '<' : '=') : (t > t2 ? '>' : t < t2 ? '<' : '=');
      return { s, show: left ? `${ds} ○ ${fs}` : `${fs} ○ ${ds}`, why: `${fs} = ${fv}이므로 ${left ? `${ds} ${s} ${fs}` : `${fs} ${s} ${ds}`}`, last: left ? fs : ds }; } };
  const fdCmp = p => () => { const A = fdItem(p), B = fdItem(p), all = ['<', '=', '>'].flatMap(x => ['<', '=', '>'].map(y => `${x}, ${y}`));
    return mk(`두 수의 크기를 비교하여 ○ 안에 알맞은 기호를 차례로 쓴 것은 어느 것일까요?\n㉠ ${A.show}\n㉡ ${B.show}`, `${A.s}, ${B.s}`, shuffle(all),
      `분수를 소수로 나타내어 비교해요. ㉠ ${A.why}, ㉡ ${B.why}${C.hasBat(tail(B.last)) ? '이에요' : '예요'}.`); };

  const T = {
    1: () => { const b = R(2, 5), a = R(1, b - 1), k = R(2, 4), ans = b * k, col = pick(['🟨', '🟦', '🟩', '🟧', '🟪']);
      return mk(`똑같은 크기의 띠 2개가 있어요.\n첫째 띠: ${col.repeat(a)}${'⬜'.repeat(b - a)} (똑같이 ${b}칸으로 나눈 것 중 ${a}칸을 색칠했어요.)\n둘째 띠: 첫째 띠의 한 칸 한 칸을 다시 똑같이 ${k}칸씩으로 나누었어요.\n${F(a, b)} = 「□분의 ${a * k}」\n□ 안에 알맞은 수는 어느 것일까요?`, ans,
        [...shuffle([ans - 1, ans + 1, b, b + k, a * k]), ans + 2].filter(v => v >= 2),
        `둘째 띠는 모두 ${b} × ${k} = ${ans}(칸)이고, 색칠한 칸은 ${a * k}칸이에요. 똑같이 ${b}칸으로 나눈 것 중의 ${a}칸과 똑같이 ${ans}칸으로 나눈 것 중의 ${a * k}칸은 크기가 같으므로 □ 안에 알맞은 수는 ${Y(ans)}.`); },
    2: () => { let P, Q; for (;;) { P = rf(2, 4); Q = rf(2, 4); if (P[0] * Q[1] !== Q[0] * P[1]) break; }
      const mkPair = ([p, q]) => sample([1, 2, 3, 4], 2).map(k => F(p * k, q * k)), [A1, A2] = mkPair(P), [B1, B2] = mkPair(Q);
      return mk(`크기가 같은 분수끼리 바르게 묶은 것은 어느 것일까요?\n${shuffle([A1, A2, B1, B2]).join('   ')}`, `(${A1}, ${A2}), (${B1}, ${B2})`,
        shuffle([`(${A1}, ${B1}), (${A2}, ${B2})`, `(${A1}, ${B2}), (${A2}, ${B1})`, `(${A1}, ${A2}, ${B1}), (${B2})`, `(${A1}), (${A2}, ${B1}, ${B2})`]),
        `분모와 분자에 0이 아닌 같은 수를 곱하거나 나누면 크기가 같은 분수가 돼요. ${A1} = ${A2}이고, ${B1} = ${ye(B2)}.`); },
    3: () => { const [a, b] = rf(3, 9), [m, k] = sample(range(2, 7), 2), t = (x, y) => `${x}, ${y}`;
      return mk(`□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${F(a, b)} = 「(${b} × ${m})분의 (${a} × □)」 = 「(${b} × □)분의 (${a} × ${k})」`, t(m, k),
        shuffle([t(m, k + 1), t(m, k - 1), t(m + 1, k), t(k, m), t(m, m), t(k, k)]),
        `분모와 분자에 0이 아닌 같은 수를 곱하면 크기가 같은 분수가 돼요. 분모에 ${J(m, '을', '를')} 곱했으면 분자에도 ${m}, 분자에 ${J(k, '을', '를')} 곱했으면 분모에도 ${J(k, '을', '를')} 곱해요.`); },
    4: () => { const [p, q] = rf(3, 9), g = pick([2, 3, 4, 6, 8]), n = p * g, d = q * g, c = pick(divs(g).filter(v => v > 1)), c2 = pick(range(2, 5));
      const f = (opD, x, opN, y) => `「(${d} ${opD} ${x})분의 (${n} ${opN} ${y})」`, isDiv = Math.random() < 0.6, ok = isDiv ? f('÷', c, '÷', c) : f('×', c2, '×', c2), x = isDiv ? c : c2;
      return mk(`다음 중 ${jo(F(n, d), '과', '와')} 크기가 같은 분수를 바르게 나타낸 것은 어느 것일까요?`, ok,
        shuffle([f('+', x, '+', x), f('-', Math.min(x, n - 1), '-', Math.min(x, n - 1)), f('×', 0, '×', 0), f('÷', 0, '÷', 0), f('×', x, '×', x + 1)]),
        `분모와 분자에 0이 아닌 같은 수를 곱하거나, 분모와 분자를 0이 아닌 같은 수로 나누면 크기가 같은 분수가 돼요. 그래서 바르게 나타낸 것은 ${ok}${C.hasBat(x) ? '이에요' : '예요'}.`); },
    5: () => { const [a, b] = rf(3, 9), k = R(2, 5), n = a * k, d = b * k;
      return mkf(`${jo(F(a, b), '과', '와')} 크기가 같은 분수는 어느 것일까요?`, [n, d],
        shuffle([[n + 1, d], [n - 1, d], [n, d + 1], [n, d - 1], [a + k, b + k], [a * k, b * (k + 1)], [a * (k + 1), b * k]]),
        `분모와 분자에 각각 ${J(k, '을', '를')} 곱하면 ${F(a, b)} = ${ye(F(n, d))}.`); },
    6: () => { const [a, b] = rf(3, 9), k = R(6, 15), D = b * k, n = a * k;
      return mkf(`${jo(F(a, b), '과', '와')} 크기가 같은 분수 중에서 분모가 ${D}인 분수는 어느 것일까요?`, [n, D],
        [...shuffle([[n - 1, D], [n + 1, D], [n + 2, D], [n - 2, D]]), [n + 3, D]],
        `${D} ÷ ${b} = ${k}이므로 분모와 분자에 각각 ${J(k, '을', '를')} 곱해요. ${F(a, b)} = ${ye(F(n, D))}.`); },
    7: () => { const [p, q] = rf(3, 9), g = pick([4, 6, 8, 9, 10, 12, 15, 18, 20]), n = p * g, d = q * g, ds = divs(g).filter(v => v > 1), c = pick(ds);
      const c2 = pick(ds.filter(v => v !== c)), t = (x, y) => `${x}, ${y}`;
      return mk(`다음은 ${jo(F(n, d), '을', '를')} 약분하는 방법이에요. □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${F(n, d)} = 「(${d} ÷ ${c})분의 (${n} ÷ □)」 = 「□분의 ${n / c}」`, t(c, d / c),
        [...shuffle([t(c2, d / c), t(c2, d / c2), t(c, d / c2), t(c, 2 * d / c)]), t(c, d), t(c, d / c + 1)],
        `분모와 분자를 같은 수 ${ro(c)} 나누어요. ${d} ÷ ${c} = ${d / c}이므로 ${F(n, d)} = ${ye(F(n / c, d / c))}.`); },
    8: () => { let g, p, q; for (;;) { g = pick([6, 8, 10, 12, 16, 18, 20]); [p, q] = rf(2, 7); if (q * g <= 100) break; }
      const n = p * g, d = q * g, ds = divs(g), non = range(3, Math.min(g + 6, 15)).filter(v => g % v !== 0), near2 = non.filter(v => n % v === 0 || d % v === 0), X = pick(near2.length ? near2 : non);
      return mk(`${jo(F(n, d), '을', '를')} 약분하려고 해요. 이 분수를 약분할 수 없는 수는 어느 것일까요?`, X, shuffle(ds.filter(v => v > 1)),
        `분모와 분자의 공약수로 약분할 수 있어요. ${J(n, '과', '와')} ${d}의 최대공약수는 ${g}이고, 공약수는 ${Y(ds.join(', '))}. ${J(X, '은', '는')} 공약수가 아니므로 ${ro(X)} 약분할 수 없어요.`); },
    9: () => { const [p, q] = rf(3, 12), g = R(2, 13), W = R(1, 3), mixed = Math.random() < 0.4;
      const ok = mixed ? `${M(W, p * g, q * g)} = ${M(W, p, q)}` : `${F(p * g, q * g)} = ${F(p, q)}`;
      const b1 = () => { const [a, b] = rf(3, 11), k = R(2, 9), b2 = b + pick(b - 1 > a ? [1, -1] : [1]); return `${F(a * k, b * k)} = ${F(a, b2)}`; };
      const b2 = () => { const [a, b] = rf(2, 9), k = pick([2, 3]), w = k * R(1, 3); return `${M(w, a * k, b * k)} = ${M(w / k, a, b)}`; };
      const b3 = () => { const [a, b] = rf(3, 11), [x, y] = sample(range(2, 9), 2).sort((u, v) => u - v); return `${F(a * x, b * y)} = ${F(a, b)}`; };
      const b4 = () => { const [a, b] = rf(3, 11), k = R(2, 9), w = R(1, 4); return `${M(w, a * k, b * k)} = ${M(w, a, b + 1)}`; };
      return mk('다음 중 바르게 약분한 것은 어느 것일까요?', ok, sample([b1, b2, b3, b4], 3).map(f => f()),
        `분모와 분자를 그들의 공약수로 나누어 약분해요${mixed ? ' (대분수의 자연수 부분은 그대로 둬요)' : ''}. 분모와 분자를 각각 ${ro(g)} 나누면 ${ye(ok)}.`); },
    10: () => { const [p, q] = rf(3, 9), k = R(3, 9), D = q * k, n = p * k;
      return mkf(`약분하면 ${jo(F(p, q), '이', '가')} 되는 분수는 어느 것일까요?`, [n, D],
        [...shuffle([[n - 1, D], [n + 1, D], [n + 2, D], [n - 2, D]]), [n + 3, D], [n + 4, D]].filter(([x]) => x < D),
        `${F(n, D)}의 분모와 분자를 각각 ${ro(k)} 나누면 ${ye(F(p, q))}.`); },
    11: () => { const [p, q] = rf(3, 9), g = pick([4, 6, 8, 9, 10, 12]), n = p * g, d = q * g;
      return mk(`${jo(F(n, d), '을', '를')} 한 번만 약분하여 기약분수로 나타내려고 해요. □ 안에 알맞은 말은 어느 것일까요?\n「분수의 분모와 분자를 그들의 □로 나누면 기약분수가 돼요.」`, '최대공약수',
        shuffle(['최소공배수', '공배수', '공약수', '약수', '배수']),
        `기약분수는 분모와 분자를 그들의 최대공약수로 나누어 구해요. ${J(n, '과', '와')} ${d}의 최대공약수는 ${g}이므로 ${F(n, d)} = ${ye(F(p, q))}.`); },
    12: () => { const [p, q] = rf(5, 20), bad = []; let guard = 0;
      while (bad.length < 3 && guard++ < 200) { const [a, b] = rf(2, 9), k = R(2, 6), s = F(a * k, b * k); if (!bad.some(o => o.s === s)) bad.push({ s, r: F(a, b) }); }
      return mk('다음 중 기약분수는 어느 것일까요?', F(p, q), bad.map(o => o.s),
        `분모와 분자의 공약수가 1뿐인 분수가 기약분수예요. ${bad.map(o => `${o.s} = ${o.r}`).join(', ')}처럼 나머지는 약분할 수 있고, ${jo(F(p, q), '은', '는')} 더 약분할 수 없어요.`); },
    13: lowest(() => rf(3, 9), [3, 4, 5, 6, 7, 8, 9]),
    14: lowest(() => { for (;;) { const q = R(4, 7), p = R(1, 3); if (p < q && gcd(p, q) === 1) return [p, q]; } }, [11, 12, 13, 14, 15, 16, 17, 18, 19]),
    15: () => { const [b, d] = pick([[2, 3], [3, 2], [2, 5], [5, 2], [3, 4], [4, 3], [3, 5], [5, 3], [4, 5], [5, 4]]), a = R(1, b - 1), c = R(1, d - 1), D = b * d;
      const list = (x, y) => range(1, 5).map(i => F(x * i, y * i)).join(' = ') + ' = …', pr = i => `${F(a * i, b * i)}, ${F(c * i, d * i)}`, ok = `${F(a * d, D)}, ${F(c * b, D)}`;
      const oth = shuffle(range(2, 5).filter(i => i !== b)).map(i => `${F(a * d, D)}, ${F(c * i, d * i)}`);
      return mk(`다음은 ${jo(F(a, b), '과', '와')} ${jo(F(c, d), '을', '를')} 각각 크기가 같은 분수로 만들어 통분하는 과정이에요. 통분한 두 분수를 차례로 쓴 것은 어느 것일까요?\n${list(a, b)}\n${list(c, d)}`, ok,
        shuffle([...shuffle(range(2, 5)).slice(0, 3).map(pr), oth[0]]),
        `분모가 같은 분수끼리 짝 지어요. 분모가 ${D}인 분수를 찾으면 ${jo(F(a * d, D), '과', '와')} ${ye(F(c * b, D))}.`); },
    16: () => { let b, d, L, g; for (;;) { g = R(2, 9); const [x, y] = sample(range(2, 9), 2); b = g * x; d = g * y; L = lcm(b, d); if (gcd(x, y) === 1 && b <= 30 && d <= 30 && L <= 150 && b * d <= 600) break; }
      const [a] = rfD(b), [c] = rfD(d);
      return mk(`${jo(F(a, b), '과', '와')} ${jo(F(c, d), '을', '를')} 분모의 최소공배수를 공통분모로 하여 통분하려고 해요. 공통분모를 얼마로 하면 될까요?`, L,
        [...shuffle([b * d, 2 * L, b + d, L + g, L - g]), L + b, L + d].filter(v => v > 0),
        `${J(b, '과', '와')} ${d}의 최소공배수는 ${Y(L)}. 그래서 공통분모를 ${ro(L)} 하면 돼요.`); },
    17: () => { const ps = []; let guard = 0;
      while (ps.length < 4 && guard++ < 500) { const [b, d] = sample(range(2, 15), 2).sort((u, v) => u - v), L = lcm(b, d); if (L <= 60 && !ps.some(o => o.L === L)) ps.push({ b, d, L, s: `(${F(rfD(b)[0], b)}, ${F(rfD(d)[0], d)})` }); }
      const so = ps.slice().sort((u, v) => u.L - v.L), ok = so[0];
      return mk('두 분모의 최소공배수를 공통분모로 하여 통분할 때, 공통분모가 가장 작은 것은 어느 것일까요?', ok.s, so.slice(1).map(o => o.s),
        `두 분모의 최소공배수는 ${so.map(o => `(${o.b}, ${o.d}) → ${o.L}`).join(', ')}${C.hasBat(so[3].L) ? '이에요' : '예요'}. 이 중 가장 작은 수는 ${ok.L}이므로 공통분모가 가장 작은 것은 ${ok.s}${C.hasBat(tail(ok.s.slice(0, -1))) ? '이에요' : '예요'}.`); },
    18: notCommon([3, 4, 6], 24),
    19: notCommon([2, 3], 12),
    20: () => { let a, b, c, d; for (;;) { [a, b] = rf(3, 9); [c, d] = rf(3, 9); if (gcd(b, d) === 1 && b * d <= 72) break; }
      const D = b * d, x = a * d, y = c * b, s = cmp(a, b, c, d), t = (u, v, w) => `${u}, ${v}, ${w}`, mx = a + D - b, my = c + D - d;
      return mk(`□ 안에 알맞은 수와 ○ 안에 알맞은 기호를 차례로 쓴 것은 어느 것일까요?\n${F(a, b)} = 「${D}분의 □」, ${F(c, d)} = 「${D}분의 □」\n→ ${F(a, b)} ○ ${F(c, d)}`, t(x, y, s),
        [...shuffle([t(x, y, flip(s)), t(x + 1, y + 1, s), t(x + 1, y + 1, flip(s)), ...(mx !== my ? [t(mx, my, mx > my ? '>' : '<')] : [])]), t(x + 2, y, s), t(x, y + 2, flip(s))],
        `분모를 ${ro(D)} 통분하면 ${F(a, b)} = ${F(x, D)}, ${F(c, d)} = ${ye(F(y, D))}. ${F(x, D)} ${s} ${F(y, D)}이므로 ${F(a, b)} ${s} ${ye(F(c, d))}.`); },
    21: () => { let a, b, c, d;
      if (Math.random() < 0.15) { const [p, q] = rf(2, 5), [k1, k2] = sample([1, 2, 3], 2); a = p * k1; b = q * k1; c = p * k2; d = q * k2; }
      else for (;;) { [a, b] = rf(3, 9); [c, d] = rf(3, 9); if (b !== d && a * d !== c * b) break; }
      const s = cmp(a, b, c, d);
      return mk(`분수의 크기를 비교하여 ○ 안에 알맞은 것은 어느 것일까요?\n${F(a, b)} ○ ${F(c, d)}`, s, ['>', '=', '<', '알 수 없어요'],
        `두 분수를 통분하면 ${thong(a, b, c, d)}이므로 ${F(a, b)} ${s} ${ye(F(c, d))}.`); },
    22: () => { let fs, L; for (;;) { const dsn = sample([2, 3, 4, 6, 8, 9, 12, 18, 24], 3); L = dsn.reduce(lcm); if (L > 72) continue; fs = dsn.map(d => rfD(d));
        if (fs[0][0] * fs[1][1] !== fs[1][0] * fs[0][1] && fs[0][0] * fs[2][1] !== fs[2][0] * fs[0][1] && fs[1][0] * fs[2][1] !== fs[2][0] * fs[1][1]) break; }
      const so = fs.slice().sort((u, v) => v[0] * u[1] - u[0] * v[1]), S = o => F(o[0], o[1]), t = arr => arr.map(S).join(', '), ok = t(so);
      const perms = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(ix => t(ix.map(i => so[i])));
      return mk(`${fs.map(S).join(', ')}의 크기를 비교하여 큰 분수부터 차례로 쓴 것은 어느 것일까요?\n□ > □ > □`, ok, shuffle(perms),
        `분모를 ${ro(L)} 통분하면 ${fs.map(o => o[1] === L ? S(o) : `${S(o)} = ${F(o[0] * L / o[1], L)}`).join(', ')}${C.hasBat(fs[2][0] * L / fs[2][1]) ? '이에요' : '예요'}. 분자가 큰 분수부터 쓰면 ${ye(so.map(S).join(' > '))}.`); },
    23: () => { let fs; for (;;) { fs = sample(range(2, 9), 3).map(d => rfD(d)); if (fs[0][0] * fs[1][1] !== fs[1][0] * fs[0][1] && fs[1][0] * fs[2][1] !== fs[2][0] * fs[1][1]) break; }
      const [A, B, D] = fs, S = o => F(o[0], o[1]), s1 = cmp(...A, ...B), s2 = cmp(...B, ...D), t = (x, y) => `${x}, ${y}`;
      return mk(`분수의 크기를 비교하여 ○ 안에 알맞은 기호를 차례로 쓴 것은 어느 것일까요?\n${S(A)} ○ ${S(B)} ○ ${S(D)}`, t(s1, s2), [t('<', '<'), t('<', '>'), t('>', '<'), t('>', '>')],
        `두 분수씩 통분하여 비교해요. (${S(A)}, ${S(B)}) → ${thong(...A, ...B)}, (${S(B)}, ${S(D)}) → ${thong(...B, ...D)}이므로 ${S(A)} ${s1} ${S(B)}, ${S(B)} ${s2} ${ye(S(D))}.`); },
    24: () => { const n = Math.random() < 0.6 ? 1 : R(2, 5), dsn = sample(range(n + 2, 40).filter(v => gcd(v, n) === 1), 4).sort((u, v) => u - v), big = Math.random() < 0.6, ok = big ? dsn[0] : dsn[3];
      return mk(`다음 중 가장 ${big ? '큰' : '작은'} 분수는 어느 것일까요?`, F(n, ok), dsn.filter(v => v !== ok).map(v => F(n, v)),
        `분자가 같은 분수는 분모가 작을수록 커요. 그래서 분모가 가장 ${big ? '작은' : '큰'} ${jo(F(n, ok), '이', '가')} 가장 ${big ? '커요' : '작아요'}.`); },
    25: () => { let a, k, d2, d1; for (;;) { a = R(2, 7); k = R(2, 5); d2 = R(a + 1, 25); d1 = d2 * k + pick([-3, -2, -1, 1, 2, 3]); if (gcd(a, d2) === 1 && gcd(a * k, d1) === 1) break; }
      const n = a * k, D = d2 * k, s = d1 < D ? '>' : '<', X = F(n, d1), Z = F(a, d2), t = (u, v, w) => `${u}, ${v}, ${w}`, add = d2 + n - a;
      return mk(`${jo(X, '과', '와')} ${Z}의 분자를 같게 만들어 크기를 비교하려고 해요. □ 안에 알맞은 수와 ○ 안에 알맞은 기호를 차례로 쓴 것은 어느 것일까요?\n${X} = 「□분의 ${n}」, ${Z} = 「□분의 ${n}」\n→ ${X} ○ ${Z}`, t(d1, D, s),
        shuffle([t(d1, D, flip(s)), ...(add !== d1 ? [t(d1, add, d1 < add ? '>' : '<')] : []), t(d1, d1, '='), t(d2, D, s), t(d1, D + k, s), t(d1, D + k, flip(s))]),
        `${Z}의 분모와 분자에 각각 ${J(k, '을', '를')} 곱하면 ${ye(F(n, D))}. 분자가 같은 분수는 분모가 작을수록 크므로 ${X} ${s} ${ye(Z)}.`); },
    26: () => { const [d, p] = pick([[2, 1], [4, 2], [5, 1], [8, 3], [20, 2], [25, 2], [40, 3], [50, 2], [125, 3], [8, 3], [4, 2]]), [n] = rfD(d), T10 = [0, 10, 100, 1000][p], m = T10 / d, v = n * m, ans = dec(v, p);
      const wr = [`${n}.${d}`, `0.${n}${d}`, dec(v, p + 1), ...(p >= 2 ? [dec(v, p - 1)] : []), `0.${d}${n}`, `${d}.${n}`].map(norm).filter(okNum);
      return mk(`${jo(F(n, d), '을', '를')} 소수로 나타낸 것은 어느 것일까요?`, ans, wr,
        `분모가 ${T10}인 분수로 고쳐서 소수로 나타내요. 분모와 분자에 각각 ${J(m, '을', '를')} 곱하면 ${F(n, d)} = ${F(v, T10)} = ${Y(ans)}.`); },
    27: () => { const p = R(1, 3), T10 = [0, 10, 100, 1000][p], t = pick(range(1, T10 - 1).filter(v => v % 10)), s = dec(t, p);
      return mkf(`소수 ${J(s, '을', '를')} 분모가 10, 100, 1000인 분수로 바르게 나타낸 것은 어느 것일까요?`, [t, T10],
        [...shuffle([10, 100, 1000].filter(v => v !== T10).map(v => [t, v])), ...shuffle([[t + 1, T10], [t - 1, T10], [t + 10, T10]])],
        `소수 한 자리 수는 분모가 10인 분수로, 소수 두 자리 수는 분모가 100인 분수로, 소수 세 자리 수는 분모가 1000인 분수로 나타내요. ${s} = ${ye(F(t, T10))}.`); },
    28: () => { const p = R(1, 3), T10 = [0, 10, 100, 1000][p], W = R(1, 9), t = pick(range(T10 / 10 + (p > 1 ? 1 : 0), T10 - 1).filter(v => v % 10)), s = `${W}.${t}`, cat = `${W}${t}`, ok = M(W, t, T10);
      const wr = [M(W, cat, T10), ...(p < 3 ? [M(W, t, T10 * 10), F(cat, T10 * 10)] : []), ...(p > 1 ? [M(W, t, T10 / 10), F(cat, T10 / 10)] : [])];
      return mk(`소수 ${J(s, '을', '를')} 분수로 바르게 나타낸 것은 어느 것일까요?`, ok, shuffle(wr),
        `자연수 부분과 소수 부분으로 나누어 생각해요. ${s} = ${W} + ${dec(t, p)} = ${W} + ${F(t, T10)} = ${ye(ok)}.`); },
    29: fdCmp(2),
    30: fdCmp(3)
  };
  const META = { 1: ['크기가 같은 분수 알아보기', 94], 2: ['크기가 같은 분수 알아보기', 80], 3: ['크기가 같은 분수 만드는 방법 알기', 94], 4: ['크기가 같은 분수 만드는 방법 알기', 83], 5: ['크기가 같은 분수 구하기', 85],
    6: ['조건에 맞는 크기가 같은 분수 만들기', 91], 7: ['약분하는 방법 알기', 94], 8: ['약분하는 방법 알기', 90], 9: ['약분하기', 75], 10: ['약분하기 전의 분수 구하기', 91],
    11: ['기약분수로 나타내는 방법 알기', 71], 12: ['기약분수로 나타내는 방법 알기', 87], 13: ['기약분수로 나타내기', 89], 14: ['기약분수로 나타내기', 83], 15: ['통분 이해하기', 86],
    16: ['통분하기', 84], 17: ['통분하기', 81], 18: ['공통분모가 될 수 있는 수', 78], 19: ['공통분모가 될 수 있는 수', 86], 20: ['두 분수의 크기 비교', 89],
    21: ['두 분수의 크기 비교', 88], 22: ['세 분수의 크기 비교', 70], 23: ['세 분수의 크기 비교', 86], 24: ['분자가 같은 분수의 크기 비교', 80], 25: ['분자가 같은 분수의 크기 비교', 80],
    26: ['분수를 소수로 나타내기', 73], 27: ['소수를 분수로 나타내기', 94], 28: ['소수를 분수로 나타내기', 87], 29: ['분수와 소수의 크기 비교', 76], 30: ['분수와 소수의 크기 비교', 68] };
  return C.unit({ unit: '약분과 통분', key: '5-1-3', max: 1000, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_1_4;
