// 스쿨 go 문제 생성기 — 초5 2학기 6단원 「평균과 가능성」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-2] 06. 평균과 가능성」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 표는 「1회: 55번 · 2회: 53번」처럼 글줄로, 수직선은 「0 ──── [1/2] ──── 1」로, 회전판·주머니는 이모지로 옮겼어요.
// 평균은 정수 평균에서 거꾸로 자료를 만들어 항상 나누어떨어져요. 소수(18.8초)는 10배 한 정수로 계산하고 d1()로 적어요.
const GEN_5_2_6 = (C => {
  const { R, pick, shuffle, sample, J, Y, BEADS, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const coin = () => Math.random() < 0.5;
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '소라', '은영', '미란', '성은', '지우', '도경', '명진', '시우', '가은', '승현'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 서준이(의, 는, 가) / 지아(의, 는, 가)
  const d1 = n => `${Math.floor(n / 10)}.${n % 10}`;   // 188 → 18.8, 180 → 18.0
  const ro = n => `${n}${[2, 4, 5, 9, 1, 7, 8].includes(n % 10) ? '로' : '으로'}`;   // 3으로 / 4로 / 7로
  const uy = u => C.hasBat(u) ? '이에요' : '예요', uga = u => C.hasBat(u) ? '이' : '가';
  const sum = a => a.reduce((x, y) => x + y, 0);
  // 합이 0인 편차 n개 (모두 0은 아님) → 평균이 항상 자연수
  const devs = (n, lo, hi) => { let d; do { d = range(1, n).map(() => R(lo, hi)); } while (sum(d) !== 0 || d.every(v => v === 0)); return d; };
  const tbl = (title, xs, vs, u) => `[${title}] ${xs.map((x, i) => `${x}: ${vs[i]}${vs[i] === '?' ? '' : u}`).join(' · ')}`;

  // ---------- 가능성 ----------
  const W = { imp: '불가능하다', un: '~아닐 것 같다', half: '반반이다', li: '~일 것 같다', sure: '확실하다' };
  const NUM = { imp: '0', half: '[1/2]', sure: '1' }, NRO = { imp: '0으로', half: '[1/2]로', sure: '1로' };
  const ORDER = ['imp', 'un', 'half', 'li', 'sure'], K3 = ['imp', 'half', 'sure'];
  const q1 = s => `'${s}'`;
  const LINE = '0 ──── [1/2] ──── 1';
  const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
  const MEND = [[1, 31], [3, 31], [4, 30], [5, 31], [6, 30], [7, 31], [8, 31], [9, 30], [10, 31], [11, 30], [12, 31]];
  const CARD = ['분홍색', '하늘색', '연두색', '노란색', '보라색', '주황색'];
  // 일어날 가능성이 확실한 일 / 불가능한 일 / 반반인 일. t: 「~일 가능성」, w: 까닭
  const EV = {
    sure: [
      () => { const [m, d] = pick(MEND), nm = m % 12 + 1; return { t: `오늘이 ${m}월 ${d}일일 때, 내일이 ${nm}월 1일일 가능성`, w: `${m}월 ${d}일 다음 날은 ${nm}월 1일이에요` }; },
      () => { const i = R(0, 6), a = DAYS[i], b = DAYS[(i + 1) % 7]; return { t: `오늘이 ${a}요일일 때, 내일이 ${b}요일일 가능성`, w: `${a}요일 다음 날은 ${b}요일이에요` }; },
      () => ({ t: `주사위를 한 번 굴릴 때, 나온 눈의 수가 ${pick(['6 이하', '1 이상'])}일 가능성`, w: '주사위의 눈의 수는 1부터 6까지예요' }),
      () => { const c = pick(BEADS).n, n = R(3, 9); return { t: `${c} 공만 ${n}개 들어 있는 주머니에서 공 1개를 꺼낼 때, 꺼낸 공이 ${c}일 가능성`, w: `주머니에는 ${c} 공만 들어 있어요` }; },
      () => ({ t: '내일 아침에 해가 동쪽에서 뜰 가능성', w: '해는 항상 동쪽에서 떠요' })
    ],
    imp: [
      () => { const [a, b] = pick([[10, 100], [50, 500], [100, 500], [10, 50], [50, 100]]); return { t: `${a}원짜리 동전을 한 개 던졌을 때, ${b}원짜리 동전 한 개로 바뀌었을 가능성`, w: `${a}원짜리 동전이 ${b}원짜리 동전으로 바뀔 수는 없어요` }; },
      () => { const i = R(0, 6), a = DAYS[i], b = DAYS[(i + 1) % 7], z = DAYS[(i + R(2, 5)) % 7]; return { t: `오늘이 ${a}요일일 때, 내일이 ${z}요일일 가능성`, w: `${a}요일 다음 날은 ${b}요일이에요` }; },
      () => ({ t: `주사위를 한 번 굴릴 때, 나온 눈의 수가 ${R(7, 9)}일 가능성`, w: '주사위의 눈의 수는 1부터 6까지예요' }),
      () => { const [c, o] = sample(BEADS, 2).map(v => v.n), n = R(3, 9); return { t: `${c} 공만 ${n}개 들어 있는 주머니에서 공 1개를 꺼낼 때, 꺼낸 공이 ${o}일 가능성`, w: `주머니에는 ${o} 공이 들어 있지 않아요` }; },
      () => ({ t: '내일 아침에 해가 서쪽에서 뜰 가능성', w: '해는 항상 동쪽에서 떠요' })
    ],
    half: [
      () => ({ t: `${pick([100, 500])}원짜리 동전을 한 개 던졌을 때, ${pick(['숫자', '그림'])} 면이 나올 가능성`, w: '동전을 던지면 숫자 면 또는 그림 면이 나와요' }),
      () => { const ev = coin(); return { t: `주사위를 한 번 굴릴 때, 나온 눈의 수가 ${ev ? '짝수' : '홀수'}일 가능성`, w: `주사위의 눈 6개 중에서 ${ev ? '짝수는 2, 4, 6' : '홀수는 1, 3, 5'}로 3개예요` }; },
      () => { const [c, o] = sample(BEADS, 2).map(v => v.n), n = R(2, 6); return { t: `${c} 공 ${n}개와 ${o} 공 ${n}개가 들어 있는 주머니에서 공 1개를 꺼낼 때, 꺼낸 공이 ${c}일 가능성`, w: `${c} 공과 ${o} 공의 수가 같아요` }; }
    ]
  };
  const ev = k => pick(EV[k])();
  const wk = main => Math.random() < 0.6 ? main : pick(K3.filter(k => k !== main));   // 원본의 답을 더 자주, 나머지도 가끔
  const wk5 = () => Math.random() < 0.5 ? 'half' : pick(['imp', 'un', 'li', 'sure']);
  const wordQ = (q, k, e) => mk(q, W[k], shuffle(ORDER.filter(v => v !== k).map(v => W[v])), e);
  const word3 = (q, k, e, extra) => mk(q, W[k], [...K3.filter(v => v !== k).map(v => W[v]), extra || pick([W.li, W.un])], e);
  const numQ = (q, k, e, extras = ['[1/4]', '[3/4]']) => mk(q, NUM[k], [...K3.filter(v => v !== k).map(v => NUM[v]), pick(extras)], e);
  const exW = k => `그래서 가능성은 ${q1(W[k])}예요.`;
  // 18·19 말로 표현하기 (카드 / 회전판)
  const cnt5 = (k, n) => k === 'half' ? [n / 2, n / 2] : k === 'li' ? [n - 1, 1] : k === 'un' ? [1, n - 1] : [n, 0];
  // 25~27 말과 수 짝 짓기
  const pairQ = k => () => { const f = R(0, 2), base = `일이 일어날 가능성이 ${q1(W[k])}이면 ${NRO[k]} 표현해요.`, X = ['[1/4]', '[3/4]', '[1/3]', '2'];
    if (f === 0) return numQ(`일이 일어날 가능성을 말과 수로 표현하려고 해요. ${q1(W[k])}와 같은 가능성을 나타내는 수는 어느 것일까요?`, k, base, X);
    if (f === 1) return word3(`일이 일어날 가능성을 말과 수로 표현하려고 해요. 가능성을 수로 표현한 ${NUM[k]}과 같은 말은 어느 것일까요?`, k, base);
    const v = ev(k);
    return numQ(`${v.t}은 ${q1(W[k])}예요.\n이 가능성을 수로 표현한 것은 어느 것일까요?`, k, base, X); };
  // 28~30 실험 결과 표를 보고 가능성 판단하기
  const JELLY = [{ box: '봉지', it: '젤리', title: '모양별 나온 횟수', ks: ['곰돌이', '토끼', '물고기', '별 모양'], sp: ' ' }, { box: '통', it: '사탕', title: '맛별 나온 횟수', ks: ['딸기 맛', '포도 맛', '레몬 맛', '사과 맛'], sp: ' ' },
    { box: '상자', it: '구슬', title: '색깔별 나온 횟수', ks: BEADS.map(v => v.n), sp: ' ' }, { box: '주머니', it: '공', title: '색깔별 나온 횟수', ks: BEADS.map(v => v.n), sp: ' ' }];

  // ---------- 평균 ----------
  // 06~08 평균을 구하려고 수를 옮겨 고르게 하기. toFirst: 받는 쪽 식을 먼저 써요
  const level = (cfg, toFirst) => () => { const c = cfg(), n = c.xs.length, k = R(1, c.k), m = R(Math.max(c.lo, k + 1), c.hi), [hi, lo] = sample(range(0, n - 1), 2), v = c.xs.map((_, i) => i === hi ? m + k : i === lo ? m - k : m), u = c.u;
    const H = c.xs[hi], L = c.xs[lo], eF = b => `${c.of(H)} ${m + k} − ${b} = `, eT = b => `${c.of(L)} ${m - k} + ${b} = `;
    const st = (b, x, y) => toFirst ? `${eT(b)}${x}(${u}), ${eF(b)}${y}(${u})${uga(u)} 돼요.` : `${eF(b)}${x}(${u}), ${eT(b)}${y}(${u})${uga(u)} 돼요.`;
    const mv = `${c.from(H)} ${k}${J(u, '을', '를')} ${c.to(L)} 옮기면`, f = (a, b) => `${a}, ${b}`;
    return mk(`${c.q}\n${tbl(c.title, c.xs, v, u)}\n「${mv} ${st('□', '㉠', '㉡')}」\n□에는 같은 수가 들어가요. ㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(m, m),
      [f(k, k), ...shuffle([f(2 * k, 2 * k), f(m, m + k), f(m + k, m), toFirst ? f(m, m + 2 * k) : f(m + 2 * k, m), toFirst ? f(m - k, m + k) : f(m + k, m - k)])],
      `${mv} ${st(k, m, m)} 그래서 ㉠, ㉡에 알맞은 수는 ${m}, ${Y(m)}.`); };
  // 09~11 내 기록과 평균 비교하기
  const runQ = slow => () => { const w = ni(pick(STU)), [ev2, lo, hi] = pick([['100m 달리기', 165, 195], ['50m 달리기', 88, 108], ['200m 달리기', 350, 420]]), avg = R(lo, hi), d = R(2, 15), rec = slow ? avg + d : avg - d;
    const f = (more, good) => `평균보다 시간이 ${more ? '더' : '덜'} 걸리므로 ${good ? '잘하는' : '못하는'} 편이에요`;
    return mk(`${w}네 반 학생들의 ${ev2} 기록 평균: ${d1(avg)}초\n${w}의 ${ev2} 기록이 ${d1(rec)}초라면 ${w}는 반에서 달리기를 잘하는 편일까요, 못하는 편일까요?`, f(slow, !slow), [f(slow, slow), f(!slow, slow), f(!slow, !slow)],
      `달리기는 걸린 시간이 짧을수록 빨라요. ${w}의 기록 ${d1(rec)}초는 반 평균 ${d1(avg)}초보다 ${slow ? '더 걸리므로 못하는' : '덜 걸리므로 잘하는'} 편이에요.`); };
  // 15~17 평균 × 자료의 수 = 자료의 값의 합
  const total = cfg => () => { const c = cfg(), n = c.xs.length, m = R(c.lo, c.hi), v = devs(n, -c.r, c.r).map(x => m + x), h = R(0, n - 1), f = k => `${k}, ${m * k}`;
    return mk(`${c.q} 한 칸(?)이 비어 있어요.\n${tbl(c.title, c.xs, v.map((x, i) => i === h ? '?' : x), c.u)}\n${c.avg} 평균이 ${m}${c.u}일 때, ㉠, ㉡에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n「${c.xs[0]}부터 ${c.xs[n - 1]}까지 ${c.all} 모두 ${m} × ㉠ = ㉡(${c.u})${uy(c.u)}.」`, f(n),
      shuffle(range(2, 8).filter(k => k !== n && Math.abs(k - n) <= 2).map(f)),
      `(자료의 값의 합) = (평균) × (자료의 수)예요. ${c.xs[0]}부터 ${c.xs[n - 1]}까지 ${c.all} 모두 ${m} × ${n} = ${m * n}(${c.u})${uy(c.u)}.`); };

  const T = {
    1: () => { const a = pick(['빼서', '곱해']), b = pick(['곱한 값', '뺀 값', '더한 값']), f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk('㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「각 자료의 값을 모두 ㉠ 자료의 수로 ㉡을 평균이라고 해요.」', f('더해', '나눈 값'), [f('더해', b), f(a, '나눈 값'), f(a, b)], '각 자료의 값을 모두 더해 자료의 수로 나눈 값을 평균이라고 해요.'); },
    2: () => { const e = '각 자료의 값을 모두 더하여 자료의 수로 나눈 값을 평균이라고 해요.', WR = ['곱하여', '빼어', '나누어'];
      if (coin()) return mk('□ 안에 알맞은 말은 어느 것일까요?\n「각 자료의 값을 모두 □ 자료의 수로 나눈 값을 평균이라고 해요.」', '더하여', WR, e);
      const w = ni(pick(STU)), act = pick(['줄넘기', '제기차기', '훌라후프', '턱걸이', '공 던지기', '멀리뛰기']), n = R(3, 6);
      return mk(`${w}의 ${act} 기록 ${n}개의 평균을 구하려고 해요. □ 안에 알맞은 말은 어느 것일까요?\n「기록 ${n}개의 값을 모두 □ 기록의 수 ${ro(n)} 나눈 값이 평균이에요.」`, '더하여', WR, `${e} 기록 ${n}개의 값을 모두 더하여 ${ro(n)} 나누어요.`); },
    3: () => { const s = pick(['「각 자료의 값을 모두 더해 자료의 수로 나눈 값을 □이라고 해요.」', '「각 자료의 값을 모두 더해 자료의 수로 나눈 값은 자료를 대표하는 값으로 □이라고 해요.」', '「(자료의 값을 모두 더한 수) ÷ (자료의 수)로 구한 값을 □이라고 해요.」']);
      return mk(`□ 안에 알맞은 말은 어느 것일까요?\n${s}`, '평균', shuffle(['더한 값', '합계', '가장 큰 값', '자료의 수', '가장 작은 값']), '각 자료의 값을 모두 더해 자료의 수로 나눈 값은 자료를 대표하는 값으로 평균이라고 해요.'); },
    4: () => { const [it, u] = pick([['색종이', '장'], ['붙임딱지', '장'], ['구슬', '개'], ['연필', '자루'], ['공책', '권']]), ns = sample(STU, 5), m = R(12, 40), v = devs(5, -2, 3).map(x => m + x), f = x => `${x}${u}`;
      return mk(`${ni(ns[0])}네 모둠 학생들이 가지고 있는 ${it} 수를 나타낸 표예요. 대표적으로 한 학생이 ${J(it, '을', '를')} 몇 ${u} 가지고 있다고 말할 수 있을까요?\n${tbl(`${ni(ns[0])}네 모둠 학생들이 가지고 있는 ${it} 수`, ns, v, u)}`, f(m), shuffle([m - 1, m + 1, m - 2, m + 2, Math.max(...v), Math.min(...v)]).map(f),
        `${it} 수 ${v.slice(0, 4).join(', ')}, ${J(v[4], '을', '를')} 고르게 하면 모두 ${m}${u}씩이에요. (${v.join(' + ')}) ÷ 5 = ${m}이므로 대표적으로 한 학생이 ${m}${u} 가지고 있다고 말할 수 있어요.`); },
    5: () => { const w = ni(pick(STU)), [act, u] = pick([['줄넘기', '번'], ['훌라후프', '번'], ['제기차기', '개'], ['공 튀기기', '번']]), n = pick([4, 5]), o = 9 - n, m = R(35, 65), v = devs(n, -9, 9).map(x => m + x), S = m * n, So = Math.round(S / o) * o, f = (a, b, c) => `${a}, ${b}, ${c}`;
      return mk(`${w}의 ${act} 기록을 나타낸 표예요. ㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${tbl(`${w}의 ${act} 기록`, range(1, n).map(i => `${i}회`), v, u)}\n「${w}의 ${act} 기록의 평균은 ㉠ ÷ ㉡ = ㉢(${u})${uy(u)}.」`, f(S, n, m),
        shuffle([f(S - n, n, m - 1), f(S + n, n, m + 1), f(So, o, So / o), f(So + o, o, So / o + 1), f(So - o, o, So / o - 1)]),
        `자료의 값을 모두 더해 자료의 수로 나누어 평균을 구해요. (평균) = (${v.join(' + ')}) ÷ ${n} = ${S} ÷ ${n} = ${m}(${u})`); },
    6: level(() => { const w = ni(pick(STU)), [q, title, nm] = pick([['가 화살을 쏘아 맞힌 화살 수를', '맞힌 화살 수', '화살 수는'], ['가 고리를 던져 건 고리 수를', '건 고리 수', '고리 수는'], ['가 공을 던져 넣은 공 수를', '넣은 공 수', '공 수는']]);
      return { q: `${w}${q} 나타낸 표예요.`, title, xs: range(1, 4).map(i => `${i}회`), u: '개', lo: 4, hi: 9, k: 3, of: x => `${x}의 ${nm}`, from: x => `${x}에서`, to: x => `${x}로` }; }, false),
    7: level(() => { const w = ni(pick(STU)), act = pick(['턱걸이', '팔 굽혀 펴기', '윗몸 말아 올리기']);
      return { q: `${w}의 ${act} 기록을 나타낸 표예요.`, title: `${w}의 ${act} 기록`, xs: range(1, 4).map(i => `${i}회`), u: '번', lo: 4, hi: 12, k: 3, of: x => `${x}의 기록은`, from: x => `${x}에서`, to: x => `${x}로` }; }, true),
    8: level(() => { const ns = sample(STU, 4), ev2 = pick(['50m 달리기', '60m 달리기', '50m 수영']), big = ev2.includes('수영');
      return { q: `${ni(ns[0])}네 모둠의 ${ev2} 기록을 나타낸 표예요.`, title: `${ni(ns[0])}네 모둠의 ${ev2} 기록`, xs: ns, u: '초', lo: big ? 40 : 8, hi: big ? 55 : 12, k: 2, of: x => `${ni(x)}의 기록은`, from: x => `${ni(x)}의 기록에서`, to: x => `${ni(x)}의 기록으로` }; }, true),
    9: runQ(true),
    10: runQ(false),
    11: () => { const w = ni(pick(STU)), [act, u] = pick([['제기차기', '개'], ['줄넘기', '번'], ['윗몸 말아 올리기', '번'], ['공 튀기기', '번'], ['훌라후프', '번']]), avg = R(12, 45), d = R(1, 6), up = coin(), rec = up ? avg + d : avg - d;
      const f = (hi, good) => `기록이 평균보다 ${hi ? '높으므로' : '낮으므로'} ${good ? '잘하는' : '못하는'} 편이에요`;
      return mk(`${w}네 반에서 ${act} 기록의 평균은 ${avg}${u}${uy(u)}. ${w}의 ${act} 기록이 ${rec}${u}${C.hasBat(u) ? '이라면' : '라면'} ${w}는 반에서 ${J(act, '을', '를')} 잘하는 편일까요, 못하는 편일까요?`, f(up, up), [f(up, !up), f(!up, up), f(!up, !up)],
        `${w}의 ${act} 기록 ${rec}${u}${C.hasBat(u) ? '은' : '는'} 반 평균 ${avg}${u}보다 ${up ? '높으므로 잘하는' : '낮으므로 못하는'} 편이에요.`); },
    12: () => { const [a, b] = sample(STU, 2), bk = pick(['동화책', '위인전', '과학책', '소설책']), [da, db] = sample(range(4, 8), 2), ra = R(22, 48), rb = pick(range(22, 48).filter(v => v !== ra && Math.abs(v - ra) <= 8)), P = ra * da, Q = rb * db;
      const [wn, ln, rw, rl] = ra > rb ? [a, b, ra, rb] : [b, a, rb, ra], d = rw - rl, f = (x, y, k) => `${ni(x)}가 ${ni(y)}보다 ${k}쪽씩 더 읽었어요`;
      return mk(`${ni(a)}는 ${P}쪽인 ${J(bk, '을', '를')} ${da}일 만에 다 읽었고, ${ni(b)}는 ${Q}쪽인 ${J(bk, '을', '를')} ${db}일 만에 다 읽었어요. 누가 하루에 몇 쪽씩 더 읽은 셈일까요?`, f(wn, ln, d),
        [f(ln, wn, d), ...shuffle([f(wn, ln, d + 2), f(ln, wn, d + 2), f(wn, ln, d + 1), f(ln, wn, d + 3)])],
        `${a}: ${P} ÷ ${da} = ${ra}(쪽), ${b}: ${Q} ÷ ${db} = ${rb}(쪽). ${ni(wn)}가 ${ni(ln)}보다 하루에 ${rw} − ${rl} = ${d}(쪽)씩 더 읽었어요.`); },
    13: () => { const [a, b] = sample(STU, 2), [it, u] = pick([['페트병', '개'], ['빈 캔', '개'], ['우유갑', '개'], ['헌 책', '권'], ['도토리', '개']]), [na, nb] = sample(range(8, 16), 2), [ra, rb] = sample(range(18, 32), 2), A = na * ra, B = nb * rb, g = x => `${ni(x)}네 모둠`;
      return mk(`한 사람당 모은 ${it}의 수가 더 많다고 할 수 있는 모둠은 어느 모둠일까요?\n${a}: 우리 모둠은 ${na}명이 모두 ${A}${J(u, '을', '를')} 모았어.\n${b}: 우리 모둠은 ${nb}명이 모두 ${B}${J(u, '을', '를')} 모았어.`, g(ra > rb ? a : b), [g(ra > rb ? b : a), '두 모둠이 같아요', '알 수 없어요'],
        `(${g(a)}의 평균) = ${A} ÷ ${na} = ${ra}(${u}), (${g(b)}의 평균) = ${B} ÷ ${nb} = ${rb}(${u}). 한 사람당 모은 ${it}의 수가 더 많은 모둠은 ${g(ra > rb ? a : b)}이에요.`); },
    14: () => { const w = ni(pick(STU)), s = pick(['수학', '과학', '국어', '사회', '영어']), ns = shuffle([3, 4, 5, 6]), av = sample(range(78, 96), 4), best = av.indexOf(Math.max(...av)), g = i => `모둠 ${i + 1}`;
      return mk(`${w}네 반에서 ${s} 점수의 평균이 가장 높은 모둠을 ${s}왕 모둠으로 정하려고 해요. ${s}왕 모둠은 어느 모둠일까요?\n[모둠 친구 수와 ${s} 점수의 합]\n${range(0, 3).map(i => `${g(i)}: ${ns[i]}명, ${ns[i] * av[i]}점`).join('\n')}`, g(best), range(0, 3).filter(i => i !== best).map(g),
        `${range(0, 3).map(i => `(${g(i)}의 평균) = ${ns[i] * av[i]} ÷ ${ns[i]} = ${av[i]}(점)`).join(', ')}. 점수의 평균이 가장 높은 모둠은 ${Y(g(best))}.`); },
    15: total(() => { const w = ni(pick(STU)), act = pick(['훌라후프', '줄넘기', '공 튀기기']), n = R(4, 6);
      return { q: `${w}의 ${act} 기록을 나타낸 표인데`, title: `${act} 기록`, xs: range(1, n).map(i => `${i}회`), u: '번', lo: 38, hi: 60, r: 8, avg: `${w}의 ${act} 횟수의`, all: `${act} 횟수는` }; }),
    16: total(() => { const w = ni(pick(STU)), act = pick(['게임을 한', '책을 읽은', '운동을 한', '피아노를 연습한']), n = pick([5, 6, 7]);
      return { q: `${w}가 요일별로 ${act} 시간을 나타낸 표인데`, title: `요일별 ${act} 시간`, xs: DAYS.slice(0, n).map(d => `${d}요일`), u: '분', lo: 25, hi: 45, r: 12, avg: `${w}가 ${act} 시간의`, all: `${act} 시간은` }; }),
    17: total(() => { const w = ni(pick(STU)), n = R(4, 6), m0 = R(1, 7), what = pick(['도서관에서 빌린 책', '읽은 책', '학급 문고에서 빌린 책']);
      return { q: `${w}가 월별로 ${what} 수를 나타낸 표인데`, title: `월별 ${what} 수`, xs: range(m0, m0 + n - 1).map(v => `${v}월`), u: '권', lo: 9, hi: 20, r: 7, avg: `${w}가 ${what} 수의`, all: `${what} 수는` }; }),
    18: () => { const k = wk5(), [c1, c2, c3] = sample(CARD, 3), n = pick([6, 8, 10]), [a, b] = cnt5(k, n), ask = k === 'imp' ? c3 : c1;
      const box = k === 'sure' ? `${c1} 카드만 ${a}장 들어 있는 상자` : k === 'imp' ? `${c1} 카드 ${n / 2}장, ${c2} 카드 ${n / 2}장이 들어 있는 상자` : `${c1} 카드 ${a}장, ${c2} 카드 ${b}장이 들어 있는 상자`;
      const why = { half: `${c1} 카드와 ${c2} 카드의 수가 같아요.`, sure: `상자에는 ${c1} 카드만 들어 있어요.`, imp: `상자에는 ${c3} 카드가 들어 있지 않아요.`, li: `${c1} 카드가 ${c2} 카드보다 훨씬 많아요.`, un: `${c1} 카드가 ${c2} 카드보다 훨씬 적어요.` }[k];
      return wordQ(`${box}에서 카드 1장을 꺼낼 때, 꺼낸 카드가 ${ask}일 가능성을 말로 바르게 표현한 것은 어느 것일까요?`, k, `${why} 그래서 꺼낸 카드가 ${ask}일 가능성은 ${q1(W[k])}예요.`); },
    19: () => { const k = wk5(), [c1, c2, c3] = sample(BEADS, 3), n = pick([4, 6, 8]), [a, b] = k === 'imp' ? [n / 2, n / 2] : cnt5(k, n), ask = k === 'imp' ? c3 : c1;
      const cells = k === 'half' || k === 'imp' ? range(1, n).map(i => i % 2 ? c1.e : c2.e) : shuffle([...Array(a).fill(c1.e), ...Array(b).fill(c2.e)]);
      const desc = b ? `${c1.n} ${a}칸, ${c2.n} ${b}칸으로 이루어진` : `${n}칸이 모두 ${c1.n}인`;
      const why = { half: `회전판에서 ${c1.n}과 ${c2.n}이 차지하는 넓이가 같아요.`, sure: `회전판이 모두 ${c1.n}이에요.`, imp: `회전판에 ${c3.n}은 없어요.`, li: `회전판의 대부분이 ${c1.n}이에요.`, un: `회전판의 대부분이 ${c2.n}이에요.` }[k];
      return wordQ(`똑같이 ${n}칸으로 나누어 ${desc} 회전판이에요.\n회전판: ${cells.join('')}\n회전판을 돌릴 때 화살이 ${ask.n}에 멈출 가능성을 말로 바르게 표현한 것은 어느 것일까요?`, k, `${why} 그래서 화살이 ${ask.n}에 멈출 가능성은 ${q1(W[k])}예요.`); },
    20: () => { const ask = R(0, 4), show = new Set(sample(range(0, 4).filter(i => i !== ask), R(1, 2))), hid = shuffle(range(0, 4).filter(i => i !== ask && !show.has(i))), vis = shuffle([...show]);
      return mk(`일이 일어날 가능성의 정도를 비교하여 나타낸 것이에요. ㉠에 알맞은 말은 어느 것일까요?\n← 일이 일어날 가능성이 낮아요 · 일이 일어날 가능성이 높아요 →\n${range(0, 4).map(i => i === ask ? '㉠' : show.has(i) ? W[ORDER[i]] : '□').join(' ─ ')}`, W[ORDER[ask]], [...hid, ...vis].map(i => W[ORDER[i]]),
        `가능성이 낮은 것부터 차례로 쓰면 ${ORDER.map(k => W[k]).join(', ')}예요. 그래서 ㉠에 알맞은 말은 ${q1(W[ORDER[ask]])}예요.`); },
    21: () => { const k = wk('sure'), v = ev(k);
      return word3(`다음 일이 일어날 가능성을 말로 바르게 표현한 것은 어느 것일까요?\n「${v.t}」`, k, `${v.w}. ${exW(k)}`); },
    22: () => { const k = pick(K3), o = coin();
      return word3(`일이 일어날 가능성을 수직선에 말로 표현하려고 해요. ㉠에 알맞은 말은 어느 것일까요?\n수: ${LINE}\n말: ${K3.map(x => x === k ? '㉠' : o ? W[x] : '□').join(' ──── ')}`, k,
        `일이 일어날 가능성이 ${q1(W.imp)}이면 0, ${q1(W.half)}이면 [1/2], ${q1(W.sure)}이면 1로 표현할 수 있어요. ㉠은 ${NUM[k]}에 해당하므로 ${q1(W[k])}예요.`); },
    23: () => { const k = wk('half'), [c1, c2, c3] = sample(BEADS.filter(v => v.n !== '검은색'), 3), n = R(2, 5), ask = k === 'imp' ? c3 : c1;
      const bag = k === 'sure' ? `${c1.n} 공만 ${2 * n}개` : `${c1.n} 공 ${n}개와 ${c2.n} 공 ${n}개가`, balls = k === 'sure' ? c1.e.repeat(2 * n) : shuffle([...Array(n).fill(c1.e), ...Array(n).fill(c2.e)]).join('');
      const why = { half: `주머니에서 꺼낸 공은 ${c1.n} 또는 ${c2.n}이고 두 색 공의 수가 같으므로`, sure: `주머니에는 ${c1.n} 공만 들어 있으므로`, imp: `주머니에는 ${c3.n} 공이 들어 있지 않으므로` }[k];
      return numQ(`주머니 안에 ${bag} 들어 있어요.\n주머니: ${balls}\n주머니에서 공 1개를 꺼낼 때 꺼낸 공이 ${ask.n}일 가능성을 수직선에 ↓로 나타내려고 해요. ↓로 나타낼 곳의 수는 어느 것일까요?\n수직선: ${LINE}`, k,
        `${why} 꺼낸 공이 ${ask.n}일 가능성은 ${q1(W[k])}예요. 그래서 ${NUM[k]}에 ↓로 나타내요.`); },
    24: () => { const k = wk('imp'), v = ev(k);
      return numQ(`${v.t}을 수직선에 ↓로 나타내려고 해요. ↓로 나타낼 곳의 수는 어느 것일까요?\n수직선: ${LINE}`, k, `${v.w}. 가능성이 ${q1(W[k])}이므로 ${NUM[k]}에 ↓로 나타내요.`); },
    25: pairQ('half'), 26: pairQ('imp'), 27: pairQ('sure'),
    28: () => { const s = pick(JELLY), [a, b] = sample(s.ks, 2), n = pick([10, 20, 30, 40]), X = `${a}${s.sp}${s.it}`;
      return word3(`${X}만 들어 있는 ${s.box}에서 ${J(s.it, '을', '를')} ${n}번 뽑아 나온 횟수를 나타낸 표예요. □ 안에 알맞은 말은 어느 것일까요?\n[${s.title}] ${a}: ${n}번 · ${b}: 0번\n「${s.box}에는 ${X}만 들어 있으므로 ${J(s.it, '을', '를')} 뽑았을 때, ${J(X, '이', '가')} 나올 가능성은 '□'예요.」`, 'sure',
        `${s.box}에는 ${X}만 들어 있으므로 ${J(s.it, '을', '를')} 뽑았을 때, ${J(X, '이', '가')} 나올 가능성은 ${q1(W.sure)}예요.`); },
    29: () => { const [c1, c2] = sample(BEADS, 2).map(v => v.n), n = pick([20, 30, 40, 50]), a = n / 2 + pick([0, 0, 1, -1]), b = n - a, first = coin(), ask = first ? c1 : c2, ac = first ? a : b, oc = n - ac;
      return word3(`${c1}과 ${c2}이 반씩 색칠된 회전판을 ${n}번 돌려 화살이 멈춘 횟수를 나타낸 표예요. □ 안에 알맞은 말은 어느 것일까요?\n[색깔별 나온 횟수] ${c1}: ${a}번 · ${c2}: ${b}번\n「표에서 화살이 ${c1}에 멈춘 횟수와 ${c2}에 멈춘 횟수가 비슷하므로 회전판을 돌렸을 때, 화살이 ${ask}에 멈출 가능성은 '□'예요.」`, 'half',
        `화살이 ${c1}에 멈춘 횟수(${a}번)와 ${c2}에 멈춘 횟수(${b}번)가 비슷하므로 화살이 ${ask}에 멈출 가능성은 ${q1(W.half)}예요.`, ac > oc ? W.un : ac < oc ? W.li : undefined); },
    30: () => { const s = pick(JELLY.slice(2)), [c1, c2, c3] = sample(s.ks, 3), n = pick([20, 30, 40, 50]), a = n / 2 + R(-5, 5), b = n - a;
      return word3(`${c1} ${s.it}${C.hasBat(s.it) ? '과' : '와'} ${c2} ${s.it}만 들어 있는 ${s.box}에서 ${J(s.it, '을', '를')} ${n}번 뽑아 나온 횟수를 나타낸 표예요. □ 안에 알맞은 말은 어느 것일까요?\n[${s.title}] ${c1}: ${a}번 · ${c2}: ${b}번\n「${s.box}에는 ${c3} ${J(s.it, '이', '가')} 들어 있지 않으므로 ${J(s.it, '을', '를')} 뽑았을 때, ${c3}이 나올 가능성은 '□'예요.」`, 'imp',
        `${s.box}에는 ${c3} ${J(s.it, '이', '가')} 들어 있지 않으므로 ${J(s.it, '을', '를')} 뽑았을 때, ${c3}이 나올 가능성은 ${q1(W.imp)}예요.`); }
  };
  const A = '평균의 뜻', B = '평균 구하기', D = '평균을 이용하여 실생활 문제 해결하기', E = '두 집단의 평균 비교', F = '평균을 이용하여 자료의 값의 합 구하기';
  const G = '일이 일어날 가능성을 말로 표현하기', H = '일이 일어날 가능성을 수직선에 나타내기', I = '일이 일어날 가능성을 수로 표현하기', K = '일이 일어날 가능성을 예상하고 판단하기';
  const META = { 1: [A, 92], 2: [A, 95], 3: [A, 97], 4: [A, 91], 5: [B, 90], 6: [B, 78], 7: [B, 78], 8: [B, 79], 9: [D, 77], 10: [D, 79],
    11: [D, 92], 12: [E, 86], 13: [E, 84], 14: [E, 80], 15: [F, 90], 16: [F, 90], 17: [F, 89], 18: [G, 93], 19: [G, 94], 20: [G, 88],
    21: [G, 94], 22: [H, 97], 23: [H, 95], 24: [H, 90], 25: [I, 97], 26: [I, 96], 27: [I, 97], 28: [K, 94], 29: [K, 95], 30: [K, 93] };
  return C.unit({ unit: '평균과 가능성', key: '5-2-5', max: 1000, allowDecimal: true, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_2_6;
