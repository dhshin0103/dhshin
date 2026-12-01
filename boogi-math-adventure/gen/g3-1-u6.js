// 스쿨 go 문제 생성기 — 초3 1학기 6단원 「분수와 소수」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-1] 06. 분수와 소수」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 그림(도형·띠·원)은 칸의 크기가 같은 이모지 띠(🟦🟦⬜⬜)나 글로 바꿨어요. 분수는 [1/4]처럼 써요.
const GEN_3_1_6 = (C => {
  const { R, pick, shuffle, sample, SINO, J, Y, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 3으로 / 4로 / 8로
  const F = (n, d) => `[${n}/${d}]`;
  const FJ = (n, d, a, b) => `${F(n, d)}${C.hasBat(n) ? a : b}`;   // [2/3]는 (3분의 2는) — 분자로 조사를 정해요
  const rd = (n, d) => `${d}분의 ${n}`;
  const COL = ['🟦', '🟩', '🟨', '🟪', '🟧'], W = '⬜';
  const col = () => pick(COL);
  // 칸 d개 중 n개를 아무 자리에나 색칠한 띠
  const strip = (d, n, c) => { const on = new Set(sample(range(0, d - 1), n)); return range(0, d - 1).map(i => on.has(i) ? c : W).join(''); };
  const strips = (d, n, c, k) => { const s = new Set(); for (let i = 0; i < 300 && s.size < k; i++) s.add(strip(d, n, c)); return [...s]; };
  const lead = (d, n, c) => rp(c, n) + rp(W, d - n);   // 앞에서부터 색칠한 띠
  // 크기 비교: 식 4개 중 하나 고르기
  const rel = (x, y) => x > y ? '>' : x < y ? '<' : '=';
  const cmp = (A, B, r) => ({ ans: `${A} ${r} ${B}`, wr: [...['>', '=', '<'].filter(o => o !== r).map(o => `${A} ${o} ${B}`), `${B} ${r} ${A}`] });
  const end = (s, last) => `${s}${C.hasBat(last) ? '이에요' : '예요'}`;
  const dec = n => `${Math.floor(n / 10)}.${n % 10}`;
  const unitBar = (d, c) => [rp(c, 12 / d), ...Array(d - 1).fill(rp(W, 12 / d))].join('│');   // 길이 12칸 띠를 d로 나눠 하나만 색칠
  const unitPair = () => { const [p, q] = sample([2, 3, 4, 6], 2), c = col(); return { p, q, pic: `${F(1, p)}: ${unitBar(p, c)}\n${F(1, q)}: ${unitBar(q, c)}\n길이가 같은 두 띠를 각각 똑같이 나누어 한 부분씩 색칠했어요.` }; };
  const nonUnit = k => { const s = new Set(); for (let i = 0; i < 300 && s.size < k; i++) { const d = R(3, 15); s.add(F(R(2, d - 1), d)); } return [...s]; };

  // 전체를 똑같이 d로 나눈 것 중의 n이 아닌 띠 찾기 (5번: 말로, 11번: 분수로)
  const notPart = asFrac => () => { const d = R(3, 6), n = R(1, d - 1), c = col(), ok = strips(d, n, c, 3);
    const alt = shuffle([[d, n + 1], [d, n - 1], [d + 1, n], [d - 1, n]].filter(([D, M]) => M >= 1 && M < D && D >= 2)), [D, M] = alt[0];
    const what = asFrac ? FJ(n, d, '을', '를') + ' 나타내지 않는' : `「전체를 똑같이 ${ro(d)} 나눈 것 중의 ${n}」${C.hasBat(n) ? '이' : '가'} 아닌`;
    return mk(`칸의 크기가 모두 같은 띠에 색칠했어요.\n색칠한 부분이 ${what} 것은 어느 것일까요?`, strip(D, M, c), ok,
      `정답의 띠는 전체를 똑같이 ${ro(D)} 나눈 것 중의 ${J(M, '을', '를')} 색칠했어요.${asFrac ? ` 분수로 나타내면 ${end(F(M, D), M)}.` : ''}`); };
  const pickUnit = () => { const d = R(2, 15), u = F(1, d);
    return mk('다음 중 단위분수는 어느 것일까요?', u, nonUnit(4), `분자가 1인 분수를 단위분수라고 해요. 단위분수는 ${end(u, 1)}.`); };

  const T = {
    1: () => { const N = R(2, 4), c = col(), eq = L => Array(N).fill(rp(c, L)).join('│'); let ls; do { ls = range(1, N).map(() => R(1, 3)); } while (ls.every(v => v === ls[0]));
      return mk(`띠를 선(│)을 따라 ${N}조각으로 나누었어요.\n똑같이 ${ro(N)} 나누어지지 않은 것은 어느 것일까요?`, ls.map(L => rp(c, L)).join('│'), [eq(1), eq(2), eq(3)],
        `똑같이 나누면 조각의 크기와 모양이 모두 같아요. 정답의 띠는 조각의 크기가 ${ls.map(v => `${v}칸`).join(', ')}으로 서로 달라요.`); },
    2: () => { const [Tn, N] = pick([[6, 2], [6, 3], [8, 2], [8, 4], [12, 2], [12, 3], [12, 4], [12, 6], [10, 2], [10, 5]]), k = Tn / N, c = col();
      return mk(`${rp(c, Tn)}\n칸의 크기가 모두 같은 ${Tn}칸짜리 띠를 똑같이 ${ro(N)} 나누었어요. 나눈 것 중 하나는 어느 것일까요?`, rp(c, k), shuffle([k + 1, k - 1, k + 2, k - 2, k + 3].filter(v => v >= 1)).map(v => rp(c, v)),
        `${Tn}칸을 똑같이 ${ro(N)} 나누면 한 조각은 ${k}칸이에요.`); },
    3: () => { const sh = pick(['정사각형', '직사각형']), th = pick(['색종이', '손수건', '도화지', '식빵']);
      const good = sample(['왼쪽 위 꼭짓점과 오른쪽 아래 꼭짓점을 이은 선', '오른쪽 위 꼭짓점과 왼쪽 아래 꼭짓점을 이은 선', '위쪽 변의 한가운데와 아래쪽 변의 한가운데를 이은 선', '왼쪽 변의 한가운데와 오른쪽 변의 한가운데를 이은 선'], 3);
      const bad = pick(['왼쪽 위 꼭짓점과 아래쪽 변의 한가운데를 이은 선', '오른쪽 위 꼭짓점과 왼쪽 변의 한가운데를 이은 선', '왼쪽 아래 꼭짓점과 위쪽 변의 한가운데를 이은 선', '위쪽 변의 한가운데와 오른쪽 변의 한가운데를 이은 선', '오른쪽 아래 꼭짓점과 왼쪽 변의 한가운데를 이은 선']);
      return mk(`${sh} 모양의 ${J(th, '을', '를')} 곧은 선을 따라 잘라 둘로 나누려고 해요.\n똑같이 둘로 나누는 선이 아닌 것은 어느 것일까요?`, bad, good,
        `「${bad}」으로 나누면 두 조각을 겹쳐 보았을 때 완전히 포개어지지 않아요. 나머지 선으로 나눈 두 조각은 완전히 포개어져요.`); },
    4: () => { const f = pick([{ n: '와플', e: '🟨' }, { n: '초콜릿', e: '🟫' }, { n: '카스텔라', e: '🟧' }, { n: '시루떡', e: '⬜' }]), [Tn, N] = pick([[6, 2], [6, 3], [8, 2], [8, 4], [12, 2], [12, 3], [12, 4]]), k = Tn / N;
      return mk(`${rp(f.e, Tn)}\n${f.n} 한 판은 위와 같이 크기가 같은 ${Tn}칸으로 되어 있어요. 이 ${J(f.n, '을', '를')} ${N}명이 똑같이 나누어 먹을 때, 한 명이 먹게 될 ${J(f.n, '은', '는')} 어느 것일까요?`, rp(f.e, k), shuffle([k + 1, k - 1, k + 2, k - 2, k + 3].filter(v => v >= 1)).map(v => rp(f.e, v)),
        `${f.n} ${Tn}칸을 ${N}명이 똑같이 나누면 한 명이 ${k}칸씩 먹게 돼요.`); },
    5: notPart(false),
    6: () => { const d = R(5, 10), n = R(2, d - 1), sh = pick(['원', '직사각형', '띠', '정사각형']);
      return mk(`${J(sh, '을', '를')} 똑같이 ${d}칸으로 나누었어요. 전체를 똑같이 ${ro(d)} 나눈 것 중의 ${J(n, '을', '를')} 색칠하려고 해요. 몇 칸을 색칠해야 할까요?`, `${n}칸`, [d - n, n + 1, n - 1, d, n + 2, n - 2].filter(v => v >= 1).map(v => `${v}칸`),
        `전체를 똑같이 ${ro(d)} 나눈 것 중의 ${J(n, '은', '는')} ${n}칸을 색칠해야 해요.`); },
    7: () => { const fs = sample(range(3, 15), 4).map(d => [R(1, d - 1), d]), [n, d] = fs[0];
      return mk('다음 중 분수를 잘못 읽은 것은 어느 것일까요?', `${F(n, d)} → ${rd(d, n)}`, fs.slice(1).map(([a, b]) => `${F(a, b)} → ${rd(a, b)}`),
        `분수는 분모를 먼저 읽어요. ${FJ(n, d, '은', '는')} ${J(rd(n, d), '이라고', '라고')} 읽어요.`); },
    8: () => { const d = R(3, 12), n = R(1, d - 1), nm = sample(NAMES, 4), bad = R(0, 3), ya = v => J(v, '이야', '야');
      const st = (k, x, y) => [`분자는 ${ya(x)}.`, `분모는 ${ya(y)}.`, `${J(rd(x, y), '이라고', '라고')} 읽어.`, `전체를 똑같이 ${ro(y)} 나눈 것 중의 ${ya(x)}.`][k];
      const order = shuffle([0, 1, 2, 3]), lines = order.map((k, i) => `${nm[i]}: ${k === bad ? st(k, d, n) : st(k, n, d)}`), who = nm[order.indexOf(bad)];
      return mk(`${F(n, d)}에 대해 친구들이 이야기했어요.\n${lines.join('\n')}\n잘못 설명한 친구는 누구일까요?`, who, nm.filter(v => v !== who),
        `${F(n, d)}의 분모는 ${d}, 분자는 ${n}이고 ${J(rd(n, d), '이라고', '라고')} 읽어요. 잘못 설명한 친구는 ${Y(who)}.`); },
    9: () => { const d = R(3, 8), n = R(1, d - 1), c = col();
      return mk(`${strip(d, n, c)}\n칸의 크기가 모두 같은 띠예요. 색칠한 부분은 전체의 얼마일까요?`, F(n, d), [[d - n, d], [n, d + 1], [n + 1, d], [n, d - 1], [1, d], [d - n, d + 1]].filter(([a, b]) => a >= 1 && a < b).map(([a, b]) => F(a, b)),
        `색칠한 부분은 전체를 똑같이 ${ro(d)} 나눈 것 중의 ${n}이므로 ${end(F(n, d), n)}.`); },
    10: () => { let d, n; do { d = R(4, 10); n = R(1, d - 1); } while (n * 2 === d); const c = col(), f = (a, b, x, y) => `${F(a, b)}, ${rd(x, y)}`;
      return mk(`${strip(d, n, c)}\n칸의 크기가 모두 같은 띠예요. 색칠한 부분을 분수로 바르게 쓰고 읽은 것은 어느 것일까요?`, f(n, d, n, d), [f(n, d, d, n), f(d - n, d, d - n, d), f(d, n, d, n), f(n, d + 2, n, d + 2)],
        `전체를 똑같이 ${ro(d)} 나눈 것 중의 ${n}이므로 ${end(F(n, d), n)}. ${FJ(n, d, '은', '는')} ${J(rd(n, d), '이라고', '라고')} 읽어요.`); },
    11: notPart(true),
    12: () => { const d = R(3, 6), n = R(1, d - 1), c = col();
      return mk(`칸의 크기가 모두 같은 띠에 색칠했어요.\n색칠한 부분이 ${FJ(n, d, '을', '를')} 나타내는 것은 어느 것일까요?`, strip(d, n, c), shuffle([[d, n + 1], [d, n - 1], [d + 1, n], [d - 1, n], [d, d - n], [d + 1, n + 1]].filter(([D, M]) => M >= 1 && M < D && !(D === d && M === n))).map(([D, M]) => strip(D, M, c)),
        `${FJ(n, d, '은', '는')} 전체를 똑같이 ${ro(d)} 나눈 것 중의 ${Y(n)}. ${d}칸 중 ${n}칸을 색칠한 띠를 찾아요.`); },
    13: () => { const d = pick([5, 6, 7, 8]); let a; do { a = R(1, d - 1); } while (a * 2 === d); const b = d - a;
      const [x, y] = sample(['무궁화', '튤립', '장미', '해바라기', '백합', '국화'], 2), [c1, c2] = sample([{ n: '노란색', e: '🟨' }, { n: '파란색', e: '🟦' }, { n: '초록색', e: '🟩' }, { n: '보라색', e: '🟪' }, { n: '주황색', e: '🟧' }], 2);
      const f = (p, q, z = 0) => rp(c1.e, p) + rp(c2.e, q) + rp(W, z);
      return mk(`꽃밭의 ${F(a, d)}에는 ${J(x, '을', '를')} 심고, ${F(b, d)}에는 ${J(y, '을', '를')} 심었어요. ${J(x, '을', '를')} 심은 부분은 ${c1.n}(${c1.e}), ${J(y, '을', '를')} 심은 부분은 ${c2.n}(${c2.e})으로 색칠하려고 해요.\n바르게 색칠한 것은 어느 것일까요? (칸의 크기는 모두 같아요.)`, f(a, b), [f(b, a), f(a + 1, b - 1), f(a - 1, b + 1), f(a, b - 1, 1), f(a - 1, b, 1)],
        `전체를 똑같이 ${ro(d)} 나눈 것 중의 ${J(a, '을', '를')} ${c1.n}으로, ${J(b, '을', '를')} ${c2.n}으로 색칠해요. ${c1.n} ${a}칸, ${c2.n} ${b}칸이에요.`); },
    14: pickUnit,
    15: () => { const [d1, d2] = sample(range(2, 15), 2), u1 = F(1, d1), u2 = F(1, d2), [x, y, z] = nonUnit(3);
      return mk('다음 중 단위분수끼리만 짝 지은 것은 어느 것일까요?', `${u1}, ${u2}`, [`${u1}, ${x}`, `${y}, ${u2}`, `${x}, ${z}`, `${y}, ${z}`],
        `분자가 1인 분수를 단위분수라고 해요. ${u1}, ${u2}는 모두 분자가 1이에요.`); },
    16: () => { const d = R(5, 15), n = R(2, d - 1);
      return mk(`「${FJ(n, d, '은', '는')} ㉠이 ㉡개예요.」\n㉠과 ㉡에 알맞은 것을 차례로 쓴 것은 어느 것일까요?`, `${F(1, d)}, ${n}`, [`${F(1, n)}, ${d}`, `${n}, ${d}`, `${d}, ${n}`, `${F(1, d)}, ${F(1, n)}`],
        `${FJ(n, d, '은', '는')} ${F(1, d)}이 ${n}개예요.`); },
    17: () => { let fs, big; for (let i = 0; i < 500; i++) { fs = sample(range(3, 18), 4).map(d => [R(2, d - 1), d]); const ns = fs.map(f => f[0]), mx = Math.max(...ns); big = fs.find(f => f[0] === mx);
        if (new Set(ns).size === 4 && big[1] !== Math.max(...fs.map(f => f[1]))) break; }
      if (new Set(fs.map(f => f[0])).size < 4) { fs = [[2, 3], [5, 18], [7, 12], [4, 8]]; big = fs[2]; }
      const line = ([n, d]) => `${FJ(n, d, '은', '는')} ${F(1, d)}이 □개예요.`;
      return mk('□ 안에 들어갈 수가 가장 큰 것은 어느 것일까요?', line(big), fs.filter(f => f !== big).map(line),
        `□ 안에 들어갈 수는 분자와 같아요. 분자 ${fs.map(f => f[0]).join(', ')} 중에서 가장 큰 수는 ${big[0]}이므로 ${FJ(big[0], big[1], '이', '가')} 들어 있는 것이 정답이에요.`); },
    18: () => { const d = R(4, 8), [a, b] = sample(range(1, d - 1), 2), c = col(), r = rel(a, b), k = cmp(F(a, d), F(b, d), r);
      return mk(`${lead(d, a, c)}  ${F(a, d)}\n${lead(d, b, c)}  ${F(b, d)}\n칸의 크기가 모두 같은 두 띠에 색칠했어요. 두 분수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `색칠한 칸의 수를 비교하면 ${a} ${r} ${b}이므로 ${end(k.ans, b)}.`); },
    19: () => { const d = R(5, 12), [a, b] = sample(range(1, d - 1), 2), r = rel(a, b), k = cmp(F(a, d), F(b, d), r);
      return mk(`${F(a, d)} ○ ${F(b, d)}\n두 분수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `분모가 같은 분수는 분자가 클수록 더 커요. ${a} ${r} ${b}이므로 ${end(k.ans, b)}.`); },
    20: () => { const { p, q, pic } = unitPair(), big = p < q;
      return mk(`${pic}\n「색칠한 부분의 크기를 비교하면 ${F(1, p)}이 ${F(1, q)}보다 더 □. → ${F(1, p)} ○ ${F(1, q)}」\n□에 알맞은 말과 ○에 알맞은 기호를 바르게 짝 지은 것은 어느 것일까요?`, big ? '큽니다, >' : '작습니다, <', ['큽니다, >', '큽니다, <', '작습니다, >', '작습니다, <'],
        `색칠한 부분의 크기를 비교하면 ${F(1, p)}이 ${F(1, q)}보다 더 ${big ? '커요' : '작아요'}. → ${F(1, p)} ${big ? '>' : '<'} ${F(1, q)}`); },
    21: () => { const { pic } = unitPair(), up = Math.random() < 0.6, ans = up ? '㉠ 분모, ㉡ 작아요' : '㉠ 분모, ㉡ 커요';
      return mk(`${pic}\n「단위분수는 ㉠가 ${up ? '클수록' : '작을수록'} 더 ㉡.」\n그림을 보고 ㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?`, ans, ['㉠ 분모, ㉡ 작아요', '㉠ 분모, ㉡ 커요', '㉠ 분자, ㉡ 작아요', '㉠ 분자, ㉡ 커요'],
        `단위분수는 분자가 모두 1이에요. 분모가 클수록 더 작고, 분모가 작을수록 더 커요.`); },
    22: () => { const [k1, k2, k3, k4] = sample(range(2, 9), 4);
      const ok = pick([`${J('0.' + k1, '은', '는')} 0.1이 ${k1}개인 수예요.`, `0.1이 ${k1}개이면 ${Y('0.' + k1)}.`, '0.1은 1을 똑같이 10으로 나눈 것 중의 1이에요.']);
      const bad = sample([`${J('0.' + k2, '은', '는')} 1이 ${k2}개인 수예요.`, '0.1은 1이 10개인 수예요.', `0.1이 ${k3}개이면 ${Y('1.' + k3)}.`, `${J('0.' + k4, '은', '는')} 0.1이 0.${k4}개인 수예요.`, `0.1이 ${k2}개이면 ${Y(k2)}.`], 3);
      return mk('다음 중 옳은 것은 어느 것일까요?', ok, bad, `0.1은 1을 똑같이 10으로 나눈 것 중의 1이고, 0.1이 ■개이면 0.■예요. 옳은 것은 「${ok}」`); },
    23: () => { const two = () => { const [a, b] = sample(range(1, 9), 2); return a * 10 + b; }, ns = [R(2, 9), two(), two(), two()], wn = two(), a = Math.floor(wn / 10), b = wn % 10;
      const good = [`${J(dec(ns[0]), '은', '는')} 0.1이 ${ns[0]}개인 수예요.`, `${J(dec(ns[1]), '은', '는')} 0.1이 ${ns[1]}개인 수예요.`, `0.1이 ${ns[2]}개인 수는 ${Y(dec(ns[2]))}.`, `${J(dec(ns[3]), '은', '는')} 0.1이 ${ns[3]}개인 수예요.`];
      const bad = pick([`0.1이 ${wn}개인 수는 ${Y(a)}.`, `0.1이 ${wn}개인 수는 ${Y(`${b}.${a}`)}.`, `${J(dec(wn), '은', '는')} 0.1이 ${a + b}개인 수예요.`]);
      return mk('다음 중 설명이 잘못된 것은 어느 것일까요?', bad, sample([...new Set(good)], 3), `0.1이 ${wn}개인 수는 ${Y(dec(wn))}.`); },
    24: () => { const [a, b] = sample(range(1, 9), 2), x = `${a}.${b}`;
      const good = [x, `${J(a, '과', '와')} 0.${b}만큼인 수`, `${SINO[a]} 점 ${SINO[b]}`, `0.1이 ${a}${b}개인 수`];
      const bads = [[`${J(b, '과', '와')} 0.${a}만큼인 수`, `${b}.${a}`], [`0.1이 ${b}${a}개인 수`, `${b}.${a}`], [`${SINO[b]} 점 ${SINO[a]}`, `${b}.${a}`]];
      if (a >= 2 && b <= 8) bads.push([`${J(a - 1, '과', '와')} 0.${b + 1}만큼인 수`, `${a - 1}.${b + 1}`]);
      const [bad, bv] = pick(bads);
      return mk('나타내는 수가 다른 하나는 어느 것일까요?', bad, sample(good, 3), `「${bad}」${C.hasBat(bad) ? '은' : '는'} ${bv}이고, 나머지는 모두 ${J(x, '을', '를')} 나타내요.`); },
    25: () => { const ab = () => sample(range(1, 9), 2), k = R(1, 9), [a1, b1] = ab(), [a2, b2] = ab(), [a3, b3] = ab(), [a4, b4] = ab(), [a, b] = ab();
      const good = [`${k} mm = 0.${k} cm`, `${a1}${b1} mm = ${a1}.${b1} cm`, `${a2}.${b2} cm = ${a2}${b2} mm`, `${a3}.${b3} cm = ${a3} cm ${b3} mm`, `${a4} cm ${b4} mm = ${a4}.${b4} cm`];
      const [bad, fix] = pick([[`${a} cm ${b} mm = ${a}.${b} mm`, `${a} cm ${b} mm = ${a}.${b} cm = ${a}${b} mm`], [`${a}${b} mm = ${b}.${a} cm`, `${a}${b} mm = ${a}.${b} cm`], [`${a}.${b} cm = ${a + b} mm`, `${a}.${b} cm = ${a}${b} mm`], [`${a}.${b} cm = ${a} cm ${b}0 mm`, `${a}.${b} cm = ${a} cm ${b} mm`]]);
      return mk('길이를 잘못 나타낸 것은 어느 것일까요?', bad, sample(good, 3), `1 mm = 0.1 cm이고 1 cm = 10 mm예요. 바르게 나타내면 ${fix}예요.`); },
    26: () => { const [a, b] = sample(range(1, 9), 2), c = col(), A = `0.${a}`, B = `0.${b}`, r = rel(a, b), k = cmp(A, B, r);
      return mk(`${lead(10, a, c)}  ${A}\n${lead(10, b, c)}  ${B}\n전체를 똑같이 10칸으로 나눈 두 띠에 색칠했어요. 두 소수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `색칠한 칸이 ${J(A, '이', '가')} ${B}보다 더 ${a > b ? '많으므로' : '적으므로'} ${Y(k.ans)}.`); },
    27: () => { const i = R(1, 9), [a, b] = sample(range(1, 9), 2), A = `${i}.${a}`, B = `${i}.${b}`, r = rel(a, b), k = cmp(A, B, r);
      return mk(`${A} ○ ${B}\n두 소수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `소수점 왼쪽의 수가 같으면 소수점 오른쪽의 수가 클수록 더 커요. ${a} ${r} ${b}이므로 ${Y(k.ans)}.`); },
    28: () => { const [p, q] = sample(range(1, 9), 2), s = R(1, 9), t = Math.random() < 0.5 ? s : R(1, 9), x = p * 10 + s, y = q * 10 + t, A = dec(x), B = dec(y), r = rel(x, y), k = cmp(A, B, r);
      return mk(`${J(A, '은', '는')} 0.1이 ${x}개,\n${J(B, '은', '는')} 0.1이 ${y}개예요.\n두 소수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `0.1의 개수를 비교하면 ${x} ${r} ${y}이므로 ${Y(k.ans)}.`); },
    29: () => { const [p, q] = sample(range(1, 9), 2), [s, t] = sample(range(1, 9), 2), lo = Math.min(p, q), hi = Math.max(p, q), x = lo * 10 + Math.max(s, t), y = hi * 10 + Math.min(s, t), [m, n] = shuffle([x, y]), A = dec(m), B = dec(n), r = rel(m, n), k = cmp(A, B, r);
      return mk(`${A} ○ ${B}\n두 소수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `소수점 왼쪽의 수를 비교하면 ${Math.floor(m / 10)} ${r} ${Math.floor(n / 10)}이므로 ${Y(k.ans)}.`); },
    30: () => { const [n, d] = sample(range(1, 9), 2), fl = Math.random() < 0.6, A = fl ? F(n, 10) : `0.${d}`, B = fl ? `0.${d}` : F(n, 10), r = fl ? rel(n, d) : rel(d, n), k = cmp(A, B, r);
      return mk(`${A} ○ ${B}\n두 수의 크기를 바르게 비교한 것은 어느 것일까요?`, k.ans, k.wr,
        `${F(n, 10)} = 0.${n}이므로 ${fl ? `0.${n} ${r} 0.${d}` : `0.${d} ${r} 0.${n}`}, 곧 ${end(k.ans, fl ? d : n)}.`); }
  };
  const META = { 1: ['똑같이 나누어진 것 찾기', 84], 2: ['똑같이 나누어진 것 찾기', 80], 3: ['똑같이 나누기', 84], 4: ['똑같이 나누기', 92], 5: ['전체와 부분 이해하기', 89], 6: ['전체와 부분 이해하기', 85], 7: ['분수 알아보기', 93], 8: ['분수 알아보기', 89], 9: ['분수로 나타내기', 90], 10: ['분수로 나타내기', 88],
    11: ['분수만큼 색칠하기', 90], 12: ['분수만큼 색칠하기', 89], 13: ['분수 알고 실생활 문제 해결하기', 75], 14: ['단위분수 알아보기', 89], 15: ['단위분수 알아보기', 88], 16: ['★/◆는 1/◆이 몇 개인지 알아보기', 68], 17: ['★/◆는 1/◆이 몇 개인지 알아보기', 81], 18: ['분모가 같은 분수의 크기 비교', 89], 19: ['분모가 같은 분수의 크기 비교', 89], 20: ['단위분수의 크기 비교', 82],
    21: ['단위분수의 크기 비교', 80], 22: ['0.1이 몇 개인 수', 72], 23: ['0.1이 몇십몇 개인 수', 89], 24: ['0.1이 몇십몇 개인 수', 83], 25: ['소수를 이용해 길이의 단위 바꾸어 나타내기', 64], 26: ['소수점 왼쪽의 수가 같을 때 소수의 크기 비교하기', 91], 27: ['소수점 왼쪽의 수가 같을 때 소수의 크기 비교하기', 91], 28: ['소수점 왼쪽의 수가 다를 때 소수의 크기 비교하기', 92], 29: ['소수점 왼쪽의 수가 다를 때 소수의 크기 비교하기', 90], 30: ['분수와 소수의 크기 비교', 90] };
  return C.unit({ unit: '분수와 소수', key: '3-1-5', max: 100, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_1_6;
