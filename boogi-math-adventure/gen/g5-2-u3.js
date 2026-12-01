// 스쿨 go 문제 생성기 — 초5 2학기 3단원 「합동과 대칭」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-2] 03. 합동과 대칭」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 거의 모두 그림 문제라서, 그림을 꼭짓점 이름·대응점·변의 길이·각의 크기·모눈 칸 수를 적은 말로 풀어 썼어요.
// 꼭짓점 이름(ㄱ 기역, ㄴ 니은 …)은 모두 받침이 있어서 뒤에 「이/은/과/을」을 그대로 붙였어요. 「°」는 '도', 「cm」는 '센티미터'로 읽어 받침이 없어요.
const GEN_5_2_3 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sum = arr => arr.reduce((s, v) => s + v, 0);
  const md = (x, n) => ((x % n) + n) % n;
  const LET = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊ', GA = ['가', '나', '다', '라'];
  const NAME = { 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형', 8: '팔각형' };
  const seg = (V, i, j) => V[Math.min(i, j)] + V[Math.max(i, j)];           // 두 점을 이름 순서대로
  const side = (V, i) => seg(V, md(i, V.length), md(i + 1, V.length));       // i번째 변
  const ang = (V, i, f = x => x) => { const n = V.length; return V[f(md(i - 1, n))] + V[f(md(i, n))] + V[f(md(i + 1, n))]; };   // i번째 꼭짓점의 각
  const pts = arr => arr.map(v => `점 ${v}`);
  const cm = v => `${v} cm`, deg = v => `${v}°`;
  const EN = l => l + ('LMNR'.includes(l) ? '은' : '는');   // 알파벳 이름(엘, 엠, 엔, 알)의 받침
  const OPP = { 왼쪽: '오른쪽', 오른쪽: '왼쪽', 위쪽: '아래쪽', 아래쪽: '위쪽' };

  // 합동인 두 다각형: V의 i번째 꼭짓점 ↔ W의 m(i)번째 꼭짓점
  const cong = n => { const V = LET.slice(0, n), W = LET.slice(n, 2 * n); let s, d; do { s = R(0, n - 1); d = pick([1, -1]); } while (s === 0 && d === 1);
    const m = i => md(s + d * i, n);
    return { V, W, m, head: `${NAME[n]} ${V}과 ${NAME[n]} ${W}은 서로 합동이고, 점 ${V.split('').join(', ')}의 대응점은 차례로 점 ${range(0, n - 1).map(i => W[m(i)]).join(', ')}이에요.` }; };
  // 5·6: 대응변의 길이
  const congSide = (n, lo, hi) => () => { const { V, W, m, head } = cong(n), L = sample(range(lo, hi), n), t = R(0, n - 1), rest = shuffle(range(0, n - 1).filter(i => i !== t));
    const g1 = rest.slice(0, n - 2).sort((a, b) => a - b), g2 = [t, rest[n - 2]], s2 = i => seg(W, m(i), m(md(i + 1, n)));
    return mk(`${head}\n${g1.map(i => `변 ${side(V, i)} ${cm(L[i])}`).join(', ')}\n${shuffle(g2).map(i => `변 ${s2(i)} ${cm(L[i])}`).join(', ')}\n변 ${side(V, t)}의 길이는 몇 cm일까요?`, cm(L[t]),
      [...shuffle(range(0, n - 1).filter(i => i !== t).map(i => L[i])), L[t] + 1, L[t] - 1].map(cm), `변 ${side(V, t)}의 대응변은 변 ${s2(t)}이에요. 합동인 도형에서 대응변의 길이는 서로 같으므로 (변 ${side(V, t)}) = (변 ${s2(t)}) = ${cm(L[t])}`); };
  // 꼭짓점을 지나는 대칭축이 있는 선대칭도형: p번째 꼭짓점이 대칭축 위, i번째 꼭짓점 ↔ (2p − i)번째 꼭짓점
  const lineSym = n => { const V = LET.slice(0, n), p = R(0, n - 1), f = i => md(2 * p - i, n), h = Math.floor((n - 1) / 2);
    const pairs = range(1, h).map(k => `점 ${V[md(p + k, n)]}과 점 ${V[md(p - k, n)]}`).join(', ');
    const axis = n % 2 ? `점 ${V[p]}과 변 ${side(V, p + h)}의 한가운데 점을 지나는 직선` : `점 ${V[p]}과 점 ${V[md(p + n / 2, n)]}을 지나는 직선`;
    return { V, p, f, n, head: `선대칭도형인 ${NAME[n]} ${V}이 있어요. 대칭축은 ${axis}이고, 대칭축을 따라 접으면 ${pairs}이 겹쳐요.` }; };
  // 점대칭도형: i번째 꼭짓점 ↔ (i + n/2)번째 꼭짓점
  const pointSym = n => { const V = LET.slice(0, n), O = LET[n], f = i => md(i + n / 2, n);
    return { V, O, f, n, head: `점 ${O}을 대칭의 중심으로 하는 점대칭도형인 ${NAME[n]} ${V}이 있어요. 점 ${V.slice(0, n / 2).split('').join(', ')}의 대응점은 차례로 점 ${V.slice(n / 2).split('').join(', ')}이에요.` }; };

  const T = {
    1: () => { let a, b, c; do { [a, b, c] = sample(range(3, 12), 3).sort((x, y) => x - y); } while (a + b <= c);
      const ok = `세 변의 길이가 ${cm(a)}, ${cm(b)}, ${cm(c)}인 삼각형`;
      return mk('다음 중 어느 한 직선으로 잘라도 잘린 두 도형이 서로 합동이 되지 않는 것은 어느 것일까요?', ok, sample(['정삼각형', '정사각형', '직사각형', '원', '정육각형', '마름모', '평행사변형', '정오각형', '이등변삼각형'], 3),
        `${J(ok, '은', '는')} 세 변의 길이가 모두 달라서 어떻게 잘라도 잘린 두 도형이 완전히 겹치지 않아요. 나머지 도형은 알맞은 직선으로 자르면 합동인 두 도형이 돼요.`); },
    2: () => { const w = R(7, 15), c = R(1, Math.floor((w - 1) / 2));
      const YES = ['원을 지름을 따라 자른 것', '평행사변형을 한 대각선을 따라 자른 것', '직사각형을 한 대각선을 따라 자른 것', '정오각형을 한 꼭짓점과 마주 보는 변의 한가운데를 잇는 선을 따라 자른 것', '정사각형을 마주 보는 두 변의 한가운데를 잇는 선을 따라 자른 것', '정육각형을 마주 보는 두 꼭짓점을 잇는 선을 따라 자른 것', '마름모를 한 대각선을 따라 자른 것'];
      const NO = [`가로가 ${cm(w)}인 직사각형을 세로로 잘라 가로가 ${cm(c)}, ${cm(w - c)}인 두 직사각형으로 나눈 것`, '원을 중심을 지나지 않는 직선을 따라 자른 것', '정삼각형을 한 변과 평행한 선을 따라 잘라 삼각형과 사다리꼴로 나눈 것', '정사각형을 잘라 삼각형과 오각형으로 나눈 것'];
      const k = R(2, 3), items = shuffle([...sample(YES, k).map(d => [d, 1]), ...sample(NO, 4 - k).map(d => [d, 0])]), lab = f => GA.filter((g, i) => f(i)).join(', ');
      const ans = lab(i => items[i][1]), subs = range(3, 15).filter(b => [3, 5, 6, 9, 10, 12, 7, 11, 13, 14, 15].includes(b)).map(b => lab(i => b >> i & 1));
      return mk(`도형을 점선을 따라 잘랐어요.\n${items.map((it, i) => `${GA[i]}: ${it[0]}`).join('\n')}\n잘린 두 도형이 서로 합동인 것을 모두 찾은 것은 어느 것일까요?`, ans, shuffle(subs),
        `잘린 두 도형을 포개었을 때 완전히 겹치면 합동이에요. 완전히 겹치는 것은 ${Y(ans)}.`); },
    3: () => { const V = 'ㄱㄴㄷㄹ', W = 'ㅁㅂㅅㅇ', L = sample(range(4, 12), 4); let s, d; do { s = R(0, 3); d = pick([1, -1]); } while (s === 0 && d === 1);
      const m = i => md(s + d * i, 4), L2 = []; range(0, 3).forEach(i => { const a = m(i), b = m(md(i + 1, 4)); L2[(Math.min(a, b) === 0 && Math.max(a, b) === 3) ? 3 : Math.min(a, b)] = L[i]; });
      const k = R(0, 3), a = L[md(k - 1, 4)], b = L[k];
      return mk(`사각형 ${V}과 사각형 ${W}은 서로 합동이에요.\n사각형 ${V}: ${range(0, 3).map(i => `변 ${side(V, i)} ${cm(L[i])}`).join(', ')}\n사각형 ${W}: ${range(0, 3).map(i => `변 ${side(W, i)} ${cm(L2[i])}`).join(', ')}\n점 ${V[k]}의 대응점은 어느 것일까요?`, `점 ${W[m(k)]}`, pts(W.split('').filter(v => v !== W[m(k)])),
        `두 도형을 포개었을 때 완전히 겹치는 점이 대응점이에요. 점 ${V[k]}은 ${cm(a)}인 변과 ${cm(b)}인 변이 만나는 점이므로, 대응점은 사각형 ${W}에서 ${cm(a)}인 변과 ${cm(b)}인 변이 만나는 점 ${W[m(k)]}이에요.`); },
    4: () => { const E = '서로 합동인 두 도형을 포개었을 때 완전히 겹치는 점을 대응점, 겹치는 변을 대응변, 겹치는 각을 대응각이라고 해요.';
      if (Math.random() < 0.5) { const P = shuffle(['점', '변', '각']), tri = a => a.map(v => '대응' + v).join(', '), X = shuffle(['점', '변', '각']);
        return mk(`서로 합동인 두 도형을 포개었을 때 완전히 겹치는 ${P[0]}을 ㉠, 겹치는 ${P[1]}을 ㉡, 겹치는 ${P[2]}을 ㉢이라고 해요. ㉠, ㉡, ㉢에 알맞은 말을 차례로 쓴 것은 어느 것일까요?`, tri(P),
          [...shuffle([[P[1], P[0], P[2]], [P[0], P[2], P[1]], [P[2], P[1], P[0]], [P[1], P[2], P[0]]]).map(tri), `대응${X[0]}, 합동, 대응${X[1]}`], E); }
      const k = R(0, 2), V = 'ㄱㄴㄷㄹ', W = 'ㅁㅂㅅㅇ', i = R(0, 3), what = [`점 ${V[i]}과 점 ${W[i]}이`, `변 ${side(V, i)}과 변 ${side(W, i)}이`, `각 ${ang(V, i)}과 각 ${ang(W, i)}이`][k], ans = ['대응점', '대응변', '대응각'][k];
      return mk(`사각형 ${V}과 사각형 ${W}은 서로 합동이에요. 두 도형을 포개었더니 ${what} 완전히 겹쳤어요. 이 둘을 서로 무엇이라고 할까요?`, ans, shuffle(['대응점', '대응변', '대응각', '대칭축', '대각선', '대칭의 중심']), E); },
    5: congSide(4, 5, 15),
    6: congSide(5, 6, 20),
    7: () => { const V = 'ㄱㄴㄷ', W = 'ㄹㅁㅂ', pm = shuffle([0, 1, 2]), m = i => pm[i]; let A; do { const a = R(5, 20) * 5, b = R(5, 20) * 5; A = [a, b, 180 - a - b]; } while (A[2] < 25 || new Set(A).size < 3);
      const g = R(0, 2), [t, o] = shuffle([0, 1, 2].filter(i => i !== g)), wn = i => W[m(md(i - 1, 3))] + W[m(i)] + W[m(md(i + 1, 3))];
      return mk(`삼각형 ${V}과 삼각형 ${W}은 서로 합동이고, 점 ${V.split('').join(', ')}의 대응점은 차례로 점 ${[0, 1, 2].map(i => W[m(i)]).join(', ')}이에요.\n각 ${ang(V, g)} = ${deg(A[g])}, ${shuffle([t, o]).map(i => `각 ${wn(i)} = ${deg(A[i])}`).join(', ')}\n각 ${ang(V, t)}의 크기는 몇 도일까요?`, deg(A[t]),
        [A[o], A[g], A[t] + 10, A[t] - 10, A[t] + 5, 180 - A[t]].filter(v => v > 0 && v < 180).map(deg), `각 ${ang(V, t)}의 대응각은 각 ${wn(t)}이에요. 합동인 도형에서 대응각의 크기는 서로 같으므로 (각 ${ang(V, t)}) = ${deg(A[t])}`); },
    8: () => { const { V, W, m, head } = cong(4); let A; do { A = sample(range(12, 26).map(v => v * 5), 3); A.push(360 - sum(A)); } while (A[3] < 60 || A[3] > 130 || new Set(A).size < 4);
      A = shuffle(A); const [g1, g2, h1, h2] = shuffle([0, 1, 2, 3]), wn = i => W[m(md(i - 1, 4))] + W[m(i)] + W[m(md(i + 1, 4))];
      return mk(`${head}\n각 ${ang(V, g1)} = ${deg(A[g1])}, 각 ${ang(V, g2)} = ${deg(A[g2])}, 각 ${wn(h1)} = ${deg(A[h1])}, 각 ${wn(h2)} = ${deg(A[h2])}\n각 ${wn(g1)}의 크기는 몇 도일까요?`, deg(A[g1]),
        [...shuffle([A[g2], A[h1], A[h2]]), A[g1] + 10, A[g1] - 10].map(deg), `각 ${wn(g1)}의 대응각은 각 ${ang(V, g1)}이에요. 합동인 도형에서 대응각의 크기는 서로 같으므로 (각 ${wn(g1)}) = ${deg(A[g1])}`); },
    9: () => { if (Math.random() < 0.4) { const sh = pick(['하트 모양', '나비 모양', '이등변삼각형', '화살표 모양', '나뭇잎 모양', '집 모양']);
        return mk(`종이에 그린 ${J(sh, '을', '를')} 한 직선을 따라 접었더니 완전히 겹쳤어요. 이와 같은 도형을 무엇이라고 할까요?`, '선대칭도형', ['점대칭도형', ...sample(['평행사변형', '대칭축', '대응점', '대칭의 중심'], 2)], '한 직선을 따라 접었을 때 완전히 겹치는 도형을 선대칭도형이라고 해요. 이때 그 직선을 대칭축이라고 해요.'); }
      const ok = pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']), w = sample(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z'], 3);
      return mk('다음 알파벳 대문자 모양 중에서 선대칭도형인 것은 어느 것일까요?', ok, w, `${EN(ok)} 가운데에 세로로 그은 직선을 따라 접으면 완전히 겹치므로 선대칭도형이에요. 나머지 글자는 어떤 직선으로 접어도 완전히 겹치지 않아요.`); },
    10: () => { const ok = pick(['정삼각형', '이등변삼각형', '직사각형', '마름모', '정사각형', '정오각형', '정육각형', '원', '평행하지 않은 두 변의 길이가 같은 사다리꼴']);
      return mk('다음 중 선대칭도형은 어느 것일까요?', ok, sample(['세 변의 길이가 모두 다른 삼각형', '직사각형도 마름모도 아닌 평행사변형', '네 변의 길이가 모두 다른 사다리꼴', '네 변의 길이가 모두 다른 사각형', '세 변의 길이가 3 cm, 4 cm, 5 cm인 직각삼각형'], 3),
        `한 직선을 따라 접었을 때 완전히 겹치는 도형이 선대칭도형이에요. ${J(ok, '은', '는')} 반으로 접으면 완전히 겹쳐요.`); },
    11: () => { const V = 'ㄱㄴㄷ', M = 'ㄹㅁㅂ', p = R(0, 2), a = R(5, 12), b = pick(range(3, 2 * a - 1).filter(v => v !== a && v <= 20)), L = [0, 1, 2].map(i => md(i + 1, 3) === p || i === p ? a : b);
      const med = i => `직선 ${V[i]}${M[md(i + 1, 3)]}`;   // 꼭짓점 i와 마주 보는 변(i+1번째 변)의 한가운데 점을 지나는 직선
      return mk(`삼각형 ${V}은 변 ${side(V, 0)} ${cm(L[0])}, 변 ${side(V, 1)} ${cm(L[1])}, 변 ${side(V, 2)} ${cm(L[2])}인 선대칭도형이에요. 점 ㄹ, ㅁ, ㅂ은 차례로 변 ㄱㄴ, 변 ㄴㄷ, 변 ㄱㄷ의 한가운데 점이에요. 이 도형의 대칭축은 어느 것일까요?`, med(p),
        [med(md(p + 1, 3)), med(md(p + 2, 3)), ...shuffle([`직선 ${side(V, p + 1)}`, `직선 ${seg(M, p, md(p + 2, 3))}`])],
        `길이가 같은 두 변이 만나는 점 ${V[p]}과 마주 보는 변의 한가운데 점 ${M[md(p + 1, 3)]}을 지나는 직선으로 접으면 완전히 겹쳐요. 그래서 대칭축은 ${med(p)}이에요.`); },
    12: () => { const s = R(0, 2), V = LET.slice(s, s + 4), M = LET.slice(s + 4, s + 8), ln = x => `직선 ${x}`, mids = `점 ${M.split('').join(', ')}은 차례로 변 ${range(0, 3).map(i => side(V, i)).join(', 변 ')}의 한가운데 점이에요.`;
      const dg = [V[0] + V[2], V[1] + V[3]], mm = [M[0] + M[2], M[1] + M[3]], adj = shuffle([M[0] + M[1], M[1] + M[2], M[2] + M[3], M[0] + M[3]]);
      if (Math.random() < 0.5) { const [a, b] = sample(range(4, 15), 2), ok = pick(mm);
        return mk(`직사각형 ${V}은 가로가 ${cm(Math.max(a, b))}, 세로가 ${cm(Math.min(a, b))}인 선대칭도형이에요. ${mids} 이 도형의 대칭축은 어느 것일까요?`, ln(ok), [...dg, adj[0], adj[1]].map(ln),
          `마주 보는 두 변의 한가운데 점을 지나는 ${ln(ok)}으로 접으면 완전히 겹쳐요. 가로와 세로의 길이가 다른 직사각형은 대각선을 따라 접으면 완전히 겹치지 않아요.`); }
      const x = pick([40, 50, 60, 70, 80, 100, 110, 120]), ok = pick(dg);
      return mk(`마름모 ${V}은 한 각의 크기가 ${deg(x)}인 선대칭도형이에요. ${mids} 이 도형의 대칭축은 어느 것일까요?`, ln(ok), [...mm, adj[0], adj[1]].map(ln),
        `마름모는 대각선인 ${ln(ok)}으로 접으면 완전히 겹쳐요. 직각이 없는 마름모는 마주 보는 두 변의 한가운데 점을 지나는 직선으로 접으면 완전히 겹치지 않아요.`); },
    13: () => { const { V, f, n, head } = lineSym(pick([6, 8])), i = R(0, n - 1), j = md(f(i) - 1, n);
      return mk(`${head}\n변 ${side(V, i)}의 대응변은 어느 것일까요?`, `변 ${side(V, j)}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== j)).map(k => `변 ${side(V, k)}`),
        `대칭축을 따라 접었을 때 겹치는 변이 대응변이에요. ${[i, md(i + 1, n)].map(x => f(x) === x ? `점 ${V[x]}은 대칭축 위에 있어 제자리에 있고` : `점 ${V[x]}은 점 ${V[f(x)]}과 겹치고`).join(', ').replace(/고$/, '므로')} 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이에요.`); },
    14: () => { const k = R(2, 3), hs = sample(range(1, 7), k).sort((a, b) => b - a), ds = hs.map(() => R(1, 5)), top = R(hs[0], 8), bot = R(0, hs[k - 1]);
      const P = [{ d: 0, h: top }, ...hs.map((h, i) => ({ d: ds[i], s: '왼쪽', h })), { d: 0, h: bot }, ...hs.map((h, i) => ({ d: ds[i], s: '오른쪽', h })).reverse()].map((p, i) => ({ ...p, l: LET[i] }));
      const where = p => p.d ? `대칭축에서 ${p.s}으로 ${p.d}칸, 높이 ${p.h}칸` : `대칭축 위의 점, 높이 ${p.h}칸`, q = pick(P.filter(p => p.d)), r = P.find(p => p.d && p !== q && p.h === q.h);
      return mk(`모눈종이에 세로로 그은 직선을 대칭축으로 하는 선대칭도형을 그렸어요. 꼭짓점의 위치는 다음과 같아요.\n${P.map(p => `점 ${p.l}: ${where(p)}`).join('\n')}\n점 ${q.l}의 대응점은 어느 것일까요?`, `점 ${r.l}`, pts(shuffle(P.filter(p => p !== q && p !== r).map(p => p.l))),
        `대응점은 대칭축에서 같은 거리만큼 반대쪽으로 떨어진, 같은 높이의 점이에요. 점 ${q.l}은 ${q.s}으로 ${q.d}칸, 높이 ${q.h}칸이므로 대응점은 ${r.s}으로 ${r.d}칸, 높이 ${r.h}칸인 점 ${r.l}이에요.`); },
    15: () => { const { V, p, f, n, head } = lineSym(pick([6, 8])), L = sample(range(3, 15), n / 2), half = range(0, n / 2 - 1).map(k => md(p + k, n)), t = R(0, n / 2 - 1), i = Math.random() < 0.5 ? half[t] : md(f(half[t]) - 1, n), j = md(f(i) - 1, n);
      return mk(`${head}\n대칭축의 한쪽에 있는 변의 길이는 ${half.map((s, k) => `변 ${side(V, s)} ${cm(L[k])}`).join(', ')}로 모두 달라요.\n변 ${side(V, i)}과 길이가 같은 변은 어느 것일까요?`, `변 ${side(V, j)}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== j)).map(k => `변 ${side(V, k)}`),
        `선대칭도형에서 대응변의 길이는 서로 같아요. 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이므로 두 변의 길이는 ${cm(L[t])}로 같아요.`); },
    16: () => { const { V, p, f, n, head } = lineSym(5), L = sample(range(4, 15), 3), k = R(0, 1), i = md(p - 1 - k, n), j = md(p + k, n);
      return mk(`${head}\n변 ${side(V, p)} ${cm(L[0])}, 변 ${side(V, p + 1)} ${cm(L[1])}, 변 ${side(V, p + 2)} ${cm(L[2])}\n변 ${side(V, i)}의 길이는 몇 cm일까요?`, cm(L[k]),
        [L[1 - k], L[2], L[k] + 1, L[k] - 1, L[k] * 2].map(cm), `선대칭도형에서 대응변의 길이는 서로 같아요. 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이므로 (변 ${side(V, i)}) = (변 ${side(V, j)}) = ${cm(L[k])}`); },
    17: () => { const { V, p, f, n, head } = lineSym(pick([6, 8])), i = pick(range(0, n - 1).filter(k => k !== p && k !== md(p + n / 2, n))), ans = ang(V, i, f);
      return mk(`${head}\n각 ${ang(V, i)}과 크기가 같은 대응각은 어느 것일까요?`, `각 ${ans}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== f(i))).map(k => `각 ${ang(V, k)}`),
        `선대칭도형에서 대응각의 크기는 서로 같아요. 점 ${ang(V, i).split('').join(', ')}의 대응점은 차례로 점 ${ans.split('').join(', ')}이므로 각 ${ang(V, i)}의 대응각은 각 ${ans}이에요.`); },
    18: () => { const k = R(0, 3), E = '선대칭도형에서 대응점끼리 이은 선분은 대칭축과 수직으로 만나고, 대칭축에 의해 똑같이 둘로 나누어져요.';
      if (k < 2) { const { V, p, n, head } = lineSym(pick([6, 8])), d = R(1, n / 2 - 1), a = md(p + d, n), b = md(p - d, n);
        return mk(`${head}\n대칭축에 의해 길이가 똑같이 둘로 나누어지는 선분은 어느 것일까요?`, `선분 ${seg(V, a, b)}`, shuffle(range(0, n - 1)).map(i => `선분 ${side(V, i)}`), `${E} 점 ${V[a]}과 점 ${V[b]}은 대응점이므로 선분 ${seg(V, a, b)}이 똑같이 둘로 나누어져요.`); }
      const [a, b, x] = sample(LET.slice(0, 8).split(''), 3), head = `선대칭도형에서 점 ${a}의 대응점은 점 ${b}이고, 선분 ${a}${b}이 대칭축과 만나는 점은 점 ${x}이에요.`;
      if (k === 2) { const h = R(3, 15);
        return mk(`${head} 선분 ${a}${b}의 길이가 ${cm(2 * h)}일 때 선분 ${a}${x}의 길이는 몇 cm일까요?`, cm(h), [2 * h, 4 * h, h + 1, h - 1, h + 2].map(cm), `${E} (선분 ${a}${x}) = ${2 * h} ÷ 2 = ${h}(cm)`); }
      return mk(`${head} 선분 ${a}${b}과 대칭축이 만나서 이루는 각의 크기는 몇 도일까요?`, '90°', sample(['45°', '60°', '120°', '180°', '30°'], 3), `${E} 그래서 선분 ${a}${b}과 대칭축이 만나서 이루는 각은 90°예요.`); },
    19: () => { const ver = Math.random() < 0.5, s = pick(ver ? ['왼쪽', '오른쪽'] : ['위쪽', '아래쪽']), d = R(2, 6), l = pick(LET.slice(0, 6).split('')), at = (sd, n) => `대칭축에서 ${sd}으로 ${n}칸 떨어진 곳`;
      return mk(`모눈종이에 대칭축을 ${ver ? '세로' : '가로'}로 그었어요. 점 ${l}은 대칭축에서 ${s}으로 ${d}칸 떨어진 곳에 있어요. 선대칭도형을 그리려면 점 ${l}의 대응점을 어디에 찍어야 할까요? (점 ${l}에서 대칭축에 그은 수선 위에서 찾아요.)`, at(OPP[s], d),
        shuffle([at(OPP[s], d - 1), at(OPP[s], d + 1), at(OPP[s], 2 * d), at(s, d), at(s, 2 * d)]), `대응점은 대칭축까지의 거리가 같도록 반대쪽에 찍어요. 점 ${l}이 ${s}으로 ${d}칸 떨어져 있으므로 대응점은 ${at(OPP[s], d)}에 찍어요.`); },
    20: () => { const s = pick(['왼쪽', '오른쪽']), o = OPP[s], [d1, d2] = sample(range(1, 6), 2), [h1, h2] = sample(range(1, 8), 2), [a, b] = sample(LET.slice(0, 6).split(''), 2).sort();
      const opt = (sd, x1, y1, x2, y2) => `${sd}으로 ${x1}칸·높이 ${y1}칸, ${sd}으로 ${x2}칸·높이 ${y2}칸`;
      return mk(`모눈종이에 세로로 그은 직선을 대칭축으로 하는 선대칭도형을 그리려고 해요.\n점 ${a}: 대칭축에서 ${s}으로 ${d1}칸, 높이 ${h1}칸\n점 ${b}: 대칭축에서 ${s}으로 ${d2}칸, 높이 ${h2}칸\n점 ${a}, 점 ${b}의 대응점의 위치를 차례로 바르게 나타낸 것은 어느 것일까요?`, opt(o, d1, h1, d2, h2),
        shuffle([opt(o, d2, h1, d1, h2), opt(o, d1, h2, d2, h1), opt(s, d1, h1, d2, h2), opt(o, d1 + 1, h1, d2 + 1, h2), opt(o, h1, d1, h2, d2)]),
        `대응점은 대칭축에서 같은 거리만큼 반대쪽으로 떨어진, 같은 높이의 점이에요. 그래서 점 ${a}의 대응점은 ${o}으로 ${d1}칸·높이 ${h1}칸, 점 ${b}의 대응점은 ${o}으로 ${d2}칸·높이 ${h2}칸이에요.`); },
    21: () => { const ok = pick(['정육각형', '평행사변형', '직사각형', '마름모', '정사각형', '원', '정팔각형']);
      return mk('다음 중 점대칭도형인 것은 어느 것일까요?', ok, sample(['정삼각형', '정오각형', '이등변삼각형', '평행하지 않은 두 변의 길이가 같은 사다리꼴', '별 모양(★)', '하트 모양(♥)', '반원'], 3),
        `어떤 점을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹치는 도형이 점대칭도형이에요. ${J(ok, '은', '는')} 180° 돌리면 처음 도형과 완전히 겹쳐요.`); },
    22: () => { const E = '어떤 점을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹치는 도형이 점대칭도형이에요.';
      if (Math.random() < 0.5) { const ok = pick(['응', '표', '를', '근', '늑']), w = sample(['놈', '을', '극', '곰', '눈', '봄', '산', '집', '달'], 3);
        return mk('다음 한글 글자 모양 중에서 점대칭도형인 것은 어느 것일까요?', ok, w, `${E} 「${ok}」${J(ok, '은', '는').slice(-1)} 180° 돌려도 처음 모양과 같아요.`); }
      const ok = pick(['H', 'I', 'N', 'O', 'S', 'X', 'Z']), w = sample(['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'], 3);
      return mk('다음 알파벳 대문자 모양 중에서 점대칭도형인 것은 어느 것일까요?', ok, w, `${E} ${EN(ok)} 180° 돌려도 처음 모양과 같아요.`); },
    23: () => { const sh = pick(['평행사변형', '직사각형', '마름모', '정사각형']), s = R(0, 4), V = LET.slice(s, s + 4), o = LET[s + 4];
      return mk(`${sh} ${V}은 점대칭도형이에요. 두 대각선 ${V[0]}${V[2]}과 ${V[1]}${V[3]}이 만나는 점을 점 ${o}이라고 할 때, 이 도형의 대칭의 중심은 어느 점일까요?`, `점 ${o}`, pts(V.split('')),
        `대칭의 중심은 대응점끼리 이은 선분이 만나는 점이에요. 점 ${o}을 중심으로 180° 돌리면 처음 도형과 완전히 겹치므로 대칭의 중심은 점 ${o}이에요.`); },
    24: () => { const k = R(0, 3);
      if (k < 2) { const [a, b, c, d, x] = sample(LET.slice(0, 8).split(''), 5);
        return mk(`점대칭도형에서 점 ${a}의 대응점은 점 ${b}, 점 ${c}의 대응점은 점 ${d}이에요. 선분 ${a}${b}과 선분 ${c}${d}이 만나는 점이 점 ${x}일 때, 이 도형의 대칭의 중심은 어느 점일까요?`, `점 ${x}`, pts([a, b, c, d]),
          `점대칭도형에서 대응점끼리 이은 선분은 모두 대칭의 중심에서 만나요. 그래서 대칭의 중심은 점 ${x}이에요.`); }
      if (k === 2) return mk('어떤 점을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹치는 도형을 점대칭도형이라고 해요. 이때 그 점을 무엇이라고 할까요?', '대칭의 중심', sample(['대칭축', '대응점', '대응변', '꼭짓점', '대응각'], 3), '점대칭도형에서 180° 돌릴 때 중심이 되는 점을 대칭의 중심이라고 해요.');
      const sh = pick(['평행사변형', '직사각형', '마름모', '정사각형', '정육각형', '원']);
      return mk(`${J(sh, '은', '는')} 점대칭도형이에요. ${sh}에서 대칭의 중심은 모두 몇 개일까요?`, '1개', ['2개', '4개', '0개', '6개', '3개'], '점대칭도형에서 대칭의 중심은 항상 1개예요.'); },
    25: () => { const { V, f, n, head } = pointSym(pick([6, 8])), i = R(0, n - 1), ans = ang(V, i, f);
      return mk(`${head}\n각 ${ang(V, i)}의 대응각은 어느 것일까요?`, `각 ${ans}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== f(i))).map(k => `각 ${ang(V, k)}`),
        `점 ${ang(V, i).split('').join(', ')}의 대응점은 차례로 점 ${ans.split('').join(', ')}이에요. 그래서 각 ${ang(V, i)}의 대응각은 각 ${ans}이에요.`); },
    26: () => { const { V, O, f, n, head } = pointSym(pick([6, 8])), i = R(0, n - 1), j = f(i);
      return mk(`${head}\n변 ${side(V, i)}의 대응변은 어느 것일까요?`, `변 ${side(V, j)}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== j)).map(k => `변 ${side(V, k)}`),
        `점 ${O}을 중심으로 180° 돌렸을 때 겹치는 변이 대응변이에요. 점 ${V[i]}은 점 ${V[f(i)]}과, 점 ${V[md(i + 1, n)]}은 점 ${V[f(i + 1)]}과 겹치므로 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이에요.`); },
    27: () => { const { V, f, n, head } = pointSym(6), L = sample(range(3, 15), 3), s = R(0, 5), k = R(0, 2), i = md(s + k, n), j = f(i);
      return mk(`${head}\n${[0, 1, 2].map(x => `변 ${side(V, s + x)} ${cm(L[x])}`).join(', ')}\n변 ${side(V, j)}의 길이는 몇 cm일까요?`, cm(L[k]),
        [...shuffle(L.filter((v, x) => x !== k)), L[k] + 1, L[k] - 1, L[k] * 2].map(cm), `점대칭도형에서 대응변의 길이는 서로 같아요. 변 ${side(V, j)}의 대응변은 변 ${side(V, i)}이므로 (변 ${side(V, j)}) = (변 ${side(V, i)}) = ${cm(L[k])}`); },
    28: () => { const [a, b] = sample('ㄱㄴㄷㄹㅁㅂ'.split(''), 2), h = R(3, 15), head = `점 ㅇ을 대칭의 중심으로 하는 점대칭도형에서 점 ${a}의 대응점은 점 ${b}이에요.`, E = '대칭의 중심은 대응점끼리 이은 선분을 똑같이 둘로 나누어요.';
      return Math.random() < 0.5 ? mk(`${head} 선분 ${a}ㅇ의 길이가 ${cm(h)}일 때 선분 ${a}${b}의 길이는 몇 cm일까요?`, cm(2 * h), [h, 2 * h + 1, 2 * h - 1, h + 2, 2 * h + 2].map(cm), `${E} (선분 ${a}${b}) = ${h} × 2 = ${2 * h}(cm)`)
        : mk(`${head} 선분 ${a}${b}의 길이가 ${cm(2 * h)}일 때 선분 ${b}ㅇ의 길이는 몇 cm일까요?`, cm(h), [2 * h, 4 * h, h + 1, h - 1, h + 2].map(cm), `${E} (선분 ${b}ㅇ) = ${2 * h} ÷ 2 = ${h}(cm)`); },
    29: () => { const sx = pick(['왼쪽', '오른쪽']), sy = pick(['위쪽', '아래쪽']), [x, y] = sample(range(1, 6), 2), l = pick('ㄱㄴㄷㄹㅁㅂ'.split('')), at = (a, m, b, k) => `점 ㅇ에서 ${a}으로 ${m}칸, ${b}으로 ${k}칸 간 곳`;
      return mk(`모눈종이에 점 ㅇ을 대칭의 중심으로 하는 점대칭도형을 그리려고 해요. 점 ${l}은 ${at(sx, x, sy, y)}에 있어요. 점 ${l}의 대응점을 어디에 찍어야 할까요?`, at(OPP[sx], x, OPP[sy], y),
        shuffle([at(OPP[sx], x, sy, y), at(sx, x, OPP[sy], y), at(OPP[sx], y, OPP[sy], x), at(OPP[sx], x + 1, OPP[sy], y), at(OPP[sx], x, OPP[sy], y + 1)]),
        `대응점은 점 ${l}에서 대칭의 중심 ㅇ을 지나는 직선 위에, 점 ㅇ까지의 거리가 같도록 반대쪽에 찍어요. 그래서 ${at(OPP[sx], x, OPP[sy], y)}에 찍어요.`); },
    30: () => { const seen = new Set(), P = []; while (P.length < 4) { const p = { sx: pick(['왼쪽', '오른쪽']), x: R(1, 6), sy: pick(['위쪽', '아래쪽']), y: R(1, 5) }, key = [p.sx, p.x, p.sy, p.y].join(); if (!seen.has(key)) { seen.add(key); P.push(p); } }
      const w = R(0, 3), wk = R(0, 3), at = (a, m, b, k) => `${a}으로 ${m}칸, ${b}으로 ${k}칸`, right = p => at(OPP[p.sx], p.x, OPP[p.sy], p.y);
      const bad = p => [at(OPP[p.sx], p.x, OPP[p.sy], p.y + 1), at(OPP[p.sx], p.x + 1, OPP[p.sy], p.y), at(OPP[p.sx], p.x, p.sy, p.y), at(p.sx, p.x, OPP[p.sy], p.y)][wk];
      return mk(`점 ㅇ을 대칭의 중심으로 하는 점대칭도형을 그리려고 각 점의 대응점을 표시했어요. 위치는 모두 점 ㅇ에서 간 칸 수예요.\n${P.map((p, i) => `점 ${GA[i]}(${at(p.sx, p.x, p.sy, p.y)}) → 대응점 ${LET[i]}(${i === w ? bad(p) : right(p)})`).join('\n')}\n대응점을 잘못 표시한 것은 어느 것일까요?`, `점 ${LET[w]}`, pts(range(0, 3).filter(i => i !== w).map(i => LET[i])),
        `대응점은 대칭의 중심 ㅇ에서 반대 방향으로 같은 거리만큼 떨어져 있어요. 점 ${GA[w]}의 대응점은 ${right(P[w])}인 곳에 표시해야 하는데, 점 ${LET[w]}을 잘못 표시했어요.`); }
  };
  const META = { 1: ['합동인 도형 알아보기', 94], 2: ['합동인 도형 알아보기', 88], 3: ['합동인 두 도형에서 대응점, 대응변, 대응각 알아보기', 94], 4: ['합동인 두 도형에서 대응점, 대응변, 대응각 알아보기', 88], 5: ['대응변의 성질 알아보기(1)', 95], 6: ['대응변의 성질 알아보기(1)', 92], 7: ['대응각의 성질 알아보기(1)', 89], 8: ['대응각의 성질 알아보기(1)', 91], 9: ['선대칭도형 알아보기', 95], 10: ['선대칭도형 알아보기', 92],
    11: ['대칭축 알아보기', 94], 12: ['대칭축 알아보기', 89], 13: ['선대칭도형에서 대응점, 대응변, 대응각 알아보기', 96], 14: ['선대칭도형에서 대응점, 대응변, 대응각 알아보기', 89], 15: ['대응변의 성질 알아보기(2)', 93], 16: ['대응변의 성질 알아보기(2)', 94], 17: ['대응각의 성질 알아보기(2)', 90], 18: ['대응점끼리 이은 선분과 대칭축 사이의 관계 알아보기', 86], 19: ['선대칭도형 그리기', 93], 20: ['선대칭도형 그리기', 95],
    21: ['점대칭도형 알아보기', 87], 22: ['점대칭도형 알아보기', 92], 23: ['대칭의 중심 알아보기', 97], 24: ['대칭의 중심 알아보기', 97], 25: ['점대칭도형에서 대응점, 대응변, 대응각 알아보기', 87], 26: ['점대칭도형에서 대응점, 대응변, 대응각 알아보기', 91], 27: ['대응변의 성질 알아보기(3)', 96], 28: ['대응변의 성질 알아보기(3)', 95], 29: ['점대칭도형 그리기', 91], 30: ['점대칭도형 그리기', 64] };
  return C.unit({ unit: '합동과 대칭', key: '5-2-2', max: 360, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_2_3;
