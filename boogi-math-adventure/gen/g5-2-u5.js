// 스쿨 go 문제 생성기 — 초5 2학기 5단원 「직육면체」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-2] 05. 직육면체」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 대부분 그림(입체도형, 겨냥도, 전개도) 문제라서, 그림을 면의 모양·개수, 꼭짓점 이름, 전개도에서 면이 붙은 자리를 적은 말로 풀어 썼어요. 그림이 꼭 필요한 유형은 파일 아래쪽 「그림으로 내는 유형」에서 그림(겨냥도·전개도)으로 다시 내요.
// 꼭짓점 이름(ㄱ 기역 … ㅇ 이응)과 ㉠·㉡은 모두 받침이 있어서 뒤에 「이/은/과」를 그대로 붙였어요.
const GEN_5_2_5 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, ORD, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const gae = arr => arr.map(v => `${v}개`);
  // 꼭짓점에 이름을 붙인 직육면체: 윗면 ㄱㄴㄷㄹ(0~3), 아랫면 ㅁㅂㅅㅇ(4~7), ㄱ 아래 ㅁ …
  const V = 'ㄱㄴㄷㄹㅁㅂㅅㅇ';
  const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], OPP = [1, 0, 4, 5, 2, 3];
  const EDGES = [[0, 1], [1, 2], [2, 3], [0, 3], [4, 5], [5, 6], [6, 7], [4, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const fn = i => `면 ${FACES[i].map(v => V[v]).join('')}`, en = e => `모서리 ${V[e[0]]}${V[e[1]]}`;
  const BOX = '직육면체의 윗면은 사각형 ㄱㄴㄷㄹ, 아랫면은 사각형 ㅁㅂㅅㅇ이고, 꼭짓점 ㄱ, ㄴ, ㄷ, ㄹ의 바로 아래에 차례로 꼭짓점 ㅁ, ㅂ, ㅅ, ㅇ이 있어요.';
  const hid = () => { const h = R(4, 7); return { h, q: `${BOX}\n이 직육면체의 겨냥도를 그렸더니 보이지 않는 꼭짓점은 ${V[h]} 하나뿐이었어요.` }; };
  // 구성 요소의 뜻
  const DEF = [['선분으로 둘러싸인 부분', '면'], ['면과 면이 만나는 선분', '모서리'], ['모서리와 모서리가 만나는 점', '꼭짓점']];
  const mis = () => { const o = []; DEF.forEach((d, i) => DEF.forEach((n, k) => { if (i !== k) o.push([d[0], n[1]]); })); return shuffle(o); };
  const DEFE = '선분으로 둘러싸인 부분은 면, 면과 면이 만나는 선분은 모서리, 모서리와 모서리가 만나는 점은 꼭짓점이에요.';
  // 옳은 것 / 옳지 않은 것 고르기
  const tf = (head, TR, FA, e) => { const wantTrue = Math.random() < 0.5, ok = pick(wantTrue ? TR : FA);
    return mk(`${head} 설명으로 ${wantTrue ? '옳은' : '옳지 않은'} 것은 어느 것일까요?`, ok, sample(wantTrue ? FA : TR, 3), e(ok, wantTrue)); };
  // 정육면체 전개도(정사각형 4개 한 줄 + 위 1개 + 아래 1개)를 말로
  const netDesc = (i, j, low = '아래') => `정사각형 4개를 옆으로 한 줄로 잇고, 왼쪽에서 ${ORD[i]} 정사각형의 위에 1개, ${ORD[j]} 정사각형의 ${low}에 1개를 붙인 모양`;
  const goodNets = n => sample(range(0, 15), n).map(k => netDesc(Math.floor(k / 4) + 1, k % 4 + 1));
  const badNets = () => { const [i, j] = sample([1, 2, 3, 4], 2);
    return [['정사각형 6개를 옆으로 한 줄로 이은 모양', '접으면 겹치는 면이 생겨요'], ['정사각형을 한 줄에 3개씩 두 줄로 붙인 모양', '접으면 겹치는 면이 생겨요'],
      [netDesc(i, j, '위'), '위에 붙인 두 면이 서로 겹치고 아래쪽 면이 없어요'], ['정사각형 5개를 옆으로 한 줄로 잇고, 가운데 정사각형의 위에 1개를 붙인 모양', '한 줄로 이은 5개 중 양 끝의 면이 서로 겹쳐요'],
      ['가운데 정사각형 1개의 위, 아래, 왼쪽, 오른쪽에 정사각형을 1개씩 붙인 모양', '면이 5개뿐이에요'], ['정사각형 5개를 옆으로 한 줄로 잇고, 가운데 정사각형의 위와 아래에 1개씩 붙인 모양', '면이 7개예요']]; };
  // 전개도에서 평행한 면: 네 면이 한 줄, 나머지 두 면이 양쪽에 하나씩
  const netQ = (shape, vert, mixed, ask) => () => { const L = mixed ? shuffle(['가', '나', '다', '라', '마', '바']) : ['가', '나', '다', '라', '마', '바'], i = R(0, 3), j = R(0, 3);
    const opp = { [L[0]]: L[2], [L[2]]: L[0], [L[1]]: L[3], [L[3]]: L[1], [L[4]]: L[5], [L[5]]: L[4] }, z = pick(L), ans = opp[z];
    const [d0, s1, s2] = vert ? ['위에서부터', '왼쪽', '오른쪽'] : ['왼쪽부터', '위쪽', '아래쪽'];
    return mk(`${shape}의 전개도예요. 면 ${L.slice(0, 4).join(', ')}가 ${d0} 차례로 한 줄로 이어져 있고, 면 ${J(L[4], '은', '는')} 면 ${L[i]}의 ${s1}에, 면 ${J(L[5], '은', '는')} 면 ${L[j]}의 ${s2}에 붙어 있어요.\n이 전개도를 접어서 ${J(shape, '을', '를')} 만들었을 때 ${ask(z)} 어느 것일까요?`,
      `면 ${ans}`, shuffle(L.filter(v => v !== z && v !== ans)).map(v => `면 ${v}`),
      `한 줄로 이어진 네 면은 한 칸 건너 있는 면끼리 평행하고(${L[0]}와 ${L[2]}, ${L[1]}와 ${L[3]}), 양쪽에 붙은 ${L[4]}와 ${J(L[5], '이', '가')} 서로 평행해요. 면 ${z}와 평행한 면은 면 ${Y(ans)}.`); };

  const T = {
    1: () => { const x = pick(['주사위', '과자 상자', '벽돌', '택배 상자', '휴지 상자', '두꺼운 사전', '냉장고', '신발 상자', '서랍장']);
      return mk('다음 중 직육면체 모양인 물건은 어느 것일까요?', x, sample(['농구공', '통조림 캔', '음료수 캔', '피라미드 모형', '축구공', '고깔모자', '구슬', '두루마리 휴지', '탬버린', '삼각김밥', '훌라후프'], 3),
        `직육면체는 직사각형 모양의 면 6개로 둘러싸인 도형이에요. 이런 모양인 물건은 ${Y(x)}.`); },
    2: () => { const ok = '직사각형 모양의 면 6개로 둘러싸인 도형';
      return mk('다음 중 직육면체는 어느 것일까요?', ok, sample(['원 모양의 면 2개와 굽은 면으로 둘러싸인 도형', '삼각형 모양의 면 2개와 직사각형 모양의 면 3개로 둘러싸인 도형', '사다리꼴 모양의 면 2개와 직사각형 모양의 면 4개로 둘러싸인 도형',
        '삼각형 모양의 면 4개와 사각형 모양의 면 1개로 둘러싸인 도형', '굽은 면으로만 둘러싸인 공 모양의 도형', '오각형 모양의 면 2개와 직사각형 모양의 면 5개로 둘러싸인 도형', '직사각형 모양의 면 4개로만 이루어져 위와 아래가 뚫려 있는 도형'], 3),
        '직육면체는 직사각형 모양의 면 6개로 둘러싸인 도형이에요.'); },
    3: () => { const E = '직사각형 모양의 면 6개로 둘러싸인 도형을 직육면체라고 해요.', k = R(0, 2);
      if (k === 0) return mk('직사각형 모양의 면 6개로 둘러싸인 도형을 무엇이라고 할까요?', '직육면체', sample(['원기둥', '직사각형', '육각형', '구', '사각형', '정사면체'], 3), E);
      if (k === 1) return mk('직육면체는 어떤 도형 몇 개로 둘러싸인 도형일까요?', '직사각형 6개', sample(['직사각형 4개', '직사각형 8개', '삼각형 6개', '원 6개', '직사각형 12개', '삼각형 4개'], 3), E);
      return mk('「직사각형 모양의 면 □개로 둘러싸인 도형을 직육면체라고 해요.」\n□ 안에 알맞은 수는 어느 것일까요?', 6, sample([3, 4, 5, 8, 12], 3), E); },
    4: () => { const d = pick(DEF), sh = d => `${d[0]} → ${d[1]}`;
      return mk('직육면체의 각 부분에 이름을 붙였어요. 이름을 바르게 쓴 것은 어느 것일까요?', sh(d), mis().filter(m => m[0] !== d[0]).map(sh), DEFE); },
    5: () => { const d = pick(DEF), nm = sample(NAMES, 4), say = d => `${J(d[0], '을', '를')} ${J(d[1], '이라고', '라고')} 해요.`;
      return mk('직육면체에 대해 이야기하고 있어요. 옳게 설명한 사람은 누구일까요?', `${nm[0]}: ${say(d)}`, mis().filter(m => m[0] !== d[0]).slice(0, 3).map((m, i) => `${nm[i + 1]}: ${say(m)}`),
        `${DEFE} 옳게 설명한 사람은 ${Y(nm[0])}.`); },
    6: () => { const [a, b, c] = sample(range(2, 9), 3).sort((x, y) => y - x), k = R(0, 2), head = `가로가 ${a} cm, 세로가 ${b} cm, 높이가 ${c} cm인 직육면체가 있어요.`;
      if (k === 0) return tf(`${head}\n이 직육면체에 대한`, ['면은 모두 직사각형이에요.', '서로 마주 보는 면은 모양과 크기가 같아요.', '길이가 같은 모서리가 4개씩 3쌍 있어요.', `길이가 ${a} cm인 모서리는 4개예요.`],
        ['모서리 12개의 길이가 모두 같아요.', '면 6개의 크기가 모두 같아요.', '면은 모두 정사각형이에요.', `길이가 ${pick([a, b, c])} cm인 모서리는 2개뿐이에요.`],
        () => `직육면체의 면은 모두 직사각형이고, 마주 보는 면끼리 모양과 크기가 같아요. 길이가 같은 모서리가 4개씩 3쌍 있어서 모서리의 길이가 모두 같지는 않아요.`);
      if (k === 1) { const x = pick([a, b, c]);
        return mk(`${head}\n이 직육면체에서 길이가 ${x} cm인 모서리는 모두 몇 개일까요?`, '4개', gae(sample([1, 2, 3, 6, 8, 12], 4)), `직육면체에는 길이가 같은 모서리가 4개씩 3쌍 있어요. 길이가 ${x} cm인 모서리는 4개예요.`); }
      const s = a + b + c, ans = 4 * s;
      return mk(`${head}\n이 직육면체의 모든 모서리의 길이의 합은 몇 cm일까요?`, `${ans} cm`, shuffle([s, 2 * s, 3 * s, ans + 4, ans - 4]).map(v => `${v} cm`),
        `길이가 ${a} cm, ${b} cm, ${c} cm인 모서리가 4개씩 있어요. (${a} + ${b} + ${c}) × 4 = ${ans}(cm)`); },
    7: () => { const E = '정사각형 모양의 면 6개로 둘러싸인 도형을 정육면체라고 해요.', pr = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return Math.random() < 0.5 ? mk('「정사각형 모양의 면 ㉠개로 둘러싸인 도형을 ㉡라고 해요.」\n㉠, ㉡에 알맞은 수와 말을 바르게 짝 지은 것은 어느 것일까요?', pr(6, '정육면체'),
          shuffle([pr(4, '정육면체'), pr(8, '정육면체'), pr(6, '정사면체'), pr(4, '정사면체'), pr(12, '정육면체'), pr(3, '정육면체')]), E)
        : mk('「정육면체는 ㉠ 모양의 면 ㉡개로 둘러싸인 도형이에요.」\n㉠, ㉡에 알맞은 말과 수를 바르게 짝 지은 것은 어느 것일까요?', pr('정사각형', 6),
          shuffle([pr('정삼각형', 6), pr('정사각형', 4), pr('정사각형', 8), pr('원', 6), pr('정삼각형', 4), pr('정사각형', 12)]), E); },
    8: () => { const ex = sample(['주사위', '큐브 퍼즐', '각설탕', '네모난 얼음 조각', '정육면체 모양 블록'], 2);
      return mk(`${ex.join(', ')}처럼 정사각형 모양의 면 6개로 둘러싸인 도형을 무엇이라고 할까요?`, '정육면체', sample(['정사면체', '정사각형', '정육각형', '원기둥', '구', '육각형'], 3),
        '정사각형 모양의 면 6개로 둘러싸인 도형을 정육면체라고 해요.'); },
    9: () => { const a = R(2, 9), sq = v => `한 변의 길이가 ${v} cm인 정사각형`;
      return mk(`한 모서리의 길이가 ${a} cm인 정육면체가 있어요. 이 정육면체의 한 면은 어떤 모양일까요?`, sq(a),
        shuffle([`가로가 ${a * 2} cm, 세로가 ${a} cm인 직사각형`, sq(a + 1), `한 변의 길이가 ${a} cm인 정삼각형`, `지름이 ${a} cm인 원`, sq(a * 2), `가로가 ${a} cm, 세로가 ${a + 2} cm인 직사각형`]),
        `정육면체는 정사각형 모양의 면 6개로 둘러싸인 도형이에요. 모서리의 길이가 모두 ${a} cm이므로 면은 ${sq(a)}이에요.`); },
    10: () => { const P = shuffle([['면', 6], ['모서리', 12], ['꼭짓점', 8]]), sym = ['가', '나', '다'], sh = v => v.map((x, i) => `${sym[i]} ${x}`).join(', '), ok = P.map(p => p[1]);
      const perms = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(o => o.map(i => ok[i]));
      return mk(`「정육면체에서 ${J(P[0][0], '은', '는')} 가개, ${J(P[1][0], '은', '는')} 나개, ${J(P[2][0], '은', '는')} 다개예요.」\n가, 나, 다에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, sh(ok),
        shuffle([...perms, [3, 9, 7], [ok[0], ok[1], ok[2] + 1]]).map(sh), '정육면체에서 면은 6개, 모서리는 12개, 꼭짓점은 8개예요.'); },
    11: () => { const d = pick(DEF), q = { 면: '정사각형 모양의 선분으로 둘러싸인 부분', 모서리: '면과 면이 만나는 선분', 꼭짓점: '모서리와 모서리가 만나는 점' }[d[1]];
      return mk(`정육면체에서 ${J(q, '을', '를')} 무엇이라고 할까요?`, d[1], [...DEF.map(v => v[1]).filter(v => v !== d[1]), pick(['대각선', '각', '겨냥도', '전개도'])], DEFE); },
    12: () => { if (Math.random() < 0.3) { const a = R(2, 9), ans = 12 * a;
        return mk(`한 모서리의 길이가 ${a} cm인 정육면체가 있어요. 이 정육면체의 모든 모서리의 길이의 합은 몇 cm일까요?`, `${ans} cm`, shuffle([6 * a, 8 * a, 4 * a, ans + 12, 10 * a]).map(v => `${v} cm`),
          `정육면체는 모서리 12개의 길이가 모두 같아요. ${a} × 12 = ${ans}(cm)`); }
      return tf('정육면체에 대한', ['면 6개의 모양과 크기가 모두 같아요.', '모서리 12개의 길이가 모두 같아요.', '면은 모두 정사각형이에요.', '꼭짓점은 8개예요.', '면은 6개예요.'],
        ['크기가 서로 다른 면이 있어요.', '길이가 서로 다른 모서리가 있어요.', '면은 모두 8개예요.', '꼭짓점은 12개예요.', '모서리는 6개예요.', '면은 모두 정삼각형이에요.'],
        () => '정육면체는 크기가 같은 정사각형 6개로 둘러싸인 도형이에요. 면은 6개, 모서리는 12개, 꼭짓점은 8개이고, 모서리의 길이가 모두 같아요.'); },
    13: () => tf('직육면체와 정육면체에 대한', ['정육면체는 직육면체라고 할 수 있어요.', '직육면체와 정육면체는 면의 수가 같아요.', '직육면체와 정육면체는 모서리의 수가 같아요.', '직육면체와 정육면체는 꼭짓점의 수가 같아요.'],
      ['직육면체는 정육면체라고 할 수 있어요.', '정육면체는 직육면체라고 할 수 없어요.', '직육면체와 정육면체는 면의 수가 달라요.', '직육면체와 정육면체는 모서리의 수가 달라요.', '직육면체의 면은 모두 정사각형이에요.'],
      () => '정사각형은 직사각형이라고 할 수 있으므로 정육면체는 직육면체라고 할 수 있어요. 하지만 직육면체는 정육면체라고 할 수 없어요. 두 도형 모두 면 6개, 모서리 12개, 꼭짓점 8개예요.'),
    14: () => { const nm = sample(NAMES, 4), E = '겨냥도를 그릴 때 보이는 모서리는 실선으로, 보이지 않는 모서리는 점선으로 그려요.';
      const [ok, ws] = Math.random() < 0.5 ? ['보이는 모서리는 실선으로, 보이지 않는 모서리는 점선으로 그렸어요.', ['보이는 모서리는 점선으로, 보이지 않는 모서리는 실선으로 그렸어요.', '모서리 12개를 모두 실선으로 그렸어요.', '모서리 12개를 모두 점선으로 그렸어요.', '보이는 모서리만 실선으로 그리고, 보이지 않는 모서리는 그리지 않았어요.']]
        : ['실선으로 9개, 점선으로 3개의 모서리를 그렸어요.', ['실선으로 3개, 점선으로 9개의 모서리를 그렸어요.', '실선으로만 12개의 모서리를 그렸어요.', '실선으로 8개, 점선으로 4개의 모서리를 그렸어요.', '실선으로 6개, 점선으로 6개의 모서리를 그렸어요.', '실선으로 10개, 점선으로 2개의 모서리를 그렸어요.']];
      return mk('직육면체의 겨냥도를 그렸어요. 바르게 그린 사람은 누구일까요?', `${nm[0]}: ${ok}`, sample(ws, 3).map((w, i) => `${nm[i + 1]}: ${w}`),
        `${E} 보이는 모서리는 9개, 보이지 않는 모서리는 3개예요. 바르게 그린 사람은 ${Y(nm[0])}.`); },
    15: () => { const sh = pick(['직육면체', '정육면체']), [q, ans, ws] = pick([['점선으로 그려야 하는 모서리는', 3, [1, 2, 4, 6, 9]], ['실선으로 그려야 하는 모서리는', 9, [3, 6, 8, 10, 12]], ['보이지 않는 모서리는', 3, [1, 2, 4, 6, 9]],
        ['보이는 면은', 3, [1, 2, 4, 5, 6]], ['보이지 않는 꼭짓점은', 1, [2, 3, 4, 7]], ['보이는 꼭짓점은', 7, [1, 4, 6, 8]]]);
      return mk(`${sh}의 겨냥도에서 ${q} 모두 몇 개일까요?`, `${ans}개`, gae(shuffle(ws)),
        `${sh}의 겨냥도에서 보이는 모서리 9개는 실선으로, 보이지 않는 모서리 3개는 점선으로 그려요. 보이는 면은 3개, 보이는 꼭짓점은 7개, 보이지 않는 꼭짓점은 1개예요.`); },
    16: () => { const { h, q } = hid(), hf = [0, 1, 2, 3, 4, 5].filter(i => FACES[i].includes(h)), vf = [0, 1, 2, 3, 4, 5].filter(i => !FACES[i].includes(h)), ok = pick(vf);
      return mk(`${q}\n이 겨냥도에서 보이는 면은 어느 것일까요?`, fn(ok), hf.map(fn),
        `보이지 않는 꼭짓점 ${V[h]}과 만나는 ${hf.map(fn).join(', ')}은 보이지 않는 면이에요. ${fn(ok)}은 실선으로 그려진 모서리로 둘러싸인, 보이는 면이에요.`); },
    17: () => { const { h, q } = hid(), he = EDGES.filter(e => e.includes(h)), ok = pick(EDGES.filter(e => !e.includes(h)));
      return mk(`${q}\n이 겨냥도에서 보이지 않는 모서리가 아닌 것은 어느 것일까요?`, en(ok), he.map(en),
        `보이지 않는 모서리는 점선으로 나타내요. 보이지 않는 꼭짓점 ${V[h]}과 만나는 ${he.map(en).join(', ')}이 보이지 않는 모서리이고, ${en(ok)}은 보이는 모서리예요.`); },
    18: () => { const f = R(0, 5);
      return mk(`${BOX}\n이 직육면체에서 ${fn(f)}과 평행한 면은 어느 것일까요?`, fn(OPP[f]), shuffle([0, 1, 2, 3, 4, 5].filter(i => i !== f && i !== OPP[f])).map(fn),
        `직육면체에서 마주 보는 두 면은 서로 평행해요. ${fn(f)}과 마주 보는 면은 ${fn(OPP[f])}이에요.`); },
    19: () => { const k = R(0, 2);
      if (k === 0) return mk('「직육면체에서 계속 늘여도 만나지 않는 두 면을 서로 평행하다고 해요. 이 두 면을 직육면체의 □이라고 해요.」\n□ 안에 알맞은 말은 어느 것일까요?', '밑면', sample(['옆면', '꼭짓점', '대각선', '수선', '직각'], 3),
        '직육면체에서 계속 늘여도 만나지 않는 두 면을 서로 평행하다고 하고, 이 두 면을 직육면체의 밑면이라고 해요.');
      if (k === 1) return mk('직육면체에서 서로 평행한 면은 모두 몇 쌍일까요?', '3쌍', sample([1, 2, 4, 6, 12], 3).map(v => `${v}쌍`), '직육면체에서 마주 보는 두 면은 서로 평행해요. 면 6개가 2개씩 마주 보므로 평행한 면은 3쌍이에요.');
      return mk('직육면체에서 한 면과 평행한 면은 몇 개일까요?', '1개', gae(sample([2, 3, 4, 5, 6], 3)), '직육면체에서 한 면과 평행한 면은 마주 보는 면 1개뿐이에요.'); },
    20: () => { const f = R(0, 5);
      return mk(`${BOX}\n이 직육면체에서 ${fn(f)}과 수직으로 만나는 면이 아닌 것은 어느 것일까요?`, fn(OPP[f]), sample([0, 1, 2, 3, 4, 5].filter(i => i !== f && i !== OPP[f]), 3).map(fn),
        `${fn(OPP[f])}은 ${fn(f)}과 마주 보는 면이라서 수직으로 만나지 않고 서로 평행해요. 나머지 면 4개는 ${fn(f)}과 수직으로 만나요.`); },
    21: () => { const k = R(0, 2);
      if (k === 0) return mk('「직육면체에서 직각으로 만나는 두 면을 서로 □이라고 해요.」\n□ 안에 알맞은 말은 어느 것일까요?', '수직', sample(['평행', '밑면', '옆면', '대각선', '직선'], 3), '직육면체에서 직각으로 만나는 두 면을 서로 수직이라고 해요.');
      if (k === 1) return mk('직육면체에서 한 면과 수직으로 만나는 면은 모두 몇 개일까요?', '4개', gae(sample([1, 2, 3, 5, 6], 3)), '직육면체에서 한 면과 만나는 면은 4개이고, 이 면들은 모두 그 면과 수직으로 만나요.');
      return mk('직육면체의 한 꼭짓점에서 만나는 면은 모두 몇 개일까요? (이 면들은 서로 수직으로 만나요.)', '3개', gae(sample([1, 2, 4, 6, 8], 3)), '직육면체의 한 꼭짓점에서는 면 3개가 만나고, 이 면들은 서로 수직이에요.'); },
    22: () => { const f = R(0, 5), g = pick([0, 1, 2, 3, 4, 5].filter(i => i !== f && i !== OPP[f]));
      return mk(`${BOX}\n이 직육면체에서 서로 만나는 두 면인 ${fn(f)}과 ${fn(g)}의 관계를 바르게 말한 것은 어느 것일까요?`, '서로 수직이에요.',
        sample(['서로 평행해요.', '서로 마주 보고 있어요.', '계속 늘여도 만나지 않아요.', '직각보다 작은 각으로 비스듬히 만나요.'], 3), `직육면체에서 서로 만나는 두 면은 수직이에요. ${fn(f)}과 ${fn(g)}은 직각으로 만나요.`); },
    23: () => { const sh = pick(['정육면체', '직육면체']), k = R(0, 2), E = `${sh}의 모서리를 잘라서 펼친 그림을 ${sh}의 전개도라고 해요.`;
      if (k === 2) return mk(`정육면체의 전개도에는 정사각형 모양의 면이 모두 몇 개 있을까요?`, '6개', gae(sample([4, 5, 7, 8, 12], 3)), '정육면체의 면은 6개이므로 전개도에도 정사각형이 6개 있어요.');
      return mk(k === 0 ? `${sh}의 모서리를 잘라서 펼친 그림을 ${sh}의 무엇이라고 할까요?` : `${J(sh, '을', '를')} 펼쳐서 잘린 모서리는 실선으로, 접히는 모서리는 점선으로 나타낸 그림을 ${sh}의 무엇이라고 할까요?`,
        '전개도', sample(['겨냥도', '밑면', '옆면', '모서리', '꼭짓점'], 3), E); },
    24: () => { const ok = goodNets(1)[0];
      return mk('크기가 같은 정사각형을 변끼리 이어 붙여 만든 모양이에요. 정육면체의 전개도인 것은 어느 것일까요?', ok, sample(badNets(), 3).map(b => b[0]),
        `접었을 때 겹치는 면 없이 면 6개로 정육면체가 되는 것을 찾아요. 한 줄로 이은 4개가 옆의 네 면이 되고, 위와 아래에 붙인 1개씩이 나머지 두 면이 돼요.`); },
    25: () => { const b = pick(badNets());
      return mk('크기가 같은 정사각형을 변끼리 이어 붙여 만든 모양이에요. 정육면체의 전개도가 아닌 것은 어느 것일까요?', b[0], goodNets(3),
        `「${b[0]}」은 ${b[1]}. 그래서 정육면체의 전개도가 아니에요.`); },
    26: netQ('정육면체', false, false, z => `면 ${z}와 평행한 면은`),
    27: () => { const sh = pick(['직육면체', '정육면체']), pr = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return Math.random() < 0.5 ? mk(`「${J(sh, '을', '를')} 펼쳐서 접혔던 부분을 ㉠으로 나타낸 그림을 ${sh}의 ㉡라고 해요.」\n㉠, ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?`, pr('점선', '전개도'),
          [pr('실선', '전개도'), pr('점선', '겨냥도'), pr('실선', '겨냥도')], `${J(sh, '을', '를')} 펼쳐서 평면에 그린 그림을 ${sh}의 전개도라고 해요. 전개도에서 접히는 부분은 점선으로 나타내요.`)
        : mk(`「${sh}의 전개도에서 잘린 모서리는 ㉠으로, 잘리지 않고 접히는 모서리는 ㉡으로 나타내요.」\n㉠, ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?`, pr('실선', '점선'),
          [pr('점선', '실선'), pr('실선', '실선'), pr('점선', '점선')], '전개도에서 잘린 모서리는 실선으로, 접히는 모서리는 점선으로 나타내요.'); },
    28: () => { const [a, b, c] = sample(range(2, 9), 3).sort((x, y) => y - x), sh = v => ['가', '나', '다'].map((s, i) => v[i] ? `${s} ${v[i]}개` : '').filter(Boolean).join(', ');
      return mk(`가로가 ${a} cm, 세로가 ${b} cm, 높이가 ${c} cm인 직육면체의 전개도를 그리려고 해요.\n가: 두 변의 길이가 ${a} cm, ${b} cm인 직사각형\n나: 두 변의 길이가 ${a} cm, ${c} cm인 직사각형\n다: 두 변의 길이가 ${b} cm, ${c} cm인 직사각형\n전개도에 그려야 하는 면을 바르게 나타낸 것은 어느 것일까요?`, sh([2, 2, 2]),
        shuffle([[4, 2, 0], [2, 2, 1], [3, 2, 1], [2, 4, 0], [2, 2, 3], [1, 2, 3], [2, 0, 4], [3, 3, 0]]).map(sh),
        '직육면체의 전개도에는 면이 6개 있고, 모양과 크기가 같은 면이 2개씩 3쌍 있어요. 그래서 가, 나, 다를 2개씩 그려야 해요.'); },
    29: netQ('직육면체', false, true, z => `면 ${z}와 평행한 면은`),
    30: netQ('직육면체', true, true, z => `면 ${z}와 평행해서 서로 만나지 않는 면은`)
  };
  // ===== 그림으로 내는 유형 (원본이 그림 문제인 것) — 그림은 gen/fig.js 에 g525_ 이름으로 더해요 =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, OL, f1 } = FIG.h;
  const RED = '#e5484d', BLUE = '#1d5fbf', GA = '가나다라마바', SIZE = { big: [240, 184], wide: [150, 118], '': [100, 100] };
  const sg = (a, b, sw = 2.4, dash = '', col = OL) => `<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const pg = (pts, fill) => `<polygon points="${FIG.h.P(pts)}" fill="${fill}" stroke="none"/>`;
  const lab = (p, s, size = 15, fill = OL, anchor = 'middle') => `<text x="${f1(p[0])}" y="${f1(p[1] + size * 0.36)}" text-anchor="${anchor}" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ctr = ps => [ps.reduce((s, q) => s + q[0], 0) / ps.length, ps.reduce((s, q) => s + q[1], 0) / ps.length];
  // ---- 직육면체 겨냥도. 자리 번호: 윗면 0 뒤왼쪽, 1 앞왼쪽, 2 앞오른쪽, 3 뒤오른쪽 / 아랫면 4~7은 그 바로 아래. 자리 4(뒤왼쪽 아래)가 보이지 않는 꼭짓점이에요
  const boxP = (w, h, d, W, H, sx = 0) => { const ox = d * 0.62, oy = d * 0.42, x = (W - w - ox) / 2 + sx, y = (H - h - oy) / 2 + oy;
    return [[x + ox, y - oy], [x, y], [x + w, y], [x + w + ox, y - oy], [x + ox, y + h - oy], [x, y + h], [x + w, y + h], [x + w + ox, y + h - oy]]; };
  const LOFF = [[-7, -9], [-12, -1], [-11, 13], [10, -7], [11, -10], [-10, 10], [3, 15], [12, 5]];
  const posOf = (L, k) => L < 4 ? (L - k + 4) % 4 : 4 + (L - k) % 4;   // 이름을 k칸 돌려 붙였을 때 꼭짓점 L(이름 번호)이 놓이는 자리
  const GOOD = EDGES.map(e => e.includes(4) ? 'd' : 's').join('');   // 바른 겨냥도: 자리 4와 만나는 모서리 3개만 점선
  // w, h, d: 크기, k: 꼭짓점 이름을 돌려 붙이는 칸 수(비우면 이름 없음), shade: 색칠할 면(FACES 번호), st: 모서리 12개의 선(s 실선, d 점선, n 없음), l1~l3: 가로·높이·세로 옆에 쓸 글자, ft: 색칠한 면에 쓸 글자
  FIG.add('g525_box', (w, h, d, k = '', shade = '', st = '', cls = '', l1 = '', l2 = '', l3 = '', ft = '') => { const [W, H] = SIZE[cls] || SIZE[''], small = cls !== 'big', P = boxP(+w, +h, +d, W, H, l2 || l3 ? -16 : 0), kk = k === '' ? 0 : +k, S = st || GOOD;
    let b = pg([P[1], P[2], P[6], P[5]], '#fff') + pg([P[0], P[1], P[2], P[3]], '#f1f5fa') + pg([P[2], P[3], P[7], P[6]], '#e3eaf2');
    const F = shade === '' ? null : FACES[+shade].map(L => P[posOf(L, kk)]);
    if (F) b += pg(F, 'rgba(250,190,50,0.62)');
    EDGES.forEach((e, i) => { if (S[i] === 'd') b += sg(P[e[0]], P[e[1]], small ? 1.8 : 2, small ? '4 3.5' : '6 5'); });
    EDGES.forEach((e, i) => { if (S[i] === 's') b += sg(P[e[0]], P[e[1]], small ? 2.2 : 2.6); });
    if (k !== '') P.forEach((p, i) => { b += lab([p[0] + LOFF[i][0], p[1] + LOFF[i][1]], V[i < 4 ? (i + kk) % 4 : 4 + (i + kk) % 4], 15); });
    if (F && ft) b += lab(ctr(F), ft, 16);
    if (l1) b += lab([(P[5][0] + P[6][0]) / 2, P[5][1] + 14], l1, 14, BLUE);
    if (l2) b += lab([P[3][0] + 7, (P[3][1] + P[7][1]) / 2], l2, 14, BLUE, 'start');
    if (l3) b += lab([(P[6][0] + P[7][0]) / 2 + 8, (P[6][1] + P[7][1]) / 2 + 10], l3, 14, BLUE, 'start');
    return svg(W, H, b, cls); });
  // ---- 꼭짓점·면·모서리를 화살표로 가리킨 직육면체(cube 1: 정육면체). perm: 위에서부터 꼭짓점, 면, 모서리 화살표에 붙일 기호 번호(0 ㉠, 1 ㉡, 2 ㉢)
  FIG.add('g525_parts', (cube, perm) => { const W = 250, H = 184, P = boxP(+cube ? 86 : 116, +cube ? 86 : 70, 60, W, H, -28), fc = ctr([P[2], P[3], P[7], P[6]]), tg = [P[3], fc, mid(P[6], P[7])], lx = W - 20, ly = [Math.max(16, P[3][1] - 10), fc[1], Math.min(H - 14, tg[2][1] + 20)];
    let b = pg([P[1], P[2], P[6], P[5]], '#fff6d8') + pg([P[0], P[1], P[2], P[3]], '#fffbe9') + pg([P[2], P[3], P[7], P[6]], '#f6e3a4');
    EDGES.forEach((e, i) => { b += GOOD[i] === 'd' ? sg(P[e[0]], P[e[1]], 2, '6 5') : ''; }); EDGES.forEach((e, i) => { b += GOOD[i] === 's' ? sg(P[e[0]], P[e[1]], 2.6) : ''; });
    tg.forEach((t, i) => { const s = [lx - 14, ly[i]], l = Math.hypot(t[0] - s[0], t[1] - s[1]), u = [(t[0] - s[0]) / l, (t[1] - s[1]) / l], n = [-u[1], u[0]], q = [t[0] - u[0] * 10, t[1] - u[1] * 10];
      b += sg(s, q, 2, '', RED) + `<polygon points="${FIG.h.P([t, [q[0] + n[0] * 4.5, q[1] + n[1] * 4.5], [q[0] - n[0] * 4.5, q[1] - n[1] * 4.5]])}" fill="${RED}"/>` + lab([lx, ly[i]], '㉠㉡㉢'[+String(perm)[i]], 18); });
    return svg(W, H, b, 'big'); });
  // ---- 입체도형 한 개 (보기용). box: 직육면체(w, h, d), 그 밖: 직육면체가 아닌 도형
  const FRONT = { tri: [[36, 0], [72, 54], [0, 54]], trap: [[22, 0], [50, 0], [72, 50], [0, 50]], para: [[26, 0], [76, 0], [50, 46], [0, 46]], penta: [[30, 0], [60, 24], [60, 58], [0, 58], [0, 24]] };
  const prism = (F0, d, c = ['#fff', '#eef3f9', '#dde6f0']) => { const ox = d * 0.62, oy = d * 0.42, xs = F0.map(p => p[0]), ys = F0.map(p => p[1]), sx = (110 - (Math.max(...xs) - Math.min(...xs)) - ox) / 2 - Math.min(...xs), sy = (100 - (Math.max(...ys) - Math.min(...ys)) - oy) / 2 + oy - Math.min(...ys);
    const F = F0.map(([x, y]) => [x + sx, y + sy]), B = F.map(([x, y]) => [x + ox, y - oy]), n = F.length, vis = F.map((p, i) => { const q = F[(i + 1) % n]; return (q[1] - p[1]) * ox + (q[0] - p[0]) * oy > 0; });   // 바깥쪽 법선이 뒤로 밀린 방향을 향하는 옆면만 보여요
    let b = '', hid = '', sol = '';
    F.forEach((p, i) => { const j = (i + 1) % n; if (vis[i]) b += pg([p, F[j], B[j], B[i]], Math.abs(F[j][0] - p[0]) > Math.abs(F[j][1] - p[1]) ? c[1] : c[2]); });
    b += pg(F, c[0]);
    F.forEach((p, i) => { const j = (i + 1) % n; sol += sg(p, F[j], 2.3); if (vis[i]) sol += sg(B[i], B[j], 2.3); else hid += sg(B[i], B[j], 1.7, '4 3.5');
      if (vis[i] || vis[(i + n - 1) % n]) sol += sg(p, B[i], 2.3); else hid += sg(p, B[i], 1.7, '4 3.5'); });
    return b + hid + sol; };
  const SOLID = { cyl: () => `<path d="M30 28 V76 A25 9 0 0 0 80 76 V28 Z" fill="#eef3f9" stroke="${OL}" stroke-width="2.3" stroke-linejoin="round"/><ellipse cx="55" cy="28" rx="25" ry="9" fill="#fff" stroke="${OL}" stroke-width="2.3"/><path d="M30 76 A25 9 0 0 1 80 76" fill="none" stroke="${OL}" stroke-width="1.7" stroke-dasharray="4 3.5"/>`,
    cylside: () => `<path d="M26 30 H82 A9 21 0 0 1 82 72 H26 Z" fill="#eef3f9" stroke="${OL}" stroke-width="2.3" stroke-linejoin="round"/><ellipse cx="26" cy="51" rx="9" ry="21" fill="#fff" stroke="${OL}" stroke-width="2.3"/><path d="M82 30 A9 21 0 0 0 82 72" fill="none" stroke="${OL}" stroke-width="1.7" stroke-dasharray="4 3.5"/>`,
    sphere: () => `<circle cx="55" cy="50" r="34" fill="#eef3f9" stroke="${OL}" stroke-width="2.3"/><path d="M21 50 A34 10 0 0 0 89 50" fill="none" stroke="${OL}" stroke-width="1.7"/><path d="M21 50 A34 10 0 0 1 89 50" fill="none" stroke="${OL}" stroke-width="1.7" stroke-dasharray="4 3.5"/>`,
    pyr: () => { const A = [14, 84], B = [70, 84], Cc = [96, 62], D = [40, 62], T0 = [54, 12]; return pg([A, B, T0], '#fff') + pg([B, Cc, T0], '#dde6f0') + [[D, A], [D, Cc], [D, T0]].map(e => sg(e[0], e[1], 1.7, '4 3.5')).join('') + [[A, B], [B, Cc], [A, T0], [B, T0], [Cc, T0]].map(e => sg(e[0], e[1], 2.3)).join(''); } };
  FIG.add('g525_solid', (kind, w, h, d) => svg(110, 100, kind === 'box' ? prism([[0, 0], [+w, 0], [+w, +h], [0, +h]], +d) : SOLID[kind] ? SOLID[kind]() : prism(FRONT[kind] || FRONT.tri, 34)));
  // ---- 전개도. rs: 면(직사각형) 목록 'x.y.w.h_…' (칸 단위), labs: 면에 쓸 글자(한 면에 한 글자), shade: 색칠할 면 번호, grid: 1이면 모눈
  // 면과 면 사이(접는 선)는 점선, 바깥 둘레(자른 선)는 실선으로 그려요
  FIG.add('g525_net', (rs, labs = '', shade = '', cls = '', grid = '') => { const Rr = String(rs).split('_').map(t => t.split('.').map(Number)), [W, H] = SIZE[cls] || SIZE[''], m = 9, mx = Math.max(...Rr.map(r => r[0] + r[2])), my = Math.max(...Rr.map(r => r[1] + r[3]));
    const u = Math.min((W - 2 * m) / mx, (H - 2 * m) / my, cls === 'big' ? 36 : 26), x0 = (W - mx * u) / 2, y0 = (H - my * u) / 2, small = cls !== 'big';
    const own = (x, y) => { let o = -1; Rr.forEach((r, i) => { if (x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3]) o = i; }); return o; }, ty = (p, q) => p === q ? 0 : p < 0 || q < 0 ? 1 : 2;
    let b = '', da = '', so = '';
    if (+grid) { let g = ''; for (let i = 0; i <= mx; i++) g += `M${f1(x0 + i * u)} ${f1(y0)} V${f1(y0 + my * u)} `; for (let j = 0; j <= my; j++) g += `M${f1(x0)} ${f1(y0 + j * u)} H${f1(x0 + mx * u)} `;
      b += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(mx * u)}" height="${f1(my * u)}" fill="#f4fbff"/><path d="${g}" stroke="#9ccbe9" stroke-width="0.9" fill="none"/>`; }
    Rr.forEach((r, i) => { b += `<rect x="${f1(x0 + r[0] * u)}" y="${f1(y0 + r[1] * u)}" width="${f1(r[2] * u)}" height="${f1(r[3] * u)}" fill="${shade !== '' && +shade === i ? '#f9cf4a' : +grid ? 'rgba(255,214,102,0.5)' : '#fff8dc'}"/>`; });
    const runs = (n, mm, t, P2) => { for (let j = 0; j <= n; j++) { let s = 0, cur = 0; for (let i = 0; i <= mm; i++) { const v = i < mm ? t(i, j) : 0; if (v !== cur) { if (cur === 1) so += sg(P2(s, j), P2(i, j), small ? 2.2 : 2.6); if (cur === 2) da += sg(P2(s, j), P2(i, j), small ? 1.5 : 1.9, small ? '3.5 3' : '5 4'); s = i; cur = v; } } } };
    runs(my, mx, (x, y) => ty(own(x, y - 1), own(x, y)), (x, y) => [x0 + x * u, y0 + y * u]);
    runs(mx, my, (y, x) => ty(own(x - 1, y), own(x, y)), (y, x) => [x0 + x * u, y0 + y * u]);
    b += da + so;
    [...String(labs)].forEach((ch, i) => { const r = Rr[i]; if (r) b += lab([x0 + (r[0] + r[2] / 2) * u, y0 + (r[1] + r[3] / 2) * u], ch, Math.max(11, Math.min(17, Math.min(r[2], r[3]) * u * 0.6))); });
    return svg(W, H, b, cls); });
  // ---- 정사각형 n개를 이어 붙인 모양을 모두 만들고(뒤집거나 돌려서 같은 것은 하나로), 접어 보아 전개도인지 가려요
  const nrm = cs => { const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1])); return cs.map(([x, y]) => [x - mx, y - my]).sort((p, q) => p[1] - q[1] || p[0] - q[0]); };
  const TF = [([x, y]) => [x, y], ([x, y]) => [-x, y], ([x, y]) => [x, -y], ([x, y]) => [-x, -y], ([x, y]) => [y, x], ([x, y]) => [-y, x], ([x, y]) => [y, -x], ([x, y]) => [-y, -x]];
  const ckey = cs => cs.map(c => c.join('.')).join('_'), NB = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const orients = cs => { const mp = new Map(); TF.forEach(t => { const o = nrm(cs.map(t)); mp.set(ckey(o), o); }); return [...mp.values()]; };
  const canon = cs => orients(cs).map(ckey).sort()[0];
  const grow = L => { const mp = new Map(); L.forEach(cs => cs.forEach(([x, y]) => NB.forEach(([dx, dy]) => { if (cs.some(q => q[0] === x + dx && q[1] === y + dy)) return; const n = [...cs, [x + dx, y + dy]], k = canon(n); if (!mp.has(k)) mp.set(k, nrm(n)); }))); return [...mp.values()]; };
  const POLY = { 1: [[[0, 0]]] }; for (let n = 2; n <= 7; n++) POLY[n] = grow(POLY[n - 1]);
  // 상자를 칸 위로 굴려서 접기: 칸마다 바닥에 닿는 면(0~5, 마주 보는 면은 번호 ^ 1)과, 가로·세로·높이가 dm 인 직육면체일 때 그 면의 자리·크기를 구해요
  const lay = (cs, dm = [1, 1, 1]) => { const at = (x, y) => cs.findIndex(c => c[0] === x && c[1] === y), S = cs.map(() => null), Q = [0]; S[0] = { b: 0, n: 2, e: 4, d: dm.slice(), x: 0, y: 0 };
    while (Q.length) { const i = Q.shift(), s = S[i], [dx, dy, dz] = s.d;
      NB.forEach(([ux, uy]) => { const j = at(cs[i][0] + ux, cs[i][1] + uy); if (j < 0 || S[j]) return;
        S[j] = ux === 1 ? { b: s.e, n: s.n, e: s.b ^ 1, d: [dz, dy, dx], x: s.x + dx, y: s.y } : ux === -1 ? { b: s.e ^ 1, n: s.n, e: s.b, d: [dz, dy, dx], x: s.x - dz, y: s.y }
          : uy === 1 ? { b: s.n ^ 1, n: s.b, e: s.e, d: [dx, dz, dy], x: s.x, y: s.y + dy } : { b: s.n, n: s.b ^ 1, e: s.e, d: [dx, dz, dy], x: s.x, y: s.y - dz }; Q.push(j); }); }
    const mx = Math.min(...S.map(s => s.x)), my = Math.min(...S.map(s => s.y)), rects = S.map(s => [s.x - mx, s.y - my, s.d[0], s.d[1]]), face = S.map(s => s.b);
    // 펼친 면끼리 겹치거나, 접는 선이 아닌 곳에서 맞닿으면 쓰지 않아요
    let clean = true; rects.forEach((p, i) => rects.forEach((q, j) => { if (j <= i || Math.abs(cs[i][0] - cs[j][0]) + Math.abs(cs[i][1] - cs[j][1]) === 1) return;
      const ix = Math.min(p[0] + p[2], q[0] + q[2]) - Math.max(p[0], q[0]), iy = Math.min(p[1] + p[3], q[1] + q[3]) - Math.max(p[1], q[1]); if ((ix > 0 && iy >= 0) || (iy > 0 && ix >= 0)) clean = false; }));
    return { rects, face, net: cs.length === 6 && new Set(face).size === 6, clean, str: rects.map(r => r.join('.')).join('_') }; };
  const NETS = POLY[6].filter(cs => lay(cs).net), NOTNET = POLY[6].filter(cs => !lay(cs).net), FIVE = POLY[5], SEVEN = POLY[7].filter(cs => orients(cs).some(o => Math.max(...o.map(c => c[0])) <= 4 && Math.max(...o.map(c => c[1])) <= 2));
  if (NETS.length !== 11 || NOTNET.length !== 24) throw new Error('정육면체 전개도는 11가지여야 해요');
  const land = cs => pick(orients(cs).filter(o => Math.max(...o.map(c => c[0])) >= Math.max(...o.map(c => c[1]))));   // 가로로 긴 방향으로 놓기
  const sqNet = cs => fg('g525_net', land(cs).map(c => `${c[0]}.${c[1]}.1.1`).join('_'), '', '', 'wide');
  const badNet = () => { const k = pick([6, 6, 6, 5, 7]), cs = pick(k === 6 ? NOTNET : k === 5 ? FIVE : SEVEN);
    return [sqNet(cs), k === 6 ? '정사각형이 6개이지만 접으면 서로 겹치는 면이 생겨요' : k === 5 ? '정사각형이 5개뿐이라서 면이 1개 모자라요' : '정사각형이 7개라서 면이 1개 남아요']; };
  // 전개도에서 색칠한 면과 평행한 면 찾기 (면 이름 가~바)
  const netPar = (shape, cub, ask) => () => { let L; do { L = lay(pick(orients(pick(NETS))), cub ? shuffle(pick([[1, 2, 3], [1, 2, 2], [2, 3, 3], [2, 2, 3]])) : [1, 1, 1]); } while (!L.clean);
    const ord = range(0, 5).sort((i, j) => (L.rects[i][1] + L.rects[i][3] / 2) - (L.rects[j][1] + L.rects[j][3] / 2) || L.rects[i][0] - L.rects[j][0]), nm = []; (cub ? shuffle(ord) : ord).forEach((i, r) => { nm[i] = GA[r]; });
    const z = R(0, 5), a = L.face.indexOf(L.face[z] ^ 1), rest = range(0, 5).filter(i => i !== z && i !== a).map(i => nm[i]).sort();
    return mk(`${shape}의 전개도예요. 이 전개도를 접어서 ${J(shape, '을', '를')} 만들었을 때 색칠한 ${ask(nm[z])} 어느 것일까요?\n${fg('g525_net', L.str, nm.join(''), z, 'big')}`, `면 ${nm[a]}`, shuffle(rest).map(v => `면 ${v}`),
      `전개도를 접으면 면 ${nm[z]}와 마주 보는 면은 면 ${nm[a]}예요. 마주 보는 두 면은 서로 평행해요. 나머지 면 ${rest.join(', ')}는 면 ${nm[z]}와 수직으로 만나요.`); };
  // 직육면체의 전개도(옆면 4개 한 줄 + 위아래 1개씩)와 잘못 그린 전개도
  const cubNet = (a, b, c, i, j, kind) => { const Wd = kind === 'strip' ? [a, b, b, a] : [a, b, a, b], X = [0, Wd[0], Wd[0] + Wd[1], Wd[0] + Wd[1] + Wd[2]], ot = v => v === a ? b : a, T0 = Math.max(a, b);
    const up = (n, w = Wd[n], h = ot(Wd[n])) => [X[n], T0 - h, w, h], dn = n => [X[n], T0 + c, Wd[n], ot(Wd[n])], Rr = Wd.map((w, n) => [X[n], T0, w, c]);
    if (kind === 'rot') Rr.push(up(i, ot(Wd[i]), Wd[i]), dn(j)); else if (kind === 'sq') Rr.push(up(i, Wd[i], Wd[i]), dn(j)); else if (kind === 'same') Rr.push(up(i), up(j !== i ? j : (i + 2) % 4));
    else if (kind === 'five') Rr.push(up(i)); else if (kind === 'seven') Rr.push(up(i), dn(j), up((i + 2) % 4)); else Rr.push(up(i), dn(j));
    const my = Math.min(...Rr.map(r => r[1])); return fg('g525_net', Rr.map(r => [r[0], r[1] - my, r[2], r[3]].join('.')).join('_'), '', '', 'wide', 1); };
  const bigBox = (k, shade = '') => fg('g525_box', pick([104, 116, 128]), pick([58, 68, 78]), pick([56, 66]), k, shade, '', 'big');
  const SOLNO = { cyl: '둥근 기둥 모양은 굽은 면이 있어요', cylside: '둥근 기둥 모양은 굽은 면이 있어요', sphere: '공 모양은 굽은 면으로만 되어 있어요', tri: '삼각형 모양의 면이 있어요', pyr: '삼각형 모양의 면이 있어요', trap: '사다리꼴 모양의 면이 있어요', para: '직사각형이 아닌 평행사변형 모양의 면이 있어요', penta: '오각형 모양의 면이 있어요' };
  const BOXES = [[58, 34, 30], [38, 56, 26], [66, 24, 36], [34, 40, 52], [44, 44, 32], [70, 40, 18]], boxFig = v => fg('g525_solid', 'box', ...v);
  const PARTS = ['꼭짓점', '면', '모서리'], SYM = '㉠㉡㉢';
  Object.assign(T, {
    1: () => { const x = pick([['dice', '주사위'], ['snack', '과자 상자'], ['tissue', '휴지 상자'], ['eraser', '지우개'], ['wood', '나무토막'], ['book', '책']]), ws = sample([['ball', '농구공'], ['can', '음료수 캔'], ['roll', '두루마리 휴지'], ['drum', '작은북'], ['glue', '딱풀'], ['marble', '구슬']], 3);
      return mk('다음 중 직육면체 모양인 물건은 어느 것일까요?', fg('obj', x[0]), ws.map(w => fg('obj', w[0])), `직육면체는 직사각형 모양의 면 6개로 둘러싸인 도형이에요. ${ws.map(w => w[1]).join(', ')}에는 굽은 면이 있어요. 직육면체 모양인 물건은 ${Y(x[1])}.`); },
    2: () => mk('다음 중 직육면체는 어느 것일까요?', boxFig(pick(BOXES)), sample(Object.keys(SOLNO), 3).map(k => fg('g525_solid', k)), '직육면체는 직사각형 모양의 면 6개로 둘러싸인 도형이에요. 굽은 면이 있거나, 삼각형·사다리꼴처럼 직사각형이 아닌 면이 있으면 직육면체가 아니에요.'),
    3: () => { const k = pick(Object.keys(SOLNO));
      return mk('다음 중 직육면체가 아닌 것은 어느 것일까요?', fg('g525_solid', k), sample(BOXES, 3).map(boxFig), `직육면체는 직사각형 모양의 면 6개로 둘러싸인 도형이에요. ${SOLNO[k]}. 그래서 직육면체가 아니에요. 정사각형도 직사각형이므로 정육면체는 직육면체예요.`); },
    4: () => { const pm = shuffle([0, 1, 2]), sh = p => [0, 1, 2].map(s => `${SYM[s]} ${PARTS[p.indexOf(s)]}`).join(', ');
      return mk(`직육면체의 각 부분을 화살표로 가리켰어요. ㉠, ㉡, ㉢의 이름을 바르게 짝 지은 것은 어느 것일까요?\n${fg('g525_parts', 0, pm.join(''))}`, sh(pm), shuffle([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).map(sh),
        `${DEFE} 그래서 ${sh(pm)}이에요.`); },
    8: () => { const s = pick([72, 80, 88]);
      return mk(`그림과 같이 정사각형 모양의 면 6개로 둘러싸인 도형을 무엇이라고 할까요?\n${fg('g525_box', s, s, Math.round(s * 0.62), '', '', '', 'big')}`, '정육면체', sample(['정사면체', '정사각형', '정육각형', '원기둥', '구', '육각형'], 3), '정사각형 모양의 면 6개로 둘러싸인 도형을 정육면체라고 해요.'); },
    9: () => { const a = R(2, 9), sq = v => `한 변의 길이가 ${v} cm인 정사각형`, s = pick([76, 84]);
      return mk(`한 모서리의 길이가 ${a} cm인 정육면체예요. 색칠한 면 ㉠은 어떤 모양일까요?\n${fg('g525_box', s, s, Math.round(s * 0.62), '', pick([0, 4]), '', 'big', `${a} cm`, '', '', '㉠')}`, sq(a),
        shuffle([`가로가 ${a * 2} cm, 세로가 ${a} cm인 직사각형`, sq(a + 1), `한 변의 길이가 ${a} cm인 정삼각형`, `지름이 ${a} cm인 원`, sq(a * 2), `가로가 ${a} cm, 세로가 ${a + 2} cm인 직사각형`]),
        `정육면체는 정사각형 모양의 면 6개로 둘러싸인 도형이에요. 겨냥도에서는 비스듬하게 보여도, 모서리의 길이가 모두 ${a} cm이므로 면은 ${sq(a)}이에요.`); },
    11: () => { const pm = shuffle([0, 1, 2]), s = R(0, 2), nm = PARTS[pm.indexOf(s)];
      return mk(`정육면체의 각 부분을 화살표로 가리켰어요. ${SYM[s]}이 가리키는 부분의 이름은 무엇일까요?\n${fg('g525_parts', 1, pm.join(''))}`, nm, [...PARTS.filter(v => v !== nm), pick(['대각선', '각', '겨냥도', '전개도'])], `${DEFE} ${SYM[s]}이 가리키는 부분은 ${Y(nm)}.`); },
    14: () => { const dm = [pick([66, 74, 82]), pick([38, 46]), pick([36, 44])], bx = st => fg('g525_box', ...dm, '', '', st, 'wide'), flip = (i, ch) => GOOD.slice(0, i) + ch + GOOD.slice(i + 1);
      return mk('직육면체의 겨냥도를 바르게 그린 것은 어느 것일까요?', bx(GOOD), shuffle(['s'.repeat(12), 'd'.repeat(12), [...GOOD].map(ch => ch === 's' ? 'd' : 's').join(''), flip(pick([4, 7, 8]), 's'), flip(pick([1, 5, 9, 10]), 'd')]).map(bx),
        '겨냥도를 그릴 때 보이는 모서리 9개는 실선으로, 보이지 않는 모서리 3개는 점선으로 그려요. 보이지 않는 모서리를 실선으로 그리거나, 보이는 모서리를 점선으로 그리면 안 돼요.'); },
    15: () => { const cube = Math.random() < 0.4, s = pick([44, 50]), dm = cube ? [s, s, Math.round(s * 0.62)] : [pick([66, 74, 82]), pick([38, 46]), pick([36, 44])], bx = st => fg('g525_box', ...dm, '', '', st, 'wide'), H3 = [4, 7, 8];
      const set = o => [...GOOD].map((ch, i) => H3.includes(i) ? o[H3.indexOf(i)] : ch).join(''), sh = cube ? '정육면체' : '직육면체';
      return mk(`${sh}의 겨냥도를 그리다 말았어요. 보이지 않는 모서리를 바르게 그려서 겨냥도를 완성한 것은 어느 것일까요?\n${bx(set('nnn'))}`, bx(GOOD), shuffle(['sss', 'ndd', 'dnd', 'ddn', 'sdd', 'dsd', 'dds', 'nnd', 'ssd']).map(o => bx(set(o))),
        `${sh}의 겨냥도에서 보이지 않는 모서리는 3개이고, 모두 점선으로 그려요. 보이지 않는 모서리 3개는 보이지 않는 꼭짓점 한 곳에서 만나요.`); },
    16: () => { const k = R(0, 3), h = 4 + k, hf = [0, 1, 2, 3, 4, 5].filter(i => FACES[i].includes(h)), vf = [0, 1, 2, 3, 4, 5].filter(i => !FACES[i].includes(h)), ok = pick(vf);
      return mk(`직육면체의 겨냥도예요. 이 겨냥도에서 보이는 면은 어느 것일까요?\n${bigBox(k)}`, fn(ok), hf.map(fn),
        `점선으로 그린 모서리가 있는 면은 보이지 않는 면이에요. 보이지 않는 꼭짓점 ${V[h]}과 만나는 ${hf.map(fn).join(', ')}은 보이지 않고, ${fn(ok)}은 실선으로 그려진 모서리로 둘러싸인, 보이는 면이에요.`); },
    17: () => { const k = R(0, 3), h = 4 + k, he = EDGES.filter(e => e.includes(h)), ok = pick(EDGES.filter(e => !e.includes(h)));
      return mk(`직육면체의 겨냥도예요. 이 겨냥도에서 보이지 않는 모서리가 아닌 것은 어느 것일까요?\n${bigBox(k)}`, en(ok), he.map(en),
        `보이지 않는 모서리는 점선으로 나타내요. 보이지 않는 꼭짓점 ${V[h]}과 만나는 ${he.map(en).join(', ')}이 보이지 않는 모서리이고, ${en(ok)}은 실선으로 그린, 보이는 모서리예요.`); },
    18: () => { const f = R(0, 5);
      return mk(`직육면체에서 색칠한 ${fn(f)}과 평행한 면은 어느 것일까요?\n${bigBox(R(0, 3), f)}`, fn(OPP[f]), shuffle([0, 1, 2, 3, 4, 5].filter(i => i !== f && i !== OPP[f])).map(fn),
        `직육면체에서 마주 보는 두 면은 서로 평행해요. ${fn(f)}과 마주 보는 면은 ${fn(OPP[f])}이에요.`); },
    20: () => { const f = R(0, 5);
      return mk(`직육면체에서 색칠한 ${fn(f)}과 수직으로 만나는 면이 아닌 것은 어느 것일까요?\n${bigBox(R(0, 3), f)}`, fn(OPP[f]), sample([0, 1, 2, 3, 4, 5].filter(i => i !== f && i !== OPP[f]), 3).map(fn),
        `${fn(OPP[f])}은 ${fn(f)}과 마주 보는 면이라서 수직으로 만나지 않고 서로 평행해요. 나머지 면 4개는 ${fn(f)}과 수직으로 만나요.`); },
    22: () => { const f = R(0, 5), g = pick([0, 1, 2, 3, 4, 5].filter(i => i !== f && i !== OPP[f]));
      return mk(`직육면체에서 서로 만나는 두 면인 ${fn(f)}과 ${fn(g)}의 관계를 바르게 말한 것은 어느 것일까요?\n${bigBox(R(0, 3))}`, '서로 수직이에요.',
        sample(['서로 평행해요.', '서로 마주 보고 있어요.', '계속 늘여도 만나지 않아요.', '직각보다 작은 각으로 비스듬히 만나요.'], 3), `직육면체에서 서로 만나는 두 면은 수직이에요. ${fn(f)}과 ${fn(g)}은 직각으로 만나요.`); },
    23: () => { const k = R(0, 2), cube = k === 2 || Math.random() < 0.5, sh = cube ? '정육면체' : '직육면체'; let L; do { L = lay(land(pick(NETS)), cube ? [1, 1, 1] : shuffle([1, 2, 3])); } while (!L.clean);
      const F = fg('g525_net', L.str, '', '', 'big');
      if (k === 2) return mk(`정육면체의 전개도예요. 정육면체의 전개도에는 정사각형 모양의 면이 모두 몇 개 있을까요?\n${F}`, '6개', gae(sample([4, 5, 7, 8, 12], 3)), '정육면체의 면은 6개이므로 전개도에도 정사각형이 6개 있어요.');
      return mk(`${k === 0 ? `그림과 같이 ${sh}의 모서리를 잘라서 펼친 그림을 ${sh}의 무엇이라고 할까요?` : `그림과 같이 ${J(sh, '을', '를')} 펼쳐서 잘린 모서리는 실선으로, 접히는 모서리는 점선으로 나타낸 그림을 ${sh}의 무엇이라고 할까요?`}\n${F}`,
        '전개도', sample(['겨냥도', '밑면', '옆면', '모서리', '꼭짓점'], 3), `${sh}의 모서리를 잘라서 펼친 그림을 ${sh}의 전개도라고 해요.`); },
    24: () => mk('크기가 같은 정사각형을 이어 붙여 만든 모양이에요. 정육면체의 전개도인 것은 어느 것일까요?', sqNet(pick(NETS)), range(0, 9).map(() => badNet()[0]),
      '접었을 때 겹치는 면 없이 면 6개로 정육면체가 되는 것을 찾아요. 정사각형이 6개가 아니거나, 접었을 때 서로 겹치는 면이 있으면 정육면체의 전개도가 아니에요.'),
    25: () => { const b = badNet();
      return mk('크기가 같은 정사각형을 이어 붙여 만든 모양이에요. 정육면체의 전개도가 아닌 것은 어느 것일까요?', b[0], sample(NETS, 3).map(sqNet), `정육면체의 전개도는 정사각형 6개로 되어 있고, 접었을 때 겹치는 면이 없어야 해요. 정답인 모양은 ${b[1]}. 그래서 정육면체의 전개도가 아니에요.`); },
    26: netPar('정육면체', false, z => `면 ${z}와 평행한 면은`),
    27: () => { const sh = pick(['직육면체', '정육면체']), pr = (x, y) => `㉠ ${x}, ㉡ ${y}`; let L; do { L = lay(land(pick(NETS)), sh === '정육면체' ? [1, 1, 1] : shuffle([1, 2, 3])); } while (!L.clean);
      const F = fg('g525_net', L.str, '', '', 'big');
      return Math.random() < 0.5 ? mk(`「그림은 ${J(sh, '을', '를')} 펼쳐서 접혔던 부분을 ㉠으로 나타낸 것이에요. 이와 같은 그림을 ${sh}의 ㉡라고 해요.」\n㉠, ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n${F}`, pr('점선', '전개도'),
          [pr('실선', '전개도'), pr('점선', '겨냥도'), pr('실선', '겨냥도')], `${J(sh, '을', '를')} 펼쳐서 평면에 그린 그림을 ${sh}의 전개도라고 해요. 전개도에서 접히는 부분은 점선으로 나타내요.`)
        : mk(`「그림과 같은 ${sh}의 전개도에서 잘린 모서리는 ㉠으로, 잘리지 않고 접히는 모서리는 ㉡으로 나타내요.」\n㉠, ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n${F}`, pr('실선', '점선'),
          [pr('점선', '실선'), pr('실선', '실선'), pr('점선', '점선')], '전개도에서 잘린 모서리는 실선으로, 접히는 모서리는 점선으로 나타내요.'); },
    28: () => { const [a, b] = pick([[2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3]]), c = pick([1, 2, 3].filter(v => v !== a && v !== b).concat(2)), i = R(0, 3), j = R(0, 3);
      return mk('모눈종이에 직육면체의 전개도를 그렸어요. 바르게 그린 것은 어느 것일까요?', cubNet(a, b, c, i, j, 'ok'), shuffle(['rot', 'sq', 'same', 'five', 'seven', 'strip']).map(k => cubNet(a, b, c, i, j, k)),
        '직육면체의 전개도에는 면이 6개 있고, 모양과 크기가 같은 면이 2개씩 3쌍 있어요. 접었을 때 겹치는 면이 없어야 하고, 서로 만나는 모서리의 길이가 같아야 해요.'); },
    29: netPar('직육면체', true, z => `면 ${z}와 평행한 면은`),
    30: netPar('직육면체', true, z => `면 ${z}와 평행해서 서로 만나지 않는 면은`)
  });
  const META = { 1: ['직육면체 알아보기', 97], 2: ['직육면체 알아보기', 96], 3: ['직육면체 알아보기', 95], 4: ['직육면체의 구성요소', 95], 5: ['직육면체의 구성요소', 85], 6: ['직육면체 면의 모양과 모서리의 길이 알아보기', 89], 7: ['정육면체 알아보기', 94], 8: ['정육면체 알아보기', 96], 9: ['정육면체 알아보기', 94], 10: ['정육면체 구성요소', 90],
    11: ['정육면체 구성요소', 95], 12: ['정육면체 구성요소', 90], 13: ['직육면체와 정육면체의 관계', 86], 14: ['직육면체의 겨냥도', 96], 15: ['직육면체의 겨냥도', 96], 16: ['겨냥도에서 보이는/보이지 않는 구성요소', 84], 17: ['겨냥도에서 보이는/보이지 않는 구성요소', 83], 18: ['평행한 면 알아보기', 96], 19: ['평행한 면 알아보기', 82], 20: ['수직인 면 알아보기', 90],
    21: ['수직인 면 알아보기', 90], 22: ['수직인 면 알아보기', 81], 23: ['정육면체의 전개도 알아보기', 93], 24: ['정육면체의 전개도 알아보기', 82], 25: ['정육면체의 전개도 알아보기', 74], 26: ['정육면체의 전개도를 접었을 때 만나는 부분', 87], 27: ['직육면체의 전개도 알아보기', 82], 28: ['직육면체의 전개도 알아보기', 77], 29: ['직육면체의 전개도를 접었을 때 만나는 부분', 91], 30: ['직육면체의 전개도를 접었을 때 만나는 부분', 91] };
  return C.unit({ unit: '직육면체', key: '5-2-4', max: 120, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_2_5;
