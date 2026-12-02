// 스쿨 go 문제 생성기 — 초4 1학기 2단원 「각도」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-1] 02. 각도」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본이 그림(각, 각도기, 시계, 도형)인 유형은 맨 아래 「그림으로 내는 유형」에서 그림으로 내요. (위쪽 T의 글 유형을 덮어써요)
// 「°」는 '도'로 읽어 받침이 없으므로 뒤에 「는/가/를/와/예요」를 그대로 붙였어요. ㉠(기역)·㉡(니은)은 받침이 있어요.
const GEN_4_1_2 = (C => {
  const { R, pick, shuffle, sample, J, NAMES, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const d = v => `${v}°`;
  const list = arr => arr.map(d).join(', ');
  const plus = arr => arr.map(d).join(' + ');
  const sum = arr => arr.reduce((s, v) => s + v, 0);
  const clock = h => String.fromCodePoint(0x1F550 + h - 1);
  const CNT = { 3: '세', 4: '네', 5: '다섯' }, POLY = { 3: '삼각형', 4: '사각형', 5: '오각형' };
  // 각이 n개이고 합이 S인 도형의 각 (5의 배수, lo~hi). 못 찾으면 고르게 나눈 값
  const angles = (n, S, lo, hi) => {
    for (let t = 0; t < 300; t++) { const a = Array.from({ length: n - 1 }, () => R(lo / 5, hi / 5) * 5), last = S - sum(a); if (last >= lo && last <= hi) return shuffle([...a, last]); }
    return Array(n).fill(S / n);
  };
  const tri = () => { const a = R(20, 110), b = R(15, 150 - a); return shuffle([a, b, 180 - a - b]); };   // 5의 배수가 아닌 각도 섞인 삼각형
  const shape = arr => `${CNT[arr.length]} 각이 ${list(arr)}인 ${POLY[arr.length]}`;
  const ACUTE = [1, 2, 10, 11], RIGHT = [3, 9], OBTUSE = [4, 5, 7, 8];
  const hourAngle = h => Math.min(h, 12 - h) * 30;
  const kind = v => v < 90 ? '예각' : v === 90 ? '직각' : v < 180 ? '둔각' : '';

  // 20·21: 각도의 합과 차 짝 짓기
  const sumDiff = (bLo, bHi) => () => { const a = R(3, 17) * 5, b = R(bLo / 5, bHi / 5) * 5, s = a + b, f = b - a, pr = (x, y) => `합 ${d(x)}, 차 ${d(y)}`;
    const w = [[s, f - 10], [s - 10, f], [s - 10, f - 10], [s + 10, f], [s, f + 10], [s - 5, f - 5], [s + 5, f + 5]].filter(([x, y]) => x <= 360 && y > 0).map(v => pr(...v));
    return mk(`두 각도 ${d(a)}와 ${d(b)}의 합과 차를 바르게 짝 지은 것은 어느 것일까요?`, pr(s, f), shuffle(w),
      `각도의 합과 차는 자연수의 덧셈, 뺄셈과 같은 방법으로 계산해요. 합: ${d(a)} + ${d(b)} = ${d(s)}, 차: ${d(b)} - ${d(a)} = ${d(f)}`); };

  const T = {
    1: () => { const k = R(2, 5), L = sample(range(3, 12), 5), n = k + R(1, 3), opt = (l, m) => `변의 길이가 ${l} cm이고, 작은 각 ${m}개만큼 벌어진 각`;
      const ws = [k, ...sample(range(1, k), Math.min(2, k)), pick(range(1, k))];
      return mk(`〈보기〉 변의 길이가 ${L[4]} cm이고, 작은 각 ${k}개만큼 벌어진 각\n보기의 각보다 큰 각은 어느 것일까요? (작은 각의 크기는 모두 같아요.)`, opt(L[0], n), [opt(L[1], ws[0]), opt(L[2], ws[1]), opt(L[3], ws[2])],
        `각의 크기는 변의 길이와 관계없이 두 변이 벌어진 정도로 비교해요. 작은 각 ${k}개보다 더 많이 벌어진 것은 작은 각 ${n}개만큼 벌어진 각이에요.`); },
    2: () => { const ns = sample(range(3, 9), 4), col = sample(['빨간', '노란', '파란', '초록', '보라', '분홍', '하얀'], 4), big = Math.random() < 0.6;
      const best = big ? Math.max(...ns) : Math.min(...ns), opt = i => `${col[i]} 부채: 부챗살 사이의 각이 ${ns[i]}개`, ai = ns.indexOf(best);
      return mk(`부챗살과 부챗살이 이루는 각의 크기가 모두 같은 부채 4개를 펼쳤어요. 벌어진 정도가 가장 ${big ? '큰' : '작은'} 부채는 어느 것일까요?`, opt(ai), [0, 1, 2, 3].filter(i => i !== ai).map(opt),
        `가장 작은 각 한 개의 크기가 같으므로 작은 각의 개수가 ${big ? '많을수록 더 크게' : '적을수록 더 작게'} 벌어져요. 작은 각이 ${ns[ai]}개인 ${col[ai]} 부채가 가장 ${big ? '크게' : '작게'} 벌어졌어요.`); },
    3: () => { const TR = ['90°의 2배는 180°예요.', '각도기의 작은 눈금 한 칸은 1°를 나타내요.', '각도를 잴 때에는 각도기의 중심을 각의 꼭짓점에 맞춰요.', '직선이 이루는 각도는 180°예요.', '직각의 크기는 90°예요.', '각의 크기를 각도라고 해요.', '1°는 직각을 똑같이 90으로 나눈 것 중의 하나예요.'];
      const FA = [['1°는 90°를 똑같이 180으로 나눈 것 중의 하나예요.', '1°는 직각(90°)을 똑같이 90으로 나눈 것 중의 하나예요.'], ['직선이 이루는 각도는 90°예요.', '직선이 이루는 각도는 직각의 2배인 180°예요.'], ['90°의 2배는 360°예요.', '90° + 90° = 180°이므로 90°의 2배는 180°예요.'],
        ['각도기의 작은 눈금 한 칸은 10°를 나타내요.', '각도기의 작은 눈금 한 칸은 1°를 나타내요.'], ['각도를 잴 때에는 각도기의 중심을 각의 변의 끝에 맞춰요.', '각도를 잴 때에는 각도기의 중심을 각의 꼭짓점에 맞춰요.'], ['직각의 크기는 100°예요.', '직각의 크기는 90°예요.'], ['1°는 직각을 똑같이 100으로 나눈 것 중의 하나예요.', '1°는 직각을 똑같이 90으로 나눈 것 중의 하나예요.']];
      const [f, e] = pick(FA);
      return mk('다음 중 각도에 대한 설명으로 잘못된 것은 어느 것일까요?', f, sample(TR, 3), e); },
    4: () => { const nm = sample(NAMES, 4);
      const ok = pick(['각의 크기는 두 변이 벌어진 정도로 비교해.', '변의 길이가 달라도 두 변이 벌어진 정도가 같으면 각의 크기는 같아.', '두 변이 많이 벌어질수록 큰 각이야.']);
      const w = sample(['각의 크기는 두 변의 길이로 비교해.', '각의 크기는 각이 놓인 방향에 따라 달라져.', '변의 길이가 길수록 큰 각이야.', '각을 크게 그릴수록 각도도 커져.', '각의 크기는 변을 그은 선의 굵기로 비교해.'], 3);
      return mk('각의 크기에 대해 바르게 설명한 사람은 누구일까요?', `${nm[0]}: ${ok}`, w.map((s, i) => `${nm[i + 1]}: ${s}`), `각의 크기는 변의 길이나 각의 방향과 관계없이 두 변이 벌어진 정도로 비교해요. 바르게 설명한 사람은 ${J(nm[0], '이에요', '예요')}.`); },
    5: () => { const x = pick(range(2, 34).filter(v => v !== 18)) * 5, s = pick(['안쪽', '바깥쪽']), o = s === '안쪽' ? '바깥쪽' : '안쪽';
      return mk(`각에 각도기를 대고 눈금을 살펴보았어요. 각의 한 변은 ${s} 눈금 0을 가리키고, 다른 한 변은 ${s} 눈금 ${x}(${o} 눈금으로는 ${180 - x})을 가리켜요.\n이 각의 크기는 몇 도일까요?`, d(x),
        [180 - x, x + 5, x - 5, x + 10, x - 10].filter(v => v > 0 && v <= 180).map(d), `0을 가리키는 변에서 시작하는 ${s} 눈금을 읽어야 해요. 다른 한 변이 ${s} 눈금 ${J(x, '을', '를')} 가리키므로 ${d(x)}예요.`); },
    6: () => { const [x, y, z, w] = sample(range(2, 16).filter(v => v !== 9), 4).map(v => v * 10), s = pick(['안쪽', '바깥쪽']), o = s === '안쪽' ? '바깥쪽' : '안쪽', s2 = pick(['안쪽', '바깥쪽']), o2 = s2 === '안쪽' ? '바깥쪽' : '안쪽';
      const rd = (a, b, v) => `${a} 눈금 0에 한 변을 맞추고, 다른 변이 가리키는 ${b} 눈금 ${J(v, '을', '를')} 읽어 「${d(v)}」`;
      return mk('각의 꼭짓점에 각도기의 중심을 맞추고 각도를 재었어요. 각도를 바르게 재고 읽은 것은 어느 것일까요?', rd(s, s, x),
        shuffle([rd(s2, o2, y), rd(o, s, y), `한 변을 각도기의 밑금에 맞추지 않고, 다른 변이 가리키는 눈금 ${J(z, '을', '를')} 읽어 「${d(z)}」`, `한 변을 각도기의 둥근 부분에 맞추고, 다른 변이 가리키는 눈금 ${J(w, '을', '를')} 읽어 「${d(w)}」`]),
        `각의 한 변을 각도기의 밑금에 맞추고, 그 변이 가리키는 0에서 시작하는 쪽의 눈금을 읽어야 해요. ${s} 눈금 0에서 시작했으면 ${s} 눈금을 읽어요.`); },
    7: () => { const nm = sample(NAMES, 4);
      const w = sample(['각의 꼭짓점에 각도기의 중심을 맞추었지만, 각의 변을 각도기의 밑금에 맞추지 않았어요.', '각의 한 변에 각도기의 밑금을 맞추었지만, 각의 꼭짓점이 각도기의 중심에서 벗어났어요.', '각의 변의 끝에 각도기의 중심을 맞추었어요.', '각의 꼭짓점에 각도기의 둥근 부분을 맞추었어요.', '각의 꼭짓점과 각도기의 중심도, 각의 변과 각도기의 밑금도 맞추지 않았어요.'], 3);
      return mk('각도기로 각도를 재고 있어요. 각도를 바르게 잰 사람은 누구일까요?', `${nm[0]}: 각의 꼭짓점에 각도기의 중심을 맞추고, 각의 한 변에 각도기의 밑금을 맞추었어요.`, w.map((s, i) => `${nm[i + 1]}: ${s}`),
        `각도를 잴 때에는 각의 꼭짓점에 각도기의 중심을 맞추고, 각의 한 변에 각도기의 밑금을 맞춰요. 바르게 잰 사람은 ${J(nm[0], '이에요', '예요')}.`); },
    8: () => { const D = [['직각을 똑같이 둘로 나눈 것 중의 하나인 각', 45, '90° ÷ 2 = 45°'], ['직각을 똑같이 셋으로 나눈 것 중의 하나인 각', 30, '90° ÷ 3 = 30°'], ['직각을 똑같이 셋으로 나눈 것 중의 둘을 합한 각', 60, '90° ÷ 3 = 30°, 30° + 30° = 60°'],
        ['직선이 이루는 각을 똑같이 셋으로 나눈 것 중의 하나인 각', 60, '180° ÷ 3 = 60°'], ['직선이 이루는 각을 똑같이 넷으로 나눈 것 중의 하나인 각', 45, '180° ÷ 4 = 45°'], ['직선이 이루는 각을 똑같이 여섯으로 나눈 것 중의 하나인 각', 30, '180° ÷ 6 = 30°'],
        ['직선이 이루는 각을 똑같이 셋으로 나눈 것 중의 둘을 합한 각', 120, '180° ÷ 3 = 60°, 60° + 60° = 120°'], ['직각과 직각의 절반을 합한 각', 135, '90° + 45° = 135°'], ['직선이 이루는 각을 똑같이 둘로 나눈 것 중의 하나인 각', 90], ['직각을 똑같이 아홉으로 나눈 것 중의 하나인 각', 10],
        ['직선이 이루는 각을 똑같이 아홉으로 나눈 것 중의 하나인 각', 20], ['직선이 이루는 각', 180], ['직각', 90], ['직각을 똑같이 여섯으로 나눈 것 중의 하나인 각', 15]];
      const t = pick([30, 45, 60, 120, 135]), ok = pick(D.filter(v => v[1] === t));
      return mk(`다음 중 각도가 ${d(t)}인 것은 어느 것일까요?`, ok[0], sample(D.filter(v => v[1] !== t), 3).map(v => v[0]), `직각은 90°, 직선이 이루는 각은 180°예요. ${ok[2]}이므로 ${J(ok[0], '이', '가')} ${d(t)}예요.`); },
    9: () => { const r = Math.random(), v = r < 0.42 ? R(2, 17) * 5 : r < 0.57 ? 90 : R(19, 35) * 5, k = kind(v);
      const E = { '예각': `${d(v)}는 0°보다 크고 직각(90°)보다 작으므로 예각이에요.`, '직각': '90°인 각은 직각이에요.', '둔각': `${d(v)}는 직각(90°)보다 크고 180°보다 작으므로 둔각이에요.` };
      return mk(`각도기로 재었더니 ${d(v)}인 각이 있어요. 이 각은 무엇일까요?`, k, ['예각', '직각', '둔각', '예각, 직각, 둔각 중 어느 것도 아니에요'], E[k]); },
    10: () => { const ac = Math.random() < 0.5, a = R(10, 89), [o1, o2] = sample(range(91, 179), 2), a2 = pick(range(10, 89).filter(v => v !== a));
      return ac ? mk('다음 중 예각은 어느 것일까요?', d(a), shuffle([d(90), d(o1), d(o2), d(180)]), `0°보다 크고 직각(90°)보다 작은 각이 예각이에요. 그래서 예각은 ${d(a)}예요.`)
        : mk('다음 중 둔각은 어느 것일까요?', d(o1), shuffle([d(90), d(a), d(a2), d(180)]), `직각(90°)보다 크고 180°보다 작은 각이 둔각이에요. 그래서 둔각은 ${d(o1)}예요.`); },
    11: () => { const ac = Math.random() < 0.6, f = h => `${clock(h)} ${h}시`, h = pick(ac ? ACUTE : OBTUSE);
      return mk(`다음 중 시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 ${ac ? '예각' : '둔각'}인 시각은 어느 것일까요?`, f(h), sample([...(ac ? OBTUSE : ACUTE), ...RIGHT, 6], 3).map(f),
        ac ? `0°보다 크고 직각보다 작은 각을 예각이라고 해요. ${h}시에는 두 바늘이 3시(직각)일 때보다 적게 벌어져 있으므로 예각이에요.` : `직각보다 크고 180°보다 작은 각을 둔각이라고 해요. ${h}시에는 두 바늘이 3시(직각)일 때보다 많이 벌어지고 6시(180°)일 때보다 적게 벌어져 있으므로 둔각이에요.`); },
    12: () => { const hs = [pick(ACUTE), pick(RIGHT), pick(OBTUSE), 6], L = shuffle(['가', '나', '다', '라']), [A, B, O, S] = L, pr = (x, y, z) => `예각: ${x}, 직각: ${y}, 둔각: ${z}`;
      const rows = hs.map((h, i) => [L[i], h]).sort((p, q) => p[0] < q[0] ? -1 : 1);
      return mk(`${rows.map(([l, h]) => `${l}: ${clock(h)} ${h}시`).join('\n')}\n시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 예각, 직각, 둔각인 것을 바르게 짝 지은 것은 어느 것일까요?`, pr(A, B, O),
        shuffle([pr(A, B, S), pr(O, B, A), pr(B, A, O), pr(A, S, O), pr(S, B, O), pr(O, B, S)]),
        `${hs[0]}시는 직각보다 작게 벌어져 예각, ${hs[1]}시는 직각, ${hs[2]}시는 직각보다 크고 180°보다 작아 둔각이에요. 6시는 180°예요.`); },
    13: () => { const n = pick([4, 5, 5]); let a = n === 4 ? [90, 60, 110, 100] : [90, 100, 140, 120, 90];
      for (let t = 0; t < 50; t++) { const b = n === 4 ? angles(4, 360, 50, 165) : angles(5, 540, 60, 165); if (b.some(v => v > 90)) { a = b; break; } }
      const ob = a.filter(v => v > 90), cnt = ob.length;
      return mk(`${CNT[n]} 각의 크기가 차례로 ${list(a)}인 ${POLY[n]}이 있어요. 이 도형의 안쪽에 있는 둔각은 모두 몇 개일까요?`, `${cnt}개`, near(cnt, 0, 5).map(v => `${v}개`),
        `직각(90°)보다 크고 180°보다 작은 각이 둔각이에요. 둔각은 ${list(ob)}로 모두 ${cnt}개예요.`); },
    14: () => { const a = R(10, 16) * 5, b = R(10, 16) * 5, ok = shuffle([a, b, 180 - a - b]), x = R(4, 14) * 5, o = R(19, 26) * 5, p = R(3, (180 - o) / 5 - 3) * 5, q = R(11, 16) * 5;
      const w = ['네 각이 모두 90°인 사각형', shape(shuffle([90, x, 90 - x])), shape(shuffle([o, p, 180 - o - p])), '다섯 각이 모두 108°인 오각형', shape([q, 180 - q, q, 180 - q]), shape(shuffle([90, 90, q, 180 - q]))];
      return mk('예각으로만 이루어져 있는 도형은 어느 것일까요?', shape(ok), sample(w, 3), `0°보다 크고 직각(90°)보다 작은 각이 예각이에요. ${shape(ok)}은 모든 각이 90°보다 작아요. 나머지 도형에는 직각이나 둔각이 있어요.`); },
    15: () => { const ref = pick([30, 45, 60, 90]), small = Math.random() < 0.5, ans = small ? ref - 5 : ref + 5;
      const w = small ? [ref + 5, ref + 10, ref + 20, ref + 30] : [ref - 5, ref - 10, ref - 20, ref - 25];
      return mk(`삼각자의 ${d(ref)}인 각을 주어진 각에 겹쳐 보았더니, 주어진 각이 삼각자의 각보다 조금 ${small ? '작았어요' : '컸어요'}.\n주어진 각을 가장 잘 어림한 것은 어느 것일까요?`, `약 ${d(ans)}`, sample(w, 3).map(v => `약 ${d(v)}`),
        `주어진 각은 삼각자의 ${d(ref)}보다 조금 ${small ? '작으므로' : '크므로'} 약 ${d(ans)}로 어림할 수 있어요.`); },
    16: () => { const D = [['아주 뾰족해서 직각의 절반에도 한참 못 미치는 각', [5, 10, 15]], ['직각의 절반보다 조금 작은 각', [35, 40]], ['직각의 절반보다 조금 큰 각', [50, 55]], ['직각보다 조금 작은 각', [80, 85]], ['직각보다 조금 큰 각', [95, 100]], ['일직선이 되기 조금 전까지 벌어진 각', [165, 170, 175]]];
      const i = R(0, 5), t = pick(D[i][1]), nm = pick(NAMES);
      return mk(`${J(nm, '이', '가')} 각도기 없이 여러 가지 각을 그렸어요. 다음 중 ${d(t)}에 가장 가깝게 그린 각은 어느 것일까요?`, D[i][0], sample(D.filter((_, j) => j !== i), 3).map(v => v[0]),
        `직각은 90°, 직각의 절반은 45°, 일직선은 180°예요. ${d(t)}에 가장 가까운 것은 ${D[i][0]}이에요.`); },
    17: () => { const K = [['직각의 절반쯤 되게', [40, 50], [10, 90, 120, 150, 170]], ['직각보다 조금 작게', [80], [20, 40, 110, 140, 170]], ['직각보다 조금 크게', [100, 110], [20, 50, 80, 150, 170]], ['직각과 일직선의 한가운데쯤 되게', [130, 140], [30, 60, 90, 180]], ['거의 일직선이 되게', [170], [60, 90, 100, 130]]];
      const [desc, es, ws] = pick(K), e = pick(es), pr = v => `(가) ${v}, (나) ${v === 180 ? 180 - R(0, 3) : v + R(0, 6) - 3}`;
      return mk(`부채를 ${desc} 펼쳤어요. 부채의 벌어진 정도를 어림하고 각도기로 재어 보았어요.\n「어림한 각도: 약 (가)°, 각도기로 잰 각도: (나)°」\n(가), (나)에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, pr(e), sample(ws, 3).map(pr),
        `직각은 90°, 일직선은 180°예요. ${desc} 펼친 부채는 약 ${d(e)}로 어림할 수 있고, 각도기로 재어 보면 어림한 각도와 가까운 값이 나와요.`); },
    18: () => { const a = R(3, 16) * 5, b = pick(range(3, 16).filter(v => v * 5 !== a && v * 5 + a <= 170)) * 5, s = a + b, nm = pick(NAMES), right = Math.random() < 0.4;
      const cl = right ? s : pick([s - 10, s + 10, s - 5, s + 5, Math.abs(a - b)]), no = v => `잘못 구했어요. 합은 ${d(v)}예요.`, others = [s - 10, s + 10, s - 5, s + 5, s + 20].filter(v => v !== cl);
      return mk(`크기가 ${d(a)}인 각과 ${d(b)}인 각을 겹치지 않게 이어 붙였어요. ${J(nm, '이', '가')} 두 각도의 합을 「${d(cl)}」라고 구했어요. 바르게 구했을까요?`, right ? '바르게 구했어요.' : no(s),
        right ? sample(others, 3).map(no) : ['바르게 구했어요.', ...sample(others, 2).map(no)], `각도의 합은 자연수의 덧셈과 같은 방법으로 계산하고 °를 붙여요. ${d(a)} + ${d(b)} = ${d(s)}${right ? '이므로 바르게 구했어요.' : `인데 ${d(cl)}라고 했으므로 잘못 구했어요.`}`); },
    19: () => { const a = R(3, 17) * 5, ans = a * 2;
      return mk(`크기가 ${d(a)}인 각이 있어요. 이 각의 크기의 2배인 각은 몇 도일까요?`, d(ans), shuffle([a, ans + 10, ans - 10, a + 2, ans + 20, a + 20].filter(v => v !== ans)).map(d), `주어진 각의 크기는 ${d(a)}이므로 ${d(a)} + ${d(a)} = ${d(ans)}인 각을 찾아요.`); },
    20: sumDiff(95, 175),
    21: sumDiff(185, 270),
    22: () => { const n = pick([3, 4, 5, 6, 9, 10, 12]), u = 180 / n, k = R(2, n - 1), ans = u * k;
      return mk(`한 직선을 크기가 똑같은 각 ${n}개로 나누었어요. 각 ㄱㄴㄷ은 그 작은 각 ${k}개로 이루어져 있어요.\n각 ㄱㄴㄷ의 크기는 몇 도일까요?`, d(ans),
        shuffle([u, u * (k + 1), u * (k - 1), 180 - ans, ans + 10, ans - 10, k * 10, ans + 5].filter(v => v > 0 && v <= 180)).map(d),
        `한 직선이 이루는 각의 크기는 180°이므로 작은 각 한 개는 180° ÷ ${n} = ${d(u)}예요. 각 ㄱㄴㄷ은 작은 각 ${k}개이므로 ${d(u)} × ${k} = ${d(ans)}예요.`); },
    23: () => { const good = [tri(), tri(), tri(), tri(), tri()], b = tri(), i = b.indexOf(Math.max(...b)); b[i] += pick([-10, 10, -5, 5, -20]);
      return mk('삼각형의 세 각의 크기를 나타낸 것이에요. 삼각형을 그릴 수 없는 것은 어느 것일까요?', list(b), good.map(list), `삼각형의 세 각의 크기의 합은 180°예요. ${plus(b)} = ${d(sum(b))}로 180°가 아니므로 삼각형을 그릴 수 없어요.`); },
    24: () => { const t = tri(), okQ = Math.random() < 0.45; if (!okQ) { const i = t.indexOf(Math.max(...t)); t[i] += pick([-10, 10, -20, 20]); }
      const s = sum(t), yes = v => `될 수 있어요. 세 각의 크기의 합이 ${d(v)}이기 때문이에요.`, no = v => `될 수 없어요. 세 각의 크기의 합이 ${d(v)}이기 때문이에요.`, n360 = '될 수 없어요. 세 각의 크기의 합이 360°가 아니기 때문이에요.';
      return mk(`세 각도 ${list(t)}가 한 삼각형의 세 각이 될 수 있을까요?`, okQ ? yes(180) : no(s), okQ ? [no(170), no(190), n360] : [yes(180), yes(s), no(s === 170 ? 160 : s - 10 === 180 ? s + 10 : s - 10)],
        `삼각형의 세 각의 크기의 합은 180°예요. ${plus(t)} = ${d(s)}이므로 삼각형의 세 각이 될 수 ${okQ ? '있어요' : '없어요'}.`); },
    25: () => { const a = R(4, 20) * 5, b = R(4, Math.min(20, 32 - a / 5)) * 5, ans = 180 - a - b;
      return mk(`삼각형의 두 각의 크기가 ${d(a)}, ${d(b)}예요. 나머지 한 각의 크기는 몇 도일까요?`, d(ans), shuffle([ans + 10, ans - 10, a + b, 180 - a, 180 - b, 360 - a - b, ans + 20].filter(v => v > 0)).map(d),
        `삼각형의 세 각의 크기의 합은 180°예요. 180° - ${d(a)} - ${d(b)} = ${d(ans)}`); },
    26: () => { const a = R(6, 30) * 5, ans = 180 - a;
      return mk(`삼각형의 세 각 중 한 각의 크기가 ${d(a)}예요. 나머지 두 각 ㉠과 ㉡의 각도의 합은 몇 도일까요?`, d(ans), shuffle([a, 180, 360 - a, ans + 10, ans - 10, ans + 20, ans - 20].filter(v => v > 0)).map(d),
        `삼각형의 세 각의 크기의 합은 180°예요. ${d(a)} + ㉠ + ㉡ = 180°이므로 ㉠ + ㉡ = 180° - ${d(a)} = ${d(ans)}예요.`); },
    27: () => { const [s1, s2] = sample(['크기가 큰 사각형', '크기가 작은 사각형', '길쭉한 사각형', '네 변의 길이가 모두 다른 사각형', '정사각형', '직사각형', '찌그러진 모양의 사각형'], 2), t = pick(['크기가 큰 삼각형', '직각삼각형', '길쭉한 삼각형', '삼각형']), k = R(0, 4);
      const [x, y, ans, e] = k <= 1 ? [`${s1}의 네 각의 크기의 합`, `${s2}의 네 각의 크기의 합`, '=', '사각형의 모양과 크기에 관계없이 네 각의 크기의 합은 360°로 같아요.']
        : k === 2 ? [`${t}의 세 각의 크기의 합`, `${s1}의 네 각의 크기의 합`, '<', '삼각형의 세 각의 크기의 합은 180°, 사각형의 네 각의 크기의 합은 360°이므로 사각형 쪽이 더 커요.']
        : k === 3 ? [`${s1}의 네 각의 크기의 합`, `${t}의 세 각의 크기의 합`, '>', '사각형의 네 각의 크기의 합은 360°, 삼각형의 세 각의 크기의 합은 180°이므로 사각형 쪽이 더 커요.']
        : [`삼각형 2개의 여섯 각의 크기의 합`, `${s1}의 네 각의 크기의 합`, '=', '삼각형 2개의 각의 크기의 합은 180° + 180° = 360°이고, 사각형의 네 각의 크기의 합도 360°이므로 같아요.'];
      return mk(`「(${x}) ○ (${y})」\n○ 안에 알맞은 기호는 어느 것일까요?`, ans, ['>', '=', '<', '도형을 직접 재어 보기 전에는 알 수 없어요'], e); },
    28: () => { const mkS = n => n === 3 ? angles(3, 180, 30, 110) : angles(4, 360, 60, 130), ns = shuffle([3, 3, 4, 4]), good = [...ns.slice(0, 3), 3, 4].map(mkS), b = mkS(ns[3]), i = R(0, b.length - 1); b[i] += pick(ns[3] === 3 ? [-10, 10, -5, 5] : [-10, -20, -5]);
      const S = b.length === 3 ? 180 : 360;
      return mk('삼각형과 사각형의 각의 크기를 잘못 나타낸 것은 어느 것일까요?', shape(b), good.map(shape), `삼각형의 세 각의 크기의 합은 180°, 사각형의 네 각의 크기의 합은 360°예요. ${plus(b)} = ${d(sum(b))}로 ${d(S)}가 아니므로 잘못 나타냈어요.`); },
    29: () => { const xs = sample(range(5, 22), 4).map(v => v * 5), ns = shuffle([3, 3, 4, 4]), big = Math.max(...xs);
      const S = xs.map((x, i) => { const n = ns[i], tot = (n === 3 ? 180 : 360) - x; let rest;
        if (n === 3) { const p = R(3, tot / 5 - 3) * 5; rest = [p, tot - p]; } else rest = Math.random() < 0.4 && tot - 180 >= 40 ? shuffle([90, 90, tot - 180]) : angles(3, tot, 60, 150);
        return { x, rest, txt: `${CNT[n]} 각이 ${list(rest)}, ㉠인 ${POLY[n]}`, calc: `${n === 3 ? 180 : 360}° - ${rest.map(d).join(' - ')} = ${d(x)}` }; });
      const A = S.find(o => o.x === big), others = S.filter(o => o !== A);
      return mk('다음 도형 중 ㉠의 각도가 가장 큰 것은 어느 것일까요?', A.txt, others.map(o => o.txt), `삼각형은 180°, 사각형은 360°에서 나머지 각을 빼요. ${A.calc}로 가장 커요. 나머지 도형의 ㉠은 ${list(others.map(o => o.x))}예요.`); },
    30: () => { const b = Math.random() < 0.5 ? 90 : R(12, 26) * 5, a = pick(range(8, 24).filter(v => v * 5 !== b)) * 5, ans = 360 - a - b;
      return mk(`사각형의 네 각 중 두 각의 크기가 ${d(a)}, ${d(b)}예요. 나머지 두 각 ㉠과 ㉡의 각도의 합은 몇 도일까요?`, d(ans), shuffle([a + b, 360 - a, 360 - b, 180, ans + 10, ans - 10, 180 - a, ans - 20].filter(v => v > 0 && v <= 360)).map(d),
        `사각형의 네 각의 크기의 합은 360°이므로 ${d(a)} + ${d(b)} + ㉠ + ㉡ = 360°예요. ㉠ + ㉡ = 360° - ${d(a)} - ${d(b)} = ${d(ans)}`); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 각·각도기·시계·부채·도형 그림을 보여 줘요. 각은 모두 실제 각도대로 그려요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, txt, OL, f1 } = FIG.h;
  const RED = '#e5484d', DRED = '#c0262b', CIRC = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥', '㉦', '㉧'], SZ = { w: [150, 118, 'wide'], b: [220, 170, 'big'] };
  const dv = t => [Math.cos(t * Math.PI / 180), -Math.sin(t * Math.PI / 180)];   // 각도(도, 시계 반대 방향) → 화면 방향
  const ad = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const pa = (dd, col = OL, sw = 2.4, fill = 'none') => `<path d="${dd}" fill="${fill}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const P2 = p => `${f1(p[0])} ${f1(p[1])}`;
  const sg = (a, b, sw = 2.4, col = OL) => pa(`M${P2(a)} L${P2(b)}`, col, sw);
  const lab = (p, s, size = 13, fill = DRED) => txt(p[0], p[1] + size * 0.36, s, size, fill);
  // 각 표시. V: 꼭짓점, t1→t2: 시계 반대 방향으로 벌어진 각. lb: ''(없음) a(호만) r(직각 표시) 수(○°) 글자(□, ㉠ …)
  const mark = (V, t1, t2, lb, r = 13, fs = 13) => { if (!lb) return ''; const deg = t2 - t1;
    if (lb === 'r') return pa(`M${P2(ad(V, dv(t1), 10))} L${P2(ad(ad(V, dv(t1), 10), dv(t2), 10))} L${P2(ad(V, dv(t2), 10))}`, RED, 1.8);
    let b = pa(`M${P2(ad(V, dv(t1), r))} A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${P2(ad(V, dv(t2), r))}`, RED, 1.8); if (lb === 'a') return b;
    const s = /^\d+$/.test(lb) ? `${lb}°` : lb, hw = Math.max(s.length * fs * 0.29, fs * 0.5) + 2, dist = Math.max(r + 4 + hw * 0.8, (hw + 2) / Math.sin(Math.min(deg, 180) / 2 * Math.PI / 180));
    return b + lab(ad(V, dv((t1 + t2) / 2), dist), s, fs); };
  // 꼭짓점에서 나가는 방향들이 W×H 칸에 꼭 맞게 들어가는 꼭짓점 자리와 변의 길이
  const fit = (ds, W, H, pad, maxL, k = 1) => { const xs = [0, ...ds.map(v => v[0])], ys = [0, ...ds.map(v => v[1])], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const L = k * Math.min((W - 2 * pad) / Math.max(x1 - x0, 0.25), (H - 2 * pad) / Math.max(y1 - y0, 0.25), maxL); return { L, V: [W / 2 - (x0 + x1) / 2 * L, H / 2 - (y0 + y1) / 2 * L] }; };
  // 각 한 개. deg: 각도, rot: 첫 변의 방향, len: 변의 길이(%), lb: 각 표시, sz: w(보기용)·b(문제용)
  FIG.add('g412_ang', (deg, rot = 0, len = 100, lb = '', sz = 'w') => { deg = +deg; rot = +rot; const [W, H, cls] = SZ[sz] || SZ.w, d1 = dv(rot), d2 = dv(rot + deg), { L, V } = fit([d1, d2], W, H, 14, W * 0.62, +len / 100);
    return svg(W, H, mark(V, rot, rot + deg, lb, deg < 40 ? 24 : 15) + sg(V, ad(V, d1, L), 2.6) + sg(V, ad(V, d2, L), 2.6), cls); });
  // 이어 붙인 두 각 (a, b)
  FIG.add('g412_add', (a, b, rot) => { a = +a; b = +b; rot = +rot; const ds = [dv(rot), dv(rot + a), dv(rot + a + b)], { L, V } = fit(ds, 220, 170, 14, 140);
    return svg(220, 170, mark(V, rot, rot + a, String(a), 26) + mark(V, rot + a, rot + a + b, String(b), 34) + ds.map(u => sg(V, ad(V, u, L), 2.6)).join(''), 'big'); });
  // 한 직선을 똑같은 각 n개로 나눈 그림. 오른쪽에서 i번째 선에 ㄷ, i+k번째 선에 ㄱ
  FIG.add('g412_div', (n, i, k) => { n = +n; i = +i; k = +k; const V = [115, 110], Rr = 92; let b = '';
    for (let j = 0; j <= n; j++) b += sg(V, ad(V, dv(j * 180 / n), Rr), j % n ? 2 : 2.6);
    return svg(230, 136, b + `<circle cx="115" cy="110" r="3" fill="${OL}"/>` + lab([115, 125], 'ㄴ', 15, OL) + lab(ad(V, dv((i + k) * 180 / n), Rr + 12), 'ㄱ', 15, OL) + lab(ad(V, dv(i * 180 / n), Rr + 12), 'ㄷ', 15, OL), 'big'); });
  // 각도기. deg: 잴 각, side: in(안쪽 눈금 0 = 오른쪽에서 시작)·out(바깥쪽 눈금 0 = 왼쪽에서 시작)
  FIG.add('g412_pro', (deg, side) => { deg = +deg; const C = [135, 146], Rr = 112, t0 = side === 'out' ? 180 : 0, t1 = side === 'out' ? 180 - deg : deg; let tk = '', nm = '';
    const num = (t, r, v, fs) => { const p = ad(C, dv(t), r); return `<text x="${f1(p[0])}" y="${f1(p[1] + fs * 0.36)}" text-anchor="middle" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${fs}" fill="${OL}" stroke="#fff" stroke-width="2.2" paint-order="stroke" transform="rotate(${90 - t} ${f1(p[0])} ${f1(p[1])})">${v}</text>`; };
    for (let t = 0; t <= 180; t += 5) { tk += `M${P2(ad(C, dv(t), Rr))} L${P2(ad(C, dv(t), Rr - (t % 10 ? 5 : 9)))} `; if (t % 10 === 0) nm += num(t, Rr - 17, 180 - t, 7.5) + num(t, Rr - 31, t, 7); }
    return svg(270, 166, sg(C, ad(C, dv(t0), Rr + 16), 2.4) + sg(C, ad(C, dv(t1), Rr + 16), 2.4)
      + `<path d="M${C[0] - Rr} ${C[1]} A${Rr} ${Rr} 0 0 1 ${C[0] + Rr} ${C[1]} V${C[1] + 10} H${C[0] - Rr} Z" fill="#bfe3f7" fill-opacity="0.45" stroke="#3b8fd9" stroke-width="1.6"/>`
      + pa(tk, '#2a5f96', 0.9) + pa(`M${C[0] - Rr + 40} ${C[1]} H${C[0] + Rr - 40} M${C[0] - 36} ${C[1]} A36 36 0 0 1 ${C[0] + 36} ${C[1]} M${C[0]} ${C[1]} V${C[1] - 36}`, '#3b8fd9', 0.9) + nm + `<circle cx="${C[0]}" cy="${C[1]}" r="2.6" fill="${RED}"/>`, 'big'); });
  // 각에 각도기를 댄 모습 (눈금 숫자 없음). mode ok: 바르게, off: 꼭짓점이 중심에서 옆으로, tilt: 변이 밑금에서 벗어남, up: 꼭짓점이 중심보다 위, both: 둘 다 안 맞음
  FIG.add('g412_prs', (mode, deg, flip) => { deg = +deg; const C = [75, 98], Rr = 58, fx = p => +flip ? [150 - p[0], p[1]] : p, M = { ok: [0, 0, 0], off: [-22, 0, 0], tilt: [0, 0, 22], up: [0, -24, 0], both: [-20, -16, 18] }[mode] || [0, 0, 0];
    const V = [C[0] + M[0], C[1] + M[1]], len = mode === 'ok' || mode === 'tilt' ? 70 : 62; let tk = '';
    for (let t = 0; t <= 180; t += 10) tk += `M${P2(ad(C, dv(t), Rr))} L${P2(ad(C, dv(t), Rr - (t % 30 ? 6 : 10)))} `;
    return svg(150, 118, `<path d="M${C[0] - Rr} ${C[1]} A${Rr} ${Rr} 0 0 1 ${C[0] + Rr} ${C[1]} V${C[1] + 8} H${C[0] - Rr} Z" fill="#bfe3f7" fill-opacity="0.55" stroke="#3b8fd9" stroke-width="1.6"/>` + pa(tk, '#2a5f96', 1)
      + pa(`M${C[0] - Rr + 8} ${C[1]} H${C[0] + Rr - 8} M${C[0]} ${C[1] + 5} V${C[1] - 12}`, '#3b8fd9', 1.1) + sg(fx(V), fx(ad(V, dv(M[2]), len)), 2.6) + sg(fx(V), fx(ad(V, dv(M[2] + deg), len)), 2.6) + `<circle cx="${f1(fx(V)[0])}" cy="${f1(V[1])}" r="3.2" fill="${RED}"/>`, 'wide'); });
  // 삼각자의 ref° 각을 주어진 각(ref + dl°)에 겹친 그림
  FIG.add('g412_tsq', (ref, dl) => { ref = +ref; dl = +dl; const V = [48, 166], T3 = { 30: [[150, 0], [150, -86.6]], 45: [[124, 0], [124, -124]], 60: [[80, 0], [80, -138.6]], 90: [[116, 0], [0, -116]] }[ref] || [[124, 0], [124, -124]];
    const ps = [V, ad(V, T3[0]), ad(V, T3[1])], c = [(ps[0][0] + ps[1][0] + ps[2][0]) / 3, (ps[0][1] + ps[1][1] + ps[2][1]) / 3], inner = ps.map(p => [c[0] + (p[0] - c[0]) * 0.3, c[1] + (p[1] - c[1]) * 0.3]);
    return svg(220, 180, `<polygon points="${ps.map(p => `${f1(p[0])},${f1(p[1])}`).join(' ')}" fill="#9fd4f2" fill-opacity="0.55" stroke="#3b8fd9" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${inner.map(p => `${f1(p[0])},${f1(p[1])}`).join(' ')}" fill="#fff" stroke="#3b8fd9" stroke-width="1.4" stroke-linejoin="round"/>`
      + sg(V, ad(V, dv(0), 166), 2.8) + sg(V, ad(V, dv(ref + dl), 158), 2.8), 'big'); });
  // 부채. open: 펼친 각도, n: 부챗살 사이의 각의 수, col: 색 번호
  FIG.add('g412_fan', (open, n, col = 0) => { open = +open; n = +n; const Pp = [80, 92], r1 = 74, r0 = 24, t0 = 90 - open / 2, C2 = [['#ffd9a0', '#f59e2b'], ['#ffc4d6', '#e8627a'], ['#bfe3f7', '#3b8fd9'], ['#cdeeb8', '#4fae5a']][+col % 4]; let b = '';
    const a = ad(Pp, dv(t0), r1), z = ad(Pp, dv(t0 + open), r1), a0 = ad(Pp, dv(t0), r0), z0 = ad(Pp, dv(t0 + open), r0), lg = open > 180 ? 1 : 0;
    b += `<path d="M${P2(a0)} L${P2(a)} A${r1} ${r1} 0 ${lg} 0 ${P2(z)} L${P2(z0)} A${r0} ${r0} 0 ${lg} 1 ${P2(a0)} Z" fill="${C2[0]}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
    for (let j = 0; j <= n; j++) b += sg(Pp, ad(Pp, dv(t0 + j * open / n), r1), j % n ? 1.6 : 2.4, j % n ? C2[1] : OL);
    return svg(160, 104, b + `<circle cx="80" cy="92" r="4" fill="${C2[1]}" stroke="${OL}" stroke-width="1.6"/>`, 'wide'); });
  // 시계 (긴바늘은 12, 짧은바늘은 h)
  const clockBody = (cx, cy, r, h) => { let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="2.6"/>`;
    for (let i = 1; i <= 12; i++) { const u = dv(90 - i * 30); b += sg(ad([cx, cy], u, r * 0.9), ad([cx, cy], u, r * 0.99), i % 3 ? 1.2 : 2) + lab(ad([cx, cy], u, r * 0.74), i, r * 0.24, OL); }
    return b + sg([cx, cy], ad([cx, cy], dv(90 - h * 30), r * 0.42), 4, RED) + sg([cx, cy], [cx, cy - r * 0.64], 2.6, '#2a5f96') + `<circle cx="${cx}" cy="${cy}" r="3" fill="${OL}"/>`; };
  FIG.add('g412_clock', h => svg(110, 110, clockBody(55, 55, 50, +h), 'wide'));
  FIG.add('g412_clk4', (...hs) => svg(308, 98, hs.map((h, i) => lab([39 + i * 77, 10], '가나다라'[i], 15, OL) + clockBody(39 + i * 77, 60, 35, +h)).join(''), 'big'));
  // 각의 크기가 angs(시계 반대 방향 차례)인 다각형의 꼭짓점. 변의 길이는 가장 고르게 되는 것으로 골라요
  const build1 = (angs, rot) => { const n = angs.length, hd = []; let h = rot, best = null; angs.forEach((a, i) => { if (i) h += 180 - a; hd.push(h); });
    const U = hd.map(dv), CA = [0.35, 0.5, 0.65, 0.8, 1, 1.25, 1.55, 2, 2.8], A = U[n - 2], B = U[n - 1], det = A[0] * B[1] - A[1] * B[0];
    const tryL = fr => { const S = fr.reduce((s, l, i) => [s[0] + l * U[i][0], s[1] + l * U[i][1]], [0, 0]), x = (-S[0] * B[1] + S[1] * B[0]) / det, y = (-A[0] * S[1] + A[1] * S[0]) / det; if (!(x > 0.2 && y > 0.2)) return;
      const ls = [...fr, x, y], sc = Math.min(...ls) / Math.max(...ls); if (!best || sc > best.sc) best = { sc, ls }; };
    if (Math.abs(det) < 1e-6) return null;
    if (n === 3) tryL([1]); else if (n === 4) CA.forEach(c => tryL([1, c])); else CA.forEach(c => CA.forEach(e => tryL([1, c, e])));
    if (!best) return null; const pts = [[0, 0]]; for (let i = 0; i < n - 1; i++) pts.push(ad(pts[i], U[i], best.ls[i])); return { pts, hd, sc: best.sc }; };
  // 어느 두 변을 맞출지 바꿔 가며(꼭짓점을 돌려 가며) 가장 고른 모양을 골라요
  const build = (angs, rot) => { const n = angs.length; let best = null;
    for (let k = 0; k < n; k++) { let r = rot; for (let i = 1; i <= k; i++) r += 180 - angs[i]; const g = build1([...angs.slice(k), ...angs.slice(0, k)], r); if (g && (!best || g.sc > best.sc + 1e-9)) best = { sc: g.sc, pts: [...g.pts.slice(n - k), ...g.pts.slice(0, n - k)], hd: [...g.hd.slice(n - k), ...g.hd.slice(0, n - k)] }; }
    return best; };
  // 다각형을 (x0, y0)에서 시작하는 w×h 칸에 맞춰 그리고 각 표시를 붙여요
  const polyBody = (angs, labs, rot, x0, y0, w, h, fs = 13, pad = 9, auto = 0) => { let g = build(angs, rot); if (!g) return '';
    if (auto) { const sOf = q => { const X = q.pts.map(p => p[0]), Y = q.pts.map(p => p[1]); return Math.min((w - 2 * pad) / (Math.max(...X) - Math.min(...X)), (h - 2 * pad) / (Math.max(...Y) - Math.min(...Y))); };   // 보기용 작은 그림은 가장 크게 들어가는 방향으로 놓아요
      for (let k = 1; k < 6; k++) { const q = build(angs, rot + k * 30); if (q && sOf(q) > sOf(g) + 1e-6) g = q; } }
    const xs = g.pts.map(p => p[0]), ys = g.pts.map(p => p[1]), mx = Math.min(...xs), my = Math.min(...ys), bw = Math.max(...xs) - mx, bh = Math.max(...ys) - my;
    const s = Math.min((w - 2 * pad) / bw, (h - 2 * pad) / bh), pts = g.pts.map(p => [x0 + w / 2 + (p[0] - mx - bw / 2) * s, y0 + h / 2 + (p[1] - my - bh / 2) * s]);
    return poly(pts, '#f6fbff', 2.4) + pts.map((p, i) => mark(p, g.hd[i], g.hd[i] + angs[i], labs[i] || '', 13, fs)).join(''); };
  const nums = s => String(s).split('_').map(Number), strs = s => String(s === undefined ? '' : s).split('_');
  // 도형 한 개. angs: '70_60_50', labs: '70_□_r' (각 표시), rot: 돌린 각도, sz: w·b
  FIG.add('g412_poly', (angs, labs, rot = 0, sz = 'w') => { const [W, H, cls] = SZ[sz] || SZ.w, b = polyBody(nums(angs), strs(labs), +rot, 0, 0, W, H, sz === 'b' ? 14 : 13, 9, sz === 'b' ? 0 : 1); return b ? svg(W, H, b, cls) : ''; });
  // 도형 두 개 (각에 ㉠부터 차례로 글자를 붙여요)
  FIG.add('g412_two', (a1, a2, r1, r2) => { const A = nums(a1), B = nums(a2), x = polyBody(A, CIRC.slice(0, A.length), +r1, 0, 0, 124, 128), y = polyBody(B, CIRC.slice(A.length, A.length + B.length), +r2, 124, 0, 124, 128); return x && y ? svg(248, 128, x + y, 'big') : ''; });

  const rots = n => sample(range(0, 11), n).map(v => v * 30), LB = v => v === 90 ? 'r' : v;
  const pfig = (items, sz = 'b', rot = R(0, 11) * 30) => fg('g412_poly', items.map(v => v[0]).join('_'), items.map(v => v[1]).join('_'), rot, sz);
  const plain = (arr, rot) => pfig(arr.map(v => [v, v === 90 ? 'r' : '']), 'w', rot);
  const SQNOTE = ' (네모 표시가 있는 각은 직각이에요.)';
  Object.assign(T, {
    1: () => { const base = R(10, 22) * 5, big = base + R(5, 10) * 5, ws = sample(range(0, Math.floor((base - 30) / 10)).map(i => 15 + i * 10), 3), rs = rots(5), ls = shuffle([60, 70, 80, 90, 100]), ag = (v, i) => fg('g412_ang', v, rs[i], ls[i], 'a', 'w');
      return mk(`〈보기〉\n${ag(base, 4)}\n보기의 각보다 큰 각은 어느 것일까요?`, ag(big, 0), ws.map((v, i) => ag(v, i + 1)),
        `각의 크기는 변의 길이와 관계없이 두 변이 벌어진 정도로 비교해요. 보기의 각은 ${d(base)}이고, 두 변이 그보다 더 많이 벌어진 각은 ${d(big)}인 각 하나뿐이에요. 나머지는 ${list(ws)}로 보기보다 작아요.`); },
    2: () => { const ns = sample(range(3, 8), 4), cs = shuffle([0, 1, 2, 3]), big = Math.random() < 0.6, best = big ? Math.max(...ns) : Math.min(...ns), ai = ns.indexOf(best), opt = i => fg('g412_fan', ns[i] * 20, ns[i], cs[i]);
      return mk(`부챗살과 부챗살이 이루는 각의 크기가 모두 같은 부채 4개를 펼쳤어요. 벌어진 정도가 가장 ${big ? '큰' : '작은'} 부채는 어느 것일까요?`, opt(ai), [0, 1, 2, 3].filter(i => i !== ai).map(opt),
        `가장 작은 각 한 개의 크기가 같으므로 작은 각의 개수가 ${big ? '많을수록 더 크게' : '적을수록 더 작게'} 벌어져요. 부채마다 작은 각을 세어 보면 ${ns.join('개, ')}개이고, 작은 각이 ${best}개인 부채가 가장 ${big ? '크게' : '작게'} 벌어졌어요.`); },
    6: () => { const x = pick(range(2, 16).filter(v => v !== 9)) * 10, s = pick(['in', 'out']), nm = s === 'in' ? '안쪽' : '바깥쪽';
      return mk(`각의 꼭짓점에 각도기의 중심을 맞추고 각도를 재었어요. 각도를 바르게 읽은 것은 어느 것일까요?\n${fg('g412_pro', x, s)}`, d(x), [180 - x, ...shuffle([x + 10, x - 10, 190 - x, 170 - x].filter(v => v > 0 && v < 180))].map(d),
        `각의 한 변이 각도기의 밑금에 맞춰져 있을 때, 그 변이 가리키는 0에서 시작하는 쪽의 눈금을 읽어요. 한 변이 ${nm} 눈금 0을 가리키므로 ${nm} 눈금을 읽으면 ${d(x)}예요. 다른 쪽 눈금 ${J(180 - x, '을', '를')} 읽으면 안 돼요.`); },
    7: () => { const ds = sample(range(4, 13), 4).map(v => v * 10), ms = ['ok', ...sample(['off', 'tilt', 'up', 'both'], 3)], f = i => fg('g412_prs', ms[i], ds[i], R(0, 1));
      return mk('각도기로 각도를 재고 있어요. 각도를 바르게 잰 것은 어느 것일까요? (빨간 점은 각의 꼭짓점이에요.)', f(0), [1, 2, 3].map(f),
        '각도를 잴 때에는 각의 꼭짓점에 각도기의 중심을 맞추고, 각의 한 변에 각도기의 밑금을 맞춰요. 꼭짓점이 중심에서 벗어나 있거나 변이 밑금과 어긋나 있으면 바르게 잴 수 없어요.'); },
    8: () => { const t = pick([30, 45, 60, 120, 135, 150]), ws = sample([15, 30, 45, 60, 90, 120, 135, 150, 165].filter(v => Math.abs(v - t) >= 30), 3), rs = rots(4), ag = (v, i) => fg('g412_ang', v, rs[i], 100, LB(v) === 'r' ? 'r' : 'a', 'w');
      const why = { 30: '직각(90°)을 똑같이 셋으로 나눈 것 중의 하나', 45: '직각(90°)의 절반', 60: '직각(90°)을 똑같이 셋으로 나눈 것 중의 둘', 120: '직각(90°)보다 30°만큼 더 벌어진 각', 135: '직각(90°)에 직각의 절반(45°)을 더한 각', 150: '일직선(180°)보다 30°만큼 덜 벌어진 각' }[t];
      return mk(`다음 중 각도가 ${d(t)}인 것은 어느 것일까요?`, ag(t, 0), ws.map((v, i) => ag(v, i + 1)), `${d(t)}는 ${why}이에요. 각도기로 재어 보면 나머지 각은 ${list(ws)}예요.`); },
    9: () => { const r = Math.random(), v = r < 0.42 ? R(3, 14) * 5 : r < 0.57 ? 90 : R(22, 33) * 5, k = kind(v);
      const E = { '예각': `주어진 각은 ${d(v)}로, 0°보다 크고 직각(90°)보다 작으므로 예각이에요.`, '직각': '네모 표시가 있는 각은 90°인 직각이에요.', '둔각': `주어진 각은 ${d(v)}로, 직각(90°)보다 크고 180°보다 작으므로 둔각이에요.` };
      return mk(`${fg('g412_ang', v, R(0, 23) * 15, 100, v === 90 ? 'r' : 'a', 'b')}\n주어진 각은 무엇일까요?`, k, ['예각', '직각', '둔각', '예각, 직각, 둔각 중 어느 것도 아니에요'], E[k]); },
    10: () => { const ac = Math.random() < 0.5, as = sample(range(2, 7), 2).map(v => v * 10 + R(0, 1) * 5), os = sample(range(11, 16), 2).map(v => v * 10 + R(0, 1) * 5), rs = rots(4), ag = (v, i) => fg('g412_ang', v, rs[i], 100, v === 90 ? 'r' : 'a', 'w');
      return ac ? mk('다음 중 예각은 어느 것일까요?', ag(as[0], 0), [ag(90, 1), ag(os[0], 2), ag(os[1], 3)], `0°보다 크고 직각(90°)보다 작은 각이 예각이에요. 두 변이 직각보다 적게 벌어진 ${d(as[0])}인 각이 예각이에요. 나머지는 90°, ${list(os)}예요.`)
        : mk('다음 중 둔각은 어느 것일까요?', ag(os[0], 0), [ag(90, 1), ag(as[0], 2), ag(as[1], 3)], `직각(90°)보다 크고 180°보다 작은 각이 둔각이에요. 두 변이 직각보다 많이 벌어진 ${d(os[0])}인 각이 둔각이에요. 나머지는 90°, ${list(as)}예요.`); },
    11: () => { const ac = Math.random() < 0.6, f = h => fg('g412_clock', h), h = pick(ac ? ACUTE : OBTUSE), ws = sample([...(ac ? OBTUSE : ACUTE), ...RIGHT, 6], 3);
      return mk(`다음 중 시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 ${ac ? '예각' : '둔각'}인 것은 어느 것일까요?`, f(h), ws.map(f),
        ac ? `0°보다 크고 직각보다 작은 각을 예각이라고 해요. ${h}시에는 두 바늘이 3시(직각)일 때보다 적게 벌어져 있으므로 예각이에요. 나머지 시계는 ${ws.join('시, ')}시예요.` : `직각보다 크고 180°보다 작은 각을 둔각이라고 해요. ${h}시에는 두 바늘이 3시(직각)일 때보다 많이 벌어지고 6시(180°)일 때보다 적게 벌어져 있으므로 둔각이에요. 나머지 시계는 ${ws.join('시, ')}시예요.`); },
    12: () => { const hs = [pick(ACUTE), pick(RIGHT), pick(OBTUSE), 6], L = shuffle(['가', '나', '다', '라']), [A, B, O, S] = L, pr = (x, y, z) => `예각: ${x}, 직각: ${y}, 둔각: ${z}`;
      const rows = hs.map((h, i) => [L[i], h]).sort((p, q) => p[0] < q[0] ? -1 : 1);
      return mk(`${fg('g412_clk4', ...rows.map(v => v[1]))}\n시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 예각, 직각, 둔각인 것을 바르게 짝 지은 것은 어느 것일까요?`, pr(A, B, O),
        shuffle([pr(A, B, S), pr(O, B, A), pr(B, A, O), pr(A, S, O), pr(S, B, O), pr(O, B, S)]),
        `${A}(${hs[0]}시)는 직각보다 작게 벌어져 예각, ${B}(${hs[1]}시)는 직각, ${O}(${hs[2]}시)는 직각보다 크고 180°보다 작아 둔각이에요. ${S}(6시)는 180°예요.`); },
    13: () => { const n = pick([4, 5, 5]); let a = n === 4 ? [90, 60, 120, 90] : [90, 110, 140, 110, 90];
      for (let t = 0; t < 200; t++) { const b = n === 4 ? angles(4, 360, 50, 150) : angles(5, 540, 60, 150); if (b.some(v => v > 90) && b.every(v => v === 90 || Math.abs(v - 90) >= 20)) { a = b; break; } }
      const ob = a.filter(v => v > 90), cnt = ob.length;
      return mk(`${pfig(a.map(v => [v, v === 90 ? 'r' : '']))}\n도형의 안쪽에 있는 둔각은 모두 몇 개일까요?${a.includes(90) ? SQNOTE : ''}`, `${cnt}개`, near(cnt, 0, 5).map(v => `${v}개`),
        `직각(90°)보다 크고 180°보다 작은 각이 둔각이에요. 이 ${POLY[n]}의 각은 ${list(a)}이고, 그중 둔각은 ${list(ob)}로 모두 ${cnt}개예요.`); },
    14: () => { const a = R(11, 14) * 5, b = R(11, 14) * 5, ok = shuffle([a, b, 180 - a - b]), x = R(6, 12) * 5, o = R(22, 26) * 5, p = R(4, (180 - o) / 5 - 4) * 5, q = R(22, 26) * 5, rs = rots(4);
      const w = sample([[[90, 90, 90, 90], '네 각이 모두 직각인 사각형'], [shuffle([90, x, 90 - x]), '직각이 있는 삼각형'], [shuffle([o, p, 180 - o - p]), '둔각이 있는 삼각형'], [[108, 108, 108, 108, 108], '다섯 각이 모두 둔각인 오각형'], [[q, 180 - q, q, 180 - q], '둔각이 2개 있는 사각형'], [[90, 90, q, 180 - q], '직각과 둔각이 있는 사각형']], 3);
      return mk(`예각으로만 이루어져 있는 도형은 어느 것일까요?${w.some(v => v[0].includes(90)) ? SQNOTE : ''}`, plain(ok, rs[0]), w.map((v, i) => plain(v[0], rs[i + 1])), `0°보다 크고 직각(90°)보다 작은 각이 예각이에요. 세 각이 ${list(ok)}인 삼각형은 모든 각이 90°보다 작아요. 나머지 도형은 ${w.map(v => v[1]).join(', ')}이에요.`); },
    15: () => { const ref = pick([30, 45, 60, 90]), small = Math.random() < 0.5, ans = small ? ref - 5 : ref + 5;
      const w = small ? [ref + 5, ref + 10, ref + 20, ref + 30] : [ref - 5, ref - 10, ref - 20, ref - 25];
      return mk(`삼각자의 ${d(ref)}인 각을 주어진 각에 겹쳐 보았어요. 주어진 각을 가장 잘 어림한 것은 어느 것일까요?\n${fg('g412_tsq', ref, small ? -5 : 5)}`, `약 ${d(ans)}`, sample(w, 3).map(v => `약 ${d(v)}`),
        `주어진 각의 한 변이 삼각자의 ${small ? '안쪽에 있으므로' : '바깥쪽으로 조금 나와 있으므로'} 주어진 각은 삼각자의 ${d(ref)}보다 조금 ${small ? '작아요' : '커요'}. 그래서 약 ${d(ans)}로 어림할 수 있어요.`); },
    16: () => { const t = pick([20, 40, 50, 85, 95, 130, 140, 160]), ws = sample([15, 45, 75, 105, 135, 165].filter(v => Math.abs(v - t) >= 25), 3), rs = rots(4), nm = pick(NAMES), ag = (v, i) => fg('g412_ang', v, rs[i], 100, '', 'w');
      return mk(`${J(nm, '이', '가')} 각도기 없이 여러 가지 각을 그렸어요. 다음 중 ${d(t)}에 가장 가깝게 그린 각은 어느 것일까요?`, ag(t, 0), ws.map((v, i) => ag(v, i + 1)),
        `직각은 90°, 직각의 절반은 45°, 일직선은 180°예요. 이것과 견주어 보면 ${d(t)}에 가장 가까운 각을 찾을 수 있어요. 각도기로 재어 보면 나머지 각은 ${list(ws)}예요.`); },
    17: () => { const K = [['직각의 절반쯤', [40, 50], [10, 90, 120, 150, 170]], ['직각보다 조금 작게', [80], [20, 40, 110, 140, 170]], ['직각보다 조금 크게', [100, 110], [20, 50, 80, 150, 170]], ['직각과 일직선의 한가운데쯤', [130, 140], [30, 60, 90, 180]], ['거의 일직선이 되게', [170], [60, 90, 100, 130]]];
      const [desc, es, ws] = pick(K), e = pick(es), m = e + R(0, 6) - 3, pr = (v, u) => `(가) ${v}, (나) ${u}`;
      return mk(`부채의 벌어진 정도를 어림하고 각도기로 재어 보았어요.\n${fg('g412_fan', m, Math.max(2, Math.round(m / 18)), R(0, 3))}\n「어림한 각도: 약 (가)°, 각도기로 잰 각도: (나)°」\n(가), (나)에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, pr(e, m), sample(ws, 3).map(v => pr(v, v === 180 ? 180 - R(0, 3) : v + R(0, 6) - 3)),
        `직각은 90°, 일직선은 180°예요. 부채는 ${desc} 펼쳐져 있으므로 약 ${d(e)}로 어림할 수 있고, 각도기로 재어 보면 어림한 각도와 가까운 ${d(m)}가 나와요.`); },
    18: () => { const a = R(5, 16) * 5, b = pick(range(5, 16).filter(v => v * 5 !== a && v * 5 + a <= 170)) * 5, s = a + b, nm = pick(NAMES), right = Math.random() < 0.4;
      const cl = right ? s : pick([s - 10, s + 10, s - 5, s + 5, Math.abs(a - b)]), no = v => `잘못 구했어요. 합은 ${d(v)}예요.`, others = [s - 10, s + 10, s - 5, s + 5, s + 20].filter(v => v !== cl);
      return mk(`${fg('g412_add', a, b, R(0, Math.floor((180 - s) / 10)) * 10)}\n${J(nm, '이', '가')} 그림을 보고 두 각도의 합을 「${d(cl)}」라고 구했어요. 바르게 구했을까요?`, right ? '바르게 구했어요.' : no(s),
        right ? sample(others, 3).map(no) : ['바르게 구했어요.', ...sample(others, 2).map(no)], `각도의 합은 자연수의 덧셈과 같은 방법으로 계산하고 °를 붙여요. ${d(a)} + ${d(b)} = ${d(s)}${right ? '이므로 바르게 구했어요.' : `인데 ${d(cl)}라고 했으므로 잘못 구했어요.`}`); },
    19: () => { const a = R(5, 17) * 5, ans = a * 2, ws = shuffle([a, ans + 20, ans - 20, a + 25, ans + 10, ans - 10].filter(v => v !== ans && v >= 25 && v <= 175)), rs = rots(5), ag = (v, i, sz) => fg('g412_ang', v, rs[i], 100, LB(v), sz);
      return mk(`${ag(a, 4, 'b')}\n위의 각의 크기의 2배인 각은 어느 것일까요?${[ans, ...ws.slice(0, 3)].includes(90) ? SQNOTE : ''}`, ag(ans, 0, 'w'), [...new Set(ws)].slice(0, 3).map((v, i) => ag(v, i + 1, 'w')), `주어진 각의 크기는 ${d(a)}이므로 ${d(a)} + ${d(a)} = ${d(ans)}인 각을 찾아요.`); },
    22: () => { const n = pick([3, 4, 5, 6, 9, 10, 12]), u = 180 / n, k = R(2, n - 1), ans = u * k, i = R(0, n - k);
      return mk(`한 직선을 크기가 똑같은 각 ${n}개로 나누었어요. 각 ㄱㄴㄷ의 크기는 몇 도일까요?\n${fg('g412_div', n, i, k)}`, d(ans),
        shuffle([u, u * (k + 1), u * (k - 1), 180 - ans, ans + 10, ans - 10, k * 10, ans + 5].filter(v => v > 0 && v <= 180)).map(d),
        `한 직선이 이루는 각의 크기는 180°이므로 작은 각 한 개는 180° ÷ ${n} = ${d(u)}예요. 각 ㄱㄴㄷ은 작은 각 ${k}개로 이루어져 있으므로 ${d(u)} × ${k} = ${d(ans)}예요.`); },
    25: () => { const a = R(6, 20) * 5, b = R(6, 30 - a / 5) * 5, ans = 180 - a - b;
      return mk(`${pfig(shuffle([[a, a], [b, b], [ans, '□']]))}\n삼각형에서 □로 나타낸 각의 크기는 몇 도일까요?`, d(ans), shuffle([ans + 10, ans - 10, a + b, 180 - a, 180 - b, 360 - a - b, ans + 20].filter(v => v > 0)).map(d),
        `삼각형의 세 각의 크기의 합은 180°예요. 180° - ${d(a)} - ${d(b)} = ${d(ans)}`); },
    26: () => { const a = R(8, 22) * 5, ans = 180 - a, p = R(6, ans / 5 - 6) * 5;
      return mk(`${pfig(shuffle([[a, a], [p, '㉠'], [ans - p, '㉡']]))}\n삼각형에서 ㉠과 ㉡의 각도의 합은 몇 도일까요?`, d(ans), shuffle([a, 180, 360 - a, ans + 10, ans - 10, ans + 20, ans - 20].filter(v => v > 0)).map(d),
        `삼각형의 세 각의 크기의 합은 180°예요. ${d(a)} + ㉠ + ㉡ = 180°이므로 ㉠ + ㉡ = 180° - ${d(a)} = ${d(ans)}예요.`); },
    27: () => { const k = R(0, 3), q4 = () => angles(4, 360, 65, 115), t3 = () => angles(3, 180, 45, 80), X = k === 2 ? t3() : q4(), Y = k === 3 ? t3() : q4(), ex = (arr, o) => arr.map((_, i) => CIRC[o + i]).join(' + ');
      const [ans, e] = k <= 1 ? ['=', '사각형의 모양과 크기에 관계없이 네 각의 크기의 합은 360°로 같아요.'] : k === 2 ? ['<', '삼각형의 세 각의 크기의 합은 180°, 사각형의 네 각의 크기의 합은 360°이므로 사각형 쪽이 더 커요.'] : ['>', '사각형의 네 각의 크기의 합은 360°, 삼각형의 세 각의 크기의 합은 180°이므로 사각형 쪽이 더 커요.'];
      return mk(`${fg('g412_two', X.join('_'), Y.join('_'), R(0, 11) * 30, R(0, 11) * 30)}\n「(${ex(X, 0)}) ○ (${ex(Y, X.length)})」\n○ 안에 알맞은 기호는 어느 것일까요?`, ans, ['>', '=', '<', '도형을 직접 재어 보기 전에는 알 수 없어요'], `왼쪽 도형은 ${POLY[X.length]}, 오른쪽 도형은 ${POLY[Y.length]}이에요. ${e}`); },
    28: () => { const mkS = n => n === 3 ? angles(3, 180, 40, 100) : angles(4, 360, 60, 130), ns = shuffle([3, 3, 4, 4]), good = ns.slice(0, 3).map(mkS), real = mkS(ns[3]), b = [...real], i = R(0, b.length - 1), rs = rots(4); b[i] += pick(ns[3] === 3 ? [-10, 10, -5, 5] : [-10, -20, -5]);
      const S = b.length === 3 ? 180 : 360, f = (re, sh, rot) => fg('g412_poly', re.join('_'), sh.map((v, j) => v === 90 && re[j] === 90 ? 'r' : v).join('_'), rot, 'w');
      return mk(`삼각형과 사각형의 각의 크기를 잘못 나타낸 것은 어느 것일까요?${good.some(g => g.includes(90)) || real.some((v, j) => v === 90 && b[j] === 90) ? SQNOTE : ''}`, f(real, b, rs[0]), good.map((g, j) => f(g, g, rs[j + 1])), `삼각형의 세 각의 크기의 합은 180°, 사각형의 네 각의 크기의 합은 360°예요. ${plus(b)} = ${d(sum(b))}로 ${d(S)}가 아니므로 잘못 나타냈어요.`); },
    29: () => { const xs = sample(range(11, 20), 4).map(v => v * 5), ns = shuffle([3, 3, 4, 4]), big = Math.max(...xs), rs = rots(4);
      const S = xs.map((x, i) => { const n = ns[i], tot = (n === 3 ? 180 : 360) - x; let rest;
        if (n === 3) { const p = R(8, tot / 5 - 8) * 5; rest = [p, tot - p]; } else rest = Math.random() < 0.4 ? [90, 90, tot - 180] : angles(3, tot, 60, 140);
        return { x, sq: rest.includes(90), fig: pfig(shuffle([...rest.map(v => [v, LB(v)]), [x, '㉠']]), 'w', rs[i]), calc: `${n === 3 ? 180 : 360}° - ${rest.map(d).join(' - ')} = ${d(x)}` }; });
      const A = S.find(o => o.x === big), others = S.filter(o => o !== A);
      return mk(`다음 도형 중 ㉠의 각도가 가장 큰 것은 어느 것일까요?${S.some(o => o.sq) ? SQNOTE : ''}`, A.fig, others.map(o => o.fig), `삼각형은 180°, 사각형은 360°에서 나머지 각을 빼요. ㉠이 가장 큰 도형은 ${A.calc}예요. 나머지 도형의 ㉠은 ${list(others.map(o => o.x))}예요.`); },
    30: () => { let F = [90, 90, 90, 90]; for (let t = 0; t < 50; t++) { F = Math.random() < 0.5 ? [90, ...angles(3, 270, 60, 130)] : angles(4, 360, 60, 130); if (F[0] !== F[1]) break; }
      const [b, a, p, q] = F, ans = p + q;
      return mk(`${pfig(shuffle([[a, LB(a)], [b, LB(b)], [p, '㉠'], [q, '㉡']]))}\n사각형에서 ㉠과 ㉡의 각도의 합은 몇 도일까요?${a === 90 || b === 90 ? SQNOTE : ''}`, d(ans), shuffle([a + b, 360 - a, 360 - b, 180, ans + 10, ans - 10, 180 - a, ans - 20].filter(v => v > 0 && v <= 360)).map(d),
        `사각형의 네 각의 크기의 합은 360°이므로 ${d(a)} + ${d(b)} + ㉠ + ㉡ = 360°예요. ㉠ + ㉡ = 360° - ${d(a)} - ${d(b)} = ${d(ans)}`); }
  });
  const META = { 1: ['각의 크기 비교', 90], 2: ['각의 크기 비교', 95], 3: ['각도 알아보기', 81], 4: ['각도 알아보기', 75], 5: ['각도기의 각도 읽기', 93], 6: ['각도기의 각도 읽기', 84], 7: ['각도기를 이용하여 각도 재어 보기', 92], 8: ['각도기를 이용하여 각도 재어 보기', 82], 9: ['예각과 둔각 알아보기', 93], 10: ['예각과 둔각 알아보기', 95],
    11: ['시계에서 예각, 둔각 찾기', 94], 12: ['시계에서 예각, 둔각 찾기', 89], 13: ['도형에서 예각, 둔각 찾기', 82], 14: ['도형에서 예각, 둔각 찾기', 89], 15: ['각도 어림하기', 74], 16: ['각도 어림하기', 86], 17: ['각도 어림하여 실생활 문제 해결하기', 88], 18: ['각도의 합', 92], 19: ['각도의 합', 91], 20: ['각도의 차', 81],
    21: ['각도의 차', 85], 22: ['똑같이 나누어진 각에서 각도 구하기', 81], 23: ['삼각형의 세 각의 크기의 합 알아보기', 80], 24: ['삼각형의 세 각의 크기의 합 알아보기', 91], 25: ['삼각형에서 모르는 각의 크기 구하기', 84], 26: ['삼각형에서 모르는 각의 크기 구하기', 91], 27: ['사각형의 네 각의 크기의 합 알아보기', 87], 28: ['사각형의 네 각의 크기의 합 알아보기', 80], 29: ['사각형에서 모르는 각의 크기 구하기', 69], 30: ['사각형에서 모르는 각의 크기 구하기', 87] };
  return C.unit({ unit: '각도', key: '4-1-1', max: 360, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_1_2;
