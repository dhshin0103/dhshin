// 스쿨 go 문제 생성기 — 초4 2학기 4단원 「사각형」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-2] 04. 사각형」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 거의 모두 그림(직선, 삼각자, 점 종이, 모눈종이, 사각형) 문제예요. 아래쪽 「그림으로 내는 유형」에서 그림으로 바꿔 내고, 삼각자 그림(8·9)과 글 문제는 말로 풀어 썼어요.
// 「°」(도)와 「cm」(센티미터), 직선 이름 가~아는 받침이 없고, 점 이름 ㄱ(기역)~ㅇ(이응)과 ㉠~㉣은 받침이 있어요. 그래서 조사를 직접 붙였어요.
const GEN_4_2_4 = (C => {
  const { R, pick, shuffle, sample, J, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const d = v => `${v}°`, cm = v => `${v} cm`;
  const LINES = ['가', '나', '다', '라', '마', '바', '사', '아'];
  const QUAD = [['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'], ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'], ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ']];
  const CIRC = ['㉠', '㉡', '㉢', '㉣'];
  const slant = () => pick(range(4, 32).filter(x => x !== 18)) * 5;   // 직각이 아닌 각 (20°~160°)

  // 13·16: 사각형의 평행한 변을 말로 나타내요. k = 평행한 변의 쌍 수
  const quadDesc = k => { const v = pick(QUAD), A = [`변 ${v[0]}${v[1]}`, `변 ${v[3]}${v[2]}`], B = [`변 ${v[0]}${v[3]}`, `변 ${v[1]}${v[2]}`], [P, O] = shuffle([A, B]);
    const desc = k === 2 ? `${A[0]}과 ${A[1]}이 서로 평행하고, ${B[0]}과 ${B[1]}도 서로 평행해요.` : k === 1 ? `${P[0]}과 ${P[1]}은 서로 평행하고, ${O[0]}과 ${O[1]}은 서로 평행하지 않아요.` : '네 변 중에서 서로 평행한 변이 한 쌍도 없어요.';
    return { name: v.join(''), desc }; };
  const UNK = '알 수 없어요. 네 변의 길이를 모두 알아야 해요.';

  // 20·23·26: 평행사변형·마름모의 성질 (말끝은 ending으로 바꿔요)
  const P_TRUE = ['마주 보는 두 쌍의 변이 서로 평행', '마주 보는 두 변의 길이가 같', '마주 보는 두 각의 크기가 같', '이웃하는 두 각의 크기의 합이 180°', '사다리꼴이라고 할 수 있'];
  const P_FALSE = [['네 변의 길이가 항상 모두 같', '평행사변형은 마주 보는 두 변의 길이가 같지만, 네 변의 길이가 항상 모두 같지는 않아요.'], ['네 각의 크기가 항상 모두 같', '평행사변형은 마주 보는 두 각의 크기가 같지만, 네 각의 크기가 항상 모두 같지는 않아요.'],
    ['이웃하는 두 각의 크기의 합이 90°', '평행사변형에서 이웃하는 두 각의 크기의 합은 180°예요.'], ['평행한 변이 한 쌍뿐', '평행사변형은 마주 보는 두 쌍의 변이 서로 평행해요.'], ['마주 보는 두 변의 길이가 항상 서로 다르', '평행사변형은 마주 보는 두 변의 길이가 같아요.']];
  const R_TRUE = ['네 변의 길이가 모두 같', '마주 보는 두 각의 크기가 같', '마주 보는 두 쌍의 변이 서로 평행', '이웃하는 두 각의 크기의 합이 180°', '평행사변형이라고 할 수 있'];
  const R_FALSE = [['네 각의 크기가 항상 모두 같', '마름모는 마주 보는 두 각의 크기가 같지만, 네 각의 크기가 항상 모두 같지는 않아요.'], ['이웃하는 두 변의 길이가 서로 다르', '마름모는 네 변의 길이가 모두 같아요.'],
    ['평행한 변이 한 쌍뿐', '마름모는 마주 보는 두 쌍의 변이 서로 평행해요.'], ['마주 보는 두 각의 크기가 항상 서로 다르', '마름모는 마주 보는 두 각의 크기가 같아요.'], ['이웃하는 두 각의 크기의 합이 90°', '마름모에서 이웃하는 두 각의 크기의 합은 180°예요.']];
  // 말끝 붙이기: '~같' → 같아요/같아, '~평행' → 평행해요/평행해, '~180°' → 180°예요/180°야, '~뿐' → 뿐이에요/뿐이야, '~있' → 있어요/있어, '~다르' → 달라요/달라
  const ending = (s, polite) => { const y = polite ? '요' : '';
    if (s.endsWith('다르')) return s.slice(0, -2) + '달라' + y + '.';
    if (s.endsWith('같')) return s + '아' + y + '.';
    if (s.endsWith('있')) return s + '어' + y + '.';
    if (s.endsWith('평행')) return s + '해' + y + '.';
    if (s.endsWith('°')) return s + (polite ? '예요.' : '야.');
    return s + (polite ? '이에요.' : '이야.'); };

  // 30: 사각형 사이의 관계
  const UP = { '정사각형': ['직사각형', '마름모', '평행사변형', '사다리꼴'], '직사각형': ['평행사변형', '사다리꼴'], '마름모': ['평행사변형', '사다리꼴'], '평행사변형': ['사다리꼴'], '사다리꼴': [] };
  const HAS = { '사다리꼴': '평행한 변이 한 쌍이라도 있으므로', '평행사변형': '마주 보는 두 쌍의 변이 서로 평행하므로', '마름모': '네 변의 길이가 모두 같으므로', '직사각형': '네 각이 모두 직각이므로' };
  const COND = { '평행사변형': '마주 보는 두 쌍의 변이 서로 평행해야', '마름모': '네 변의 길이가 모두 같아야', '직사각형': '네 각이 모두 직각이어야', '정사각형': '네 변의 길이가 모두 같고 네 각이 모두 직각이어야' };
  const SH = Object.keys(UP), REL_T = [], REL_F = [];
  SH.forEach(a => SH.forEach(b => { if (a === b) return; if (UP[a].includes(b)) REL_T.push([a, b]); else if (UP[b].includes(a)) REL_F.push([a, b]); }));
  REL_F.push(['직사각형', '마름모'], ['마름모', '직사각형']);
  const rel = ([a, b]) => `${J(a, '은', '는')} ${J(b, '이라고', '라고')} 할 수 있어요.`;

  const T = {
    1: () => { const right = Math.random() < 0.4, v = right ? 90 : slant(), [a, b] = sample(LINES, 2);
      const Y1 = '수직이에요. 두 직선이 만나서 이루는 각이 직각이기 때문이에요.', N1 = '수직이 아니에요. 두 직선이 만나서 이루는 각이 직각이 아니기 때문이에요.';
      return mk(`직선 ${a}와 직선 ${b}가 만나서 이루는 각의 크기가 ${d(v)}예요. 두 직선은 서로 수직일까요?`, right ? Y1 : N1,
        [Y1, N1, '수직이에요. 두 직선은 만나기만 하면 항상 수직이기 때문이에요.', '수직이 아니에요. 수직인 두 직선은 서로 만나지 않기 때문이에요.'],
        `두 직선이 만나서 이루는 각이 직각일 때 두 직선은 서로 수직이라고 해요. ${d(v)}는 직각${right ? '이므로 수직이에요' : '이 아니므로 수직이 아니에요'}.`); },
    2: () => { const L = shuffle(LINES), vs = [90, ...sample(range(3, 33).filter(x => x !== 18), 3).map(x => x * 5)], opt = i => `직선 ${L[2 * i]}와 직선 ${L[2 * i + 1]}: 만나서 이루는 각이 ${d(vs[i])}`;
      return mk('두 직선이 서로 수직인 것은 어느 것일까요?', opt(0), [1, 2, 3].map(opt), `두 직선이 만나서 이루는 각이 직각(90°)일 때 서로 수직이에요. 직선 ${L[0]}와 직선 ${L[1]}가 서로 수직이에요.`); },
    3: () => { const L = shuffle(LINES), base = L[0], vs = [90, ...sample(range(4, 32).filter(x => x !== 18), 3).map(x => x * 5)], opt = i => `직선 ${L[i + 1]}: 직선 ${base}와 만나서 이루는 각이 ${d(vs[i])}`;
      return mk(`직선 ${base}와 만나는 직선이 4개 있어요. 직선 ${base}에 대한 수선은 어느 것일까요?`, opt(0), [1, 2, 3].map(opt), `직선 ${base}와 만나서 이루는 각이 직각인 직선이 직선 ${base}에 대한 수선이에요. 그래서 직선 ${L[1]}예요.`); },
    4: () => { const V = ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ']; let p, i, j;
      for (let t = 0; t < 200; t++) { const x = R(0, 8) * 10, o = sample(range(0, 17).map(v => v * 10).filter(v => v !== x && v !== x + 90), 3); p = [x, x + 90, ...o].sort((m, n) => m - n); i = p.indexOf(x); j = p.indexOf(x + 90); if (j - i >= 2) break; }
      const gaps = [0, 1, 2, 3].map(k => p[k + 1] - p[k]), [t, s] = Math.random() < 0.5 ? [i, j] : [j, i], seg = k => `선분 ㄱ${V[k]}`;
      const parts = gaps.slice(i, j), calc = parts.length > 1 ? `${parts.map(d).join(' + ')} = 90°` : '90°';
      return mk(`점 ㄱ에서 선분 ㄱㄴ, ㄱㄷ, ㄱㄹ, ㄱㅁ, ㄱㅂ을 시계 방향으로 차례로 그었어요.\n${gaps.map((g, k) => `각 ${V[k]}ㄱ${V[k + 1]} = ${d(g)}`).join(', ')}\n${seg(t)}에 대한 수선은 어느 것일까요?`, seg(s), [0, 1, 2, 3, 4].filter(k => k !== t && k !== s).map(seg),
        `${seg(t)}과 만나서 이루는 각이 직각인 선분을 찾아요. 각 ${V[i]}ㄱ${V[j]} = ${calc}이므로 ${seg(t)}에 대한 수선은 ${seg(s)}이에요.`); },
    5: () => { const base = pick(LINES), L = shuffle(CIRC), vs = [90, ...sample(range(4, 17), 3).map(x => x * 5)];
      const opt = i => `점선 ${L[i]}: 직선 ${base}와 만나서 생기는 각이 ${vs[i] === 90 ? '모두 90°' : `${d(vs[i])}와 ${d(180 - vs[i])}`}`;
      return mk(`직선 ${base}에 대한 수선을 찾아 점선을 따라 그으려고 해요. 따라 그려야 하는 점선은 어느 것일까요?`, opt(0), [1, 2, 3].map(opt), `직선 ${base}와 수직인 직선을 그어야 하므로, 직선 ${base}와 만나서 이루는 각이 직각인 점선 ${L[0]}을 따라 그려야 해요.`); },
    6: () => { const base = pick(LINES), hor = Math.random() < 0.5, along = hor ? '가로줄' : '세로줄', other = hor ? '세로줄' : '가로줄', [a, b] = sample(range(1, 5), 2), [c, e] = sample(range(1, 5), 2);
      return mk(`모눈종이에 직선 ${base}가 ${along}을 따라 그어져 있어요. 직선 ${base}에 대한 수선을 그으려면 어느 점선을 따라 그려야 할까요?`, `${other}을 따라 그은 점선`,
        shuffle([`직선 ${base}와 다른 ${along}을 따라 그은 점선`, '모눈 한 칸의 대각선 방향으로 비스듬히 그은 점선', `오른쪽으로 ${a}칸 갈 때마다 위로 ${b}칸 올라가게 그은 점선`, `오른쪽으로 ${c}칸 갈 때마다 아래로 ${e}칸 내려가게 그은 점선`]),
        `모눈종이의 가로줄과 세로줄은 서로 수직으로 만나요. 직선 ${base}가 ${along}을 따라 그어져 있으므로 ${other}을 따라 그은 점선이 수선이에요.`); },
    7: () => { const n = R(2, 9), [m, k] = sample(range(1, 9), 2), v = slant();
      const ok = pick([['아무리 길게 늘여도 서로 만나지 않는 두 직선', '서로 만나지 않는 두 직선을 평행하다고 해요.'], ['한 직선에 모두 수직인 두 직선', '한 직선에 수직인 두 직선은 서로 만나지 않아요. 이런 두 직선을 평행하다고 해요.'], [`두 직선 사이의 간격이 어디에서나 ${n} cm로 같은 두 직선`, '간격이 어디에서나 같은 두 직선은 길게 늘여도 서로 만나지 않아요. 이런 두 직선을 평행하다고 해요.']]);
      return mk('다음 중 두 직선이 서로 평행한 것은 어느 것일까요?', ok[0], shuffle([`한 점에서 만나 ${d(v)}를 이루는 두 직선`, '서로 수직으로 만나는 두 직선', '길게 늘이면 한 점에서 만나는 두 직선', `간격이 한쪽 끝에서는 ${m} cm, 다른 쪽 끝에서는 ${k} cm인 두 직선`]), ok[1]); },
    8: () => { const nm = sample(NAMES, 4);
      const w = sample(['삼각자 한 개의 직각을 낀 두 변을 따라 선을 하나씩 그었어요.', '삼각자를 고정하지 않고 눈으로 어림하여 선을 두 번 그었어요.', '삼각자의 뾰족한 각을 이루는 두 변을 따라 선을 하나씩 그었어요.', '고정한 삼각자에 다른 삼각자를 맞추고 선을 그은 다음, 삼각자를 비스듬히 돌려서 선을 또 그었어요.', '삼각자 한 개를 이리저리 돌려 가며 세 변을 따라 선을 모두 그었어요.'], 3);
      return mk('삼각자를 사용하여 평행선을 그으려고 해요. 평행선을 바르게 그은 사람은 누구일까요?', `${nm[0]}: 고정한 삼각자에 다른 삼각자의 직각을 낀 한 변을 맞추고, 밀어 옮기면서 선을 두 번 그었어요.`, w.map((s, i) => `${nm[i + 1]}: ${s}`),
        `고정한 삼각자에 다른 삼각자의 직각을 낀 한 변을 맞추고 선을 그으면, 고정한 삼각자에 수직인 두 직선이 그어져서 서로 평행해요. 바르게 그은 사람은 ${J(nm[0], '이에요', '예요')}.`); },
    9: () => { const base = pick(LINES), L = shuffle(['㉠', '㉡', '㉢']), S = [`삼각자 한 개의 한 변을 직선 ${base}에 맞춰요.`, '다른 삼각자를 처음 삼각자의 다른 변에 붙여서 움직이지 않게 고정해요.', `처음 삼각자를 고정한 삼각자에 붙인 채로 밀어 옮긴 다음, 직선 ${base}에 맞추었던 변을 따라 선을 그어요.`];
      const rows = L.map((l, i) => [l, S[i]]).sort((x, y) => x[0] < y[0] ? -1 : 1), o = a => a.join(' → ');
      const perms = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(a => o(a.map(i => L[i])));
      return mk(`삼각자 2개를 이용하여 직선 ${base}와 평행한 직선을 그으려고 해요. 순서를 바르게 나타낸 것은 어느 것일까요?\n${rows.map(r => `${r[0]} ${r[1]}`).join('\n')}`, o(L), shuffle(perms),
        `먼저 삼각자의 한 변을 직선 ${base}에 맞추고, 다른 삼각자를 붙여 고정한 다음, 처음 삼각자를 밀어 옮겨서 선을 그어요. 순서는 ${o(L)}이에요.`); },
    10: () => { const TR = [['평행선의 한 직선에서 다른 직선에 그은 수선의 길이를 평행선 사이의 거리라고 해요.', '평행선의 한 직선에서 다른 직선에 수선을 그었을 때, 이 수선의 길이를 평행선 사이의 거리라고 해요.'], ['평행선 사이의 거리는 어디에서 재어도 같아요.', '평행선 사이의 거리는 재는 위치와 관계없이 어디에서나 같아요.'], ['평행선 사이에 그은 선분 중에서 평행선에 수직인 선분의 길이가 가장 짧아요.', '평행선 사이의 선분 중에서 수직인 선분(수선)이 가장 짧고, 그 길이가 평행선 사이의 거리예요.']];
      const FA = [['평행선 사이에 그은 선분 중에서 가장 긴 선분의 길이를 평행선 사이의 거리라고 해요.', '평행선 사이의 거리는 수선의 길이로, 평행선 사이에 그은 선분 중에서 가장 짧은 선분의 길이예요.'], ['평행선 사이의 거리는 재는 위치에 따라 달라져요.', '평행선 사이의 거리는 어디에서 재어도 같아요.'], ['평행선 사이에 비스듬히 그은 선분의 길이를 평행선 사이의 거리라고 해요.', '평행선 사이의 거리는 비스듬한 선분이 아니라 평행선에 수직인 선분(수선)의 길이예요.'], ['평행선 사이의 거리는 평행선을 길게 늘일수록 길어져요.', '평행선은 아무리 길게 늘여도 간격이 같으므로 평행선 사이의 거리는 달라지지 않아요.'], ['평행선 사이의 거리를 잴 때에는 평행선과 60°로 만나는 선분의 길이를 재요.', '평행선 사이의 거리는 평행선과 수직(90°)으로 만나는 선분의 길이를 재요.']];
      if (Math.random() < 0.5) { const t = pick(TR); return mk('평행선 사이의 거리에 대한 설명으로 옳은 것은 어느 것일까요?', t[0], sample(FA, 3).map(v => v[0]), t[1]); }
      const f = pick(FA); return mk('평행선 사이의 거리에 대한 설명으로 옳지 않은 것은 어느 것일까요?', f[0], TR.map(v => v[0]), f[1]); },
    11: () => { const [a, b] = sample(LINES, 2), S = shuffle(['ㄱㄴ', 'ㄷㄹ', 'ㅁㅂ', 'ㅅㅇ']), vs = [90, ...sample(range(6, 30).filter(x => x !== 18), 3).map(x => x * 5)], opt = i => `선분 ${S[i]}: 직선 ${a}와 만나서 이루는 각이 ${d(vs[i])}`;
      return mk(`직선 ${a}와 직선 ${b}는 서로 평행해요. 직선 ${a} 위의 점과 직선 ${b} 위의 점을 이은 선분 4개 중에서 길이가 가장 짧은 선분은 어느 것일까요?`, opt(0), [1, 2, 3].map(opt),
        `평행선 사이에 그은 선분 중에서 평행선에 수직인 선분의 길이가 가장 짧아요. 직선 ${a}와 직각으로 만나는 선분 ${S[0]}이 가장 짧아요.`); },
    12: () => { const [h1, h2] = sample(range(3, 12), 2), a1 = R(3, 8), b1 = a1 + R(2, 5), a2 = R(3, 8), b2 = a2 + R(2, 5), ans = Math.abs(h1 - h2), big = Math.max(h1, h2), small = Math.min(h1, h2);
      const row = (l, a, b, h) => `${l}: 평행한 두 변의 길이가 ${cm(a)}, ${cm(b)}이고, 평행한 두 변 사이에 수직으로 그은 선분의 길이가 ${cm(h)}인 사다리꼴`;
      return mk(`${row('㉠', a1, b1, h1)}\n${row('㉡', a2, b2, h2)}\n두 도형의 평행선 사이의 거리의 차는 몇 cm일까요?`, cm(ans),
        shuffle([Math.abs(a1 - a2), Math.abs(b1 - b2), b1 - a1, b2 - a2, h1 + h2, ans + 1, ans + 2, ans + 3].filter(v => v > 0)).map(cm),
        `평행선 사이의 거리는 평행한 두 변 사이에 수직으로 그은 선분의 길이예요. ㉠은 ${cm(h1)}, ㉡은 ${cm(h2)}이므로 차는 ${big} - ${small} = ${ans} (cm)예요.`); },
    13: () => { const r = Math.random(), k = r < 0.45 ? 1 : r < 0.7 ? 2 : 0, Q = quadDesc(k), q = `사각형 ${Q.name}이 있어요. ${Q.desc}\n이 사각형은 사다리꼴일까요?`;
      const E = '평행한 변이 한 쌍이라도 있는 사각형을 사다리꼴이라고 해요.';
      return k ? mk(q, '사다리꼴이에요. 평행한 변이 한 쌍이라도 있기 때문이에요.', ['사다리꼴이 아니에요. 평행한 변이 없기 때문이에요.', k === 2 ? '사다리꼴이 아니에요. 평행한 변이 두 쌍이기 때문이에요.' : '사다리꼴이 아니에요. 평행한 변이 한 쌍뿐이기 때문이에요.', UNK], `${E} 이 사각형은 평행한 변이 ${k === 2 ? '두 쌍' : '한 쌍'} 있으므로 사다리꼴이에요.`)
        : mk(q, '사다리꼴이 아니에요. 평행한 변이 한 쌍도 없기 때문이에요.', ['사다리꼴이에요. 변이 4개이기 때문이에요.', '사다리꼴이에요. 평행한 변이 없어도 되기 때문이에요.', UNK], `${E} 이 사각형은 평행한 변이 없으므로 사다리꼴이 아니에요.`); },
    14: () => { const [a, b] = sample(range(3, 12), 2), L = sample(range(3, 12), 4).sort((x, y) => x - y);
      const ok = pick(['평행한 변이 한 쌍도 없는 사각형', `네 변의 길이가 ${L.map(cm).join(', ')}이고 서로 평행한 변이 없는 사각형`, '마주 보는 변끼리 길게 늘이면 두 쌍 모두 서로 만나는 사각형']);
      const w = sample(['정사각형', '직사각형', '마름모', '평행사변형', `평행한 두 변의 길이가 ${cm(a)}, ${cm(b)}인 사각형`, '마주 보는 한 쌍의 변만 서로 평행한 사각형', '마주 보는 두 쌍의 변이 서로 평행한 사각형'], 3);
      return mk('다음 도형 중 사다리꼴이 아닌 것은 어느 것일까요?', ok, w, '평행한 변이 한 쌍이라도 있는 사각형을 사다리꼴이라고 해요. 평행한 변이 없는 사각형은 사다리꼴이 아니에요.'); },
    15: () => { const w = R(3, 6), s = R(1, 2), [a, b] = sample(range(1, 6), 2);
      return mk(`점 종이 위에 사각형 ㄱㄴㄷㄹ을 그렸어요. (점과 점 사이의 간격은 모두 같아요.)\n· 변 ㄴㄷ: 가로로 ${w}칸\n· 점 ㄱ: 점 ㄴ에서 위로 ${a}칸 올라간 점\n· 점 ㄹ: 점 ㄷ에서 왼쪽으로 ${s}칸, 위로 ${b}칸 간 점\n점 ㄱ만 위나 아래로 옮겨서 사다리꼴을 만들려고 해요. 점 ㄱ을 점 ㄴ에서 위로 몇 칸 올라간 점으로 옮겨야 할까요?`, `${b}칸`,
        [a, ...shuffle([b + 1, b - 1, b + 2, b + 3, w, s].filter(v => v >= 1))].map(v => `${v}칸`),
        `마주 보는 한 쌍의 변이 서로 평행하면 사다리꼴이에요. 점 ㄱ을 점 ㄹ과 같은 높이인 위로 ${b}칸 올라간 점으로 옮기면 변 ㄱㄹ이 변 ㄴㄷ과 평행해져요.`); },
    16: () => { const r = Math.random(), k = r < 0.45 ? 2 : r < 0.8 ? 1 : 0, Q = quadDesc(k), q = `사각형 ${Q.name}이 있어요. ${Q.desc}\n이 사각형은 평행사변형일까요?`;
      const E = '마주 보는 두 쌍의 변이 서로 평행한 사각형을 평행사변형이라고 해요.', Y4 = '평행사변형이에요. 변이 4개이기 때문이에요.';
      return k === 2 ? mk(q, '평행사변형이에요. 마주 보는 두 쌍의 변이 서로 평행하기 때문이에요.', ['평행사변형이 아니에요. 평행한 변이 한 쌍뿐이기 때문이에요.', '평행사변형이 아니에요. 평행한 변이 없기 때문이에요.', UNK], `${E} 이 사각형은 마주 보는 두 쌍의 변이 서로 평행하므로 평행사변형이에요.`)
        : k === 1 ? mk(q, '평행사변형이 아니에요. 마주 보는 변이 한 쌍만 평행하기 때문이에요.', ['평행사변형이에요. 평행한 변이 한 쌍이라도 있기 때문이에요.', Y4, UNK], `${E} 이 사각형은 평행한 변이 한 쌍뿐이므로 평행사변형이 아니에요.`)
        : mk(q, '평행사변형이 아니에요. 평행한 변이 한 쌍도 없기 때문이에요.', [Y4, '평행사변형이에요. 평행한 변이 없어도 되기 때문이에요.', UNK], `${E} 이 사각형은 평행한 변이 없으므로 평행사변형이 아니에요.`); },
    17: () => { const [a, b] = sample(range(3, 12), 2), [c, e] = sample(range(3, 12), 2);
      const ok = pick(['마주 보는 한 쌍의 변만 서로 평행한 사각형', '평행한 변이 한 쌍도 없는 사각형', `평행한 두 변의 길이가 ${cm(c)}, ${cm(e)}이고 나머지 두 변은 서로 평행하지 않은 사각형`]);
      const w = sample(['정사각형', '직사각형', '마름모', '마주 보는 두 쌍의 변이 서로 평행한 사각형', `이웃한 두 변의 길이가 ${cm(a)}, ${cm(b)}이고 마주 보는 두 쌍의 변이 서로 평행한 사각형`], 3);
      return mk('다음 중 평행사변형이 아닌 것은 어느 것일까요?', ok, w, '마주 보는 두 쌍의 변이 서로 평행한 사각형을 평행사변형이라고 해요. 평행한 변이 두 쌍이 아닌 사각형은 평행사변형이 아니에요.'); },
    18: () => { const w = R(3, 6), h = R(2, 5), s = pick(range(1, 4).filter(v => v !== h)), dir = pick(['왼쪽', '오른쪽']), od = dir === '왼쪽' ? '오른쪽' : '왼쪽', pt = (dd, x, y) => `점 ㄴ에서 ${dd}으로 ${x}칸, 위로 ${y}칸 간 점`;
      return mk(`점 종이 위에 사각형 ㄱㄴㄷㄹ을 그렸어요. (점과 점 사이의 간격은 모두 같아요.)\n· 변 ㄴㄷ: 가로로 ${w}칸\n· 점 ㄹ: 점 ㄷ에서 ${dir}으로 ${s}칸, 위로 ${h}칸 간 점\n꼭짓점 ㄱ만 옮겨서 평행사변형이 되게 하려고 해요. 점 ㄱ을 어느 점으로 옮겨야 할까요?`, pt(dir, s, h),
        shuffle([pt(od, s, h), pt(dir, h, s), `점 ㄴ에서 위로 ${h}칸 간 점`, pt(dir, s + 1, h), pt(dir, s, h + 1), pt(dir, s, h - 1)]),
        `평행사변형은 마주 보는 두 쌍의 변이 서로 평행해요. 변 ㄱㄴ이 변 ㄹㄷ과 평행하도록, 점 ㄹ이 점 ㄷ에서 간 만큼 점 ㄱ도 ${pt(dir, s, h)}으로 옮겨요.`); },
    19: () => { const w = R(5, 9), u = R(1, w - 2), ans = w - u;
      return mk(`점 종이 위에 사다리꼴 ㄱㄴㄷㄹ을 그렸어요. (점과 점 사이의 간격은 모두 같아요.)\n· 아랫변 ㄴㄷ: 가로로 ${w}칸\n· 윗변 ㄱㄹ: 아랫변과 평행하고 가로로 ${u}칸\n꼭짓점 ㄹ만 같은 줄에서 오른쪽으로 옮겨서 평행사변형이 되게 하려고 해요. 점 ㄹ을 오른쪽으로 몇 칸 옮겨야 할까요?`, `${ans}칸`,
        shuffle([w, u, ans + 1, ans - 1, w + u, ans + 2].filter(v => v >= 1)).map(v => `${v}칸`),
        `평행사변형은 마주 보는 두 쌍의 변이 서로 평행하고 길이가 같아요. 윗변이 아랫변과 같은 ${w}칸이 되려면 점 ㄹ을 오른쪽으로 ${w} - ${u} = ${ans}(칸) 옮겨야 해요.`); },
    20: () => { const f = pick(P_FALSE);
      return mk('평행사변형에 대한 설명으로 옳지 않은 것은 어느 것일까요?', ending(f[0], true), sample(P_TRUE, 3).map(s => ending(s, true)), f[1]); },
    21: () => { const v = pick(QUAD), [a, b] = sample(range(2, 12), 2), x = slant(), k = pick(['s1', 's1', 's2', 'op', 'adj']);
      const base = `평행사변형 ${v.join('')}에서 변 ${v[0]}${v[1]}의 길이는 ${cm(a)}, 변 ${v[1]}${v[2]}의 길이는 ${cm(b)}, 각 ${v[0]}${v[1]}${v[2]}의 크기는 ${d(x)}예요.\n`;
      if (k === 's1' || k === 's2') { const [nm, opp, ans, other] = k === 's1' ? [`${v[3]}${v[2]}`, `${v[0]}${v[1]}`, a, b] : [`${v[0]}${v[3]}`, `${v[1]}${v[2]}`, b, a];
        return mk(`${base}변 ${nm}의 길이는 몇 cm일까요?`, cm(ans), shuffle([other, a + b, ans + 1, ans * 2, ans + 2]).map(cm), `평행사변형은 마주 보는 두 변의 길이가 같아요. 변 ${nm}은 변 ${opp}과 마주 보므로 ${cm(ans)}예요.`); }
      if (k === 'op') return mk(`${base}각 ${v[0]}${v[3]}${v[2]}의 크기는 몇 도일까요?`, d(x), shuffle([180 - x, 90, x + 10, x - 10, 360 - x]).map(d), `평행사변형은 마주 보는 두 각의 크기가 같아요. 각 ${v[0]}${v[3]}${v[2]}은 각 ${v[0]}${v[1]}${v[2]}과 마주 보므로 ${d(x)}예요.`);
      return mk(`${base}각 ${v[1]}${v[2]}${v[3]}의 크기는 몇 도일까요?`, d(180 - x), shuffle([x, 90, 190 - x, 170 - x, 360 - x]).map(d), `평행사변형에서 이웃하는 두 각의 크기의 합은 180°예요. 180° - ${d(x)} = ${d(180 - x)}`); },
    22: () => { const v = pick(QUAD), a = R(3, 15), S = [`${v[1]}${v[2]}`, `${v[3]}${v[2]}`, `${v[0]}${v[3]}`], base = `마름모 ${v.join('')}에서 변 ${v[0]}${v[1]}의 길이는 ${cm(a)}예요. `;
      if (Math.random() < 0.65) { const s = pick(S); return mk(`${base}변 ${s}의 길이는 몇 cm일까요?`, cm(a), shuffle([a + 1, a - 1, a * 2, a * 4, a + 2]).map(cm), `마름모는 네 변의 길이가 모두 같아요. 그래서 변 ${s}의 길이도 ${cm(a)}예요.`); }
      return mk(`${base}이 마름모의 네 변의 길이의 합은 몇 cm일까요?`, cm(a * 4), shuffle([a, a * 2, a * 3, a * 4 + 4, a * 4 - 4, a + 4]).map(cm), `마름모는 네 변의 길이가 모두 같아요. ${a} × 4 = ${a * 4} (cm)`); },
    23: () => { const nm = sample(NAMES, 4), f = pick(R_FALSE.slice(0, 4)), t = sample(R_TRUE, 3);
      return mk('마름모에 대해 잘못 말한 사람은 누구일까요?', `${nm[0]}: ${ending(f[0], false)}`, t.map((s, i) => `${nm[i + 1]}: ${ending(s, false)}`), `${f[1]} 잘못 말한 사람은 ${J(nm[0], '이에요', '예요')}.`); },
    24: () => { const b = R(1, 4), a = pick(range(2, 5).filter(v => v !== b)), up = Math.random() < 0.3, vd = up ? '위' : '아래', od = up ? '아래' : '위', pt = (dd, n) => `점 ㄱ에서 ${dd}로 ${n}칸 간 점`;
      return mk(`모눈종이에 마름모 ㄱㄴㄷㄹ의 두 변을 그렸어요.\n· 변 ㄱㄴ: 점 ㄱ에서 왼쪽으로 ${a}칸, ${vd}로 ${b}칸 간 점 ㄴ까지\n· 변 ㄱㄹ: 점 ㄱ에서 오른쪽으로 ${a}칸, ${vd}로 ${b}칸 간 점 ㄹ까지\n점 ㄴ, 점 ㄹ과 이어서 마름모를 완성하려면 점 ㄷ은 어느 점이어야 할까요?`, pt(vd, 2 * b),
        shuffle([pt(vd, b), pt(vd, 2 * a), pt(vd, a + b), pt(vd, 2 * b + 1), pt(od, b), pt(od, 2 * b)]),
        `마름모는 네 변의 길이가 모두 같아요. 점 ㄴ에서 오른쪽으로 ${a}칸, ${vd}로 ${b}칸 간 점이 점 ㄹ에서 왼쪽으로 ${a}칸, ${vd}로 ${b}칸 간 점과 같아야 하므로 ${pt(vd, 2 * b)}이에요.`); },
    25: () => { const v = pick(QUAD), x = slant(), base = `마름모 ${v.join('')}에서 각 ${v[0]}${v[1]}${v[2]}의 크기는 ${d(x)}예요. `;
      if (Math.random() < 0.6) return mk(`${base}각 ${v[0]}${v[3]}${v[2]}의 크기는 몇 도일까요?`, d(x), shuffle([180 - x, 90, x + 10, x - 10, 360 - x]).map(d), `마름모는 마주 보는 두 각의 크기가 같아요. 각 ${v[0]}${v[3]}${v[2]}은 각 ${v[0]}${v[1]}${v[2]}과 마주 보므로 ${d(x)}예요.`);
      return mk(`${base}각 ${v[1]}${v[2]}${v[3]}의 크기는 몇 도일까요?`, d(180 - x), shuffle([x, 90, 190 - x, 170 - x, 360 - x]).map(d), `마름모에서 이웃하는 두 각의 크기의 합은 180°예요. 180° - ${d(x)} = ${d(180 - x)}`); },
    26: () => { const f = pick(R_FALSE);
      return mk('마름모에 대한 설명으로 틀린 것은 어느 것일까요?', ending(f[0], true), sample(R_TRUE, 3).map(s => ending(s, true)), f[1]); },
    27: () => { const L = shuffle(CIRC), [a, b, f] = [R(2, 9), R(2, 9), R(2, 9)], [c, e] = sample(range(2, 12), 2), x = pick(range(6, 30).filter(v => v !== 18)) * 5;
      const S = [`네 변의 길이가 모두 ${cm(a)}이고, 네 각이 모두 직각인 사각형`, `네 변의 길이가 모두 ${cm(b)}이고, 네 각이 모두 90°이며, 비스듬히 놓인 사각형`, `가로가 ${cm(c)}, 세로가 ${cm(e)}이고, 네 각이 모두 직각인 사각형`, `네 변의 길이가 모두 ${cm(f)}이고, 네 각이 차례로 ${[x, 180 - x, x, 180 - x].map(d).join(', ')}인 사각형`];
      const rows = L.map((l, i) => [l, S[i]]).sort((p, q) => p[0] < q[0] ? -1 : 1), set = idx => idx.map(i => L[i]).sort().join(', ');
      return mk(`${rows.map(r => `${r[0]} ${r[1]}`).join('\n')}\n위의 사각형 중에서 정사각형을 모두 고른 것은 어느 것일까요?`, set([0, 1]), shuffle([set([0]), set([1]), set([0, 1, 3]), set([0, 1, 2]), set([0, 1, 2, 3]), set([0, 3])]),
        `정사각형은 네 변의 길이가 모두 같고, 네 각이 모두 직각이에요. 놓인 방향과는 관계없으므로 정사각형은 ${set([0, 1])}이에요.`); },
    28: () => { const v = pick(QUAD), a = R(3, 15), pr = (l, g) => `${cm(l)}, ${d(g)}`;
      return mk(`정사각형 ${v.join('')}에서 변 ${v[0]}${v[1]}의 길이는 ${cm(a)}예요. 변 ${v[1]}${v[2]}의 길이와 각 ${v[1]}${v[2]}${v[3]}의 크기를 바르게 짝 지은 것은 어느 것일까요?`, pr(a, 90),
        shuffle([pr(a, 45), pr(a * 2, 90), pr(a + 1, 90), pr(a, 60), pr(a, 180), pr(a * 2, 45)]), `정사각형은 네 변의 길이가 모두 같고, 네 각이 모두 직각이에요. 그래서 변의 길이는 ${cm(a)}, 각의 크기는 90°예요.`); },
    29: () => { const v = pick(QUAD), [s, l] = sample(range(3, 20), 2).sort((x, y) => x - y), pr = (x, y, g) => `㉠ ${x}, ㉡ ${y}, ㉢ ${d(g)}`;
      return mk(`직사각형 ${v.join('')}에서 변 ${v[0]}${v[3]}의 길이는 ${cm(l)}, 변 ${v[0]}${v[1]}의 길이는 ${cm(s)}예요.\n「변 ${v[3]}${v[2]}의 길이는 ㉠ cm, 변 ${v[1]}${v[2]}의 길이는 ㉡ cm, 각 ${v[1]}${v[2]}${v[3]}의 크기는 ㉢」\n㉠, ㉡, ㉢에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, pr(s, l, 90),
        shuffle([pr(s, l, 45), pr(l, s, 45), pr(l, s, 90), pr(s, l, 180), pr(l, s, 180)]), `직사각형은 마주 보는 두 변의 길이가 같고, 네 각이 모두 직각이에요. 그래서 ㉠ = ${s}, ㉡ = ${l}이고, ㉢은 90°예요.`); },
    30: () => { const good = Math.random() < 0.5;
      if (good) { const t = pick(REL_T); return mk('여러 가지 사각형의 관계를 바르게 설명한 것은 어느 것일까요?', rel(t), sample(REL_F, 3).map(rel), `${J(t[0], '은', '는')} ${HAS[t[1]]} ${J(t[1], '이라고', '라고')} 할 수 있어요.`); }
      const f = pick(REL_F); return mk('여러 가지 사각형의 관계를 잘못 설명한 것은 어느 것일까요?', rel(f), sample(REL_T, 3).map(rel), `${J(f[1], '은', '는')} ${COND[f[1]]} 해요. ${f[0]} 중에는 그렇지 않은 것도 있으므로 모든 ${J(f[0], '이', '가')} ${J(f[1], '이', '가')} 될 수는 없어요.`); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 직선·점 종이·모눈종이·사각형 그림을 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g424_ 로 시작해요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, OL, f1 } = FIG.h;
  const RED = '#e5484d', DRED = '#c0262b', BLUE = '#1d5fbf', rad = v => v * Math.PI / 180;
  const sg = (a, b, sw = 2.4, col = OL, dash = '') => `<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const pt = (p, r = 3.4, fill = OL) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}"/>`;
  const un = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const ctr = ps => [ps.reduce((s, q) => s + q[0], 0) / ps.length, ps.reduce((s, q) => s + q[1], 0) / ps.length];
  // 글자 (흰 테두리를 둘러서 선 위에 놓여도 읽혀요). p는 글자의 가운데
  const lab = (p, s, size = 15, fill = OL, anchor = 'middle') => `<text x="${f1(p[0])}" y="${f1(p[1] + size * 0.36)}" text-anchor="${anchor}" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const slab = (p, n, s, size = 13, fill = BLUE, k = 11) => lab(add(p, n, k + (Math.abs(n[0]) > 0.5 ? 0 : 2)), s, size, fill, n[0] > 0.5 ? 'start' : n[0] < -0.5 ? 'end' : 'middle');   // 변 옆에 쓰는 글자 (n: 바깥쪽 방향)
  const rmark = (r, a, b, m = 9, col = RED) => { const u = un(r, a), w = un(r, b); return `<path d="M${f1(r[0] + u[0] * m)} ${f1(r[1] + u[1] * m)} L${f1(r[0] + (u[0] + w[0]) * m)} ${f1(r[1] + (u[1] + w[1]) * m)} L${f1(r[0] + w[0] * m)} ${f1(r[1] + w[1] * m)}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round"/>`; };
  const arc = (v, u1, u2, r = 14, col = RED) => `<path d="M${f1(v[0] + u1[0] * r)} ${f1(v[1] + u1[1] * r)} A${r} ${r} 0 0 ${u1[0] * u2[1] - u1[1] * u2[0] > 0 ? 1 : 0} ${f1(v[0] + u2[0] * r)} ${f1(v[1] + u2[1] * r)}" fill="none" stroke="${col}" stroke-width="2"/>`;
  const grid = (cols, rows, s, body) => { const m = 10; let g = '';
    for (let i = 0; i <= cols; i++) g += `M${m + i * s} ${m} V${m + rows * s} `; for (let j = 0; j <= rows; j++) g += `M${m} ${m + j * s} H${m + cols * s} `;
    return svg(cols * s + 2 * m, rows * s + 2 * m, `<rect x="${m}" y="${m}" width="${cols * s}" height="${rows * s}" fill="#f4fbff"/><path d="${g}" stroke="#8fc6ea" stroke-width="1" fill="none"/>${body}`, 'big'); };
  const gp = s => (x, y) => [10 + x * s, 10 + y * s];
  const nums = s => String(s).split('_').map(Number), xy = s => String(s).split('_').filter(Boolean).map(t => t.split('.').map(Number));
  const ANGS = range(8, 28).filter(x => x !== 18).map(x => x * 5);   // 그림으로 그려도 직각과 헷갈리지 않는 각 (40°~140°, 90° 빼고)
  const FAR = ANGS.filter(v => Math.abs(v - 90) >= 20);              // 직각과 20° 넘게 차이 나는 각

  // 만나는 두 직선과 각. st x: 서로 지나가는 두 직선, v: 한 점에서 만나는 두 선분. big 1: 큰 그림(직선 이름 n1, n2)
  FIG.add('g424_ang', (v, rot, st, big, n1 = '', n2 = '') => { v = +v; big = +big; const W = big ? 220 : 100, H = big ? 156 : 100, t1 = rad(+rot), t2 = rad(+rot + v), d1 = [Math.cos(t1), Math.sin(t1)], d2 = [Math.cos(t2), Math.sin(t2)], bis = un([0, 0], [d1[0] + d2[0], d1[1] + d2[1]]);
    const ld = v >= 75 ? 27 : v >= 55 ? 32 : 38; let L, V, b;
    if (st === 'v') { const xs = [0, d1[0], d2[0]], ys = [0, d1[1], d2[1]], w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys); L = Math.min((W - 22) / Math.max(w, 0.3), (H - 22) / Math.max(h, 0.3), big ? 110 : 74);
      V = [W / 2 - (Math.max(...xs) + Math.min(...xs)) / 2 * L, H / 2 - (Math.max(...ys) + Math.min(...ys)) / 2 * L]; b = sg(V, add(V, d1, L), 2.6) + sg(V, add(V, d2, L), 2.6); }
    else { L = big ? 62 : 42; V = [W / 2, H / 2]; b = sg(add(V, d1, -L), add(V, d1, L), 2.6) + sg(add(V, d2, -L), add(V, d2, L), 2.6); if (n1) b += lab(add(V, d1, -L - 12), n1, 16) + lab(add(V, d2, -L - 12), n2, 16); }
    return svg(W, H, b + arc(V, d1, d2, 13) + lab(add(V, bis, ld), `${v}°`, 13, DRED), big ? 'big' : ''); });
  // 직선 base 와 만나는 직선 4개. as: 만나서 이루는 각(왼쪽부터)
  FIG.add('g424_perps', (base, names, as) => { const A = nums(as), y = 112, X = [58, 104, 150, 196]; let b = sg([26, y], [240, y], 2.8) + lab([13, y], base, 16);
    A.forEach((a, i) => { const F = [X[i], y]; b += sg(F, add(F, [Math.cos(rad(a)), -Math.sin(rad(a))], 88), 2.4) + lab([X[i], y + 15], [...names][i], 15, BLUE); });
    return svg(250, 140, b, 'big'); });
  // 한 점 ㄱ에서 그은 선분 5개. ps: 선분의 방향(오른쪽 0°에서 시계 방향으로)
  FIG.add('g424_fan', ps => { const A = nums(ps), LEN = [80, 68, 84, 72, 78], E = A.map((a, k) => [Math.cos(rad(a)) * LEN[k], Math.sin(rad(a)) * LEN[k]]), xs = [0, ...E.map(e => e[0])], ys = [0, ...E.map(e => e[1])];
    const V = [120 - (Math.max(...xs) + Math.min(...xs)) / 2, 78 - (Math.max(...ys) + Math.min(...ys)) / 2 + 4]; let b = '';
    E.forEach((e, k) => { const q = add(V, e); b += sg(V, q, 2.4) + lab(add(q, un([0, 0], e), 12), 'ㄴㄷㄹㅁㅂ'[k], 15); });
    return svg(240, 156, b + pt(V, 3.6) + lab(add(V, [0, -13]), 'ㄱ', 15), 'big'); });
  // 직선 base 와 점선 4개 (㉠~㉣). rot: 직선이 기운 정도, as: 점선이 직선과 만나서 이루는 각
  FIG.add('g424_dash', (base, rot, as) => { const A = nums(as), c = [120, 92], t = rad(+rot), ro = ([x, y]) => [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)], X = [-66, -22, 22, 66];
    let b = sg(ro([-106, 0]), ro([106, 0]), 2.8) + lab(ro([-98, 13]), base, 16);
    A.forEach((a, i) => { const dv = [Math.cos(rad(a)), -Math.sin(rad(a))]; b += sg(ro(add([X[i], 0], dv, -36)), ro(add([X[i], 0], dv, 40)), 2.2, '#3d6fb8', '5 4') + lab(ro(add([X[i], 0], dv, 52)), CIRC[i], 14, DRED); });
    return svg(240, 184, b, 'big'); });
  // 모눈종이 위의 직선 base 와 점선 4개. 방향은 DIRS 의 번호 (가로 칸, 세로 칸)
  const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, 3], [3, -1], [1, -3]];
  FIG.add('g424_gperp', (base, bi, ds) => { const cols = 15, rows = 15, s = 14, g = gp(s), C = [7, 7], bd = DIRS[+bi], ub = un([0, 0], bd), tm = Math.min(6, 5 / Math.max(Math.abs(ub[0]), Math.abs(ub[1])));
    const clip = (P, dv, lim, ins) => { let lo = -lim, hi = lim; [[P[0], dv[0], cols], [P[1], dv[1], rows]].forEach(([p, v, m]) => { if (!v) return; const a = (ins - p) / v, z = (m - ins - p) / v; lo = Math.max(lo, Math.min(a, z)); hi = Math.min(hi, Math.max(a, z)); }); return [lo, hi]; };
    const [l0, h0] = clip(C, ub, 12, 0.35); let b = sg(g(...add(C, ub, l0)), g(...add(C, ub, h0)), 2.8) + lab(g(...add(C, ub, l0 - 0.55)), base, 15);
    nums(ds).forEach((di, i) => { const P = add(C, ub, [-1, -1 / 3, 1 / 3, 1][i] * tm).map(Math.round), u = un([0, 0], DIRS[di]), [lo, hi] = clip(P, u, 2.2, 1), sd = (u[0] * -ub[1] + u[1] * ub[0]) * (i % 2 ? 1 : -1), k = sd > 0 ? hi + 0.7 : lo - 0.7;   // 점선 이름은 직선의 양쪽에 번갈아 써요
      b += sg(g(...add(P, u, lo)), g(...add(P, u, hi)), 2.2, '#3d6fb8', '5 4') + lab(g(...add(P, u, k)), CIRC[i], 13, DRED); });
    return grid(cols, rows, s, b); });
  // 두 선분. par 평행, cv 늘이면 만나요, tt 늘이면 수직으로 만나요, xx 비스듬히 만나요, pp 수직으로 만나요, vv 한 점에서 만나요
  const TWO = { par: [[-32, -13, 32, -13], [-14, 13, 26, 13]], par2: [[-30, -16, 22, -16], [-30, 16, 30, 16]], par3: [[-34, -9, 10, -9], [-10, 9, 34, 9]], cv: [[-30, -24, 32, -8], [-30, 24, 32, 8]], tt: [[-32, -22, 32, -22], [0, -8, 0, 32]], xx: [[-34, -18, 34, 18], [-34, 18, 34, -18]], pp: [[-34, 0, 34, 0], [0, -34, 0, 34]], vv: [[-30, 26, 0, -28], [0, -28, 30, 26]] };
  FIG.add('g424_two', (k, rot) => { const t = rad(+rot), ro = (x, y) => [50 + x * Math.cos(t) - y * Math.sin(t), 50 + x * Math.sin(t) + y * Math.cos(t)];
    return svg(100, 100, (TWO[k] || TWO.par).map(([a, b, c, e]) => sg(ro(a, b), ro(c, e), 2.8)).join('')); });
  // 평행선 n1, n2 사이에 그은 선분 4개 (㉠~㉣). ds: 위 끝이 아래 끝보다 오른쪽으로 간 길이. 0이면 수직
  FIG.add('g424_dist', (n1, n2, ds) => { const y1 = 32, y2 = 104; let b = sg([26, y1], [242, y1], 2.8) + sg([26, y2], [242, y2], 2.8) + lab([13, y1], n1, 16) + lab([13, y2], n2, 16);
    nums(ds).forEach((dx, i) => { const cx = 56 + 52 * i, T0 = [cx + dx / 2, y1], B0 = [cx - dx / 2, y2]; b += sg(T0, B0, 2.4) + (dx ? '' : rmark(B0, T0, [cx + 30, y2])) + lab([T0[0], y1 - 14], CIRC[i], 14, DRED); });
    return svg(250, 122, b, 'big'); });
  // 사다리꼴 두 개 (㉠, ㉡). a·b: 평행한 두 변, h: 평행선 사이의 거리(cm), o 1: 옆으로 돌려 놓은 것
  FIG.add('g424_trap2', (...v) => { const u = Math.min(11, 84 / Math.max(...[1, 2, 5, 6].map(k => +v[k]))); let body = '';
    [0, 1].forEach(i => { const [a, b, h, o] = v.slice(i * 4, i * 4 + 4).map(Number), s = (b - a) * 0.35, cx = 80 + 160 * i, cy = 74, M = o ? ([x, y]) => [cx - h * u / 2 + y * u, cy - b * u / 2 + x * u] : ([x, y]) => [cx - b * u / 2 + x * u, cy + h * u / 2 - y * u];
      const B0 = M([0, 0]), B1 = M([b, 0]), T1 = M([s + a, h]), T0 = M([s, h]), F = M([s, 0]), mid = (p, q) => ctr([p, q]);
      body += poly([B0, B1, T1, T0], '#fff7e0', 2.4) + sg(T0, F, 1.8, DRED, '4 3') + rmark(F, T0, B1, 7) + slab(mid(T0, T1), o ? [1, 0] : [0, -1], `${a} cm`, 12) + slab(mid(B0, B1), o ? [-1, 0] : [0, 1], `${b} cm`, 12)
        + (o ? lab(add(mid(T0, F), [0, 10]), `${h} cm`, 12, DRED) : lab(add(mid(T0, F), [5, 0]), `${h} cm`, 12, DRED, 'start')) + lab([160 * i + 16, 16], CIRC[i], 15); });
    return svg(320, 148, body, 'big'); });
  // 사각형 (모눈 칸으로 정한 모양). T: 평행한 변이 한 쌍, P: 두 쌍, N: 없음
  const QG = { T1: [[2, 1], [5, 1], [7, 5], [1, 5]], T2: [[1, 1], [4, 1], [7, 5], [1, 5]], T3: [[1, 1], [7, 1], [5, 5], [3, 5]], T4: [[1, 1], [6, 2], [6, 4], [1, 5]], T5: [[4, 1], [7, 1], [6, 5], [1, 5]],
    P1: [[3, 1], [7, 1], [5, 5], [1, 5]], P2: [[1, 1], [7, 1], [7, 5], [1, 5]], P3: [[4, 1], [7, 3], [4, 5], [1, 3]], P4: [[1, 2], [6, 1], [6, 4], [1, 5]], P5: [[2, 1], [6, 1], [6, 5], [2, 5]], P6: [[1, 1], [5, 1], [7, 5], [3, 5]],
    N1: [[5, 5], [1, 4], [3, 1], [7, 4]], N2: [[6, 4], [3, 5], [2, 1], [7, 2]], N3: [[5, 3], [6, 5], [1, 5], [1, 1]], N4: [[7, 2], [6, 4], [3, 5], [1, 1]], N5: [[5, 5], [1, 2], [6, 1], [7, 3]], N6: [[4, 1], [6, 2], [4, 5], [2, 2]] };
  FIG.add('g424_gq', (k, flip) => { const g = gp(24); return grid(8, 6, 24, poly((QG[k] || QG.T1).map(([x, y]) => g(+flip ? 8 - x : x, y)), 'none', 2.8)); });
  const QCOL = ['#fbd0df', '#cfe9c9', '#ffd9a8', '#e3d3f0', '#cfe3fb'];
  FIG.add('g424_q', (k, c) => { const P = QG[k] || QG.T1, xs = P.map(p => p[0]), ys = P.map(p => p[1]), s = 84 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2;
    return svg(100, 100, poly(P.map(([x, y]) => [50 + (x - mx) * s, 50 + (y - my) * s]), QCOL[+c % 5])); });
  // 점 종이 위의 사각형과 보기 점. pts·cands: 「가로.세로」 칸 자리를 _ 로 이어요. red: 옮길 꼭짓점 번호, cdir·vdir: 보기 점(하나씩 _ 로 이어도 돼요)·옮길 꼭짓점의 글자를 쓸 쪽
  const LDIR = { l: [-14, 0], r: [14, 0], u: [0, -14], d: [0, 14], ul: [-10, -11], ur: [10, -11], dl: [-10, 11], dr: [10, 11] };
  FIG.add('g424_dotq', (cols, rows, pts, L, red, cands, cdir, vdir) => { cols = +cols; rows = +rows; const s = 24, m = 20, CD = String(cdir).split('_'), W = (cols - 1) * s + 2 * m, H = (rows - 1) * s + 2 * m, q = ([x, y]) => [m + x * s, m + y * s], P = xy(pts).map(q), c = ctr(P);
    let b = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="8" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>${FIG.h.dotGrid(cols, rows, s, m, m)}${poly(P, 'none', 2.6)}`;
    P.forEach((p, i) => { b += i === +red ? pt(p, 4.6, RED) + lab(add(p, LDIR[vdir] || LDIR.u), [...L][i], 15) : lab(add(p, un(c, p), 14), [...L][i], 15); });
    xy(cands).forEach((p, i) => { b += pt(q(p), 3.6, '#2f6fd0') + lab(add(q(p), LDIR[CD[i] || CD[0]] || LDIR.ul), CIRC[i], 13, BLUE); });
    return svg(W, H, b, 'big'); });
  // 이름·길이·각을 적은 평행사변형(마름모·직사각형·정사각형도). x: 둘째 꼭짓점의 각, ra·rb: 이웃한 두 변의 길이, sl·al: 변 4개·각 4개에 쓸 글자(_ 로 이음), rot d: 마름모를 세워 놓기
  FIG.add('g424_pq', (L, x, ra, rb, sl = '', al = '', rot = '0') => { x = +x; ra = +ra; rb = +rb; const W = 240, H = 172, t = rad(rot === 'd' ? -x / 2 : rot === 'e' ? 90 - x / 2 : +rot), v0 = [ra * Math.cos(rad(x)), ra * Math.sin(rad(x))];
    const raw = [v0, [0, 0], [rb, 0], [v0[0] + rb, v0[1]]].map(([px, py]) => [px * Math.cos(t) - py * Math.sin(t), -(px * Math.sin(t) + py * Math.cos(t))]), xs = raw.map(p => p[0]), ys = raw.map(p => p[1]);
    const k = Math.min((W - 104) / (Math.max(...xs) - Math.min(...xs)), (H - 72) / (Math.max(...ys) - Math.min(...ys))), mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2, P = raw.map(p => [W / 2 + (p[0] - mx) * k, H / 2 + (p[1] - my) * k]), c = ctr(P);
    let b = poly(P, '#fff7e0', 2.6); const S = String(sl).split('_'), A = String(al).split('_');
    P.forEach((p, i) => { const nx = P[(i + 1) % 4], pv = P[(i + 3) % 4], u1 = un(p, pv), u2 = un(p, nx);
      if (A[i]) { const th = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1]))), r = Math.min(44, Math.max(27, 11 / Math.sin(th / 2) + 14)); b += arc(p, u1, u2, 13) + lab(add(p, un([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]), r), A[i], A[i] === '□' ? 18 : 13, DRED); }
      if (S[i]) { const md = ctr([p, nx]), n = [-u2[1], u2[0]], o = (md[0] - c[0]) * n[0] + (md[1] - c[1]) * n[1] > 0 ? 1 : -1; b += slab(md, [n[0] * o, n[1] * o], S[i], 13, BLUE, 10); }
      b += lab(add(p, un(c, p), 14), [...L][i] || '', 15); });
    return svg(W, H, b, 'big'); });
  // 모눈종이에 그린 마름모의 두 변과 보기 점. a·b: 한 변이 가로로 a칸, 세로로 b칸. up 1: 위로 벌어진 모양. cs: 보기 점(꼭짓점에서 가로.세로 칸. 가로는 5를 더한 값)
  FIG.add('g424_rhomg', (a, b0, up, cs) => { a = +a; b0 = +b0; const cols = 2 * a + 2, rows = 2 * b0 + 4, s = 18, g = gp(s), q = (x, y) => g(a + 1 + x, +up ? rows - 1 - y : 1 + y), A = q(0, 0);
    let b = sg(A, q(-a, b0), 3) + sg(A, q(a, b0), 3) + pt(A, 3.6) + pt(q(-a, b0), 3.6) + pt(q(a, b0), 3.6);
    xy(cs).forEach(([x, y], i) => { const p = q(x - 5, y), side = x === 5 && y < 2 * b0; b += pt(p, 3.6, '#2f6fd0') + lab(add(p, side ? [12, 0] : [0, +up ? -12 : 12]), CIRC[i], 13, BLUE); });
    return grid(cols, rows, s, b); });
  // 모눈종이에 그린 사각형 4개 (㉠~㉣). S 정사각형, D 기울어진 정사각형, R 직사각형, H 마름모
  const SQ = { S2: [[0, 0], [2, 0], [2, 2], [0, 2]], S3: [[0, 0], [3, 0], [3, 3], [0, 3]], S4: [[0, 0], [4, 0], [4, 4], [0, 4]], D1: [[1, 0], [4, 1], [3, 4], [0, 3]], D2: [[2, 0], [4, 2], [2, 4], [0, 2]], D3: [[1, 0], [3, 1], [2, 3], [0, 2]], D4: [[3, 0], [4, 3], [1, 4], [0, 1]],
    R1: [[0, 0], [4, 0], [4, 2], [0, 2]], R2: [[0, 0], [2, 0], [2, 4], [0, 4]], R3: [[0, 0], [5, 0], [5, 3], [0, 3]], R4: [[0, 0], [3, 0], [3, 5], [0, 5]], R5: [[1, 0], [4, 3], [3, 4], [0, 1]],
    H1: [[1, 0], [2, 2], [1, 4], [0, 2]], H2: [[0, 1], [2, 0], [4, 1], [2, 2]], H3: [[0, 0], [2, 1], [3, 3], [1, 2]], H4: [[2, 0], [4, 3], [2, 6], [0, 3]] };
  FIG.add('g424_sqs', ks => { const s = 15, g = gp(s);
    return grid(14, 14, s, String(ks).split('_').map((k, i) => { const P = SQ[k] || SQ.S3, w = Math.max(...P.map(p => p[0])), h = Math.max(...P.map(p => p[1])), ox = 1 + 7 * (i % 2) + Math.floor((6 - w) / 2), oy = 1 + 7 * Math.floor(i / 2) + Math.floor((6 - h) / 2), ps = P.map(([x, y]) => g(ox + x, oy + y));
      return poly(ps, '#fff', 2.4) + lab(ctr(ps), CIRC[i], 13, DRED); }).join('')); });

  const ord = (q, c, a, e) => ({ q, c, a, e });   // 보기가 ㉠㉡㉢㉣ 처럼 차례가 있는 문제
  const quadQ = which => () => { const r = Math.random(), tz = which === 13, k = tz ? (r < 0.45 ? 1 : r < 0.7 ? 2 : 0) : (r < 0.45 ? 2 : r < 0.8 ? 1 : 0), key = pick(Object.keys(QG).filter(s => s[0] === 'NTP'[k]));
      const q = `모눈종이에 그린 사각형이에요. 이 사각형은 ${tz ? '사다리꼴' : '평행사변형'}일까요?\n${fg('g424_gq', key, R(0, 1))}`, HOW = ' 모눈의 칸 수를 세어 마주 보는 변끼리 기운 정도가 같은지 살펴보아요.';
      if (tz) { const E = '평행한 변이 한 쌍이라도 있는 사각형을 사다리꼴이라고 해요.';
        return k ? mk(q, '사다리꼴이에요. 평행한 변이 한 쌍이라도 있기 때문이에요.', ['사다리꼴이 아니에요. 평행한 변이 없기 때문이에요.', k === 2 ? '사다리꼴이 아니에요. 평행한 변이 두 쌍이기 때문이에요.' : '사다리꼴이 아니에요. 평행한 변이 한 쌍뿐이기 때문이에요.', UNK], `${E} 이 사각형은 평행한 변이 ${k === 2 ? '두 쌍' : '한 쌍'} 있으므로 사다리꼴이에요.${HOW}`)
          : mk(q, '사다리꼴이 아니에요. 평행한 변이 한 쌍도 없기 때문이에요.', ['사다리꼴이에요. 변이 4개이기 때문이에요.', '사다리꼴이에요. 평행한 변이 없어도 되기 때문이에요.', UNK], `${E} 이 사각형은 평행한 변이 없으므로 사다리꼴이 아니에요.${HOW}`); }
      const E = '마주 보는 두 쌍의 변이 서로 평행한 사각형을 평행사변형이라고 해요.', Y4 = '평행사변형이에요. 변이 4개이기 때문이에요.';
      return k === 2 ? mk(q, '평행사변형이에요. 마주 보는 두 쌍의 변이 서로 평행하기 때문이에요.', ['평행사변형이 아니에요. 평행한 변이 한 쌍뿐이기 때문이에요.', '평행사변형이 아니에요. 평행한 변이 없기 때문이에요.', UNK], `${E} 이 사각형은 마주 보는 두 쌍의 변이 서로 평행하므로 평행사변형이에요.${HOW}`)
        : k === 1 ? mk(q, '평행사변형이 아니에요. 마주 보는 변이 한 쌍만 평행하기 때문이에요.', ['평행사변형이에요. 평행한 변이 한 쌍이라도 있기 때문이에요.', Y4, UNK], `${E} 이 사각형은 평행한 변이 한 쌍뿐이므로 평행사변형이 아니에요.${HOW}`)
        : mk(q, '평행사변형이 아니에요. 평행한 변이 한 쌍도 없기 때문이에요.', [Y4, '평행사변형이에요. 평행한 변이 없어도 되기 때문이에요.', UNK], `${E} 이 사각형은 평행한 변이 없으므로 평행사변형이 아니에요.${HOW}`); };
  const canon = ([x, y]) => x < 0 || (x === 0 && y < 0) ? [-x, -y] : [x, y], dirIdx = v => DIRS.findIndex(e => e[0] === canon(v)[0] && e[1] === canon(v)[1]);
  Object.assign(T, {
    1: () => { const right = Math.random() < 0.4, v = right ? 90 : pick(ANGS), [a, b] = sample(LINES, 2);
      const Y1 = '수직이에요. 두 직선이 만나서 이루는 각이 직각이기 때문이에요.', N1 = '수직이 아니에요. 두 직선이 만나서 이루는 각이 직각이 아니기 때문이에요.';
      return mk(`직선 ${a}와 직선 ${b}가 그림과 같이 만나요. 두 직선은 서로 수직일까요?\n${fg('g424_ang', v, pick([0, 0, 10, 170, 20, 160]), 'x', 1, a, b)}`, right ? Y1 : N1,
        [Y1, N1, '수직이에요. 두 직선은 만나기만 하면 항상 수직이기 때문이에요.', '수직이 아니에요. 수직인 두 직선은 서로 만나지 않기 때문이에요.'],
        `두 직선이 만나서 이루는 각이 직각일 때 두 직선은 서로 수직이라고 해요. ${d(v)}는 직각${right ? '이므로 수직이에요' : '이 아니므로 수직이 아니에요'}.`); },
    2: () => { const vs = [90, ...sample(ANGS, 3)], f = v => { const st = pick(['x', 'v']); return fg('g424_ang', v, st === 'x' ? pick([0, 15, 165, 30, 150]) : pick(range(0, 23)) * 15, st, 0); };
      return mk('두 직선이 서로 수직인 것은 어느 것일까요?', f(vs[0]), vs.slice(1).map(f), '두 직선이 만나서 이루는 각이 직각(90°)일 때 서로 수직이에요. 만나서 이루는 각이 90°인 것을 찾아요.'); },
    3: () => { const L = shuffle(LINES), base = L[0], vs = [90, ...sample(FAR.filter(v => v >= 50 && v <= 130), 3)], tops = q => q.map((i, k) => 46 * k + 88 * Math.cos(vs[i] * Math.PI / 180)); let o = shuffle([0, 1, 2, 3]);
      for (let t = 0; t < 60 && tops(o).some((x, k, a) => k && x - a[k - 1] < 14); t++) o = t < 59 ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3].sort((m, n) => vs[n] - vs[m]);   // 선끼리 엇갈리지 않게 놓아요
      return mk(`직선 ${base}와 만나는 직선이 4개 있어요. 직선 ${base}에 대한 수선은 어느 것일까요?\n${fg('g424_perps', base, o.map(i => L[i + 1]).join(''), o.map(i => vs[i]).join('_'))}`, `직선 ${L[1]}`, [2, 3, 4].map(i => `직선 ${L[i]}`),
        `직선 ${base}와 만나서 이루는 각이 직각인 직선이 직선 ${base}에 대한 수선이에요. 직선 ${base}와 직각으로 만나는 것은 직선 ${L[1]}예요.`); },
    4: () => { const V = ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'], far = (m, n, g) => { const df = Math.abs(m - n) % 180; return Math.min(df, 180 - df) >= g; }; let p, x;
      for (let t = 0; ; t++) { x = R(0, 8) * 10; const o = sample(range(0, 17).map(v => v * 10).filter(v => far(v, x, 30) && far(v, x + 90, 30)), 3); p = [x, x + 90, ...o].sort((m, n) => m - n);
        if (o.length === 3 && p.every((v, i) => !i || v - p[i - 1] >= 20)) break; if (t > 300) throw new Error('수선 그림을 못 만들었어요'); }
      const i = p.indexOf(x), j = p.indexOf(x + 90), [t, s] = Math.random() < 0.5 ? [i, j] : [j, i], seg = k => `선분 ㄱ${V[k]}`;
      return mk(`점 ㄱ에서 선분 5개를 그었어요. ${seg(t)}에 대한 수선은 어느 것일까요?\n${fg('g424_fan', p.join('_'))}`, seg(s), [0, 1, 2, 3, 4].filter(k => k !== t && k !== s).map(seg),
        `${seg(t)}과 만나서 이루는 각이 직각인 선분을 찾아요. 삼각자의 직각 부분을 대어 보면 ${seg(t)}과 직각으로 만나는 선분은 ${seg(s)}이에요.`); },
    5: () => { const base = pick(LINES), tops = q => q.map((a, k) => 44 * k + 40 * Math.cos(a * Math.PI / 180)); let as = shuffle([90, ...sample(FAR, 3)]);
      for (let t = 0; t < 60 && tops(as).some((x, k, a) => k && x - a[k - 1] < 26); t++) as = t < 59 ? shuffle(as) : as.sort((m, n) => n - m);   // 점선 이름이 겹치지 않게 놓아요
      const i = as.indexOf(90);
      return ord(`직선 ${base}에 대한 수선을 찾아 점선을 따라 그으려고 해요. 따라 그려야 하는 점선은 어느 것일까요?\n${fg('g424_dash', base, pick([0, 12, 348, 20, 340, 30, 330]), as.join('_'))}`, CIRC.map(c => `점선 ${c}`), i,
        `직선 ${base}와 수직인 직선을 그어야 해요. 삼각자의 직각 부분을 대어 보면 직선 ${base}와 직각으로 만나는 점선은 ${CIRC[i]}이에요.`); },
    6: () => { const base = pick(LINES), bi = R(0, 9), bd = DIRS[bi], pi = dirIdx([-bd[1], bd[0]]), cosv = v => Math.abs(v[0] * bd[0] + v[1] * bd[1]) / Math.hypot(...v) / Math.hypot(...bd);
      const ds = shuffle([pi, ...sample(range(0, DIRS.length - 1).filter(k => k !== bi && k !== pi && cosv(DIRS[k]) >= 0.36 && cosv(DIRS[k]) <= 0.9), 3)]), i = ds.indexOf(pi), ax = n => n ? `${Math.abs(n)}칸` : '0칸';
      const how = !bd[0] || !bd[1] ? `모눈종이의 가로줄과 세로줄은 서로 수직으로 만나요. 직선 ${base}가 ${bd[1] ? '세로줄' : '가로줄'}을 따라 그어져 있으므로 ${bd[1] ? '가로줄' : '세로줄'}을 따라 그은 점선이 수선이에요.`
        : `직선 ${base}는 가로로 ${ax(bd[0])}, 세로로 ${ax(bd[1])} 가는 방향이에요. 가로로 ${ax(bd[1])}, 세로로 ${ax(bd[0])} 가면서 반대쪽으로 기운 점선이 직선 ${base}와 직각으로 만나요.`;
      return ord(`모눈종이에 그은 직선 ${base}에 대한 수선을 찾아 점선을 따라 그으려고 해요. 따라 그려야 하는 점선은 어느 것일까요?\n${fg('g424_gperp', base, bi, ds.join('_'))}`, CIRC.map(c => `점선 ${c}`), i, `${how} 그래서 점선 ${CIRC[i]}이에요.`); },
    7: () => { const rs = shuffle([0, 30, 60, 90, 120, 150]);
      return mk('다음 중 두 직선이 서로 평행한 것은 어느 것일까요?', fg('g424_two', pick(['par', 'par2', 'par3']), rs[0]), sample(['cv', 'tt', 'xx', 'pp', 'vv'], 3).map((k, i) => fg('g424_two', k, rs[i + 1])),
        '서로 만나지 않는 두 직선을 평행하다고 해요. 평행한 두 직선은 아무리 길게 늘여도 만나지 않아요. 나머지는 이미 만나거나, 길게 늘이면 만나요.'); },
    11: () => { const [a, b] = sample(LINES, 2).sort(), ds = shuffle([0, ...sample([26, 32, 40], 2).map(v => v * pick([1, -1])), pick([28, 36]) * pick([1, -1])]), i = ds.indexOf(0);
      return ord(`직선 ${a}와 직선 ${b}는 서로 평행해요. 직선 ${a} 위의 점과 직선 ${b} 위의 점을 이은 선분 중에서 길이가 가장 짧은 선분은 어느 것일까요?\n${fg('g424_dist', a, b, ds.join('_'))}`, CIRC.map(c => `선분 ${c}`), i,
        `평행선 사이에 그은 선분 중에서 평행선에 수직인 선분의 길이가 가장 짧아요. 직선 ${b}와 직각으로 만나는 선분 ${CIRC[i]}이 가장 짧아요.`); },
    12: () => { const [h1, h2] = sample(range(3, 10), 2), a1 = R(3, 7), b1 = a1 + R(2, 4), a2 = R(3, 7), b2 = a2 + R(2, 4), ans = Math.abs(h1 - h2), big = Math.max(h1, h2), small = Math.min(h1, h2), o = pick([[0, 0], [0, 1], [1, 0], [0, 1]]);
      return mk(`두 도형 ㉠, ㉡의 평행선 사이의 거리의 차는 몇 cm일까요?\n${fg('g424_trap2', a1, b1, h1, o[0], a2, b2, h2, o[1])}`, cm(ans),
        shuffle([Math.abs(a1 - a2), Math.abs(b1 - b2), b1 - a1, b2 - a2, h1 + h2, ans + 1, ans + 2, ans + 3].filter(v => v > 0)).map(cm),
        `평행선 사이의 거리는 평행한 두 변 사이에 수직으로 그은 선분의 길이예요. ㉠은 ${cm(h1)}, ㉡은 ${cm(h2)}이므로 차는 ${big} - ${small} = ${ans} (cm)예요.`); },
    13: quadQ(13), 16: quadQ(16),
    14: () => { const cs = shuffle([0, 1, 2, 3, 4]), f = (k, i) => fg('g424_q', k, cs[i]);
      return mk('다음 도형 중 사다리꼴이 아닌 것은 어느 것일까요?', f(pick(['N1', 'N2', 'N3', 'N4', 'N5', 'N6']), 0), sample([pick(['T1', 'T5']), pick(['T2', 'T3']), pick(['P1', 'P6']), 'P2', 'P3', 'P5'], 3).map((k, i) => f(k, i + 1)),
        '평행한 변이 한 쌍이라도 있는 사각형을 사다리꼴이라고 해요. 마주 보는 변끼리 살펴보았을 때 평행한 변이 한 쌍도 없는 사각형은 사다리꼴이 아니에요.'); },
    15: () => { const w = R(3, 6), s = R(1, 2), [a, b] = sample(range(1, 5), 2), hs = [b, ...sample(range(1, 6).filter(v => v !== a && v !== b), 3)].sort((m, n) => n - m), top = Math.max(a, ...hs), y0 = top + 1, i = hs.indexOf(b), P = (x, h) => `${x}.${y0 - h}`;
      return ord(`점 종이 위의 사각형 ㄱㄴㄷㄹ에서 점 ㄱ만 옮겨서 사다리꼴을 만들려고 해요. 점 ㄱ을 어느 점으로 옮겨야 할까요?\n${fg('g424_dotq', w + 3, top + 3, [P(1, a), P(1, 0), P(1 + w, 0), P(1 + w - s, b)].join('_'), 'ㄱㄴㄷㄹ', 0, hs.map(h => P(1, h)).join('_'), 'l', 'l')}`, CIRC.map(c => `점 ${c}`), i,
        `마주 보는 한 쌍의 변이 서로 평행하면 사다리꼴이에요. 점 ㄱ을 점 ㄹ과 같은 높이에 있는 점 ${CIRC[i]}으로 옮기면 변 ㄱㄹ이 변 ㄴㄷ과 평행해져요.`); },
    17: () => { const cs = shuffle([0, 1, 2, 3, 4]), f = (k, i) => fg('g424_q', k, cs[i]), ok = pick(['T1', 'T2', 'T3', 'T5', 'N1', 'N2', 'N4', 'N5']);
      return mk('다음 중 평행사변형이 아닌 것은 어느 것일까요?', f(ok, 0), sample([pick(['P1', 'P6']), 'P2', 'P3', 'P4', 'P5'], 3).map((k, i) => f(k, i + 1)),
        `마주 보는 두 쌍의 변이 서로 평행한 사각형을 평행사변형이라고 해요. 평행한 변이 ${ok[0] === 'T' ? '한 쌍뿐인' : '한 쌍도 없는'} 사각형은 평행사변형이 아니에요.`); },
    18: () => { const w = R(3, 5), h = R(2, 4), s = R(1, 2), sgn = pick([1, -1]), dx = s * sgn, dir = sgn > 0 ? '오른쪽' : '왼쪽';
      const cur = pick([[-1, -1], [1, -1], [-2, -1], [2, -1]]), ws = sample([[-1, 0], [1, 0], [0, 1], [0, -1]], 3), cdirOf = v => v[0] === dx && v[1] === h ? 'ul' : v[1] > h ? 'u' : 'd';
      const cd = [[0, 0], ...ws].map(v => [dx + v[0], h + v[1]]).sort((m, n) => n[1] - m[1] || m[0] - n[0]), i = cd.findIndex(v => v[0] === dx && v[1] === h), G = [dx + cur[0], h + cur[1]];
      const all = [G, [0, 0], [w, 0], [w + dx, h], ...cd], x0 = 1 - Math.min(...all.map(v => v[0])), top = Math.max(...all.map(v => v[1])), P = v => `${x0 + v[0]}.${top + 1 - v[1]}`;
      return ord(`점 종이 위의 사각형 ㄱㄴㄷㄹ에서 꼭짓점 ㄱ만 옮겨서 평행사변형이 되게 하려고 해요. 점 ㄱ을 어느 점으로 옮겨야 할까요?\n${fg('g424_dotq', x0 + Math.max(...all.map(v => v[0])) + 2, top + 3, [G, [0, 0], [w, 0], [w + dx, h]].map(P).join('_'), 'ㄱㄴㄷㄹ', 0, cd.map(P).join('_'), cd.map(cdirOf).join('_'), cur[0] < 0 ? 'l' : 'r')}`, CIRC.map(c => `점 ${c}`), i,
        `평행사변형은 마주 보는 두 쌍의 변이 서로 평행해요. 점 ㄹ이 점 ㄷ에서 ${dir}으로 ${s}칸, 위로 ${h}칸 간 점이므로, 점 ㄱ도 점 ㄴ에서 ${dir}으로 ${s}칸, 위로 ${h}칸 간 점 ${CIRC[i]}으로 옮겨요.`); },
    19: () => { const w = R(4, 6), u = R(1, w - 2), g = R(1, 2), h = R(2, 4), A = [g + w, h], ws = sample([[-1, 0], [1, 0], [0, -1], [0, 1]], 3), cdirOf = v => v[0] === A[0] && v[1] === A[1] ? 'ur' : v[1] > h ? 'u' : 'd';
      const cd = [[0, 0], ...ws].map(v => [A[0] + v[0], A[1] + v[1]]).sort((m, n) => n[1] - m[1] || m[0] - n[0]), i = cd.findIndex(v => v[0] === A[0] && v[1] === A[1]), top = h + 2, P = v => `${1 + v[0]}.${top + 1 - v[1]}`;
      return ord(`점 종이 위의 사다리꼴 ㄱㄴㄷㄹ에서 꼭짓점 ㄹ만 옮겨서 평행사변형이 되게 하려고 해요. 점 ㄹ을 어느 점으로 옮겨야 할까요?\n${fg('g424_dotq', g + w + 4, top + 3, [[g, h], [0, 0], [w, 0], [g + u, h]].map(P).join('_'), 'ㄱㄴㄷㄹ', 3, cd.map(P).join('_'), cd.map(cdirOf).join('_'), 'u')}`, CIRC.map(c => `점 ${c}`), i,
        `평행사변형은 마주 보는 두 쌍의 변이 서로 평행하고 길이가 같아요. 윗변 ㄱㄹ이 아랫변 ㄴㄷ과 같은 ${w}칸이 되도록 점 ㄹ을 같은 줄에서 오른쪽으로 ${w} - ${u} = ${w - u}(칸) 옮긴 점 ${CIRC[i]}으로 옮겨요.`); },
    21: () => { const v = pick(QUAD), L = v.join(''), x = pick(ANGS.filter(t => t >= 50 && t <= 130)), k = pick(['s1', 's1', 's2', 'op', 'adj']); let a, b;
      do { [a, b] = sample(range(3, 12), 2); } while (Math.max(a, b) > 2.5 * Math.min(a, b));
      const f = (sl, al) => fg('g424_pq', L, x, a, b, sl.join('_'), al.join('_'));
      if (k === 's1' || k === 's2') { const [nm, opp, ans, other] = k === 's1' ? [`${v[3]}${v[2]}`, `${v[0]}${v[1]}`, a, b] : [`${v[0]}${v[3]}`, `${v[1]}${v[2]}`, b, a];
        return mk(`평행사변형 ${L}에서 변 ${nm}의 길이는 몇 cm일까요?\n${f([cm(a), cm(b), k === 's1' ? '□ cm' : '', k === 's2' ? '□ cm' : ''], ['', d(x), '', ''])}`, cm(ans), shuffle([other, a + b, ans + 1, ans * 2, ans + 2]).map(cm), `평행사변형은 마주 보는 두 변의 길이가 같아요. 변 ${nm}은 길이가 ${cm(ans)}인 변 ${opp}과 마주 보므로 ${cm(ans)}예요.`); }
      if (k === 'op') return mk(`평행사변형 ${L}에서 각 ${v[0]}${v[3]}${v[2]}의 크기는 몇 도일까요?\n${f([cm(a), cm(b), '', ''], ['', d(x), '', '□'])}`, d(x), shuffle([180 - x, 90, x + 10, x - 10, 360 - x]).map(d), `평행사변형은 마주 보는 두 각의 크기가 같아요. 각 ${v[0]}${v[3]}${v[2]}은 크기가 ${d(x)}인 각 ${v[0]}${v[1]}${v[2]}과 마주 보므로 ${d(x)}예요.`);
      return mk(`평행사변형 ${L}에서 각 ${v[1]}${v[2]}${v[3]}의 크기는 몇 도일까요?\n${f([cm(a), cm(b), '', ''], ['', d(x), '□', ''])}`, d(180 - x), shuffle([x, 90, 190 - x, 170 - x, 360 - x]).map(d), `평행사변형에서 이웃하는 두 각의 크기의 합은 180°예요. 180° - ${d(x)} = ${d(180 - x)}`); },
    22: () => { const v = pick(QUAD), L = v.join(''), a = R(3, 15), x = pick(ANGS.filter(t => t >= 50 && t <= 130)), rot = pick(['d', 'e']), S = [`${v[1]}${v[2]}`, `${v[3]}${v[2]}`, `${v[0]}${v[3]}`];
      if (Math.random() < 0.65) { const si = R(0, 2), s = S[si], sl = [cm(a), '', '', '']; sl[si + 1] = '□ cm';
        return mk(`마름모 ${L}에서 변 ${s}의 길이는 몇 cm일까요?\n${fg('g424_pq', L, x, 1, 1, sl.join('_'), '', rot)}`, cm(a), shuffle([a + 1, a - 1, a * 2, a * 4, a + 2]).map(cm), `마름모는 네 변의 길이가 모두 같아요. 변 ${v[0]}${v[1]}의 길이가 ${cm(a)}이므로 변 ${s}의 길이도 ${cm(a)}예요.`); }
      return mk(`마름모 ${L}의 네 변의 길이의 합은 몇 cm일까요?\n${fg('g424_pq', L, x, 1, 1, [cm(a), '', '', ''].join('_'), '', rot)}`, cm(a * 4), shuffle([a, a * 2, a * 3, a * 4 + 4, a * 4 - 4, a + 4]).map(cm), `마름모는 네 변의 길이가 모두 같아요. 한 변의 길이가 ${cm(a)}이므로 ${a} × 4 = ${a * 4} (cm)`); },
    24: () => { const b = R(1, 3), a = pick(range(2, 5).filter(v => v !== b)), up = Math.random() < 0.3 ? 1 : 0, vd = up ? '위' : '아래';
      const cd = [[0, 2 * b], ...sample([[-1, 2 * b], [1, 2 * b], [-2, 2 * b], [2, 2 * b], [0, 2 * b + 2], ...(b >= 2 ? [[0, 2 * b - 1]] : [])], 3)].sort((m, n) => m[1] - n[1] || m[0] - n[0]), i = cd.findIndex(v => !v[0] && v[1] === 2 * b);
      return ord(`모눈종이에 마름모의 두 변을 그렸어요. 두 변의 끝점과 이어서 마름모를 완성하려면 어느 점과 이어야 할까요?\n${fg('g424_rhomg', a, b, up, cd.map(v => `${v[0] + 5}.${v[1]}`).join('_'))}`, CIRC.map(c => `점 ${c}`), i,
        `마름모는 네 변의 길이가 모두 같아요. 그린 두 변은 가로로 ${a}칸, 세로로 ${b}칸씩 간 선분이므로 나머지 두 변도 그렇게 그려요. 두 변이 만나는 꼭짓점에서 똑바로 ${vd}로 ${2 * b}칸 간 점 ${CIRC[i]}과 이어야 해요.`); },
    25: () => { const v = pick(QUAD), L = v.join(''), x = pick(ANGS.filter(t => t >= 50 && t <= 130)), rot = pick(['d', 'e']), f = al => fg('g424_pq', L, x, 1, 1, '', al.join('_'), rot);
      if (Math.random() < 0.6) return mk(`마름모 ${L}에서 각 ${v[0]}${v[3]}${v[2]}의 크기는 몇 도일까요?\n${f(['', d(x), '', '□'])}`, d(x), shuffle([180 - x, 90, x + 10, x - 10, 360 - x]).map(d), `마름모는 마주 보는 두 각의 크기가 같아요. 각 ${v[0]}${v[3]}${v[2]}은 크기가 ${d(x)}인 각 ${v[0]}${v[1]}${v[2]}과 마주 보므로 ${d(x)}예요.`);
      return mk(`마름모 ${L}에서 각 ${v[1]}${v[2]}${v[3]}의 크기는 몇 도일까요?\n${f(['', d(x), '□', ''])}`, d(180 - x), shuffle([x, 90, 190 - x, 170 - x, 360 - x]).map(d), `마름모에서 이웃하는 두 각의 크기의 합은 180°예요. 180° - ${d(x)} = ${d(180 - x)}`); },
    27: () => { const L = shuffle(CIRC), K = [pick(['S2', 'S3', 'S4']), pick(['D1', 'D2', 'D3', 'D4']), pick(['R1', 'R2', 'R3', 'R4', 'R5']), pick(['H1', 'H2', 'H3', 'H4'])], set = idx => idx.map(i => L[i]).sort().join(', ');
      return mk(`모눈종이에 그린 사각형 중에서 정사각형을 모두 고른 것은 어느 것일까요?\n${fg('g424_sqs', CIRC.map(c => K[L.indexOf(c)]).join('_'))}`, set([0, 1]), shuffle([set([0]), set([1]), set([0, 1, 3]), set([0, 1, 2]), set([0, 1, 2, 3]), set([0, 3])]),
        `정사각형은 네 변의 길이가 모두 같고, 네 각이 모두 직각이에요. 놓인 방향과는 관계없으므로 정사각형은 ${set([0, 1])}이에요. ${L[2]}은 이웃한 두 변의 길이가 다르고, ${L[3]}은 네 각이 직각이 아니에요.`); },
    28: () => { const v = pick(QUAD), L = v.join(''), a = R(3, 15), pr = (l, g) => `${cm(l)}, ${d(g)}`;
      return mk(`정사각형 ${L}에서 변 ${v[1]}${v[2]}의 길이와 각 ${v[1]}${v[2]}${v[3]}의 크기를 바르게 짝 지은 것은 어느 것일까요?\n${fg('g424_pq', L, 90, 1, 1, [cm(a), '', '', ''].join('_'), '')}`, pr(a, 90),
        shuffle([pr(a, 45), pr(a * 2, 90), pr(a + 1, 90), pr(a, 60), pr(a, 180), pr(a * 2, 45)]), `정사각형은 네 변의 길이가 모두 같고, 네 각이 모두 직각이에요. 변 ${v[0]}${v[1]}의 길이가 ${cm(a)}이므로 변의 길이는 ${cm(a)}, 각의 크기는 90°예요.`); },
    29: () => { const v = pick(QUAD), L = v.join(''), pr = (x, y, g) => `㉠ ${x}, ㉡ ${y}, ㉢ ${d(g)}`; let s, l;
      do { [s, l] = sample(range(3, 20), 2).sort((x, y) => x - y); } while (l > 2.6 * s);
      return mk(`직사각형 ${L}을 보고 ㉠, ㉡, ㉢에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?\n${fg('g424_pq', L, 90, s, l, [cm(s), '㉡ cm', '㉠ cm', cm(l)].join('_'), ['', '', '㉢', ''].join('_'))}`, pr(s, l, 90),
        shuffle([pr(s, l, 45), pr(l, s, 45), pr(l, s, 90), pr(s, l, 180), pr(l, s, 180)]), `직사각형은 마주 보는 두 변의 길이가 같고, 네 각이 모두 직각이에요. 그래서 ㉠ = ${s}, ㉡ = ${l}이고, ㉢은 90°예요.`); }
  });
  const META = { 1: ['수직 알아보기', 91], 2: ['수직 알아보기', 95], 3: ['수선 알아보기', 92], 4: ['수선 알아보기', 79], 5: ['수선 긋기', 85], 6: ['수선 긋기', 83], 7: ['평행과 평행선 알아보기', 89], 8: ['평행선 긋기(1)', 92], 9: ['평행선 긋기(1)', 94], 10: ['평행선 사이의 거리 알아보기', 81],
    11: ['평행선 사이의 거리 알아보기', 93], 12: ['평행선 사이의 거리 구하기', 86], 13: ['사다리꼴 알아보기', 89], 14: ['사다리꼴 알아보기', 92], 15: ['사다리꼴 그리기/만들기', 77], 16: ['평행사변형 알아보기', 93], 17: ['평행사변형 알아보기', 89], 18: ['평행사변형 그리기', 66], 19: ['평행사변형 그리기', 70], 20: ['평행사변형의 성질 알아보기', 80],
    21: ['평행사변형의 성질 알아보기', 95], 22: ['마름모 알아보기', 95], 23: ['마름모 알아보기', 82], 24: ['마름모 그리기', 94], 25: ['마름모의 성질 알아보기', 94], 26: ['마름모의 성질 알아보기', 80], 27: ['직사각형, 정사각형 알아보기', 87], 28: ['직사각형, 정사각형의 성질 알아보기', 97], 29: ['직사각형, 정사각형의 성질 알아보기', 90], 30: ['여러 가지 사각형의 관계', 78] };
  return C.unit({ unit: '사각형', key: '4-2-3', max: 360, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_2_4;
