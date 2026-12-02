// 스쿨 go 문제 생성기 — 초4 1학기 5단원 「막대그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-1] 05. 막대그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 막대그래프와 표는 맨 아래 「그림으로 내는 유형」에서 그림으로 그려요 (위쪽 T 의 글줄 막대그래프는 그 전 모습이고, 12번 표만 글로 남아 있어요).
const GEN_4_1_5 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '소라', '은영', '미란', '성은', '지우', '도경', '명진', '시우', '가은', '승현'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 서준이(네, 가) / 지아(네, 가)
  const uniqMax = a => a.filter(v => v === Math.max(...a)).length === 1;
  const tbl = (cats, cnt, u, total) => cats.map((c, i) => `${c} ${cnt[i]}${u}`).join(' · ') + (total === undefined ? '' : ` · 합계 ${total}${u}`);
  // 막대그래프: 한 줄에 막대 하나, 눈금 한 칸마다 ▇ 하나
  const bars = (cats, cells) => cats.map((c, i) => `${c}: ${'▇'.repeat(cells[i])} (${cells[i]}칸)`).join('\n');
  const note = (s, u, k = 1, dir = '세로') => `「${dir} 눈금 ${k === 1 ? '한 칸' : k + '칸'} = ${s * k}${u}」`;
  const graph = (title, cats, cells, s, u, k = 1, dir = '세로') => `[${title}]\n${bars(cats, cells)}\n${note(s, u, k, dir)}`;
  const axes = (cats, cells, s, u) => `가로: ${cats.join(', ')}\n세로: 0부터 ${Math.ceil(Math.max(...cells) / 5) * 5 * s}까지의 눈금 (${u})`;

  // 학생 수를 조사한 주제
  const lk = c => `${J(c, '을', '를')} 좋아하는 학생`;
  const SV = {
    fruit: { t: '좋아하는 과일', k: '과일', cats: ['사과', '배', '귤', '포도', '딸기', '수박', '감'], like: lk },
    season: { t: '좋아하는 계절', k: '계절', cats: ['봄', '여름', '가을', '겨울'], like: lk },
    sport: { t: '좋아하는 운동', k: '운동', cats: ['축구', '피구', '야구', '농구', '배구', '수영'], like: lk },
    subject: { t: '좋아하는 과목', k: '과목', cats: ['국어', '음악', '수학', '미술', '체육', '과학'], like: lk },
    color: { t: '좋아하는 색깔', k: '색깔', cats: ['빨간색', '노란색', '파란색', '초록색', '보라색', '분홍색'], like: lk },
    food: { t: '좋아하는 음식', k: '음식', cats: ['토스트', '피자', '햄버거', '김밥', '떡볶이', '치킨'], like: lk },
    place: { t: '소풍으로 가고 싶은 장소', k: '장소', cats: ['동물원', '공원', '박물관', '과학관', '놀이공원', '수목원'], like: c => `소풍으로 ${c}에 가고 싶은 학생` },
    country: { t: '가 보고 싶은 나라', k: '나라', cats: ['미국', '스위스', '일본', '중국', '인도', '영국', '프랑스', '호주'], like: c => `${c}에 가 보고 싶은 학생` },
    inst: { t: '배우고 싶은 악기', k: '악기', cats: ['피아노', '드럼', '바이올린', '플루트', '첼로', '우쿨렐레'], like: c => `${J(c, '을', '를')} 배우고 싶은 학생` },
    pet: { t: '기르고 싶은 동물', k: '동물', cats: ['강아지', '고양이', '햄스터', '토끼', '거북', '앵무새'], like: c => `${J(c, '을', '를')} 기르고 싶은 학생` },
    job: { t: '장래희망', k: '장래희망', cats: ['과학자', '연예인', '운동선수', '선생님', '의사', '요리사', '경찰관'], like: c => `장래희망이 ${c}인 학생` }
  };
  const sv = keys => SV[pick(keys)];
  const svQ = (S, grp = '반') => `${ni(pick(STU))}네 ${grp} 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 막대그래프예요.`;

  // 01·02 막대그래프로 알 수 없는 것
  const unknown = (keys, s) => () => { const S = sv(keys), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), [a, b] = sample(cats, 2), k = S.k;
    const NO = pick([[`${S.like(a)}의 이름`, '누가 골랐는지 학생의 이름은'], [`${S.like(a)} 중 남학생 수`, '남학생과 여학생이 각각 몇 명인지는'], [`${S.like(a)}이 ${J(a, '을', '를')} 고른 까닭`, '학생들이 왜 골랐는지 까닭은']]);
    const OK = ['조사한 전체 학생 수', `가장 많은 학생이 고른 ${k}`, `${S.like(b)} 수`, `조사한 ${k}의 종류`, `두 번째로 많은 학생이 고른 ${k}`, `가장 적은 학생이 고른 ${k}`];
    return mk(`${svQ(S)}\n${graph(`${S.t}별 학생 수`, cats, cells, s, '명')}\n이 막대그래프로 알 수 없는 것은 어느 것일까요?`, NO[0], shuffle(OK), `막대그래프에는 ${k}별 학생 수만 나와 있어요. ${NO[1]} 알 수 없어요.`); };

  // 07·10 막대의 길이가 나타내는 것 (학생 수)
  const barLen = (keys, s, etc) => () => { const S = sv(keys), g = R(3, 6), cats = sample(S.cats, 4), cells = sample(range(3, 13), 4), k = S.k; if (etc) { cats.push('기타'); cells.push(R(1, 3)); }
    const ws = etc ? [S.t, `${S.t}의 수`, '조사에 참여한 전체 학생 수', '세로 눈금 한 칸이 나타내는 학생 수'] : [k, `${k} 수`, '조사한 전체 학생 수', '세로 눈금의 수'];
    return mk(`${ni(pick(STU))}네 학교 ${g}학년 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 막대그래프예요.\n${graph(`${S.t}별 학생 수`, cats, cells, s, '명')}\n막대의 길이가 나타내는 것은 어느 것일까요?`, `${S.t}별 학생 수`, shuffle(ws), `막대의 길이는 ${S.t}별 학생 수를 나타내요.`); };

  // 20·21 눈금 5칸의 크기로 한 칸의 크기를 알아내 읽기 (right: 바른 설명 고르기 / 아니면 잘못된 설명 고르기)
  const SHOP = [{ q: '어느 중국집에서 하루 동안 팔린 음식의 수를', title: '하루 동안 팔린 음식 수', cats: ['자장면', '짬뽕', '볶음밥', '잡채밥', '탕수육', '우동'], u: '그릇' },
    { q: '어느 빵집에서 하루 동안 팔린 빵의 수를', title: '하루 동안 팔린 빵 수', cats: ['식빵', '크림빵', '단팥빵', '소금빵', '피자빵', '꽈배기'], u: '개' },
    { q: '어느 과일 가게에서 하루 동안 팔린 과일의 수를', title: '하루 동안 팔린 과일 수', cats: ['사과', '배', '귤', '참외', '복숭아', '감'], u: '상자' }];
  const read5 = right => () => { const s = pick([2, 4]), cells = sample(range(3, 9), 4), ti = R(0, 3), v = cells.map(x => x * s); let q, title, cats, u, st;
    if (right) { const S = sv(['fruit', 'sport', 'subject', 'color']); cats = sample(S.cats, 4); u = '명'; title = `${S.t}별 학생 수`; q = `독서 동아리 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 막대그래프예요.`; st = (i, x) => `${S.like(cats[i])}은 ${x}명이에요`; }
    else { const S = pick(SHOP); cats = sample(S.cats, 4); u = S.u; title = S.title; q = `${S.q} 조사하여 나타낸 막대그래프예요.`; st = (i, x) => `하루 동안 팔린 ${J(cats[i], '은', '는')} 모두 ${x}${Y(u)}`; }
    const bad = i => pick([cells[i], cells[i] * 5, v[i] + s, v[i] - s].filter(x => x !== v[i] && x > 0)), one = `세로 눈금 5칸이 ${5 * s}${J(u, '을', '를')} 나타내므로 세로 눈금 한 칸은 ${5 * s} ÷ 5 = ${s}(${u})${J(u, '을', '를').slice(u.length)} 나타내요.`;
    const calc = `${cats[ti]}의 막대는 ${cells[ti]}칸이므로 ${cells[ti]} × ${s} = ${v[ti]}(${u})${Y(u).slice(u.length)}.`;
    const opts = cats.map((_, i) => st(i, (i === ti) === right ? v[i] : bad(i)));
    return mk(`${q}\n${graph(title, cats, cells, s, u, 5)}\n막대그래프를 보고 ${right ? '바르게' : '잘못'} 설명한 것은 어느 것일까요?`, opts[ti], opts.filter((_, i) => i !== ti), `${one} ${calc}`); };

  const T = {
    1: unknown(['fruit', 'sport', 'color', 'subject'], 2), 2: unknown(['place', 'country', 'inst', 'pet'], 1),
    3: () => { const tp = pick([{ t: '어제 독서 시간', v: '독서 시간', u: '분', s: 5, x: '책 수' }, { t: '줄넘기 횟수', v: '줄넘기 횟수', u: '번', s: 10, x: '줄넘기 시간' }, { t: '지난달에 읽은 책 수', v: '읽은 책 수', u: '권', s: 1, x: '독서 시간' }, { t: '어제 운동 시간', v: '운동 시간', u: '분', s: 5, x: '운동 종류' }, { t: '가지고 있는 구슬 수', v: '구슬 수', u: '개', s: 2, x: '구슬 색깔' }]);
      const ks = sample(STU, 5), cells = ks.map(() => R(3, 12)), w = ni(ks[0]);
      return mk(`${w}네 모둠 학생들의 ${J(tp.t, '을', '를')} 조사하여 나타낸 막대그래프예요.\n[${w}네 모둠 학생들의 ${tp.v}]\n${axes(ks, cells, tp.s, tp.u)}\n${bars(ks, cells)}\n${note(tp.s, tp.u)}\n그래프에서 세로가 나타내는 것은 어느 것일까요?`, tp.v, shuffle(['이름', '학생 수', '합계', tp.x]), `그래프에서 세로가 나타내는 것은 ${Y(tp.v)}. 가로는 이름을 나타내요.`); },
    4: () => { const S = sv(['season', 'fruit', 'sport', 'subject', 'color', 'pet']), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), k = S.k;
      return mk(`${svQ(S)}\n[${S.t}별 학생 수]\n${axes(cats, cells, 1, '명')}\n${bars(cats, cells)}\n${note(1, '명')}\n그래프에서 세로가 나타내는 것은 어느 것일까요?`, '학생 수', shuffle([k, `${k} 수`, '합계', '자료', '학생 이름']), `그래프에서 세로가 나타내는 것은 학생 수예요. 가로는 ${J(k, '을', '를')} 나타내요.`); },
    5: () => { const S = sv(['country', 'place', 'inst', 'food', 'season', 'sport']), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), k = S.k;
      return mk(`${svQ(S)}\n[${S.t}별 학생 수]\n${axes(cats, cells, 1, '명')}\n${bars(cats, cells)}\n${note(1, '명')}\n그래프에서 가로가 나타내는 것은 어느 것일까요?`, k, shuffle([`${k} 수`, '학생 수', '합계', '학생 이름']), `그래프에서 가로가 나타내는 것은 ${Y(k)}. 세로는 학생 수를 나타내요.`); },
    6: () => { const w = ni(pick(STU)), DAY = ['월', '화', '수', '목', '금'], tp = pick([{ q: `${w}네 집에서 각 장소까지의 거리를`, title: '장소별 거리', k: '장소', v: '거리', u: 'km', s: 1, cats: sample(['도서관', '서점', '학교', '마트', '우체국', '병원', '공원'], 5) },
        { q: `${w}가 요일별로 운동한 시간을`, title: '요일별 운동 시간', k: '요일', v: '운동 시간', u: '분', s: 5, cats: DAY }, { q: `${w}네 가게에서 요일별로 팔린 우유의 수를`, title: '요일별 팔린 우유 수', k: '요일', v: '팔린 우유 수', u: '개', s: 2, cats: DAY }]), cells = tp.cats.map(() => R(3, 12));
      return mk(`${tp.q} 조사하여 나타낸 막대그래프예요.\n${graph(tp.title, tp.cats, cells, tp.s, tp.u)}\n막대의 길이가 나타내는 것은 어느 것일까요?`, `${tp.k}별 ${tp.v}`, shuffle([`${tp.k} 수`, `전체 ${tp.v}`, `세로 눈금 한 칸이 나타내는 ${tp.v}`, `${tp.k}의 종류`]), `막대의 길이는 ${tp.k}별 ${J(tp.v, '을', '를')} 나타내요.`); },
    7: barLen(['country', 'place', 'pet', 'food'], 2, true),
    8: () => { const S = sv(Object.keys(SV)), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), ask = pick(['막대그래프에서 조사한 수량은 막대의 무엇으로 알 수 있을까요?', '막대그래프를 그릴 때, 수량은 막대의 무엇으로 나타낼까요?', '막대그래프에서 수량의 많고 적음은 막대의 무엇을 보고 알 수 있을까요?']);
      return mk(`${svQ(S)}\n${graph(`${S.t}별 학생 수`, cats, cells, 1, '명')}\n${ask}`, '막대의 길이', shuffle(['막대의 넓이', '막대의 굵기', '막대의 간격', '막대의 두께', '막대의 색깔']), '막대그래프에서는 막대의 길이가 수량을 나타내요.'); },
    9: () => { const tp = pick([{ p: '과수원', v: '수확한', k: '과일', cats: ['사과', '배', '감', '참외', '복숭아', '포도'] }, { p: '농장', v: '수확한', k: '채소', cats: ['배추', '무', '오이', '당근', '호박', '가지'] }, { p: '빵집', v: '만든', k: '빵', cats: ['식빵', '크림빵', '단팥빵', '소금빵', '피자빵', '꽈배기'] }]);
      const cats = [...sample(tp.cats, 4), '기타'], cells = [...sample(range(7, 15), 4), R(3, 6)];
      return mk(`어느 ${tp.p}에서 한 해 동안 ${tp.v} ${J(tp.k, '을', '를')} 종류별로 조사하여 나타낸 막대그래프예요.\n${graph(`종류별 ${tp.v} ${tp.k} 수`, cats, cells, 1000, '개')}\n막대의 길이가 나타내는 것은 어느 것일까요?`, `종류별 ${tp.v} ${tp.k} 수`,
        shuffle([`${tp.v} 전체 ${tp.k} 수`, `${tp.v} ${tp.k}의 종류`, `${tp.p} 수`, `세로 눈금 한 칸이 나타내는 ${tp.k} 수`]), `막대의 길이는 종류별로 ${tp.v} ${tp.k} 수를 나타내요.`); },
    10: barLen(['fruit', 'sport', 'subject', 'color', 'inst'], 2, false),
    11: () => { const tp = pick([{ k: '아파트', v: '학생 수', u: '명', q: '각 아파트에 사는 학생 수를' }, { k: '마을', v: '학생 수', u: '명', q: '각 마을에 사는 학생 수를' }, { k: '학교', v: '선생님 수', u: '명', q: '학교별 선생님 수를' }, { k: '모둠', v: '모은 빈 병 수', u: '개', q: '모둠별로 모은 빈 병 수를' }]);
      const cats = ['가', '나', '다', '라'].map(x => `${x} ${tp.k}`), cells = sample(range(3, 10), 4);
      return mk(`${tp.q} 조사하여 나타낸 막대그래프예요. 막대를 가로로 그렸어요.\n${graph(`${tp.k}별 ${tp.v}`, cats, cells, 10, tp.u, 1, '가로')}\n막대의 길이는 무엇을 나타낼까요?`, `${tp.k}별 ${tp.v}`, shuffle([`${tp.k} 수`, `전체 ${tp.v}`, `${tp.k}의 이름`, `가로 눈금 한 칸이 나타내는 ${tp.v}`]), `막대의 길이는 ${tp.k}별 ${J(tp.v, '을', '를')} 나타내요.`); },
    12: () => { const w = ni(pick(STU)), tp = pick([{ q: `${w}네 학교 체육관에 있는 종류별 공의 수를`, n: '공의 수', cats: ['축구공', '농구공', '배구공', '야구공', '테니스공', '탁구공'], u: '개' }, { q: `${w}네 학급 문고에 있는 종류별 책의 수를`, n: '책의 수', cats: ['동화책', '위인전', '과학책', '만화책', '시집', '역사책'], u: '권' }, { q: `${w}네 꽃 가게에 있는 종류별 꽃의 수를`, n: '꽃의 수', cats: ['장미', '튤립', '국화', '백합', '카네이션', '수국'], u: '송이' }]);
      const cats = sample(tp.cats, 5), cnt = sample(range(12, 40), 5), ask = pick([[`${tp.n}가 가장 많은 것이 어느 것인지 한눈에 알아보려고 해요.`, `${tp.n}가 가장 많은 것을 알아볼 때`], [`${tp.n}가 가장 적은 것이 어느 것인지 한눈에 알아보려고 해요.`, `${tp.n}가 가장 적은 것을 알아볼 때`], [`종류별 ${tp.n}의 많고 적음을 한눈에 비교하려고 해요.`, `${tp.n}의 많고 적음을 비교할 때`]]);
      return mk(`${tp.q} 조사한 것이에요.\n${tbl(cats, cnt, tp.u)}\n${ask[0]} 어느 것으로 나타내는 것이 가장 편리할까요?`, '막대그래프', ['표', ...shuffle(['시간표', '달력', '지도'])], `막대그래프는 항목별 수량의 많고 적음을 한눈에 비교하기 쉬워요. 그래서 ${ask[1]}는 표보다 막대그래프가 더 편리해요.`); },
    13: () => { const TR = ['표는 막대그래프보다 자료별 수량과 합계를 알아보기 쉬워요', '막대그래프는 표보다 수량의 많고 적음을 한눈에 비교하기 쉬워요', '막대그래프에서는 막대의 길이가 수량을 나타내요', '막대그래프에서는 막대가 가장 긴 항목의 수량이 가장 많아요'];
      const FA = [['막대그래프는 표보다 자료별 수량과 합계를 알아보기 쉬워요', '자료별 수량과 합계를 알아보기 쉬운 것은 막대그래프가 아니라 표예요.'], ['표는 막대그래프보다 수량의 많고 적음을 한눈에 비교하기 쉬워요', '수량의 많고 적음을 한눈에 비교하기 쉬운 것은 표가 아니라 막대그래프예요.'],
        ['막대그래프에서는 막대의 굵기가 수량을 나타내요', '막대그래프에서는 막대의 굵기가 아니라 길이가 수량을 나타내요.'], ['막대그래프에서는 수량이 가장 많은 항목을 알 수 없어요', '막대가 가장 긴 것을 찾으면 수량이 가장 많은 항목을 알 수 있어요.'], ['표에서는 조사한 수량의 합계를 알 수 없어요', '표의 합계 칸을 보면 조사한 수량의 합계를 알 수 있어요.']];
      if (Math.random() < 0.5) { const f = Math.random() < 0.5 ? FA[0] : pick(FA); return mk('표와 막대그래프에 대한 설명으로 옳지 않은 것은 어느 것일까요?', f[0], sample(TR, 3), f[1]); }
      return mk('표와 막대그래프에 대한 설명으로 옳은 것은 어느 것일까요?', pick(TR), sample(FA, 3).map(f => f[0]), '표는 자료별 수량과 합계를 알아보기 쉽고, 막대그래프는 막대의 길이로 수량의 많고 적음을 한눈에 비교하기 쉬워요.'); },
    14: () => { const tp = pick([{ t: '혈액형', q: '의 혈액형을', cats: ['A형', 'B형', 'O형', 'AB형'] }, { t: '좋아하는 계절', q: '이 좋아하는 계절을', cats: SV.season.cats }, { t: '좋아하는 과목', q: '이 좋아하는 과목을', cats: sample(SV.subject.cats, 4) }, { t: '좋아하는 운동', q: '이 좋아하는 운동을', cats: sample(SV.sport.cats, 4) }]);
      const cells = sample(range(5, 10), 4), v = cells.map(x => x * 3), N = sum(v), g = R(3, 6);
      return mk(`${ni(pick(STU))}네 학교 ${g}학년 학생들${tp.q} 조사하여 나타낸 표와 막대그래프예요.\n[표] ${tp.t}별 학생 수: ${tbl(tp.cats, v, '명', N)}\n${graph(`막대그래프: ${tp.t}별 학생 수`, tp.cats, cells, 3, '명')}\n전체 학생 수를 알아보려고 할 때 더 편리한 것과 그 까닭을 바르게 말한 것은 어느 것일까요?`, '표, 합계 칸에 전체 학생 수가 적혀 있어요',
        ['막대그래프, 막대의 길이를 보면 전체 학생 수를 바로 알 수 있어요', '막대그래프, 가장 긴 막대가 전체 학생 수를 나타내요', '표, 표에서 가장 큰 수가 전체 학생 수예요'].concat('표, 표의 수 중 가장 작은 수가 전체 학생 수예요'), `표는 항목별 조사한 수량의 합계를 알아보기 쉬워요. 표의 합계가 ${N}명이므로 전체 학생 수를 알아보기에 더 편리한 것은 표예요.`); },
    15: () => { const tp = pick([{ n: '사과', p: ['🍎', '🔸'] }, { n: '귤', p: ['🍊', '🔹'] }, { n: '배추', p: ['🥬', '🔸'] }, { n: '고구마', p: ['🍠', '🔹'] }, { n: '옥수수', p: ['🌽', '🔹'] }]), G = ['가', '나', '다'], cells = sample(range(5, 15), 3), v = cells.map(x => x * 20);
      const pic = `그림그래프: 마을별 ${tp.n} 생산량\n${G.map((g, i) => `${g}: ${tp.p[0].repeat(Math.floor(v[i] / 100))}${tp.p[1].repeat(v[i] % 100 / 10)}`).join('\n')}\n「${tp.p[0]} = 100상자, ${tp.p[1]} = 10상자」`;
      const bar = `막대그래프: 마을별 ${tp.n} 생산량\n${bars(G, cells)}\n${note(20, '상자')}`, first = Math.random() < 0.5, lab = first ? ['㉮', '㉯'] : ['㉯', '㉮'];
      return mk(`마을별 ${tp.n} 생산량을 조사하여 나타낸 두 그래프예요.\n${first ? `㉮ ${pic}\n㉯ ${bar}` : `㉮ ${bar}\n㉯ ${pic}`}\n무엇을 조사한 것인지 그림을 보고 한눈에 알아보기 쉬운 그래프는 어느 것일까요?`, `${lab[0]} 그림그래프`, [`${lab[1]} 막대그래프`, '표', '꺾은선그래프'],
        `그림그래프는 자료의 특징에 알맞은 그림(${tp.p[0]})으로 나타내어 어떤 자료에 대한 내용인지 알아보기 쉬워요.`); },
    16: () => { const S = sv(['inst', 'pet', 'sport', 'food', 'color']), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), mi = cells.indexOf(Math.max(...cells));
      return mk(`${svQ(S)} 막대를 가로로 그렸어요.\n${graph(`${S.t}별 학생 수`, cats, cells, 1, '명', 1, '가로')}\n학생 수가 가장 많은 ${J(S.k, '은', '는')} 어느 것일까요?`, cats[mi], cats.filter((_, i) => i !== mi), `학생 수가 가장 많은 ${J(S.k, '은', '는')} 막대의 길이가 가장 긴 ${cats[mi]}(${cells[mi]}명)${Y(cats[mi]).slice(cats[mi].length)}.`); },
    17: () => { const w = ni(pick(STU)), D = ['월', '화', '수', '목', '금'], tp = pick([{ q: `${w}네 반 학생들의 요일별 수업 시간을`, title: '요일별 수업 시간', u: '교시', s: 1, lo: 4, hi: 7, ask: `일주일 중 ${w}가 가장 많은 수업을 듣는 요일은 언제일까요?` },
        { q: `${w}가 요일별로 읽은 책의 쪽수를`, title: '요일별 읽은 쪽수', u: '쪽', s: 5, lo: 3, hi: 10, ask: `일주일 중 ${w}가 책을 가장 많이 읽은 요일은 언제일까요?` }, { q: `${w}가 요일별로 한 줄넘기 횟수를`, title: '요일별 줄넘기 횟수', u: '번', s: 10, lo: 3, hi: 10, ask: `일주일 중 ${w}가 줄넘기를 가장 많이 한 요일은 언제일까요?` }]);
      let cells; do { cells = D.map(() => R(tp.lo, tp.hi)); } while (!uniqMax(cells)); const mi = cells.indexOf(Math.max(...cells)), f = d => `${d}요일`;
      return mk(`${tp.q} 나타낸 막대그래프예요.\n${graph(tp.title, D, cells, tp.s, tp.u)}\n${tp.ask}`, f(D[mi]), shuffle(D.filter((_, i) => i !== mi)).map(f), `막대의 길이가 가장 긴 요일은 ${D[mi]}요일(${cells[mi] * tp.s}${tp.u})이에요.`); },
    18: () => { const p = pick(['어린이대공원', '과학관', '박물관', '어린이 도서관', '놀이공원', '수목원']), cats = range(1, 6).map(g => `${g}학년`), cells = sample(range(5, 15), 6), mi = cells.indexOf(Math.max(...cells));
      return mk(`${p}에 온 초등학생 수를 조사하여 나타낸 막대그래프예요.\n${graph(`학년별 ${p}에 온 초등학생 수`, cats, cells, 20, '명')}\n${p}에 가장 많이 온 초등학생은 몇 학년일까요?`, cats[mi], shuffle(cats.filter((_, i) => i !== mi)), `막대의 길이가 가장 긴 학년은 ${cats[mi]}이에요. ${cats[mi]} 학생이 ${cells[mi] * 20}명으로 가장 많이 왔어요.`); },
    19: () => { const S = sv(['subject', 'fruit', 'sport', 'color', 'season']), cats = sample(S.cats, 4), cells = sample(range(3, 9), 4), s = pick([1, 2]), v = cells.map(x => x * s);
      const so = cells.slice().sort((a, b) => b - a), mi = cells.indexOf(so[0]), si = cells.indexOf(so[1]), f = (i, x) => `${cats[i]}, ${x}명`;
      return mk(`${svQ(S)}\n${graph(`${S.t}별 학생 수`, cats, cells, s, '명', 5)}\n가장 많은 학생들이 좋아하는 ${J(S.k, '은', '는')} 무엇이고, 그 ${J(S.k, '을', '를')} 고른 학생 수는 몇 명일까요?`, f(mi, v[mi]),
        [f(si, v[si]), f(si, v[mi]), ...shuffle([f(mi, v[mi] + s), f(mi, v[mi] - s), f(mi, v[mi] + 3), f(si, v[si] + s)])], `막대의 길이가 가장 긴 ${J(cats[mi], '이', '가')} 가장 많은 학생들이 좋아하는 ${Y(S.k)}. 세로 눈금 한 칸은 ${5 * s} ÷ 5 = ${s}(명)을 나타내고 ${J(cats[mi], '은', '는')} ${cells[mi]}칸이므로 ${v[mi]}명이에요.`); },
    20: read5(true), 21: read5(false),
    22: () => { const city = pick(['서울', '부산', '대전', '광주', '제주', '춘천']), m0 = R(1, 9), ms = range(m0, m0 + 3).map(m => `${m}월`), cells = ms.map(() => R(1, 12)), ti = R(0, 3), v = cells[ti] * 10;
      return mk(`어느 해 ${city}의 ${ms[0]}부터 ${ms[3]}까지의 강수량을 조사하여 막대그래프로 나타낸 것이에요.\n${graph(`${city}의 월별 강수량`, ms, cells, 10, 'mm', 5)}\n${ms[ti]}의 강수량은 몇 mm일까요?`, `${v}mm`, shuffle([v - 5, v + 5, v - 10, v + 10, v + 15, cells[ti] * 5].filter(x => x > 0)).map(x => `${x}mm`),
        `세로 눈금 5칸이 50mm를 나타내므로 세로 눈금 한 칸은 10mm예요. ${ms[ti]}의 막대는 ${cells[ti]}칸이므로 강수량은 ${v}mm예요.`); },
    23: () => { const tp = pick([{ t: '줄넘기 기록', act: n => `줄넘기를 ${n}번 했을` }, { t: '윗몸 말아 올리기 기록', act: n => `윗몸 말아 올리기를 ${n}번 했을` }, { t: '제기차기 기록', act: n => `제기를 ${n}번 찼을` }, { t: '훌라후프 기록', act: n => `훌라후프를 ${n}번 돌렸을` }]);
      const ks = sample(STU, 4), cells = sample(range(2, 8), 4), s = pick([2, 3, 4, 5, 10]), gi = R(0, 3), N = cells[gi] * s, a = pick([4, 5]), b = pick([8, 10]), f = x => `㉠ ${a * x}, ㉡ ${b * x}`;
      return mk(`4명의 학생들의 ${J(tp.t, '을', '를')} 조사하여 막대그래프로 나타냈는데, 세로 눈금의 수가 지워졌어요. ${ni(ks[gi])}가 ${tp.act(N)} 때, ㉠과 ㉡에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?\n[학생별 ${tp.t}]\n${bars(ks, cells)}\n「㉠: 0에서 ${a}칸 위의 세로 눈금의 수, ㉡: 0에서 ${b}칸 위의 세로 눈금의 수 (단위: 번)」`, f(s),
        shuffle([1, 2, 3, 4, 5, 10, 20].filter(x => x !== s)).map(f), `${ni(ks[gi])}의 막대는 ${cells[gi]}칸이고 ${N}번을 나타내므로 세로 눈금 한 칸의 크기는 ${N} ÷ ${cells[gi]} = ${s}(번)이에요. ㉠ = ${s} × ${a} = ${a * s}, ㉡ = ${s} × ${b} = ${b * s}`); },
    24: () => { const S = sv(['sport', 'fruit', 'subject', 'season', 'food', 'pet']), cats = sample(S.cats, 4), cnt = sample(range(2, 12), 4);
      return mk(`다음 표를 보고 막대를 세로로 그린 막대그래프로 나타내려고 해요.\n${S.t}별 학생 수: ${tbl(cats, cnt, '명', sum(cnt))}\n그래프의 가로에는 무엇을 나타내면 좋을까요?`, S.k, ['학생 수', ...shuffle(['학생 이름', '학교 이름', '합계'])], `그래프의 가로에는 ${J(S.k, '을', '를')}, 세로에는 학생 수를 나타내요.`); },
    25: () => { const S = sv(['color', 'season', 'sport', 'fruit', 'pet', 'inst', 'country']);
      return mk(`우리 반 친구들이 ${J(S.t, '을', '를')} 조사하여 막대그래프로 나타내려고 해요. 세로에 학생 수를 나타낼 때, 가로에는 무엇을 나타내면 좋을까요?`, S.k, shuffle(['학생 이름', '학교 이름', '학생 별명', '선생님 이름', '학생 번호']), `${S.t}별 학생 수를 알아보기 위한 그래프예요. 세로에 학생 수를 나타내면 가로에는 ${J(S.k, '을', '를')} 나타내야 해요.`); },
    26: () => { const tp = pick([{ q: '과수원에 있는 나무 수를 종류별로', title: '종류별 나무 수', n: '나무 수', cats: ['사과나무', '포도나무', '감나무', '배나무', '복숭아나무', '자두나무'], u: '그루' }, { q: '꽃 가게에 있는 꽃의 수를 종류별로', title: '종류별 꽃의 수', n: '꽃의 수', cats: ['장미', '튤립', '국화', '백합', '카네이션', '수국'], u: '송이' }, { q: '문구점에 있는 학용품 수를 종류별로', title: '종류별 학용품 수', n: '학용품 수', cats: ['연필', '지우개', '공책', '자', '가위', '풀'], u: '개' }]);
      const s = pick([5, 10, 20]), cats = sample(tp.cats, 4), cells = sample(range(8, 18), 4), v = cells.map(x => x * s), n = Math.max(...cells), mx = n * s;
      return mk(`${tp.q} 조사하여 나타낸 표예요.\n${tp.title}: ${tbl(cats, v, tp.u, sum(v))}\n${J(tp.n, '을', '를')} 나타내는 눈금 한 칸의 크기를 ${s}${tp.u}로 하여 막대그래프를 그리려고 해요. 눈금은 적어도 몇 칸이 필요할까요?`, `${n}칸`, shuffle([n - 1, n + 1, n - 2, n + 2]).map(x => `${x}칸`),
        `${J(tp.n, '이', '가')} 가장 많은 ${mx}${tp.u}까지 나타낼 수 있어야 하므로 적어도 ${mx} ÷ ${s} = ${n}(칸)이 필요해요.`); },
    27: () => { const S = sv(['food', 'fruit', 'sport', 'subject']), cats = sample(S.cats, 4), v = sample(range(4, 16), 4), N = sum(v), bi = R(0, 3), mx = Math.max(...v), known = v.filter((_, i) => i !== bi);
      return mk(`${ni(pick(STU))}네 반 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 표예요.\n${S.t}별 학생 수: ${tbl(cats, v.map((x, i) => i === bi ? '□' : x), '명', N)}\n표를 보고 막대그래프로 나타낼 때 세로에 학생 수를 나타내려면 세로 눈금은 적어도 몇 명까지 나타낼 수 있어야 할까요?`, `${mx}명`, [v[bi], Math.max(...known), ...shuffle(v), N].map(x => `${x}명`),
        `${S.like(cats[bi])} 수는 ${N} − ${known.join(' − ')} = ${v[bi]}(명)이에요. 가장 많은 학생 수까지 나타낼 수 있어야 하므로 눈금은 적어도 ${mx}명까지 나타낼 수 있어야 해요.`); },
    28: () => { const S = SV.job, cats = sample(S.cats, 5), cells = sample(range(2, 10), 5), s = 2, v = cells.map(x => x * s), N = sum(v), p = sample(range(0, 4), 4).sort((x, y) => x - y), M = ['㉠', '㉡', '㉢', '㉣'];
      const row = cats.map((c, i) => { const j = p.indexOf(i); return j < 0 ? `${c} ${v[i]}명` : j % 2 === 0 ? `${M[j]} ${v[i]}명` : `${c} ${M[j]}명`; }).join(' · ') + ' · 합계 ㉤명';
      const ok = [`㉠ - ${cats[p[0]]}`, `㉡ - ${v[p[1]]}`, `㉢ - ${cats[p[2]]}`, `㉣ - ${v[p[3]]}`, `㉤ - ${N}`], w = R(0, 4);
      const bad = w === 4 ? `㉤ - ${pick([sum(cells), N - v[p[1]], N - v[p[3]]])}` : w % 2 === 0 ? `${M[w]} - ${cats[p[w === 0 ? 2 : 0]]}` : `${M[w]} - ${cells[p[w]]}`;
      const fix = w === 4 ? `㉤은 ${v.join(' + ')} = ${N}${Y(N).slice(String(N).length)}.` : w % 2 === 0 ? `${M[w]}은 학생 수가 ${v[p[w]]}명(막대 ${cells[p[w]]}칸)인 ${Y(cats[p[w]])}.` : `${M[w]}은 ${cats[p[w]]}의 막대가 ${cells[p[w]]}칸이므로 ${cells[p[w]]} × ${s} = ${v[p[w]]}${Y(v[p[w]]).slice(String(v[p[w]]).length)}.`;
      return mk(`${ni(pick(STU))}는 친구들의 장래희망을 조사하여 막대그래프로 나타냈어요.\n${graph('장래희망별 학생 수', cats, cells, s, '명')}\n막대그래프를 표로 만들었어요.\n[표] ${row}\n표에 들어갈 내용으로 잘못 짝 지은 것은 어느 것일까요?`, bad, shuffle(ok.filter((_, i) => i !== w)), `세로 눈금 한 칸은 ${s}명을 나타내요. ${fix}`); },
    29: () => { const S = sv(['fruit', 'country', 'job']), all = shuffle(S.cats), cats = all.slice(0, 6), extra = all[6], cells = sample(range(2, 9), 6), N = sum(cells), ni2 = R(0, 5), [c1, c2] = sample(range(0, 5).filter(i => i !== ni2), 2).sort((x, y) => x - y);
      const r1 = `㉠: ${cats.map((c, i) => i === ni2 ? '㉡' : c).join(' · ')} · 합계`, r2 = `학생 수(명): ${cells.map((x, i) => i === c1 ? '㉢' : i === c2 ? '㉣' : x).join(' · ')} · ㉤`;
      const ok = [`㉠ - ${S.k}`, `㉡ - ${cats[ni2]}`, `㉢ - ${cells[c1]}`, `㉣ - ${cells[c2]}`, `㉤ - ${N}`], w = R(0, 4), pm = x => pick([x + 1, x - 1, x + 2].filter(y => y > 0));
      const bad = [`㉠ - 학생 수`, `㉡ - ${extra}`, `㉢ - ${cells[c1] === cells[c2] ? pm(cells[c1]) : pick([cells[c2], pm(cells[c1])])}`, `㉣ - ${cells[c1] === cells[c2] ? pm(cells[c2]) : pick([cells[c1], pm(cells[c2])])}`, `㉤ - ${pick([N + 1, N - 1, N - cells[c1], N + 10])}`][w];
      const fix = [`㉠은 표의 첫 번째 줄이 ${S.k}의 종류를 나타내므로 '${S.k}'${Y(S.k).slice(S.k.length)}.`, `㉡은 그래프에서 ${ni2 === 0 ? `${cats[1]}의 앞` : ni2 === 5 ? `${cats[4]}의 뒤` : `${J(cats[ni2 - 1], '과', '와')} ${cats[ni2 + 1]} 사이`}에 있는 ${Y(cats[ni2])}.`,
        `㉢은 ${cats[c1]}의 막대가 ${cells[c1]}칸이므로 ${Y(cells[c1])}.`, `㉣은 ${cats[c2]}의 막대가 ${cells[c2]}칸이므로 ${Y(cells[c2])}.`, `㉤은 ${cells.join(' + ')} = ${N}${Y(N).slice(String(N).length)}.`][w];
      return mk(`${svQ(S)}\n${graph(`${S.t}별 학생 수`, cats, cells, 1, '명')}\n그래프를 보고 표를 완성하려고 해요. (표의 칸은 그래프의 차례와 같아요.)\n${r1}\n${r2}\n㉠~㉤에 들어갈 내용으로 옳지 않은 것은 어느 것일까요?`, bad, shuffle(ok.filter((_, i) => i !== w)), `그래프의 세로 눈금 한 칸은 1명을 나타내요. ${fix}`); },
    30: () => { const w = ni(pick(STU)), pet = pick(['앵무새', '햄스터', '고양이', '강아지', '거북', '토끼']), P = J(pet, '을', '를'), kind = pick(['all', 'all', 'grade', 'class']), g = R(1, 6), b = R(1, 4), g2 = pick(range(1, 6).filter(x => x !== g));
      const cnt = range(1, 4).map(() => range(1, 6).map(() => R(0, 4)));
      const rows = cnt.map((r, i) => `${i + 1}반: ${r.map((x, j) => `${j + 1}학년 ${x}`).join(' · ')} · 합계 ${kind === 'class' && i + 1 === b ? '㉠' : '□'}`);
      rows.push(`합계: ${range(1, 6).map(j => `${j}학년 ${kind === 'grade' && j === g ? '㉠' : '□'}`).join(' · ')} · 합계 ${kind === 'all' ? '㉠' : '□'}`);
      const A = `1학년부터 6학년까지 ${P} 기르는 학생 수`, Gd = x => `${P} 기르는 ${x}학년 학생 수`, Cl = `${P} 기르는 ${b}반 학생 수`, No = x => `${P} 기르지 않는 ${x}학년 학생 수`;
      const ans = kind === 'all' ? A : kind === 'grade' ? Gd(g) : Cl, ws = kind === 'all' ? [Gd(g), No(g2), Cl] : kind === 'grade' ? [A, No(g), ...shuffle([Gd(g2), Cl])] : [A, Gd(g), ...shuffle([No(g2), `${P} 기르지 않는 ${b}반 학생 수`])];
      const e = kind === 'all' ? `㉠은 합계의 합계이므로 1학년부터 6학년까지 ${P} 기르는 학생 수를 모두 더한 것이에요.` : kind === 'grade' ? `㉠은 ${g}학년 줄의 합계이므로 1반부터 4반까지 ${P} 기르는 ${g}학년 학생 수를 나타내요.` : `㉠은 ${b}반 줄의 합계이므로 1학년부터 6학년까지 ${P} 기르는 ${b}반 학생 수를 나타내요.`;
      return mk(`${w}네 학교의 1학년부터 6학년까지 ${P} 기르는 학생 수를 반별로 조사하여 나타낸 표예요. (단위: 명)\n[${P} 기르는 학생 수]\n${rows.join('\n')}\n㉠이 나타내는 것은 어느 것일까요?`, ans, ws, e); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 막대그래프·표를 그려서 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g415_ 로 시작해요) =====
  // 막대의 칸 수(cells)와 표의 수는 답을 계산한 자료 그대로 그려요. 작은 눈금 한 칸 = 눈금 한 칸의 크기(s), 5칸마다 수를 적어요. 그림 인수에서 여러 값은 _ 로 이어요.
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const HD = '#dbe9fb', GL = '#51627a', GR = '#a9d3ee', GM = '#4f97c9', RED = '#c0262b', TW = 220, us = s => String(s).split('_');
  const BC = ['#8ecae6', '#f6b3b3', '#b9dc8a', '#f7d774', '#c5b3ec', '#f5b97a'];
  const rc = (x, y, w, h, fill = '#fff', sw = 1.2) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" stroke="${GL}" stroke-width="${sw}"/>`;
  const ln = (d, col = OL, sw = 1.6) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}"/>`;
  const wlen = s => [...String(s)].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.58 : 1), 0);   // 글자 너비 (한글 1, 숫자·기호 0.58)
  // 칸 가운데에 글자 쓰기: 한 줄로 안 들어가면 띄어쓰기에서(없으면 가운데에서) 두 줄로 나눠요
  const ct = (cx, cy, w, s, max = 11, fill = OL) => { s = String(s); if (!s) return ''; let L = [s], size = (w - 1.5) / wlen(s);
    if (size < (s.includes(' ') ? Math.min(max, 10) : [...s].length >= 4 ? 9 : 7.2)) { const a = [...s], h = Math.ceil(a.length / 2); L = s.includes(' ') ? [s.slice(0, s.indexOf(' ')), s.slice(s.indexOf(' ') + 1)] : [a.slice(0, h).join(''), a.slice(h).join('')]; size = Math.min(10, (w - 3) / Math.max(...L.map(wlen))); }
    size = f1(Math.min(max, size)); const lh = size * 1.12, y0 = cy + size * 0.36 - (L.length - 1) * lh / 2;
    return L.map((t, i) => txt(cx, y0 + i * lh, t, size, fill)).join(''); };
  // 빗금 친 모서리 칸. up: 빗금이 왼쪽 아래→오른쪽 위 (a 왼쪽 위, b 오른쪽 아래), 아니면 왼쪽 위→오른쪽 아래 (a 오른쪽 위, b 왼쪽 아래). 글자는 | 로 줄을 나눠요
  const corner = (x, y, w, h, a, b, up = true, fs = 8) => { const lh = fs + 1.5; const A = String(a).split('|'), B = String(b).split('|');
    return rc(x, y, w, h, HD) + ln(up ? `M${f1(x)} ${f1(y + h)} L${f1(x + w)} ${f1(y)}` : `M${f1(x)} ${f1(y)} L${f1(x + w)} ${f1(y + h)}`, GL, 1)
      + A.map((t, i) => up ? txt(x + 2, y + fs + 2 + i * lh, t, fs, OL, 'start') : txt(x + w - 2, y + fs + 2 + i * lh, t, fs, OL, 'end')).join('')
      + B.map((t, i) => up ? txt(x + w - 2, y + h - 3 - (B.length - 1 - i) * lh, t, fs, OL, 'end') : txt(x + 2, y + h - 3 - (B.length - 1 - i) * lh, t, fs, OL, 'start')).join(''); };
  // 모서리 칸에 쓸 축 이름을 두 줄로 나눠요 (왼쪽 위는 첫 줄을 길게, 오른쪽 아래는 끝 줄을 길게)
  const sp2 = (s, tail) => { const w = String(s).split(' '); if (wlen(s) <= (tail ? 4.7 : 4) || w.length < 2) return String(s); let k = tail ? w.length - 1 : 1;
    if (tail) { for (let i = w.length - 1; i >= 1; i--) if (wlen(w.slice(i).join(' ')) <= 4.7) k = i; } else for (let i = 1; i < w.length; i++) if (wlen(w.slice(0, i).join(' ')) <= 4) k = i;
    return w.slice(0, k).join(' ') + '|' + w.slice(k).join(' '); };
  const nOf = cells => Math.max(5, Math.ceil(Math.max(0, ...cells.filter(v => v > 0)) / 5) * 5);   // 눈금 칸 수 (5칸 단위)
  const marksOf = m => { const M = {}; if (m) us(m).forEach(p => { const [i, l] = p.split('='); M[+i] = l; }); return M; };
  // 세로 막대그래프. o: cats, cells(칸 수), step(한 칸의 크기. '' 이면 눈금의 수를 안 써요), unit, va(세로 이름), ca(가로 이름), col, n, ch, marks{칸: 글자}. 반환 [그림, 높이]
  const drawV = (x0, y0, W, o) => { const { cats, cells, n, ch } = o, lw = o.lw || 48, lh = o.lh || 32, pad = 15, fs = o.fs || 8.5, cw = (W - lw) / cats.length, H = pad + n * ch, yb = y0 + H, X = x0 + lw, M = o.marks || {}, hide = o.step === '' || Object.keys(M).length > 0;
    let b = rc(x0, y0, lw, H, HD) + rc(X, y0, W - lw, H);
    for (let i = 1; i <= n; i++) { const y = f1(yb - i * ch), mj = i % 5 === 0; b += ln(`M${f1(X)} ${y} H${f1(x0 + W)}`, M[i] ? '#e5484d' : mj ? GM : GR, M[i] ? 1.4 : mj ? 1.1 : 0.6); }
    for (let i = 0; i <= n; i++) { const lab = M[i] ? M[i] : o.step === '' ? '' : i === 0 ? 0 : (i % 5 === 0 && !hide) ? i * o.step : ''; if (lab !== '') b += txt(X - 3, yb - i * ch + (i ? 3 : -2), lab, M[i] ? fs + 3 : fs, M[i] ? RED : OL, 'end'); }
    if (o.unit) b += txt(x0 + 3, y0 + 9.5, `(${o.unit})`, fs, OL, 'start');
    cats.forEach((c, i) => { const cx = X + (i + 0.5) * cw, bw = Math.min(cw * 0.46, 18), v = cells[i]; if (i) b += ln(`M${f1(X + i * cw)} ${f1(y0)} V${f1(yb)}`, GL, 0.8);
      if (v > 0) b += `<rect x="${f1(cx - bw / 2)}" y="${f1(yb - v * ch)}" width="${f1(bw)}" height="${f1(v * ch)}" fill="${o.col}" stroke="${OL}" stroke-width="1.2"/>`;
      b += rc(X + i * cw, yb, cw, lh, HD) + ct(cx, yb + lh / 2, cw, c, 10); });
    return [b + corner(x0, yb, lw, lh, sp2(o.va), o.ca, true, o.cfs || 8), H + lh]; };
  // 가로 막대그래프 (항목이 왼쪽, 눈금의 수가 아래)
  const drawH = (x0, y0, W, o) => { const { cats, cells, n } = o, lw = 56, rh = 20, lh = 30, pad = 12, fs = 8.5, X = x0 + lw, PW = W - lw, cw = (PW - pad) / n, y1 = y0 + cats.length * rh;
    let b = rc(X, y0, PW, cats.length * rh);
    for (let i = 1; i <= n; i++) { const mj = i % 5 === 0; b += ln(`M${f1(X + i * cw)} ${f1(y0)} V${f1(y1)}`, mj ? GM : GR, mj ? 1.1 : 0.6); }
    cats.forEach((c, r) => { const y = y0 + r * rh, v = cells[r]; if (r) b += ln(`M${f1(X)} ${f1(y)} H${f1(x0 + W)}`, GL, 0.8);
      if (v > 0) b += `<rect x="${f1(X)}" y="${f1(y + rh * 0.24)}" width="${f1(v * cw)}" height="${f1(rh * 0.52)}" fill="${o.col}" stroke="${OL}" stroke-width="1.2"/>`;
      b += rc(x0, y, lw, rh, HD) + ct(x0 + lw / 2, y + rh / 2, lw, c, 10.5); });
    b += rc(X, y1, PW, lh, HD) + corner(x0, y1, lw, lh, o.ca, sp2(o.va, true), true, 7.5);
    for (let i = 0; i <= n; i += 5) b += txt(X + i * cw + (i ? 0 : 3), y1 + 10.5, i * o.step, fs);
    return [b + txt(x0 + W - 3, y1 + lh - 4, `(${o.unit})`, fs, OL, 'end'), cats.length * rh + lh]; };
  // 표: 머리글 줄 + [줄 이름, 값들] 줄. head 에 / 가 있으면 빗금 친 모서리 칸(오른쪽 위/왼쪽 아래). 반환 [그림, 높이]
  const table = (y0, head, cats, rows) => { const Cs = us(cats), n = Cs.length, lw = n >= 6 ? 40 : 50, cw = (TW - 2 - lw) / n, rh = rows.length > 3 ? 21 : 24, hd = String(head).split('/');
    let b = hd.length > 1 ? corner(1, y0, lw, rh, hd[0], hd[1], false) : rc(1, y0, lw, rh, HD) + ct(1 + lw / 2, y0 + rh / 2, lw, head, 11, /[㉠-㉤]/.test(head) ? RED : OL);
    const cell = (x, y, v, hdr) => rc(x, y, cw, rh, hdr ? HD : '#fff') + ct(x + cw / 2, y + rh / 2, cw, v, hdr ? 11 : 12, /^[㉠-㉤]$/.test(v) ? RED : OL);
    Cs.forEach((c, i) => { b += cell(1 + lw + i * cw, y0, c, true); });
    rows.forEach(([lab, vals], r) => { const y = y0 + (r + 1) * rh; b += rc(1, y, lw, rh, HD) + ct(1 + lw / 2, y + rh / 2, lw, lab, 10.5); us(vals).forEach((v, i) => { b += cell(1 + lw + i * cw, y, v, false); }); });
    return [b, (rows.length + 1) * rh]; };
  const titled = (title, f) => { const ty = title ? 20 : 2, [b, h] = f(ty); return svg(TW, ty + h + 2, (title ? txt(TW / 2, 14, title, f1(Math.min(12, 212 / wlen(title)))) : '') + b, 'big'); };
  const gopt = (cats, cells, step, unit, va, ca, col, n, marks) => { const cl = us(cells).map(v => v === '' ? NaN : +v), N = +n || nOf(cl); return { cats: us(cats), cells: cl, step: step === '' ? '' : +step, unit, va, ca, col: BC[+col] || BC[0], n: N, ch: N <= 5 ? 16 : N <= 10 ? 11 : 8, marks: marksOf(marks) }; };
  FIG.add('g415_v', (title, ...a) => titled(title, y => drawV(1, y, TW - 2, gopt(...a))));
  FIG.add('g415_h', (title, ...a) => titled(title, y => drawH(1, y, TW - 2, gopt(...a))));
  FIG.add('g415_tbl', (title, head, cats, ...r) => { const rows = []; for (let i = 0; i + 1 < r.length; i += 2) rows.push([r[i], r[i + 1]]); return titled(title, y => table(y, head, cats, rows)); });
  // 그림그래프와 막대그래프를 나란히 (같은 자료). first=1 이면 그림그래프가 ㉮(왼쪽). 큰 그림 = 100, 작은 그림 = 10, 막대 한 칸 = 20
  FIG.add('g415_duo', (name, first, cells, col, fruit, unit) => { const V = us(cells).map(Number), G = ['가', '나', '다'], W = 290, pw = 140, c1 = fruit || '#e5484d', lab = +first ? ['㉮', '㉯'] : ['㉯', '㉮'];
    const icon = (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c1}" stroke="${OL}" stroke-width="1"/><path d="M${f1(x)} ${f1(y - r)} q1 -${f1(r * 0.5)} ${f1(r * 0.6)} -${f1(r * 0.7)}" fill="none" stroke="#3d7a2a" stroke-width="1.4"/>`;
    const pic = x0 => { const y0 = 22, lw = 26, hh = 20, rh = 30; let b = txt(x0 + pw / 2, 13, `${lab[0]} 마을별 ${name} 생산량`, 10) + rc(x0, y0, lw, hh, HD) + ct(x0 + lw / 2, y0 + hh / 2, lw, '마을', 9) + rc(x0 + lw, y0, pw - lw, hh, HD) + ct(x0 + (pw + lw) / 2, y0 + hh / 2, 60, '생산량', 9);
      G.forEach((g, r) => { const y = y0 + hh + r * rh, v = V[r] * 20, big = Math.floor(v / 100), sm = v % 100 / 10; let x = x0 + lw + 4; b += rc(x0, y, lw, rh, HD) + ct(x0 + lw / 2, y + rh / 2, lw, g, 11) + rc(x0 + lw, y, pw - lw, rh);
        for (let i = 0; i < big; i++) { b += icon(x + 7, y + rh / 2 + 1, 7); x += 16; } for (let i = 0; i < sm; i++) { b += icon(x + 4, y + rh / 2 + 3, 3.7); x += 9.6; } });
      const yl = y0 + hh + 3 * rh + 16; return b + icon(x0 + 12, yl - 3, 7) + txt(x0 + 22, yl, `100${unit}`, 8.5, OL, 'start') + icon(x0 + 82, yl - 2, 3.7) + txt(x0 + 89, yl, `10${unit}`, 8.5, OL, 'start'); };
    const bar = x0 => txt(x0 + pw / 2, 13, `${lab[1]} 마을별 ${name} 생산량`, 10) + drawV(x0, 20, pw, { cats: G, cells: V, step: 20, unit, va: '생산량', ca: '마을', col: BC[+col] || BC[0], n: 15, ch: 7, lw: 46, lh: 28, fs: 7.5, cfs: 7 })[0];
    return svg(W, 170, +first ? pic(1) + bar(W - pw - 1) : bar(1) + pic(W - pw - 1), 'big'); });

  const GV = (title, cats, cells, s, u, va, ca, n = '', marks = '') => fg('g415_v', title, cats.join('_'), cells.join('_'), s, u, va, ca, R(0, 5), n, marks);
  const GH = (title, cats, cells, s, u, va, ca) => fg('g415_h', title, cats.join('_'), cells.join('_'), s, u, va, ca, R(0, 5));
  const TB = (title, head, cats, ...rows) => fg('g415_tbl', title, head, cats.join('_'), ...rows.map(r => Array.isArray(r) ? r.join('_') : r));
  const SN = '학생 수', SNM = '학생 수(명)';
  // 01·02 막대그래프로 알 수 없는 것
  const unknownF = (keys, s) => () => { const S = sv(keys), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), [a, b] = sample(cats, 2), k = S.k;
    const NO = pick([[`${S.like(a)}의 이름`, '누가 골랐는지 학생의 이름은'], [`${S.like(a)} 중 남학생 수`, '남학생과 여학생이 각각 몇 명인지는'], [`${S.like(a)}이 ${J(a, '을', '를')} 고른 까닭`, '학생들이 왜 골랐는지 까닭은']]);
    const OK = ['조사한 전체 학생 수', `가장 많은 학생이 고른 ${k}`, `${S.like(b)} 수`, `조사한 ${k}의 종류`, `두 번째로 많은 학생이 고른 ${k}`, `가장 적은 학생이 고른 ${k}`];
    return mk(`${svQ(S)}\n${GV(`${S.t}별 학생 수`, cats, cells, s, '명', SN, k)}\n이 막대그래프로 알 수 없는 것은 어느 것일까요?`, NO[0], shuffle(OK), `막대그래프에는 ${k}별 학생 수만 나와 있어요. ${NO[1]} 알 수 없어요.`); };
  // 07·10 막대의 길이가 나타내는 것 (학생 수)
  const barLenF = (keys, s, etc) => () => { const S = sv(keys), g = R(3, 6), cats = sample(S.cats, 4), cells = sample(range(3, 13), 4), k = S.k; if (etc) { cats.push('기타'); cells.push(R(1, 3)); }
    const ws = etc ? [S.t, `${S.t}의 수`, '조사에 참여한 전체 학생 수', '세로 눈금 한 칸이 나타내는 학생 수'] : [k, `${k} 수`, '조사한 전체 학생 수', '세로 눈금의 수'];
    return mk(`${ni(pick(STU))}네 학교 ${g}학년 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 막대그래프예요.\n${GV(`${S.t}별 학생 수`, cats, cells, s, '명', SN, k)}\n막대의 길이가 나타내는 것은 어느 것일까요?`, `${S.t}별 학생 수`, shuffle(ws), `막대의 길이는 ${S.t}별 학생 수를 나타내요.`); };
  // 20·21 눈금 5칸의 크기로 한 칸의 크기를 알아내 읽기
  const read5F = right => () => { const s = pick([2, 4]), cells = sample(range(3, 9), 4), ti = R(0, 3), v = cells.map(x => x * s); let q, title, cats, u, st, va, ca;
    if (right) { const S = sv(['fruit', 'sport', 'subject', 'color']); cats = sample(S.cats, 4); u = '명'; title = `${S.t}별 학생 수`; va = SN; ca = S.k; q = `독서 동아리 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 막대그래프예요.`; st = (i, x) => `${S.like(cats[i])}은 ${x}명이에요`; }
    else { const S = pick(SHOP); cats = sample(S.cats, 4); u = S.u; title = S.title; va = `${S.u} 수`; ca = S.title.includes('음식') ? '음식' : S.title.includes('빵') ? '빵' : '과일'; q = `${S.q} 조사하여 나타낸 막대그래프예요.`; st = (i, x) => `하루 동안 팔린 ${J(cats[i], '은', '는')} 모두 ${x}${Y(u)}`; }
    const bad = i => pick([cells[i], cells[i] * 5, v[i] + s, v[i] - s].filter(x => x !== v[i] && x > 0)), one = `세로 눈금 5칸이 ${5 * s}${J(u, '을', '를')} 나타내므로 세로 눈금 한 칸은 ${5 * s} ÷ 5 = ${s}(${u})${J(u, '을', '를').slice(u.length)} 나타내요.`;
    const calc = `${cats[ti]}의 막대는 ${cells[ti]}칸이므로 ${cells[ti]} × ${s} = ${v[ti]}(${u})${Y(u).slice(u.length)}.`;
    const opts = cats.map((_, i) => st(i, (i === ti) === right ? v[i] : bad(i)));
    return mk(`${q}\n${GV(title, cats, cells, s, u, va, ca)}\n막대그래프를 보고 ${right ? '바르게' : '잘못'} 설명한 것은 어느 것일까요?`, opts[ti], opts.filter((_, i) => i !== ti), `${one} ${calc}`); };
  Object.assign(T, {
    1: unknownF(['fruit', 'sport', 'color', 'subject'], 2), 2: unknownF(['place', 'country', 'inst', 'pet'], 1),
    3: () => { const tp = pick([{ t: '어제 독서 시간', v: '독서 시간', u: '분', s: 5, x: '책 수' }, { t: '줄넘기 횟수', v: '줄넘기 횟수', u: '번', s: 10, x: '줄넘기 시간' }, { t: '지난달에 읽은 책 수', v: '읽은 책 수', u: '권', s: 1, x: '독서 시간' }, { t: '어제 운동 시간', v: '운동 시간', u: '분', s: 5, x: '운동 종류' }, { t: '가지고 있는 구슬 수', v: '구슬 수', u: '개', s: 2, x: '구슬 색깔' }]);
      const ks = sample(STU, 5), cells = ks.map(() => R(3, 12)), w = ni(ks[0]);
      return mk(`${w}네 모둠 학생들의 ${J(tp.t, '을', '를')} 조사하여 나타낸 막대그래프예요.\n${GV(`${w}네 모둠 학생들의 ${tp.v}`, ks, cells, tp.s, tp.u, tp.v, '이름')}\n그래프에서 세로가 나타내는 것은 어느 것일까요?`, tp.v, shuffle(['이름', '학생 수', '합계', tp.x]), `그래프에서 세로가 나타내는 것은 ${Y(tp.v)}. 가로는 이름을 나타내요.`); },
    4: () => { const S = sv(['season', 'fruit', 'sport', 'subject', 'color', 'pet']), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), k = S.k;
      return mk(`${svQ(S)}\n${GV(`${S.t}별 학생 수`, cats, cells, 1, '명', SN, k)}\n그래프에서 세로가 나타내는 것은 어느 것일까요?`, '학생 수', shuffle([k, `${k} 수`, '합계', '자료', '학생 이름']), `그래프에서 세로가 나타내는 것은 학생 수예요. 가로는 ${J(k, '을', '를')} 나타내요.`); },
    5: () => { const S = sv(['country', 'place', 'inst', 'food', 'season', 'sport']), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), k = S.k;
      return mk(`${svQ(S)}\n${GV(`${S.t}별 학생 수`, cats, cells, 1, '명', SN, k)}\n그래프에서 가로가 나타내는 것은 어느 것일까요?`, k, shuffle([`${k} 수`, '학생 수', '합계', '학생 이름']), `그래프에서 가로가 나타내는 것은 ${Y(k)}. 세로는 학생 수를 나타내요.`); },
    6: () => { const w = ni(pick(STU)), DAY = ['월', '화', '수', '목', '금'], tp = pick([{ q: `${w}네 집에서 각 장소까지의 거리를`, title: '장소별 거리', k: '장소', v: '거리', u: 'km', s: 1, cats: sample(['도서관', '서점', '학교', '마트', '우체국', '병원', '공원'], 5) },
        { q: `${w}가 요일별로 운동한 시간을`, title: '요일별 운동 시간', k: '요일', v: '운동 시간', u: '분', s: 5, cats: DAY }, { q: `${w}네 가게에서 요일별로 팔린 우유의 수를`, title: '요일별 팔린 우유 수', k: '요일', v: '팔린 우유 수', u: '개', s: 2, cats: DAY }]), cells = tp.cats.map(() => R(3, 12));
      return mk(`${tp.q} 조사하여 나타낸 막대그래프예요.\n${GV(tp.title, tp.cats, cells, tp.s, tp.u, tp.v, tp.k)}\n막대의 길이가 나타내는 것은 어느 것일까요?`, `${tp.k}별 ${tp.v}`, shuffle([`${tp.k} 수`, `전체 ${tp.v}`, `세로 눈금 한 칸이 나타내는 ${tp.v}`, `${tp.k}의 종류`]), `막대의 길이는 ${tp.k}별 ${J(tp.v, '을', '를')} 나타내요.`); },
    7: barLenF(['country', 'place', 'pet', 'food'], 2, true),
    8: () => { const S = sv(Object.keys(SV)), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), ask = pick(['막대그래프에서 조사한 수량은 막대의 무엇으로 알 수 있을까요?', '막대그래프를 그릴 때, 수량은 막대의 무엇으로 나타낼까요?', '막대그래프에서 수량의 많고 적음은 막대의 무엇을 보고 알 수 있을까요?']);
      return mk(`${svQ(S)}\n${GV(`${S.t}별 학생 수`, cats, cells, 1, '명', SN, S.k)}\n${ask}`, '막대의 길이', shuffle(['막대의 넓이', '막대의 굵기', '막대의 간격', '막대의 두께', '막대의 색깔']), '막대그래프에서는 막대의 길이가 수량을 나타내요.'); },
    9: () => { const tp = pick([{ p: '과수원', v: '수확한', k: '과일', cats: ['사과', '배', '감', '참외', '복숭아', '포도'] }, { p: '농장', v: '수확한', k: '채소', cats: ['배추', '무', '오이', '당근', '호박', '가지'] }, { p: '빵집', v: '만든', k: '빵', cats: ['식빵', '크림빵', '단팥빵', '소금빵', '피자빵', '꽈배기'] }]);
      const cats = [...sample(tp.cats, 4), '기타'], cells = [...sample(range(7, 15), 4), R(3, 6)];
      return mk(`어느 ${tp.p}에서 한 해 동안 ${tp.v} ${J(tp.k, '을', '를')} 종류별로 조사하여 나타낸 막대그래프예요.\n${GV(`종류별 ${tp.v} ${tp.k} 수`, cats, cells, 1000, '개', `${tp.k} 수`, tp.k)}\n막대의 길이가 나타내는 것은 어느 것일까요?`, `종류별 ${tp.v} ${tp.k} 수`,
        shuffle([`${tp.v} 전체 ${tp.k} 수`, `${tp.v} ${tp.k}의 종류`, `${tp.p} 수`, `세로 눈금 한 칸이 나타내는 ${tp.k} 수`]), `막대의 길이는 종류별로 ${tp.v} ${tp.k} 수를 나타내요.`); },
    10: barLenF(['fruit', 'sport', 'subject', 'color', 'inst'], 2, false),
    11: () => { const tp = pick([{ k: '아파트', v: '학생 수', u: '명', q: '각 아파트에 사는 학생 수를' }, { k: '마을', v: '학생 수', u: '명', q: '각 마을에 사는 학생 수를' }, { k: '학교', v: '선생님 수', u: '명', q: '학교별 선생님 수를' }, { k: '모둠', v: '모은 빈 병 수', u: '개', q: '모둠별로 모은 빈 병 수를' }]);
      const cells = sample(range(3, 10), 4);
      return mk(`${tp.q} 조사하여 나타낸 막대그래프예요. 막대를 가로로 그렸어요.\n${GH(`${tp.k}별 ${tp.v}`, ['가', '나', '다', '라'], cells, 10, tp.u, tp.v, tp.k)}\n막대의 길이는 무엇을 나타낼까요?`, `${tp.k}별 ${tp.v}`, shuffle([`${tp.k} 수`, `전체 ${tp.v}`, `${tp.k}의 이름`, `가로 눈금 한 칸이 나타내는 ${tp.v}`]), `막대의 길이는 ${tp.k}별 ${J(tp.v, '을', '를')} 나타내요.`); },
    14: () => { const tp = pick([{ t: '혈액형', q: '의 혈액형을', cats: ['A형', 'B형', 'O형', 'AB형'] }, { t: '좋아하는 계절', k: '계절', q: '이 좋아하는 계절을', cats: SV.season.cats }, { t: '좋아하는 과목', k: '과목', q: '이 좋아하는 과목을', cats: sample(SV.subject.cats, 4) }, { t: '좋아하는 운동', k: '운동', q: '이 좋아하는 운동을', cats: sample(SV.sport.cats, 4) }]);
      const cells = sample(range(5, 10), 4), v = cells.map(x => x * 3), N = sum(v), g = R(3, 6), k = tp.k || tp.t;
      return mk(`${ni(pick(STU))}네 학교 ${g}학년 학생들${tp.q} 조사하여 나타낸 표와 막대그래프예요.\n${TB(`${tp.t}별 학생 수`, k, [...tp.cats, '합계'], SNM, [...v, N])}\n${GV(`${tp.t}별 학생 수`, tp.cats, cells, 3, '명', SN, k)}\n전체 학생 수를 알아보려고 할 때 더 편리한 것과 그 까닭을 바르게 말한 것은 어느 것일까요?`, '표, 합계 칸에 전체 학생 수가 적혀 있어요',
        ['막대그래프, 막대의 길이를 보면 전체 학생 수를 바로 알 수 있어요', '막대그래프, 가장 긴 막대가 전체 학생 수를 나타내요', '표, 표에서 가장 큰 수가 전체 학생 수예요'].concat('표, 표의 수 중 가장 작은 수가 전체 학생 수예요'), `표는 항목별 조사한 수량의 합계를 알아보기 쉬워요. 표의 합계가 ${N}명이므로 전체 학생 수를 알아보기에 더 편리한 것은 표예요.`); },
    15: () => { const tp = pick([{ n: '사과', c: '#e5484d' }, { n: '귤', c: '#f59e2b' }, { n: '토마토', c: '#ee5a3a' }, { n: '자두', c: '#b0559e' }, { n: '복숭아', c: '#f7a8c4' }]), cells = sample(range(5, 14), 3), first = R(0, 1), lab = first ? ['㉮', '㉯'] : ['㉯', '㉮'];
      return mk(`마을별 ${tp.n} 생산량을 조사하여 나타낸 두 그래프예요.\n${fg('g415_duo', tp.n, first, cells.join('_'), R(0, 5), tp.c, '상자')}\n무엇을 조사한 것인지 그림을 보고 한눈에 알아보기 쉬운 그래프는 어느 것일까요?`, `${lab[0]} 그림그래프`, [`${lab[1]} 막대그래프`, '표', '꺾은선그래프'],
        `그림그래프는 자료의 특징에 알맞은 그림(${tp.n} 모양)으로 나타내어 어떤 자료에 대한 내용인지 알아보기 쉬워요. ${lab[0]}가 그림그래프, ${lab[1]}가 막대그래프예요.`); },
    16: () => { const S = sv(['inst', 'pet', 'sport', 'food', 'color']), cats = sample(S.cats, 4), cells = sample(range(2, 10), 4), mi = cells.indexOf(Math.max(...cells));
      return mk(`${svQ(S)} 막대를 가로로 그렸어요.\n${GH(`${S.t}별 학생 수`, cats, cells, 1, '명', SN, S.k)}\n학생 수가 가장 많은 ${J(S.k, '은', '는')} 어느 것일까요?`, cats[mi], cats.filter((_, i) => i !== mi), `학생 수가 가장 많은 ${J(S.k, '은', '는')} 막대의 길이가 가장 긴 ${cats[mi]}(${cells[mi]}명)${Y(cats[mi]).slice(cats[mi].length)}.`); },
    17: () => { const w = ni(pick(STU)), D = ['월', '화', '수', '목', '금'], tp = pick([{ q: `${w}네 반 학생들의 요일별 수업 시간을`, title: '요일별 수업 시간', va: '수업 시간', u: '교시', s: 1, lo: 4, hi: 7, ask: `일주일 중 ${w}가 가장 많은 수업을 듣는 요일은 언제일까요?` },
        { q: `${w}가 요일별로 읽은 책의 쪽수를`, title: '요일별 읽은 쪽수', va: '읽은 쪽수', u: '쪽', s: 5, lo: 3, hi: 10, ask: `일주일 중 ${w}가 책을 가장 많이 읽은 요일은 언제일까요?` }, { q: `${w}가 요일별로 한 줄넘기 횟수를`, title: '요일별 줄넘기 횟수', va: '줄넘기 횟수', u: '번', s: 10, lo: 3, hi: 10, ask: `일주일 중 ${w}가 줄넘기를 가장 많이 한 요일은 언제일까요?` }]);
      let cells; do { cells = D.map(() => R(tp.lo, tp.hi)); } while (!uniqMax(cells)); const mi = cells.indexOf(Math.max(...cells)), f = d => `${d}요일`;
      return mk(`${tp.q} 나타낸 막대그래프예요.\n${GV(tp.title, D, cells, tp.s, tp.u, tp.va, '요일')}\n${tp.ask}`, f(D[mi]), shuffle(D.filter((_, i) => i !== mi)).map(f), `막대의 길이가 가장 긴 요일은 ${D[mi]}요일(${cells[mi] * tp.s}${tp.u})이에요.`); },
    18: () => { const p = pick(['어린이대공원', '과학관', '박물관', '어린이 도서관', '놀이공원', '수목원']), cats = range(1, 6).map(g => `${g}학년`), cells = sample(range(5, 15), 6), mi = cells.indexOf(Math.max(...cells));
      return mk(`${p}에 온 초등학생 수를 조사하여 나타낸 막대그래프예요.\n${GV(`학년별 ${p}에 온 초등학생 수`, range(1, 6), cells, 20, '명', SN, '학년')}\n${p}에 가장 많이 온 초등학생은 몇 학년일까요?`, cats[mi], shuffle(cats.filter((_, i) => i !== mi)), `막대의 길이가 가장 긴 학년은 ${cats[mi]}이에요. ${cats[mi]} 학생이 ${cells[mi] * 20}명으로 가장 많이 왔어요.`); },
    19: () => { const S = sv(['subject', 'fruit', 'sport', 'color', 'season']), cats = sample(S.cats, 4), cells = sample(range(3, 9), 4), s = pick([1, 2]), v = cells.map(x => x * s);
      const so = cells.slice().sort((a, b) => b - a), mi = cells.indexOf(so[0]), si = cells.indexOf(so[1]), f = (i, x) => `${cats[i]}, ${x}명`;
      return mk(`${svQ(S)}\n${GV(`${S.t}별 학생 수`, cats, cells, s, '명', SN, S.k)}\n가장 많은 학생들이 좋아하는 ${J(S.k, '은', '는')} 무엇이고, 그 ${J(S.k, '을', '를')} 고른 학생 수는 몇 명일까요?`, f(mi, v[mi]),
        [f(si, v[si]), f(si, v[mi]), ...shuffle([f(mi, v[mi] + s), f(mi, v[mi] - s), f(mi, v[mi] + 3), f(si, v[si] + s)])], `막대의 길이가 가장 긴 ${J(cats[mi], '이', '가')} 가장 많은 학생들이 좋아하는 ${Y(S.k)}. 세로 눈금 한 칸은 ${5 * s} ÷ 5 = ${s}(명)을 나타내고 ${J(cats[mi], '은', '는')} ${cells[mi]}칸이므로 ${v[mi]}명이에요.`); },
    20: read5F(true), 21: read5F(false),
    22: () => { const city = pick(['서울', '부산', '대전', '광주', '제주', '춘천']), m0 = R(1, 9), ms = range(m0, m0 + 3).map(m => `${m}월`), cells = ms.map(() => R(1, 12)), ti = R(0, 3), v = cells[ti] * 10;
      return mk(`어느 해 ${city}의 ${ms[0]}부터 ${ms[3]}까지의 강수량을 조사하여 막대그래프로 나타낸 것이에요.\n${GV(`${city}의 월별 강수량`, ms, cells, 10, 'mm', '강수량', '월')}\n${ms[ti]}의 강수량은 몇 mm일까요?`, `${v}mm`, shuffle([v - 5, v + 5, v - 10, v + 10, v + 15, cells[ti] * 5].filter(x => x > 0)).map(x => `${x}mm`),
        `세로 눈금 5칸이 50mm를 나타내므로 세로 눈금 한 칸은 10mm예요. ${ms[ti]}의 막대는 ${cells[ti]}칸이므로 강수량은 ${v}mm예요.`); },
    23: () => { const tp = pick([{ t: '줄넘기 기록', act: n => `줄넘기를 ${n}번 했을` }, { t: '윗몸 말아 올리기 기록', act: n => `윗몸 말아 올리기를 ${n}번 했을` }, { t: '제기차기 기록', act: n => `제기를 ${n}번 찼을` }, { t: '훌라후프 기록', act: n => `훌라후프를 ${n}번 돌렸을` }]);
      const ks = sample(STU, 4), cells = sample(range(2, 8), 4), s = pick([2, 3, 4, 5, 10]), gi = R(0, 3), N = cells[gi] * s, a = pick([4, 5]), b = pick([8, 10]), f = x => `㉠ ${a * x}, ㉡ ${b * x}`;
      return mk(`4명의 학생들의 ${J(tp.t, '을', '를')} 조사하여 막대그래프로 나타냈는데, 세로 눈금의 수가 지워졌어요. ${ni(ks[gi])}가 ${tp.act(N)} 때, ㉠과 ㉡에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?\n${GV(`학생별 ${tp.t}`, ks, cells, 1, '번', '기록', '이름', 10, `${a}=㉠_${b}=㉡`)}`, f(s),
        shuffle([1, 2, 3, 4, 5, 10, 20].filter(x => x !== s)).map(f), `${ni(ks[gi])}의 막대는 ${cells[gi]}칸이고 ${N}번을 나타내므로 세로 눈금 한 칸의 크기는 ${N} ÷ ${cells[gi]} = ${s}(번)이에요. ㉠은 0에서 ${a}칸 위, ㉡은 0에서 ${b}칸 위의 눈금이므로 ㉠ = ${s} × ${a} = ${a * s}, ㉡ = ${s} × ${b} = ${b * s}`); },
    24: () => { const S = sv(['sport', 'fruit', 'subject', 'season', 'food', 'pet']), cats = sample(S.cats, 4), cnt = sample(range(2, 12), 4);
      return mk(`다음 표를 보고 막대를 세로로 그린 막대그래프로 나타내려고 해요.\n${TB(`${S.t}별 학생 수`, S.k, [...cats, '합계'], SNM, [...cnt, sum(cnt)])}\n${GV('', ['', '', '', ''], ['', '', '', ''], '', '', '', '', nOf(cnt))}\n그래프의 가로에는 무엇을 나타내면 좋을까요?`, S.k, ['학생 수', ...shuffle(['학생 이름', '학교 이름', '합계'])], `그래프의 가로에는 ${J(S.k, '을', '를')}, 세로에는 학생 수를 나타내요.`); },
    26: () => { const tp = pick([{ q: '과수원에 있는 나무 수를 종류별로', title: '종류별 나무 수', n: '나무 수', cats: ['사과나무', '포도나무', '감나무', '배나무', '복숭아나무', '자두나무'], u: '그루' }, { q: '꽃 가게에 있는 꽃의 수를 종류별로', title: '종류별 꽃의 수', n: '꽃의 수', cats: ['장미', '튤립', '국화', '백합', '카네이션', '수국'], u: '송이' }, { q: '문구점에 있는 학용품 수를 종류별로', title: '종류별 학용품 수', n: '학용품 수', cats: ['연필', '지우개', '공책', '자', '가위', '풀'], u: '개' }]);
      const s = pick([5, 10, 20]), cats = sample(tp.cats, 4), cells = sample(range(8, 18), 4), v = cells.map(x => x * s), n = Math.max(...cells), mx = n * s;
      return mk(`${tp.q} 조사하여 나타낸 표예요.\n${TB(tp.title, '종류', [...cats, '합계'], `${tp.n}(${tp.u})`, [...v, sum(v)])}\n${J(tp.n, '을', '를')} 나타내는 눈금 한 칸의 크기를 ${s}${tp.u}로 하여 막대그래프를 그리려고 해요. 눈금은 적어도 몇 칸이 필요할까요?`, `${n}칸`, shuffle([n - 1, n + 1, n - 2, n + 2]).map(x => `${x}칸`),
        `${J(tp.n, '이', '가')} 가장 많은 ${mx}${tp.u}까지 나타낼 수 있어야 하므로 적어도 ${mx} ÷ ${s} = ${n}(칸)이 필요해요.`); },
    27: () => { const S = sv(['food', 'fruit', 'sport', 'subject']), cats = sample(S.cats, 4), v = sample(range(4, 16), 4), N = sum(v), bi = R(0, 3), mx = Math.max(...v), known = v.filter((_, i) => i !== bi);
      return mk(`${ni(pick(STU))}네 반 학생들이 ${J(S.t, '을', '를')} 조사하여 나타낸 표예요. 한 칸이 비어 있어요.\n${TB(`${S.t}별 학생 수`, S.k, [...cats, '합계'], SNM, [...v.map((x, i) => i === bi ? '' : x), N])}\n표를 보고 막대그래프로 나타낼 때 세로에 학생 수를 나타내려면 세로 눈금은 적어도 몇 명까지 나타낼 수 있어야 할까요?`, `${mx}명`, [v[bi], Math.max(...known), ...shuffle(v), N].map(x => `${x}명`),
        `${S.like(cats[bi])} 수는 ${N} − ${known.join(' − ')} = ${v[bi]}(명)이에요. 가장 많은 학생 수까지 나타낼 수 있어야 하므로 눈금은 적어도 ${mx}명까지 나타낼 수 있어야 해요.`); },
    28: () => { const S = SV.job, cats = sample(S.cats, 5), cells = sample(range(2, 10), 5), s = 2, v = cells.map(x => x * s), N = sum(v), p = sample(range(0, 4), 4).sort((x, y) => x - y), M = ['㉠', '㉡', '㉢', '㉣'];
      const r1 = cats.map((c, i) => { const j = p.indexOf(i); return j >= 0 && j % 2 === 0 ? M[j] : c; }), r2 = v.map((x, i) => { const j = p.indexOf(i); return j >= 0 && j % 2 === 1 ? M[j] : x; });
      const ok = [`㉠ - ${cats[p[0]]}`, `㉡ - ${v[p[1]]}`, `㉢ - ${cats[p[2]]}`, `㉣ - ${v[p[3]]}`, `㉤ - ${N}`], w = R(0, 4);
      const bad = w === 4 ? `㉤ - ${pick([sum(cells), N - v[p[1]], N - v[p[3]]])}` : w % 2 === 0 ? `${M[w]} - ${cats[p[w === 0 ? 2 : 0]]}` : `${M[w]} - ${cells[p[w]]}`;
      const fix = w === 4 ? `㉤은 ${v.join(' + ')} = ${N}${Y(N).slice(String(N).length)}.` : w % 2 === 0 ? `${M[w]}은 학생 수가 ${v[p[w]]}명(막대 ${cells[p[w]]}칸)인 ${Y(cats[p[w]])}.` : `${M[w]}은 ${cats[p[w]]}의 막대가 ${cells[p[w]]}칸이므로 ${cells[p[w]]} × ${s} = ${v[p[w]]}${Y(v[p[w]]).slice(String(v[p[w]]).length)}.`;
      return mk(`${ni(pick(STU))}는 친구들의 장래희망을 조사하여 막대그래프로 나타냈어요.\n${GV('장래희망별 학생 수', cats, cells, s, '명', SN, '장래희망')}\n막대그래프를 표로 만들었어요.\n${TB('', '장래희망', [...r1, '합계'], SNM, [...r2, '㉤'])}\n표에 들어갈 내용으로 잘못 짝 지은 것은 어느 것일까요?`, bad, shuffle(ok.filter((_, i) => i !== w)), `세로 눈금 5칸이 ${5 * s}명을 나타내므로 세로 눈금 한 칸은 ${s}명을 나타내요. ${fix}`); },
    29: () => { const S = sv(['fruit', 'country', 'job']), all = shuffle(S.cats), cats = all.slice(0, 6), extra = all[6], cells = sample(range(2, 9), 6), N = sum(cells), ni2 = R(0, 5), [c1, c2] = sample(range(0, 5).filter(i => i !== ni2), 2).sort((x, y) => x - y);
      const r1 = cats.map((c, i) => i === ni2 ? '㉡' : c), r2 = cells.map((x, i) => i === c1 ? '㉢' : i === c2 ? '㉣' : x);
      const ok = [`㉠ - ${S.k}`, `㉡ - ${cats[ni2]}`, `㉢ - ${cells[c1]}`, `㉣ - ${cells[c2]}`, `㉤ - ${N}`], w = R(0, 4), pm = x => pick([x + 1, x - 1, x + 2].filter(y => y > 0));
      const bad = [`㉠ - 학생 수`, `㉡ - ${extra}`, `㉢ - ${cells[c1] === cells[c2] ? pm(cells[c1]) : pick([cells[c2], pm(cells[c1])])}`, `㉣ - ${cells[c1] === cells[c2] ? pm(cells[c2]) : pick([cells[c1], pm(cells[c2])])}`, `㉤ - ${pick([N + 1, N - 1, N - cells[c1], N + 10])}`][w];
      const fix = [`㉠은 표의 첫 번째 줄이 ${S.k}의 종류를 나타내므로 '${S.k}'${Y(S.k).slice(S.k.length)}.`, `㉡은 그래프에서 ${ni2 === 0 ? `${cats[1]}의 앞` : ni2 === 5 ? `${cats[4]}의 뒤` : `${J(cats[ni2 - 1], '과', '와')} ${cats[ni2 + 1]} 사이`}에 있는 ${Y(cats[ni2])}.`,
        `㉢은 ${cats[c1]}의 막대가 ${cells[c1]}칸이므로 ${Y(cells[c1])}.`, `㉣은 ${cats[c2]}의 막대가 ${cells[c2]}칸이므로 ${Y(cells[c2])}.`, `㉤은 ${cells.join(' + ')} = ${N}${Y(N).slice(String(N).length)}.`][w];
      return mk(`${svQ(S)}\n${GV(`${S.t}별 학생 수`, cats, cells, 1, '명', SN, S.k)}\n그래프를 보고 표를 완성하려고 해요. (표의 칸은 그래프의 차례와 같아요.)\n${TB('', '㉠', [...r1, '합계'], SNM, [...r2, '㉤'])}\n㉠~㉤에 들어갈 내용으로 옳지 않은 것은 어느 것일까요?`, bad, shuffle(ok.filter((_, i) => i !== w)), `그래프의 세로 눈금 한 칸은 1명을 나타내요. ${fix}`); },
    30: () => { const w = ni(pick(STU)), pet = pick(['앵무새', '햄스터', '고양이', '강아지', '거북', '토끼']), P = J(pet, '을', '를'), kind = pick(['all', 'all', 'grade', 'class']), g = R(1, 6), b = R(1, 4), g2 = pick(range(1, 6).filter(x => x !== g));
      const cnt = range(1, 4).map(() => range(1, 6).map(() => R(0, 4)));
      const rows = cnt.flatMap((r, i) => [i + 1, [...r, kind === 'class' && i + 1 === b ? '㉠' : '']]);
      rows.push('합계', [...range(1, 6).map(j => kind === 'grade' && j === g ? '㉠' : ''), kind === 'all' ? '㉠' : '']);
      const A = `1학년부터 6학년까지 ${P} 기르는 학생 수`, Gd = x => `${P} 기르는 ${x}학년 학생 수`, Cl = `${P} 기르는 ${b}반 학생 수`, No = x => `${P} 기르지 않는 ${x}학년 학생 수`;
      const ans = kind === 'all' ? A : kind === 'grade' ? Gd(g) : Cl, ws = kind === 'all' ? [Gd(g), No(g2), Cl] : kind === 'grade' ? [A, No(g), ...shuffle([Gd(g2), Cl])] : [A, Gd(g), ...shuffle([No(g2), `${P} 기르지 않는 ${b}반 학생 수`])];
      const e = kind === 'all' ? `㉠은 합계의 합계이므로 1학년부터 6학년까지 ${P} 기르는 학생 수를 모두 더한 것이에요.` : kind === 'grade' ? `㉠은 ${g}학년 줄의 합계이므로 1반부터 4반까지 ${P} 기르는 ${g}학년 학생 수를 나타내요.` : `㉠은 ${b}반 줄의 합계이므로 1학년부터 6학년까지 ${P} 기르는 ${b}반 학생 수를 나타내요.`;
      return mk(`${w}네 학교의 1학년부터 6학년까지 ${P} 기르는 학생 수를 반별로 조사하여 나타낸 표예요. (단위: 명)\n${TB(`${P} 기르는 학생 수`, '학년/반', [...range(1, 6), '합계'], ...rows)}\n㉠이 나타내는 것은 어느 것일까요?`, ans, ws, e); }
  });
  const A = '막대그래프 알아보기', B = '표, 그림그래프, 막대그래프의 비교', L = '막대의 길이를 이용하여 항목 비교하기', V = '막대그래프를 보고 항목의 값 구하기', D = '표를 보고 막대그래프 그리기', W = '표와 막대그래프 완성하기';
  const META = { 1: [A, 87], 2: [A, 85], 3: [A, 89], 4: [A, 87], 5: [A, 90], 6: [A, 82], 7: [A, 87], 8: [A, 91], 9: [A, 79], 10: [A, 77],
    11: [A, 93], 12: [B, 81], 13: [B, 83], 14: [B, 85], 15: [B, 60], 16: [L, 90], 17: [L, 94], 18: [L, 94], 19: [L, 93], 20: [V, 85],
    21: [V, 89], 22: [V, 81], 23: ['일부분이 지워진 막대그래프', 80], 24: [D, 84], 25: [D, 90], 26: [D, 71], 27: [D, 68], 28: [W, 76], 29: [W, 87], 30: ['자료를 조사하여 막대그래프 그리기', 88] };
  return C.unit({ unit: '막대그래프', key: '4-1-4', max: 15000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_1_5;
