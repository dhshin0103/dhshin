// 스쿨 go 문제 생성기 — 초3 1학기 1단원 「덧셈과 뺄셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-1] 01. 덧셈과 뺄셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수·이름이 바뀌고, 모든 수는 0~2000 안에서만 나와요 (음수·분수·소수 없음).
const GEN_3_1_1 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk, near } = C;
  const MAX = 2000;
  const uniq = arr => [...new Set(arr)];
  const ok = v => v > 0 && v <= MAX;
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 300으로 / 4로 / 7로
  const dg = n => [Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];   // [백, 십, 일]
  const box = '□ 안에 알맞은 수는 어느 것일까요?';
  const sp = (n, w = 4) => String(n).padStart(w, ' ').split('').join(' ');
  const vert = (a, op, b, r) => `  ${sp(a)}\n${op} ${sp(b)}\n──────────${r === undefined ? '' : `\n  ${sp(r)}`}`;   // 세로셈

  // ---- 수 뽑기 ----
  // 자리별로 (x, y) 쌍을 모두 늘어놓고 조건에 맞는 것 중에서 골라요
  const pairs = (lo, cond) => { const out = []; for (let x = lo; x <= 9; x++) for (let y = lo; y <= 9; y++) if (cond(x, y)) out.push([x, y]); return out; };
  // 덧셈: c1 = 일의 자리 받아올림, c2 = 십의 자리 받아올림, c3 = 백의 자리 받아올림 (있으면 1, 없으면 0)
  const genAdd = (c1, c2, c3) => { const [x0, y0] = pick(pairs(0, (x, y) => (x + y >= 10) === !!c1)), [x1, y1] = pick(pairs(0, (x, y) => (x + y + c1 >= 10) === !!c2)), [x2, y2] = pick(pairs(1, (x, y) => (x + y + c2 >= 10) === !!c3));
    const a = x2 * 100 + x1 * 10 + x0, b = y2 * 100 + y1 * 10 + y0; return { a, b, s: a + b, x: [x2, x1, x0], y: [y2, y1, y0], c: [c1, c2, c3] }; };
  // 뺄셈: b1 = 십→일 받아내림, b2 = 백→십 받아내림. 차는 항상 세 자리 수
  const genSub = (b1, b2, lo1 = 0) => { const [x0, y0] = pick(pairs(0, (x, y) => (x < y) === !!b1)), [x1, y1] = pick(pairs(0, (x, y) => x >= lo1 && (x - b1 < y) === !!b2)), [x2, y2] = pick(pairs(1, (x, y) => x - b2 - y >= 1));
    const a = x2 * 100 + x1 * 10 + x0, b = y2 * 100 + y1 * 10 + y0; return { a, b, r: a - b, x: [x2, x1, x0], y: [y2, y1, y0] }; };
  const ex = (v, op = '+') => `${v.a} ${op} ${v.b}`;
  // 자리별 덧셈 풀이
  const addSteps = v => { const [x2, x1, x0] = v.x, [y2, y1, y0] = v.y, [c1, c2] = v.c;
    return `일의 자리: ${x0} + ${y0} = ${x0 + y0}, 십의 자리: ${c1 ? '1 + ' : ''}${x1} + ${y1} = ${c1 + x1 + y1}, 백의 자리: ${c2 ? '1 + ' : ''}${x2} + ${y2} = ${c2 + x2 + y2}`; };
  const addQ = (v, style, wr) => mk(style === 'v' ? `${vert(v.a, '+', v.b, '□')}\n${box}` : `${ex(v)} = □\n${box}`, v.s, wr.filter(ok), `${addSteps(v)}이므로 ${ex(v)} = ${Y(v.s)}.`);

  // 받아올림한 수 1이 나타내는 값 (원본은 세로셈 그림). pos: 1 = 십의 자리 위(10), 2 = 백의 자리 위(100)
  const carryQ = (gen, intro) => () => { const { v, pos, both } = gen(), [x2, x1, x0] = v.x, [y2, y1, y0] = v.y, [c1] = v.c, val = pos === 1 ? 10 : 100, place = pos === 1 ? '십' : '백';
    const sum = pos === 1 ? x0 + y0 : c1 + x1 + y1, calc = pos === 1 ? `일의 자리 계산 ${x0} + ${y0} = ${sum}` : `십의 자리 계산 ${c1 ? '1 + ' : ''}${x1} + ${y1} = ${sum}`;
    const how = both ? `백의 자리 위와 십의 자리 위에 1을 하나씩 작게 썼어요.` : `${place}의 자리 위에 1을 작게 썼어요.`;
    const mark = both ? '    1 1' : pos === 1 ? '      1' : '    1';
    return mk(`${J(ex(v), '을', '를')} 세로로 계산하면서 ${how}\n${mark}\n${vert(v.a, '+', v.b, v.s)}\n${intro} ${place}의 자리 위에 작게 쓴 1은 실제로 얼마를 나타낼까요?`, val, shuffle([1, 10, 100, 1000, sum, sum * 10]), `${calc}에서 ${place}의 자리로 받아올림한 수이므로 1은 실제로 ${J(val, '을', '를')} 나타내요.`); };
  const one = () => { const tens = Math.random() < 0.7; return { v: tens ? genAdd(0, 1, 0) : genAdd(1, 0, 0), pos: tens ? 2 : 1, both: false }; };
  const two = () => ({ v: genAdd(1, 1, 0), pos: pick([1, 1, 2]), both: true });
  const three = () => ({ v: genAdd(1, 1, 1), pos: pick([2, 2, 1]), both: true });
  // ㉠(백의 자리 위의 1), ㉡(십의 자리 위의 1)이 나타내는 값의 차 또는 합
  const gapQ = () => { const v = genAdd(1, 1, 1), sum = Math.random() < 0.4, ans = sum ? 110 : 90, w = sum ? '합' : '차';
    return mk(`${J(ex(v), '을', '를')} 세로로 계산하면서 백의 자리 위에 ㉠, 십의 자리 위에 ㉡을 작게 썼어요. ㉠과 ㉡은 모두 받아올림한 수 1이에요.\n    ㉠ ㉡\n${vert(v.a, '+', v.b, v.s)}\n덧셈식에서 ㉠과 ㉡이 실제로 나타내는 값의 ${J(w, '은', '는')} 얼마일까요?`, ans, shuffle([9, 11, 90, 99, 101, 110, 2, 20]), `㉠은 백의 자리이므로 실제로 100을 나타내고, ㉡은 십의 자리이므로 실제로 10을 나타내요. 그래서 두 값의 ${J(w, '은', '는')} 100 ${sum ? '+' : '−'} 10 = ${Y(ans)}.`); };

  // 어림셈하기 위한 식 고르기
  const estAdd = () => { const A = R(2, 9), B = R(2, 8), da = pick([-1, 1]) * R(4, 25), db = pick([-1, 1]) * R(4, 25), a = A * 100 + da, b = B * 100 + db, f = (p, q) => `${p * 100} + ${q * 100}`;
    const sa = da > 0 ? 1 : -1, sb = db > 0 ? 1 : -1, cand = [[A + sa, B], [A, B + sb], [A + sa, B + sb], ...shuffle([[A - sa, B], [A, B - sb], [A - sa, B - sb]])].filter(([p, q]) => p >= 1 && p <= 9 && q >= 1 && q <= 9);
    return mk(`${a} + ${b}\n위 덧셈을 어림셈으로 구하려고 해요. 어림셈을 하기 위한 식으로 가장 알맞은 것은 어느 것일까요?`, f(A, B), cand.map(([p, q]) => f(p, q)), `${J(a, '은', '는')} ${J(A * 100, '과', '와')} 가장 가깝고, ${J(b, '은', '는')} ${J(B * 100, '과', '와')} 가장 가까우므로 ${J(f(A, B), '이', '가')} 어림셈을 하기 위한 식으로 가장 알맞아요.`); };

  // 지우고 고쳐 쓴 세로셈 (윗줄: 작게 쓴 수)
  const subMark = (top, v) => `  ${top}\n${vert(v.a, '−', v.b, v.r)}`;
  // 받아내림이 두 번 있는 뺄셈 가운데 값이 r인 식 (없으면 받아내림 횟수는 따지지 않아요)
  const subFor = r => { const [r2, r1, r0] = dg(r);
    if (r0 >= 1 && r2 <= 7 && r >= 100) { const b = R(1, 8 - r2) * 100 + R(9 - r1, 9) * 10 + R(10 - r0, 9); return `${r + b} − ${b}`; }
    const b = R(100, Math.max(100, 999 - r)); return `${r + b} − ${b}`; };
  const pairF = (s, d) => `${s}, ${d}`, hapF = (s, d) => `합: ${s}, 차: ${d}`;
  // 받아올림·받아내림이 없는 두 수
  const plain = () => { const d = lo => { const y = R(lo, 4), x = R(y + lo, 9 - y); return [x, y]; }, [x2, y2] = d(1), [x1, y1] = d(0), [x0, y0] = d(0), a = x2 * 100 + x1 * 10 + x0, b = y2 * 100 + y1 * 10 + y0; return { a, b, s: a + b, r: a - b }; };
  const CTX = [{ t: '여객선 탑승객 수', a: '어른', b: '어린이', u: '명', q: '여객선에 탄' }, { t: '도서관의 책 수', a: '동화책', b: '과학책', u: '권', q: '도서관에 있는' }, { t: '과수원에서 딴 과일 수', a: '사과', b: '배', u: '개', q: '과수원에서 딴' }, { t: '우리 학교 학생 수', a: '남학생', b: '여학생', u: '명', q: '우리 학교의' }, { t: '농장의 동물 수', a: '닭', b: '오리', u: '마리', q: '농장에 있는' }];

  const T = {
    1: () => { let v; do { v = genAdd(0, 0, 0); } while (v.x[1] < 1 || v.y[1] < 1); const cut = n => { const [h, t, o] = dg(n), p = R(1, t), q = R(0, o), b = (h > 1 && Math.random() < 0.5 ? R(1, h - 1) * 100 : 0) + p * 10 + q; return [n - b, b]; };
      const [a, b] = cut(v.a), [c, d] = cut(v.b);
      return mk(`㉠ ${a} + ${b} = □\n㉡ ${c} + ${d} = □\n㉠과 ㉡을 계산한 값의 합으로 올바른 것은 어느 것일까요?`, v.s, shuffle([v.s - 10, v.s - 20, v.s - 30, v.s - 40, v.s + 10, v.s - 100, v.s + 100]).filter(w => w >= 100 && w <= 999), `㉠ ${a} + ${b} = ${v.a}, ㉡ ${c} + ${d} = ${v.b}이므로 합은 ${v.a} + ${v.b} = ${Y(v.s)}.`); },
    2: () => { const v = genAdd(0, 0, 0); return mk(`${ex(v)} = □\n${box}`, v.s, shuffle([v.s - 100, v.s + 100, v.s - 200, v.s + 200, v.s - 300, v.s + 300]).filter(w => w >= 100 && w <= 999).concat([v.s + 10, v.s - 10, v.s + 1]), `백의 자리, 십의 자리, 일의 자리 수끼리 더해요. ${ex(v)} = ${v.s}`); },
    3: () => { const seen = {}, vs = []; for (let i = 0; i < 12 && vs.length < 4; i++) { const v = genAdd(0, 0, 0); if (!seen[ex(v)]) { seen[ex(v)] = 1; vs.push(v); } }
      const bad = vs[0], [h, t, o] = dg(bad.s), wrong = t !== o ? h * 100 + o * 10 + t : pick([bad.s + 10, bad.s - 10, bad.s + 100].filter(w => w >= 100 && w <= 999));
      return mk('다음 중 계산이 잘못된 것은 어느 것일까요?', `${ex(bad)} = ${wrong}`, vs.slice(1).map(v => `${ex(v)} = ${v.s}`), `같은 자리 수끼리 더하면 ${ex(bad)} = ${Y(bad.s)}.`); },
    4: carryQ(one, '다음 식에서'), 5: carryQ(one, '다음에서'), 6: carryQ(one, '위 계산에서'),
    7: carryQ(two, '다음 계산에서'),
    8: () => { const v = genAdd(1, 1, 0); return addQ(v, 'v', [...shuffle([v.s - 100, v.s + 100, v.s - 200, v.s + 200]), v.s - 10, v.s + 10]); },
    9: () => { const v = genAdd(1, 1, 0); return addQ(v, 'h', [...shuffle([v.s - 10, v.s - 100, v.s - 110, v.s + 100]), v.s + 10, v.s - 1]); },
    10: carryQ(three, '다음 계산에서'),
    11: gapQ, 12: gapQ,
    13: () => { const v = genAdd(1, 1, 1), t2 = shuffle([[1, 1, 0], [0, 1, 1], [1, 0, 1]]), t1 = shuffle([[0, 0, 1], [1, 0, 0], [0, 1, 0]]), ws = uniq([t2[0], t2[1], t1[0], t2[2], t1[1], t1[2]].map(p => ex(genAdd(...p))));
      return mk('다음 중 받아올림이 세 번 있는 덧셈은 어느 것일까요?', ex(v), ws, `${ex(v)} = ${v.s}: ${addSteps(v)}이므로 일, 십, 백의 자리에서 모두 받아올림이 있어요. 나머지 덧셈은 받아올림이 한 번 또는 두 번 있어요.`); },
    14: estAdd, 15: estAdd, 16: estAdd,
    17: () => { const t = () => { const [p1, q1] = pick(pairs(1, (x, y) => x + y <= 9)), [p0, q0] = pick(pairs(0, (x, y) => x + y <= 9)); return [p1 * 100 + p0 * 10, q1 * 100 + q0 * 10]; }, [a, b] = t(), s = a + b;
      const [c1, d1] = pick(pairs(1, (x, y) => x - y >= 1)), [c0, d0] = pick(pairs(0, (x, y) => x >= y)), c = c1 * 100 + c0 * 10, d = d1 * 100 + d0 * 10, r = c - d, f = (p, q) => `㉠ ${p}, ㉡ ${q}`;
      return mk(`㉠ ${a} + ${b}\n㉡ ${c} − ${d}\n㉠과 ㉡을 계산한 답을 차례로 쓴 것은 어느 것일까요?`, f(s, r), shuffle([[s - 10, r], [s, r + 100], [s - 10, r - 100], [s + 10, r + 100], [s, r - 100], [s + 10, r], [s, r + 10], [s - 100, r]]).filter(([p, q]) => p >= 100 && q >= 100 && p <= 999 && q <= 999).map(([p, q]) => f(p, q)).concat([f(s + 100, r), f(s, r + 20)]), `㉠ ${a} + ${b} = ${s}, ㉡ ${c} − ${d} = ${r}`); },
    18: () => { const v = genSub(0, 0); return mk(`${v.a}  →  [ − ${v.b} ]  →  □\n${J(v.a, '이', '가')} 상자를 지나면 ${J(v.b, '을', '를')} 뺀 수가 나와요. ${box}`, v.r, [...near(v.r, 100, 999), v.r + 10, v.r + 100], `같은 자리 수끼리 빼요. ${ex(v, '−')} = ${v.r}`); },
    19: () => { const col = lo => { const d = R(lo, lo ? 5 : 6), b = R(d + lo, 8), c = R(d + lo, 8), a = R(Math.max(b, c) + lo, 9); return [a, b, c, d]; }, H = col(1), M = col(0), L = col(0), n = i => H[i] * 100 + M[i] * 10 + L[i], [a, b, c, d] = [0, 1, 2, 3].map(n);
      const A = a - b, B = c - d, K = a - c, D = b - d, f = v => `㉠ ${v[0]}, ㉡ ${v[1]}, ㉢ ${v[2]}, ㉣ ${v[3]}`;
      return mk(`[ ${a} | ${b} | ㉠ ]\n[ ${c} | ${d} | ㉡ ]\n[ ㉢ | ㉣ ]\n가로(→)로는 왼쪽 수에서 오른쪽 수를 빼고, 세로(↓)로는 위의 수에서 아래 수를 빼요. ㉠, ㉡, ㉢, ㉣에 알맞은 수끼리 바르게 짝 지은 것은 어느 것일까요?`, f([A, B, K, D]), [...shuffle([[A, B, D, K], [A, B, K - 10, D - 10], [A - 10, B + 100, K, D], [A + 10, B - 10, K, D - 100]]), [A + 10, B, K, D], [A, B + 10, K, D], [A, B, K + 10, D], [A, B, K, D + 10]].filter(v => v.every(x => x >= 0)).map(f), `㉠ ${a} − ${b} = ${A}, ㉡ ${c} − ${d} = ${B}, ㉢ ${a} − ${c} = ${K}, ㉣ ${b} − ${d} = ${D}`); },
    20: () => { const hund = Math.random() < 0.65; let v; do { v = hund ? genSub(0, 1) : genSub(1, 0); } while (!hund && v.x[1] < 2);
      const [x2, x1] = v.x, old = hund ? x2 : x1, k = old - 1, place = hund ? '백' : '십', next = hund ? '십' : '일', unit = hund ? 100 : 10, ans = k * unit;
      return mk(`${J(ex(v, '−'), '을', '를')} 세로로 계산하면서 ${place}의 자리 숫자 ${J(old, '을', '를')} 지우고 그 위에 ${J(k, '을', '를')}, ${next}의 자리 위에 10을 작게 썼어요.\n${subMark(hund ? `  ${k} 10` : `      ${k} 10`, v)}\n다음 뺄셈에서 지우고 새로 쓴 ${J(k, '이', '가')} 실제로 나타내는 값은 얼마일까요?`, ans, [...shuffle([k, hund ? k * 10 : k * 100, old * unit]), 10, 100, 1000, 1], `${place}의 자리에서 ${next}의 자리로 받아내림하고 남은 수이므로 ${J(k, '은', '는')} 실제로 ${J(ans, '을', '를')} 나타내요.`); },
    21: () => { const v = genSub(1, 1), [r2, r1, r0] = dg(v.r), dd = Math.abs(v.x[0] - v.y[0]) + Math.abs(v.x[1] - v.y[1]) * 10 + Math.abs(v.x[2] - v.y[2]) * 100;
      return mk(`수 모형으로 ${J(ex(v, '−'), '을', '를')} 구하려고 해요. 백 모형 1개를 십 모형 10개로, 십 모형 1개를 일 모형 10개로 바꾼 다음, 백 모형 ${v.y[0]}개, 십 모형 ${v.y[1]}개, 일 모형 ${v.y[2]}개를 덜어 냈어요.\n${ex(v, '−')} = ㉠\n㉠에 들어갈 수는 어느 것일까요?`, v.r, [...shuffle([v.r + 10, v.r + 100, v.r + 110, dd]), v.r - 2, v.r + 2, v.r - 10].filter(ok), `백 모형 1개는 십 모형 10개, 십 모형 1개는 일 모형 10개로 바꿀 수 있어요. 남은 수 모형은 백 모형 ${r2}개, 십 모형 ${r1}개, 일 모형 ${r0}개이므로 ${ex(v, '−')} = ${Y(v.r)}.`); },
    22: () => { const v = genSub(1, 1, 2), [x2, x1] = v.x, m = x1 + 9, k = x2 - 1, left = (x1 - 1) * 10;
      return mk(`${J(ex(v, '−'), '을', '를')} 세로로 계산하면서 백의 자리 숫자 ${J(x2, '을', '를')} 지우고 ${J(k, '을', '를')}, 십의 자리 숫자 ${J(x1, '을', '를')} 지우고 그 위에 ${J(m, '을', '를')}, 일의 자리 위에 10을 작게 썼어요.\n${subMark(`  ${k} ${m} 10`, v)}\n다음 계산에서 십의 자리 위에 작게 쓴 ${J(m, '은', '는')} 실제로 얼마를 나타낼까요?`, m * 10, uniq([...shuffle([m, (m % 10) * 10, m % 10, 1]), 100, 10, x1 * 10]), `십의 자리에서 일의 자리로 받아내림하고 남은 ${J(left, '과', '와')} 백의 자리에서 십의 자리로 받아내림한 100을 나타내므로 ${J(m, '이', '가')} 실제로 나타내는 수는 ${Y(m * 10)}.`); },
    23: () => { const v = genSub(1, 1), N = v.r, ds = shuffle([-100, -20, -10, 10, 20, 100, 30, -30, 40, 200]).filter(d => N + d >= 110 && N + d <= 880), vals = ds.slice(0, 3).map(d => N + d);
      const mkAdd = s => { const p = R(35, s - 35); return `${p} + ${s - p}`; }, kinds = shuffle(['a', 'a', 's']), ws = vals.map((s, i) => [kinds[i] === 'a' ? mkAdd(s) : subFor(s), s]);
      return mk(`계산 결과가 ${N}인 것은 어느 것일까요?`, ex(v, '−'), ws.map(w => w[0]), `${ex(v, '−')} = ${Y(N)}. 나머지는 ${ws.map(w => `${w[0]} = ${w[1]}`).join(', ')}${C.hasBat(ws[2][1]) ? '이에요' : '예요'}.`); },
    24: () => { let v; for (let i = 0; i < 300; i++) { v = genAdd(...pick([[0, 1, 0], [1, 1, 0], [1, 0, 0]])); if (v.s >= 300 && v.s <= 699 && v.s % 10 >= 1) break; v = null; } if (!v) v = { a: 264, b: 292, s: 556 };
      const S = v.s, ds = sample([-100, 100, -10, 10, -110, 110, 20, -20], 3), ws = ds.map(d => [subFor(S + d), S + d]), ans = subFor(S);
      return mk(`다음 중 ${J(ex(v), '과', '와')} 계산 결과가 같은 것은 어느 것일까요?`, ans, ws.map(w => w[0]), `${ex(v)} = ${S}이고, ${ans} = ${Y(S)}. 나머지는 ${ws.map(w => `${w[0]} = ${w[1]}`).join(', ')}${C.hasBat(ws[2][1]) ? '이에요' : '예요'}.`); },
    25: () => { const x = CTX[R(0, CTX.length - 1)], [B, A] = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2).sort((p, q) => p - q), off = h => (h === 1 ? 1 : pick([-1, 1])) * R(2, 9), big = A * 100 + off(A), small = B * 100 + off(B), flip = Math.random() < 0.5, na = flip ? small : big, nb = flip ? big : small, est = (A - B) * 100;
      return mk(`${x.t}\n${x.a}: ${na}${x.u}\n${x.b}: ${nb}${x.u}\n${x.q} ${J(x.a, '과', '와')} ${x.b} 수의 차는 몇 ${x.u}인지 가장 가깝게 어림한 값은 어느 것일까요?`, `약 ${est}${x.u}`, [est + 50, est - 50, est + 100, est - 100, est + 150].filter(w => w > 0).map(w => `약 ${w}${x.u}`), `${J(big, '을', '를')} ${ro(A * 100)}, ${J(small, '을', '를')} ${ro(B * 100)} 어림하면 ${J(x.a, '과', '와')} ${x.b} 수의 차는 약 ${A * 100} − ${B * 100} = ${est}(${x.u})${ro2(x.u).slice(x.u.length)} 어림할 수 있어요.`); },
    26: () => { const nm = sample(NAMES, 4), one = right => { const B = R(1, 7), A = R(B + 1, 9), a = A * 100 + pick([-1, 1]) * R(2, 15), b = B * 100 + (B === 1 ? 1 : pick([-1, 1])) * R(2, 15), est = (A - B) * 100, said = right ? est : est === 100 ? 200 : est + pick([-100, 100]); return { a, b, A, B, est, said }; };
      const ps = [one(true), one(false), one(false), one(false)], ord = shuffle([0, 1, 2, 3]), g = ps[0];
      return mk(`${ord.map(i => `${nm[i]}: 「${ps[i].a} − ${J(ps[i].b, '을', '를')} 몇백으로 어림하여 계산하면 약 ${ps[i].said}일 것 같아.」`).join('\n')}\n바르게 어림한 사람은 누구일까요?`, nm[0], nm.slice(1), `${J(g.a, '을', '를')} ${ro(g.A * 100)}, ${J(g.b, '을', '를')} ${ro(g.B * 100)} 어림하면 약 ${g.A * 100} − ${g.B * 100} = ${Y(g.est)}. 그래서 바르게 어림한 사람은 ${Y(nm[0])}.`); },
    27: () => { const B = R(2, 6), A = R(B + 3, 9), sg = pick([-1, 1]), da = sg * R(5, 30), db = -sg * R(5, 30), a = A * 100 + da, b = B * 100 + db, A2 = A + (da > 0 ? 1 : -1), B2 = B + (db > 0 ? 1 : -1), nm = sample(NAMES, 4);
      const st = (p, q) => `${J(b, '은', '는')} ${q * 100}에, ${J(a, '은', '는')} ${p * 100}에 가까우니까 ${a} − ${b}의 값은 약 ${J((p - q) * 100, '이야', '야')}.`, all = [st(A, B), st(A2, B), st(A, B2), st(A2, B2)], ord = shuffle([0, 1, 2, 3]);
      const lo = Math.min(B, B2), hi = Math.max(A, A2), line = []; for (let h = lo; h <= hi; h++) { line.push(String(h * 100)); if (b > h * 100 && b < h * 100 + 100) line.push(`(${b})`); if (a > h * 100 && a < h * 100 + 100) line.push(`(${a})`); }
      return mk(`${a} − ${J(b, '을', '를')} 어림하여 구하려고 해요.\n수직선: ${line.join(' ─ ')}\n${ord.map(i => `${nm[i]}: ${all[i]}`).join('\n')}\n바르게 말한 사람은 누구일까요?`, nm[0], nm.slice(1), `${J(b, '을', '를')} 어림하면 ${B * 100}이고, ${J(a, '을', '를')} 어림하면 ${A * 100}이므로 ${a} − ${J(b, '을', '를')} 어림하면 ${A * 100} − ${B * 100} = ${(A - B) * 100}쯤 될 거예요.`); },
    28: () => { let v = null; for (let i = 0; i < 400 && !v; i++) { const c = pick([[0, 1, 0], [1, 0, 0]]), g = genAdd(...c), [x2, x1, x0] = g.x, [y2, y1, y0] = g.y, brs = (x0 < y0 ? 1 : 0) + (x1 - (x0 < y0 ? 1 : 0) < y1 ? 1 : 0); if (g.a - g.b >= 100 && brs === 1) v = g; } if (!v) v = { a: 691, b: 245, s: 936 };
      const s = v.s, d = v.a - v.b;
      return mk(`${v.a}     ${v.b}\n두 수의 합과 차를 차례로 쓴 것은 어느 것일까요?`, pairF(s, d), [...shuffle([[s - 100, d], [s, d - 11], [s - 100, d - 11], [s, d + 100], [s + 100, d + 8]]), [s, d + 10], [s + 10, d]].filter(w => w[0] > 0 && w[1] > 0).map(w => pairF(...w)), `합: ${v.a} + ${v.b} = ${s}, 차: ${v.a} − ${v.b} = ${d}`); },
    29: () => { const v = plain(), { s, r } = v;
      return mk(`${v.a}     ${v.b}\n두 수의 합과 차를 바르게 짝 지은 것은 어느 것일까요?`, pairF(s, r), [...shuffle([[s - 10, r], [s, r + 10], [s - 4, r - 10], [s + 10, r + 4], [s, r - 10]]), [s + 10, r], [s + 100, r]].filter(w => w[1] > 0).map(w => pairF(...w)), `합: ${v.a} + ${v.b} = ${s}, 차: ${v.a} − ${v.b} = ${r}`); },
    30: () => { const v = plain(), { s, r } = v, [p, q] = shuffle([v.a, v.b]);
      return mk(`${p}     ${q}\n두 수의 합과 차를 바르게 구한 것은 어느 것일까요?`, hapF(s, r), [...shuffle([[r, s], [s - 100, r], [s, r + 100], [s - 10, r + 10], [s + 10, r - 10], [s, r - 100]]), [s + 100, r], [s, r + 10]].filter(w => w[1] > 0).map(w => hapF(...w)), `합: ${v.a} + ${v.b} = ${s}, 차: ${v.a} − ${v.b} = ${r}`); }
  };
  function ro2(w) { return `${w}${C.hasBat(w) && (w.charCodeAt(w.length - 1) - 0xAC00) % 28 !== 8 ? '으로' : '로'}`; }   // 명으로 / 개로 / 마리로
  const A0 = '받아올림이 없는 (세 자리 수)+(세 자리 수)', A1 = '받아올림이 한 번 있는 (세 자리 수)+(세 자리 수)', A2 = '받아올림이 두 번 있는 (세 자리 수)+(세 자리 수)', A3 = '받아올림이 세 번 있는 (세 자리 수)+(세 자리 수)', EA = '세 자리 수의 덧셈 상황에서의 어림셈하기';
  const S0 = '받아내림이 없는 (세 자리 수) - (세 자리 수)', S1 = '받아내림이 한 번 있는 (세 자리 수) - (세 자리 수)', S2 = '받아내림이 두 번 있는 (세 자리 수) - (세 자리 수)', ES = '세 자리 수의 뺄셈 상황에서의 어림셈하기', AS = '세 자리 수의 덧셈과 뺄셈';
  const META = { 1: [A0, 87], 2: [A0, 90], 3: [A0, 88], 4: [A1, 84], 5: [A1, 84], 6: [A1, 85], 7: [A2, 88], 8: [A2, 90], 9: [A2, 85], 10: [A3, 83],
    11: [A3, 67], 12: [A3, 69], 13: [A3, 80], 14: [EA, 86], 15: [EA, 82], 16: [EA, 85], 17: [S0, 91], 18: [S0, 91], 19: [S0, 77], 20: [S1, 88],
    21: [S2, 90], 22: [S2, 70], 23: [S2, 81], 24: [S2, 81], 25: [ES, 79], 26: [ES, 78], 27: [ES, 74], 28: [AS, 84], 29: [AS, 86], 30: [AS, 92] };
  return C.unit({ unit: '덧셈과 뺄셈', key: '3-1-0', max: MAX, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_1_1;
