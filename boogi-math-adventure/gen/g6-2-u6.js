// 스쿨 go 문제 생성기 — 초6 2학기 6단원 「원기둥, 원뿔, 구」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-2] 06. 원기둥, 원뿔, 구」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본이 그림(입체도형, 전개도, 돌리기 전의 평면도형) 문제인 유형은 파일 아래쪽 「그림으로 내는 유형」에서 그림으로 내요. 위쪽 T 의 글 유형은 그 바탕이에요.
// 꼭짓점 이름(ㄱ 기역 … ㅇ 이응)은 모두 받침이 있어서 뒤에 「이/은/과」를 그대로 붙였어요.
const GEN_6_2_6 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const NUM = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔' };
  const P = n => `${NUM[n]}각형`, prism = n => `${NUM[n]}각기둥`, pyr = n => `${NUM[n]}각뿔`;
  const cm = v => `${v} cm`;
  // 입체도형을 말로
  const CYL = '위와 아래에 있는 면이 서로 평행하고 합동인 원이고, 옆을 둘러싼 면이 굽은 면인 입체도형';
  const CYL2 = '눕혀 놓았을 때 왼쪽과 오른쪽에 있는 면이 서로 평행하고 합동인 원이고, 그 사이를 굽은 면이 둘러싼 입체도형';
  const FRUS = '위와 아래에 있는 면이 서로 평행하지만 크기가 다른 원이고, 옆을 둘러싼 면이 굽은 면인 입체도형';
  const CONE = '평평한 면이 원 1개이고, 옆을 둘러싼 면이 굽은 면인 뿔 모양의 입체도형';
  const BALL = '굽은 면으로만 둘러싸인 공 모양의 입체도형';
  const prismD = n => `위와 아래에 있는 면이 서로 평행하고 합동인 ${P(n)}이고, 옆을 둘러싼 면이 모두 직사각형인 입체도형`;
  const pyrD = n => `평평한 밑면이 ${P(n)} 1개이고, 옆을 둘러싼 면이 모두 삼각형인 뿔 모양의 입체도형`;
  // 옳은 것 / 옳지 않은 것 고르기
  const tf = (head, TR, FA, e) => { const wantTrue = Math.random() < 0.5, ok = pick(wantTrue ? TR : FA);
    return mk(`${head} ${wantTrue ? '옳은' : '옳지 않은'} 것은 어느 것일까요?`, ok, sample(wantTrue ? FA : TR, 3), e(ok, wantTrue)); };
  // 이름: 한 일 꼴의 보기에서 바르게 한 사람 고르기
  const who = (q, good, bads, e) => { const nm = sample(NAMES, 4);
    return mk(q, `${nm[0]}: ${good}`, sample(bads, 3).map((b, i) => `${nm[i + 1]}: ${b}`), e(nm[0])); };
  // 원기둥과 각기둥 비교 (9, 10번)
  const cmpQ = (el, f) => () => { const n = R(3, 8), sh = prism(n), pr = (a, b) => `㉠ ${a}, ㉡ ${b}`, v = f(n);
    return mk(`원기둥과 ${J(sh, '을', '를')} 비교하려고 해요.\n「원기둥에는 ${el}이 ㉠개 있고, ${sh}에는 ${el}이 ㉡개 있어요.」\n㉠과 ㉡에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`.replace(/모서리이/g, '모서리가'), pr(0, v),
      shuffle([pr(0, 0), pr(0, n), pr(el === '꼭짓점' ? 1 : 2, n), pr(2, v), pr(0, el === '꼭짓점' ? 3 * n : 2 * n), pr(1, v)]),
      `원기둥에는 ${J(el, '이', '가')} 없으므로 0개예요. ${sh}의 ${J(el, '은', '는')} ${n} × ${v / n} = ${v}(개)예요.`); };
  // 전개도의 각 부분의 길이 (13, 15번)
  const netQ = wantH => () => { const L = pick(['ㄱㄴㄷㄹ', 'ㅁㅂㅅㅇ', 'ㄴㄷㄹㅁ', 'ㄷㄹㅁㅂ']), [a, b, c, d] = L.split(''), seg = s => `선분 ${s}`;
    const first = Math.random() < 0.5, circ = first ? [a + d, b + c] : [a + b, d + c], hs = first ? [a + b, d + c] : [a + d, b + c], ok = pick(wantH ? hs : circ), no = wantH ? circ : hs;
    return mk(`원기둥의 전개도에서 옆면은 직사각형 ${L}이고, 밑면인 원 2개는 변 ${circ[0]}과 변 ${circ[1]}에 하나씩 맞닿아 있어요.\n이 전개도에서 원기둥의 ${wantH ? '높이' : '밑면의 둘레'}와 길이가 같은 선분은 어느 것일까요?`, seg(ok), [...no.map(seg), seg(a + c), seg(b + d)],
      wantH ? `원기둥의 높이와 길이가 같은 선분은 옆면에서 밑면과 맞닿지 않은 변이므로 ${seg(hs[0])}, ${seg(hs[1])}이에요.` : `원기둥의 밑면의 둘레와 길이가 같은 선분은 옆면에서 밑면과 맞닿은 변이므로 ${seg(circ[0])}, ${seg(circ[1])}이에요.`); };

  const T = {
    1: () => { const E = '위와 아래에 있는 면이 서로 평행하고 합동인 원으로 되어 있는 입체도형을 원기둥이라고 해요.';
      if (Math.random() < 0.6) { const pr = (a, b) => `㉠ ${a}, ㉡ ${b}`;
        return mk('「위와 아래에 있는 면이 서로 ㉠하고 합동인 ㉡으로 되어 있는 입체도형을 원기둥이라고 해요.」\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?', pr('평행', '원'),
          shuffle([pr('수직', '원'), pr('평행', '사각형'), pr('평행', '삼각형'), pr('수직', '사각형'), pr('수직', '삼각형')]), `${E} 그래서 ㉠은 평행, ㉡은 원이에요.`); }
      return mk('「위와 아래에 있는 면이 서로 평행하고 합동인 □으로 되어 있는 입체도형을 원기둥이라고 해요.」\n□ 안에 알맞은 말은 어느 것일까요?', '원', sample(['삼각형', '사각형', '오각형', '육각형', '직사각형'], 3), E); },
    2: () => tf('원기둥에 대한 설명으로', ['원기둥은 위와 아래에 있는 면이 서로 평행해요.', '원기둥은 위와 아래에 있는 면이 서로 합동이에요.', '원기둥의 위와 아래에 있는 면은 원 모양이에요.', '원기둥은 위와 아래에 있는 면이 서로 평행하고 합동인 원으로 이루어진 입체도형이에요.', '원기둥의 옆을 둘러싼 면은 굽은 면이에요.'],
      ['원기둥은 위와 아래에 있는 면이 서로 수직이에요.', '원기둥의 위와 아래에 있는 면은 크기가 서로 달라요.', '원기둥의 위와 아래에 있는 면은 사각형 모양이에요.', '원기둥은 평평한 면이 1개뿐이에요.', '원기둥에는 뾰족한 부분이 있어요.', '원기둥의 옆을 둘러싼 면은 평평한 면이에요.'],
      (ok, t) => `원기둥은 위와 아래에 있는 면이 서로 평행하고 합동인 원으로 이루어진 입체도형이에요. 그래서 「${ok}」${t ? '가 옳은' : '가 옳지 않은'} 설명이에요.`),
    3: () => { const n = R(3, 6), ok = pick([CYL, CYL2]);
      return mk('다음 중 원기둥은 어느 것일까요?', ok, sample([FRUS, prismD(n), CONE, BALL, '위와 아래에 있는 면이 합동인 원이지만, 서로 평행하지 않고 한쪽으로 기울어져 있는 입체도형'], 3),
        '위와 아래에 있는 면이 서로 평행하고, 합동인 원으로 되어 있는 입체도형을 원기둥이라고 해요.'); },
    4: () => who('세워 놓은 원기둥의 밑면을 모두 색칠하려고 해요. 바르게 색칠한 사람은 누구일까요?', '위에 있는 원 모양의 면과 아래에 있는 원 모양의 면을 색칠했어요.',
      ['위에 있는 원 모양의 면만 색칠했어요.', '아래에 있는 원 모양의 면만 색칠했어요.', '옆을 둘러싼 굽은 면만 색칠했어요.', '위에 있는 원 모양의 면과 옆을 둘러싼 굽은 면을 색칠했어요.', '아래에 있는 원 모양의 면과 옆을 둘러싼 굽은 면을 색칠했어요.'],
      n => `원기둥의 밑면은 서로 평행하고 합동인 두 면이에요. 위와 아래에 있는 원 모양의 두 면을 모두 색칠한 사람은 ${Y(n)}.`),
    5: () => tf('원기둥에 대한 설명으로', ['원기둥의 밑면은 원이에요.', '원기둥의 밑면은 2개예요.', '원기둥의 두 밑면은 서로 평행하고 합동이에요.', '원기둥의 옆면은 굽은 면이에요.', '원기둥에서 두 밑면에 수직인 선분의 길이를 높이라고 해요.', '원기둥에서 두 밑면과 만나는 면을 옆면이라고 해요.'],
      ['원기둥의 밑면은 사각형이에요.', '원기둥의 밑면은 1개예요.', '원기둥의 밑면은 3개예요.', '원기둥의 옆면은 2개예요.', '원기둥의 옆면은 평평한 면이에요.', '원기둥에는 꼭짓점이 2개 있어요.', '원기둥의 높이는 밑면의 지름과 항상 같아요.'],
      (ok, t) => `원기둥의 밑면은 서로 평행하고 합동인 원 2개이고, 옆면은 굽은 면 1개예요. 그래서 「${ok}」${t ? '가 옳은' : '가 옳지 않은'} 설명이에요.`),
    6: () => { const [a, b] = sample(range(3, 12), 2);
      return mk(`가로가 ${cm(a)}, 세로가 ${cm(b)}인 직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만들 수 있는 입체도형은 어느 것일까요?`, '원기둥', sample(['구', '원뿔', '사각기둥', '삼각기둥', '사각뿔', '삼각뿔'], 3),
        '직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요.'); },
    7: () => { if (Math.random() < 0.6) { const a = R(3, 12);
        return mk(`한 변의 길이가 ${cm(a)}인 정사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만들 수 있는 입체도형은 어느 것일까요?`, '원기둥', sample(['구', '원뿔', '정육면체', '삼각기둥', '사각뿔', '사각기둥'], 3),
          '정사각형이나 직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요.'); }
      return mk('종이를 한 바퀴 돌려서 원기둥을 만들려고 해요. 어떤 종이를 어떻게 돌려야 할까요?', '직사각형 모양의 종이를 한 변을 기준으로 돌려요.',
        sample(['직각삼각형 모양의 종이를 직각을 낀 한 변을 기준으로 돌려요.', '반원 모양의 종이를 지름을 기준으로 돌려요.', '원 모양의 종이를 지름을 기준으로 돌려요.', '정삼각형 모양의 종이를 가운데를 지나는 접는 선을 기준으로 돌려요.'], 3),
        '직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요. 직각삼각형을 돌리면 원뿔, 반원을 돌리면 구가 돼요.'); },
    8: () => { const [a, b] = sample(range(2, 12), 2), ver = Math.random() < 0.5, r = ver ? a : b, h = ver ? b : a, cy = (x, y) => `밑면의 반지름이 ${cm(x)}, 높이가 ${cm(y)}인 원기둥`;
      return mk(`가로가 ${cm(a)}, 세로가 ${cm(b)}인 직사각형 모양의 종이를 ${ver ? '세로' : '가로'}인 변을 기준으로 한 바퀴 돌려서 만들 수 있는 입체도형은 어느 것일까요?`, cy(r, h),
        [cy(h, r), ...shuffle([`밑면의 지름이 ${cm(r)}, 높이가 ${cm(h)}인 원기둥`, `밑면의 반지름이 ${cm(r)}, 높이가 ${cm(h)}인 원뿔`, `밑면이 한 변의 길이가 ${cm(r)}인 정사각형이고, 높이가 ${cm(h)}인 사각기둥`, `밑면의 지름이 ${cm(h)}, 높이가 ${cm(r)}인 원기둥`])],
        `직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요. 기준이 된 ${ver ? '세로' : '가로'} ${J(cm(h), '이', '가')} 높이, ${ver ? '가로' : '세로'} ${J(cm(r), '이', '가')} 밑면의 반지름이 돼요.`); },
    9: cmpQ('꼭짓점', n => 2 * n),
    10: cmpQ('모서리', n => 3 * n),
    11: () => { const E = '원기둥의 전개도에서 밑면의 모양은 원이고 옆면의 모양은 직사각형이에요.';
      if (Math.random() < 0.6) return mk('원기둥의 전개도에서 밑면의 모양은 어떤 도형일까요?', '원', sample(['삼각형', '사각형', '오각형', '육각형', '직사각형', '반원'], 3), E);
      return mk('원기둥의 전개도에서 옆면의 모양은 어떤 도형일까요?', '직사각형', sample(['원', '삼각형', '오각형', '육각형', '사다리꼴', '부채꼴'], 3), E); },
    12: () => mk('다음 중 원기둥의 전개도는 어느 것일까요?', pick(['직사각형 1개와, 그 직사각형의 위쪽 변과 아래쪽 변에 하나씩 붙은 합동인 원 2개로 된 그림', '합동인 원 2개가 직사각형 1개의 마주 보는 두 변에 하나씩 붙어 있는 그림']),
      sample(['사다리꼴 1개와, 그 사다리꼴의 위쪽 변과 아래쪽 변에 하나씩 붙은 합동인 원 2개로 된 그림', '직사각형 1개와, 그 직사각형의 아래쪽 변에만 나란히 붙은 합동인 원 2개로 된 그림', '부채꼴 1개와, 그 부채꼴의 굽은 선에 붙은 원 1개로 된 그림',
        '굽은 띠 모양 1개와, 그 띠의 위쪽과 아래쪽에 하나씩 붙은 원 2개로 된 그림', '직사각형 1개와, 그 직사각형의 위쪽 변에 붙은 원 1개로 된 그림', '직사각형 1개와, 그 직사각형의 위쪽 변과 아래쪽 변에 하나씩 붙은 크기가 다른 원 2개로 된 그림'], 3),
      '원기둥의 전개도를 그리면 옆면은 직사각형이고, 직사각형의 위와 아래에 합동인 원이 하나씩 있어요.'),
    13: netQ(true),
    14: () => { if (Math.random() < 0.5) return who('원기둥의 전개도에서 밑면의 둘레와 길이가 같은 선분에 모두 표시하려고 해요. 바르게 표시한 사람은 누구일까요?', '옆면인 직사각형의 변 중에서 밑면인 원과 맞닿은 두 변에 표시했어요.',
        ['옆면인 직사각형의 변 중에서 밑면인 원과 맞닿지 않은 두 변에 표시했어요.', '옆면인 직사각형의 네 변에 모두 표시했어요.', '밑면인 두 원의 지름에 표시했어요.', '밑면인 두 원의 반지름에 표시했어요.', '옆면인 직사각형의 변 중에서 원과 맞닿은 변 하나와 맞닿지 않은 변 하나에 표시했어요.'],
        n => `원기둥의 전개도에서 옆면의 가로(밑면과 맞닿은 변)는 밑면의 둘레와 길이가 같아요. 바르게 표시한 사람은 ${Y(n)}.`);
      const r = R(2, 5), d = 2 * r, byD = Math.random() < 0.5;
      return mk(`밑면의 ${byD ? `지름이 ${cm(d)}` : `반지름이 ${cm(r)}`}인 원기둥의 전개도가 있어요.\n옆면인 직사각형의 변 중에서 밑면인 원과 맞닿은 변의 길이는 몇 cm일까요? (원주율: 3)`, cm(3 * d), shuffle([3 * r, d, 4 * r, 5 * r]).map(cm),
        `옆면에서 밑면과 맞닿은 변의 길이는 밑면의 둘레와 같아요. (밑면의 둘레) = (지름) × (원주율) = ${d} × 3 = ${3 * d}(cm)`); },
    15: netQ(false),
    16: () => who('원기둥의 전개도를 그렸어요. 바르게 그린 사람은 누구일까요?', '옆면을 직사각형으로 그리고, 합동인 원 2개를 직사각형의 위쪽 변과 아래쪽 변에 하나씩 붙였어요.',
      ['옆면을 사다리꼴로 그리고, 합동인 원 2개를 사다리꼴의 위쪽 변과 아래쪽 변에 하나씩 붙였어요.', '옆면을 직사각형으로 그리고, 크기가 다른 원 2개를 직사각형의 위쪽 변과 아래쪽 변에 하나씩 붙였어요.', '옆면을 직사각형으로 그리고, 합동인 원 2개를 모두 직사각형의 아래쪽 변에 붙였어요.',
        '옆면을 직사각형으로 그리고, 원을 직사각형의 위쪽 변에 1개만 붙였어요.', '옆면을 부채꼴로 그리고, 원 1개를 부채꼴의 굽은 선에 붙였어요.'],
      n => `두 밑면은 합동인 원으로 그리고 옆면은 직사각형이 되도록 그려요. 바르게 그린 사람은 ${Y(n)}.`),
    17: () => { const E = '두 밑면은 합동인 원으로 그리고, 옆면은 직사각형이 되도록 그려요.';
      if (Math.random() < 0.5) { const up = Math.random() < 0.5, has = up ? '위쪽' : '아래쪽', need = up ? '아래쪽' : '위쪽', side = pick(['왼쪽', '오른쪽']);
        return mk(`원기둥의 전개도를 그리다가 말았어요. 지금까지 옆면이 될 사각형의 ${has} 변과 ${side} 변, 그리고 ${has} 변에 붙은 원 1개를 그렸어요.\n전개도를 바르게 완성하는 방법은 어느 것일까요?`, `옆면을 직사각형으로 완성하고, ${need} 변에 처음 원과 합동인 원을 1개 붙여요.`,
          shuffle([`옆면을 직사각형으로 완성하고, ${has} 변에 처음 원과 합동인 원을 1개 더 붙여요.`, `옆면을 사다리꼴로 완성하고, ${need} 변에 처음 원과 합동인 원을 1개 붙여요.`, `옆면을 직사각형으로 완성하고, ${need} 변에 처음 원보다 작은 원을 1개 붙여요.`,
            `옆면을 직사각형으로 완성하고, 원은 더 그리지 않아요.`, `옆면을 직사각형으로 완성하고, ${need} 변에 처음 원보다 큰 원을 1개 붙여요.`]),
          `${E} 그래서 옆면을 직사각형으로 완성하고 ${need} 변에 합동인 원을 1개 붙여요.`); }
      const pr = (a, b) => `㉠ ${a}, ㉡ ${b}`;
      return mk('원기둥의 전개도를 그리려고 해요.\n「밑면은 합동인 원 ㉠개로 그리고, 옆면은 ㉡ 모양 1개로 그려요.」\n㉠과 ㉡에 알맞은 수와 말을 바르게 짝 지은 것은 어느 것일까요?', pr(2, '직사각형'),
        shuffle([pr(1, '직사각형'), pr(2, '사다리꼴'), pr(2, '부채꼴'), pr(1, '부채꼴'), pr(2, '원'), pr(3, '직사각형')]), E); },
    18: () => mk(`「${pick(['평평한 면이 원이고 옆을 둘러싼 면이 굽은 면인 뿔 모양의 입체도형', '평평한 면이 원 1개이고, 옆을 둘러싼 굽은 면이 한 점으로 모이는 뾰족한 입체도형', '밑면이 원이고 옆면이 굽은 면인 뿔 모양의 입체도형'])}」\n위의 글은 어떤 도형에 대한 설명일까요?`,
      '원뿔', sample(['원기둥', '구', '삼각뿔', '사각뿔', '삼각기둥', '사각기둥', '원'], 3), '평평한 면이 원이고 옆을 둘러싼 면이 굽은 면인 뿔 모양의 입체도형을 원뿔이라고 해요.'),
    19: () => { const d = pick(['위', '위', '앞', '옆']), top = d === '위';
      return mk(`바닥에 세워 놓은 원뿔을 ${d}에서 본 모양은 어느 것일까요?`, top ? '원' : '삼각형', sample([top ? '삼각형' : '원', '직사각형', '정사각형', '반원', '사다리꼴'], 3),
        top ? '원뿔을 위에서 본 모양은 원이에요.' : `원뿔을 ${d}에서 본 모양은 삼각형이고, 위에서 본 모양은 원이에요.`); },
    20: () => { const M = [['모선의 길이', '자를 원뿔의 꼭짓점에서 밑면인 원의 둘레의 한 점까지 옆면에 비스듬히 대고 재요.'], ['높이', '원뿔 옆에 자를 똑바로 세우고, 삼각자를 원뿔의 꼭짓점에 맞추어 바닥에서 꼭짓점까지의 길이를 재요.'],
        ['밑면의 지름', '원뿔의 양쪽에 삼각자를 세워 밑면에 딱 붙이고, 두 삼각자 사이의 거리를 자로 재요.']], extra = '밑면인 원의 둘레에 줄자를 한 바퀴 감아서 재요.';
      const E = '원뿔의 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분이 모선이에요. 자를 세워 꼭짓점까지 재면 높이, 두 삼각자 사이를 재면 밑면의 지름을 재는 방법이에요.';
      const i = pick([0, 0, 0, 1, 2]), [nm, how] = M[i];
      if (Math.random() < 0.65) return mk(`원뿔의 ${J(nm, '을', '를')} 재는 방법은 어느 것일까요?`, how, [...M.filter((_, j) => j !== i).map(m => m[1]), extra], E);
      return mk(`원뿔에서 다음과 같이 길이를 쟀어요.\n「${how}」\n무엇을 재는 방법일까요?`, nm, [...M.filter((_, j) => j !== i).map(m => m[0]), ...shuffle(['밑면의 둘레', '밑면의 반지름'])], E); },
    21: () => { const L = shuffle('ㄴㄷㄹㅁㅂㅅ'.split('')), k = R(2, 3), m = R(1, 2), so = a => a.slice().sort(), circ = so(L.slice(0, k)), c = L[k], inn = so(L.slice(k + 1, k + 1 + m)), all = so([...circ, c, ...inn]), seg = x => `선분 ㄱ${x}`;
      const head = `원뿔의 꼭짓점 ㄱ에서 밑면의 여러 점에 선분을 그었어요.\n· 점 ${circ.join(', ')}: 밑면인 원의 둘레 위의 점\n· 점 ${c}: 밑면인 원의 중심\n· 점 ${inn.join(', ')}: 밑면 안쪽에 있지만 중심은 아닌 점\n`, list = all.map(seg).join(', ');
      const EH = `원뿔의 높이는 원뿔의 꼭짓점에서 밑면에 수직으로 그은 선분이므로 ${seg(c)} 한 개예요.`, EM = `모선은 원뿔의 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분이므로 ${circ.map(seg).join(', ')}의 ${k}개예요.`;
      const v = R(0, 3);
      if (v === 0) return mk(`${head}${list} 중에서 원뿔의 높이를 나타내는 선분은 모두 몇 개일까요?`, '1개', shuffle([2, 3, 4, 5]).map(x => `${x}개`), EH);
      if (v === 1) return mk(`${head}${list} 중에서 원뿔의 높이를 나타내는 선분은 어느 것일까요?`, seg(c), shuffle([...circ, ...inn]).map(seg), EH);
      if (v === 2) return mk(`${head}${list} 중에서 원뿔의 모선은 모두 몇 개일까요?`, `${k}개`, [1, k + 1, all.length, k - 1, all.length + 1].filter(x => x > 0).map(x => `${x}개`), EM);
      const ok = pick(circ);
      return mk(`${head}다음 중 원뿔의 모선은 어느 것일까요?`, seg(ok), [seg(c), ...inn.map(seg), `선분 ${circ[0]}${circ[1]}`, `선분 ${c}${circ[0]}`], EM); },
    22: () => { const r = R(3, 6), d = 2 * r, h = pick(range(5, 12).filter(v => v !== r && v !== d)), hh = h % 2 === 0 ? h / 2 : h - 2, tr = (a, b) => `밑변이 ${cm(a)}, 높이가 ${cm(b)}인 직각삼각형`;
      return mk(`어떤 직각삼각형 모양의 종이를 높이인 변을 기준으로 한 바퀴 돌렸더니 밑면의 지름이 ${cm(d)}, 높이가 ${cm(h)}인 원뿔이 되었어요.\n돌리기 전의 직각삼각형은 어느 것일까요?`, tr(r, h),
        [tr(d, h), ...shuffle([tr(r + 1, h), tr(r, hh), tr(r + 1, hh), tr(d, hh)])], `돌리기 전의 평면도형은 밑변의 길이가 ${d} ÷ 2 = ${r}(cm), 높이가 ${cm(h)}인 직각삼각형이에요.`); },
    23: () => { const r = R(5, 10), d = 2 * r, h = pick(range(6, 16).filter(v => v !== r && v !== d && v !== r + 1)), pr = (a, b) => `${cm(a)}, ${cm(b)}`;
      return mk(`어떤 직각삼각형 모양의 종이를 높이인 변을 기준으로 한 바퀴 돌려서 밑면의 지름이 ${cm(d)}, 높이가 ${cm(h)}인 원뿔을 만들었어요.\n돌리기 전 직각삼각형의 밑변의 길이와 높이를 차례로 쓴 것은 어느 것일까요?`, pr(r, h),
        [pr(d, h), ...shuffle([pr(h, r), pr(r, d), pr(r + 1, h), pr(d, r)])], `돌리기 전의 평면도형은 밑변의 길이가 ${d} ÷ 2 = ${r}(cm), 높이가 ${cm(h)}인 직각삼각형이에요.`); },
    24: () => { const W = sample(['팔각기둥', '원기둥', '원뿔', '삼각뿔', '사각기둥', '오각뿔', '삼각기둥', '육각뿔'], 3);
      return mk(pick(['다음 중 어느 방향에서 보아도 모양이 같은 입체도형은 어느 것일까요?', '다음 중 위, 앞, 옆 어느 방향에서 보아도 원 모양인 입체도형은 어느 것일까요?']), '구', W, `구는 어느 방향에서 보아도 원 모양이에요. ${W.join(', ')}${C.hasBat(W[2]) ? '은' : '는'} 보는 방향에 따라 모양이 달라요.`); },
    25: () => { if (Math.random() < 0.5) { const x = pick(['축구공', '농구공', '구슬', '탁구공', '볼링공', '야구공']);
        return mk('다음 중 구 모양인 물건은 어느 것일까요?', x, sample(['음료수 캔', '고깔모자', '주사위', '두루마리 휴지', '선물 상자', '통조림 통', '피라미드', '건전지'], 3), `${J(x, '은', '는')} 굽은 면으로만 둘러싸인 공 모양이므로 구예요.`); }
      const n = R(3, 6);
      return mk('다음 중 구는 어느 것일까요?', BALL, sample([CYL, CONE, pyrD(n), prismD(n), '정사각형 모양의 면 6개로 둘러싸인 입체도형'], 3), '구는 공처럼 굽은 면으로만 둘러싸인 입체도형이에요.'); },
    26: () => who('구의 중심을 점으로 나타내려고 해요. 바르게 나타낸 사람은 누구일까요?', '구에서 가장 안쪽에 있는 점에 표시했어요.',
      ['구의 겉면 위에 있는 한 점에 표시했어요.', '구의 맨 위에 있는 점에 표시했어요.', '구의 맨 아래에 있는 점에 표시했어요.', '구의 겉면에 그린 원 위의 한 점에 표시했어요.', '구의 맨 오른쪽에 있는 점에 표시했어요.'],
      n => `구의 중심은 구에서 가장 안쪽에 있는 점이에요. 바르게 나타낸 사람은 ${Y(n)}.`),
    27: () => { const v = R(0, 2), W = ['구의 꼭짓점', '구의 밑면', '구의 지름', '구의 모선', '구의 높이'];
      if (v === 0) return mk('구에서 가장 안쪽에 있는 점을 무엇이라고 할까요?', '구의 중심', ['구의 반지름', ...sample(W, 3)], '구의 중심은 구에서 가장 안쪽에 있는 점이에요.');
      if (v === 1) return mk('구의 중심에서 구의 겉면의 한 점을 이은 선분을 무엇이라고 할까요?', '구의 반지름', ['구의 중심', ...sample(W, 3)], '구의 중심에서 구의 겉면의 한 점을 이은 선분을 구의 반지름이라고 해요.');
      const r = R(2, 15);
      return mk(`구의 중심에서 구의 겉면의 한 점까지의 거리가 ${cm(r)}예요.\n구의 중심에서 구의 겉면의 다른 한 점까지의 거리는 몇 cm일까요?`, cm(r), shuffle([2 * r, r + 1, r - 1, r + 2]).map(cm),
        `구의 중심은 구에서 가장 안쪽에 있는 점이고, 구의 중심에서 겉면의 한 점까지의 거리인 구의 반지름은 모두 같아요. 그래서 ${Y(cm(r)).replace('cm이에요', 'cm예요')}.`); },
    28: () => { const E = '반원 모양의 종이를 지름을 기준으로 한 바퀴 돌리면 구가 돼요.';
      if (Math.random() < 0.5) return mk('반원 모양의 종이를 지름을 기준으로 한 바퀴 돌렸을 때 만들어지는 입체도형은 어느 것일까요?', '구', sample(['원기둥', '원뿔', '구를 반으로 자른 그릇 모양', '삼각뿔', '사각기둥'], 3), E);
      const r = R(2, 10), d = 2 * r;
      return mk(`지름이 ${cm(d)}인 반원 모양의 종이를 지름을 기준으로 한 바퀴 돌렸을 때 만들어지는 입체도형은 어느 것일까요?`, `반지름이 ${cm(r)}인 구`,
        shuffle([`반지름이 ${cm(d)}인 구`, `밑면의 반지름이 ${cm(r)}인 원기둥`, `밑면의 반지름이 ${cm(r)}인 원뿔`, `지름이 ${cm(r)}인 구`, `반지름이 ${cm(r)}인 구를 반으로 자른 그릇 모양`]),
        `${E} 이때 반원의 반지름이 구의 반지름이 되므로 ${d} ÷ 2 = ${r}(cm)예요.`); },
    29: () => { const S = [['원뿔', '삼각형'], ['원기둥', '직사각형'], ['구', '원']], [nm, v] = pick([S[0], S[0], S[1], S[2]]), x = pick(['삼각기둥', '사각뿔', '사각기둥', '삼각뿔']);
      return mk(nm === '구' ? '위, 앞, 옆에서 본 모양이 모두 원인 입체도형은 어느 것일까요?' : `위에서 본 모양이 원이고, 앞과 옆에서 본 모양이 ${v}인 입체도형은 어느 것일까요?`, nm, [...S.map(s => s[0]).filter(s => s !== nm), x],
        nm === '구' ? '구는 어느 방향에서 보아도 원 모양이에요.' : `위에서 본 모양이 원이고, 앞과 옆에서 본 모양이 ${v}인 것은 ${Y(nm)}.`); },
    30: () => { const ord = shuffle(['원기둥', '원뿔', '구']), base = Math.random() < 0.7, V = base ? { 원기둥: 2, 원뿔: 1, 구: 0 } : { 원기둥: 0, 원뿔: 1, 구: 0 }, ok = ord.map(s => V[s]).join(', ');
      const perms = [[2, 1, 0], [2, 0, 1], [1, 2, 0], [1, 0, 2], [0, 1, 2], [0, 2, 1]].map(p => p.join(', '));
      return mk(`${ord.join(', ')}의 ${base ? '밑면' : '꼭짓점'}의 수를 차례로 쓴 것은 어느 것일까요?`, ok, base ? shuffle(perms) : [...shuffle(['1, 0, 0', '0, 1, 0', '0, 0, 1']), ...shuffle(['0, 0, 0', '1, 1, 0', '2, 1, 0'])],
        base ? '원기둥의 밑면의 수는 2개, 원뿔의 밑면의 수는 1개, 구의 밑면의 수는 0개예요.' : '원뿔에는 원뿔의 꼭짓점이 1개 있고, 원기둥과 구에는 꼭짓점이 없어요.'); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 입체도형·전개도·돌리기 전의 평면도형을 그림으로 보여 줘요. 그림은 g626_ 이름으로 더해요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, OL, f1 } = FIG.h;
  const RED = '#e5484d', BLUE = '#1d5fbf', GA = '가나다라마바', C1 = '#eef3f9', C2 = '#dde6f0', PINK = '#f7a8c4', YEL = '#ffe7a3', DS = '4 3.5', SYM = '㉠㉡㉢', rad = d => d * Math.PI / 180;
  const pth = (d, fill = 'none', sw = 2.3, dash = '', col = OL) => `<path d="${d}" fill="${fill}" stroke="${sw ? col : 'none'}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const sg = (a, b, sw = 2.3, dash = '', col = OL) => pth(`M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}`, 'none', sw, dash, col);
  const pg = (pts, fill, sw = 0) => `<polygon points="${FIG.h.P(pts)}" fill="${fill}" stroke="${sw ? OL : 'none'}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const lab = (p, s, size = 15, fill = OL, anchor = 'middle') => `<text x="${f1(p[0])}" y="${f1(p[1] + size * 0.36)}" text-anchor="${anchor}" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const dot = (p, r = 3, fill = OL) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}"/>`;
  const circ = (cx, cy, r, fill = '#fff', sw = 2.3) => `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${fill}" stroke="${OL}" stroke-width="${sw}"/>`;
  const elD = (cx, cy, rx, ry) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`;
  const arc = (cx, cy, rx, ry, back) => `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 0 ${back ? 1 : 0} ${f1(cx + rx)} ${f1(cy)}`;   // 앞쪽(아래) 반 / 뒤쪽(위) 반
  const dim = (a, b, col = BLUE) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / l * 4, (b[0] - a[0]) / l * 4]; return sg(a, b, 1.6, '', col) + [a, b].map(p => sg([p[0] - n[0], p[1] - n[1]], [p[0] + n[0], p[1] + n[1]], 1.6, '', col)).join(''); };   // 길이를 나타내는 선
  const lead = (L, t, s) => { const l = Math.hypot(t[0] - L[0], t[1] - L[1]), u = [(t[0] - L[0]) / l, (t[1] - L[1]) / l], n = [-u[1], u[0]], q = [t[0] - u[0] * 9, t[1] - u[1] * 9];   // 기호에서 가리키는 곳으로 가는 화살표
    return sg([L[0] + u[0] * 13, L[1] + u[1] * 13], q, 1.8, '', RED) + `<polygon points="${FIG.h.P([t, [q[0] + n[0] * 4, q[1] + n[1] * 4], [q[0] - n[0] * 4, q[1] - n[1] * 4]])}" fill="${RED}"/>` + lab(L, s, 18); };
  // ---- 입체도형 그리기 (보이지 않는 선은 점선)
  const cyl = (cx, y, w, h, ry, o = {}) => { const x0 = cx - w / 2, x1 = cx + w / 2, yb = y + h;
    return pth(`M${x0} ${y} V${yb} A${w / 2} ${ry} 0 0 0 ${x1} ${yb} V${y} Z`, o.side || C1, 0) + (o.bot ? pth(elD(cx, yb, w / 2, ry), o.bot, 0) : '') + pth(arc(cx, yb, w / 2, ry, 1), 'none', 1.7, DS)
      + pth(`M${x0} ${y} V${yb} A${w / 2} ${ry} 0 0 0 ${x1} ${yb} V${y}`) + pth(elD(cx, y, w / 2, ry), o.top || '#fff'); };
  const coneG = (cx, ya, w, h, ry) => { const rx = w / 2, cy = ya + h, ty = cy - ry * ry / h, tx = rx * Math.sqrt(1 - ry * ry / (h * h)); return { rx, cy, L: [cx - tx, ty], Rr: [cx + tx, ty] }; };
  const cone = (cx, ya, w, h, ry, fill = C1) => { const g = coneG(cx, ya, w, h, ry);
    return pth(`M${cx} ${ya} L${f1(g.L[0])} ${f1(g.L[1])} A${g.rx} ${ry} 0 1 0 ${f1(g.Rr[0])} ${f1(g.Rr[1])} Z`, fill) + pth(`M${f1(g.L[0])} ${f1(g.L[1])} A${g.rx} ${ry} 0 0 1 ${f1(g.Rr[0])} ${f1(g.Rr[1])}`, 'none', 1.7, DS); };
  const frus = (cx, y, w1, w2, h, r1, r2, dx = 0) => { const a = cx + dx, b = cx - dx, yb = y + h;   // 원뿔대(w1 ≠ w2) / 기울어진 원기둥(dx ≠ 0)
    return pth(`M${a - w1 / 2} ${y} L${b - w2 / 2} ${yb} A${w2 / 2} ${r2} 0 0 0 ${b + w2 / 2} ${yb} L${a + w1 / 2} ${y}`, C1) + pth(arc(b, yb, w2 / 2, r2, 1), 'none', 1.7, DS) + pth(elD(a, y, w1 / 2, r1), '#fff'); };
  const cylside = (cx, cy, len, hg, rx) => { const x0 = cx - len / 2, x1 = cx + len / 2, hh = hg / 2;
    return pth(`M${x0} ${cy - hh} H${x1} A${rx} ${hh} 0 0 1 ${x1} ${cy + hh} H${x0}`, C1) + pth(`M${x1} ${cy - hh} A${rx} ${hh} 0 0 0 ${x1} ${cy + hh}`, 'none', 1.7, DS) + pth(elD(x0, cy, rx, hh), '#fff'); };
  const sphere = (cx, cy, r, fill = C1) => circ(cx, cy, r, fill) + pth(arc(cx, cy, r, r * 0.3), 'none', 1.7) + pth(arc(cx, cy, r, r * 0.3, 1), 'none', 1.7, DS);
  const hemi = (cx, y, r) => pth(`M${cx - r} ${y} A${r} ${r} 0 0 0 ${cx + r} ${y}`, C1) + pth(elD(cx, y, r, r * 0.3), '#fff');
  const ring = (cx, cy, rx, ry, angs) => angs.map(a => [cx + rx * Math.cos(rad(a)), cy + ry * Math.sin(rad(a))]);
  const visOf = angs => angs.map((a, i) => { let b = angs[(i + 1) % angs.length]; if (b < a) b += 360; return Math.sin(rad((a + b) / 2)) > 0.02; });   // 앞을 보는 옆면만 보여요
  const prismG = (cx, y, rx, ry, h, angs) => { const T0 = ring(cx, y, rx, ry, angs), B = ring(cx, y + h, rx, ry, angs), n = angs.length, vis = visOf(angs); let fill = '', hid = '', sol = '';
    T0.forEach((p, i) => { const j = (i + 1) % n; if (vis[i]) fill += pg([p, T0[j], B[j], B[i]], i % 2 ? C2 : C1); }); fill += pg(T0, '#fff');
    T0.forEach((p, i) => { const j = (i + 1) % n; sol += sg(p, T0[j]); if (vis[i]) sol += sg(B[i], B[j]); else hid += sg(B[i], B[j], 1.7, DS); if (vis[i] || vis[(i + n - 1) % n]) sol += sg(p, B[i]); else hid += sg(p, B[i], 1.7, DS); });
    return fill + hid + sol; };
  const pyrG = (cx, ya, rx, ry, h, angs) => { const A = [cx, ya], B = ring(cx, ya + h, rx, ry, angs), n = angs.length, vis = visOf(angs); let fill = '', hid = '', sol = '';
    B.forEach((p, i) => { const j = (i + 1) % n; if (vis[i]) { fill += pg([p, B[j], A], i % 2 ? C2 : C1); sol += sg(p, B[j]); } else hid += sg(p, B[j], 1.7, DS); if (vis[i] || vis[(i + n - 1) % n]) sol += sg(p, A); else hid += sg(p, A, 1.7, DS); });
    return fill + hid + sol; };
  const SQ = [15, 105, 195, 285], TRI = [90, 210, 330], PEN = [18, 90, 162, 234, 306];
  const SOL = { cyl: () => cyl(55, 22, 52, 56, 9), cyl2: () => cyl(55, 36, 76, 30, 12), cyl3: () => cyl(55, 16, 34, 70, 6), cylside: () => cylside(52, 50, 58, 46, 10),
    frus: () => frus(55, 22, 26, 68, 56, 5, 11), frusinv: () => frus(55, 24, 68, 26, 58, 11, 5), slant: () => frus(55, 24, 44, 44, 54, 8, 8, 17),
    cone: () => cone(55, 10, 62, 68, 10), cone2: () => cone(55, 26, 82, 46, 13), sphere: () => sphere(55, 50, 36), sphere2: () => sphere(55, 52, 24), hemi: () => hemi(55, 34, 38),
    prism3: () => prismG(55, 22, 38, 11, 56, TRI), cube: () => prismG(55, 26, 36, 12, 48, SQ), prism5: () => prismG(55, 22, 36, 11, 56, PEN), pyr4: () => pyrG(55, 8, 40, 13, 68, SQ), pyr3: () => pyrG(55, 8, 38, 12, 68, TRI) };
  const KNAME = { cyl: '원기둥', cyl2: '원기둥', cyl3: '원기둥', cylside: '원기둥', cone: '원뿔', cone2: '원뿔', sphere: '구', sphere2: '구', prism3: '삼각기둥', cube: '사각기둥', prism5: '오각기둥', pyr4: '사각뿔', pyr3: '삼각뿔' };
  const solid = k => (SOL[k] || SOL.cyl)();
  FIG.add('g626_solid', k => svg(110, 100, solid(k)));
  // 입체도형 여러 개를 줄지어 놓은 그림. ks: 'cyl_cone_…', named 1: 가·나·다… 이름표
  FIG.add('g626_row', (ks, named = '') => { const K = String(ks).split('_'), cols = Math.min(K.length, 3), rows = Math.ceil(K.length / cols);
    const W = Math.max(cols * 112, 224), ox = (W - cols * 112) / 2; return svg(W, rows * 106, K.map((k, i) => `<g transform="translate(${(i % cols) * 112 + 1 + ox} ${Math.floor(i / cols) * 106 + 3})">${solid(k)}${+named ? lab([11, 13], GA[i], 16, BLUE) : ''}</g>`).join(''), 'big'); });
  // 면을 색칠한 원기둥. mode: both 두 밑면, top 윗면, bot 아랫면, side 옆면, topside 윗면과 옆면
  FIG.add('g626_shade', (mode, v = 0) => { const [w, h, ry] = [[56, 54, 10], [72, 36, 12], [44, 64, 8]][+v] || [56, 54, 10];
    return svg(110, 100, cyl(55, (100 - h) / 2, w, h, ry, { top: /top|both/.test(mode) ? PINK : '#fff', bot: /bot|both/.test(mode) ? PINK : '', side: /side/.test(mode) ? PINK : '#fff' })); });
  // ㉠㉡㉢으로 부분을 가리킨 원기둥(밑면·옆면·높이) / 원뿔(원뿔의 꼭짓점·모선·높이). perm: 그 차례로 붙일 기호 번호
  FIG.add('g626_parts', (kind, perm) => { let b, tg, lp;
    if (kind === 'cyl') { b = cyl(100, 44, 112, 100, 18, { top: '#fff6d8' }) + dim([170, 44], [170, 144]); tg = [[104, 44], [84, 112], [172, 96]]; lp = [[226, 20], [18, 164], [232, 96]]; }
    else { const g = coneG(96, 26, 132, 118, 20); b = cone(96, 26, 132, 118, 20) + sg([96, 144], [162, 144], 1.5, DS) + sg([96, 26], [96, 144], 2.2, '6 4', BLUE) + pth('M96 135 H105 V144', 'none', 1.5) + sg([96, 26], g.Rr, 3.4, '', BLUE) + dot([96, 26], 4);
      tg = [[100, 25], [132, 88], [95, 92]]; lp = [[204, 16], [228, 104], [16, 84]]; }
    return svg(250, 188, b + tg.map((t, i) => lead(lp[i], t, SYM[+String(perm)[i]])).join(''), 'big'); });
  // 돌리기 전의 평면도형과 돌리는 축. kind: rect, rtri(직각삼각형), semi(반원, a: 반지름), trap(직각사다리꼴), circ(원, 축이 가운데를 지나요). la: 가로에 쓸 글, lb: 축에 닿은 변에 쓸 글, side 1: 도형이 축의 왼쪽
  FIG.add('g626_rot', (kind, a, b, la = '', lb = '', side = 1, cls = '') => { a = +a; b = +b; side = +side < 0 ? -1 : 1; const big = cls === 'big', W = big ? 236 : 110, H = big ? 184 : 100, k = big ? 1.6 : 1;
    if (kind === 'semi' || kind === 'circ') b = 2 * a;
    const ww = kind === 'circ' ? 2 * a : a, s = Math.min((big ? 100 : 50) / ww, (big ? 104 : 60) / b), w = a * s, h = b * s, ax = kind === 'circ' ? W / 2 : W / 2 + side * w / 2, yt = (H - h) / 2 + 7 * k, yb = yt + h, X = u => ax - side * u * s, Y = v => yt + v * s, sw = big ? 2.4 : 2.2;
    let d = kind === 'semi' ? pth(`M${f1(ax)} ${f1(yt)} A${f1(w)} ${f1(w)} 0 0 ${side > 0 ? 0 : 1} ${f1(ax)} ${f1(yb)} Z`, YEL, sw) : kind === 'circ' ? circ(ax, (yt + yb) / 2, w, YEL, sw)
      : pg(kind === 'rtri' ? [[X(0), Y(0)], [X(0), Y(b)], [X(a), Y(b)]] : kind === 'trap' ? [[X(0), Y(0)], [X(a * 0.45), Y(0)], [X(a), Y(b)], [X(0), Y(b)]] : [[X(0), Y(0)], [X(a), Y(0)], [X(a), Y(b)], [X(0), Y(b)]], YEL, sw);
    const ay = yt - 9 * k, e = [ax - 5.1 * k, ay - 2.45 * k];
    d += sg([ax, yt - 15 * k], [ax, yb + 7 * k], 1.8, '', RED) + pth(`M${f1(ax + 5.1 * k)} ${f1(ay - 2.45 * k)} A${8 * k} ${3.2 * k} 0 1 1 ${f1(e[0])} ${f1(e[1])}`, 'none', 1.5, '', RED)
      + `<polygon points="${FIG.h.P([[e[0] + 4.6 * k, e[1] - 1.5 * k], [e[0] - 1.4 * k, e[1] - 2.6 * k], [e[0] + 0.4 * k, e[1] + 2.6 * k]])}" fill="${RED}"/>`;
    if (la) d += lab([X(a / 2), yb + 21], la, 15, BLUE);
    if (lb) d += dim([ax + side * 12, yt], [ax + side * 12, yb]) + lab([ax + side * 19, (yt + yb) / 2], lb, 15, BLUE, side > 0 ? 'start' : 'end');
    return svg(W, H, d, cls); });
  // 원기둥의 전개도(작은 그림). kind: ok 바른 전개도, trap·para·rtrap 옆면이 직사각형이 아님, same 원 2개가 같은 쪽, one 원 1개, diff 크기가 다른 원, adj 원 1개가 옆의 짧은 변에, sector 원뿔의 전개도, band 굽은 띠, part 그리다 만 것
  // tb: 위·아래 원의 자리(0 왼쪽, 1 가운데, 2 오른쪽), flip 1: 위아래 뒤집기, mark: 빨갛게 표시할 선(circ 원과 맞닿은 두 변, h 나머지 두 변, all 네 변, diam 원의 지름, mix 한 개씩)
  FIG.add('g626_net', (kind, tb = '11', flip = 0, mark = '', cls = 'wide') => { const X = [52, 75, 98], t = X[+String(tb)[0]] || 75, bx = X[+String(tb)[1]] || 75, x0 = 34, x1 = 116, y0 = 44, y1 = 74, r = 13, R0 = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; let d = '';
    const top = (x, rr = r) => circ(x, y0 - rr, rr), bot = (x, rr = r) => circ(x, y1 + rr, rr);
    if (kind === 'sector') d = pth('M75 14 L36.8 62.900 A62 62 0 0 0 113.2 62.900 Z', '#fff') + circ(75, 89, 13);
    else if (kind === 'band') d = `<g transform="translate(0 10)">${pth('M45.900 24.700 A62 62 0 0 0 104.1 24.700 L118.2 51.200 A92 92 0 0 1 31.800 51.200 Z', '#fff')}${circ(75, 23, 9)}${circ(75, 75, 13)}</g>`;
    else if (kind === 'part') d = pth(`M${x0 + 16} ${y1} H${x1} V${y0 + 6}`) + bot(bx);
    else { d = pg(kind === 'trap' ? [[48, y0], [102, y0], [x1, y1], [x0, y1]] : kind === 'para' ? [[46, y0], [128, y0], [104, y1], [22, y1]] : kind === 'rtrap' ? [[60, y0], [x1, y0], [x1, y1], [x0, y1]] : R0, '#fff', 2.3);
      if (kind === 'same') d += bot(bx === 75 ? 52 : bx) + bot(bx === 75 ? 98 : 150 - bx); else if (kind === 'one') d += bot(bx); else if (kind === 'adj') d += bot(bx) + circ(x1 + r, 59, r);
      else if (kind === 'diff') d += top(t, 7) + bot(bx); else d += top(kind === 'para' ? 88 : kind === 'trap' ? 75 : kind === 'rtrap' ? 98 : t) + bot(kind === 'para' ? 62 : bx); }
    const M = { circ: [0, 2], h: [1, 3], all: [0, 1, 2, 3], mix: [0, 3] }[mark];
    if (M) d += M.map(i => sg(R0[i], R0[(i + 1) % 4], 4.6, '', RED)).join(''); else if (mark === 'diam') d += sg([t - r, y0 - r], [t + r, y0 - r], 4.6, '', RED) + sg([bx - r, y1 + r], [bx + r, y1 + r], 4.6, '', RED);
    return svg(150, 118, +flip ? `<g transform="translate(0 118) scale(1 -1)">${d}</g>` : d, cls); });
  // 원기둥의 전개도(큰 그림, 길이 비율대로). ori 0: 원이 위·아래, 1: 원이 왼쪽·오른쪽. L: 직사각형 꼭짓점 이름(왼쪽 위부터 시계 반대 방향), cl: 원과 맞닿은 변에 쓸 글, hl: 다른 변에 쓸 글, dl: 'd8' 지름 8 cm / 'r4' 반지름 4 cm 표시, r·h: 밑면의 반지름과 높이
  FIG.add('g626_netbig', (ori, L = '', cl = '', hl = '', dl = '', r = 3, h = 6) => { ori = +ori; r = +r; h = +h; const W = 260, H = 200, cw = 2 * Math.PI * r, s = ori ? Math.min(164 / cw, 200 / (4 * r + h)) : Math.min(150 / cw, 166 / (4 * r + h)), rp = r * s, w = (ori ? h : cw) * s, hh = (ori ? cw : h) * s;
    const x0 = (hl && !ori ? 118 : 130) - w / 2, x1 = x0 + w, y0 = (H - hh) / 2, y1 = y0 + hh, F = '#cfe9f7', c1 = ori ? [x0 - rp, y0 + hh * 0.3] : [x0 + w * 0.3, y0 - rp], c2 = ori ? [x1 + rp, y0 + hh * 0.68] : [x0 + w * 0.68, y1 + rp];
    let d = pg([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], F, 2.4) + circ(c1[0], c1[1], rp, F, 2.4) + circ(c2[0], c2[1], rp, F, 2.4);
    [[x0 - 10, y0 - 9], [x0 - 10, y1 + 10], [x1 + 10, y1 + 10], [x1 + 10, y0 - 9]].forEach((p, i) => { if (L[i]) d += lab(p, L[i], 16); });
    if (dl) { const dia = dl[0] === 'd'; d += sg([c1[0] - (dia ? rp : 0), c1[1]], [c1[0] + rp, c1[1]], 1.8, '', BLUE) + dot(c1, 2.6, BLUE) + lab([c1[0] + rp + 6, c1[1]], `${dl.slice(1)} cm`, 15, BLUE, 'start'); }
    if (cl) d += lab([x0 + w * 0.22, y1 + 14], cl, 15, BLUE); if (hl) d += lab([x1 + 7, (y0 + y1) / 2], hl, 15, BLUE, 'start');
    return svg(W, H, d, 'big'); });
  // 길이를 적은 원뿔(비율대로). d: 밑면의 지름, h: 높이, l: 모선의 길이(비우면 안 써요)
  FIG.add('g626_cone', (d, h, l = '') => { d = +d; h = +h; const s = Math.min(150 / d, 126 / h), rx = d * s / 2, ry = Math.min(rx * 0.26, 16), hp = h * s, cx = 136, ya = Math.max(12, (172 - hp - ry) / 2), cy = ya + hp, xl = cx - rx - 13;
    let b = cone(cx, ya, 2 * rx, hp, ry, '#e6f1d8') + sg([cx, ya], [cx, cy], 1.6, DS) + sg([cx, cy], [cx + rx, cy], 1.6, DS) + pth(`M${cx} ${f1(cy - 7)} H${cx + 7} V${f1(cy)}`, 'none', 1.4)
      + sg([xl, ya], [cx, ya], 1, '2 3', BLUE) + dim([xl, ya], [xl, cy]) + lab([xl - 6, (ya + cy) / 2], `${h} cm`, 15, BLUE, 'end') + dim([cx - rx, cy + ry + 9], [cx + rx, cy + ry + 9]) + lab([cx, cy + ry + 22], `${d} cm`, 15, BLUE);
    if (l) b += lab([cx + rx / 2 + 9, (ya + cy) / 2 - 9], `${l} cm`, 15, BLUE, 'start');
    return svg(264, Math.max(150, cy + ry + 34), b, 'big'); });
  // 길이를 적은 직각삼각형(비율대로). a: 밑변, b: 높이, mx: 보기 가운데 가장 긴 길이
  FIG.add('g626_tri', (a, b, mx) => { a = +a; b = +b; const s = 76 / +mx, xr = 57 + a * s / 2, yb = 94, P = [[xr - a * s, yb], [xr, yb], [xr, yb - b * s]];
    return svg(150, 118, pg(P, YEL, 2.3) + pth(`M${xr - 7} ${yb} V${yb - 7} H${xr}`, 'none', 1.4) + lab([xr - a * s / 2, yb + 13], `${a} cm`, 16, BLUE) + lab([xr + 6, yb - Math.max(b * s / 2, 8)], `${b} cm`, 16, BLUE, 'start'), 'wide'); });
  // 원뿔과 보는 방향. dir: top 위, front 앞, side 옆
  FIG.add('g626_look', dir => { const A = { top: [[100, 22], [100, 44], [100, 11], '위'], front: [[40, 152], [62, 134], [30, 158], '앞'], side: [[186, 96], [158, 96], [198, 96], '옆'] }[dir] || [], [s, t, lp, nm] = A;
    const l = Math.hypot(t[0] - s[0], t[1] - s[1]), u = [(t[0] - s[0]) / l, (t[1] - s[1]) / l], n = [-u[1], u[0]], q = [t[0] - u[0] * 9, t[1] - u[1] * 9];
    return svg(216, 170, cone(100, 50, 92, 82, 14, '#e4dcf3') + sg(s, q, 3, '', RED) + `<polygon points="${FIG.h.P([t, [q[0] + n[0] * 5.5, q[1] + n[1] * 5.5], [q[0] - n[0] * 5.5, q[1] - n[1] * 5.5]])}" fill="${RED}"/>` + lab(lp, nm, 17, RED), 'big'); });
  // 자와 삼각자로 원뿔의 길이 재기. mode: slant 모선, height 높이, diam 밑면의 지름, wrap 밑면의 둘레(줄자)
  const ruler = (x, y, len, ang) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${ang})"><rect x="0" y="-10" width="${len}" height="10" fill="#bfe6dd" stroke="${OL}" stroke-width="1.5"/>${Array.from({ length: Math.floor(len / 5) - 1 }, (_, i) => `<path d="M${5 * i + 5} -10 V${i % 2 ? -7 : -5}" stroke="${OL}" stroke-width="1"/>`).join('')}</g>`;
  FIG.add('g626_meas', (mode, cls = 'wide') => { const g = coneG(62, 22, 64, 68, 9), SQC = '#a9d3f5'; let b = cone(62, 22, 64, 68, 9, '#e6f1d8');
    if (mode === 'slant') b += ruler(61, 17, 80, f1(Math.atan2(g.Rr[1] - 22, g.Rr[0] - 62) * 180 / Math.PI));
    else if (mode === 'height') b += ruler(124, 96, 92, -90) + pg([[56, 22], [114, 22], [114, 4]], SQC, 1.6);
    else if (mode === 'diam') b += ruler(10, 113, 110, 0) + pg([[30, 101], [30, 60], [12, 101]], SQC, 1.6) + pg([[94, 101], [94, 60], [112, 101]], SQC, 1.6);
    else b += pth(`M${f1(g.L[0])} ${f1(g.L[1])} A32 9 0 1 0 ${f1(g.Rr[0])} ${f1(g.Rr[1])} L134 80`, 'none', 7.5) + pth(`M${f1(g.L[0])} ${f1(g.L[1])} A32 9 0 1 0 ${f1(g.Rr[0])} ${f1(g.Rr[1])} L134 80`, 'none', 5, '', '#f5c542') + pth(`M${f1(g.L[0])} ${f1(g.L[1])} A32 9 0 1 0 ${f1(g.Rr[0])} ${f1(g.Rr[1])} L134 80`, 'none', 5, '1 5', OL);
    return svg(150, 118, b, cls); });
  // 원뿔의 꼭짓점 ㄱ에서 밑면의 여러 점에 그은 선분. cs: 원의 둘레 위의 점 이름, c: 중심 이름, is: 밑면 안쪽 점 이름, sl·il: 점을 놓을 자리 번호
  FIG.add('g626_pts', (cs, c, is, sl, il) => { const cx = 112, ya = 24, rx = 88, ry = 26, cy = 152, A = [cx, ya], fx = 0.45 * rx, fy = ry * Math.sqrt(1 - 0.45 * 0.45);
    const PS = [[[cx - rx, cy], [-11, 3]], [[cx - fx, cy + fy], [-4, 15]], [[cx + fx, cy + fy], [4, 15]], [[cx + rx, cy], [11, 3]]], IS = [[[cx - 0.45 * rx, cy - 0.5 * ry], [-11, 0]], [[cx + 0.4 * rx, cy - 0.55 * ry], [11, -2]]];
    let b = pth(elD(cx, cy, rx, ry), '#fff', 0) + pth(arc(cx, cy, rx, ry), 'none', 2.3) + pth(arc(cx, cy, rx, ry, 1), 'none', 1.7, DS) + sg(A, [cx - rx, cy]) + sg(A, [cx + rx, cy]) + sg([cx, cy], [cx + rx, cy], 1.4, DS) + pth(`M${cx} ${cy - 8} H${cx + 8} V${cy}`, 'none', 1.4), t = '';
    const put = (S, ch, sw, dash) => { b += sg(A, S[0], sw, dash) + dot(S[0], 2.8); t += lab([S[0][0] + S[1][0], S[0][1] + S[1][1]], ch, 16); };
    [...String(is)].forEach((ch, i) => put(IS[+String(il)[i]], ch, 1.5, DS)); put([[cx, cy], [-10, 13]], c, 1.5, DS); [...String(cs)].forEach((ch, i) => put(PS[+String(sl)[i]], ch, 1.7, ''));
    return svg(224, 200, b + dot(A, 2.8) + lab([cx, ya - 12], 'ㄱ', 16) + t, 'big'); });
  // 구. 작은 그림 mode c·t·b·l·r·e: 빨간 점의 자리(c가 구의 중심) / 큰 그림 ctr: ㉠이 중심, rad: ㉠이 반지름, len: 두 반지름에 a, b를 써요
  FIG.add('g626_sph', (mode, a = '', b2 = '') => { const D = { c: [55, 50], t: [55, 12], b: [55, 88], l: [17, 50], r: [93, 50], e: [84.1, 57.3] }[mode];
    if (D) return svg(110, 100, sphere(55, 50, 38, '#fff3c4') + `<circle cx="${D[0]}" cy="${D[1]}" r="4.600" fill="${RED}" stroke="${OL}" stroke-width="1.4"/>`);
    const O = [100, 94], P1 = [163.4, 64.4], P2 = [46.4, 139]; let b = sphere(100, 94, 70, '#fff3c4');
    if (mode === 'ctr') b += dot(O, 4) + lead([212, 26], [104, 91], a || '㉠');
    else if (mode === 'rad') b += sg(O, P1, 2.6, '', BLUE) + dot(O, 4) + dot(P1, 3) + lead([214, 138], [134, 82], a || '㉠');
    else b += sg(O, P1, 2.4, '', BLUE) + sg(O, P2, 2.4, '', BLUE) + dot(O, 4) + dot(P1, 3) + dot(P2, 3) + lab([128, 66], a, 15, BLUE) + lab([84, 122], b2, 15, BLUE, 'start');
    return svg(236, 180, b, 'big'); });
  // 위·앞·옆에서 본 모양 세 개
  const V2 = { circle: (x, y) => circ(x, y, 18, YEL), tri: (x, y) => pg([[x, y - 19], [x + 18, y + 17], [x - 18, y + 17]], YEL, 2.3), rect: (x, y) => pg([[x - 14, y - 19], [x + 14, y - 19], [x + 14, y + 17], [x - 14, y + 17]], YEL, 2.3),
    sq: (x, y) => pg([[x - 18, y - 18], [x + 18, y - 18], [x + 18, y + 18], [x - 18, y + 18]], YEL, 2.3), semi: (x, y) => pth(`M${x - 19} ${y + 10} A19 19 0 0 1 ${x + 19} ${y + 10} Z`, YEL) };
  FIG.add('g626_views', (...ks) => svg(156, 80, ks.map((k, i) => lab([28 + 50 * i, 11], '위앞옆'[i], 15, BLUE) + (V2[k] || V2.circle)(28 + 50 * i, 50)).join(''), 'wide'));

  const sol = k => fg('g626_solid', k), CYLS = ['cyl', 'cyl2', 'cyl3', 'cylside'];
  // 가~바 입체도형 가운데 알맞은 것을 모두 찾기
  const rowQ = (okK, noK, name, e) => { const k = R(1, Math.min(3, okK.length)), K = shuffle([...sample(okK, k), ...sample(noK, 6 - k)]), ok = range(0, 5).filter(i => okK.includes(K[i])), no = range(0, 5).filter(i => !ok.includes(i)), sh = a => a.slice().sort((x, y) => x - y).map(i => GA[i]).join(', ');
    const ws = [...no.map(i => sh([...ok, i])), ...(k > 1 ? ok.map(i => sh(ok.filter(v => v !== i))) : []), ...no.map(i => sh([...ok.slice(1), i]))];
    return mk(`${fg('g626_row', K.join('_'), 1)}\n위 입체도형 중에서 ${J(name, '을', '를')} 모두 찾아 기호를 쓴 것은 어느 것일까요?`, sh(ok), shuffle(ws), `${e} 그래서 ${J(name, '은', '는')} ${Y(sh(ok))}.`); };
  const perms3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const partsQ = (kind, sname, N, e) => { const perm = pick(perms3), f = p => [0, 1, 2].map(s => `${SYM[s]} ${N[p.indexOf(s)]}`).join(', ');
    return mk(`${sname}에서 ㉠, ㉡, ㉢이 가리키는 부분의 이름을 바르게 쓴 것은 어느 것일까요?\n${fg('g626_parts', kind, perm.join(''))}`, f(perm), shuffle(perms3.filter(p => p !== perm)).map(f), e); };
  const netF = wantH => () => { const L = pick(['ㄱㄴㄷㄹ', 'ㅁㅂㅅㅇ', 'ㄴㄷㄹㅁ', 'ㄷㄹㅁㅂ']), [a, b, c, d] = L.split(''), seg = s => `선분 ${s}`;
    const first = Math.random() < 0.5, ci = first ? [a + d, b + c] : [a + b, d + c], hs = first ? [a + b, d + c] : [a + d, b + c], ok = pick(wantH ? hs : ci), no = wantH ? ci : hs;
    return mk(`원기둥의 전개도예요. 원기둥의 ${wantH ? '높이' : '밑면의 둘레'}와 길이가 같은 선분은 어느 것일까요?\n${fg('g626_netbig', first ? 0 : 1, L, '', '', '', 3, pick([4, 5, 6, 7]))}`, seg(ok), [...no.map(seg), ...shuffle([seg(a + c), seg(b + d)])],
      wantH ? `원기둥의 높이와 길이가 같은 선분은 옆면인 직사각형에서 밑면인 원과 맞닿지 않은 변이므로 ${seg(hs[0])}, ${seg(hs[1])}이에요.` : `원기둥의 밑면의 둘레와 길이가 같은 선분은 옆면인 직사각형에서 밑면인 원과 맞닿은 변이므로 ${seg(ci[0])}, ${seg(ci[1])}이에요.`); };
  const netOK = () => fg('g626_net', 'ok', `${R(0, 2)}${R(0, 2)}`, 0), E_NET = '원기둥의 전개도에서 옆면은 직사각형이고, 합동인 원 2개가 직사각형의 마주 보는 두 변(길이가 밑면의 둘레와 같은 변)에 하나씩 맞닿아 있어요.';
  const old = { 5: T[5], 25: T[25] };
  Object.assign(T, {
    3: () => { const E = '위와 아래에 있는 면이 서로 평행하고 합동인 원으로 되어 있는 입체도형을 원기둥이라고 해요. 두 원의 크기가 다르거나 기울어져 있으면 원기둥이 아니에요.', NO = ['frus', 'frusinv', 'slant', 'cone', 'prism3', 'prism5', 'cube', 'pyr4', 'sphere'];
      if (Math.random() < 0.5) return mk('다음 중 원기둥은 어느 것일까요?', sol(pick(CYLS)), sample(NO, 3).map(sol), E);
      return rowQ(CYLS, NO, '원기둥', E); },
    4: () => { const v = R(0, 2); return mk('원기둥의 밑면을 모두 색칠한 것은 어느 것일까요?', fg('g626_shade', 'both', v), sample(['top', 'bot', 'side', 'topside'], 3).map(m => fg('g626_shade', m, v)),
      '원기둥의 밑면은 서로 평행하고 합동인 두 원이에요. 위에 있는 원과 아래에 있는 원을 모두 색칠한 것이 바르게 색칠한 것이에요. 굽은 면은 옆면이에요.'); },
    5: () => Math.random() < 0.4 ? partsQ('cyl', '원기둥', ['밑면', '옆면', '높이'], '원기둥에서 서로 평행하고 합동인 두 원이 밑면, 두 밑면과 만나는 굽은 면이 옆면, 두 밑면에 수직인 선분의 길이가 높이예요.') : old[5](),
    6: () => { const [a, b] = sample(range(3, 12), 2);
      return mk(`직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만들 수 있는 입체도형은 어느 것일까요?\n${fg('g626_rot', 'rect', a, b, '', '', pick([1, -1]), 'big')}`, '원기둥', sample(['구', '원뿔', '사각기둥', '삼각기둥', '사각뿔', '삼각뿔'], 3),
        '직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요.'); },
    7: () => { if (Math.random() < 0.5) { const a = R(3, 12), [x, y] = pick([[a, a], [a, a], [3, 5], [5, 3]]);
        return mk(`${x === y ? '정사각형' : '직사각형'} 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만들 수 있는 입체도형은 어느 것일까요?\n${fg('g626_rot', 'rect', x, y, '', '', pick([1, -1]), 'big')}`, sol(x > y ? 'cyl2' : 'cyl'), sample(['cone', 'sphere', 'cube', 'prism3', 'frus', 'pyr4'], 3).map(sol),
          '정사각형이나 직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 위와 아래에 있는 면이 합동인 원인 원기둥이 돼요.'); }
      const s = pick([1, -1]);
      return mk('종이를 빨간 선을 기준으로 한 바퀴 돌려서 원기둥을 만들려고 해요. 어떤 종이를 돌려야 할까요?', fg('g626_rot', 'rect', pick([3, 4, 5]), 5, '', '', s), sample(['rtri', 'semi', 'trap', 'circ'], 3).map(k => fg('g626_rot', k, k === 'semi' || k === 'circ' ? 3 : 4, 5, '', '', s)),
        '직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요. 직각삼각형을 돌리면 원뿔, 반원이나 원을 돌리면 구가 돼요.'); },
    8: () => { const [a, b] = sample(range(2, 12), 2), cy = (x, y) => `밑면의 반지름이 ${cm(x)}, 높이가 ${cm(y)}인 원기둥`;
      return mk(`직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만들 수 있는 입체도형은 어느 것일까요?\n${fg('g626_rot', 'rect', a, b, cm(a), cm(b), pick([1, -1]), 'big')}`, cy(a, b),
        [cy(b, a), ...shuffle([`밑면의 지름이 ${cm(a)}, 높이가 ${cm(b)}인 원기둥`, `밑면의 반지름이 ${cm(a)}, 높이가 ${cm(b)}인 원뿔`, `밑면이 한 변의 길이가 ${cm(a)}인 정사각형이고, 높이가 ${cm(b)}인 사각기둥`, `밑면의 지름이 ${cm(b)}, 높이가 ${cm(a)}인 원기둥`])],
        `직사각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌리면 원기둥이 돼요. 기준이 된 변의 길이 ${J(cm(b), '이', '가')} 높이, 다른 변의 길이 ${J(cm(a), '이', '가')} 밑면의 반지름이 돼요.`); },
    12: () => mk('다음 중 원기둥의 전개도는 어느 것일까요?', netOK(), sample(['trap', 'same', 'sector', 'band', 'one', 'diff'], 3).map(k => fg('g626_net', k, '11', R(0, 1))), E_NET),
    13: netF(true),
    14: () => { if (Math.random() < 0.5) { const tb = `${R(0, 2)}${R(0, 2)}`;
        return mk('원기둥의 전개도에서 밑면의 둘레와 길이가 같은 선분을 모두 빨간색으로 표시한 것은 어느 것일까요?', fg('g626_net', 'ok', tb, 0, 'circ'), sample(['h', 'all', 'diam', 'mix'], 3).map(m => fg('g626_net', 'ok', tb, 0, m)),
          '원기둥의 전개도에서 옆면인 직사각형의 변 중 밑면인 원과 맞닿은 두 변의 길이가 밑면의 둘레와 같아요.'); }
      const r = R(2, 5), d = 2 * r, byD = Math.random() < 0.5, h = pick(range(4, 13).filter(v => ![3 * d, 3 * r, d, 4 * r, 5 * r].includes(v)));
      return mk(`원기둥의 전개도예요. □ 안에 알맞은 수는 어느 것일까요? (원주율: 3)\n${fg('g626_netbig', 0, '', '□ cm', cm(h), (byD ? 'd' : 'r') + (byD ? d : r), r, h)}`, 3 * d, [...shuffle([3 * r, d, 4 * r, h]), 5 * r],
        `옆면에서 밑면과 맞닿은 변의 길이는 밑면의 둘레와 같아요. ${byD ? '' : `밑면의 지름은 ${r} × 2 = ${d}(cm)이고, `}(밑면의 둘레) = (지름) × (원주율) = ${d} × 3 = ${3 * d}(cm)`); },
    15: netF(false),
    16: () => mk('원기둥의 전개도를 바르게 그린 것은 어느 것일까요?', netOK(), sample(['para', 'diff', 'same', 'one', 'adj'], 3).map(k => fg('g626_net', k, `1${pick([0, 2])}`, R(0, 1))), `두 밑면은 합동인 원으로 그리고 옆면은 직사각형이 되도록 그려요. ${E_NET}`),
    17: () => { const f = R(0, 1), bx = pick([0, 2]), has = f ? '위쪽' : '아래쪽', need = f ? '아래쪽' : '위쪽';
      return mk(`원기둥의 전개도를 그리다가 말았어요. 전개도를 바르게 완성한 것은 어느 것일까요?\n${fg('g626_net', 'part', `1${bx}`, f, '', 'big')}`, fg('g626_net', 'ok', `${R(0, 2)}${bx}`, f),
        sample(['rtrap', 'same', 'adj', 'diff', 'one'], 3).map(k => fg('g626_net', k, `1${bx}`, f)), `두 밑면은 합동인 원으로 그리고, 옆면은 직사각형이 되도록 그려요. 원이 ${has}에 1개 있으므로 옆면을 직사각형으로 완성하고 ${need} 변에 합동인 원을 1개 더 붙여요.`); },
    19: () => { const d = pick(['위', '위', '앞', '옆']), top = d === '위', sh = k => fg('shape', k);
      return mk(`원뿔을 ${d}에서 본 모양은 어느 것일까요?\n${fg('g626_look', { 위: 'top', 앞: 'front', 옆: 'side' }[d])}`, sh(top ? 'circle' : 'tri'), sample([top ? 'tri' : 'circle', 'rect', 'sq', 'semi', 'trap'], 3).map(sh),
        top ? '원뿔을 위에서 본 모양은 원이에요.' : `원뿔을 ${d}에서 본 모양은 삼각형이고, 위에서 본 모양은 원이에요.`); },
    20: () => { const M = [['모선의 길이', 'slant'], ['높이', 'height'], ['밑면의 지름', 'diam']], v = Math.random();
      const E = '원뿔의 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분이 모선이므로, 자를 옆면에 비스듬히 대면 모선의 길이를 재요. 자를 세우고 삼각자를 꼭짓점에 맞추면 높이, 밑면의 양쪽에 삼각자를 세워 그 사이를 재면 밑면의 지름을 재요.';
      if (v < 0.3) return partsQ('cone', '원뿔', ['원뿔의 꼭짓점', '모선', '높이'], '원뿔에서 뾰족한 점이 원뿔의 꼭짓점, 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분이 모선, 꼭짓점에서 밑면에 수직으로 그은 선분의 길이가 높이예요.');
      const i = pick([0, 0, 0, 1, 2]), [nm, code] = M[i], ot = M.filter((_, j) => j !== i);
      if (v < 0.72) return mk(`원뿔의 ${J(nm, '을', '를')} 재는 방법을 나타낸 그림은 어느 것일까요?`, fg('g626_meas', code), [...ot.map(m => fg('g626_meas', m[1])), fg('g626_meas', 'wrap')], E);
      return mk(`원뿔에서 그림과 같이 자와 삼각자로 길이를 쟀어요. 무엇을 재는 방법일까요?\n${fg('g626_meas', code, 'big')}`, nm, [...ot.map(m => m[0]), ...shuffle(['밑면의 둘레', '밑면의 반지름'])], E); },
    21: () => { const L = shuffle('ㄴㄷㄹㅁㅂㅅ'.split('')), k = R(2, 3), m = R(1, 2), so = a => a.slice().sort(), ci = so(L.slice(0, k)), c = L[k], inn = so(L.slice(k + 1, k + 1 + m)), all = so([...ci, c, ...inn]), seg = x => `선분 ㄱ${x}`;
      const head = `${fg('g626_pts', ci.join(''), c, inn.join(''), sample([0, 1, 2, 3], k).sort().join(''), sample([0, 1], m).sort().join(''))}\n원뿔의 꼭짓점 ㄱ에서 밑면의 여러 점에 선분을 그었어요.\n`, list = all.map(seg).join(', ');
      const EH = `원뿔의 높이는 원뿔의 꼭짓점에서 밑면에 수직으로 그은 선분이므로, 밑면의 중심 ${c}에 그은 ${seg(c)} 한 개예요.`, EM = `모선은 원뿔의 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분이므로 ${ci.map(seg).join(', ')}의 ${k}개예요.`;
      const v = R(0, 3);
      if (v === 0) return mk(`${head}${list} 중에서 원뿔의 높이를 나타내는 선분은 모두 몇 개일까요?`, '1개', shuffle([2, 3, 4, 5]).map(x => `${x}개`), EH);
      if (v === 1) return mk(`${head}${list} 중에서 원뿔의 높이를 나타내는 선분은 어느 것일까요?`, seg(c), shuffle([...ci, ...inn]).map(seg), EH);
      if (v === 2) return mk(`${head}${list} 중에서 원뿔의 모선은 모두 몇 개일까요?`, `${k}개`, [1, k + 1, all.length, k - 1, all.length + 1].filter(x => x > 0).map(x => `${x}개`), EM);
      return mk(`${head}${list} 중에서 원뿔의 모선은 어느 것일까요?`, seg(pick(ci)), [seg(c), ...inn.map(seg), `선분 ${c}${ci[0]}`, `선분 ${ci[0]}${ci[1]}`], EM); },
    22: () => { const r = R(3, 6), d = 2 * r, h = pick(range(5, 12).filter(v => v !== r && v !== d)), hh = h % 2 === 0 ? h / 2 : h - 2, mx = Math.max(d, h), tr = (a, b) => fg('g626_tri', a, b, mx);
      return mk(`어떤 직각삼각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만든 원뿔이에요. 돌리기 전의 직각삼각형은 어느 것일까요?\n${fg('g626_cone', d, h)}`, tr(r, h),
        [tr(d, h), ...shuffle([tr(r + 1, h), tr(r, hh), tr(r + 1, hh), tr(d, hh)])], `원뿔의 밑면의 지름이 ${cm(d)}, 높이가 ${cm(h)}이므로 돌리기 전의 평면도형은 밑변의 길이가 ${d} ÷ 2 = ${r}(cm), 높이가 ${cm(h)}인 직각삼각형이에요.`); },
    23: () => { const [r, h, l] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15]]), d = 2 * r, mx = Math.max(d, l), tr = (a, b) => fg('g626_tri', a, b, mx);
      return mk(`어떤 직각삼각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려서 만든 원뿔이에요. 돌리기 전의 직각삼각형은 어느 것일까요?\n${fg('g626_cone', d, h, l)}`, tr(r, h),
        [tr(d, h), ...shuffle([tr(r, l), tr(d, l), tr(l, h)])], `원뿔의 밑면의 지름이 ${cm(d)}, 높이가 ${cm(h)}, 모선의 길이가 ${cm(l)}예요. 돌리기 전의 평면도형은 밑변의 길이가 ${d} ÷ 2 = ${r}(cm), 높이가 ${cm(h)}인 직각삼각형이에요.`.replace(/(\d) cm예요/, (s, x) => `${Y(x + ' cm')}`)); },
    25: () => { const v = Math.random(), E = '구는 공처럼 굽은 면으로만 둘러싸인 입체도형이에요. 크기가 달라도 공 모양이면 구예요.', NO = ['hemi', 'cyl', 'cone', 'cube', 'pyr4', 'cylside', 'cyl2', 'prism3'];
      if (v < 0.4) return rowQ(['sphere', 'sphere2'], NO, '구', E);
      if (v < 0.75) return mk('다음 중 구는 어느 것일까요?', sol(pick(['sphere', 'sphere2'])), sample(NO, 3).map(sol), E);
      return mk('다음 중 구 모양인 물건은 어느 것일까요?', fg('obj', pick(['ball', 'marble'])), sample(['can', 'dice', 'roll', 'glue', 'drum', 'eraser', 'snack', 'tissue'], 3).map(k => fg('obj', k)), '공이나 구슬처럼 굽은 면으로만 둘러싸인 공 모양의 물건이 구 모양이에요.'); },
    26: () => mk('구의 중심을 빨간 점으로 바르게 나타낸 것은 어느 것일까요?', fg('g626_sph', 'c'), sample(['t', 'b', 'l', 'r', 'e'], 3).map(m => fg('g626_sph', m)), '구의 중심은 구에서 가장 안쪽에 있는 점이에요. 구의 겉면 위에 있는 점은 구의 중심이 아니에요.'),
    27: () => { const v = R(0, 2), W = ['구의 꼭짓점', '구의 밑면', '구의 지름', '구의 모선', '구의 높이'];
      if (v === 0) return mk(`구에서 ㉠이 가리키는, 가장 안쪽에 있는 점을 무엇이라고 할까요?\n${fg('g626_sph', 'ctr', '㉠')}`, '구의 중심', ['구의 반지름', ...sample(W, 3)], '구의 중심은 구에서 가장 안쪽에 있는 점이에요.');
      if (v === 1) return mk(`구에서 ㉠이 가리키는 선분을 무엇이라고 할까요?\n${fg('g626_sph', 'rad', '㉠')}`, '구의 반지름', ['구의 중심', ...sample(W, 3)], '구의 중심에서 구의 겉면의 한 점을 이은 선분을 구의 반지름이라고 해요.');
      const r = R(2, 15);
      return mk(`구의 중심에서 구의 겉면의 두 점에 선분을 그었어요. □ 안에 알맞은 수는 어느 것일까요?\n${fg('g626_sph', 'len', cm(r), '□ cm')}`, r, shuffle([2 * r, r + 1, r - 1, r + 2]),
        `구의 중심에서 겉면의 한 점을 이은 선분은 구의 반지름이고, 구의 반지름은 길이가 모두 같아요. 그래서 □ 안에 알맞은 수는 ${Y(r)}.`); },
    28: () => { const E = '반원 모양의 종이를 지름을 기준으로 한 바퀴 돌리면 구가 돼요.', s = pick([1, -1]);
      if (Math.random() < 0.5) return mk(`반원 모양의 종이를 지름을 기준으로 한 바퀴 돌렸을 때 만들어지는 입체도형은 어느 것일까요?\n${fg('g626_rot', 'semi', 4, 8, '', '', s, 'big')}`, sol('sphere'), sample(['cyl', 'cone', 'hemi', 'cylside'], 3).map(sol), `${E} 원기둥은 직사각형을, 원뿔은 직각삼각형을 돌려서 만들어요.`);
      const r = R(2, 10), d = 2 * r;
      return mk(`반원 모양의 종이를 지름을 기준으로 한 바퀴 돌렸을 때 만들어지는 입체도형은 어느 것일까요?\n${fg('g626_rot', 'semi', r, d, '', cm(d), s, 'big')}`, `반지름이 ${cm(r)}인 구`,
        shuffle([`반지름이 ${cm(d)}인 구`, `밑면의 반지름이 ${cm(r)}인 원기둥`, `밑면의 반지름이 ${cm(r)}인 원뿔`, `지름이 ${cm(r)}인 구`, `반지름이 ${cm(r)}인 구를 반으로 자른 그릇 모양`]),
        `${E} 이때 반원의 반지름이 구의 반지름이 되므로 ${d} ÷ 2 = ${r}(cm)예요.`); },
    29: () => { const S = [['원뿔', '삼각형', 'cone', 'tri'], ['원기둥', '직사각형', 'cyl', 'rect'], ['구', '원', 'sphere', 'circle']], A = pick([S[0], S[0], S[1], S[2]]), [nm, v, k, vk] = A, vw = (a, b, c) => fg('g626_views', a, b, c);
      const E = nm === '구' ? '구는 어느 방향에서 보아도 원 모양이에요.' : `위에서 본 모양이 원이고, 앞과 옆에서 본 모양이 ${v}인 것은 ${Y(nm)}.`;
      if (Math.random() < 0.55) return mk(nm === '구' ? '위, 앞, 옆에서 본 모양이 모두 원인 입체도형은 어느 것일까요?' : `위에서 본 모양이 원이고, 앞과 옆에서 본 모양이 ${v}인 입체도형은 어느 것일까요?`, sol(k), [...S.filter(s => s !== A).map(s => sol(s[2])), sol(pick(['prism3', 'pyr4', 'cube', 'prism5']))], E);
      const o = pick(['tri', 'rect', 'semi'].filter(x => x !== vk));
      return mk(`다음 입체도형을 위, 앞, 옆에서 본 모양을 바르게 나타낸 것은 어느 것일까요?\n${fg('g626_row', k)}`, vw('circle', vk, vk),
        nm === '구' ? shuffle([vw('circle', 'tri', 'tri'), vw('circle', 'rect', 'rect'), vw('circle', 'semi', 'semi'), vw('rect', 'circle', 'circle')]) : shuffle([vw('circle', o, o), vw('circle', 'circle', 'circle'), vw(vk, vk, vk), vw(vk, 'circle', 'circle')]),
        nm === '구' ? E : `${J(nm, '을', '를')} 위에서 본 모양은 원이고, 앞과 옆에서 본 모양은 ${Y(v)}.`); },
    30: () => { const ord = shuffle([['원기둥', 'cyl'], ['원뿔', 'cone'], ['구', 'sphere']]), base = Math.random() < 0.7, V = base ? { 원기둥: 2, 원뿔: 1, 구: 0 } : { 원기둥: 0, 원뿔: 1, 구: 0 }, ok = ord.map(s => V[s[0]]).join(', ');
      const perms = [[2, 1, 0], [2, 0, 1], [1, 2, 0], [1, 0, 2], [0, 1, 2], [0, 2, 1]].map(p => p.join(', '));
      return mk(`${fg('g626_row', ord.map(s => s[1]).join('_'))}\n위 입체도형의 ${base ? '밑면' : '꼭짓점'}의 수를 왼쪽부터 차례로 쓴 것은 어느 것일까요?`, ok, base ? shuffle(perms) : [...shuffle(['1, 0, 0', '0, 1, 0', '0, 0, 1']), ...shuffle(['0, 0, 0', '1, 1, 0', '2, 1, 0'])],
        `왼쪽부터 ${ord.map(s => s[0]).join(', ')}예요. ` + (base ? '원기둥의 밑면의 수는 2개, 원뿔의 밑면의 수는 1개, 구의 밑면의 수는 0개예요.' : '원뿔에는 원뿔의 꼭짓점이 1개 있고, 원기둥과 구에는 꼭짓점이 없어요.')); }
  });
  const META = { 1: ['원기둥 알아보기', 90], 2: ['원기둥 알아보기', 93], 3: ['원기둥 알아보기', 94], 4: ['원기둥의 구성 요소', 96], 5: ['원기둥의 구성 요소', 94], 6: ['평면도형을 돌려서 원기둥 만들기', 95], 7: ['평면도형을 돌려서 원기둥 만들기', 95], 8: ['평면도형을 돌려서 원기둥 만들기', 83], 9: ['원기둥과 각기둥', 87], 10: ['원기둥과 각기둥', 82],
    11: ['원기둥의 전개도 알아보기', 96], 12: ['원기둥의 전개도 알아보기', 96], 13: ['전개도의 각 부분의 길이 알아보기', 88], 14: ['전개도의 각 부분의 길이 알아보기', 87], 15: ['전개도의 각 부분의 길이 알아보기', 92], 16: ['원기둥의 전개도 그리기', 92], 17: ['원기둥의 전개도 그리기', 97], 18: ['원뿔 알아보기', 94], 19: ['원뿔 알아보기', 94], 20: ['원뿔의 구성 요소', 92],
    21: ['원뿔의 구성 요소', 91], 22: ['돌리기 전의 평면도형 알아보기(2)', 94], 23: ['돌리기 전의 평면도형 알아보기(2)', 93], 24: ['구 알아보기', 96], 25: ['구 알아보기', 96], 26: ['구의 구성 요소', 96], 27: ['구의 구성 요소', 96], 28: ['평면도형을 돌려서 구 만들기', 83], 29: ['원뿔, 원기둥, 구', 95], 30: ['원뿔, 원기둥, 구', 96] };
  return C.unit({ unit: '원기둥, 원뿔, 구', key: '6-2-5', max: 30, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_2_6;
