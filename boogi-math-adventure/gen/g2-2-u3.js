// 스쿨 go 문제 생성기 — 초2 2학기 3단원 「길이 재기」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 03. 길이 재기」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 길이는 「4m 23cm」처럼 써요. m는 미터, cm는 센티미터로 읽으므로 조사는 받침 없는 꼴(는/를/가/예요)로 붙여요.
const GEN_2_2_3 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, THINGS, rep, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const L = (m, c) => c ? (m ? `${m}m ${c}cm` : `${c}cm`) : `${m}m`;   // 4m 23cm
  const P = (m, c) => `${m}, ${c}`;   // □ 두 개에 들어갈 수
  // 합·차의 오답: m를 1 틀리거나 cm를 10 틀린 것
  const offs = (m, c, f) => shuffle([[m + 1, c], [m - 1, c], [m, c + 10], [m, c - 10], [m + 1, c + 10], [m - 1, c - 10], [m + 1, c - 10]]).concat([[m + 2, c], [m + 2, c + 10]]).filter(([x, y]) => x >= 1 && y >= 1 && y <= 99).map(([x, y]) => f(x, y));
  // 받아올림이 없는 합: big이면 m의 합이 10 이상
  const addN = big => { let a, c; if (big) { a = R(3, 9); c = R(10 - a, 9); } else { a = R(1, 7); c = R(1, 8 - a); } const b = R(10, 80), d = R(10, 99 - b - 1); return { a, b, c, d, m: a + c, s: b + d }; };
  // 받아내림이 없는 차
  const subN = () => { const a = R(4, 9), c = R(1, a - 1), b = R(25, 99), d = R(10, b - 2); return { a, b, c, d, m: a - c, s: b - d }; };
  const addEx = v => `m는 m끼리, cm는 cm끼리 더해요. ${v.a}m + ${v.c}m = ${v.m}m, ${v.b}cm + ${v.d}cm = ${v.s}cm이므로 ${L(v.m, v.s)}예요.`;
  const subEx = v => `m는 m끼리, cm는 cm끼리 빼요. ${v.a}m − ${v.c}m = ${v.m}m, ${v.b}cm − ${v.d}cm = ${v.s}cm이므로 ${L(v.m, v.s)}예요.`;

  const addCalc = big => () => { const v = addN(big);
    return mk(`${L(v.a, v.b)} + ${L(v.c, v.d)}\n${big ? '길이의 합을 바르게 구한 것은 어느 것일까요?' : '위 식을 바르게 계산한 것은 어느 것일까요?'}`, L(v.m, v.s), offs(v.m, v.s, L), addEx(v)); };
  const addBlank = big => () => { const v = addN(big);
    return mk(`${L(v.a, v.b)} + ${L(v.c, v.d)} = □m □cm\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, P(v.m, v.s), offs(v.m, v.s, P), addEx(v)); };
  const subCm = () => { const v = subN();
    return mk(`${L(v.a, v.b)} − ${L(v.c, v.d)} = ${v.m}m □cm\n□ 안에 알맞은 수는 얼마일까요?`, v.s, [...shuffle([v.s + 10, v.s - 10, v.b + v.d, v.s + 20, v.s - 20]), v.s + 6, v.s + 4, v.s + 30].filter(x => x >= 1 && x <= 198), `${v.a}m − ${v.c}m = ${v.m}m, ${v.b}cm − ${v.d}cm = ${v.s}cm예요. 그래서 ${L(v.a, v.b)} − ${L(v.c, v.d)} = ${L(v.m, v.s)}예요.`); };
  const subCalc = () => { const v = subN();
    return mk(`${L(v.a, v.b)} − ${L(v.c, v.d)}\n위 식을 바르게 계산한 것은 어느 것일까요?`, L(v.m, v.s), offs(v.m, v.s, L), subEx(v)); };
  const lineQ = () => { const v = subN(), left = Math.random() < 0.5, known = L(v.c, v.d), pic = left ? `|―― ${known} ――|―― □m □cm ――|` : `|―― □m □cm ――|―― ${known} ――|`;
    return mk(`|←―――― ${L(v.a, v.b)} ――――→|\n${pic}\n전체 길이가 ${L(v.a, v.b)}인 곧은 선을 두 부분으로 나누었어요. ${left ? '왼쪽' : '오른쪽'} 부분이 ${known}일 때, □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, P(v.m, v.s), offs(v.m, v.s, P), `전체 길이에서 ${left ? '왼쪽' : '오른쪽'} 부분의 길이를 빼요. ${L(v.a, v.b)} − ${known} = ${L(v.m, v.s)}예요.`); };

  // 어림: 1m보다 짧은 것 / 긴 것
  const SHORT = ['연필의 길이', '공책의 세로 길이', '숟가락의 길이', '지우개의 길이', '컴퓨터 모니터의 가로 길이', '수학책의 긴 쪽의 길이', '클립의 길이', '내 한 뼘의 길이', '필통의 길이', '젓가락의 길이', '내 한 팔의 길이', '리코더의 길이', '내 신발의 길이'];
  const LONG = ['교실문의 높이', '어머니의 키', '교실의 가로 길이', '운동장 한 바퀴의 길이', '기차의 길이', '학교 건물의 높이', '교실 칠판의 가로 길이', '가로등의 높이', '아파트의 높이', '버스의 길이', '트럭의 높이', '방문의 높이'];
  // 내 양팔 사이의 길이(내 키와 비슷해요)보다 짧은 것 / 긴 것
  const ARM_S = ['내 바지의 길이', '책가방의 길이', '배드민턴 채의 길이', '컴퓨터 모니터의 가로 길이', '리코더의 길이', '내 신발의 길이', '수학책의 긴 쪽의 길이', '필통의 길이', '자전거의 높이'];
  const ARM_L = ['트럭의 높이', '방문의 높이', '냉장고의 높이', '장롱의 긴 쪽의 길이', '줄넘기 줄의 길이', '버스의 길이', '교실 칠판의 가로 길이', '가로등의 높이', '교실의 가로 길이'];

  const T = {
    1: () => { const n = R(2, 9), ok = pick([`숫자 ${J(n, '을', '를')} 크게 쓰고, m는 숫자보다 작게 써요.`, `m를 숫자 ${n}보다 작게, 숫자 바로 뒤에 써요.`]);
      return mk(`「${n}m」를 바르게 쓰는 방법은 어느 것일까요?`, ok, shuffle([`숫자 ${J(n, '을', '를')} 작게 쓰고, m는 숫자보다 크게 써요.`, `m를 먼저 쓰고, 숫자 ${J(n, '을', '를')} 그 뒤에 써요.`, `숫자 ${n}의 바로 위쪽에 m를 써요.`, `m를 n처럼 산을 하나만 그려서 써요.`, `m를 h처럼 한쪽을 위로 길게 올려서 써요.`]), `${n}m를 쓸 때 단위 m는 숫자보다 작게, 숫자 뒤에 써요.`); },
    2: () => { const n = R(1, 9);
      return mk(`「${n} 미터」를 바르게 쓴 것은 어느 것일까요?`, `${n}m`, shuffle([`m${n}`, `${n}cm`, `${n}n`, `${n}h`, `cm${n}`]), `${n} 미터는 숫자 ${n} 뒤에 m를 붙여 ${n}m라고 써요.`); },
    3: () => { const n = R(2, 9);
      return mk(`${n * 100}cm = □m\n□ 안에 알맞은 수는 어느 것일까요?`, n, [...near(n, 1, 9), n * 10], `1m = 100cm이므로 ${n * 100}cm는 100cm가 ${n}개 있는 것이에요. 그래서 ${n * 100}cm = ${n}m예요.`); },
    4: () => { const [a, b] = sample(range(2, 9), 2);
      return mk(`${a}m = □cm      ${b * 100}cm = □m\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, P(a * 100, b), shuffle([P(a * 10, b), P(a * 100, b * 10), P(a * 10, b * 10), P(a * 10, b * 100), P(a, b)]), `1m = 100cm임을 이용해요. ${a}m = ${a * 100}cm이고, ${b * 100}cm = ${b}m예요.`); },
    5: () => { const m = R(2, 9), c = pick(range(11, 99).filter(v => v % 10)), f = (x, y) => `${x}미터 ${y}센티미터`;
      return mk(`「${L(m, c)}」를 바르게 읽은 것은 어느 것일까요?`, f(m, c), shuffle([f(m - 1, c), f(m, Math.floor(c / 10)), f(m, c * 10), f(m * 10, c), f(c, m)]), `m는 미터, cm는 센티미터라고 읽어요. ${L(m, c)}는 ${f(m, c)}라고 읽어요.`); },
    6: () => { const nm = pick(NAMES), c = R(2, 9) * 5;
      return mk(`${nm}: "내 키는 1m보다 ${c}cm 더 커요."\n${nm}의 키를 바르게 읽은 것은 어느 것일까요?`, `1미터 ${c}센티미터`, shuffle([`${100 + c}미터`, `${c}미터 1센티미터`, `${c}센티미터`, `10미터 ${c}센티미터`, `1센티미터 ${c}미터`]), `${nm}의 키는 1m보다 ${c}cm 더 크므로 1m ${c}cm이고, 1미터 ${c}센티미터라고 읽어요.`); },
    7: () => { const [a, a1, a2, a3] = sample(range(2, 9), 4), t = R(1, 9), u = R(1, 9);
      const ok = pick([`${L(a, t * 10 + u)} = ${a * 100 + t * 10 + u}cm`, `${L(a, u)} = ${a * 100 + u}cm`, `${a * 100 + t * 10 + u}cm = ${L(a, t * 10 + u)}`, `${L(a, t * 10)} = ${a * 100 + t * 10}cm`, `${a * 100 + u}cm = ${L(a, u)}`]);
      const W = [x => { return [`${x * 100}m = ${x}cm`, `${x * 100}cm = ${x}m`]; },
        x => { const v = R(1, 9); return [`${L(x, v)} = ${x * 10 + v}cm`, `${L(x, v)} = ${x * 100 + v}cm`]; },
        x => { const p = R(1, 9), v = R(1, 9); return [`${x * 100 + p * 10 + v}cm = ${L(x, v)}`, `${x * 100 + p * 10 + v}cm = ${L(x, p * 10 + v)}`]; },
        x => { const v = R(1, 9); return [`${x * 100 + v}cm = ${L(x * 10, v)}`, `${x * 100 + v}cm = ${L(x, v)}`]; },
        x => { const p = R(1, 9); return [`${L(x, p * 10)} = ${x * 10 + p}cm`, `${L(x, p * 10)} = ${x * 100 + p * 10}cm`]; },
        x => { const p = R(1, 9), v = R(1, 9); return [`${x * 100 + p * 10 + v}cm = ${L(x * 10 + p, v)}`, `${x * 100 + p * 10 + v}cm = ${L(x, p * 10 + v)}`]; }];
      const ws = sample(W, 3).map((f, i) => f([a1, a2, a3][i]));
      return mk('길이를 바르게 나타낸 것은 어느 것일까요?', ok, ws.map(w => w[0]), `1m = 100cm이므로 ${ok}가 맞아요. 나머지는 ${ws.map(w => w[1]).join(', ')}로 고쳐야 해요.`); },
    8: () => { const ok = pick(SHORT), ws = sample(LONG, 3);
      return mk('다음 중 100cm보다 짧은 것은 어느 것일까요?', ok, ws, `100cm는 1m예요. ${ok}는 1m보다 짧아서 cm로 나타내요.`); },
    9: () => { const s = sample(SHORT, 4), l = sample(LONG, 4), ok = `${s[0]}, ${s[1]}`;
      return mk('다음 중 1m가 안 된다고 생각되는 것끼리 짝 지은 것은 어느 것일까요?', ok, shuffle([`${s[2]}, ${l[0]}`, `${l[1]}, ${s[3]}`, `${l[2]}, ${l[3]}`]), `cm로 나타내는 것을 찾아요. ${s[0]}, ${s[1]}는 모두 1m가 안 돼요.`); },
    10: () => { const its = shuffle([...sample(SHORT.filter(x => !/팔|뼘/.test(x)), 2).map(x => [x, 'cm']), ...sample(LONG, 2).map(x => [x, 'm'])]), us = its.map(x => x[1]), f = a => a.map((x, i) => `(${i + 1}) ${x}`).join(', '), fl = x => x === 'm' ? 'cm' : 'm';
      return mk(`${its.map((x, i) => `(${i + 1}) ${x[0]}`).join('\n')}\n위의 길이를 cm와 m 단위로 알맞게 나타낸 것은 어느 것일까요?`, f(us), shuffle([...[0, 1, 2, 3].map(k => f(us.map((x, i) => i === k ? fl(x) : x))), f(us.map(fl))]), `1m보다 짧은 것은 cm로, 1m보다 긴 것은 m로 나타내요. ${f(us)}예요.`); },
    11: () => { const long = Math.random() < 0.5;
      const it = long ? pick([['가로등의 높이', 8, 12], ['버스의 길이', 10, 12], ['방문의 높이', 2, 2], ['교실의 가로 길이', 8, 10], ['아파트의 높이', 30, 50], ['전봇대의 높이', 10, 15], ['교실 칠판의 가로 길이', 3, 5]]) : pick([['연필의 길이', 15, 18], ['지우개의 길이', 4, 6], ['수학책의 긴 쪽의 길이', 25, 28], ['숟가락의 길이', 17, 20], ['필통의 길이', 18, 22], ['내 한 뼘의 길이', 12, 15], ['공책의 세로 길이', 24, 27]]);
      const n = R(it[1], it[2]), u = long ? 'm' : 'cm', o = long ? 'cm' : 'm';
      return mk(`${it[0]}를 알맞은 단위로 나타낸 것은 어느 것일까요?`, `약 ${n}${u}`, [`약 ${n}${o}`, `약 ${n * 10}${o}`, `약 ${n * 10}${u}`], `${it[0]}는 ${u}로 나타내기에 알맞아요. 약 ${n}${u}예요.`); },
    12: () => { const m = R(2, 7), c = R(2, 8) * 10, k = R(0, 3);
      const ok = [`${m}m`, L(m, c - 10), L(m - 1, c + 10), `${m * 100 + c - 5}cm`][k];
      const ws = shuffle([`${m + 1}m`, L(m + 1, c), L(m, c + 5), `${m + 2}m`, `${m * 100 + c + 10}cm`, L(m + 1, c - 10)]);
      return mk(`다음 중에서 ${L(m, c)}보다 짧은 것은 어느 것일까요?`, ok, ws, `${k === 3 ? `${ok} = ${L(m, c - 5)}예요. ` : ''}m의 수가 작을수록 짧고, m의 수가 같으면 cm의 수가 작을수록 짧아요. ${ok}는 ${L(m, c)}보다 짧아요.`); },
    13: addCalc(false), 14: addCalc(true), 15: addBlank(false), 16: addBlank(true),
    17: subCm, 18: subCm, 19: subCalc, 20: subCalc,
    21: () => { const v = subN();
      return mk(`${L(v.a, v.b)} − ${L(v.c, v.d)} = □m □cm\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, P(v.m, v.s), offs(v.m, v.s, P), subEx(v)); },
    22: () => { const v = subN(), x = v.c * 100 + v.d;
      return mk(`${L(v.a, v.b)} − ${x}cm = □m ${v.s}cm\n□ 안에 알맞은 수는 얼마일까요?`, v.m, [...near(v.m, 1, 9), v.a, v.c], `1m = 100cm이므로 ${L(v.a, v.b)} = ${v.a * 100 + v.b}cm예요. ${v.a * 100 + v.b}cm − ${x}cm = ${v.m * 100 + v.s}cm = ${L(v.m, v.s)}예요.`); },
    23: () => { const v = subN(), x = v.a * 100 + v.b, two = shuffle([`${x}cm`, L(v.c, v.d)]);
      return mk(`${two[0]}      ${two[1]}\n두 길이의 차는 얼마일까요?`, L(v.m, v.s), offs(v.m, v.s, L), `${x}cm = ${L(v.a, v.b)}예요. ${L(v.a, v.b)} − ${L(v.c, v.d)} = ${L(v.m, v.s)}예요.`); },
    24: () => { const v = subN(), [n1, n2] = sample(NAMES, 2), t = pick(['색 테이프', '리본', '끈', '철사', '털실']), ls = shuffle([L(v.a, v.b), L(v.c, v.d)]);
      return mk(`${J(n1, '이', '가')} 가지고 있는 ${t}의 길이는 ${ls[0]}이고, ${J(n2, '이', '가')} 가지고 있는 ${t}의 길이는 ${ls[1]}예요. 두 사람이 가지고 있는 ${t}의 길이의 차는 몇 m 몇 cm일까요?`, L(v.m, v.s), offs(v.m, v.s, L), `긴 길이에서 짧은 길이를 빼요. ${L(v.a, v.b)} − ${L(v.c, v.d)} = ${L(v.m, v.s)}예요.`); },
    25: lineQ, 26: lineQ,
    27: () => { const v = addN(false), [c1, c2] = sample(['빨간', '파란', '노란', '초록', '분홍', '보라'], 2);
      return mk(`${c1}색 테이프의 길이는 ${L(v.a, v.b)}이고, ${c2}색 테이프의 길이는 ${L(v.c, v.d)}예요. 두 색 테이프를 겹치지 않게 이으면 길이는 얼마일까요?`, L(v.m, v.s), offs(v.m, v.s, L), `두 길이를 더해요. ${L(v.a, v.b)} + ${L(v.c, v.d)} = ${L(v.m, v.s)}예요.`); },
    28: () => { const ok = pick(LONG), ws = sample(SHORT, 3);
      return mk('길이를 어림할 때 m를 사용하는 것은 어느 것일까요?', ok, ws, `1m보다 짧은 길이는 cm, 1m보다 긴 길이는 m를 사용해요. ${ok}는 m로 어림해요.`); },
    29: () => { const ok = pick(ARM_S), ws = sample(ARM_L, 3);
      return mk('다음 중 내 양팔 사이의 길이보다 짧은 것은 어느 것일까요?', ok, ws, `내 양팔 사이의 길이는 내 키와 비슷해요. ${ok}는 내 양팔 사이의 길이보다 짧아요.`); },
    30: () => { const ok = pick(ARM_L), ws = sample(ARM_S, 3);
      return mk('내 양팔 사이의 길이보다 더 긴 것은 어느 것일까요?', ok, ws, ok === '줄넘기 줄의 길이' ? '줄넘기 줄의 길이는 내 키보다 길어야 줄넘기를 할 수 있으므로 내 양팔 사이의 길이보다 길어요.' : `내 양팔 사이의 길이는 내 키와 비슷해요. ${ok}는 내 양팔 사이의 길이보다 길어요.`); }
  };
  const META = { 1: ['1m 알아보기', 89], 2: ['1m 알아보기', 93], 3: ['1m 알아보기', 94], 4: ['1m 알아보기', 91], 5: ['몇 m 몇 cm 알아보기', 93], 6: ['몇 m 몇 cm 알아보기', 80], 7: ['몇 m 몇 cm 알아보기', 72], 8: ['알맞은 단위 사용하기', 87], 9: ['알맞은 단위 사용하기', 86], 10: ['알맞은 단위 사용하기', 81],
    11: ['알맞은 단위 사용하기', 83], 12: ['길이 비교하기', 91], 13: ['받아올림이 없는 길이의 합 구하기', 94], 14: ['받아올림이 없는 길이의 합 구하기', 95], 15: ['받아올림이 없는 길이의 합 구하기', 95], 16: ['받아올림이 없는 길이의 합 구하기', 94], 17: ['받아내림이 없는 길이의 차 구하기', 85], 18: ['받아내림이 없는 길이의 차 구하기', 81], 19: ['받아내림이 없는 길이의 차 구하기', 90], 20: ['받아내림이 없는 길이의 차 구하기', 93],
    21: ['받아내림이 없는 길이의 차 구하기', 86], 22: ['단위가 다른 길이의 차 구하기', 82], 23: ['단위가 다른 길이의 차 구하기', 83], 24: ['실생활 속에서 길이의 차 구하기', 86], 25: ['수직선에서의 길이 구하기', 88], 26: ['수직선에서의 길이 구하기', 88], 27: ['이어 붙인 테이프에서 길이 구하기', 86], 28: ['알맞은 길이 알아보기', 87], 29: ['길이 어림하여 비교하기', 85], 30: ['길이 어림하여 비교하기', 75] };
  return C.unit({ unit: '길이 재기', key: '2-2-2', max: 1000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_3;
