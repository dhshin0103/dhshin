// 스쿨 go 문제 생성기 — 초6 1학기 6단원 「직육면체의 겉넓이와 부피」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-1] 06. 직육면체의 겉넓이와 부피」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 거의 모두 전개도·겨냥도 그림 문제예요. 아래쪽 「그림으로 내는 유형」에서 그림(g616_…)으로 다시 내요.
// 「cm」「cm²」「cm³」「m³」는 읽으면 받침이 없어서 조사를 직접 붙였어요 (예: 286 cm²예요).
// 29번만 원본대로 소수(1.3 m³, 0.7 m³)가 나와요. 소수는 정수로 계산한 다음 글자로 만들어요.
const GEN_6_1_6 = (C => {
  const { R, pick, shuffle, sample, J, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const cm = v => `${v} cm`, sq = v => `${v} cm²`, cu = v => `${v} cm³`, m3 = v => `${v} m³`, ea = v => `${v}개`;
  const M = 1000000;   // 1 m³ = 1000000 cm³
  // 정수 n을 10을 p번 곱한 수로 나눈 값을 글자로: dec(13, 1) → 1.3, dec(7, 1) → 0.7
  const dec = (n, p) => { const s = String(n).padStart(p + 1, '0'), f = s.slice(-p).replace(/0+$/, ''); return s.slice(0, -p) + (f ? '.' + f : ''); };
  // 수를 고르는 문제: 흔한 실수로 만든 오답 2개쯤 + 정답 가까운 수
  const num = (q, ans, slips, step, fmt, e) => { const ok = v => v > 0 && v !== ans, S = shuffle([...new Set(slips)].filter(ok)).slice(0, 2);
    return mk(q, fmt(ans), [...S, ...shuffle([ans - step, ans + step, ans - 2 * step, ans + 2 * step].filter(ok)), ans + 3 * step].map(fmt), e); };
  // 서로 다른 세 모서리 (가로 > 세로, 높이는 따로)
  const box = (lo, hi) => { const [x, y, z] = sample(range(lo, hi), 3); return [Math.max(x, y), Math.min(x, y), z]; };
  const surf = (a, b, c) => (a * b + b * c + c * a) * 2;
  const sSlips = (a, b, c) => [a * b + b * c + c * a, a * b * c, (a * b + b * c) * 2, (a * b + c * a) * 2, a * b * 2 + (a + b) * c, (a + b + c) * 4];
  // 6~10: 정육면체의 겉넓이
  const cube = (q, a) => { const ans = a * a * 6;
    return mk(q, sq(ans), shuffle([a * a, a * a * 4, a * a * a, a * 12, a * a * 5, a * a * 8, (a + 1) * (a + 1) * 6, (a - 1) * (a - 1) * 6]).map(sq),
      `정육면체는 여섯 면의 넓이가 모두 같아요. (정육면체의 겉넓이) = (한 면의 넓이) × 6 = ${a} × ${a} × 6 = ${ans} (cm²)예요.`); };
  // 23~25: (밑면의 넓이) × (높이)
  const baseH = (q, S, h, word) => num(q, S * h, [S + h, S * h * 2, S * (h + 1), S * (h - 1), (S + h) * 2], h, cu, `(직육면체의 부피) = (${word}) × (높이) = ${S} × ${h} = ${S * h} (cm³)예요.`);
  // 16~18: 부피가 1 cm³와 가장 비슷한 물건
  const BIG = ['가방', '교과서', '냉장고', '필통', '동화책', '세탁기', '책꽂이', '두루마리 휴지', '리모컨', '밥그릇', '축구공', '신발 상자', '우유갑', '전자레인지'];
  const thing = smalls => () => { const s = pick(smalls);
    return mk('다음 물건 중에서 부피가 1 cm³와 가장 비슷한 물건은 어느 것일까요?', s, sample(BIG, 3), `1 cm³는 한 모서리의 길이가 1 cm인 정육면체의 부피예요. ${s}의 부피가 1 cm³와 가장 비슷해요.`); };

  const T = {
    1: () => { const [a, b, c] = box(2, 9), ans = surf(a, b, c);
      return num(`가로가 ${cm(a)}, 세로가 ${cm(b)}, 높이가 ${cm(c)}인 직육면체의 전개도를 접어서 직육면체를 만들었어요. 만든 직육면체의 겉넓이는 몇 cm²일까요?`, ans, sSlips(a, b, c), 3, sq,
        `(직육면체의 겉넓이) = (${a} × ${b} + ${b} × ${c} + ${a} × ${c}) × 2 = ${ans / 2} × 2 = ${ans} (cm²)예요.`); },
    2: () => { const [a, b, c] = box(5, 14), ans = surf(a, b, c);
      return num(`어떤 직육면체의 전개도는 다음과 같은 직사각형 6개로 이루어져 있어요.\n· 가로 ${cm(a)}, 세로 ${cm(b)}인 직사각형 2개\n· 가로 ${cm(b)}, 세로 ${cm(c)}인 직사각형 2개\n· 가로 ${cm(a)}, 세로 ${cm(c)}인 직사각형 2개\n이 전개도를 이용하여 만든 직육면체의 겉넓이는 몇 cm²일까요?`, ans, [ans / 2, (a * b + b * c) * 2, (a * b + a * c) * 2, (b * c + a * c) * 2], 2, sq,
        `서로 다른 세 면의 넓이의 합을 2배 해요. (직육면체의 겉넓이) = (${a} × ${b} + ${b} × ${c} + ${a} × ${c}) × 2 = ${ans} (cm²)예요.`); },
    3: () => { const [a, b, c] = box(4, 12), L = (a + b) * 2, ans = a * b * 2 + L * c;
      return mk(`직육면체의 전개도를 보았더니 두 밑면은 각각 가로 ${cm(a)}, 세로 ${cm(b)}인 직사각형이고, 옆면 4개가 이어진 긴 직사각형은 가로가 ${cm(L)}, 세로가 ${cm(c)}였어요. 이 직육면체의 겉넓이는 몇 cm²일까요?`, sq(ans),
        [...shuffle([a * b + L * c, L * c, a * b * 2 + (a + b) * c, a * b * c]), ...shuffle([ans - 20, ans + 20, ans + 40])].filter(v => v > 0).map(sq),
        `옆면인 긴 직사각형의 가로는 ${a} + ${b} + ${a} + ${b} = ${L} (cm)예요. (직육면체의 겉넓이) = (밑넓이) × 2 + (옆넓이) = (${a} × ${b}) × 2 + ${L} × ${c} = ${a * b * 2} + ${L * c} = ${ans} (cm²)예요.`); },
    4: () => { const [a, b, c] = box(2, 6), ans = a * b * 2 + (a + b) * 2 * c;
      return num(`밑면이 가로 ${cm(a)}, 세로 ${cm(b)}인 직사각형이고 높이가 ${cm(c)}인 직육면체의 전개도가 있어요. 이 전개도로 만들어지는 직육면체의 겉넓이는 몇 cm²일까요?`, ans, [a * b + (a + b) * 2 * c, a * b * 2 + (a + b) * c, (a + b) * 2 * c, a * b * c], 4, sq,
        `(${a} × ${b}) × 2 + (${a} + ${b} + ${a} + ${b}) × ${c} = ${a * b * 2} + ${(a + b) * 2 * c} = ${ans} (cm²)예요.`); },
    5: () => { const [a, b, c] = box(3, 12), ans = surf(a, b, c);
      return mk(`가로가 ${cm(a)}, 세로가 ${cm(b)}, 높이가 ${cm(c)}인 직육면체의 겉넓이는 몇 cm²일까요?`, sq(ans), [...shuffle(sSlips(a, b, c)), ans + 10, ans - 10].filter(v => v > 0).map(sq),
        `(직육면체의 겉넓이) = (${a} × ${b} + ${a} × ${c} + ${b} × ${c}) × 2 = ${ans} (cm²)예요.`); },
    6: () => { const a = R(2, 8); return cube(`한 모서리의 길이가 ${cm(a)}인 정육면체의 겉넓이는 몇 cm²일까요?`, a); },
    7: () => { const a = R(7, 11); return cube(`가로, 세로, 높이가 모두 ${cm(a)}인 정육면체의 겉넓이는 몇 cm²일까요?`, a); },
    8: () => { const a = R(11, 14); return cube(`모든 모서리의 길이가 ${cm(a)}인 정육면체의 겉넓이는 몇 cm²일까요?`, a); },
    9: () => { const a = R(15, 19); return cube(`한 변의 길이가 ${cm(a)}인 정사각형 6개로 둘러싸인 정육면체의 겉넓이는 몇 cm²일까요?`, a); },
    10: () => { const a = pick([20, 25, 30, 40, 50]), obj = pick(['상자', '주사위 모형', '블록', '선물 상자', '보관함']); return cube(`한 모서리의 길이가 ${cm(a)}인 정육면체 모양의 ${J(obj, '이', '가')} 있어요. 이 ${obj}의 겉넓이는 몇 cm²일까요?`, a); },
    11: () => { const k = R(0, 2), same = sample(range(5, 12), 2), dif = sample(range(4, 12), 3), LB = ['가', '나', '다'], W = ['가로', '세로', '높이'];
      const dims = i => { const d = same.slice(); d.splice(k, 0, dif[i]); return d; }, top = dif.indexOf(Math.max(...dif)), rest = W.filter((_, i) => i !== k);
      return mk(`면끼리 직접 맞대어 세 직육면체의 부피를 비교하려고 해요.\n${LB.map((n, i) => { const d = dims(i); return `· ${n}: 가로 ${cm(d[0])}, 세로 ${cm(d[1])}, 높이 ${cm(d[2])}`; }).join('\n')}\n부피가 가장 큰 직육면체는 어느 것일까요?`, LB[top],
        [...LB.filter((_, i) => i !== top), '세 직육면체의 부피가 모두 같아요'],
        `세 직육면체는 ${J(rest[0], '과', '와')} ${J(rest[1], '이', '가')} 각각 같으므로 ${J(W[k], '이', '가')} ${k === 2 ? '높을수록' : '길수록'} 부피가 커요. ${W[k]}가 ${cm(dif[top])}로 가장 ${k === 2 ? '높은' : '긴'} ${J(LB[top], '이', '가')} 가장 커요.`); },
    12: () => { const a = R(2, 5), b = R(2, 4), c = R(3, 6), ans = a * b * c, obj = pick(['비누', '지우개', '치약 상자', '두부', '버터']);
      return num(`직육면체 모양의 포장 상자에 모양과 크기가 같은 직육면체 모양의 ${J(obj, '을', '를')} 빈틈없이 담으려고 해요. 한 층에 가로로 ${a}개, 세로로 ${b}개씩 놓고 ${c}층으로 쌓으면 상자가 가득 차요. 포장 상자에 담을 수 있는 ${J(obj, '은', '는')} 모두 몇 개일까요?`, ans, [a * b + c, (a + b) * c, a * b, a + b + c], a * b, ea,
        `한 층에 ${a} × ${b} = ${a * b}(개)씩 ${c}층으로 담을 수 있으므로 담을 수 있는 ${J(obj, '은', '는')} 모두 ${a * b} × ${c} = ${ans}(개)예요.`); },
    13: () => { const n = R(4, 12), c = pick(range(3, 7).filter(v => v !== n)), ans = n * c, obj = pick(['과자 상자', '사탕 상자', '초콜릿 상자', '젤리 상자', '껌 상자']);
      return num(`직육면체 모양의 포장 상자에 모양과 크기가 같은 직육면체 모양의 ${J(obj, '을', '를')} 빈틈없이 담으려고 해요. 맨 아래층에 ${n}개를 놓을 수 있고, ${c}층까지 쌓을 수 있어요. 포장 상자에 담을 수 있는 ${J(obj, '은', '는')} 모두 몇 개일까요?`, ans, [n + c, n * (c - 1), n * (c + 1), (n + c) * 2], 4, ea,
        `${n}개씩 ${c}층으로 담을 수 있으므로 담을 수 있는 ${J(obj, '은', '는')} 모두 ${n} × ${c} = ${ans}(개)예요.`); },
    14: () => { let A, B, n1, n2; for (let t = 0; t < 300; t++) { A = [R(3, 6), R(2, 5), R(3, 6)]; B = [R(3, 6), R(2, 5), R(3, 6)]; n1 = A[0] * A[1] * A[2]; n2 = B[0] * B[1] * B[2]; if (n1 !== n2 && Math.abs(n1 - n2) <= 12 && A.join() !== B.join()) break; }
      const line = (n, d) => `· ${n} 상자: 가로로 ${d[0]}개, 세로로 ${d[1]}개씩 ${d[2]}층`, o = (n, v) => `${n} 상자, ${v}개`, big = n1 > n2 ? '가' : '나';
      return mk(`직육면체 모양의 두 상자에 크기가 같은 쌓기나무를 빈틈없이 담으려고 해요.\n${line('가', A)}\n${line('나', B)}\n부피가 더 큰 상자와 그 상자에 담을 수 있는 쌓기나무의 수를 바르게 짝 지은 것은 어느 것일까요?`, o(big, Math.max(n1, n2)),
        [o('가', n1), o('나', n2), o('가', n2), o('나', n1)],
        `가 상자에는 ${A.join(' × ')} = ${n1}(개), 나 상자에는 ${B.join(' × ')} = ${n2}(개)의 쌓기나무를 담을 수 있어요. 쌓기나무가 더 많이 들어가는 ${big} 상자의 부피가 더 커요.`); },
    15: () => { const E = '한 모서리의 길이가 1 cm인 정육면체의 부피를 1 cm³라 쓰고, 1 세제곱센티미터라고 읽어요.';
      if (Math.random() < 0.6) return mk('한 모서리의 길이가 1 cm인 정육면체의 부피를 바르게 쓴 것은 어느 것일까요?', '1 cm³', shuffle(['1 cm', '1 cm²', '1 m', '1 mm³', '1 m³', '1 m²', '3 cm']), E);
      return mk('한 모서리의 길이가 1 cm인 정육면체의 부피를 바르게 읽은 것은 어느 것일까요?', '1 세제곱센티미터', shuffle(['1 제곱센티미터', '1 센티미터', '1 세제곱미터', '1 제곱미터', '3 센티미터']), E); },
    16: thing(['주사위']),
    17: thing(['각설탕']),
    18: thing(['각설탕', '주사위', '쌓기나무 1개']),
    19: () => { const a = R(2, 5), b = R(2, 5), c = R(2, 5), ans = a * b * c, shape = a === b && b === c ? '정육면체' : '직육면체';
      return num(`부피가 1 cm³인 쌓기나무를 가로로 ${a}개, 세로로 ${b}개씩 ${c}층으로 쌓아 ${shape}를 만들었어요. 이 ${shape}의 부피는 몇 cm³일까요?`, ans, [a * b, a * b + c, a * b + b * c + c * a, a + b + c, surf(a, b, c)], 3, cu,
        `부피가 1 cm³인 쌓기나무가 ${a} × ${b} × ${c} = ${ans}(개)이므로 부피는 ${cu(ans)}예요.`); },
    20: () => { const [a, b, c] = box(5, 12), ans = a * b * c, obj = pick(['택배 상자', '선물 상자', '과자 상자', '장난감 상자', '신발 상자']);
      return num(`가로가 ${cm(a)}, 세로가 ${cm(b)}, 높이가 ${cm(c)}인 직육면체 모양의 ${J(obj, '이', '가')} 있어요. 이 ${obj}의 부피는 몇 cm³일까요?`, ans, [surf(a, b, c), a * b + c, (a + b) * c, a * b * (c + 1)], 20, cu,
        `(직육면체의 부피) = (가로) × (세로) × (높이)이므로 ${a} × ${b} × ${c} = ${ans} (cm³)예요.`); },
    21: () => { const [a, b, c] = box(3, 12), V = a * b * c, f = (s, v) => [`${s} = ${v} (cm³)`, v];
      const W = [f(`${a * c} × ${c}`, a * c * c), f(`${a * b} × ${b}`, a * b * b), f(`(${a} + ${b} + ${c}) × ${a}`, (a + b + c) * a), f(`(${a} × ${b} + ${b} × ${c} + ${a} × ${c}) × 2`, surf(a, b, c)), f(`${a} + ${b} + ${c}`, a + b + c), f(`${a} × ${b} + ${c}`, a * b + c)];
      return mk(`가로가 ${cm(a)}, 세로가 ${cm(b)}, 높이가 ${cm(c)}인 직육면체의 부피를 바르게 구한 것은 어느 것일까요?`, f(`${a} × ${b} × ${c}`, V)[0], shuffle(W.filter(w => w[1] !== V)).map(w => w[0]),
        `(직육면체의 부피) = (가로) × (세로) × (높이) = ${a} × ${b} × ${c} = ${V} (cm³)예요.`); },
    22: () => { const a = R(2, 5), b = pick(range(4, 12).filter(v => v !== a)), ans = a * a * b;
      return num(`가로가 ${cm(a)}, 세로가 ${cm(b)}, 높이가 ${cm(a)}인 직육면체의 부피는 몇 cm³일까요?`, ans, [a * b, a * b * 2, a + b + a, surf(a, b, a)], a, cu,
        `(직육면체의 부피) = (가로) × (세로) × (높이) = ${a} × ${b} × ${a} = ${ans} (cm³)예요.`); },
    23: () => { const S = R(12, 40), h = R(4, 9);
      return baseH(`직육면체의 윗면을 색칠했어요. 색칠한 면의 넓이는 ${sq(S)}이고, 직육면체의 높이는 ${cm(h)}예요. 이 직육면체의 부피는 몇 cm³일까요?`, S, h, '색칠한 면의 넓이'); },
    24: () => { const S = R(15, 45), h = R(5, 12);
      return baseH(`한 밑면의 넓이가 ${sq(S)}이고 높이가 ${cm(h)}인 직육면체의 부피는 몇 cm³일까요?`, S, h, '한 밑면의 넓이'); },
    25: () => { const S = R(30, 60), h = R(6, 15), nm = pick(NAMES), obj = pick(['우유갑', '과자 상자', '저금통', '필통', '보석함']);
      return baseH(`${J(nm, '이', '')}네 집에 있는 직육면체 모양의 ${J(obj, '은', '는')} 바닥에 닿는 면의 넓이가 ${sq(S)}이고, 높이가 ${cm(h)}예요. 이 ${obj}의 부피는 몇 cm³일까요?`, S, h, '바닥에 닿는 면의 넓이'); },
    26: () => mk('한 모서리의 길이가 1 m인 정육면체의 부피를 바르게 쓴 것은 어느 것일까요?', '1 m³', shuffle(['1 cm²', '1 cm³', '1 m²', '1 m', '3 m', '3 m²']),
      '한 모서리의 길이가 1 m인 정육면체의 부피를 1 m³라 쓰고, 1 세제곱미터라고 읽어요.'),
    27: () => mk('한 모서리의 길이가 1 m인 정육면체의 부피를 바르게 읽은 것은 어느 것일까요?', '1 세제곱미터', shuffle(['1 세제곱센티미터', '1 제곱센티미터', '1 제곱미터', '1 미터', '3 제곱미터']),
      '한 모서리의 길이가 1 m인 정육면체의 부피를 1 m³라 쓰고, 1 세제곱미터라고 읽어요.'),
    28: () => { const n = pick([1, 1, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9]), ans = n * M;
      return mk(`□ 안에 알맞은 수는 어느 것일까요?\n「${n} m³ = □ cm³」`, ans, shuffle([n * 100, n * 1000, n * 10000, n * 100000, n * 10 * M]),
        `부피가 1 m³인 정육면체는 부피가 1 cm³인 정육면체를 가로에 100개, 세로에 100개, 높이에 100개씩 쌓아야 하므로 1 m³ = 1000000 cm³예요.${n > 1 ? ` 그래서 ${m3(n)} = ${cu(ans)}예요.` : ''}`); },
    29: () => { const tenth = () => pick(range(1, 49).filter(v => v % 10)), eq = (l, r) => `${l} = ${r}`;
      const good = () => { const k = R(0, 3), n = R(2, 60), t = tenth(); return [eq(m3(n), cu(n * M)), eq(cu(n * M), m3(n)), eq(cu(t * 100000), m3(dec(t, 1))), eq(m3(dec(t, 1)), cu(t * 100000))][k]; };
      const k = R(0, 4), n = R(2, 9), n2 = R(2, 60), t = tenth(), t1 = R(1, 9);
      const [bad, fix] = [[eq(m3(n), cu(n * 10 * M)), eq(m3(n), cu(n * M))], [eq(m3(n2), cu(n2 * 100000)), eq(m3(n2), cu(n2 * M))], [eq(cu(t * 100000), m3(t)), eq(cu(t * 100000), m3(dec(t, 1)))],
        [eq(cu(n * M), m3(dec(n, 1))), eq(cu(n * M), m3(n))], [eq(cu(t1 * 100000), m3(dec(t1, 2))), eq(cu(t1 * 100000), m3(dec(t1, 1)))]][k];
      const oks = new Set(); for (let i = 0; i < 50 && oks.size < 3; i++) oks.add(good());
      return mk('다음 중 틀린 것은 어느 것일까요?', bad, [...oks], `1 m³ = 1000000 cm³예요. 바르게 고치면 ${fix}예요.`); },
    30: () => { const [a, b, c] = box(2, 9), ans = a * b * c, obj = pick(['', '', '직육면체 모양의 컨테이너', '직육면체 모양의 창고', '직육면체 모양의 수조']);
      return num(obj ? `가로가 ${a} m, 세로가 ${b} m, 높이가 ${c} m인 ${J(obj, '이', '가')} 있어요. 이 ${obj.slice(9)}의 부피는 몇 m³일까요?` : `가로가 ${a} m, 세로가 ${b} m, 높이가 ${c} m인 직육면체의 부피는 몇 m³일까요?`, ans,
        [surf(a, b, c), a * b + c, (a + b) * c, a * b * (c + 1), a * (b + 1) * c], 7, m3, `(직육면체의 부피) = (가로) × (세로) × (높이) = ${a} × ${b} × ${c} = ${ans} (m³)예요.`); }
  };
  // ================= 그림으로 내는 유형 (원본 학습지가 전개도·겨냥도 그림 문제인 것) =================
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, OL, f1 } = FIG.h;
  const BLUE = '#1d5fbf', GA = '가나다', DX = 0.5, DY = 0.34;
  // 면 색 (앞, 위, 옆)
  const PAL = [['#fdf3c4', '#fff9e0', '#f1dc8c'], ['#d9ecc4', '#ecf6de', '#b9d69a'], ['#dcd3f0', '#eee8fa', '#bdb0dd'], ['#fbd5e2', '#fdeaf0', '#f0b0c6'], ['#cfe6f6', '#e6f3fb', '#a9cde8'], ['#f6d9bd', '#fbeadb', '#e6b98e']];
  const WOOD = ['#ecd3a4', '#f6e6c6', '#d4b47c'];
  const P_ = pts => FIG.h.P(pts);
  const pg = (pts, fill, sw = 0, col = OL, dash = '') => `<polygon points="${P_(pts)}" fill="${fill}" stroke="${sw ? col : 'none'}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const sg = (a, b, sw = 2.2, dash = '', col = OL) => `<path d="M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const lab = (x, y, s, size = 14, fill = BLUE, anchor = 'middle') => `<text x="${f1(x)}" y="${f1(y + size * 0.36)}" text-anchor="${anchor}" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}" stroke="#fff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  // 비스듬히 본 그림: (가로 x, 세로(안쪽) y, 높이 z) → 화면 좌표. sx, sy, sz: 한 칸의 화면 길이
  const proj = (X0, YB, sx, sy, sz) => (x, y, z) => [X0 + x * sx + y * sy * DX, YB - z * sz - y * sy * DY];
  // 직육면체 [x0~x1] × [y0~y1] × [z0~z1] 의 보이는 세 면
  const faces = (p, x0, x1, y0, y1, z0, z1) => ({ front: [p(x0, y0, z1), p(x1, y0, z1), p(x1, y0, z0), p(x0, y0, z0)], top: [p(x0, y1, z1), p(x1, y1, z1), p(x1, y0, z1), p(x0, y0, z1)], side: [p(x1, y0, z1), p(x1, y1, z1), p(x1, y1, z0), p(x1, y0, z0)] });
  const solid = (p, x0, x1, y0, y1, z0, z1, col, sw = 2.2) => { const F = faces(p, x0, x1, y0, y1, z0, z1); return pg(F.front, col[0], sw) + pg(F.top, col[1], sw) + pg(F.side, col[2], sw); };
  const hidden = (p, a, b, c, sw = 1.6) => sg(p(0, b, 0), p(0, 0, 0), sw, '5 4') + sg(p(0, b, 0), p(a, b, 0), sw, '5 4') + sg(p(0, b, 0), p(0, b, c), sw, '5 4');
  // 보이는 세 면의 칸 선. how: 'all' 모든 칸, 'layer' 층 선만(앞면·옆면의 가로선)
  const gridLines = (p, a, b, c, sw, col, dash, how = 'all') => { let s = '';
    for (let k = 1; k < c; k++) s += sg(p(0, 0, k), p(a, 0, k), sw, dash, col) + sg(p(a, 0, k), p(a, b, k), sw, dash, col);
    if (how === 'all') { for (let i = 1; i < a; i++) s += sg(p(i, 0, 0), p(i, 0, c), sw, dash, col) + sg(p(i, 0, c), p(i, b, c), sw, dash, col);
      for (let j = 1; j < b; j++) s += sg(p(0, j, c), p(a, j, c), sw, dash, col) + sg(p(a, j, 0), p(a, j, c), sw, dash, col); }
    return s; };
  // 가로·세로·높이 옆의 글자 (l1 가로: 앞면 아래, l2 세로: 오른쪽 아래 비스듬한 모서리, l3 높이: 오른쪽)
  const dimLabs = (p, a, b, c, l1, l2, l3, size = 14) => (l1 ? lab((p(0, 0, 0)[0] + p(a, 0, 0)[0]) / 2, p(0, 0, 0)[1] + 13, l1, size) : '') + (l2 ? lab(p(a, b / 2, 0)[0] + 7, p(a, b / 2, 0)[1] + 9, l2, size, BLUE, 'start') : '') + (l3 ? lab(p(a, b, c / 2)[0] + 6, p(a, b, c / 2)[1], l3, size, BLUE, 'start') : '');
  // ---- 직육면체 겨냥도 한 개. a 가로, b 세로, c 높이(길이에 맞춰 그려요), l1~l3: 가로·세로·높이 글자, col: 색 번호
  FIG.add('g616_box', (a, b, c, l1 = '', l2 = '', l3 = '', col = 0) => { a = +a; b = +b; c = +c; const W = 270, H = 190, m = Math.max(a, b, c), A = Math.max(a, m / 4), B = Math.max(b, m / 3), Cc = Math.max(c, m / 4);
    const s = Math.min(190 / (A + B * DX), 140 / (Cc + B * DY)), w = (A + B * DX) * s, h = (Cc + B * DY) * s, p = proj((W - w) / 2 - 14, (H + h) / 2 - 8, s, s, s);
    return svg(W, H, hidden(p, A, B, Cc) + solid(p, 0, A, 0, B, 0, Cc, PAL[+col % PAL.length].map(v => v + 'cc'), 2.4) + dimLabs(p, A, B, Cc, l1, l2, l3, 15), 'big'); });
  // ---- 윗면을 색칠하고 넓이를 쓴 직육면체. S: 윗면에 쓸 글자, hl: 높이 글자, hv: 높이(4~15쯤, 그림 높이에 쓰여요)
  FIG.add('g616_top', (S, hl, hv, col = 0) => { const W = 270, H = 196, h = 44 + (Math.min(15, Math.max(4, +hv)) - 4) * 6, w = 124, ox = 58, oy = 38, x = (W - w - ox) / 2 + 14, y = (H - h - oy) / 2 + oy, C = PAL[+col % PAL.length];
    const T = [[x + ox, y - oy], [x + w + ox, y - oy], [x + w, y], [x, y]];
    return svg(W, H, sg([x + ox, y + h - oy], [x, y + h], 1.6, '5 4') + sg([x + ox, y + h - oy], [x + w + ox, y + h - oy], 1.6, '5 4') + sg([x + ox, y + h - oy], [x + ox, y - oy], 1.6, '5 4')
      + pg([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#ffffffaa', 2.4) + pg([[x + w, y], [x + w + ox, y - oy], [x + w + ox, y + h - oy], [x + w, y + h]], '#f1f5faaa', 2.4) + pg(T, C[0], 2.4)
      + lab(x + (w + ox) / 2, y - oy / 2, `넓이: ${S}`, 15, OL) + lab(x - 7, y + h / 2, hl, 15, BLUE, 'end'), 'big'); });
  // ---- 직육면체 2~3개를 나란히 (같은 축척). ds: 'a.b.c_a.b.c_…', u: 단위
  FIG.add('g616_cmp', (ds, u = 'cm') => { const D = String(ds).split('_').map(t => t.split('.').map(Number)), n = D.length, slot = n === 3 ? 128 : 170, W = slot * n;
    const mA = Math.max(...D.map(d => d[0])), mB = Math.max(...D.map(d => d[1])), mC = Math.max(...D.map(d => d[2])), s = Math.min((slot - 50) / (mA + mB * DX), 112 / (mC + mB * DY), 11), H = Math.round((mC + mB * DY) * s + 56); let body = '';
    D.forEach(([a, b, c], i) => { const p = proj(i * slot + 8, H - 24, s, s, s);
      body += hidden(p, a, b, c, 1.4) + solid(p, 0, a, 0, b, 0, c, PAL[[1, 5, 4][i]].map(v => v + 'cc'), 2.2) + dimLabs(p, a, b, c, `${a} ${u}`, `${b} ${u}`, `${c} ${u}`, 13) + lab(i * slot + 16, 15, GA[i], 17, OL); });
    return svg(W, H, body, 'big'); });
  // ---- 쌓기나무(부피 1 cm³)로 쌓은 직육면체: 가로 a개, 세로 b개, c층. 모든 쌓기나무의 모서리를 그려요
  FIG.add('g616_cubes', (a, b, c) => { a = +a; b = +b; c = +c; const W = 250, H = 190, s = Math.min(200 / (a + b * DX), 160 / (c + b * DY), 34), w = (a + b * DX) * s, h = (c + b * DY) * s, p = proj((W - w) / 2, (H + h) / 2, s, s, s);
    return svg(W, H, solid(p, 0, a, 0, b, 0, c, WOOD, 2.4) + gridLines(p, a, b, c, 1.7, OL, ''), 'big'); });
  // ---- 물건을 담는 상자. ds: 'a.b.c' 또는 'a.b.c_a.b.c'(가·나), mode: i 물건 한 개와 모든 칸 선, l 맨 아래층을 채우고 층 선만, cell: 물건 한 개의 'x.y.z' 크기 비
  FIG.add('g616_pack', (ds, mode = 'i', cell = '10.10.10', col = 5) => { const D = String(ds).split('_').map(t => t.split('.').map(Number)), n = D.length, [cx, cy, cz] = String(cell).split('.').map(Number), slot = n === 2 ? 170 : 250, W = slot * n, H = 200, C = PAL[+col % PAL.length], LB = '#4a9bd8';
    const mW = Math.max(...D.map(d => d[0] * cx + d[1] * cy * DX)), mH = Math.max(...D.map(d => d[2] * cz + d[1] * cy * DY)), s = Math.min((slot - 34) / mW, (H - (n === 2 ? 44 : 24)) / mH); let body = '';
    D.forEach(([a, b, c], i) => { const w = (a * cx + b * cy * DX) * s, p = proj(i * slot + (slot - w) / 2, H - 12, cx * s, cy * s, cz * s), F = faces(p, 0, a, 0, b, 0, c);
      body += hidden(p, a, b, c, 1.4) + pg(F.front, '#ffffff88') + pg(F.top, '#f4f8fc88') + pg(F.side, '#e9f0f788') + gridLines(p, a, b, c, 1.5, LB, '4 3', mode === 'l' ? 'layer' : 'all');
      if (mode === 'l') body += solid(p, 0, a, 0, b, 0, 1, C, 1.8) + gridLines(p, a, b, 1, 1.5, OL, '');
      else body += solid(p, a - 1, a, 0, 1, 0, 1, C, 1.8);
      body += pg(F.front, 'none', 2.4) + pg(F.top, 'none', 2.4) + pg(F.side, 'none', 2.4);
      if (n === 2) body += lab(i * slot + 18, 16, GA[i], 18, OL); });
    return svg(W, H, body, 'big'); });
  // ---- 직육면체의 전개도. 옆면 4개가 가로로 이어진 띠(높이 c) + 위·아래 면. st: 띠의 첫 면 너비가 0 가로(a) / 1 세로(b), ti·bi: 위·아래 면이 붙는 옆면 번호(0~3)
  FIG.add('g616_net', (a, b, c, st = 0, ti = 0, bi = 0, col = 0, u = 'cm') => { a = +a; b = +b; c = +c; ti = +ti; bi = +bi; const ws = +st ? [b, a, b, a] : [a, b, a, b], xs = [0, ws[0], ws[0] + ws[1], ws[0] + ws[1] + ws[2]], Ht = ws[(ti + 1) % 4], Hb = ws[(bi + 1) % 4];
    const W = 320, s = Math.min(250 / (2 * a + 2 * b), 170 / (Ht + c + Hb)), X0 = 52 + (250 - (2 * a + 2 * b) * s) / 2, Y0 = 24, H = Math.round((Ht + c + Hb) * s + 36), fill = PAL[+col % PAL.length][0];
    const R = (x, y, w, h) => { const p = [[X0 + x * s, Y0 + y * s], [X0 + (x + w) * s, Y0 + y * s], [X0 + (x + w) * s, Y0 + (y + h) * s], [X0 + x * s, Y0 + (y + h) * s]]; return p; };
    const rs = [...ws.map((w, i) => R(xs[i], Ht, w, c)), R(xs[ti], 0, ws[ti], Ht), R(xs[bi], Ht + c, ws[bi], Hb)]; let body = rs.map(r => pg(r, fill, 2.4)).join('');
    const fold = (p, q) => sg(p, q, 3.4, '', fill) + sg(p, q, 1.5, '4 3.5');
    for (let i = 1; i < 4; i++) body += fold([rs[i][0][0], rs[i][0][1] + 1.8], [rs[i][3][0], rs[i][3][1] - 1.8]);
    body += fold([rs[4][3][0] + 1.8, rs[4][3][1]], [rs[4][2][0] - 1.8, rs[4][2][1]]) + fold([rs[5][0][0] + 1.8, rs[5][0][1]], [rs[5][1][0] - 1.8, rs[5][1][1]]);
    body += lab((rs[4][0][0] + rs[4][1][0]) / 2, Y0 - 11, `${ws[ti]} ${u}`, 14) + lab(rs[4][0][0] - 6, Y0 + Ht * s / 2, `${Ht} ${u}`, 14, BLUE, 'end') + lab(X0 - 6, Y0 + (Ht + c / 2) * s, `${c} ${u}`, 14, BLUE, 'end');
    return svg(W, H, body, 'big'); });

  const NETQ = '다음 전개도';
  const cubeFig = (a, three, col) => fg('g616_box', 6, 6, 6, three ? cm(a) : '', three ? cm(a) : '', cm(a), col);
  const packQ = (obj, f) => `직육면체 모양의 포장 상자에 모양과 크기가 같은 직육면체 모양의 ${J(obj, '을', '를')} 그림과 같이 빈틈없이 담으려고 해요. 포장 상자에 담을 수 있는 ${J(obj, '은', '는')} 모두 몇 개일까요?\n${f}`;
  const topQ = (S, h, word) => baseH(`다음 직육면체의 부피는 몇 cm³일까요?\n${fg('g616_top', sq(S), cm(h), h, R(0, 5))}`, S, h, word);
  Object.assign(T, {
    1: () => { const [a, b, c] = box(2, 9), ans = surf(a, b, c);
      return num(`${NETQ}를 접어서 직육면체를 만들었어요. 만든 직육면체의 겉넓이는 몇 cm²일까요?\n${fg('g616_net', a, b, c, 1, 1, 1, 0)}`, ans, sSlips(a, b, c), 3, sq,
        `세 모서리의 길이가 ${cm(a)}, ${cm(b)}, ${cm(c)}인 직육면체예요. (직육면체의 겉넓이) = (${a} × ${b} + ${b} × ${c} + ${a} × ${c}) × 2 = ${ans / 2} × 2 = ${ans} (cm²)예요.`); },
    2: () => { const [a, b, c] = box(5, 14), ans = surf(a, b, c);
      return num(`${NETQ}를 이용하여 만든 직육면체의 겉넓이는 몇 cm²일까요?\n${fg('g616_net', a, b, c, 0, 2, 0, 2)}`, ans, [ans / 2, (a * b + b * c) * 2, (a * b + a * c) * 2, (b * c + a * c) * 2], 2, sq,
        `전개도는 ${a} × ${b}, ${b} × ${c}, ${a} × ${c}인 직사각형이 2개씩 있어요. 서로 다른 세 면의 넓이의 합을 2배 해요. (직육면체의 겉넓이) = (${a} × ${b} + ${b} × ${c} + ${a} × ${c}) × 2 = ${ans} (cm²)예요.`); },
    3: () => { const [a, b, c] = box(4, 12), L = (a + b) * 2, ans = a * b * 2 + L * c;
      return mk(`${NETQ}를 보고, 직육면체의 겉넓이를 구하면 몇 cm²일까요?\n${fg('g616_net', a, b, c, 1, 1, 1, 4)}`, sq(ans),
        [...shuffle([a * b + L * c, L * c, a * b * 2 + (a + b) * c, a * b * c]), ...shuffle([ans - 20, ans + 20, ans + 40])].filter(v => v > 0).map(sq),
        `두 밑면은 가로 ${cm(a)}, 세로 ${cm(b)}인 직사각형이고, 옆면 4개가 이어진 긴 직사각형의 가로는 ${a} + ${b} + ${a} + ${b} = ${L} (cm), 세로는 ${cm(c)}예요. (직육면체의 겉넓이) = (밑넓이) × 2 + (옆넓이) = (${a} × ${b}) × 2 + ${L} × ${c} = ${a * b * 2} + ${L * c} = ${ans} (cm²)예요.`); },
    4: () => { const [a, b, c] = box(2, 6), ans = a * b * 2 + (a + b) * 2 * c;
      return num(`${NETQ}로 만들어지는 직육면체의 겉넓이는 몇 cm²일까요?\n${fg('g616_net', a, b, c, 0, 0, 3, 5)}`, ans, [a * b + (a + b) * 2 * c, a * b * 2 + (a + b) * c, (a + b) * 2 * c, a * b * c], 4, sq,
        `밑면은 ${a} × ${b}인 직사각형 2개이고, 옆면 4개를 이은 직사각형은 가로가 ${a} + ${b} + ${a} + ${b} (cm), 세로가 ${cm(c)}예요. (${a} × ${b}) × 2 + (${a} + ${b} + ${a} + ${b}) × ${c} = ${a * b * 2} + ${(a + b) * 2 * c} = ${ans} (cm²)예요.`); },
    5: () => { const [a, b, c] = box(3, 12), ans = surf(a, b, c);
      return mk(`다음 직육면체의 겉넓이는 몇 cm²일까요?\n${fg('g616_box', a, b, c, cm(a), cm(b), cm(c), 1)}`, sq(ans), [...shuffle(sSlips(a, b, c)), ans + 10, ans - 10].filter(v => v > 0).map(sq),
        `가로 ${cm(a)}, 세로 ${cm(b)}, 높이 ${cm(c)}인 직육면체예요. (직육면체의 겉넓이) = (${a} × ${b} + ${a} × ${c} + ${b} × ${c}) × 2 = ${ans} (cm²)예요.`); },
    6: () => { const a = R(2, 8); return cube(`다음 정육면체의 겉넓이는 몇 cm²일까요?\n${cubeFig(a, false, 0)}`, a); },
    7: () => { const a = R(7, 11); return cube(`다음 정육면체의 겉넓이는 몇 cm²일까요?\n${cubeFig(a, true, 3)}`, a); },
    8: () => { const a = R(11, 14); return cube(`다음 정육면체의 겉넓이는 몇 cm²일까요?\n${cubeFig(a, true, 2)}`, a); },
    9: () => { const a = R(15, 19); return cube(`다음 정육면체의 겉넓이는 몇 cm²일까요?\n${cubeFig(a, true, 3)}`, a); },
    10: () => { const a = pick([20, 25, 30, 40, 50]), obj = pick(['상자', '주사위 모형', '블록', '선물 상자', '보관함']); return cube(`다음과 같은 정육면체 모양의 ${J(obj, '이', '가')} 있어요. 이 ${obj}의 겉넓이는 몇 cm²일까요?\n${cubeFig(a, true, 4)}`, a); },
    11: () => { const k = R(0, 2), same = sample(range(5, 10), 2), dif = sample(range(4, 10), 3), LB = ['가', '나', '다'], W = ['가로', '세로', '높이'];
      const dims = i => { const d = same.slice(); d.splice(k, 0, dif[i]); return d; }, top = dif.indexOf(Math.max(...dif)), rest = W.filter((_, i) => i !== k);
      return mk(`면끼리 직접 맞대어 세 직육면체의 부피를 비교하려고 해요. 부피가 가장 큰 직육면체는 어느 것일까요?\n${fg('g616_cmp', LB.map((_, i) => dims(i).join('.')).join('_'))}`, LB[top],
        [...LB.filter((_, i) => i !== top), '세 직육면체의 부피가 모두 같아요'],
        `세 직육면체는 ${J(rest[0], '과', '와')} ${J(rest[1], '이', '가')} 각각 같으므로 ${J(W[k], '이', '가')} ${k === 2 ? '높을수록' : '길수록'} 부피가 커요. ${W[k]}가 ${cm(dif[top])}로 가장 ${k === 2 ? '높은' : '긴'} ${J(LB[top], '이', '가')} 가장 커요.`); },
    12: () => { const a = R(2, 5), b = R(2, 4), c = R(3, 6), ans = a * b * c, obj = pick(['비누', '지우개', '치약 상자', '두부', '버터']);
      return num(packQ(obj, fg('g616_pack', [a, b, c].join('.'), 'i', '14.10.7', 2)), ans, [a * b + c, (a + b) * c, a * b, a + b + c], a * b, ea,
        `한 층에 가로로 ${a}개, 세로로 ${b}개씩 ${a} × ${b} = ${a * b}(개)를 놓고 ${c}층으로 담을 수 있으므로 담을 수 있는 ${J(obj, '은', '는')} 모두 ${a * b} × ${c} = ${ans}(개)예요.`); },
    13: () => { const a = R(2, 4), b = R(2, 3), n = a * b, c = pick(range(3, 7).filter(v => v !== n)), ans = n * c, obj = pick(['과자 상자', '사탕 상자', '초콜릿 상자', '젤리 상자', '껌 상자']);
      return num(`직육면체 모양의 포장 상자에 모양과 크기가 같은 직육면체 모양의 ${J(obj, '을', '를')} 빈틈없이 담으려고 해요. 그림과 같이 맨 아래층을 채웠고, 점선은 한 층의 높이를 나타내요. 포장 상자에 담을 수 있는 ${J(obj, '은', '는')} 모두 몇 개일까요?\n${fg('g616_pack', [a, b, c].join('.'), 'l', '10.10.11', 5)}`, ans, [n + c, n * (c - 1), n * (c + 1), (n + c) * 2], 4, ea,
        `맨 아래층에 ${a} × ${b} = ${n}(개)를 놓을 수 있고 ${c}층까지 쌓을 수 있어요. ${n}개씩 ${c}층으로 담을 수 있으므로 담을 수 있는 ${J(obj, '은', '는')} 모두 ${n} × ${c} = ${ans}(개)예요.`); },
    14: () => { let A, B, n1, n2; for (let t = 0; t < 300; t++) { A = [R(2, 5), R(2, 4), R(2, 5)]; B = [R(2, 5), R(2, 4), R(2, 5)]; n1 = A[0] * A[1] * A[2]; n2 = B[0] * B[1] * B[2]; if (n1 !== n2 && Math.abs(n1 - n2) <= 12 && A.join() !== B.join()) break; }
      const o = (n, v) => `${n} 상자, ${v}개`, big = n1 > n2 ? '가' : '나';
      return mk(`직육면체 모양의 두 상자에 크기가 같은 쌓기나무를 그림과 같이 빈틈없이 담으려고 해요. 부피가 더 큰 상자와 그 상자에 담을 수 있는 쌓기나무의 수를 바르게 짝 지은 것은 어느 것일까요?\n${fg('g616_pack', A.join('.') + '_' + B.join('.'), 'i', '10.10.10', 5)}`, o(big, Math.max(n1, n2)),
        [o('가', n1), o('나', n2), o('가', n2), o('나', n1)],
        `가 상자에는 가로로 ${A[0]}개, 세로로 ${A[1]}개씩 ${A[2]}층이므로 ${A.join(' × ')} = ${n1}(개), 나 상자에는 가로로 ${B[0]}개, 세로로 ${B[1]}개씩 ${B[2]}층이므로 ${B.join(' × ')} = ${n2}(개)의 쌓기나무를 담을 수 있어요. 쌓기나무가 더 많이 들어가는 ${big} 상자의 부피가 더 커요.`); },
    19: () => { const a = R(2, 5), b = R(2, 4), c = R(2, 4), ans = a * b * c, shape = a === b && b === c ? '정육면체' : '직육면체';
      return num(`부피가 1 cm³인 쌓기나무로 만든 ${shape}예요. 이 ${shape}의 부피는 몇 cm³일까요?\n${fg('g616_cubes', a, b, c)}`, ans, [a * b, a * b + c, a * b + b * c + c * a, a + b + c, surf(a, b, c)], 3, cu,
        `쌓기나무를 가로로 ${a}개, 세로로 ${b}개씩 ${c}층으로 쌓았어요. 부피가 1 cm³인 쌓기나무가 ${a} × ${b} × ${c} = ${ans}(개)이므로 부피는 ${cu(ans)}예요.`); },
    20: () => { const [a, b, c] = box(5, 12), ans = a * b * c, obj = pick(['택배 상자', '선물 상자', '과자 상자', '장난감 상자', '신발 상자']);
      return num(`다음과 같은 직육면체 모양의 ${J(obj, '이', '가')} 있어요. 이 ${obj}의 부피는 몇 cm³일까요?\n${fg('g616_box', a, b, c, cm(a), cm(b), cm(c), 5)}`, ans, [surf(a, b, c), a * b + c, (a + b) * c, a * b * (c + 1)], 20, cu,
        `(직육면체의 부피) = (가로) × (세로) × (높이)이므로 ${a} × ${b} × ${c} = ${ans} (cm³)예요.`); },
    21: () => { const [a, b, c] = box(3, 12), V = a * b * c, f = (s, v) => [`${s} = ${v} (cm³)`, v];
      const W = [f(`${a * c} × ${c}`, a * c * c), f(`${a * b} × ${b}`, a * b * b), f(`(${a} + ${b} + ${c}) × ${a}`, (a + b + c) * a), f(`(${a} × ${b} + ${b} × ${c} + ${a} × ${c}) × 2`, surf(a, b, c)), f(`${a} + ${b} + ${c}`, a + b + c), f(`${a} × ${b} + ${c}`, a * b + c)];
      return mk(`다음 직육면체의 부피를 바르게 구한 것은 어느 것일까요?\n${fg('g616_box', a, b, c, cm(a), cm(b), cm(c), 5)}`, f(`${a} × ${b} × ${c}`, V)[0], shuffle(W.filter(w => w[1] !== V)).map(w => w[0]),
        `(직육면체의 부피) = (가로) × (세로) × (높이) = ${a} × ${b} × ${c} = ${V} (cm³)예요.`); },
    22: () => { const a = R(2, 5), b = pick(range(4, 12).filter(v => v !== a)), ans = a * a * b;
      return num(`다음 입체도형의 부피는 몇 cm³일까요?\n${fg('g616_box', a, b, a, cm(a), cm(b), cm(a), 0)}`, ans, [a * b, a * b * 2, a + b + a, surf(a, b, a)], a, cu,
        `가로 ${cm(a)}, 세로 ${cm(b)}, 높이 ${cm(a)}인 직육면체예요. (직육면체의 부피) = (가로) × (세로) × (높이) = ${a} × ${b} × ${a} = ${ans} (cm³)예요.`); },
    23: () => { const S = R(12, 40), h = R(4, 9); return topQ(S, h, '색칠한 면의 넓이'); },
    24: () => { const S = R(15, 45), h = R(5, 12); return topQ(S, h, '색칠한 면의 넓이'); },
    25: () => { const S = R(30, 60), h = R(6, 15); return topQ(S, h, '색칠한 면의 넓이'); },
    30: () => { const [a, b, c] = box(2, 9), ans = a * b * c;
      return num(`다음 직육면체의 부피는 몇 m³일까요?\n${fg('g616_box', a, b, c, `${a} m`, `${b} m`, `${c} m`, 3)}`, ans,
        [surf(a, b, c), a * b + c, (a + b) * c, a * b * (c + 1), a * (b + 1) * c], 7, m3, `(직육면체의 부피) = (가로) × (세로) × (높이) = ${a} × ${b} × ${c} = ${ans} (m³)예요.`); }
  });
  const META = { 1: ['여러 가지 방법으로 직육면체의 겉넓이 알아보기', 89], 2: ['여러 가지 방법으로 직육면체의 겉넓이 알아보기', 87], 3: ['여러 가지 방법으로 직육면체의 겉넓이 알아보기', 90], 4: ['여러 가지 방법으로 직육면체의 겉넓이 알아보기', 88], 5: ['여러 가지 방법으로 직육면체의 겉넓이 알아보기', 86],
    6: ['정육면체의 겉넓이 구하기', 92], 7: ['정육면체의 겉넓이 구하기', 82], 8: ['정육면체의 겉넓이 구하기', 83], 9: ['정육면체의 겉넓이 구하기', 88], 10: ['정육면체의 겉넓이 구하기', 91],
    11: ['부피를 직,간접으로 비교하기', 95], 12: ['부피를 직,간접으로 비교하기', 91], 13: ['부피를 직,간접으로 비교하기', 93], 14: ['부피를 직,간접으로 비교하기', 79],
    15: ['1 cm³ 알아보기', 91], 16: ['1 cm³ 알아보기', 93], 17: ['1 cm³ 알아보기', 93], 18: ['1 cm³ 알아보기', 94], 19: ['1 cm³ 알아보기', 91],
    20: ['직육면체의 부피 알아보기', 86], 21: ['직육면체의 부피 알아보기', 92], 22: ['직육면체의 부피 알아보기', 93], 23: ['직육면체의 부피의 활용', 89], 24: ['직육면체의 부피의 활용', 91], 25: ['직육면체의 부피의 활용', 89],
    26: ['1 m³ 알아보기', 87], 27: ['1 m³ 알아보기', 82], 28: ['1 m³ 알아보기', 91], 29: ['1 m³ 알아보기', 90], 30: ['1 m³ 알아보기', 93] };
  return C.unit({ unit: '직육면체의 겉넓이와 부피', key: '6-1-5', max: 100000000, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_1_6;
