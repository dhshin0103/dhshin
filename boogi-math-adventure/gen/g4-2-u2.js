// 스쿨 go 문제 생성기 — 초4 2학기 2단원 「삼각형」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-2] 02. 삼각형」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본이 그림 문제인 유형은 파일 아래쪽 「그림으로 내는 유형」에서 삼각형·점 종이·모눈종이 그림으로 내요. 위쪽 T의 같은 번호는 글로 풀어 쓴 예전 틀이에요.
// 「cm」는 '센티미터', 「°」는 '도'로 읽어 받침이 없으므로 뒤에 「인/로/예요」를 그대로 붙였어요. ㄱ·ㄴ·ㄷ 같은 꼭짓점 이름은 받침이 있어요.
const GEN_4_2_2 = (C => {
  const { R, pick, shuffle, sample, NAMES, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const d = v => `${v}°`, cm = v => `${v} cm`;
  const degs = arr => arr.map(d).join(', '), sides = arr => arr.map(cm).join(', ');
  // 변의 길이: 이등변삼각형(정삼각형 아님) / 세 변이 모두 다른 삼각형. 모두 (가장 긴 변) < (나머지 두 변의 합)
  const iso = (lo = 3, hi = 12) => { const a = R(lo, hi), b = pick(range(Math.max(2, a - 4), Math.min(2 * a - 1, a + 4)).filter(v => v !== a)); return shuffle([a, a, b]); };
  const scal = (lo = 3, hi = 13) => { for (let t = 0; t < 200; t++) { const s = sample(range(lo, hi), 3), m = Math.max(...s); if (s[0] + s[1] + s[2] - m > m) return s; } return shuffle([lo + 1, lo + 2, lo + 3]); };
  const eq = n => [n, n, n];
  // 세 각: 합이 180°. 예각삼각형(정삼각형 아님) / 직각삼각형 / 둔각삼각형
  const acute = () => { for (let t = 0; t < 200; t++) { const a = R(31, 89), b = R(31, 89), c = 180 - a - b; if (c >= 20 && c < 90 && !(a === 60 && b === 60)) return shuffle([a, b, c]); } return [50, 60, 70]; };
  const right = () => { const p = R(15, 75); return shuffle([90, p, 90 - p]); };
  const obtuse = () => { const o = R(95, 150), p = R(10, 170 - o); return shuffle([o, p, 180 - o - p]); };
  const byAng = a => `세 각의 크기가 ${degs(a)}인 삼각형`;
  const VS = [['ㄱ', 'ㄴ', 'ㄷ'], ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅅ', 'ㅇ', 'ㅈ']];
  // 삼각형 V의 i번째 꼭짓점의 각 이름, i·j번째 꼭짓점을 이은 변 이름
  const ang = (V, i) => { const o = [0, 1, 2].filter(v => v !== i); return `각 ${V[o[0]]}${V[i]}${V[o[1]]}`; };
  const side = (V, i, j) => `변 ${V[Math.min(i, j)]}${V[Math.max(i, j)]}`;
  // 안에 그릴 작은 삼각형 (가장 긴 변이 cap 이하)
  const isoIn = cap => { for (let t = 0; t < 200; t++) { const a = R(2, cap), b = R(2, cap); if (a !== b && b < 2 * a) return shuffle([a, a, b]); } return [3, 3, 2]; };
  const outIso = () => { const a = R(12, 18), b = pick(range(a - 4, a + 4).filter(v => v !== a)); return shuffle([a, a, b]); };

  const T = {
    1: () => { const ok = iso();
      return mk('삼각형의 세 변의 길이를 나타낸 것이에요. 이등변삼각형은 어느 것일까요?', sides(ok), [scal(), scal(), scal(), scal(), scal()].map(sides),
        `이등변삼각형은 두 변의 길이가 같아요. ${sides(ok)}에는 길이가 같은 변이 2개 있어요.`); },
    2: () => { const n = R(3, 15), x = pick([25, 30, 35, 40, 50, 55, 65, 70, 75, 80]);
      const L = ['세 개의 선분으로 이루어진 도형이에요.', pick([`길이가 ${cm(n)}인 변이 2개 있고, 나머지 한 변은 길이가 달라요.`, '두 변의 길이만 같아요.']), pick([`크기가 ${d(x)}인 각이 2개 있어요.`, '두 각의 크기만 같아요.'])];
      return mk(`다음은 어떤 도형에 대한 설명일까요?\n${L.map(s => `• ${s}`).join('\n')}`, '이등변삼각형', sample(['직사각형', '정사각형', '직각삼각형', '정삼각형', '마름모', '사다리꼴'], 3),
        '세 개의 선분으로 이루어진 도형은 삼각형이에요. 이등변삼각형은 두 변의 길이가 같고 두 각의 크기가 같아요.'); },
    3: () => { const t = iso(), q = pick([`세 변의 길이가 ${sides(t)}인 삼각형처럼 두 변의 길이가 같은 삼각형을 □이라고 해요.`, `「두 변의 길이가 같은 삼각형을 □이라고 해요.」 예를 들어 세 변의 길이가 ${sides(t)}인 삼각형이 있어요.`]);
      return mk(`${q}\n□ 안에 들어갈 알맞은 말은 어느 것일까요?`, '이등변삼각형', sample(['직각삼각형', '정삼각형', '삼각기둥', '정사각형', '직사각형', '사각형'], 3), '두 변의 길이가 같은 삼각형을 이등변삼각형이라고 해요.'); },
    4: () => { const A = R(1, 3), L = pick([2, 4, 6]), B = A + L, mid = A + L / 2, h = R(2, 4);
      const bad = c => c === mid || (c - A) * (c - A) + h * h === L * L || (c - B) * (c - B) + h * h === L * L, p = c => `왼쪽에서 ${c}번째 점`;
      return mk(`점이 가로와 세로로 같은 간격으로 찍힌 점 종이가 있어요. 한 줄에서 왼쪽에서 ${A}번째 점과 ${B}번째 점을 이어 선분을 그었어요.\n이 선분을 한 변으로 하는 이등변삼각형을 그리려고, ${h}줄 아래에 있는 점 하나를 선분의 양 끝점과 이으려고 해요. 어느 점과 이어야 할까요?`, p(mid),
        shuffle(range(1, B + 4).filter(c => !bad(c))).map(p), `두 변의 길이가 같아지려면 선분의 양 끝점에서 같은 거리에 있는 점과 이어야 해요. ${A}번째 점과 ${B}번째 점의 한가운데 아래에 있는 ${p(mid)}이에요.`); },
    5: () => { const n = R(3, 13);
      return mk('삼각형의 세 변의 길이를 나타낸 것이에요. 정삼각형은 어느 것일까요?', sides(eq(n)), shuffle([iso(), iso(), iso(), scal(), scal()]).map(sides),
        `정삼각형은 세 변의 길이가 모두 같아요. 세 변의 길이가 같은 것은 ${sides(eq(n))}예요.`); },
    6: () => { const n = R(3, 30), o = pick(['삼각형 모양의 교통 표지판', '삼각형 모양의 과자', '삼각형 모양의 색종이 조각', '삼각형 모양의 액자', '삼각형 모양의 깃발', '수수깡 3개로 만든 삼각형']);
      return mk(`${o}의 세 변의 길이를 재었더니 모두 ${cm(n)}로 같았어요. 이러한 도형을 무엇이라고 할까요?`, '정삼각형', sample(['정사각형', '직각삼각형', '둔각삼각형', '직사각형', '사다리꼴'], 3), '세 변의 길이가 같은 삼각형을 정삼각형이라고 해요.'); },
    7: () => { const n = R(3, 15), q = pick([`세 변의 길이가 ${sides(eq(n))}인 삼각형처럼 세 변의 길이가 같은 삼각형을 □이라고 해요.`, `「세 변의 길이가 같은 삼각형을 □이라고 해요.」 예를 들어 세 변의 길이가 모두 ${cm(n)}인 삼각형이 있어요.`]);
      return mk(`${q}\n□ 안에 들어갈 알맞은 말은 어느 것일까요?`, '정삼각형', sample(['이등변삼각형', '직각삼각형', '삼각기둥', '둔각삼각형', '정사각형', '직사각형'], 3), '세 변의 길이가 모두 같은 삼각형을 정삼각형이라고 해요.'); },
    8: () => { const s = R(9, 15), f = (o, i) => `큰 삼각형: ${sides(o)} / 작은 삼각형: ${sides(i)}`, ok = [eq(s), isoIn(Math.floor(s / 2))];
      const w = [[outIso(), eq(R(2, 4))], [eq(R(9, 15)), scal(2, 4)], [outIso(), isoIn(4)], [scal(10, 16), isoIn(4)], [scal(10, 16), eq(R(2, 4))]];
      return mk('큰 삼각형 안에 작은 삼각형을 그리고, 두 삼각형의 세 변의 길이를 재었어요. 정삼각형 안에 이등변삼각형을 그린 것은 어느 것일까요?', f(...ok), shuffle(w).map(v => f(...v)),
        `큰 삼각형은 세 변의 길이가 모두 ${cm(s)}로 같으므로 정삼각형이고, 작은 삼각형은 두 변의 길이가 같으므로 이등변삼각형이에요.`); },
    9: () => { const fwd = Math.random() < 0.7, s = R(9, 15), o = fwd ? eq(s) : outIso(), i = fwd ? isoIn(Math.floor(s / 2)) : eq(R(2, 4)), f = (a, b) => `${a} 안에 ${b}을 그렸어요.`;
      const ok = fwd ? f('정삼각형', '이등변삼각형') : f('이등변삼각형', '정삼각형');
      return mk(`세 변의 길이가 ${sides(o)}인 삼각형 안에 세 변의 길이가 ${sides(i)}인 삼각형을 그렸어요. 바르게 설명한 것은 어느 것일까요?`, ok,
        shuffle([fwd ? f('이등변삼각형', '정삼각형') : f('정삼각형', '이등변삼각형'), f('정삼각형', '정삼각형'), f('이등변삼각형', '직각삼각형'), f('직각삼각형', '정삼각형')]),
        fwd ? `바깥쪽 삼각형은 세 변의 길이가 모두 같으므로 정삼각형이고, 안쪽 삼각형은 두 변의 길이만 같으므로 이등변삼각형이에요.` : `바깥쪽 삼각형은 두 변의 길이만 같으므로 이등변삼각형이고, 안쪽 삼각형은 세 변의 길이가 모두 같으므로 정삼각형이에요.`); },
    10: () => { const L = ['가', '나', '다', '라', '마', '바'], isoIdx = sample([0, 1, 2, 3, 4, 5], 3).sort(), xs = sample(range(4, 17).filter(v => v !== 12), 3).map(v => v * 5);
      let k = 0; const tri = L.map((_, i) => { if (isoIdx.includes(i)) { const x = xs[k++]; return shuffle([x, x, 180 - 2 * x]); }
        for (let t = 0; t < 200; t++) { const a = pick([acute, obtuse, right])(); if (new Set(a).size === 3) return a; } return [40, 60, 80]; });
      const all = []; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 6; c++) all.push([a, b, c]);
      const nm = t => t.map(i => L[i]).join(', '), w = shuffle(all.filter(t => t.filter(i => isoIdx.includes(i)).length === 2)).concat(shuffle(all.filter(t => t.filter(i => isoIdx.includes(i)).length === 1)));
      return mk(`각도기로 삼각형 6개의 세 각의 크기를 재었어요.\n${tri.map((a, i) => `${L[i]}: ${degs(a)}`).join('\n')}\n이등변삼각형을 모두 찾아 기호를 쓴 것은 어느 것일까요?`, nm(isoIdx), w.map(nm),
        `두 각의 크기가 같은 삼각형은 이등변삼각형이에요. 크기가 같은 각이 2개 있는 삼각형은 ${nm(isoIdx)}예요.`); },
    11: () => { const V = pick(VS), p = R(0, 2), [q, r] = [0, 1, 2].filter(v => v !== p), n = R(3, 20), pr = (i, j) => `${ang(V, i)}과 ${ang(V, j)}`;
      return mk(`삼각형 ${V.join('')}에서 ${side(V, p, q)}과 ${side(V, p, r)}의 길이가 ${cm(n)}로 같아요. 이 이등변삼각형에서 크기가 같은 두 각은 어느 것일까요?`, pr(q, r), [pr(Math.min(p, q), Math.max(p, q)), pr(Math.min(p, r), Math.max(p, r)), '크기가 같은 두 각은 없어요.'],
        `이등변삼각형에서는 길이가 같은 두 변이 만나는 꼭짓점 ${V[p]}이 아닌 나머지 두 꼭짓점의 각의 크기가 같아요. 그래서 ${pr(q, r)}의 크기가 같아요.`); },
    12: () => { const x = R(15, 44), ans = 90 - x;
      return mk(`종이를 반으로 접은 다음, 접은 선에서 시작해 비스듬히 잘라 낸 조각을 펼쳤더니 이등변삼각형이 되었어요. 접은 선은 이 삼각형을 똑같은 직각삼각형 2개로 나누어요.\n접은 선과 자른 변 사이의 각 ㉮의 크기가 ${d(x)}일 때, 자른 변과 밑변 사이의 각 ㉯의 크기는 몇 도일까요?`, d(ans),
        shuffle([ans + 5, ans - 5, ans + 10, ans - 10, 2 * x, 180 - 2 * x, 180 - x].filter(v => v > 0)).map(d),
        `접은 선과 밑변이 만나는 각은 90°예요. 직각삼각형의 세 각의 크기의 합은 180°이므로 (각 ㉯의 크기) = 180° - (${d(x)} + 90°) = ${d(ans)}예요.`); },
    13: () => { const V = pick(VS), p = R(0, 2), [q, r] = shuffle([0, 1, 2].filter(v => v !== p)), n = R(4, 30), x = pick(range(8, 16).filter(v => v !== 12)) * 5;
      return mk(`삼각형 ${V.join('')}에서 ${ang(V, q)}과 ${ang(V, r)}의 크기가 ${d(x)}로 같고, ${side(V, p, r)}의 길이는 ${cm(n)}예요. ${side(V, p, q)}의 길이는 몇 cm일까요?`, cm(n),
        shuffle([n + 1, n - 1, n + 2, n - 2, n * 2]).map(cm), `두 각의 크기가 같으므로 이등변삼각형이에요. 크기가 같은 두 각과 마주 보는 ${side(V, p, q)}과 ${side(V, p, r)}의 길이가 같으므로 ${cm(n)}예요.`); },
    14: () => { const n = R(2, 40);
      return mk(`한 변의 길이가 ${cm(n)}인 정삼각형이 있어요. 「이 정삼각형의 세 각의 크기는 모두 □°예요.」\n□ 안에 들어갈 알맞은 수는 어느 것일까요?`, 60, sample([30, 45, 75, 90, 120, 180], 3), '정삼각형의 세 각의 크기는 변의 길이와 관계없이 모두 60°예요.'); },
    15: () => { const [n, m, k] = sample(range(3, 15), 3), x = pick(range(15, 50).filter(v => v !== 30)) * 2, b = (180 - x) / 2, two = (l, a) => `두 변의 길이가 ${cm(l)}로 같고, 그 두 변 사이의 각의 크기가 ${d(a)}인 삼각형`;
      return mk('정삼각형이 아닌 것은 어느 것일까요?', two(n, x), sample(['세 각의 크기가 모두 60°인 삼각형', `세 변의 길이가 모두 ${cm(m)}인 삼각형`, two(k, 60), '두 각의 크기가 60°, 60°인 삼각형'], 3),
        `${two(n, x)}은 이등변삼각형이에요. 나머지 두 각의 크기의 합은 180° - ${d(x)} = ${d(180 - x)}이므로 각각 ${d(b)}예요. 세 각의 크기가 모두 같지는 않으므로 정삼각형이 아니에요.`); },
    16: () => { const n = R(3, 12), m = pick(range(3, 12).filter(v => v !== n)), y = pick([40, 50, 70, 80]), k = R(0, 2);
      const [ok, e] = [[`두 변의 길이가 모두 ${cm(n)}이고, 한 각의 크기가 60°인 삼각형`, '두 변의 길이가 같으면 이등변삼각형이고, 이등변삼각형은 두 각의 크기가 같아요. 한 각의 크기가 60°이면 세 각의 크기가 모두 60°가 되어 정삼각형이에요.'],
        ['두 각의 크기가 모두 60°인 삼각형', '나머지 한 각의 크기도 180° - 60° - 60° = 60°예요. 세 각의 크기가 모두 60°이므로 정삼각형이에요.'],
        [`세 변의 길이가 모두 ${cm(n)}인 삼각형`, '세 변의 길이가 같은 삼각형이 정삼각형이에요.']][k];
      return mk('정삼각형은 어느 것일까요?', ok, sample([`두 각의 크기가 60°, ${d(y)}인 삼각형`, `세 변의 길이가 ${sides([m, m, m + 1])}인 삼각형`, `두 변의 길이가 ${sides([m, m + 1])}이고, 한 각의 크기가 60°인 삼각형`, `두 변의 길이가 모두 ${cm(m)}이고, 한 각의 크기가 ${d(y)}인 삼각형`, `세 각의 크기가 50°, 60°, 70°인 삼각형`], 3), e); },
    17: () => { const n = R(2, 12);
      return Math.random() < 0.6 ? mk(`길이가 ${cm(n)}인 선분을 긋고, 컴퍼스를 ${cm(n)}만큼 벌려 선분의 양 끝점을 중심으로 하는 원을 각각 그렸어요. 두 원이 만나는 점과 선분의 양 끝점을 이어 삼각형을 그렸어요. 어떤 삼각형일까요?`, '정삼각형',
          sample(['직각삼각형', '둔각삼각형', '직각이등변삼각형', '세 변의 길이가 모두 다른 삼각형'], 3), `세 변은 모두 반지름이 ${cm(n)}인 원의 반지름과 길이가 같으므로 세 변의 길이가 ${cm(n)}로 같아요. 그래서 정삼각형이에요.`)
        : mk(`길이가 ${cm(n)}인 선분의 양 끝점을 중심으로 하는 원을 컴퍼스로 각각 그리고, 두 원이 만나는 점과 선분의 양 끝점을 이어 정삼각형을 그리려고 해요. 컴퍼스를 몇 cm만큼 벌려야 할까요?`, cm(n),
          shuffle([n + 1, n - 1, n * 2, n + 2, n * 3]).map(cm), `정삼각형은 세 변의 길이가 같아요. 나머지 두 변의 길이도 ${cm(n)}가 되도록 컴퍼스를 ${cm(n)}만큼 벌려 원을 그려요.`); },
    18: () => { const n = R(3, 25), ans = 2 * n + 60;
      return mk(`한 변의 길이가 ${cm(n)}인 정삼각형이 있어요.\n「나머지 두 변의 길이는 각각 □ cm, □ cm이고, 한 각의 크기는 □°예요.」\n□ 안에 알맞은 세 수의 합은 얼마일까요?`, ans,
        shuffle([n + 60, 3 * n + 60, 2 * n + 90, ans + 10, ans - 10, 2 * n + 30, ans + 20]), `정삼각형은 세 변의 길이가 같고 세 각의 크기가 60°로 모두 같아요. 그래서 □ 안에 알맞은 수의 합은 ${n} + ${n} + 60 = ${C.Y(ans)}.`); },
    19: () => { const n = R(3, 30), pr = (a, b) => `${a}, ${b}`;
      return mk(`한 변의 길이가 ${cm(n)}인 정삼각형이 있어요.\n「다른 한 변의 길이는 (가) cm이고, 한 각의 크기는 (나)°예요.」\n(가), (나)에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, pr(n, 60),
        shuffle([pr(n - 1, 60), pr(n - 2, 60), pr(n, 70), pr(n - 1, 70), pr(n, 90), pr(n + 1, 60), pr(n * 2, 60), pr(n, 180)]), `정삼각형의 한 각의 크기는 60°이고, 세 변의 길이는 같아요. 그래서 (가)는 ${n}, (나)는 60이에요.`); },
    20: () => { const e = '세 각이 모두 예각인 삼각형을 예각삼각형이라고 해요.';
      return Math.random() < 0.5 ? mk('「삼각형의 (가) 각이 모두 (나)인 삼각형을 예각삼각형이라고 해요.」\n(가), (나)에 들어갈 알맞은 말을 차례로 쓴 것은 어느 것일까요?', '세, 예각', sample(['두, 둔각', '두, 예각', '세, 둔각', '한, 예각', '세, 직각', '한, 둔각'], 3), e)
        : mk('「세 각이 모두 (가)인 삼각형을 (나)이라고 해요.」\n(가), (나)에 들어갈 알맞은 말을 차례로 쓴 것은 어느 것일까요?', '예각, 예각삼각형', sample(['둔각, 둔각삼각형', '직각, 직각삼각형', '예각, 정삼각형', '예각, 둔각삼각형', '둔각, 예각삼각형', '예각, 직각삼각형'], 3), e); },
    21: () => { const a = acute(), o = pick(['고대 이집트의 왕릉인 피라미드의 한 면', '삼각 김밥의 한 면', '텐트의 앞쪽 면', '삼각형 모양 지붕의 앞쪽 면', '산 모양을 본뜬 삼각형 표지판', '조각 케이크의 윗면']);
      return mk(`${J2(o)} 세 각의 크기가 ${degs(a)}인 삼각형 모양이에요. 이 삼각형은 어떤 삼각형일까요?`, '예각삼각형', ['직각삼각형', '둔각삼각형', pick(['정삼각형', '직각이등변삼각형'])],
        `${degs(a)}는 모두 90°보다 작은 예각이에요. 세 각이 모두 예각이므로 예각삼각형이에요.`); },
    22: () => { const a = acute();
      return mk('다음 삼각형 중에서 예각삼각형은 어느 것일까요?', byAng(a), shuffle([right(), obtuse(), obtuse(), right(), obtuse(), right()]).map(byAng), `예각삼각형은 세 각이 모두 예각인 삼각형이에요. ${degs(a)}는 모두 90°보다 작아요.`); },
    23: () => { const w = R(2, 4), h = R(Math.max(3, w), 5), k = R(1, w - 1), lf = Math.random() < 0.5, near_ = lf ? '왼쪽' : '오른쪽', in_ = lf ? '오른쪽' : '왼쪽', mv = (s, v) => `${s}으로 ${v}칸`;
      return mk(`모눈종이에 직각삼각형을 그렸어요. 밑변은 가로로 ${w}칸이고, 꼭짓점 ㉠은 밑변의 ${near_} 끝점에서 위로 똑바로 ${h}칸 올라간 곳에 있어요.\n이 직각삼각형을 예각삼각형으로 만들려면 꼭짓점 ㉠을 어느 쪽으로 몇 칸 옮겨야 할까요?`, mv(in_, k),
        shuffle([mv(near_, 1), mv(near_, 2), mv(near_, 3), mv(in_, w), mv(in_, w + 1)]),
        `꼭짓점 ㉠을 ${mv(in_, k)} 옮기면 ㉠이 밑변의 양 끝점 사이의 위쪽에 놓여 세 각이 모두 예각이 돼요. ${near_}으로 옮기거나 ${in_}으로 ${w}칸보다 더 옮기면 둔각삼각형이 돼요.`); },
    24: () => Math.random() < 0.6 ? mk('「삼각형의 세 각 중 (가) 각이 둔각인 삼각형을 (나)이라고 해요.」\n(가), (나)에 들어갈 알맞은 말을 차례로 쓴 것은 어느 것일까요?', '한, 둔각삼각형', sample(['두, 예각삼각형', '세, 예각삼각형', '두, 둔각삼각형', '한, 직각삼각형', '세, 둔각삼각형', '한, 예각삼각형'], 3), '한 각이 둔각인 삼각형을 둔각삼각형이라고 해요.')
      : mk('「한 각이 (가)인 삼각형을 둔각삼각형이라고 하고, 한 각이 (나)인 삼각형을 직각삼각형이라고 해요.」\n(가), (나)에 들어갈 알맞은 말을 차례로 쓴 것은 어느 것일까요?', '둔각, 직각', ['직각, 둔각', '예각, 직각', '둔각, 예각', '예각, 둔각'], '한 각이 둔각인 삼각형을 둔각삼각형, 한 각이 직각인 삼각형을 직각삼각형이라고 해요.'),
    25: () => { const a = obtuse(), o = Math.max(...a);
      return mk('둔각삼각형은 어느 것일까요?', byAng(a), shuffle([acute(), right(), acute(), right(), acute(), right()]).map(byAng), `둔각삼각형은 한 각이 둔각인 삼각형이에요. ${d(o)}는 90°보다 크고 180°보다 작은 둔각이에요.`); },
    26: () => { const two = (a, b) => `두 각의 크기가 ${d(a)}, ${d(b)}인 삼각형`, a = R(15, 60), b = R(15, 85 - a) , c = 180 - a - b;
      const rt = () => { const p = R(20, 44); return two(...shuffle([p, 90 - p]).slice(0, 2).sort((x, y) => y - x)); }, ac = () => { for (let t = 0; t < 200; t++) { const p = R(35, 85), q = R(35, 85); if (p + q > 95) return two(p, q); } return two(60, 70); };
      return mk('다음 중 둔각삼각형은 어느 것일까요?', two(a, b), shuffle([rt(), ac(), ac(), rt(), ac(), rt(), ac()]), `나머지 한 각의 크기를 구해요. 180° - ${d(a)} - ${d(b)} = ${d(c)}이고 ${d(c)}는 둔각이므로 둔각삼각형이에요.`); },
    27: () => { const L = ['㉠', '㉡', '㉢'], K = shuffle(['a', 'r', 'o']), t = { a: acute(), r: right(), o: obtuse() }, A = L[K.indexOf('a')], Rt = L[K.indexOf('r')], O = L[K.indexOf('o')], pr = (x, y) => `${x}, ${y}`;
      return mk(`세 삼각형의 세 각의 크기예요.\n${L.map((l, i) => `${l}: ${degs(t[K[i]])}`).join('\n')}\n「예각삼각형은 (가)이고, 둔각삼각형은 (나)예요.」\n(가), (나)에 알맞은 기호를 차례로 쓴 것은 어느 것일까요?`, pr(A, O),
        shuffle([pr(O, A), pr(A, Rt), pr(Rt, O), pr(Rt, A), pr(O, Rt)]), `세 각이 모두 예각인 삼각형은 ${A}, 한 각이 둔각(${d(Math.max(...t.o))})인 삼각형은 ${O}이에요. ${Rt}은 한 각이 직각인 직각삼각형이에요.`); },
    28: () => { const P = [['정삼각형', 3], ['예각삼각형', 3], ['직각삼각형', 2], ['둔각삼각형', 2]], S = sample(P, pick([2, 3, 3])), tot = S.reduce((s, v) => s + v[1], 0);
      return mk(`다음 삼각형에서 찾을 수 있는 예각은 모두 몇 개일까요?\n「${S.map(v => v[0]).join(', ')}」`, `${tot}개`, near(tot, 2, 9).map(v => `${v}개`),
        `${S.map(v => `${v[0]}: 예각 ${v[1]}개`).join(', ')} → ${S.map(v => v[1]).join(' + ')} = ${tot}(개)`); },
    29: () => { const r = Math.random(), x = r < 0.55 ? pick(range(10, 17).filter(v => v !== 12)) * 5 : r < 0.9 ? R(4, 8) * 5 : 45, y = 180 - 2 * x, k = y < 90 ? '예각' : y === 90 ? '직각' : '둔각', pr = (a, b) => `${a}, ${b}삼각형`;
      const all = ['이등변삼각형', '정삼각형'].flatMap(a => ['예각', '직각', '둔각'].map(b => pr(a, b)));
      return mk(`두 변의 길이가 같고, 세 각의 크기가 ${degs(shuffle([x, x, y]))}인 삼각형이 있어요. 이 삼각형의 이름이 될 수 있는 것을 모두 고른 것은 어느 것일까요?`, pr('이등변삼각형', k), shuffle(all),
        `두 변의 길이가 같으므로 이등변삼각형이에요. 또, ${k === '예각' ? '세 각이 모두 예각이므로' : `한 각이 ${k}(${d(y)})이므로`} ${k}삼각형이에요. 세 변의 길이가 모두 같지는 않으므로 정삼각형은 아니에요.`); },
    30: () => { const n = R(2, 40), opts = ['예각삼각형', '직각삼각형', '둔각삼각형', '각도기로 재어 보기 전에는 알 수 없어요.'];
      if (Math.random() < 0.5) return mk(`세 변의 길이가 ${sides(eq(n))}인 삼각형이 있어요. 이 삼각형을 각의 크기에 따라 분류하면 어떤 삼각형일까요?`, '예각삼각형', opts.slice(1), '세 변의 길이가 같으므로 정삼각형이에요. 정삼각형은 세 각의 크기가 모두 60°이므로 예각삼각형이에요.');
      const x = R(10, 70) * 2, b = (180 - x) / 2, k = x < 90 ? '예각' : x === 90 ? '직각' : '둔각';
      return mk(`두 변의 길이가 ${cm(n)}로 같고, 그 두 변 사이의 각의 크기가 ${d(x)}인 삼각형이 있어요. 이 삼각형을 각의 크기에 따라 분류하면 어떤 삼각형일까요?`, `${k}삼각형`, opts,
        `이등변삼각형이므로 나머지 두 각의 크기는 각각 (180° - ${d(x)}) ÷ 2 = ${d(b)}예요. ${k === '예각' ? '세 각이 모두 예각이므로' : `한 각이 ${k}이므로`} ${k}삼각형이에요.`); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 삼각형·점 종이·모눈종이 그림을 보여 줘요. 삼각형은 모두 실제 각도대로 그려요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, txt, OL, f1 } = FIG.h;
  const RED = '#e5484d', DRED = '#c0262b', BLUE = '#1d5fbf', GRID = '#8fc6ea', CIRC = ['㉠', '㉡', '㉢', '㉣'], GA = ['가', '나', '다', '라', '마', '바'];
  const rad = t => t * Math.PI / 180, dv = t => [Math.cos(rad(t)), -Math.sin(rad(t))];   // 각도(도, 시계 반대 방향) → 화면 방향
  const ad = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const un = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const P2 = p => `${f1(p[0])} ${f1(p[1])}`;
  const pa = (dd, col = OL, sw = 2.4, extra = '') => `<path d="${dd}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const tw = (s, fs) => [...String(s)].reduce((w, ch) => w + (/[0-9a-zA-Z()]/.test(ch) ? 0.56 : ch === '°' ? 0.42 : ch === ' ' ? 0.3 : 1), 0) * fs;   // 글자 너비 어림
  const lab = (p, s, fs = 13, fill = DRED) => txt(p[0], p[1] + fs * 0.36, s, fs, fill);
  const strs = s => String(s === undefined ? '' : s).split('_'), nums = s => String(s).split('_').map(Number);
  // 세 각이 A(꼭짓점 0, 1, 2)인 삼각형. 가장 긴 변이 S, 변 0→1의 방향이 rot. 사인 법칙으로 변의 길이를 정해요
  const triGeo = (A, rot, S) => { const sn = A.map(v => Math.sin(rad(v))), m = Math.max(...sn); return [[0, 0], ad([0, 0], dv(rot), S * sn[2] / m), ad([0, 0], dv(rot + A[0]), S * sn[1] / m)]; };
  // 삼각형과 표시. al: 각 표시('' 없음, r 직각 표시, a 호만, 그 밖의 글자), sl: 변 k(꼭짓점 k와 k+1 사이)에 쓸 글자, vn: 꼭짓점 이름, thr: 이 각도보다 작은 각의 글자는 꼭짓점 바깥에 써요
  const triDraw = (A, rot, S, o = {}) => { const P = triGeo(A, rot, S), fs = o.fs || 13, thr = o.thr === undefined ? 38 : o.thr, L = []; let b = poly(P, o.fill || '#f6fbff', 2.4);
    P.forEach((p, i) => { const u1 = un(p, P[(i + 1) % 3]), u2 = un(p, P[(i + 2) % 3]), m = un([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]), lb = (o.al || [])[i] || '', nm = (o.vn || [])[i] || ''; let out = 3;
      if (lb === 'r') b += pa(`M${P2(ad(p, u1, 9))} L${P2(ad(ad(p, u1, 9), u2, 9))} L${P2(ad(p, u2, 9))}`, RED, 1.8);
      else if (lb) { const r = o.r || (A[i] < 35 ? 19 : A[i] > 100 ? 10 : 13), hw = tw(lb, fs) / 2, hh = fs * 0.5;
        b += pa(`M${P2(ad(p, u1, r))} A${r} ${r} 0 0 ${u1[0] * u2[1] - u1[1] * u2[0] > 0 ? 1 : 0} ${P2(ad(p, u2, r))}`, RED, 1.8);
        if (lb !== 'a') { if (A[i] >= thr) L.push([ad(p, m, Math.max(r + 5 + hh, hh + (hw + 2) / Math.tan(rad(A[i] / 2)))), lb, fs, DRED]);
          else { const dd = 4 + Math.abs(m[0]) * hw + Math.abs(m[1]) * hh; L.push([ad(p, m, -dd), lb, fs, DRED]); out = 2 * dd; } } }
      if (nm) { const hw = tw(nm, 15) / 2; L.push([ad(p, m, -(out + 2 + Math.abs(m[0]) * hw + Math.abs(m[1]) * 7.5)), nm, 15, OL]); } });
    [0, 1, 2].forEach(k => { const p = P[k], q = P[(k + 1) % 3], t = P[(k + 2) % 3], mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = un(p, q); let n = [-u[1], u[0]]; if (n[0] * (t[0] - mid[0]) + n[1] * (t[1] - mid[1]) > 0) n = [-n[0], -n[1]];
      const s = (o.sl || [])[k] || ''; if (s) { const hw = tw(s, fs) / 2, hh = fs * 0.5; L.push([ad(mid, n, 4 + Math.abs(n[0]) * hw + Math.abs(n[1]) * hh), s, fs, BLUE]); } });
    // 안쪽에 쓴 글자끼리 겹치면 각의 글자를 모두 꼭짓점 바깥에 써요
    if (thr < 900 && L.some((x, i) => L.some((y, j) => j > i && Math.abs(x[0][0] - y[0][0]) < (tw(x[1], x[2]) + tw(y[1], y[2])) / 2 + 3 && Math.abs(x[0][1] - y[0][1]) < (x[2] + y[2]) / 2 + 2))) return triDraw(A, rot, S, { ...o, thr: 999 });
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), box = [Math.min(...xs) - 2, Math.min(...ys) - 2, Math.max(...xs) + 2, Math.max(...ys) + 2];
    L.forEach(([p, s, z, c]) => { const hw = tw(s, z) / 2, hh = z * 0.55; box[0] = Math.min(box[0], p[0] - hw); box[1] = Math.min(box[1], p[1] - hh); box[2] = Math.max(box[2], p[0] + hw); box[3] = Math.max(box[3], p[1] + hh); b += lab(p, s, z, c); });
    return { b, box }; };
  // (x0, y0)에서 시작하는 w×h 칸에 글자까지 모두 들어가도록 크기를 맞춰 가운데에 놓아요
  const triFit = (A, rot, o, x0, y0, w, h) => { let S = 300, g;
    for (let t = 0; t < 14; t++) { g = triDraw(A, rot, S, o); const k = Math.min((w - 6) / (g.box[2] - g.box[0]), (h - 6) / (g.box[3] - g.box[1])); if (k >= 1) break; S *= k * 0.985; }
    return `<g transform="translate(${f1(x0 + w / 2 - (g.box[0] + g.box[2]) / 2)} ${f1(y0 + h / 2 - (g.box[1] + g.box[3]) / 2)})">${g.b}</g>`; };
  const SZ = { w: [150, 118, 'wide'], b: [220, 176, 'big'] };
  // 삼각형 한 개. angs: '70_70_40', rot: 돌린 각도, al: 각 표시, sl: 변 표시, vn: 꼭짓점 이름, sz: w(보기용)·b(문제용)
  FIG.add('g422_tri', (angs, rot = 0, al = '', sl = '', vn = '', sz = 'w') => { const A = nums(angs), [W, H, cls] = SZ[sz] || SZ.w; if (A.length !== 3 || A.some(v => !(v > 0)) || A[0] + A[1] + A[2] !== 180) return '';
    return svg(W, H, triFit(A, +rot, { al: strs(al), sl: strs(sl), vn: [...String(vn)], fs: sz === 'b' ? 14 : 13 }, 0, 0, W, H), cls); });
  // 삼각형 여러 개를 칸에 나누어 그려요. mode n: 세 각의 크기를 모두 적어요(가, 나, 다 …), m: 직각 표시만 해요(㉠, ㉡, ㉢)
  FIG.add('g422_set', (mode, ...a) => { const n = a.length / 2, cols = 3, cw = mode === 'n' ? 124 : 110, ch = mode === 'n' ? 126 : 112, rows = Math.ceil(n / cols); let b = '';
    for (let i = 0; i < n; i++) { const A = nums(a[2 * i]), x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch; if (A.length !== 3 || A[0] + A[1] + A[2] !== 180) return '';
      b += lab([x0 + 13, y0 + 12], (mode === 'n' ? GA : CIRC)[i], 15, OL) + triFit(A, +a[2 * i + 1], mode === 'n' ? { al: A.map(v => `${v}°`), thr: 999, fs: 13, r: 8 } : { al: A.map(v => v === 90 ? 'r' : '') }, x0 + 2, y0 + 18, cw - 4, ch - 20); }
    return svg(cols * cw, rows * ch, b, 'big'); });
  // 점 종이. 위에서 둘째 줄의 A번째 점과 B번째 점을 이은 선분, h줄 아래의 점 4개(cs)에 ㉠~㉣
  FIG.add('g422_dot', (A, B, h, cs) => { A = +A; B = +B; h = +h; const s = 20, x0 = 20, y0 = 16, X = c => x0 + (c - 1) * s, ys = y0 + s, yc = ys + h * s, H = yc + 30;
    return svg(220, H, `<rect x="2" y="2" width="216" height="${H - 4}" rx="8" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>${FIG.h.dotGrid(10, h + 2, s, x0, y0)}${pa(`M${X(A)} ${ys} H${X(B)}`, OL, 2.6)}<circle cx="${X(A)}" cy="${ys}" r="3.2" fill="${OL}"/><circle cx="${X(B)}" cy="${ys}" r="3.2" fill="${OL}"/>`
      + nums(cs).map((c, i) => `<circle cx="${X(c)}" cy="${yc}" r="3.6" fill="${RED}"/>` + lab([X(c), yc + 15], CIRC[i], 14, DRED)).join(''), 'big'); });
  // 정삼각형 칸 종이 위의 큰 삼각형과 작은 삼각형. 점은 (X, Y): 가로 반 칸 단위 X, 줄 번호 Y
  FIG.add('g422_tg', (outer, inner, sz = 'w') => { const big = sz === 'b', W = big ? 220 : 150, H = big ? 170 : 118, s = big ? 20 : 14, hh = s * 0.866, O = nums(outer), I = nums(inner); if (O.length !== 6 || I.length !== 6) return '';
    const xs = [0, 2, 4].map(k => O[k]), ys = [1, 3, 5].map(k => O[k]), ox = W / 2 - (Math.min(...xs) + Math.max(...xs)) / 2 * s / 2, oy = H / 2 + (Math.min(...ys) + Math.max(...ys)) / 2 * hh;
    const pts = a => [0, 2, 4].map(k => [ox + a[k] * s / 2, oy - a[k + 1] * hh]); let g = '';
    for (let j = -12; j <= 12; j++) g += `M0 ${f1(oy - j * hh)} H${W} `;
    for (let i = -24; i <= 24; i++) { const x = ox + i * s; g += `M${f1(x - 150)} ${f1(oy - 259.8)} L${f1(x + 150)} ${f1(oy + 259.8)} M${f1(x + 150)} ${f1(oy - 259.8)} L${f1(x - 150)} ${f1(oy + 259.8)} `; }
    return svg(W, H, `<rect width="${W}" height="${H}" fill="#f4fbff"/><path d="${g}" stroke="${GRID}" stroke-width="${big ? 1 : 0.8}" fill="none"/>${poly(pts(O), 'none', big ? 2.8 : 2.6)}${poly(pts(I), 'none', big ? 2.4 : 2.2)}`, big ? 'big' : 'wide'); });
  // 모눈
  const sqGrid = (x0, y0, cols, rows, s) => { let g = ''; for (let i = 0; i <= cols; i++) g += `M${x0 + i * s} ${y0} V${y0 + rows * s} `; for (let j = 0; j <= rows; j++) g += `M${x0} ${y0 + j * s} H${x0 + cols * s} `;
    return `<rect x="${x0}" y="${y0}" width="${cols * s}" height="${rows * s}" fill="#f4fbff"/><path d="${g}" stroke="${GRID}" stroke-width="1" fill="none"/>`; };
  // 모눈종이 위의 직각삼각형. 밑변 w칸, 높이 h칸, lf=1이면 직각이 왼쪽 끝에 있어요. 꼭짓점 ㉠
  FIG.add('g422_g23', (w, h, lf) => { w = +w; h = +h; lf = +lf; const s = 20, cols = w + 4, rows = h + 2, x0 = (220 - cols * s) / 2, y0 = 8, yb = y0 + (h + 1) * s, xa = x0 + (lf ? 3 : 1 + w) * s, xo = x0 + (lf ? 3 + w : 1) * s, ap = [xa, yb - h * s], d = lf ? 1 : -1;
    return svg(220, rows * s + 16, sqGrid(x0, y0, cols, rows, s) + poly([ap, [xa, yb], [xo, yb]], 'none', 2.6) + pa(`M${xa + d * 8} ${yb} V${yb - 8} H${xa}`, RED, 1.6) + `<circle cx="${xa}" cy="${ap[1]}" r="3.4" fill="${RED}"/>` + lab([xa - d * 11, ap[1] - 10], '㉠', 15, DRED), 'big'); });
  // 모눈종이 위의 이등변삼각형. 밑변 2a칸, 높이 h칸, o: 꼭짓점이 향하는 쪽(0 위, 1 오른쪽, 2 아래, 3 왼쪽)
  FIG.add('g422_g29', (a, h, o) => { a = +a; h = +h; o = +o; const s = 18, up = o % 2 === 0, cols = (up ? 2 * a : h) + 2, rows = (up ? h : 2 * a) + 2, x0 = (220 - cols * s) / 2, y0 = 8, g = (x, y) => [x0 + x * s, y0 + y * s];
    const pts = o === 0 ? [g(1, h + 1), g(2 * a + 1, h + 1), g(a + 1, 1)] : o === 2 ? [g(1, 1), g(2 * a + 1, 1), g(a + 1, h + 1)] : o === 1 ? [g(1, 1), g(1, 2 * a + 1), g(h + 1, a + 1)] : [g(h + 1, 1), g(h + 1, 2 * a + 1), g(1, a + 1)];
    return svg(220, rows * s + 16, sqGrid(x0, y0, cols, rows, s) + poly(pts, 'none', 2.6), 'big'); });
  // 종이를 접어 잘라 만든 이등변삼각형. 점선은 접은 선, 접은 선과 자른 변 사이의 각이 x°
  FIG.add('g422_fold', x => { x = +x; const Ht = Math.min(132, 84 / Math.tan(rad(x))), hb = Ht * Math.tan(rad(x)), A = [110, 16], M = [110, 16 + Ht], B = [110 - hb, 16 + Ht], C = [110 + hb, 16 + Ht], r = x < 25 ? 34 : 22, u = un(A, C), bis = [Math.sin(rad(x / 2)), Math.cos(rad(x / 2))];
    const c1 = un(C, A), c2 = [-1, 0], cm = un([0, 0], [c1[0] + c2[0], c1[1] + c2[1]]);
    return svg(220, Ht + 34, poly([A, B, C], '#fdeacb', 2.4) + pa(`M${P2(A)} L${P2(M)}`, '#7a6a55', 1.6, 'stroke-dasharray="5 4"') + pa(`M${M[0] - 9} ${M[1]} V${M[1] - 9} H${M[0]}`, RED, 1.6)
      + pa(`M${A[0]} ${A[1] + r} A${r} ${r} 0 0 0 ${P2(ad(A, u, r))}`, RED, 1.8) + lab(ad(A, bis, Math.max(r + 11, 10 / Math.sin(rad(x / 2)))), '㉮', 14)
      + pa(`M${P2(ad(C, c2, 13))} A13 13 0 0 1 ${P2(ad(C, c1, 13))}`, RED, 1.8) + lab(ad(C, cm, Math.max(25, 10 / Math.sin(rad((90 - x) / 2)))), '㉯', 14), 'big'); });
  // 선분의 양 끝점을 중심으로 컴퍼스로 그린 두 원과 삼각형
  FIG.add('g422_comp', n => { const A = [78, 102], B = [142, 102], r = 64, T3 = [110, 102 - r * 0.866], ci = c => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#3b8fd9" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    return svg(220, 172, ci(A) + ci(B) + poly([A, B, T3], '#fff7e0', 2.6) + [A, B, T3].map(p => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="3" fill="${RED}"/>`).join('') + lab([110, 116], `${n} cm`, 13, BLUE), 'big'); });

  const rots = n => sample(range(0, 11), n).map(v => v * 30), eqA = '60_60_60';
  const tri = (A, rot, al = [], sl = [], vn = '', sz = 'b') => fg('g422_tri', A.join('_'), rot, al.join('_'), sl.join('_'), vn, sz);
  // 눈으로 보아도 뚜렷이 구별되는 예각·직각·둔각삼각형
  const acV = () => { for (let t = 0; t < 300; t++) { const a = R(45, 80), b = R(45, 80), c = 180 - a - b; if (c >= 45 && c <= 80) return [a, b, c]; } return [50, 60, 70]; };
  const rtV = () => { const p = R(25, 65); return shuffle([90, p, 90 - p]); };
  const obV = () => { const o = R(110, 140), p = R(15, 165 - o); return shuffle([o, p, 180 - o - p]); };
  const plain = (A, rot) => tri(A, rot, A.map(v => v === 90 ? 'r' : ''), [], '', 'w');
  const SQNOTE = ' (네모 표시가 있는 각은 직각이에요.)';
  // 정삼각형 칸 종이: 큰 삼각형(ok)과 그 안의 작은 삼각형(ik). eq 정삼각형, iso 이등변삼각형
  const TGO = { eq: [[0, 0, 12, 0, 6, 6], [0, 0, 14, 0, 7, 7]], iso: [[0, 0, 8, 0, 4, 6], [0, 0, 6, 0, 3, 7], [0, 0, 16, 0, 8, 4], [0, 0, 14, 0, 7, 3]] };
  const TGI = { eq: [[0, 0, 4, 0, 2, 2], [0, 0, 6, 0, 3, 3]], iso: [[0, 0, 4, 0, 2, 4], [0, 0, 2, 0, 1, 3], [0, 0, 8, 0, 4, 2], [0, 0, 6, 0, 3, 1]] };
  const inTri = (O, x, y) => { const [x1, y1, x2, y2, x3, y3] = O, d = (y2 - y3) * (x1 - x3) + (x3 - x2) * (y1 - y3), l1 = ((y2 - y3) * (x - x3) + (x3 - x2) * (y - y3)) / d, l2 = ((y3 - y1) * (x - x3) + (x1 - x3) * (y - y3)) / d; return Math.min(l1, l2, 1 - l1 - l2) >= 0.07; };
  const tgMake = (ok, ik, sz) => { for (const O of shuffle(TGO[ok])) for (const I of shuffle(TGI[ik].flatMap(v => [v, v.map((z, k) => k % 2 ? -z : z)]))) { const ok2 = [];
      for (let dx = -2; dx <= 16; dx++) for (let dy = 0; dy <= 8; dy++) { if ((dx + dy) % 2) continue; const J = I.map((v, k) => v + (k % 2 ? dy : dx)); if ([0, 2, 4].every(k => inTri(O, J[k], J[k + 1]))) ok2.push(J); }
      if (ok2.length) { const J = pick(ok2), fl = R(0, 1), my = Math.max(O[1], O[3], O[5]), F = a => a.map((v, k) => k % 2 && fl ? my - v : v); return { f: fg('g422_tg', F(O).join('_'), F(J).join('_'), sz), n: O[2] / 2 }; } }
    throw new Error('삼각형 칸 종이'); };
  Object.assign(T, {
    4: () => { const A = R(1, 3), L = pick([2, 4, 6]), B = A + L, mid = A + L / 2, h = R(2, 4);
      const bad = c => c === mid || (c - A) * (c - A) + h * h === L * L || (c - B) * (c - B) + h * h === L * L, cs = [mid, ...sample(range(1, 10).filter(c => !bad(c)), 3)].sort((x, y) => x - y), ans = CIRC[cs.indexOf(mid)];
      return mk(`점 종이에 그은 선분을 한 변으로 하는 이등변삼각형을 그리려고 해요. 선분의 양 끝점과 이어야 할 점은 어느 것일까요?\n${fg('g422_dot', A, B, h, cs.join('_'))}`, ans, CIRC.filter(v => v !== ans),
        `두 변의 길이가 같아지려면 선분의 양 끝점에서 같은 거리에 있는 점과 이어야 해요. 선분의 한가운데에서 똑바로 아래에 있는 점 ${ans}과 이으면 이등변삼각형이 돼요.`); },
    6: () => { const n = R(3, 30), o = pick(['삼각형 모양의 교통 표지판', '삼각형 모양의 과자', '삼각형 모양의 색종이 조각', '삼각형 모양의 액자', '삼각형 모양의 깃발', '수수깡 3개로 만든 삼각형']);
      return mk(`${o}의 세 변의 길이를 재었더니 그림과 같았어요. 이러한 도형을 무엇이라고 할까요?\n${tri([60, 60, 60], pick([0, 60, 30, 90]), [], [cm(n), cm(n), cm(n)])}`, '정삼각형', sample(['정사각형', '직각삼각형', '둔각삼각형', '직사각형', '사다리꼴'], 3), `세 변의 길이가 모두 ${cm(n)}로 같아요. 세 변의 길이가 같은 삼각형을 정삼각형이라고 해요.`); },
    8: () => { const ok = tgMake('eq', 'iso', 'w');
      return mk('큰 삼각형 안에 작은 삼각형을 그렸어요. 정삼각형 안에 이등변삼각형을 그린 것은 어느 것일까요? (종이의 작은 칸은 모두 정삼각형이에요.)', ok.f, [tgMake('iso', 'eq', 'w').f, tgMake('eq', 'eq', 'w').f, tgMake('iso', 'iso', 'w').f],
        `칸 수를 세어 변의 길이를 비교해요. 큰 삼각형은 세 변의 길이가 모두 ${ok.n}칸으로 같으므로 정삼각형이고, 작은 삼각형은 두 변의 길이만 같으므로 이등변삼각형이에요.`); },
    9: () => { const fwd = Math.random() < 0.7, g = fwd ? tgMake('eq', 'iso', 'b') : tgMake('iso', 'eq', 'b'), f = (a, b) => `${a} 안에 ${b}을 그렸어요.`;
      return mk(`정삼각형 모양의 칸이 그려진 종이에 삼각형 2개를 그렸어요. 바르게 설명한 것은 어느 것일까요?\n${g.f}`, fwd ? f('정삼각형', '이등변삼각형') : f('이등변삼각형', '정삼각형'),
        shuffle([fwd ? f('이등변삼각형', '정삼각형') : f('정삼각형', '이등변삼각형'), f('정삼각형', '정삼각형'), f('이등변삼각형', '직각삼각형'), f('직각삼각형', '정삼각형')]),
        fwd ? `칸 수를 세어 보면 바깥쪽 삼각형은 세 변의 길이가 모두 ${g.n}칸으로 같으므로 정삼각형이고, 안쪽 삼각형은 두 변의 길이만 같으므로 이등변삼각형이에요.` : `칸 수를 세어 보면 바깥쪽 삼각형은 두 변의 길이만 같으므로 이등변삼각형이고, 안쪽 삼각형은 세 변의 길이가 모두 같으므로 정삼각형이에요.`); },
    10: () => { const isoIdx = sample([0, 1, 2, 3, 4, 5], 3).sort(), xs = sample([30, 35, 40, 45, 50, 55, 65, 70, 75], 3), rs = Array.from({ length: 6 }, () => R(0, 11) * 30);
      let k = 0; const ts = GA.map((_, i) => { if (isoIdx.includes(i)) { const x = xs[k++]; return shuffle([x, x, 180 - 2 * x]); }
        for (let t = 0; t < 300; t++) { const a = pick([acute, obtuse, right])(); if (new Set(a).size === 3 && Math.min(...a) >= 20) return a; } return [40, 60, 80]; });
      const all = []; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 6; c++) all.push([a, b, c]);
      const nm = t => t.map(i => GA[i]).join(', '), w = shuffle(all.filter(t => t.filter(i => isoIdx.includes(i)).length === 2)).concat(shuffle(all.filter(t => t.filter(i => isoIdx.includes(i)).length === 1)));
      return mk(`각도기로 삼각형의 세 각의 크기를 재어 나타냈어요. 이등변삼각형을 모두 찾아 기호를 쓴 것은 어느 것일까요?\n${fg('g422_set', 'n', ...ts.flatMap((a, i) => [a.join('_'), rs[i]]))}`, nm(isoIdx), w.map(nm),
        `두 각의 크기가 같은 삼각형은 이등변삼각형이에요. ${isoIdx.map(i => `${GA[i]}(${degs(ts[i])})`).join(', ')}는 크기가 같은 각이 2개씩 있으므로 이등변삼각형은 ${nm(isoIdx)}예요.`); },
    11: () => { const ap = pick([40, 50, 70, 80, 90, 100]), p = R(0, 2), [q, r] = [0, 1, 2].filter(v => v !== p), n = R(3, 20), lb = shuffle(CIRC.slice(0, 3)), A = [0, 1, 2].map(i => i === p ? ap : (180 - ap) / 2);
      const pr = (i, j) => [lb[i], lb[j]].sort().join(', '), sl = [0, 1, 2].map(k => k === p || (k + 1) % 3 === p ? cm(n) : '');
      return mk(`두 변의 길이가 ${cm(n)}로 같은 이등변삼각형이에요. 크기가 같은 두 각을 찾아 기호를 쓴 것은 어느 것일까요?\n${tri(A, R(0, 11) * 30, lb, sl)}`, pr(q, r), [pr(p, q), pr(p, r), '크기가 같은 두 각은 없어요.'],
        `이등변삼각형에서는 길이가 같은 두 변이 만나는 꼭짓점의 각(${lb[p]})이 아닌 나머지 두 각의 크기가 같아요. 그래서 ${pr(q, r)}의 크기가 같아요.`); },
    12: () => { const x = R(15, 44), ans = 90 - x;
      return mk(`종이를 반으로 접어 비스듬히 자른 다음 펼쳤더니 그림과 같은 이등변삼각형이 되었어요. 점선은 접은 선이고, 이 삼각형을 똑같은 직각삼각형 2개로 나누어요.\n${fg('g422_fold', x)}\n각 ㉮의 크기가 ${d(x)}일 때, 각 ㉯의 크기는 몇 도일까요?`, d(ans),
        shuffle([ans + 5, ans - 5, ans + 10, ans - 10, 2 * x, 180 - 2 * x, 180 - x].filter(v => v > 0)).map(d),
        `접은 선과 밑변이 만나는 각은 90°예요. 직각삼각형의 세 각의 크기의 합은 180°이므로 (각 ㉯의 크기) = 180° - (${d(x)} + 90°) = ${d(ans)}예요.`); },
    13: () => { const V = pick(VS), p = R(0, 2), [q, r] = shuffle([0, 1, 2].filter(v => v !== p)), n = R(4, 30), x = pick(range(8, 16).filter(v => v !== 12)) * 5, A = [0, 1, 2].map(i => i === p ? 180 - 2 * x : x);
      const si = [p, r].includes(0) && [p, r].includes(1) ? 0 : [p, r].includes(1) && [p, r].includes(2) ? 1 : 2;
      return mk(`삼각형 ${V.join('')}에서 ${side(V, p, q)}의 길이는 몇 cm일까요?\n${tri(A, R(0, 11) * 30, [0, 1, 2].map(i => i === p ? '' : d(x)), [0, 1, 2].map(k => k === si ? cm(n) : ''), V.join(''))}`, cm(n),
        shuffle([n + 1, n - 1, n + 2, n - 2, n * 2]).map(cm), `${ang(V, q)}과 ${ang(V, r)}의 크기가 ${d(x)}로 같으므로 이등변삼각형이에요. 크기가 같은 두 각과 마주 보는 ${side(V, p, q)}과 ${side(V, p, r)}의 길이가 같으므로 ${cm(n)}예요.`); },
    15: () => { const [n, m, k] = sample(range(3, 15), 3), x = pick([30, 40, 50, 70, 80, 90, 100]), b = (180 - x) / 2, rs = rots(5);
      const two = (l, a, i) => tri([a, (180 - a) / 2, (180 - a) / 2], rs[i], [d(a), '', ''], [cm(l), '', cm(l)], '', 'w');
      return mk('정삼각형이 아닌 것은 어느 것일까요?', two(n, x, 0), sample([tri([60, 60, 60], rs[1], ['60°', '60°', '60°'], [], '', 'w'), tri([60, 60, 60], rs[2], [], [cm(m), cm(m), cm(m)], '', 'w'), two(k, 60, 3), tri([60, 60, 60], rs[4], ['60°', '60°', ''], [], '', 'w')], 3),
        `두 변의 길이가 ${cm(n)}로 같고 그 사이의 각의 크기가 ${d(x)}인 삼각형은 이등변삼각형이에요. 나머지 두 각의 크기의 합은 180° - ${d(x)} = ${d(180 - x)}이므로 각각 ${d(b)}예요. 세 각의 크기가 모두 같지는 않으므로 정삼각형이 아니에요.`); },
    17: () => { const n = R(2, 12), f = `\n${fg('g422_comp', n)}`;
      return Math.random() < 0.6 ? mk(`길이가 ${cm(n)}인 선분을 긋고, 컴퍼스를 ${cm(n)}만큼 벌려 선분의 양 끝점을 중심으로 하는 원을 각각 그렸어요. 두 원이 만나는 점과 선분의 양 끝점을 이어 삼각형을 그렸어요. 어떤 삼각형일까요?${f}`, '정삼각형',
          sample(['직각삼각형', '둔각삼각형', '직각이등변삼각형', '세 변의 길이가 모두 다른 삼각형'], 3), `세 변은 모두 반지름이 ${cm(n)}인 원의 반지름과 길이가 같으므로 세 변의 길이가 ${cm(n)}로 같아요. 그래서 정삼각형이에요.`)
        : mk(`길이가 ${cm(n)}인 선분의 양 끝점을 중심으로 하는 원을 컴퍼스로 각각 그리고, 두 원이 만나는 점과 선분의 양 끝점을 이어 정삼각형을 그리려고 해요. 컴퍼스를 몇 cm만큼 벌려야 할까요?${f}`, cm(n),
          shuffle([n + 1, n - 1, n * 2, n + 2, n * 3]).map(cm), `정삼각형은 세 변의 길이가 같아요. 나머지 두 변의 길이도 ${cm(n)}가 되도록 컴퍼스를 ${cm(n)}만큼 벌려 원을 그려요.`); },
    18: () => { const n = R(3, 25), ans = 2 * n + 60, al = shuffle(['□°', '', '']);
      return mk(`다음 도형은 정삼각형이에요. □ 안에 알맞은 세 수의 합은 얼마일까요?\n${tri([60, 60, 60], pick([0, 60, 30, 90]), al, shuffle([cm(n), '□ cm', '□ cm']))}`, ans,
        shuffle([n + 60, 3 * n + 60, 2 * n + 90, ans + 10, ans - 10, 2 * n + 30, ans + 20]), `정삼각형은 세 변의 길이가 같고 세 각의 크기가 60°로 모두 같아요. 그래서 □ 안에 알맞은 수의 합은 ${n} + ${n} + 60 = ${C.Y(ans)}.`); },
    19: () => { const n = R(3, 30), pr = (a, b) => `${a}, ${b}`;
      return mk(`다음 도형은 정삼각형이에요. (가), (나)에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${tri([60, 60, 60], pick([0, 60, 30, 90]), shuffle(['(나)°', '', '']), shuffle([cm(n), '(가) cm', '']))}`, pr(n, 60),
        shuffle([pr(n - 1, 60), pr(n - 2, 60), pr(n, 70), pr(n - 1, 70), pr(n, 90), pr(n + 1, 60), pr(n * 2, 60), pr(n, 180)]), `정삼각형의 한 각의 크기는 60°이고, 세 변의 길이는 같아요. 그래서 (가)는 ${n}, (나)는 60이에요.`); },
    21: () => { const a = acute(), o = pick(['고대 이집트의 왕릉인 피라미드의 한 면', '삼각 김밥의 한 면', '텐트의 앞쪽 면', '삼각형 모양 지붕의 앞쪽 면', '산 모양을 본뜬 삼각형 표지판', '조각 케이크의 윗면']);
      return mk(`${J2(o)} 그림과 같은 삼각형 모양이에요. 이 삼각형은 어떤 삼각형일까요?\n${tri(a, 0, a.map(d))}`, '예각삼각형', ['직각삼각형', '둔각삼각형', pick(['정삼각형', '직각이등변삼각형'])],
        `세 각의 크기 ${degs(a)}는 모두 90°보다 작은 예각이에요. 세 각이 모두 예각이므로 예각삼각형이에요.`); },
    22: () => { const rs = rots(6);
      return mk(`다음 삼각형 중에서 예각삼각형은 어느 것일까요?${SQNOTE}`, plain(acV(), rs[0]), [plain(rtV(), rs[1]), plain(obV(), rs[2]), ...shuffle([plain(rtV(), rs[3]), plain(obV(), rs[4])])], '예각삼각형은 세 각이 모두 예각인 삼각형이에요. 나머지 삼각형에는 직각이나 직각보다 큰 둔각이 한 개씩 있어요.'); },
    23: () => { const w = R(2, 4), h = R(Math.max(3, w), 5), k = R(1, w - 1), lf = Math.random() < 0.5, near_ = lf ? '왼쪽' : '오른쪽', in_ = lf ? '오른쪽' : '왼쪽', mv = (s, v) => `${s}으로 ${v}칸`;
      return mk(`모눈종이에 그린 직각삼각형을 예각삼각형으로 만들려고 해요. 꼭짓점 ㉠을 어느 쪽으로 몇 칸 옮겨야 할까요?\n${fg('g422_g23', w, h, lf ? 1 : 0)}`, mv(in_, k),
        shuffle([mv(near_, 1), mv(near_, 2), mv(near_, 3), mv(in_, w), mv(in_, w + 1)]),
        `밑변은 가로로 ${w}칸이에요. 꼭짓점 ㉠을 ${mv(in_, k)} 옮기면 ㉠이 밑변의 양 끝점 사이의 위쪽에 놓여 세 각이 모두 예각이 돼요. ${near_}으로 옮기거나 ${in_}으로 ${w}칸보다 더 옮기면 둔각삼각형이 되고, ${in_}으로 ${w}칸 옮기면 다시 직각삼각형이 돼요.`); },
    25: () => { const rs = rots(6);
      return mk(`둔각삼각형은 어느 것일까요?${SQNOTE}`, plain(obV(), rs[0]), [plain(acV(), rs[1]), plain(rtV(), rs[2]), ...shuffle([plain(acV(), rs[3]), plain(rtV(), rs[4])])], '둔각삼각형은 한 각이 둔각인 삼각형이에요. 직각보다 크게 벌어진 각이 있는 삼각형은 하나뿐이에요. 나머지는 세 각이 모두 예각이거나 한 각이 직각이에요.'); },
    26: () => { const a = R(15, 60), b = R(15, 85 - a), c = 180 - a - b, two = (x, y) => tri([x, y, 180 - x - y], pick([0, 180, 15, 195, 345, 165]), [d(x), d(y), ''], [], '', 'w');
      const rt = () => { const p = R(20, 44); return two(...shuffle([p, 90 - p])); }, ac = () => { for (let t = 0; t < 200; t++) { const p = R(35, 85), q = R(35, 85); if (p + q > 95) return two(p, q); } return two(60, 70); };
      return mk('삼각형마다 두 각의 크기만 나타냈어요. 둔각삼각형은 어느 것일까요?', two(a, b), shuffle([rt(), ac(), ac(), rt(), ac(), rt(), ac()]), `나머지 한 각의 크기를 구해요. 두 각의 크기가 ${d(a)}, ${d(b)}인 삼각형은 180° - ${d(a)} - ${d(b)} = ${d(c)}이고 ${d(c)}는 둔각이므로 둔각삼각형이에요.`); },
    27: () => { const L = CIRC.slice(0, 3), K = shuffle(['a', 'r', 'o']), t = { a: acV(), r: rtV(), o: obV() }, A = L[K.indexOf('a')], Rt = L[K.indexOf('r')], O = L[K.indexOf('o')], pr = (x, y) => `${x}, ${y}`;
      return mk(`${fg('g422_set', 'm', ...K.flatMap(k => [t[k].join('_'), R(0, 11) * 30]))}\n「예각삼각형은 (가)이고, 둔각삼각형은 (나)예요.」\n(가), (나)에 알맞은 기호를 차례로 쓴 것은 어느 것일까요?${SQNOTE}`, pr(A, O),
        shuffle([pr(O, A), pr(A, Rt), pr(Rt, O), pr(Rt, A), pr(O, Rt)]), `세 각이 모두 예각인 삼각형은 ${A}, 한 각이 둔각인 삼각형은 ${O}이에요. ${Rt}은 한 각이 직각인 직각삼각형이에요.`); },
    29: () => { const r = Math.random(), [a, h] = r < 0.4 ? pick([[1, 3], [1, 4], [1, 5], [2, 5], [2, 6]]) : r < 0.75 ? pick([[3, 1], [2, 1], [4, 1], [4, 2]]) : pick([[2, 2], [3, 3]]), k = h > a ? '예각' : h === a ? '직각' : '둔각', pr = (x, y) => `${x}, ${y}삼각형`;
      const all = ['이등변삼각형', '정삼각형'].flatMap(x => ['예각', '직각', '둔각'].map(y => pr(x, y)));
      return mk(`모눈종이에 그린 삼각형이에요. 이 삼각형의 이름이 될 수 있는 것을 모두 고른 것은 어느 것일까요?\n${fg('g422_g29', a, h, R(0, 3))}`, pr('이등변삼각형', k), shuffle(all),
        `한 꼭짓점이 마주 보는 변(${2 * a}칸)의 한가운데에서 ${h}칸 떨어진 곳에 있어 두 변의 길이가 같으므로 이등변삼각형이에요. 그 꼭짓점의 각은 ${k === '예각' ? '직각보다 작고 나머지 두 각도 예각이므로' : k === '직각' ? '직각이므로' : '직각보다 큰 둔각이므로'} ${k}삼각형이에요. 세 변의 길이가 모두 같지는 않으므로 정삼각형은 아니에요.`); },
    30: () => { const n = R(2, 40), opts = ['예각삼각형', '직각삼각형', '둔각삼각형', '각도기로 재어 보기 전에는 알 수 없어요.'];
      if (Math.random() < 0.5) return mk(`다음 삼각형을 각의 크기에 따라 분류하면 어떤 삼각형일까요?\n${tri([60, 60, 60], pick([0, 60, 30, 90]), [], [cm(n), cm(n), cm(n)])}`, '예각삼각형', opts.slice(1), `세 변의 길이가 모두 ${cm(n)}로 같으므로 정삼각형이에요. 정삼각형은 세 각의 크기가 모두 60°이므로 예각삼각형이에요.`);
      const x = pick(range(10, 70).filter(v => Math.abs(v - 45) >= 4)) * 2, b = (180 - x) / 2, k = x < 90 ? '예각' : '둔각';
      return mk(`다음 삼각형을 각의 크기에 따라 분류하면 어떤 삼각형일까요?\n${tri([x, b, b], R(0, 11) * 30, [d(x), '', ''], [cm(n), '', cm(n)])}`, `${k}삼각형`, opts,
        `두 변의 길이가 ${cm(n)}로 같은 이등변삼각형이므로 나머지 두 각의 크기는 각각 (180° - ${d(x)}) ÷ 2 = ${d(b)}예요. ${k === '예각' ? '세 각이 모두 예각이므로' : `한 각이 ${k}이므로`} ${k}삼각형이에요.`); }
  });
  function J2(w) { return C.J(w, '은', '는'); }
  const META = { 1: ['이등변삼각형 알아보기', 95], 2: ['이등변삼각형 알아보기', 92], 3: ['이등변삼각형 알아보기', 95], 4: ['이등변삼각형 그리기/만들기', 89], 5: ['정삼각형 알아보기', 90], 6: ['정삼각형 알아보기', 91], 7: ['정삼각형 알아보기', 94], 8: ['정삼각형 그리기/만들기', 89], 9: ['정삼각형 그리기/만들기', 91], 10: ['이등변삼각형의 성질 알아보기', 77],
    11: ['이등변삼각형의 성질 알아보기', 95], 12: ['이등변삼각형의 성질을 이용하여 변의 길이와 각의 크기 구하기', 71], 13: ['이등변삼각형의 성질을 이용하여 변의 길이와 각의 크기 구하기', 91], 14: ['정삼각형의 성질 알아보기', 92], 15: ['정삼각형의 성질 알아보기', 92], 16: ['정삼각형의 성질 알아보기', 84], 17: ['성질 이용하여 정삼각형 그리기', 88], 18: ['정삼각형의 성질을 이용하여 변의 길이와 각의 크기 구하기', 71], 19: ['정삼각형의 성질을 이용하여 변의 길이와 각의 크기 구하기', 95], 20: ['예각삼각형 알아보기', 92],
    21: ['예각삼각형 알아보기', 89], 22: ['예각삼각형 알아보기', 89], 23: ['예각삼각형 그리기 / 만들기', 81], 24: ['둔각삼각형 알아보기', 92], 25: ['둔각삼각형 알아보기', 91], 26: ['둔각삼각형 알아보기', 92], 27: ['예각삼각형과 둔각삼각형 알아보기', 88], 28: ['예각삼각형과 둔각삼각형 알아보기', 85], 29: ['삼각형 이름 정하기', 91], 30: ['삼각형 이름 정하기', 93] };
  return C.unit({ unit: '삼각형', key: '4-2-1', max: 360, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_2_2;
