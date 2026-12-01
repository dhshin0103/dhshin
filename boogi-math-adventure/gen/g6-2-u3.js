// 스쿨 go 문제 생성기 — 초6 2학기 3단원 「공간과 입체」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-2] 03. 공간과 입체」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 모두 쌓기나무·사진 그림 문제라서 그림을 글과 이모지로 풀어 썼어요.
//  · 쌓은 모양: 「위에서 본 모양에 수를 쓴 것」을 숫자 칸(1️⃣2️⃣3️⃣, 빈 자리 ⬜)으로, 한 줄에 한 가로줄씩 적어요. 아래쪽이 앞, 오른쪽이 옆이에요.
//  · 위·앞·옆에서 본 모양과 층별 모양: 🟦(쌓기나무)·⬜(빈칸) 칸 그림, 또는 「왼쪽부터 1층, 2층, 3층」 같은 말로 적어요.
//  · 앞에서 본 모양 = 세로줄마다 가장 큰 수, 옆(오른쪽)에서 본 모양 = 가로줄마다 가장 큰 수(앞줄이 왼쪽)로 코드가 계산해요.
//  · 보기가 그림인 문제는 문제 글에 ㉮~㉱ 그림 4개를 2개씩 나란히 놓고, 보기는 기호로 골라요.
const GEN_6_2_3 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const E = '⬜', B = '🟦', Q = '❓', SP = '　', LAB = ['㉮', '㉯', '㉰', '㉱'];
  const KC = n => n ? `${n}️⃣` : E;   // 1️⃣ 2️⃣ 3️⃣
  const tryQ = f => { for (let i = 0; i < 2000; i++) { const r = f(); if (r) return r; } throw new Error('문제를 만들지 못했어요'); };

  // ---------- 쌓은 모양 (h[가로줄][세로줄], 0번 가로줄이 맨 뒤) ----------
  const sum = h => h.flat().reduce((x, y) => x + y, 0);
  const cnt = g => g.flat().filter(v => v).length;
  const front = h => h[0].map((_, c) => Math.max(...h.map(r => r[c])));
  const side = h => h.map(r => Math.max(...r)).reverse();
  const flo = (h, k) => h.map(r => r.map(v => v >= k ? 1 : 0));
  const mirror = g => g.map(r => r.slice().reverse()), flip = g => g.slice().reverse().map(r => r.slice());
  const trans = g => g[0].map((_, c) => g.map(r => r[c]));
  const hts = a => `왼쪽부터 ${a.map(v => `${v}층`).join(', ')}`;
  const numC = h => h.map(r => r.map(KC)), shpC = (g, b = B) => g.map(r => r.map(v => v ? b : E));
  const viewC = (a, H = 3) => range(1, H).reverse().map(lv => a.map(v => v >= lv ? B : E));
  const txt = b => b.map(r => r.join('')).join('\n');
  const conn = cs => { if (!cs.length) return false; const S = new Set(cs.map(c => c.join())), st = [cs[0]], seen = new Set([cs[0].join()]);
    while (st.length) { const [r, c] = st.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const k = [r + dr, c + dc].join(); if (S.has(k) && !seen.has(k)) { seen.add(k); st.push([r + dr, c + dc]); } }); }
    return seen.size === cs.length; };
  const cellsOf = g => g.flatMap((r, i) => r.map((v, j) => v ? [i, j] : null)).filter(Boolean);
  // 무작위로 쌓기: 이어져 있고, 빈 가로줄·세로줄이 없고, 가장 높은 층이 mx층
  const G = (nr, nc, mx, o = {}) => { const { lo = 3, hi = nr * nc, cap = 16 } = o;
    for (;;) { const h = range(1, nr).map(() => range(1, nc).map(() => Math.random() < 0.72 ? pick(mx === 3 ? [1, 1, 1, 2, 2, 3] : [1, 1, 2]) : 0)), cs = cellsOf(h);
      if (cs.length < lo || cs.length > hi || !conn(cs) || sum(h) > cap || Math.max(...h.flat()) !== mx) continue;
      if (h.some(r => !r.some(v => v)) || h[0].some((_, c) => !h.some(r => r[c]))) continue;
      return h; } };
  const toggles = (g, only) => shuffle(cellsOf(only || g.map(r => r.map(() => 1))).map(([i, j]) => g.map((r, a) => r.map((v, b) => a === i && b === j ? (v ? 0 : 1) : v)))).filter(x => cnt(x) > 0);
  const changes = h => shuffle(cellsOf(h).flatMap(([i, j]) => [1, 2, 3].filter(v => v !== h[i][j]).map(nv => h.map((r, a) => r.map((v, b) => a === i && b === j ? nv : v)))));
  const tweaks = a => shuffle(a.flatMap((v, i) => [v - 1, v + 1].filter(x => x >= 1 && x <= 3).map(x => a.map((y, j) => j === i ? x : y))));
  const rev = a => a.slice().reverse();

  // ---------- 그림 나란히 놓기 ----------
  const padB = (b, H, W) => { const o = b.map(r => r.concat(Array(W - r.length).fill(E))); while (o.length < H) o.push(Array(W).fill(E)); return o; };
  const beside = (bs, labs) => { const H = Math.max(...bs.map(b => b.length)), W = Math.max(...bs.map(b => b[0].length)), P = bs.map(b => padB(b, H, W));
    const rows = range(0, H - 1).map(r => P.map(b => b[r].join('')).join(SP));
    return (labs ? [labs.map((l, i) => i < labs.length - 1 ? l + SP.repeat(Math.max(1, W + 2 - l.length)) : l).join('')] : []).concat(rows).join('\n'); };
  // 그림 보기 4개(㉮~㉱)를 문제 글에 넣고 기호로 고르기. ans: 정답 그림, wrongs: 오답 그림 후보(앞에서부터 겹치지 않는 3개)
  const ask = (pre, post, ans, wrongs, e) => { const all = [ans, ...wrongs], H = Math.max(...all.map(b => b.length)), W = Math.max(...all.map(b => b[0].length)), P = all.map(b => padB(b, H, W));
    const seen = new Set([txt(P[0])]), Wr = []; for (const w of P.slice(1)) { if (!seen.has(txt(w))) { seen.add(txt(w)); Wr.push(w); } }
    if (Wr.length < 3) return null;
    const ord = shuffle([P[0], ...Wr.slice(0, 3)]), a = ord.indexOf(P[0]);
    return { q: `${pre}\n${beside(ord.slice(0, 2), LAB.slice(0, 2))}\n${beside(ord.slice(2), LAB.slice(2))}\n${post}`, c: LAB.slice(), a, e: e(LAB[a]) }; };
  const TOP = '쌓기나무로 쌓은 모양을 위에서 본 모양에 수를 썼어요. (수는 그 자리에 쌓은 쌓기나무의 개수, ⬜는 빈 자리예요.';
  const INTRO = `${TOP} 아래쪽이 앞이에요.)`, INTRO2 = `${TOP} 아래쪽이 앞, 오른쪽이 옆이에요.)`;
  const gae = arr => arr.map(v => `${v}개`);

  // ---------- 한 층으로 붙여 만든 모양 (돌리거나 뒤집으면 같은 모양) ----------
  const norm = cs => { const mr = Math.min(...cs.map(c => c[0])), mc = Math.min(...cs.map(c => c[1])); return cs.map(([r, c]) => [r - mr, c - mc]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
  const pk = cs => cs.map(c => c.join('.')).join(' ');
  const oris = cs => { const out = {}; let cur = cs; for (let f = 0; f < 2; f++) { for (let i = 0; i < 4; i++) { cur = norm(cur.map(([r, c]) => [c, -r])); out[pk(cur)] = cur; } cur = norm(cur.map(([r, c]) => [r, -c])); } return Object.values(out); };
  const CMEMO = {}, canon = cs => { const k = pk(norm(cs)); return CMEMO[k] || (CMEMO[k] = oris(cs).map(pk).sort()[0]); };
  const polyC = (cs, b = B, cs2, b2) => { const all = cs.concat(cs2 || []), H = Math.max(...all.map(c => c[0])) + 1, W = Math.max(...all.map(c => c[1])) + 1, g = range(1, H).map(() => Array(W).fill(E));
    cs.forEach(([r, c]) => { g[r][c] = b; }); (cs2 || []).forEach(([r, c]) => { g[r][c] = b2; }); return g; };
  const TRI = { I: [[0, 0], [0, 1], [0, 2]], L: [[0, 0], [1, 0], [1, 1]] };
  const TET = { I: [[0, 0], [0, 1], [0, 2], [0, 3]], O: [[0, 0], [0, 1], [1, 0], [1, 1]], L: [[0, 0], [1, 0], [2, 0], [2, 1]], T: [[0, 0], [0, 1], [0, 2], [1, 1]], S: [[0, 1], [0, 2], [1, 0], [1, 1]] };
  const grow = cs => { const S = new Set(cs.map(c => c.join())), out = {}; cs.forEach(([r, c]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (!S.has([r + dr, c + dc].join())) { const n = norm(cs.concat([[r + dr, c + dc]])); out[canon(n)] = n; } })); return out; };
  const PENT = Object.values(Object.values(TET).reduce((acc, t) => Object.assign(acc, grow(t)), {})).filter(p => Math.max(...p.map(c => c[0])) < 4 && Math.max(...p.map(c => c[1])) < 4);   // 한 줄짜리(5칸)는 빼요 → 11가지
  const reach = (p, base) => p.some((_, i) => { const rest = p.filter((_, j) => j !== i); return conn(rest) && canon(rest) === canon(base); });
  const rnd = cs => pick(oris(cs));
  const FLAT = n => `쌓기나무 ${n}개를 한 층으로 붙여서 만든 모양이에요. (🟦는 쌓기나무예요.)`;
  // 같은 모양 찾기 (25, 26번)
  const sameQ = (pool, n) => () => tryQ(() => { const t = pick(pool.filter(p => oris(p).length > 1)), [o1, o2] = sample(oris(t), 2);
    return ask(`${FLAT(n)}\n${txt(polyC(o1))}`, '이 모양을 돌리거나 뒤집었을 때 같은 모양이 되는 것은 어느 것일까요?', polyC(o2), sample(pool.filter(p => p !== t), 3).map(p => polyC(rnd(p))),
      l => `${J(l, '은', '는')} 주어진 모양을 돌리거나 뒤집은 모양이에요. 나머지는 쌓기나무가 붙은 자리가 달라서 돌리거나 뒤집어도 같은 모양이 되지 않아요.`); });
  // 1개 더 붙여서 만들 수 없는 모양 (27, 28번)
  const addQ = (bases, pool, n) => () => tryQ(() => { const base = pick(bases), ok = pool.filter(p => reach(p, base)), no = pool.filter(p => !reach(p, base));
    if (ok.length < 3 || !no.length) return null;
    return ask(`${FLAT(n)}\n${txt(polyC(rnd(base)))}\n이 모양에 쌓기나무 1개를 더 붙여서 한 층짜리 모양을 만들었어요. (돌리거나 뒤집어서 같으면 같은 모양이에요.)`, '만들 수 없는 모양은 어느 것일까요?', polyC(rnd(pick(no))), sample(ok, 3).map(p => polyC(rnd(p))),
      l => `${l}에서는 쌓기나무 1개를 어디에서 빼도 처음 모양이 되지 않아요. 나머지는 처음 모양에 쌓기나무 1개를 붙여서 만들 수 있어요.`); });
  // 두 모양 붙이기 (29, 30번)
  const PIECE = [TET.L, TET.T, TET.S, TET.O];
  const place = (A, Bp, tight) => tryQ(() => { const a = rnd(A), dr = R(-3, 3), dc = R(-3, 3), b = rnd(Bp).map(([r, c]) => [r + dr, c + dc]), ka = new Set(a.map(c => c.join()));
    if (b.some(c => ka.has(c.join()))) return null; const u = a.concat(b); if (!conn(u)) return null;
    const mr = Math.min(...u.map(c => c[0])), mc = Math.min(...u.map(c => c[1])), sh = cs => cs.map(([r, c]) => [r - mr, c - mc]), a2 = sh(a), b2 = sh(b);
    const mxr = Math.max(...a2.concat(b2).map(c => c[0])), mxc = Math.max(...a2.concat(b2).map(c => c[1]));
    if (mxr > 3 || mxc > 3 || (tight && (mxr + 1) * (mxc + 1) > 12)) return null;
    return { a: a2, b: b2 }; });
  const parts = u => { const out = []; for (let m = 0; m < 256; m++) { if (!(m & 1)) continue; const s = u.filter((_, i) => m >> i & 1), t = u.filter((_, i) => !(m >> i & 1)); if (s.length === 4 && conn(s) && conn(t)) out.push([s, t]); } return out; };
  const pairKey = (x, y) => [canon(x), canon(y)].sort().join('|');
  const TWO = (A, Bp) => `쌓기나무를 4개씩 한 층으로 붙여서 만든 두 가지 모양이에요.\n${beside([polyC(rnd(A), '🟥'), polyC(rnd(Bp), B)])}`;

  // ---------- 방향 (1, 2번) ----------
  const OBJ = [{ n: '사과', e: '🍎' }, { n: '귤', e: '🍊' }, { n: '곰 인형', e: '🧸' }, { n: '시계', e: '⏰' }, { n: '축구공', e: '⚽' }, { n: '책', e: '📕' }, { n: '모자', e: '🧢' }, { n: '자동차', e: '🚗' }, { n: '컵', e: '🥤' }, { n: '선물 상자', e: '🎁' }];
  const DIR = ['앞쪽', '뒤쪽', '왼쪽', '오른쪽'];
  const table = () => { const o = sample(OBJ, 4);   // o[0] 앞, o[1] 뒤, o[2] 왼쪽, o[3] 오른쪽
    return { o, pre: `탁자 한가운데에 꽃병(🏺)이 있고, 꽃병 둘레에 물건 4개가 놓여 있어요. 탁자를 위에서 본 그림이에요. (아래쪽이 앞이에요.)\n${E}${o[1].e}${E}\n${o[2].e}🏺${o[3].e}\n${E}${o[0].e}${E}` }; };
  // 줄마다 말로 (10, 13번)
  const rowsWords = h => { const nm = h.length === 2 ? ['뒷줄', '앞줄'] : ['뒷줄', '가운데 줄', '앞줄']; return h.map((r, i) => `${nm[i]}: 왼쪽부터 ${gae(r).join(', ')}`).join('\n'); };
  const zeroNote = h => h.flat().includes(0) ? ' (0개는 빈 자리예요.)' : '';
  // 위·앞·옆에서 본 모양으로 개수 구하기 (17, 18번)
  const PAT = [[[0, 0], [0, 1], [1, 1], [1, 2]], [[0, 1], [0, 2], [1, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 1]], [[0, 1], [1, 0], [1, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [1, 2]], [[0, 2], [1, 0], [1, 1], [1, 2]], [[0, 0], [0, 1], [0, 2], [1, 0]], [[0, 0], [0, 1], [0, 2], [1, 2]]];
  const SYM = ['㉠', '㉡', '㉢', '㉣'];
  const fourQ = emo => () => tryQ(() => { const cs = pick(PAT), v = cs.map(() => R(1, 3)), mkH = t => { const h = [[0, 0, 0], [0, 0, 0]]; cs.forEach(([r, c], i) => { h[r][c] = t[i]; }); return h; };
    const h = mkH(v), f = front(h), s = side(h); let n = 0;
    for (let m = 0; m < 81; m++) { const t = [m % 3 + 1, Math.floor(m / 3) % 3 + 1, Math.floor(m / 9) % 3 + 1, Math.floor(m / 27) + 1], g = mkH(t); if (front(g).join() === f.join() && side(g).join() === s.join()) n++; }
    if (n !== 1 || new Set(v).size < 2) return null;
    const top = [[E, E, E], [E, E, E]]; cs.forEach(([r, c], i) => { top[r][c] = SYM[i]; });
    const fmt = t => `${t.join(', ')}, ${t.reduce((x, y) => x + y, 0)}`, sw = [];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (v[i] !== v[j]) { const t = v.slice(); t[i] = v[j]; t[j] = v[i]; sw.push(fmt(t)); }
    const views = emo ? `앞에서 본 모양\n${txt(viewC(f))}\n옆에서 본 모양\n${txt(viewC(s))}` : `앞에서 본 모양: ${hts(f)}\n옆에서 본 모양: ${hts(s)}`;
    return mk(`쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이에요.\n위에서 본 모양 (아래쪽이 앞, 오른쪽이 옆이에요.)\n${txt(top)}\n${views}\n㉠, ㉡, ㉢, ㉣ 자리에 쌓인 쌓기나무의 수와 똑같은 모양으로 쌓는 데 필요한 쌓기나무의 수를 차례로 쓴 것은 어느 것일까요?`,
      fmt(v), shuffle(sw.concat(tweaks(v).map(fmt))).concat([`${v.join(', ')}, ${sum(h) + 1}`]),
      `앞에서 본 모양은 세로줄마다, 옆에서 본 모양은 가로줄마다 가장 높은 층을 나타내요. 두 모양에 모두 맞게 쌓으면 ${SYM.map((x, i) => `${x} ${v[i]}개`).join(', ')}예요. 필요한 쌓기나무는 ${v.join(' + ')} = ${sum(h)}(개)예요.`); });
  // 층별 모양 → 개수 (21, 22번)
  const floors = h => beside([1, 2, 3].map(k => shpC(flo(h, k))), ['1층', '2층', '3층']);
  const FLO = '(🟦는 쌓기나무가 있는 자리예요. 아래쪽이 앞이에요.)';
  const floorSum = (nr, lo, extra) => () => { const h = G(nr, 3, 3, { lo }), n = [1, 2, 3].map(k => cnt(flo(h, k))), t = sum(h);
    return mk(`쌓기나무로 쌓은 모양을 층별로 나타낸 모양이에요. ${FLO}\n${floors(h)}\n똑같은 모양으로 쌓는 데 필요한 쌓기나무는 모두 몇 개일까요?`, `${t}개`,
      gae((extra ? [n[0] + n[1], n[0] + n[2]] : []).concat(shuffle([t - 1, t + 1, t - 2, t + 2]), [t + 3])),
      `1층에 ${n[0]}개, 2층에 ${n[1]}개, 3층에 ${n[2]}개이므로 필요한 쌓기나무는 ${n.join(' + ')} = ${t}(개)예요.`); };
  // 뒤에 숨겨진 쌓기나무 (7, 8번): 맨 뒷줄 한 자리의 수를 가려요
  const hidden = () => tryQ(() => { const h = G(pick([2, 3]), 3, 3, { lo: 4, cap: 13 }), c = pick([0, 1, 2].filter(j => h[0][j])); if (c === undefined) return null;
    const m = Math.max(0, ...h.slice(1).map(r => r[c])), S = sum(h) - h[0][c], g = numC(h); g[0][c] = Q;
    return { h, c, m, S, pic: txt(g) }; });
  const HID = `${TOP} 아래쪽이 앞이에요.)`;

  const T = {
    1: () => { const { o, pre } = table(), i = R(0, 3);
      return mk(`${pre}\n탁자를 한쪽에서 찍은 사진에 ${J(o[i].n, '이', '가')} 꽃병 앞에 가장 가깝게 보여요. 어느 쪽에서 찍은 사진일까요?`, DIR[i], DIR.filter((_, k) => k !== i),
        `${J(o[i].n, '은', '는')} 꽃병의 ${DIR[i]}에 놓여 있어요. ${J(o[i].n, '이', '가')} 가장 가깝게 보이려면 ${DIR[i]}에서 찍어야 해요.`); },
    2: () => { const { o, pre } = table(), d = R(0, 3), left = Math.random() < 0.5, L = [2, 3, 1, 0][d], Rt = [3, 2, 0, 1][d], nm = x => `${x.e} ${x.n}`, a = left ? L : Rt;
      return mk(`${pre}\n탁자의 ${DIR[d]}에서 찍은 사진에서 꽃병의 ${left ? '왼쪽' : '오른쪽'}에 보이는 물건은 어느 것일까요?`, nm(o[a]), o.filter((_, k) => k !== a).map(nm),
        `${DIR[d]}에서 보면 ${J(o[d].n, '이', '가')} 꽃병 앞에 가장 가깝게 보여요. 그리고 꽃병의 왼쪽에는 ${o[L].n}, 오른쪽에는 ${J(o[Rt].n, '이', '가')} 보여요.`); },
    3: () => tryQ(() => { const nr = pick([2, 3]), h = G(nr, 3, 2, { hi: nr * 3 - 1 }), top = flo(h, 1);
      return ask(`${INTRO}\n${txt(numC(h))}`, '이 모양을 위에서 본 모양은 어느 것일까요? (🟦는 쌓기나무가 보이는 자리예요.)', shpC(top), toggles(top).map(g => shpC(g)),
        l => `위에서 본 모양은 1층에 쌓은 쌓기나무의 모양과 같아요. 수가 쓰인 ${cnt(top)}자리에 모두 쌓기나무가 보이므로 ${Y(l)}.`); }),
    4: () => tryQ(() => { const h = G(3, 3, 3, { hi: 8, cap: 18 }), top = flo(h, 1), f2 = flo(h, 2);
      return ask(`${INTRO}\n${txt(numC(h))}`, '이 모양을 위에서 본 모양은 어느 것일까요? (🟦는 쌓기나무가 보이는 자리예요.)', shpC(top), shuffle([f2, mirror(top), flip(top), mirror(f2)]).concat(toggles(top)).map(g => shpC(g)),
        l => `위에서 본 모양은 1층에 쌓은 쌓기나무의 모양과 같아요. 수가 2나 3인 자리뿐 아니라 1인 자리에도 쌓기나무가 보이므로 ${Y(l)}.`); }),
    5: () => layer2(G(2, 3, 2, { lo: 4 })),
    6: () => layer2(G(3, 3, 2, { lo: 5, hi: 8 })),
    7: () => tryQ(() => { const { m, S, pic } = hidden(), big = Math.random() < 0.5; if (m < 2) return null; const ans = big ? S + m : S + 1;
      return mk(`${HID}\n${pic}\n❓ 자리에도 쌓기나무가 있는데 수가 지워졌어요. 이 모양을 앞에서 본 모양은 ${hts(front1(pic, m))}이에요.\n쌓기나무가 가장 ${big ? '많을' : '적을'} 때 쌓기나무는 모두 몇 개일까요?`, `${ans}개`,
        gae([big ? S + 1 : S + m].concat(shuffle([S, S + m + 1, ans - 1, ans + 1, S + 2, S + m - 1]))),
        `❓와 같은 세로줄은 앞에서 보면 ${m}층이므로 ❓ 자리에는 1개부터 ${m}개까지 쌓을 수 있어요. 수가 쓰인 자리의 쌓기나무는 ${S}개이므로 가장 ${big ? `많을 때는 ${S} + ${m}` : `적을 때는 ${S} + 1`} = ${ans}(개)예요.`); }),
    8: () => tryQ(() => { const { m, pic } = hidden(), amb = m >= 2 && (m === 3 || Math.random() < 0.55), v = amb ? m : pick(range(m + 1, 3)), list = n => gae(range(1, n)).join(', ');
      const ans = amb ? list(m) : `${v}개`;
      return mk(`${HID}\n${pic}\n❓ 자리에도 쌓기나무가 있는데 수가 지워졌어요. 이 모양을 앞에서 본 모양은 ${hts(front1(pic, v))}이에요.\n❓ 자리에 쌓인 쌓기나무의 개수가 될 수 있는 것을 모두 쓴 것은 어느 것일까요?`, ans,
        shuffle(['1개', '2개', '3개', '1개, 2개', '2개, 3개', '1개, 2개, 3개']),
        amb ? `❓와 같은 세로줄은 앞에서 보면 ${m}층인데, 같은 세로줄에 이미 ${m}개를 쌓은 자리가 있어요. 그래서 ❓ 자리에는 ${J(ans, '이', '가')} 모두 될 수 있어요.`
          : `❓와 같은 세로줄은 앞에서 보면 ${v}층인데, ${m ? `같은 세로줄의 다른 자리에는 ${m}개까지만 쌓여 있어요` : '그 세로줄에는 ❓ 자리만 있어요'}. 그래서 ❓ 자리에는 꼭 ${v}개를 쌓아야 해요.`); }),
    9: () => tryQ(() => { const h = G(3, 3, 3, { cap: 18 }), s = side(h), f = front(h);
      return ask(`${INTRO2}\n${txt(numC(h))}`, '이 모양을 옆(오른쪽)에서 본 모양은 어느 것일까요?', viewC(s), shuffle([f, rev(s), rev(f)]).concat(tweaks(s)).map(a => viewC(a)),
        l => `옆에서 본 모양은 가로줄마다 가장 높은 층을 그려요. 오른쪽 옆에서 보면 앞줄이 왼쪽에 보이므로 ${hts(s)}으로 그린 ${Y(l)}.`); }),
    10: () => { const h = G(3, pick([2, 3]), 3, { cap: 18 }), s = side(h), f = front(h);
      return mk(`쌓기나무를 세 줄로 쌓았어요. 각 자리에 쌓은 쌓기나무의 개수예요.${zeroNote(h)}\n${rowsWords(h)}\n이 모양을 옆(오른쪽)에서 본 모양을 바르게 나타낸 것은 어느 것일까요?`, hts(s),
        shuffle([rev(s), f, rev(f)]).concat(tweaks(s)).map(hts),
        `옆에서 본 모양은 가로줄마다 가장 높은 층과 같아요. 오른쪽 옆에서 보면 앞줄이 왼쪽에 보이므로 앞줄, 가운데 줄, 뒷줄의 차례로 ${s.map(v => `${v}층`).join(', ')}이에요.`); },
    11: () => sideToBuild(2),
    12: () => sideToBuild(3),
    13: () => tryQ(() => { const h = G(2, 3, 3, { lo: 4 });
      return ask(`쌓기나무를 두 줄로 쌓았어요. 각 자리에 쌓은 쌓기나무의 개수예요.${zeroNote(h)}\n${rowsWords(h)}`, '위에서 본 모양에 각 자리에 쌓인 쌓기나무의 개수를 바르게 쓴 것은 어느 것일까요? (⬜는 빈 자리, 아래쪽이 앞이에요.)', numC(h),
        shuffle([flip(h), mirror(h), flip(mirror(h))]).concat(changes(h)).map(numC),
        l => `위에서 본 모양에서 아래쪽이 앞이므로 뒷줄의 수를 윗줄에, 앞줄의 수를 아랫줄에 왼쪽부터 차례로 써요. 바르게 쓴 것은 ${Y(l)}.`); }),
    14: () => tryQ(() => { const h = G(3, 3, 3, { cap: 18 }), col = trans(h), nm = ['왼쪽 줄', '가운데 줄', '오른쪽 줄'];
      return ask(`쌓기나무를 세로로 세 줄 쌓았어요. 각 자리에 쌓은 쌓기나무의 개수예요.${zeroNote(h)}\n${col.map((r, i) => `${nm[i]}: 뒤에서부터 ${gae(r).join(', ')}`).join('\n')}`, '위에서 본 모양에 각 자리에 쌓인 쌓기나무의 개수를 바르게 쓴 것은 어느 것일까요? (⬜는 빈 자리, 아래쪽이 앞이에요.)', numC(h),
        shuffle([col, mirror(h), flip(h)]).concat(changes(h)).map(numC),
        l => `왼쪽 줄의 수는 맨 왼쪽 세로줄에, 오른쪽 줄의 수는 맨 오른쪽 세로줄에 위(뒤)에서부터 차례로 써요. 바르게 쓴 것은 ${Y(l)}.`); }),
    15: () => { const h = G(3, 3, 3, { cap: 18 }), s = side(h), f = front(h);
      return mk(`${INTRO2}\n${txt(numC(h))}\n이 모양을 옆(오른쪽)에서 본 모양을 바르게 나타낸 것은 어느 것일까요?`, hts(s), shuffle([rev(s), f, rev(f)]).concat(tweaks(s)).map(hts),
        `옆에서 본 모양은 가로줄마다 가장 큰 수만큼의 층으로 보여요. 오른쪽 옆에서 보면 앞줄(맨 아랫줄)이 왼쪽에 보이므로 ${hts(s)}이에요.`); },
    16: () => tryQ(() => { const h = G(3, 3, 3, { cap: 18 }), s = side(h), f = front(h);
      return ask(`${INTRO2}\n${txt(numC(h))}`, '이 모양을 앞에서 본 모양은 어느 것일까요?', viewC(f), shuffle([s, rev(f), rev(s)]).concat(tweaks(f)).map(a => viewC(a)),
        l => `앞에서 본 모양은 세로줄마다 가장 큰 수만큼의 층으로 보여요. ${hts(f)}으로 그린 ${Y(l)}.`); }),
    17: fourQ(false),
    18: fourQ(true),
    19: () => floorShape(() => 2),
    20: () => floorShape(() => pick([1, 3])),
    21: floorSum(2, 4, false),
    22: floorSum(3, 6, true),
    23: () => tryQ(() => { const h = G(3, 3, 3, { hi: 8 });
      return ask(`쌓기나무로 쌓은 모양을 층별로 나타낸 모양이에요. ${FLO}\n${floors(h)}`, '위에서 본 모양에 각 자리에 쌓인 쌓기나무의 개수를 바르게 쓴 것은 어느 것일까요?', numC(h), changes(h).map(numC),
        l => `3층까지 있는 자리에 3, 2층까지만 있는 자리에 2, 1층에만 있는 자리에 1을 써요. 바르게 나타낸 것은 ${Y(l)}.`); }),
    24: () => tryQ(() => { const h = G(pick([2, 3]), 3, 3, { lo: 4 }), F = [1, 2, 3].map(k => flo(h, k)), n = F.map(cnt), CH = ['1층', '2층', '3층', '잘못 그린 층이 없어요'];
      const head = `${INTRO}\n${txt(numC(h))}\n이 모양을 층별로 나타냈어요. (🟦는 쌓기나무가 있는 자리예요.)`, tail = '잘못 그린 층은 어느 것일까요?', draw = fs => beside(fs.map(g => shpC(g)), ['1층', '2층', '3층']);
      if (Math.random() < 0.12) return { q: `${head}\n${draw(F)}\n${tail}`, c: CH, a: 3, e: `각 층에는 수가 그 층수 이상인 자리에만 쌓기나무가 있어요. 1층 ${n[0]}곳, 2층 ${n[1]}곳, 3층 ${n[2]}곳이 모두 바르게 그려져 있어요.` };
      const k = R(1, 3), add = cellsOf(h.map(r => r.map(v => v === k - 1 ? 1 : 0))), del = n[k - 1] > 1 ? cellsOf(F[k - 1]) : [], cand = add.map(c => [c, 1]).concat(del.map(c => [c, 0]));
      if (!cand.length) return null; const [[i, j], nv] = pick(cand), bad = F.map((g, x) => x === k - 1 ? g.map((r, a) => r.map((v, b) => a === i && b === j ? nv : v)) : g);
      return { q: `${head}\n${draw(bad)}\n${tail}`, c: CH, a: k - 1, e: `${k}층에는 수가 ${k} 이상인 자리에만 쌓기나무가 있어야 해요. 그런 자리는 ${n[k - 1]}곳인데 ${k}층 그림에는 ${n[k - 1] + (nv ? 1 : -1)}곳에 그렸으므로 잘못 그린 층은 ${k}층이에요.` }; }),
    25: sameQ(PENT, 5),
    26: sameQ(Object.values(TET), 4),
    27: addQ(Object.values(TRI), Object.values(TET), 3),
    28: addQ([TET.L, TET.T, TET.S], PENT, 4),
    29: () => tryQ(() => { const [A, Bp] = sample(PIECE, 2), { a, b } = place(A, Bp, true), key = pairKey(A, Bp), u = a.concat(b), half = [];
      for (let m = 0; m < 256; m++) { const s = u.filter((_, i) => m >> i & 1), t = u.filter((_, i) => !(m >> i & 1)); if (s.length === 4 && conn(s) && !(conn(t) && (pairKey(s, t) === key || !(m & 1)))) half.push([s, t, conn(t) ? 0 : 1]); }
      const bad = shuffle(half).sort((x, y) => x[2] - y[2]);   // 두 부분이 모두 이어진 것을 먼저 써요
      const col = ([s, t]) => { const sw = canon(s) === canon(Bp) || (canon(s) !== canon(A) && Math.random() < 0.5); return sw ? polyC(t, '🟥', s, B) : polyC(s, '🟥', t, B); };
      return ask(`${TWO(A, Bp)}\n이 두 모양을 붙여서 새로운 모양을 만들고, 어떻게 만들었는지 두 가지 색으로 나누어 칠했어요. (모양을 돌리거나 뒤집어도 돼요.)`, '두 모양으로 바르게 나누어 칠한 것은 어느 것일까요?', polyC(a, '🟥', b, B), bad.map(col),
        l => `${J(l, '은', '는')} 🟥 4개와 🟦 4개가 각각 주어진 두 모양을 돌리거나 뒤집은 모양이에요. 나머지는 색칠한 부분의 모양이 주어진 모양과 달라요.`); }),
    30: () => tryQ(() => { const [A, Bp] = sample(PIECE, 2), { a, b } = place(A, Bp), key = pairKey(A, Bp), seen = new Set(), bad = [];
      for (let i = 0; i < 60 && bad.length < 3; i++) { const [X, Yp] = [pick(PIECE), pick(PIECE)], p = place(X, Yp), u = p.a.concat(p.b), k = canon(u);
        if (seen.has(k) || parts(u).some(([s, t]) => pairKey(s, t) === key)) continue; seen.add(k); bad.push(polyC(u, '🟩')); }
      if (bad.length < 3) return null;
      return ask(`${TWO(A, Bp)}\n이 두 모양을 한 층으로 붙여서 새로운 모양을 만들려고 해요. (모양을 돌리거나 뒤집어도 돼요. 🟩는 쌓기나무예요.)`, '두 모양을 붙여서 만들 수 있는 모양은 어느 것일까요?', polyC(a.concat(b), '🟩'), bad,
        l => `${J(l, '은', '는')} 쌓기나무 4개짜리 🟥 모양과 🟦 모양으로 꼭 맞게 나눌 수 있어요. 나머지는 어떻게 나누어도 두 모양이 함께 나오지 않아요.`); })
  };
  // 1층·2층 개수로 전체 개수 구하기 (5, 6번)
  function layer2(h) { const a = cnt(h), b = cnt(flo(h, 2)), tri = (x, y) => `${x}, ${y}, ${x + y}`;
    return mk(`${INTRO}\n${txt(numC(h))}\n똑같은 모양으로 쌓는 데 필요한 쌓기나무의 개수를 구하려고 해요.\n「1층: ㉠개, 2층: ㉡개 → (쌓기나무의 개수) = ㉠ + ㉡ = ㉢(개)」\n㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, tri(a, b),
      shuffle([[a - 1, b], [a + 1, b], [a, b + 1], [a, b - 1], [a + 1, b + 1], [a - 1, b + 1], [a + 1, b - 1]].filter(([x, y]) => y >= 1 && x >= y)).map(([x, y]) => tri(x, y)),
      `1층에 쌓은 쌓기나무는 위에서 본 모양의 칸 수와 같은 ${a}개이고, 2층에 쌓은 쌓기나무는 수가 2인 자리의 수와 같은 ${b}개예요. 그래서 쌓기나무의 개수는 ${a} + ${b} = ${a + b}(개)예요.`); }
  // ❓ 세로줄의 층수만 v로 바꾼 「앞에서 본 모양」 (7, 8번)
  function front1(pic, v) { const rows = pic.split('\n').map(r => [...r.matchAll(/(\d)️⃣|⬜|❓/g)].map(m => m[1] ? +m[1] : m[0] === Q ? -1 : 0)), c = rows[0].indexOf(-1);
    return rows[0].map((_, j) => j === c ? v : Math.max(...rows.map(r => r[j]))); }
  // 옆에서 본 모양 → 쌓은 모양 (11, 12번)
  function sideToBuild(nc) { return tryQ(() => { const h = G(3, nc, 3, { cap: 18 }), s = side(h), ok = g => side(g).join() !== s.join();
    const cand = [flip(h)].concat(nc === 3 ? [h[0].map((_, r) => h.map((_, c) => h[2 - c][r]))] : [], range(1, 8).map(() => G(3, nc, 3, { cap: 18 }))).filter(ok);
    return ask(`쌓기나무로 쌓은 모양을 옆(오른쪽)에서 본 모양이에요.\n${txt(viewC(s))}\n㉮~㉱는 쌓은 모양을 위에서 본 모양에 수를 쓴 것이에요. (⬜는 빈 자리, 아래쪽이 앞, 오른쪽이 옆이에요.)`, '쌓은 모양이 될 수 있는 것은 어느 것일까요?', numC(h), cand.map(numC),
      l => `오른쪽 옆에서 보면 앞줄(맨 아랫줄)이 왼쪽에 보여요. 가로줄마다 가장 큰 수가 아랫줄부터 차례로 ${s.join(', ')}인 것은 ${Y(l)}.`); }); }
  // 층별 모양 고르기 (19, 20번)
  function floorShape(kf) { return tryQ(() => { const h = G(3, 3, 3, { hi: 8, cap: 18 }), k = kf(), g = flo(h, k); if (k === 2 && cnt(g) < 2) return null;
    const oth = [1, 2, 3].filter(x => x !== k).map(x => flo(h, x));
    return ask(`${INTRO}\n${txt(numC(h))}`, `이 모양의 ${k}층 모양은 어느 것일까요? (🟦는 쌓기나무가 있는 자리예요.)`, shpC(g), shuffle(oth.concat([mirror(g), flip(g)])).concat(toggles(g, flo(h, 1))).filter(x => cnt(x) > 0).map(x => shpC(x)),
      l => `${k}층에는 수가 ${k} 이상인 자리에만 쌓기나무가 있어요. 그런 자리는 ${cnt(g)}곳이므로 ${k}층 모양은 ${Y(l)}.`); }); }

  const META = { 1: ['어느 방향에서 본 것인지 알아보기', 97], 2: ['어느 방향에서 본 것인지 알아보기', 96], 3: ['쌓기나무로 쌓은 모양을 위에서 본 모양 알아보기', 93], 4: ['쌓기나무로 쌓은 모양을 위에서 본 모양 알아보기', 95],
    5: ['쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 쌓기나무의 개수 구하기', 94], 6: ['쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 쌓기나무의 개수 구하기', 93], 7: ['뒤에 숨겨진 쌓기나무 알아보기', 88], 8: ['뒤에 숨겨진 쌓기나무 알아보기', 88],
    9: ['쌓기나무로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양 알아보기', 91], 10: ['쌓기나무로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양 알아보기', 91], 11: ['위, 앞, 옆에서 본 모양을 보고 쌓은 모양 알아보기', 94], 12: ['위, 앞, 옆에서 본 모양을 보고 쌓은 모양 알아보기', 89],
    13: ['쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 써서 나타내기', 96], 14: ['쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 써서 나타내기', 89], 15: ['위에서 본 모양에 수를 쓴 것을 보고 쌓기나무의 모양 알아보기', 84], 16: ['위에서 본 모양에 수를 쓴 것을 보고 쌓기나무의 모양 알아보기', 88],
    17: ['위에서 본 모양에 수를 나타내는 방법으로 쌓기나무의 개수 구하기', 79], 18: ['위에서 본 모양에 수를 나타내는 방법으로 쌓기나무의 개수 구하기', 83], 19: ['쌓기나무로 쌓은 모양을 보고 층별로 나타낸 모양 그리기', 87], 20: ['쌓기나무로 쌓은 모양을 보고 층별로 나타낸 모양 그리기', 96],
    21: ['층별로 나타낸 모양을 이용하여 쌓기나무의 개수 구하기', 91], 22: ['층별로 나타낸 모양을 이용하여 쌓기나무의 개수 구하기', 92], 23: ['쌓은 모양을 여러 가지 방법으로 나타내기', 94], 24: ['쌓은 모양을 여러 가지 방법으로 나타내기', 92],
    25: ['서로 같은 모양 찾기', 89], 26: ['서로 같은 모양 찾기', 96], 27: ['쌓기나무를 1개 더 붙여서 모양 만들기', 95], 28: ['쌓기나무를 1개 더 붙여서 모양 만들기', 95], 29: ['두 모양을 사용하여 새로운 모양 만들기', 88], 30: ['두 모양을 사용하여 새로운 모양 만들기', 86] };
  return C.unit({ unit: '공간과 입체', key: '6-2-2', max: 20, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_2_3;
