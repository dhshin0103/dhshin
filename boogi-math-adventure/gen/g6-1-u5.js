// 스쿨 go 문제 생성기 — 초6 1학기 5단원 「여러 가지 그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-1] 05. 여러 가지 그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 띠그래프·원그래프는 글줄로 옮겼어요 (「[좋아하는 과목별 학생 수] (띠그래프)」 + 「국어: 30% · 수학: 25% · …」). 백분율의 합은 항상 100이에요.
// 표는 「항목: … · 합계」 줄로, 그림그래프는 ■ ▲ ● 기호 줄로 적었어요. 22번만 소수(20.2% 등)가 나오고, 10배 한 정수로 계산해 d1()로 적어요.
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
  const GA = ['가', '나', '다', '라'];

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
    28: picto(() => { const tp = pick([{ g: '도서관', what: '대출 건수', u: '건', intro: '어느 지역 네 도서관의 한 달 동안의 대출 건수를' }, { g: '마을', what: '쌀 생산량', u: 'kg', intro: '네 마을의 쌀 생산량을' }, { g: '공장', what: '장난감 생산량', u: '개', intro: '네 공장의 한 달 동안의 장난감 생산량을' }]), Tt = pick([5000, 6000, 8000]);
      const dg = v => [Math.floor(v / 1000), Math.floor(v / 100) % 10, Math.floor(v / 10) % 10], val = d => d[0] * 1000 + d[1] * 100 + d[2] * 10;
      return { ...tp, U: [1000, 100, 10], title: `${tp.g}별 ${tp.what}`, head: tp.g, cells: GA, ents: GA.map(x => `${x} ${tp.g}`), row: `${tp.what}(${tp.u})`, vals: parts(4, 1, 6, 50).sort((a, b) => b - a).map(x => x * Tt / 100),
        wrong: (v, o) => { const [a, b, c] = dg(v); return [...shuffle([val([b, a, c]), val([a, c, b]), val([c, b, a]), val([b, c, a])]), ...shuffle([v + 100, v - 100, v + 1000, v + 10, v - 10, ...o])]; } }; }),
    29: picto(() => { const tp = pick([{ title: '국립공원별 방문객 수', head: '국립공원', cells: ['지리산', '설악산', '한라산', '북한산'], row: '방문객 수(만 명)', u: '만 명', what: '방문객 수', intro: '어느 해 네 국립공원의 방문객 수를' },
        { title: '대륙별 관광객 수', head: '대륙', cells: ['유럽', '아시아', '아메리카', '아프리카'], row: '관광객 수(천만 명)', u: '천만 명', what: '관광객 수', intro: '어느 해 네 대륙을 방문한 관광객 수를' },
        { title: '박물관별 관람객 수', head: '박물관', cells: GA, ents: GA.map(x => `${x} 박물관`), row: '관람객 수(만 명)', u: '만 명', what: '관람객 수', intro: '어느 해 네 박물관의 관람객 수를' }]), m = pick([1, 3]);
      return { ...tp, ents: tp.ents || tp.cells, U: [10, 5, 1], vals: parts(4, 5, 5, 45).sort((a, b) => b - a).map(x => x * m), wrong: (v, o) => shuffle([v + 5, v - 5, v + 10, v - 10, v + 1, v - 4, v + 6, ...o]) }; }),
    30: picto(() => { const crop = pick(['사과', '배', '쌀', '감자', '고구마', '양파']), cells = sample(['경북', '충북', '경남', '전북', '강원', '경기', '충남', '전남'], 4);
      return { title: `지역별 ${crop} 수확량`, head: '지역', cells, ents: cells, row: '수확량(만 t)', u: '만 t', what: `${crop} 수확량`, intro: `어느 해 네 지역의 ${crop} 수확량을`, U: [10, 5, 1], vals: parts(4, 1, 8, 48).sort((a, b) => b - a).map(x => x * 2),
        wrong: (v, o) => shuffle([v + 5, v - 5, v + 10, v - 10, v + 1, v - 1, v + 4, v - 4, ...o]) }; })
  };
  const A = '띠그래프 알아보기', B = '띠그래프에서 알 수 있는 내용 알아보기', W = '원그래프 알아보기', X = '원그래프에서 알 수 있는 내용 알아보기', P = '백분율 구하기', M = '여러 가지 그래프 비교하기', N = '여러 가지 그래프로 나타내기';
  const META = { 1: [A, 96], 2: [A, 87], 3: [B, 93], 4: [B, 87], 5: [B, 91], 6: [B, 80], 7: [B, 95], 8: [W, 97], 9: [W, 94], 10: [X, 95],
    11: [X, 94], 12: [X, 85], 13: [X, 92], 14: [X, 92], 15: [X, 86], 16: [P, 92], 17: [P, 95], 18: [P, 94], 19: [P, 93], 20: ['원그래프로 나타내기', 83],
    21: ['다른 비율그래프로 나타내기', 93], 22: ['여러 개의 띠그래프 해석하기', 87], 23: [M, 88], 24: [M, 80], 25: [M, 87], 26: [M, 88], 27: [M, 85], 28: [N, 85], 29: [N, 82], 30: [N, 82] };
  return C.unit({ unit: '여러 가지 그래프', key: '6-1-4', max: 10000, allowDecimal: true, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_1_5;
