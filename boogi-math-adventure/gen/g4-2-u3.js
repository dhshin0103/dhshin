// 스쿨 go 문제 생성기 — 초4 2학기 3단원 「소수의 덧셈과 뺄셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-2] 03. 소수의 덧셈과 뺄셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 소수 계산은 모두 정수(0.1·0.01·0.001이 몇 개인지)로 한 다음 글자로 바꿔요. 실수 계산(0.1 + 0.2)은 쓰지 않아요.
const GEN_4_2_3 = (C => {
  const { R, pick, shuffle, sample, SINO, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const uniq = arr => [...new Set(arr)];
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const P10 = [1, 10, 100, 1000];
  // fx(605, 2) → 6.05 (끝자리 0을 남겨요), st(1070, 2) → 10.7 (끝자리 0을 지워요), dec(237, -1) → 2370
  const fx = (n, p) => { if (!p) return String(n); const s = String(n).padStart(p + 1, '0'); return `${s.slice(0, -p)}.${s.slice(-p)}`; };
  const st = (n, p) => { while (p > 0 && n % 10 === 0) { n /= 10; p--; } return fx(n, p); };
  const dec = (m, p) => p <= 0 ? String(m * P10[-p]) : st(m, p);
  const nz = (lo, hi) => { let v; do { v = R(lo, hi); } while (v % 10 === 0); return v; };   // 끝자리가 0이 아닌 수
  const sinoN = n => { if (n === 0) return '영'; const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10;
    return (h ? (h > 1 ? SINO[h] : '') + '백' : '') + (t ? (t > 1 ? SINO[t] : '') + '십' : '') + (o ? SINO[o] : ''); };   // 42 → 사십이
  const rel = (x, y) => x > y ? '>' : x < y ? '<' : '=';
  const cmp = (A, B, r) => ({ ans: `${A} ${r} ${B}`, wr: [...['>', '=', '<'].filter(o => o !== r).map(o => `${A} ${o} ${B}`), `${B} ${r} ${A}`] });
  const two = (a, b) => `(1) ${a}, (2) ${b}`;
  // 계산 2개를 묶은 문제: 한쪽 또는 양쪽이 틀린 짝을 오답으로 만들어요
  const pairQ = (q, ok1, ok2, w1, w2, e) => { const W1 = uniq(w1).filter(v => v !== ok1), W2 = uniq(w2).filter(v => v !== ok2), a = W1[0], b = W2[0], a2 = W1[1] || a, b2 = W2[1] || b;
    return mk(q, two(ok1, ok2), shuffle([two(a, ok2), two(ok1, b), two(a, b), two(a2, ok2), two(ok1, b2), two(a2, b2)]), e); };
  const pos = (vals, p) => vals.filter(v => v > 0).map(v => st(v, p));
  const POS = ['십의', '일의', '소수 첫째', '소수 둘째', '소수 셋째'];
  const five = () => { for (let i = 0; i < 200; i++) { const d = sample(range(0, 9), 5); if (d[0] && d[4]) return d; } return [1, 2, 3, 0, 7]; };   // 서로 다른 숫자 5개 (□□.□□□)
  const num5 = d => `${d[0]}${d[1]}.${d[2]}${d[3]}${d[4]}`;
  const CNT = ['', '한', '두', '세'];
  const fr = k => `[1/${P10[k]}]`;
  const shiftNum = (k, down) => { const m = nz(11, 999), p = down ? R(0, 3 - k) : R(Math.max(1, k - 1), 3); return { m, p }; };
  const COL = [{ n: '파란색', e: '🟦' }, { n: '초록색', e: '🟩' }, { n: '노란색', e: '🟨' }, { n: '주황색', e: '🟧' }, { n: '보라색', e: '🟪' }];
  const noCarry2 = () => { const ta = R(1, 4), tb = R(1, 4), oa = R(1, 7), ob = R(1, 8 - oa); return [ta * 10 + oa, tb * 10 + ob]; };   // 받아올림 없는 0.□□ 두 수
  const carry2 = hi => { for (let i = 0; i < 500; i++) { const x = nz(101, 999), y = nz(101, hi); if (x % 10 + y % 10 >= 11) return [x, y]; } return [277, 508]; };
  const borrow2 = () => { const xt = R(2, 9), yt = R(1, xt - 1), xo = R(1, 8), yo = R(xo + 1, 9); return { x: xt * 10 + xo, y: yt * 10 + yo, rev: (xt - yt) * 10 + (yo - xo) }; };

  const T = {
    1: () => { const w = R(2, 9), d2 = R(1, 9), d1 = Math.random() < 0.4 ? 0 : pick(range(1, 9).filter(v => v !== d2)), n = `${w}.${d1}${d2}`, ok = `${SINO[w]} 점 ${SINO[d1]}${SINO[d2]}`;
      return mk(`${J(n, '을', '를')} 바르게 읽은 것은 어느 것일까요?`, ok, [`${SINO[w]} 점 ${sinoN(d1 * 10 + d2)}`, `${SINO[w]}십 점 ${SINO[d1]}${SINO[d2]}`, `${SINO[w]}십 점 ${sinoN(d1 * 10 + d2)}`, `${SINO[w]} 점 ${SINO[d2]}${SINO[d1]}`],
        `소수점 오른쪽은 숫자를 하나씩 차례로 읽어요. ${J(n, '은', '는')} ${J(ok, '이라고', '라고')} 읽어요.`); },
    2: () => { const a = R(1, 9), b = nz(11, 99), fj = v => `[${v}/100]${C.hasBat(v) ? '은' : '는'}`;
      return mk(`(1) [${a}/100]    (2) [${b}/100]\n두 분수를 소수로 바르게 나타낸 것은 어느 것일까요?`, two(fx(a, 2), fx(b, 2)), [two(fx(a, 1), fx(b, 1)), two(fx(a, 1), fx(b, 2)), two(fx(a, 2), fx(b, 1)), two(fx(a, 3), fx(b, 2)), two(fx(a, 2), fx(b, 3))],
        `[1/100] = 0.01이에요. ${fj(a)} 0.01이 ${a}개이므로 ${fx(a, 2)}이고, ${fj(b)} 0.01이 ${b}개이므로 ${Y(fx(b, 2))}.`); },
    3: () => { const [a, b, c] = sample(range(1, 9), 3);
      return mk(`${a}.${b}${c}의 각 자리 숫자가 나타내는 수를 알아보고 있어요.\n일의 자리 숫자 ${a} → □\n소수 첫째 자리 숫자 ${b} → ■\n소수 둘째 자리 숫자 ${c} → ◇\n□, ■, ◇에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${a}, 0.${b}, 0.0${c}`,
        [`0.${a}, 0.${b}, 0.0${c}`, `0.${a}, 0.0${b}, 0.00${c}`, `${a}, ${b}, 0.0${c}`, `${a}, 0.${b}, 0.00${c}`, `${a}, ${b}, ${c}`],
        `${J(a, '은', '는')} 일의 자리 숫자이고 ${J(a, '을', '를')} 나타내요. ${J(b, '은', '는')} 소수 첫째 자리 숫자이고 ${J('0.' + b, '을', '를')}, ${J(c, '은', '는')} 소수 둘째 자리 숫자이고 ${J('0.0' + c, '을', '를')} 나타내요.`); },
    4: () => { const k = R(1, 9), p = pick([1, 2]), other = v => pick(range(0, 9).filter(x => x !== k && x !== v)), nzo = () => pick(range(1, 9).filter(x => x !== k));
      const make = (at, tens) => { const d = [other(-1), other(-1), nzo()]; if (at < 3) d[at] = k; return `${tens || ''}${tens || at === 0 ? d[0] : pick([d[0], d[0], nzo()])}.${d[1]}${d[2]}`.replace(/^(\d)\./, (m, x) => at === 0 ? `${k}.` : m); };
      const q = [0, 1, 2].filter(v => v !== p), name = POS[p + 1];
      return mk(`다음 중 ${name} 자리 숫자가 ${k}인 수는 어느 것일까요?`, make(p, Math.random() < 0.4 ? nzo() : 0), [make(q[0], 0), make(q[1], Math.random() < 0.4 ? nzo() : 0), `${k}${other(-1)}.${other(-1)}${nzo()}`, make(q[1], nzo()), make(q[0], 0)],
        `${name} 자리 숫자는 소수점 오른쪽 ${p === 1 ? '첫째' : '둘째'} 숫자예요. 보기의 수에서 ${name} 자리 숫자가 ${k}인 수를 찾아요.`); },
    5: () => { const two2 = () => { const [a, b] = sample(range(1, 9), 2); return a * 10 + b; }, ws = shuffle([0, R(1, 9), two2(), two2()]);
      const ns = ws.map(w => ({ w, d: sample(range(1, 9), 3) })), s = ({ w, d }) => `${w}.${d.join('')}`, rd = (w, d) => `${sinoN(w)} 점 ${d.map(v => SINO[v]).join('')}`;
      const bad = ({ w, d }, kind) => kind === 0 ? `${sinoN(w)} 점 ${sinoN(d[0] * 100 + d[1] * 10 + d[2])}` : kind === 1 ? rd(w, [d[0], d[2], d[1]]) : w >= 10 ? `${SINO[Math.floor(w / 10)]}${SINO[w % 10]} 점 ${d.map(v => SINO[v]).join('')}` : rd(w, [d[1], d[0], d[2]]);
      const kinds = shuffle([0, 1, 2]), ok = rd(ns[0].w, ns[0].d);
      return mk('소수를 바르게 읽은 것은 어느 것일까요?', `${s(ns[0])} → ${ok}`, [1, 2, 3].map(i => `${s(ns[i])} → ${bad(ns[i], kinds[i - 1])}`),
        `소수점 왼쪽은 수를 읽는 방법으로 읽고, 소수점 오른쪽은 숫자를 하나씩 차례로 읽어요. ${J(s(ns[0]), '은', '는')} ${J(ok, '이라고', '라고')} 읽어요.`); },
    6: () => { const d = five(), ix = sample([0, 1, 2, 3, 4], 3), txt = a => a.map(i => POS[i]).join(', '), sw = (i, j) => { const a = ix.slice(); [a[i], a[j]] = [a[j], a[i]]; return a; };
      const wr = [sw(0, 1), sw(1, 2), sw(0, 2)]; if (ix.every(i => i < 4)) wr.push(ix.map(i => i + 1)); if (ix.every(i => i > 0)) wr.push(ix.map(i => i - 1));
      return mk(`${num5(d)}에서 ${J(d[ix[0]], '은', '는')} □ 자리, ${J(d[ix[1]], '은', '는')} □ 자리, ${J(d[ix[2]], '은', '는')} □ 자리에 있어요.\n□ 안에 알맞은 말을 차례로 쓴 것은 어느 것일까요?`, txt(ix), shuffle(wr).map(txt),
        `${num5(d)}에서 ${ix.map(i => `${J(d[i], '은', '는')} ${POS[i]} 자리`).join(', ')}에 있어요.`); },
    7: () => { const d = five(), bad = R(0, 4), o = pick([0, 1, 2, 3, 4].filter(i => i !== bad)), line = (i, v) => `${POS[i]} 자리 → ${v}`;
      return mk(`${num5(d)}의 각 자리 숫자를 잘못 나타낸 것은 어느 것일까요?`, line(bad, d[o]), sample([0, 1, 2, 3, 4].filter(i => i !== bad), 3).map(i => line(i, d[i])),
        `${num5(d)}의 ${POS[bad]} 자리 숫자는 ${Y(d[bad])}.`); },
    8: () => { const [a, b, c] = sample(range(1, 9), 3), ok = pick([`${a}.${b}0`, `0.${b}0`, `${a}.${b}${c}0`, `${a}${c}.${b}0`, `0.${b}${c}0`]);
      return mk('생략할 수 있는 0이 있는 소수는 어느 것일까요?', ok, sample([`0.0${b}`, `0.${b}${c}`, `${a}.0${c}`, `${a}0.0${c}`, `${a}0.${b}`, `${c}.${a}0${b}`], 3),
        `소수에서 오른쪽 끝자리의 0은 생략할 수 있어요. ${ok} = ${Y(ok.slice(0, -1))}.`); },
    9: () => { const [a, b, c] = sample(range(1, 9), 3), [x, y] = pick([[`${a}.${b}${c}0`, `${a}.${b}${c}`], [`${a}.${b}0`, `${a}.${b}`], [`0.${b}${c}0`, `0.${b}${c}`], [`${a}${c}.${b}0`, `${a}${c}.${b}`]]), fl = Math.random() < 0.3;
      return mk('크기가 같은 수끼리 짝 지은 것은 어느 것일까요?', fl ? `${y}, ${x}` : `${x}, ${y}`, sample([`${a}.0${b}, ${a}.${b}`, `${a}.00${c}, ${a}.0${c}`, `0.${b}0, 0.0${b}`, `${a}.${b}0${c}, ${a}.${b}${c}`, `${a}0.${b}, ${a}.${b}`, `${c}.${a}, ${c}.0${a}`], 3),
        `소수는 오른쪽 끝자리에 있는 0을 생략할 수 있으므로 ${J(x, '과', '와')} ${J(y, '은', '는')} 크기가 같은 수예요.`); },
    10: () => { const [a, b] = sample(range(11, 99).filter(v => v % 10), 2), A = fx(a, 2), B = fx(b, 2), r = rel(a, b), k = cmp(A, B, r);
      return mk(`전체 크기가 1인 모눈종이를 똑같이 100칸으로 나누어 색칠했어요.\n${a}칸을 색칠하면 ${A}, ${b}칸을 색칠하면 ${Y(B)}.\n${A} ○ ${B}\n두 수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `모눈종이에 색칠한 칸이 많을수록 더 큰 수예요. ${a} ${r} ${b}이므로 ${Y(k.ans)}.`); },
    11: () => { const w = R(0, 9), p = pick([0, 1, 2, 2, 2]), x = [R(0, 9), R(0, 9), R(1, 9)], y = x.slice();
      y[p] = pick(range(p === 2 ? 1 : 0, 9).filter(v => v !== x[p])); if (p < 1) y[1] = R(0, 9); if (p < 2) y[2] = R(1, 9);
      const A = `${w}.${x.join('')}`, B = `${w}.${y.join('')}`, r = rel(x[p], y[p]), k = cmp(A, B, r);
      return mk(`${A} ○ ${B}\n두 수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `높은 자리부터 차례로 비교해요. ${['일의 자리 수', '소수 첫째 자리 수까지', '소수 둘째 자리 수까지'][p]}가 같으므로 ${POS[p + 2]} 자리 수를 비교하면 ${x[p]} ${r} ${y[p]}이에요. 그래서 ${Y(k.ans)}.`.replace(/(\d)이에요\. 그래서/, (m, v) => `${Y(v)}. 그래서`)); },
    12: () => { const down = Math.random() < 0.5, k = pick([1, 1, 2, 2, 3]), { m, p } = shiftNum(k, down), n = dec(m, p), res = dec(m, down ? p + k : p - k);
      const op = down ? fr(k) : `${P10[k]}배`, opt = (right, c) => `${right ? '오른쪽' : '왼쪽'}으로 ${CNT[c]} 자리씩`, oc = [1, 2, 3].filter(v => v !== k);
      return mk(`${n}의 ${op}${down ? '을' : '를'} 구하려고 해요.\n소수점을 기준으로 수가 어느 쪽으로 몇 자리씩 이동할까요?`, opt(down, k), [opt(!down, k), ...shuffle([opt(down, oc[0]), opt(down, oc[1]), opt(!down, oc[0]), opt(!down, oc[1])])],
        `소수의 ${op}${down ? '을' : '를'} 구하면 소수점을 기준으로 수가 ${opt(down, k)} 이동해요. ${n}의 ${op}${down ? '은' : '는'} ${Y(res)}.`); },
    13: () => { const k = pick([1, 2, 2, 3]), { m, p } = shiftNum(k, true), n = dec(m, p), t = p + k;
      return mk(`${n}의 ${fr(k)}은 □예요.\n□ 안에 알맞은 수는 어느 것일까요?`, dec(m, t), [-1, 0, 1, 2, 3].filter(v => v !== t).sort((a, b) => Math.abs(a - t) - Math.abs(b - t)).map(v => dec(m, v)),
        `${n}의 ${fr(k)}은 소수점을 기준으로 수가 오른쪽으로 ${CNT[k]} 자리 이동하므로 ${Y(dec(m, t))}.`); },
    14: () => { const ks = [0, 1, 2].map(() => R(1, 3)), L = ['㉠', '㉡', '㉢'], sum = a => a.reduce((s, k) => s + P10[k], 0);
      const lines = ks.map((k, i) => { const { m, p } = shiftNum(k, false); return `${L[i]} ${J(dec(m, p - k), '은', '는')} ${dec(m, p)}의 □배예요.`; });
      const wr = []; ks.forEach((k, i) => [1, 2, 3].filter(v => v !== k).forEach(v => { const a = ks.slice(); a[i] = v; wr.push(sum(a)); }));
      return mk(`${lines.join('\n')}\n□ 안에 알맞은 수를 모두 더하면 얼마일까요?`, sum(ks), shuffle(uniq(wr)),
        `□ 안에 알맞은 수는 ${ks.map((k, i) => `${L[i]} ${P10[k]}`).join(', ')}이에요. 모두 더하면 ${ks.map(k => P10[k]).join(' + ')} = ${Y(sum(ks))}.`); },
    15: () => { const c = nz(101, 999), K = R(1, 9), M = 10 * nz(11, 99), t = K * 1000 + M, ok1 = fx(c, 2), ok2 = st(t, 3), w3 = st(K * 1000 + M / 10, 3);
      return mk(`(1) ${c} cm = □ m\n(2) ${K} km ${M} m = □ km\n□ 안에 알맞은 수를 바르게 쓴 것은 어느 것일까요?`, two(ok1, ok2), shuffle([two(ok1, w3), two(fx(c, 1), ok2), two(c, t), two(fx(c, 1), w3), two(ok1, st(t, 2)), two(fx(c, 3), ok2)]),
        `100 cm = 1 m이므로 ${c} cm = ${ok1} m예요. 1000 m = 1 km이므로 ${K} km ${M} m = ${t} m = ${ok2} km예요.`); },
    16: () => { const a = R(2, 7), b = R(2, 9 - a), [c1, c2] = sample(COL, 2), eq = (x, y) => `0.${x} + 0.${y} = ${st(x + y, 1)}`;
      return mk(`전체 크기가 1인 띠를 똑같이 10칸으로 나누고, ${c1.n}을 칠한 다음 이어서 ${c2.n}을 칠했어요.\n0 ${rp(c1.e, a)}${rp(c2.e, b)}${rp('⬜', 10 - a - b)} 1\n그림에 알맞게 세운 덧셈식은 어느 것일까요?`, eq(a, b),
        shuffle([[a, b - 1], [a - 1, b], [a + 1, b - 1], [a - 1, b + 1], [a, b + 1], [a + 1, b]].filter(([x, y]) => x + y <= 9)).map(([x, y]) => eq(x, y)),
        `한 칸은 0.1이에요. ${c1.n} ${a}칸은 0.${a}, ${c2.n} ${b}칸은 0.${b}이므로 ${Y(eq(a, b))}.`); },
    17: () => { const a = R(1, 8), b = R(1, 9 - a), c = R(2, 9), d = R(Math.max(1, 10 - c), 9), s1 = a + b, s2 = c + d, ok1 = st(s1, 1), ok2 = st(s2, 1);
      return pairQ(`(1) 0.${a} + 0.${b}    (2) 0.${c} + 0.${d}\n소수의 덧셈 결과를 차례로 쓴 것은 어느 것일까요?`, ok1, ok2, shuffle(pos([s1 + 1, s1 - 1], 1)), shuffle([s2 === 10 ? '0.1' : `0.${s2 - 10}`, `0.${s2}`]),
        `(1) 0.${a} + 0.${b} = ${Y(ok1)}. (2) 0.${c} + 0.${d}${C.hasBat(d) ? '은' : '는'} 0.1이 ${s2}개이므로 ${Y(ok2)}.`); },
    18: () => { const [a, b] = noCarry2(), s = a + b, A = fx(a, 2), B = fx(b, 2), eq = (y, z) => `${A} + ${fx(y, 2)} = ${fx(z, 2)}`;
      return mk(`수직선에서 0부터 오른쪽으로 ${A}만큼 간 다음, 이어서 ${B}만큼 더 갔어요.\n0 ─(${A})→ ● ─(${B})→ ●\n알맞은 덧셈식은 어느 것일까요?`, eq(b, s),
        shuffle([[b, s + 1], [b, s - 1], [b, s + 10], [b, s - 10], [b + 1, s + 1]].filter(([y, z]) => z % 10 && y % 10 && z < 100)).map(([y, z]) => eq(y, z)),
        `0에서 ${A}만큼 간 다음 ${B}만큼 더 가면 ${fx(s, 2)}에 도착해요. ${Y(eq(b, s))}.`); },
    19: () => { const [a, b] = noCarry2(), s = a + b, A = fx(a, 2), B = fx(b, 2), S = fx(s, 2), f = (x, y, z) => `(1) ${x}, ${y} (2) ${z}`;
      return mk(`(1) ${J(A, '은', '는')} 0.01이 □개이고, ${J(B, '은', '는')} 0.01이 □개예요.\n(2) ${A} + ${B} = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(a, b, S),
        shuffle([f(fx(a, 1), fx(b, 1), S), f(fx(a, 1), b, S), f(a, b, fx(s, 1)), f(a * 10, b * 10, fx(s, 1)), f(a, fx(b, 1), S)]),
        `${J(A, '은', '는')} 0.01이 ${a}개, ${J(B, '은', '는')} 0.01이 ${b}개예요. ${A} + ${J(B, '은', '는')} 0.01이 ${a} + ${b} = ${s}(개)이므로 ${Y(S)}.`); },
    20: () => { const [a, b] = carry2(999), [c, d] = carry2(1999), s1 = a + b, s2 = c + d, f = v => fx(v, 2);
      return pairQ(`(1) ${f(a)} + ${f(b)}    (2) ${f(c)} + ${f(d)}\n소수의 덧셈을 바르게 계산한 것은 어느 것일까요?`, st(s1, 2), st(s2, 2), pos([s1 - 10, pick([s1 + 10, s1 - 1, s1 + 1])], 2), pos([s2 - 10, pick([s2 + 10, s2 - 1, s2 + 1])], 2),
        `소수점의 자리를 맞추어 더하고, 받아올림에 주의해요. (1) ${f(a)} + ${f(b)} = ${st(s1, 2)}, (2) ${f(c)} + ${f(d)} = ${Y(st(s2, 2))}.`); },
    21: () => { const x1 = nz(11, 99), y1 = nz(101, 899), y2 = nz(101, 899), x2 = nz(11, 99), s1 = x1 * 10 + y1, s2 = y2 + x2 * 10;
      return pairQ(`(1) ${fx(x1, 1)} + ${fx(y1, 2)}    (2) ${fx(y2, 2)} + ${fx(x2, 1)}\n소수의 덧셈을 바르게 계산한 것은 어느 것일까요?`, st(s1, 2), st(s2, 2), pos([x1 + y1, pick([s1 + 10, s1 - 10, s1 + 100])], 2), pos([y2 + x2, pick([s2 + 10, s2 - 10, s2 + 100])], 2),
        `소수점의 자리를 맞추어 더해요. (1) ${fx(x1, 1)} + ${fx(y1, 2)} = ${st(s1, 2)}, (2) ${fx(y2, 2)} + ${fx(x2, 1)} = ${Y(st(s2, 2))}.`); },
    22: () => { const g = () => { const a = R(3, 9), b = R(1, a - 1); return [a, b]; }, [a, b] = g(), [c, d] = g(), w = (x, y) => [st(x + y, 1), ...shuffle(pos([x - y + 1, x - y - 1], 1))];
      return pairQ(`(1) 0.${a} - 0.${b}    (2) 0.${c} - 0.${d}\n소수의 뺄셈 결과를 바르게 쓴 것은 어느 것일까요?`, fx(a - b, 1), fx(c - d, 1), w(a, b), w(c, d),
        `(1) 0.${a} - 0.${b} = 0.${a - b}, (2) 0.${c} - 0.${d} = ${Y('0.' + (c - d))}.`); },
    23: () => { const a = R(5, 9), b = R(2, a - 1), c = R(1, 9), ok1 = fx(a - b, 1), ok2 = fx(10 - c, 1);
      return pairQ(`전체 크기가 1인 띠를 똑같이 10칸으로 나누어 색칠했어요(🟨). 그중에서 덜어 낸 칸은 ❎로 나타냈어요.\n(1) ${rp('🟨', a - b)}${rp('❎', b)}${rp('⬜', 10 - a)}  0.${a} - 0.${b} = □\n(2) ${rp('🟨', 10 - c)}${rp('❎', c)}  1 - 0.${c} = □\n□ 안에 알맞은 수를 바르게 쓴 것은 어느 것일까요?`, ok1, ok2,
        [st(a + b, 1), ...pos([a - b + 1, a - b - 1], 1)], [`1.${c}`, ...shuffle(pos([10 - c + 1, 10 - c - 1], 1).filter(v => v !== '1'))],
        `❎를 하지 않은 색칠한 칸을 세어요. (1) 0.${a} - 0.${b} = ${ok1}, (2) 1 - 0.${c} = ${Y(ok2)}.`); },
    24: () => { const N = pick([1, 1, 2, 3]), b = R(1, 9), r1 = N * 10 - b, a = R(1, 9), c = R(0, a - 1), e = R(1, 8), d = R(e + 1, 9), x = a * 10 + e, y = c * 10 + d, r2 = x - y;
      return pairQ(`(1) ${N} - 0.${b}    (2) ${fx(x, 1)} - ${fx(y, 1)}\n소수의 뺄셈을 바르게 계산한 것은 어느 것일까요?`, fx(r1, 1), fx(r2, 1), [fx(N * 10 + b, 1), ...shuffle(pos([r1 + 1, r1 - 1], 1))], [fx(r2 + 10, 1), fx((a - c) * 10 + d - e, 1), fx(r2 + 1, 1)],
        `(1) ${N} - 0.${b} = ${N}.0 - 0.${b} = ${fx(r1, 1)}, (2) ${fx(x, 1)} - ${fx(y, 1)} = ${Y(fx(r2, 1))}.`); },
    25: () => { const g = () => { const xt = R(2, 9), yt = R(1, xt - 1), xo = R(2, 9), yo = R(1, xo - 1); return [xt * 10 + xo, yt * 10 + yo]; }, [a, b] = g(), [c, d] = g(), f = v => fx(v, 2), w = r => shuffle(pos([r + 1, r - 1, r + 10, r - 10], 2));
      return pairQ(`(1) ${f(a)} - ${f(b)}    (2) ${f(c)} - ${f(d)}\n소수의 뺄셈 결과를 차례로 쓴 것은 어느 것일까요?`, f(a - b), f(c - d), w(a - b), w(c - d),
        `(1) ${f(a)} - ${f(b)} = ${f(a - b)}, (2) ${f(c)} - ${f(d)} = ${Y(f(c - d))}.`); },
    26: () => { const p = borrow2(), q = borrow2(), f = v => fx(v, 2), r1 = p.x - p.y, r2 = q.x - q.y, w = (r, g) => [f(r + 10), f(g.rev), ...shuffle(pos([r + 1, r - 1], 2))];
      return pairQ(`(1) ${f(p.x)}, ${f(p.y)}    (2) ${f(q.y)}, ${f(q.x)}\n두 수의 차를 차례로 쓴 것은 어느 것일까요?`, f(r1), f(r2), shuffle(w(r1, p)), shuffle(w(r2, q)),
        `차는 큰 수에서 작은 수를 빼서 구해요. (1) ${f(p.x)} - ${f(p.y)} = ${f(r1)}, (2) ${f(q.x)} - ${f(q.y)} = ${Y(f(r2))}.`); },
    27: () => { const X = nz(11, 99), Yv = nz(11, 99), r1 = X * 10 - Yv, A = nz(201, 999), B = nz(1, Math.floor(A / 10) - 1), r2 = A - B * 10;
      return pairQ(`(1) ${fx(X, 1)} - ${fx(Yv, 2)}    (2) ${fx(A, 2)} - ${fx(B, 1)}\n소수의 뺄셈을 바르게 계산한 것은 어느 것일까요?`, st(r1, 2), st(r2, 2),
        shuffle(pos([X * 10 - Math.floor(Yv / 10) * 10 + Yv % 10, r1 + 10, r1 + 1], 2)), shuffle(pos([A - B, r2 + 10, r2 - 10, r2 + 100], 2)),
        `소수점의 자리를 맞추어 빼요. (1) ${fx(X * 10, 2)} - ${fx(Yv, 2)} = ${st(r1, 2)}, (2) ${fx(A, 2)} - ${fx(B * 10, 2)} = ${Y(st(r2, 2))}.`); },
    28: () => { const A = nz(301, 999), B = nz(11, Math.floor(A / 10) - 1), r = A - B * 10, a = fx(A, 2), b = fx(B, 1), Rs = st(r, 2), f = (x, y, z) => `(1) ${x}, ${y} (2) ${z}`;
      return mk(`(1) ${J(a, '은', '는')} 0.01이 □개이고, ${J(b, '은', '는')} 0.01이 □개예요.\n(2) ${a} - ${b} = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(A, B * 10, Rs),
        shuffle([f(A, B, Rs), f(fx(A, 1), B, Rs), f(fx(A, 1), B * 10, Rs), f(A, B, st(A - B, 2)), f(A, b, Rs)]),
        `${J(a, '은', '는')} 0.01이 ${A}개이고, ${J(b, '은', '는')} 0.01이 ${B * 10}개예요. 0.01이 ${A} - ${B * 10} = ${r}(개)이므로 ${a} - ${b} = ${Y(Rs)}.`); },
    29: () => { const g = hi => { for (let i = 0; i < 500; i++) { const a = nz(101, 999), b = nz(101, hi), c = nz(101, 999); if (a + b - c > 100) return [a, b, c]; } return [781, 289, 231]; }, f = v => fx(v, 2), s = v => st(v, 2);
      const [a, b, c] = g(999), [d, e, h] = g(1299), r1 = a + b - c, r2 = d + e - h, w = r => shuffle(pos([r + 10, r - 10, r + 1, r - 1, r + 100], 2));
      return pairQ(`(1) ${f(a)} + ${f(b)} - ${f(c)}\n(2) ${f(d)} + ${f(e)} - ${f(h)}\n계산 결과를 바르게 쓴 것은 어느 것일까요?`, s(r1), s(r2), w(r1), w(r2),
        `앞에서부터 차례로 계산해요. (1) ${s(a + b)} - ${f(c)} = ${s(r1)}, (2) ${s(d + e)} - ${f(h)} = ${Y(s(r2))}.`); },
    30: () => { let a, b, c; for (let i = 0; i < 500; i++) { a = nz(801, 1999); b = nz(101, 699); c = nz(101, 699); if (a - b - c > 20) break; } if (!(a - b - c > 20)) { a = 1192; b = 384; c = 279; }
      const m = a - b, r = m - c, f = v => fx(v, 2), s = v => st(v, 2), o = (x, y) => `${s(x)}, ${s(y)}`;
      return mk(`${f(a)} - ${f(b)} - ${f(c)} = □ - ${f(c)} = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, o(m, r), shuffle([o(m + 10, r + 10), o(m + 10, r), o(m, r + 10), o(m - 1, r - 1), o(m, r - 10), o(m + 1, r)]),
        `앞에서부터 차례로 계산해요. ${f(a)} - ${f(b)} - ${f(c)} = ${s(m)} - ${f(c)} = ${Y(s(r))}.`); }
  };
  const META = { 1: ['소수 두 자리 수 알아보기', 91], 2: ['소수 두 자리 수 알아보기', 80], 3: ['소수 두 자리 수의 각 자리 숫자가 나타내는 수', 86], 4: ['소수 두 자리 수의 각 자리 숫자가 나타내는 수', 87], 5: ['소수 세 자리 수 알아보기', 86],
    6: ['소수 세 자리 수의 각 자리 숫자가 나타내는 수', 88], 7: ['소수 세 자리 수의 각 자리 숫자가 나타내는 수', 91], 8: ['크기가 같은 소수', 90], 9: ['크기가 같은 소수', 92], 10: ['소수의 크기 비교하기', 96],
    11: ['소수의 크기 비교하기', 92], 12: ['소수 사이의 관계 알아보기', 63], 13: ['소수 사이의 관계 알아보기', 74], 14: ['■배인지, 1/■인지 구하기', 64], 15: ['단위 사이의 관계', 72],
    16: ['받아올림이 없는 소수 한 자리 수의 덧셈', 93], 17: ['받아올림이 있는 소수 한 자리 수의 덧셈', 92], 18: ['받아올림이 없는 소수 두 자리 수의 덧셈', 92], 19: ['받아올림이 없는 소수 두 자리 수의 덧셈', 87], 20: ['받아올림이 있는 소수 두 자리 수의 덧셈', 91],
    21: ['자릿수가 다른 소수의 덧셈', 88], 22: ['받아내림이 없는 소수 한 자리 수의 뺄셈', 94], 23: ['받아내림이 없는 소수 한 자리 수의 뺄셈', 92], 24: ['받아내림이 있는 소수 한 자리 수의 뺄셈', 93], 25: ['받아내림이 없는 소수 두 자리 수의 뺄셈', 93],
    26: ['받아내림이 있는 소수 두 자리 수의 뺄셈', 89], 27: ['자릿수가 다른 소수의 뺄셈', 84], 28: ['자릿수가 다른 소수의 뺄셈', 68], 29: ['세 소수의 덧셈과 뺄셈', 79], 30: ['세 소수의 덧셈과 뺄셈', 74] };
  return C.unit({ unit: '소수의 덧셈과 뺄셈', key: '4-2-2', max: 10000, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_2_3;
