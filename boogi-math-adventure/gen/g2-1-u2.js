// 스쿨 go 문제 생성기 — 초2 1학기 2단원 「여러 가지 도형」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-1] 02. 여러 가지 도형」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본이 그림 문제인 유형은 맨 아래 「그림으로 내는 유형」에서 그림(g21_ 그림)으로 내요. 위쪽 T 의 글 유형은 그 전 모습이고, 같은 번호는 아래에서 덮어써요.
const GEN_2_1_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, THINGS, rep, mk, near } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const gae = arr => arr.map(v => `${v}개`);
  const sum = arr => arr.reduce((s, v) => s + v, 0);

  // ---------- 평면도형 ----------
  const TRI = ['△', '▽', '▷', '◁'], QUAD = ['□', '◇', '▭', '▱'], CIR = ['○', '◯'];
  const glyphs = (set, n) => Array.from({ length: n }, () => pick(set));
  const PART = { 변: ['곧은 선을 가리켜요', '도형을 둘러싼 곧은 선 하나를 가리켜요'], 꼭짓점: ['두 곧은 선이 만나는 점을 가리켜요', '뾰족한 끝의 점을 가리켜요'] };
  const ALL8 = ['변', '꼭짓점'].flatMap(a => ['변', '꼭짓점'].flatMap(b => ['변', '꼭짓점'].map(c => [a, b, c].join(', '))));
  const parts = shape => () => { const ok = pick(ALL8.filter(s => !/^(변, 변, 변|꼭짓점, 꼭짓점, 꼭짓점)$/.test(s))), ws = ok.split(', ');
    return mk(`${shape} 그림에 화살표 ㉠, ㉡, ㉢을 그렸어요.\n${ws.map((w, i) => `${'㉠㉡㉢'[i]}: ${pick(PART[w])}`).join('\n')}\n㉠, ㉡, ㉢에 알맞은 말을 차례로 쓴 것은 어느 것일까요?`, ok, shuffle(ALL8.filter(s => s !== ok)), `${shape}을 둘러싼 곧은 선을 변, 변과 변이 만나는 점을 꼭짓점이라고 해요. 그래서 차례로 ${Y(ok)}.`); };
  // 여러 도형이 섞인 그림에서 한 가지 도형의 수 세기
  const countIn = (kind) => () => { const n = { 삼각형: R(2, 6), 사각형: R(2, 6), 원: R(1, 4) }; if (kind === '원') { n.원 = R(3, 8); n.삼각형 = R(1, 4); n.사각형 = R(1, 3); }
    const row = shuffle([...glyphs(TRI, n.삼각형), ...glyphs(QUAD, n.사각형), ...glyphs(CIR, n.원)]).join(' '), a = n[kind], thing = pick(['로켓', '성', '기차', '로봇', '고양이', '배', '집']);
    const others = ['삼각형', '사각형', '원'].filter(k => k !== kind), how = { 삼각형: '변이 3개인 도형을', 사각형: '변이 4개인 도형을', 원: '크기가 달라도 동그란 모양은 모두 원이에요. 동그란 모양을' }[kind];
    return mk(`${row}\n위의 도형들로 ${thing} 모양을 꾸몄어요. ${J(kind, '은', '는')} 몇 개 사용했을까요?`, `${a}개`, gae([n[others[0]], n[others[1]], ...near(a, 1, 12), a + n[others[0]]]), `${how} 모두 찾으면 ${a}개예요. (${others.map(k => `${k} ${n[k]}개`).join(', ')})`); };

  // ---------- 칠교판 ----------
  const TG = { 가: '큰 삼각형', 나: '큰 삼각형', 다: '작은 삼각형', 라: '비스듬한 사각형', 마: '네모반듯한 사각형', 바: '작은 삼각형', 사: '중간 크기 삼각형' }, TK = Object.keys(TG);
  const TLEG = `칠교판의 일곱 조각\n가: 큰 삼각형, 나: 큰 삼각형, 다: 작은 삼각형, 라: 비스듬한 사각형\n마: 네모반듯한 사각형, 바: 작은 삼각형, 사: 중간 크기 삼각형`;

  // ---------- 쌓기나무 ----------
  const LEG = '(🟦: 쌓기나무, ⬜: 빈 곳. 한 줄로 쌓은 모양을 앞에서 본 그림이에요.)';
  // h: 왼쪽부터 쌓은 높이. mark: 줄마다 맨 위 쌓기나무를 바꿔 그릴 그림
  const pic = (h, mark) => range(1, Math.max(...h)).reverse().map(r => h.map((v, c) => v >= r ? (mark && mark[c] && v === r ? mark[c] : '🟦') : '⬜').join('')).join('\n');
  const layers = h => range(1, Math.max(...h)).map(r => h.filter(v => v >= r).length);   // 층별 개수
  const fmtL = L => L.filter(v => v > 0).map((v, i) => `${i + 1}층 ${v}개`).join(', ');
  const addL = L => { const a = L.filter(v => v > 0); return a.length > 1 ? `${a.join(' + ')} = ${sum(a)}(개)` : `${a[0]}개`; };
  const fmtC = h => gae(h).join(', ');
  const canon = h => { const s = h.join(','), r = h.slice().reverse().join(','); return s < r ? s : r; };
  const norm = h => { const a = h.slice(); while (a.length && a[0] === 0) a.shift(); while (a.length && a[a.length - 1] === 0) a.pop(); return canon(a); };
  // 쌓기나무 n개를 w줄(wmin~wmax)로 쌓는 모든 방법 (뒤집으면 같은 모양은 하나만)
  const shapes = (n, wmin = 2, wmax = 4, maxH = 3) => { const out = [], go = (cur, left) => { if (cur.length >= wmin && left === 0) out.push(cur); if (cur.length >= wmax || left <= 0) return; for (let v = 1; v <= Math.min(maxH, left); v++) go([...cur, v], left - v); };
    go([], n); const seen = new Set(); return out.filter(h => { const k = canon(h); if (seen.has(k)) return false; seen.add(k); return true; }); };
  const flip = h => Math.random() < 0.5 ? h.slice().reverse() : h;
  // 층별 개수로 나타낸 모양: 1층 a개 ≥ 2층 b개 ≥ 3층 c개
  const partsOf = (n, minFirst = 2) => { const out = []; for (let a = minFirst; a <= Math.min(n, 5); a++) for (let b = 0; b <= a; b++) { const c = n - a - b; if (c >= 0 && c <= b) out.push([a, b, c]); } return out; };
  const COL = [['빨간색', '🟥'], ['노란색', '🟨'], ['초록색', '🟩'], ['보라색', '🟪']];
  const moved = (h, i, j) => { const a = h.slice(); a[i]--; if (j < 0) a.unshift(1); else if (j >= a.length) a.push(1); else a[j]++; return a; };
  const POS = { 3: ['맨 왼쪽', '가운데', '맨 오른쪽'], 4: ['맨 왼쪽', '왼쪽에서 둘째', '오른쪽에서 둘째', '맨 오른쪽'] };

  const T = {
    1: () => { const s = pick(['삼각형', '삼각형(△)']), k = R(0, 3);
      if (k === 0) return mk(`${s}에서 변과 변이 만나는 점을 무엇이라고 할까요?`, '꼭짓점', sample(['변', '대각선', '면', '모서리', '원'], 4), '삼각형에서 변과 변이 만나는 점을 꼭짓점이라고 해요.');
      if (k === 1) return mk(`${s}을 둘러싸고 있는 곧은 선을 무엇이라고 할까요?`, '변', sample(['꼭짓점', '대각선', '면', '원', '굽은 선'], 4), '삼각형을 둘러싸고 있는 곧은 선을 변이라고 해요.');
      const w = k === 2 ? '변' : '꼭짓점';
      return mk(`${s}의 ${J(w, '은', '는')} 모두 몇 개일까요?`, '3개', gae([1, 2, 4, 5, 6]), `삼각형은 변이 3개, 꼭짓점이 3개인 도형이에요. 그래서 ${J(w, '은', '는')} 3개예요.`); },
    2: parts('삼각형'),
    3: () => { const ok = pick(['삼각자', '세모 모양 표지판', '삼각김밥', '삼각 깃발']), w = sample(['단추', '동화책', '동전', '공책', '둥근 접시', '색종이', '벽시계', '스케치북'], 3);
      return mk('다음 중 본을 떠서 삼각형을 그릴 수 있는 물건은 어느 것일까요?', ok, w, `${J(ok, '을', '를')} 대고 본을 떠 그리면 세모 모양인 삼각형이 돼요.`); },
    4: countIn('삼각형'),
    5: () => { const n = R(5, 9), row = glyphs(TRI, n).join(' ');
      return mk(`🌞 해 모양을 꾸몄어요. 가운데에 원(○) 1개를 놓고, 그 둘레에 아래의 도형들을 놓았어요.\n${row}\n이 해 모양에서 삼각형은 모두 몇 개일까요?`, `${n}개`, gae(near(n, 3, 12)), `방향이 달라도 변이 3개이면 모두 삼각형이에요. 하나씩 표시하면서 세면 ${n}개예요.`); },
    6: () => { const ok = pick(['변이 4개인 도형', '꼭짓점이 4개인 도형', '곧은 선 4개로 둘러싸인 도형', '변이 4개이고 꼭짓점이 4개인 도형']);
      const w = sample(['변이 3개인 도형', '변이 5개인 도형', '변이 6개인 도형', '변과 꼭짓점이 없는 동그란 도형', '꼭짓점이 3개인 도형', '꼭짓점이 5개인 도형', '곧은 선 3개로 둘러싸인 도형'], 3);
      return mk('다음 중 사각형은 어느 것일까요?', ok, w, '사각형은 변이 4개, 꼭짓점이 4개인 도형이에요. 4개의 변으로 이루어진 도형을 찾아요.'); },
    7: parts('사각형'),
    8: countIn('사각형'),
    9: () => { const ok = pick(['어느 쪽에서 보아도 똑같이 동그란 모양', '컵을 종이에 대고 본뜬 것처럼 동그란 모양', '뾰족한 부분도 곧은 선도 없이 동그란 모양']);
      const w = sample(['달걀처럼 길쭉하게 둥근 모양', '동그라미를 반으로 자른 모양', '곧은 선 4개로 둘러싸인 모양', '곧은 선 3개로 둘러싸인 모양', '둥근 선 1개와 곧은 선 2개로 된 부채 모양'], 3);
      return mk('다음 중에서 원은 어느 것일까요?', ok, w, '원은 변과 꼭짓점이 없고, 어느 쪽에서 보아도 똑같이 동그란 모양이에요.'); },
    10: () => { const ok = pick(['○', '◯', '🔵', '🟡', '⚪']), w = sample(['△', '□', '◇', '▭', '▽', '🔺', '🟥', '🔶', '⬛', '🔷'], 3);
      return mk('다음 중 원은 어느 것일까요?', ok, w, `원은 변과 꼭짓점이 없고, 어느 쪽에서 보아도 모양이 항상 같아요. 그래서 원은 ${ok}예요.`); },
    11: () => { const F = [['꼭짓점이 1개 있어요.', '원에는 꼭짓점이 없어요.'], ['곧은 선으로 둘러싸여 있어요.', '원은 굽은 선으로 둘러싸여 있어요.'], ['변이 1개 있어요.', '원에는 변이 없어요.'], ['뾰족한 부분이 있어요.', '원에는 뾰족한 부분이 없어요.'], ['보는 쪽에 따라 모양이 달라져요.', '원은 어느 쪽에서 보아도 모양이 같아요.']];
      const [bad, why] = pick(F), good = sample(['변이 없어요.', '꼭짓점이 없어요.', '동그란 모양이에요.', '굽은 선으로 둘러싸여 있어요.', '어느 쪽에서 보아도 똑같이 동그란 모양이에요.', '크기는 달라도 모양은 모두 같아요.'], 3);
      return mk('원에 대한 설명으로 틀린 것은 어느 것일까요?', bad, good, why); },
    12: () => { const x = pick(['동전', '컵', '병뚜껑', '둥근 접시', '풀 뚜껑', '탬버린', '음료수 캔 바닥']);
      return mk(`${J(x, '을', '를')} 종이에 대고 본떠 그렸어요. 그린 모양은 어느 것일까요?`, '원', sample(['삼각형', '사각형', '달걀처럼 길쭉하게 둥근 모양', '반달 모양', '변이 5개인 도형'], 3), `${J(x, '을', '를')} 대고 본떠 그리면 동그란 모양인 원이 돼요.`); },
    13: () => { const ok = pick(['CD', '동전', '컵', '둥근 접시', '병뚜껑', '탬버린']), w = sample(['공책', '책받침', '색종이', '수학 익힘책', '삼각자', '필통', '스케치북'], 3), tri = w.filter(x => x === '삼각자'), sq = w.filter(x => x !== '삼각자');
      return mk('다음 물건 중에서 본을 뜨면 원이 되는 것은 어느 것일까요?', ok, w, `${J(ok, '은', '는')} 동그란 모양이라서 본을 뜨면 원이 돼요. ${J(sq.join(', '), '은', '는')} 본을 뜨면 사각형${tri.length ? ', 삼각자는 삼각형' : ''}이 돼요.`); },
    14: countIn('원'),
    15: () => { const a = R(1, 3), b = R(1, 3), o = R(2, 4), t = R(1, 2), q = R(1, 3), thing = pick(['로켓', '나비', '꽃', '곰 얼굴', '잠자리']);
      return mk(`여러 가지 모양으로 ${thing} 그림을 꾸몄어요.\n큰 동그란 모양: ${a}개\n작은 동그란 모양: ${b}개\n달걀처럼 길쭉하게 둥근 모양: ${o}개\n삼각형: ${t}개\n사각형: ${q}개\n이 그림에서 원은 모두 몇 개일까요?`, `${a + b}개`, gae([a + b + o, o, a, b, a + b + 1, a + b - 1, a + b + o + 1].filter(v => v > 0)), `크기가 달라도 동그란 모양은 모두 원이에요. 길쭉하게 둥근 모양은 원이 아니에요. ${a} + ${b} = ${a + b}(개)`); },
    16: () => { const [use, desc, shape] = pick([[['다', '마', '바'], '작은 삼각형 2개와 네모반듯한 사각형 1개', '사각형'], [['다', '라', '바'], '작은 삼각형 2개와 비스듬한 사각형 1개', '사각형'], [['다', '바', '사'], '작은 삼각형 2개와 중간 크기 삼각형 1개', '삼각형']]);
      const ans = pick(TK.filter(k => !use.includes(k)));
      return mk(`${TLEG}\n이 중 ${desc}, 이렇게 3조각으로 ${J(shape, '을', '를')} 만들려고 해요. 필요한 조각이 아닌 것은 어느 것일까요?`, ans, use, `필요한 조각은 ${use.join(', ')}예요. ${J(ans, '은', '는')} ${TG[ans]} 조각이라서 필요하지 않아요.`); },
    17: () => { const use = sample(TK, 3).sort(), kind = pick(['삼각형', '사각형']), all = kind === '삼각형' ? 5 : 2, k = use.filter(x => TG[x].endsWith(kind)).length, ans = all - k;
      return mk(`${TLEG}\n이 중 ${use.join(', ')} 3조각을 사용하여 모양을 만들었어요. 사용하지 않아 남은 조각 중에서 ${kind} 조각은 몇 개일까요?`, `${ans}개`, gae(uniq([k, all, 4 - ans, ...near(ans, 0, 5)].filter(v => v >= 0 && v <= 5))), k ? `칠교판에서 ${kind} 조각은 모두 ${all}개예요. 그중 ${k}개를 사용했으므로 남은 ${kind} 조각은 ${all} − ${k} = ${ans}(개)예요.` : `칠교판에서 ${kind} 조각은 모두 ${all}개예요. ${kind} 조각은 하나도 사용하지 않았으므로 ${all}개가 그대로 남아요.`); },
    18: () => { const ok = pick(['주사위', '각설탕', '큐브 장난감', '네모난 얼음 조각']), w = sample(['농구공', '연필', '컵', '신발', '풀', '축구공', '고깔모자', '음료수 캔', '탬버린'], 3);
      return mk('다음 중에서 쌓기나무와 닮은 모양은 어느 것일까요?', ok, w, `${J(ok, '이', '가')} 쌓기나무와 닮은 모양이에요. 쌓기나무는 반듯한 상자 모양이에요.`); },
    19: () => { const [em, nm] = pick([['🎲', '주사위'], ['🎁', '네모난 선물 상자'], ['🧊', '네모난 얼음']]), ok = `${em} ${nm}`, w = sample(['⚽ 축구공', '🏀 농구공', '☕ 컵', '🥫 통조림 캔', '✏️ 연필', '🍦 아이스크림 콘', '🥚 달걀', '🎈 풍선'], 3);
      return mk('쌓기나무와 닮은 모양은 어느 것일까요?', ok, w, `쌓기나무와 닮은 모양은 ${Y(nm)}. 반듯한 상자 모양을 찾아요.`); },
    20: () => { const n = R(4, 6), [ok, ...w] = sample(shapes(n), 4).map(flip);
      return mk(`${pic(ok)}\n${LEG}\n위 모양과 똑같이 쌓으려면 왼쪽부터 쌓기나무를 몇 개씩 쌓아야 할까요?`, fmtC(ok), w.map(fmtC), `왼쪽 줄부터 차례로 세어 보면 ${fmtC(ok)}를 쌓았어요. 층마다 쌓기나무의 위치가 같아야 똑같이 쌓은 모양이에요.`); },
    21: () => { const n = R(4, 7), h = flip(pick(shapes(n).filter(s => Math.max(...s) >= 2))), [a, b, c = 0] = layers(h);
      const w = [[a - 1, b + 1, c], [a + 1, b, c], [a, b + 1, c], [a - 1, b, c], [a + 1, b - 1, c], [a, b - 1, c], [a, b, c + 1], [a + 1, b + 1, c], [a + 1, b + 1, c + 1], [a, b, c - 1], [a + 2, b, c], [a + 2, b + 1, c]].filter(L => L[0] >= 2 && L[1] >= 1 && L[1] <= L[0] && L[2] <= L[1] && L[2] >= 0);
      return mk(`${pic(h)}\n${LEG}\n위 모양과 똑같이 쌓으려면 층마다 쌓기나무를 몇 개씩 놓아야 할까요?`, fmtL([a, b, c]), shuffle(w).map(fmtL), `층별로 세어 보면 ${fmtL([a, b, c])}예요. 똑같이 쌓으려면 층마다 쌓기나무의 수와 위치가 같아야 해요.`); },
    22: () => { const n = R(5, 8), h = flip(pick(shapes(n, 3, 4).filter(s => Math.max(...s) >= 2))), L = layers(h);
      return mk(`${pic(h)}\n${LEG}\n이 모양은 쌓기나무 몇 개로 쌓은 것일까요?`, `${n}개`, gae([L[0], ...near(n, 3, 11)]), `위에 쌓은 쌓기나무 아래에 놓인 것까지 빠짐없이 세어야 해요. ${fmtL(L)} → ${addL(L)}`); },
    23: () => { const n = R(5, 8), ps = sample(partsOf(n).filter(L => L[1] > 0), 3);
      return mk(`쌓기나무로 쌓은 세 모양이에요.\n${ps.map((L, i) => `${'가나다'[i]}: ${fmtL(L)}`).join('\n')}\n세 모양은 각각 쌓기나무 몇 개로 만든 것일까요?`, `${n}개`, gae(near(n, 3, 11)), `${ps.map((L, i) => `${'가나다'[i]}: ${addL(L)}`).join(', ')}. 세 모양 모두 쌓기나무 ${n}개로 만들었어요.`); },
    24: () => { const n = R(4, 6), ok = pick(partsOf(n)), w = shuffle([n - 1, n + 1, n + 2, n - 2 >= 3 ? n - 2 : n + 3]).map(m => pick(partsOf(m)));
      return mk(`쌓기나무 ${n}개로 만든 모양은 어느 것일까요?`, fmtL(ok), w.map(fmtL), `${fmtL(ok)}인 모양은 ${addL(ok)}로 만들었어요. 나머지는 쌓기나무의 수가 ${n}개가 아니에요.`); },
    25: () => { const n = R(4, 7), ok = flip(pick(shapes(n))), w = shuffle([n - 1, n + 1, n + 2, n - 2 >= 3 ? n - 2 : n + 3]).map(m => flip(pick(shapes(m))));
      return mk(`쌓기나무를 한 줄로 쌓았어요. 왼쪽부터 쌓은 쌓기나무의 수가 다음과 같을 때, 쌓기나무 ${n}개를 모두 사용하여 쌓은 것은 어느 것일까요?`, fmtC(ok), w.map(fmtC), `${ok.join(' + ')} = ${n}(개)이므로 쌓기나무 ${n}개를 모두 사용했어요.`); },
    26: () => { const w = pick([3, 4]), p = R(0, w - 1), h = Array(w).fill(1); h[p] = 2; const P = POS[w], o = P.filter((_, i) => i !== p);
      return mk(`${pic(h)}\n← 왼쪽 · 오른쪽 →\n${LEG}\n「쌓기나무 (가)개가 옆으로 나란히 있고, (나) 쌓기나무의 위에 쌓기나무 1개가 있습니다.」\n(가), (나)에 알맞은 말을 차례로 쓴 것은 어느 것일까요?`, `${w}, ${P[p]}`, [`${w}, ${o[0]}`, `${w + 1}, ${P[p]}`, `${w}, ${o[1]}`, `${w + 1}, ${o[0]}`], `1층에 쌓기나무 ${w}개가 옆으로 나란히 있고, ${P[p]} 쌓기나무의 위에 1개가 있어요.`); },
    27: () => { const n = pick([3, 3, 4]), [d1, d2] = [pick(['앞', '뒤', '위']), pick(['앞', '뒤', '위'])], [p1, p2] = sample(n === 3 ? ['맨 왼쪽', '가운데', '맨 오른쪽'] : ['맨 왼쪽', '맨 오른쪽'], 2);
      const up = [d1, d2].filter(d => d === '위').length, f1 = n + 2 - up, ask = pick(['1층', '1층', '2층']), ans = ask === '1층' ? f1 : up;
      return mk(`쌓기나무 ${n}개가 옆으로 나란히 있고, ${p1} 쌓기나무의 ${J(d1, '과', '와')} ${p2} 쌓기나무의 ${d2}에 쌓기나무가 각각 1개씩 있어요.\n이 모양에서 ${ask}에 놓인 쌓기나무는 모두 몇 개일까요?`, `${ans}개`, gae(uniq([ask === '1층' ? up : f1, n, n + 2, n + 1, ...near(ans, 0, 8)])), `앞이나 뒤에 놓은 쌓기나무는 1층에, 위에 놓은 쌓기나무는 2층에 있어요. 1층에는 ${n}${up < 2 ? ` + ${2 - up} = ${f1}` : ''}개, 2층에는 ${up}개가 있어요.`); },
    28: () => { let h = [2, 1, 1, 3], i = 3, j = 1;
      for (let t = 0; t < 300; t++) { const g = [R(1, 3), R(1, 3), R(1, 3), R(1, 3)], gi = R(0, 3), gj = R(0, 3); if (sum(g) < 6 || sum(g) > 9 || gi === gj || g[gi] < 2 || g[gj] > 2) continue;
        const tn = norm(moved(g, gi, gj)); if (tn === norm(g)) continue;
        if ([0, 1, 2, 3].filter(x => x !== gi).some(x => range(-1, 4).filter(y => y !== x).some(y => norm(moved(g, x, y)) === tn))) continue;
        h = g; i = gi; j = gj; break; }
      const col = shuffle(COL), t = moved(h, i, j);
      return mk(`처음 모양\n${pic(h, col.map(c => c[1]))}\n바꾼 모양\n${pic(t)}\n(⬜는 빈 곳이에요. 한 줄로 쌓은 모양을 앞에서 본 그림이에요.)\n처음 모양에서 쌓기나무 한 개를 옮겨 바꾼 모양과 똑같이 만들려고 해요. 옮겨야 할 쌓기나무는 어느 것일까요?`, `${col[i][0]} ${col[i][1]}`, col.filter((_, k) => k !== i).map(c => `${c[0]} ${c[1]}`), `${col[i][0]} 쌓기나무를 ${col[j][0]} 쌓기나무 위로 옮기면 바꾼 모양과 똑같아져요.`); },
    29: () => { let h = [1, 2, 3, 1], i = 2;
      for (let t = 0; t < 300; t++) { const g = [R(1, 3), R(1, 3), R(1, 3), R(1, 3)], gi = R(0, 3); if (sum(g) < 6 || sum(g) > 9 || (g[gi] === 1 && gi !== 0 && gi !== 3)) continue;
        const rm = x => { const a = g.slice(); a[x]--; return a; }, tn = norm(rm(gi));
        if ([0, 1, 2, 3].filter(x => x !== gi).some(x => norm(rm(x)) === tn)) continue;
        h = g; i = gi; break; }
      const col = shuffle(COL), t = h.slice(); t[i]--; const tt = t.filter(v => v > 0);
      return mk(`처음 모양\n${pic(h, col.map(c => c[1]))}\n바꾼 모양\n${pic(tt)}\n(⬜는 빈 곳이에요. 한 줄로 쌓은 모양을 앞에서 본 그림이에요.)\n처음 모양에서 쌓기나무 한 개만 빼서 바꾼 모양과 똑같이 만들려고 해요. 빼야 할 쌓기나무는 어느 것일까요?`, `${col[i][0]} ${col[i][1]}`, col.filter((_, k) => k !== i).map(c => `${c[0]} ${c[1]}`), `${col[i][0]} 쌓기나무를 빼면 왼쪽부터 ${fmtC(tt)}가 되어 바꾼 모양과 똑같아져요.`); },
    30: () => { let h, k, a, b, d;
      for (;;) { h = flip(pick(shapes(R(5, 8), 3, 4))); k = R(1, h.length - 1); a = sum(h.slice(0, k)); b = sum(h.slice(k)); const n = a + b;
        d = sample(range(2, 6).filter(v => v !== a && v !== b), 2); if (d.length === 2 && d[0] + d[1] !== n) break; }
      const n = a + b, pcs = shuffle([[layers(h.slice(0, k)), 1], [layers(h.slice(k)), 1], [pick(partsOf(d[0], 1)), 0], [pick(partsOf(d[1], 1)), 0]]), nm = '가나다라';
      const pairs = []; for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) pairs.push([x, y]);
      const okP = pairs.find(([x, y]) => pcs[x][1] && pcs[y][1]), f = ([x, y]) => `${nm[x]}, ${nm[y]}`;
      return mk(`${pic(h)}\n${LEG}\n위 모양을 두 부분으로 나누었더니 아래 네 모양 중 두 모양이 되었어요.\n${pcs.map((p, x) => `${nm[x]}: ${fmtL(p[0])}`).join('\n')}\n쌓기나무의 수를 세어, 위 모양을 만드는 데 필요한 두 모양을 고르면 어느 것일까요?`, f(okP), shuffle(pairs.filter(p => p !== okP)).map(f), `위 모양은 쌓기나무 ${n}개로 쌓았어요. ${nm[okP[0]]}(${sum(pcs[okP[0]][0])}개)와 ${nm[okP[1]]}(${sum(pcs[okP[1]][0])}개)를 붙이면 ${sum(pcs[okP[0]][0])} + ${sum(pcs[okP[1]][0])} = ${n}(개)가 돼요.`); }
  };
  // ================= 그림으로 내는 유형 =================
  // 원본 학습지가 그림 문제인 유형은 글 설명 대신 그림으로 내요. (그림 도구: gen/fig.js, 이 단원 그림은 g21_ 로 시작해요)
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, H = FIG.h, OL = H.OL;
  const PAL = ['#ffd9d9', '#ffe9b8', '#d9f2d0', '#d3e8ff', '#eadcff', '#ffffff'];
  // ---- 삼각형·사각형에 화살표로 변/꼭짓점 가리키기. n: 3·4, v: 모양 번호, code: 's'(변)·'v'(꼭짓점)을 차례로, rot: 시작 위치, labels: 붙일 글자('□'는 빈 상자)
  const PSH = { 3: [[[115, 46], [176, 134], [54, 134]], [[54, 50], [176, 50], [115, 136]], [[72, 44], [172, 136], [72, 136]]], 4: [[[76, 46], [160, 56], [176, 136], [54, 124]], [[82, 48], [150, 48], [178, 134], [52, 134]], [[60, 58], [166, 46], [158, 136], [72, 122]]] };
  FIG.add('g21_parts', (n, v, code, rot = 0, labels = '㉠㉡㉢') => { n = +n; const pts = PSH[n][+v % 3], cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n; let b = H.poly(pts, n === 3 ? '#ecd6ee' : '#f1e3bd', 2.4);
    [...String(code)].forEach((ch, i) => { const k = (i + +rot) % n, p = pts[k], q = pts[(k + 1) % n], T = ch === 'v' ? p : [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let ux, uy;
      if (ch === 'v') { ux = T[0] - cx; uy = T[1] - cy; } else { ux = q[1] - p[1]; uy = p[0] - q[0]; if (ux * (T[0] - cx) + uy * (T[1] - cy) < 0) { ux = -ux; uy = -uy; } }
      const d = Math.hypot(ux, uy) || 1; ux /= d; uy /= d;
      const lx = Math.max(17, Math.min(213, T[0] + ux * 40)), ly = Math.max(15, Math.min(165, T[1] + uy * 36)), dd = Math.hypot(T[0] - lx, T[1] - ly) || 1, vx = (T[0] - lx) / dd, vy = (T[1] - ly) / dd;
      const tip = [T[0] - vx * 4, T[1] - vy * 4], st = [lx + vx * 15, ly + vy * 13], L = labels[i] || '';
      b += `<path d="M${H.f1(st[0])} ${H.f1(st[1])} L${H.f1(tip[0])} ${H.f1(tip[1])}" stroke="#e5484d" stroke-width="2" fill="none"/><polygon points="${H.P([tip, [tip[0] - vx * 8 - vy * 4, tip[1] - vy * 8 + vx * 4], [tip[0] - vx * 8 + vy * 4, tip[1] - vy * 8 - vx * 4]])}" fill="#e5484d"/>`;
      b += `<rect x="${H.f1(lx - 14)}" y="${H.f1(ly - 12)}" width="28" height="24" rx="4" fill="#fff" stroke="${OL}" stroke-width="1.8"/>${L && L !== '□' ? H.txt(lx, ly + 5.500, L, 15) : ''}`; });
    return H.svg(230, 180, b, 'big'); });
  // ---- 여러 도형을 늘어놓은 그림. codes: 도형마다 두 글자(t 삼각형·q 사각형·c 원·o 길쭉하게 둥근 모양 + 모양 번호)
  const one = (ty, k, cx, cy, fill) => { const P = (...a) => H.poly(a.map(([x, y]) => [cx + x, cy + y]), fill, 2.2), E = (rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${OL}" stroke-width="2.2"/>`;
    if (ty === 't') return [P([0, -15], [15, 13], [-15, 13]), P([-15, -13], [15, -13], [0, 15]), P([-13, -15], [-13, 14], [15, 14]), P([-13, -15], [15, 0], [-13, 15]), P([0, -16], [9, 14], [-9, 14])][k % 5];
    if (ty === 'q') return [P([-13, -13], [13, -13], [13, 13], [-13, 13]), P([-16, -9], [16, -9], [16, 9], [-16, 9]), P([0, -16], [12, 0], [0, 16], [-12, 0]), P([-8, -11], [17, -11], [8, 11], [-17, 11]), P([-8, -11], [8, -11], [16, 11], [-16, 11]), P([-9, -16], [9, -16], [9, 16], [-9, 16])][k % 6];
    if (ty === 'o') return k % 2 ? E(8.500, 16) : E(16.500, 8.500);
    return E([15, 10, 12.500][k % 3], [15, 10, 12.500][k % 3]); };
  FIG.add('g21_mix', codes => { const it = String(codes).match(/[tqco]\d/g) || [], n = it.length, cols = n <= 4 ? Math.max(n, 1) : n <= 8 ? 4 : n <= 10 ? 5 : 6, rows = Math.ceil(n / cols), W = cols * 40 + 16, Hh = rows * 40 + 16;
    let b = `<rect x="2" y="2" width="${W - 4}" height="${Hh - 4}" rx="10" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>`;
    it.forEach((c, i) => { b += one(c[0], +c[1], 28 + (i % cols) * 40, 28 + Math.floor(i / cols) * 40, PAL[(i * 2 + +c[1]) % PAL.length]); });
    return H.svg(W, Hh, b, 'big'); });
  // ---- 해 모양: 가운데 원 1개와 둘레의 삼각형 n개
  FIG.add('g21_sun', n => { n = +n; let b = `<circle cx="110" cy="95" r="30" fill="#fff6c9" stroke="${OL}" stroke-width="2.4"/>`; const hw = Math.min(0.300, Math.PI / n * 0.700);
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n, r1 = 39, r2 = k % 2 ? 74 : 86, pt = (r, t) => [110 + r * Math.cos(t), 95 + r * Math.sin(t)]; b += H.poly([pt(r1, a - hw), pt(r1, a + hw), pt(r2, a)], '#d9f2d0', 2.2); }
    return H.svg(220, 190, b, 'big'); });
  // ---- 물건 그림 (본뜨기)
  const THING = { button: `<circle cx="50" cy="50" r="38" fill="#f4a261" stroke="${OL}" stroke-width="2.4"/><circle cx="50" cy="50" r="27" fill="none" stroke="${OL}" stroke-width="1.6"/><g fill="#fff" stroke="${OL}" stroke-width="1.6"><circle cx="41" cy="41" r="5"/><circle cx="59" cy="41" r="5"/><circle cx="41" cy="59" r="5"/><circle cx="59" cy="59" r="5"/></g>`,
    coin: `<circle cx="50" cy="50" r="38" fill="#d9dde3" stroke="${OL}" stroke-width="2.4"/><circle cx="50" cy="50" r="30" fill="none" stroke="${OL}" stroke-width="1.4"/>${H.txt(50, 59, '100', 24)}`,
    cd: `<circle cx="50" cy="50" r="40" fill="#cfe8ff" stroke="${OL}" stroke-width="2.4"/><circle cx="50" cy="50" r="15" fill="#eef4fa" stroke="${OL}" stroke-width="1.6"/><circle cx="50" cy="50" r="6" fill="#fff" stroke="${OL}" stroke-width="1.8"/>`,
    plate: `<circle cx="50" cy="50" r="40" fill="#fff" stroke="${OL}" stroke-width="2.4"/><circle cx="50" cy="50" r="26" fill="#f4f7fb" stroke="${OL}" stroke-width="1.6"/>`,
    clock: `<circle cx="50" cy="50" r="40" fill="#fff" stroke="${OL}" stroke-width="3.4"/><path d="M50 14 V20 M50 80 V86 M14 50 H20 M80 50 H86" stroke="${OL}" stroke-width="2.4"/><path d="M50 50 V26 M50 50 L66 58" stroke="${OL}" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="50" cy="50" r="3.500" fill="${OL}"/>`,
    triruler: H.poly([[18, 12], [18, 88], [88, 88]], '#9ad5f5') + H.poly([[32, 44], [32, 74], [60, 74]], '#fff', 2),
    trisign: H.poly([[50, 10], [92, 84], [8, 84]], '#fff', 6).replace(OL, '#e5484d') + H.txt(50, 76, '!', 40),
    onigiri: H.poly([[50, 10], [92, 84], [8, 84]], '#fff', 7) + H.poly([[30, 60], [70, 60], [70, 84], [30, 84]], '#333c4d', 2),
    flag: H.poly([[14, 16], [92, 44], [14, 72]], '#ffb347') + `<path d="M14 10 V94" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`,
    book: H.poly([[22, 10], [80, 10], [80, 90], [22, 90]], '#f59e2b') + `<path d="M32 10 V90" stroke="${OL}" stroke-width="2"/><rect x="42" y="24" width="28" height="16" fill="#fff" stroke="${OL}" stroke-width="1.6"/>`,
    paper: H.poly([[14, 14], [86, 14], [86, 86], [14, 86]], '#ffe08a'),
    sketch: H.poly([[8, 26], [92, 26], [92, 84], [8, 84]], '#bfe3c0') + `<g fill="#fff" stroke="${OL}" stroke-width="1.6">${[18, 32, 46, 60, 74].map(x => `<rect x="${x}" y="19" width="7" height="13" rx="3"/>`).join('')}</g>`,
    frame: H.poly([[20, 8], [80, 8], [80, 92], [20, 92]], '#c98f52') + H.poly([[30, 18], [70, 18], [70, 82], [30, 82]], '#eaf6ff', 2) };
  FIG.add('g21_thing', name => H.svg(100, 100, THING[name] || THING.paper));
  // ---- 칠교판(가~사)과 조각으로 만든 모양. target: 만든 모양 이름(없으면 칠교판만). 점선은 조각의 경계예요
  const TGP = { 가: [[0, 0], [4, 0], [2, 2]], 나: [[0, 0], [2, 2], [0, 4]], 다: [[2, 2], [3, 1], [3, 3]], 라: [[4, 0], [4, 2], [3, 3], [3, 1]], 마: [[2, 2], [3, 3], [2, 4], [1, 3]], 바: [[0, 4], [1, 3], [2, 4]], 사: [[4, 2], [4, 4], [2, 4]] };
  const TGC = { 가: '#f6b0a8', 나: '#ffe58a', 다: '#a9dcf7', 라: '#d8b7e8', 마: '#a8e0bd', 바: '#ffcf9c', 사: '#9fc4f2' };
  const S2 = Math.SQRT2;
  // 만든 모양: [쓴 조각, 모양 이름, 한 칸 길이, 조각들의 꼭짓점]
  const TGT = { trap: [['다', '마', '바'], '사각형', 32 * S2, [[[0, 1], [1, 1], [1, 0]], [[1, 0], [2, 0], [2, 1], [1, 1]], [[2, 0], [3, 1], [2, 1]]]],
    rect: [['다', '라', '바'], '사각형', 32 * S2, [[[0, 0], [1, 0], [0, 1]], [[1, 0], [2, 0], [1, 1], [0, 1]], [[2, 0], [2, 1], [1, 1]]]],
    rect2: [['다', '마', '바'], '사각형', 32 * S2, [[[0, 0], [1, 0], [1, 1], [0, 1]], [[1, 0], [2, 0], [1, 1]], [[2, 0], [2, 1], [1, 1]]]],
    sq: [['다', '바', '사'], '사각형', 32, [[[0, 0], [2, 0], [0, 2]], [[2, 0], [2, 2], [1, 1]], [[2, 2], [0, 2], [1, 1]]]],
    tri: [['다', '바', '사'], '삼각형', 32, [[[2, 0], [2, 2], [0, 2]], [[2, 0], [3, 1], [2, 2]], [[3, 1], [4, 2], [2, 2]]]],
    para: [['다', '라', '바'], '사각형', 32 * S2, [[[1, 0], [1, 1], [0, 1]], [[1, 0], [2, 0], [1, 1]], [[2, 0], [3, 0], [2, 1], [1, 1]]]] };
  FIG.add('g21_tan', (target = '') => { const u = 32, x0 = 56, y0 = 6; let b = '';
    for (const k of Object.keys(TGP)) { const pts = TGP[k].map(([x, y]) => [x0 + x * u, y0 + y * u]), cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length; b += H.poly(pts, TGC[k], 2.2) + H.txt(cx, cy + 5, k, 14); }
    const t = TGT[target]; if (!t) return H.svg(240, 140, b, 'big');
    const s = t[2], all = t[3].flat(), w = Math.max(...all.map(p => p[0])) * s, hh = Math.max(...all.map(p => p[1])) * s, X = 120 - w / 2, Y = 154;
    b += t[3].map(pc => `<polygon points="${H.P(pc.map(([x, y]) => [X + x * s, Y + y * s]))}" fill="#fff" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`).join('');
    return H.svg(240, Y + hh + 8, b, 'big'); });
  // ---- 쌓기나무. rows: 뒤→앞 줄을 '/'로 나눈 높이 숫자열(예: '2110/0100'), cls: 크기, labels: 맨 앞줄의 줄마다 맨 위 쌓기나무에 쓸 글자('-'는 없음), cap: 아래에 쓸 글자, dir: 1이면 왼쪽·오른쪽·앞 표시
  FIG.add('g21_blk', (rows, cls = '', labels = '', cap = '', dir = '') => { const R0 = String(rows).split('/').map(r => [...r].map(Number)), D = R0.length, Wn = Math.max(...R0.map(r => r.length)), mh = Math.max(1, ...R0.flat());
    const [cw, ch] = cls === 'big' ? [220, 150] : cls === 'wide' ? [150, 112] : [110, 100], pad = +dir ? 38 : 6, capH = cap ? 18 : 0, dirH = +dir ? 16 : 0;
    const s = Math.min(cls === 'big' ? 34 : cls === 'wide' ? 26 : 22, (cw - 2 * pad) / (Wn + D * 0.500), (ch - 10) / (mh + D * 0.320)), dx = s * 0.500, dy = s * 0.320;
    const tw = Wn * s + D * dx, th = mh * s + D * dy, x0 = (cw - tw) / 2, base = (ch + th) / 2; let b = '';
    for (let y = 0; y < D; y++) { const k = D - 1 - y; for (let z = 0; z < mh; z++) for (let x = 0; x < Wn; x++) { if (!((R0[y][x] || 0) > z)) continue; const X = x0 + x * s + k * dx, Y = base - (z + 1) * s - k * dy, L = y === D - 1 && z === R0[y][x] - 1 && labels[x] && labels[x] !== '-' ? labels[x] : '';
      b += H.poly([[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]], L ? '#ffe9a6' : '#f6dcae', 2) + H.poly([[X, Y], [X + dx, Y - dy], [X + s + dx, Y - dy], [X + s, Y]], '#fcf0d6', 2) + H.poly([[X + s, Y], [X + s + dx, Y - dy], [X + s + dx, Y + s - dy], [X + s, Y + s]], '#dfb777', 2) + (L ? H.txt(X + s / 2, Y + s / 2 + s * 0.220, L, s * 0.620) : ''); } }
    if (+dir) b += H.txt(x0 - 5, base - s / 2 + 4, '왼쪽', 11, '#1d5fbf', 'end') + H.txt(x0 + tw + 5, base - s / 2 + 4 - D * dy / 2, '오른쪽', 11, '#1d5fbf', 'start') + H.txt(x0 + Wn * s / 2, base + 14, '앞', 12, '#1d5fbf');
    if (cap) b += H.txt(cw / 2, ch + dirH + 13, cap, 14);
    return H.svg(cw, ch + dirH + capH, b, cls === 'big' ? 'big' : cls === 'wide' ? 'wide' : ''); });

  const blk = (h, cls = '', labels = '', cap = '', dir = '') => fg('g21_blk', Array.isArray(h[0]) ? h.map(r => r.join('')).join('/') : h.join(''), cls, labels, cap, dir);
  // 한 줄로 쌓고(h) 앞에 1개를 더 놓기도 하는 모양 (쌓기나무 n개)
  const solid = n => { const nf = n >= 4 && Math.random() < 0.500 ? 1 : 0, h = flip(pick(shapes(n - nf, 2, 4))); if (!nf) return [h]; const f = h.map(() => 0); f[R(0, h.length - 1)] = 1; return [h, f]; };
  const fromLayers = L => range(0, L[0] - 1).map(i => L.filter(v => v > i).length);
  const mixCodes = n => shuffle([...range(1, n.삼각형 || 0).map(() => `t${R(0, 4)}`), ...range(1, n.사각형 || 0).map(() => `q${R(0, 5)}`), ...range(1, n.큰원 || 0).map(() => 'c0'), ...range(1, n.작은원 || 0).map(() => `c${R(1, 2)}`), ...range(1, n.원 || 0).map(() => `c${R(0, 2)}`), ...range(1, n.길쭉 || 0).map(() => `o${R(0, 1)}`)]).join('');
  const countFig = kind => () => { const n = { 삼각형: R(2, 6), 사각형: R(2, 6), 원: R(1, 4) }; if (kind === '원') { n.원 = R(3, 8); n.삼각형 = R(1, 4); n.사각형 = R(1, 3); }
    const a = n[kind], others = ['삼각형', '사각형', '원'].filter(k => k !== kind), how = { 삼각형: '곧은 선 3개로 둘러싸인 도형을', 사각형: '곧은 선 4개로 둘러싸인 도형을', 원: '크기가 달라도 동그란 모양은 모두 원이에요. 동그란 모양을' }[kind];
    return mk(`여러 가지 도형으로 무늬를 꾸몄어요. ${J(kind, '은', '는')} 몇 개 사용했을까요?\n${fg('g21_mix', mixCodes(n))}`, `${a}개`, gae([n[others[0]], n[others[1]], ...near(a, 1, 12), a + n[others[0]]]), `${how} 모두 찾으면 ${a}개예요. (${others.map(k => `${k} ${n[k]}개`).join(', ')})`); };
  const partsFig = (n, shape) => () => { const code = pick(['svs', 'vsv', 'ssv', 'vss', 'svv', 'vvs']), ok = [...code].map(c => c === 's' ? '변' : '꼭짓점').join(', ');
    return mk(`㉠, ㉡, ㉢에 알맞은 말을 차례로 쓴 것은 어느 것일까요?\n${fg('g21_parts', n, R(0, 2), code, R(0, n - 1))}`, ok, shuffle(ALL8.filter(s => s !== ok)), `${shape}을 둘러싼 곧은 선을 변, 변과 변이 만나는 점을 꼭짓점이라고 해요. 그래서 차례로 ${Y(ok)}.`); };
  const TN = { button: '단추', coin: '동전', cd: 'CD', plate: '둥근 접시', clock: '벽시계', triruler: '삼각자', trisign: '세모 모양 표지판', onigiri: '삼각김밥', flag: '삼각 깃발', book: '동화책', paper: '색종이', sketch: '스케치북', frame: '액자' };
  const tanQ = keys => () => { const key = pick(keys), [use, shape] = TGT[key], ans = pick(TK.filter(k => !use.includes(k)));
    return mk(`칠교판의 조각 중 3조각으로 아래와 같은 ${J(shape, '을', '를')} 만들었어요. 필요한 조각이 아닌 것은 어느 것일까요?\n${fg('g21_tan', key)}`, ans, use, `모양을 이루는 조각의 모양과 크기를 칠교판과 비교해요. 필요한 조각은 ${use.join(', ')}예요. ${J(ans, '은', '는')} ${TG[ans]} 조각이라서 필요하지 않아요.`); };
  const CIRW = ['oval', 'sector', 'semi', 'para', 'rect', 'r6', 'sq', 'tri', 'r5', 'drop', 'moon', 'rhom'];
  Object.assign(T, {
    1: () => { const k = R(0, 4), s = '삼각형';
      if (k >= 2) { const w = k === 2 ? '변' : '꼭짓점'; if (k === 4) { const c = pick(['v', 's']), a = c === 'v' ? '꼭짓점' : '변';
          return mk(`□ 안에 알맞은 말은 어느 것일까요?\n${fg('g21_parts', 3, R(0, 2), c, R(0, 2), '□')}`, a, [c === 'v' ? '변' : '꼭짓점', ...sample(['대각선', '면', '모서리', '원'], 2)], c === 'v' ? '삼각형에서 변과 변이 만나는 점을 꼭짓점이라고 해요.' : '삼각형을 둘러싸고 있는 곧은 선을 변이라고 해요.'); }
        return mk(`그림과 같은 ${s}의 ${J(w, '은', '는')} 모두 몇 개일까요?\n${fg('shape', pick(['tri', 'tri2', 'rtri', 'i3a']), '#ecd6ee')}`, '3개', gae([1, 2, 4, 5, 6]), `삼각형은 변이 3개, 꼭짓점이 3개인 도형이에요. 그래서 ${J(w, '은', '는')} 3개예요.`); }
      const c = k ? 'v' : 's';
      return mk(`□ 안에 알맞은 말은 어느 것일까요?\n${fg('g21_parts', 3, R(0, 2), c, R(0, 2), '□')}`, c === 'v' ? '꼭짓점' : '변', [c === 'v' ? '변' : '꼭짓점', ...sample(['대각선', '면', '모서리', '원'], 2)], c === 'v' ? '삼각형에서 변과 변이 만나는 점을 꼭짓점이라고 해요.' : '삼각형을 둘러싸고 있는 곧은 선을 변이라고 해요.'); },
    2: partsFig(3, '삼각형'), 7: partsFig(4, '사각형'),
    3: () => { const ok = pick(['triruler', 'trisign', 'onigiri', 'flag']), w = sample(['button', 'coin', 'cd', 'plate', 'clock', 'book', 'paper', 'sketch', 'frame'], 3);
      return mk('다음 중 본을 떠서 삼각형을 그릴 수 있는 물건은 어느 것일까요?', fg('g21_thing', ok), w.map(x => fg('g21_thing', x)), `${J(TN[ok], '을', '를')} 대고 본을 떠 그리면 세모 모양인 삼각형이 돼요. (나머지: ${w.map(x => TN[x]).join(', ')})`); },
    4: countFig('삼각형'), 8: countFig('사각형'), 14: countFig('원'),
    5: () => { const n = R(5, 9);
      return mk(`해 모양을 꾸몄어요. 그림에서 삼각형은 모두 몇 개일까요?\n${fg('g21_sun', n)}`, `${n}개`, gae(near(n, 3, 12)), `가운데 원의 둘레에 놓인 뾰족한 모양이 삼각형이에요. 방향과 크기가 달라도 변이 3개이면 모두 삼각형이에요. 하나씩 표시하면서 세면 ${n}개예요.`); },
    6: () => { const c = pick(PAL.slice(0, 5)), ok = pick(['sq', 'rect', 'trap', 'trap2', 'para', 'rhom', 'i4a', 'kite']), w = sample(['tri', 'r6', 'circle', 'arrow', 'r5', 'rtri', 'oval', 'i5a', 'semi', 'tri2'], 3);
      return mk('다음 중 사각형은 어느 것일까요?', fg('shape', ok, c), w.map(x => fg('shape', x, c)), '사각형은 변이 4개, 꼭짓점이 4개인 도형이에요. 곧은 선 4개로 둘러싸인 도형을 찾아요.'); },
    9: () => { const c = pick(['#f3e3c0', '#ffe9b8']), w = sample(['oval', 'sector', 'para', 'rect', 'semi', 'drop'], 3);
      return mk('다음 중에서 원은 어느 것일까요?', fg('shape', 'circle', c), w.map(x => fg('shape', x, c)), '원은 변과 꼭짓점이 없고, 어느 쪽에서 보아도 똑같이 동그란 모양이에요. 길쭉하게 둥근 모양이나 곧은 선이 있는 모양은 원이 아니에요.'); },
    10: () => { const cs = shuffle(PAL.slice(0, 5)), w = sample(['r6', 'sq', 'oval', 'tri', 'r5', 'rhom', 'moon', 'tri2', 'rect'], 3);
      return mk('다음 중 원은 어느 것일까요?', fg('shape', 'circle', cs[0]), w.map((x, i) => fg('shape', x, cs[i + 1])), '원은 변과 꼭짓점이 없고, 어느 쪽에서 보아도 모양이 항상 같아요. 색깔과 관계없이 동그란 모양을 찾아요.'); },
    11: () => { const F = [['꼭짓점이 1개 있어요.', '원에는 꼭짓점이 없어요.'], ['곧은 선으로 둘러싸여 있어요.', '원은 굽은 선으로 둘러싸여 있어요.'], ['변이 1개 있어요.', '원에는 변이 없어요.'], ['뾰족한 부분이 있어요.', '원에는 뾰족한 부분이 없어요.'], ['보는 쪽에 따라 모양이 달라져요.', '원은 어느 쪽에서 보아도 모양이 같아요.']];
      const [bad, why] = pick(F), good = sample(['변이 없어요.', '꼭짓점이 없어요.', '동그란 모양이에요.', '굽은 선으로 둘러싸여 있어요.', '원이라고 해요.', '어느 쪽에서 보아도 똑같이 동그란 모양이에요.'], 3);
      return mk(`다음 도형에 대한 설명으로 틀린 것은 어느 것일까요?\n${fg('shape', 'circle', pick(['#ffd9a8', '#d3e8ff', '#d9f2d0']))}`, bad, good, `그림의 도형은 원이에요. ${why}`); },
    12: () => { const x = pick(['coin', 'button', 'cd', 'plate', 'clock']), c = pick(PAL.slice(0, 5)), w = sample(['oval', 'semi', 'arrow', 'rect', 'drop', 'r6', 'sq'], 3);
      return mk(`다음 ${J(TN[x], '을', '를')} 종이에 대고 본떠 그렸어요. 그린 모양은 어느 것일까요?\n${fg('g21_thing', x)}`, fg('shape', 'circle', c), w.map(k => fg('shape', k, c)), `${J(TN[x], '을', '를')} 대고 본떠 그리면 동그란 모양인 원이 돼요.`); },
    15: () => { const a = R(1, 3), b = R(1, 3), o = R(2, 4), t = R(1, 2), q = R(1, 3);
      return mk(`여러 가지 모양으로 무늬를 꾸몄어요. 그림에서 원은 모두 몇 개일까요?\n${fg('g21_mix', mixCodes({ 큰원: a, 작은원: b, 길쭉: o, 삼각형: t, 사각형: q }))}`, `${a + b}개`, gae([a + b + o, o, a, b, a + b + 1, a + b - 1, a + b + o + 1].filter(v => v > 0)), `크기가 달라도 동그란 모양은 모두 원이에요. 길쭉하게 둥근 모양 ${o}개는 원이 아니에요. 큰 원 ${a}개와 작은 원 ${b}개가 있으므로 ${a} + ${b} = ${a + b}(개)`); },
    16: tanQ(['trap', 'rect', 'sq']),
    17: () => { if (Math.random() < 0.500) return tanQ(['tri', 'rect2', 'para'])();
      const use = sample(TK, 3).sort(), kind = pick(['삼각형', '사각형']), all = kind === '삼각형' ? 5 : 2, k = use.filter(x => TG[x].endsWith(kind)).length, ans = all - k;
      return mk(`칠교판의 조각 중 ${use.join(', ')} 3조각을 사용하여 모양을 만들었어요. 사용하지 않아 남은 조각 중에서 ${kind} 조각은 몇 개일까요?\n${fg('g21_tan')}`, `${ans}개`, gae(uniq([k, all, 4 - ans, ...near(ans, 0, 5)].filter(v => v >= 0 && v <= 5))), k ? `칠교판에서 ${kind} 조각은 모두 ${all}개예요. 그중 ${k}개를 사용했으므로 남은 ${kind} 조각은 ${all} − ${k} = ${ans}(개)예요.` : `칠교판에서 ${kind} 조각은 모두 ${all}개예요. ${kind} 조각은 하나도 사용하지 않았으므로 ${all}개가 그대로 남아요.`); },
    19: () => { const NO = [['glue', '딱풀'], ['can', '음료수 캔'], ['roll', '두루마리 휴지'], ['drum', '작은북'], ['ball', '농구공'], ['marble', '구슬']], ok = pick([['dice', '주사위'], ['wood', '네모난 나무토막']]), w = sample(NO, 3);
      return mk('쌓기나무와 닮은 모양은 어느 것일까요?', fg('obj', ok[0]), w.map(x => fg('obj', x[0])), `쌓기나무와 닮은 모양은 ${Y(ok[1])}. 반듯한 상자 모양을 찾아요. ${w.map(x => x[1]).join(', ')}에는 둥근 부분이 있어요.`); },
    20: () => { const n = R(4, 6), [ok, ...w] = sample(shapes(n), 4).map(flip);
      return mk(`쌓은 모양과 똑같이 쌓은 것은 어느 것일까요?\n${blk(ok, 'wide')}`, blk(ok), w.map(h => blk(h)), `왼쪽 줄부터 차례로 세어 보면 ${fmtC(ok)}를 쌓았어요. 줄마다 쌓기나무의 수와 위치가 같아야 똑같이 쌓은 모양이에요.`); },
    21: () => { const n = R(4, 7), h = flip(pick(shapes(n).filter(s => Math.max(...s) >= 2))), [a, b, c = 0] = layers(h);
      const w = [[a - 1, b + 1, c], [a + 1, b, c], [a, b + 1, c], [a - 1, b, c], [a + 1, b - 1, c], [a, b - 1, c], [a, b, c + 1], [a + 1, b + 1, c], [a + 1, b + 1, c + 1], [a, b, c - 1], [a + 2, b, c], [a + 2, b + 1, c]].filter(L => L[0] >= 2 && L[1] >= 1 && L[1] <= L[0] && L[2] <= L[1] && L[2] >= 0);
      return mk(`그림과 똑같이 쌓으려면 층마다 쌓기나무를 몇 개씩 놓아야 할까요?\n${blk(h, 'big')}`, fmtL([a, b, c]), shuffle(w).map(fmtL), `층별로 세어 보면 ${fmtL([a, b, c])}예요. 똑같이 쌓으려면 층마다 쌓기나무의 수와 위치가 같아야 해요.`); },
    22: () => { const n = R(5, 8), nf = R(0, n >= 6 ? 2 : 1); let h = flip(pick(shapes(n - nf, 3, 4).filter(s => Math.max(...s) >= 2))); const f = h.map(() => 0); sample(range(0, h.length - 1), nf).forEach(i => { f[i] = 1; });
      const L = layers(h); L[0] += nf;
      return mk(`다음 모양은 쌓기나무 몇 개로 쌓은 것일까요?\n${blk(nf ? [h, f] : h, 'big')}`, `${n}개`, gae([L[0], ...near(n, 3, 11)]), `위에 쌓은 쌓기나무 아래에 놓인 것과 앞의 쌓기나무에 가려진 것까지 빠짐없이 세어야 해요. ${fmtL(L)} → ${addL(L)}`); },
    23: () => { const n = R(5, 8), hs = sample(shapes(n, 2, 4), 3).map(flip);
      return mk(`다음 세 모양은 각각 쌓기나무 몇 개로 만든 것일까요?\n${hs.map((h, i) => blk(h, '', '', '가나다'[i])).join(' ')}`, `${n}개`, gae(near(n, 3, 11)), `${hs.map((h, i) => `${'가나다'[i]}: ${addL(layers(h))}`).join(', ')}. 세 모양 모두 쌓기나무 ${n}개로 만들었어요.`); },
    24: () => { const n = R(4, 6), ok = flip(pick(shapes(n))), w = shuffle([n - 1, n + 1, n + 2, n - 2 >= 3 ? n - 2 : n + 3]).map(m => flip(pick(shapes(m))));
      return mk(`쌓기나무 ${n}개로 만든 모양은 어느 것일까요?`, blk(ok), w.map(h => blk(h)), `층별로 세면 ${fmtL(layers(ok))}이므로 ${addL(layers(ok))}로 만들었어요. 나머지는 쌓기나무의 수가 ${n}개가 아니에요.`); },
    25: () => { const n = R(4, 7), ok = solid(n), w = shuffle([n - 1, n + 1, n + 2, n - 2 >= 3 ? n - 2 : n + 3]).map(solid), L = layers(ok[0]); if (ok[1]) L[0]++;
      return mk(`쌓기나무 ${n}개를 모두 사용하여 쌓은 것은 어느 것일까요?`, blk(ok), w.map(h => blk(h)), `가려진 쌓기나무까지 층별로 세면 ${fmtL(L)}이므로 ${addL(L)}를 모두 사용했어요.`); },
    26: () => { const w = pick([3, 4]), p = R(0, w - 1), h = Array(w).fill(1); h[p] = 2; const P = POS[w], o = P.filter((_, i) => i !== p);
      return mk(`쌓기나무로 쌓은 모양을 설명한 글이에요.\n${blk(h, 'big', '', '', 1)}\n「쌓기나무 (가)개가 옆으로 나란히 있고, (나) 쌓기나무의 위에 쌓기나무 1개가 있습니다.」\n(가), (나)에 알맞은 말을 차례로 쓴 것은 어느 것일까요?`, `${w}, ${P[p]}`, [`${w}, ${o[0]}`, `${w + 1}, ${P[p]}`, `${w}, ${o[1]}`, `${w + 1}, ${o[0]}`], `1층에 쌓기나무 ${w}개가 옆으로 나란히 있고, ${P[p]} 쌓기나무의 위에 1개가 있어요.`); },
    27: () => { const n = pick([3, 3, 4]), DS = ['앞', '뒤', '위'], d1 = pick(DS), d2 = pick(DS), [i1, i2] = sample([0, n - 1], 2), nm = i => i === 0 ? '맨 왼쪽' : '맨 오른쪽';
      const rows = [Array(n).fill(0), Array(n).fill(1), Array(n).fill(0)]; [[i1, d1], [i2, d2]].forEach(([i, d]) => { if (d === '위') rows[1][i] = 2; else rows[d === '앞' ? 2 : 0][i] = 1; });
      const f = (a, b) => `(가) ${a}, (나) ${b}`, all = DS.flatMap(a => DS.map(b => f(a, b))), ok = f(d1, d2);
      return mk(`쌓기나무로 쌓은 모양을 설명한 글이에요.\n${blk(rows, 'big', '', '', 1)}\n「쌓기나무 ${n}개가 옆으로 나란히 있고, ${nm(i1)} 쌓기나무의 (가)에, ${nm(i2)} 쌓기나무의 (나)에 쌓기나무가 각각 1개씩 있습니다.」\n(가), (나)에 알맞은 말을 고르면 어느 것일까요?`, ok, shuffle(all.filter(s => s !== ok)), `${nm(i1)} 쌓기나무의 ${d1}에 1개, ${nm(i2)} 쌓기나무의 ${d2}에 1개가 있어요. 우리 쪽으로 나온 것이 앞, 가려져서 윗부분만 보이는 것이 뒤예요.`); },
    28: () => { let h = [2, 1, 1, 3], i = 3, j = 1;
      for (let t = 0; t < 300; t++) { const g = [R(1, 3), R(1, 3), R(1, 3), R(1, 3)], gi = R(0, 3), gj = R(0, 3); if (sum(g) < 6 || sum(g) > 9 || gi === gj || g[gi] < 2 || g[gj] > 2) continue;
        const tn = norm(moved(g, gi, gj)); if (tn === norm(g)) continue;
        if ([0, 1, 2, 3].filter(x => x !== gi).some(x => range(-1, 4).filter(y => y !== x).some(y => norm(moved(g, x, y)) === tn))) continue;
        h = g; i = gi; j = gj; break; }
      const nm = '㉠㉡㉢㉣', t = moved(h, i, j);
      return mk(`왼쪽 모양에서 쌓기나무 한 개를 옮겨 오른쪽 모양과 똑같이 만들려고 해요. 옮겨야 할 쌓기나무는 어느 것일까요?\n${blk(h, 'wide', nm, '처음 모양')} ${blk(t, 'wide', '', '바꾼 모양')}`, nm[i], [...nm].filter((_, k) => k !== i), `${nm[i]} 쌓기나무를 ${nm[j]} 쌓기나무 위로 옮기면 왼쪽부터 ${fmtC(t)}가 되어 바꾼 모양과 똑같아져요.`); },
    29: () => { let h = [1, 2, 3, 1], i = 2;
      for (let t = 0; t < 300; t++) { const g = [R(1, 3), R(1, 3), R(1, 3), R(1, 3)], gi = R(0, 3); if (sum(g) < 6 || sum(g) > 9 || (g[gi] === 1 && gi !== 0 && gi !== 3)) continue;
        const rm = x => { const a = g.slice(); a[x]--; return a; }, tn = norm(rm(gi));
        if ([0, 1, 2, 3].filter(x => x !== gi).some(x => norm(rm(x)) === tn)) continue;
        h = g; i = gi; break; }
      const nm = '㉠㉡㉢㉣', t = h.slice(); t[i]--; const tt = t.filter(v => v > 0);
      return mk(`왼쪽 모양에서 쌓기나무 한 개만 빼서 오른쪽 모양과 똑같이 만들려고 해요. 빼야 할 쌓기나무는 어느 것일까요?\n${blk(h, 'wide', nm, '처음 모양')} ${blk(tt, 'wide', '', '바꾼 모양')}`, nm[i], [...nm].filter((_, k) => k !== i), `${nm[i]} 쌓기나무를 빼면 왼쪽부터 ${fmtC(tt)}가 되어 바꾼 모양과 똑같아져요.`); },
    30: () => { let h, k, a, b, d;
      for (;;) { h = flip(pick(shapes(R(5, 8), 3, 4))); k = R(1, h.length - 1); a = sum(h.slice(0, k)); b = sum(h.slice(k)); const n = a + b;
        d = sample(range(2, 6).filter(v => v !== a && v !== b), 2); if (d.length === 2 && d[0] + d[1] !== n) break; }
      const n = a + b, pcs = shuffle([[h.slice(0, k), 1], [h.slice(k), 1], [flip(fromLayers(pick(partsOf(d[0], 1).filter(L => L[0] <= 4)))), 0], [flip(fromLayers(pick(partsOf(d[1], 1).filter(L => L[0] <= 4)))), 0]]), nm = '가나다라';
      const pairs = []; for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) pairs.push([x, y]);
      const okP = pairs.find(([x, y]) => pcs[x][1] && pcs[y][1]), f = ([x, y]) => `${nm[x]}, ${nm[y]}`;
      return mk(`${blk(h, 'wide')}\n위 모양을 두 부분으로 나누었더니 아래 네 모양 중 두 모양이 되었어요. 쌓기나무의 수를 세어, 위 모양을 만드는 데 필요한 두 모양을 고르면 어느 것일까요?\n${pcs.map((p, x) => blk(p[0], '', '', nm[x])).join(' ')}`, f(okP), shuffle(pairs.filter(p => p !== okP)).map(f), `위 모양은 쌓기나무 ${n}개로 쌓았어요. ${nm[okP[0]]}(${sum(pcs[okP[0]][0])}개)와 ${nm[okP[1]]}(${sum(pcs[okP[1]][0])}개)를 붙이면 ${sum(pcs[okP[0]][0])} + ${sum(pcs[okP[1]][0])} = ${n}(개)가 돼요.`); }
  });
  const META = { 1: ['삼각형 알아보기', 92], 2: ['삼각형 알아보기', 78], 3: ['삼각형 그리기', 93], 4: ['만들거나 자른 모양에서 삼각형 찾기', 90], 5: ['만들거나 자른 모양에서 삼각형 찾기', 91], 6: ['사각형 알아보기', 88], 7: ['사각형 알아보기', 86], 8: ['만들거나 자른 모양에서 사각형 찾기', 90], 9: ['원 알아보기', 93], 10: ['원 알아보기', 93],
    11: ['원 알아보기', 81], 12: ['원 그리기', 93], 13: ['원 그리기', 89], 14: ['원 찾기', 75], 15: ['원 찾기', 87], 16: ['칠교 조각으로 삼각형, 사각형 만들기', 74], 17: ['칠교 조각으로 삼각형, 사각형 만들기', 79], 18: ['쌓기나무로 높이 쌓기', 82], 19: ['쌓기나무로 높이 쌓기', 93], 20: ['똑같이 쌓은 모양 알아보기', 91],
    21: ['똑같이 쌓은 모양 알아보기', 92], 22: ['똑같은 모양으로 쌓을 때 필요한 쌓기나무의 수 구하기', 84], 23: ['똑같은 모양으로 쌓을 때 필요한 쌓기나무의 수 구하기', 86], 24: ['쌓기나무 ★개로 여러 가지 모양 만들기', 86], 25: ['쌓기나무 ★개로 여러 가지 모양 만들기', 85], 26: ['쌓은 모양 설명하기', 73], 27: ['쌓은 모양 설명하기', 69], 28: ['쌓기나무를 옮기거나 빼서 똑같이 쌓기', 82], 29: ['쌓기나무를 옮기거나 빼서 똑같이 쌓기', 80], 30: ['여러 가지 도형의 활용', 71] };
  return C.unit({ unit: '여러 가지 도형', key: '2-1-1', max: 20, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_1_2;
