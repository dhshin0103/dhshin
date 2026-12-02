// 스쿨 go 문제 생성기 — 초4 2학기 5단원 「꺾은선그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-2] 05. 꺾은선그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 꺾은선그래프·막대그래프·표는 원본처럼 그림으로 보여 줘요 (맨 아래 「그림으로 내는 유형」, 그림 이름 g425_). 그 위의 글줄 유형(「월: 3월 → 4월」)은 그림 유형이 덮어써요.
// 소수(36.5 등)는 10배 한 정수로 계산하고 d1()로 적어요.
const GEN_4_2_5 = (C => {
  const { R, pick, shuffle, sample, J, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const coin = () => Math.random() < 0.5;
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '소라', '은영', '미란', '성은', '지우', '도경', '명진', '시우', '가은', '승현'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 서준이(의, 와) / 지아(의, 와)
  const d1 = n => n % 10 ? `${Math.floor(n / 10)}.${n % 10}` : `${n / 10}`;   // 365 → 36.5
  const ub = u => ['kg', '명', '분'].includes(u);   // 단위를 읽었을 때 받침이 있는지 (일은 ㄹ받침이라 「일로」)
  const uro = u => ub(u) ? '으로' : '로', uy = u => ub(u) || u === '일' ? '이에요' : '예요';
  const arrow = a => a.join(' → ');
  const rows = (xl, xs, yl, u, ys) => `${xl}: ${arrow(xs)}\n${yl}(${u}): ${arrow(ys)}`;
  const note = (s, u, wave) => `「세로 눈금 한 칸 = ${s}${u}${wave !== undefined ? ` · 0과 ${wave} 사이에 물결선` : ''}」`;
  const lg = (title, xl, xs, yl, u, ys, s, wave) => `[${title}]\n${rows(xl, xs, yl, u, ys)}\n${note(s, u, wave)}`;
  const mon = (m0, n, step = 1) => range(0, n - 1).map(i => `${(m0 - 1 + i * step) % 12 + 1}월`);
  const years = n => { const y0 = R(2015, 2021); return range(y0, y0 + n - 1).map(y => `${y}년`); };
  const DAYS = ['월', '화', '수', '목', '금', '토', '일'], TIMES = ['오전 9시', '오전 11시', '오후 1시', '오후 3시', '오후 5시'];
  // 한쪽으로만 변하는 값 n개 (칸 수 lo~hi씩, 한 칸 = s)
  const walk = (n, start, lo, hi, s, up) => { const a = [start]; for (let i = 1; i < n; i++) a.push(a[i - 1] + (up ? 1 : -1) * R(lo, hi) * s); return a; };

  // 02~05 꺾은선그래프의 가로·세로·꺾은선이 나타내는 것. ax: 가로 오답, ay: 세로 오답
  const TOP = {
    sale: () => { const it = pick(['책상', '의자', '책장', '침대']); return { q: `어느 가구점의 ${it} 판매량을 주마다`, title: `주별 ${it} 판매량`, x: '주', xs: range(1, 5).map(v => `${v}주`), y: '판매량', u: '개', s: 10, ys: range(1, 5).map(() => R(8, 20) * 10), ax: '날짜', ay: ['생산량', '입장객 수', '강수량'] }; },
    weight: () => { const w = ni(pick(STU)); return { q: `${w}의 몸무게를 매년 1월에`, title: `학년별 ${w}의 몸무게`, x: '학년', xs: range(1, 4).map(v => `${v}학년`), y: '몸무게', u: 'kg', s: 1, ys: walk(4, R(18, 22), 2, 6, 1, true), ax: '나이', ay: ['키', '체온', '학생 수'] }; },
    school: () => { const ks = shuffle(['전학생', '입학생', '졸업생']); return { q: `어느 학교의 연도별 ${ks[0]} 수를`, title: `연도별 ${ks[0]} 수`, x: '연도', xs: years(5), y: `${ks[0]} 수`, u: '명', s: 1, ys: range(1, 5).map(() => R(3, 15)), ax: '날짜', ay: [`${ks[1]} 수`, `${ks[2]} 수`, '관객 수'] }; },
    days: () => { const snow = coin(); return { q: `어느 도시의 ${snow ? '눈' : '비'} 온 날수를 매월`, title: `월별 ${snow ? '눈' : '비'} 온 날수`, x: '월', xs: mon(snow ? 12 : R(5, 7), 4), y: `${snow ? '눈' : '비'} 온 날수`, u: '일', s: 1, ys: range(1, 4).map(() => R(2, 14)), ax: '요일', ay: [`${snow ? '비' : '눈'} 온 날수`, '강수량', '기온'] }; },
    plant: () => { const p = pick(['강낭콩', '봉숭아', '나팔꽃', '토마토']); return { q: `${ni(pick(STU))}가 기르는 ${p}의 키를 일주일마다`, title: `날짜별 ${p}의 키`, x: '날짜', xs: ['1일', '8일', '15일', '22일'], y: '키', u: 'cm', s: 1, ys: walk(4, R(2, 6), 2, 5, 1, true), ax: '요일', ay: ['몸무게', '잎의 수', '물의 양'] }; },
    temp: () => ({ q: '어느 날 교실의 온도를 2시간마다', title: '시각별 교실의 온도', x: '시각', xs: TIMES, y: '온도', u: '℃', s: 1, ys: range(1, 5).map(() => R(12, 26)), ax: '날짜', ay: ['습도', '강수량', '학생 수'] })
  };
  const top = keys => TOP[pick(keys)]();
  const intro = t => `${t.q} 조사하여 나타낸 꺾은선그래프예요.\n${lg(t.title, t.x, t.xs, t.y, t.u, t.ys, t.s)}`;

  // 10~12 같은 자료를 나타낸 막대그래프와 꺾은선그래프의 비교
  const cmpG = (tps, wantLine) => () => { const t = pick(tps)(), first = coin(), lb = first ? '㉮' : '㉯', ll = first ? '㉯' : '㉮';
    const bar = `${lb} 막대그래프\n${t.xs.map((x, i) => `${x}: ${'▇'.repeat(t.cells[i])} (${t.cells[i]}칸)`).join('\n')}`, ln = `${ll} 꺾은선그래프\n${rows(t.x, t.xs, t.y, t.u, t.cells.map(c => c * t.s))}`;
    const ask = wantLine ? `시간에 따른 ${t.n}의 변화를 한눈에 알아보기 쉬운 그래프는 어느 것일까요?` : `${t.x}별 ${t.n}의 많고 적음을 한눈에 비교하기 쉬운 그래프는 어느 것일까요?`;
    const L = `${ll} 꺾은선그래프`, B = `${lb} 막대그래프`;
    return mk(`${t.q} 조사하여 막대그래프와 꺾은선그래프로 각각 나타냈어요.\n[${t.title}]\n${first ? `${bar}\n${ln}` : `${ln}\n${bar}`}\n${note(t.s, t.u)}\n${ask}`, wantLine ? L : B, [wantLine ? B : L, '그림그래프', '표'],
      wantLine ? `시간의 흐름에 따라 ${J(t.n, '이', '가')} 변화하는 모습을 한눈에 알아보기 쉬운 그래프는 꺾은선그래프예요.` : `${J(t.n, '이', '가')} 언제 가장 많고 언제 가장 적은지 한눈에 비교하기 쉬운 그래프는 막대그래프예요.`); };
  const CMP = {
    hair: () => { const m0 = R(1, 6); return { q: `${ni(pick(STU))}의 머리카락 길이를 두 달마다`, title: '월별 머리카락 길이', n: '머리카락 길이', x: '월', xs: mon(m0, 3, 2), y: '길이', u: 'cm', s: 1, cells: walk(3, R(3, 6), 1, 3, 1, true) }; },
    bean: () => ({ q: `${ni(pick(STU))}가 기르는 강낭콩의 키를 일주일마다`, title: '날짜별 강낭콩의 키', n: '강낭콩의 키', x: '날짜', xs: ['1일', '8일', '15일'], y: '키', u: 'cm', s: 1, cells: walk(3, R(2, 5), 1, 4, 1, true) }),
    rain: () => ({ q: '어느 지역의 월별 강수량을', title: '월별 강수량', n: '강수량', x: '월', xs: mon(R(5, 8), 3), y: '강수량', u: 'mm', s: 10, cells: sample(range(8, 20), 3) }),
    snow: () => ({ q: '어느 지역의 월별 적설량을', title: '월별 적설량', n: '적설량', x: '월', xs: mon(12, 3), y: '적설량', u: 'mm', s: 10, cells: sample(range(4, 16), 3) }),
    rainy: () => ({ q: '어느 지역의 비 온 날수를 매월', title: '월별 비 온 날수', n: '비 온 날수', x: '월', xs: mon(R(3, 7), 3), y: '날수', u: '일', s: 1, cells: sample(range(2, 10), 3) }),
    books: () => ({ q: `${ni(pick(STU))}가 읽은 책의 수를 매월`, title: '월별 읽은 책의 수', n: '읽은 책의 수', x: '월', xs: mon(R(3, 9), 3), y: '책의 수', u: '권', s: 1, cells: sample(range(2, 10), 3) })
  };

  // 18~20 조사한 자료를 표로 옮길 때 잘못 옮긴 칸 찾기
  const dg = v => [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10];
  const tblErr = kind => () => { let q, title, name, xs, vals, u, bad;
    if (kind === 'visit') { const tp = pick([['어느 학교의 날짜별 누리집 방문자 수를', '날짜별 누리집 방문자 수', '누리집 방문자 수'], ['어느 도서관의 날짜별 이용자 수를', '날짜별 도서관 이용자 수', '도서관 이용자 수'], ['어느 박물관의 날짜별 입장객 수를', '날짜별 박물관 입장객 수', '박물관 입장객 수']]), d0 = R(1, 20);
      [q, title, name] = tp; xs = range(d0, d0 + 3).map(d => `${d}일`); u = '명'; vals = sample(range(101, 299).filter(v => dg(v)[1] !== dg(v)[2]), 4); bad = v => { const [a, b, c] = dg(v); return a * 100 + c * 10 + b; }; }
    else if (kind === 'days') { const k = pick(['비가 온', '흐린', '안개가 낀', '맑은']); q = `어느 지역의 월별 ${k} 날의 수를`; title = `월별 ${k} 날수`; name = `${k} 날수`; xs = mon(R(1, 9), 4); u = '일'; vals = sample(range(5, 20), 4); bad = v => v > 10 ? v - 10 : v + 10; }
    else { const g = R(1, 6), y0 = R(2018, 2021), p = pick(['아파트', '마을', '학교']); q = `어느 ${p}의 연도별 ${g}학년 학생 수를`; title = `연도별 ${g}학년 학생 수`; name = `${g}학년 학생 수`; xs = range(y0, y0 + 3).map(y => `${y}년`); u = '명';
      vals = sample(range(412, 898).filter(v => { const d = dg(v); return new Set(d).size === 3 && !d.includes(0); }), 4); bad = v => { const [a, b, c] = dg(v); return pick([a * 100 + c * 10 + b, b * 100 + a * 10 + c, b * 100 + c * 10 + a, c * 100 + a * 10 + b]); }; }
    const k = R(0, 3), M = ['㉠', '㉡', '㉢', '㉣'], shown = vals.map((v, i) => i === k ? bad(v) : v), opt = i => `${M[i]} ${xs[i]} ${shown[i]}${u}`;
    return mk(`${q} 조사하여 나타낸 자료예요.\n[자료] ${xs.map((x, i) => `${x}: ${vals[i]}${u}`).join(' · ')}\n꺾은선그래프로 나타내려고 먼저 표로 정리했어요.\n[표] ${title}: ${range(0, 3).map(opt).join(' · ')}\n조사한 자료를 보고 표로 잘못 나타낸 것은 어느 것일까요?`, opt(k), range(0, 3).filter(i => i !== k).map(opt),
      `${xs[k]}의 ${J(name, '은', '는')} ${vals[k]}${u}인데 ${shown[k]}${u}${uro(u)} 잘못 나타냈어요.`); };

  // 22·23 판매량의 변화를 보고 다음 달 예상하기
  const pairs = (f, a, b) => [f(a, b), [f(!a, b), f(a, !b), f(!a, !b)]];
  const sellQ = (head, title, xl, xs, it, u, ys, s, wave, next, up) => { const f = (a, b) => `㉠ ${a ? '늘어나고' : '줄어들고'}, ㉡ ${b ? '늘어날' : '줄어들'}`, [ans, ws] = pairs(f, up, up);
    return mk(`${head} 조사하여 나타낸 꺾은선그래프예요.\n${lg(title, xl, xs, '판매량', u, ys, s, wave)}\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「${it} 판매량이 점점 ㉠ 있으므로, ${next}의 ${it} 판매량은 더 ㉡ 것 같아요.」`, ans, ws,
      `꺾은선이 오른쪽 ${up ? '위로 올라가고' : '아래로 내려가고'} 있어요. ${it} 판매량이 점점 ${up ? '늘어나고' : '줄어들고'} 있으므로 ${next}의 ${it} 판매량은 더 ${up ? '늘어날' : '줄어들'} 것 같아요.`); };

  // 24·25 두 꺾은선그래프의 변화 비교
  const two = wave => () => { const ua = coin(), ub2 = coin(), m0 = R(1, 4), f = (a, b) => `㉠ ${a ? '늘어나고' : '줄어들고'}, ㉡ ${b ? '늘어나고' : '줄어들고'}`, [ans, ws] = pairs(f, ua, ub2); let g, n, u, y, xs, s, ser, w;
    if (wave) { const it = pick(['세탁기', '냉장고', '청소기', '선풍기']); g = it; n = '판매량'; y = '판매량'; u = '대'; xs = mon(m0, 4, 2); s = 10; w = 200; ser = up => walk(4, 200 + (up ? R(0, 3) : R(13, 16)) * 10, 1, 4, 10, up); }
    else { g = pick(['마을', '동네']); n = pick(['유치원생 수', '초등학생 수', '어린이 수']); y = n; u = '명'; xs = mon(m0 + 2, 4); s = 20; ser = up => walk(4, (up ? R(3, 6) : R(12, 15)) * 20, 1, 3, 20, up); }
    const A = ser(ua), B = ser(ub2), dir = up => up ? '오른쪽 위로 올라가고 있으므로 늘어나고' : '오른쪽 아래로 내려가고 있으므로 줄어들고';
    return mk(`가와 나 ${g}의 월별 ${J(n, '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n[가 ${g}의 월별 ${n}]\n${rows('월', xs, y, u, A)}\n[나 ${g}의 월별 ${n}]\n${rows('월', xs, y, u, B)}\n${note(s, u, w)}\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「시간이 지날수록 가 ${g}의 ${J(n, '은', '는')} ㉠, 나 ${g}의 ${J(n, '은', '는')} ㉡ 있어요.」`, ans, ws,
      `가 ${g}의 그래프는 선분이 ${dir(ua)} 있고, 나 ${g}의 그래프는 선분이 ${dir(ub2)} 있어요.`); };

  // 28~30 두 자료를 함께 나타낸 꺾은선그래프에서 값이 같은 때 찾기
  const dual = cfg => () => { const c = cfg(), n = c.xs.length, [a, b] = sample(STU, 2); let A, B, k;
    if (c.mono) { do { A = sample(range(c.lo, c.hi), n).sort((x, y) => x - y); B = sample(range(c.lo, c.hi), n).sort((x, y) => x - y); } while (A.filter((v, i) => v === B[i]).length !== 1 || A[0] === B[0]); k = A.findIndex((v, i) => v === B[i]); }
    else { k = R(1, n - 1); A = c.xs.map(() => R(c.lo, c.hi)); B = A.map((v, i) => i === k ? v : pick(range(c.lo, c.hi).filter(x => x !== v))); }
    const opt = (i, cell) => `${c.xs[i]}${c.suf}, ${c.fmt(cell)}${c.u}`, js = shuffle(range(0, n - 1).filter(i => i !== k)), X = pick([...A, ...B].filter(v => v !== A[k]));
    return mk(`${ni(a)}와 ${ni(b)}의 ${c.x}별 ${J(c.n, '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n[${c.title}]\n${c.x}: ${arrow(c.xs)}\n${a}(${c.u}): ${arrow(A.map(c.fmt))}\n${b}(${c.u}): ${arrow(B.map(c.fmt))}\n${note(c.s, c.u, c.wave)}\n${ni(a)}와 ${ni(b)}의 ${J(c.n, '이', '가')} 같은 때는 ${c.when}이고, 그때의 ${J(c.n, '은', '는')} 몇 ${c.u}일까요?`,
      opt(k, A[k]), shuffle([opt(js[0], A[k]), opt(js[1], A[k]), opt(k, X), opt(js[0], X)]), `${J(c.n, '이', '가')} 같은 때는 두 사람의 ${J(c.n, '을', '를')} 나타내는 점의 위치가 같은 ${c.xs[k]}${c.suf}이에요. ${c.xs[k]}${c.suf}의 ${J(c.n, '은', '는')} 두 사람 모두 ${c.fmt(A[k])}${c.u}${uy(c.u)}.`); };

  const T = {
    1: () => { const w = ni(pick(STU)), tp = pick([
        { q: '양초에 불을 붙인 후 2분마다 양초의 길이를', title: '시간별 양초의 길이', xl: '시간(분)', xs: [2, 4, 6, 8, 10], y: '길이', u: 'mm', s: 2, ys: walk(5, R(15, 20) * 2, 1, 3, 2, false) },
        { q: '물을 끓이기 시작한 후 1분마다 물의 온도를', title: '시간별 물의 온도', xl: '시간(분)', xs: [1, 2, 3, 4, 5], y: '온도', u: '℃', s: 2, ys: walk(5, R(10, 15) * 2, 2, 5, 2, true) },
        { q: `${w}가 기르는 봉숭아의 키를 매월 1일에`, title: '월별 봉숭아의 키', xl: '월', xs: mon(R(3, 6), 5), y: '키', u: 'cm', s: 1, ys: walk(5, R(2, 6), 2, 5, 1, true) },
        { q: '어느 날 운동장의 기온을 2시간마다', title: '시각별 운동장의 기온', xl: '시각', xs: TIMES, y: '기온', u: '℃', s: 1, ys: range(1, 5).map(() => R(10, 28)) }]);
      return mk(`${tp.q} 조사하여 나타낸 그래프예요.\n${lg(tp.title, tp.xl, tp.xs, tp.y, tp.u, tp.ys, tp.s)}\n이 그래프와 같이 연속적으로 변화하는 양을 점으로 표시하고, 그 점들을 선분으로 이어 그린 그래프를 무엇이라고 할까요?`, '꺾은선그래프', ['그림그래프', '막대그래프', '표'], '연속적으로 변화하는 양을 점으로 표시하고, 그 점들을 선분으로 이어 그린 그래프를 꺾은선그래프라고 해요.'); },
    2: () => { const t = top(['weight', 'plant', 'days', 'temp']), f = (a, b) => `(가) ${a}, (나) ${b}`;
      return mk(`${intro(t)}\n(가)와 (나)에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「가로는 (가)를, 세로는 (나)를 나타내요.」`, f(t.x, t.y), [f(t.y, t.x), ...shuffle([f(t.x, t.ay[0]), f(t.ax, t.y), f(t.ay[0], t.x)])], `꺾은선그래프의 가로는 ${t.x}, 세로는 ${J(t.y, '을', '를')} 나타내요.`); },
    3: () => { const t = top(['sale', 'school', 'days', 'temp']), f = (a, b) => `가로: ${a}, 세로: ${b}`;
      return mk(`${intro(t)}\n그래프에서 가로와 세로는 각각 무엇을 나타낼까요?`, f(t.x, t.y), shuffle([f(t.ax, t.y), f(t.y, t.x), f(t.ax, t.ay[0]), f(t.x, t.ay[0])]), `가로는 ${t.x}, 세로는 ${J(t.y, '을', '를')} 나타내요.`); },
    4: () => { const t = top(['school', 'sale', 'plant', 'weight']), f = v => `${v}의 변화`;
      return mk(`${intro(t)}\n꺾은선은 무엇을 나타낼까요?`, f(t.y), shuffle([t.x, ...t.ay].map(f)), `꺾은선은 ${t.y}의 변화를 나타내요.`); },
    5: () => { const t = top(['days', 'school', 'temp', 'sale']);
      return mk(`${intro(t)}\n꺾은선이 나타내는 것은 어느 것일까요?`, `${t.x}별 ${t.y}의 변화`, shuffle([`${t.y}의 ${t.x}의 변화`, `${t.x}의 변화`, `${t.x}별 ${t.ay[0]}의 변화`, `${t.y}의 합계`]), `꺾은선은 ${t.x}별 ${t.y}의 변화를 나타내요.`); },
    6: () => { const tp = pick([{ q: '어느 날 시각별 수영장의 수온을', title: '시각별 수온', xl: '시각', xs: TIMES, y: '수온', u: '℃' }, { q: '어느 날 시각별 교실의 온도를', title: '시각별 교실의 온도', xl: '시각', xs: TIMES, y: '온도', u: '℃' },
        { q: `${ni(pick(STU))}가 기르는 고무나무의 키를 매월 1일에`, title: '월별 고무나무의 키', xl: '월', xs: mon(R(1, 8), 5), y: '키', u: 'cm', up: true }]), u = tp.u, B = pick([15, 20, 25, 30]); let ys; do { ys = range(1, 5).map(() => R(B + 1, B + 4)); } while (new Set(ys).size < 3); if (tp.up) ys.sort((a, b) => a - b);
      const f = v => `0${u}와 ${v}${u} 사이`;
      return mk(`${tp.q} 조사하여 나타낸 꺾은선그래프예요.\n[${tp.title}]\n${rows(tp.xl, tp.xs, tp.y, u, ys)}\n「세로 눈금에 적힌 수: ${range(0, B / 5 + 1).map(i => i * 5).join(', ')} · 세로 눈금 한 칸 = 1${u}」\n필요 없는 부분을 물결선으로 줄여서 다시 그리려고 해요. 물결선을 몇 ${u}와 몇 ${u} 사이에 넣는 것이 가장 좋을까요?`, f(B), shuffle(range(1, B / 5 + 1).map(i => i * 5).filter(v => v !== B).map(f)),
        `${J(tp.y, '이', '가')} 모두 ${B}${u}와 ${B + 5}${u} 사이에 있으므로, 필요 없는 부분인 0${u}와 ${B}${u} 사이에 물결선을 넣는 것이 좋아요.`); },
    7: () => { const tp = pick([['어느 지역의', '관광객 수'], ['어느 도서관의', '이용자 수'], ['어느 박물관의', '입장객 수'], ['어느 영화관의', '관객 수']]), base = pick([1000, 2000, 3000]), ys = sample(range(1, 22), 6).sort((a, b) => a - b).map(c => base + c * 20), f = v => `${v}의 변화`;
      return mk(`${tp[0]} 월별 ${J(tp[1], '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n${lg(`월별 ${tp[1]}`, '월', mon(R(1, 7), 6), tp[1], '명', ys, 20, base)}\n꺾은선은 무엇을 나타낼까요?`, f(tp[1]), shuffle(['인구수', '졸업생 수', '신생아 수', '노인 수', '월'].map(f)),
        `물결선으로 필요 없는 부분을 줄여서 변화하는 모습이 잘 보여요. 꺾은선은 ${tp[1]}의 변화를 나타내요.`); },
    8: () => { const w = ni(pick(STU)), ALL = ['체온', '기온', '수온', '몸무게', '키'], tp = pick([{ q: `${w}의 요일별 체온을`, y: '체온', u: '℃', base: 365, hi: 15 }, { q: '어느 수영장의 요일별 수온을', y: '수온', u: '℃', base: pick([240, 250, 260]), hi: 15 },
        { q: `${w}의 요일별 몸무게를`, y: '몸무게', u: 'kg', base: pick([300, 320, 350, 380]), hi: 8 }, { q: `${w}네 강아지의 요일별 몸무게를`, y: '몸무게', u: 'kg', base: pick([40, 50, 60]), hi: 6 }]);
      const ys = DAYS.map(() => tp.base + R(1, tp.hi)), f = v => `${v}의 변화`;
      return mk(`${tp.q} 조사하여 나타낸 꺾은선그래프예요.\n${lg(`요일별 ${tp.y}`, '요일', DAYS, tp.y, tp.u, ys.map(d1), '0.1', d1(tp.base))}\n꺾은선은 무엇을 나타낼까요?`, f(tp.y), shuffle(ALL.filter(v => v !== tp.y).map(f)),
        `물결선으로 필요 없는 부분을 줄여서 변화하는 모습이 잘 보여요. 꺾은선은 ${tp.y}의 변화를 나타내요.`); },
    9: () => { const tp = pick([{ q: '날짜별 식물 줄기의 길이를', title: '날짜별 식물 줄기의 길이', xl: '날짜', xs: ['1일', '8일', '15일', '22일'], y: '길이', u: 'cm', ab: [[2, 1]], up: true }, { q: '어느 지역의 월별 강수량을', title: '월별 강수량', xl: '월', xs: mon(R(3, 8), 4), y: '강수량', u: 'mm', ab: [[2, 1], [4, 2], [10, 5]] },
        { q: '어느 가게의 월별 우산 판매량을', title: '월별 우산 판매량', xl: '월', xs: mon(R(3, 8), 4), y: '판매량', u: '개', ab: [[4, 2], [10, 5], [20, 10]] }]), u = tp.u, [a, b] = pick(tp.ab), base = 5 * a * R(2, 4);
      let js = sample(range(1, 5), 4); if (tp.up) js.sort((x, y) => x - y); const ys = js.map(j => base + a * j), mx = Math.max(...ys);
      const tA = range(0, Math.ceil(mx / (5 * a))).map(i => i * 5 * a), tB = range(0, Math.ceil((mx - base) / (5 * b))).map(i => base + i * 5 * b), f = (x, y) => `㉮ ${x}${u}, ㉯ ${y}${u}`;
      return mk(`${tp.q} 조사하여 두 꺾은선그래프 ㉮와 ㉯로 나타냈어요.\n[${tp.title}]\n${rows(tp.xl, tp.xs, tp.y, u, ys)}\n㉮ 그래프: 세로 눈금에 적힌 수 ${tA.join(', ')} (물결선 없음)\n㉯ 그래프: 세로 눈금에 적힌 수 0, ${tB.join(', ')} (0과 ${base} 사이에 물결선)\n「두 그래프 모두 적힌 수와 수 사이는 세로 눈금 5칸」\n㉮와 ㉯ 그래프의 세로 눈금 한 칸은 각각 얼마를 나타낼까요?`, f(a, b), [f(b, a), ...shuffle([f(5 * a, 5 * b), f(a, a), f(b, b), f(5 * a, b)])],
        `㉮ 그래프는 세로 눈금 5칸이 ${5 * a}${u}를 나타내므로 한 칸은 ${5 * a} ÷ 5 = ${a}(${u})를 나타내요. ㉯ 그래프는 세로 눈금 5칸이 ${5 * b}${u}를 나타내므로 한 칸은 ${5 * b} ÷ 5 = ${b}(${u})를 나타내요.`); },
    10: cmpG([CMP.hair, CMP.bean], true),
    11: cmpG([CMP.rainy, CMP.books], false),
    12: cmpG([CMP.rain, CMP.snow], true),
    13: () => { const w = ni(pick(STU)), n = R(2, 5), tp = pick([[`어느 농촌의 인구를 ${n === 2 ? 5 : n * 2}년마다 조사했어요.`, '연도별 인구수'], [`${w}의 키를 ${n}개월마다 재었어요.`, '월별 키'], [`어느 날 운동장의 기온을 ${n}시간마다 재었어요.`, '시각별 기온'], [`어느 강의 물 높이를 ${n}일마다 재었어요.`, '날짜별 물 높이'],
        [`${w}네 강아지의 몸무게를 ${n}개월마다 재었어요.`, '월별 몸무게'], [`어느 도시의 초등학생 수를 ${n}년마다 조사했어요.`, '연도별 초등학생 수']]);
      return mk(`${tp[0]} ${tp[1]}의 변화를 알아보기 쉬운 그래프는 어느 것일까요?`, '꺾은선그래프', ['그림그래프', '막대그래프', '표'], `시간의 흐름에 따라 ${tp[1]}의 변화를 한눈에 쉽게 알아볼 수 있는 그래프는 꺾은선그래프예요.`); },
    14: () => { const tp = pick([{ q: '어느 지역의 강수량을', title: '월별 강수량', u: 'mm', lo: 3, hi: 30 }, { q: `${ni(pick(STU))}가 기르는 강낭콩의 키를`, title: '월별 강낭콩의 키', u: 'cm', lo: 3, hi: 30, up: true }, { q: '어느 문구점의 공책 판매량을', title: '월별 공책 판매량', u: '권', lo: 5, hi: 33 }]), u = tp.u;
      const v = sample(range(tp.lo, tp.hi), 4), xs = mon(tp.up ? R(4, 6) : R(1, 9), 4); if (tp.up) v.sort((a, b) => a - b); const so = v.slice().sort((a, b) => a - b), f = (a, b) => `${a}${u}부터 ${b}${u}까지`;
      return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n[표] ${tp.title}: ${xs.map((x, i) => `${x} ${v[i]}${u}`).join(' · ')}\n꺾은선그래프에서 꼭 필요한 부분은 몇 ${u}부터 몇 ${u}까지일까요?`, f(so[0], so[3]), [f(Math.min(v[0], v[3]), Math.max(v[0], v[3])), ...shuffle([f(so[0], so[2]), f(so[1], so[3]), f(so[1], so[2]), f(so[2], so[3])])],
        `가장 작은 값부터 가장 큰 값까지 나타낼 수 있어야 하므로 꼭 필요한 부분은 ${f(so[0], so[3])}예요.`); },
    15: () => { const tp = pick([{ q: `${pick(['초록', '푸른', '하늘', '햇살'])} 마을의 연도별 강수량을`, title: '연도별 강수량', u: 'mm' }, { q: '어느 지역의 연도별 적설량을', title: '연도별 적설량', u: 'mm' }, { q: '어느 학교 은행나무의 연도별 둘레를', title: '연도별 은행나무의 둘레', u: 'cm', up: true }]), u = tp.u;
      const b0 = pick([20, 25, 30, 40, 50]), v = sample(range(b0, b0 + 11), 5), xs = years(5); if (tp.up) v.sort((a, b) => a - b); const mn = Math.min(...v), B = Math.floor(mn / 5) * 5, top5 = Math.ceil(Math.max(...v) / 5) * 5, f = (a, b) => `${a}${u}와 ${b}${u} 사이`;
      return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n[표] ${tp.title}: ${xs.map((x, i) => `${x} ${v[i]}${u}`).join(' · ')}\n꺾은선그래프의 물결선으로 나타낼 부분으로 알맞은 것은 어느 것일까요?`, f(0, B), [f(0, B + 5), f(0, B + 10), f(B, B + 10), f(0, top5), f(B, B + 5)],
        `가장 작은 값이 ${mn}${u}${uy(u)}. 필요 없는 부분인 ${f(0, B)}에 물결선을 넣는 것이 좋아요.`); },
    16: () => { const w = ni(pick(STU)), tp = pick([{ q: `${w}의 몸무게를 매월 1일에 기록한`, title: `${w}의 월별 몸무게`, x: '월', xs: mon(R(1, 9), 4), y: '몸무게', u: 'kg', base: pick([300, 330, 360]) }, { q: `${w}의 키를 매월 1일에 기록한`, title: `${w}의 월별 키`, x: '월', xs: mon(R(1, 9), 4), y: '키', u: 'cm', base: pick([1320, 1360, 1400]) },
        { q: `${w}의 체온을 요일마다 기록한`, title: `${w}의 요일별 체온`, x: '요일', xs: DAYS.slice(0, 4).map(d => `${d}요일`), y: '체온', u: '℃', base: 362 }]), v = sample(range(1, 9), 4).map(c => tp.base + c);
      return mk(`${tp.q} 표를 보고 꺾은선그래프로 나타내려고 해요.\n[표] ${tp.title}: ${tp.xs.map((x, i) => `${x} ${d1(v[i])}${tp.u}`).join(' · ')}\n가로에 ${J(tp.x, '을', '를')} 나타낸다면 세로에 나타내어야 할 것은 어느 것일까요?`, tp.y, shuffle([`${tp.x}의 변화`, tp.x, '날짜', '이름', '합계']), `꺾은선그래프의 가로에 ${J(tp.x, '을', '를')} 나타낸다면 세로에는 ${J(tp.y, '을', '를')} 나타내어야 해요.`); },
    17: () => { const w = ni(pick(STU)), xs = mon(R(1, 9), 4);
      if (Math.random() < 0.7) { const tp = pick([{ q: `${w}의 몸무게를 월별로`, title: `월별 ${w}의 몸무게`, y: '몸무게', u: 'kg', base: pick([300, 320, 350]) }, { q: `${w}의 키를 월별로`, title: `월별 ${w}의 키`, y: '키', u: 'cm', base: pick([1300, 1350, 1400]) }, { q: '어느 수영장의 수온을 월별로', title: '월별 수영장의 수온', y: '수온', u: '℃', base: pick([240, 250]) }]), u = tp.u;
        let v; do { v = sample(range(1, 14), 4).map(c => tp.base + c); } while (v.filter(x => x % 10).length < 2);
        return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n[표] ${tp.title}: ${xs.map((x, i) => `${x} ${d1(v[i])}${u}`).join(' · ')}\n꺾은선그래프의 세로 눈금 한 칸의 크기로 알맞은 것은 어느 것일까요?`, `0.1${u}`, shuffle([1, 2, 5, 10]).map(x => `${x}${u}`),
          `${J(tp.y, '이', '가')} 0.1${u} 단위까지 적혀 있어요. 변화하는 양을 모두 나타낼 수 있어야 하므로 세로 눈금 한 칸의 크기는 0.1${u}${uro(u)} 정해야 해요.`); }
      const tp = pick([{ q: `${w}가 기르는 해바라기의 키를 월별로`, title: '월별 해바라기의 키', u: 'cm', up: true }, { q: '어느 지역의 강수량을 월별로', title: '월별 강수량', u: 'mm' }, { q: '어느 가게의 우산 판매량을 월별로', title: '월별 우산 판매량', u: '개' }]), u = tp.u;
      let v; do { v = sample(range(11, 35), 4); } while (!v.some(x => x % 2 && x % 5)); if (tp.up) v.sort((a, b) => a - b);
      return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n[표] ${tp.title}: ${xs.map((x, i) => `${x} ${v[i]}${u}`).join(' · ')}\n꺾은선그래프의 세로 눈금 한 칸의 크기로 알맞은 것은 어느 것일까요?`, `1${u}`, shuffle([2, 5, 10, 20]).map(x => `${x}${u}`),
        `표의 값이 1${u} 단위로 적혀 있어요. 변화하는 양을 모두 나타낼 수 있어야 하므로 세로 눈금 한 칸의 크기는 1${u}로 정해야 해요.`); },
    18: tblErr('visit'), 19: tblErr('days'), 20: tblErr('year'),
    21: () => { const rise = coin(), early = coin(), what = rise ? '해 뜨는 시각' : '해 지는 시각', d0 = pick([1, 5, 10]), ds = range(0, 3).map(i => d0 + 5 * i), next = d0 + 20;
      const ts = walk(4, 6 * 60 + R(20, 45), 2, 6, 1, !early), tm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, f = (a, b) => `㉠ ${a ? '빨라지고' : '늦어지고'}, ㉡ ${b ? '빨라질' : '늦어질'}`, [ans, ws] = pairs(f, early, early);
      return mk(`어느 지역의 날짜별 ${what}을 조사하여 나타낸 꺾은선그래프예요.\n[날짜별 ${what}]\n날짜: ${arrow(ds.map(d => `${d}일`))}\n시각(${rise ? '오전' : '오후'}): ${arrow(ts.map(tm))}\n「세로 눈금 한 칸 = 1분 · 아래쪽 필요 없는 부분은 물결선으로 줄였어요」\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「${what}이 점점 ㉠ 있으므로, ${next}일에 ${what}은 ${ds[3]}일보다 더 ㉡ 것 같아요.」`, ans, ws,
        `날짜가 지날수록 ${what}이 점점 ${early ? '빨라지고' : '늦어지고'} 있으므로 ${next}일에 ${what}은 더 ${early ? '빨라질' : '늦어질'} 것 같아요.`); },
    22: () => { const it = pick(['노트북', '태블릿', '냉장고', '텔레비전']), y0 = R(2021, 2024), up = Math.random() < 0.7, base = pick([1000, 2000]), ys = walk(5, base + (up ? R(0, 2) : R(16, 20)) * 100, 1, 4, 100, up);
      return sellQ(`어느 회사의 월별 ${it} 판매량을`, `월별 ${it} 판매량`, '월', [`${y0}년 11월`, '12월', `${y0 + 1}년 1월`, '2월', '3월'], it, '대', ys, 100, base, `${y0 + 1}년 4월`, up); },
    23: () => { const tp = pick([{ it: '아이스크림', m0: 4, up: true, u: '개' }, { it: '붕어빵', m0: 9, up: true, u: '개' }, { it: '우산', m0: 3, up: true, u: '개' }, { it: '선풍기', m0: 8, up: false, u: '대' }, { it: '핫팩', m0: 1, up: false, u: '개' }, { it: '목도리', m0: 1, up: false, u: '개' }]), base = pick([100, 200, 300]);
      const ys = walk(4, base + (tp.up ? R(0, 3) : R(16, 20)) * 10, 1, 5, 10, tp.up);
      return sellQ(`어느 가게의 월별 ${tp.it} 판매량을`, `월별 ${tp.it} 판매량`, '월', mon(tp.m0, 4), tp.it, tp.u, ys, 10, base, `${tp.m0 + 4}월`, tp.up); },
    24: two(false), 25: two(true),
    26: () => { const tp = pick([{ b: '수영장 방문객 수', u: '명', pos: true }, { b: '아이스크림 판매량', u: '개', pos: true }, { b: '선풍기 판매량', u: '대', pos: true }, { b: '난로 판매량', u: '대', pos: false }, { b: '핫팩 판매량', u: '개', pos: false }, { b: '목도리 판매량', u: '개', pos: false }]);
      const xs = mon(R(3, 5), 4), t = walk(4, R(14, 20), 2, 5, 1, true), wb = Math.floor((t[0] - 1) / 5) * 5, v = walk(4, (tp.pos ? R(2, 5) : R(13, 16)) * 20, 1, 4, 20, tp.pos), W = ['늘어나요', '줄어들어요'];
      return mk(`어느 지역의 월별 최고 기온과 월별 ${J(tp.b, '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n[월별 최고 기온]\n${rows('월', xs, '기온', '℃', t)}\n${note(1, '℃', wb > 0 ? wb : undefined)}\n[월별 ${tp.b}]\n${rows('월', xs, tp.b, tp.u, v)}\n${note(20, tp.u)}\n□ 안에 알맞은 말은 어느 것일까요?\n「최고 기온이 높아지면 ${J(tp.b, '은', '는')} □.」`, W[tp.pos ? 0 : 1], [W[tp.pos ? 1 : 0], '변하지 않아요', '늘어나다가 줄어들어요', '줄어들다가 늘어나요'],
        `달이 지날수록 최고 기온은 높아지고 ${J(tp.b, '은', '는')} ${tp.pos ? '늘어나고' : '줄어들고'} 있어요. 그래서 최고 기온이 높아지면 ${J(tp.b, '은', '는')} ${W[tp.pos ? 0 : 1]}.`); },
    27: () => { const [g, y, u] = pick([['지역', '출생아 수', '명'], ['마을', '초등학생 수', '명'], ['농장', '사과 생산량', '상자'], ['도시', '서점 수', '곳']]), down = Math.random() < 0.7, bi = R(0, 1), y0 = R(2018, 2021), xs = range(y0, y0 + 3).map(v => `${v}년`);
      const big = down ? walk(4, R(24, 30) * 10, 3, 6, 10, false) : walk(4, R(6, 10) * 10, 3, 6, 10, true), small = down ? walk(4, R(15, 25) * 10, 1, 2, 10, false) : walk(4, R(8, 15) * 10, 1, 2, 10, true);
      const L = ['㉮', '㉯'], ser = bi === 0 ? [big, small] : [small, big], Bn = L[bi], Sn = L[1 - bi], vb = down ? '줄어들었어요' : '늘어났어요', dif = a => `${Math.max(a[0], a[3])} − ${Math.min(a[0], a[3])} = ${Math.abs(a[0] - a[3])}(${u})`;
      const st = (p, q) => `${p} ${g}의 ${J(y, '이', '가')} ${q} ${g}의 ${y}보다 더 많이 ${vb}`;
      return mk(`㉮ ${g}${J(g, '과', '와').slice(g.length)} ㉯ ${g}의 ${J(y, '을', '를')} 매년 조사하여 나타낸 꺾은선그래프예요.\n[㉮ ${g}의 연도별 ${y}]\n${rows('연도', xs, y, u, ser[0])}\n[㉯ ${g}의 연도별 ${y}]\n${rows('연도', xs, y, u, ser[1])}\n${note(10, u)}\n두 ${g}의 ${y}에 대하여 바르게 설명한 것은 어느 것일까요?`, st(Bn, Sn),
        [st(Sn, Bn), `두 ${g}의 ${J(y, '은', '는')} 같은 양만큼 ${vb}`, `${y0 + 4}년에 두 ${g}의 ${J(y, '은', '는')} ${down ? '늘어날' : '줄어들'} 것 같아요`, `두 ${g}의 ${J(y, '은', '는')} 변하지 않았어요`],
        `${xs[0]}부터 ${xs[3]}까지 ${Bn} ${J(g, '은', '는')} ${dif(big)}, ${Sn} ${J(g, '은', '는')} ${dif(small)}만큼 ${vb}. 꺾은선이 더 많이 기울어진 ${Bn} ${g}의 ${J(y, '이', '가')} 더 많이 ${vb}.`); },
    28: dual(() => { const n = pick(['줄넘기 횟수', '훌라후프 횟수', '제기차기 횟수']); return { n, title: `요일별 ${n}`, x: '요일', xs: DAYS.slice(0, 5), suf: '요일', when: '무슨 요일', u: '회', s: 4, wave: 60, lo: 1, hi: 13, fmt: c => `${60 + 4 * c}` }; }),
    29: dual(() => { const n = pick(['윗몸 말아 올리기 횟수', '팔 굽혀 펴기 횟수', '공 튀기기 횟수']); return { n, title: `요일별 ${n}`, x: '요일', xs: DAYS.slice(0, 5), suf: '요일', when: '무슨 요일', u: '회', s: 2, lo: 5, hi: 17, fmt: c => `${2 * c}` }; }),
    30: dual(() => { const kg = coin(), base = kg ? pick([300, 320, 350, 400]) : pick([1300, 1350, 1400]), n = kg ? '몸무게' : '키'; return { n, title: `월별 ${n}`, x: '월', xs: mon(pick([1, 2, 3]), 5, 2), suf: '', when: '몇 월', u: kg ? 'kg' : 'cm', s: '0.1', wave: d1(base), lo: 1, hi: 15, mono: true, fmt: c => d1(base + c) }; })
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 꺾은선그래프·막대그래프·표를 그려서 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g425_ 로 시작해요) =====
  // 점의 높이(칸 수)는 답을 계산한 자료 그대로예요. 작은 눈금 한 칸 = 눈금 한 칸의 크기(s), 5칸(lab)마다 수를 적어요. 물결선이 있으면 0 위에 물결선을 긋고 base 부터 시작해요. 그림 인수에서 여러 값은 _ 로, 꺾은선 여러 개는 ; 로 이어요.
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const HD = '#e3eefb', GL = '#51627a', GR = '#a9d3ee', GM = '#4f97c9', LC = ['#e5484d', '#1d6fd1'], us = s => String(s).split('_');
  const rc = (x, y, w, h, fill = '#fff', sw = 1.2) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" stroke="${GL}" stroke-width="${sw}"/>`;
  const pl = (d, col = OL, sw = 1.6) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const wlen = s => [...String(s)].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.58 : 1), 0);   // 글자 너비 (한글 1, 숫자·기호 0.58)
  const fmtV = (v, fmt) => fmt === 'd' ? (v / 10).toFixed(1) : fmt === 't' ? `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}` : `${v}`;   // d: 10배 한 수 → 소수, t: 분 → 시:분
  const parse = (title, xs, xn, xu, yn, yu, step, base, fmt, lab, n, ser, names, kind) => { const S = String(ser).split(';').map(a => us(a).map(Number)), L = +lab || 5;
    return { title, xs: us(xs), xn, xu, yn, yu, step: +step, wave: base !== '' && base !== undefined, base: +base || 0, fmt, lab: L, n: +n || Math.max(L, Math.ceil(Math.max(...S.flat()) / L) * L), S, names: names ? us(names) : [], bar: kind === 'bar' }; };
  // 그래프 한 개. D: lw(세로 눈금 칸 너비), lh(가로 이름 칸 높이), fs(글자 크기), Hp(그림 높이를 정할 때). 반환 [그림, 높이]
  const draw = (x0, y0, W, o, D) => { const { lw, lh, fs } = D, n = o.n, wg = o.wave ? 22 : 0, pad = 16, ch = D.Hp ? (D.Hp - wg) / n : n <= 10 ? 11 : Math.max(3.7, Math.min(8, 128 / n));
    const H = pad + n * ch + wg, yb = y0 + H, X = x0 + lw, PW = W - lw, cw = PW / o.xs.length, yv = c => yb - wg - c * ch, xv = i => X + (i + 0.5) * cw;
    let b = rc(x0, y0, lw, H, HD) + rc(X, y0, PW, H);
    for (let i = o.wave ? 0 : 1; i <= n; i++) b += pl(`M${f1(X)} ${f1(yv(i))} H${f1(x0 + W)}`, i % 5 === 0 ? GM : GR, i % 5 === 0 ? 1.1 : 0.6);
    o.xs.forEach((_, i) => { b += pl(`M${f1(xv(i))} ${f1(y0)} V${f1(yb)}`, GL, 0.7); });
    if (o.wave) { const k = Math.round(W / 8), sg = f1(W / k), d = `M${f1(x0)} ${f1(yb - 12)} q${f1(sg / 2)} -3.6 ${sg} 0${` t${sg} 0`.repeat(k - 1)}`; b += pl(d, GL, 5.6) + pl(d, '#fff', 3.2) + txt(X - 3, yb - 1.5, 0, fs, OL, 'end'); }
    for (let i = 0; i <= n; i += o.lab) b += txt(X - 3, yv(i) + (i || o.wave ? 3 : -1.5), fmtV(o.base + i * o.step, o.fmt), fs, OL, 'end');
    b += txt(x0 + 2.5, y0 + fs + 1, o.yu, fs, OL, 'start');
    o.S.forEach((cells, k) => { if (o.bar) { const bw = Math.min(cw * 0.46, 16); cells.forEach((c, i) => { if (c > 0) b += `<rect x="${f1(xv(i) - bw / 2)}" y="${f1(yv(c))}" width="${f1(bw)}" height="${f1(c * ch)}" fill="#f6b3b3" stroke="${OL}" stroke-width="1.2"/>`; }); return; }
      b += pl('M' + cells.map((c, i) => `${f1(xv(i))} ${f1(yv(c))}`).join(' L'), LC[k], 1.9);
      cells.forEach((c, i) => { b += k ? `<rect x="${f1(xv(i) - 2.2)}" y="${f1(yv(c) - 2.2)}" width="4.4" height="4.4" fill="${OL}"/>` : `<circle cx="${f1(xv(i))}" cy="${f1(yv(c))}" r="2.400" fill="${OL}"/>`; }); });
    // 아래 칸: 가로 눈금 글자(「위|아래」 두 줄 가능) + 가로 단위, 왼쪽 모서리 칸: 세로 이름(위) / 가로 이름(아래)
    b += rc(X, yb, PW, lh, HD); o.xs.forEach((s, i) => { const [a, c] = s.split('|'); b += txt(xv(i), yb + fs + 2.5, a, Math.min(fs + 0.5, (cw - 1) / wlen(a))); if (c) b += txt(xv(i), yb + 2 * fs + 4.5, c, fs - 1); });
    if (o.xu) b += txt(x0 + W - 2.5, yb + lh - 3.5, `(${o.xu})`, fs - 0.5, OL, 'end');
    const my = yb + lh * 0.46; b += rc(x0, yb, lw, lh, HD) + pl(`M${f1(x0)} ${f1(yb + lh)} L${f1(x0 + lw * 0.42)} ${f1(my)} H${f1(X)}`, GL, 1)
      + txt(x0 + lw / 2, my - 3.5, o.yn, f1(Math.min(fs, (lw - 3) / wlen(o.yn)))) + txt(X - 3, yb + lh - 3.5, o.xn, f1(Math.min(fs, (lw * 0.62) / wlen(o.xn))), OL, 'end');
    let h = H + lh;
    if (o.names.length) { const ws = o.names.map(s => 22 + wlen(s) * fs + 12); let x = x0 + (W - ws.reduce((a, v) => a + v, 0) + 12) / 2; const y = y0 + h + 11;
      o.names.forEach((s, k) => { b += pl(`M${f1(x)} ${f1(y)} H${f1(x + 18)}`, LC[k], 1.9) + (k ? `<rect x="${f1(x + 6.8)}" y="${f1(y - 2.2)}" width="4.4" height="4.4" fill="${OL}"/>` : `<circle cx="${f1(x + 9)}" cy="${f1(y)}" r="2.400" fill="${OL}"/>`) + txt(x + 22, y + 3, s, fs, OL, 'start'); x += ws[k]; }); h += 18; }
    return [b, h]; };
  const N14 = 14;
  FIG.add('g425_ln', (...a) => { const o = parse(...a), W = 240, [b, h] = draw(1, 20, W - 2, o, { lw: 46, lh: 30, fs: 8.5 }); return svg(W, 22 + h, txt(W / 2, 14, o.title, f1(Math.min(12, (W - 8) / wlen(o.title)))) + b, 'big'); });
  // 그래프 두 개를 나란히 (막대그래프와 꺾은선그래프, 가와 나 …)
  FIG.add('g425_duo', (...a) => { const P = [parse(...a.slice(0, N14)), parse(...a.slice(N14, 2 * N14))], W = 272, pw = 133, D = { lw: 40, lh: 28, fs: 8, Hp: Math.max(P[0].n, P[1].n) > 20 ? 136 : 116 }; let b = '', hh = 0;
    P.forEach((o, k) => { const x0 = k ? W - pw - 1 : 1, [g, h] = draw(x0, 20, pw, o, D); b += txt(x0 + pw / 2, 14, o.title, f1(Math.min(10.5, (pw - 2) / wlen(o.title)))) + g; hh = Math.max(hh, h); });
    return svg(W, 22 + hh, b, 'big'); });
  // 표: 머리글 줄(h1 + 항목들) + 값 줄(h2 + 값들). 글자의 | 는 줄 바꿈
  const cell = (x, y, w, h, s, fill, max = 11.5) => { const L = String(s).split('|'), size = f1(Math.min(max, (w - 5) / Math.max(...L.map(wlen)))), lh = size * 1.15, y0 = y + h / 2 + size * 0.36 - (L.length - 1) * lh / 2; return rc(x, y, w, h, fill) + L.map((t, i) => txt(x + w / 2, y0 + i * lh, t, size)).join(''); };
  FIG.add('g425_tbl', (title, h1, cats, h2, vals) => { const Cs = us(cats), Vs = us(vals), W = 240, lw = 58, cw = (W - 2 - lw) / Cs.length, r1 = 22, r2 = 30;
    let b = txt(W / 2, 14, title, f1(Math.min(12, (W - 8) / wlen(title)))) + cell(1, 20, lw, r1, h1, HD, 10.5) + cell(1, 20 + r1, lw, r2, h2, HD, 10.5);
    Cs.forEach((c, i) => { b += cell(1 + lw + i * cw, 20, cw, r1, c, HD, 10.5) + cell(1 + lw + i * cw, 20 + r1, cw, r2, Vs[i], '#fff', 12); });
    return svg(W, 22 + r1 + r2, b, 'big'); });

  // 가로 눈금 글자: 「3월, 4월」→ 3, 4 + 단위(월). 시각은 「9(오전) 11 1(오후) 3 5」 + (시)
  const xc = xs => { xs = xs.map(String); if (xs[0] === TIMES[0]) return [['9|오전', '11', '1|오후', '3', '5'], '시']; const suf = ['요일', '학년', '월', '일', '주', '년'].find(s => xs.every(x => x.endsWith(s) && x.length > s.length)); return suf ? [xs.map(x => x.slice(0, -suf.length)), suf] : [xs, '']; };
  // o: title, xs, xu(없으면 xs에서 찾아요), xn(가로 이름), yn(세로 이름), u(세로 단위), s(눈금 한 칸), base(물결선 위 첫 눈금), fmt, lab, n, ser(값의 배열들), names(범례), kind
  const spec = o => { const [xs, xu] = o.xu ? [o.xs, o.xu] : xc(o.xs), b0 = o.base || 0;
    return [o.title, xs.join('_'), o.xn, xu, o.yn, `(${o.u})`, o.s, o.base === undefined ? '' : o.base, o.fmt || '', o.lab || 5, o.n || '', o.ser.map(a => a.map(v => Math.round((v - b0) / o.s)).join('_')).join(';'), (o.names || []).join('_'), o.kind || '']; };
  const LN = o => fg('g425_ln', ...spec(o)), DUO = (a, b) => fg('g425_duo', ...spec(a), ...spec(b)), nOf = (vals, s, b0 = 0, L = 5) => Math.max(L, Math.ceil((Math.max(...vals) - b0) / s / L) * L);
  const TB = (title, h1, cats, h2, vals) => fg('g425_tbl', title, h1, cats.join('_'), h2, vals.join('_'));

  // 02~05 (그림) 자료: 그래프에 그리기 좋게 눈금을 맞췄어요
  const TOPF = { ...TOP,
    weight: () => { const w = ni(pick(STU)); return { q: `${w}의 몸무게를 매년 1월에`, title: `학년별 ${w}의 몸무게`, x: '학년', xs: range(1, 4).map(v => `${v}학년`), y: '몸무게', u: 'kg', s: 2, ys: walk(4, R(9, 11) * 2, 1, 3, 2, true), ax: '나이', ay: ['키', '체온', '학생 수'] }; },
    temp: () => ({ q: '어느 날 교실의 온도를 2시간마다', title: '시각별 교실의 온도', x: '시각', xs: TIMES, y: '온도', u: '℃', s: 1, ys: range(1, 5).map(() => R(12, 24)), ax: '날짜', ay: ['습도', '강수량', '학생 수'] }) };
  const topF = keys => TOPF[pick(keys)]();
  const introF = t => `${t.q} 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title: t.title, xs: t.xs, xn: t.x, yn: t.y, u: t.u, s: t.s, ser: [t.ys] })}`;
  // 10~12 (그림) 막대그래프와 꺾은선그래프를 나란히
  const cmpF = (tps, wantLine) => () => { const t = pick(tps)(), first = coin(), lb = first ? '㉮' : '㉯', ll = first ? '㉯' : '㉮', vals = t.cells.map(c => c * t.s);
    const g = (lab, kind) => ({ title: `${lab} ${t.title}`, xs: t.xs, xn: t.x, yn: t.y, u: t.u, s: t.s, ser: [vals], kind }), bar = g(lb, 'bar'), ln = g(ll, '');
    const ask = wantLine ? `시간에 따른 ${t.n}의 변화를 한눈에 알아보기 쉬운 그래프는 어느 것일까요?` : `${t.x}별 ${t.n}의 많고 적음을 한눈에 비교하기 쉬운 그래프는 어느 것일까요?`;
    const L = `${ll} 꺾은선그래프`, B = `${lb} 막대그래프`;
    return mk(`${t.q} 조사하여 막대그래프와 꺾은선그래프로 각각 나타냈어요.\n${first ? DUO(bar, ln) : DUO(ln, bar)}\n${ask}`, wantLine ? L : B, [wantLine ? B : L, '그림그래프', '표'],
      wantLine ? `시간의 흐름에 따라 ${J(t.n, '이', '가')} 변화하는 모습을 한눈에 알아보기 쉬운 그래프는 점을 선분으로 이은 꺾은선그래프예요.` : `${J(t.n, '이', '가')} 언제 가장 많고 언제 가장 적은지 한눈에 비교하기 쉬운 그래프는 막대의 길이로 나타낸 막대그래프예요.`); };
  // 18~20 (그림) 조사한 자료 + 잘못 옮긴 칸이 있는 표
  const tblF = kind => () => { let q, title, name, rl, hx, xs, vals, u, bad;
    if (kind === 'visit') { const tp = pick([['어느 학교의 날짜별 누리집 방문자 수를', '날짜별 누리집 방문자 수', '누리집 방문자 수', '방문자 수'], ['어느 도서관의 날짜별 이용자 수를', '날짜별 도서관 이용자 수', '도서관 이용자 수', '이용자 수'], ['어느 박물관의 날짜별 입장객 수를', '날짜별 박물관 입장객 수', '박물관 입장객 수', '입장객 수']]), d0 = R(1, 20);
      [q, title, name, rl] = tp; hx = '날짜'; xs = range(d0, d0 + 3).map(d => `${d}일`); u = '명'; vals = sample(range(101, 299).filter(v => dg(v)[1] !== dg(v)[2]), 4); bad = v => { const [a, b, c] = dg(v); return a * 100 + c * 10 + b; }; }
    else if (kind === 'days') { const k = pick(['비가 온', '흐린', '안개가 낀', '맑은']); q = `어느 지역의 월별 ${k} 날의 수를`; title = `월별 ${k} 날수`; name = `${k} 날수`; rl = '날수'; hx = '월'; xs = mon(R(1, 9), 4); u = '일'; vals = sample(range(5, 20), 4); bad = v => v > 10 ? v - 10 : v + 10; }
    else { const g = R(1, 6), y0 = R(2018, 2021), p = pick(['아파트', '마을', '학교']); q = `어느 ${p}의 연도별 ${g}학년 학생 수를`; title = `연도별 ${g}학년 학생 수`; name = `${g}학년 학생 수`; rl = '학생 수'; hx = '연도'; xs = range(y0, y0 + 3).map(y => `${y}년`); u = '명';
      vals = sample(range(412, 898).filter(v => { const d = dg(v); return new Set(d).size === 3 && !d.includes(0); }), 4); bad = v => { const [a, b, c] = dg(v); return pick([a * 100 + c * 10 + b, b * 100 + a * 10 + c, b * 100 + c * 10 + a, c * 100 + a * 10 + b]); }; }
    const k = R(0, 3), M = ['㉠', '㉡', '㉢', '㉣'], shown = vals.map((v, i) => i === k ? bad(v) : v), opt = i => `${M[i]} ${xs[i]} ${shown[i]}${u}`;
    return mk(`${q} 조사하여 나타낸 자료예요.\n[자료] ${xs.map((x, i) => `${x}: ${vals[i]}${u}`).join(' · ')}\n꺾은선그래프로 나타내려고 먼저 표로 정리했어요.\n${TB(title, hx, xs, `${rl}|(${u})`, shown.map((v, i) => `${M[i]} ${v}`))}\n조사한 자료를 보고 표로 잘못 나타낸 것은 어느 것일까요?`, opt(k), range(0, 3).filter(i => i !== k).map(opt),
      `${xs[k]}의 ${J(name, '은', '는')} ${vals[k]}${u}인데 ${shown[k]}${u}${uro(u)} 잘못 나타냈어요.`); };
  // 22·23 (그림) 판매량의 변화를 보고 다음 달 예상하기
  const sellF = (head, title, xs, xu, it, u, ys, s, base, next, up) => { const f = (a, b) => `㉠ ${a ? '늘어나고' : '줄어들고'}, ㉡ ${b ? '늘어날' : '줄어들'}`, [ans, ws] = pairs(f, up, up);
    return mk(`${head} 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title, xs, xu, xn: '월', yn: '판매량', u, s, base, ser: [ys] })}\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「${it} 판매량이 점점 ㉠ 있으므로, ${next}의 ${it} 판매량은 더 ㉡ 것 같아요.」`, ans, ws,
      `꺾은선이 오른쪽 ${up ? '위로 올라가고' : '아래로 내려가고'} 있어요. ${it} 판매량이 점점 ${up ? '늘어나고' : '줄어들고'} 있으므로 ${next}의 ${it} 판매량은 더 ${up ? '늘어날' : '줄어들'} 것 같아요.`); };
  // 24·25 (그림) 두 꺾은선그래프의 변화 비교
  const twoF = wave => () => { const ua = coin(), ub2 = coin(), m0 = R(1, 4), f = (a, b) => `㉠ ${a ? '늘어나고' : '줄어들고'}, ㉡ ${b ? '늘어나고' : '줄어들고'}`, [ans, ws] = pairs(f, ua, ub2); let g, n, u, y, xs, s, ser, w;
    if (wave) { const it = pick(['세탁기', '냉장고', '청소기', '선풍기']); g = it; n = '판매량'; y = '판매량'; u = '대'; xs = mon(m0, 4, 2); s = 10; w = 200; ser = up => walk(4, 200 + (up ? R(0, 3) : R(13, 16)) * 10, 1, 4, 10, up); }
    else { g = pick(['마을', '동네']); n = pick(['유치원생 수', '초등학생 수', '어린이 수']); y = n; u = '명'; xs = mon(m0 + 2, 4); s = 20; ser = up => walk(4, (up ? R(3, 6) : R(12, 15)) * 20, 1, 3, 20, up); }
    const A = ser(ua), B = ser(ub2), N = nOf([...A, ...B], s, w || 0), dir = up => up ? '오른쪽 위로 올라가고 있으므로 늘어나고' : '오른쪽 아래로 내려가고 있으므로 줄어들고', G = (nm, v) => ({ title: `${nm} ${g}의 월별 ${n}`, xs, xn: '월', yn: y, u, s, base: w, n: N, ser: [v] });
    return mk(`가와 나 ${g}의 월별 ${J(n, '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n${DUO(G('가', A), G('나', B))}\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「시간이 지날수록 가 ${g}의 ${J(n, '은', '는')} ㉠, 나 ${g}의 ${J(n, '은', '는')} ㉡ 있어요.」`, ans, ws,
      `가 ${g}의 그래프는 선분이 ${dir(ua)} 있고, 나 ${g}의 그래프는 선분이 ${dir(ub2)} 있어요.`); };
  // 28~30 (그림) 두 자료를 한 그래프에 색이 다른 꺾은선 두 개로. 칸 수 c → 값 gb + c × gs
  const dualF = cfg => () => { const c = cfg(), n = c.xs.length, [a, b] = sample(STU, 2), val = v => (c.gb || 0) + v * c.gs; let A, B, k;
    if (c.mono) { do { A = sample(range(c.lo, c.hi), n).sort((x, y) => x - y); B = sample(range(c.lo, c.hi), n).sort((x, y) => x - y); } while (A.filter((v, i) => v === B[i]).length !== 1 || A[0] === B[0]); k = A.findIndex((v, i) => v === B[i]); }
    else { k = R(1, n - 1); A = c.xs.map(() => R(c.lo, c.hi)); B = A.map((v, i) => i === k ? v : pick(range(c.lo, c.hi).filter(x => x !== v))); }
    const opt = (i, cl) => `${c.xs[i]}${c.suf}, ${c.fmt(cl)}${c.u}`, js = shuffle(range(0, n - 1).filter(i => i !== k)), X = pick([...A, ...B].filter(v => v !== A[k]));
    return mk(`${ni(a)}와 ${ni(b)}의 ${c.x}별 ${J(c.n, '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title: c.title, xs: c.xs, xu: c.xu, xn: c.x, yn: c.yn, u: c.u, s: c.gs, base: c.gb, fmt: c.gf, ser: [A.map(val), B.map(val)], names: [a, b] })}\n${ni(a)}와 ${ni(b)}의 ${J(c.n, '이', '가')} 같은 때는 ${c.when}이고, 그때의 ${J(c.n, '은', '는')} 몇 ${c.u}일까요?`,
      opt(k, A[k]), shuffle([opt(js[0], A[k]), opt(js[1], A[k]), opt(k, X), opt(js[0], X)]), `${J(c.n, '이', '가')} 같은 때는 두 꺾은선의 점이 만나는 ${c.xs[k]}${c.suf}이에요. 세로 눈금 한 칸은 ${c.s}${c.u}를 나타내므로 ${c.xs[k]}${c.suf}의 ${J(c.n, '은', '는')} 두 사람 모두 ${c.fmt(A[k])}${c.u}${uy(c.u)}.`); };

  Object.assign(T, {
    1: () => { const w = ni(pick(STU)), tp = pick([
        { q: '양초에 불을 붙인 후 2분마다 양초의 길이를', title: '시간별 양초의 길이', xn: '시간', xu: '분', xs: [2, 4, 6, 8, 10], y: '길이', u: 'mm', s: 2, ys: walk(5, R(15, 20) * 2, 1, 3, 2, false) },
        { q: '물을 끓이기 시작한 후 1분마다 물의 온도를', title: '시간별 물의 온도', xn: '시간', xu: '분', xs: [1, 2, 3, 4, 5], y: '온도', u: '℃', s: 2, ys: walk(5, R(10, 15) * 2, 1, 3, 2, true) },
        { q: `${w}가 기르는 봉숭아의 키를 매월 1일에`, title: '월별 봉숭아의 키', xn: '월', xs: mon(R(3, 6), 5), y: '키', u: 'cm', s: 1, ys: walk(5, R(2, 6), 1, 4, 1, true) },
        { q: '어느 날 운동장의 기온을 2시간마다', title: '시각별 운동장의 기온', xn: '시각', xs: TIMES, y: '기온', u: '℃', s: 1, ys: range(1, 5).map(() => R(10, 24)) }]);
      return mk(`${tp.q} 조사하여 나타낸 그래프예요.\n${LN({ title: tp.title, xs: tp.xs, xu: tp.xu, xn: tp.xn, yn: tp.y, u: tp.u, s: tp.s, ser: [tp.ys] })}\n이 그래프와 같이 연속적으로 변화하는 양을 점으로 표시하고, 그 점들을 선분으로 이어 그린 그래프를 무엇이라고 할까요?`, '꺾은선그래프', ['그림그래프', '막대그래프', '표'], '연속적으로 변화하는 양을 점으로 표시하고, 그 점들을 선분으로 이어 그린 그래프를 꺾은선그래프라고 해요.'); },
    2: () => { const t = topF(['weight', 'plant', 'days', 'temp']), f = (a, b) => `(가) ${a}, (나) ${b}`;
      return mk(`${introF(t)}\n(가)와 (나)에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「가로는 (가)를, 세로는 (나)를 나타내요.」`, f(t.x, t.y), [f(t.y, t.x), ...shuffle([f(t.x, t.ay[0]), f(t.ax, t.y), f(t.ay[0], t.x)])], `꺾은선그래프의 가로는 ${t.x}, 세로는 ${J(t.y, '을', '를')} 나타내요.`); },
    3: () => { const t = topF(['sale', 'school', 'days', 'temp']), f = (a, b) => `가로: ${a}, 세로: ${b}`;
      return mk(`${introF(t)}\n그래프에서 가로와 세로는 각각 무엇을 나타낼까요?`, f(t.x, t.y), shuffle([f(t.ax, t.y), f(t.y, t.x), f(t.ax, t.ay[0]), f(t.x, t.ay[0])]), `가로는 ${t.x}, 세로는 ${J(t.y, '을', '를')} 나타내요.`); },
    4: () => { const t = topF(['school', 'sale', 'plant', 'weight']), f = v => `${v}의 변화`;
      return mk(`${introF(t)}\n꺾은선은 무엇을 나타낼까요?`, f(t.y), shuffle([t.x, ...t.ay].map(f)), `꺾은선은 ${t.y}의 변화를 나타내요.`); },
    5: () => { const t = topF(['days', 'school', 'temp', 'sale']);
      return mk(`${introF(t)}\n꺾은선이 나타내는 것은 어느 것일까요?`, `${t.x}별 ${t.y}의 변화`, shuffle([`${t.y}의 ${t.x}의 변화`, `${t.x}의 변화`, `${t.x}별 ${t.ay[0]}의 변화`, `${t.y}의 합계`]), `꺾은선은 ${t.x}별 ${t.y}의 변화를 나타내요.`); },
    6: () => { const tp = pick([{ q: '어느 날 시각별 수영장의 수온을', title: '시각별 수온', xl: '시각', xs: TIMES, y: '수온', u: '℃' }, { q: '어느 날 시각별 교실의 온도를', title: '시각별 교실의 온도', xl: '시각', xs: TIMES, y: '온도', u: '℃' },
        { q: `${ni(pick(STU))}가 기르는 고무나무의 키를 매월 1일에`, title: '월별 고무나무의 키', xl: '월', xs: mon(R(1, 8), 5), y: '키', u: 'cm', up: true }]), u = tp.u, B = pick([15, 20, 25, 30]); let ys; do { ys = range(1, 5).map(() => R(B + 1, B + 4)); } while (new Set(ys).size < 3); if (tp.up) ys.sort((a, b) => a - b);
      const f = v => `0${u}와 ${v}${u} 사이`;
      return mk(`${tp.q} 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title: tp.title, xs: tp.xs, xn: tp.xl, yn: tp.y, u, s: 1, n: B + 5, ser: [ys] })}\n필요 없는 부분을 물결선으로 줄여서 다시 그리려고 해요. 물결선을 몇 ${u}와 몇 ${u} 사이에 넣는 것이 가장 좋을까요?`, f(B), shuffle(range(1, B / 5 + 1).map(i => i * 5).filter(v => v !== B).map(f)),
        `${J(tp.y, '이', '가')} 모두 ${B}${u}와 ${B + 5}${u} 사이에 있으므로, 필요 없는 부분인 0${u}와 ${B}${u} 사이에 물결선을 넣는 것이 좋아요.`); },
    7: () => { const tp = pick([['어느 지역의', '관광객 수'], ['어느 도서관의', '이용자 수'], ['어느 박물관의', '입장객 수'], ['어느 영화관의', '관객 수']]), base = pick([1000, 2000, 3000]), ys = sample(range(1, 22), 6).sort((a, b) => a - b).map(c => base + c * 20), f = v => `${v}의 변화`;
      return mk(`${tp[0]} 월별 ${J(tp[1], '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title: `월별 ${tp[1]}`, xs: mon(R(1, 7), 6), xn: '월', yn: tp[1], u: '명', s: 20, base, ser: [ys] })}\n꺾은선은 무엇을 나타낼까요?`, f(tp[1]), shuffle(['인구수', '졸업생 수', '신생아 수', '노인 수', '월'].map(f)),
        `물결선으로 필요 없는 부분을 줄여서 변화하는 모습이 잘 보여요. 꺾은선은 ${tp[1]}의 변화를 나타내요.`); },
    8: () => { const w = ni(pick(STU)), ALL = ['체온', '기온', '수온', '몸무게', '키'], tp = pick([{ q: `${w}의 요일별 체온을`, y: '체온', u: '℃', base: 365, hi: 15 }, { q: '어느 수영장의 요일별 수온을', y: '수온', u: '℃', base: pick([240, 250, 260]), hi: 15 },
        { q: `${w}의 요일별 몸무게를`, y: '몸무게', u: 'kg', base: pick([300, 320, 350, 380]), hi: 8 }, { q: `${w}네 강아지의 요일별 몸무게를`, y: '몸무게', u: 'kg', base: pick([40, 50, 60]), hi: 6 }]);
      const ys = DAYS.map(() => tp.base + R(1, tp.hi)), f = v => `${v}의 변화`;
      return mk(`${tp.q} 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title: `요일별 ${tp.y}`, xs: DAYS, xu: '요일', xn: '요일', yn: tp.y, u: tp.u, s: 1, base: tp.base, fmt: 'd', ser: [ys] })}\n꺾은선은 무엇을 나타낼까요?`, f(tp.y), shuffle(ALL.filter(v => v !== tp.y).map(f)),
        `물결선으로 필요 없는 부분을 줄여서 변화하는 모습이 잘 보여요. 꺾은선은 ${tp.y}의 변화를 나타내요.`); },
    9: () => { const tp = pick([{ q: '날짜별 식물 줄기의 길이를', title: '날짜별 줄기의 길이', xl: '날짜', xs: ['1일', '8일', '15일', '22일'], y: '길이', u: 'cm', ab: [[2, 1]], up: true }, { q: '어느 지역의 월별 강수량을', title: '월별 강수량', xl: '월', xs: mon(R(3, 8), 4), y: '강수량', u: 'mm', ab: [[2, 1], [4, 2], [10, 5]] },
        { q: '어느 가게의 월별 우산 판매량을', title: '월별 우산 판매량', xl: '월', xs: mon(R(3, 8), 4), y: '판매량', u: '개', ab: [[4, 2], [10, 5], [20, 10]] }]), u = tp.u, [a, b] = pick(tp.ab), base = 5 * a * R(1, 3);
      let js = sample(range(1, 5), 4); if (tp.up) js.sort((x, y) => x - y); const ys = js.map(j => base + a * j), f = (x, y) => `㉮ ${x}${u}, ㉯ ${y}${u}`, G = (nm, s, bs) => ({ title: `${nm} ${tp.title}`, xs: tp.xs, xn: tp.xl, yn: tp.y, u, s, base: bs, ser: [ys] });
      return mk(`${tp.q} 조사하여 두 꺾은선그래프 ㉮와 ㉯로 나타냈어요.\n${DUO(G('㉮', a), G('㉯', b, base))}\n㉮와 ㉯ 그래프의 세로 눈금 한 칸은 각각 얼마를 나타낼까요?`, f(a, b), [f(b, a), ...shuffle([f(5 * a, 5 * b), f(a, a), f(b, b), f(5 * a, b)])],
        `㉮ 그래프는 세로 눈금 5칸이 ${5 * a}${u}를 나타내므로 한 칸은 ${5 * a} ÷ 5 = ${a}(${u})를 나타내요. ㉯ 그래프는 세로 눈금 5칸이 ${5 * b}${u}를 나타내므로 한 칸은 ${5 * b} ÷ 5 = ${b}(${u})를 나타내요.`); },
    10: cmpF([CMP.hair, CMP.bean], true),
    11: cmpF([CMP.rainy, CMP.books], false),
    12: cmpF([CMP.rain, CMP.snow], true),
    14: () => { const tp = pick([{ q: '어느 지역의 강수량을', title: '월별 강수량', y: '강수량', u: 'mm', lo: 3, hi: 30 }, { q: `${ni(pick(STU))}가 기르는 강낭콩의 키를`, title: '월별 강낭콩의 키', y: '키', u: 'cm', lo: 3, hi: 30, up: true }, { q: '어느 문구점의 공책 판매량을', title: '월별 공책 판매량', y: '판매량', u: '권', lo: 5, hi: 33 }]), u = tp.u;
      const v = sample(range(tp.lo, tp.hi), 4), xs = mon(tp.up ? R(4, 6) : R(1, 9), 4); if (tp.up) v.sort((a, b) => a - b); const so = v.slice().sort((a, b) => a - b), f = (a, b) => `${a}${u}부터 ${b}${u}까지`;
      return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n${TB(tp.title, '월', xs, `${tp.y}|(${u})`, v)}\n꺾은선그래프에서 꼭 필요한 부분은 몇 ${u}부터 몇 ${u}까지일까요?`, f(so[0], so[3]), [f(Math.min(v[0], v[3]), Math.max(v[0], v[3])), ...shuffle([f(so[0], so[2]), f(so[1], so[3]), f(so[1], so[2]), f(so[2], so[3])])],
        `가장 작은 값부터 가장 큰 값까지 나타낼 수 있어야 하므로 꼭 필요한 부분은 ${f(so[0], so[3])}예요.`); },
    15: () => { const tp = pick([{ q: `${pick(['초록', '푸른', '하늘', '햇살'])} 마을의 연도별 강수량을`, title: '연도별 강수량', y: '강수량', u: 'mm' }, { q: '어느 지역의 연도별 적설량을', title: '연도별 적설량', y: '적설량', u: 'mm' }, { q: '어느 학교 은행나무의 연도별 둘레를', title: '연도별 은행나무의 둘레', y: '둘레', u: 'cm', up: true }]), u = tp.u;
      const b0 = pick([20, 25, 30, 40, 50]), v = sample(range(b0, b0 + 11), 5), xs = years(5); if (tp.up) v.sort((a, b) => a - b); const mn = Math.min(...v), B = Math.floor(mn / 5) * 5, top5 = Math.ceil(Math.max(...v) / 5) * 5, f = (a, b) => `${a}${u}와 ${b}${u} 사이`;
      return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n${TB(tp.title, '연도', xs, `${tp.y}|(${u})`, v)}\n꺾은선그래프의 물결선으로 나타낼 부분으로 알맞은 것은 어느 것일까요?`, f(0, B), [f(0, B + 5), f(0, B + 10), f(B, B + 10), f(0, top5), f(B, B + 5)],
        `가장 작은 값이 ${mn}${u}${uy(u)}. 필요 없는 부분인 ${f(0, B)}에 물결선을 넣는 것이 좋아요.`); },
    16: () => { const w = ni(pick(STU)), tp = pick([{ q: `${w}의 몸무게를 매월 1일에 기록한`, title: `${w}의 월별 몸무게`, x: '월', xs: mon(R(1, 9), 4), y: '몸무게', u: 'kg', base: pick([300, 330, 360]) }, { q: `${w}의 키를 매월 1일에 기록한`, title: `${w}의 월별 키`, x: '월', xs: mon(R(1, 9), 4), y: '키', u: 'cm', base: pick([1320, 1360, 1400]) },
        { q: `${w}의 체온을 요일마다 기록한`, title: `${w}의 요일별 체온`, x: '요일', xs: DAYS.slice(0, 4).map(d => `${d}요일`), y: '체온', u: '℃', base: 362 }]), v = sample(range(1, 9), 4).map(c => tp.base + c);
      return mk(`${tp.q} 표를 보고 꺾은선그래프로 나타내려고 해요.\n${TB(tp.title, tp.x, tp.xs, `${tp.y}|(${tp.u})`, v.map(d1))}\n가로에 ${J(tp.x, '을', '를')} 나타낸다면 세로에 나타내어야 할 것은 어느 것일까요?`, tp.y, shuffle([`${tp.x}의 변화`, tp.x, '날짜', '이름', '합계']), `꺾은선그래프의 가로에 ${J(tp.x, '을', '를')} 나타낸다면 세로에는 ${J(tp.y, '을', '를')} 나타내어야 해요.`); },
    17: () => { const w = ni(pick(STU)), xs = mon(R(1, 9), 4);
      if (Math.random() < 0.7) { const tp = pick([{ q: `${w}의 몸무게를 월별로`, title: `월별 ${w}의 몸무게`, y: '몸무게', u: 'kg', base: pick([300, 320, 350]) }, { q: `${w}의 키를 월별로`, title: `월별 ${w}의 키`, y: '키', u: 'cm', base: pick([1300, 1350, 1400]) }, { q: '어느 수영장의 수온을 월별로', title: '월별 수영장의 수온', y: '수온', u: '℃', base: pick([240, 250]) }]), u = tp.u;
        let v; do { v = sample(range(1, 14), 4).map(c => tp.base + c); } while (v.filter(x => x % 10).length < 2);
        return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n${TB(tp.title, '월', xs, `${tp.y}|(${u})`, v.map(d1))}\n꺾은선그래프의 세로 눈금 한 칸의 크기로 알맞은 것은 어느 것일까요?`, `0.1${u}`, shuffle([1, 2, 5, 10]).map(x => `${x}${u}`),
          `${J(tp.y, '이', '가')} 0.1${u} 단위까지 적혀 있어요. 변화하는 양을 모두 나타낼 수 있어야 하므로 세로 눈금 한 칸의 크기는 0.1${u}${uro(u)} 정해야 해요.`); }
      const tp = pick([{ q: `${w}가 기르는 해바라기의 키를 월별로`, title: '월별 해바라기의 키', y: '키', u: 'cm', up: true }, { q: '어느 지역의 강수량을 월별로', title: '월별 강수량', y: '강수량', u: 'mm' }, { q: '어느 가게의 우산 판매량을 월별로', title: '월별 우산 판매량', y: '판매량', u: '개' }]), u = tp.u;
      let v; do { v = sample(range(11, 35), 4); } while (!v.some(x => x % 2 && x % 5)); if (tp.up) v.sort((a, b) => a - b);
      return mk(`${tp.q} 조사하여 나타낸 표를 보고 꺾은선그래프로 나타내려고 해요.\n${TB(tp.title, '월', xs, `${tp.y}|(${u})`, v)}\n꺾은선그래프의 세로 눈금 한 칸의 크기로 알맞은 것은 어느 것일까요?`, `1${u}`, shuffle([2, 5, 10, 20]).map(x => `${x}${u}`),
        `표의 값이 1${u} 단위로 적혀 있어요. 변화하는 양을 모두 나타낼 수 있어야 하므로 세로 눈금 한 칸의 크기는 1${u}로 정해야 해요.`); },
    18: tblF('visit'), 19: tblF('days'), 20: tblF('year'),
    21: () => { const rise = coin(), early = coin(), what = rise ? '해 뜨는 시각' : '해 지는 시각', d0 = pick([1, 5, 10]), ds = range(0, 3).map(i => d0 + 5 * i), next = d0 + 20;
      const ts = walk(4, 6 * 60 + R(20, 45), 2, 6, 1, !early), f = (a, b) => `㉠ ${a ? '빨라지고' : '늦어지고'}, ㉡ ${b ? '빨라질' : '늦어질'}`, [ans, ws] = pairs(f, early, early);
      return mk(`어느 지역의 날짜별 ${what}을 조사하여 나타낸 꺾은선그래프예요.\n${LN({ title: `날짜별 ${what}`, xs: ds.map(d => `${d}일`), xn: '날짜', yn: '시각', u: rise ? '오전' : '오후', s: 1, base: Math.floor((Math.min(...ts) - 1) / 5) * 5, fmt: 't', ser: [ts] })}\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?\n「${what}이 점점 ㉠ 있으므로, ${next}일에 ${what}은 ${ds[3]}일보다 더 ㉡ 것 같아요.」`, ans, ws,
        `꺾은선이 오른쪽 ${early ? '아래로 내려가고' : '위로 올라가고'} 있어요. 날짜가 지날수록 ${what}이 점점 ${early ? '빨라지고' : '늦어지고'} 있으므로 ${next}일에 ${what}은 더 ${early ? '빨라질' : '늦어질'} 것 같아요.`); },
    22: () => { const it = pick(['노트북', '태블릿', '냉장고', '텔레비전']), y0 = R(2021, 2024), up = Math.random() < 0.7, base = pick([1000, 2000]), ys = walk(5, base + (up ? R(0, 2) : R(16, 20)) * 100, 1, 4, 100, up);
      return sellF(`어느 회사의 ${y0}년 11월부터 ${y0 + 1}년 3월까지 월별 ${it} 판매량을`, `월별 ${it} 판매량`, [`11|${y0}년`, '12', `1|${y0 + 1}년`, '2', '3'], '월', it, '대', ys, 100, base, `${y0 + 1}년 4월`, up); },
    23: () => { const tp = pick([{ it: '아이스크림', m0: 4, up: true, u: '개' }, { it: '붕어빵', m0: 9, up: true, u: '개' }, { it: '우산', m0: 3, up: true, u: '개' }, { it: '선풍기', m0: 8, up: false, u: '대' }, { it: '핫팩', m0: 1, up: false, u: '개' }, { it: '목도리', m0: 1, up: false, u: '개' }]), base = pick([100, 200, 300]);
      const ys = walk(4, base + (tp.up ? R(0, 3) : R(16, 20)) * 10, 1, 5, 10, tp.up);
      return sellF(`어느 가게의 월별 ${tp.it} 판매량을`, `월별 ${tp.it} 판매량`, mon(tp.m0, 4), '', tp.it, tp.u, ys, 10, base, `${tp.m0 + 4}월`, tp.up); },
    24: twoF(false), 25: twoF(true),
    26: () => { const tp = pick([{ b: '수영장 방문객 수', yn: '방문객 수', u: '명', pos: true }, { b: '아이스크림 판매량', yn: '판매량', u: '개', pos: true }, { b: '선풍기 판매량', yn: '판매량', u: '대', pos: true }, { b: '난로 판매량', yn: '판매량', u: '대', pos: false }, { b: '핫팩 판매량', yn: '판매량', u: '개', pos: false }, { b: '목도리 판매량', yn: '판매량', u: '개', pos: false }]);
      const xs = mon(R(3, 5), 4), t = walk(4, R(14, 20), 2, 5, 1, true), wb = Math.floor((t[0] - 1) / 5) * 5, v = walk(4, (tp.pos ? R(2, 5) : R(13, 16)) * 20, 1, 4, 20, tp.pos), W = ['늘어나요', '줄어들어요'];
      return mk(`어느 지역의 월별 최고 기온과 월별 ${J(tp.b, '을', '를')} 조사하여 나타낸 꺾은선그래프예요.\n${DUO({ title: '월별 최고 기온', xs, xn: '월', yn: '기온', u: '℃', s: 1, base: wb, ser: [t] }, { title: `월별 ${tp.b}`, xs, xn: '월', yn: tp.yn, u: tp.u, s: 20, ser: [v] })}\n□ 안에 알맞은 말은 어느 것일까요?\n「최고 기온이 높아지면 ${J(tp.b, '은', '는')} □.」`, W[tp.pos ? 0 : 1], [W[tp.pos ? 1 : 0], '변하지 않아요', '늘어나다가 줄어들어요', '줄어들다가 늘어나요'],
        `달이 지날수록 최고 기온은 높아지고 ${J(tp.b, '은', '는')} ${tp.pos ? '늘어나고' : '줄어들고'} 있어요. 그래서 최고 기온이 높아지면 ${J(tp.b, '은', '는')} ${W[tp.pos ? 0 : 1]}.`); },
    27: () => { const [g, y, yn, u] = pick([['지역', '출생아 수', '출생아 수', '명'], ['마을', '초등학생 수', '초등학생 수', '명'], ['농장', '사과 생산량', '생산량', '상자'], ['도시', '서점 수', '서점 수', '곳']]), down = Math.random() < 0.7, bi = R(0, 1), y0 = R(2018, 2021), xs = range(y0, y0 + 3).map(v => `${v}년`);
      const big = down ? walk(4, R(24, 30) * 10, 3, 6, 10, false) : walk(4, R(6, 10) * 10, 3, 6, 10, true), small = down ? walk(4, R(15, 25) * 10, 1, 2, 10, false) : walk(4, R(8, 15) * 10, 1, 2, 10, true);
      const L = ['㉮', '㉯'], ser = bi === 0 ? [big, small] : [small, big], Bn = L[bi], Sn = L[1 - bi], vb = down ? '줄어들었어요' : '늘어났어요', dif = a => `${Math.max(a[0], a[3])} − ${Math.min(a[0], a[3])} = ${Math.abs(a[0] - a[3])}(${u})`;
      const st = (p, q) => `${p} ${g}의 ${J(y, '이', '가')} ${q} ${g}의 ${y}보다 더 많이 ${vb}`, N = nOf([...big, ...small], 10, 0, 10), G = k => ({ title: `${L[k]} ${g}의 연도별 ${y}`, xs, xn: '연도', yn, u, s: 10, lab: 10, n: N, ser: [ser[k]] });
      return mk(`㉮ ${g}${J(g, '과', '와').slice(g.length)} ㉯ ${g}의 ${J(y, '을', '를')} 매년 조사하여 나타낸 꺾은선그래프예요.\n${DUO(G(0), G(1))}\n두 ${g}의 ${y}에 대하여 바르게 설명한 것은 어느 것일까요?`, st(Bn, Sn),
        [st(Sn, Bn), `두 ${g}의 ${J(y, '은', '는')} 같은 양만큼 ${vb}`, `${y0 + 4}년에 두 ${g}의 ${J(y, '은', '는')} ${down ? '늘어날' : '줄어들'} 것 같아요`, `두 ${g}의 ${J(y, '은', '는')} 변하지 않았어요`],
        `${xs[0]}부터 ${xs[3]}까지 ${Bn} ${J(g, '은', '는')} ${dif(big)}, ${Sn} ${J(g, '은', '는')} ${dif(small)}만큼 ${vb}. 꺾은선이 더 많이 기울어진 ${Bn} ${g}의 ${J(y, '이', '가')} 더 많이 ${vb}.`); },
    28: dualF(() => { const n = pick(['줄넘기 횟수', '훌라후프 횟수', '제기차기 횟수']); return { n, yn: '횟수', title: `요일별 ${n}`, x: '요일', xs: DAYS.slice(0, 5), xu: '요일', suf: '요일', when: '무슨 요일', u: '회', s: 4, gs: 4, gb: 60, lo: 1, hi: 13, fmt: c => `${60 + 4 * c}` }; }),
    29: dualF(() => { const n = pick(['윗몸 말아 올리기 횟수', '팔 굽혀 펴기 횟수', '공 튀기기 횟수']); return { n, yn: '횟수', title: `요일별 ${n}`, x: '요일', xs: DAYS.slice(0, 5), xu: '요일', suf: '요일', when: '무슨 요일', u: '회', s: 2, gs: 2, lo: 5, hi: 17, fmt: c => `${2 * c}` }; }),
    30: dualF(() => { const kg = coin(), base = kg ? pick([300, 320, 350, 400]) : pick([1300, 1350, 1400]), n = kg ? '몸무게' : '키'; return { n, yn: n, title: `월별 ${n}`, x: '월', xs: mon(pick([1, 2, 3]), 5, 2), suf: '', when: '몇 월', u: kg ? 'kg' : 'cm', s: '0.1', gs: 1, gb: base, gf: 'd', lo: 1, hi: 15, mono: true, fmt: c => d1(base + c) }; })
  });
  const A = '꺾은선그래프 알아보기', W = '물결선을 사용한 꺾은선그래프 알아보기', B = '막대그래프와 꺾은선그래프의 비교', D = '꺾은선그래프 그리기', E = '자료를 꺾은선그래프로 나타내기', H = '꺾은선그래프를 보고 변화 해석하기', M = '여러 개의 꺾은선그래프 비교하기/해석하기', U = '두 자료를 나타낸 꺾은선그래프';
  const META = { 1: [A, 95], 2: [A, 94], 3: [A, 89], 4: [A, 92], 5: [A, 91], 6: [W, 81], 7: [W, 94], 8: [W, 94], 9: [W, 86], 10: [B, 85],
    11: [B, 69], 12: [B, 87], 13: [B, 91], 14: [D, 77], 15: [D, 90], 16: [D, 81], 17: [D, 85], 18: [E, 94], 19: [E, 93], 20: [E, 93],
    21: [H, 71], 22: [H, 93], 23: [H, 93], 24: [M, 91], 25: [M, 90], 26: [M, 94], 27: [M, 75], 28: [U, 75], 29: [U, 85], 30: [U, 86] };
  return C.unit({ unit: '꺾은선그래프', key: '4-2-4', max: 5000, allowDecimal: true, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_2_5;
