// 스쿨 go 문제 생성기 — 초3 2학기 4단원 「분수」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-2] 04. 분수」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 그림(묶음·띠·원)은 이모지 줄이나 칸의 크기가 같은 이모지 띠(🟦🟦⬜)로 바꿨어요. 분수는 [2/3], 대분수는 2[1/4]처럼 써요.
const GEN_3_2_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, THINGS, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const rp = (e, n) => Array(Math.max(0, n)).fill(e).join('');
  const rows = (e, per, n) => Array(n).fill(rp(e, per)).join('\n');   // 한 줄에 per개씩 n줄
  const bat = n => C.hasBat(n);
  // 분수는 「3분의 2」처럼 분자로 끝나게 읽으므로 조사는 분자로 정해요
  const fr = (n, d) => ({ s: `[${n}/${d}]`, n, d, v: n });
  const mx = (w, n, d) => ({ s: `${w}[${n}/${d}]`, n, d, w, v: w * d + n });
  const toMx = (v, d) => mx(Math.floor(v / d), v % d, d);
  const jo = (o, a, b) => `${o.s}${bat(o.n) ? a : b}`;   // [2/3]는 / [1/3]은
  const ye = o => jo(o, '이에요', '예요');
  const F = (n, d) => fr(n, d).s;
  const prop = () => { const d = R(2, 12), n = Math.random() < 0.4 ? d - 1 : R(1, d - 1); return fr(n, d); };   // 진분수
  const same = () => { const d = R(2, 12); return fr(d, d); };   // 분자와 분모가 같은 가분수
  const imp = () => { const d = R(2, 9), n = pick(range(d + 1, 3 * d - 1).filter(v => v % d)); return fr(n, d); };   // 자연수가 아닌 가분수
  const mix = () => { const d = R(2, 9); return mx(R(1, 9), R(1, d - 1), d); };   // 대분수
  const some = (gen, k, not = []) => { const m = new Map(); for (let i = 0; i < 400 && m.size < k; i++) { const o = gen(); if (!not.includes(o.s)) m.set(o.s, o); } return [...m.values()]; };
  const rel = (x, y) => x > y ? '>' : x < y ? '<' : '=';
  const flip = r => r === '>' ? '<' : '>';
  // 크기 비교: 식 4개 중 바른 것 하나
  const cmp = (A, B) => { const r = rel(A.v, B.v); return { ans: `${A.s} ${r} ${B.s}`, wr: [...['>', '=', '<'].filter(o => o !== r).map(o => `${A.s} ${o} ${B.s}`), `${B.s} ${r} ${A.s}`] }; };
  const COL = ['🟦', '🟩', '🟨', '🟪', '🟧'], W = '⬜';
  const bars = (o, c) => [...Array(o.w).fill(rp(c, o.d)), rp(c, o.n) + rp(W, o.d - o.n)].join('  ');   // 대분수를 띠로: 다 칠한 띠 w개 + n칸만 칠한 띠
  const FOOD = [{ n: '송편', e: '🥟' }, { n: '쿠키', e: '🍪' }, { n: '사탕', e: '🍬' }, { n: '딸기', e: '🍓' }, { n: '귤', e: '🍊' }, { n: '초콜릿', e: '🍫' }, { n: '도넛', e: '🍩' }];

  // 4·5번: 전체 개수의 분수만큼
  const fracOf = (bLo, bHi, box) => () => { const b = R(bLo, bHi), u = R(2, Math.min(9, Math.floor(100 / b))), a = R(2, b - 1), N = b * u, ans = a * u, f = fr(a, b);
    return mk(box ? `${N}의 ${jo(f, '은', '는')} □입니다.\n□ 안에 알맞은 수는 어느 것일까요?` : `${N}의 ${jo(f, '은', '는')} 얼마일까요?`, ans,
      [(a + 1) * u, (a - 1) * u, ans + 2, ans - 2, u, N - ans, ans + 4].filter(v => v > 0 && v <= 100),
      `${N}의 ${F(1, b)}은 ${Y(u)}. ${jo(f, '은', '는')} ${F(1, b)}의 ${a}배이므로 ${u} × ${a} = ${Y(ans)}.`); };
  // 7·8번: 전체 길이의 분수만큼 (띠에 색칠한 것과 길이 짝 짓기)
  const lenOf = (bs, uHi, units) => () => { const b = pick(bs), u = R(2, uHi), a = R(2, b - 1), a2 = pick(range(1, b - 1).filter(v => v !== a)), L = b * u, c = pick(COL), m = pick(units), f = fr(a, b);
    const bar = n => rp(c, n) + rp(W, b - n), opt = (n, v) => `${bar(n)}, ${v}`;
    return mk(`길이가 ${L} ${m}인 종이띠를 똑같이 ${b}칸으로 나누었어요.\n전체의 ${f.s}만큼 색칠한 것과 「${L} ${m}의 ${jo(f, '은', '는')} □ ${m}」의 □ 안에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, opt(a, a * u),
      shuffle([opt(a, u), opt(a2, a2 * u), opt(a2, a * u), opt(a2, u), opt(a, (a + 1) * u)]),
      `전체를 똑같이 ${b}칸으로 나눈 것 중의 ${a}칸을 색칠해요. 한 칸이 ${u} ${m}이므로 ${L} ${m}의 ${jo(f, '은', '는')} ${u} × ${a} = ${a * u}(${m})예요.`); };
  // 19번: 대분수 = 가분수 식
  const m2i = (o, v) => `${o.s} = ${F(v, o.d)}`;
  const i2m = (v, d, o) => `${F(v, d)} = ${o.s}`;
  const badImp = o => pick([o.v - 1, o.v + 1, o.v + 2, o.w * o.d, o.w * o.n + o.d].filter(v => v !== o.v && v > o.d));
  const badMix = o => { const { w, n, d } = o; return pick([[w + 1, n], [w - 1, n], [w, n + 1], [w, n - 1], [n, w]].filter(([a, b]) => a >= 1 && b >= 1 && b < d && !(a === w && b === n)).map(([a, b]) => mx(a, b, d))); };
  const mixOf = (wHi) => () => { const d = R(3, 9); return mx(R(2, wHi), R(1, d - 1), d); };
  const convQ = (wHi, ansIsMixed) => () => { const os = some(mixOf(wHi), 4), t = os[0];
    const ok = ansIsMixed ? i2m(t.v, t.d, t) : m2i(t, t.v);
    const wr = ansIsMixed ? [i2m(os[1].v, os[1].d, badMix(os[1])), m2i(os[2], badImp(os[2])), m2i(os[3], badImp(os[3]))] : [i2m(os[1].v, os[1].d, badMix(os[1])), i2m(os[2].v, os[2].d, badMix(os[2])), m2i(os[3], badImp(os[3]))];
    return mk('다음 중 옳은 것은 어느 것일까요?', ok, wr, ansIsMixed ? `${t.v} ÷ ${t.d}의 몫은 ${t.w}, 나머지는 ${t.n}이므로 ${F(t.v, t.d)} = ${ye(t)}.` : `${t.w} × ${t.d} + ${t.n} = ${t.v}이므로 ${t.s} = ${ye(fr(t.v, t.d))}.`); };
  // 27·28번: 가분수와 대분수의 크기 비교 식
  const pair = eq => { for (let i = 0; i < 200; i++) { const d = R(3, 12), m = mx(R(1, 5), R(1, d - 1), d), v = m.v + (eq ? 0 : pick([-3, -2, -1, 1, 2, 3]));
      if (v > d && (eq || v % d)) { const f = fr(v, d), mf = Math.random() < 0.5; return { m, f, L: mf ? m : f, Rt: mf ? f : m }; } }
    const m = mx(2, 1, 3), f = fr(8, 3); return { m, f, L: m, Rt: f }; };
  const stmt = (p, ok) => { const r = rel(p.L.v, p.Rt.v); return `${p.L.s} ${ok ? r : r === '=' ? pick(['>', '<']) : flip(r)} ${p.Rt.s}`; };
  const whyPair = p => `${p.m.s} = ${F(p.m.v, p.m.d)}이므로 바르게 비교하면 ${p.L.s} ${rel(p.L.v, p.Rt.v)} ${ye(p.Rt)}.`;
  // 29·30번: 가분수 2개와 대분수 2개 중 가장 큰 것
  const four = () => { const d = R(3, 9), w = R(1, 5), vs = sample(range(w * d + 1, (w + 2) * d - 1).filter(v => v % d), 4), form = shuffle([0, 0, 1, 1]);
    return vs.map((v, i) => ({ v, d, isImp: !!form[i], m: toMx(v, d), show: form[i] ? F(v, d) : toMx(v, d).s })); };
  const whyFour = xs => { const im = xs.filter(x => x.isImp), so = xs.slice().sort((a, b) => b.v - a.v);
    return `가분수를 대분수로 나타내면 ${im.map((x, i) => i < im.length - 1 ? `${x.show} = ${x.m.s}` : `${x.show} = ${ye(x.m)}`).join(', ')}. 큰 수부터 쓰면 ${so.map((x, i) => i < 3 ? x.m.s : ye(x.m)).join(' > ')}.`; };

  const T = {
    1: () => { const k = R(3, 6), s = R(2, 4), m = R(2, k - 1), N = k * s, t = pick(THINGS), ans = m * s;
      return mk(`${rows(t.e, k, s)}\n${t.n} ${J(N + t.u, '을', '를')} 똑같이 ${k}묶음으로 나눈 것 중의 ${m}묶음은 몇 ${t.u}일까요?`, `${ans}${t.u}`,
        [s, (m + 1) * s, (m - 1) * s, m, k * m, N - ans, k].filter(v => v > 0).map(v => `${v}${t.u}`),
        `${t.n} ${J(N + t.u, '을', '를')} 똑같이 ${k}묶음으로 나누면 한 묶음은 ${s}${t.u}예요. 그래서 ${m}묶음은 ${s} × ${m} = ${ans}(${t.u})예요.`.replace(/(자루|송이|개|대)예요\./, (x, u) => `${Y(u)}.`)); },
    2: () => { const N = pick([12, 18, 20, 24, 30, 36, 40]), its = sample(range(2, N / 2).filter(g => N % g === 0), 4).map(g => { const k = N / g, j = R(1, k - 1); return { g, k, j, x: g * j }; });
      const st = (o, n, d) => `${J(N, '을', '를')} ${o.g}씩 묶으면 ${J(o.x, '은', '는')} ${N}의 ${F(n, d)}입니다.`, b = its[0];
      const [wn, wd] = pick([[b.j + 1, b.k], ...(b.j > 1 ? [[b.j - 1, b.k]] : []), ...(b.g !== b.k && b.j < b.g ? [[b.j, b.g]] : [])]);
      return mk('다음 중 잘못 설명한 것은 어느 것일까요?', st(b, wn, wd), its.slice(1).map(o => st(o, o.j, o.k)),
        `${J(N, '을', '를')} ${b.g}씩 묶으면 ${b.k}묶음이 되고 ${J(b.x, '은', '는')} ${b.j}묶음이므로 ${J(b.x, '은', '는')} ${N}의 ${ye(fr(b.j, b.k))}.`); },
    3: () => { const N = R(8, 20), t = pick(THINGS), ks = sample(range(1, N - 1), 4), k = ks[0], per = N % 5 === 0 ? 5 : N % 4 === 0 ? 4 : N % 6 === 0 ? 6 : 0;
      const pic = per ? rows(t.e, per, N / per) : `${rp(t.e, Math.ceil(N / 2))}\n${rp(t.e, Math.floor(N / 2))}`, st = (x, n, d) => `${J(x, '은', '는')} ${N}의 ${F(n, d)}`;
      const [wn, wd] = pick([[k + 1, N], ...(k > 1 ? [[k - 1, N]] : []), ...(k < N - k ? [[k, N - k], [k, N - k]] : [])]);
      return mk(`${pic}\n${t.n} ${N}${t.u}에 대한 설명으로 틀린 것은 어느 것일까요?`, st(k, wn, wd), ks.slice(1).map(x => st(x, x, N)),
        `전체 ${N}${t.u} 중의 ${k}${J(t.u, '은', '는')} 전체의 ${F(k, N)}이므로 ${J(k, '은', '는')} ${N}의 ${ye(fr(k, N))}.`); },
    4: fracOf(3, 9, false),
    5: fracOf(6, 12, true),
    6: () => { let g, b; do { g = R(2, 6); b = R(3, 7); } while (g * b > 36);
      const a = pick(range(1, b - 1).filter(v => v * 2 !== b)), r = b - a, N = g * b, t = pick(FOOD), f = (x, y) => `${x}, ${y}`;
      return mk(`${rows(t.e, g, b)}\n${t.n} ${N}개를 ${g}개씩 묶으면 ${b}묶음이 돼요. ${t.n} 전체의 ${jo(fr(a, b), '을', '를')} 친구들에게 나누어 주었다면, 남은 ${J(t.n, '은', '는')} 전체의 「${b}분의 ㉠」이고 ㉡개예요.\n㉠과 ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(r, r * g),
        shuffle([f(a, a * g), f(r, a * g), f(a, r * g), f(r, (r + 1) * g), ...(r > 1 ? [f(r, (r - 1) * g)] : [])]),
        `${b}묶음 중 ${a}묶음을 주었으므로 남은 ${J(t.n, '은', '는')} ${b}묶음 중 ${r}묶음이에요. 남은 ${J(t.n, '은', '는')} 전체의 ${jo(fr(r, b), '이고', '이고')}, ${g}개씩 ${r}묶음이므로 ${r * g}개예요.`); },
    7: lenOf([3, 4], 5, ['m']),
    8: lenOf([5, 6], 4, ['m', 'cm']),
    9: () => { if (Math.random() < 0.5) { const H = pick([24, 24, 12]), b = pick(H === 24 ? [3, 4, 6, 8, 12] : [3, 4, 6]), u = H / b, a = R(2, b - 1), ans = a * u, f = fr(a, b);
        return mk(`${H}시간의 ${jo(f, '은', '는')} 얼마일까요?`, `${ans}시간`, [`${ans}분`, ...[u, H - ans, (a + 1) * u, (a - 1) * u].map(v => `${v}시간`), `${u}분`],
          `${H}시간의 ${F(1, b)}은 ${u}시간이에요. 그래서 ${H}시간의 ${jo(f, '은', '는')} ${u} × ${a} = ${ans}(시간)이에요. 「분」이 아니라 「시간」이에요.`); }
      const b = pick([2, 3, 4, 5, 6, 10, 12]), u = 60 / b, a = R(1, b - 1), ans = a * u, f = fr(a, b);
      return mk(`1시간의 ${jo(f, '은', '는')} 몇 분일까요?`, `${ans}분`, [(100 * a) % b === 0 ? 100 * a / b : 0, 60 - ans, a > 1 ? u : 0, ans + u, ans - u, a * 10, ans + 5, ans - 5, ans + 10, ans + 15, ans + 20].filter(v => v > 0 && v < 100).map(v => `${v}분`),
        `1시간은 60분이에요. 60분을 똑같이 ${b}부분으로 나눈 것 중의 한 부분은 ${u}분이므로 1시간의 ${jo(f, '은', '는')} ${u} × ${a} = ${ans}(분)이에요.`); },
    10: () => { const k = R(0, 2), ans = [same, imp, mix][k](), w = some(prop, 4);
      return mk('다음 중 진분수가 아닌 것은 어느 것일까요?', ans.s, w.map(o => o.s), `진분수는 분자가 분모보다 작은 분수예요. ${jo(ans, '은', '는')} ${['분자와 분모가 같으므로 가분수', '분자가 분모보다 크므로 가분수', '자연수와 진분수로 이루어진 대분수'][k]}예요.`); },
    11: () => { const d = R(4, 9), ans = Math.random() < 0.7 ? fr(d, d) : fr(d + R(1, 2), d);
      return mk(`분모가 ${d}인 진분수가 아닌 것은 어느 것일까요?`, ans.s, sample(range(1, d - 1), 3).map(n => F(n, d)), `${jo(ans, '은', '는')} 분자가 분모${ans.n === d ? '와 같으므로' : '보다 크므로'} 가분수예요. 진분수는 분자가 분모보다 작아요.`); },
    12: () => { const ans = prop(), w = [...some(same, 1), ...some(imp, 3)];
      return mk('다음 중 가분수가 아닌 것은 어느 것일까요?', ans.s, shuffle(w).map(o => o.s), `분자가 분모와 같거나 분모보다 큰 분수를 가분수라고 해요. ${jo(ans, '은', '는')} 분자가 분모보다 작으므로 진분수예요.`); },
    13: () => { const ans = Math.random() < 0.25 ? same() : imp(), w = some(prop, 4);
      return mk('다음 중 가분수는 어느 것일까요?', ans.s, w.map(o => o.s), `가분수는 분자가 분모와 같거나 분모보다 큰 분수예요. 가분수는 ${ye(ans)}.`); },
    14: () => { const k = R(2, 6), d = R(2, 9), A = k * d, m = pick([1, 1, 2, 3]), e = pick(range(2, 15).filter(v => v !== A)), n = m * e;
      const big = A > e ? ['㉠', A] : ['㉡', e], sm = A > e ? ['㉡', e] : ['㉠', A], f = (l, v) => `${l}, ${v}`;
      return mk(`㉠ 자연수 ${J(k, '을', '를')} 분모가 ${d}인 분수로 나타내면 분자는 □예요.\n㉡ 자연수 ${J(m, '을', '를')} 분자가 ${n}인 분수로 나타내면 분모는 □예요.\n□ 안에 알맞은 수가 더 큰 것의 기호와 그 수를 바르게 짝 지은 것은 어느 것일까요?`, f(big[0], big[1]),
        [f(sm[0], sm[1]), f(sm[0], big[1]), f(big[0], sm[1]), f(big[0], big[1] + 1)],
        `㉠ ${k} = ${jo(fr(A, d), '이므로', '이므로')} □ = ${A}, ㉡ ${m} = ${jo(fr(n, e), '이므로', '이므로')} □ = ${Y(e)}. ${A > e ? `${A} > ${e}` : `${e} > ${A}`}이므로 더 큰 것은 ${big[0]}이고 그 수는 ${Y(big[1])}.`); },
    15: () => { const n = R(1, 20);
      if (Math.random() < 0.5) return mk(`다음 수는 진분수, 가분수, 대분수, 자연수 중에서 어느 것일까요?\n「${n}」`, '자연수', ['진분수', '가분수', '대분수'], `1, 2, 3과 같은 수를 자연수라고 해요. ${J(n, '은', '는')} 자연수예요.`);
      return mk('다음 중 자연수는 어느 것일까요?', n, [prop().s, imp().s, mix().s], `1, 2, 3과 같은 수를 자연수라고 해요. 자연수는 ${Y(n)}.`); },
    16: () => { const ans = mix(), w = shuffle([...some(prop, 2), ...some(same, 1), ...some(imp, 2)]);
      return mk('다음 중 대분수는 어느 것일까요?', ans.s, w.map(o => o.s), `자연수와 진분수로 이루어진 분수를 대분수라고 해요. 대분수는 ${ye(ans)}.`); },
    17: () => { const d = R(2, 8), ans = mx(R(1, 9), R(d + 1, 2 * d - 1), d), w = some(mix, 4, [ans.s]);
      return mk('다음 중 대분수라고 할 수 없는 것은 어느 것일까요?', ans.s, w.map(o => o.s), `대분수는 자연수와 진분수로 이루어진 분수예요. ${jo(ans, '은', '는')} 자연수와 가분수로 이루어져 있으므로 대분수라고 할 수 없어요.`); },
    18: () => { const d = R(3, 9), o = mx(R(2, 6), R(1, d - 1), d), v = o.v, f = (c, n) => `${c}개, ${F(n, d)}`;
      return mk(`${jo(o, '은', '는')} ${F(1, d)}이 몇 개인 수이고, 가분수로 나타내면 얼마인지 차례로 쓴 것은 어느 것일까요?`, f(v, v),
        shuffle([f(v - 1, v - 1), f(v - 1, v), f(v, v - 1), f(v - 2, v - 2), f(v + 1, v + 1), f(v + 1, v)]),
        `${o.w} = ${F(o.w * d, d)}이므로 ${jo(o, '은', '는')} ${F(1, d)}이 ${o.w * d} + ${o.n} = ${v}(개)인 수예요. 가분수로 나타내면 ${ye(fr(v, d))}.`); },
    19: () => { const os = some(mixOf(5), 4), t = os[0], bad = badImp(t);
      return mk('대분수를 가분수로 잘못 고친 것은 어느 것일까요?', m2i(t, bad), os.slice(1).map(o => m2i(o, o.v)),
        `${t.w} = ${F(t.w * t.d, t.d)}이므로 ${jo(t, '은', '는')} ${F(1, t.d)}이 ${t.w * t.d} + ${t.n} = ${t.v}(개)예요. 바르게 고치면 ${t.s} = ${ye(fr(t.v, t.d))}.`); },
    20: convQ(8, true),
    21: convQ(10, false),
    22: () => { const d = R(3, 9), small = Math.random() < 0.6, n = R(d + 4, 3 * d), ans = small ? n - R(1, 3) : n + R(1, 3), w = sample(small ? range(n + 1, n + 6) : range(d + 1, n - 1), 3);
      return mk(`${F(n, d)}보다 더 ${small ? '작은' : '큰'} 분수는 어느 것일까요?`, F(ans, d), w.map(x => F(x, d)),
        `분모가 같은 가분수는 분자가 클수록 더 큰 수예요. ${small ? `${ans} < ${n}` : `${ans} > ${n}`}이므로 ${F(n, d)}보다 더 ${small ? '작은' : '큰'} 분수는 ${ye(fr(ans, d))}.`); },
    23: () => { const d = R(3, 9), n1 = R(d + 1, 3 * d), n2 = pick(range(Math.max(d + 1, n1 - 3), n1 + 3).filter(v => v !== n1)), A = fr(n1, d), B = fr(n2, d), c = cmp(A, B);
      return mk(`${A.s} ○ ${B.s}\n두 분수의 크기를 바르게 비교한 것은 어느 것일까요?`, c.ans, c.wr, `분모가 같은 가분수는 분자의 크기를 비교해요. ${n1} ${rel(n1, n2)} ${n2}이므로 ${A.s} ${rel(n1, n2)} ${ye(B)}.`); },
    24: () => { const d = R(4, 9), [w1, w2] = sample(range(1, 9), 2), [x, y] = sample(range(1, d - 1), 2), tr = Math.random() < 0.8, hi = Math.max(x, y), lo = Math.min(x, y);
      const A = mx(w1, (w1 < w2) === tr ? hi : lo, d), B = mx(w2, (w1 < w2) === tr ? lo : hi, d), c = cmp(A, B);
      return mk(`${A.s} ○ ${B.s}\n두 분수의 크기를 바르게 비교한 것은 어느 것일까요?`, c.ans, c.wr, `분모가 같은 대분수는 먼저 자연수의 크기를 비교해요. ${w1} ${rel(w1, w2)} ${w2}이므로 ${A.s} ${rel(w1, w2)} ${ye(B)}.`); },
    25: () => { const d = R(4, 6), w = R(1, 2), [x, y] = sample(range(1, d - 1), 2), c = pick(COL), A = mx(w, x, d), B = mx(w, y, d), big = x > y ? A : B, sm = x > y ? B : A;
      return mk(`똑같은 띠를 각각 ${d}칸으로 나누어 색칠했어요. 띠 1개가 1이에요.\n가: ${bars(A, c)}\n나: ${bars(B, c)}\n가와 나가 나타내는 두 분수 중 더 큰 분수는 어느 것일까요?`, big.s,
        [sm.s, F(big.n, d), F(sm.n, d), ...(w > 1 ? [mx(w - 1, big.n, d).s] : [])],
        `가는 ${A.s}, 나는 ${ye(B)}. 자연수 부분이 ${w}${bat(w) ? '으로' : '로'} 같고 분자가 ${big.n} > ${sm.n}이므로 더 큰 분수는 ${ye(big)}.`.replace('1으로', '1로')); },
    26: () => { const d = R(4, 6), w = R(1, 2), [x, y] = sample(range(1, d - 1), 2), c = pick(COL), A = mx(w, x, d), B = mx(w, y, d), q = cmp(A, B);
      return mk(`똑같은 띠를 각각 ${d}칸으로 나누어 색칠했어요. 띠 1개가 1이에요.\n${A.s}: ${bars(A, c)}\n${B.s}: ${bars(B, c)}\n그림을 보고 두 분수의 크기를 바르게 비교한 것은 어느 것일까요?`, q.ans, q.wr,
        `자연수의 크기가 같으므로 분자의 크기를 비교해요. ${x} ${rel(x, y)} ${y}이므로 ${A.s} ${rel(x, y)} ${ye(B)}.`); },
    27: () => { const ps = [0, 1, 2, 3, 4, 5].map(() => pair(false)), t = ps[0];
      return mk('두 분수의 크기 비교가 바른 것은 어느 것일까요?', stmt(t, true), ps.slice(1).map(p => stmt(p, false)), `가분수와 대분수는 형태를 같게 만든 뒤 비교해요. ${whyPair(t)}`); },
    28: () => { const t = pair(Math.random() < 0.4), ps = [0, 1, 2, 3, 4].map(() => pair(false));
      return mk('분수의 크기 비교가 틀린 것은 어느 것일까요?', stmt(t, false), ps.map(p => stmt(p, true)), `가분수와 대분수는 형태를 같게 만든 뒤 비교해요. ${whyPair(t)}`); },
    29: () => { const xs = four(), cs = sample(['빨간색', '노란색', '파란색', '초록색', '보라색', '주황색'], 4), it = pick(['테이프', '리본', '끈']), wh = pick(['선물 상자를 포장하는 데', '게시판을 꾸미는 데', '미술 작품을 만드는 데']);
      const top = xs.reduce((a, b) => a.v > b.v ? a : b), ans = cs[xs.indexOf(top)];
      return mk(`${wh} ${cs.map((c, i) => `${c} ${J(it, '은', '는')} ${xs[i].show} m`).join(', ')} 사용했어요.\n가장 많이 사용한 색 ${J(it, '은', '는')} 어느 것일까요?`, ans, cs.filter(c => c !== ans),
        `${whyFour(xs)} 가장 많이 사용한 색 ${J(it, '은', '는')} ${Y(ans)}.`); },
    30: () => { const xs = four(), ns = sample(NAMES, 4), S = pick([['미술 시간에 찰흙을', 'kg', '사용했어요', '찰흙을 가장 많이 사용한'], ['빵을 만드는 데 밀가루를', 'kg', '사용했어요', '밀가루를 가장 많이 사용한'], ['일주일 동안 물을', 'L', '마셨어요', '물을 가장 많이 마신'], ['운동장에서', 'km', '걸었어요', '가장 많이 걸은']]);
      const top = xs.reduce((a, b) => a.v > b.v ? a : b), ans = ns[xs.indexOf(top)];
      return mk(`${S[0]} ${ns.map((n, i) => `${J(n, '은', '는')} ${xs[i].show} ${S[1]}`).join(', ')} ${S[2]}.\n${S[3]} 사람은 누구일까요?`, ans, ns.filter(n => n !== ans),
        `${whyFour(xs)} ${S[3]} 사람은 ${Y(ans)}.`); }
  };
  const META = { 1: ['(그림에서) 부분과 전체 알아보기', 81], 2: ['분수로 나타내기', 72], 3: ['분수로 나타내기', 77], 4: ['전체 개수의 분수만큼을 알아보기', 84], 5: ['전체 개수의 분수만큼을 알아보기', 78],
    6: ['남은 수 구하기의 실생활 문제 해결하기', 66], 7: ['전체 길이의 분수만큼을 알아보기', 81], 8: ['전체 길이의 분수만큼을 알아보기', 69], 9: ['전체 시간의 분수만큼을 알아보기', 58], 10: ['진분수 알아보기', 86],
    11: ['진분수 알아보기', 93], 12: ['가분수 알아보기', 92], 13: ['가분수 알아보기', 91], 14: ['자연수 알아보기', 76], 15: ['자연수 알아보기', 89],
    16: ['대분수 알아보기', 93], 17: ['대분수 알아보기', 83], 18: ['대분수를 가분수로 나타내기', 78], 19: ['대분수를 가분수로 나타내기', 87], 20: ['가분수를 대분수로 나타내기', 87],
    21: ['가분수를 대분수로 나타내기', 84], 22: ['분모가 같은 가분수의 크기 비교', 89], 23: ['분모가 같은 가분수의 크기 비교', 89], 24: ['분모가 같은 대분수의 크기 비교', 88], 25: ['분모가 같은 대분수의 크기 비교', 94],
    26: ['분모가 같은 대분수의 크기 비교', 94], 27: ['분모가 같은 가분수와 대분수의 크기 비교', 72], 28: ['분모가 같은 가분수와 대분수의 크기 비교', 81], 29: ['분수의 크기 비교 실생활 문제 해결하기', 83], 30: ['분수의 크기 비교 실생활 문제 해결하기', 85] };
  return C.unit({ unit: '분수', key: '3-2-3', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_2_4;
