// 스쿨 go 문제 생성기 — 초6 1학기 5단원 「여러 가지 그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-1] 05. 여러 가지 그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 띠그래프·원그래프·표·그림그래프는 원본처럼 그림으로 보여 줘요 (맨 아래 「그림으로 내는 유형」, 그림 이름 g615_). 그 위의 글줄 유형은 그림 유형이 덮어써요. 백분율의 합은 항상 100이에요.
// 22번만 소수(20.2% 등)가 나오고, 10배 한 정수로 계산해 d1()로 적어요.
const GEN_6_1_5 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const coin = () => Math.random() < 0.5;
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '소라', '은영', '지우', '시우', '가은', '승현'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 서준이(네, 의) / 지아(네, 의)
  const d1 = n => n % 10 ? `${Math.floor(n / 10)}.${n % 10}` : `${n / 10}`;   // 223 → 22.3
  const GRAPHS = ['그림그래프', '막대그래프', '띠그래프', '원그래프', '꺾은선그래프'];
  // 합이 100인 백분율 n개 (step의 배수, lo~hi). uniq: 서로 다르게
  const parts = (n, step, lo, hi, uniq = true) => { for (;;) { const v = range(1, n - 1).map(() => R(Math.ceil(lo / step), Math.floor(hi / step)) * step), last = 100 - sum(v);
    if (last >= lo && last <= hi && last % step === 0) { v.push(last); if (!uniq || new Set(v).size === n) return v; } } };
  const etcLast = v => { const a = v.slice(), i = a.indexOf(Math.min(...a)), m = a.splice(i, 1)[0]; return [...a, m]; };   // 가장 작은 값을 맨 뒤(기타)로
  const line = (items, vals, suf = '%') => items.map((x, i) => `${x}: ${vals[i]}${suf}`).join(' · ');
  const show = (title, kind, items, vals) => `[${title}] (${kind})\n${line(items, vals)}`;
  const tbl = (title, rows) => `[${title}]\n${rows.map(r => `${r[0]}: ${r[1].join(' · ')}`).join('\n')}`;

  // 좋아하는 ○○ 조사 (항목 n−1개 + 기타)
  const FAV = { '과목': ['국어', '수학', '과학', '체육', '음악', '미술', '영어', '사회'], '과일': ['사과', '포도', '딸기', '귤', '수박', '복숭아', '바나나'], '운동': ['축구', '야구', '농구', '배구', '수영', '줄넘기', '피구', '배드민턴'],
    '간식': ['떡볶이', '피자', '치킨', '김밥', '과자', '핫도그'], '동물': ['강아지', '고양이', '토끼', '햄스터', '거북', '앵무새'], '색깔': ['빨간색', '파란색', '노란색', '초록색', '보라색', '분홍색'],
    '꽃': ['장미', '튤립', '국화', '백합', '해바라기', '무궁화'], '악기': ['피아노', '기타', '바이올린', '리코더', '드럼', '플루트'].filter(v => v !== '기타'), '놀이 기구': ['롤러코스터', '바이킹', '범퍼카', '회전목마', '대관람차'] };
  const who = () => pick([`${ni(pick(STU))}네 반 학생들`, `${ni(pick(STU))}네 학교 학생들`, '어느 학교 학생들']);
  const fav = (n, etc = true) => { const k = pick(Object.keys(FAV)), w = who();
    return { k, w, items: etc ? [...sample(FAV[k], n - 1), '기타'] : sample(FAV[k], n), title: `좋아하는 ${k}별 학생 수`, head: kind => `${w}이 좋아하는 ${J(k, '을', '를')} 조사하여 나타낸 ${kind}예요.`,
      pred: (A, B) => `${A} 또는 ${J(B, '을', '를')} 좋아하는 학생은` }; };
  // 가게에서 팔린 물건 조사
  const SALE = [['가게', '인형', ['곰 인형', '토끼 인형', '강아지 인형', '고양이 인형', '펭귄 인형']], ['빵집', '빵', ['단팥빵', '크림빵', '소금빵', '식빵', '피자빵']], ['꽃집', '꽃', ['장미', '튤립', '국화', '백합', '카네이션']], ['문구점', '학용품', ['연필', '공책', '지우개', '색연필', '필통']]];
  const sale = n => { const [shop, thing, its] = pick(SALE);
    return { items: [...sample(its, n - 1), '기타'], title: `${thing} 판매량`, head: kind => `어느 ${shop}에서 팔린 ${J(thing, '을', '를')} 조사하여 나타낸 ${kind}예요.`, pred: (A, B) => `이 ${shop}에서 팔린 ${A} 또는 ${J(B, '은', '는')}` }; };

  // 01·08 그래프의 뜻
  const defQ = (shape, name) => () => { const t = fav(4);
    return mk(`${t.w}이 좋아하는 ${J(t.k, '을', '를')} 조사하여, 전체에 대한 각 ${t.k}의 비율을 ${shape} 모양에 나타냈어요.\n이처럼 전체에 대한 각 부분의 비율을 ${shape} 모양에 나타낸 그래프를 무엇이라고 할까요?`, name, shuffle(GRAPHS.filter(g => g !== name)),
      `전체에 대한 각 부분의 비율을 ${shape} 모양에 나타낸 그래프를 ${name}라고 해요.`); };
  // 03~05·11·13·14 두 항목의 백분율의 합
  const sumQ = (kind, n, step, lo, hi, topic = fav, uniq = true) => () => { const t = topic(n), v = etcLast(parts(n, step, lo, hi, uniq)), [i, j] = sample(range(0, n - 2), 2).sort((x, y) => x - y), a = v[i], b = v[j], s = a + b, A = t.items[i], B = t.items[j];
    const ws = (step === 1 ? [a, b, 100 - s, s + 1, s - 1, s + 10, s - 10] : [a, b, 100 - s, s + step, s - step, s + 2 * step, Math.abs(a - b)]).filter(x => x > 0 && x < 100);
    return mk(`${t.head(kind)}\n${show(t.title, kind, t.items, v)}\n${t.pred(A, B)} 전체의 몇 %일까요?`, `${s}%`, shuffle(ws).map(x => `${x}%`),
      `${J(A, '은', '는')} ${a}%, ${J(B, '은', '는')} ${b}%이므로 ${t.pred(A, B)} 전체의 ${a} + ${b} = ${s}(%)예요.`); };
  // 06·15 「~ 이상 / ~ 미만」으로 나눈 항목. 경계 b, b+step, … 로 n개 항목
  const classes = (b, step, u, n) => { const B = range(0, n - 2).map(i => b + i * step);
    return { B, labels: range(0, n - 1).map(i => i === 0 ? `${B[0]}${u} 미만` : i === n - 1 ? `${B[n - 2]}${u} 이상` : `${B[i - 1]}${u} 이상 ${B[i]}${u} 미만`) }; };
  const pickRange = n => { const under = coin(), t = under ? R(1, n - 3) : R(1, n - 3), idx = under ? range(0, t) : range(t + 1, n - 1); return { under, t, idx, solo: under ? t : t + 1 }; };
  // 17·18 표의 백분율의 합
  const pctSum = (topic, totals, blanks) => () => { const t = topic(), T = pick(totals), p = etcLast(parts(5, 5, 5, 40, false)), c = p.map(x => x * T / 100), shown = sum(p.filter((_, i) => !blanks.includes(i)));
    return mk(`${t.intro} 조사하여 나타낸 표예요.\n${tbl(t.title, [[t.head, [...t.items, '합계']], ['학생 수(명)', [...c, T]], ['백분율(%)', [...p.map((x, i) => blanks.includes(i) ? '□' : x), '□']]])}\n각 항목의 백분율의 합은 몇 %일까요?`, '100%',
      [shown, ...shuffle([20, 40, 60, 80])].map(x => `${x}%`), `${blanks.map(i => `${t.items[i]}: [${c[i]}/${T}] × 100 = ${p[i]}(%)`).join(', ')}이므로 각 항목의 백분율을 모두 더하면 ${p.join(' + ')} = 100(%)예요.`); };
  // 23·24 알맞은 그래프 2개 고르기
  const pairQ = q => () => { const ok = ['띠그래프', '원그래프'], no = ['그림그래프', '막대그래프', '꺾은선그래프'], f = a => shuffle(a).join(', ');
    const ws = shuffle([...ok.flatMap(x => no.map(y => [x, y])), [no[0], no[1]], [no[0], no[2]], [no[1], no[2]]]).map(f), d = q();
    return mk(d[0], f(ok), ws, d[1]); };
  // 28~30 표를 보고 그림그래프로 나타내기 (한 항목을 기호로)
  const SYM = ['■', '▲', '●'];
  const cnt = (v, U) => { const a = Math.floor(v / U[0]), b = Math.floor((v - a * U[0]) / U[1]), c = (v - a * U[0] - b * U[1]) / U[2]; return [a, b, c]; };
  const draw = (v, U) => cnt(v, U).map((k, i) => SYM[i].repeat(k)).join('');
  const picto = cfg => () => { const c = cfg(), U = c.U, k = R(0, 3), v = c.vals[k], T = sum(c.vals), ent = c.ents[k], lab = U.map(x => `${x}${c.u}`);
    const ws = c.wrong(v, c.vals.filter((_, i) => i !== k)).filter(x => x > 0 && x !== v && x % U[2] === 0 && x < U[0] * 10 + (U[0] === 1000 ? 0 : 100));
    return mk(`${c.intro} 어림하여 나타낸 표예요.\n${tbl(c.title, [[c.head, [...c.cells, '합계']], [c.row, [...c.vals, T]], ['백분율(%)', [...c.vals.map(x => x * 100 / T), 100]]])}\n표를 보고 그림그래프로 나타내려고 해요.\n「그림: ${lab.map((l, i) => `${SYM[i]} ${l}`).join(' · ')}」\n${ent}의 ${J(c.what, '을', '를')} 그림그래프에 바르게 나타낸 것은 어느 것일까요?`, draw(v, U), ws.map(x => draw(x, U)),
      `${ent}의 ${J(c.what, '은', '는')} ${v}${c.u}이므로 ${cnt(v, U).map((n, i) => n ? `${SYM[i]}(${lab[i]}) ${n}개` : '').filter(Boolean).join(', ')}로 나타내요.`); };
  const GA = ['가', '나', '다', '라'], CF = {};   // CF: 28~30 의 자료 틀 (그림 유형도 같이 써요)

  const T = {
    1: defQ('띠', '띠그래프'),
    2: () => { const t = fav(4), f = (a, b) => `㉠ ${a}, ㉡ ${b}`;
      return mk(`${t.w}이 좋아하는 ${J(t.k, '을', '를')} 조사한 자료로 띠그래프를 그리려고 해요.\n「띠그래프를 그리려면 먼저 자료를 보고 각 항목의 ㉠을 구하고, 그 합계가 ㉡%가 되는지 확인해요.」\n㉠과 ㉡에 알맞은 말이나 수를 바르게 짝 지은 것은 어느 것일까요?`, f('백분율', 100),
        shuffle([f('수량', 1), f('수량', 100), f('백분율', 1), f('변화량', 1), f('변화량', 100), f('백분율', 10)]), '띠그래프를 그리려면 먼저 자료를 보고 각 항목의 백분율을 구해야 해요. 백분율의 합계는 100%가 되어야 해요.'); },
    3: sumQ('띠그래프', 5, 5, 5, 40),
    4: sumQ('띠그래프', 4, 10, 10, 50, fav, false),
    5: sumQ('띠그래프', 4, 5, 10, 40, sale),
    6: () => { const tp = pick([{ n: '키', b: pick([130, 135, 140]), step: 10, u: 'cm', intro: `${ni(pick(STU))}네 학교 학생들의 키를`, title: '키별 학생 수' }, { n: '몸무게', b: pick([30, 35]), step: 5, u: 'kg', intro: `${ni(pick(STU))}네 학교 학생들의 몸무게를`, title: '몸무게별 학생 수' },
        { n: '통학 시간', b: 10, step: 10, u: '분', intro: `${ni(pick(STU))}네 학교 학생들의 통학 시간을`, title: '통학 시간별 학생 수' }, { n: '하루 독서 시간', b: 20, step: 20, u: '분', intro: `${ni(pick(STU))}네 학교 학생들의 하루 독서 시간을`, title: '하루 독서 시간별 학생 수' }]);
      const { B, labels } = classes(tp.b, tp.step, tp.u, 5), v = parts(5, 5, 10, 30, false), r = pickRange(5), s = sum(r.idx.map(i => v[i])), cond = `${B[r.t]}${tp.u} ${r.under ? '미만' : '이상'}`;
      const ext = r.under ? s + v[r.t + 1] : s + v[r.t], less = s - v[r.under ? 0 : 4];
      return mk(`${tp.intro} 조사하여 나타낸 띠그래프예요.\n${show(tp.title, '띠그래프', labels, v)}\n${J(tp.n, '이', '가')} ${cond}인 학생은 전체의 몇 %일까요?`, `${s}%`, [v[r.solo], ...shuffle([100 - s, ext, less, s + 5, s - 5])].filter(x => x > 0 && x < 100).map(x => `${x}%`),
        `${J(tp.n, '이', '가')} ${cond}인 학생은 ${r.idx.map(i => `「${labels[i]}」(${v[i]}%)`).join(', ')}에 해당하므로 전체의 ${r.idx.map(i => v[i]).join(' + ')} = ${s}(%)예요.`); },
    7: () => { const season = Math.random() < 0.4, k = season ? '계절' : pick(Object.keys(FAV)), items = season ? ['봄', '여름', '가을', '겨울'] : sample(FAV[k], 4), v = parts(4, 5, 10, 45), mx = items[v.indexOf(Math.max(...v))];
      return mk(`${who()}이 좋아하는 ${J(k, '을', '를')} 조사하여 나타낸 띠그래프예요. 백분율은 적혀 있지 않아요.\n[좋아하는 ${k}] (띠그래프 · ▇ 한 칸 = 5%)\n${items.map((x, i) => `${x} ${'▇'.repeat(v[i] / 5)}`).join('\n')}\n가장 많은 학생들이 좋아하는 ${J(k, '은', '는')} 어느 것일까요?`, mx, items.filter(x => x !== mx),
        `띠그래프에서 길이가 가장 긴 것은 ${Y(mx)}. 따라서 가장 많은 학생들이 좋아하는 ${J(k, '은', '는')} ${Y(mx)}.`); },
    8: defQ('원', '원그래프'),
    9: () => { const t = fav(5), v = etcLast(parts(5, 5, 5, 40));
      return mk(`${t.head('원그래프')}\n${show(`${t.title}의 비율`, '원그래프', t.items, v)}\n이 원그래프에서 원 전체는 몇 %를 나타낼까요?`, '100%', shuffle([50, 75, 25, 10, Math.max(...v)]).map(x => `${x}%`),
        `원그래프에서 원 전체는 100%를 나타내요. 각 항목의 백분율을 모두 더해도 ${v.join(' + ')} = 100(%)예요.`); },
    10: () => { const t = fav(4), v = etcLast(parts(4, 1, 8, 45)), i = R(0, 2), A = t.items[i], o = v.filter((_, j) => j !== i);
      return mk(`${t.head('원그래프')}\n${show(t.title, '원그래프', t.items, v)}\n${J(A, '을', '를')} 좋아하는 학생은 전체의 몇 %일까요?`, `${v[i]}%`, [...o, 100 - v[i]].map(x => `${x}%`), `원그래프에서 ${J(A, '이', '가')} 차지하는 부분의 백분율은 ${v[i]}%예요. 따라서 ${J(A, '을', '를')} 좋아하는 학생은 전체의 ${v[i]}%예요.`); },
    11: sumQ('원그래프', 5, 1, 8, 40),
    12: () => { const t = fav(5), v = etcLast(parts(5, 5, 5, 40)), c = v.map(x => x / 5), [i, j] = sample(range(0, 3), 2).sort((x, y) => x - y), A = t.items[i], B = t.items[j], s = v[i] + v[j];
      return mk(`${t.head('원그래프')} 백분율은 적혀 있지 않아요.\n[${t.title}] (원그래프 · 원 전체를 작은 눈금 20칸으로 똑같이 나누었어요)\n${line(t.items, c, '칸')}\n${t.pred(A, B)} 전체의 몇 %일까요?`, `${s}%`, [c[i] + c[j], ...shuffle([v[i], v[j], 100 - s, s + 5, s - 5])].filter(x => x > 0 && x < 100).map(x => `${x}%`),
        `작은 눈금 한 칸이 5%를 나타내므로 ${J(A, '은', '는')} ${v[i]}%, ${J(B, '은', '는')} ${v[j]}%예요. 따라서 ${t.pred(A, B)} 전체의 ${v[i]} + ${v[j]} = ${s}(%)예요.`); },
    13: sumQ('원그래프', 5, 5, 5, 40),
    14: sumQ('원그래프', 5, 1, 6, 40),
    15: () => { const act = pick(['TV를 본', '책을 읽은', '운동을 한', '스마트폰을 사용한']), N = pick([200, 300, 400, 500, 600]), { B, labels } = classes(1, 1, '시간', 4), v = parts(4, 5, 10, 40), r = pickRange(4), s = sum(r.idx.map(i => v[i])), ans = N * s / 100, cond = `${B[r.t]}시간 ${r.under ? '미만' : '이상'}`;
      return mk(`${ni(pick(STU))}네 학교 학생 ${N}명이 어제 ${act} 시간을 조사하여 나타낸 원그래프예요.\n${show(`${act} 시간별 학생 수`, '원그래프', labels, v)}\n${act} 시간이 ${cond}인 학생은 몇 명일까요?`, `${ans}명`,
        [N * v[r.solo] / 100, ...shuffle([N * (100 - s) / 100, s, ans + N / 20, ans - N / 20, ans + N / 10])].filter(x => x > 0 && x < N).map(x => `${x}명`),
        `${act} 시간이 ${cond}인 경우는 ${r.idx.map(i => `「${labels[i]}」(${v[i]}%)`).join(', ')}이므로 전체의 ${r.idx.map(i => v[i]).join(' + ')} = ${s}(%)예요. 따라서 ${N} × [${s}/100] = ${ans}(명)이에요.`); },
    16: () => { const ns = sample(STU, 4), job = pick(['전교 학생 회장', '전교 학생 부회장', '어린이 회장']), Tt = pick([200, 300, 400, 500]), p = parts(4, 1, 5, 50).sort((a, b) => b - a), c = p.map(x => x * Tt / 100), i = R(0, 3);
      return mk(`${ni(ns[0])}네 학교 ${job} 후보자별 득표 수를 조사하여 나타낸 표예요.\n${tbl(`${job} 후보자별 득표 수`, [['후보자', [...ns, '합계']], ['득표 수(표)', [...c, Tt]], ['백분율(%)', [...p, 100]]])}\n${ni(ns[i])}의 득표 수는 전체의 몇 %일까요?`, `${p[i]}%`,
        [...p.filter((_, j) => j !== i), 100 - p[i]].map(x => `${x}%`), `표에서 ${ni(ns[i])}의 백분율을 찾으면 ${p[i]}%예요. [${c[i]}/${Tt}] × 100 = ${p[i]}(%)로 구할 수도 있어요.`); },
    17: pctSum(() => { const t = fav(5); return { intro: `${t.w}이 좋아하는 ${J(t.k, '을', '를')}`, title: t.title, head: t.k, items: t.items }; }, [20, 40], [2, 3]),
    18: pctSum(() => ({ intro: `${who()}의 취미를`, title: '취미별 학생 수', head: '취미', items: [...sample(['운동', '게임', '그림', '독서', '음악 감상', '요리', '노래'], 4), '기타'] }), [40, 60, 80], [0, 1]),
    19: () => { const tp = pick([{ intro: `${ni(pick(STU))}네 마을 토지의 용도별 넓이를`, title: '토지의 용도별 넓이', head: '용도', row: '넓이(km²)', items: ['논', '주택', '밭', '산림'], whole: '토지 넓이', of: x => `${x}의 넓이` },
        { intro: '어느 도서관에 있는 책을 종류별로', title: '종류별 책 수', head: '종류', row: '책 수(권)', items: sample(['동화책', '과학책', '위인전', '만화책', '소설책'], 4), whole: '책 수', of: x => `${x}의 수` },
        { intro: '네 마을의 쌀 생산량을', title: '마을별 쌀 생산량', head: '마을', row: '생산량(t)', items: GA.map(x => `${x} 마을`), whole: '쌀 생산량', of: x => `${x}의 쌀 생산량` }]);
      const Tt = pick([200, 300, 400, 500]), p = parts(4, 5, 5, 50), c = p.map(x => x * Tt / 100), i = R(0, 3), ans = p[i], o = p.filter((_, j) => j !== i);
      return mk(`${tp.intro} 조사하여 나타낸 표예요.\n${tbl(tp.title, [[tp.head, [...tp.items, '합계']], [tp.row, [...c, Tt]], ['백분율(%)', [...p.map((x, j) => j === i ? '□' : x), 100]]])}\n전체 ${tp.whole}에 대한 ${tp.of(tp.items[i])}의 백분율은 몇 %일까요?`, `${ans}%`,
        shuffle([ans + 5, ans - 5, ans + 10, ans - 10, ...o]).filter(x => x > 0).map(x => `${x}%`), `백분율의 합계는 100%이므로 ${tp.of(tp.items[i])}의 백분율은 100 − ${o.join(' − ')} = ${ans}(%)예요.`); },
    20: () => { const tp = pick([{ intro: '어느 주차장에 있는 자동차 색깔을', title: '색깔별 자동차 수', head: '색깔', row: '자동차 수(대)', items: [...sample(['검은색', '흰색', '회색', '파란색', '빨간색'], 3), '기타'], ask: 2 },
        { intro: '어느 학교 학생들의 혈액형을', title: '혈액형별 학생 수', head: '혈액형', row: '학생 수(명)', items: ['A형', 'B형', 'O형', 'AB형'], ask: 3 }, { intro: '어느 공원에 있는 나무의 종류를', title: '종류별 나무 수', head: '종류', row: '나무 수(그루)', items: [...sample(['소나무', '은행나무', '단풍나무', '벚나무', '느티나무'], 3), '기타'], ask: 2 }]);
      const Tt = R(2, 10) * 200, p = etcLast(parts(4, 1, 6, 50).sort((a, b) => b - a)), c = p.map(x => x * Tt / 100), i = R(0, tp.ask), X = tp.items[i], M = ['㉠', '㉡', '㉢', '㉣'], ord = shuffle(range(0, 3)), opt = m => `${M[m]} (${p[ord[m]]}칸)`, am = ord.indexOf(i);
      return mk(`${tp.intro} 조사하여 나타낸 표를 보고 원그래프로 나타내려고 해요.\n${tbl(tp.title, [[tp.head, [...tp.items, '합계']], [tp.row, [...c, Tt]], ['백분율(%)', [...p, 100]]])}\n[원그래프의 각 부분이 차지하는 작은 눈금 수] (작은 눈금 한 칸 = 1%)\n${range(0, 3).map(m => `${M[m]}: ${p[ord[m]]}칸`).join(' · ')}\n원그래프에서 ${J(X, '을', '를')} 나타내는 부분은 어느 것일까요?`, opt(am), range(0, 3).filter(m => m !== am).map(opt),
        `${J(X, '은', '는')} 백분율이 ${p[i]}%이므로 작은 눈금이 ${p[i]}칸인 ${M[am]} 부분이에요.`); },
    21: () => { const t = fav(4), p = etcLast(parts(4, 1, 8, 45)), f = v => t.items.map((x, i) => `${x} ${v[i]}%`).join(', '), sw = (a, b) => { const v = p.slice(); [v[a], v[b]] = [v[b], v[a]]; return v; };
      return mk(`${t.head('띠그래프')}\n${show(t.title, '띠그래프', t.items, p)}\n이 띠그래프를 원그래프로 바르게 나타낸 것은 어느 것일까요?`, f(p), shuffle([sw(1, 2), sw(0, 3), sw(0, 1), sw(2, 3), [p[3], p[2], p[1], p[0]]].map(f)),
        `원그래프에서도 각 항목이 차지하는 백분율은 띠그래프와 같아야 해요. 띠그래프의 백분율만큼 원을 나누어 ${f(p)}로 나타낸 것이 바른 원그래프예요.`); },
    22: () => { const tp = pick([{ intro: '어느 학교 도서관의 장르별 책의 수를', title: '장르별 책 수의 비율', items: ['문학', '역사', '과학'], of: x => `${x} 도서 수는` }, { intro: '어느 마을의 토지 이용 넓이를', title: '토지 이용 넓이의 비율', items: ['논', '밭', '과수원'], of: x => `${x}의 넓이는` },
        { intro: '어느 도시의 종류별 쓰레기 배출량을', title: '종류별 쓰레기 배출량의 비율', items: ['음식물', '재활용', '일반'], of: x => `${x} 쓰레기의 양은` }]), y0 = pick([2014, 2016, 2018, 2020]), ys = [y0, y0 + 2, y0 + 4];
      const row = () => { for (;;) { const a = R(250, 420), b = R(200, 400), c = 1000 - a - b; if (c >= 200 && c <= 450) return [a, b, c]; } };
      let a, b, ans; do { a = R(200, 420); b = R(20, 41) * 10 + (10 - a % 10); ans = (1000 - a - b) / 10; } while (a % 10 === 0 || ans < 20 || ans > 50);
      const k = R(0, 2), lastRow = [d1(a), d1(b)], cell = range(0, 2).map(i => i === k ? '□%' : `${lastRow.shift()}%`), rows = [row(), row()].map(r => r.map(x => `${d1(x)}%`)).concat([cell]);
      return mk(`${ys[0]}년부터 ${ys[2]}년까지 ${tp.intro} 조사하여 나타낸 띠그래프예요.\n[${tp.title}] (띠그래프)\n${rows.map((r, y) => `${ys[y]}년 → ${tp.items.map((x, i) => `${x}: ${r[i]}`).join(' · ')}`).join('\n')}\n${ys[2]}년의 ${tp.of(tp.items[k])} 전체의 몇 %일까요?`, `${ans}%`,
        [ans + 1, ...shuffle([ans - 1, ans + 2, ans - 2, ans + 10])].map(x => `${x}%`), `백분율의 합계는 100%이고 100 − ${d1(a)} − ${d1(b)} = ${ans}이므로 ${ys[2]}년의 ${tp.of(tp.items[k])} 전체의 ${ans}%예요.`); },
    23: pairQ(() => [pick(['비율을 이용해 그리는 그래프를 모두 고른 것은 어느 것일까요?', '실제 수량이 아니라 비율(백분율)을 이용해 그리는 그래프를 모두 고른 것은 어느 것일까요?', `${ni(pick(STU))}는 조사한 자료의 비율을 이용해 그래프를 그리려고 해요. 비율을 이용해 그리는 그래프를 모두 고른 것은 어느 것일까요?`]),
      '꺾은선그래프, 막대그래프, 그림그래프는 실제 수량을 선, 막대, 그림으로 나타낸 그래프예요. 띠그래프와 원그래프는 비율을 이용해 그리는 그래프예요.']),
    24: pairQ(() => { const d = pick([['각 항목끼리의 비율을 쉽게 비교할 수 있어요.', '각 항목끼리의 비율을 쉽게 비교할 수 있는'], ['전체에 대한 각 부분의 비율을 한눈에 알아보기 쉬워요.', '전체에 대한 각 부분의 비율을 한눈에 알아보기 쉬운'], ['각 항목의 백분율을 구해서 그리고, 백분율의 합계는 100%예요.', '각 항목의 백분율을 구해서 그리는']]);
      return [`다음 설명으로 알맞은 그래프를 모두 고른 것은 어느 것일까요?\n「${d[0]}」`, `${d[1]} 그래프는 띠그래프와 원그래프예요.`]; }),
    25: () => { const d = pick([['그림그래프', '그림의 크기로 수량의 많고 적음을 알 수 있어요.', '그림그래프는 그림의 크기와 수로 수량의 많고 적음을 쉽게 알 수 있어요.'], ['그림그래프', '조사한 수량을 그림의 크기와 개수로 나타내요.', '그림그래프는 조사한 수량을 그림의 크기와 개수로 나타낸 그래프예요.'],
        ['막대그래프', '막대의 길이로 수량의 많고 적음을 한눈에 비교할 수 있어요.', '막대그래프는 막대의 길이로 수량의 많고 적음을 한눈에 비교하기 쉬워요.'], ['띠그래프', '전체에 대한 각 부분의 비율을 띠 모양에 나타내요.', '전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프는 띠그래프예요.'],
        ['원그래프', '전체에 대한 각 부분의 비율을 원 모양에 나타내요.', '전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프는 원그래프예요.']]);
      return mk(`다음 설명으로 알맞은 그래프는 어느 것일까요?\n「${d[1]}」`, d[0], shuffle(GRAPHS.filter(g => g !== d[0])), d[2]); },
    26: () => { const act = pick(['스마트폰 사용', '독서', '운동', '컴퓨터 사용']), w = ni(pick(STU)), DAYS = ['월', '화', '수', '목', '금', '토', '일'], d0 = R(0, 3), ds = range(d0, d0 + 3).map(i => `${DAYS[i]}요일`), p = parts(4, 10, 10, 40), m = pick([2, 3, 4]);
      const ratio = pick(['띠그래프', '원그래프']), other = pick(['막대그래프', '꺾은선그래프']), first = coin(), lr = first ? '㉮' : '㉯', lo = first ? '㉯' : '㉮';
      const g1 = `${lr} ${ratio} [요일별 ${act} 시간의 비율]\n${line(ds, p)}`, g2 = `${lo} ${other} [요일별 ${act} 시간]\n${line(ds, p.map(x => x * m), '분')}`;
      return mk(`${w}의 요일별 ${act} 시간을 조사하여 두 그래프로 나타냈어요.\n${first ? `${g1}\n${g2}` : `${g2}\n${g1}`}\n㉮와 ㉯ 중에서 전체에 대한 각 부분의 비율을 비교하기 더 쉬운 그래프는 어느 것일까요?`, `${lr} ${ratio}`, [`${lo} ${other}`, '그림그래프', '표'],
        `전체에 대한 각 부분의 비율을 한눈에 비교하기 쉬운 그래프는 ${ratio}예요. 따라서 비율을 나타낸 ${lr} 그래프가 비율을 비교하기 더 쉬워요.`); },
    27: () => { const w = ni(pick(STU)), s = pick(['월별 최고 기온', '연도별 인구', `${w}의 월별 키`, '시각별 운동장의 온도', '연도별 쌀 생산량', `${w}의 학년별 몸무게`, '월별 강수량', '날짜별 강낭콩의 키', '연도별 초등학생 수', '시각별 교실의 온도']);
      return mk(`${s}의 변화를 나타내기에 가장 좋은 그래프는 어느 것일까요?`, '꺾은선그래프', shuffle(GRAPHS.filter(g => g !== '꺾은선그래프')), `시간에 따라 변하는 ${s}의 변화를 나타내기에 좋은 그래프는 꺾은선그래프예요.`); },
    28: picto(CF[28] = () => { const tp = pick([{ g: '도서관', what: '대출 건수', u: '건', intro: '어느 지역 네 도서관의 한 달 동안의 대출 건수를' }, { g: '마을', what: '쌀 생산량', u: 'kg', intro: '네 마을의 쌀 생산량을' }, { g: '공장', what: '장난감 생산량', u: '개', intro: '네 공장의 한 달 동안의 장난감 생산량을' }]), Tt = pick([5000, 6000, 8000]);
      const dg = v => [Math.floor(v / 1000), Math.floor(v / 100) % 10, Math.floor(v / 10) % 10], val = d => d[0] * 1000 + d[1] * 100 + d[2] * 10;
      return { ...tp, U: [1000, 100, 10], title: `${tp.g}별 ${tp.what}`, head: tp.g, cells: GA, ents: GA.map(x => `${x} ${tp.g}`), row: `${tp.what}(${tp.u})`, vals: parts(4, 1, 6, 50).sort((a, b) => b - a).map(x => x * Tt / 100),
        wrong: (v, o) => { const [a, b, c] = dg(v); return [...shuffle([val([b, a, c]), val([a, c, b]), val([c, b, a]), val([b, c, a])]), ...shuffle([v + 100, v - 100, v + 1000, v + 10, v - 10, ...o])]; } }; }),
    29: picto(CF[29] = () => { const tp = pick([{ title: '국립공원별 방문객 수', head: '국립공원', cells: ['지리산', '설악산', '한라산', '북한산'], row: '방문객 수(만 명)', u: '만 명', what: '방문객 수', intro: '어느 해 네 국립공원의 방문객 수를' },
        { title: '대륙별 관광객 수', head: '대륙', cells: ['유럽', '아시아', '아메리카', '아프리카'], row: '관광객 수(천만 명)', u: '천만 명', what: '관광객 수', intro: '어느 해 네 대륙을 방문한 관광객 수를' },
        { title: '박물관별 관람객 수', head: '박물관', cells: GA, ents: GA.map(x => `${x} 박물관`), row: '관람객 수(만 명)', u: '만 명', what: '관람객 수', intro: '어느 해 네 박물관의 관람객 수를' }]), m = pick([1, 3]);
      return { ...tp, ents: tp.ents || tp.cells, U: [10, 5, 1], vals: parts(4, 5, 5, 45).sort((a, b) => b - a).map(x => x * m), wrong: (v, o) => shuffle([v + 5, v - 5, v + 10, v - 10, v + 1, v - 4, v + 6, ...o]) }; }),
    30: picto(CF[30] = () => { const crop = pick(['사과', '배', '쌀', '감자', '고구마', '양파']), cells = sample(['경북', '충북', '경남', '전북', '강원', '경기', '충남', '전남'], 4);
      return { title: `지역별 ${crop} 수확량`, head: '지역', cells, ents: cells, row: '수확량(만 t)', u: '만 t', what: `${crop} 수확량`, intro: `어느 해 네 지역의 ${crop} 수확량을`, U: [10, 5, 1], vals: parts(4, 1, 8, 48).sort((a, b) => b - a).map(x => x * 2),
        wrong: (v, o) => shuffle([v + 5, v - 5, v + 10, v - 10, v + 1, v - 1, v + 4, v - 4, ...o]) }; })
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 띠그래프·원그래프·표·그림그래프를 그려서 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g615_ 로 시작해요) =====
  // 띠의 칸 너비와 원의 부채꼴 크기는 답을 계산한 백분율 그대로예요. 그림 인수에서 여러 값은 _ 로, 여러 줄은 ; 로 이어요. 글자의 | 는 줄 바꿈이에요.
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const HD = '#e3eefb', GL = '#51627a', RD = '#c0262b', COL = ['#f6c9a8', '#d9e4a6', '#f8e59a', '#c9b8e2', '#aadbea', '#f4bccb'], us = s => String(s).split('_'), TAU = 2 * Math.PI;
  const wlen = s => [...String(s)].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.58 : 1), 0);   // 글자 너비 (한글 1, 숫자·기호 0.58)
  const rc = (x, y, w, h, fill = '#fff', sw = 1.2, ex = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" stroke="${GL}" stroke-width="${sw}" ${ex}/>`;
  const ln = (x1, y1, x2, y2, col = OL, sw = 1) => `<path d="M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}" fill="none" stroke="${col}" stroke-width="${sw}"/>`;
  const dot = (x, y, col = RD, r = '1.600') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}"/>`;
  const block = (x, yc, L, size, anchor = 'middle') => { const lh = size * 1.15, y0 = yc + size * 0.36 - (L.length - 1) * lh / 2; return L.map((t, i) => txt(x, y0 + i * lh, t, f1(size), OL, anchor)).join(''); };   // 여러 줄 글자를 yc 가운데에
  const ttl = (W, s) => s ? txt(W / 2, 13, s, f1(Math.min(11.5, (W - 8) / wlen(s)))) : '';
  const labOf = (name, sh) => [...String(name).split('|'), ...(sh ? [`(${sh})`] : [])].filter(t => t !== '');
  // ---- 띠그래프: 0~100(%) 눈금 + 백분율에 꼭 맞는 칸. rl: 줄 이름(2018년_2020년…), vals·shows: 줄마다 ; 로, tot: 전체(100 또는 1000)
  FIG.add('g615_band', (title, rl, items, vals, shows, tot) => { const It = us(items), Rw = String(vals).split(';').map(r => us(r).map(Number)), Sh = String(shows).split(';').map(us), RL = rl ? us(rl) : [], T = +tot || 100;
    const W = 280, x0 = RL.length ? 44 : 8, x1 = W - 26, bw = x1 - x0; let b = ttl(W, title), y = (title ? 20 : 4) + 7;
    for (let k = 0; k <= 20; k++) { const x = x0 + bw * k / 20; b += ln(x, y + (k % 2 ? 5.5 : 3), x, y + 8, OL, 0.9); if (k % 2 === 0) b += txt(x, y, k * 5, 7); }
    b += txt(x1 + 8, y, '(%)', 6.5, OL, 'start') + ln(x0, y + 8, x1, y + 8, OL, 0.9); y += 9;
    Rw.forEach((V, r) => { const sh = Sh[r] || [], Ls = V.map((_, i) => labOf(It[i], sh[i])), h = Math.max(26, Math.max(...Ls.map(L => L.length)) * 10 + 6), out = []; let x = x0;
      V.forEach((v, i) => { const w = v / T * bw, L = Ls[i], size = Math.min(8.5, (w - 3) / Math.max(...L.map(wlen), 0.1)); b += rc(x, y, w, h, COL[i % 6], 1.1);
        if (size >= 6.3) b += block(x + w / 2, y + h / 2, L, size); else if (L.length) out.push({ cx: x + w / 2, s: `${String(It[i]).split('|').join(' ')}${sh[i] ? ` (${sh[i]})` : ''}` }); x += w; });
      if (RL[r]) b += txt(x0 - 5, y + h / 2 + 3, RL[r], 8.5, OL, 'end');
      y += h;
      if (out.length) { const fo = 8; let e = 2; out.forEach(o => { o.w = wlen(o.s) * fo + 4; o.x = Math.max(o.cx - o.w / 2, e); e = o.x + o.w + 4; });
        let lim = W - 2; for (let i = out.length - 1; i >= 0; i--) { out[i].x = Math.min(out[i].x, lim - out[i].w); lim = out[i].x - 4; }
        out.forEach(o => { b += ln(o.cx, y - 5, o.x + o.w / 2, y + 8, RD, 0.9) + dot(o.cx, y - 5) + txt(o.x + o.w / 2, y + 17, o.s, fo); }); y += 20; }
      y += 5; });
    return svg(W, f1(y), b, 'big'); });
  // ---- 원그래프: 12시 방향에서 시계 방향으로, 백분율에 꼭 맞는 부채꼴. 글자가 안 들어가는 좁은 부분은 밖에 적고 선으로 이어요. minor: 둘레의 작은 눈금 수(20 또는 100), nums: 0·25·50·75
  const pieBody = (cx, cy, R, It, V, Sh, minor, fs, nums) => { let b = '', cum = 0; const out = [], pt = (a, r) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
    const segs = V.map((v, i) => { const a0 = cum / 100 * TAU; cum += v; const a1 = cum / 100 * TAU; return { i, a0, a1, am: (a0 + a1) / 2 }; });
    segs.forEach(s => { const p0 = pt(s.a0, R), p1 = pt(s.a1, R); b += `<path d="M${cx} ${cy} L${f1(p0[0])} ${f1(p0[1])} A${R} ${R} 0 ${s.a1 - s.a0 > Math.PI ? 1 : 0} 1 ${f1(p1[0])} ${f1(p1[1])} Z" fill="${COL[s.i % 6]}" stroke="${OL}" stroke-width="1.1" stroke-linejoin="round"/>`; });
    const M = +minor || 4; for (let k = 0; k < M; k++) { const a = k / M * TAU, p = pt(a, R), q = pt(a, R + (k * 4 % M === 0 ? 5 : M === 100 && k % 5 ? 2 : 3.2)); b += ln(p[0], p[1], q[0], q[1], OL, k * 4 % M === 0 ? 1.2 : 0.7); }
    if (nums) b += txt(cx, cy - R - 7, 0, 7) + txt(cx + R + 7, cy + 2.5, 25, 7, OL, 'start') + txt(cx, cy + R + 12.5, 50, 7) + txt(cx - R - 7, cy + 2.5, 75, 7, OL, 'end');
    segs.forEach(s => { const L = labOf(It[s.i], Sh[s.i]); if (!L.length) return; const mw = Math.max(...L.map(wlen));
      const ins = (x, y) => { const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy); if (r > R - 2) return false; let a = Math.atan2(dx, -dy); if (a < 0) a += TAU; const pad = 2 / Math.max(r, 1); return a - s.a0 > pad && s.a1 - a > pad; };
      for (const f of [fs, fs - 0.8, fs - 1.6].filter(f => f >= 6.3)) for (const rr of [0.58, 0.68, 0.5, 0.76]) { const c = pt(s.am, R * rr), w = mw * f + 2, h = L.length * f * 1.15 + 1;
        if ([[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([p, q]) => ins(c[0] + p * w / 2, c[1] + q * h / 2))) { b += block(c[0], c[1], L, f); return; } }
      out.push({ s, L }); });
    const fo = Math.max(6.5, fs - 0.5);
    [1, -1].forEach(sg => { const arr = out.filter(o => (Math.sin(o.s.am) >= 0) === (sg > 0)).map(o => ({ ...o, h: o.L.length * fo * 1.15, y: cy - (R + 13) * Math.cos(o.s.am) })).sort((p, q) => p.y - q.y);
      for (let i = 1; i < arr.length; i++) arr[i].y = Math.max(arr[i].y, arr[i - 1].y + (arr[i - 1].h + arr[i].h) / 2 + 2);
      for (let i = arr.length - 1, lim = cy + R + 14; i >= 0; i--) { arr[i].y = Math.min(arr[i].y, lim); lim = arr[i].y - (arr[i].h + (arr[i - 1] || arr[i]).h) / 2 - 2; }
      arr.forEach(o => { const dy = Math.max(0, Math.abs(o.y - cy) - o.h / 2), e = nums && Math.abs(o.y - cy) < o.h / 2 + 5 ? R + 18 : Math.max(Math.sqrt(Math.max(0, (R + 8) ** 2 - dy * dy)) + 5, 11), x = cx + sg * e, p = pt(o.s.am, R * 0.84);
        b += ln(p[0], p[1], x - sg * 2, o.y, RD, 0.9) + dot(p[0], p[1]) + block(x, o.y, o.L, fo, sg > 0 ? 'start' : 'end'); }); });
    return b; };
  FIG.add('g615_pie', (title, items, vals, shows, minor) => { const W = 270, R = 54, cy = (title ? 20 : 4) + 22 + R;
    return svg(W, cy + R + 26, ttl(W, title) + pieBody(W / 2, cy, R, us(items), us(vals).map(Number), us(shows), minor, 8.5, true), 'big'); });
  // 작은 원그래프 4개 (㉮ ㉯ / ㉰ ㉱)
  FIG.add('g615_pies', (items, vals, marks) => { const It = us(items), Mk = us(marks), W = 310, cwd = W / 2, chh = 120; let b = '';
    String(vals).split(';').forEach((r, k) => { const V = us(r).map(Number), x = (k % 2) * cwd, y = Math.floor(k / 2) * chh; b += rc(x + 2, y + 2, cwd - 4, chh - 4, '#fbfdff', 1, 'rx="8"') + txt(x + 8, y + 16, Mk[k], 12, '#1d5fbf', 'start') + pieBody(x + cwd / 2, y + chh / 2 + 2, 32, It, V, V.map(v => `${v}%`), 20, 7.6, false); });
    return svg(W, 2 * chh, b, 'big'); });
  // ---- 표: 줄은 ; 칸은 _ 로. 첫 줄·첫 칸은 머리글. lg: 그림그래프의 그림 뜻(1000건_100건_10건)을 아래에 적어요
  const cell = (x, y, w, h, s, fill, max) => { const L = String(s).split('|'), size = Math.min(max, (w - 5) / Math.max(...L.map(wlen), 0.1)); return rc(x, y, w, h, fill) + block(x + w / 2, y + h / 2, L, size); };
  const ICO = [(x, y) => `<rect x="${f1(x - 4.6)}" y="${f1(y - 4.6)}" width="9.2" height="9.2" fill="#33415c"/>`, (x, y) => `<polygon points="${f1(x)},${f1(y - 5)} ${f1(x + 5.2)},${f1(y + 4.4)} ${f1(x - 5.2)},${f1(y + 4.4)}" fill="#e5484d"/>`, (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.200" fill="#2f9e62"/>`];
  const legend = (W, y, lg) => { const Lb = us(lg), ws = Lb.map(s => 14 + wlen(s) * 8.5 + 12); let x = (W - sum(ws) + 12) / 2, b = ''; Lb.forEach((s, i) => { b += ICO[i](x + 5, y) + txt(x + 14, y + 3, s, 8.5, OL, 'start'); x += ws[i]; }); return b; };
  FIG.add('g615_tbl', (title, rows, lg) => { const Rw = String(rows).split(';').map(us), n = Rw[0].length - 1, W = 280, lw = n >= 6 ? 58 : 66, cw = (W - 2 - lw) / n; let y = title ? 20 : 2, b = ttl(W, title);
    Rw.forEach((r, k) => { const h = r.some(c => c.includes('|')) ? 28 : 21; r.forEach((c, i) => { const hd = k === 0 || i === 0; b += cell(i ? 1 + lw + (i - 1) * cw : 1, y, i ? cw : lw, h, c, hd ? HD : '#fff', hd ? 9.5 : 10.5); }); y += h; });
    if (lg) { b += legend(W, y + 13, lg); y += 20; }
    return svg(W, y + 2, b, 'big'); });
  // ---- 그림그래프: 네 곳의 칸에 큰 그림·작은 그림을 늘어놓아요. cnts: 3x6x0_?_… (? 는 물음표 칸)
  const icons = (x0, y0, cnt, per = 9, pitch = 12.5) => { let b = '', k = 0; cnt.forEach((c, i) => { for (let j = 0; j < c; j++, k++) b += ICO[i](x0 + (k % per) * pitch, y0 + Math.floor(k / per) * pitch); }); return b; };
  FIG.add('g615_pg', (title, names, cnts, lg) => { const Nm = us(names), Cn = us(cnts), W = 280, cwd = 128, chh = 60; let b = rc(1, 20, W - 2, 2 * chh + 18, '#eef6e6', 1, 'rx="10"') + ttl(W, title);
    Nm.forEach((s, k) => { const x = 8 + (k % 2) * (cwd + 8), y = 26 + Math.floor(k / 2) * (chh + 6), tw = wlen(s) * 9 + 10; b += rc(x, y, cwd, chh, '#fff', 1.2, 'rx="6"') + rc(x, y, tw, 15, '#cfe3f7', 1.2, 'rx="5"') + txt(x + tw / 2, y + 11, s, 9);
      b += Cn[k] === '?' ? txt(x + cwd / 2, y + 46, '?', 26, RD) : icons(x + 14, y + 24, Cn[k].split('x').map(Number)); });
    return svg(W, 26 + 2 * chh + 36, b + legend(W, 26 + 2 * chh + 24, lg), 'big'); });
  FIG.add('g615_ic', (a, b2, c) => { const cnt = [+a, +b2, +c], rows = Math.ceil(sum(cnt) / 9) || 1; return svg(128, 52, rc(1, 1, 126, 50, '#fff', 1.4, 'rx="7"') + icons(14, 26 - (rows - 1) * 6.25, cnt), 'wide'); });
  // ---- 막대그래프·꺾은선그래프 (26번의 견줄 그래프). 세로 눈금 한 칸 = step
  FIG.add('g615_chart', (title, xs, vals, step, unit, kind) => { const X = us(xs), V = us(vals).map(Number), s = +step, n = Math.ceil(Math.max(...V) / s) + 1, W = 280, x0 = 44, x1 = W - 12, ch = 15, y0 = 28, yb = y0 + n * ch, cw = (x1 - x0) / X.length, xv = i => x0 + (i + 0.5) * cw, yv = v => yb - v / s * ch;
    let b = ttl(W, title) + rc(x0, y0, x1 - x0, n * ch, '#fff', 1.2) + txt(x0 - 4, y0 + 3, `(${unit})`, 7.5, OL, 'end');
    for (let i = 0; i < n; i++) b += (i ? ln(x0, yb - i * ch, x1, yb - i * ch, '#a9d3ee', 0.8) : '') + txt(x0 - 4, yb - i * ch + 3, i * s, 7.5, OL, 'end');
    X.forEach((t, i) => { b += txt(xv(i), yb + 12, t, 8.5) + (kind === 'bar' ? `<rect x="${f1(xv(i) - 9)}" y="${f1(yv(V[i]))}" width="18" height="${f1(yb - yv(V[i]))}" fill="#f6b3b3" stroke="${OL}" stroke-width="1.2"/>` : ln(xv(i), y0, xv(i), yb, '#a9d3ee', 0.8)); });
    if (kind !== 'bar') b += `<path d="M${V.map((v, i) => `${f1(xv(i))} ${f1(yv(v))}`).join(' L')}" fill="none" stroke="#e5484d" stroke-width="1.9" stroke-linejoin="round"/>` + V.map((v, i) => dot(xv(i), yv(v), OL, '2.400')).join('');
    return svg(W, yb + 18, b, 'big'); });

  const pc = v => v.map(x => `${x}%`);
  const BAND = (title, items, vals, shows) => fg('g615_band', title, '', items.join('_'), vals.join('_'), (shows || pc(vals)).join('_'), 100);
  const PIE = (title, items, vals, shows, minor = 20) => fg('g615_pie', title, items.join('_'), vals.join('_'), (shows || pc(vals)).join('_'), minor);
  const hcell = s => wlen(s) > 7 && s.includes('(') ? s.replace('(', '|(') : s, icell = s => wlen(s) <= 4.2 ? s : String(s).includes(' ') ? String(s).replace(' ', '|') : `${String(s).slice(0, 2)}|${String(s).slice(2)}`;
  const TB = (title, rows, lg = '') => fg('g615_tbl', title, rows.map((r, k) => [hcell(r[0]), ...r[1].map(c => k ? c : icell(c))].join('_')).join(';'), lg);
  const desc = v => v.slice().sort((x, y) => y - x);   // 큰 것부터 (가장 작은 것이 기타)

  // 03~05·11·13·14 (그림) 두 항목의 백분율의 합
  const sumQF = (kind, n, step, lo, hi, topic = fav, uniq = true) => () => { const t = topic(n), v = desc(parts(n, step, lo, hi, uniq)), [i, j] = sample(range(0, n - 2), 2).sort((x, y) => x - y), a = v[i], b = v[j], s = a + b, A = t.items[i], B = t.items[j];
    const ws = (step === 1 ? [a, b, 100 - s, s + 1, s - 1, s + 10, s - 10] : [a, b, 100 - s, s + step, s - step, s + 2 * step, Math.abs(a - b)]).filter(x => x > 0 && x < 100);
    return mk(`${t.head(kind)}\n${(kind === '띠그래프' ? BAND : PIE)(t.title, t.items, v)}\n${t.pred(A, B)} 전체의 몇 %일까요?`, `${s}%`, shuffle(ws).map(x => `${x}%`),
      `${J(A, '은', '는')} ${a}%, ${J(B, '은', '는')} ${b}%이므로 ${t.pred(A, B)} 전체의 ${a} + ${b} = ${s}(%)예요.`); };
  // 17·18 (그림) 표의 백분율의 합
  const pctSumF = (topic, totals, blanks) => () => { const t = topic(), Tt = pick(totals), p = etcLast(parts(5, 5, 5, 40, false)), c = p.map(x => x * Tt / 100), shown = sum(p.filter((_, i) => !blanks.includes(i)));
    return mk(`${t.intro} 조사하여 나타낸 표예요.\n${TB(t.title, [[t.head, [...t.items, '합계']], ['학생 수(명)', [...c, Tt]], ['백분율(%)', [...p.map((x, i) => blanks.includes(i) ? '□' : x), '□']]])}\n각 항목의 백분율의 합은 몇 %일까요?`, '100%',
      [shown, ...shuffle([20, 40, 60, 80])].map(x => `${x}%`), `${blanks.map(i => `${t.items[i]}: [${c[i]}/${Tt}] × 100 = ${p[i]}(%)`).join(', ')}이므로 각 항목의 백분율을 모두 더하면 ${p.join(' + ')} = 100(%)예요.`); };
  // 28~30 (그림) 표를 보고 그림그래프의 빈칸(?)에 들어갈 그림 고르기
  const pictoF = cfg => () => { const c = cfg(), U = c.U, k = R(0, 3), v = c.vals[k], Tt = sum(c.vals), ent = c.ents[k], lab = U.map(x => `${x}${c.u}`), card = x => fg('g615_ic', ...cnt(x, U));
    const ws = c.wrong(v, c.vals.filter((_, i) => i !== k)).filter(x => x > 0 && x !== v && x % U[2] === 0 && x < U[0] * 10 + (U[0] === 1000 ? 0 : 100));
    return mk(`${c.intro} 어림하여 나타낸 표를 보고 그림그래프로 나타내고 있어요.\n${TB(c.title, [[c.head, [...c.cells, '합계']], [c.row, [...c.vals, Tt]], ['백분율(%)', [...c.vals.map(x => x * 100 / Tt), 100]]])}\n${fg('g615_pg', c.title, c.ents.join('_'), c.vals.map((x, i) => i === k ? '?' : cnt(x, U).join('x')).join('_'), lab.join('_'))}\n그림그래프의 ? 자리에 ${ent}의 ${J(c.what, '을', '를')} 바르게 나타낸 것은 어느 것일까요?`, card(v), ws.map(card),
      `${ent}의 ${J(c.what, '은', '는')} ${v}${c.u}이므로 ${cnt(v, U).map((n, i) => n ? `${SYM[i]}(${lab[i]}) ${n}개` : '').filter(Boolean).join(', ')}로 나타내요.`); };

  Object.assign(T, {
    3: sumQF('띠그래프', 5, 5, 5, 40),
    4: sumQF('띠그래프', 4, 10, 10, 50, fav, false),
    5: sumQF('띠그래프', 4, 5, 10, 40, sale),
    6: () => { const tp = pick([{ n: '키', b: pick([130, 135, 140]), step: 10, u: 'cm', intro: `${ni(pick(STU))}네 학교 학생들의 키를`, title: '키별 학생 수' }, { n: '몸무게', b: pick([30, 35]), step: 5, u: 'kg', intro: `${ni(pick(STU))}네 학교 학생들의 몸무게를`, title: '몸무게별 학생 수' },
        { n: '통학 시간', b: 10, step: 10, u: '분', intro: `${ni(pick(STU))}네 학교 학생들의 통학 시간을`, title: '통학 시간별 학생 수' }, { n: '하루 독서 시간', b: 20, step: 20, u: '분', intro: `${ni(pick(STU))}네 학교 학생들의 하루 독서 시간을`, title: '하루 독서 시간별 학생 수' }]);
      const { B, labels } = classes(tp.b, tp.step, tp.u, 5), v = parts(5, 5, 10, 30, false), r = pickRange(5), s = sum(r.idx.map(i => v[i])), cond = `${B[r.t]}${tp.u} ${r.under ? '미만' : '이상'}`;
      const ext = r.under ? s + v[r.t + 1] : s + v[r.t], less = s - v[r.under ? 0 : 4];
      return mk(`${tp.intro} 조사하여 나타낸 띠그래프예요.\n${BAND(tp.title, labels.map(l => l.replace(/ /g, '|')), v)}\n${J(tp.n, '이', '가')} ${cond}인 학생은 전체의 몇 %일까요?`, `${s}%`, [v[r.solo], ...shuffle([100 - s, ext, less, s + 5, s - 5])].filter(x => x > 0 && x < 100).map(x => `${x}%`),
        `${J(tp.n, '이', '가')} ${cond}인 학생은 ${r.idx.map(i => `「${labels[i]}」(${v[i]}%)`).join(', ')}에 해당하므로 전체의 ${r.idx.map(i => v[i]).join(' + ')} = ${s}(%)예요.`); },
    7: () => { const season = Math.random() < 0.4, k = season ? '계절' : pick(Object.keys(FAV)), items = season ? ['봄', '여름', '가을', '겨울'] : sample(FAV[k], 4), v = parts(4, 5, 10, 45), mx = items[v.indexOf(Math.max(...v))];
      return mk(`${who()}이 좋아하는 ${J(k, '을', '를')} 조사하여 나타낸 띠그래프예요. 백분율은 적혀 있지 않아요.\n${BAND(`좋아하는 ${k}`, items, v, v.map(() => ''))}\n가장 많은 학생들이 좋아하는 ${J(k, '은', '는')} 어느 것일까요?`, mx, items.filter(x => x !== mx),
        `띠그래프에서 길이가 가장 긴 것은 ${Y(mx)}. 따라서 가장 많은 학생들이 좋아하는 ${J(k, '은', '는')} ${Y(mx)}.`); },
    9: () => { const t = fav(5), v = desc(parts(5, 5, 5, 40));
      return mk(`${t.head('원그래프')}\n${PIE(`${t.title}의 비율`, t.items, v)}\n이 원그래프에서 원 전체는 몇 %를 나타낼까요?`, '100%', shuffle([50, 75, 25, 10, Math.max(...v)]).map(x => `${x}%`),
        `원그래프에서 원 전체는 100%를 나타내요. 각 항목의 백분율을 모두 더해도 ${v.join(' + ')} = 100(%)예요.`); },
    10: () => { const t = fav(4), v = desc(parts(4, 1, 8, 45)), i = R(0, 2), A = t.items[i], o = v.filter((_, j) => j !== i);
      return mk(`${t.head('원그래프')}\n${PIE(t.title, t.items, v)}\n${J(A, '을', '를')} 좋아하는 학생은 전체의 몇 %일까요?`, `${v[i]}%`, [...o, 100 - v[i]].map(x => `${x}%`), `원그래프에서 ${J(A, '이', '가')} 차지하는 부분의 백분율은 ${v[i]}%예요. 따라서 ${J(A, '을', '를')} 좋아하는 학생은 전체의 ${v[i]}%예요.`); },
    11: sumQF('원그래프', 5, 1, 8, 40),
    12: () => { const t = fav(5), v = desc(parts(5, 5, 5, 40)), c = v.map(x => x / 5), [i, j] = sample(range(0, 3), 2).sort((x, y) => x - y), A = t.items[i], B = t.items[j], s = v[i] + v[j];
      return mk(`${t.head('원그래프')} 백분율은 적혀 있지 않고, 원의 둘레를 작은 눈금 20칸으로 똑같이 나누었어요.\n${PIE(t.title, t.items, v, v.map(() => ''))}\n${t.pred(A, B)} 전체의 몇 %일까요?`, `${s}%`, [c[i] + c[j], ...shuffle([v[i], v[j], 100 - s, s + 5, s - 5])].filter(x => x > 0 && x < 100).map(x => `${x}%`),
        `작은 눈금 한 칸이 5%를 나타내요. ${J(A, '은', '는')} ${c[i]}칸이므로 ${v[i]}%, ${J(B, '은', '는')} ${c[j]}칸이므로 ${v[j]}%예요. 따라서 ${t.pred(A, B)} 전체의 ${v[i]} + ${v[j]} = ${s}(%)예요.`); },
    13: sumQF('원그래프', 5, 5, 5, 40),
    14: sumQF('원그래프', 5, 1, 6, 40),
    15: () => { const act = pick(['TV를 본', '책을 읽은', '운동을 한', '스마트폰을 사용한']), N = pick([200, 300, 400, 500, 600]), { B, labels } = classes(1, 1, '시간', 4), v = parts(4, 5, 10, 40), r = pickRange(4), s = sum(r.idx.map(i => v[i])), ans = N * s / 100, cond = `${B[r.t]}시간 ${r.under ? '미만' : '이상'}`;
      return mk(`${ni(pick(STU))}네 학교 학생 ${N}명이 어제 ${act} 시간을 조사하여 나타낸 원그래프예요.\n${PIE(`${act} 시간별 학생 수`, labels.map(l => l.replace('이상 ', '이상|')), v)}\n${act} 시간이 ${cond}인 학생은 몇 명일까요?`, `${ans}명`,
        [N * v[r.solo] / 100, ...shuffle([N * (100 - s) / 100, s, ans + N / 20, ans - N / 20, ans + N / 10])].filter(x => x > 0 && x < N).map(x => `${x}명`),
        `${act} 시간이 ${cond}인 경우는 ${r.idx.map(i => `「${labels[i]}」(${v[i]}%)`).join(', ')}이므로 전체의 ${r.idx.map(i => v[i]).join(' + ')} = ${s}(%)예요. 따라서 ${N} × [${s}/100] = ${ans}(명)이에요.`); },
    16: () => { const ns = sample(STU, 4), job = pick(['전교 학생 회장', '전교 학생 부회장', '어린이 회장']), Tt = pick([200, 300, 400, 500]), p = parts(4, 1, 5, 50).sort((a, b) => b - a), c = p.map(x => x * Tt / 100), i = R(0, 3);
      return mk(`${ni(ns[0])}네 학교 ${job} 후보자별 득표 수를 조사하여 나타낸 표예요.\n${TB(`${job} 후보자별 득표 수`, [['후보자', [...ns, '합계']], ['득표 수(표)', [...c, Tt]], ['백분율(%)', [...p, 100]]])}\n${ni(ns[i])}의 득표 수는 전체의 몇 %일까요?`, `${p[i]}%`,
        [...p.filter((_, j) => j !== i), 100 - p[i]].map(x => `${x}%`), `표에서 ${ni(ns[i])}의 백분율을 찾으면 ${p[i]}%예요. [${c[i]}/${Tt}] × 100 = ${p[i]}(%)로 구할 수도 있어요.`); },
    17: pctSumF(() => { const t = fav(5); return { intro: `${t.w}이 좋아하는 ${J(t.k, '을', '를')}`, title: t.title, head: t.k, items: t.items }; }, [20, 40], [2, 3]),
    18: pctSumF(() => ({ intro: `${who()}의 취미를`, title: '취미별 학생 수', head: '취미', items: [...sample(['운동', '게임', '그림', '독서', '음악 감상', '요리', '노래'], 4), '기타'] }), [40, 60, 80], [0, 1]),
    19: () => { const tp = pick([{ intro: `${ni(pick(STU))}네 마을 토지의 용도별 넓이를`, title: '토지의 용도별 넓이', head: '용도', row: '넓이(km²)', items: ['논', '주택', '밭', '산림'], whole: '토지 넓이', of: x => `${x}의 넓이` },
        { intro: '어느 도서관에 있는 책을 종류별로', title: '종류별 책 수', head: '종류', row: '책 수(권)', items: sample(['동화책', '과학책', '위인전', '만화책', '소설책'], 4), whole: '책 수', of: x => `${x}의 수` },
        { intro: '네 마을의 쌀 생산량을', title: '마을별 쌀 생산량', head: '마을', row: '생산량(t)', items: GA.map(x => `${x} 마을`), whole: '쌀 생산량', of: x => `${x}의 쌀 생산량` }]);
      const Tt = pick([200, 300, 400, 500]), p = parts(4, 5, 5, 50), c = p.map(x => x * Tt / 100), i = R(0, 3), ans = p[i], o = p.filter((_, j) => j !== i);
      return mk(`${tp.intro} 조사하여 나타낸 표예요.\n${TB(tp.title, [[tp.head, [...tp.items, '합계']], [tp.row, [...c, Tt]], ['백분율(%)', [...p.map((x, j) => j === i ? '□' : x), 100]]])}\n전체 ${tp.whole}에 대한 ${tp.of(tp.items[i])}의 백분율은 몇 %일까요?`, `${ans}%`,
        shuffle([ans + 5, ans - 5, ans + 10, ans - 10, ...o]).filter(x => x > 0).map(x => `${x}%`), `백분율의 합계는 100%이므로 ${tp.of(tp.items[i])}의 백분율은 100 − ${o.join(' − ')} = ${ans}(%)예요.`); },
    20: () => { const tp = pick([{ intro: '어느 주차장에 있는 자동차 색깔을', title: '색깔별 자동차 수', head: '색깔', row: '자동차 수(대)', items: [...sample(['검은색', '흰색', '회색', '파란색', '빨간색'], 3), '기타'], ask: 2 },
        { intro: '어느 학교 학생들의 혈액형을', title: '혈액형별 학생 수', head: '혈액형', row: '학생 수(명)', items: ['A형', 'B형', 'O형', 'AB형'], ask: 3 }, { intro: '어느 공원에 있는 나무의 종류를', title: '종류별 나무 수', head: '종류', row: '나무 수(그루)', items: [...sample(['소나무', '은행나무', '단풍나무', '벚나무', '느티나무'], 3), '기타'], ask: 2 }]);
      let p; do p = desc(parts(4, 1, 6, 50)); while (p.some((x, k) => k && p[k - 1] - x < 4));   // 부채꼴 크기가 눈으로 가려지게 4% 넘게 차이 나게
      const Tt = R(2, 10) * 200, c = p.map(x => x * Tt / 100), i = R(0, tp.ask), X = tp.items[i], M = ['㉠', '㉡', '㉢', '㉣'], ord = shuffle(range(0, 3)), am = ord.indexOf(i);
      return mk(`${tp.intro} 조사하여 나타낸 표를 보고 원그래프로 나타냈어요. 원그래프의 작은 눈금 한 칸은 1%를 나타내요.\n${TB(tp.title, [[tp.head, [...tp.items, '합계']], [tp.row, [...c, Tt]], ['백분율(%)', [...p, 100]]])}\n${fg('g615_pie', tp.title, M.join('_'), ord.map(m => p[m]).join('_'), '', 100)}\n원그래프에서 ${J(X, '을', '를')} 나타내는 부분은 어느 것일까요?`, M[am], M.filter((_, m) => m !== am),
        `${J(X, '은', '는')} 백분율이 ${p[i]}%이므로 원그래프에서 작은 눈금 ${p[i]}칸을 차지하는 ${M[am]} 부분이에요.`); },
    21: () => { const k = pick(Object.keys(FAV)), items = [...sample(FAV[k].filter(x => x.length <= 4), 3), '기타'], p = desc(parts(4, 1, 8, 45)), f = v => items.map((x, i) => `${x} ${v[i]}%`).join(', '), sw = (a, b) => { const v = p.slice(); [v[a], v[b]] = [v[b], v[a]]; return v; };
      const M = ['㉮', '㉯', '㉰', '㉱'], opts = shuffle([p, ...sample([sw(1, 2), sw(0, 3), sw(0, 1), sw(2, 3), sw(0, 2), sw(1, 3)], 3)]), am = opts.indexOf(p);
      return mk(`${who()}이 좋아하는 ${J(k, '을', '를')} 조사하여 나타낸 띠그래프예요.\n${BAND(`좋아하는 ${k}별 학생 수`, items, p)}\n이 띠그래프를 원그래프로 바르게 나타낸 것은 어느 것일까요?\n${fg('g615_pies', items.join('_'), opts.map(v => v.join('_')).join(';'), M.join('_'))}`, M[am], M.filter((_, m) => m !== am),
        `원그래프에서도 각 항목이 차지하는 백분율은 띠그래프와 같아야 해요. 띠그래프의 백분율만큼 원을 나누어 ${f(p)}로 나타낸 ${M[am]}가 바른 원그래프예요.`); },
    22: () => { const tp = pick([{ intro: '어느 학교 도서관의 장르별 책의 수를', title: '장르별 책 수의 비율', items: ['문학', '역사', '과학'], of: x => `${x} 도서 수는` }, { intro: '어느 마을의 토지 이용 넓이를', title: '토지 이용 넓이의 비율', items: ['논', '밭', '과수원'], of: x => `${x}의 넓이는` },
        { intro: '어느 도시의 종류별 쓰레기 배출량을', title: '종류별 쓰레기 배출량의 비율', items: ['음식물', '재활용', '일반'], of: x => `${x} 쓰레기의 양은` }]), y0 = pick([2014, 2016, 2018, 2020]), ys = [y0, y0 + 2, y0 + 4];
      const row = () => { for (;;) { const a = R(250, 420), b = R(200, 400), c = 1000 - a - b; if (c >= 200 && c <= 450) return [a, b, c]; } };
      let a, b, ans; do { a = R(200, 420); b = R(20, 41) * 10 + (10 - a % 10); ans = (1000 - a - b) / 10; } while (a % 10 === 0 || ans < 20 || ans > 50);
      const k = R(0, 2), rest = [a, b], last = range(0, 2).map(i => i === k ? ans * 10 : rest.shift()), rows = [row(), row(), last];
      return mk(`${ys[0]}년부터 ${ys[2]}년까지 ${tp.intro} 조사하여 나타낸 띠그래프예요.\n${fg('g615_band', tp.title, ys.map(y => `${y}년`).join('_'), tp.items.join('_'), rows.map(r => r.join('_')).join(';'), rows.map((r, y) => r.map((x, i) => y === 2 && i === k ? '□%' : `${d1(x)}%`).join('_')).join(';'), 1000)}\n${ys[2]}년의 ${tp.of(tp.items[k])} 전체의 몇 %일까요?`, `${ans}%`,
        [ans + 1, ...shuffle([ans - 1, ans + 2, ans - 2, ans + 10])].map(x => `${x}%`), `백분율의 합계는 100%이고 100 − ${d1(a)} − ${d1(b)} = ${ans}이므로 ${ys[2]}년의 ${tp.of(tp.items[k])} 전체의 ${ans}%예요.`); },
    26: () => { const act = pick(['스마트폰 사용', '독서', '운동', '컴퓨터 사용']), w = ni(pick(STU)), DAYS = ['월', '화', '수', '목', '금', '토', '일'], d0 = R(0, 3), ds = range(d0, d0 + 3).map(i => `${DAYS[i]}요일`), p = parts(4, 10, 10, 40), m = pick([2, 3, 4]);
      const ratio = pick(['띠그래프', '원그래프']), other = pick(['막대그래프', '꺾은선그래프']), first = coin(), lr = first ? '㉮' : '㉯', lo = first ? '㉯' : '㉮';
      const g1 = (ratio === '띠그래프' ? BAND : PIE)(`${lr} 요일별 ${act} 시간의 비율`, ds, p), g2 = fg('g615_chart', `${lo} 요일별 ${act} 시간`, ds.join('_'), p.map(x => x * m).join('_'), 10 * m, '분', other === '막대그래프' ? 'bar' : 'line');
      return mk(`${w}의 요일별 ${act} 시간을 조사하여 두 그래프로 나타냈어요.\n${first ? `${g1}\n${g2}` : `${g2}\n${g1}`}\n㉮와 ㉯ 중에서 전체에 대한 각 부분의 비율을 비교하기 더 쉬운 그래프는 어느 것일까요?`, `${lr} ${ratio}`, [`${lo} ${other}`, '그림그래프', '표'],
        `전체에 대한 각 부분의 비율을 한눈에 비교하기 쉬운 그래프는 ${ratio}예요. 따라서 비율을 나타낸 ${lr} 그래프가 비율을 비교하기 더 쉬워요.`); },
    28: pictoF(CF[28]), 29: pictoF(CF[29]), 30: pictoF(CF[30])
  });
  const A = '띠그래프 알아보기', B = '띠그래프에서 알 수 있는 내용 알아보기', W = '원그래프 알아보기', X = '원그래프에서 알 수 있는 내용 알아보기', P = '백분율 구하기', M = '여러 가지 그래프 비교하기', N = '여러 가지 그래프로 나타내기';
  const META = { 1: [A, 96], 2: [A, 87], 3: [B, 93], 4: [B, 87], 5: [B, 91], 6: [B, 80], 7: [B, 95], 8: [W, 97], 9: [W, 94], 10: [X, 95],
    11: [X, 94], 12: [X, 85], 13: [X, 92], 14: [X, 92], 15: [X, 86], 16: [P, 92], 17: [P, 95], 18: [P, 94], 19: [P, 93], 20: ['원그래프로 나타내기', 83],
    21: ['다른 비율그래프로 나타내기', 93], 22: ['여러 개의 띠그래프 해석하기', 87], 23: [M, 88], 24: [M, 80], 25: [M, 87], 26: [M, 88], 27: [M, 85], 28: [N, 85], 29: [N, 82], 30: [N, 82] };
  return C.unit({ unit: '여러 가지 그래프', key: '6-1-4', max: 10000, allowDecimal: true, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_1_5;
