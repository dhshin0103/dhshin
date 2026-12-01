// 스쿨 go 문제 생성기 — 초2 1학기 6단원 「곱셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-1] 06. 곱셈」 문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본 학습지가 28문제라서 유형도 1~28이에요. 모든 수는 0~100 안에서만 나와요.
const GEN_2_1_6 = (C => {
  const { R, pick, shuffle, sample, COUNT, J, Y, NAMES, rep, mk } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const add = (a, n) => Array(n).fill(a).join(' + ');   // 4 + 4 + 4
  const pow = (a, n) => Array(n).fill(a).join(' × ');   // 4 × 4 × 4 (틀린 식)
  const ok100 = v => v > 0 && v <= 100;
  const PAIRS = range(2, 9).flatMap(a => range(2, 9).map(b => [a, b]));
  // 곱이 P가 아니면서 P에 가까운 (a, b) 쌍 3개
  const offPairs = (P, n = 3) => sample(shuffle(PAIRS.filter(([a, b]) => a * b !== P)).sort((x, y) => Math.abs(x[0] * x[1] - P) - Math.abs(y[0] * y[1] - P)).slice(0, 8), n);
  const BALL = [{ n: '구슬', e: '⚪' }, { n: '공', e: '🟡' }, { n: '단추', e: '🔵' }, { n: '쿠키', e: '🍪' }, { n: '사탕', e: '🍬' }, { n: '테니스공', e: '🎾' }, { n: '귤', e: '🍊' }, { n: '별', e: '⭐' }];
  const rev = P => { const r = (P % 10) * 10 + Math.floor(P / 10); return P % 10 && r !== P ? r : P + 10; };   // 56 → 65 (자리 바꿈)

  // 3·4: ○의 ○배 / 19·20: ○ × ○ 중에서 곱이 P인 것
  const whichMakes = times => () => { const [a, b] = pick(PAIRS), P = a * b, ws = offPairs(P), f = ([x, y]) => times ? `${x} × ${y}` : `${x}의 ${y}배`;
    return mk(times ? `두 수의 곱이 ${J(P, '이', '가')} 되는 것은 어느 것일까요?` : `다음 중 ${J(P, '이', '가')} 되는 것은 어느 것일까요?`, f([a, b]), ws.map(f),
      times ? `${a} × ${b} = ${Y(P)}. ${ws.map(([x, y]) => `${x} × ${y} = ${x * y}`).join(', ')}${J(ws[2][0] * ws[2][1], '이라서', '라서')} ${J(P, '이', '가')} 아니에요.` : `${a}의 ${b}배는 ${add(a, b)} = ${Y(P)}.`); };
  // 8·9: 말을 곱셈식으로
  const toEq = say => () => { const [a, b] = sample(range(3, 9), 2), P = a * b, r = rev(P);
    return mk(`「${say(a, b, P)}」\n위의 말을 곱셈식으로 바르게 나타낸 것은 어느 것일까요?`, `${a} × ${b} = ${P}`, shuffle([`${a} × ${b} = ${r}`, `${b} × ${a} = ${r}`, `${a} × ${b - 1} = ${P}`, `${b} × ${b - 1} = ${P}`, `${a} × ${b} = ${a + b}`]), `${say(a, b, P).replace(/(같습니다|입니다)\.$/, '')}`.trim().replace(/[은는과와]$/, '') + ` → ${a} × ${b} = ${P}`); };
  // 13·14: 덧셈식을 곱셈식으로
  const addToMul = () => { const a = R(5, 9), n = R(4, 8), ms = shuffle(range(2, 9).filter(m => m !== n)).sort((x, y) => Math.abs(x - n) - Math.abs(y - n)).slice(0, 4);
    return mk(`${add(a, n)}\n위의 덧셈식을 곱셈식으로 바르게 나타낸 것은 어느 것일까요?`, `${a} × ${n} = ${a * n}`, shuffle(ms).map(m => `${a} × ${m} = ${a * m}`), `${J(a, '을', '를')} ${n}번 더한 것은 ${a} × ${n}${n === 2 || n === 4 || n === 5 || n === 9 ? '로' : '으로'} 나타낼 수 있어요. ${a} × ${n} = ${a * n}`); };
  // 15·16: ○의 ○배를 식으로
  const timesExpr = mulAns => () => { const [a, b] = sample(range(3, 7), 2), asMul = mulAns || Math.random() < 0.5, alt = Array.from({ length: b }, (_, i) => i % 2 ? b : a).join(' + ');
    const ws = asMul ? [add(a, b - 1), add(b, a + 1), alt, pow(a, b), `${a} + ${b}`] : [add(a, b - 1), add(a, b + 1), alt, pow(a, b), `${a} × ${b - 1}`, `${a} + ${b}`];
    return mk(`${a}의 ${b}배를 바르게 나타낸 식은 어느 것일까요?`, asMul ? `${a} × ${b}` : add(a, b), shuffle(ws), `${a}의 ${b}배 → ${a} × ${b} = ${add(a, b)} = ${a * b}`); };
  // 17·18: 묶는 방법에 따라 여러 가지 곱셈식
  const ARR = { 12: [[3, 4]], 16: [[2, 8], [4, 4]], 18: [[3, 6], [2, 9]], 24: [[4, 6], [3, 8]], 36: [[4, 9], [6, 6]] };
  const manyEq = falseEq => () => { const N = +pick(Object.keys(ARR)), [r, c] = pick(ARR[N]), t = pick(BALL), good = sample(PAIRS.filter(([x, y]) => x * y === N), 3), [x, y] = offPairs(N, 1)[0];
    const bad = falseEq ? `${x} × ${y} = ${N}` : `${x} × ${y} = ${x * y}`;
    return mk(`${Array(r).fill(rep(t.e, c)).join('\n')}\n그림을 보고 만들 수 ${falseEq ? '있는 곱셈식이 아닌 것은' : '없는 곱셈식은'} 어느 것일까요?`, bad, good.map(([p, q]) => `${p} × ${q} = ${N}`),
      `${J(t.n, '은', '는')} 모두 ${N}개예요. ${x} × ${y} = ${x * y}${J(x * y, '이라서', '라서')} ${N}개를 나타내는 곱셈식이 아니에요.`); };
  // 22·23: 두 가지 곱을 더하는 실생활 문제
  const twoProducts = (q, A, wa, a, B, wb, b) => { const ans = wa * a + wb * b;
    return mk(q, `${ans}개`, uniq([wb * a + wa * b, ...shuffle([a + b, wa * a, wb * b, ans + 1, ans - 1, ans + 2, ans - 2, ans + wa, ans - wb])]).filter(ok100).map(v => `${v}개`), null); };

  const T = {
    1: () => { const s = R(2, 6), n = R(3, 5), ans = s * n;
      return mk(`수직선에서 0부터 ${s}씩 ${COUNT[n]} 번 뛰면 어떤 수가 나올까요?`, ans, shuffle([s * (n - 1), s * (n + 1), ans + 2, ans - 2, s + n, ans + 1]).filter(ok100), `${s}씩 ${COUNT[n]} 번 뛰어 세면 ${add(s, n)} = ${Y(ans)}.`); },
    2: () => { const s = R(2, 9), hide = pick([[2, 4], [1, 3], [2, 3], [1, 4]]), seq = range(1, 5).map(i => s * i), ok = hide.map(i => seq[i]), f = a => a.join(', ');
      return mk(`${seq.map((v, i) => hide.includes(i) ? '□' : v).join(' - ')}\n규칙을 찾아 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`, f(ok), shuffle([[ok[0], ok[1] + s], [ok[0], ok[1] + 1], [ok[0], ok[1] - 1], [ok[0] + 1, ok[1] + 1], [ok[0] - 1, ok[1] - 1], [ok[0], ok[1] + 10]]).map(f), `${s}씩 뛰어 센 것이에요. ${seq.join(' - ')}`); },
    3: whichMakes(false), 4: whichMakes(false),
    5: () => { const N = +pick(['12', '16', '18', '24', '36']), good = sample(PAIRS.filter(([x, y]) => x * y === N), 3), [x, y] = offPairs(N, 1)[0], f = ([p, q]) => `${p}의 ${q}배`;
      return mk(`다음 중 ${J(N, '이', '가')} 되지 않는 것은 어느 것일까요?`, f([x, y]), good.map(f), `${x}의 ${y}배는 ${add(x, y)} = ${Y(x * y)}. ${good.map(f).join(', ')}는 모두 ${Y(N)}.`); },
    6: () => { const a = R(2, 3), t = pick([{ e: '🌹' }, { e: '🌷' }, { e: '🍎' }, { e: '⭐' }, { e: '🐟' }, { e: '🍓' }]), L = ['㉠', '㉡', '㉢', '㉣'], k = R(0, 3);
      const off = shuffle([[1, -1, 2], [-1, 1, -2], [1, 1, -1], [-1, -1, 1], [2, 1, -1]])[0], ws = [0, 1, 2, 3].filter(j => j !== k).map((j, i) => { let m = j + 3 + off[i]; if (m < 1 || m === j + 3) m = j + 4; return `${L[j]} ${a} × ${m}`; });
      return mk(`${range(1, 6).map(i => `${Array(i).fill(rep(t.e, a)).join(' ')} → ${i <= 2 ? `${a} × ${i}` : L[i - 3]}`).join('\n')}\n㉠, ㉡, ㉢, ㉣에 곱하기를 바르게 쓴 것은 어느 것일까요?`, `${L[k]} ${a} × ${k + 3}`, ws, `${a}개씩 묶음의 수를 세어요. ${L.map((l, j) => `${l} ${a} × ${j + 3}`).join(', ')}`); },
    7: () => { const r = R(3, 5), c = pick(range(4, 7).filter(v => v !== r)), N = r * c, t = pick(BALL), good = sample([add(r, c), add(c, r), `${r} × ${c}`, `${c} × ${r}`], 3);
      const [bad, val] = pick([[`${r} × ${c + 1}`, r * (c + 1)], [`${c} × ${r + 1}`, c * (r + 1)], [`${r} × ${c - 1}`, r * (c - 1)], [add(c, r + 1), c * (r + 1)], [add(r, c - 1), r * (c - 1)]]);
      return mk(`${Array(r).fill(rep(t.e, c)).join('\n')}\n${t.n}의 개수를 구하는 식으로 잘못된 것은 어느 것일까요?`, bad, good, `${J(t.n, '은', '는')} ${c}개씩 ${r}줄이므로 ${add(c, r)} = ${c} × ${r} = ${N}(개)예요. ${bad} = ${val}${J(val, '이라서', '라서')} 잘못된 식이에요.`); },
    8: toEq((a, b, P) => `${a} 곱하기 ${J(b, '은', '는')} ${J(P, '과', '와')} 같습니다.`),
    9: toEq((a, b, P) => `${a}의 ${b}배는 ${P}입니다.`),
    10: () => { const [a, b] = sample(range(2, 9), 2), P = a * b, L = ['㉠', '㉡', '㉢'];
      const TR = [[`${J(a, '을', '를')} ${b}번 더한 수`, `${add(a, b)} = ${a} × ${b}`], [`${J(a, '과', '와')} ${J(b, '을', '를')} 곱한 수`, `${a} × ${b}`], [`${a}의 ${b}배인 수`, `${a} × ${b}`], [`${a}씩 ${b}묶음인 수`, `${a} × ${b}`]];
      const FA = [[`${J(a, '과', '와')} ${J(b, '을', '를')} 더한 수`, `${a} + ${b}`], [`${a}보다 ${b}만큼 더 큰 수`, `${a} + ${b}`], [`${a}에 ${J(b, '을', '를')} 더한 수`, `${a} + ${b}`]];
      const nt = R(1, 3), st = shuffle([...sample(TR, nt).map(x => [...x, true]), ...sample(FA, 3 - nt).map(x => [...x, false])]), sub = m => L.filter((_, i) => m[i]).join(', ');
      const ok = sub(st.map(x => x[2])), all = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]].map(sub).filter(s => s !== ok);
      return mk(`${st.map((x, i) => `${L[i]} ${x[0]}`).join('\n')}\n곱셈식 ${a} × ${b} = ${P}${[1, 7, 8].includes(P % 10) || [2, 4, 5, 9].includes(P % 10) ? '로' : '으로'} 나타낼 수 있는 것을 모두 고른 것은 어느 것일까요?`, ok, shuffle(all), `${st.map((x, i) => `${L[i]} → ${x[1]}`).join(', ')}. 그래서 ${a} × ${b} = ${P}${[1, 2, 4, 5, 7, 8, 9].includes(P % 10) ? '로' : '으로'} 나타낼 수 있는 것은 ${Y(ok)}.`); },
    11: () => { const as = sample(range(2, 9), 4), ns = as.map(() => R(3, 6)), bad = 0, m = ns[0] + pick([1, -1]), f = (a, n, k) => `${add(a, n)} → ${a} × ${k}`;
      return mk('덧셈식을 곱셈식으로 나타낸 것 중에서 잘못된 것은 어느 것일까요?', f(as[bad], ns[bad], m), [1, 2, 3].map(i => f(as[i], ns[i], ns[i])), `${J(as[0], '을', '를')} ${ns[0]}번 더했으므로 ${add(as[0], ns[0])} = ${as[0]} × ${ns[0]}${Y('')}`.replace(/예요$/, '이에요.')); },
    12: () => { const a = R(3, 9), n = pick(range(4, 6).filter(v => v !== a)), useBae = Math.random() < 0.5;
      return mk(`${add(a, n)}\n위의 덧셈과 관계있는 것은 어느 것일까요?`, useBae ? `${a}의 ${n}배` : `${a} × ${n}`, shuffle([`${a} + ${n}`, pow(a, n), add(a, n - 1), useBae ? `${a}의 ${n - 1}배` : `${a} × ${n - 1}`, useBae ? `${a}의 ${n + 1}배` : `${a} × ${n + 1}`]), `${J(a, '을', '를')} ${n}번 더한 것은 ${a}의 ${n}배이고, ${a} × ${n}${J(n, '과', '와')} 같아요.`); },
    13: addToMul, 14: addToMul, 15: timesExpr(true), 16: timesExpr(false),
    17: manyEq(true), 18: manyEq(false), 19: whichMakes(true), 20: whichMakes(true),
    21: () => { const n = R(2, 8), k = pick(range(2, 6).filter(v => v !== n)), P = n * k, t = pick(BALL);
      return mk(`${rep(t.e, n)}\n위 그림에 있는 ${t.n} 수의 ${k}배를 구하는 식을 바르게 쓰고 계산한 것은 어느 것일까요?`, `${n} × ${k} = ${P}`, shuffle([`${n} × ${k} = ${P - n}`, `${n} × ${k} = ${n + k}`, `${n} × ${k - 1} = ${n * (k - 1)}`, `${n - 1} × ${k} = ${(n - 1) * k}`, `${n + 1} × ${k} = ${(n + 1) * k}`, `${n} × ${k} = ${P + n}`]), `${J(t.n, '은', '는')} ${n}개예요. ${n}의 ${k}배는 ${add(n, k)} = ${Y(P)}. 곱셈식으로 쓰면 ${n} × ${k} = ${P}`); },
    22: () => { const [[A, wa], [B, wb], place] = pick([[['세발자전거', 3], ['네발자전거', 4], '공원'], [['두발자전거', 2], ['세발자전거', 3], '놀이터'], [['오토바이', 2], ['자동차', 4], '주차장'], [['두발자전거', 2], ['네발자전거', 4], '공원']]), [a, b] = sample(range(3, 9), 2);
      const p = twoProducts(`${place}에 ${A} ${a}대, ${B} ${b}대가 있어요. ${place}에 있는 ${J(A, '과', '와')} ${B}의 바퀴 수는 모두 몇 개일까요?`, A, wa, a, B, wb, b);
      p.e = `${A}의 바퀴 수는 ${wa} × ${a} = ${wa * a}(개), ${B}의 바퀴 수는 ${wb} × ${b} = ${wb * b}(개)예요. ${wa * a} + ${wb * b} = ${wa * a + wb * b}(개)`; return p; },
    23: () => { const A = pick(['닭', '오리', '타조', '거위']), B = pick(['돼지', '소', '양', '염소']), [a, b] = sample(range(3, 9), 2), nm = pick(NAMES);
      const p = twoProducts(`${nm}네 농장에는 ${J(A, '이', '가')} ${a}마리, ${J(B, '이', '가')} ${b}마리 있어요. ${J(A, '과', '와')} ${B}의 다리 수는 모두 몇 개일까요?`, A, 2, a, B, 4, b);
      p.e = `${J(A, '은', '는')} 다리가 2개씩이므로 2 × ${a} = ${2 * a}(개), ${J(B, '은', '는')} 다리가 4개씩이므로 4 × ${b} = ${4 * b}(개)예요. ${2 * a} + ${4 * b} = ${2 * a + 4 * b}(개)`; return p; },
    24: () => { const [a, b] = sample(range(2, 9), 2), P = a * b, th = pick(['사탕', '구슬', '귤', '쿠키']);
      const TR = [`공책 ${a}권의 ${b}배인 수`, `${a}씩 ${b}번 뛴 수`, `${J(a, '을', '를')} ${b}번 더한 수`, `한 봉지에 ${a}개씩 든 ${th} ${b}봉지의 ${th} 수`, `한 줄에 ${a}명씩 ${b}줄로 선 어린이 수`, ...(a === 3 ? [`세발자전거 ${b}대의 바퀴 수`] : []), ...(a === 4 ? [`자동차 ${b}대의 바퀴 수`] : []), ...(a === 2 ? [`두발자전거 ${b}대의 바퀴 수`] : [])];
      const bad = pick([`사과 ${a}개에 ${b}개를 더한 수`, `${th} ${a}개와 ${b}개를 합한 수`, `연필 ${a}자루보다 ${b}자루 더 많은 수`]);
      return mk(`곱셈식 ${a} × ${b} = ${P}${[1, 2, 4, 5, 7, 8, 9].includes(P % 10) ? '로' : '으로'} 나타낼 수 없는 것은 어느 것일까요?`, bad, sample(TR, 3), `「${bad}」는 ${a} + ${b} = ${a + b}${J(a + b, '이라서', '라서')} 덧셈식으로 나타내야 해요.`); },
    25: () => { const a = R(3, 9), n = R(3, 5), m = pick([n, n + 1, n - 1, n + 2]), L = a * n, Rt = a * m, s = L > Rt ? '>' : L < Rt ? '<' : '=';
      const say = { '>': '왼쪽이 더 커요', '<': '오른쪽이 더 커요', '=': '두 값이 같아요' }, ok = `${s}, ${say[s]}`, others = ['>', '<', '='].filter(v => v !== s).map(v => `${v}, ${say[v]}`), mix = s === '=' ? pick(['=, 왼쪽이 더 커요', '=, 오른쪽이 더 커요']) : `${s}, ${say[s === '>' ? '<' : '>']}`;
      return mk(`${add(a, n)} ○ ${a} × ${m}\n계산 결과를 비교하여 ○ 안에 알맞은 기호와 그 뜻을 바르게 짝 지은 것은 어느 것일까요?`, ok, [...others, mix], `${add(a, n)} = ${a} × ${n} = ${L}이고 ${a} × ${m} = ${Y(Rt)}. ${L} ${s} ${Rt}`); },
    26: () => { let ps; do { ps = sample(PAIRS.filter(([x, y]) => x >= 3 && y >= 3), 4); } while (new Set(ps.map(([x, y]) => x * y)).size < 4);
      const big = ps.slice().sort((p, q) => q[0] * q[1] - p[0] * p[1])[0], f = ([x, y]) => `${x} × ${y}`;
      return mk('다음 중 계산 결과가 가장 큰 것은 어느 것일까요?', f(big), ps.filter(p => p !== big).map(f), `${ps.map(p => `${f(p)} = ${p[0] * p[1]}`).join(', ')}이므로 가장 큰 것은 ${Y(f(big)).replace(/(이에요|예요)$/, '')}${Y(big[1])}`.replace(new RegExp(`${big[1]}(이에요|예요)$`), m => m) + '.'); },
    27: () => { let ps; do { ps = sample(PAIRS.filter(([x, y]) => x >= 3 && y >= 3), 4); } while (new Set(ps.map(([x, y]) => x * y)).size < 4);
      const F = sample([(x, y) => `${x} 곱하기 ${y}`, (x, y) => `${x}의 ${y}배`, (x, y) => `${x}개씩 ${y}줄`, (x, y) => `${x} × ${y}`, (x, y) => `${x}씩 ${y}번 뛰어 센 수`], 4), st = ps.map(([x, y], i) => F[i](x, y)), vals = ps.map(([x, y]) => x * y), k = vals.indexOf(Math.min(...vals));
      return mk('다음 중에서 값이 가장 작은 것은 어느 것일까요?', st[k], st.filter((_, i) => i !== k), `${st.map((s, i) => `${s} → ${vals[i]}`).join(', ')}. 가장 작은 값은 ${Y(vals[k])}.`); },
    28: () => { const a = R(3, 9), b = R(4, 9), c = R(2, 9), d = pick(range(2, 9).filter(v => v !== c)), X = a * b, P = c * d, ans = X - d;
      return mk(`· ${J('㉠', '은', '는')} ${a}의 ${b}배입니다.\n· ${c}의 ㉡배는 ${P}입니다.\n㉠과 ㉡의 차는 얼마일까요?`, ans, uniq([X, ...shuffle([X + d, X - c, ans + 2, ans - 2, ans + 8, ans - 8, ans + 1])]).filter(ok100), `${J('㉠', '은', '는')} ${a} × ${b} = ${Y(X)}. ${c} × ${d} = ${P}이므로 ${J('㉡', '은', '는')} ${Y(d)}. 따라서 ㉠과 ㉡의 차는 ${X} − ${d} = ${Y(ans)}.`); }
  };
  const N1 = '여러 가지 방법으로 세어 보기', N2 = '몇씩 몇 묶음과 몇의 몇 배 관계 알아보기', N3 = '곱하기 알아보기', N4 = '곱셈식 알아보기', N5 = '덧셈식을 곱셈식으로, 곱셈식을 덧셈식으로 나타내기', N6 = '여러 가지 곱셈식으로 나타내기', N7 = '곱셈하기', N8 = '곱셈의 실생활 문제 해결하기', N9 = '곱의 크기 비교하기';
  const META = { 1: [N1, 80], 2: [N1, 87], 3: [N2, 82], 4: [N2, 82], 5: [N2, 75], 6: [N3, 79], 7: [N3, 78], 8: [N4, 86], 9: [N4, 91], 10: [N4, 79],
    11: [N5, 89], 12: [N5, 78], 13: [N5, 90], 14: [N5, 88], 15: [N5, 85], 16: [N5, 85], 17: [N6, 81], 18: [N6, 84], 19: [N7, 82], 20: [N7, 84],
    21: [N7, 87], 22: [N8, 71], 23: [N8, 75], 24: [N8, 73], 25: [N9, 88], 26: [N9, 75], 27: [N9, 68], 28: ['모르는 수가 있는 곱셈식', 70] };
  return C.unit({ unit: '곱셈', key: '2-1-5', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_1_6;
