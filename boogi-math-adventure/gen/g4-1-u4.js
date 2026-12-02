// 스쿨 go 문제 생성기 — 초4 1학기 4단원 「평면도형의 이동」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-1] 04. 평면도형의 이동」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 모두 그림 문제라서, 도형을 작은 모눈 배열(0: 빈칸, 1·2: 색칠한 칸)로 만들고 밀기·뒤집기·돌리기를 코드로 계산해요. 맨 아래 「그림으로 내는 유형」이 그 배열을 모눈 그림으로 그려 문제와 보기에 넣어요.
// 뒤집거나 돌렸을 때 서로 같은 모양이 생기지 않도록, 대칭이 없는 도형만 뽑아요.
const GEN_4_1_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, THINGS, rep, mk, near } = C;
  const LAB = '가나다라', SP = '　';   // SP: 한글 한 글자 너비의 빈칸 (줄을 맞추는 데 써요)

  // ---------- 모눈 도형 ----------
  const rot = g => g[0].map((_, r) => g.map(row => row[r]).reverse());   // 시계 방향으로 90°
  const rotN = (g, k) => { let a = g; for (let i = 0; i < ((k % 4) + 4) % 4; i++) a = rot(a); return a; };
  const fLR = g => g.map(r => r.slice().reverse()), fUD = g => g.slice().reverse();
  const key = g => g.map(r => r.join('')).join('/');
  const imgs = g => [0, 1, 2, 3].flatMap(k => [rotN(g, k), fLR(rotN(g, k))]);   // 돌리고 뒤집어 생기는 8가지 모양
  // 위치만 다른 도형은 같은 도형으로 봐요 (왼쪽 위로 바짝 붙인 모양으로 비교)
  const nkey = g => { const cs = []; g.forEach((r, y) => r.forEach((v, x) => { if (v) cs.push([y, x, v]); })); const my = Math.min(...cs.map(c => c[0])), mx = Math.min(...cs.map(c => c[1])); return cs.map(c => `${c[0] - my},${c[1] - mx},${c[2]}`).sort().join('|'); };
  const asym = g => new Set(imgs(g).map(nkey)).size === 8;
  const PAL1 = ['⬜', '🟦'], PAL2 = () => ['⬜', ...sample(['🟥', '🟨', '🟦', '🟩', '🟪', '🟧'], 2)];
  const draw = (g, pal) => g.map(r => r.map(v => pal[v]).join(''));
  const pairRow = (a, b, la, lb, pal) => { const A = draw(a, pal), B = draw(b, pal); return A.map((s, r) => `${r ? SP : la}${SP}${s}${SP}${SP}${r ? SP : lb}${SP}${B[r]}`).join('\n'); };
  const quad = (arr, pal) => `${pairRow(arr[0], arr[1], '가', '나', pal)}\n\n${pairRow(arr[2], arr[3], '다', '라', pal)}`;
  // n×n 모눈에 cnt칸짜리 이어진 도형을 그려요. two: 두 가지 색
  const randShape = (n, cnt, two) => { for (let t = 0; t < 500; t++) { const g = Array.from({ length: n }, () => Array(n).fill(0)), cells = [[R(0, n - 1), R(0, n - 1)]]; g[cells[0][0]][cells[0][1]] = 1;
      for (let s = 0; s < 200 && cells.length < cnt; s++) { const [r, c] = pick(cells), [dr, dc] = pick([[0, 1], [0, -1], [1, 0], [-1, 0]]), y = r + dr, x = c + dc; if (y < 0 || x < 0 || y >= n || x >= n || g[y][x]) continue; g[y][x] = 1; cells.push([y, x]); }
      if (cells.length < cnt) continue;
      if (two) { sample(cells, R(1, Math.min(2, cnt - 1))).forEach(([r, c]) => { g[r][c] = 2; }); }
      if (asym(g)) return g; }
    return two ? [[1, 2, 0], [1, 0, 0], [1, 1, 0]] : [[1, 1, 0], [1, 0, 0], [1, 0, 0]]; };
  // 정답 모양 ans와 겹치지 않는 오답 모양 3개. prefer: 먼저 넣을 헷갈리는 모양
  const wrongs = (g, ans, prefer) => { const seen = new Set([nkey(ans)]), out = []; [...prefer, ...shuffle(imgs(g))].forEach(x => { const k = nkey(x); if (!seen.has(k) && out.length < 3) { seen.add(k); out.push(x); } }); return out; };
  // 모눈 보기 문제: 가·나·다·라 가운데 정답 하나
  const gridQ = (head, tail, ans, ws, pal, ex) => { const arr = shuffle([ans, ...ws]), i = arr.findIndex(x => key(x) === key(ans));
    return mk(`${head}\n${quad(arr, pal)}\n${tail}`, LAB[i], LAB.split('').filter((_, k) => k !== i), ex(LAB[i])); };

  // ---------- 움직이는 방법 ----------
  const DIR = ['오른쪽', '왼쪽', '위쪽', '아래쪽'], OPP = { 오른쪽: '왼쪽', 왼쪽: '오른쪽', 위쪽: '아래쪽', 아래쪽: '위쪽' };
  const isLR = d => d === '오른쪽' || d === '왼쪽';
  const flip = (g, d) => isLR(d) ? fLR(g) : fUD(g);
  const swapTxt = d => isLR(d) ? '왼쪽과 오른쪽' : '위쪽과 아래쪽';
  const turnTxt = (cw, deg) => `${cw ? '시계 방향' : '시계 반대 방향'}으로 ${deg}°만큼`;
  const turnK = (cw, deg) => cw ? deg / 90 : (4 - deg / 90) % 4;   // 시계 방향 90°를 몇 번 돌린 것과 같은지
  const TOP = ['', '오른쪽', '아래쪽', '왼쪽'];
  const turnWhy = (cw, deg) => { const k = turnK(cw, deg), same = !cw && deg !== 180 ? ` (시계 방향으로 ${k * 90}°만큼 돌린 것과 같아요.)` : ''; return `${turnTxt(cw, deg)} 돌리면 도형의 위쪽 부분이 ${TOP[k]}으로 가요.${same}`; };
  // 돌린 방법 보기: 같은 결과가 되는 방법끼리 한 묶음(k = 시계 방향 90°의 횟수)에서 하나씩만 골라요
  const turnOpt = k => k === 0 ? pick([turnTxt(true, 360), turnTxt(false, 360)]) : pick([turnTxt(true, k * 90), turnTxt(false, (4 - k) * 90)]);

  // ---------- 점의 이동 ----------
  const VEC = { 오른쪽: [0, 1], 왼쪽: [0, -1], 위쪽: [-1, 0], 아래쪽: [1, 0] };
  const DOT = [['빨간색', '🔴'], ['파란색', '🔵'], ['노란색', '🟡'], ['초록색', '🟢']];
  const point = (dirs, unit, say) => () => { const H = 5, W = 7; let p, d, k, ok, cand;
    for (let t = 0; t < 400; t++) { p = [R(0, H - 1), R(0, W - 1)]; d = pick(dirs); k = R(1, 3);
      const at = (dd, kk) => [p[0] + VEC[dd][0] * kk, p[1] + VEC[dd][1] * kk], inb = q => q[0] >= 0 && q[0] < H && q[1] >= 0 && q[1] < W, perp = DIR.filter(x => x !== d && x !== OPP[d]);
      ok = at(d, k); if (!inb(ok)) continue;
      const first = shuffle([at(OPP[d], k), at(perp[0], k), at(perp[1], k), at(d, k + 1), ...(k > 1 ? [at(d, k - 1)] : [])].filter(inb));
      const seen = new Set([ok.join()]); cand = first.filter(q => !seen.has(q.join()) && seen.add(q.join())).slice(0, 3); if (cand.length === 3) break; }
    const col = shuffle(DOT), g = Array.from({ length: H }, () => Array(W).fill('⬜')); g[p[0]][p[1]] = '⚫'; g[ok[0]][ok[1]] = col[0][1]; cand.forEach((q, i) => { g[q[0]][q[1]] = col[i + 1][1]; });
    const amt = unit === '칸' ? `${k}칸` : `${k}cm`, legend = unit === '칸' ? '(⚫: 점 ㄱ)' : '(⚫: 점 ㄱ, 모눈 한 칸의 길이는 1cm예요.)', nm = pick(NAMES);
    const ask = say ? `${nm}: "점 ㄱ을 ${d}으로 ${amt} 이동했어."\n${J(nm, '이', '가')} 말한 방법으로 점 ㄱ을 이동했을 때, 이동한 위치에 있는 점은 어느 것일까요?` : `점 ㄱ을 ${d}으로 ${amt} 이동한 위치에 있는 점은 어느 것일까요?`;
    return mk(`${g.map(r => r.join('')).join('\n')}\n${legend}\n${ask}`, `${col[0][0]} ${col[0][1]}`, col.slice(1).map(c => `${c[0]} ${c[1]}`), `점 ㄱ에서 ${d}으로 ${unit === '칸' ? `${k}칸` : `${k}칸(${k}cm)`} 가면 ${col[0][0]} 점이 있어요.`); };

  // ---------- 밀기 설명 ----------
  const pushTalk = (alt) => () => { const [a, b] = pick([['왼쪽', '오른쪽'], ['위쪽', '아래쪽']]), [x, y] = shuffle([a, b]);
    const ok = alt ? pick([`${a}, ${b} 어느 방향으로 밀어도 처음 도형과 모양이 같아요.`, `${a}, ${b} 어느 방향으로 밀어도 도형의 모양과 크기는 변하지 않아요.`]) : pick([`${a}, ${b} 어느 방향으로 밀어도 처음 도형과 모양이 같아요.`, `${a}으로 밀어도, ${b}으로 밀어도 도형의 위치만 변해요.`]);
    const s = alt ? d => `${d}으로 민 도형은` : d => `${d}으로 밀면 도형의`;
    const w = alt ? [`${s(x)} 크기가 커져요.`, `${s(y)} 크기가 더 작아져요.`, `${s(x)} 아래와 위가 바뀐 모양이 돼요.`, `${s(y)} 오른쪽과 왼쪽이 바뀐 모양이 돼요.`, `${s(x)} 시계 방향으로 90°만큼 돌아간 모양이 돼요.`]
      : [`${s(x)} 크기가 커져요.`, `${s(y)} 크기가 작아져요.`, `${s(x)} 오른쪽과 왼쪽이 서로 바뀌어요.`, `${s(y)} 아래쪽과 위쪽이 서로 바뀌어요.`, `${s(x)} 변의 수가 달라져요.`];
    return mk(`도형을 ${a}과 ${b}으로 밀려고 해요. 다음 중 바르게 설명한 것은 어느 것일까요?`, ok, sample(w, 4), '도형을 어느 방향으로 밀어도 도형의 크기와 모양은 변하지 않고 위치만 변해요.'); };

  // ---------- 디지털 숫자 ----------
  const MIR = { 2: 5, 5: 2, 8: 8 }, HALF = { 1: 1, 2: 2, 5: 5, 8: 8, 6: 9, 9: 6 };   // 뒤집었을 때 / 180° 돌렸을 때 되는 숫자

  // ---------- 조각 ----------
  const TET = [[[1, 1], [1, 1]], [[1, 1, 1], [0, 1, 0]], [[0, 1, 1], [1, 1, 0]], [[1, 0], [1, 0], [1, 1]]];
  const box3 = g => Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (g[r] && g[r][c]) || 0));

  // ---------- 무늬 ----------
  const tile = () => pick(imgs([[1, 2], [0, 0]]));
  const hcat = (...gs) => gs[0].map((_, r) => gs.flatMap(g => g[r])), vcat = (...gs) => gs.flat();

  const T = {
    1: point(DIR, '칸', true),
    2: point(['위쪽', '아래쪽'], 'cm', false),
    3: point(['왼쪽', '오른쪽'], 'cm', false),
    4: () => { const d = pick(DIR), k = R(2, 9), s = pick(['도형', '사각형', '삼각형', '글자 모양의 도형']);
      return mk(`모눈종이 위의 ${J(s, '을', '를')} ${d}으로 ${k}cm 밀었어요. 이때 변하는 것은 어느 것일까요?`, '위치', sample(['모양', '크기', '색깔', '선의 굵기', '변의 수', '꼭짓점의 수'], 3), '도형을 어느 방향으로 밀어도 도형의 모양과 크기는 변하지 않고 위치만 변해요.'); },
    5: () => { const g = randShape(4, R(6, 8)), d = pick(DIR);
      return gridQ(`처음 도형\n${draw(g, PAL1).join('\n')}\n위 도형을 ${d}으로 밀었어요.`, `밀었을 때의 모양으로 알맞은 것은 어느 것일까요?`, g, wrongs(g, g, [flip(g, d), rotN(g, 2)]), PAL1, l => `도형을 밀었을 때의 모양은 항상 처음 모양과 같아요. 처음 도형과 똑같은 것은 ${Y(l)}.`); },
    6: () => { const g = randShape(3, R(4, 5), true), d = pick(DIR), pal = PAL2();
      return gridQ(`모양 조각\n${draw(g, pal).join('\n')}\n위 모양 조각을 ${d}으로 밀었어요.`, `밀었을 때의 모양은 어느 것일까요?`, g, wrongs(g, g, [flip(g, d), flip(g, isLR(d) ? '위쪽' : '왼쪽')]), pal, l => `모양 조각을 ${d}으로 밀어도 모양은 변하지 않아요. 처음 모양과 똑같은 것은 ${Y(l)}.`); },
    7: pushTalk(false),
    8: () => { const ns = sample(NAMES, 4), d = pick(DIR), [x, y] = isLR(d) ? ['왼쪽', '오른쪽'] : ['위쪽', '아래쪽'];
      const ok = pick([`도형을 ${d}으로 밀면 모양은 변하지 않아.`, `도형을 ${d}으로 밀어도 크기는 그대로야.`, `도형을 ${d}으로 밀면 위치만 변해.`]);
      const w = sample(['도형을 밀면 위치가 변하지 않아.', `도형을 ${d}으로 밀면 도형의 ${x}과 ${y}이 서로 바뀌어.`, `도형을 ${d}으로 밀면 크기가 커져.`, `도형을 ${d}으로 밀면 모양이 변해.`, `도형을 ${d}으로 밀면 크기가 작아져.`], 3);
      const said = shuffle([[ok, 1], ...w.map(s => [s, 0])]), i = said.findIndex(s => s[1]);
      return mk(`${said.map((s, k) => `${ns[k]}: ${s[0]}`).join('\n')}\n밀기에 대해 바르게 설명한 사람은 누구일까요?`, ns[i], ns.filter((_, k) => k !== i), `도형을 밀면 모양과 크기는 변하지 않고, 미는 방향에 따라 위치만 바뀌어요. 그래서 바르게 설명한 사람은 ${Y(ns[i])}.`); },
    9: pushTalk(true),
    10: () => { const g = randShape(4, R(6, 8)), d = pick(DIR), a = flip(g, d);
      return gridQ(`처음 도형\n${draw(g, PAL1).join('\n')}\n위 도형을 ${d}으로 뒤집었어요.`, `뒤집었을 때 생기는 모양은 어느 것일까요?`, a, wrongs(g, a, [g, flip(g, isLR(d) ? '위쪽' : '왼쪽'), rotN(g, 2)]), PAL1, l => `도형을 ${d}으로 뒤집으면 도형의 ${swapTxt(d)}이 서로 바뀌어요. ${swapTxt(d)}이 바뀐 모양은 ${Y(l)}.`); },
    11: () => { const g = randShape(3, R(4, 5), true), d = pick(['아래쪽', '위쪽']), a = flip(g, d), pal = PAL2();
      return gridQ(`색종이로 꾸민 인형 모양\n${draw(g, pal).join('\n')}\n이 모양을 ${d}으로 뒤집었어요.`, `뒤집었을 때 생기는 모양은 어느 것일까요?`, a, wrongs(g, a, [g, fLR(g), rotN(g, 2)]), pal, l => `모양을 ${d}으로 뒤집으면 위쪽과 아래쪽이 서로 바뀌어요. 위쪽과 아래쪽이 바뀐 모양은 ${Y(l)}.`); },
    12: () => { const g = randShape(3, R(4, 5)), d = pick(['왼쪽', '오른쪽']), a = flip(g, d);
      return gridQ(`처음 도형\n${draw(g, PAL1).join('\n')}\n위 도형을 ${d}으로 뒤집었어요.`, `뒤집었을 때의 도형은 어느 것일까요?`, a, wrongs(g, a, [g, fUD(g), rot(g)]), PAL1, l => `도형을 ${d}으로 뒤집으면 도형의 왼쪽과 오른쪽이 서로 바뀌어요. 왼쪽과 오른쪽이 바뀐 모양은 ${Y(l)}.`); },
    13: () => { const d = pick(DIR), ev = 2 * R(1, 10), od = sample([1, 3, 5, 7, 9, 11, 13, 15, 17, 19], 3);
      return mk(`도형을 ${d}으로 ★번 뒤집었더니 처음 도형과 같아졌어요. ★에 알맞은 수는 어느 것일까요?`, ev, od, `같은 방향으로 짝수 번 뒤집으면 처음 도형의 모양과 같아요. 보기 중에서 짝수는 ${ev}뿐이에요.`); },
    14: () => { const d = pick(DIR), n = R(2, 9), even = n % 2 === 0, S = { same: '처음 도형과 같아요.', lr: '도형의 왼쪽과 오른쪽이 서로 바뀌어요.', ud: '도형의 위쪽과 아래쪽이 서로 바뀌어요.' };
      const ok = even ? S.same : isLR(d) ? S.lr : S.ud, w = [S.same, S.lr, S.ud].filter(s => s !== ok);
      return mk(`도형을 ${d}으로 ${n}번 뒤집었을 때의 모양에 대한 설명으로 옳은 것은 어느 것일까요?`, ok, [...w, pick(['도형의 크기가 바뀌어요.', '도형의 선의 굵기가 바뀌어요.', '도형의 변의 수가 바뀌어요.'])], even ? `도형을 같은 방향으로 짝수 번 뒤집으면 처음 도형과 같아요. ${J(n, '은', '는')} 짝수예요.` : `도형을 같은 방향으로 홀수 번 뒤집은 모양은 1번 뒤집은 모양과 같아요. ${J(n, '은', '는')} 홀수이므로 ${swapTxt(d)}이 서로 바뀌어요.`); },
    15: () => { const g = randShape(4, R(6, 8)), cw = pick([true, false]), a = rotN(g, turnK(cw, 90));
      return gridQ(`처음 도형\n${draw(g, PAL1).join('\n')}\n위 도형을 ${turnTxt(cw, 90)} 돌렸어요.`, `돌린 도형은 어느 것일까요?`, a, wrongs(g, a, [rotN(g, turnK(!cw, 90)), g, rotN(g, 2)]), PAL1, l => `${turnWhy(cw, 90)} 알맞은 도형은 ${Y(l)}.`); },
    16: () => { const g = randShape(3, R(4, 5)), cw = pick([true, false]), deg = pick([90, 180, 270]), k = turnK(cw, deg), a = rotN(g, k);
      return gridQ(`처음 도형\n${draw(g, PAL1).join('\n')}\n위 도형을 ${turnTxt(cw, deg)} 돌렸어요.`, `돌렸을 때 생기는 도형으로 알맞은 것은 어느 것일까요?`, a, wrongs(g, a, shuffle([1, 2, 3].map(j => rotN(g, k + j))).slice(0, 2).concat([flip(g, pick(DIR))])), PAL1, l => `${turnWhy(cw, deg)} 알맞은 도형은 ${Y(l)}.`); },
    17: () => { const g = randShape(3, R(4, 5), true), cw = pick([false, false, true]), k = turnK(cw, 270), a = rotN(g, k), pal = PAL2();
      return gridQ(`처음 도형\n${draw(g, pal).join('\n')}\n위 도형을 ${turnTxt(cw, 270)} 돌렸어요.`, `돌렸을 때 생기는 모양은 어느 것일까요?`, a, wrongs(g, a, [rotN(g, k + 2), rotN(g, 2), pick([g, fLR(a)])]), pal, l => `${turnWhy(cw, 270)} 알맞은 모양은 ${Y(l)}.`); },
    18: () => { const h = R(1, 12), kind = pick(['cw', 'ccw', 'half']), step = { cw: 3, ccw: 9, half: 6 }[kind], to = (h - 1 + step) % 12 + 1;
      const O = { cw: '시계 방향으로 직각만큼 돌리기', ccw: '시계 반대 방향으로 직각만큼 돌리기', h1: '시계 방향으로 직각의 2배만큼 돌리기', h2: '시계 반대 방향으로 직각의 2배만큼 돌리기', full: '시계 방향으로 한 바퀴 돌리기' };
      const ok = kind === 'half' ? pick([O.h1, O.h2]) : O[kind], w = kind === 'half' ? [O.cw, O.ccw, O.full] : [kind === 'cw' ? O.ccw : O.cw, ...sample([O.h1, O.h2, O.full], 2)];
      const why = kind === 'half' ? `숫자 ${h}에서 ${to}까지는 숫자 눈금 6칸이에요. 눈금 3칸이 직각이므로 직각의 2배만큼 돌린 것이에요.` : `숫자 ${h}에서 ${kind === 'cw' ? '시계 방향' : '시계 반대 방향'}으로 숫자 눈금 3칸을 가면 ${Y(to)}. 눈금 3칸은 직각이므로 ${kind === 'cw' ? '시계 방향' : '시계 반대 방향'}으로 직각만큼 돌린 것이에요.`;
      return mk(`시계의 바늘 하나가 숫자 ${J(h, '을', '를')} 가리키고 있었어요. 이 바늘을 돌렸더니 숫자 ${J(to, '을', '를')} 가리키게 되었어요.\n바늘을 어떻게 돌린 것일까요?`, ok, w, why); },
    19: () => { const d = pick(DIR), k = R(3, 6), s = pick(imgs([[1, 1], [1, 0]])), hor = isLR(d), H = hor ? 2 : k + 2, W = hor ? k + 2 : 2, g = Array.from({ length: H }, () => Array(W).fill(0));
      const firstAt0 = d === '오른쪽' || d === '아래쪽';   // 처음 도형이 왼쪽(위쪽)에 있는지
      s.forEach((row, r) => row.forEach((v, c) => { if (!v) return; g[r][c] = firstAt0 ? 1 : 2; if (hor) g[r][c + k] = firstAt0 ? 2 : 1; else g[r + k][c] = firstAt0 ? 2 : 1; }));
      return mk(`${draw(g, ['⬜', '🟦', '🟩']).join('\n')}\n(🟦: 처음 도형, 🟩: 민 도형, 모눈 한 칸의 길이는 1cm예요.)\n🟩 도형은 🟦 도형을 ${d}으로 몇 cm 밀었을 때의 모양일까요?`, `${k}cm`, [k - 2, k + 2, k - 1, k + 1, k + 3].map(v => `${v}cm`), `🟦 도형의 한 칸이 ${d}으로 ${k}칸 움직였어요. 모눈 한 칸이 1cm이므로 ${d}으로 ${k}cm 민 모양이에요. (두 도형 사이의 빈칸만 세면 안 돼요.)`); },
    20: () => { const g = randShape(3, R(4, 5)), k = R(1, 3), a = rotN(g, k), ok = turnOpt(k);
      return mk(`${pairRow(g, a, '가', '나', PAL1)}\n가 도형을 돌렸더니 나 도형이 되었어요. 어떻게 돌린 것일까요?`, ok, [0, 1, 2, 3].filter(j => j !== k).map(turnOpt), `가 도형의 위쪽 부분이 나 도형에서는 ${TOP[k]}으로 갔어요. 그래서 ${ok} 돌린 것이에요.`); },
    21: () => { const g = randShape(3, R(4, 5), true), k = R(1, 3), pal = PAL2(), seq = [0, 1, 2, 3].map(i => rotN(g, k * i)), ok = turnOpt(k);
      return mk(`${quad(seq, pal)}\n가 → 나 → 다 → 라의 차례로, 일정한 규칙으로 도형을 돌렸어요. 어떤 규칙으로 돌린 것일까요?`, `${ok} 돌리기`, [0, 1, 2, 3].filter(j => j !== k).map(j => `${turnOpt(j)} 돌리기`), `뒤에 놓인 도형은 앞 도형의 위쪽 부분이 ${TOP[k]}으로 옮겨진 모양이에요. 그래서 ${ok} 돌리는 규칙이에요.`); },
    22: () => { const cards = sample([22, 25, 28, 52, 55, 58, 82, 85, 88], 4), d = pick(DIR), big = pick([false, false, true]);
      const f = n => { const a = Math.floor(n / 10), b = n % 10; return isLR(d) ? MIR[b] * 10 + MIR[a] : MIR[a] * 10 + MIR[b]; };
      const so = cards.slice().sort((x, y) => f(x) - f(y)), ok = big ? so[3] : so[0];
      return mk(`디지털 숫자(전자시계에 나오는 숫자) 2, 5, 8로 만든 수 카드가 있어요.\n수 카드: ${cards.join('   ')}\n카드를 ${d}으로 뒤집었을 때 가장 ${big ? '큰' : '작은'} 수가 되는 카드는 어느 것일까요?`, ok, cards.filter(v => v !== ok), `디지털 숫자를 ${d}으로 뒤집으면 2는 5, 5는 2, 8은 8이 ${isLR(d) ? '되고 숫자의 순서도 바뀌어요' : '돼요'}. ${cards.map(v => `${v}→${f(v)}`).join(', ')}이므로 가장 ${big ? '큰' : '작은'} 수 ${J(f(ok), '이', '가')} 되는 카드는 ${Y(ok)}.`); },
    23: () => { const [nm, g] = pick([['7', [[1, 1, 1], [0, 0, 1], [0, 0, 1]]], ['4', [[1, 0, 1], [1, 1, 1], [0, 0, 1]]], ['1', [[1, 1, 0], [0, 1, 0], [1, 1, 1]]]]), cw = pick([true, false]), deg = pick([90, 180, 270]), k = turnK(cw, deg), a = rotN(g, k);
      return gridQ(`모눈에 그린 숫자 ${nm}\n${draw(g, PAL1).join('\n')}\n이 숫자를 ${turnTxt(cw, deg)} 돌렸어요.`, `돌렸을 때의 모양은 어느 것일까요?`, a, [1, 2, 3].map(j => rotN(g, k + j)), PAL1, l => `${turnTxt(cw, deg)} 돌리면 숫자의 위쪽 부분이 ${TOP[k]}으로 가요. 알맞은 모양은 ${Y(l)}.`); },
    24: () => { const x = pick([6, 9]), y = pick([1, 2, 5, 8]), [a, b] = shuffle([x, y]), n = a * 10 + b, ans = HALF[b] * 10 + HALF[a], cw = pick([true, false]);
      return mk(`디지털 숫자(전자시계에 나오는 숫자)로 ${J(n, '이라고', '라고')} 쓴 카드가 있어요.\n이 카드를 ${turnTxt(cw, 180)} 돌리면 어떤 수가 될까요?`, ans, [HALF[a] * 10 + HALF[b], b * 10 + a, n, HALF[b] * 10 + a, b * 10 + HALF[a]], `디지털 숫자를 180°만큼 돌리면 6은 9, 9는 6 모양이 되고 1, 2, 5, 8은 그대로예요. 숫자의 순서도 바뀌므로 ${J(n, '은', '는')} ${J(ans, '이', '가')} 돼요.`); },
    25: () => { const ci = R(0, 3), h = pick(imgs(TET[ci])), H = 4, W = 5, r0 = R(0, H - h.length), c0 = R(0, W - h[0].length), board = Array.from({ length: H }, () => Array(W).fill(1));
      h.forEach((row, r) => row.forEach((v, c) => { if (v) board[r0 + r][c0 + c] = 0; }));
      const piece = rotN(h, R(1, 3)), okP = box3(piece), others = TET.filter((_, i) => i !== ci).map(t => box3(pick(imgs(t))));
      let back = 0; while (back < 3 && key(rotN(piece, back)) !== key(h)) back++;   // 조각을 시계 방향으로 몇 번 돌리면 빈 곳과 같아지는지
      return gridQ(`${draw(board, ['⬜', '🟪']).join('\n')}\n🟪 조각들로 직사각형을 만들고 있어요. 빈 곳(⬜)에 꼭 맞게 채워질 모양 조각을 찾아요. (조각은 돌려서 넣을 수 있어요.)`, `빈 곳에 채워질 모양 조각은 어느 것일까요?`, okP, others, ['⬜', '🟩'], l => back ? `${l} 조각을 시계 방향으로 ${back * 90}°만큼 돌리면 빈 곳의 모양과 같아져서 꼭 맞게 들어가요.` : `${l} 조각은 빈 곳의 모양과 같아서 그대로 밀어 넣으면 꼭 맞아요.`); },
    26: () => { if (R(0, 1)) { const d = pick(DIR), s = sample(['△ 삼각형', '□ 사각형', '○ 원', '오각형', '직사각형', '☆ 별 모양', '♡ 하트 모양'], 3);
        return mk(`다음 중 ${d}으로 밀었을 때 모양이 변하는 도형은 어느 것일까요?`, '없어요', s, '도형을 어느 방향으로 밀어도 모양은 변하지 않고 위치만 바뀌어요. 그래서 밀었을 때 모양이 변하는 도형은 없어요.'); }
      const d = pick(DIR), lr = isLR(d), ok = pick(lr ? ['A', 'H', 'M', 'T', 'U', 'V', 'W', 'X', 'Y'] : ['C', 'D', 'E', 'H', 'X']), w = sample(lr ? ['F', 'G', 'J', 'L', 'P', 'R', 'N', 'S', 'Z', 'C', 'D', 'E'] : ['A', 'F', 'G', 'J', 'L', 'M', 'P', 'R', 'T', 'U', 'V', 'W', 'Y'], 3);
      return mk(`알파벳 글자 카드가 있어요. 다음 중 ${d}으로 뒤집어도 처음과 모양이 같은 글자는 어느 것일까요?`, ok, w, `${d}으로 뒤집으면 ${swapTxt(d)}이 서로 바뀌어요. ${J(ok, '은', '는')} ${swapTxt(d)}의 모양이 같아서 뒤집어도 처음 모양과 같아요.`); },
    27: () => { const ok = pick(['덮기', '접기', '자르기', '찢기', '구기기']);
      return mk(`다음 중 ${pick(['모양을 움직여 규칙적인 무늬를 만드는 데', '무늬 만들기에'])} 사용되지 않는 방법은 어느 것일까요?`, ok, ['밀기', '돌리기', '뒤집기'], `규칙적인 무늬는 모양을 밀기, 돌리기, 뒤집기 하여 만들어요. ${J(ok, '은', '는')} 무늬 만들기 방법이 아니에요.`); },
    28: () => { const t = tile(), pal = PAL2(), how = pick(['돌리기', '뒤집기']);
      const blk = how === '돌리기' ? vcat(hcat(t, rotN(t, 1)), hcat(rotN(t, 3), rotN(t, 2))) : vcat(hcat(t, fLR(t)), hcat(fUD(t), rotN(t, 2)));
      const A = draw(blk, pal), ok = `${how}, 밀기`;
      return mk(`가 모양\n${draw(t, pal).join('\n')}\n무늬\n${A.map(s => `${s}${SP}${s}`).join('\n')}\n가 모양 4개로 네모난 묶음을 만들고(㉠), 그 묶음을 오른쪽에 똑같이 하나 더 놓아(㉡) 무늬를 만들었어요. ㉠, ㉡에 이용한 방법을 차례로 쓴 것은 어느 것일까요?`, ok, ['돌리기, 밀기', '뒤집기, 밀기', '밀기, 돌리기', '밀기, 뒤집기', '밀기, 밀기'].filter(s => s !== ok), how === '돌리기' ? `가 모양을 시계 방향으로 90°만큼씩 돌려 가며 묶음을 만들고, 그 묶음을 오른쪽으로 밀어서 무늬를 만들었어요.` : `가 모양을 오른쪽과 아래쪽으로 뒤집어 묶음을 만들고, 그 묶음을 오른쪽으로 밀어서 무늬를 만들었어요.`); },
    29: () => { const t = tile(), pal = PAL2(), how = pick(['밀기', '밀기', '돌리기', '뒤집기']);
      const seq = how === '밀기' ? [t, t, t, t] : how === '돌리기' ? [0, 1, 2, 3].map(k => rotN(t, k)) : [t, fLR(t), t, fLR(t)], rows = [0, 1].map(r => seq.map(g => draw(g, pal)[r]).join(SP));
      const why = { 밀기: '모양이 하나도 바뀌지 않고 위치만 옮겨졌어요. 밀기는 도형의 모양이 바뀌지 않아요. 그래서 밀기를 이용한 것이에요.', 돌리기: '모양이 시계 방향으로 90°만큼씩 돌아가며 놓여 있어요. 그래서 돌리기를 이용한 것이에요.', 뒤집기: '옆 모양과 왼쪽, 오른쪽이 서로 바뀌어 있어요. 그래서 뒤집기를 이용한 것이에요.' }[how];
      return mk(`${rows.join('\n')}\n맨 왼쪽 모양을 한 가지 방법으로 움직여 가며 오른쪽으로 이어 붙여 무늬를 만들었어요. 어떤 방법을 이용한 것일까요?`, how, ['밀기', '돌리기', '뒤집기', pick(['접기', '자르기', '겹치기'])].filter(s => s !== how), why); },
    30: () => { const t = tile(), pal = PAL2(), [h1, h2] = pick([['돌리기', '밀기'], ['돌리기', '밀기'], ['돌리기', '뒤집기'], ['뒤집기', '밀기'], ['뒤집기', '뒤집기'], ['밀기', '뒤집기']]);
      const top = hcat(t, h1 === '돌리기' ? rotN(t, 1) : h1 === '뒤집기' ? fLR(t) : t), bot = h2 === '밀기' ? top : fUD(top), ok = `${h1}, ${h2}`;
      const all = ['밀기', '돌리기', '뒤집기'].flatMap(a => ['밀기', '뒤집기'].map(b => `${a}, ${b}`)).filter(s => s !== ok);
      const e1 = { 돌리기: '가 모양을 시계 방향으로 90°만큼 돌려', 뒤집기: '가 모양을 오른쪽으로 뒤집어', 밀기: '가 모양을 오른쪽으로 밀어' }[h1], e2 = h2 === '밀기' ? '윗줄을 아래쪽으로 밀어' : '윗줄을 아래쪽으로 뒤집어';
      return mk(`가 모양\n${draw(t, pal).join('\n')}\n무늬\n${draw(vcat(top, bot), pal).join('\n')}\n가 모양을 움직여 오른쪽에 하나 더 놓아 윗줄을 만들고(㉠), 윗줄을 통째로 움직여 아랫줄을 만들었어요(㉡). ㉠, ㉡에 이용한 방법을 차례로 쓴 것은 어느 것일까요?`, ok, shuffle(all), `${e1} 윗줄을 만들고, ${e2} 아랫줄을 만들었어요. 그래서 차례로 ${Y(ok)}.`); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 모눈·화살표·돌리기 표시·무늬를 그림으로 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g414_ 로 시작해요) =====
  // 도형은 위에서 쓰던 모눈 배열(0: 빈칸, 1·2: 색칠한 칸)을 그대로 써요. 밀기·뒤집기·돌리기 계산과 「정답은 하나」 규칙은 위의 것을 그대로 쓰고, 그리는 방법만 바꿨어요.
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const COL = { r: '#f0616d', y: '#ffd84d', b: '#7fb6ee', g: '#86cc74', p: '#b79be8' }, MG = '#d6336c', GL = '#9db7cc';
  const parse = s => String(s).split('/').map(r => [...r].map(Number));
  const one = () => pick([...'rybgp']), two = () => sample([...'rybgp'], 2).join('');   // 색 고르기
  // 모눈 한 장: 색칠한 칸 + 모눈 선 + 도형의 테두리
  const cells = (g, x, y, s, pal = 'b') => { const n = g.length, m = g[0].length; let fill = '', gl = '', ed = '', mid = '';
    const at = (r, c) => r < 0 || c < 0 || r >= n || c >= m ? 0 : g[r][c];
    g.forEach((row, r) => row.forEach((v, c) => { if (!v) return; const X = x + c * s, Y = y + r * s;
      fill += `<rect x="${X}" y="${Y}" width="${s}" height="${s}" fill="${COL[pal[v - 1]] || COL.b}"/>`;
      [[-1, 0, `M${X} ${Y} h${s}`], [1, 0, `M${X} ${Y + s} h${s}`], [0, -1, `M${X} ${Y} v${s}`], [0, 1, `M${X + s} ${Y} v${s}`]].forEach(([dr, dc, d]) => { const o = at(r + dr, c + dc); if (!o) ed += d + ' '; else if (o !== v) mid += d + ' '; }); }));
    for (let i = 0; i <= m; i++) gl += `M${x + i * s} ${y} v${n * s} `; for (let j = 0; j <= n; j++) gl += `M${x} ${y + j * s} h${m * s} `;
    return `<rect x="${x}" y="${y}" width="${m * s}" height="${n * s}" fill="#fff"/>${fill}<path d="${gl}" stroke="${GL}" stroke-width="1" fill="none"/>` + (mid ? `<path d="${mid}" stroke="${OL}" stroke-width="1.3" fill="none"/>` : '') + (ed ? `<path d="${ed}" stroke="${OL}" stroke-width="2.2" stroke-linecap="round" fill="none"/>` : ''); };
  const arrow = (x1, y1, x2, y2, col = MG, sw = 5) => { const d = Math.hypot(x2 - x1, y2 - y1) || 1, u = [(x2 - x1) / d, (y2 - y1) / d], n = [-u[1], u[0]], hl = sw * 2.4, hw = sw * 1.7, bx = x2 - u[0] * hl, by = y2 - u[1] * hl;
    return `<path d="M${f1(x1)} ${f1(y1)} L${f1(bx)} ${f1(by)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/><polygon points="${f1(x2)},${f1(y2)} ${f1(bx + n[0] * hw)},${f1(by + n[1] * hw)} ${f1(bx - n[0] * hw)},${f1(by - n[1] * hw)}" fill="${col}"/>`; };
  // 돌리기 표시: 12시 자리(점)에서 시작해 화살표 방향으로 deg°만큼 (돈 만큼 분홍색으로 칠해요). cw: 시계 방향
  const turnIcon = (cx, cy, r, cw, deg) => { const sg = cw ? 1 : -1, th = Math.min(+deg, 336) * Math.PI / 180, ta = th - 7.5 / r, e = [cx + sg * r * Math.sin(ta), cy - r * Math.cos(ta)], tg = [sg * Math.cos(ta), Math.sin(ta)], nn = [-tg[1], tg[0]], h = 0.12 * r + 3.4;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${+deg >= 360 ? '#ffc4d6' : '#fffbe3'}" stroke="${OL}" stroke-width="1.4"/>${+deg < 360 ? `<path d="M${cx} ${cy} V${cy - r} A${r} ${r} 0 ${+deg > 180 ? 1 : 0} ${cw ? 1 : 0} ${f1(cx + sg * r * Math.sin(th))} ${f1(cy - r * Math.cos(th))} Z" fill="#ffc4d6"/>` : ''}<path d="M${cx - r} ${cy} h${2 * r} M${cx} ${cy - r} v${2 * r}" stroke="#cdb95a" stroke-width="1.2"/>`
      + `<path d="M${cx} ${cy - r} A${r} ${r} 0 ${ta > Math.PI ? 1 : 0} ${cw ? 1 : 0} ${f1(e[0])} ${f1(e[1])}" fill="none" stroke="${MG}" stroke-width="${f1(r / 9 + 1.6)}"/>`
      + `<polygon points="${f1(e[0] + tg[0] * 8.5)},${f1(e[1] + tg[1] * 8.5)} ${f1(e[0] + nn[0] * h)},${f1(e[1] + nn[1] * h)} ${f1(e[0] - nn[0] * h)},${f1(e[1] - nn[1] * h)}" fill="${MG}"/><circle cx="${cx}" cy="${cy - r}" r="${f1(r / 14 + 1.6)}" fill="${MG}"/>`; };
  // 디지털 숫자 (막대 7개). 뒤집거나 돌리면 2↔5, 6↔9 가 되는 모양이에요
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const digit = (n, x, y, w, h) => { const m = h / 2, S = { a: [x + 3, y, x + w - 3, y], d: [x + 3, y + h, x + w - 3, y + h], g: [x + 3, y + m, x + w - 3, y + m], f: [x, y + 3, x, y + m - 3], b: [x + w, y + 3, x + w, y + m - 3], e: [x, y + m + 3, x, y + h - 3], c: [x + w, y + m + 3, x + w, y + h - 3] };
    const bars = ks => [...ks].map(k => `M${S[k][0]} ${S[k][1]} L${S[k][2]} ${S[k][3]}`).join(' ');
    return `<path d="${bars('abcdefg')}" stroke="#e3e9ef" stroke-width="5" stroke-linecap="round" fill="none"/><path d="${bars(SEG[n])}" stroke="${OL}" stroke-width="5" stroke-linecap="round" fill="none"/>`; };
  const segCard = (num, x, y) => { const ds = [...String(num)]; return `<rect x="${x}" y="${y}" width="${24 + ds.length * 30}" height="62" rx="9" fill="#f4fbff" stroke="#5a93cf" stroke-width="2.4"/>` + ds.map((d, i) => digit(+d, x + 17 + i * 30, y + 12, 20, 38)).join(''); };
  // 바늘이 하나인 시계
  const clock = (h, x, y, P) => { const cx = x + P / 2, cy = y + P / 2, r = P / 2 - 2, t = +h * Math.PI / 6; let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="2.2"/>`;
    for (let i = 1; i <= 12; i++) b += txt(cx + (r - 9) * Math.sin(i * Math.PI / 6), cy - (r - 9) * Math.cos(i * Math.PI / 6) + 3.4, i, 9.5);
    return b + arrow(cx, cy, cx + (r - 19) * Math.sin(t), cy - (r - 19) * Math.cos(t), MG, 3.2) + `<circle cx="${cx}" cy="${cy}" r="3" fill="${OL}"/>`; };
  // 무늬: 2×2칸이 타일 한 장. 1 → 타일 모서리의 삼각형, 2 → 동그라미 (칸의 자리대로 그리므로 뒤집고 돌린 결과와 똑같아요)
  const motif = (g, x, y, s, pal) => { const n = g.length, m = g[0].length; let b = `<rect x="${x}" y="${y}" width="${m * s}" height="${n * s}" fill="#fffdf6"/>`, fr = '';
    g.forEach((row, r) => row.forEach((v, c) => { if (!v) return; const X = x + c * s, Y = y + r * s, qx = X + (c % 2 ? s : 0), qy = Y + (r % 2 ? s : 0), sx = c % 2 ? -1 : 1, sy = r % 2 ? -1 : 1;
      b += v === 1 ? `<polygon points="${qx},${qy} ${qx + sx * s},${qy} ${qx},${qy + sy * s}" fill="${COL[pal[0]]}" stroke="${OL}" stroke-width="1.2" stroke-linejoin="round"/>` : `<circle cx="${X + s / 2}" cy="${Y + s / 2}" r="${f1(s * 0.27)}" fill="${COL[pal[1]]}" stroke="${OL}" stroke-width="1.2"/>`; }));
    for (let r = 0; r < n; r += 2) for (let c = 0; c < m; c += 2) fr += `<rect x="${x + c * s}" y="${y + r * s}" width="${2 * s}" height="${2 * s}" fill="none" stroke="${OL}" stroke-width="1.8"/>`;
    return b + fr; };
  // 보기에 넣는 모눈 도형 한 개. cs: '110/100/100' (줄은 / 로 나눠요), pal: 색 글자 (칸 값 1, 2의 색)
  FIG.add('g414_g', (cs, pal) => { const g = parse(cs), s = Math.floor(88 / Math.max(g.length, g[0].length)); return svg(100, 100, cells(g, Math.round(50 - g[0].length * s / 2), Math.round(50 - g.length * s / 2), s, pal)); });
  // 문제에 넣는 큰 모눈. cm 1: 한 칸이 1cm 라는 표시
  FIG.add('g414_big', (cs, pal, cm) => { const g = parse(cs), s = 24, w = g[0].length * s, top = +cm ? 22 : 8, W = Math.max(300, w + 96), x = Math.round((W - w) / 2);
    return svg(W, g.length * s + top + 8, cells(g, x, top, s, pal) + (+cm ? txt(x + s / 2, top - 6, '1cm', 11) + txt(x - 5, top + s / 2 + 4, '1cm', 11, OL, 'end') : ''), 'big'); });
  // 점의 이동: 모눈 선이 만나는 곳의 점 ㄱ(p0 = '줄:칸')과 번호가 붙은 점들(ps = '줄:칸_줄:칸…', 차례로 ①②③④)
  const NUMC = ['①', '②', '③', '④'];
  FIG.add('g414_pt', (p0, ps, cm) => { const s = 26, x0 = 36, y0 = 24, at = q => { const [r, c] = q.split(':').map(Number); return [x0 + (c + 1) * s, y0 + (r + 1) * s]; }; let gl = '', b = '';
    for (let i = 0; i <= 8; i++) gl += `M${x0 + i * s} ${y0} v${6 * s} `; for (let j = 0; j <= 6; j++) gl += `M${x0} ${y0 + j * s} h${8 * s} `;
    String(ps).split('_').forEach((q, i) => { const [x, y] = at(q); b += `<circle cx="${x}" cy="${y}" r="3.6" fill="${OL}"/>` + txt(x - 9, y - 6, NUMC[i], 13, '#c0262b'); });
    const [x, y] = at(p0); b += `<circle cx="${x}" cy="${y}" r="4.4" fill="#e5484d" stroke="${OL}" stroke-width="1.2"/>` + txt(x - 9, y - 6, 'ㄱ', 14);
    return svg(x0 + 8 * s + 12, y0 + 6 * s + 10, `<rect x="${x0}" y="${y0}" width="${8 * s}" height="${6 * s}" fill="#f4fbff"/><path d="${gl}" stroke="#8fc6ea" stroke-width="1" fill="none"/>` + (+cm ? txt(x0 + s / 2, y0 - 6, '1cm', 11) + txt(x0 - 5, y0 + s / 2 + 4, '1cm', 11, OL, 'end') : '') + b, 'big'); });
  // 돌리기 표시 한 개 (보기용). dir c: 시계 방향, a: 시계 반대 방향
  FIG.add('g414_turn', (dir, deg) => svg(100, 100, turnIcon(50, 50, 36, dir === 'c', +deg)));
  // 디지털 숫자 카드 한 장 (보기용)
  FIG.add('g414_seg', num => svg(100, 74, segCard(num, 8, 6)));
  // 그림을 한 줄(h: 가로, v: 세로)로 늘어놓기. 낱개: g:칸:색 도형 / q:줄:칸 물음표 모눈 / e:줄:칸 빈 모눈 / m:칸:색 무늬 / s:수 숫자 카드 / k:시 시계
  //   사이 표시: p:방향 밀기 화살표 / f:방향 뒤집기(점선과 굽은 화살표) / t:c 또는 a:각도 돌리기 표시 / a 다음 그림으로 (방향은 R·L·U·D)
  const DV = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
  const item = (spec, P) => { const [k, a, b] = spec.split(':');
    if (k === 'g' || k === 'q' || k === 'e') { const g = k === 'g' ? parse(a) : Array.from({ length: +a }, () => Array(+b).fill(0)), s = Math.floor(P / Math.max(g.length, g[0].length)), w = g[0].length * s, h = g.length * s;
      return { w, h, draw: (x, y) => cells(g, x, y, s, b) + (k === 'q' ? txt(x + w / 2, y + h / 2 + 11, '?', 30, '#8aa0b5') : '') }; }
    if (k === 'm') { const g = parse(a), s = 24; return { w: g[0].length * s, h: g.length * s, draw: (x, y) => motif(g, x, y, s, b) }; }
    if (k === 's') return { w: 24 + String(a).length * 30, h: 62, draw: (x, y) => segCard(a, x, y) };
    if (k === 'k') return { w: P, h: P, draw: (x, y) => clock(a, x, y, P) };
    return { conn: true, draw: (x, y, w, h, v) => { const cx = x + w / 2, cy = y + h / 2, u = DV[a] || (v ? DV.D : DV.R);
      if (k === 't') return turnIcon(cx, cy, 20, a === 'c', +b);
      if (k === 'p') return arrow(cx - u[0] * 15, cy - u[1] * 15, cx + u[0] * 17, cy + u[1] * 17);
      if (k === 'f') { const bn = u[0] ? [0, -1] : [1, 0], S = [cx - u[0] * 14, cy - u[1] * 14], E = [cx + u[0] * 14, cy + u[1] * 14], Q = [cx + bn[0] * 26, cy + bn[1] * 26], d = Math.hypot(E[0] - Q[0], E[1] - Q[1]), t = [(E[0] - Q[0]) / d, (E[1] - Q[1]) / d], n = [-t[1], t[0]];
        return `<path d="${u[0] ? `M${cx} ${y - 4} v${h + 8}` : `M${x - 4} ${cy} h${w + 8}`}" stroke="${OL}" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M${S[0]} ${S[1]} Q${Q[0]} ${Q[1]} ${f1(E[0] - t[0] * 4)} ${f1(E[1] - t[1] * 4)}" fill="none" stroke="${MG}" stroke-width="3"/>`
          + `<polygon points="${f1(E[0] + t[0] * 4)},${f1(E[1] + t[1] * 4)} ${f1(E[0] - t[0] * 5 + n[0] * 5.5)},${f1(E[1] - t[1] * 5 + n[1] * 5.5)} ${f1(E[0] - t[0] * 5 - n[0] * 5.5)},${f1(E[1] - t[1] * 5 - n[1] * 5.5)}" fill="${MG}"/>`; }
      return arrow(cx - u[0] * 12, cy - u[1] * 12, cx + u[0] * 14, cy + u[1] * 14, '#5b6b80', 3.4); } }; };
  FIG.add('g414_row', (dir, ...specs) => { const v = dir === 'v', n = specs.filter(s => /^[gqeksm]:/.test(s)).length, P = v ? (n > 2 ? 54 : 74) : 84, C = v ? (n > 2 ? 32 : 42) : (n > 3 ? 36 : 48), gap = 6;
    const its = specs.map(s => item(s, P)), cross = Math.max(...its.filter(i => !i.conn).map(i => v ? i.w : i.h));
    its.forEach(i => { if (i.conn) { i.w = v ? cross : C; i.h = v ? C : cross; } });
    const total = its.reduce((s, i) => s + (v ? i.h : i.w), 0) + gap * (its.length - 1), W = v ? (n > 2 ? 360 : 300) : Math.max(300, total + 16), H = v ? total + 16 : cross + 20; let p = ((v ? H : W) - total) / 2, b = '';
    its.forEach(i => { b += i.draw(Math.round(v ? (W - i.w) / 2 : p), Math.round(v ? p : (H - i.h) / 2), i.w, i.h, v); p += (v ? i.h : i.w) + gap; });
    return svg(W, H, b, 'big'); });

  const G = (g, pal) => fg('g414_g', key(g), pal), gi = (g, pal) => `g:${key(g)}:${pal}`, bl = (g, k = 'q') => `${k}:${g.length}:${g[0].length}`, DC = { 오른쪽: 'R', 왼쪽: 'L', 위쪽: 'U', 아래쪽: 'D' };
  // 처음 도형 → (움직이는 쪽에) 빈 모눈. kind p: 밀기, f: 뒤집기
  const moveFig = (g, pal, d, kind, blank = 'q') => { const its = [gi(g, pal), `${kind}:${DC[d]}`, bl(g, blank)]; return fg('g414_row', isLR(d) ? 'h' : 'v', ...(d === '왼쪽' || d === '위쪽' ? its.reverse() : its)); };
  const turnFig = (g, pal, cw, deg) => fg('g414_row', 'h', gi(g, pal), `t:${cw ? 'c' : 'a'}:${deg}`, bl(g));
  // 보기 4개가 모눈 그림인 문제 (정답 ans, 오답 ws 는 위의 wrongs 로 골라 위치만 다른 같은 모양이 없어요)
  const figQ = (q, ans, ws, pal, e) => mk(q, G(ans, pal), ws.map(w => G(w, pal)), e);
  // 같은 결과가 되는 돌리기 방법끼리 한 묶음(k)에서 하나만: [시계 방향인지, 각도]
  const turnPick = k => k === 0 ? [pick([true, false]), 360] : pick([[true, k * 90], [false, (4 - k) * 90]]);
  const turnF = ([cw, deg]) => fg('g414_turn', cw ? 'c' : 'a', deg);
  const pointF = (dirs, unit, say) => () => { const H = 5, W = 7; let p, d, k, ok, cand;
    for (let t = 0; t < 400; t++) { p = [R(0, H - 1), R(0, W - 1)]; d = pick(dirs); k = R(1, 3);
      const at = (dd, kk) => [p[0] + VEC[dd][0] * kk, p[1] + VEC[dd][1] * kk], inb = q => q[0] >= 0 && q[0] < H && q[1] >= 0 && q[1] < W, perp = DIR.filter(x => x !== d && x !== OPP[d]);
      ok = at(d, k); if (!inb(ok)) continue;
      const first = shuffle([at(OPP[d], k), at(perp[0], k), at(perp[1], k), at(d, k + 1), ...(k > 1 ? [at(d, k - 1)] : [])].filter(inb));
      const seen = new Set([ok.join()]); cand = first.filter(q => !seen.has(q.join()) && seen.add(q.join())).slice(0, 3); if (cand.length === 3) break; }
    const ps = [ok, ...cand].sort((a, b) => a[0] - b[0] || a[1] - b[1]), ai = ps.indexOf(ok), amt = `${k}${unit}`, nm = pick(NAMES), f = fg('g414_pt', p.join(':'), ps.map(q => q.join(':')).join('_'), unit === 'cm' ? 1 : 0);
    const q = say ? `${nm}: "점 ㄱ을 ${d}으로 ${amt} 이동했어."\n${J(nm, '이', '가')} 말한 방법으로 점 ㄱ을 이동했을 때, 이동한 위치에 있는 점은 어느 것일까요?\n${f}` : `점 ㄱ을 ${d}으로 ${amt} 이동한 위치에 있는 점은 어느 것일까요? (모눈 한 칸의 길이는 1cm예요.)\n${f}`;
    return { q, c: NUMC.slice(), a: ai, e: `점 ㄱ에서 모눈 선을 따라 ${d}으로 ${unit === '칸' ? `${k}칸` : `${k}칸(${k}cm)`} 가면 ${NUMC[ai]} 점이 있어요.` }; };
  const pushTalkF = alt => () => { const r = pushTalk(alt)(), lr = r.q.includes('왼쪽'), g = randShape(4, R(5, 7));
    return { ...r, q: `${r.q}\n${fg('g414_row', lr ? 'h' : 'v', bl(g, 'e'), `p:${lr ? 'L' : 'U'}`, gi(g, one()), `p:${lr ? 'R' : 'D'}`, bl(g, 'e'))}` }; };
  Object.assign(T, {
    1: pointF(DIR, '칸', true), 2: pointF(['위쪽', '아래쪽'], 'cm', false), 3: pointF(['왼쪽', '오른쪽'], 'cm', false),
    4: () => { const d = pick(DIR), k = R(2, 9), g = randShape(4, R(6, 8));
      return mk(`모눈종이 위의 도형을 ${d}으로 ${k}cm 밀었어요. 이때 변하는 것은 어느 것일까요?\n${moveFig(g, one(), d, 'p', 'e')}`, '위치', sample(['모양', '크기', '색깔', '선의 굵기', '변의 수', '꼭짓점의 수'], 3), '도형을 어느 방향으로 밀어도 도형의 모양과 크기는 변하지 않고 위치만 변해요.'); },
    5: () => { const g = randShape(4, R(6, 8)), d = pick(DIR), pal = one();
      return figQ(`도형을 ${d}으로 밀었을 때의 모양으로 알맞은 것은 어느 것일까요?\n${moveFig(g, pal, d, 'p')}`, g, wrongs(g, g, [flip(g, d), rotN(g, 2)]), pal, '도형을 밀었을 때의 모양은 항상 처음 모양과 같아요. 처음 도형과 모양이 똑같은 것을 찾으면 돼요.'); },
    6: () => { const g = randShape(3, R(4, 5), true), d = pick(DIR), pal = two();
      return figQ(`모양 조각을 ${d}으로 밀었을 때의 모양은 어느 것일까요?\n${moveFig(g, pal, d, 'p')}`, g, wrongs(g, g, [flip(g, d), flip(g, isLR(d) ? '위쪽' : '왼쪽')]), pal, `모양 조각을 ${d}으로 밀어도 모양은 변하지 않아요. 처음 모양과 색칠한 칸의 자리가 똑같은 것을 찾으면 돼요.`); },
    7: pushTalkF(false), 9: pushTalkF(true),
    10: () => { const g = randShape(4, R(6, 8)), d = pick(DIR), a = flip(g, d), pal = one();
      return figQ(`도형을 ${d}으로 뒤집었을 때 생기는 모양은 어느 것일까요?\n${moveFig(g, pal, d, 'f')}`, a, wrongs(g, a, [g, flip(g, isLR(d) ? '위쪽' : '왼쪽'), rotN(g, 2)]), pal, `도형을 ${d}으로 뒤집으면 도형의 ${swapTxt(d)}이 서로 바뀌어요. 처음 도형에서 ${swapTxt(d)}만 바뀐 모양을 찾으면 돼요.`); },
    11: () => { const g = randShape(3, R(4, 5), true), d = pick(['아래쪽', '위쪽']), a = flip(g, d), pal = two();
      return figQ(`색종이로 꾸민 모양을 ${d}으로 뒤집었을 때 생기는 모양은 어느 것일까요?\n${moveFig(g, pal, d, 'f')}`, a, wrongs(g, a, [g, fLR(g), rotN(g, 2)]), pal, `모양을 ${d}으로 뒤집으면 위쪽과 아래쪽이 서로 바뀌어요. 처음 모양에서 위쪽과 아래쪽만 바뀐 모양을 찾으면 돼요.`); },
    12: () => { const g = randShape(3, R(4, 5)), d = pick(['왼쪽', '오른쪽']), a = flip(g, d), pal = one();
      return figQ(`도형을 ${d}으로 뒤집었을 때의 도형은 어느 것일까요?\n${moveFig(g, pal, d, 'f')}`, a, wrongs(g, a, [g, fUD(g), rot(g)]), pal, `도형을 ${d}으로 뒤집으면 도형의 왼쪽과 오른쪽이 서로 바뀌어요. 처음 도형에서 왼쪽과 오른쪽만 바뀐 모양을 찾으면 돼요.`); },
    15: () => { const g = randShape(4, R(6, 8)), cw = pick([true, false]), a = rotN(g, turnK(cw, 90)), pal = one();
      return figQ(`도형을 그림의 화살표와 같이 돌렸어요. 돌린 도형은 어느 것일까요?\n${turnFig(g, pal, cw, 90)}`, a, wrongs(g, a, [rotN(g, turnK(!cw, 90)), g, rotN(g, 2)]), pal, `화살표는 ${turnTxt(cw, 90)} 돌리라는 뜻이에요. ${turnWhy(cw, 90)}`); },
    16: () => { const g = randShape(3, R(4, 5)), cw = pick([true, false]), deg = pick([90, 180, 270]), k = turnK(cw, deg), a = rotN(g, k), pal = one();
      return figQ(`도형을 그림의 화살표와 같은 방향으로 돌렸을 때 생기는 도형으로 알맞은 것은 어느 것일까요?\n${turnFig(g, pal, cw, deg)}`, a, wrongs(g, a, shuffle([1, 2, 3].map(j => rotN(g, k + j))).slice(0, 2).concat([flip(g, pick(DIR))])), pal, `화살표는 ${turnTxt(cw, deg)} 돌리라는 뜻이에요. ${turnWhy(cw, deg)}`); },
    17: () => { const g = randShape(3, R(4, 5), true), cw = pick([false, false, true]), k = turnK(cw, 270), a = rotN(g, k), pal = two();
      return figQ(`도형을 ${turnTxt(cw, 270)} 돌렸을 때 생기는 모양은 어느 것일까요?\n${turnFig(g, pal, cw, 270)}`, a, wrongs(g, a, [rotN(g, k + 2), rotN(g, 2), pick([g, fLR(a)])]), pal, turnWhy(cw, 270)); },
    18: () => { const h = R(1, 12), kind = pick(['cw', 'ccw', 'half']), step = { cw: 3, ccw: 9, half: 6 }[kind], to = (h - 1 + step) % 12 + 1;
      const O = { cw: '시계 방향으로 직각만큼 돌리기', ccw: '시계 반대 방향으로 직각만큼 돌리기', h1: '시계 방향으로 직각의 2배만큼 돌리기', h2: '시계 반대 방향으로 직각의 2배만큼 돌리기', full: '시계 방향으로 한 바퀴 돌리기' };
      const ok = kind === 'half' ? pick([O.h1, O.h2]) : O[kind], w = kind === 'half' ? [O.cw, O.ccw, O.full] : [kind === 'cw' ? O.ccw : O.cw, ...sample([O.h1, O.h2, O.full], 2)];
      const why = kind === 'half' ? `바늘이 숫자 ${h}에서 ${to}까지 숫자 눈금 6칸을 갔어요. 눈금 3칸이 직각이므로 직각의 2배만큼 돌린 것이에요.` : `숫자 ${h}에서 ${kind === 'cw' ? '시계 방향' : '시계 반대 방향'}으로 숫자 눈금 3칸을 가면 ${Y(to)}. 눈금 3칸은 직각이므로 ${kind === 'cw' ? '시계 방향' : '시계 반대 방향'}으로 직각만큼 돌린 것이에요.`;
      return mk(`왼쪽 시계의 바늘을 돌렸더니 오른쪽 시계와 같이 되었어요. 바늘을 어떻게 돌린 것일까요?\n${fg('g414_row', 'h', `k:${h}`, 'a', `k:${to}`)}`, ok, w, why); },
    19: () => { const d = pick(DIR), k = R(3, 6), s = pick(imgs([[1, 1], [1, 0]])), hor = isLR(d), H = hor ? 2 : k + 2, W = hor ? k + 2 : 2, g = Array.from({ length: H }, () => Array(W).fill(0));
      const firstAt0 = d === '오른쪽' || d === '아래쪽';   // 처음 도형이 왼쪽(위쪽)에 있는지
      s.forEach((row, r) => row.forEach((v, c) => { if (!v) return; g[r][c] = firstAt0 ? 1 : 2; if (hor) g[r][c + k] = firstAt0 ? 2 : 1; else g[r + k][c] = firstAt0 ? 2 : 1; }));
      return mk(`초록색 도형은 파란색 도형을 ${d}으로 몇 cm 밀었을 때의 모양일까요? (모눈 한 칸의 길이는 1cm예요.)\n${fg('g414_big', key(g), 'bg', 1)}`, `${k}cm`, [k - 2, k + 2, k - 1, k + 1, k + 3].map(v => `${v}cm`), `파란색 도형의 한 칸이 ${d}으로 ${k}칸 움직였어요. 모눈 한 칸이 1cm이므로 ${d}으로 ${k}cm 민 모양이에요. (두 도형 사이의 빈칸만 세면 안 돼요.)`); },
    20: () => { const g = randShape(3, R(4, 5)), k = R(1, 3), a = rotN(g, k), ok = turnPick(k), pal = one();
      return mk(`왼쪽 도형을 돌렸더니 오른쪽 도형이 되었어요. 어떻게 돌린 것일까요?\n${fg('g414_row', 'h', gi(g, pal), 'a', gi(a, pal))}`, turnF(ok), [0, 1, 2, 3].filter(j => j !== k).map(j => turnF(turnPick(j))), `왼쪽 도형의 위쪽 부분이 오른쪽 도형에서는 ${TOP[k]}으로 갔어요. 그래서 ${turnTxt(...ok)} 돌린 것이에요.`); },
    21: () => { const g = randShape(3, R(4, 5), true), k = R(1, 3), pal = two(), seq = [0, 1, 2, 3].map(i => rotN(g, k * i)), ok = turnPick(k);
      return mk(`화살표의 차례로, 일정한 규칙으로 도형을 돌렸어요. 어떤 규칙으로 돌린 것일까요?\n${fg('g414_row', 'h', ...seq.flatMap((x, i) => i ? ['a', gi(x, pal)] : [gi(x, pal)]))}`, turnF(ok), [0, 1, 2, 3].filter(j => j !== k).map(j => turnF(turnPick(j))), `뒤에 놓인 도형은 앞 도형의 위쪽 부분이 ${TOP[k]}으로 옮겨진 모양이에요. 그래서 ${turnTxt(...ok)} 돌리는 규칙이에요.`); },
    22: () => { const cards = sample([22, 25, 28, 52, 55, 58, 82, 85, 88], 4), d = pick(DIR), big = pick([false, false, true]);
      const f = n => { const a = Math.floor(n / 10), b = n % 10; return isLR(d) ? MIR[b] * 10 + MIR[a] : MIR[a] * 10 + MIR[b]; };
      const so = cards.slice().sort((x, y) => f(x) - f(y)), ok = big ? so[3] : so[0];
      return mk(`디지털 숫자(전자시계에 나오는 숫자)로 만든 수 카드가 있어요.\n카드를 ${d}으로 뒤집었을 때 가장 ${big ? '큰' : '작은'} 수가 되는 카드는 어느 것일까요?`, fg('g414_seg', ok), cards.filter(v => v !== ok).map(v => fg('g414_seg', v)), `디지털 숫자를 ${d}으로 뒤집으면 2는 5, 5는 2, 8은 8이 ${isLR(d) ? '되고 숫자의 순서도 바뀌어요' : '돼요'}. ${cards.map(v => `${v}→${f(v)}`).join(', ')}이므로 가장 ${big ? '큰' : '작은'} 수 ${J(f(ok), '이', '가')} 되는 카드는 ${Y(ok)}.`); },
    23: () => { const [nm, g] = pick([['7', [[1, 1, 1], [0, 0, 1], [0, 0, 1]]], ['4', [[1, 0, 1], [1, 1, 1], [0, 0, 1]]], ['1', [[1, 1, 0], [0, 1, 0], [1, 1, 1]]]]), cw = pick([true, false]), deg = pick([90, 180, 270]), k = turnK(cw, deg), a = rotN(g, k), pal = one();
      return figQ(`모눈에 그린 숫자 ${J(nm, '을', '를')} 그림의 화살표와 같이 돌렸어요. 돌렸을 때의 모양은 어느 것일까요?\n${turnFig(g, pal, cw, deg)}`, a, [1, 2, 3].map(j => rotN(g, k + j)), pal, `화살표는 ${turnTxt(cw, deg)} 돌리라는 뜻이에요. 그렇게 돌리면 숫자의 위쪽 부분이 ${TOP[k]}으로 가요.`); },
    24: () => { const x = pick([6, 9]), y = pick([1, 2, 5, 8]), [a, b] = shuffle([x, y]), n = a * 10 + b, ans = HALF[b] * 10 + HALF[a], cw = pick([true, false]);
      return mk(`디지털 숫자(전자시계에 나오는 숫자)로 쓴 수 카드를 ${turnTxt(cw, 180)} 돌리면 어떤 카드가 될까요?\n${fg('g414_row', 'h', `s:${n}`, `t:${cw ? 'c' : 'a'}:180`)}`, fg('g414_seg', ans), [HALF[a] * 10 + HALF[b], b * 10 + a, n, HALF[b] * 10 + a, b * 10 + HALF[a]].map(v => fg('g414_seg', v)), `디지털 숫자를 180°만큼 돌리면 6은 9, 9는 6 모양이 되고 1, 2, 5, 8은 그대로예요. 숫자의 순서도 바뀌므로 ${J(n, '은', '는')} ${J(ans, '이', '가')} 돼요.`); },
    25: () => { const ci = R(0, 3), h = pick(imgs(TET[ci])), H = 4, W = 5, r0 = R(0, H - h.length), c0 = R(0, W - h[0].length), board = Array.from({ length: H }, () => Array(W).fill(1));
      h.forEach((row, r) => row.forEach((v, c) => { if (v) board[r0 + r][c0 + c] = 0; }));
      const piece = rotN(h, R(1, 3)), okP = box3(piece), others = TET.filter((_, i) => i !== ci).map(t => box3(pick(imgs(t))));
      let back = 0; while (back < 3 && key(rotN(piece, back)) !== key(h)) back++;   // 조각을 시계 방향으로 몇 번 돌리면 빈 곳과 같아지는지
      return figQ(`보라색 조각들로 직사각형을 만들고 있어요. 흰 빈 곳에 꼭 맞게 채워질 모양 조각은 어느 것일까요? (조각은 돌려서 넣을 수 있어요.)\n${fg('g414_big', key(board), 'p', 0)}`, okP, others, 'g', back ? `빈 곳은 네 칸이에요. 정답 조각을 시계 방향으로 ${back * 90}°만큼 돌리면 빈 곳의 모양과 같아져서 꼭 맞게 들어가요.` : '빈 곳은 네 칸이에요. 정답 조각은 빈 곳의 모양과 같아서 그대로 밀어 넣으면 꼭 맞아요.'); },
    26: () => { if (R(0, 1)) { const d = pick(DIR), s = sample(['para', 'tri', 'circle', 'r5', 'rect', 'heart', 'r6', 'trap', 'rhom', 'semi'], 3);
        return mk(`다음 중 ${d}으로 밀었을 때 모양이 변하는 도형은 어느 것일까요?`, '없어요', s.map(k => fg('shape', k)), '도형을 어느 방향으로 밀어도 모양은 변하지 않고 위치만 바뀌어요. 그래서 밀었을 때 모양이 변하는 도형은 없어요.'); }
      const d = pick(DIR), lr = isLR(d), ok = pick(lr ? ['A', 'H', 'M', 'T', 'U', 'V', 'W', 'X', 'Y'] : ['C', 'D', 'E', 'H', 'X']), w = sample(lr ? ['F', 'G', 'J', 'L', 'P', 'R', 'N', 'S', 'Z', 'C', 'D', 'E'] : ['A', 'F', 'G', 'J', 'L', 'M', 'P', 'R', 'T', 'U', 'V', 'W', 'Y'], 3);
      return mk(`알파벳 글자 카드가 있어요. 다음 중 ${d}으로 뒤집어도 처음과 모양이 같은 글자는 어느 것일까요?`, ok, w, `${d}으로 뒤집으면 ${swapTxt(d)}이 서로 바뀌어요. ${J(ok, '은', '는')} ${swapTxt(d)}의 모양이 같아서 뒤집어도 처음 모양과 같아요.`); },
    28: () => { const t = tile(), pal = two(), how = pick(['돌리기', '뒤집기']);
      const blk = how === '돌리기' ? vcat(hcat(t, rotN(t, 1)), hcat(rotN(t, 3), rotN(t, 2))) : vcat(hcat(t, fLR(t)), hcat(fUD(t), rotN(t, 2))), ok = `${how}, 밀기`;
      return mk(`왼쪽 모양 4개로 네모난 묶음을 만들고(㉠), 그 묶음을 오른쪽에 똑같이 하나 더 놓아(㉡) 오른쪽 무늬를 만들었어요. ㉠, ㉡에 이용한 방법을 차례로 쓴 것은 어느 것일까요?\n${fg('g414_row', 'h', `m:${key(t)}:${pal}`, 'a', `m:${key(hcat(blk, blk))}:${pal}`)}`, ok, ['돌리기, 밀기', '뒤집기, 밀기', '밀기, 돌리기', '밀기, 뒤집기', '밀기, 밀기'].filter(s => s !== ok), how === '돌리기' ? '왼쪽 모양을 시계 방향으로 90°만큼씩 돌려 가며 묶음을 만들고, 그 묶음을 오른쪽으로 밀어서 무늬를 만들었어요.' : '왼쪽 모양을 오른쪽과 아래쪽으로 뒤집어 묶음을 만들고, 그 묶음을 오른쪽으로 밀어서 무늬를 만들었어요.'); },
    29: () => { const t = tile(), pal = two(), how = pick(['밀기', '밀기', '돌리기', '뒤집기']);
      const seq = how === '밀기' ? [t, t, t, t] : how === '돌리기' ? [0, 1, 2, 3].map(k => rotN(t, k)) : [t, fLR(t), t, fLR(t)];
      const why = { 밀기: '모양이 하나도 바뀌지 않고 위치만 옮겨졌어요. 밀기는 도형의 모양이 바뀌지 않아요. 그래서 밀기를 이용한 것이에요.', 돌리기: '모양이 시계 방향으로 90°만큼씩 돌아가며 놓여 있어요. 그래서 돌리기를 이용한 것이에요.', 뒤집기: '옆 모양과 왼쪽, 오른쪽이 서로 바뀌어 있어요. 그래서 뒤집기를 이용한 것이에요.' }[how];
      return mk(`맨 왼쪽 모양을 한 가지 방법으로 움직여 가며 오른쪽으로 이어 붙여 무늬를 만들었어요. 어떤 방법을 이용한 것일까요?\n${fg('g414_row', 'h', `m:${key(hcat(...seq))}:${pal}`)}`, how, ['밀기', '돌리기', '뒤집기', pick(['접기', '자르기', '겹치기'])].filter(s => s !== how), why); },
    30: () => { const t = tile(), pal = two(), [h1, h2] = pick([['돌리기', '밀기'], ['돌리기', '밀기'], ['돌리기', '뒤집기'], ['뒤집기', '밀기'], ['뒤집기', '뒤집기'], ['밀기', '뒤집기']]);
      const top = hcat(t, h1 === '돌리기' ? rotN(t, 1) : h1 === '뒤집기' ? fLR(t) : t), bot = h2 === '밀기' ? top : fUD(top), ok = `${h1}, ${h2}`;
      const all = ['밀기', '돌리기', '뒤집기'].flatMap(a => ['밀기', '뒤집기'].map(b => `${a}, ${b}`)).filter(s => s !== ok);
      const e1 = { 돌리기: '왼쪽 모양을 시계 방향으로 90°만큼 돌려', 뒤집기: '왼쪽 모양을 오른쪽으로 뒤집어', 밀기: '왼쪽 모양을 오른쪽으로 밀어' }[h1], e2 = h2 === '밀기' ? '윗줄을 아래쪽으로 밀어' : '윗줄을 아래쪽으로 뒤집어';
      return mk(`왼쪽 모양을 움직여 오른쪽에 하나 더 놓아 윗줄을 만들고(㉠), 윗줄을 통째로 움직여 아랫줄을 만들어(㉡) 오른쪽 무늬를 꾸몄어요. ㉠, ㉡에 이용한 방법을 차례로 쓴 것은 어느 것일까요?\n${fg('g414_row', 'h', `m:${key(t)}:${pal}`, 'a', `m:${key(vcat(top, bot))}:${pal}`)}`, ok, shuffle(all), `${e1} 윗줄을 만들고, ${e2} 아랫줄을 만들었어요. 그래서 차례로 ${Y(ok)}.`); }
  });
  const META = { 1: ['점의 이동', 90], 2: ['점의 이동', 97], 3: ['점의 이동', 96], 4: ['평면도형을 밀기', 93], 5: ['평면도형을 밀기', 90], 6: ['평면도형을 밀기', 93], 7: ['평면도형을 여러 번 밀기', 92], 8: ['평면도형을 여러 번 밀기', 85], 9: ['평면도형을 여러 번 밀기', 92], 10: ['평면도형을 뒤집기', 79],
    11: ['평면도형을 뒤집기', 84], 12: ['평면도형을 뒤집기', 93], 13: ['평면도형을 여러 번 뒤집기', 77], 14: ['평면도형을 여러 번 뒤집기', 82], 15: ['평면도형을 돌리기', 86], 16: ['평면도형을 돌리기', 77], 17: ['평면도형을 돌리기', 70], 18: ['평면도형 돌리기의 응용', 83], 19: ['도형을 움직인 방법 설명하기', 80], 20: ['도형을 움직인 방법 설명하기', 92],
    21: ['도형을 움직인 방법 설명하기', 86], 22: ['숫자를 움직였을 때 나타나는 수 구하기', 88], 23: ['숫자를 움직였을 때 나타나는 수 구하기', 86], 24: ['숫자를 움직였을 때 나타나는 수 구하기', 92], 25: ['조각으로 직사각형 만들기', 96], 26: ['움직여도 모양이 변하지 않는 도형', 92], 27: ['규칙적인 무늬 만들기', 80], 28: ['무늬를 만든 규칙 알아보기', 63], 29: ['무늬를 만든 규칙 알아보기', 92], 30: ['무늬를 만든 규칙 알아보기', 63] };
  return C.unit({ unit: '평면도형의 이동', key: '4-1-3', max: 360, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_1_4;
