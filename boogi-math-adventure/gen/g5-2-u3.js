// 스쿨 go 문제 생성기 — 초5 2학기 3단원 「합동과 대칭」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-2] 03. 합동과 대칭」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 거의 모두 그림 문제라서, 아래 「그림으로 내는 유형」에서 도형·모눈 그림으로 내요. (위쪽 글 유형은 그림 유형이 덮어써요.)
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
  // ===== 그림으로 내는 유형 (원본 학습지처럼 도형·모눈 그림을 보여 줘요. 그림은 gen/fig.js 가 그리고, 이 단원 그림은 g523_ 로 시작해요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, txt, OL, f1 } = FIG.h;
  const RED = '#e5484d', DRED = '#c0262b', BLUE = '#1d5fbf', GRID = '#8fc6ea';
  const rad = t => t * Math.PI / 180, r3 = v => Math.round(v * 1000) / 1000;
  const un = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const ad = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const tw = (s, fs) => [...String(s)].reduce((w, ch) => w + (/[0-9a-zA-Z()]/.test(ch) ? 0.56 : ch === '°' ? 0.42 : ch === ' ' ? 0.3 : 1), 0) * fs;   // 글자 너비 어림
  const enc = P => P.map(p => `${r3(p[0])}_${r3(p[1])}`).join('_');
  const rot = (P, dg, flip) => { const c = Math.cos(rad(dg)), s = Math.sin(rad(dg)); return P.map(([x, y]) => { if (flip) x = -x; return [x * c - y * s, x * s + y * c]; }); };
  const bbox = P => [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))];
  const dseg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / l2)); return Math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy); };
  const inside = (pt, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
  // 모든 꼭짓점에서 변이 mn° 넘게 꺾이는지 (거의 일직선이거나 뾰족하게 접힌 꼭짓점이 없게)
  const turnOK = (P, mn) => P.every((p, i) => { const n = P.length, a = un(p, P[(i + 1) % n]), b = un(P[(i + n - 1) % n], p); return Math.abs(a[0] * b[1] - a[1] * b[0]) > Math.sin(rad(mn)); });

  // ---- 여러 가지를 한 번에 그리는 그림. 첫 인수는 크기(b 문제용, p 도형 두 개용, w 보기용, s 작은 보기용), 나머지는 「글자 + 값」
  //  P x_y_x_y… 다각형 / N 꼭짓점 이름 / S 변번호_글자… / A 꼭짓점번호_글자…(각) / F 변 글자를 쓸 자리(0~1)
  //  L 빨간 점선(대칭축) · M 검은 점선 · l 가는 실선: x1_y1_x2_y2_글자 / D x_y_이름_색(r·b) 점 / C cx_cy_r 원 / G x0_y0_x1_y1 모눈
  const SZ = { b: [220, 176, 'big'], p: [300, 164, 'big'], w: [150, 118, 'wide'], s: [100, 100, ''] };
  FIG.add('g523_f', (sz, ...tk) => { const [W, H, cls] = SZ[sz] || SZ.b, fs = 13, polys = [], lines = [], dots = [], circs = []; let cur = null, grid = null, okn = true;
    const num = v => { const x = +v; if (v === '' || v === undefined || !isFinite(x)) okn = false; return x; };
    tk.forEach(t => { t = String(t); const k = t[0], a = t.slice(1).split('_');
      if (k === 'P') { cur = { pts: [], names: [], sl: {}, al: {}, sf: 0.5 }; for (let i = 0; i + 1 < a.length; i += 2) cur.pts.push([num(a[i]), num(a[i + 1])]); polys.push(cur); }
      else if (k === 'N' && cur) cur.names = [...t.slice(1)];
      else if (k === 'S' && cur) { for (let i = 0; i + 1 < a.length; i += 2) cur.sl[a[i]] = a[i + 1]; }
      else if (k === 'A' && cur) { for (let i = 0; i + 1 < a.length; i += 2) cur.al[a[i]] = a[i + 1]; }
      else if (k === 'F' && cur) cur.sf = num(a[0]);
      else if (k === 'L' || k === 'M' || k === 'l') lines.push({ k, p: [num(a[0]), num(a[1])], q: [num(a[2]), num(a[3])], lab: a[4] || '' });
      else if (k === 'D') dots.push({ p: [num(a[0]), num(a[1])], name: a[2] || '', col: a[3] || '' });
      else if (k === 'C') circs.push({ c: [num(a[0]), num(a[1])], r: num(a[2]) });
      else if (k === 'G') grid = a.map(num); });
    if (!okn || (!polys.length && !grid && !circs.length) || polys.some(o => o.pts.length < 3) || (grid && grid.length !== 4)) return '';
    const draw = (s, PL = polys) => { const X = p => [p[0] * s, p[1] * s], segs = [], Ls = [], lsegs = lines.map(l => [X(l.p), X(l.q)]); let b = '', box = [1e9, 1e9, -1e9, -1e9];
      const ext = (x, y) => { box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; };
      const put = (c, str, size, col) => Ls.push({ c, str, size, col, hw: tw(str, size) / 2, hh: size * 0.5 });
      // 선·글자와 겹치지 않는 방향을 골라 글자를 놓아요
      const place = (p, base, str, size, col, d0) => { const hw = tw(str, size) / 2, hh = size * 0.5; let best = null;
        for (const an of [0, 30, -30, 55, -55, 85, -85, 120, -120, 180]) { const c0 = Math.cos(rad(an)), s0 = Math.sin(rad(an)), dir = [base[0] * c0 - base[1] * s0, base[0] * s0 + base[1] * c0], c = ad(p, dir, d0 + Math.abs(dir[0]) * hw + Math.abs(dir[1]) * hh);
          const sc = Math.min(...segs.map(([a, q]) => dseg(c, a, q) - hh * 0.9), ...Ls.map(m => Math.max(Math.abs(c[0] - m.c[0]) - hw - m.hw, Math.abs(c[1] - m.c[1]) - hh - m.hh)), 99);
          if (sc >= 1.5) { best = [c, sc]; break; } if (!best || sc > best[1]) best = [c, sc]; }
        put(best[0], str, size, col); };
      if (grid) { const [x0, y0, x1, y1] = grid; let d = ''; for (let x = x0; x <= x1; x++) d += `M${f1(x * s)} ${f1(y0 * s)} V${f1(y1 * s)} `; for (let y = y0; y <= y1; y++) d += `M${f1(x0 * s)} ${f1(y * s)} H${f1(x1 * s)} `;
        b += `<rect x="${f1(x0 * s)}" y="${f1(y0 * s)}" width="${f1((x1 - x0) * s)}" height="${f1((y1 - y0) * s)}" fill="#f4fbff"/><path d="${d}" stroke="${GRID}" stroke-width="1" fill="none"/>`; ext(x0 * s, y0 * s); ext(x1 * s, y1 * s); }
      PL.forEach(o => { o.px = o.pts.map(X); o.px.forEach((p, i) => { segs.push([p, o.px[(i + 1) % o.px.length]]); ext(p[0], p[1]); }); b += poly(o.px, grid ? '#bfe0fb' : '#f6fbff', sz === 'w' || sz === 's' ? 2.2 : 2.4, grid ? 'fill-opacity="0.55"' : ''); });
      circs.forEach(c => { const q = X(c.c), r = c.r * s; b += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(r)}" fill="#f6fbff" stroke="${OL}" stroke-width="2.4"/>`; ext(q[0] - r, q[1] - r); ext(q[0] + r, q[1] + r); });
      lines.forEach(l => { const p = X(l.p), q = X(l.q); segs.push([p, q]); ext(p[0], p[1]); ext(q[0], q[1]);
        b += `<path d="M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])}" fill="none" stroke="${l.k === 'L' ? RED : OL}" stroke-width="${l.k === 'L' ? 1.9 : 1.5}" ${l.k === 'l' ? '' : `stroke-dasharray="${l.k === 'L' ? '7 4' : '4 3.500'}"`} stroke-linecap="round"/>`; });
      PL.forEach(o => { const P = o.px, n = P.length;
        P.forEach((p, i) => { const lb = o.al[i]; if (!lb) return; const u1 = un(p, P[(i + 1) % n]), u2 = un(p, P[(i + n - 1) % n]), m = un([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]), A = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1]))), r = A < rad(35) ? 19 : A > rad(100) ? 10 : 13, hw = tw(lb, fs) / 2, hh = fs * 0.5;
          b += `<path d="M${f1(p[0] + u1[0] * r)} ${f1(p[1] + u1[1] * r)} A${r} ${r} 0 0 ${u1[0] * u2[1] - u1[1] * u2[0] > 0 ? 1 : 0} ${f1(p[0] + u2[0] * r)} ${f1(p[1] + u2[1] * r)}" fill="none" stroke="${RED}" stroke-width="1.8"/>`;
          put(A < rad(38) ? ad(p, m, -(5 + Math.abs(m[0]) * hw + Math.abs(m[1]) * hh)) : ad(p, m, Math.max(r + 5 + hh, hh + (hw + 2) / Math.tan(A / 2))), lb, fs, DRED); });
        P.forEach((p, i) => { const lb = o.sl[i]; if (!lb) return; const q = P[(i + 1) % n], u = un(p, q), hw = tw(lb, fs) / 2, hh = fs * 0.5; let nv = [-u[1], u[0]], best = null; if (inside(ad([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], nv, 2), P)) nv = [u[1], -u[0]];
          for (const fr of [o.sf, 0.3, 0.7, 0.2, 0.8]) { const c = ad([p[0] + (q[0] - p[0]) * fr, p[1] + (q[1] - p[1]) * fr], nv, 4 + Math.abs(nv[0]) * hw + Math.abs(nv[1]) * hh), sc = Math.min(99, ...lsegs.map(([a, e]) => dseg(c, a, e) - hw * 0.8), ...Ls.map(m => Math.max(Math.abs(c[0] - m.c[0]) - hw - m.hw, Math.abs(c[1] - m.c[1]) - hh - m.hh)));
            if (sc >= 2) { best = [c, sc]; break; } if (!best || sc > best[1]) best = [c, sc]; }
          put(best[0], lb, fs, BLUE); }); });
      lines.forEach(l => { if (!l.lab) return; const p = X(l.p), q = X(l.q), u = un(p, q), hw = tw(l.lab, fs) / 2, hh = fs * 0.5; let nv = [-u[1], u[0]]; if (nv[1] > 0) nv = [-nv[0], -nv[1]]; put(ad([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], nv, 4 + Math.abs(nv[0]) * hw + Math.abs(nv[1]) * hh), l.lab, fs, BLUE); });
      PL.forEach(o => { const P = o.px, n = P.length;
        P.forEach((p, i) => { const nm = o.names[i]; if (!nm || nm === '.') return; const u1 = un(p, P[(i + 1) % n]), u2 = un(p, P[(i + n - 1) % n]); let m = [u1[0] + u2[0], u1[1] + u2[1]];
          m = Math.hypot(m[0], m[1]) < 0.05 ? [-u1[1], u1[0]] : un([0, 0], m); if (inside(ad(p, m, 2), P)) m = [-m[0], -m[1]];
          place(p, m, nm, 15, OL, 5); }); });
      const geo = box.slice();
      dots.forEach(d => { const p = X(d.p); b += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${sz === 'b' || sz === 'p' ? 3 : 3.4}" fill="${d.col === 'r' ? RED : d.col === 'b' ? BLUE : OL}"/>`; ext(p[0] - 4, p[1] - 4); ext(p[0] + 4, p[1] + 4);
        if (d.name) place(p, [0.707, -0.707], d.name, d.name.length > 1 || /[가-힣]/.test(d.name) ? 14 : 15, d.col === 'r' ? DRED : d.col === 'b' ? BLUE : OL, 5); });
      Ls.forEach(m => { b += txt(m.c[0], m.c[1] + m.size * 0.36, m.str, m.size, m.col); ext(m.c[0] - m.hw, m.c[1] - m.hh * 1.1); ext(m.c[0] + m.hw, m.c[1] + m.hh * 1.1); });
      return { b, box, geo }; };
    if (sz === 'p' && polys.length === 2) { const two = s => { const a = draw(s, [polys[0]]), b = draw(s, [polys[1]]), wa = a.box[2] - a.box[0]; return { a, b, wa, w: wa + 14 + b.box[2] - b.box[0], h: Math.max(a.box[3] - a.box[1], b.box[3] - b.box[1]), gw: a.geo[2] - a.geo[0] + b.geo[2] - b.geo[0], gh: Math.max(a.geo[3] - a.geo[1], b.geo[3] - b.geo[1]) }; };
      let r = two(1), s = Math.min((W - 20) / r.gw, (H - 6) / r.gh); for (let t = 0; t < 16; t++) { r = two(s); const k = Math.min((W - 6) / r.w, (H - 6) / r.h); if (k >= 1) break; s *= k * 0.985; }
      const x0 = (W - r.w) / 2, gp = (o, x) => `<g transform="translate(${f1(x - o.box[0])} ${f1(H / 2 - (o.box[1] + o.box[3]) / 2)})">${o.b}</g>`; return svg(W, H, gp(r.a, x0) + gp(r.b, x0 + r.wa + 14), cls); }
    let g = draw(1), s = Math.min((W - 6) / Math.max(1e-6, g.geo[2] - g.geo[0]), (H - 6) / Math.max(1e-6, g.geo[3] - g.geo[1]));
    for (let t = 0; t < 16; t++) { g = draw(s); const k = Math.min((W - 6) / (g.box[2] - g.box[0]), (H - 6) / (g.box[3] - g.box[1])); if (k >= 1) break; s *= k * 0.985; }
    return svg(W, H, `<g transform="translate(${f1(W / 2 - (g.box[0] + g.box[2]) / 2)} ${f1(H / 2 - (g.box[1] + g.box[3]) / 2)})">${g.b}</g>`, cls); });

  // ---- 작은 도형 (100×100). 대칭이 분명히 있거나 분명히 없는 것만 모았어요
  const SH = { sca: [[4, 74], [96, 74], [37, 49]], sca2: [[5, 75], [95, 75], [63, 36]], rt: [[10, 80], [90, 80], [10, 20]], par: [[4, 70], [70, 70], [96, 34], [30, 34]], rtz: [[12, 80], [90, 80], [58, 24], [12, 24]],
    quad: [[8, 56], [90, 86], [76, 18], [44, 30]], lsh: [[20, 8], [50, 8], [50, 70], [84, 70], [84, 92], [20, 92]], zed: [[10, 14], [66, 14], [66, 44], [90, 44], [90, 86], [34, 86], [34, 56], [10, 56]],
    star: Array.from({ length: 10 }, (_, k) => { const a = rad(-90 + 36 * k), r = k % 2 ? 19 : 46; return [50 + r * Math.cos(a), 54 + r * Math.sin(a)]; }) };
  FIG.add('g523_s', k => SH[k] ? svg(100, 100, poly(SH[k], '#fff', 2.4)) : '');
  const sh = k => SH[k] ? fg('g523_s', k) : fg('shape', k);
  const KN = { r3: '정삼각형', r5: '정오각형', r6: '정육각형', r8: '정팔각형', sq: '정사각형', rect: '직사각형', rhom: '마름모', tri: '이등변삼각형', trap: '평행하지 않은 두 변의 길이가 같은 사다리꼴', kite: '연 모양 사각형', arrow: '화살표 모양 오각형',
    circle: '원', semi: '반원', heart: '하트 모양', star: '별 모양', par: '평행사변형', zed: '번개 모양 팔각형', sca: '세 변의 길이가 모두 다른 삼각형', sca2: '세 변의 길이가 모두 다른 삼각형', rt: '세 변의 길이가 모두 다른 직각삼각형' };

  // ---- 글자 모양 (획으로 그려서 대칭이 정확해요). 알파벳은 4×6 칸, 한글은 6×8 칸
  const ABC = { A: 'M0 6 L2 0 L4 6 M0.67 4 H3.33', M: 'M0 6 V0 L2 3.4 L4 0 V6', T: 'M0 0 H4 M2 0 V6', U: 'M0 0 V4 A2 2 0 0 0 4 4 V0', V: 'M0 0 L2 6 L4 0', W: 'M0 0 L1 6 L2 2 L3 6 L4 0', Y: 'M0 0 L2 3 L4 0 M2 3 V6',
    F: 'M4 0 H0 V6 M0 3 H3', G: 'M4 1.2 A2.2 3 0 1 0 4 4.8 V3.3 H2.4', J: 'M1 0 H4 M3 0 V4.5 A1.5 1.5 0 0 1 0 4.5', L: 'M0 0 V6 H4', N: 'M0 6 V0 L4 6 V0', P: 'M0 6 V0 H2.5 A1.5 1.5 0 0 1 2.5 3 H0', R: 'M0 6 V0 H2.5 A1.5 1.5 0 0 1 2.5 3 H0 M2 3 L4 6',
    S: 'M3.8 1.1 C3.2 -0.3 0.2 -0.2 0.3 1.6 C0.4 3.2 3.6 2.8 3.7 4.4 C3.8 6.2 0.8 6.3 0.2 4.9', Z: 'M0 0 H4 L0 6 H4', H: 'M0 0 V6 M4 0 V6 M0 3 H4', I: 'M2 0 V6 M0.8 0 H3.2 M0.8 6 H3.2', O: 'M2 0 A2 3 0 1 0 2 6 A2 3 0 1 0 2 0', X: 'M0 0 L4 6 M4 0 L0 6',
    B: 'M0 0 V6 H2.5 A1.5 1.5 0 0 0 2.5 3 H0 M2.5 3 A1.5 1.5 0 0 0 2.5 0 H0', C: 'M4 1.2 A2.2 3 0 1 0 4 4.8', D: 'M0 0 V6 H1 A3 3 0 0 0 1 0 H0', E: 'M4 0 H0 V6 H4 M0 3 H3', K: 'M0 0 V6 M4 0 L0 3 L4 6' };
  const SYL = { 응: 'ㅇㅡㅇ', 를: 'ㄹㅡㄹ', 근: 'ㄱㅡㄴ', 늑: 'ㄴㅡㄱ', 믐: 'ㅁㅡㅁ', 놈: 'ㄴㅗㅁ', 을: 'ㅇㅡㄹ', 극: 'ㄱㅡㄱ', 곰: 'ㄱㅗㅁ', 는: 'ㄴㅡㄴ', 논: 'ㄴㅗㄴ', 음: 'ㅇㅡㅁ', 문: 'ㅁㅜㄴ', 른: 'ㄹㅡㄴ' };
  const jamo = (j, y) => ({ ㄱ: `M1 ${y} H5 V${y + 2.6}`, ㄴ: `M1 ${y} V${y + 2.6} H5`, ㄹ: `M1 ${y} H5 V${y + 1.3} H1 V${y + 2.6} H5`, ㅁ: `M1 ${y} H5 V${y + 2.6} H1 Z`, ㅇ: `M3 ${y} A1.7 1.3 0 1 0 3 ${y + 2.6} A1.7 1.3 0 1 0 3 ${y}` })[j] || '';
  FIG.add('g523_ch', ch => { const kor = SYL[ch], d = kor ? `${jamo(kor[0], 0)} M0 4 H6 ${kor[1] === 'ㅗ' ? 'M3 4 V3.1' : kor[1] === 'ㅜ' ? 'M3 4 V4.9' : ''} ${jamo(kor[2], 5.4)}` : ABC[ch]; if (!d) return '';
    return svg(100, 100, `<g transform="${kor ? 'translate(20 10) scale(10)' : 'translate(26 14) scale(12)'}"><path d="${d}" fill="none" stroke="${OL}" stroke-width="${kor ? 0.62 : 0.6}" stroke-linecap="round" stroke-linejoin="round"/></g>`); });

  // ---- 점선을 따라 자른 도형 4개 (가~라)
  const reg = FIG.h.reg, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const RC = [[-34, -24], [34, -24], [34, 24], [-34, 24]], SQ = [[-27, -27], [27, -27], [27, 27], [-27, 27]], TR = [[0, -28], [32, 26], [-32, 26]], PA = [[-40, 24], [20, 24], [40, -24], [-20, -24]], P5 = reg(5, 0, 2, 30), H6 = reg(6, 0, 0, 30, 0), RH = [[-40, 0], [0, 24], [40, 0], [0, -24]], TZ = [[-34, -24], [10, -24], [34, 24], [-34, 24]];
  const CUT = { rd: [RC, RC[0], RC[2]], rm: [RC, [0, -24], [0, 24]], ci: [28, [-24.2, 14], [24.2, -14]], pd: [PA, PA[0], PA[2]], p5: [P5, P5[0], mid(P5[2], P5[3])], h6: [H6, H6[0], H6[3]], rh: [RH, RH[0], RH[2]], sd: [SQ, SQ[0], SQ[2]], tm: [TR, [0, -28], [0, 26]],
    ro: [RC, [-12, -24], [-12, 24]], co: [28, [-25.3, -12], [25.3, -12]], tp: [TR, [-16.6, 0], [16.6, 0]], sc: [SQ, [0, -27], [27, 0]], rs: [RC, [-34, -24], [10, 24]], td: [TZ, TZ[0], TZ[2]] };
  FIG.add('g523_cut', (...ks) => { if (ks.length !== 4 || ks.some(k => !CUT[k])) return ''; let b = '';
    ks.forEach((k, i) => { const x0 = (i % 2) * 110, y0 = Math.floor(i / 2) * 88, [S, p, q] = CUT[k], T = v => [v[0] + x0 + 60, v[1] + y0 + 46];
      b += `<rect x="${x0 + 3}" y="${y0 + 3}" width="104" height="82" rx="8" fill="#fff" stroke="#c7d6e4" stroke-width="1.5"/>` + txt(x0 + 16, y0 + 21, GA[i], 15);
      b += typeof S === 'number' ? `<circle cx="${x0 + 60}" cy="${y0 + 46}" r="${S}" fill="#f6fbff" stroke="${OL}" stroke-width="2.4"/>` : poly(S.map(T), '#f6fbff', 2.4);
      b += `<path d="M${f1(T(p)[0])} ${f1(T(p)[1])} L${f1(T(q)[0])} ${f1(T(q)[1])}" stroke="${RED}" stroke-width="1.9" stroke-dasharray="5 3.500" fill="none"/>`; });
    return svg(220, 176, b, 'big'); });

  // ---- 도형 만들기
  // 변의 길이가 L인 볼록 다각형 (원에 꼭 맞는 다각형이라 길이가 정확해요). 가장 긴 변이 아래에 가로로 놓여요
  const cyc = L => { const mx = Math.max(...L), f = r => sum(L.map(l => 2 * Math.asin(Math.min(1, l / (2 * r))))) - 2 * Math.PI; if (f(mx / 2) < 0.1) return null; let lo = mx / 2, hi = mx * 50;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } let t = 0; const P = L.map(l => { const p = [lo * Math.cos(t), lo * Math.sin(t)]; t += 2 * Math.asin(l / (2 * lo)); return p; });
    const k = L.indexOf(mx), u = un(P[k], P[(k + 1) % L.length]), Q = rot(P, -Math.atan2(u[1], u[0]) * 180 / Math.PI), ys = Q.map(p => p[1]); return Q[k][1] < (Math.min(...ys) + Math.max(...ys)) / 2 ? rot(Q, 180) : Q; };
  // 네 각의 크기가 A인 사각형 (각이 정확해요)
  const quadA = A => { for (let t = 0; t < 200; t++) { const e = [0], a = R(60, 100) / 10, b = R(40, 100) / 10; for (let i = 1; i < 4; i++) e.push(e[i - 1] + 180 - A[i]); const d = e.map(v => [Math.cos(rad(v)), -Math.sin(rad(v))]);
      const rx = -(a * d[0][0] + b * d[1][0]), ry = -(a * d[0][1] + b * d[1][1]), det = d[2][0] * d[3][1] - d[2][1] * d[3][0]; if (Math.abs(det) < 0.05) continue;
      const c = (rx * d[3][1] - ry * d[3][0]) / det, dd = (d[2][0] * ry - d[2][1] * rx) / det, S = [a, b, c, dd]; if (Math.min(...S) < 3 || Math.min(...S) / Math.max(...S) < 0.38) continue;
      const P = [[0, 0]]; for (let i = 0; i < 3; i++) P.push(ad(P[i], d[i], S[i])); return P; } return null; };
  // 세 각의 크기가 A인 삼각형
  const triA = A => [[0, 0], [10 * Math.sin(rad(A[2])), 0], [10 * Math.sin(rad(A[1])) * Math.cos(rad(A[0])), -10 * Math.sin(rad(A[1])) * Math.sin(rad(A[0]))]];
  // 합동인 두 도형을 나란히: 둘째 도형은 첫째를 뒤집거나 돌린 것이고, 꼭짓점 m(i)가 첫째의 꼭짓점 i와 겹쳐요
  const pairTok = (P1, m, V, W, x1 = [], x2 = []) => { const n = P1.length, flip = m(1) !== md(m(0) + 1, n) || (n === 3 && R(0, 1) === 1), dg = pick(flip ? [0, 20, -20, 180, 160, 200] : [90, 180, 270, 135, 225]);
    const T = rot(P1, dg, flip), B0 = []; P1.forEach((_, i) => { B0[m(i)] = T[i]; }); const a = bbox(P1), b = bbox(B0), gap = 0.34 * Math.max(a[2] - a[0], a[3] - a[1]);
    return ['P' + enc(P1.map(([x, y]) => [x - a[0], y - (a[1] + a[3]) / 2])), 'N' + V, ...x1, 'P' + enc(B0.map(([x, y]) => [x - b[0] + a[2] - a[0] + gap, y - (b[1] + b[3]) / 2])), 'N' + W, ...x2]; };
  const how = m => m(1) !== md(m(0) + 1, 4) ? '뒤집어서' : '돌려서';
  const sideIx = (n, a, b) => md(a + 1, n) === b ? a : b;   // 꼭짓점 a, b를 잇는 변의 번호
  // 선대칭 다각형(대칭축은 x = 0). L: 대칭축 한쪽에 있는 변의 길이. 돌려준 점의 i번째가 꼭짓점 p + i
  const symPts = (n, L) => { const k = L.length; for (let tr = 0; tr < 300; tr++) { const C = [[0, 0]]; let ok = true;
      if (n % 2 === 0) { for (let j = 0; j < k - 1; j++) { const ph = rad(j === 0 ? R(35, 75) : R(-60, 75)), q = [C[j][0] + L[j] * Math.sin(ph), C[j][1] + L[j] * Math.cos(ph)]; if (q[0] < 0.3 * L[j]) ok = false; C.push(q); }
        const x = C[k - 1][0], l = L[k - 1]; if (!ok || x < 0.34 * l || x > 0.96 * l) continue; C.push([0, C[k - 1][1] + Math.sqrt(l * l - x * x)]); }
      else { const ph = rad(R(30, 70)), q = [L[0] * Math.sin(ph), L[0] * Math.cos(ph)], dx = L[2] / 2 - q[0]; if (Math.abs(dx) > 0.95 * L[1]) continue; C.push(q, [L[2] / 2, q[1] + Math.sqrt(L[1] * L[1] - dx * dx)]); }
      const P = [...C, ...(n % 2 === 0 ? C.slice(1, -1) : C.slice(1)).reverse().map(([x, y]) => [-x, y])], bb = bbox(P), as = (bb[2] - bb[0]) / (bb[3] - bb[1]);
      if (turnOK(P, 22) && as > 0.45 && as < 2.2) return P; } return null; };
  const symTok = (n, p, V, C, sl, sf) => { const ys = C.map(q => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), e = (y1 - y0) * 0.12, flip = R(0, 1), dg = pick([0, 0, 90, 180, 270]);
    const P = rot(C, dg, flip), ax = rot([[0, y0 - e], [0, y1 + e]], dg, flip);
    return ['P' + enc(P.map((_, i) => P[md(i - p, n)])), 'N' + V, ...(sl ? ['F' + (sf || 0.5), 'S' + sl.map(([i, s]) => `${md(i, n)}_${s}`).join('_')] : []), 'L' + enc(ax)]; };
  // 점대칭 다각형(대칭의 중심은 (0, 0)). 중심에서 본 방향이 차례로 돌아가게 놓아서 변이 엇갈리지 않아요
  const psPts = n => { const h = n / 2; for (;;) { const w = range(1, h).map(() => R(10, 22)), tot = sum(w), half = []; let th = R(0, 359); w.forEach(g => { const r = R(55, 100) / 100; half.push([r * Math.cos(rad(th)), r * Math.sin(rad(th))]); th += 180 * g / tot; });
      const P = [...half, ...half.map(([x, y]) => [-x, -y])]; if (turnOK(P, 22) && P.every((p, i) => dseg([0, 0], p, P[(i + 1) % n]) > 0.3)) return P; } };
  // 이웃한 세 변의 길이가 L인 점대칭 육각형 (길이가 정확해요)
  const ps6 = L => { for (let tr = 0; tr < 300; tr++) { const r = sum(L) * R(22, 40) / 100, al = rad(R(35, 110)), v0 = [-r, 0], v3 = [r, 0], v1 = [-r + L[0] * Math.cos(al), -L[0] * Math.sin(al)], dx = v3[0] - v1[0], dy = v3[1] - v1[1], D = Math.hypot(dx, dy);
      if (D > L[1] + L[2] - 0.05 || D < Math.abs(L[1] - L[2]) + 0.05) continue; const a = (L[1] * L[1] - L[2] * L[2] + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, L[1] * L[1] - a * a)), sg = pick([1, -1]), v2 = [v1[0] + a * dx / D + sg * hh * dy / D, v1[1] + a * dy / D - sg * hh * dx / D];
      const an = v => Math.atan2(-v[1], v[0]) * 180 / Math.PI, a1 = an(v1), a2 = an(v2); if (!(a1 < 158 && a1 - a2 > 22 && a2 > 22)) continue;
      const half = [v0, v1, v2], P = [...half, ...half.map(([x, y]) => [-x, -y])]; if (turnOK(P, 22) && P.every((p, i) => dseg([0, 0], p, P[(i + 1) % 6]) > 0.3 * r)) return P; } return null; };
  const symL = (n, lo, hi) => { for (;;) { const L = sample(range(lo, hi), n === 5 ? 3 : n / 2), C = symPts(n, L); if (C) return { L, C }; } };
  const spin = P => rot(P, R(0, 359), R(0, 1));
  // 모눈 위 도형이 세로축(x = 0) 대칭·점대칭(중심 (0, 0))에서 어긋난 넓이 (칸 수의 4배쯤)
  const asym = (P, pt) => { let c = 0; for (let x = (pt ? -7 : 0) + 0.23; x < 7; x += 0.5) for (let y = -5.77; y < 9; y += 0.5) if (inside([x, y], P) !== inside(pt ? [-x, -y] : [-x, y], P)) c++; return pt ? c / 2 : c; };
  const gridFig = (P, g, more = []) => fg('g523_f', 'w', 'G' + g.join('_'), 'P' + enc(P), ...more);

  const congSideF = (n, lo, hi) => () => { let L, P, t, o; for (;;) { L = sample(range(lo, hi), n); [t, o] = sample(range(0, n - 1), 2); if (Math.min(L[t], L[o]) / Math.max(L[t], L[o]) > 0.72) continue; P = cyc(L); if (P && turnOK(P, 25)) break; }
    const { V, W, m } = cong(n), rest = range(0, n - 1).filter(i => i !== t && i !== o), s2 = i => seg(W, m(i), m(md(i + 1, n)));
    const tok = pairTok(P, m, V, W, ['S' + rest.map(i => `${i}_${cm(L[i])}`).join('_')], ['S' + [t, o].map(i => `${sideIx(n, m(i), m(md(i + 1, n)))}_${cm(L[i])}`).join('_')]);
    return mk(`${NAME[n]} ${V}과 ${NAME[n]} ${W}은 서로 합동이에요. 변 ${side(V, t)}의 길이는 몇 cm일까요?\n${fg('g523_f', 'p', ...tok)}`, cm(L[t]),
      [L[o], ...shuffle(rest.map(i => L[i])), L[t] + 1, L[t] - 1].map(cm), `두 도형을 포개면 점 ${V.split('').join(', ')}은 차례로 점 ${range(0, n - 1).map(i => W[m(i)]).join(', ')}과 겹쳐요. 변 ${side(V, t)}의 대응변은 변 ${s2(t)}이에요. 합동인 도형에서 대응변의 길이는 서로 같으므로 (변 ${side(V, t)}) = (변 ${s2(t)}) = ${cm(L[t])}`); };
  // 19·20: 선대칭도형을 바르게 그린 모눈 그림 고르기
  const mirQ = (kLo, kHi) => () => { for (;;) { const k = R(kLo, kHi), t = R(0, 1), b = R(7, 8), ys = sample(range(t, b), k).sort((x, y) => x - y), ds = ys.map(() => R(1, 4)), D = Math.max(...ds), j = R(0, k - 1), g = [-6, 0, 6, 8];
      const mkP = Rt => [[0, t], ...ys.map((y, i) => [-ds[i], y]), [0, b], ...Rt.slice().reverse()], okP = mkP(ys.map((y, i) => [ds[i], y])); if (!turnOK(okP, 12) || asym(okP) !== 0) continue;
      const dj = ds[j] + (ds[j] >= 3 ? -2 : 2), yj = ys[j] + pick([-2, 2]), lo = j ? ys[j - 1] : t - 1, hi = j < k - 1 ? ys[j + 1] : b + 1;
      const cand = shuffle([ys.map((y, i) => [ds[k - 1 - i], t + b - ys[k - 1 - i]]), ys.map((y, i) => [ds[i] + 1, y]), ys.map((y, i) => [D + 1 - ds[i], y]), ys.map((y, i) => [i === j ? dj : ds[i], y]), ...(yj > lo && yj < hi ? [ys.map((y, i) => [ds[i], i === j ? yj : y])] : [])])
        .map(mkP).filter(P => asym(P) >= 6), fs = [...new Set(cand.map(P => gridFig(P, g, ['L0_-0.4_0_8.4'])))]; if (fs.length < 3) continue;
      return mk('모눈종이에 선대칭도형을 바르게 그린 것은 어느 것일까요? (빨간 점선이 대칭축이에요.)', gridFig(okP, g, ['L0_-0.4_0_8.4']), fs,
        `대칭축을 따라 접었을 때 완전히 겹쳐야 선대칭도형이에요. 대응점은 대칭축에서 같은 거리만큼 반대쪽으로 떨어진, 같은 높이의 점이에요. 바르게 그린 그림은 대칭축 왼쪽의 꼭짓점이 대칭축에서 ${ds.join('칸, ')}칸 떨어져 있고, 오른쪽의 대응점도 같은 높이에서 ${ds.join('칸, ')}칸 떨어져 있어요.`); } };

  Object.assign(T, {
    1: () => { const ok = pick(['sca', 'sca2', 'rt']);
      return mk('다음 중 어느 한 직선으로 잘라도 잘린 두 도형이 서로 합동이 되지 않는 것은 어느 것일까요?', sh(ok), sample(['r3', 'sq', 'rect', 'circle', 'r6', 'rhom', 'par', 'r5', 'tri', 'trap', 'star', 'heart', 'r8'], 3).map(sh),
        `${J(KN[ok], '은', '는')} 어떻게 잘라도 잘린 두 도형이 완전히 겹치지 않아요. 나머지 도형은 알맞은 직선으로 자르면 합동인 두 도형이 돼요.`); },
    2: () => { const k = R(2, 3), items = shuffle([...sample(['rd', 'rm', 'ci', 'pd', 'p5', 'h6', 'rh', 'sd', 'tm'], k).map(d => [d, 1]), ...sample(['ro', 'co', 'tp', 'sc', 'rs', 'td'], 4 - k).map(d => [d, 0])]), lab = f => GA.filter((g, i) => f(i)).join(', ');
      const ans = lab(i => items[i][1]), subs = [3, 5, 6, 9, 10, 12, 7, 11, 13, 14].map(b => lab(i => b >> i & 1));
      return mk(`도형을 점선을 따라 잘랐어요. 잘린 두 도형이 서로 합동인 것을 모두 찾은 것은 어느 것일까요?\n${fg('g523_cut', ...items.map(it => it[0]))}`, ans, shuffle(subs),
        `잘린 두 도형을 포개었을 때 완전히 겹치면 합동이에요. 완전히 겹치는 것은 ${Y(ans)}. 나머지는 잘린 두 도형의 모양이나 크기가 달라요.`); },
    3: () => { const { V, W, m } = cong(4), P = rot(pick([[[0, 0], [0, 6], [7, 6], [4.5, 0]], [[1, 0], [0, 6], [8, 6], [5, 1.5]], [[0, 0], [1.5, 6], [8.5, 6], [5.5, 1]], [[0, 1], [0, 6], [8, 6], [5, 0]]]), 0, R(0, 1)), k = R(0, 3);
      return mk(`사각형 ${V}과 사각형 ${W}은 서로 합동이에요. 점 ${V[k]}의 대응점은 어느 것일까요?\n${fg('g523_f', 'p', ...pairTok(P, m, V, W))}`, `점 ${W[m(k)]}`, pts(W.split('').filter(v => v !== W[m(k)])),
        `두 도형을 포개었을 때 완전히 겹치는 점이 대응점이에요. 사각형 ${W}을 ${how(m)} 사각형 ${V}에 포개면 점 ${V.split('').join(', ')}은 차례로 점 ${range(0, 3).map(i => W[m(i)]).join(', ')}과 겹쳐요. 그래서 점 ${V[k]}의 대응점은 점 ${W[m(k)]}이에요.`); },
    5: congSideF(4, 5, 15),
    6: congSideF(5, 6, 20),
    7: () => { const V = 'ㄱㄴㄷ', W = 'ㄹㅁㅂ', pm = shuffle([0, 1, 2]), m = i => pm[i]; let A; do { const a = R(6, 22) * 5, b = R(6, 22) * 5; A = [a, b, 180 - a - b]; } while (A[2] < 30 || Math.min(Math.abs(A[0] - A[1]), Math.abs(A[1] - A[2]), Math.abs(A[0] - A[2])) < 15);
      const g = R(0, 2), [t, o] = shuffle([0, 1, 2].filter(i => i !== g)), wn = i => W[m(md(i - 1, 3))] + W[m(i)] + W[m(md(i + 1, 3))];
      const tok = pairTok(rot(triA(A), pick([0, 180]), 0), m, V, W, [`A${g}_${deg(A[g])}`], ['A' + [t, o].map(i => `${m(i)}_${deg(A[i])}`).join('_')]);
      return mk(`삼각형 ${V}과 삼각형 ${W}은 서로 합동이에요. 각 ${ang(V, t)}의 크기는 몇 도일까요?\n${fg('g523_f', 'p', ...tok)}`, deg(A[t]),
        [A[o], A[g], A[t] + 10, A[t] - 10, A[t] + 5, 180 - A[t]].filter(v => v > 0 && v < 180).map(deg), `두 도형을 포개면 점 ${V.split('').join(', ')}은 차례로 점 ${[0, 1, 2].map(i => W[m(i)]).join(', ')}과 겹쳐요. 각 ${ang(V, t)}의 대응각은 각 ${wn(t)}이에요. 합동인 도형에서 대응각의 크기는 서로 같으므로 (각 ${ang(V, t)}) = ${deg(A[t])}`); },
    8: () => { const { V, W, m } = cong(4); let A, P, g1, g2, h1, h2; for (;;) { A = sample(range(12, 26).map(v => v * 5), 3); A.push(360 - sum(A)); if (A[3] < 60 || A[3] > 130 || A.some((v, i) => A.some((w, j) => j > i && Math.abs(v - w) < 10))) continue;
        A = shuffle(A); [g1, g2, h1, h2] = shuffle([0, 1, 2, 3]); if (Math.abs(A[g1] - A[g2]) < 15) continue; P = quadA(A); if (P) break; }
      const wn = i => W[m(md(i - 1, 4))] + W[m(i)] + W[m(md(i + 1, 4))], tok = pairTok(rot(P, pick([0, 180]), 0), m, V, W, ['A' + [g1, g2].map(i => `${i}_${deg(A[i])}`).join('_')], ['A' + [h1, h2].map(i => `${m(i)}_${deg(A[i])}`).join('_')]);
      return mk(`사각형 ${V}과 사각형 ${W}은 서로 합동이에요. 각 ${wn(g1)}의 크기는 몇 도일까요?\n${fg('g523_f', 'p', ...tok)}`, deg(A[g1]),
        [A[g2], ...shuffle([A[h1], A[h2]]), A[g1] + 10, A[g1] - 10].map(deg), `두 도형을 포개면 점 ${V.split('').join(', ')}은 차례로 점 ${range(0, 3).map(i => W[m(i)]).join(', ')}과 겹쳐요. 각 ${wn(g1)}의 대응각은 각 ${ang(V, g1)}이에요. 합동인 도형에서 대응각의 크기는 서로 같으므로 (각 ${wn(g1)}) = ${deg(A[g1])}`); },
    9: () => { if (Math.random() < 0.3) { const s = pick([['heart', '하트 모양'], ['tri', '이등변삼각형'], ['arrow', '화살표 모양'], ['kite', '연 모양'], ['star', '별 모양'], ['trap', '사다리꼴']]);
        return mk(`${sh(s[0])}\n위 도형을 한 직선을 따라 접었더니 완전히 겹쳤어요. 이와 같은 도형을 무엇이라고 할까요?`, '선대칭도형', ['점대칭도형', ...sample(['평행사변형', '대칭축', '대응점', '대칭의 중심'], 2)], `한 직선을 따라 접었을 때 완전히 겹치는 도형을 선대칭도형이라고 해요. 이때 그 직선을 대칭축이라고 해요. ${J(s[1], '은', '는')} 가운데를 지나는 직선으로 접으면 완전히 겹쳐요.`); }
      const ok = pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']), w = sample(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z'], 3);
      return mk('다음 알파벳 대문자 모양 중에서 선대칭도형인 것은 어느 것일까요?', fg('g523_ch', ok), w.map(v => fg('g523_ch', v)), `${EN(ok)} 가운데에 세로로 그은 직선을 따라 접으면 완전히 겹치므로 선대칭도형이에요. 나머지 글자 ${w.join(', ')}${J(w[2], '은', '는').slice(-1)} 어떤 직선으로 접어도 완전히 겹치지 않아요.`); },
    10: () => { const ok = pick(['tri', 'r3', 'rect', 'rhom', 'sq', 'r5', 'r6', 'circle', 'trap', 'kite', 'arrow', 'heart', 'semi', 'star']), w = sample(['sca', 'rt', 'par', 'rtz', 'quad', 'lsh', 'zed'], 3);
      return mk('다음 중 선대칭도형은 어느 것일까요?', sh(ok), w.map(sh), `한 직선을 따라 접었을 때 완전히 겹치는 도형이 선대칭도형이에요. ${J(KN[ok], '은', '는')} 반으로 접으면 완전히 겹쳐요. 나머지 도형은 어떻게 접어도 완전히 겹치지 않아요.`); },
    11: () => { const V = 'ㄱㄴㄷ', M = 'ㄹㅁㅂ', p = R(0, 2), a = R(5, 12), b = pick(range(3, 20).filter(v => (v >= 0.5 * a && v <= 0.75 * a) || (v >= 1.3 * a && v <= 1.6 * a))), h = Math.sqrt(a * a - b * b / 4), L = [0, 1, 2].map(i => md(i + 1, 3) === p || i === p ? a : b);
      const C = rot([[0, -h], [-b / 2, 0], [b / 2, 0]], pick([0, 0, 90, 180, 270]), 0), P = [0, 1, 2].map(i => C[md(i - p, 3)]), mp = [0, 1, 2].map(i => mid(P[i], P[(i + 1) % 3])), med = i => `직선 ${V[i]}${M[md(i + 1, 3)]}`;
      const tok = ['P' + enc(P), 'N' + V, ...[0, 1, 2].map(i => { const q = mp[(i + 1) % 3]; return 'M' + enc([ad(P[i], [P[i][0] - q[0], P[i][1] - q[1]], 0.1), ad(q, [q[0] - P[i][0], q[1] - P[i][1]], 0.1)]); }), ...mp.map((q, i) => `D${enc([q])}_${M[i]}`)];
      return mk(`삼각형 ${V}은 변 ${side(V, p)}과 변 ${side(V, p + 2)}의 길이가 ${cm(a)}, 변 ${side(V, p + 1)}의 길이가 ${cm(b)}인 선대칭도형이에요. 점 ㄹ, ㅁ, ㅂ은 각 변의 한가운데 점이에요. 이 도형의 대칭축은 어느 것일까요?\n${fg('g523_f', 'b', ...tok)}`, med(p),
        [med(md(p + 1, 3)), med(md(p + 2, 3)), `직선 ${side(V, p + 1)}`, `직선 ${side(V, p)}`],
        `변 ${side(V, p)}과 변 ${side(V, p + 2)}의 길이가 ${cm(a)}로 같아요. 길이가 같은 두 변이 만나는 점 ${V[p]}과 마주 보는 변의 한가운데 점 ${M[md(p + 1, 3)]}을 지나는 직선으로 접으면 완전히 겹쳐요. 그래서 대칭축은 ${med(p)}이에요.`); },
    12: () => { const s = R(0, 2), V = LET.slice(s, s + 4), M = LET.slice(s + 4, s + 8), ln = x => `직선 ${x}`, rc = Math.random() < 0.5;
      const dg = [V[0] + V[2], V[1] + V[3]], mm = [M[0] + M[2], M[1] + M[3]], adj = shuffle([M[0] + M[1], M[1] + M[2], M[2] + M[3], M[0] + M[3]]), x = pick([50, 60, 70, 110, 120, 130]);
      let w, h; do { [h, w] = sample(range(4, 15), 2).sort((p, q) => p - q); } while (h / w < 0.45 || h / w > 0.8);
      const P = rc ? [[0, 0], [0, h], [w, h], [w, 0]] : [[-10, 0], [0, 10 * Math.tan(rad(x / 2))], [10, 0], [0, -10 * Math.tan(rad(x / 2))]], mp = P.map((q, i) => mid(q, P[(i + 1) % 4])), far = (a, b) => [ad(a, [a[0] - b[0], a[1] - b[1]], 0.08), ad(b, [b[0] - a[0], b[1] - a[1]], 0.08)];
      const fig = fg('g523_f', 'b', 'P' + enc(P), 'N' + V, ...[[P[0], P[2]], [P[1], P[3]], [mp[0], mp[2]], [mp[1], mp[3]]].map(([a, b]) => 'M' + enc(far(a, b))), ...mp.map((q, i) => `D${enc([q])}_${M[i]}`));
      if (rc) { const ok = pick(mm);
        return mk(`직사각형 ${V}은 가로가 ${cm(w)}, 세로가 ${cm(h)}인 선대칭도형이에요. 점 ${M.split('').join(', ')}은 각 변의 한가운데 점이에요. 이 도형의 대칭축은 어느 것일까요?\n${fig}`, ln(ok), [...dg, adj[0], adj[1]].map(ln),
          `마주 보는 두 변의 한가운데 점을 지나는 ${ln(ok)}으로 접으면 완전히 겹쳐요. 가로와 세로의 길이가 다른 직사각형은 대각선을 따라 접으면 완전히 겹치지 않아요.`); }
      const ok = pick(dg);
      return mk(`마름모 ${V}은 한 각의 크기가 ${deg(x)}인 선대칭도형이에요. 점 ${M.split('').join(', ')}은 각 변의 한가운데 점이에요. 이 도형의 대칭축은 어느 것일까요?\n${fig}`, ln(ok), [...mm, adj[0], adj[1]].map(ln),
        `마름모는 대각선인 ${ln(ok)}으로 접으면 완전히 겹쳐요. 직각이 없는 마름모는 마주 보는 두 변의 한가운데 점을 지나는 직선으로 접으면 완전히 겹치지 않아요.`); },
    13: () => { const { V, p, f, n } = lineSym(pick([6, 8])), i = R(0, n - 1), j = md(f(i) - 1, n);
      return mk(`빨간 점선을 대칭축으로 하는 선대칭도형이에요. 변 ${side(V, i)}의 대응변은 어느 것일까요?\n${fg('g523_f', 'b', ...symTok(n, p, V, symL(n, 4, 12).C))}`, `변 ${side(V, j)}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== j)).map(k => `변 ${side(V, k)}`),
        `대칭축을 따라 접었을 때 겹치는 변이 대응변이에요. ${[i, md(i + 1, n)].map(x => f(x) === x ? `점 ${V[x]}은 대칭축 위에 있어 제자리에 있고` : `점 ${V[x]}은 점 ${V[f(x)]}과 겹치고`).join(', ').replace(/고$/, '므로')} 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이에요.`); },
    14: () => { let k, hs, ds, top, bot, P, G; do { k = R(2, 3); hs = sample(range(1, 7), k).sort((a, b) => b - a); ds = hs.map(() => R(1, 5)); top = R(hs[0], 8); bot = R(0, hs[k - 1]);
        P = [{ d: 0, h: top }, ...hs.map((h, i) => ({ d: ds[i], s: '왼쪽', h })), { d: 0, h: bot }, ...hs.map((h, i) => ({ d: ds[i], s: '오른쪽', h })).reverse()].map((p, i) => ({ ...p, l: LET[i] })); G = P.map(p => [p.s === '왼쪽' ? -p.d : p.d, 8 - p.h]); } while (!turnOK(G, 12));
      const q = pick(P.filter(p => p.d)), r = P.find(p => p.d && p !== q && p.h === q.h), mx = Math.max(...ds) + 1;
      return mk(`모눈종이에 빨간 점선을 대칭축으로 하는 선대칭도형을 그렸어요. 점 ${q.l}의 대응점은 어느 것일까요?\n${fg('g523_f', 'b', `G${-mx}_${7 - top}_${mx}_${9 - bot}`, 'P' + enc(G), 'N' + P.map(p => p.l).join(''), `L0_${6.6 - top}_0_${9.4 - bot}`)}`, `점 ${r.l}`, pts(shuffle(P.filter(p => p !== q && p !== r).map(p => p.l))),
        `대응점은 대칭축에서 같은 거리만큼 반대쪽으로 떨어진, 같은 높이의 점이에요. 점 ${q.l}은 대칭축에서 ${q.s}으로 ${q.d}칸 떨어져 있으므로 대응점은 같은 높이에서 ${r.s}으로 ${r.d}칸 떨어진 점 ${r.l}이에요.`); },
    15: () => { const { V, p, f, n } = lineSym(pick([6, 8])), { L, C } = symL(n, 3, 15), half = range(0, n / 2 - 1).map(k => md(p + k, n)), t = R(0, n / 2 - 1), i = Math.random() < 0.5 ? half[t] : md(f(half[t]) - 1, n), j = md(f(i) - 1, n);
      return mk(`빨간 점선을 대칭축으로 하는 선대칭도형이에요. 변 ${side(V, i)}과 길이가 같은 변은 어느 것일까요?\n${fg('g523_f', 'b', ...symTok(n, p, V, C, half.map((s, k) => [s, cm(L[k])])))}`, `변 ${side(V, j)}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== j)).map(k => `변 ${side(V, k)}`),
        `선대칭도형에서 대응변의 길이는 서로 같아요. 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이므로 두 변의 길이는 ${cm(L[t])}로 같아요.`); },
    16: () => { const { V, p, n } = lineSym(5), { L, C } = symL(5, 4, 15), k = R(0, 1), i = md(p - 1 - k, n), j = md(p + k, n);
      return mk(`빨간 점선을 대칭축으로 하는 선대칭도형이에요. 변 ${side(V, i)}의 길이는 몇 cm일까요?\n${fg('g523_f', 'b', ...symTok(n, p, V, C, [0, 1, 2].map(x => [p + x, cm(L[x])])))}`, cm(L[k]),
        [L[1 - k], L[2], L[k] + 1, L[k] - 1, L[k] * 2].map(cm), `선대칭도형에서 대응변의 길이는 서로 같아요. 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이므로 (변 ${side(V, i)}) = (변 ${side(V, j)}) = ${cm(L[k])}`); },
    17: () => { const { V, p, f, n } = lineSym(pick([6, 8])), i = pick(range(0, n - 1).filter(k => k !== p && k !== md(p + n / 2, n))), ans = ang(V, i, f);
      return mk(`빨간 점선을 대칭축으로 하는 선대칭도형이에요. 각 ${ang(V, i)}과 크기가 같은 대응각은 어느 것일까요?\n${fg('g523_f', 'b', ...symTok(n, p, V, symL(n, 4, 12).C))}`, `각 ${ans}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== f(i))).map(k => `각 ${ang(V, k)}`),
        `선대칭도형에서 대응각의 크기는 서로 같아요. 점 ${ang(V, i).split('').join(', ')}의 대응점은 차례로 점 ${ans.split('').join(', ')}이므로 각 ${ang(V, i)}의 대응각은 각 ${ans}이에요.`); },
    18: () => { const k = R(0, 4), E = '선대칭도형에서 대응점끼리 이은 선분은 대칭축과 수직으로 만나고, 대칭축에 의해 똑같이 둘로 나누어져요.';
      if (k < 3) { const { V, p, n } = lineSym(pick([6, 8])), d = R(1, n / 2 - 1), a = md(p + d, n), b = md(p - d, n);
        return mk(`빨간 점선을 대칭축으로 하는 선대칭도형이에요. 대칭축에 의해 길이가 똑같이 둘로 나누어지는 선분은 어느 것일까요?\n${fg('g523_f', 'b', ...symTok(n, p, V, symL(n, 4, 12).C))}`, `선분 ${seg(V, a, b)}`, shuffle(range(0, n - 1)).map(i => `선분 ${side(V, i)}`), `${E} 점 ${V[a]}과 점 ${V[b]}은 대응점이므로 선분 ${seg(V, a, b)}이 똑같이 둘로 나누어져요.`); }
      const [a, b, x] = sample(LET.slice(0, 8).split(''), 3), head = `선대칭도형에서 점 ${a}의 대응점은 점 ${b}이고, 선분 ${a}${b}이 대칭축과 만나는 점은 점 ${x}이에요.`;
      if (k === 3) { const h = R(3, 15);
        return mk(`${head} 선분 ${a}${b}의 길이가 ${cm(2 * h)}일 때 선분 ${a}${x}의 길이는 몇 cm일까요?`, cm(h), [2 * h, 4 * h, h + 1, h - 1, h + 2].map(cm), `${E} (선분 ${a}${x}) = ${2 * h} ÷ 2 = ${h}(cm)`); }
      return mk(`${head} 선분 ${a}${b}과 대칭축이 만나서 이루는 각의 크기는 몇 도일까요?`, '90°', sample(['45°', '60°', '120°', '180°', '30°'], 3), `${E} 그래서 선분 ${a}${b}과 대칭축이 만나서 이루는 각은 90°예요.`); },
    19: mirQ(2, 2),
    20: mirQ(3, 4),
    21: () => { const ok = pick(['r6', 'sq', 'rect', 'rhom', 'circle', 'r8', 'par', 'zed']), w = sample(['r3', 'r5', 'tri', 'trap', 'heart', 'semi', 'star', 'kite', 'arrow', 'rt'], 3);
      return mk('다음 중 점대칭도형인 것은 어느 것일까요?', sh(ok), w.map(sh), `어떤 점을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹치는 도형이 점대칭도형이에요. ${J(KN[ok], '은', '는')} 180° 돌리면 처음 도형과 완전히 겹쳐요. 나머지 도형은 180° 돌리면 처음 도형과 겹치지 않아요.`); },
    22: () => { const E = '어떤 점을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹치는 도형이 점대칭도형이에요.', ch = v => fg('g523_ch', v);
      if (Math.random() < 0.5) { const ok = pick(['응', '를', '근', '늑', '믐']), w = sample(['놈', '을', '극', '곰', '는', '논', '음', '문', '른'], 3);
        return mk('다음 한글 글자 모양 중에서 점대칭도형인 것은 어느 것일까요?', ch(ok), w.map(ch), `${E} 「${ok}」${J(ok, '은', '는').slice(-1)} 180° 돌려도 처음 모양과 같아요. 「${w.join('」, 「')}」${J(w[2], '은', '는').slice(-1)} 180° 돌리면 처음 모양과 달라져요.`); }
      const ok = pick(['H', 'I', 'N', 'O', 'S', 'X', 'Z']), w = sample(['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'], 3);
      return mk('다음 알파벳 대문자 모양 중에서 점대칭도형인 것은 어느 것일까요?', ch(ok), w.map(ch), `${E} ${EN(ok)} 180° 돌려도 처음 모양과 같아요. ${w.join(', ')}${J(w[2], '은', '는').slice(-1)} 180° 돌리면 처음 모양과 달라져요.`); },
    23: () => { const kd = R(0, 3), nm = ['평행사변형', '직사각형', '마름모', '정사각형'][kd], s = R(0, 4), V = LET.slice(s, s + 4), o = LET[s + 4], P = [[[2.4, 0], [0, 4.4], [6.6, 4.4], [9, 0]], [[0, 0], [0, 4.4], [7.4, 4.4], [7.4, 0]], [[-4.6, 0], [0, 2.8], [4.6, 0], [0, -2.8]], [[0, 0], [0, 5], [5, 5], [5, 0]]][kd], c = mid(P[0], P[2]);
      return mk(`${nm} ${V}은 점대칭도형이에요. 이 도형의 대칭의 중심은 어느 점일까요?\n${fg('g523_f', 'b', 'P' + enc(P), 'N' + V, 'l' + enc([P[0], P[2]]), 'l' + enc([P[1], P[3]]), `D${enc([c])}_${o}`)}`, `점 ${o}`, pts(V.split('')),
        `대칭의 중심은 대응점끼리 이은 선분이 만나는 점이에요. 두 대각선이 만나는 점 ${o}을 중심으로 180° 돌리면 처음 도형과 완전히 겹치므로 대칭의 중심은 점 ${o}이에요.`); },
    24: () => { const k = R(0, 3);
      if (k < 2) { const V = 'ㄱㄴㄷㄹㅁㅂ', x = 'ㅅ', P = psPts(6), [i, j] = sample([0, 1, 2], 2).sort(), a = V[i], b = V[i + 3], c = V[j], d = V[j + 3];
        return mk(`점대칭도형에서 대응점끼리 이은 선분 ${a}${b}과 선분 ${c}${d}이 점 ${x}에서 만나요. 이 도형의 대칭의 중심은 어느 점일까요?\n${fg('g523_f', 'b', 'P' + enc(P), 'N' + V, 'M' + enc([P[i], P[i + 3]]), 'M' + enc([P[j], P[j + 3]]), `D0_0_${x}`)}`, `점 ${x}`, pts([a, b, c, d]),
          `점대칭도형에서 대응점끼리 이은 선분은 모두 대칭의 중심에서 만나요. 그래서 대칭의 중심은 점 ${x}이에요.`); }
      if (k === 2) return mk('어떤 점을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹치는 도형을 점대칭도형이라고 해요. 이때 그 점을 무엇이라고 할까요?', '대칭의 중심', sample(['대칭축', '대응점', '대응변', '꼭짓점', '대응각'], 3), '점대칭도형에서 180° 돌릴 때 중심이 되는 점을 대칭의 중심이라고 해요.');
      const s = pick([['par', '평행사변형'], ['rect', '직사각형'], ['rhom', '마름모'], ['sq', '정사각형'], ['r6', '정육각형'], ['circle', '원']]);
      return mk(`${sh(s[0])}\n위 도형은 점대칭도형이에요. 이 도형에서 대칭의 중심은 모두 몇 개일까요?`, '1개', ['2개', '4개', '0개', '6개', '3개'], `${J(s[1], '은', '는')} 점대칭도형이에요. 점대칭도형에서 대칭의 중심은 항상 1개예요.`); },
    25: () => { const { V, f, n } = pointSym(pick([6, 8])), O = n === 6 ? 'ㅇ' : 'ㅈ', i = R(0, n - 1), ans = ang(V, i, f);
      return mk(`점 ${O}을 대칭의 중심으로 하는 점대칭도형이에요. 각 ${ang(V, i)}의 대응각은 어느 것일까요?\n${fg('g523_f', 'b', 'P' + enc(psPts(n)), 'N' + V, `D0_0_${O}`)}`, `각 ${ans}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== f(i))).map(k => `각 ${ang(V, k)}`),
        `점 ${O}을 중심으로 180° 돌리면 점 ${ang(V, i).split('').join(', ')}은 차례로 점 ${ans.split('').join(', ')}과 겹쳐요. 그래서 각 ${ang(V, i)}의 대응각은 각 ${ans}이에요.`); },
    26: () => { const { V, f, n } = pointSym(pick([6, 8])), O = n === 6 ? 'ㅇ' : 'ㅈ', i = R(0, n - 1), j = f(i);
      return mk(`점 ${O}을 대칭의 중심으로 하는 점대칭도형이에요. 변 ${side(V, i)}의 대응변은 어느 것일까요?\n${fg('g523_f', 'b', 'P' + enc(psPts(n)), 'N' + V, `D0_0_${O}`)}`, `변 ${side(V, j)}`, shuffle(range(0, n - 1).filter(k => k !== i && k !== j)).map(k => `변 ${side(V, k)}`),
        `점 ${O}을 중심으로 180° 돌렸을 때 겹치는 변이 대응변이에요. 점 ${V[i]}은 점 ${V[f(i)]}과, 점 ${V[md(i + 1, n)]}은 점 ${V[f(i + 1)]}과 겹치므로 변 ${side(V, i)}의 대응변은 변 ${side(V, j)}이에요.`); },
    27: () => { const { V, f, n } = pointSym(6); let L, C; do { L = sample(range(3, 15), 3); C = ps6(L); } while (!C); C = spin(C); const s = R(0, 5), k = R(0, 2), i = md(s + k, n), j = f(i);
      return mk(`점 ㅇ을 대칭의 중심으로 하는 점대칭도형이에요. 변 ${side(V, j)}의 길이는 몇 cm일까요?\n${fg('g523_f', 'b', 'P' + enc(C.map((_, x) => C[md(x - s, 6)])), 'N' + V, 'S' + [0, 1, 2].map(x => `${md(s + x, 6)}_${cm(L[x])}`).join('_'), 'D0_0_ㅇ')}`, cm(L[k]),
        [...shuffle(L.filter((v, x) => x !== k)), L[k] + 1, L[k] - 1, L[k] * 2].map(cm), `점대칭도형에서 대응변의 길이는 서로 같아요. 변 ${side(V, j)}의 대응변은 변 ${side(V, i)}이므로 (변 ${side(V, j)}) = (변 ${side(V, i)}) = ${cm(L[k])}`); },
    28: () => { const V = 'ㄱㄴㄷㄹㅁㅂ', i = R(0, 5), a = V[i], b = V[md(i + 3, 6)], h = R(3, 15), P = psPts(6), q = P[md(i + 3, 6)], E = '대칭의 중심은 대응점끼리 이은 선분을 똑같이 둘로 나누어요.', one = Math.random() < 0.5;
      const fig = fg('g523_f', 'b', 'P' + enc(P), 'N' + V, `M${enc([P[i], [0, 0]])}${one ? '_' + cm(h) : ''}`, 'M' + enc([[0, 0], q]), 'D0_0_ㅇ');
      return one ? mk(`점 ㅇ을 대칭의 중심으로 하는 점대칭도형이에요. 선분 ${a}ㅇ의 길이가 ${cm(h)}일 때 선분 ${a}${b}의 길이는 몇 cm일까요?\n${fig}`, cm(2 * h), [h, 2 * h + 1, 2 * h - 1, h + 2, 2 * h + 2].map(cm), `점 ${a}의 대응점은 점 ${b}이에요. ${E} (선분 ${a}${b}) = ${h} × 2 = ${2 * h}(cm)`)
        : mk(`점 ㅇ을 대칭의 중심으로 하는 점대칭도형이에요. 선분 ${a}${b}의 길이가 ${cm(2 * h)}일 때 선분 ${b}ㅇ의 길이는 몇 cm일까요?\n${fig}`, cm(h), [2 * h, 4 * h, h + 1, h - 1, h + 2].map(cm), `점 ${a}의 대응점은 점 ${b}이에요. ${E} (선분 ${b}ㅇ) = ${2 * h} ÷ 2 = ${h}(cm)`); },
    29: () => { for (;;) { const p = R(3, 4), k = R(2, 3), xs = sample(range(-p, p), k).sort((a, b) => a - b), ys = xs.map(() => R(1, 3)), Y = Math.max(...ys), j = R(0, k - 1), g = [-5, -4, 5, 4], more = ['D0_0_ㅇ_r'];
        const up = xs.map((x, i) => [x, -ys[i]]), mkP = lo => [[-p, 0], ...up, [p, 0], ...lo], okP = mkP(xs.map((x, i) => [-x, ys[i]])); if (!turnOK(okP, 12) || asym(okP, 1) !== 0) continue;
        const xj = xs[j] + pick([-2, -1, 1, 2]), xl = j ? xs[j - 1] : -p - 1, xh = j < k - 1 ? xs[j + 1] : p + 1, yj = ys[j] >= 3 ? ys[j] - 2 : ys[j] + 2;
        const cand = shuffle([xs.map((x, i) => [x, ys[i]]).reverse(), xs.map((x, i) => [-x, i === j ? yj : ys[i]]), xs.map((x, i) => [-x, Y + 1 - ys[i]]), xs.map((x, i) => [-x, ys[i] + 1]), ...(xj > xl && xj < xh ? [xs.map((x, i) => [-(i === j ? xj : x), ys[i]])] : [])])
          .map(mkP).filter(P => asym(P, 1) >= 6), fs = [...new Set(cand.map(P => gridFig(P, g, more)))]; if (fs.length < 3) continue;
        return mk('모눈종이에 점 ㅇ을 대칭의 중심으로 하는 점대칭도형을 바르게 그린 것은 어느 것일까요?', gridFig(okP, g, more), fs,
          '점 ㅇ을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹쳐야 점대칭도형이에요. 각 꼭짓점의 대응점은 점 ㅇ을 지나는 직선 위에, 점 ㅇ까지의 거리가 같도록 반대쪽에 있어야 해요. 그림을 180° 돌려 보면 한 개만 처음 모양과 똑같아요.'); } },
    30: () => { for (;;) { const P = []; while (P.length < 4) { const p = [pick([-1, 1]) * R(1, 5), pick([-1, 1]) * R(1, 4)]; if (!P.some(q => (q[0] === p[0] && q[1] === p[1]) || (q[0] === -p[0] && q[1] === -p[1]))) P.push(p); }
        const w = R(0, 3), [x, y] = P[w], bad = pick([[-x, y], [x, -y], [-x - 2 * Math.sign(x), -y], [-x, -y - 2 * Math.sign(y)]]), I = P.map(([a, b], i) => i === w ? bad : [-a, -b]), all = [...P, ...I, [0, 0]];
        if (all.some((a, i) => all.some((b, j) => j > i && Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]) * 1.4) < 2))) continue;
        const sd = (v, a, b) => v < 0 ? a : b, at = ([a, b]) => `${sd(a, '왼쪽', '오른쪽')}으로 ${Math.abs(a)}칸, ${sd(b, '위쪽', '아래쪽')}으로 ${Math.abs(b)}칸`;
        const fig = fg('g523_f', 'b', 'G-8_-6_8_6', ...P.map((q, i) => `D${q[0]}_${q[1]}_${GA[i]}_b`), ...I.map((q, i) => `D${q[0]}_${q[1]}_${LET[i]}_r`), 'D0_0_ㅇ');
        return mk(`점 ㅇ을 대칭의 중심으로 하는 점대칭도형을 그리려고 해요. 파란 점 가, 나, 다, 라의 대응점을 차례로 빨간 점 ㄱ, ㄴ, ㄷ, ㄹ로 표시했어요. 대응점을 잘못 표시한 것은 어느 것일까요?\n${fig}`, `점 ${LET[w]}`, pts(range(0, 3).filter(i => i !== w).map(i => LET[i])),
          `대응점은 대칭의 중심 ㅇ에서 반대 방향으로 같은 거리만큼 떨어져 있어요. 점 ${GA[w]}${J(GA[w], '은', '는').slice(-1)} 점 ㅇ에서 ${at(P[w])} 간 곳에 있으므로 대응점은 ${at([-x, -y])} 간 곳에 표시해야 하는데, 점 ${LET[w]}을 ${at(bad)} 간 곳에 잘못 표시했어요.`); } }
  });
  const META = { 1: ['합동인 도형 알아보기', 94], 2: ['합동인 도형 알아보기', 88], 3: ['합동인 두 도형에서 대응점, 대응변, 대응각 알아보기', 94], 4: ['합동인 두 도형에서 대응점, 대응변, 대응각 알아보기', 88], 5: ['대응변의 성질 알아보기(1)', 95], 6: ['대응변의 성질 알아보기(1)', 92], 7: ['대응각의 성질 알아보기(1)', 89], 8: ['대응각의 성질 알아보기(1)', 91], 9: ['선대칭도형 알아보기', 95], 10: ['선대칭도형 알아보기', 92],
    11: ['대칭축 알아보기', 94], 12: ['대칭축 알아보기', 89], 13: ['선대칭도형에서 대응점, 대응변, 대응각 알아보기', 96], 14: ['선대칭도형에서 대응점, 대응변, 대응각 알아보기', 89], 15: ['대응변의 성질 알아보기(2)', 93], 16: ['대응변의 성질 알아보기(2)', 94], 17: ['대응각의 성질 알아보기(2)', 90], 18: ['대응점끼리 이은 선분과 대칭축 사이의 관계 알아보기', 86], 19: ['선대칭도형 그리기', 93], 20: ['선대칭도형 그리기', 95],
    21: ['점대칭도형 알아보기', 87], 22: ['점대칭도형 알아보기', 92], 23: ['대칭의 중심 알아보기', 97], 24: ['대칭의 중심 알아보기', 97], 25: ['점대칭도형에서 대응점, 대응변, 대응각 알아보기', 87], 26: ['점대칭도형에서 대응점, 대응변, 대응각 알아보기', 91], 27: ['대응변의 성질 알아보기(3)', 96], 28: ['대응변의 성질 알아보기(3)', 95], 29: ['점대칭도형 그리기', 91], 30: ['점대칭도형 그리기', 64] };
  return C.unit({ unit: '합동과 대칭', key: '5-2-2', max: 360, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_2_3;
