// 스쿨 go 문제 생성기 — 초3 1학기 2단원 「평면도형」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-1] 02. 평면도형」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 거의 모두 그림 문제라서, 그림을 점 이름(ㄱ, ㄴ, ㄷ …)·모눈 칸 수·말로 풀어 썼어요.
// 점 이름(ㄱ=기역, ㄴ=니은 …)은 읽으면 모두 받침이 있어서 뒤에 「은/이/을/과」를 그대로 붙였어요.
const GEN_3_1_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const P = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'];
  const pts = n => sample(P, n);
  const seg = (x, y) => `점 ${x}과 점 ${y}을 곧게 이은 선`;
  const ray = (x, y) => `점 ${x}에서 시작하여 점 ${y}을 지나 한쪽으로 끝없이 늘인 곧은 선`;
  const line = (x, y) => `점 ${x}과 점 ${y}을 지나 양쪽으로 끝없이 늘인 곧은 선`;
  const curve = (x, y) => `점 ${x}과 점 ${y}을 이은 굽은 선`;
  const clock = h => String.fromCodePoint(0x1F550 + h - 1);
  const GO = { '위': '위로', '아래': '아래로', '오른쪽': '오른쪽으로', '왼쪽': '왼쪽으로' };
  // 모눈 위의 위치 말하기: 점 o에서 오른쪽으로 x칸, 위로 y칸
  const pos = (o, x, y, tail = '곳') => `점 ${o}에서 ${[x > 0 ? `오른쪽으로 ${x}칸` : x < 0 ? `왼쪽으로 ${0 - x}칸` : '', y > 0 ? `위로 ${y}칸` : ''].filter(Boolean).join(', ')} 간 ${tail}`;
  const dot = (a, b, c) => (b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1]);
  const isRight = (a, b, c) => dot(a, b, c) === 0 || dot(b, a, c) === 0 || dot(c, a, b) === 0;

  // 16·17: 직각 그리기. 한 방향으로 그은 선과 직각이 되는 점 찾기
  const drawRight = horizontal => () => {
    const d = pick(horizontal ? ['오른쪽', '왼쪽'] : ['위', '아래']), ans = pick(horizontal ? ['위', '아래'] : ['오른쪽', '왼쪽']), k = R(2, 5);
    const sides = horizontal ? ['오른쪽', '왼쪽'] : ['위', '아래'];
    const diag = (s, m) => `점 ㄱ에서 ${GO[s]} ${m}칸, ${GO[ans]} ${k}칸 간 점`;
    const wrongs = shuffle([diag(sides[0], R(1, 2)), diag(sides[0], R(3, 4)), diag(sides[1], R(1, 2)), diag(sides[1], R(3, 4))]);
    return mk(`모눈종이 위의 점 ㄱ에서 ${GO[d]} 곧은 선을 그었어요.\n이 선과 직각을 이루는 선을 그리려면 점 ㄱ과 어느 점을 이어야 할까요?`, `점 ㄱ에서 ${GO[ans]} ${k}칸 간 점`, wrongs,
      `삼각자의 직각 부분을 점 ㄱ에 대어 보면, ${GO[d]} 그은 선과 직각을 이루는 선은 점 ㄱ에서 똑바로 ${GO[ans]} 가는 선이에요.`);
  };

  const T = {
    1: () => { const ok = pick(['자를 대고 그은 선', '팽팽하게 당긴 줄', '반듯하게 접은 색종이의 접힌 금', '책상의 가장자리', '칠판의 가장자리', '공책에 그어진 줄']);
      const w = sample(['하늘에 뜬 무지개', '동전의 둘레', '구불구불한 산길', '출렁이는 파도', '달팽이 껍데기의 무늬', '느슨하게 늘어진 줄넘기 줄', '훌라후프의 둘레', '바람에 휘어진 풀잎'], 3);
      return mk('다음 중 곧은 선을 찾을 수 있는 것은 어느 것일까요?', ok, w, `곧은 선은 자를 대고 선을 그었을 때의 모양과 같아요. ${J(ok, '은', '는')} 반듯한 곧은 선이에요.`); },
    2: () => { const ST = ['─', '│', '╱', '╲'], CV = ['～', '∩', '∪', '∽', '⊂', '⊃'];
      if (Math.random() < 0.6) { const ok = pick(ST); return mk('다음 중 곧은 선은 어느 것일까요?', ok, sample(CV, 3), `곧은 선은 자를 대고 선을 그었을 때의 모양과 같아요. ${ok} 만 휘지 않은 곧은 선이에요.`); }
      const ok = pick(CV); return mk('다음 중 굽은 선은 어느 것일까요?', ok, sample(ST, 3), `굽은 선은 휘어진 선이에요. ${ok} 만 굽은 선이고, 나머지는 자를 대고 그은 것 같은 곧은 선이에요.`); },
    3: () => { const [[s1, n1], [s2, n2]] = sample([['삼각형', 3], ['사각형', 4], ['오각형', 5], ['육각형', 6]], 2), a = R(1, 3), b = R(1, 3), ans = n1 * a + n2 * b;
      return mk(`원 1개, ${s1} ${a}개, ${s2} ${b}개를 서로 겹치지 않게 그렸어요. 그린 도형에서 선분은 모두 몇 개일까요?`, `${ans}개`,
        [ans + 1, n2 * a + n1 * b, ans - 1, a + b, ans + 2, ans - 2].filter(v => v > 0).map(v => `${v}개`),
        `원은 굽은 선이라 선분이 없어요. ${s1} 한 개에는 선분이 ${n1}개, ${s2} 한 개에는 ${n2}개 있으므로 ${n1 * a}개와 ${n2 * b}개를 더해 모두 ${ans}개예요.`); },
    4: () => { const [x, y] = pts(2), k = pick(['반직선', '반직선', '선분', '직선']);
      const D = { '선분': seg(x, y), '반직선': ray(x, y), '직선': line(x, y) };
      const E = { '선분': '두 점을 곧게 이은 선을 선분이라고 해요.', '반직선': '한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 반직선이라고 해요.', '직선': '선분을 양쪽으로 끝없이 늘인 곧은 선을 직선이라고 해요.' };
      return mk(`다음 중 ${k}은 어느 것일까요?`, D[k], [seg(x, y), ray(x, y), line(x, y), curve(x, y)], E[k]); },
    5: () => { const [x, y] = pts(2), k = pick(['선분', '선분', '직선', '반직선']);
      const D = { '선분': seg(x, y), '반직선': ray(x, y), '직선': line(x, y) };
      const E = { '선분': `두 점을 곧게 이은 선을 선분이라고 해요. 점 ${x}과 점 ${y}을 이었으므로 선분 ${x}${y}이에요.`, '반직선': `한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 반직선이라고 해요. 점 ${x}에서 시작하여 점 ${y}을 지나므로 반직선 ${x}${y}이에요.`, '직선': `선분을 양쪽으로 끝없이 늘인 곧은 선을 직선이라고 해요. 점 ${x}과 점 ${y}을 지나므로 직선 ${x}${y}이에요.` };
      const all = [`선분 ${x}${y}`, `직선 ${x}${y}`, `반직선 ${x}${y}`, `반직선 ${y}${x}`];
      return mk(`「${D[k]}」의 이름으로 알맞은 것은 어느 것일까요?`, `${k} ${x}${y}`, all, E[k]); },
    6: () => { const [x, y, z, w] = pts(4), ok = Math.random() < 0.5 ? seg(x, y) : seg(y, x);
      return mk(`선분 ${x}${y}은 어느 것일까요?`, ok, shuffle([seg(x, z), seg(z, y), seg(z, w), ray(x, y), line(x, y)]), `선분 ${x}${y}은 점 ${x}과 점 ${y}을 곧게 이은 선이에요.`); },
    7: () => { const [x, y, z, w] = pts(4), nm = pick(NAMES);
      return mk(`${J(nm, '은', '는')} 반직선 ${x}${y}을 그어 보려고 해요. 어느 점에서 시작해야 할까요?`, `점 ${x}`, [`점 ${y}`, `점 ${z}`, `점 ${w}`], `반직선 ${x}${y}은 점 ${x}에서 시작하여 점 ${y}을 지나는 곧은 선이므로 점 ${x}에서 시작해야 해요.`); },
    8: () => { const ok = pick(['동화책', '공책', '삼각자', '창문', '액자', '편지 봉투', '달력', '스케치북', '휴지 상자']);
      const w = sample(['축구공', '동전', '단추', '둥근 접시', '훌라후프', '풍선', '구슬', '탬버린', '둥근 벽시계'], 3);
      return mk('다음 중 각이 있는 물건은 어느 것일까요?', ok, w, `한 점에서 그은 두 반직선으로 이루어진 도형을 각이라고 해요. ${J(ok, '은', '는')} 곧은 선 두 개가 만나는 곳이 있어서 각을 찾을 수 있어요.`); },
    9: () => { const ok = pick(['뾰족한 지붕의 꼭대기', '삼각 깃발의 뾰족한 끝', '네모난 창문의 모서리', '네모난 문의 모서리', '별 장식의 뾰족한 끝', '네모난 울타리 판자의 모서리']);
      const w = sample(['구름의 둥근 테두리', '둥근 산등성이', '둥근 해의 테두리', '동그란 나무의 잎 부분', '굽이굽이 흐르는 강줄기', '둥근 연못의 가장자리', '구불구불한 오솔길'], 3);
      return mk('풍경 그림에서 각을 찾으려고 해요. 다음 중 각을 찾을 수 있는 곳은 어느 것일까요?', ok, w, `각은 한 점에서 그은 두 반직선으로 이루어진 도형이에요. 굽은 선으로 된 곳에는 각이 없고, ${ok}에서 각을 찾을 수 있어요.`); },
    10: () => { const [v, a, b] = pts(3), ok = Math.random() < 0.5 ? `각 ${a}${v}${b}` : `각 ${b}${v}${a}`;
      return mk(`점 ${v}에서 시작하는 반직선 ${v}${a}과 반직선 ${v}${b}이 각을 이루고 있어요. 이 각을 바르게 읽은 것은 어느 것일까요?`, ok, shuffle([`각 ${v}${a}${b}`, `각 ${a}${b}${v}`, `각 ${b}${a}${v}`, `각 ${v}${b}${a}`]),
        `각의 꼭짓점 ${v}이 가운데에 오도록 읽어요. 각 ${a}${v}${b} 또는 각 ${b}${v}${a}이라고 읽어요.`); },
    11: () => { const [v, a, b] = pts(3), draw = (o, p, q) => `점 ${o}에서 시작하는 반직선 ${o}${p}과 반직선 ${o}${q}을 그어요`;
      return mk(`세 점 ${[v, a, b].sort().join(', ')}을 이용하여 각 ${a}${v}${b}을 그리려고 해요. 바르게 그린 것은 어느 것일까요?`, draw(v, a, b),
        shuffle([draw(a, v, b), draw(b, a, v), `점 ${v}에서 점 ${a}과 점 ${b}까지 굽은 선을 하나씩 그어요`, `점 ${a}과 점 ${b}을 잇는 선분 하나만 그어요`]),
        `각 ${a}${v}${b}은 점 ${v}이 가운데에 오므로 점 ${v}이 꼭짓점이 되도록 반직선 두 개를 그어요.`); },
    12: () => { const [v, a, b, c] = pts(4), nm = pick(NAMES);
      return mk(`${J(nm, '은', '는')} 점 ${v}을 꼭짓점으로 하는 각을 그렸어요. ${J(nm, '이', '가')} 그린 각은 어느 것일까요?`, `각 ${a}${v}${b}`, shuffle([`각 ${v}${a}${b}`, `각 ${a}${b}${v}`, `각 ${v}${c}${a}`, `각 ${b}${c}${a}`]),
        `각을 읽을 때에는 꼭짓점이 가운데에 오도록 읽어요. 점 ${v}이 가운데에 있는 각 ${a}${v}${b}이 점 ${v}을 꼭짓점으로 하는 각이에요.`); },
    13: () => { const n = R(3, 8), nm = { 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형' }[n], what = nm && Math.random() < 0.6 ? nm : `곧은 선 ${n}개로 둘러싸인 도형`;
      return mk(`${what}에는 각이 모두 몇 개 있을까요?`, `${n}개`, near(n, 1, 12).map(v => `${v}개`), `두 변이 만나는 꼭짓점마다 각이 하나씩 있어요. 변이 ${n}개인 도형에는 꼭짓점이 ${n}개이므로 각도 ${n}개예요.`); },
    14: () => { const q = pick(['삼각자에서 가장 반듯하게 꺾인 모서리 부분과 같은 각', '수학책의 모서리에 있는 각', '네모난 창문의 모서리에 있는 각', '종이를 반듯하게 두 번 접었을 때 생기는 각', '공책의 모서리에 삼각자를 대었을 때 꼭 맞는 각']);
      return mk(`${J(q, '을', '를')} 무엇이라고 할까요?`, '직각', sample(['꼭짓점', '변', '빗변', '밑변', '선분', '반직선', '직선'], 3), '삼각자의 반듯한 모서리나 수학책·창문의 모서리에 있는 각을 직각이라고 해요.'); },
    15: () => { const ok = pick(['원', '세 각이 모두 직각보다 작은 삼각형', '두 각은 직각보다 작고 두 각은 직각보다 큰 사각형', '한 각이 직각보다 크고 두 각이 직각보다 작은 삼각형']);
      const w = sample(['직사각형', '정사각형', '직각삼각형', '네 각이 모두 직각인 사각형', '한 각이 직각인 삼각형'], 3);
      return mk('다음 중 직각이 없는 도형은 어느 것일까요?', ok, w, `삼각자의 직각 부분을 대어 보면 알 수 있어요. ${ok}에는 직각이 없고, 나머지 도형에는 직각이 있어요.`); },
    16: drawRight(true),
    17: drawRight(false),
    18: () => { const four = Math.random() < 0.7, Z = ['원', '세 각이 모두 직각보다 작은 삼각형'];
      if (four) { const ok = pick(['직사각형', '정사각형']); return mk('직각이 4개인 도형은 어느 것일까요?', ok, shuffle(['직각삼각형', ...Z, '직각이 2개뿐인 사각형']), `${J(ok, '은', '는')} 네 각이 모두 직각이므로 직각이 4개예요. 직각삼각형에는 직각이 1개 있어요.`); }
      return mk('직각이 1개인 도형은 어느 것일까요?', '직각삼각형', shuffle(['직사각형', '정사각형', ...Z]), '직각삼각형은 한 각이 직각인 삼각형이므로 직각이 1개예요. 직사각형과 정사각형에는 직각이 4개 있어요.'); },
    19: () => { const a = R(1, 4), b = R(1, 5), s = pick(['직사각형', '정사각형']), ans = 4 * a + b;
      return mk(`${s} ${a}개와 직각삼각형 ${b}개가 있어요. 이 도형들에 있는 직각은 모두 몇 개일까요?`, `${ans}개`, [4 * (a + b), a + b, 4 * a, ans + 1, ans - 1, 4 * a + 3 * b, ans + 2].map(v => `${v}개`),
        `${s} 한 개에는 직각이 4개, 직각삼각형 한 개에는 직각이 1개 있어요. ${4 * a}개와 ${b}개를 더하면 모두 ${ans}개예요.`); },
    20: () => { const h = pick([3, 9]), place = pick(['교실', '거실', '도서관', '문구점', '기차역']), f = v => `${clock(v)} 긴바늘이 12, 짧은바늘이 ${v}`;
      return mk(`${place}에 시계가 여러 개 걸려 있어요. 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각인 시계는 어느 것일까요?`, f(h), sample([1, 2, 4, 5, 6, 7, 8, 10, 11], 3).map(f),
        `긴바늘이 12, 짧은바늘이 ${J(h, '을', '를')} 가리키면 두 바늘이 삼각자의 직각 부분과 꼭 맞아요. ${h}시에 두 바늘이 직각을 이루어요.`); },
    21: () => { const h = pick([3, 9]), nm = pick(NAMES);
      return mk(`${J(nm, '이', '가')} 시계를 보았더니 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각이었어요. ${J(nm, '이', '가')} 시계를 본 시각은 어느 것일까요?`, `${h}시`, sample([1, 2, 4, 5, 6, 7, 8, 10, 11, 12], 3).map(v => `${v}시`),
        `시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각인 시각은 ${h}시예요.`); },
    22: () => { const [a, b, c] = pts(3).sort(), v = pick([[b, a, c], [a, b, c], [a, c, b]]), ang = `각 ${v[0]}${v[1]}${v[2]}`;
      const q = pick([`삼각형 ${a}${b}${c}에서 ${ang}이 직각이에요. 이 삼각형의 이름은 무엇일까요?`, `삼각형 ${a}${b}${c}의 세 각 중에서 ${ang}만 삼각자의 직각 부분과 꼭 맞아요. 이 삼각형의 이름은 무엇일까요?`]);
      return mk(q, '직각삼각형', sample(['예각삼각형', '둔각삼각형', '이등변삼각형', '정삼각형', '직사각형', '정사각형'], 3), '한 각이 직각인 삼각형을 직각삼각형이라고 해요.'); },
    23: () => { const a = R(2, 6), b = R(2, 5), atO = Math.random() < 0.5, d = (x, y) => pos('ㄱ', x, y, '점'), tri = (p, q) => `${d(...p)}, ${d(...q)}`;
      const cand = []; for (const w of range(2, 6)) for (const c of range(1, 7)) for (const h of range(1, 5)) if (c !== w && !isRight([0, 0], [w, 0], [c, h])) cand.push(tri([w, 0], [c, h]));
      return mk('모눈종이 위의 점 ㄱ과 다른 두 점을 곧게 이어 삼각형을 그렸어요. 다음 중 직각삼각형이 되는 두 점은 어느 것일까요?', atO ? tri([a, 0], [0, b]) : tri([a, 0], [a, b]), sample(cand, 4),
        atO ? '점 ㄱ에서 오른쪽으로 가는 변과 위로 가는 변은 직각으로 만나요. 한 각이 직각이므로 직각삼각형이에요.' : `점 ㄱ에서 오른쪽으로 ${a}칸 간 점에서 똑바로 위로 올라간 변은 가로로 놓인 변과 직각으로 만나요. 한 각이 직각이므로 직각삼각형이에요.`); },
    24: () => { const w = R(3, 8), h = R(2, 6), x = pick([0, w]);
      const bad = range(1, w + 2).filter(v => v !== w && v * (w - v) !== h * h);
      return mk(`모눈종이에 삼각형 ㄱㄴㄷ이 있어요. 점 ㄷ은 점 ㄴ에서 오른쪽으로 ${w}칸 간 곳에 있어요.\n변 ㄴㄷ은 그대로 두고 꼭짓점 ㄱ만 옮겨 직각삼각형을 만들려고 해요. 꼭짓점 ㄱ을 어디로 옮겨야 할까요?`, pos('ㄴ', x, h), sample(bad, 3).map(v => pos('ㄴ', v, h)),
        x ? `점 ㄴ에서 오른쪽으로 ${w}칸 간 곳이 점 ㄷ이므로, 그곳은 점 ㄷ의 바로 위예요. 변 ㄱㄷ과 변 ㄴㄷ이 직각으로 만나 직각삼각형이 돼요.` : '점 ㄴ의 바로 위로 옮기면 변 ㄱㄴ과 변 ㄴㄷ이 직각으로 만나요. 한 각이 직각이므로 직각삼각형이 돼요.'); },
    25: () => { const nm = pick(NAMES), s = pick(['네 (가)이 모두 (나) 사각형을 (다)이라고 합니다.', '(다)은 네 (가)이 모두 (나) 사각형입니다.']);
      return mk(`${J(nm, '이', '가')} 공책에 쓴 글이에요.\n「${s}」\n(가), (나), (다)에 알맞은 말을 차례로 쓴 것은 어느 것일까요?`, '각, 직각인, 직사각형',
        shuffle(['각, 다른, 직각삼각형', '각, 직각인, 직각삼각형', '변, 다른, 직사각형', '변, 같은, 직각삼각형', '변, 직각인, 직사각형']), '네 각이 모두 직각인 사각형을 직사각형이라고 해요.'); },
    26: () => { const [a, b] = sample(range(2, 9), 2), [s1, s2] = sample(range(2, 9), 2), [a2, b2] = sample(range(2, 9), 2), r = R(2, 9);
      const rect = (x, y) => ({ t: `네 각이 모두 직각이고, 가로 ${x} cm, 세로 ${y} cm인 사각형`, ok: true }), sq = x => ({ t: `네 각이 모두 직각이고, 네 변이 모두 ${x} cm인 사각형`, ok: true, sq: true });
      const non = [{ t: `네 변이 모두 ${r} cm이지만 직각이 없는 사각형`, rh: true }, { t: '마주 보는 두 변의 길이가 같지만 직각이 없는 사각형' }, { t: '직각이 2개뿐인 사각형' }];
      const three = Math.random() < 0.6, good = three ? [rect(a, b), sq(s1), Math.random() < 0.5 ? rect(a2, b2) : sq(s2)] : [rect(a, b), sq(s1)];
      const L = '가나다라마', all = shuffle([...good, ...(three ? sample(non, 2) : non)]).map((o, i) => ({ ...o, l: L[i] })), lab = f => all.filter(f).map(o => o.l).join(', ');
      const ans = lab(o => o.ok), firstNon = all.find(o => !o.ok).l, lastNon = all.filter(o => !o.ok).pop().l, oneRect = all.find(o => o.ok && !o.sq).l;
      const wrongs = [lab(o => o.ok && !o.sq), lab(o => o.ok || o.l === firstNon), lab(o => o.sq), lab(o => o.ok || o.l === lastNon), lab(o => (o.ok && o.l !== oneRect) || o.l === firstNon), lab(o => !o.ok)];
      return mk(`${all.map(o => `${o.l}: ${o.t}`).join('\n')}\n위의 도형 중에서 직사각형을 모두 고른 것은 어느 것일까요?`, ans, wrongs, `네 각이 모두 직각인 사각형을 모두 찾으면 ${Y(ans)}. 네 변의 길이가 모두 같아도 네 각이 모두 직각이면 직사각형이에요.`); },
    27: () => { const [a, b] = sample(range(2, 8), 2);
      return mk(`모눈종이에 점 ㄱ에서 오른쪽으로 ${a}칸 간 점 ㄴ과, 점 ㄱ에서 위로 ${b}칸 간 점 ㄷ이 있어요.\n선분 ㄱㄴ과 선분 ㄱㄷ을 두 변으로 하는 직사각형을 그리려면 나머지 한 꼭짓점을 어디에 찍어야 할까요?`, pos('ㄱ', a, b),
        [[b, a], [a - 1, b], [a, b + 1], [a + 1, b], [a, b - 1]].map(v => pos('ㄱ', ...v)),
        `네 각이 모두 직각인 사각형이 되려면 점 ㄴ의 바로 위이면서 점 ㄷ의 바로 오른쪽인 곳에 찍어야 해요. 그곳은 ${pos('ㄱ', a, b)}이에요.`); },
    28: () => { const [s1, s2, s3, s4] = sample(range(2, 12), 4), [a, b] = sample(range(2, 12), 2), k = R(0, 2);
      const ok = [`가로 ${a} cm, 세로 ${b} cm인 직사각형`, `네 각이 모두 직각이고 이웃한 두 변이 ${a} cm, ${b} cm인 사각형`, `네 변이 모두 ${s4} cm이지만 직각이 없는 사각형`][k];
      return mk('다음 중 정사각형이 아닌 것은 어느 것일까요?', ok, [`네 각이 모두 직각이고 네 변이 모두 ${s1} cm인 사각형`, `가로 ${s2} cm, 세로 ${s2} cm인 직사각형`, `한 변이 ${s3} cm인 정사각형 모양의 색종이`],
        k < 2 ? `${ok.replace(/인 (직사각형|사각형)$/, '인 도형')}은 네 각이 모두 직각이지만 네 변의 길이가 모두 같지는 않아서 정사각형이 아닌 직사각형이에요.` : '정사각형은 네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형이에요. 직각이 없으면 네 변의 길이가 같아도 정사각형이 아니에요.'); },
    29: () => { const s = R(2, 8), up = v => `점 ㄱ에서 위로 ${v}칸 간 곳`;
      return mk(`모눈종이에 사각형 ㄱㄴㄷㄹ이 있어요. 점 ㄴ은 점 ㄱ에서 오른쪽으로 ${s}칸 간 곳에, 점 ㄷ은 점 ㄴ에서 위로 ${s}칸 간 곳에 있어요.\n점 ㄹ만 옮겨 정사각형이 되도록 하려면 점 ㄹ을 어디로 옮겨야 할까요?`, up(s),
        shuffle([up(s + 1), up(s - 1), up(s + 2), pos('ㄱ', 1, s), pos('ㄱ', -1, s)]), `네 각이 모두 직각이고 네 변의 길이가 모두 ${s}칸으로 같은 사각형이 되려면 점 ㄹ을 ${up(s)}으로 옮겨야 해요.`); },
    30: () => { const TR = ['정사각형은 직사각형이라고 할 수 있어요.', '직각삼각형은 한 각만 직각이에요.', '정사각형은 네 변의 길이가 모두 같아요.', '직사각형은 마주 보는 두 변의 길이가 같아요.', '직사각형은 네 각이 모두 직각이에요.', '정사각형은 네 각이 모두 직각이에요.'];
      const FA = [['모든 직사각형은 정사각형이에요.', '직사각형은 네 변의 길이가 항상 같지는 않으므로 모든 직사각형이 정사각형이라고 할 수 없어요.'], ['직각삼각형은 두 각이 직각이에요.', '직각삼각형은 한 각만 직각인 삼각형이에요.'],
        ['직사각형은 네 변의 길이가 항상 모두 같아요.', '직사각형은 마주 보는 두 변의 길이가 같아요. 네 변의 길이가 모두 같은 직사각형은 정사각형이에요.'], ['정사각형에는 직각이 2개뿐이에요.', '정사각형은 네 각이 모두 직각이에요.'], ['직사각형에는 직각이 3개뿐이에요.', '직사각형은 네 각이 모두 직각이에요.']];
      const [f, e] = pick(FA);
      return mk('설명이 잘못된 것은 어느 것일까요?', f, sample(TR, 3), e); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 선·각·도형·모눈종이 그림을 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g31_ 로 시작해요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, txt, OL, f1, reg } = FIG.h;
  const RED = '#e5484d', CIRC = ['㉠', '㉡', '㉢', '㉣', '㉤'], NUM = ['①', '②', '③', '④', '⑤'];
  const sg = (a, b, sw = 2.4, col = OL) => `<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const pt = (p, r = 3.4, fill = OL) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}"/>`;
  const pa = (d, col = OL, sw = 2.4, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const un = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const lab = (p, s, size = 15, fill = OL) => txt(p[0], p[1] + size * 0.36, s, size, fill);
  const tag = (p, s) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="8.5" fill="#fff" opacity="0.85"/>${lab(p, s, 13, '#c0262b')}`;
  const ctr = ps => [ps.reduce((s, q) => s + q[0], 0) / ps.length, ps.reduce((s, q) => s + q[1], 0) / ps.length];
  const rmark = (r, a, b, m = 9, col = RED) => { const u = un(r, a), w = un(r, b); return pa(`M${f1(r[0] + u[0] * m)} ${f1(r[1] + u[1] * m)} L${f1(r[0] + (u[0] + w[0]) * m)} ${f1(r[1] + (u[1] + w[1]) * m)} L${f1(r[0] + w[0] * m)} ${f1(r[1] + w[1] * m)}`, col, 1.8); };
  // 모눈종이: 가로 cols칸, 세로 rows칸, 한 칸 s. gp(s)(x, y) 는 모눈 점의 자리
  const grid = (cols, rows, s, body) => { const m = 10; let d = '';
    for (let i = 0; i <= cols; i++) d += `M${m + i * s} ${m} V${m + rows * s} `; for (let j = 0; j <= rows; j++) d += `M${m} ${m + j * s} H${m + cols * s} `;
    return svg(cols * s + 2 * m, rows * s + 2 * m, `<rect x="${m}" y="${m}" width="${cols * s}" height="${rows * s}" fill="#f4fbff"/><path d="${d}" stroke="#8fc6ea" stroke-width="1" fill="none"/>${body}`, 'big'); };
  const gp = s => (x, y) => [10 + x * s, 10 + y * s];

  // 곧은 선·굽은 선 한 개
  const LN = { st1: 'M12 50 L88 50', st2: 'M50 12 L50 88', st3: 'M14 82 L86 18', st4: 'M14 18 L86 82', st5: 'M12 66 L88 34',
    cv1: 'M10 62 C24 6 40 6 50 50 S76 94 90 38', cv2: 'M12 74 Q50 2 88 74', cv3: 'M16 18 Q14 86 86 80', cv4: 'M82 16 C14 18 22 48 50 50 S82 84 18 86', cv5: 'M8 50 q10.5 -24 21 0 t21 0 t21 0 t21 0', cv6: 'M14 30 C40 96 62 4 88 70' };
  FIG.add('g31_ln', k => svg(100, 100, pa(LN[k] || LN.st1, OL, 2.8)));
  // 원과 다각형 (선분 세기). kind: star(삼각형 2개가 겹친 별), in(원 안의 a각형, b가 있으면 옆에 원을 품은 b각형)
  FIG.add('g31_segs', (kind, a, b) => { a = +a; b = +b || 0; const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="2.4"/>`;
    if (kind === 'star') return svg(220, 176, c(110, 88, 70) + poly(reg(3, 110, 88, 70, -90), 'none') + poly(reg(3, 110, 88, 70, 90), 'none'), 'big');
    if (!b) return svg(220, 176, c(110, 88, 70) + poly(reg(a, 110, 88, 70), 'none'), 'big');
    return svg(220, 176, c(58, 88, 50) + poly(reg(a, 58, 88, 50), 'none') + poly(reg(b, 164, b === 3 ? 96 : 88, b === 3 ? 58 : 50), '#fff') + c(164, b === 3 ? 96 : 88, f1((b === 3 ? 58 : 50) * Math.cos(Math.PI / b) - 9)), 'big'); });
  // 두 점을 지나는 선. kind: seg 선분, ray 반직선(첫 점에서 시작), line 직선, curve 굽은 선. 점 이름(l1, l2)을 주면 큰 그림
  FIG.add('g31_line', (kind, ang, l1 = '', l2 = '') => { const big = !!l1, W = big ? 220 : 100, Hh = big ? 130 : 100, c = [W / 2, Hh / 2], t = +ang * Math.PI / 180, u = [Math.cos(t), Math.sin(t)], n = [-u[1], u[0]], d = big ? 46 : 21, L = big ? 96 : 45;
    const A = add(c, u, -d), B = add(c, u, d), E1 = add(c, u, -L), E2 = add(c, u, L);
    let b = kind === 'curve' ? pa(`M${f1(A[0])} ${f1(A[1])} Q${f1(c[0] + n[0] * d * 1.5)} ${f1(c[1] + n[1] * d * 1.5)} ${f1(B[0])} ${f1(B[1])}`, OL, 2.6) : sg(kind === 'line' ? E1 : A, kind === 'seg' ? B : E2, 2.6);
    b += pt(A, big ? 4 : 3.6) + pt(B, big ? 4 : 3.6);
    if (big) { const s = n[1] > 0 ? 1 : -1; b += lab(add(A, n, 17 * s), l1, 17) + lab(add(B, n, 17 * s), l2, 17); }
    return svg(W, Hh, b, big ? 'big' : ''); });
  // 사각형과 대각선 한 개. 선분마다 번호(perm: 변 4개와 대각선에 붙일 번호 순서)
  FIG.add('g31_quad', (L, dg, perm, flip) => { const ps = [[70, 26], [28, 118], [188, 146], [202, 64]].map(([x, y]) => [+flip ? 230 - x : x, y]), c = ctr(ps), S = [[0, 1], [1, 2], [2, 3], [3, 0], +dg ? [1, 3] : [0, 2]];
    let b = poly(ps, '#fff') + sg(ps[S[4][0]], ps[S[4][1]], 2.2);
    S.forEach(([i, j], k) => { const m = k < 4 ? ctr([ps[i], ps[j]]) : add(ps[i], [ps[j][0] - ps[i][0], ps[j][1] - ps[i][1]], 0.36), u = un(ps[i], ps[j]), n = [-u[1], u[0]], o = k < 4 ? ((m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] > 0 ? 1 : -1) : 1;
      b += lab(add(m, n, 12 * o), NUM[+perm[k]], 14, '#1d5fbf'); });
    [...L].forEach((ch, i) => { b += lab(add(ps[i], un(c, ps[i]), 13), ch, 16); });
    return svg(230, 172, b, 'big'); });
  // 이름이 붙은 점 4개
  const PT4 = [[[36, 38], [150, 26], [78, 98], [186, 90]], [[40, 92], [96, 28], [140, 96], [190, 40]], [[30, 30], [110, 62], [56, 100], [188, 30]]];
  FIG.add('g31_pts', (L, lay) => svg(220, 130, `<rect x="3" y="3" width="214" height="124" rx="10" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>` + PT4[+lay % 3].map((p, i) => pt(p, 4) + lab([p[0], p[1] + 16], [...L][i], 16)).join(''), 'big'));
  // 물건 (각이 있는 것 / 둥근 것)
  const rc = (x, y, w, h, fill, sw = 2.4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`, ci = (x, y, r, fill, sw = 2.4, col = OL) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="${sw}"/>`;
  const THING = { book: () => rc(22, 12, 58, 76, '#7fb6ee') + sg([32, 12], [32, 88], 2) + rc(42, 26, 28, 16, '#fff', 1.8), frame: () => rc(10, 20, 80, 60, '#d6b17c') + rc(21, 31, 58, 38, '#e6f5fd', 2) + poly([[28, 69], [46, 42], [58, 58], [64, 50], [76, 69]], '#86cc74', 1.8),
    envelope: () => rc(10, 24, 80, 54, '#fff') + pa('M10 24 L50 56 L90 24', OL, 2.2), setsq: () => poly([[18, 86], [18, 16], [86, 86]], '#ffe08a') + poly([[32, 74], [32, 46], [60, 74]], '#fff', 1.8), window: () => rc(16, 12, 68, 76, '#bfe3f7') + sg([50, 12], [50, 88], 2.2) + sg([16, 50], [84, 50], 2.2),
    coin: () => ci(50, 50, 36, '#d9dde2') + ci(50, 50, 28, 'none', 1.6) + txt(50, 56, '100', 17), button: () => ci(50, 50, 34, '#f7a8c4') + ci(50, 50, 24, 'none', 1.6) + [[43, 43], [57, 43], [43, 57], [57, 57]].map(p => ci(p[0], p[1], 3.4, '#fff', 1.4)).join(''),
    ball: () => ci(50, 50, 36, '#ffb347') + pa('M14 50 Q50 30 86 50 M50 14 Q32 50 50 86', OL, 1.8), plate: () => ci(50, 50, 38, '#fff') + ci(50, 50, 25, '#f1f4f8', 1.8), hoop: () => ci(50, 50, 36, 'none', 8, OL) + ci(50, 50, 36, 'none', 4.5, '#3b8fd9'),
    cookie: () => ci(50, 50, 35, '#e8b877') + [[38, 38], [60, 34], [64, 56], [42, 62], [52, 48]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#7a4a21"/>`).join('') };
  FIG.add('g31_thing', k => svg(100, 100, (THING[k] || THING.book)()));
  // 풍경 그림. 인수: 표시할 곳 4개 (차례로 ㉠㉡㉢㉣). roof·flag 만 각이 있어요
  const SPOT = { sun: ['M43 28 A15 15 0 0 1 30.6 42.8', [53, 47]], cloud: ['M106 20 a17 17 0 0 1 32 -2', [122, 34]], hill: ['M32.800 98.600 A105 105 0 0 1 87.200 98.600', [60, 85]], tree: ['M8.800 123.200 A14 14 0 0 1 29 115.900', [43, 116]],
    pond: ['M56 148 A28 8 0 0 1 104 148', [80, 135]], flag: ['M130 96.500 L142 101 L130 105.500', [153, 101]], roof: ['M176 102.400 L188 92 L200 102.400', [188, 81]] };
  FIG.add('g31_scene', (...sp) => { let b = `<rect width="240" height="168" fill="#e6f5fd"/>` + ci(28, 28, 15, '#ffd54a', 2) + pa('M100 40 a11 11 0 0 1 6 -20 a17 17 0 0 1 32 -2 a11 11 0 0 1 4 22 Z', OL, 2, '#fff')
      + ci(196, 222, 118, '#a6dc93', 2) + ci(60, 200, 105, '#86cc74', 2) + `<rect x="0" y="134" width="240" height="34" fill="#c8eab0"/>` + `<ellipse cx="80" cy="152" rx="28" ry="8" fill="#8fd0f5" stroke="${OL}" stroke-width="2"/>`
      + sg([118, 152], [118, 90], 2.4) + poly([[118, 92], [118, 110], [142, 101]], '#f59e2b', 2) + rc(166, 118, 44, 34, '#fff3d6', 2) + poly([[158, 118], [188, 92], [218, 118]], '#7fb6ee', 2) + rc(182, 134, 12, 18, '#d6b17c', 1.6)
      + rc(19, 140, 6, 16, '#b98f58', 1.6) + ci(22, 128, 14, '#4fae5a', 2);
    sp.forEach((k, i) => { if (SPOT[k]) b += pa(SPOT[k][0], RED, 4.2) + tag(SPOT[k][1], CIRC[i]); });
    return svg(240, 168, b, 'big'); });
  // 각 한 개. v: 꼭짓점 이름, a·b: 두 변 위의 점 이름, rot: 첫 변의 방향(도), open: 벌어진 정도(도), big: 큰 그림
  FIG.add('g31_angle', (v, a, b, rot, open, big) => { const W = big ? 220 : 154, Hh = big ? 170 : 118, t1 = +rot * Math.PI / 180, t2 = (+rot + +open) * Math.PI / 180, d1 = [Math.cos(t1), Math.sin(t1)], d2 = [Math.cos(t2), Math.sin(t2)];
    const xs = [0, d1[0], d2[0]], ys = [0, d1[1], d2[1]], w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), pad = big ? 52 : 44, L = Math.min((W - pad) / Math.max(w, 0.3), (Hh - pad) / Math.max(h, 0.3), big ? 130 : 92);
    const V = [W / 2 - (Math.max(...xs) + Math.min(...xs)) / 2 * L, Hh / 2 - (Math.max(...ys) + Math.min(...ys)) / 2 * L], A = add(V, d1, L * 0.64), B = add(V, d2, L * 0.64), bis = un([0, 0], [d1[0] + d2[0], d1[1] + d2[1]]), fs = big ? 17 : 16;
    const side = (d, o) => { const n = [-d[1], d[0]]; return n[0] * o[0] + n[1] * o[1] > 0 ? [-n[0], -n[1]] : n; };
    return svg(W, Hh, sg(V, add(V, d1, L), 2.6) + sg(V, add(V, d2, L), 2.6) + pt(V) + pt(A) + pt(B) + lab(add(V, bis, -15), v, fs) + lab(add(A, side(d1, d2), 15), a, fs) + lab(add(B, side(d2, d1), 15), b, fs), big ? 'big' : 'wide'); });
  // 세 점으로 각 그리기. mode 0~2: 그 번호의 점이 꼭짓점, 3: 첫 점에서 굽은 선으로 이음
  const PT3 = [[[34, 44], [122, 30], [84, 92]], [[36, 86], [64, 28], [124, 74]], [[30, 34], [124, 56], [58, 92]]];
  FIG.add('g31_ang3', (l0, l1, l2, mode, lay) => { const ps = PT3[+lay % 3], c = ctr(ps), m = +mode, Ls = [l0, l1, l2]; let b = '';
    const oth = i => [0, 1, 2].filter(k => k !== i);
    if (m < 3) oth(m).forEach(k => { b += sg(ps[m], add(ps[k], un(ps[m], ps[k]), 15), 2.4); });
    else oth(0).forEach((k, i) => { const mid = ctr([ps[0], ps[k]]), u = un(ps[0], ps[k]), n = [-u[1], u[0]], s = (mid[0] - c[0]) * n[0] + (mid[1] - c[1]) * n[1] > 0 ? 1 : -1; b += pa(`M${ps[0][0]} ${ps[0][1]} Q${f1(mid[0] + n[0] * 20 * s)} ${f1(mid[1] + n[1] * 20 * s)} ${ps[k][0]} ${ps[k][1]}`, OL, 2.4); });
    ps.forEach((p, i) => { let dir = un(c, p);
      if (m < 3 && i !== m) { const u = un(ps[m], p), n = [-u[1], u[0]], k = oth(m).find(x => x !== i); dir = (ps[k][0] - p[0]) * n[0] + (ps[k][1] - p[1]) * n[1] > 0 ? [-n[0], -n[1]] : n; }
      b += pt(p) + lab(add(p, dir, 14), Ls[i], 16); });
    return svg(154, 118, `<rect x="2" y="2" width="150" height="114" rx="8" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>` + b, 'wide'); });
  // 삼각자 (직각 부분에 색칠)
  FIG.add('g31_setsq', v => { const fx = x => +v & 1 ? 180 - x : x, fy = y => +v & 2 ? 130 - y : y, T3 = [[30, 108], [30, 22], [152, 108]].map(([x, y]) => [fx(x), fy(y)]), r = T3[0], u = un(r, T3[1]), w = un(r, T3[2]), q = k => add(add(r, u, k), w, k);
    return svg(180, 130, poly(T3, '#ffe9a8') + poly([r, add(r, u, 13), q(13), add(r, w, 13)], RED, 1.6) + `<circle cx="${f1(q(30)[0])}" cy="${f1(q(30)[1])}" r="7" fill="#fff" stroke="${OL}" stroke-width="1.8"/>`, 'big'); });
  // 직각 그리기: 모눈 위의 점 ㄱ에서 그은 선과 보기 점 4개. hz 1: 가로선(d 1 오른쪽, an 1 위), hz 0: 세로선(d 1 위, an 1 오른쪽). offs: 보기 점이 선을 따라 벗어난 칸 수('_'로 이음)
  FIG.add('g31_perp', (hz, d, an, k, offs) => { hz = +hz; d = +d; an = +an; k = +k; const g = gp(20), os = String(offs).split('_').map(Number);
    const O = hz ? [4, an > 0 ? 5 : 1] : [an > 0 ? 2 : 6, 3], E = hz ? [4 + 4 * d, O[1]] : [O[0], 3 - 3 * d];
    let b = sg(g(...O), g(...E), 2.8) + pt(g(...O), 4) + lab(add(g(...O), hz ? [-d * 9, an * 13] : [-an * 13, d * 9]), 'ㄱ', 16);
    os.forEach((o, i) => { const p = g(...(hz ? [4 + o, O[1] - an * k] : [O[0] + an * k, 3 + o])); b += pt(p, 3.6) + lab(add(p, hz ? [0, -an * 12] : [an * 13, 0]), CIRC[i], 14, '#c0262b'); });
    return grid(9, 7, 20, b); });
  // 시계 (긴바늘은 12, 짧은바늘은 h). st r: 빨간 테두리
  FIG.add('g31_clock', (h, st) => { let b = ci(50, 50, 44, '#fff', st === 'r' ? 4 : 2.6, st === 'r' ? '#c0392b' : OL);
    for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6, r0 = i % 3 ? 37 : 34; b += sg([50 + r0 * Math.sin(t), 50 - r0 * Math.cos(t)], [50 + 40 * Math.sin(t), 50 - 40 * Math.cos(t)], i % 3 ? 1.4 : 2.4); }
    const t = +h * Math.PI / 6; return svg(100, 100, b + sg([50, 50], [50, 17], 2.4) + sg([50, 50], [50 + 22 * Math.sin(t), 50 - 22 * Math.cos(t)], 4.2) + pt([50, 50], 3.4)); });
  // 삼각형. r로 시작하면 직각삼각형(둘째 점이 직각), n으로 시작하면 직각이 없는 삼각형
  const TRI = { ra: [[18, 14], [18, 84], [82, 84]], rb: [[86, 22], [86, 82], [12, 82]], rc: [[12, 22], [88, 22], [88, 76]], rd: [[22, 88], [22, 26], [90, 26]], re: [[87, 51], [30, 70], [15.75, 27.25]],
    na: [[50, 14], [91, 85], [9, 85]], nb: [[50, 8], [76, 90], [24, 90]], nc: [[6, 70], [94, 70], [38, 44]], nd: [[16, 80], [88, 62], [44, 14]], ne: [[8, 34], [94, 22], [58, 50]] };
  const triBody = (k, mark) => poly(TRI[k] || TRI.na, '#eaf2ff') + (+mark && k[0] === 'r' ? rmark(TRI[k][1], TRI[k][0], TRI[k][2]) : '');
  FIG.add('g31_tri', (k, mark) => svg(100, 100, triBody(k, mark)));
  FIG.add('g31_tri2', (k1, k2) => svg(220, 110, `<rect x="2" y="2" width="216" height="106" rx="8" fill="#fff" stroke="#c7d6e4" stroke-width="2"/><g transform="translate(8 5)">${triBody(k1, 1)}</g><g transform="translate(112 5)">${triBody(k2, 1)}</g>`, 'big'));
  // 직각삼각형 만들기: 모눈 위의 삼각형 ㄱㄴㄷ (ㄴ에서 오른쪽으로 w칸에 ㄷ, 높이 h칸에 ㄱ)과 같은 줄의 보기 점 4개
  FIG.add('g31_gtri', (w, h, gx, cs) => { w = +w; h = +h; gx = +gx; const g = gp(20), q = (x, y) => g(x + 2, 5 - y), A = q(gx, h), B = q(0, 0), Cc = q(w, 0);
    let b = poly([A, B, Cc], 'none', 2.6) + pt(A, 3.6) + lab(add(A, [0, -11]), 'ㄱ', 15) + lab(add(B, [-2, 14]), 'ㄴ', 15) + lab(add(Cc, [2, 14]), 'ㄷ', 15);
    String(cs).split('_').map(Number).forEach((x, i) => { const p = q(x, h); b += pt(p, 3.6, '#c0262b') + lab(add(p, [0, -11]), CIRC[i], 14, '#c0262b'); });
    return grid(10, 6, 20, b); });
  // 모눈 위의 사각형 5개 (가~마). R 직사각형, S 정사각형, N 직사각형이 아닌 사각형
  const QD = { R1: [[0, 0], [4, 0], [4, 3], [0, 3]], R2: [[1, 0], [3, 0], [3, 4], [1, 4]], R3: [[1, 0], [4, 3], [3, 4], [0, 1]], S1: [[0, 0], [3, 0], [3, 3], [0, 3]], S2: [[2, 0], [4, 2], [2, 4], [0, 2]], S3: [[0, 0], [4, 0], [4, 4], [0, 4]],
    N1: [[1, 0], [4, 0], [3, 3], [0, 3]], N2: [[2, 0], [3, 2], [2, 4], [1, 2]], N3: [[1, 0], [3, 0], [4, 3], [0, 3]], N4: [[0, 0], [2, 0], [4, 3], [0, 3]], N5: [[2, 1], [4, 2], [2, 3], [0, 2]] };
  FIG.add('g31_rects', spec => { const g = gp(13), SL = [[1, 1], [6, 1], [11, 1], [3, 6], [9, 6]];
    return grid(16, 11, 13, String(spec).split('_').map((k, i) => { const ps = (QD[k] || QD.R1).map(([x, y]) => g(SL[i][0] + x, SL[i][1] + y)); return poly(ps, '#fff', 2.2) + lab(ctr(ps), '가나다라마'[i], 13); }).join('')); });
  // 직사각형 그리기: 두 선분(가로 a칸, 세로 b칸)과 보기 점. order: 보기 점 자리(c 정답, l·r·u·d 한 칸 옆)를 ㉠부터 차례로
  const NB = { c: [0, 0], l: [-1, 0], r: [1, 0], u: [0, 1], d: [0, -1], m: [-2, 0] };
  FIG.add('g31_rectpt', (a, b0, flip, order) => { a = +a; b0 = +b0; const fx = +flip ? -1 : 1, g = gp(22), q = (x, y) => g(+flip ? 7 - x : 1 + x, 6 - y), LO = { c: [10 * fx, -9], l: [-9 * fx, -10], r: [13 * fx, 2], u: [0, -11], d: [13 * fx, 2] };
    let b = sg(q(0, 0), q(a, 0), 3) + sg(q(0, 0), q(0, b0), 3) + pt(q(0, 0), 3.6) + pt(q(a, 0), 3.6) + pt(q(0, b0), 3.6);
    [...String(order)].forEach((k, i) => { const p = q(a + NB[k][0], b0 + NB[k][1]); b += pt(p, 3.6, '#c0262b') + lab(add(p, LO[k]), CIRC[i], 13, '#c0262b'); });
    return grid(8, 7, 22, b); });
  // 정사각형 만들기: 한 꼭짓점(빨간색 점)이 어긋난 사각형과 보기 점. s: 한 변의 칸 수
  FIG.add('g31_sqpt', (s, flip, order) => { s = +s; const fx = +flip ? -1 : 1, g = gp(20), q = (x, y) => g(+flip ? 5 - x : 4 + x, 6 - y), LO = { c: [-8 * fx, -9], l: [-8 * fx, -9], m: [-8 * fx, -9], r: [-8 * fx, -9], u: [0, -11], d: [12 * fx, 3] };
    let b = poly([q(0, 0), q(s, 0), q(s, s), q(-3, s)], 'none', 2.6);
    [...String(order)].forEach((k, i) => { const p = q(NB[k][0], s + NB[k][1]); b += pt(p, 3.4) + lab(add(p, LO[k]), CIRC[i], 13, '#1d5fbf'); });
    return grid(9, 7, 20, b + pt(q(-3, s), 5, RED)); });
  // 사각형 한 개 (정사각형 찾기). sq로 시작하면 정사각형
  const Q4 = { sqa: [[14, 14], [86, 14], [86, 86], [14, 86]], sqb: [[30, 30], [70, 30], [70, 70], [30, 70]], sqc: [[50, 8], [92, 50], [50, 92], [8, 50]], rw: [[5, 30], [95, 30], [95, 70], [5, 70]], rt: [[30, 5], [70, 5], [70, 95], [30, 95]], rh: [[50, 24], [95, 50], [50, 76], [5, 50]], pa: [[32, 26], [95, 26], [68, 74], [5, 74]] };
  const COL = ['#fbd0df', '#cfe9c9', '#ffd9a8', '#e3d3f0', '#cfe3fb'];
  FIG.add('g31_q4', (k, c) => svg(100, 100, poly(Q4[k] || Q4.sqa, COL[+c % 5])));

  const ord4 = (q, a, e, c = CIRC.slice(0, 4)) => ({ q, c, a, e });   // 보기가 ㉠㉡㉢㉣ 처럼 차례가 있는 문제
  const ANG = () => [pick([0, 15, 30, 160, 180, 200, 330, 345]), pick([35, 50, 65, 80, 105, 125])];
  const SH = { sq: ['정사각형', 4], rect: ['직사각형', 4], rtri: ['직각삼각형', 1], trap2: ['한쪽만 반듯한 사각형', 2], r3: ['삼각형', 0], circle: ['원', 0], para: ['기울어진 사각형', 0], r6: ['육각형', 0] };
  const perpQ = hz => () => { const d = pick([1, -1]), an = pick([1, -1]), k = R(2, 4), os = [0, ...sample([-3, -2, -1, 1, 2, 3], 3)].sort((x, y) => x - y), i = os.indexOf(0);
    const dn = hz ? (d > 0 ? '오른쪽' : '왼쪽') : (d > 0 ? '위' : '아래'), ans = hz ? (an > 0 ? '위' : '아래') : (an > 0 ? '오른쪽' : '왼쪽');
    return ord4(`점 ㄱ에서 ${GO[dn]} 곧은 선을 그었어요. 이 선과 직각을 이루는 선을 그리려면 점 ㄱ과 어느 점을 이어야 할까요?\n${fg('g31_perp', hz, d, an, k, os.join('_'))}`, i,
      `삼각자의 직각 부분을 점 ㄱ에 대어 보면, ${GO[dn]} 그은 선과 직각을 이루는 선은 점 ㄱ에서 똑바로 ${GO[ans]} 가는 선이에요. 점 ㄱ의 바로 ${ans}에 있는 점은 ${CIRC[i]}이에요.`); };
  const clockQ = st => () => { const h = pick([3, 9]), ws = sample([1, 2, 4, 5, 7, 8, 10, 11], 3);
    return mk(st === 'r' ? '시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각인 시각은 어느 것일까요?' : '시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각인 것은 어느 것일까요?', fg('g31_clock', h, st), ws.map(v => fg('g31_clock', v, st)),
      `긴바늘이 12, 짧은바늘이 ${J(h, '을', '를')} 가리키면 두 바늘이 삼각자의 직각 부분과 꼭 맞아요. ${h}시에 두 바늘이 직각을 이루어요.`); };
  Object.assign(T, {
    1: () => mk('다음 중 곧은 선은 어느 것일까요?', fg('g31_ln', pick(['st1', 'st2', 'st3', 'st4', 'st5'])), sample(['cv1', 'cv2', 'cv3', 'cv4', 'cv5', 'cv6'], 3).map(k => fg('g31_ln', k)), '곧은 선은 자를 대고 선을 그었을 때의 모양과 같아요. 휘지 않고 반듯한 선은 하나뿐이고, 나머지는 굽은 선이에요.'),
    2: () => { const ST = ['st1', 'st2', 'st3', 'st4', 'st5'], CV = ['cv1', 'cv2', 'cv3', 'cv4', 'cv5', 'cv6'], f = k => fg('g31_ln', k);
      if (Math.random() < 0.5) return mk('다음 중 굽은 선은 어느 것일까요?', f(pick(CV)), sample(ST, 3).map(f), '굽은 선은 휘어진 선이에요. 나머지는 자를 대고 그은 것 같은 곧은 선이에요.');
      return mk('다음 중 곧은 선은 어느 것일까요?', f(pick(ST)), sample(CV, 3).map(f), '곧은 선은 자를 대고 선을 그었을 때의 모양과 같아요. 나머지는 휘어진 굽은 선이에요.'); },
    3: () => { const NM = { 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형' }, v = R(0, 9), q = f => `다음 도형에서 선분은 모두 몇 개일까요?\n${f}`, w = n => [n + 1, n - 1, n + 2, n - 2, n + 3, n * 2].filter(x => x > 0).map(x => `${x}개`);
      if (v < 2) return mk(q(fg('g31_segs', 'star', 3, 0)), '6개', w(6), '원은 굽은 선이라 선분이 아니에요. 삼각형 2개가 겹쳐 있고, 삼각형 한 개에는 선분이 3개 있으므로 선분은 모두 6개예요.');
      if (v < 5) { const a = R(3, 6); return mk(q(fg('g31_segs', 'in', a, 0)), `${a}개`, w(a), `원은 굽은 선이라 선분이 아니에요. 원 안의 ${NM[a]}에 선분이 ${a}개 있어요.`); }
      const a = R(3, 6), b = R(3, 6), ans = a + b;
      return mk(q(fg('g31_segs', 'in', a, b)), `${ans}개`, w(ans), `원은 굽은 선이라 선분이 아니에요. 왼쪽 도형의 ${NM[a]}에 선분이 ${a}개, 오른쪽 도형의 ${NM[b]}에 선분이 ${b}개 있으므로 모두 ${ans}개예요.`); },
    4: () => { const k = pick(['반직선', '반직선', '선분', '직선']), K = { '선분': 'seg', '반직선': 'ray', '직선': 'line' }, as = sample([0, 20, 160, 35, 145, 180, 200, 340], 4), f = (kind, i) => fg('g31_line', kind, as[i]);
      const E = { '선분': '두 점을 곧게 이은 선을 선분이라고 해요. 두 점에서 끝나는 곧은 선을 찾아요.', '반직선': '한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 반직선이라고 해요. 한쪽만 점을 지나 더 뻗은 선을 찾아요.', '직선': '선분을 양쪽으로 끝없이 늘인 곧은 선을 직선이라고 해요. 양쪽 모두 점을 지나 더 뻗은 선을 찾아요.' };
      const all = ['seg', 'ray', 'line', 'curve'], i = all.indexOf(K[k]);
      return mk(`다음 중 ${k}은 어느 것일까요?`, f(K[k], i), all.map(f).filter((_, j) => j !== i), E[k]); },
    5: () => { const [x, y] = pts(2), k = pick(['선분', '선분', '직선', '반직선']), K = { '선분': 'seg', '반직선': 'ray', '직선': 'line' };
      const E = { '선분': `두 점을 곧게 이은 선을 선분이라고 해요. 점 ${x}과 점 ${y}을 이었으므로 선분 ${x}${y}이에요.`, '반직선': `한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 반직선이라고 해요. 점 ${x}에서 시작하여 점 ${y}을 지나므로 반직선 ${x}${y}이에요.`, '직선': `선분을 양쪽으로 끝없이 늘인 곧은 선을 직선이라고 해요. 점 ${x}과 점 ${y}을 지나므로 직선 ${x}${y}이에요.` };
      return mk(`다음 도형의 이름으로 알맞은 것은 어느 것일까요?\n${fg('g31_line', K[k], pick([0, 0, 12, 348, 20, 340, 180, 192, 168]), x, y)}`, `${k} ${x}${y}`, [`선분 ${x}${y}`, `직선 ${x}${y}`, `반직선 ${x}${y}`, `반직선 ${y}${x}`], E[k]); },
    6: () => { const L = pts(4), dg = R(0, 1), S = [[0, 1], [1, 2], [2, 3], [3, 0], dg ? [1, 3] : [0, 2]], perm = shuffle([0, 1, 2, 3, 4]), k = R(0, 4), [i, j] = Math.random() < 0.5 ? S[k] : [S[k][1], S[k][0]];
      const c = sample(range(0, 4).filter(v => v !== perm[k]), 3).concat(perm[k]).sort((a, b) => a - b);
      return ord4(`선분 ${L[i]}${L[j]}은 어느 것일까요?\n${fg('g31_quad', L.join(''), dg, perm.join(''), R(0, 1))}`, c.indexOf(perm[k]), `선분 ${L[i]}${L[j]}은 점 ${L[i]}과 점 ${L[j]}을 곧게 이은 선이에요. 두 점을 이은 선에 붙은 번호는 ${NUM[perm[k]]}이에요.`, c.map(v => NUM[v])); },
    7: () => { const [x, y, z, w] = pts(4), nm = pick(NAMES), L = shuffle([x, y, z, w]);
      return mk(`${J(nm, '은', '는')} 반직선 ${x}${y}을 그어 보려고 해요. 어느 점에서 시작해야 할까요?\n${fg('g31_pts', L.join(''), R(0, 2))}`, `점 ${x}`, [`점 ${y}`, `점 ${z}`, `점 ${w}`], `반직선 ${x}${y}은 점 ${x}에서 시작하여 점 ${y}을 지나는 곧은 선이므로 점 ${x}에서 시작해야 해요.`); },
    8: () => { const ok = pick([['book', '책'], ['frame', '액자'], ['envelope', '편지 봉투'], ['setsq', '삼각자'], ['window', '창문']]), w = sample(['coin', 'button', 'ball', 'plate', 'hoop', 'cookie'], 3);
      return mk('다음 중 각이 있는 물건은 어느 것일까요?', fg('g31_thing', ok[0]), w.map(k => fg('g31_thing', k)), `한 점에서 그은 두 반직선으로 이루어진 도형을 각이라고 해요. ${J(ok[1], '은', '는')} 곧은 선 두 개가 만나는 곳이 있어서 각을 찾을 수 있어요. 나머지는 둥근 모양이라 각이 없어요.`); },
    9: () => { const ok = pick([['roof', '뾰족한 지붕의 꼭대기'], ['flag', '깃발의 뾰족한 끝']]), sp = shuffle([ok[0], ...sample(['sun', 'cloud', 'hill', 'tree', 'pond'], 3)]), i = sp.indexOf(ok[0]);
      return ord4(`다음 그림에서 빨간색으로 표시한 곳 중 각을 찾을 수 있는 곳은 어느 것일까요?\n${fg('g31_scene', ...sp)}`, i, `각은 한 점에서 그은 두 반직선으로 이루어진 도형이에요. 굽은 선으로 된 곳에는 각이 없고, ${ok[1]}인 ${CIRC[i]}에서 각을 찾을 수 있어요.`); },
    10: () => { const [v, a, b] = pts(3), ok = Math.random() < 0.5 ? `각 ${a}${v}${b}` : `각 ${b}${v}${a}`, [rot, open] = ANG();
      return mk(`다음 각을 바르게 읽은 것은 어느 것일까요?\n${fg('g31_angle', v, a, b, rot, open, 1)}`, ok, shuffle([`각 ${v}${a}${b}`, `각 ${a}${b}${v}`, `각 ${b}${a}${v}`, `각 ${v}${b}${a}`]),
        `각의 꼭짓점 ${v}이 가운데에 오도록 읽어요. 각 ${a}${v}${b} 또는 각 ${b}${v}${a}이라고 읽어요.`); },
    11: () => { const [v, a, b] = pts(3), L = shuffle([v, a, b]), lay = R(0, 2), f = m => fg('g31_ang3', ...L, m, lay), vi = L.indexOf(v), o = [0, 1, 2].filter(k => k !== vi);
      return mk(`세 점을 이용하여 각 ${a}${v}${b}을 바르게 그린 것은 어느 것일까요?`, f(vi), [f(o[0]), f(o[1]), fg('g31_ang3', v, ...shuffle([a, b]), 3, lay)],
        `각 ${a}${v}${b}은 점 ${v}이 가운데에 오므로 점 ${v}이 꼭짓점이 되도록 점 ${v}에서 반직선 두 개를 그어요.`); },
    12: () => { const [v, a, b, c] = pts(4), nm = pick(NAMES), A = shuffle([[0, 50], [15, 80], [200, 65], [345, 105], [180, 50], [30, 35]]), f = (x, y, z, i) => fg('g31_angle', x, y, z, ...A[i]);
      return mk(`${J(nm, '은', '는')} 점 ${v}을 꼭짓점으로 하는 각을 그렸어요. ${J(nm, '이', '가')} 그린 각은 어느 것일까요?`, f(v, a, b, 0), [f(a, v, b, 1), f(b, c, v, 2), f(c, a, v, 3)],
        `각의 꼭짓점은 두 반직선이 시작하는 점이에요. 점 ${v}에서 두 반직선이 시작하는 각을 찾아요.`); },
    13: () => { const n = R(3, 8), k = pick({ 3: ['r3', 'rtri', 'tri2', 'i3a'], 4: ['sq', 'rect', 'para', 'trap', 'i4a'], 5: ['r5', 'i5a', 'i5b'], 6: ['r6', 'i6a', 'i6b'], 7: ['r7', 'i7a'], 8: ['r8', 'i8a'] }[n]);
      return mk(`다음 도형에는 각이 모두 몇 개 있을까요?\n${fg('shape', k)}`, `${n}개`, near(n, 1, 12).map(v => `${v}개`), `두 변이 만나는 꼭짓점마다 각이 하나씩 있어요. 변이 ${n}개인 도형에는 꼭짓점이 ${n}개이므로 각도 ${n}개예요.`); },
    14: () => mk(`다음 삼각자에서 색칠한 부분과 같은 각을 무엇이라고 할까요?\n${fg('g31_setsq', R(0, 3))}`, '직각', sample(['꼭짓점', '변', '빗변', '밑변', '선분', '반직선', '직선'], 3), '삼각자의 반듯한 모서리나 수학책·창문의 모서리에 있는 각을 직각이라고 해요.'),
    15: () => mk('다음 중 직각이 없는 도형은 어느 것일까요?', fg('shape', pick(['r3', 'tri2', 'para', 'trap', 'r6', 'circle'])), sample(['sq', 'rect', 'rtri', 'trap2'], 3).map(k => fg('shape', k)), '삼각자의 직각 부분을 대어 보면 알 수 있어요. 나머지 도형에는 삼각자의 직각 부분과 꼭 맞는 각이 있어요.'),
    16: perpQ(1), 17: perpQ(0),
    18: () => { const f = k => fg('shape', k);
      if (Math.random() < 0.7) { const ok = pick(['rect', 'sq']); return mk('직각이 4개인 도형은 어느 것일까요?', f(ok), sample(['trap2', 'rtri', 'circle', 'para', 'r6', 'r3'], 3).map(f), `${J(SH[ok][0], '은', '는')} 네 각이 모두 직각이므로 직각이 4개예요.`); }
      return mk('직각이 1개인 도형은 어느 것일까요?', f('rtri'), sample(['rect', 'sq', 'circle', 'r3', 'para', 'trap2', 'r6'], 3).map(f), '직각삼각형은 한 각이 직각인 삼각형이므로 직각이 1개예요. 직사각형과 정사각형에는 직각이 4개 있어요.'); },
    19: () => { const ks = [pick(['sq', 'rect', 'rtri', 'trap2']), ...sample(Object.keys(SH), 8)].filter((k, i, a) => a.indexOf(k) === i).slice(0, 4), sh = shuffle(ks), ans = sh.reduce((s, k) => s + SH[k][1], 0);
      return mk(`다음 도형들에 있는 직각은 모두 몇 개일까요?\n${fg('row', ...sh)}`, `${ans}개`, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 4, ans + 3].filter(v => v >= 0).map(v => `${v}개`),
        `왼쪽부터 직각의 수를 세면 ${sh.map(k => `${SH[k][0]} ${SH[k][1]}개`).join(', ')}예요. 모두 더하면 ${ans}개예요.`); },
    20: clockQ(''), 21: clockQ('r'),
    22: () => { const [k1, k2] = sample(['ra', 'rb', 'rc', 'rd', 're'], 2);
      return mk(`다음과 같이 한 각이 직각인 삼각형의 이름은 무엇일까요?\n${fg('g31_tri2', k1, k2)}`, '직각삼각형', sample(['예각삼각형', '둔각삼각형', '이등변삼각형', '정삼각형', '직사각형', '정사각형'], 3), '한 각이 직각인 삼각형을 직각삼각형이라고 해요.'); },
    23: () => mk('다음 중 직각삼각형은 어느 것일까요?', fg('g31_tri', pick(['ra', 'rb', 'rc', 'rd']), 0), sample(['na', 'nb', 'nc', 'nd', 'ne'], 3).map(k => fg('g31_tri', k, 0)), '한 각이 직각인 삼각형을 직각삼각형이라고 해요. 삼각자의 직각 부분을 대었을 때 꼭 맞는 각이 있는 삼각형은 하나뿐이에요.'),
    24: () => { const w = R(3, 6), h = R(2, 4), x = pick([0, w]), pool = range(-2, w + 2).filter(v => v !== 0 && v !== w && v * (w - v) !== h * h);
      let bad = shuffle(pool); for (let t = 0; t < 30 && [x, ...bad.slice(1, 4)].some(v => Math.abs(v - bad[0]) < 2); t++) bad = shuffle(pool);   // 점 ㄱ의 이름이 보기 점과 겹치지 않게 떨어뜨려요
      const cs = [x, ...bad.slice(1, 4)].sort((p, q) => p - q), i = cs.indexOf(x);
      return ord4(`삼각형 ㄱㄴㄷ의 꼭짓점 ㄱ만 옮겨 직각삼각형을 만들려고 해요. 꼭짓점 ㄱ을 어느 점으로 옮겨야 할까요?\n${fg('g31_gtri', w, h, bad[0], cs.join('_'))}`, i,
        `${CIRC[i]}은 점 ${x ? 'ㄷ' : 'ㄴ'}의 바로 위에 있어요. 꼭짓점 ㄱ을 그곳으로 옮기면 변 ㄱ${x ? 'ㄷ' : 'ㄴ'}과 변 ㄴㄷ이 직각으로 만나 직각삼각형이 돼요.`); },
    26: () => { const three = Math.random() < 0.6, rk = sample(['R1', 'R2', 'R3'], 2), sk = sample(['S1', 'S2', 'S3'], 2), good = three ? [rk[0], sk[0], pick([rk[1], sk[1]])] : [rk[0], sk[0]], non = sample(['N1', 'N2', 'N3', 'N4', 'N5'], 5 - good.length);
      const L = '가나다라마', all = shuffle([...good, ...non]).map((k, i) => ({ k, ok: k[0] !== 'N', sq: k[0] === 'S', l: L[i] })), lb = f => all.filter(f).map(o => o.l).join(', ');
      const ans = lb(o => o.ok), firstNon = all.find(o => !o.ok).l, lastNon = all.filter(o => !o.ok).pop().l, oneRect = all.find(o => o.ok && !o.sq).l;
      const wrongs = [lb(o => o.ok && !o.sq), lb(o => o.ok || o.l === firstNon), lb(o => o.sq), lb(o => o.ok || o.l === lastNon), lb(o => (o.ok && o.l !== oneRect) || o.l === firstNon), lb(o => !o.ok)];
      return mk(`모눈종이에 그린 도형 중에서 직사각형을 모두 고른 것은 어느 것일까요?\n${fg('g31_rects', all.map(o => o.k).join('_'))}`, ans, wrongs, `네 각이 모두 직각인 사각형을 모두 찾으면 ${Y(ans)}. 기울어져 있거나 네 변의 길이가 모두 같아도 네 각이 모두 직각이면 직사각형이에요.`); },
    27: () => { const a = R(2, 5), b = R(2, 4), fl = R(0, 1), ks = ['c', ...sample(['l', 'r', 'u', 'd'], 3)].sort((p, q) => NB[q][1] - NB[p][1] || (NB[p][0] - NB[q][0]) * (fl ? -1 : 1)), i = ks.indexOf('c');
      return ord4(`모눈종이에 그은 두 선분을 두 변으로 하는 직사각형을 그리려고 해요. 나머지 한 꼭짓점을 어느 점으로 해야 할까요?\n${fg('g31_rectpt', a, b, fl, ks.join(''))}`, i,
        `네 각이 모두 직각인 사각형이 되려면 가로 선분의 끝에서 똑바로 위로 ${b}칸, 세로 선분의 끝에서 똑바로 옆으로 ${a}칸 간 곳에 찍어야 해요. 그곳은 ${CIRC[i]}이에요.`); },
    28: () => { const ok = pick(['rw', 'rt', 'rh', 'pa']), cs = shuffle([0, 1, 2, 3, 4]), f = (k, i) => fg('g31_q4', k, cs[i]);
      return mk('다음 중 정사각형이 아닌 것은 어느 것일까요?', f(ok, 0), ['sqa', 'sqb', 'sqc'].map((k, i) => f(k, i + 1)),
        ok[0] === 'r' && ok !== 'rh' ? '정사각형은 네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형이에요. 네 각이 모두 직각이어도 가로와 세로의 길이가 다르면 정사각형이 아닌 직사각형이에요.' : '정사각형은 네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형이에요. 직각이 없으면 정사각형이 아니에요. 나머지는 크기와 놓인 방향이 달라도 모두 정사각형이에요.'); },
    29: () => { const s = R(2, 4), fl = R(0, 1), ks = ['c', ...sample(['l', 'r', 'u', 'd', 'm'], 3)].sort((p, q) => NB[q][1] - NB[p][1] || (NB[p][0] - NB[q][0]) * (fl ? -1 : 1)), i = ks.indexOf('c');
      return ord4(`사각형의 빨간색 꼭짓점만 옮겨 정사각형이 되도록 하려고 해요. 빨간색 점을 어느 점으로 옮겨야 할까요?\n${fg('g31_sqpt', s, fl, ks.join(''))}`, i,
        `네 각이 모두 직각이고 네 변의 길이가 모두 ${s}칸으로 같은 사각형이 되어야 해요. 빨간색 점을 옮길 곳은 ${CIRC[i]}이에요.`); }
  });
  const META = { 1: ['곧은 선과 굽은 선 알아보기', 95], 2: ['곧은 선과 굽은 선 알아보기', 97], 3: ['선분, 반직선, 직선 알아보기', 86], 4: ['선분, 반직선, 직선 알아보기', 91], 5: ['선분, 반직선, 직선 읽기', 90], 6: ['선분, 반직선, 직선 읽기', 90], 7: ['선분, 반직선, 직선 긋기', 85], 8: ['각 알아보기', 93], 9: ['각 알아보기', 84], 10: ['각 읽기, 각의 구성 요소', 81],
    11: ['각 읽기, 각의 구성 요소', 82], 12: ['각 그리기', 91], 13: ['각의 개수 세기', 81], 14: ['직각 알아보기', 88], 15: ['직각 알아보기', 81], 16: ['직각 그리기', 88], 17: ['직각 그리기', 89], 18: ['직각 세기', 89], 19: ['직각 세기', 92], 20: ['실생활에서 직각 알아보기', 90],
    21: ['실생활에서 직각 알아보기', 91], 22: ['직각삼각형 알아보기 및 찾기', 92], 23: ['직각삼각형 알아보기 및 찾기', 86], 24: ['직각삼각형 그리기', 60], 25: ['직사각형 알아보기 및 찾기', 78], 26: ['직사각형 알아보기 및 찾기', 75], 27: ['직사각형 그리기', 78], 28: ['정사각형 알아보기 및 찾기', 85], 29: ['정사각형 그리기', 87], 30: ['직각삼각형, 직사각형, 정사각형에 대한 종합 문제', 71] };
  return C.unit({ unit: '평면도형', key: '3-1-1', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_1_2;
