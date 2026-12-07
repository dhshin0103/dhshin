// 스쿨 go 문제 생성기 — 초5 1학기 6단원 「다각형의 둘레와 넓이」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-1] 06. 다각형의 둘레와 넓이」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 거의 모두 도형 그림 문제예요. 아래쪽 「그림으로 내는 유형」이 그림(g516_…)으로 내고, 위쪽 T의 글 유형 가운데 7·14·21번만 그대로 써요.
// 「cm」「m」「cm²」「m²」는 읽으면 받침이 없고, 점 이름 ㄱ(기역)~ㅈ(지읒)은 받침이 있어요. 그래서 조사를 직접 붙였어요.
// 14번만 원본대로 소수(0.95 m²)가 나와요. 소수는 정수로 계산한 다음 글자로 만들어요.
const GEN_5_1_6 = (C => {
  const { R, pick, shuffle, sample, J, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const cm = v => `${v} cm`, sq = v => `${v} cm²`, d = v => `${v}°`;
  const QUAD = [['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'], ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'], ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ']];
  const NGON = { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형', 7: '정칠각형', 8: '정팔각형', 9: '정구각형', 10: '정십각형' };
  const pos = arr => arr.filter(v => v > 0);
  // 두 수를 뽑아요. ok(a, b)가 참이 될 때까지 (최대 200번)
  const two = (la, ha, lb, hb, ok) => { let a, b; for (let t = 0; t < 200; t++) { a = R(la, ha); b = R(lb, hb); if (ok(a, b)) break; } return [a, b]; };
  // 정수 n을 10을 p번 곱한 수로 나눈 값을 글자로: dec(95, 2) → 0.95, dec(100, 2) → 1
  const dec = (n, p) => { if (!p) return String(n); const s = String(n).padStart(p + 1, '0'), f = s.slice(-p).replace(/0+$/, ''); return s.slice(0, -p) + (f ? '.' + f : ''); };

  // 8·9: 넓이를 두 가지 단위로 재기. k = 큰 단위에 들어가는 작은 단위의 수
  const unitCmp = (k, e) => () => { const big = `[${e.repeat(k)}]`;
    const dims = []; range(2, 6).forEach(w => range(1, 4).forEach(h => { if (w * h % k === 0 && w * h >= 2 * k) dims.push([w, h]); }));
    let A, B; for (let t = 0; t < 200; t++) { [A, B] = sample(dims, 2); if (A[0] * A[1] !== B[0] * B[1]) break; }
    const a1 = A[0] * A[1], a2 = B[0] * B[1], o = (x, y, z, s) => `㉠ ${x}, ㉡ ${y}, ㉢ ${z}, ㉣ ${s}`;
    return mk(`도형 가와 나의 넓이를 두 가지 단위로 비교하려고 해요.\n· 작은 단위 ${e}: 정사각형 1개\n· 큰 단위 ${big}: ${e} ${k}개를 이어 붙인 직사각형\n· 가: ${e}를 한 줄에 ${A[0]}개씩 ${A[1]}줄 놓은 모양\n· 나: ${e}를 한 줄에 ${B[0]}개씩 ${B[1]}줄 놓은 모양\n「${e}의 수 → 가: ${a1}개, 나: ㉠개\n${big}의 수 → 가: ㉡개, 나: ㉢개\n두 가지 단위로 비교해 보면 단위의 크기에 따라 측정한 값이 ㉣.」\n㉠~㉣에 알맞은 것을 바르게 짝 지은 것은 어느 것일까요?`,
      o(a2, a1 / k, a2 / k, '달라요'), [o(a2, a1 / k, a2 / k, '같아요'), ...shuffle([o(a2, a1, a2, '달라요'), o(a2, a1, a2 / k, '같아요'), o(a2 / k, a1 / k, a2 / k, '같아요'), o(a2, a1 / k, a2, '달라요'), o(a1, a1 / k, a2 / k, '달라요')])],
      `나의 넓이는 ${e} ${a2}개, 가의 넓이는 ${big} ${a1 / k}개, 나의 넓이는 ${big} ${a2 / k}개의 넓이와 같아요. 같은 도형도 단위의 크기에 따라 측정한 값이 달라요.`); };

  const T = {
    1: () => { const n = R(3, 6), a = pick(range(3, 12).filter(v => v !== n)), sum = k => Array(k).fill(a).join(' + '), mul = Math.random() < 0.5;
      return mk(`한 변의 길이가 ${cm(a)}인 ${NGON[n]}의 둘레를 구하는 식으로 옳은 것은 어느 것일까요?`, mul ? `${a} × ${n}` : sum(n),
        shuffle([`${a} + ${n}`, `${a} × ${a}`, `${a} × ${n - 1}`, `${a} × ${n + 1}`, sum(n - 1), sum(n + 1)]),
        `${NGON[n]}은 ${n}개의 변의 길이가 모두 같아요. (정다각형의 둘레) = (한 변의 길이) × (변의 수)이므로 ${sum(n)} = ${a} × ${n} = ${a * n} (cm)예요.`); },
    2: () => { const n = R(5, 10), a = R(3, 15), ans = a * n;
      return mk(`한 변의 길이가 ${cm(a)}인 ${NGON[n]}의 둘레는 몇 cm일까요?`, cm(ans), shuffle([a * (n - 1), a * (n + 1), a * (n - 2), a * (n + 2), a + n, ans + n]).map(cm),
        `${NGON[n]}은 길이가 같은 변이 ${n}개예요. (${NGON[n]}의 둘레) = ${a} × ${n} = ${ans} (cm)예요.`); },
    3: () => { const place = pick(['꽃밭', '놀이터', '수영장', '주차장', '운동장', '텃밭']), w = R(11, 30), h = R(5, w - 1), ans = (w + h) * 2;
      return mk(`가로가 ${w} m, 세로가 ${h} m인 직사각형 모양의 ${J(place, '이', '가')} 있어요. 이 ${place}의 둘레는 몇 m일까요?`, `${ans} m`,
        shuffle(pos([w + h, w * 2 + h, w + h * 2, ans - 10, ans + 10, ans + 20])).map(v => `${v} m`), `(직사각형의 둘레) = (${w} + ${h}) × 2 = ${ans} (m)예요.`); },
    4: () => { const [a, b] = two(3, 12, 3, 12, (x, y) => x !== y && x * y !== (x + y) * 2);
      const ok = pick([`(${a} + ${b}) × 2`, `${a} × 2 + ${b} × 2`, `${a} + ${b} + ${a} + ${b}`]);
      return mk(`이웃한 두 변의 길이가 ${cm(a)}, ${cm(b)}인 평행사변형의 둘레를 구하는 식으로 옳은 것은 어느 것일까요?`, ok,
        shuffle([`${a} × ${b} × ${a} × ${b}`, `${a} × 4 + ${b} × 4`, `${a} + ${b} × 2`, `${a} × ${b}`, `(${a} + ${b}) × 4`, `${a} + ${b}`]),
        `평행사변형은 마주 보는 두 변의 길이가 같아요. (평행사변형의 둘레) = ${a} × 2 + ${b} × 2 = (${a} + ${b}) × 2 = ${(a + b) * 2} (cm)예요.`); },
    5: () => { const v = pick(QUAD), [a, b] = sample(range(6, 20), 2), ans = (a + b) * 2;
      return mk(`평행사변형 ${v.join('')}에서 변 ${v[0]}${v[1]}의 길이는 ${cm(a)}, 변 ${v[1]}${v[2]}의 길이는 ${cm(b)}예요. 이 평행사변형의 둘레는 몇 cm일까요?`, cm(ans),
        shuffle([a + b, a * 2 + b, a + b * 2, ans - 4, ans + 4, ans + 8]).map(cm), `평행사변형은 마주 보는 두 변의 길이가 같아요. (평행사변형의 둘레) = (${a} + ${b}) × 2 = ${ans} (cm)예요.`); },
    6: () => { const v = pick(QUAD), a = R(5, 15), ans = a * 4;
      return mk(`마름모 ${v.join('')}에서 변 ${v[0]}${v[1]}의 길이는 ${cm(a)}예요. 이 마름모의 둘레는 몇 cm일까요?`, cm(ans), shuffle([a * 2, a * 3, a * 5, ans - 6, ans + 6, a + 4]).map(cm),
        `마름모는 네 변의 길이가 모두 같아요. (마름모의 둘레) = ${a} × 4 = ${ans} (cm)예요.`); },
    7: () => { const a = R(11, 29), ans = a * 4;
      return mk(`한 변의 길이가 ${cm(a)}인 마름모의 둘레는 몇 cm일까요?`, cm(ans), shuffle([ans - 4, ans - 2, ans + 2, ans + 4, ans + 5, a * 3, a * 2]).map(cm),
        `마름모는 네 변의 길이가 모두 같아요. (마름모의 둘레) = ${a} × 4 = ${ans} (cm)예요.`); },
    8: unitCmp(2, '🟪'),
    9: unitCmp(3, '🟩'),
    10: () => { const [w, h] = sample(range(2, 7), 2), ans = w * h, x = R(1, 9 - w);
      return mk(`한 칸의 넓이가 1 cm²인 모눈종이에 가로 ${w}칸, 세로 ${h}칸인 직사각형을 그렸어요. 이 직사각형의 넓이는 몇 cm²일까요?`, sq(ans),
        shuffle(pos([w + h, (w + h) * 2, ans - 1, ans + 1, ans + 2, w, h])).map(sq), `1 cm²가 한 줄에 ${w}개씩 ${h}줄 있으므로 직사각형의 넓이는 ${w} × ${h} = ${ans} (cm²)예요.`); },
    11: () => { const [u, o] = sample(['cm', 'm', 'km'], 2), read = { cm: '제곱센티미터', m: '제곱미터', km: '제곱킬로미터' }[u];
      return mk(`한 변의 길이가 1 ${u}인 정사각형의 넓이를 바르게 나타낸 것은 어느 것일까요?`, `1 ${u}²`, shuffle([`1 ${u}`, `2 ${u}²`, `4 ${u}²`, `1 ${o}²`, `4 ${u}`, `2 ${u}`]),
        `한 변의 길이가 1 ${u}인 정사각형의 넓이를 1 ${u}²라 쓰고, 1 ${read}라고 읽어요.`); },
    12: () => { const a = pick(range(3, 12).filter(v => v !== 4));
      return mk(`한 변의 길이가 ${cm(a)}인 정사각형의 넓이를 구하려고 해요. 넓이를 구하는 식으로 옳은 것은 어느 것일까요?`, `${a} × ${a} = ${a * a}`,
        shuffle([`${a} + 4 = ${a + 4}`, `${a} + ${a} = ${a * 2}`, `${a} × 4 = ${a * 4}`, `${a} + ${a} + ${a} + ${a} = ${a * 4}`, `${a} × 2 = ${a * 2}`]),
        `(정사각형의 넓이) = (한 변의 길이) × (한 변의 길이) = ${a} × ${a} = ${a * a} (cm²)예요.`); },
    13: () => { const nm = pick(NAMES), [where, obj] = pick([['교실', '게시판'], ['교실', '칠판'], ['학교', '현수막'], ['학교', '벽화'], ['동네', '안내판']]), a = R(2, 9), b = pick(range(1, 5).filter(v => v !== a)), n = a * b;
      return mk(`${nm}네 ${where}의 ${J(obj, '은', '는')} 가로가 ${a * 100} cm이고, 세로가 ${b} m인 직사각형 모양이에요. 이 ${obj}의 넓이는 몇 cm²일까요?`, sq(n * 10000),
        shuffle([n, n * 10, n * 100, n * 1000]).map(sq), `${b} m = ${b * 100} cm이므로 ${obj}의 넓이는 ${a * 100} × ${b * 100} = ${n * 10000} (cm²)예요.`); },
    14: () => { const a = R(3, 19) * 5, b = R(1, 4), v = a * b, m2 = s => `${s} m²`;
      return mk(`가로가 ${cm(a)}, 세로가 ${b} m인 직사각형의 넓이는 몇 m²일까요?`, m2(dec(v, 2)), shuffle([dec(v * 100, 0), dec(v * 10, 0), dec(v, 0), dec(v, 1), dec(v, 3)]).map(m2),
        `${b} m = ${b * 100} cm이므로 넓이는 ${a} × ${b * 100} = ${v * 100} (cm²)예요. 10000 cm² = 1 m²이므로 ${v * 100} cm² = ${dec(v, 2)} m²예요.`); },
    15: () => { const v = pick(QUAD), P = shuffle([shuffle([`${v[1]}${v[2]}`, `${v[0]}${v[3]}`]), shuffle([`${v[0]}${v[1]}`, `${v[3]}${v[2]}`])]), [base, opp] = P[0], [o1, o2] = P[1];
      const x = pick([R(10, 16) * 5, 180 - R(10, 16) * 5]), z = R(4, 9) * 5, dg = pick([`${v[0]}${v[2]}`, `${v[1]}${v[3]}`]);
      return mk(`직각인 각이 없는 평행사변형 ${v.join('')}에서 변 ${base}을 밑변으로 할 때, 높이가 될 수 있는 것은 어느 것일까요?`,
        pick([`변 ${base}과 변 ${opp} 사이에 수직으로 그은 선분`, `변 ${opp} 위의 한 점에서 변 ${base}에 수직으로 그은 선분`]),
        shuffle([`변 ${base}과 ${d(x)}로 만나는 변 ${o1}`, `변 ${base}과 ${d(z)}로 만나는 대각선 ${dg}`, `변 ${base}과 평행한 변 ${opp}`, `변 ${o1}과 변 ${o2} 사이에 수직으로 그은 선분`]),
        `평행사변형에서 평행한 두 변을 밑변이라 하고, 두 밑변 사이의 거리를 높이라고 해요. 변 ${base}이 밑변이면 변 ${base}과 변 ${opp} 사이에 수직으로 그은 선분이 높이예요.`); },
    16: () => { const v = pick(QUAD), s = { a: `${v[1]}${v[2]}`, b: `${v[0]}${v[3]}`, c: `${v[0]}${v[1]}`, e: `${v[3]}${v[2]}` }, OPP = { a: 'b', b: 'a', c: 'e', e: 'c' }, ADJ = { a: ['c', 'e'], b: ['c', 'e'], c: ['a', 'b'], e: ['a', 'b'] };
      const hgt = (p, q) => `변 ${s[p]}과 변 ${s[q]} 사이에 수직으로 그은 선분`, lab = (k, h) => `밑변: 변 ${s[k]} / 높이: ${h}`, good = k => lab(k, hgt(k, OPP[k]));
      const k = pick(['a', 'b', 'c', 'e']), [j1, j2] = shuffle(ADJ[k]), bad = Math.random() < 0.6 ? lab(k, hgt(j1, j2)) : lab(k, `변 ${s[j1]}`);
      return mk(`직각인 각이 없는 평행사변형 ${v.join('')}에서 밑변과 높이를 바르게 짝 짓지 않은 것은 어느 것일까요?`, bad, sample(['a', 'b', 'c', 'e'], 4).map(good),
        `높이는 두 밑변 사이의 거리예요. 변 ${s[k]}이 밑변이면 높이는 변 ${s[k]}과 변 ${s[OPP[k]]} 사이에 수직으로 그은 선분이어야 해요.`); },
    17: () => { const [b, h] = sample(range(3, 9), 2), ans = b * h;
      return mk(`밑변의 길이가 ${cm(b)}, 높이가 ${cm(h)}인 평행사변형을 잘라 옮겨 붙여서 가로가 ${cm(b)}, 세로가 ${cm(h)}인 직사각형을 만들었어요.\n「(평행사변형의 넓이) = □ × □ = ㉮ (cm²)」\n㉮에 알맞은 수는 얼마일까요?`, ans,
        shuffle([b + h, (b + h) * 2, ans + b, ans - h, ans + h, h, b]), `평행사변형의 넓이는 직사각형의 넓이를 이용하여 구할 수 있어요. (평행사변형의 넓이) = (밑변) × (높이) = ${b} × ${h} = ${ans} (cm²)예요.`); },
    18: () => { const b = R(3, 8), h = pick(range(2, 6).filter(v => v !== b)), s = R(1, 3), dir = pick(['왼쪽', '오른쪽']), ans = b * h;
      return mk(`한 칸의 넓이가 1 cm²인 모눈종이에 평행사변형을 그렸어요. 아랫변과 윗변의 길이는 각각 ${b}칸이고, 윗변은 아랫변보다 ${dir}으로 ${s}칸 밀려 있으며, 높이는 ${h}칸이에요. 이 평행사변형의 넓이는 몇 cm²일까요?`, sq(ans),
        shuffle(pos([(b + s) * h, b + h, (b + h) * 2, ans - 1, ans + 1, ans - h, ans + b])).map(sq),
        `한쪽 끝의 삼각형을 잘라 반대쪽으로 옮기면 가로 ${b}칸, 세로 ${h}칸인 직사각형이 돼요. 1 cm²인 모눈이 ${b} × ${h} = ${ans}(칸)이므로 넓이는 ${sq(ans)}예요.`); },
    19: () => { const [A, B, Cc, D, E] = pick([['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'], ['ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'], ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ']]), base = `${B}${Cc}`;
      const yi = R(9, 15), xi = R(Math.max(9, 20 - yi), 16), zi = pick(range(yi + 1, 17).filter(v => v !== xi)), opt = (nm, g) => `${nm}: 변 ${base}과 만나서 이루는 각이 ${d(g)}`;
      return mk(`삼각형 ${A}${B}${Cc}에서 변 ${base}을 밑변으로 할 때, 높이는 어느 것일까요? (점 ${D}과 점 ${E}은 변 ${base} 위에 있어요.)`, opt(`선분 ${A}${D}`, 90),
        [opt(`변 ${A}${B}`, xi * 5), opt(`변 ${A}${Cc}`, yi * 5), opt(`선분 ${A}${E}`, zi * 5)], `삼각형에서 꼭짓점에서 밑변에 수직으로 그은 선분을 높이라고 해요. 변 ${base}과 직각으로 만나는 선분 ${A}${D}이 높이예요.`); },
    20: () => { const V = pick([['ㄱ', 'ㄴ', 'ㄷ'], ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅅ', 'ㅇ', 'ㅈ'], ['ㄴ', 'ㄷ', 'ㄹ']]), side = i => V.filter((_, k) => k !== i).join(''), perp = i => `점 ${V[i]}에서 변 ${side(i)}에 수직으로 그은 선분`;
      const lab = (i, h) => `밑변: 변 ${side(i)} / 높이: ${h}`, i = R(0, 2), j = pick([0, 1, 2].filter(k => k !== i)), bad = Math.random() < 0.6 ? lab(i, perp(j)) : lab(i, `변 ${side(j)}`);
      return mk(`세 각이 모두 예각인 삼각형 ${V.join('')}에서 밑변과 높이를 바르게 나타내지 않은 것은 어느 것일까요?`, bad, [0, 1, 2].map(k => lab(k, perp(k))),
        `밑변과 마주 보는 꼭짓점에서 밑변에 수직으로 그은 선분을 높이라고 해요. 변 ${side(i)}이 밑변이면 높이는 ${perp(i)}이에요.`); },
    21: () => { const k = R(1, 3), E = '(삼각형의 넓이) = (평행사변형의 넓이) ÷ 2 = (밑변) × (높이) ÷ 2예요.', W = ['마름모', '원', '사각형', '오각형', '사다리꼴', '육각형', '직사각형'];
      if (k === 1) return mk('□에 알맞은 말은 어느 것일까요?\n「(□의 넓이) = (평행사변형의 넓이) ÷ 2 = (밑변) × (높이) ÷ 2」', '삼각형', sample(W, 3), E);
      if (k === 2) return mk('□에 공통으로 알맞은 말은 어느 것일까요?\n「모양과 크기가 같은 □ 2개를 붙이면 평행사변형이 돼요. 그래서 (□의 넓이) = (밑변) × (높이) ÷ 2예요.」', '삼각형', sample(['원', '오각형', '육각형', '칠각형', '팔각형'], 3), `모양과 크기가 같은 삼각형 2개를 붙이면 평행사변형이 돼요. ${E}`);
      return mk('□에 알맞은 말은 어느 것일까요?\n「(삼각형의 넓이) = (□의 넓이) ÷ 2 = (밑변) × (높이) ÷ 2」', '평행사변형', sample(['사다리꼴', '원', '오각형', '육각형', '정삼각형'], 3), `모양과 크기가 같은 삼각형 2개를 붙이면 평행사변형이 돼요. ${E}`); },
    22: () => { const [b, h] = two(4, 14, 3, 10, (x, y) => x !== y && x * y % 2 === 0), ans = b * h / 2;
      return mk(`밑변의 길이가 ${cm(b)}, 높이가 ${cm(h)}인 삼각형의 넓이를 구하려고 해요.\n「(삼각형의 넓이) = □ × □ ÷ □ = ㉮ (cm²)」\n㉮에 알맞은 수는 얼마일까요?`, ans,
        shuffle([b * h, b * 2, h * 2, b + h, (b + h) * 2, ans + 2]), `(삼각형의 넓이) = (밑변) × (높이) ÷ 2 = ${b} × ${h} ÷ 2 = ${ans} (cm²)예요.`); },
    23: () => { const [p, q] = two(4, 20, 4, 20, (x, y) => x !== y && x * y % 2 === 0), A = p * q / 2, o = (k, v) => `${k}, ${v}`;
      return mk(`마름모 ㄱㄴㄷㄹ의 두 대각선의 길이는 ${cm(p)}, ${cm(q)}예요. 이 마름모를 꼭 맞게 둘러싸는 가로 ${cm(p)}, 세로 ${cm(q)}인 직사각형 ㅁㅂㅅㅇ의 넓이를 이용하여 마름모의 넓이를 구하려고 해요.\n「${p} × ${q} ÷ ㉠ = ㉡ (cm²)」\n㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, o(2, A),
        shuffle([o(2, A + 4), o(2, A - 4), o(2, p * q), o(3, A), o(3, A - 4), o(4, A)]), `직사각형 ㅁㅂㅅㅇ의 넓이는 마름모 ㄱㄴㄷㄹ의 넓이의 2배예요. (마름모의 넓이) = ${p} × ${q} ÷ 2 = ${A} (cm²)예요.`); },
    24: () => { const [w, h] = two(8, 20, 4, 12, (x, y) => x !== y && x * y % 2 === 0), A = w * h / 2;
      return mk(`가로가 ${cm(w)}, 세로가 ${cm(h)}인 직사각형의 네 변의 한가운데를 이어 마름모를 그렸어요. 이 마름모의 넓이는 몇 cm²일까요?`, sq(A),
        shuffle([w * h, w + h, (w + h) * 2, A - 1, A + 1, A - 2, A + 2]).map(sq), `마름모의 두 대각선의 길이는 직사각형의 가로, 세로와 같아요. (마름모의 넓이) = ${w} × ${h} ÷ 2 = ${A} (cm²)예요.`); },
    25: () => { const [p, q] = two(10, 40, 10, 40, (x, y) => x !== y && x * y % 2 === 0), A = p * q / 2;
      return mk(`넓이가 ${sq(A)}인 마름모가 있어요. 한 대각선의 길이가 ${cm(p)}일 때, 다른 대각선의 길이는 몇 cm일까요?`, cm(q),
        [...(q % 2 ? [] : [q / 2]), ...shuffle([q - 1, q + 1, q - 2, q + 2, q + 3, q - 3])].map(cm),
        `(마름모의 넓이) = (한 대각선) × (다른 대각선) ÷ 2이므로 (다른 대각선) = ${A} × 2 ÷ ${p} = ${q} (cm)예요.`); },
    26: () => { const [w, h] = two(4, 12, 4, 16, (x, y) => x !== y && x * y % 2 === 0), A = w * h / 2;
      return mk(`직사각형의 네 변의 한가운데를 이어 마름모를 그렸어요. 직사각형의 가로는 ${cm(w)}이고, 마름모의 넓이는 ${sq(A)}예요. 직사각형의 세로는 몇 cm일까요?`, cm(h),
        [...(h % 2 ? [] : [h / 2]), ...shuffle(pos([h - 2, h + 2, h + 4, h * 2, h - 1, h + 1]))].map(cm),
        `마름모의 두 대각선의 길이는 직사각형의 가로, 세로와 같아요. ${w} × □ ÷ 2 = ${A}이므로 □ = ${A} × 2 ÷ ${w} = ${h} (cm)예요.`); },
    27: () => { const v = pick(QUAD), p1 = `${v[0]}${v[1]}`, p2 = `${v[3]}${v[2]}`, hs = `${v[1]}${v[2]}`, [given, other] = shuffle(['아랫변', '윗변']), sw = Math.random() < 0.5;
      const o = (hN, pN) => sw ? `㉠ ${pN}, ㉡ ${hN}` : `㉠ ${hN}, ㉡ ${pN}`, [s1, s2] = sw ? [p2, hs] : [hs, p2];
      return mk(`사다리꼴 ${v.join('')}에서 변 ${p1}과 변 ${p2}은 서로 평행하고, 변 ${hs}은 이 두 변과 수직으로 만나요. 변 ${p1}을 ${given}이라고 할 때, ㉠ 변 ${s1}과 ㉡ 변 ${s2}을 각각 무엇이라고 할까요?`, o('높이', other),
        shuffle([o('높이', given), o('가로', other), o(other, '높이'), o(given, '높이'), o('대각선', other), o('높이', '대각선')]),
        `사다리꼴에서 평행한 두 변을 밑변이라 하고, 한 밑변을 윗변, 다른 밑변을 아랫변이라고 해요. 두 밑변 사이의 거리가 높이예요. 그래서 변 ${hs}은 높이, 변 ${p2}은 ${other}이에요.`); },
    28: () => { const v = pick(QUAD), top = `${v[0]}${v[3]}`, bot = `${v[1]}${v[2]}`, f = pick([v[0], v[3]]), x = R(9, 16) * 5, y = R(9, 16) * 5, z = R(3, 7) * 5;
      return mk(`사다리꼴 ${v.join('')}에서 변 ${top}과 변 ${bot}이 서로 평행해요. 이 사다리꼴의 높이를 나타내는 선분은 어느 것일까요?`, `선분 ${f}ㅈ: 점 ${f}에서 변 ${bot}에 수직으로 그은 선분`,
        shuffle([`변 ${v[0]}${v[1]}: 변 ${bot}과 ${d(x)}로 만나는 변`, `변 ${v[3]}${v[2]}: 변 ${bot}과 ${d(y)}로 만나는 변`, `변 ${top}: 변 ${bot}과 평행한 변`, `대각선 ${v[0]}${v[2]}: 변 ${bot}과 ${d(z)}로 만나는 선분`]),
        `사다리꼴에서 평행한 두 변을 밑변이라 하고, 두 밑변 사이의 거리를 높이라고 해요. 밑변에 수직인 선분 ${f}ㅈ이 높이를 나타내요.`); },
    29: () => { let a, b, h; for (let t = 0; t < 200; t++) { a = R(2, 9); b = a + R(1, 6); h = R(2, 10); if ((a + b) * h % 2 === 0) break; } const ans = (a + b) * h / 2;
      return mk(`윗변의 길이가 ${cm(a)}, 아랫변의 길이가 ${cm(b)}, 높이가 ${cm(h)}인 사다리꼴의 넓이는 몇 cm²일까요?`, sq(ans),
        shuffle([a * h, b * h, a * b, (a + b) * h, a + b + h, ans + h]).map(sq), `(사다리꼴의 넓이) = {(윗변) + (아랫변)} × (높이) ÷ 2 = (${a} + ${b}) × ${h} ÷ 2 = ${ans} (cm²)예요.`); },
    30: () => { const a = R(3, 9), b = a + R(2, 8), h = R(3, 10), ans = (a + b) * h;
      return mk(`윗변의 길이가 ${cm(a)}, 아랫변의 길이가 ${cm(b)}, 높이가 ${cm(h)}인 사다리꼴이 있어요. 모양과 크기가 같은 이 사다리꼴 2개 중에서 하나를 돌려 붙여 평행사변형을 만들었어요. 이 평행사변형의 넓이는 몇 cm²일까요?`, sq(ans),
        [...(ans % 2 ? [] : [ans / 2]), ...shuffle([b * h, a * h * 2, ans - 2, ans + 2, ans - 1, ans + 1])].map(sq),
        `평행사변형의 밑변은 ${a} + ${b} = ${a + b} (cm)이고, 높이는 ${cm(h)}예요. (평행사변형의 넓이) = ${a + b} × ${h} = ${ans} (cm²)예요.`); }
  };
  // ===== 그림으로 내는 유형 (원본이 그림 문제인 것). 그림은 문제에 쓴 길이 그대로의 비율로 그려요 =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, f1, OL } = FIG.h;
  const RED = '#e5484d', DRED = '#c0262b', BLUE = '#1d5fbf', GRAY = '#8a94a6', rad = v => v * Math.PI / 180, CIRC = ['㉠', '㉡', '㉢', '㉣'];
  const FILL = ['#fff', '#d6ecfb', '#ffe6c7', '#e6dcf5', '#dcf0d2', '#fff3c4'];
  const sg = (a, b, sw = 2.4, col = OL, dash = '') => `<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const un = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k], at = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], mid = (a, b) => at(a, b, 0.5);
  const ctr = ps => [ps.reduce((s, q) => s + q[0], 0) / ps.length, ps.reduce((s, q) => s + q[1], 0) / ps.length];
  // 글자 (흰 테두리를 둘러서 선 위에 놓여도 읽혀요). p는 글자의 가운데
  const lab = (p, s, size = 13, fill = OL) => `<text x="${f1(p[0])}" y="${f1(p[1] + size * 0.36)}" text-anchor="middle" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  const tw = (s, size) => [...String(s)].reduce((w, ch) => w + (ch.charCodeAt(0) > 0x2000 ? 1 : 0.56), 0) * size;   // 글자 너비 어림
  const put = (p, n, s, size = 13, col = BLUE, gap = 5) => lab(add(p, n, gap + Math.abs(n[0]) * tw(s, size) / 2 + Math.abs(n[1]) * size * 0.55), s, size, col);   // p에서 n 방향으로 글자가 닿지 않게 띄워 써요
  // 선분 AB 옆(도형의 가운데 c 반대쪽)에 쓰는 글자
  const sl = (A, B, c, s, size = 13, col = BLUE, t = 0.5, gap = 5) => { const m = at(A, B, t), u = un(A, B); let n = [-u[1], u[0]]; if ((m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] < 0) n = [-n[0], -n[1]]; return put(m, n, s, size, col, gap); };
  const rmark = (r, a, b, m = 8, col = RED) => { const u = un(r, a), w = un(r, b); return `<path d="M${f1(r[0] + u[0] * m)} ${f1(r[1] + u[1] * m)} L${f1(r[0] + (u[0] + w[0]) * m)} ${f1(r[1] + (u[1] + w[1]) * m)} L${f1(r[0] + w[0] * m)} ${f1(r[1] + w[1] * m)}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round"/>`; };
  const tag = (p, s) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="9.500" fill="#fff"/>${lab(p, s, 15, DRED)}`;   // 선 위에 놓는 기호
  const arrow = (x, y) => `<path d="M${x - 11} ${y} H${x + 8} M${x + 2} ${y - 7} L${x + 10} ${y} L${x + 2} ${y + 7}" fill="none" stroke="#e5487d" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 실제 길이로 적은 점들을 상자(bx, by, bw, bh) 가운데에 같은 비율로 맞춰 넣어요 (y는 위쪽이 +)
  const fit = (P, bx, by, bw, bh) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), X0 = Math.min(...xs), X1 = Math.max(...xs), Y0 = Math.min(...ys), Y1 = Math.max(...ys), s = Math.min(bw / (X1 - X0 || 1), bh / (Y1 - Y0 || 1));
    const M = ([x, y]) => [bx + bw / 2 + (x - (X0 + X1) / 2) * s, by + bh / 2 - (y - (Y0 + Y1) / 2) * s]; M.s = s; return M; };
  const foot = (P, A, B) => { const u = un(A, B), k = (P[0] - A[0]) * u[0] + (P[1] - A[1]) * u[1]; return add(A, u, k); };

  // 정다각형과 한 변의 길이
  FIG.add('g516_reg', (n, l) => { const P = FIG.h.reg(+n, 120, +n === 3 ? 98 : 86, +n === 3 ? 72 : 62), k = Math.floor(+n / 4); return svg(240, 172, poly(P, FILL[5]) + sl(P[k], P[k + 1], [120, 86], l), 'big'); });
  // 직사각형. lt: 위쪽 변의 글자, lr: 오른쪽 변의 글자
  FIG.add('g516_rect', (w, h, lt = '', lr = '', fill = '0') => { const M = fit([[0, 0], [+w, +h]], 48, 30, 144, 110), P = [[0, +h], [+w, +h], [+w, 0], [0, 0]].map(M), c = ctr(P);
    return svg(240, 170, poly(P, FILL[+fill]) + (lt ? sl(P[0], P[1], c, lt) : '') + (lr ? sl(P[1], P[2], c, lr) : ''), 'big'); });
  // 평행사변형 (이웃한 두 변 a: 비스듬한 변, b: 가로로 놓인 변). top 1: b를 위쪽 변에 써요
  FIG.add('g516_para', (a, b, la, lb, top, flip) => { a = +a; b = +b; const v = [a * Math.cos(rad(58)), a * Math.sin(rad(58))], fx = p => +flip ? [-p[0], p[1]] : p, R0 = [[0, 0], [b, 0], [b + v[0], v[1]], v].map(fx), M = fit(R0, 44, 28, 152, 114), P = R0.map(M), c = ctr(P);
    return svg(240, 170, poly(P, FILL[4]) + sl(P[0], P[3], c, la) + (+top ? sl(P[3], P[2], c, lb) : sl(P[0], P[1], c, lb)), 'big'); });
  // 마름모 (가로 대각선 p, 세로 대각선 q). mode s: 한 변에 l1, d: 대각선에 l1(가로)·l2(세로), r: 둘러싼 직사각형의 가로 l1·세로 l2
  const rhomB = (p, q, mode, l1, l2, bx, by, bw, bh, fill = 1) => { const M = fit([[-p / 2, -q / 2], [p / 2, q / 2]], bx, by, bw, bh), L = M([-p / 2, 0]), Rt = M([p / 2, 0]), T = M([0, q / 2]), B = M([0, -q / 2]), O = M([0, 0]); let b = '';
    if (mode === 'r') { const C = [[-p / 2, q / 2], [p / 2, q / 2], [p / 2, -q / 2], [-p / 2, -q / 2]].map(M); b += poly(C, '#fff', 1.8, 'stroke-dasharray="6 4"') + poly([T, Rt, B, L], FILL[fill]) + (l1 ? sl(C[0], C[1], O, l1) : '') + (l2 ? sl(C[1], C[2], O, l2) : ''); }
    else { b += poly([T, Rt, B, L], FILL[fill]);
      if (mode === 'd') b += sg(L, Rt, 1.8, DRED, '5 4') + sg(T, B, 1.8, DRED, '5 4') + rmark(O, Rt, T, 6) + put(mid(L, O), [0, -1], l1, 12, DRED, 3) + put(mid(B, O), [1, 0], l2, 12, DRED, 4);
      else b += sl(T, Rt, O, l1); }
    return b; };
  FIG.add('g516_rhom', (p, q, mode, l1 = '', l2 = '', fill = '1') => svg(240, 170, rhomB(+p, +q, mode, l1, l2, 46, 28, 148, 114, +fill), 'big'));
  // 마름모(대각선 p, q) → 마름모를 둘러싼 직사각형
  FIG.add('g516_rh2', (p, q) => svg(300, 160, rhomB(+p, +q, 'd', `${p} cm`, `${q} cm`, 10, 30, 100, 104, 2) + arrow(140, 82) + rhomB(+p, +q, 'r', `${p} cm`, `${q} cm`, 164, 30, 92, 104, 2), 'big'));
  // 평행사변형(밑변 b, 높이 h)을 잘라 직사각형으로
  FIG.add('g516_cut', (b, h) => { b = +b; h = +h; const s = Math.min(0.45 * h, 0.6 * b), box = [[0, 0], [b + s, h]], M1 = fit(box, 12, 30, 104, 106), M2 = fit(box, 172, 30, 104, 106);
    const P = [[0, 0], [b, 0], [b + s, h], [s, h]].map(M1), F = M1([s, 0]), Q = [[s, 0], [b + s, 0], [b + s, h], [s, h]].map(M2), c2 = ctr(Q);
    return svg(310, 166, poly(P, FILL[5]) + sg(P[3], F, 1.8, DRED, '5 4') + rmark(F, P[3], P[1], 6) + put(mid(P[3], F), [1, 0], `${h} cm`, 12, DRED, 4) + sl(P[0], P[1], ctr(P), `${b} cm`, 12)
      + arrow(146, 84) + poly(Q, FILL[5]) + sg(M2([b, 0]), M2([b + s, h]), 1.6) + sl(Q[0], Q[1], c2, `${b} cm`, 12) + sl(Q[1], Q[2], c2, `${h} cm`, 12, DRED), 'big'); });
  // 1 cm 모눈종이 위의 도형. pts: 「가로.세로」 칸 자리를 _ 로 이어요
  FIG.add('g516_grid', (cols, rows, pts, fill = '1') => { cols = +cols; rows = +rows; const s = 20, mx = 34, my = 26, g = ([x, y]) => [mx + x * s, my + y * s]; let d = '';
    for (let i = 0; i <= cols; i++) d += `M${mx + i * s} ${my} V${my + rows * s} `; for (let j = 0; j <= rows; j++) d += `M${mx} ${my + j * s} H${mx + cols * s} `;
    const P = String(pts).split('_').map(t => g(t.split('.').map(Number)));
    const W0 = cols * s + mx + 12, W = Math.max(W0, 250);
    return svg(W, rows * s + my + 12, `<g transform="translate(${(W - W0) / 2} 0)"><rect x="${mx}" y="${my}" width="${cols * s}" height="${rows * s}" fill="#fff"/>${poly(P, FILL[+fill], 2.6)}<path d="${d}" stroke="#7fb6dd" stroke-width="1" fill="none" stroke-dasharray="3 2"/>${poly(P, 'none', 2.6)}`
      + `<path d="M${mx} ${my - 5} v-5 M${mx + s} ${my - 5} v-5 M${mx} ${my - 7.5} h${s} M${mx - 5} ${my} h-5 M${mx - 5} ${my + s} h-5 M${mx - 7.5} ${my} v${s}" stroke="${OL}" stroke-width="1.200" fill="none"/>` + lab([mx + s / 2, my - 16], '1 cm', 11) + lab([mx - 21, my + s / 2], '1 cm', 11) + '</g>', 'big'); });
  // 넓이를 두 가지 단위로 재기. k: 큰 단위 = 작은 단위 k개, vert 1: 큰 단위가 세로로 긴 모양. 윗줄은 작은 단위로, 아랫줄은 큰 단위로 나눈 가·나
  FIG.add('g516_units', (k, vert, w1, h1, w2, h2, ci) => { k = +k; vert = +vert; const s = 13, D = [[+w1, +h1], [+w2, +h2]], C = [[FILL[3], FILL[2]], [FILL[4], FILL[1]]][+ci % 2], X = [70, 164], rowH = 86; let b = '';
    const cells = (x, y, w, h, uw, uh, col) => { let d = ''; for (let i = uw; i < w; i += uw) d += `M${x + i * s} ${y} v${h * s} `; for (let j = uh; j < h; j += uh) d += `M${x} ${y + j * s} h${w * s} `;
      return `<rect x="${x}" y="${y}" width="${w * s}" height="${h * s}" fill="${col}" stroke="${OL}" stroke-width="2"/><path d="${d}" stroke="${OL}" stroke-width="1" fill="none"/>`; };
    [0, 1].forEach(r => { const uw = r ? (vert ? 1 : k) : 1, uh = r ? (vert ? k : 1) : 1, base = 8 + r * rowH + 4 * s;
      b += cells(30 - uw * s / 2, base - 2 * s - uh * s / 2, uw, uh, uw, uh, C[r]) + lab([30, base + 11], r ? '큰 단위' : '작은 단위', 10);
      D.forEach(([w, h], i) => { b += cells(X[i], base - h * s, w, h, uw, uh, C[r]) + lab([X[i] + w * s / 2, base + 11], '가나'[i], 13); }); });
    return svg(252, 2 * rowH + 2, b + `<path d="M6 ${rowH} H246" stroke="#c7d6e4" stroke-width="1.500" stroke-dasharray="4 4"/>`, 'big'); });
  // 평행사변형과 기호를 붙인 선분들 (15번). v 0: 위아래 변 사이의 높이(h), 1: 비스듬한 두 변 사이의 높이(p). keys: 기호 순서대로 선분 이름
  FIG.add('g516_ph', (v, flip, keys) => { const b = 12, h = 7, s = +v ? 2 : 4, M0 = fit([[0, 0], [b + s, h]], 20, 16, 210, 138), M = p => M0(+flip ? [b + s - p[0], p[1]] : p);
    const SEG = +v ? { p: [[12.4, 1.4], [1.3, 4.55], 0.45, [0, 0]], d: [[0, 0], [b + s, h], 0.7], x: [[s, h], [7.5, 0], 0.3], s: [[0, 0], [b, 0], 0.3, 0, 1] }
      : { h: [[s, h], [s, 0], 0.6, [b, 0]], d: [[0, 0], [b + s, h], 0.72], e: [[b, 0], [s, h], 0.25], x: [[b + s, h], [9, 0], 0.45] };
    let body = poly([[0, 0], [b, 0], [b + s, h], [s, h]].map(M), FILL[4]), tags = '';
    [...String(keys)].forEach((k, i) => { const [A, B, t, mk0, side] = SEG[k], a = M(A), e = M(B); if (!side) body += sg(a, e, 1.9); if (mk0) body += rmark(e, a, M(mk0), 7); tags += tag(at(a, e, t), CIRC[i]); });
    return svg(250, 170, body + tags, 'big'); });
  // 밑변(파란 변)과 높이(빨간 점선)를 나타낸 평행사변형 (16번 보기). base b·t·l·r: 아래·위·왼쪽·오른쪽 변, k v: 위아래 변에 수직, p: 비스듬한 변에 수직, s: 이웃한 변을 높이라고 함
  FIG.add('g516_pbh', (base, k, flip) => { const b = 10, h = 6, s = 4, M0 = fit([[0, 0], [b + s, h]], 30, 26, 94, 66), M = p => M0(+flip ? [b + s - p[0], p[1]] : p);
    const B0 = M([0, 0]), B1 = M([b, 0]), T1 = M([b + s, h]), T0 = M([s, h]), c = ctr([B0, B1, T1, T0]), S = { b: [B0, B1], t: [T0, T1], l: [B0, T0], r: [B1, T1] };
    let body = poly([B0, B1, T1, T0], FILL[4]) + sg(...S[base], 3.6, BLUE) + sl(...S[base], c, '밑변', 12, BLUE);
    if (k === 's') { const o = S[{ b: 'l', t: 'r', l: 't', r: 'b' }[base]]; body += sg(...o, 3.6, RED) + sl(...o, c, '높이', 12, DRED); }
    else if (k === 'v') { const A = M([6, h]), F = M([6, 0]); body += sg(A, F, 2, DRED, '5 4') + (base === 't' ? rmark(A, F, T1, 6) : rmark(F, A, B1, 6)) + put(mid(A, F), [+flip ? -1 : 1, 0], '높이', 12, DRED, 4); }
    else { const Q = M([10.4, 0.6]), F = M([3.48, 5.2]); body += sg(Q, F, 2, DRED, '5 4') + (base === 'r' ? rmark(Q, F, T1, 6) : rmark(F, Q, B0, 6)) + put(mid(Q, F), [0, -1], '높이', 12, DRED, 3); }
    return svg(154, 118, body, 'wide'); });
  // 삼각형과 꼭짓점에서 밑변(파란 변)에 그은 선분 4개 (19번). ax: 높이가 닿는 자리, ex: 다른 선분이 닿는 자리 (밑변의 길이 14)
  FIG.add('g516_tseg', (ax, ex, flip) => { ax = +ax; ex = +ex; const M0 = fit([[0, 0], [14, 8]], 24, 14, 200, 122), M = p => M0(+flip ? [14 - p[0], p[1]] : p), A = M([ax, 8]), Bp = M([0, 0]), Cp = M([14, 0]), D = M([ax, 0]), E = M([ex, 0]);
    const ends = [Bp, D, E, Cp].sort((p, q) => p[0] - q[0]);
    return svg(248, 172, poly([A, Bp, Cp], FILL[5]) + sg(A, D, 1.9) + sg(A, E, 1.9) + rmark(D, A, ax > 7 !== !!+flip ? Bp : Cp, 7) + sg(Bp, Cp, 3.6, BLUE) + put(mid(Bp, Cp), [0, 1], '밑변', 12, BLUE, 4) + ends.map((p, i) => tag(at(A, p, 0.56), CIRC[i])).join(''), 'big'); });
  // 밑변(파란 변)과 높이를 나타낸 삼각형 (20번 보기). sh: 모양, bi: 밑변 번호, k c: 바른 높이, w: 다른 변에 수직인 선분, s: 변을 높이라고 함, rot: 돌린 각
  const TRI = [[[0, 0], [10, 0], [4, 7]], [[0, 0], [8, 0], [12, 6]], [[0, 0], [6, 0], [2.5, 9]]];
  FIG.add('g516_tbh', (sh, bi, k, rot) => { const t = rad(+rot), V = TRI[+sh].map(([x, y]) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]), i = +bi, j = (i + 1) % 3, hv = k === 'c' ? i : j;
    const sd = (P, n) => [P[(n + 1) % 3], P[(n + 2) % 3]], F0 = foot(V[hv], ...sd(V, hv)), M = fit(k === 's' ? V : [...V, F0], 30, 24, 94, 70), P = V.map(M), F = M(F0), c = ctr(P), [A, B] = sd(P, i);
    let body = poly(P, FILL[5]);
    if (k === 's') { const o = sd(P, j); body += sg(...o, 3.6, RED) + sl(...o, c, '높이', 12, DRED); }
    else { const [A2, B2] = sd(P, hv), u = un(A2, B2), len = Math.hypot(B2[0] - A2[0], B2[1] - A2[1]), d = (F[0] - A2[0]) * u[0] + (F[1] - A2[1]) * u[1];
      if (d < -1) body += sg(A2, F, 1.6, GRAY, '3 3'); if (d > len + 1) body += sg(B2, F, 1.6, GRAY, '3 3');
      body += sg(P[hv], F, 2, DRED, '5 4') + rmark(F, P[hv], d < len / 2 ? B2 : A2, 6) + sl(P[hv], F, d < -1 || d > len + 1 ? c : add(F, un(F, d < len / 2 ? B2 : A2), 40), '높이', 12, DRED, 0.5, 4); }
    return svg(154, 118, body + sg(A, B, 3.6, BLUE) + sl(A, B, c, '밑변', 12, BLUE), 'wide'); });
  // 삼각형 (밑변 b, 높이 h). kind a: 높이가 안쪽, o: 높이가 바깥쪽(둔각삼각형)
  FIG.add('g516_tri', (b, h, kind, flip) => { b = +b; h = +h; const ax = kind === 'o' ? b + Math.max(0.3 * b, 0.25 * h) : 0.36 * b, fx = p => +flip ? [-p[0], p[1]] : p, R0 = [[0, 0], [b, 0], [ax, h], [ax, 0]].map(fx), M = fit(R0, 36, 22, 168, 118), [B0, B1, A, F] = R0.map(M);
    return svg(240, 172, poly([B0, B1, A], FILL[2]) + (kind === 'o' ? sg(B1, F, 1.6, GRAY, '3 3') : '') + sg(A, F, 2, DRED, '5 4') + rmark(F, A, B0, 7) + put(mid(A, F), [(kind === 'o') !== !!+flip ? 1 : -1, 0], `${h} cm`, 12, DRED, 4) + put(mid(B0, B1), [0, 1], `${b} cm`, 12, BLUE, 4), 'big'); });
  // 한쪽 각이 직각인 사다리꼴과 변의 이름 (27번). o B·T: 긴 밑변이 아래·위, L·R: 왼쪽·오른쪽. l1: 긴 밑변, l2: 높이인 변, l3: 짧은 밑변에 쓸 글자
  FIG.add('g516_rtrap', (o, l1, l2, l3) => { const tr = { B: p => p, T: ([x, y]) => [x, -y], L: ([x, y]) => [y, x], R: ([x, y]) => [-y, x] }[o], R0 = [[0, 0], [11, 0], [6, 6], [0, 6]].map(tr), M = fit(R0, 56, 30, 136, 110), [A, B, C, D] = R0.map(M), c = ctr([A, B, C, D]);
    return svg(248, 172, poly([A, B, C, D], FILL[1]) + rmark(A, B, D, 8) + rmark(D, A, C, 8) + sl(A, B, c, l1, 13, OL) + sl(A, D, c, l2, 15, DRED) + sl(D, C, c, l3, 15, DRED), 'big'); });
  // 사다리꼴과 기호를 붙인 선분들 (28번). keys: 기호 순서대로 l·r(옆 변), t(윗변), d(대각선), h(높이)
  FIG.add('g516_th', (flip, keys) => { const M0 = fit([[0, 0], [14, 7]], 22, 18, 204, 134), M = p => M0(+flip ? [14 - p[0], p[1]] : p), B0 = [0, 0], B1 = [14, 0], T0 = [3, 7], T1 = [10, 7];
    const SEG = { l: [B0, T0, 0.5, 0, 1], r: [B1, T1, 0.5, 0, 1], t: [T0, T1, 0.55, 0, 1], d: [B0, T1, 0.62], h: [T0, [3, 0], 0.35, B1] };
    let body = poly([B0, B1, T1, T0].map(M), FILL[1]), tags = '';
    [...String(keys)].forEach((k, i) => { const [A, B, t, mk0, side] = SEG[k], a = M(A), e = M(B); if (!side) body += sg(a, e, 1.9); if (mk0) body += rmark(e, a, M(mk0), 7); tags += tag(at(a, e, t), CIRC[i]); });
    return svg(248, 170, body + tags, 'big'); });
  // 사다리꼴 (윗변 a, 아랫변 b, 높이 h). kind r: 왼쪽 변이 높이, g: 높이를 점선으로
  FIG.add('g516_trap', (a, b, h, kind, flip) => { a = +a; b = +b; h = +h; const s = kind === 'r' ? 0 : (b - a) * 0.4, fx = p => +flip ? [b - p[0], p[1]] : p, R0 = [[0, 0], [b, 0], [s + a, h], [s, h], [s, 0]].map(fx), M = fit(R0, 44, 28, 152, 112), [B0, B1, T1, T0, F] = R0.map(M), c = ctr([B0, B1, T1, T0]);
    return svg(240, 172, poly([B0, B1, T1, T0], FILL[2]) + (kind === 'r' ? rmark(B0, B1, T0, 7) + sl(B0, T0, c, `${h} cm`, 12, DRED) : sg(T0, F, 2, DRED, '5 4') + rmark(F, T0, B1, 7) + put(mid(T0, F), [+flip ? -1 : 1, 0], `${h} cm`, 12, DRED, 4))
      + sl(T0, T1, c, `${a} cm`, 12) + sl(B0, B1, c, `${b} cm`, 12), 'big'); });
  // 같은 사다리꼴 2개를 붙여 만든 평행사변형 (30번)
  FIG.add('g516_trap2', (a, b, h) => { a = +a; b = +b; h = +h; const s = 0.4 * h, R0 = [[0, 0], [b, 0], [s + a, h], [s, h], [a + b, 0], [s + a + b, h], [s, 0]], M = fit(R0, 20, 28, 250, 108), [B0, B1, T1, T0, B2, T2, F] = R0.map(M);
    return svg(290, 168, poly([B1, B2, T2, T1], FILL[3]) + poly([B0, B1, T1, T0], FILL[3]) + sg(T0, F, 2, DRED, '5 4') + rmark(F, T0, B1, 6) + put(mid(T0, F), [1, 0], `${h} cm`, 12, DRED, 4) + put(mid(T0, T1), [0, -1], `${a} cm`, 12, BLUE, 4) + put(mid(B0, B1), [0, 1], `${b} cm`, 12, BLUE, 4), 'big'); });

  // 8·9: 넓이를 두 가지 단위로 재기 (그림)
  const unitFig = (k, ci) => () => { const vert = R(0, 1), dims = []; range(2, 6).forEach(w => range(1, 4).forEach(h => { if ((vert ? h : w) % k === 0 && w * h >= 2 * k) dims.push([w, h]); }));
    let A, B; for (let t = 0; t < 200; t++) { [A, B] = sample(dims, 2); if (A[0] * A[1] !== B[0] * B[1]) break; }
    const a1 = A[0] * A[1], a2 = B[0] * B[1], o = (x, y, z, s) => `㉠ ${x}, ㉡ ${y}, ㉢ ${z}, ㉣ ${s}`;
    return mk(`가와 나의 넓이를 두 가지 단위로 비교하려고 해요.\n${fg('g516_units', k, vert, ...A, ...B, ci)}\n「작은 단위의 수 → 가: ${a1}개, 나: ㉠개\n큰 단위의 수 → 가: ㉡개, 나: ㉢개\n두 가지 단위로 비교해 보면 단위의 크기에 따라 측정한 값이 ㉣.」\n㉠~㉣에 알맞은 것을 바르게 짝 지은 것은 어느 것일까요?`,
      o(a2, a1 / k, a2 / k, '달라요'), [o(a2, a1 / k, a2 / k, '같아요'), ...shuffle([o(a2, a1, a2, '달라요'), o(a2, a1, a2 / k, '같아요'), o(a2 / k, a1 / k, a2 / k, '같아요'), o(a2, a1 / k, a2, '달라요'), o(a1, a1 / k, a2 / k, '달라요')])],
      `큰 단위 1개는 작은 단위 ${k}개와 넓이가 같아요. 나의 넓이는 작은 단위 ${a2}개, 가의 넓이는 큰 단위 ${a1 / k}개, 나의 넓이는 큰 단위 ${a2 / k}개의 넓이와 같아요. 같은 도형도 단위의 크기에 따라 측정한 값이 달라요.`); };
  Object.assign(T, {
    1: () => { const n = R(3, 6), a = pick(range(3, 12).filter(v => v !== n)), sum = k => Array(k).fill(a).join(' + '), mul = Math.random() < 0.5;
      return mk(`다음 ${NGON[n]}의 둘레를 구하는 식으로 옳은 것은 어느 것일까요?\n${fg('g516_reg', n, cm(a))}`, mul ? `${a} × ${n}` : sum(n),
        shuffle([`${a} + ${n}`, `${a} × ${a}`, `${a} × ${n - 1}`, `${a} × ${n + 1}`, sum(n - 1), sum(n + 1)]),
        `${NGON[n]}은 ${n}개의 변의 길이가 모두 같아요. (정다각형의 둘레) = (한 변의 길이) × (변의 수)이므로 ${sum(n)} = ${a} × ${n} = ${a * n} (cm)예요.`); },
    2: () => { const n = R(5, 10), a = R(3, 15), ans = a * n;
      return mk(`한 변의 길이가 ${cm(a)}인 ${NGON[n]}의 둘레는 몇 cm일까요?\n${fg('g516_reg', n, cm(a))}`, cm(ans), shuffle([a * (n - 1), a * (n + 1), a * (n - 2), a * (n + 2), a + n, ans + n]).map(cm),
        `${NGON[n]}은 길이가 같은 변이 ${n}개예요. (${NGON[n]}의 둘레) = ${a} × ${n} = ${ans} (cm)예요.`); },
    3: () => { const place = pick(['꽃밭', '놀이터', '수영장', '주차장', '운동장', '텃밭']), w = R(11, 30), h = R(5, w - 1), ans = (w + h) * 2;
      return mk(`다음과 같은 직사각형 모양 ${place}의 둘레는 몇 m일까요?\n${fg('g516_rect', w, h, `${w} m`, `${h} m`, 4)}`, `${ans} m`,
        shuffle(pos([w + h, w * 2 + h, w + h * 2, ans - 10, ans + 10, ans + 20])).map(v => `${v} m`), `가로가 ${w} m, 세로가 ${h} m인 직사각형이에요. (직사각형의 둘레) = (${w} + ${h}) × 2 = ${ans} (m)예요.`); },
    4: () => { const [a, b] = two(3, 12, 3, 12, (x, y) => x !== y && x * y !== (x + y) * 2);
      const ok = pick([`(${a} + ${b}) × 2`, `${a} × 2 + ${b} × 2`, `${a} + ${b} + ${a} + ${b}`]);
      return mk(`다음 평행사변형의 둘레를 구하는 식으로 옳은 것은 어느 것일까요?\n${fg('g516_para', b, a, cm(b), cm(a), 1, R(0, 1))}`, ok,
        shuffle([`${a} × ${b} × ${a} × ${b}`, `${a} × 4 + ${b} × 4`, `${a} + ${b} × 2`, `${a} × ${b}`, `(${a} + ${b}) × 4`, `${a} + ${b}`]),
        `평행사변형은 마주 보는 두 변의 길이가 같아요. (평행사변형의 둘레) = ${a} × 2 + ${b} × 2 = (${a} + ${b}) × 2 = ${(a + b) * 2} (cm)예요.`); },
    5: () => { const [a, b] = sample(range(6, 20), 2), ans = (a + b) * 2;
      return mk(`다음 평행사변형의 둘레는 몇 cm일까요?\n${fg('g516_para', a, b, cm(a), cm(b), 0, R(0, 1))}`, cm(ans),
        shuffle([a + b, a * 2 + b, a + b * 2, ans - 4, ans + 4, ans + 8]).map(cm), `평행사변형은 마주 보는 두 변의 길이가 같아요. 이웃한 두 변의 길이가 ${cm(a)}, ${cm(b)}이므로 (평행사변형의 둘레) = (${a} + ${b}) × 2 = ${ans} (cm)예요.`); },
    6: () => { const a = R(5, 15), ans = a * 4;
      return mk(`다음 마름모의 둘레는 몇 cm일까요?\n${fg('g516_rhom', 16, 11, 's', cm(a), '', 3)}`, cm(ans), shuffle([a * 2, a * 3, a * 5, ans - 6, ans + 6, a + 4]).map(cm),
        `마름모는 네 변의 길이가 모두 같아요. 한 변의 길이가 ${cm(a)}이므로 (마름모의 둘레) = ${a} × 4 = ${ans} (cm)예요.`); },
    8: unitFig(2, 0),
    9: unitFig(3, 1),
    10: () => { const [w, h] = sample(range(2, 7), 2), ans = w * h, x = R(1, 9 - w);
      return mk(`다음 모눈종이에 그려진 직사각형의 넓이는 몇 cm²일까요?\n${fg('g516_grid', 10, h + 2, `${x}.1_${x + w}.1_${x + w}.${h + 1}_${x}.${h + 1}`, 1)}`, sq(ans),
        shuffle(pos([w + h, (w + h) * 2, ans - 1, ans + 1, ans + 2, w, h])).map(sq), `1 cm²가 한 줄에 ${w}개씩 ${h}줄 있으므로 직사각형의 넓이는 ${w} × ${h} = ${ans} (cm²)예요.`); },
    11: () => { const [u, o] = sample(['cm', 'm', 'km'], 2), read = { cm: '제곱센티미터', m: '제곱미터', km: '제곱킬로미터' }[u];
      return mk(`다음 정사각형의 넓이를 바르게 나타낸 것은 어느 것일까요?\n${fg('g516_rect', 1, 1, '', `1 ${u}`, 5)}`, `1 ${u}²`, shuffle([`1 ${u}`, `2 ${u}²`, `4 ${u}²`, `1 ${o}²`, `4 ${u}`, `2 ${u}`]),
        `한 변의 길이가 1 ${u}인 정사각형의 넓이를 1 ${u}²라 쓰고, 1 ${read}라고 읽어요.`); },
    12: () => { const a = pick(range(3, 12).filter(v => v !== 4));
      return mk(`다음 정사각형의 넓이를 구하려고 해요. 넓이를 구하는 식으로 옳은 것은 어느 것일까요?\n${fg('g516_rect', 1, 1, '', cm(a), 1)}`, `${a} × ${a} = ${a * a}`,
        shuffle([`${a} + 4 = ${a + 4}`, `${a} + ${a} = ${a * 2}`, `${a} × 4 = ${a * 4}`, `${a} + ${a} + ${a} + ${a} = ${a * 4}`, `${a} × 2 = ${a * 2}`]),
        `한 변의 길이가 ${cm(a)}인 정사각형이에요. (정사각형의 넓이) = (한 변의 길이) × (한 변의 길이) = ${a} × ${a} = ${a * a} (cm²)예요.`); },
    13: () => { const nm = pick(NAMES), [where, obj] = pick([['교실', '게시판'], ['교실', '칠판'], ['학교', '현수막'], ['학교', '벽화'], ['동네', '안내판']]), a = R(2, 9), b = pick(range(1, 5).filter(v => v !== a)), n = a * b;
      return mk(`${nm}네 ${where}의 ${J(obj, '은', '는')} 가로가 ${a * 100} cm이고, 세로가 ${b} m인 직사각형 모양이에요. 이 ${obj}의 넓이는 몇 cm²일까요?\n${fg('g516_rect', a, b, `${a * 100} cm`, `${b} m`, 2)}`, sq(n * 10000),
        shuffle([n, n * 10, n * 100, n * 1000]).map(sq), `${b} m = ${b * 100} cm이므로 ${obj}의 넓이는 ${a * 100} × ${b * 100} = ${n * 10000} (cm²)예요.`); },
    15: () => { const v = R(0, 1), keys = shuffle(v ? ['p', 'd', 'x', 's'] : ['h', 'd', 'e', 'x']), ans = CIRC[keys.indexOf(v ? 'p' : 'h')];
      return mk(`다음 평행사변형에서 높이가 될 수 있는 것은 어느 것일까요?\n${fg('g516_ph', v, R(0, 1), keys.join(''))}`, ans, CIRC.filter(x => x !== ans),
        `평행사변형에서 평행한 두 변을 밑변이라 하고, 두 밑변 사이의 거리를 높이라고 해요. 평행한 두 변과 수직으로 만나는 선분 ${ans}이 높이예요. 대각선이나 비스듬한 선분은 높이가 될 수 없어요.`); },
    16: () => { const f = ([b, k]) => fg('g516_pbh', b, k, R(0, 1)), bad = pick([['b', 'p'], ['t', 'p'], ['l', 'v'], ['r', 'v'], ['b', 's'], ['t', 's'], ['l', 's'], ['r', 's']]);
      return mk('다음 중 평행사변형의 밑변과 높이를 바르게 나타내지 않은 것은 어느 것일까요? (파란색 변이 밑변이에요.)', f(bad), sample([['b', 'v'], ['t', 'v'], ['l', 'p'], ['r', 'p']], 3).map(f),
        `높이는 두 밑변 사이의 거리라서 밑변과 수직으로 만나야 해요. 잘못 나타낸 그림은 ${bad[1] === 's' ? '밑변과 수직이 아닌 이웃한 변을 높이라고 했어요.' : '높이라고 한 선분이 밑변이 아닌 다른 변과 수직이에요.'}`); },
    17: () => { const [b, h] = sample(range(3, 9), 2), ans = b * h;
      return mk(`평행사변형을 잘라 옮겨 붙여서 직사각형을 만들었어요. ㉮에 알맞은 수는 얼마일까요?\n${fg('g516_cut', b, h)}\n「(평행사변형의 넓이) = □ × □ = ㉮ (cm²)」`, ans,
        shuffle([b + h, (b + h) * 2, ans + b, ans - h, ans + h, h, b]), `평행사변형의 넓이는 직사각형의 넓이를 이용하여 구할 수 있어요. 밑변의 길이가 ${cm(b)}, 높이가 ${cm(h)}이므로 (평행사변형의 넓이) = (밑변) × (높이) = ${b} × ${h} = ${ans} (cm²)예요.`); },
    18: () => { const b = R(3, 8), h = pick(range(2, 6).filter(v => v !== b)), s = R(1, 3), right = R(0, 1), ans = b * h, x0 = right ? 1 : 1 + s, x1 = right ? 1 + s : 1;
      return mk(`다음 모눈종이에 그려진 평행사변형의 넓이는 몇 cm²일까요?\n${fg('g516_grid', b + s + 2, h + 2, `${x1}.1_${x1 + b}.1_${x0 + b}.${h + 1}_${x0}.${h + 1}`, 4)}`, sq(ans),
        shuffle(pos([(b + s) * h, b + h, (b + h) * 2, ans - 1, ans + 1, ans - h, ans + b])).map(sq),
        `밑변의 길이는 ${b}칸, 높이는 ${h}칸이에요. 한쪽 끝의 삼각형을 잘라 반대쪽으로 옮기면 가로 ${b}칸, 세로 ${h}칸인 직사각형이 돼요. 1 cm²인 모눈이 ${b} × ${h} = ${ans}(칸)이므로 넓이는 ${sq(ans)}예요.`); },
    19: () => { const [x1, x2] = pick([[3, 7], [4, 8], [4, 9], [5, 9], [6, 10], [7, 11], [3, 6], [8, 11], [5, 10]]), k = R(0, 1), flip = R(0, 1), ans = CIRC[flip ? 2 - k : 1 + k];
      return mk(`다음 삼각형에서 파란색 변을 밑변으로 할 때, 높이는 어느 것일까요?\n${fg('g516_tseg', k ? x2 : x1, k ? x1 : x2, flip)}`, ans, CIRC.filter(x => x !== ans),
        `삼각형에서 꼭짓점에서 밑변에 수직으로 그은 선분을 높이라고 해요. 밑변과 직각으로 만나는 선분 ${ans}이 높이예요.`); },
    20: () => { const f = (k, sh = R(0, 2)) => fg('g516_tbh', sh, R(0, 2), k, pick([0, 90, 180, 270, 30, 150])), bk = pick(['w', 'w', 's']); let oks = [];
      for (let t = 0; t < 50 && oks.length < 3; t++) { const s = f('c', oks.length); if (!oks.includes(s)) oks.push(s); }
      return mk('다음 중 삼각형의 밑변과 높이를 바르게 나타내지 않은 것은 어느 것일까요? (파란색 변이 밑변이에요.)', f(bk), oks,
        `밑변과 마주 보는 꼭짓점에서 밑변(또는 밑변을 늘인 선)에 수직으로 그은 선분을 높이라고 해요. 잘못 나타낸 그림은 ${bk === 's' ? '밑변과 수직이 아닌 다른 변을 높이라고 했어요.' : '높이라고 한 선분이 밑변이 아닌 다른 변과 수직이에요.'}`); },
    22: () => { const [b, h] = two(4, 14, 3, 10, (x, y) => x !== y && x * y % 2 === 0), ans = b * h / 2;
      return mk(`다음 삼각형의 넓이를 구하려고 해요. ㉮에 알맞은 수는 얼마일까요?\n${fg('g516_tri', b, h, pick(['a', 'o']), R(0, 1))}\n「(삼각형의 넓이) = □ × □ ÷ □ = ㉮ (cm²)」`, ans,
        shuffle([b * h, b * 2, h * 2, b + h, (b + h) * 2, ans + 2]), `밑변의 길이가 ${cm(b)}, 높이가 ${cm(h)}인 삼각형이에요. (삼각형의 넓이) = (밑변) × (높이) ÷ 2 = ${b} × ${h} ÷ 2 = ${ans} (cm²)예요.`); },
    23: () => { const [p, q] = two(4, 20, 4, 20, (x, y) => x !== y && x * y % 2 === 0 && x <= y * 3 && y <= x * 3), A = p * q / 2, o = (k, v) => `${k}, ${v}`;
      return mk(`마름모의 넓이를 마름모를 둘러싼 직사각형의 넓이를 이용하여 구하려고 해요. ㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${fg('g516_rh2', p, q)}\n「${p} × ${q} ÷ ㉠ = ㉡ (cm²)」`, o(2, A),
        shuffle([o(2, A + 4), o(2, A - 4), o(2, p * q), o(3, A), o(3, A - 4), o(4, A)]), `두 대각선의 길이가 ${cm(p)}, ${cm(q)}인 마름모를 둘러싼 직사각형의 넓이는 마름모의 넓이의 2배예요. (마름모의 넓이) = ${p} × ${q} ÷ 2 = ${A} (cm²)예요.`); },
    24: () => { const [w, h] = two(8, 20, 4, 12, (x, y) => x !== y && x * y % 2 === 0), A = w * h / 2;
      return mk(`직사각형의 네 변의 한가운데를 이어 마름모를 그렸어요. 이 마름모의 넓이는 몇 cm²일까요?\n${fg('g516_rhom', w, h, 'r', cm(w), cm(h), 0)}`, sq(A),
        shuffle([w * h, w + h, (w + h) * 2, A - 1, A + 1, A - 2, A + 2]).map(sq), `마름모의 두 대각선의 길이는 직사각형의 가로 ${cm(w)}, 세로 ${cm(h)}와 같아요. (마름모의 넓이) = ${w} × ${h} ÷ 2 = ${A} (cm²)예요.`); },
    25: () => { const [p, q] = two(10, 40, 10, 40, (x, y) => x !== y && x * y % 2 === 0 && x <= y * 3 && y <= x * 3), A = p * q / 2, hz = R(0, 1);
      return mk(`마름모의 넓이가 ${sq(A)}일 때, □ 안에 알맞은 수는 어느 것일까요?\n${hz ? fg('g516_rhom', p, q, 'd', cm(p), '□ cm', 1) : fg('g516_rhom', q, p, 'd', '□ cm', cm(p), 1)}`, q,
        [...(q % 2 ? [] : [q / 2]), ...shuffle([q - 1, q + 1, q - 2, q + 2, q + 3, q - 3])],
        `(마름모의 넓이) = (한 대각선) × (다른 대각선) ÷ 2이므로 ${p} × □ ÷ 2 = ${A}에서 □ = ${A} × 2 ÷ ${p} = ${q}예요.`); },
    26: () => { const [w, h] = two(4, 12, 4, 16, (x, y) => x !== y && x * y % 2 === 0), A = w * h / 2;
      return mk(`직사각형의 네 변의 한가운데를 이어 마름모를 그렸어요. 마름모의 넓이가 ${sq(A)}일 때, □ 안에 알맞은 수는 어느 것일까요?\n${fg('g516_rhom', w, h, 'r', cm(w), '□ cm', 4)}`, h,
        [...(h % 2 ? [] : [h / 2]), ...shuffle(pos([h - 2, h + 2, h + 4, h * 2, h - 1, h + 1]))],
        `마름모의 두 대각선의 길이는 직사각형의 가로, 세로와 같아요. ${w} × □ ÷ 2 = ${A}이므로 □ = ${A} × 2 ÷ ${w} = ${h}예요.`); },
    27: () => { const or = pick(['B', 'T', 'L', 'R']), given = or === 'B' ? '아랫변' : or === 'T' ? '윗변' : pick(['아랫변', '윗변']), other = given === '윗변' ? '아랫변' : '윗변', sw = Math.random() < 0.5;
      const o = (hN, pN) => sw ? `㉠ ${pN}, ㉡ ${hN}` : `㉠ ${hN}, ㉡ ${pN}`, [cH, cP] = sw ? ['㉡', '㉠'] : ['㉠', '㉡'];
      return mk(`다음은 사다리꼴이에요. ㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n${fg('g516_rtrap', or, given, cH, cP)}`, o('높이', other),
        shuffle([o('높이', given), o('가로', other), o(other, '높이'), o(given, '높이'), o('대각선', other), o('높이', '대각선')]),
        `사다리꼴에서 평행한 두 변을 밑변이라 하고, 한 밑변을 윗변, 다른 밑변을 아랫변이라고 해요. 두 밑변 사이의 거리가 높이예요. 그래서 ${given}과 평행한 변 ${cP}은 ${other}이고, 두 밑변과 수직으로 만나는 변 ${cH}은 높이예요.`); },
    28: () => { const keys = shuffle(['h', ...sample(['l', 'r', 't', 'd'], 3)]), ans = CIRC[keys.indexOf('h')];
      return mk(`다음 사다리꼴에서 높이를 나타내는 선분은 어느 것일까요?\n${fg('g516_th', R(0, 1), keys.join(''))}`, ans, CIRC.filter(x => x !== ans),
        `사다리꼴에서 평행한 두 변을 밑변이라 하고, 두 밑변 사이의 거리를 높이라고 해요. 밑변에 수직인 선분 ${ans}이 높이를 나타내요.`); },
    29: () => { let a, b, h; for (let t = 0; t < 200; t++) { a = R(2, 9); b = a + R(1, 6); h = R(2, 10); if ((a + b) * h % 2 === 0) break; } const ans = (a + b) * h / 2;
      return mk(`다음 사다리꼴의 넓이는 몇 cm²일까요?\n${fg('g516_trap', a, b, h, pick(['r', 'g']), R(0, 1))}`, sq(ans),
        shuffle([a * h, b * h, a * b, (a + b) * h, a + b + h, ans + h]).map(sq), `윗변의 길이가 ${cm(a)}, 아랫변의 길이가 ${cm(b)}, 높이가 ${cm(h)}예요. (사다리꼴의 넓이) = {(윗변) + (아랫변)} × (높이) ÷ 2 = (${a} + ${b}) × ${h} ÷ 2 = ${ans} (cm²)예요.`); },
    30: () => { const a = R(3, 9), b = a + R(2, 8), h = R(3, 10), ans = (a + b) * h;
      return mk(`모양과 크기가 같은 사다리꼴 2개 중에서 하나를 돌려 붙여 그림과 같은 평행사변형을 만들었어요. 이 평행사변형의 넓이는 몇 cm²일까요?\n${fg('g516_trap2', a, b, h)}`, sq(ans),
        [...(ans % 2 ? [] : [ans / 2]), ...shuffle([b * h, a * h * 2, ans - 2, ans + 2, ans - 1, ans + 1])].map(sq),
        `사다리꼴의 윗변은 ${cm(a)}, 아랫변은 ${cm(b)}, 높이는 ${cm(h)}예요. 평행사변형의 밑변은 ${a} + ${b} = ${a + b} (cm)이고, 높이는 ${cm(h)}예요. (평행사변형의 넓이) = ${a + b} × ${h} = ${ans} (cm²)예요.`); }
  });
  const META = { 1: ['정다각형의 둘레 알아보기', 91], 2: ['정다각형의 둘레 알아보기', 94], 3: ['직사각형의 둘레 알아보기', 92], 4: ['평행사변형의 둘레 알아보기', 77], 5: ['평행사변형의 둘레 알아보기', 92], 6: ['마름모의 둘레 알아보기', 95], 7: ['마름모의 둘레 알아보기', 94], 8: ['1 cm² 알아보기', 87], 9: ['1 cm² 알아보기', 85], 10: ['직사각형의 넓이 알아보기', 94],
    11: ['정사각형의 넓이 알아보기', 72], 12: ['정사각형의 넓이 알아보기', 76], 13: ['1m² 와 1km²', 65], 14: ['1m² 와 1km²', 53], 15: ['평행사변형 알아보기', 71], 16: ['평행사변형 알아보기', 73], 17: ['평행사변형의 넓이 알아보기', 93], 18: ['평행사변형의 넓이 알아보기', 83], 19: ['삼각형 알아보기', 95], 20: ['삼각형 알아보기', 75],
    21: ['삼각형의 넓이 알아보기', 77], 22: ['삼각형의 넓이 알아보기', 90], 23: ['마름모의 넓이 알아보기', 91], 24: ['마름모의 넓이 알아보기', 89], 25: ['마름모의 넓이 활용', 84], 26: ['마름모의 넓이 활용', 74], 27: ['사다리꼴 알아보기', 87], 28: ['사다리꼴 알아보기', 93], 29: ['사다리꼴의 넓이 알아보기', 87], 30: ['사다리꼴의 넓이 알아보기', 86] };
  return C.unit({ unit: '다각형의 둘레와 넓이', key: '5-1-5', max: 1000000, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_1_6;
