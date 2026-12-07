// 스쿨 go 문제 생성기 — 초6 1학기 2단원 「각기둥과 각뿔」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-1] 02. 각기둥과 각뿔」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 대부분 그림(입체도형, 겨냥도, 전개도) 문제라서, 그림을 밑면·옆면의 모양과 개수, 꼭짓점 이름, 전개도에서 면이 놓인 자리를 적은 말로 풀어 썼어요. 그림이 꼭 필요한 유형은 파일 아래쪽 「그림으로 내는 유형」에서 그림(겨냥도·전개도)으로 다시 내요.
// 꼭짓점 이름(ㄱ 기역 … ㅊ 치읓)은 모두 받침이 있어서 뒤에 「이/은/과」를 그대로 붙였어요.
const GEN_6_1_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, ORD, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const gae = arr => arr.map(v => `${v}개`);
  const NUM = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십' };
  const P = n => `${NUM[n]}각형`, prism = n => `${NUM[n]}각기둥`, pyr = n => `${NUM[n]}각뿔`;
  const LET = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊ';
  // 입체도형을 말로
  const prismD = n => `서로 평행하고 합동인 ${P(n)} 모양의 밑면 2개와 직사각형 모양의 옆면 ${n}개로 둘러싸인 도형`;
  const pyrD = n => `${P(n)} 모양의 밑면 1개와 한 점에서 만나는 삼각형 모양의 옆면 ${n}개로 둘러싸인 도형`;
  const frusD = n => `서로 평행하지만 크기가 다른 ${P(n)} 모양의 면 2개와 사다리꼴 모양의 옆면 ${n}개로 둘러싸인 도형`;
  const CYL = '서로 평행하고 합동인 원 모양의 면 2개와 굽은 면으로 둘러싸인 도형', CONE = '원 모양의 면 1개와 굽은 면으로 둘러싸인 뾰족한 도형', BALL = '굽은 면으로만 둘러싸인 공 모양의 도형';
  const PLANE = ['삼각형', '사각형', '오각형', '육각형', '원', '직사각형', '정사각형', '사다리꼴', '평행사변형', '마름모', '정삼각형'];
  const SOLID = ['삼각기둥', '사각기둥', '오각기둥', '육각기둥', '삼각뿔', '사각뿔', '오각뿔', '육각뿔', '직육면체', '정육면체', '구', '원기둥', '원뿔'];
  // 옳은 것 / 옳지 않은 것 고르기
  const tf = (head, TR, FA, e, words = ['옳은', '옳지 않은']) => { const wantTrue = Math.random() < 0.5, ok = pick(wantTrue ? TR : FA);
    return mk(`${head} ${words[wantTrue ? 0 : 1]} 것은 어느 것일까요?`, ok, sample(wantTrue ? FA : TR, 3), e(ok, wantTrue)); };
  // 각기둥의 높이 (10, 11번)
  const heightQ = (ns, link) => () => { const n = pick(ns), s = sample(range(3, 12), n), h = pick(range(5, 15).filter(v => !s.includes(v)));
    return mk(`밑면은 ${NUM[n] === '사' ? '네' : n === 5 ? '다섯' : '여섯'} 변의 길이가 각각 ${s.map(v => `${v} cm`).join(', ')}인 ${P(n)}이고, ${link} 모서리의 길이는 모두 ${h} cm인 ${J(prism(n), '이', '가')} 있어요.\n이 각기둥의 높이는 몇 cm일까요?`,
      `${h} cm`, shuffle(s).map(v => `${v} cm`), `각기둥의 높이는 두 밑면 사이의 거리예요. ${link} 모서리의 길이가 높이와 같으므로 높이는 ${h} cm예요.`); };
  // 전개도 그리기 (18, 19번)
  const drawQ = ns => () => { const n = pick(ns), h = R(5, 15), sh = prism(n), pr = (a, b, c) => `㉠ ${a}, ㉡ ${b}, ㉢ ${c}`;
    return mk(`높이가 ${h} cm인 ${sh}의 전개도를 그리려고 해요.\n「밑면이 ㉠개, 옆면이 ㉡개가 되도록 그리고, 밑면은 ${P(n)}, 옆면은 ㉢ 모양으로 그려요.」\n㉠, ㉡, ㉢에 알맞은 수와 말을 바르게 짝 지은 것은 어느 것일까요?`, pr(2, n, '직사각형'),
      shuffle([pr(1, n, '직사각형'), pr(2, n, '삼각형'), pr(2, n - 1, '직사각형'), pr(2, n + 1, '직사각형'), pr(n, 2, '직사각형'), pr(1, n, '삼각형'), pr(2, n - 1, '삼각형')]),
      `${J(sh, '은', '는')} 밑면이 2개, 옆면이 ${n}개예요. 밑면은 ${P(n)} 모양, 옆면은 직사각형 모양으로 그려요.`); };
  // 각뿔의 구성 요소의 수
  const PYV = n => ({ 면: n + 1, 모서리: 2 * n, 꼭짓점: n + 1 }), PRV = n => ({ 면: n + 2, 모서리: 3 * n, 꼭짓점: 2 * n });
  const pyrCount = (n, name, ord) => { const sh = v => ord.map(k => `${v[k]}개`).join(', '), ok = PYV(n), rot = [ord[1], ord[2], ord[0]], rot2 = [ord[2], ord[0], ord[1]];
    return mk(`${name}의 ${ord.join(', ')}의 수를 차례로 바르게 쓴 것은 어느 것일까요?`, sh(ok),
      shuffle([rot.map(k => `${ok[k]}개`).join(', '), rot2.map(k => `${ok[k]}개`).join(', '), sh(PYV(n - 1)), sh(PYV(n + 1)), sh(PRV(n)), sh({ 면: n + 1, 모서리: 2 * n, 꼭짓점: n })]),
      `밑면의 변이 ${n}개인 각뿔이에요. 면은 ${n} + 1 = ${n + 1}(개), 모서리는 ${n} × 2 = ${2 * n}(개), 꼭짓점은 ${n} + 1 = ${n + 1}(개)예요.`); };

  const T = {
    1: () => { const x = pick(PLANE);
      return mk('다음 중 입체도형이 아닌 것은 어느 것일까요?', x, sample(SOLID, 3), `입체도형은 직육면체와 같이 공간에서 일정한 크기를 차지하는 도형이에요. ${J(x, '은', '는')} 평면도형이에요.`); },
    2: () => { if (Math.random() < 0.5) { const x = pick(PLANE);
        return mk('다음 중에서 입체도형이 아닌 것은 어느 것일까요?', x, sample(SOLID, 3), `${J(x, '은', '는')} 입체도형이 아닌 평면도형이에요.`); }
      const x = pick(SOLID);
      return mk('다음 중에서 입체도형인 것은 어느 것일까요?', x, sample(PLANE, 3), `${J(x, '은', '는')} 공간에서 일정한 크기를 차지하는 입체도형이고, 나머지는 평면도형이에요.`); },
    3: () => { const cut = pick(['직육면체', '삼각기둥', '오각기둥', '육각기둥']), k = R(0, 2), W = sample(['삼각기둥', '사각기둥', '오각기둥', '육각기둥', '칠각기둥', '팔각기둥', '직육면체', '정육면체', '원기둥'], 3);
      const q = '다음 입체도형 중 위와 아래에 있는 면이 서로 평행한 도형이 아닌 것은 어느 것일까요?';
      if (k === 0) { const x = pyr(R(3, 8)); return mk(q, x, W, `${J(x, '은', '는')} 위쪽이 한 점으로 모여서 아래에 있는 면과 평행한 면이 없어요. 나머지 도형은 위와 아래에 있는 면이 서로 평행해요.`); }
      const x = `${cut}의 윗부분을 비스듬히 잘라 내어 윗면이 한쪽으로 기울어진 도형`;
      return mk(q, x, W, `윗면이 기울어져 있으면 위와 아래에 있는 면 사이의 거리가 같지 않아서 두 면이 평행하지 않아요. 나머지 도형은 위와 아래에 있는 면이 서로 평행해요.`); },
    4: () => { const n = R(3, 8), m = R(3, 8);
      return mk('다음 중 각기둥은 어느 것일까요?', prismD(n), sample([BALL, pyrD(m), CONE, CYL, frusD(m)], 3),
        '각기둥은 두 밑면이 서로 평행하고 합동인 다각형이고, 옆면이 모두 직사각형인 입체도형이에요.'); },
    5: () => { const n = R(3, 8), sh = prism(n);
      if (Math.random() < 0.35) return mk(`${sh}의 겨냥도를 그리려고 해요. 실선과 점선으로 그려야 하는 모서리는 모두 몇 개일까요?`, `${3 * n}개`, gae(shuffle([2 * n, n + 2, 3 * n + 1, 3 * n - 1, 4 * n, n])),
        `겨냥도에는 보이는 모서리와 보이지 않는 모서리를 모두 그려요. ${sh}의 모서리는 ${n} × 3 = ${3 * n}(개)예요.`);
      const nm = sample(NAMES, 4), ws = ['보이는 모서리는 점선으로, 보이지 않는 모서리는 실선으로 그렸어요.', '모든 모서리를 실선으로 그렸어요.', '모든 모서리를 점선으로 그렸어요.', '보이는 모서리만 실선으로 그리고, 보이지 않는 모서리는 그리지 않았어요.'];
      return mk(`${sh}의 겨냥도를 그렸어요. 바르게 그린 사람은 누구일까요?`, `${nm[0]}: 보이는 모서리는 실선으로, 보이지 않는 모서리는 점선으로 그렸어요.`, sample(ws, 3).map((w, i) => `${nm[i + 1]}: ${w}`),
        `겨냥도는 보이는 모서리는 실선으로, 보이지 않는 모서리는 점선으로 나타내요. 바르게 그린 사람은 ${Y(nm[0])}.`); },
    6: () => { const n = R(3, 8);
      return mk(`옆면이 직사각형 ${n}개인 각기둥이 있어요. 이 각기둥에서 서로 평행하고 합동인 두 밑면은 어떤 모양일까요?`, P(n), sample(range(3, 9).filter(v => v !== n).map(P), 3),
        `각기둥의 옆면의 수는 한 밑면의 변의 수와 같아요. 옆면이 ${n}개이므로 서로 평행한 두 밑면은 ${P(n)} 모양이에요.`); },
    7: () => { const n = R(3, 5), top = LET.slice(0, n), bot = LET.slice(n, 2 * n), sh = prism(n), k = R(0, 2);
      const side = range(0, n - 1).map(i => { const j = (i + 1) % n; return `면 ${top[i]}${top[j]}${bot[j]}${bot[i]}`; }), base = [`면 ${top}`, `면 ${bot}`];
      const head = `${sh}의 한 밑면은 ${P(n)} ${top}, 다른 밑면은 ${P(n)} ${bot}이고, 꼭짓점 ${top.split('').join(', ')}은 차례로 꼭짓점 ${bot.split('').join(', ')}과 모서리로 이어져 있어요.`;
      const E = `각기둥에서 두 밑면과 만나는 면을 옆면이라고 해요. 옆면은 ${side.join(', ')}의 ${n}개이고 모두 직사각형이에요.`;
      if (k === 0) return mk(`${head}\n이 ${sh}에서 옆면은 모두 몇 개일까요?`, `${n}개`, gae(shuffle([2, n + 2, 2 * n, 3 * n, n + 1, n - 1])), E);
      const ok = pick(base);
      return mk(`${head}\n이 ${sh}에서 ${k === 1 ? '옆면이 아닌 것' : '밑면인 것'}은 어느 것일까요?`, ok, sample(side, 3), `${E} ${ok}은 밑면이에요.`); },
    8: () => { const n = R(3, 8), m = pick(range(3, 8).filter(v => v !== n));
      return mk(`다음 중 ${J(prism(n), '은', '는')} 어느 것일까요?`, prismD(n), sample([prismD(m), pyrD(n), frusD(n), CYL, pyrD(m)], 3),
        `${J(prism(n), '은', '는')} 위와 아래에 있는 면이 서로 평행하고 합동인 ${P(n)}이고, 옆면이 직사각형 ${n}개인 입체도형이에요.`); },
    9: () => { const n = R(3, 10), k = R(0, 1), E = '각기둥의 이름은 밑면의 모양에 따라 정해져요.';
      if (k === 0) return mk('각기둥의 이름은 무엇에 따라 정해질까요?', '밑면의 모양', sample(['옆면의 모양', '밑면의 수', '높이', '밑면의 크기', '모서리의 길이', '옆면의 크기'], 3), E);
      return mk(`밑면의 모양이 ${P(n)}인 각기둥의 이름은 무엇일까요?`, prism(n), [pyr(n), ...shuffle([prism(n === 10 ? 8 : n + 1), prism(n === 3 ? 5 : n - 1), P(n)])], `${E} 밑면이 ${P(n)}이므로 ${Y(prism(n))}.`); },
    10: heightQ([4], '두 밑면을 잇는'),
    11: heightQ([5, 6], '두 밑면에 수직인'),
    12: () => tf('각기둥에 대한 설명으로', ['(면의 수) = (한 밑면의 변의 수) + 2', '(모서리의 수) = (한 밑면의 변의 수) × 3', '(꼭짓점의 수) = (한 밑면의 변의 수) × 2'],
      ['(면의 수) = (한 밑면의 변의 수) + 3', '(면의 수) = (한 밑면의 변의 수) × 2', '(모서리의 수) = (한 밑면의 변의 수) × 4', '(모서리의 수) = (한 밑면의 변의 수) + 3', '(꼭짓점의 수) = (한 밑면의 변의 수) × 3', '(꼭짓점의 수) = (한 밑면의 변의 수) + 2', '(면의 수) = (한 밑면의 변의 수) + 1', '(모서리의 수) = (한 밑면의 변의 수) × 2'],
      () => '각기둥에서 (면의 수) = (한 밑면의 변의 수) + 2, (모서리의 수) = (한 밑면의 변의 수) × 3, (꼭짓점의 수) = (한 밑면의 변의 수) × 2예요.'),
    13: () => { const el = pick(['면', '모서리', '꼭짓점']), F = { 면: '+ 2', 모서리: '× 3', 꼭짓점: '× 2' }, f = o => `(밑면의 변의 수) ${o}`;
      if (Math.random() < 0.5) return mk(`각기둥의 ${el}의 수를 구하는 식으로 알맞은 것은 어느 것일까요?`, f(F[el]), shuffle(['+ 4', '− 2', '× 2', '÷ 2', '× 3', '+ 2', '+ 1', '× 4']).map(f),
        `각기둥에서 ${el}의 수는 ${J(f(F[el]), '으로', '로')} 구해요.`);
      const n = R(3, 10), v = PRV(n)[el];
      return mk(`한 밑면의 변의 수가 ${n}개인 각기둥의 ${J(el, '은', '는')} 모두 몇 개일까요?`, `${v}개`, gae(shuffle([n + 2, 3 * n, 2 * n, n + 1, 4 * n, n])),
        `각기둥의 ${el}의 수는 ${Y(f(F[el]))}. ${n} ${F[el]} = ${v}(개)`); },
    14: () => { const sh = prism(R(3, 8)), E = `각기둥의 모서리를 잘라서 펼쳐 놓은 그림을 각기둥의 전개도라고 해요.`;
      return mk(Math.random() < 0.5 ? `${sh}의 모서리를 잘라서 펼쳐 놓은 그림을 무엇이라고 할까요?` : `「${sh}의 모서리를 잘라서 평면 위에 펼쳐 놓은 그림을 ${sh}의 □라고 해요.」\n□ 안에 알맞은 말은 어느 것일까요?`,
        '전개도', sample(['면', '선', '꼭짓점', '각기둥', '겨냥도', '밑면', '옆면'], 3), E); },
    15: () => { const n = R(3, 8), q = Math.random() < 0.5 ? `직사각형 ${n}개가 옆으로 한 줄로 이어져 있고, 그 줄의 위와 아래에 ${P(n)}이 1개씩 붙어 있는 전개도가 있어요.` : `합동인 ${P(n)} 2개와 직사각형 ${n}개로 이루어진 전개도가 있어요.`;
      return mk(`${q}\n이 전개도를 접어서 만들 수 있는 입체도형의 이름은 무엇일까요?`, prism(n), shuffle([n - 1, n + 1, n + 2, n - 2].filter(v => v >= 3).map(prism).concat([pyr(n), pyr(n + 1)])),
        `옆면의 모양이 직사각형이므로 각기둥이에요. 밑면의 모양이 ${P(n)}이고 2개이므로 ${Y(prism(n))}.`); },
    16: () => { const n = R(3, 8), sh = prism(n), hor = Math.random() < 0.5, first = Math.random() < 0.5;
      const [line, s1, a, b, sa, sb] = hor ? ['옆으로', '위와 아래', '맨 왼쪽', '맨 오른쪽', '왼쪽', '오른쪽'] : ['위아래로', '왼쪽과 오른쪽', '맨 위', '맨 아래', '위쪽', '아래쪽'];
      const [o1, o2] = hor ? ['위쪽', '아래쪽'] : ['왼쪽', '오른쪽'], seg = (w, s) => `${w} 직사각형의 ${s} 변`;
      const from = first ? seg(a, sa) : seg(b, sb), ans = first ? seg(b, sb) : seg(a, sa);
      return mk(`${sh}의 전개도예요. 옆면인 직사각형 ${n}개가 ${line} 한 줄로 이어져 있고, 밑면인 ${P(n)} 2개는 그 줄의 ${s1}에 1개씩 붙어 있어요.\n이 전개도를 접어 ${J(sh, '을', '를')} 만들 때, ${from}과 맞닿는 선분은 어느 것일까요?`, ans,
        shuffle([first ? seg(a, sb) : seg(b, sa), first ? seg(b, sa) : seg(a, sb), seg(a, o1), seg(b, o2), seg(b, o1), seg(a, o2)]),
        `전개도를 접으면 한 줄로 이어진 옆면이 빙 둘러 이어져요. 그래서 ${from}은 ${ans}과 맞닿아요.`); },
    17: () => { const w = sample(range(5, 9), 3), h = pick(range(10, 15)), k = R(0, 2), j = pick([0, 1, 2].filter(v => v !== k)), m = 3 - k - j, top = i => `왼쪽에서 ${ORD[i + 1]} 직사각형의 위쪽 변`, low = i => `왼쪽에서 ${ORD[i + 1]} 직사각형의 아래쪽 변`;
      return mk(`삼각기둥의 전개도예요. 옆면인 직사각형 3개가 옆으로 한 줄로 이어져 있고, 직사각형의 가로는 왼쪽부터 차례로 ${w.map(v => `${v} cm`).join(', ')}, 세로는 모두 ${h} cm예요. 한 밑면인 삼각형은 왼쪽에서 ${ORD[k + 1]} 직사각형의 위쪽 변에 붙어 있어요.\n이 전개도를 접어 삼각기둥을 만들 때, 위쪽에 붙은 삼각형의 변 중 길이가 ${w[j]} cm인 변과 맞닿는 선분은 어느 것일까요?`,
        top(j), shuffle([top(m), low(j), low(k), low(m), '맨 왼쪽 직사각형의 왼쪽 변']),
        `전개도를 접었을 때 맞닿는 선분은 길이가 같아요. 위쪽 밑면의 ${w[j]} cm인 변은 가로가 ${w[j]} cm인 ${top(j)}과 맞닿아요.`); },
    18: drawQ([3, 5]),
    19: drawQ([4, 6]),
    20: () => { const n = R(3, 8), m = pick(range(3, 8).filter(v => v !== n));
      return mk('다음 중 각뿔은 어느 것일까요?', pyrD(n), sample([prismD(m), CYL, BALL, frusD(m), prismD(n)], 3),
        '각뿔은 밑면이 다각형이고 옆면이 모두 삼각형인 입체도형이에요.'); },
    21: () => { const n = R(3, 8), p = P(n);
      return mk('다음 중 각뿔은 어느 것일까요?', `밑에 놓인 면이 ${p}이고, 옆으로 둘러싼 면이 모두 삼각형인 입체도형`,
        sample([`위와 아래에 있는 면이 합동인 ${p}이고, 옆으로 둘러싼 면이 모두 직사각형인 입체도형`, '밑에 놓인 면이 원이고, 옆으로 둘러싼 면이 굽은 면인 뾰족한 입체도형', `위와 아래에 있는 면이 크기가 다른 ${p}이고, 옆으로 둘러싼 면이 모두 사다리꼴인 입체도형`,
          '위와 아래에 있는 면이 크기가 다른 원이고, 옆으로 둘러싼 면이 굽은 면인 입체도형', '위와 아래에 있는 면이 합동인 원이고, 옆으로 둘러싼 면이 굽은 면인 입체도형'], 3),
        '각뿔은 밑에 놓인 면이 다각형이고 옆으로 둘러싼 면이 모두 삼각형인 입체도형이에요.'); },
    22: () => { const n = R(3, 8), name = Math.random() < 0.4 ? '각뿔' : pyr(n);
      return mk(`${name}의 옆면은 어떤 모양일까요?`, '삼각형', sample(['사각형', '오각형', '육각형', '칠각형', '직사각형', '원', '사다리꼴'], 3), `각뿔의 옆면은 모두 삼각형이에요.`); },
    23: () => tf('각뿔에 대한 설명으로', ['각뿔의 옆면은 모두 삼각형이에요.', '각뿔의 밑면은 1개예요.', '각뿔의 밑면은 다각형이에요.', '각뿔의 옆면은 모두 한 점에서 만나요.', '각뿔의 옆면의 수는 밑면의 변의 수와 같아요.'],
      ['각뿔의 옆면은 모두 직사각형이에요.', '각뿔의 밑면은 2개예요.', '각뿔의 옆면은 모두 사각형이에요.', '각뿔의 밑면은 항상 삼각형이에요.', '각뿔의 옆면끼리는 서로 평행해요.', '각뿔의 옆면은 항상 3개예요.'],
      () => '각뿔에서 밑면과 만나는 면을 옆면이라고 해요. 각뿔의 밑면은 다각형 1개이고, 옆면은 모두 삼각형이며 밑면의 변의 수만큼 있어요.'),
    24: () => { const [n, m] = sample(range(4, 8), 2), pd = k => `밑면이 ${P(k)} 2개, 옆면이 직사각형 ${k}개인 도형`, yd = k => `밑면이 ${P(k)} 1개, 옆면이 삼각형 ${k}개인 도형`, isP = Math.random() < 0.5;
      const ok = isP ? `${pd(n)} → ${prism(n)}` : `${yd(n)} → ${pyr(n)}`;
      return mk('입체도형과 이름을 바르게 짝 지은 것은 어느 것일까요?', ok,
        sample([`굽은 면으로만 둘러싸인 공 모양의 도형 → 원`, `${yd(m)} → 삼각뿔`, `${pd(m)} → ${pyr(m)}`, `${yd(m)} → ${prism(m)}`, `${isP ? yd(n) : pd(n)} → ${isP ? prism(n) : pyr(n)}`], 3),
        isP ? `밑면이 ${P(n)}이고 옆면이 직사각형이므로 ${Y(prism(n))}.` : `밑면이 ${P(n)}이고 옆면이 삼각형이므로 ${Y(pyr(n))}. 각기둥과 각뿔의 이름은 밑면의 모양에 따라 정해져요.`); },
    25: () => { const n = R(4, 7), S = ['㉠', '㉡', '㉢', '㉣'], roles = shuffle(['옆면이 모두 만나는 점', '밑면에만 있는 점', '밑면과 옆면이 만나는 선분', '옆면과 옆면이 만나는 선분']), ai = roles.indexOf('옆면이 모두 만나는 점'), oth = shuffle(S.filter((_, i) => i !== ai));
      return mk(`밑면이 ${P(n)}인 각뿔의 네 부분에 기호를 붙였어요.\n${roles.map((r, i) => `${S[i]}: ${r}`).join('\n')}\n이 입체도형의 이름과 각뿔의 꼭짓점을 바르게 짝 지은 것은 어느 것일까요?`, `${pyr(n)}, ${S[ai]}`,
        shuffle([`${pyr(n)}, ${oth[0]}`, `${pyr(n)}, ${oth[1]}`, `삼각뿔, ${S[ai]}`, `${pyr(n + 1)}, ${S[ai]}`, `${prism(n)}, ${S[ai]}`, `${pyr(n - 1)}, ${oth[2]}`]),
        `각뿔의 이름은 밑면의 모양에 따라 정해지므로 ${Y(pyr(n))}. 각뿔의 꼭짓점은 옆면이 모두 만나는 점인 ${S[ai]}이에요.`); },
    26: () => { const n = R(4, 5), B = 'ㄴㄷㄹㅁㅂ'.slice(0, n), i = R(0, n - 1), j = (i + 1) % n, [b1, b2] = sample(B.split(''), 2), sideF = `면 ㄱ${B[i]}${B[j]}`;
      const TR = [`꼭짓점 → 점 ${b1}`, `옆면 → ${sideF}`, `모서리 → 선분 ㄱ${b2}`, `밑면 → 면 ${B}`, '각뿔의 꼭짓점 → 점 ㄱ', `모서리 → 선분 ${B[i]}${B[j]}`];
      const FA = [`각뿔의 꼭짓점 → 점 ${b1}`, `각뿔의 꼭짓점 → 점 ${b2}`, `밑면 → ${sideF}`, `옆면 → 면 ${B}`];
      return tf(`꼭대기의 뾰족한 점이 ㄱ이고, 바닥에 놓인 면이 ${P(n)} ${B}인 ${J(pyr(n), '이', '가')} 있어요.\n이 각뿔의 각 부분을`, TR, FA,
        () => `각뿔의 꼭짓점은 옆면이 모두 만나는 점 ㄱ이에요. 밑면은 면 ${B}이고, 옆면은 ${sideF}처럼 점 ㄱ을 지나는 삼각형이에요.`, ['바르게 짝 지은', '잘못 짝 지은']); },
    27: () => { const n = R(3, 8); return pyrCount(n, `옆면이 삼각형 ${n}개인 각뿔`, ['면', '모서리', '꼭짓점']); },
    28: () => { const n = R(3, 8); return pyrCount(n, pyr(n), pick([['면', '꼭짓점', '모서리'], ['꼭짓점', '면', '모서리'], ['모서리', '면', '꼭짓점'], ['꼭짓점', '모서리', '면']])); },
    29: () => { const n1 = R(3, 8), n2 = R(3, 8), g = Math.random() < 0.4, A = g ? '각기둥' : prism(n1), B = g ? '각뿔' : pyr(n2), pf = Math.random() < 0.5;
      const ans = pf ? '직사각형, 삼각형' : '삼각형, 직사각형', rev = pf ? '삼각형, 직사각형' : '직사각형, 삼각형';
      return mk(`${pf ? A : B}의 옆면과 ${pf ? B : A}의 옆면의 모양을 차례로 바르게 짝 지은 것은 어느 것일까요?`, ans,
        [rev, ...shuffle(['삼각형, 삼각형', '직사각형, 직사각형', '사다리꼴, 삼각형', '삼각형, 사다리꼴', '직사각형, 사다리꼴', '사다리꼴, 직사각형'])],
        '각기둥의 옆면은 직사각형 모양이고, 각뿔의 옆면은 삼각형 모양이에요.'); },
    30: () => { const n = R(3, 8), A = prism(n), B = pyr(n), same = ['밑면의 모양', '옆면의 수', '밑면의 변의 수'], diff = ['밑면의 수', '옆면의 모양', '꼭짓점의 수', '모서리의 수', '면의 수'];
      const E = `${J(A, '과', '와')} ${J(B, '은', '는')} 밑면의 모양이 모두 ${P(n)}이고 옆면이 모두 ${n}개예요. 하지만 밑면은 2개와 1개, 옆면은 직사각형과 삼각형, 꼭짓점은 ${2 * n}개와 ${n + 1}개로 서로 달라요.`;
      if (Math.random() < 0.6) return mk(`${J(A, '과', '와')} ${B}에서 서로 같은 것은 어느 것일까요?`, pick(same.slice(0, 2)), sample(diff, 3), E);
      return mk(`${J(A, '과', '와')} ${B}에서 서로 다른 것은 어느 것일까요?`, pick(diff), same, E); }
  };
  // ===== 그림으로 내는 유형 (원본이 그림 문제인 것) — 그림은 g612_ 이름으로 더해요 =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, OL, f1 } = FIG.h;
  const RED = '#e5484d', BLUE = '#1d5fbf', GA = '가나다라', L14 = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', SIZE = { big: [240, 190], wide: [150, 118], '': [100, 100] };
  const sg = (a, b, sw = 2.4, dash = '', col = OL) => `<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const pg = (pts, fill) => `<polygon points="${FIG.h.P(pts)}" fill="${fill}" stroke="none"/>`;
  const lab = (p, s, size = 15, fill = OL, anchor = 'middle') => `<text x="${f1(p[0])}" y="${f1(p[1] + size * 0.36)}" text-anchor="${anchor}" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ctr = ps => [ps.reduce((s, q) => s + q[0], 0) / ps.length, ps.reduce((s, q) => s + q[1], 0) / ps.length];
  const arrow = (s, t) => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1, u = [(t[0] - s[0]) / l, (t[1] - s[1]) / l], n = [-u[1], u[0]], q = [t[0] - u[0] * 9, t[1] - u[1] * 9];
    return sg(s, q, 2, '', RED) + `<polygon points="${FIG.h.P([t, [q[0] + n[0] * 4.2, q[1] + n[1] * 4.2], [q[0] - n[0] * 4.2, q[1] - n[1] * 4.2]])}" fill="${RED}"/>`; };
  // ---- 입체도형을 공간의 점으로 만들고, 비스듬히 위에서 본 모습(겨냥도)으로 그려요. 보이는 면과 만나지 않는 모서리는 점선이에요
  // 종류: p3~p6 각기둥, q4 밑면이 직사각형이 아닌 사각기둥, b 직육면체, l3 눕힌 삼각기둥, c3~c6 윗면을 비스듬히 자른 기둥, f3~f6 각뿔대, y3~y6 각뿔, v3~v6 뒤집힌 각뿔
  const SN = 0.42, CS = 0.9075, ROT = { 3: 75, 4: 20, 5: 54, 6: 10 }, rad = d => d * Math.PI / 180;
  const ring = (n, r, z) => range(0, n - 1).map(k => [r * Math.cos(rad(ROT[n] + 360 * k / n)), r * Math.sin(rad(ROT[n] + 360 * k / n)), z]);
  const flat = (pts, z) => pts.map(([x, y]) => [x, y, z]), sidesOf = n => range(0, n - 1).map(i => [i, (i + 1) % n, n + (i + 1) % n, n + i]);
  const QUAD = [[0.95, 0.35], [-0.35, 0.9], [-0.95, -0.2], [0.45, -0.8]], BOXB = [[0.95, 0.6], [-0.95, 0.6], [-0.95, -0.6], [0.95, -0.6]].map(([x, y]) => [x * Math.cos(rad(20)) - y * Math.sin(rad(20)), x * Math.sin(rad(20)) + y * Math.cos(rad(20))]);
  const solidOf = kind => { const t = kind[0], n = t === 'b' || t === 'q' ? 4 : +kind.slice(1) || 4, up = range(0, n - 1), dn = range(n, 2 * n - 1), PF = [up, dn, ...sidesOf(n)], YF = [up, ...up.map(i => [i, (i + 1) % n, n])];
    if (t === 'q') return { V: [...flat(QUAD, 1.7), ...flat(QUAD, 0)], F: PF };
    if (t === 'b') return { V: [...flat(BOXB, 1.25), ...flat(BOXB, 0)], F: PF };
    if (t === 'f') return { V: [...ring(n, 0.5, 1.5), ...ring(n, 1, 0)], F: PF };
    if (t === 'c') return { V: [...ring(n, 1, 0).map(([x, y]) => [x, y, 1.95 - 0.5 * (x + 1)]), ...ring(n, 1, 0)], F: PF };
    if (t === 'y') return { V: [...ring(n, 1, 0), [0, 0, 2.3]], F: YF };
    if (t === 'v') return { V: [...ring(n, 1, 2), [0, 0, 0]], F: YF };
    if (t === 'l') { const tri = [[-0.8, 0], [0.8, 0], [0.1, 1.2]], c = Math.cos(rad(50)), s = Math.sin(rad(50)), end = tt => tri.map(([u, v]) => [u * c - tt * s, u * s + tt * c, v]); return { V: [...end(1.3), ...end(-1.3)], F: [[0, 1, 2], [3, 4, 5], ...sidesOf(3)] }; }
    return { V: [...ring(n, 1, 1.9), ...ring(n, 1, 0)], F: PF }; };
  // bx: 그릴 칸 [x, y, w, h], sm: 작은 그림(선을 가늘게), st: 겨냥도 선 긋는 법(없으면 바르게. s 모두 실선, d 모두 점선, x 실선·점선 바꿈, n 보이지 않는 모서리 안 그림)
  const draw = (S, bx, sm, st = '') => { const { V, F } = S, c3 = [0, 1, 2].map(a => V.reduce((s, p) => s + p[a], 0) / V.length);
    const nrm = F.map(f => { let n = [0, 0, 0]; f.forEach((i, t) => { const p = V[i], q = V[f[(t + 1) % f.length]]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); });
      const fc = [0, 1, 2].map(a => f.reduce((s, i) => s + V[i][a], 0) / f.length); if ((fc[0] - c3[0]) * n[0] + (fc[1] - c3[1]) * n[1] + (fc[2] - c3[2]) * n[2] < 0) n = n.map(v => -v); const l = Math.hypot(n[0], n[1], n[2]); return n.map(v => v / l); });
    const vis = nrm.map(n => n[1] * CS + n[2] * SN > 1e-6), raw = V.map(p => [p[0], p[1] * SN - p[2] * CS]), xs = raw.map(p => p[0]), ys = raw.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), bw = Math.max(...xs) - x0, bh = Math.max(...ys) - y0;
    const s = Math.min(bx[2] / bw, bx[3] / bh), ox = bx[0] + (bx[2] - bw * s) / 2, oy = bx[1] + (bx[3] - bh * s) / 2, P = raw.map(p => [ox + (p[0] - x0) * s, oy + (p[1] - y0) * s]);
    const em = new Map(); F.forEach((f, fi) => f.forEach((i, t) => { const j = f[(t + 1) % f.length], key = i < j ? `${i}-${j}` : `${j}-${i}`; if (!em.has(key)) em.set(key, { a: Math.min(i, j), b: Math.max(i, j), fs: [] }); em.get(key).fs.push(fi); }));
    const E = [...em.values()].map(e => ({ ...e, vis: e.fs.some(fi => vis[fi]) })), sw = sm ? 2.1 : 2.5, dw = sm ? 1.5 : 1.9, da = sm ? '3.6 3.2' : '6 5';
    let b = '', hid = '', sol = '';
    F.forEach((f, fi) => { if (vis[fi]) b += pg(f.map(i => P[i]), st ? '#fff' : nrm[fi][2] > 0.9 ? '#f7fafd' : nrm[fi][0] > 0.35 ? '#d3deea' : nrm[fi][0] < -0.35 ? '#ffffff' : '#e6edf5'); });
    E.forEach(e => { const solid = st === 's' ? true : st === 'd' ? false : st === 'x' ? !e.vis : e.vis; if (st === 'n' && !e.vis) return; if (solid) sol += sg(P[e.a], P[e.b], sw); else hid += sg(P[e.a], P[e.b], dw, da); });
    return { b: b + hid + sol, P, E, vis, nrm, c: ctr(P) }; };
  // 굽은 면이 있는 도형: cyl 원기둥, cone 원뿔, ball 구, tcone 원뿔대
  const ROUND = { cyl: (cx, t, b, rx, ry) => `M${cx - rx} ${t} V${b} A${rx} ${ry} 0 0 0 ${cx + rx} ${b} V${t} Z|${rx}`, tcone: (cx, t, b, rx, ry) => `M${f1(cx - rx * 0.5)} ${t} L${cx - rx} ${b} A${rx} ${ry} 0 0 0 ${cx + rx} ${b} L${f1(cx + rx * 0.5)} ${t} Z|${f1(rx * 0.5)}`, cone: (cx, t, b, rx, ry) => `M${cx - rx} ${b} L${cx} ${f1(t - ry)} L${cx + rx} ${b} A${rx} ${ry} 0 0 1 ${cx - rx} ${b} Z|0` };
  const round = (kind, bx, sm) => { const sw = sm ? 2.1 : 2.5, dw = sm ? 1.5 : 1.9, da = sm ? '3.6 3.2' : '6 5', cx = f1(bx[0] + bx[2] / 2), st = `stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"`, ds = `fill="none" stroke="${OL}" stroke-width="${dw}" stroke-dasharray="${da}"`;
    if (kind === 'ball') { const r = f1(Math.min(bx[2], bx[3]) * 0.46), cy = f1(bx[1] + bx[3] / 2), ry = f1(r * 0.3);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e6edf5" ${st}/><path d="M${f1(cx - r)} ${cy} A${r} ${ry} 0 0 0 ${f1(+cx + +r)} ${cy}" fill="none" stroke="${OL}" stroke-width="${dw}"/><path d="M${f1(cx - r)} ${cy} A${r} ${ry} 0 0 1 ${f1(+cx + +r)} ${cy}" ${ds}/>`; }
    const rx = f1(Math.min(bx[2] * 0.4, bx[3] * 0.33)), ry = f1(rx * 0.36), hh = Math.min(bx[3], rx * 3.1), t = f1(bx[1] + (bx[3] - hh) / 2 + +ry), b = f1(bx[1] + (bx[3] + hh) / 2 - ry), [d, r2] = ROUND[kind](+cx, t, b, +rx, +ry).split('|');
    return `<path d="${d}" fill="#e6edf5" ${st}/>${+r2 ? `<ellipse cx="${cx}" cy="${t}" rx="${r2}" ry="${f1(r2 * 0.36)}" fill="#f7fafd" ${st}/>` : ''}<path d="M${f1(cx - rx)} ${b} A${rx} ${ry} 0 0 1 ${f1(+cx + +rx)} ${b}" ${ds}/>`; };
  const solid = (kind, bx, sm, st) => /^(cyl|cone|ball|tcone)$/.test(kind) ? round(kind, bx, sm) : draw(solidOf(kind), bx, sm, st).b;
  // ---- 입체도형 한 개. cls: '' 보기용, wide, big / st: 겨냥도 선 긋는 법
  FIG.add('g612_sol', (kind, cls = '', st = '') => { const [W, H] = SIZE[cls] || SIZE[''], m = cls === 'big' ? 16 : 7; return svg(W, H, solid(kind, [m, m, W - 2 * m, H - 2 * m], cls !== 'big', st), cls); });
  // ---- 입체도형 여러 개를 한 줄로 놓고 가, 나, 다, 라 이름을 붙여요
  FIG.add('g612_row', (...ks) => { const cw = 82, W = cw * ks.length, H = 122; return svg(W, H, ks.map((k, i) => lab([cw * i + cw / 2, 13], GA[i], 16) + solid(k, [cw * i + 9, 28, cw - 18, H - 36], true)).join(''), 'big'); });
  // ---- 꼭짓점 이름을 붙인 입체도형. 이름은 모서리가 지나지 않는 쪽에 놓아요
  const vlab = (D, i, s, dist = 13, size = 15) => { const p = D.P[i], inc = D.E.filter(e => e.a === i || e.b === i).map(e => { const q = D.P[e.a === i ? e.b : e.a]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }), out = Math.atan2(p[1] - D.c[1], p[0] - D.c[0]);
    let best = 0, bs = -9; for (let t = 0; t < 24; t++) { const a = t * Math.PI / 12, dm = Math.min(...inc.map(v => Math.abs(Math.atan2(Math.sin(a - v), Math.cos(a - v))))), sc = Math.min(dm, 0.95) + 0.3 * Math.cos(a - out); if (sc > bs) { bs = sc; best = a; } }
    return lab([p[0] + dist * Math.cos(best), p[1] + dist * Math.sin(best)], s, size); };
  FIG.add('g612_lab', (kind, letters) => { const D = draw(solidOf(kind), [44, 26, 152, 138], false); return svg(240, 190, D.b + [...String(letters)].map((ch, i) => D.P[i] ? vlab(D, i, ch) : '').join(''), 'big'); });
  // ---- 모서리의 길이를 적은 각기둥. lens: 밑면의 변의 길이(변 차례대로, '_'로 나눔), hl: 높이
  FIG.add('g612_len', (kind, lens, hl) => { const S = solidOf(kind), n = S.V.length / 2, D = draw(S, [58, 26, 118, 134], false), Ls = String(lens).split('_'); let b = D.b;
    Ls.forEach((t, i) => { if (!t) return; const j = (i + 1) % n, front = D.vis[2 + i], p = D.P[front ? n + i : i], q = D.P[front ? n + j : j], m = mid(p, q), c = ctr(D.P.slice(front ? n : 0, front ? 2 * n : n)); let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const l = Math.hypot(nx, ny) || 1; if ((m[0] - c[0]) * nx + (m[1] - c[1]) * ny < 0) { nx = -nx; ny = -ny; }
      const ux = nx / l, uy = ny / l; b += lab([m[0] + ux * 8, m[1] + uy * 12], `${t} cm`, 13, BLUE, ux > 0.35 ? 'start' : ux < -0.35 ? 'end' : 'middle'); });
    const r = range(0, n - 1).reduce((bi, i) => D.P[i][0] > D.P[bi][0] ? i : bi, 0), hm = mid(D.P[r], D.P[n + r]);
    return svg(240, 190, b + lab([hm[0] + 7, hm[1]], `${hl} cm`, 13, RED, 'start'), 'big'); });
  // ---- 각뿔의 네 곳을 화살표로 가리켜요. 위에서부터 각뿔의 꼭짓점, 옆면끼리 만나는 모서리, 밑면의 꼭짓점, 밑면의 모서리. perm: 그 차례로 붙일 기호 번호(0 ㉠ … 3 ㉣)
  FIG.add('g612_parts', (n, perm) => { n = +n; const D = draw(solidOf('y' + n), [62, 24, 116, 128], false), P = D.P, A = P[n], bs = range(0, n - 1), rt = bs.reduce((x, i) => P[i][0] > P[x][0] ? i : x, 0), lf = bs.reduce((x, i) => P[i][0] < P[x][0] ? i : x, 0);
    const fe = bs.filter(i => i !== lf && (i + 1) % n !== lf).reduce((x, i) => x < 0 || P[i][1] + P[(i + 1) % n][1] > P[x][1] + P[(x + 1) % n][1] ? i : x, -1), em = mid(P[fe], P[(fe + 1) % n]), sm = mid(A, P[rt]);
    const T = [[A, [A[0] + 40, A[1] + 4], 12], [sm, [sm[0] + 38, sm[1] - 12], 12], [P[lf], [P[lf][0] - 34, P[lf][1] + 8], -12], [em, [em[0] + 8, em[1] + 30], 12]];
    return svg(240, 190, D.b + T.map(([t, s, dx], i) => arrow(s, [t[0] + (s[0] - t[0]) * 0.08, t[1] + (s[1] - t[1]) * 0.08]) + lab([s[0] + dx, s[1] + (i === 3 ? 2 : 0)], '㉠㉡㉢㉣'[+String(perm)[i]], 17)).join(''), 'big'); });
  // ---- 각기둥의 전개도. m: 밑면의 변의 수, ws: 옆면(직사각형)의 가로('_'로 나눔), h: 옆면의 세로, k: 위쪽 밑면이 붙는 옆면 번호, j: 아래쪽 밑면이 붙는 옆면 번호
  // mode: one 밑면 1개뿐, same 밑면 2개가 모두 위쪽(k, j번 옆면)에 붙음 / lb: 1이면 점 이름(ㄱ, ㄴ, …)을 붙여요. 접는 선은 점선, 자른 선은 실선
  FIG.add('g612_net', (m, wstr, h, k, j, cls = '', mode = '', lb = '') => { m = +m; h = +h; k = +k; j = +j; const ws = String(wstr).split('_').map(Number), cnt = ws.length, X = [0]; ws.forEach(w => X.push(X[X.length - 1] + w));
    const on = (i, dir) => { const y = dir < 0 ? 0 : h, A = [X[i], y], B = [X[i + 1], y], w = ws[i]; let Q = [];
      if (m === 4) { const hh = ws[(i + 1) % cnt]; Q = [[B[0], y + dir * hh], [A[0], y + dir * hh]]; }
      else if (m === 3 && cnt === 3) { const r1 = ws[(i + 1) % 3], r2 = ws[(i + 2) % 3], d = (w * w + r2 * r2 - r1 * r1) / (2 * w); Q = [[A[0] + d, y + dir * Math.sqrt(Math.max(r2 * r2 - d * d, 0.01))]]; }
      else { let p = B; for (let t = 1; t <= m - 2; t++) { p = [p[0] + w * Math.cos(t * 2 * Math.PI / m), p[1] + dir * w * Math.sin(t * 2 * Math.PI / m)]; Q.push(p); } }
      return { i, dir, pts: [A, B, ...Q] }; };
    const polys = mode === 'one' ? [on(k, -1)] : mode === 'same' ? [on(k, -1), on(j, -1)] : [on(k, -1), on(j, 1)], all = [[0, 0], [X[cnt], h], ...polys.flatMap(p => p.pts)], [W, H] = SIZE[cls] || SIZE[''], small = cls !== 'big', mg = +lb ? 22 : small ? 7 : 12;
    const ax = all.map(p => p[0]), ay = all.map(p => p[1]), mx = Math.min(...ax), my = Math.min(...ay), bw = Math.max(...ax) - mx, bh = Math.max(...ay) - my, u = Math.min((W - 2 * mg) / bw, (H - 2 * mg) / bh), ox = (W - bw * u) / 2, oy = (H - bh * u) / 2, tr = p => [ox + (p[0] - mx) * u, oy + (p[1] - my) * u];
    const sw = small ? 2.1 : 2.5, dw = small ? 1.5 : 1.9, da = small ? '3.5 3' : '5 4', att = dir => polys.filter(p => p.dir === dir).map(p => p.i); let b = '', dsh = '', sol = '';
    ws.forEach((w, i) => { b += pg([[X[i], 0], [X[i + 1], 0], [X[i + 1], h], [X[i], h]].map(tr), '#fff8dc'); if (i) dsh += sg(tr([X[i], 0]), tr([X[i], h]), dw, da);
      if (!att(-1).includes(i)) sol += sg(tr([X[i], 0]), tr([X[i + 1], 0]), sw); if (!att(1).includes(i)) sol += sg(tr([X[i], h]), tr([X[i + 1], h]), sw); });
    sol += sg(tr([0, 0]), tr([0, h]), sw) + sg(tr([X[cnt], 0]), tr([X[cnt], h]), sw);
    polys.forEach(p => { const q = p.pts.map(tr); b += pg(q, '#ffeebb'); dsh += sg(q[0], q[1], dw, da); for (let t = 1; t < q.length; t++) sol += sg(q[t], q[(t + 1) % q.length], sw); });
    if (+lb) { const nf = m - 2, off = (p, c, d = 12) => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return [p[0] + (p[0] - c[0]) / l * d, p[1] + (p[1] - c[1]) / l * d]; };
      polys.forEach(p => { const q = p.pts.map(tr), c = ctr(q); for (let t = 1; t <= nf; t++) sol += lab(off(q[1 + t], c), L14[(p.dir < 0 ? 0 : nf + 2 * (cnt + 1)) + nf - t], 14); });
      for (let i = 0; i <= cnt; i++) { const dx = (a, s) => a.includes(i) ? -8 : a.includes(i - 1) ? 8 : i === 0 ? -s : i === cnt ? s : 0, T = tr([X[i], 0]), B = tr([X[i], h]);
        sol += lab([T[0] + dx(att(-1), 4), T[1] - 10], L14[nf + i], 14) + lab([B[0] + dx(att(1), 4), B[1] + 11], L14[nf + cnt + 1 + i], 14); } }
    return svg(W, H, b + dsh + sol, cls); });

  const sol = (k, cls = '', st = '') => fg('g612_sol', k, cls, st), netF = (m, ws, h, k, j, cls, mode = '', lb = '') => fg('g612_net', m, ws.join('_'), h, k, j, cls, mode, lb);
  const PLF = [['r3', '삼각형'], ['sq', '정사각형'], ['r5', '오각형'], ['r6', '육각형'], ['circle', '원'], ['rect', '직사각형'], ['trap', '사다리꼴'], ['para', '평행사변형'], ['rhom', '마름모']], plane = k => fg('shape', k, '#fbd9e3');
  const SOLK = ['p3', 'p5', 'p6', 'b', 'y3', 'y4', 'y5', 'y6', 'cyl', 'cone', 'ball', 'l3'];
  const FAR = { 3: [4, 5, 6], 4: [3, 6], 5: [3], 6: [3, 4] };   // 그림으로 보아도 뚜렷이 다른 밑면
  const netW = n => n === 3 ? pick([[2, 2, 2], [3, 4, 5], [4, 3, 3]]) : n === 4 ? pick([[3, 2, 3, 2], [2, 3, 2, 3], [2, 2, 2, 2]]) : Array(n).fill(1), netH = (n, ws) => n >= 5 ? pick([2, 2.4]) : Math.max(...ws) + pick([1, 2]);
  const okNet = (n, cls) => { const ws = netW(n); return netF(n, ws, netH(n, ws), R(0, n - 1), R(0, n - 1), cls); };
  // 각기둥의 높이 (10, 11번) — 밑면의 변과 높이를 적은 겨냥도
  const baseLens = n => { let s; do { s = sample(range(3, 12), n); } while (2 * Math.max(...s) >= s.reduce((a, b) => a + b, 0)); return s; };
  const lenFig = (n, s, h) => fg('g612_len', n === 4 ? 'q4' : 'p' + n, s.join('_'), h);
  const heightFig = ns => () => { const n = pick(ns), s = baseLens(n), h = pick(range(5, 15).filter(v => !s.includes(v)));
    return mk(`${prism(n)}의 높이는 몇 cm일까요?\n${lenFig(n, s, h)}`, `${h} cm`, shuffle(s).map(v => `${v} cm`),
      `각기둥의 높이는 두 밑면 사이의 거리예요. 두 밑면을 잇는 모서리의 길이가 높이와 같으므로 높이는 ${h} cm예요. ${s.map(v => `${v} cm`).join(', ')}는 밑면의 변의 길이예요.`); };
  // 전개도 그리기 (18, 19번) — 길이를 적은 각기둥을 보고 답하거나, 바르게 그린 전개도를 골라요
  const drawFig = ns => () => { const n = pick(ns), sh = prism(n);
    if (Math.random() < 0.5) { const s = baseLens(n), h = pick(range(5, 15).filter(v => !s.includes(v))), pr = (a, b, c) => `㉠ ${a}, ㉡ ${b}, ㉢ ${c}`;
      return mk(`그림과 같은 ${sh}의 전개도를 그리려고 해요.\n${lenFig(n, s, h)}\n「밑면이 ㉠개, 옆면이 ㉡개가 되도록 그리고, 밑면은 ${P(n)}, 옆면은 ㉢ 모양으로 그려요.」\n㉠, ㉡, ㉢에 알맞은 수와 말을 바르게 짝 지은 것은 어느 것일까요?`, pr(2, n, '직사각형'),
        shuffle([pr(1, n, '직사각형'), pr(2, n, '삼각형'), pr(2, n - 1, '직사각형'), pr(2, n + 1, '직사각형'), pr(n, 2, '직사각형'), pr(1, n, '삼각형'), pr(2, n - 1, '삼각형')]),
        `${J(sh, '은', '는')} 밑면이 2개, 옆면이 ${n}개예요. 밑면은 ${P(n)} 모양, 옆면은 직사각형 모양으로 그려요.`); }
    const ws = netW(n), h = netH(n, ws), k = R(0, n - 1), j = R(0, n - 1), k2 = (k + (n === 6 ? 3 : n === 3 ? 1 : 2)) % n, m2 = n === 3 ? 4 : n === 4 ? 3 : pick([3, 4]), eq = Array(n).fill(n >= 5 ? 1 : 2);
    const W = [netF(n, ws, h, k, j, 'wide', 'one'), netF(n, ws, h, Math.min(k, k2), Math.max(k, k2), 'wide', 'same'), netF(m2, eq, n >= 5 ? h : 3, k, j, 'wide')];
    if (n <= 4) W.push(netF(n, n === 3 ? [2, 2] : [3, 2, 3], n === 3 ? 3 : 4, 0, 1, 'wide'), netF(n, n === 3 ? [2, 2, 2, 2] : [3, 2, 3, 2, 3], n === 3 ? 3 : 4, 0, n === 3 ? 2 : 1, 'wide'));
    return mk(`다음 중 ${sh}의 전개도를 바르게 그린 것은 어느 것일까요?`, netF(n, ws, h, k, j, 'wide'), shuffle(W),
      `${sh}의 전개도에는 ${P(n)} 모양의 밑면 2개와 직사각형 모양의 옆면 ${n}개가 있어야 해요. 또 접었을 때 두 밑면이 서로 마주 보도록, 밑면이 옆면의 위쪽과 아래쪽에 1개씩 붙어 있어야 해요.`); };
  // 전개도를 접었을 때 맞닿는 선분 (16, 17번) — 점 이름을 붙인 전개도
  const netSeg = n => () => { const ws = n === 3 ? shuffle(pick([[3, 4, 5], [4, 5, 6], [3, 5, 6], [4, 6, 7], [5, 6, 7]])) : pick([[3, 2, 3, 2], [2, 3, 2, 3], [4, 3, 4, 3], [3, 4, 3, 4]]), h = n === 3 ? pick([6, 7]) : pick([4, 5]), k = R(0, n - 1), j = R(0, n - 1), nf = n - 2, sh = prism(n);
    const Tn = i => L14[nf + i], Bn = i => L14[nf + n + 1 + i], Qt = t => t === 0 ? Tn(k + 1) : t === n - 1 ? Tn(k) : L14[nf - t], Qb = t => t === 0 ? Bn(j + 1) : t === n - 1 ? Bn(j) : L14[nf + 2 * (n + 1) + nf - t];
    const seg = (a, b) => `선분 ${[a, b].sort().join('')}`, pairs = [[seg(Tn(0), Bn(0)), seg(Tn(n), Bn(n)), 0]];
    for (let t = 1; t <= n - 1; t++) { const r = (k + t) % n, r2 = (j + t) % n; pairs.push([seg(Qt(t - 1), Qt(t)), seg(Tn(r), Tn(r + 1)), 1], [seg(Qb(t - 1), Qb(t)), seg(Bn(r2), Bn(r2 + 1)), 1]); }
    const p = pick(pairs), f = R(0, 1), from = p[f], ans = p[1 - f], others = pairs.flatMap(q => [q[0], q[1]]).filter(v => v !== from && v !== ans);
    return mk(`${sh}의 전개도예요. 이 전개도를 접어 ${J(sh, '을', '를')} 만들 때, ${from}과 맞닿는 선분은 어느 것일까요?\n${netF(n, ws, h, k, j, 'big', '', 1)}`, ans, shuffle(others),
      p[2] ? `전개도를 접으면 밑면의 변은 옆면의 변과 하나씩 맞닿아요. 밑면이 붙어 있는 옆면에서부터 차례로 따라가 보면 ${from}과 ${ans}이 만나서 한 모서리가 돼요. 맞닿는 두 선분은 길이가 같아요.`
        : `전개도를 접으면 한 줄로 이어진 옆면이 빙 둘러 이어져요. 그래서 양쪽 끝에 있는 ${from}과 ${ans}이 만나서 한 모서리가 돼요.`); };
  const pyrFig = n => { const ord = pick([['면', '모서리', '꼭짓점'], ['모서리', '면', '꼭짓점'], ['꼭짓점', '면', '모서리']]), sh = v => ord.map(k => `${v[k]}개`).join(', '), ok = PYV(n), rot = [ord[1], ord[2], ord[0]], rot2 = [ord[2], ord[0], ord[1]];
    return mk(`각뿔을 보고 ${ord.join(', ')}의 수를 차례로 바르게 쓴 것은 어느 것일까요?\n${sol('y' + n, 'big')}`, sh(ok),
      shuffle([rot.map(k => `${ok[k]}개`).join(', '), rot2.map(k => `${ok[k]}개`).join(', '), sh(PYV(n - 1)), sh(PYV(n + 1)), sh(PRV(n)), sh({ 면: n + 1, 모서리: 2 * n, 꼭짓점: n })]),
      `밑면이 ${P(n)}인 ${pyr(n)}이에요. 면은 ${n} + 1 = ${n + 1}(개), 모서리는 ${n} × 2 = ${2 * n}(개), 꼭짓점은 ${n} + 1 = ${n + 1}(개)예요.`); };
  Object.assign(T, {
    1: () => { const x = pick(PLF);
      return mk('다음 중 입체도형이 아닌 것은 어느 것일까요?', plane(x[0]), sample(SOLK, 3).map(k => sol(k)), `입체도형은 직육면체와 같이 공간에서 일정한 크기를 차지하는 도형이에요. ${J(x[1], '은', '는')} 평면도형이에요.`); },
    2: () => { if (Math.random() < 0.5) { const x = pick(PLF);
        return mk('다음 중에서 입체도형이 아닌 것은 어느 것일까요?', plane(x[0]), sample(SOLK, 3).map(k => sol(k)), `${J(x[1], '은', '는')} 입체도형이 아닌 평면도형이에요.`); }
      const ws = sample(PLF, 3);
      return mk('다음 중에서 입체도형인 것은 어느 것일까요?', sol(pick(SOLK)), ws.map(w => plane(w[0])), `입체도형은 공간에서 일정한 크기를 차지하는 도형이에요. ${ws.map(w => w[1]).join(', ')}${ws[2][1] === '마름모' ? '는' : '은'} 모두 평면도형이에요.`); },
    3: () => { const isPyr = Math.random() < 0.35, n = R(3, 6), x = (isPyr ? 'y' : 'c') + n, ks = shuffle([x, ...sample(['p3', 'p4', 'p5', 'p6', 'b', 'cyl'].filter(k => isPyr || k !== 'p' + n), 3)]), ai = ks.indexOf(x);
      return mk(`다음 입체도형 중 위와 아래에 있는 면이 서로 평행한 도형이 아닌 것은 어느 것일까요?\n${fg('g612_row', ...ks)}`, GA[ai], [...GA].filter((_, i) => i !== ai),
        isPyr ? `${GA[ai]}는 위쪽이 한 점으로 모여서 아래에 있는 면과 평행한 면이 없어요. 나머지 도형은 위와 아래에 있는 면이 서로 평행해요.` : `${GA[ai]}는 윗면이 한쪽으로 기울어져 있어서 위와 아래에 있는 면 사이의 거리가 같지 않아요. 그래서 두 면이 평행하지 않아요. 나머지 도형은 위와 아래에 있는 면이 서로 평행해요.`); },
    4: () => { const n = R(3, 6), m = R(3, 6);
      return mk('다음 중 각기둥은 어느 것일까요?', sol('p' + n), sample(['ball', 'y' + m, 'cone', 'cyl', 'f' + m, 'tcone'], 3).map(k => sol(k)),
        `각기둥은 두 밑면이 서로 평행하고 합동인 다각형이고, 옆면이 모두 직사각형인 입체도형이에요. 위와 아래의 면이 합동인 ${P(n)}이고 옆면이 직사각형 ${n}개인 도형이 각기둥이에요.`); },
    5: () => { const n = R(3, 6), k = n === 4 && Math.random() < 0.5 ? 'b' : 'p' + n;
      return mk('각기둥의 겨냥도를 바르게 그린 것은 어느 것일까요?', sol(k, 'wide', 'g'), sample(['s', 'd', 'x', 'n'], 3).map(st => sol(k, 'wide', st)),
        '겨냥도는 보이는 모서리는 실선으로, 보이지 않는 모서리는 점선으로 나타내요. 모서리를 모두 실선이나 점선으로 그리거나, 보이지 않는 모서리를 빠뜨리거나 실선으로 그리면 안 돼요.'); },
    6: () => { const n = R(3, 6), k = n === 3 && Math.random() < 0.6 ? 'l3' : n === 4 && Math.random() < 0.5 ? 'b' : 'p' + n;
      return mk(`각기둥에서 서로 평행하고 합동인 두 밑면은 어떤 모양일까요?\n${sol(k, 'big')}`, P(n), sample(range(3, 8).filter(v => v !== n && !(n === 6 && v === 4)).map(P), 3),
        `각기둥에서 서로 평행하고 합동인 두 면을 밑면이라고 해요. 이 각기둥은 옆면이 직사각형 ${n}개이고, 두 밑면은 ${P(n)} 모양이에요.`); },
    7: () => { const n = pick([3, 3, 5, 6]), top = L14.slice(0, n), bot = L14.slice(n, 2 * n), sh = prism(n), k = R(0, 2), kind = n === 3 && Math.random() < 0.6 ? 'l3' : 'p' + n;
      const side = range(0, n - 1).map(i => { const j = (i + 1) % n; return `면 ${top[i]}${top[j]}${bot[j]}${bot[i]}`; }), base = [`면 ${top}`, `면 ${bot}`], F = fg('g612_lab', kind, top + bot);
      const E = `각기둥에서 서로 평행하고 합동인 두 면(${base.join(', ')})이 밑면이고, 두 밑면과 만나는 면을 옆면이라고 해요. 옆면은 ${side.join(', ')}의 ${n}개이고 모두 직사각형이에요.`;
      if (k === 0) return mk(`${sh}의 겨냥도예요. 이 ${sh}에서 옆면은 모두 몇 개일까요?\n${F}`, `${n}개`, gae(shuffle([2, n + 2, 2 * n, 3 * n, n + 1, n - 1])), E);
      const ok = pick(base);
      return mk(`${sh}의 겨냥도예요. 이 ${sh}에서 ${k === 1 ? '옆면이 아닌 것' : '밑면인 것'}은 어느 것일까요?\n${F}`, ok, sample(side, 3), `${E} ${ok}은 밑면이에요.`); },
    8: () => { const n = R(3, 6), m = pick(FAR[n]);
      return mk(`다음 중 ${J(prism(n), '은', '는')} 어느 것일까요?`, sol(n === 4 && Math.random() < 0.5 ? 'b' : 'p' + n), sample(['p' + m, 'y' + n, 'v' + n, 'f' + n, 'cyl'], 3).map(k => sol(k)),
        `${J(prism(n), '은', '는')} 위와 아래에 있는 면이 서로 평행하고 합동인 ${P(n)}이고, 옆면이 직사각형 ${n}개인 입체도형이에요.`); },
    10: heightFig([4, 3]),
    11: heightFig([5, 6]),
    14: () => { const n = R(3, 6), sh = prism(n);
      return mk(`${Math.random() < 0.5 ? `그림과 같이 ${sh}의 모서리를 잘라서 펼쳐 놓은 그림을 무엇이라고 할까요?` : `「그림과 같이 ${sh}의 모서리를 잘라서 평면 위에 펼쳐 놓은 그림을 ${sh}의 □라고 해요.」\n□ 안에 알맞은 말은 어느 것일까요?`}\n${okNet(n, 'big')}`,
        '전개도', sample(['면', '선', '꼭짓점', '각기둥', '겨냥도', '밑면', '옆면'], 3), '각기둥의 모서리를 잘라서 펼쳐 놓은 그림을 각기둥의 전개도라고 해요.'); },
    15: () => { const n = R(3, 6);
      return mk(`다음 전개도를 접어서 만들 수 있는 입체도형의 이름은 무엇일까요?\n${okNet(n, 'big')}`, prism(n), shuffle([n - 1, n + 1, n + 2, n - 2].filter(v => v >= 3).map(prism).concat([pyr(n), pyr(n + 1)])),
        `옆면이 직사각형 ${n}개이므로 각기둥이에요. 밑면의 모양이 ${P(n)}이고 2개이므로 ${Y(prism(n))}.`); },
    16: netSeg(4),
    17: netSeg(3),
    18: drawFig([3, 5]),
    19: drawFig([4, 6]),
    20: () => { const n = R(3, 6), m = R(3, 6);
      return mk('다음 중 각뿔은 어느 것일까요?', sol('y' + n), sample(['p' + m, 'cyl', 'ball', 'f' + m, 'b', 'l3'], 3).map(k => sol(k)),
        `각뿔은 밑면이 다각형이고 옆면이 모두 삼각형인 입체도형이에요. 밑면이 ${P(n)} 1개이고 옆면인 삼각형 ${n}개가 한 점에서 만나는 도형이 각뿔이에요.`); },
    21: () => { const n = R(3, 6);
      return mk('다음 중 각뿔은 어느 것일까요?', sol('y' + n), sample(['p' + n, 'cone', 'f' + n, 'tcone', 'cyl'], 3).map(k => sol(k)),
        '각뿔은 밑에 놓인 면이 다각형이고 옆으로 둘러싼 면이 모두 삼각형인 입체도형이에요. 밑면이 원이거나, 옆면이 직사각형·사다리꼴이면 각뿔이 아니에요.'); },
    24: () => { const n = R(3, 6), m = pick(range(4, 6).filter(v => v !== n)), isP = Math.random() < 0.5, pair = (k, name) => `${sol(k)} ${name}`;
      return mk('입체도형과 이름을 바르게 짝 지은 것은 어느 것일까요?', isP ? pair('p' + n, prism(n)) : pair('y' + n, pyr(n)),
        sample([pair('ball', '원'), pair('y' + m, '삼각뿔'), pair('p' + m, pyr(m)), pair('y' + m, prism(m)), pair('cone', '원기둥'), isP ? pair('y' + n, prism(n)) : pair('p' + n, pyr(n))], 3),
        isP ? `밑면이 ${P(n)} 2개이고 옆면이 직사각형이므로 ${Y(prism(n))}. 각기둥과 각뿔의 이름은 밑면의 모양에 따라 정해져요.` : `밑면이 ${P(n)} 1개이고 옆면이 삼각형이므로 ${Y(pyr(n))}. 각기둥과 각뿔의 이름은 밑면의 모양에 따라 정해져요.`); },
    25: () => { const n = R(4, 6), S = ['㉠', '㉡', '㉢', '㉣'], pm = shuffle([0, 1, 2, 3]), a = S[pm[0]], oth = shuffle(S.filter(v => v !== a));
      return mk(`각뿔의 네 부분을 화살표로 가리켰어요. 이 입체도형의 이름과 각뿔의 꼭짓점을 바르게 짝 지은 것은 어느 것일까요?\n${fg('g612_parts', n, pm.join(''))}`, `${pyr(n)}, ${a}`,
        shuffle([`${pyr(n)}, ${oth[0]}`, `${pyr(n)}, ${oth[1]}`, `삼각뿔, ${a}`, `${pyr(n + 1)}, ${a}`, `${prism(n)}, ${a}`, `${pyr(n - 1)}, ${oth[2]}`]),
        `밑면이 ${P(n)}이므로 ${Y(pyr(n))}. 각뿔의 꼭짓점은 옆면이 모두 만나는 점으로, 맨 위의 뾰족한 점을 가리키는 ${a}이에요.`); },
    26: () => { const n = R(4, 5), B = 'ㄴㄷㄹㅁㅂ'.slice(0, n), i = R(0, n - 1), j = (i + 1) % n, [b1, b2] = sample(B.split(''), 2), sideF = `면 ㄱ${B[i]}${B[j]}`;
      const TR = [`꼭짓점 → 점 ${b1}`, `옆면 → ${sideF}`, `모서리 → 선분 ㄱ${b2}`, `밑면 → 면 ${B}`, '각뿔의 꼭짓점 → 점 ㄱ', `모서리 → 선분 ${B[i]}${B[j]}`];
      const FA = [`각뿔의 꼭짓점 → 점 ${b1}`, `각뿔의 꼭짓점 → 점 ${b2}`, `밑면 → ${sideF}`, `옆면 → 면 ${B}`];
      return tf(`${fg('g612_lab', 'y' + n, B + 'ㄱ')}\n위 각뿔의 각 부분을`, TR, FA,
        () => `각뿔의 꼭짓점은 옆면이 모두 만나는 점 ㄱ이에요. 밑면은 면 ${B}이고, 옆면은 ${sideF}처럼 점 ㄱ을 지나는 삼각형이에요.`, ['바르게 짝 지은', '잘못 짝 지은']); },
    27: () => pyrFig(R(3, 6))
  });
  const META = { 1: ['입체도형과 평면도형', 90], 2: ['입체도형과 평면도형', 96], 3: ['각기둥 알아보기', 74], 4: ['각기둥 알아보기', 92], 5: ['각기둥의 겨냥도', 97], 6: ['각기둥의 밑면과 옆면', 94], 7: ['각기둥의 밑면과 옆면', 84], 8: ['각기둥의 이름', 95], 9: ['각기둥의 이름', 92], 10: ['각기둥의 구성 요소', 93],
    11: ['각기둥의 구성 요소', 95], 12: ['각기둥의 구성 요소의 수', 83], 13: ['각기둥의 구성 요소의 수', 86], 14: ['각기둥의 전개도 알아보기', 96], 15: ['각기둥의 전개도 알아보기', 93], 16: ['각기둥의 전개도를 접었을 때 모양 알아보기', 82], 17: ['각기둥의 전개도를 접었을 때 모양 알아보기', 87], 18: ['주어진 각기둥의 전개도 그리기', 84], 19: ['주어진 각기둥의 전개도 그리기', 94], 20: ['각뿔 알아보기', 97],
    21: ['각뿔 알아보기', 96], 22: ['각뿔의 밑면과 옆면', 93], 23: ['각뿔의 밑면과 옆면', 95], 24: ['각뿔의 이름', 68], 25: ['각뿔의 구성 요소', 86], 26: ['각뿔의 구성 요소', 88], 27: ['각뿔의 구성 요소의 수', 82], 28: ['각뿔의 구성 요소의 수', 87], 29: ['각기둥과 각뿔 알아보기', 80], 30: ['각기둥과 각뿔 알아보기', 86] };
  return C.unit({ unit: '각기둥과 각뿔', key: '6-1-1', max: 40, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_1_2;
