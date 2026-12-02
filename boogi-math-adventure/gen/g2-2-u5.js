// 스쿨 go 문제 생성기 — 초2 2학기 5단원 「표와 그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 05. 표와 그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본이 그림인 조사 자료·표·그래프는 아래쪽 「그림으로 내는 유형」에서 그려서 내요 (그림은 g225_ 로 시작). 위쪽 T 의 글줄 유형은 그 밑바탕이에요.
const GEN_2_2_5 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '소라', '은영', '미란', '성은', '지우', '도경', '명진', '시우', '가은', '승현'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 우진이(네, 가) / 지아(네, 가)
  const bar = (m, n) => m.repeat(n);
  const rows = (arr, per, sep = '   ') => { const out = []; for (let i = 0; i < arr.length; i += per) out.push(arr.slice(i, i + per).join(sep)); return out.join('\n'); };
  const tbl = (cats, cnt, u, total = true) => cats.map((c, i) => `${c} ${cnt[i]}${u}`).join(' · ') + (total === false ? '' : ` · 합계 ${total === true ? sum(cnt) : total}${u}`);
  const graph = (cats, cnt, m) => cats.map((c, i) => `${c}: ${bar(m, cnt[i])}`).join('\n');
  const list = (cats, cnt, u) => cats.map((c, i) => `${c} ${cnt[i]}${u}`).join(', ');
  // 수가 틀린 그래프 후보: 한 항목만 ±1, 두 항목의 수를 바꿈
  const badCounts = (cnt, lo, hi) => { const out = [];
    cnt.forEach((v, i) => [v - 1, v + 1].forEach(w => { if (w >= lo && w <= hi) out.push(cnt.map((x, k) => k === i ? w : x)); }));
    cnt.forEach((v, i) => cnt.forEach((w, k) => { if (i < k && v !== w) out.push(cnt.map((x, j) => j === i ? w : j === k ? v : x)); }));
    return shuffle(out); };
  // 조사 자료: 항목별 수만큼 학생을 뽑아 섞어요
  const survey = (cats, cnt) => { const names = sample(STU, sum(cnt)); let k = 0; const who = []; cats.forEach((c, i) => { for (let j = 0; j < cnt[i]; j++) who.push({ n: names[k++], c }); }); return shuffle(who); };

  const FRUIT = [{ n: '바나나', e: '🍌' }, { n: '딸기', e: '🍓' }, { n: '수박', e: '🍉' }, { n: '사과', e: '🍎' }, { n: '키위', e: '🥝' }, { n: '포도', e: '🍇' }, { n: '귤', e: '🍊' }];
  const FOOD = [{ n: '피자', e: '🍕' }, { n: '자장면', e: '🍜' }, { n: '햄버거', e: '🍔' }, { n: '김밥', e: '🍙' }, { n: '치킨', e: '🍗' }, { n: '만두', e: '🥟' }];
  const WEA = [{ n: '맑음', e: '☀️', d: '맑은 날' }, { n: '흐림', e: '☁️', d: '흐린 날' }, { n: '비', e: '☔', d: '비 온 날' }];
  const WLEG = `(${WEA.map(w => `${w.e} ${w.n}`).join(', ')})`;
  const TRY = [['승부차기', '성공', '실패'], ['고리 던지기', '성공', '실패'], ['농구공 넣기', '성공', '실패'], ['투호 놀이', '성공', '실패']];
  const marks = (n, len) => shuffle([...Array(n).fill('○'), ...Array(len - n).fill('×')]).join('');

  // 표 → 가로 모양 그래프(×) 고르기. kinds: 오답 그래프의 종류 순서
  const W = 6, row = n => bar('×', n) + bar('·', W - n);
  const HT = [{ t: '좋아하는 과일', cats: ['사과', '포도', '참외', '키위', '귤', '배'] }, { t: '좋아하는 동물', cats: ['기린', '코끼리', '원숭이', '펭귄', '토끼', '사자'] }, { t: '좋아하는 색깔', cats: ['노랑', '빨강', '파랑', '초록', '보라', '분홍'] },
    { t: '좋아하는 간식', cats: ['떡볶이', '과자', '빵', '과일', '젤리', '만두'] }, { t: '좋아하는 계절', cats: ['봄', '여름', '가을', '겨울'] }];
  const hgraph = kinds => () => { const tp = pick(HT), cats = sample(tp.cats, 3), cnt = sample(range(1, 6), 3), who = pick(STU);
    const line = f => cats.map((c, i) => `${c} ${f(cnt[i], i)}`).join('\n'), i0 = R(0, 2);
    const B = { shift: line(n => n < W ? '·' + bar('×', n) + bar('·', W - n - 1) : row(n)), single: line(n => bar('·', n - 1) + '×' + bar('·', W - n)),
      pm: line((n, i) => row(i === i0 ? (n < W ? n + 1 : n - 1) : n)), rot: line((n, i) => row(cnt[(i + 1) % 3])), swap: line((n, i) => row(cnt[i === 0 ? 1 : i === 1 ? 0 : 2])), rot2: line((n, i) => row(cnt[(i + 2) % 3])) };
    return mk(`${ni(who)}네 반 학생들이 ${tp.t}${C.hasBat(tp.t) ? '을' : '를'} 조사하여 나타낸 표예요.\n${tp.t}별 학생 수: ${tbl(cats, cnt, '명')}\n표를 보고 ×를 이용하여 그래프로 바르게 나타낸 것은 어느 것일까요? (· 은 빈칸이에요.)`,
      line(row), [...kinds, 'pm', 'swap', 'rot', 'rot2', 'shift', 'single'].map(k => B[k]), `${tp.t}별 학생 수만큼 ×를 왼쪽에서부터 오른쪽으로 한 칸에 하나씩 빈칸 없이 그려요. ${list(cats, cnt, '명')}이에요.`); };

  // 표에서 한 항목의 수 읽기
  const lookup = TP => () => { const tp = pick(TP), cats = sample(tp.cats, 4), cnt = sample(range(2, 10), 4), i = R(0, 3), who = pick(STU);
    return mk(`${ni(who)}네 반 학생들이 ${tp.t}${C.hasBat(tp.t) ? '을' : '를'} 조사하여 표로 정리한 것이에요.\n${tp.t}: ${tbl(cats, cnt, '명')}\n${tp.ask(cats[i])}은 몇 명일까요?`,
      `${cnt[i]}명`, shuffle([...cnt.filter((_, k) => k !== i), sum(cnt)]).map(v => `${v}명`), `표에서 ${tp.ask(cats[i])} 수는 모두 ${cnt[i]}명이에요.`); };
  const LK1 = [{ t: '가장 하고 싶은 운동', cats: ['축구', '피구', '야구', '농구', '줄넘기', '수영'], ask: c => `${J(c, '을', '를')} 하고 싶어 하는 학생` }, { t: '가장 배우고 싶은 악기', cats: ['피아노', '바이올린', '기타', '드럼', '리코더', '우쿨렐레'], ask: c => `${J(c, '을', '를')} 배우고 싶어 하는 학생` }];
  const LK2 = [{ t: '가장 가고 싶은 나라', cats: ['미국', '일본', '영국', '호주', '캐나다', '프랑스'], ask: c => `${c}에 가장 가고 싶어 하는 학생` }, { t: '가장 가고 싶은 체험 학습 장소', cats: ['동물원', '박물관', '놀이공원', '과학관', '수목원', '미술관'], ask: c => `${c}에 가장 가고 싶어 하는 학생` }];

  // 자료, 표, 그래프의 편리한 점: wantWrong이면 잘못 설명한 어린이, 아니면 바르게 설명한 어린이
  const CV = [{ t: '점심시간에 하고 싶은 활동', L: '활동', cats: ['책 읽기', '음악 듣기', '축구', '술래잡기', '줄넘기', '그림 그리기'] }, { t: '좋아하는 색깔', L: '색깔', cats: ['분홍', '노랑', '보라', '하늘', '초록', '빨강'] },
    { t: '가 보고 싶은 나라', L: '나라', cats: ['미국', '일본', '캐나다', '호주', '영국', '프랑스'] }, { t: '좋아하는 계절', L: '계절', cats: ['봄', '여름', '가을', '겨울'] }, { t: '기르고 싶은 동물', L: '동물', cats: ['강아지', '고양이', '햄스터', '토끼', '거북', '앵무새'] }];
  const conv = (wantWrong, tIdx, figs) => () => { const tp = pick(CV), cats = sample(tp.cats, 4), cnt = sample(range(1, 6), 4), kids = sample(STU, 5), who = kids[4], L = tp.L, Lr = J(L, '을', '를');
    const TS = [[`표를 보니까 ${L}별 학생 수를 바로 알 수 있어.`, `${L}별 학생 수는 표의 수를 보면 바로 알 수 있어요.`], [`표를 보니까 조사한 전체 학생 수를 한눈에 알 수 있어.`, '조사한 전체 학생 수는 표의 합계를 보면 한눈에 알 수 있어요.'],
      [`그래프를 보니까 가장 많은 학생이 고른 ${Lr} 한눈에 알 수 있어.`, `그래프에서는 ○가 가장 높이 올라간 ${Lr} 찾으면 가장 많은 학생이 고른 ${Lr} 한눈에 알 수 있어요.`], [`그래프를 보니까 가장 적은 학생이 고른 ${Lr} 한눈에 알 수 있어.`, `그래프에서는 ○가 가장 적은 ${Lr} 찾으면 가장 적은 학생이 고른 ${Lr} 한눈에 알 수 있어요.`]];
    const FS = [[`그래프를 보니까 조사한 전체 학생 수도 한눈에 알 수 있어.`, '조사한 전체 학생 수를 한눈에 알 수 있는 것은 그래프가 아니라 표예요.'], [`표를 보니까 누가 어떤 ${Lr} 골랐는지 알 수 있어.`, `표로는 누가 어떤 ${Lr} 골랐는지 알 수 없어요.`], [`그래프를 보니까 누가 어떤 ${Lr} 골랐는지 알 수 있어.`, `그래프로는 누가 어떤 ${Lr} 골랐는지 알 수 없어요.`]];
    let say, ans, e;
    if (wantWrong) { const f = Math.random() < 0.6 ? FS[0] : pick(FS.slice(1)), ts = sample(TS, 3); say = shuffle([[f[0], true], ...ts.map(t => [t[0], false])]); ans = kids[say.findIndex(s => s[1])]; e = `${f[1]} 그래서 잘못 설명한 어린이는 ${Y(ans)}.`; }
    else { const t = TS[pick(tIdx)]; say = shuffle([[t[0], true], ...FS.map(f => [f[0], false])]); ans = kids[say.findIndex(s => s[1])]; e = `${t[1]} 그래프로는 전체 학생 수를 한눈에 알기 어렵고, 누가 무엇을 골랐는지는 표와 그래프로 알 수 없어요. 그래서 바르게 설명한 어린이는 ${Y(ans)}.`; }
    return mk(`${ni(who)}네 모둠 학생들이 ${tp.t}${C.hasBat(tp.t) ? '을' : '를'} 조사하여 나타낸 표와 그래프예요.\n${figs ? `${tb(`${tp.t}별 학생 수`, L, [...cats, '합계'], [SN, [...cnt, sum(cnt)]])}\n${fg('g225_vg', '', SC, L, cats.join('_'), cnt.join('_'), '○', 5)}` : `[표] ${tbl(cats, cnt, '명')}\n[그래프]\n${graph(cats, cnt, '○')}`}\n${say.map((s, i) => `${kids[i]}: "${s[0]}"`).join('\n')}\n표와 그래프를 보고 ${wantWrong ? '잘못' : '바르게'} 설명한 어린이는 누구일까요?`, ans, kids.slice(0, 4).filter(k => k !== ans), e); };

  const DRINK = ['콜라', '우유', '주스', '사이다', '코코아', '식혜', '요구르트'];
  const axis = (TP, id) => () => { const tp = pick(TP), cats = sample(tp.cats, 4), who = pick(STU), [x1, x2] = sample(tp.x || ['크기', '색깔', '무게', '가격'], 2), ok = `가로: ${tp.k}의 종류, 세로: ${tp.v}`;
    return mk(`${tp.q(ni(who))}\n${tp.t}: ${cats.map(c => `${c} □${tp.u}`).join(' · ')} · 합계 □${tp.u}\n${tp.t}${C.hasBat(tp.t) ? '을' : '를'} ○를 이용하여 아래에서 위로 쌓아 올리는 그래프로 나타내려고 해요. 그래프의 가로와 세로에는 각각 무엇을 나타내면 좋을까요?`,
      ok, [`가로: ${tp.k}의 ${x1}, 세로: ${tp.v}`, `가로: ${tp.k}의 종류, 세로: ${tp.k}의 ${x1}`, `가로: ${tp.k}의 ${x1}, 세로: ${tp.k}의 ${x2}`], `가로에는 ${tp.k}의 종류, 세로에는 ${J(tp.v, '을', '를')} 나타내요.`); };
  const AX1 = [{ k: '과일', v: '과일의 개수', u: '개', t: '종류별 과일 수', cats: ['수박', '오렌지', '참외', '토마토', '사과', '배'], q: w => `${w}네 냉장고 안의 과일을 종류별로 조사하여 표로 나타냈어요.` },
    { k: '채소', v: '채소의 개수', u: '개', t: '종류별 채소 수', cats: ['오이', '당근', '가지', '감자', '양파', '호박'], q: w => `${w}네 텃밭에서 딴 채소를 종류별로 조사하여 표로 나타냈어요.` },
    { k: '공', v: '공의 개수', u: '개', t: '종류별 공 수', cats: ['축구공', '농구공', '배구공', '야구공', '탁구공', '피구공'], q: w => `${w}네 학교 체육 창고의 공을 종류별로 조사하여 표로 나타냈어요.` }];
  const AX2 = [{ k: '악기', v: '학생 수', u: '명', t: '배우고 싶은 악기별 학생 수', cats: ['피아노', '바이올린', '기타', '드럼', '리코더', '첼로'], q: w => `${w}네 반 학생들이 배우고 싶은 악기를 조사하여 표로 나타냈어요.` },
    { k: '동물', v: '학생 수', u: '명', t: '기르고 싶은 동물별 학생 수', cats: ['강아지', '고양이', '햄스터', '토끼', '거북', '앵무새'], x: ['크기', '색깔', '무게', '나이'], q: w => `${w}네 반 학생들이 기르고 싶은 동물을 조사하여 표로 나타냈어요.` },
    { k: '꽃', v: '학생 수', u: '명', t: '좋아하는 꽃별 학생 수', cats: ['장미', '튤립', '국화', '백합', '무궁화', '해바라기'], x: ['크기', '색깔', '가격', '향기'], q: w => `${w}네 반 학생들이 좋아하는 꽃을 조사하여 표로 나타냈어요.` }];

  const T = {
    1: () => { const fs = sample(FRUIT, 5), who = sample(STU, 12).map(n => ({ n, f: pick(fs) })), t = pick(who), lab = f => `${f.e} ${f.n}`;
      return mk(`${ni(who[0].n)}네 반 학생들이 좋아하는 과일을 조사한 것이에요.\n${rows(who.map(w => `${w.n} ${w.f.e}`), 4)}\n${ni(t.n)}가 좋아하는 과일은 어느 것일까요?`, lab(t.f), shuffle(fs.filter(f => f !== t.f)).map(lab), `자료를 보면 ${ni(t.n)}가 좋아하는 과일은 ${Y(t.f.n)}.`); },
    2: () => { const fs = sample(FOOD, 4); let cnt; do { cnt = sample(range(1, 6), 4); } while (sum(cnt) < 11 || sum(cnt) > 16);
      const who = survey(fs, cnt), mi = cnt.indexOf(Math.min(...cnt)), lab = f => `${f.e} ${f.n}`;
      return mk(`${ni(who[0].n)}네 반 학생들이 좋아하는 음식을 조사했어요.\n${rows(who.map(w => `${w.n} ${w.c.e}`), 4)}\n가장 적은 학생들이 좋아하는 음식은 무엇일까요?`, lab(fs[mi]), fs.filter((_, i) => i !== mi).map(lab), `${list(fs.map(f => f.n), cnt, '명')}이에요. 가장 적은 학생이 좋아하는 음식은 ${fs[mi].n}${C.hasBat(fs[mi].n) ? '으로' : '로'} ${cnt[mi]}명이 좋아해요.`); },
    3: () => { const fs = sample(FRUIT, 4), cnt = shuffle([R(3, 5), R(2, 3), R(2, 3), R(2, 3)]), ti = cnt.findIndex(v => v >= 3), tf = fs[ti], who = survey(fs, cnt);
      const yes = sample(who.filter(w => w.c === tf), 3), no = pick(who.filter(w => w.c !== tf));
      return mk(`학생들이 좋아하는 과일을 조사한 자료예요.\n${rows(who.map(w => `${w.n} ${w.c.e}`), 4)}\n${tf.n}(${tf.e})${C.hasBat(tf.n) ? '을' : '를'} 좋아한다고 답하지 않은 학생은 누구일까요?`, no.n, yes.map(w => w.n), `${yes.map(w => w.n).join(', ')}${C.hasBat(yes[2].n) ? '은' : '는'} ${J(tf.n, '을', '를')} 좋아해요. ${J(no.n, '은', '는')} ${J(no.c.n, '을', '를')} 좋아해요.`); },
    4: () => { const a = R(2, 5), b = R(4, 7), cnt = shuffle([a, b]), mi = R(0, 2); cnt.splice(mi, 0, 20 - a - b);
      const days = shuffle(WEA.flatMap((w, i) => Array(cnt[i]).fill(w.e))), m = R(3, 11);
      return mk(`어느 해 ${m}월의 날씨를 조사하여 기록한 것이에요. ${WLEG}\n${[0, 5, 10, 15].map(s => `${s + 1}일~${s + 5}일: ${days.slice(s, s + 5).join(' ')}`).join('\n')}\n조사한 자료를 보고 표로 정리할 때, 날수가 가장 많은 날씨는 무엇일까요?`, WEA[mi].d, [...WEA.filter((_, i) => i !== mi).map(w => w.d), '눈 온 날'], `${list(WEA.map(w => w.n), cnt, '일')}이에요. 날수가 가장 많은 날씨는 ${Y(WEA[mi].d)}.`); },
    5: () => { let cnt; do { cnt = [R(2, 6), R(2, 5), R(2, 5)]; } while (sum(cnt) !== 10); cnt = shuffle(cnt);
      const days = shuffle(WEA.flatMap((w, i) => Array(cnt[i]).fill(w.e))), m = R(3, 11), f = c => `㉠ ${c[0]}, ㉡ ${c[1]}, ㉢ ${c[2]}`;
      const ws = shuffle([[-1, 1, 0], [0, 1, -1], [1, 0, -1], [-1, 0, 1], [1, -1, 0], [0, -1, 1]]).map(d => cnt.map((v, i) => v + d[i])).filter(c => c.every(v => v >= 1));
      return mk(`${m}월 1일부터 10일까지의 날씨를 조사했어요. ${WLEG}\n1일부터 차례로: ${days.join(' ')}\n날씨별 날수: ${WEA[0].e} ㉠일 · ${WEA[1].e} ㉡일 · ${WEA[2].e} ㉢일 · 합계 10일\n㉠, ㉡, ㉢을 알맞게 나타낸 것은 어느 것일까요?`, f(cnt), ws.map(f), `날씨별로 표시하며 세어 보면 ${list(WEA.map(w => w.n), cnt, '일')}이에요.`); },
    6: () => { const COL = ['흰색', '빨간색', '노란색', '파란색', '초록색'], ITEM = ['티셔츠', '바지', '치마', '점퍼', '셔츠', '반바지', '스웨터', '조끼'], m = R(3, 4), mi = R(0, 4), cnt = COL.map((_, i) => i === mi ? m : R(1, m - 1));
      const cl = shuffle(COL.flatMap((c, i) => sample(ITEM, cnt[i]).map(t => `${c} ${t}`))), who = pick(STU);
      return mk(`${ni(who)}의 옷걸이에 걸린 옷이에요.\n${rows(cl, 3, ', ')}\n${J(ni(who), '은', '는')} 어떤 색의 옷이 가장 많을까요?`, COL[mi], COL.filter((_, i) => i !== mi), `색깔별로 세어 보면 ${list(COL, cnt, '벌')}이에요. ${COL[mi]} 옷이 가장 많아요.`); },
    7: () => { const g = pick(TRY), ks = sample(STU, 4), cnt = sample(range(3, 8), 4), bi = cnt.indexOf(Math.max(...cnt));
      return mk(`${ni(ks[0])}가 친구들과 ${J(g[0], '을', '를')} 10번씩 하여 그 결과를 나타낸 것이에요. (○표: ${g[1]}, ×표: ${g[2]})\n${ks.map((k, i) => `${k}: ${marks(cnt[i], 10)}`).join('\n')}\n네 사람 중 성적이 가장 좋은 사람은 누구일까요?`, ks[bi], ks.filter((_, i) => i !== bi), `○표의 수를 세어 보면 ${list(ks, cnt, '번')}이에요. 성적이 가장 좋은 사람은 ${Y(ks[bi])}.`); },
    8: () => { const ks = sample(STU, 4), cnt = [R(1, 5), R(1, 5), R(1, 5), R(1, 5)], ti = R(0, 3), n = cnt[ti];
      return mk(`가위바위보를 6번 하여 이기면 ○표, 지거나 비기면 ×표를 하여 나타낸 것이에요.\n${ks.map((k, i) => `${k}: ${marks(cnt[i], 6)}`).join('\n')}\n학생별 이긴 횟수: ${ks.map((k, i) => `${k} ${i === ti ? '□' : cnt[i]}번`).join(' · ')} · 합계 ${sum(cnt)}번\n${ni(ks[ti])}가 이긴 횟수는 몇 번일까요?`, `${n}번`, [6 - n, n + 1, n - 1, n + 2, n - 2].filter(v => v >= 0 && v <= 6).map(v => `${v}번`), `${ni(ks[ti])}의 ○표의 수를 세어 보면 ${n}번이에요.`); },
    9: () => { const g = pick(TRY), ks = sample(STU, 3), cnt = sample(range(3, 8), 3), f = c => `㉠ ${c[0]}, ㉡ ${c[1]}, ㉢ ${c[2]}`;
      const perms = shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).map(p => p.map(i => cnt[i])), off = badCounts(cnt, 1, 10).filter(c => sum(c) !== sum(cnt));
      return mk(`${ni(ks[0])}가 친구들과 ${J(g[0], '을', '를')} 10번씩 하여 그 결과를 나타낸 것이에요. (○표: ${g[1]}, ×표: ${g[2]})\n${ks.map((k, i) => `${k}: ${marks(cnt[i], 10)}`).join('\n')}\n${g[1]} 횟수: ${ks.map((k, i) => `${k} ${'㉠㉡㉢'[i]}번`).join(' · ')}\n표를 완성할 때 ㉠, ㉡, ㉢에 알맞은 수를 구한 것은 어느 것일까요?`, f(cnt), [perms[0], off[0], perms[1], off[1], perms[2]].map(f), `○표를 빠뜨리지 않고 세어 보면 ${list(ks, cnt, '번')}이에요.`); },
    10: () => { const SUB = ['국어', '수학', '바른 생활', '슬기로운 생활', '즐거운 생활', '창의적 체험활동', '재량활동'], k = R(3, 6), subs = sample(SUB, k), who = pick(STU);
      const slots = shuffle([...subs, ...Array.from({ length: 20 - k }, () => pick(subs))]);
      return mk(`${ni(who)}네 반 시간표예요.\n${['월', '화', '수', '목', '금'].map((d, i) => `${d}: ${slots.slice(i * 4, i * 4 + 4).join(', ')}`).join('\n')}\n학교에서 배우는 과목은 모두 몇 가지일까요?`, `${k}가지`, [k + 1, k - 1, k + 2, k - 2, k + 3].filter(v => v >= 1).map(v => `${v}가지`), `같은 과목은 한 번만 세어요. ${SUB.filter(s => subs.includes(s)).join(', ')}의 ${k}가지예요.`); },
    11: () => { const tp = pick([{ t: '충치 수', u: '개', q: '충치 수를' }, { t: '지난주에 읽은 책 수', u: '권', q: '지난주에 읽은 책 수를' }, { t: '넣은 골 수', u: '골', q: '체육 시간에 넣은 골 수를' }]), cats = range(0, 3).map(v => `${v}${tp.u}`), cnt = [R(1, 5), R(1, 5), R(1, 5), R(1, 5)], who = pick(STU), f = c => cats.map((x, i) => `${x} ${bar('○', c[i])}`).join(' / ');
      return mk(`${ni(who)}네 반 학생들의 ${tp.q} 조사하여 만든 표예요.\n${tp.t}별 학생 수: ${tbl(cats, cnt, '명')}\n표를 보고 ○를 이용하여 그래프를 바르게 완성한 것은 어느 것일까요?`, f(cnt), badCounts(cnt, 1, 5).map(f), `표의 학생 수만큼 그래프에 ○를 그려요. ${list(cats, cnt, '명')}이에요.`); },
    12: () => { const DAYS = ['월', '화', '수', '목', '금', '토'], me = pick(STU), fam = [me, ...sample(['아버지', '어머니', '할머니', '할아버지', '언니', '오빠', '동생'], 2)], cnt = [R(2, 5), R(2, 5), R(2, 5)], f = c => fam.map((x, i) => `${x} ${bar('○', c[i])}`).join(' / ');
      const did = cnt.map(n => { const s = sample(range(0, 5), n); return DAYS.filter((_, i) => s.includes(i)).join(', '); });
      return mk(`${ni(me)}네 가족이 아침 운동을 한 요일을 조사한 것이에요.\n${fam.map((x, i) => `${x}: ${did[i]}`).join('\n')}\n아침 운동을 한 날수만큼 ○를 그려 그래프로 바르게 나타낸 것은 어느 것일까요?`, f(cnt), badCounts(cnt, 1, 6).map(f), `아침 운동을 한 날수를 세어 그래프에 ○표 하면 돼요. ${list(fam, cnt, '일')}이에요.`); },
    13: axis(AX1), 14: axis(AX2),
    15: () => { const B = [{ t: '새', cats: ['까치', '독수리', '참새', '앵무새', '비둘기', '제비'] }, { t: '곤충', cats: ['나비', '잠자리', '무당벌레', '사슴벌레', '매미', '개미'] }, { t: '꽃', cats: ['장미', '튤립', '국화', '백합', '무궁화', '해바라기'] }], tp = pick(B), cats = sample(tp.cats, 4), cnt = sample(range(1, 5), 4), ti = R(0, 3), who = pick(STU);
      return mk(`${ni(who)}네 모둠 학생들이 좋아하는 ${J(tp.t, '을', '를')} 조사하여 표로 나타냈어요.\n[표] ${tbl(cats, cnt, '명')}\n[그래프]\n${cats.map((c, i) => `${c}: ${i === ti ? '?' : bar('○', cnt[i])}`).join('\n')}\n표를 보고 ○를 이용하여 그래프로 나타낼 때, ${J(cats[ti], '을', '를')} 바르게 표시한 것은 어느 것일까요?`, bar('○', cnt[ti]), shuffle(range(1, 5).filter(v => v !== cnt[ti])).map(v => bar('○', v)), `${J(cats[ti], '을', '를')} 좋아하는 학생은 ${cnt[ti]}명이므로 ○를 ${cnt[ti]}개 그려요.`); },
    16: hgraph(['shift', 'single', 'pm']), 17: hgraph(['rot', 'pm', 'shift']), 18: hgraph(['single', 'swap', 'pm']),
    19: () => { const fr = pick(['사과', '배', '감', '귤', '복숭아']); let v; do { v = sample(range(11, 39), 4).map(x => x * 10); } while (sum(v) > 1000);
      const so = v.slice().sort((x, y) => x - y), d = so[3] - so[0], G = ['가', '나', '다', '라'];
      return mk(`과수원별 ${fr} 수확량을 표로 나타낸 것이에요.\n${fr} 수확량: ${tbl(G, v, '개')}\n가장 많이 수확한 과수원과 가장 적게 수확한 과수원의 ${fr} 수의 차는 몇 개일까요?`, `${d}개`, shuffle([so[3] - so[1], so[2] - so[0], d + 10, d - 10, d + 100, d - 100].filter(x => x > 0 && x <= 1000)).map(x => `${x}개`), `가장 많은 과수원은 ${G[v.indexOf(so[3])]}(${so[3]}개), 가장 적은 과수원은 ${G[v.indexOf(so[0])]}(${so[0]}개)예요. ${so[3]} − ${so[0]} = ${d}(개)`); },
    20: lookup(LK1), 21: lookup(LK2),
    22: () => { const SN = ['새우 과자', '초코 과자', '감자 과자', '양파 과자', '옥수수 과자', '쌀과자', '젤리'], cats = sample(SN, 5); let cnt; do { cnt = [R(8, 15), R(2, 9), R(2, 9), R(2, 9), R(2, 9)]; } while (sum(cnt) > 38);
      cnt = shuffle(cnt); const s = sum(cnt), who = pick(STU);
      return mk(`${ni(who)}네 반 학생들이 좋아하는 과자를 조사하여 나타낸 표예요.\n좋아하는 과자별 학생 수:\n${tbl(cats.slice(0, 3), cnt.slice(0, 3), '명', false)}\n${tbl(cats.slice(3), cnt.slice(3), '명', s)}\n${ni(who)}네 반 학생은 모두 몇 명일까요?`, `${s}명`, [s - 1, s + 1, s + 2, s - 2, Math.max(...cnt)].map(v => `${v}명`), `합계가 ${s}명이므로 ${ni(who)}네 반 학생은 모두 ${s}명이에요.`); },
    23: () => { const SB = ['국어', '수학', '과학', '음악', '체육', '미술', '영어'], cats = sample(SB, 5); let cnt; do { cnt = [R(8, 14), R(3, 9), R(3, 9), R(3, 9), R(3, 9)]; } while (sum(cnt) > 38);
      cnt = shuffle(cnt); const s = sum(cnt), who = pick(STU);
      return mk(`${ni(who)}네 반 학생들이 좋아하는 과목을 조사하여 나타낸 표예요.\n좋아하는 과목별 학생 수: ${tbl(cats, cnt, '명', '□')}\n${ni(who)}네 반 학생 수는 모두 몇 명일까요?`, `${s}명`, [s + 1, s - 1, s + 2, s - 2, s - cnt[4], s - 10].filter(v => v > 0).map(v => `${v}명`), `${cnt.join(' + ')} = ${s}(명)`); },
    24: () => { const cats = sample(DRINK, 5), m = R(1, 2), mi = R(0, 4), cnt = cats.map((_, i) => i === mi ? m : R(m + 1, 4)), who = pick(STU);
      return mk(`${ni(who)}가 친구들이 좋아하는 음료수를 조사하여 나타낸 표와 그래프예요.\n[표] ${tbl(cats, cnt, '명')}\n[그래프]\n${graph(cats, cnt, '×')}\n가장 적은 학생이 좋아하는 음료수는 무엇일까요?`, cats[mi], shuffle(cats.filter((_, i) => i !== mi)), `그래프에서 ×표가 가장 적은 음료수를 찾아요. ${J(cats[mi], '이', '가')} ${m}명으로 가장 적어요.`); },
    25: () => { const ks = sample(STU, 5); let cnt; do { cnt = ks.map(() => R(1, 8)); } while (Math.max(...cnt) - Math.min(...cnt) < 2 || cnt.filter(v => v === Math.max(...cnt)).length > 1 || cnt.filter(v => v === Math.min(...cnt)).length > 1);
      const mx = Math.max(...cnt), mn = Math.min(...cnt), d = mx - mn;
      return mk(`고리 던지기를 하여 고리가 걸린 개수만큼 ○표를 하여 만든 그래프예요.\n${graph(ks, cnt, '○')}\n가장 많이 건 사람과 가장 적게 건 사람의 걸린 고리의 개수의 차는 얼마일까요?`, `${d}개`, [...near(d, 1, 8), mx, mn].map(v => `${v}개`), `가장 많이 건 사람: ${ks[cnt.indexOf(mx)]}(${mx}개), 가장 적게 건 사람: ${ks[cnt.indexOf(mn)]}(${mn}개) → ${mx} − ${mn} = ${d}(개)`); },
    26: () => { const G = ['가', '나', '다', '라', '마'], sp = pick(['축구', '피구', '야구', '농구']), win = sample(range(2, 8), 5), lose = win.map(v => 10 - v);
      const OK = ['팀별 이긴 횟수', '팀의 성적이 좋은 순서', '팀별 진 횟수', '팀의 성적이 나쁜 순서', '가장 많이 이긴 팀', '가장 많이 진 팀'], NO = [['성적이 가장 좋은 선수', '어떤 선수의 성적이 좋은지'], ['점수를 가장 많이 낸 선수', '어떤 선수가 점수를 많이 냈는지'], ['팀별 선수 수', '팀마다 선수가 몇 명인지'], ['경기를 한 날짜', '경기를 언제 했는지']], no = pick(NO);
      return mk(`팀별 ${sp} 성적을 나타낸 표와 그래프예요.\n[표] 이긴 횟수: ${tbl(G, win, '번', false)}\n[표] 진 횟수: ${tbl(G, lose, '번', false)}\n[그래프] 이긴 횟수\n${graph(G, win, '○')}\n위의 표와 그래프를 보고 알 수 없는 것은 어느 것일까요?`, no[0], sample(OK, 3), `팀별 이긴 횟수와 진 횟수를 나타낸 것이므로 ${no[1]}는 알 수 없어요.`); },
    27: () => { const cats = sample(DRINK, 5), cnt = cats.map(() => R(1, 4)), s = sum(cnt), who = pick(STU);
      return mk(`${ni(who)}가 친구들이 좋아하는 음료수를 조사하여 나타낸 표와 그래프예요.\n[표] ${tbl(cats, cnt, '명')}\n[그래프]\n${graph(cats, cnt, '△')}\n조사한 학생은 모두 몇 명일까요?`, `${s}명`, [s - 1, s + 1, s - 2, s + 2, s - 3].filter(v => v > 0).map(v => `${v}명`), `전체 학생 수는 표의 합계를 보면 쉽게 알 수 있어요. 합계가 ${s}명이므로 조사한 학생은 모두 ${s}명이에요.`); },
    28: conv(true), 29: conv(false, [1, 2]), 30: conv(false, [0, 3])
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 조사 자료 카드·표·그래프를 그려서 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g225_ 로 시작해요) =====
  // 표의 수와 그래프의 ○·×·△ 개수는 답을 계산한 자료(cnt) 그대로 그려요. 그림 인수에서 여러 값은 _ 로 이어요.
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const HD = '#dbe9fb', GL = '#51627a', TW = 220, us = s => String(s).split('_');
  const rc = (x, y, w, h, fill = '#fff', sw = 1.2) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" stroke="${GL}" stroke-width="${sw}"/>`;
  const ln = (d, col = OL, sw = 1.6, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`;
  const wlen = s => [...String(s)].reduce((n, ch) => n + (/[ -~]/.test(ch) ? 0.58 : 1), 0);   // 글자 너비 (한글 1, 숫자·기호 0.58)
  // 칸 가운데에 글자 쓰기: 한 줄로 안 들어가면 띄어쓰기에서(없으면 가운데에서) 두 줄로 나눠요
  const ct = (cx, cy, w, s, max = 11, fill = OL) => { s = String(s); if (!s) return ''; let L = [s], size = (w - 3) / wlen(s);
    if (size < (s.includes(' ') ? Math.min(max, 10) : 8.5)) { const a = [...s], h = Math.ceil(a.length / 2); L = s.includes(' ') ? s.split(' ') : [a.slice(0, h).join(''), a.slice(h).join('')]; size = Math.min(10, (w - 3) / Math.max(...L.map(wlen))); }
    size = f1(Math.min(max, size)); const lh = size * 1.12, y0 = cy + size * 0.36 - (L.length - 1) * lh / 2;
    return L.map((t, i) => txt(cx, y0 + i * lh, t, size, fill)).join(''); };
  const mkG = (ch, cx, cy, r) => ch === '○' ? `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="${OL}" stroke-width="1.6"/>`
    : ch === '×' ? ln(`M${f1(cx - r)} ${f1(cy - r)} L${f1(cx + r)} ${f1(cy + r)} M${f1(cx + r)} ${f1(cy - r)} L${f1(cx - r)} ${f1(cy + r)}`)
    : ch === '△' ? `<polygon points="${f1(cx)},${f1(cy - r)} ${f1(cx + r)},${f1(cy + r * 0.8)} ${f1(cx - r)},${f1(cy + r * 0.8)}" fill="none" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>` : '';
  // 빗금 친 모서리 칸. up: 빗금이 왼쪽 아래→오른쪽 위 (a 왼쪽 위, b 오른쪽 아래), 아니면 왼쪽 위→오른쪽 아래 (a 오른쪽 위, b 왼쪽 아래). 글자는 | 로 줄을 나눠요
  const corner = (x, y, w, h, a, b, up) => { const A = String(a).split('|'), B = String(b).split('|');
    return rc(x, y, w, h, HD) + ln(up ? `M${f1(x)} ${f1(y + h)} L${f1(x + w)} ${f1(y)}` : `M${f1(x)} ${f1(y)} L${f1(x + w)} ${f1(y + h)}`, GL, 1)
      + A.map((t, i) => up ? txt(x + 2, y + 9 + i * 8.5, t, 7, OL, 'start') : txt(x + w - 2, y + 9 + i * 8.5, t, 7, OL, 'end')).join('')
      + B.map((t, i) => up ? txt(x + w - 2, y + h - 3 - (B.length - 1 - i) * 8.5, t, 7, OL, 'end') : txt(x + 2, y + h - 3 - (B.length - 1 - i) * 8.5, t, 7, OL, 'start')).join(''); };
  // 표: 머리글 줄 + [줄 이름, 값들] 줄. 반환 [그림, 높이]
  const table = (y0, head, cats, rows) => { const Cs = us(cats), n = Cs.length, lw = n >= 6 ? 44 : 50, cw = (TW - 2 - lw) / n, rh = 24; let b = rc(1, y0, lw, rh, HD) + ct(1 + lw / 2, y0 + rh / 2, lw, head);
    Cs.forEach((c, i) => { b += rc(1 + lw + i * cw, y0, cw, rh, HD) + ct(1 + lw + (i + 0.5) * cw, y0 + rh / 2, cw, c); });
    rows.forEach(([lab, vals], r) => { const y = y0 + (r + 1) * rh; b += rc(1, y, lw, rh, HD) + ct(1 + lw / 2, y + rh / 2, lw, lab);
      us(vals).forEach((v, i) => { b += rc(1 + lw + i * cw, y, cw, rh) + ct(1 + lw + (i + 0.5) * cw, y + rh / 2, cw, v, 12); }); });
    return [b, (rows.length + 1) * rh]; };
  const titled = (title, f) => { const ty = title ? 19 : 2, [b, h] = f(ty); return svg(TW, ty + h + 2, (title ? txt(TW / 2, 13, title, wlen(title) > 17 ? 11 : 12) : '') + b, 'big'); };
  FIG.add('g225_tbl', (title, head, cats, ...r) => { const rows = []; for (let i = 0; i + 1 < r.length; i += 2) rows.push([r[i], r[i + 1]]); return titled(title, y => table(y, head, cats, rows)); });
  // 세로 모양 그래프: 아래에서 위로 cnt 개씩 표시해요. 가로 모양 그래프: 줄마다 칸 무늬(○ × · ?)를 그대로 그려요
  const drawV = (x0, y0, W, lw, rh, lh, cats, cnts, mark, n, top, bot) => { const Cs = us(cats), N = us(cnts).map(Number), cw = (W - lw) / Cs.length; let b = '';
    for (let r = 0; r < n; r++) { const v = n - r, y = y0 + r * rh; b += rc(x0, y, lw, rh, HD) + ct(x0 + lw / 2, y + rh / 2, lw, v, 10);
      Cs.forEach((_, i) => { b += rc(x0 + lw + i * cw, y, cw, rh) + (N[i] >= v ? mkG(mark, x0 + lw + (i + 0.5) * cw, y + rh / 2, rh * 0.3) : ''); }); }
    const y = y0 + n * rh; b += top === undefined ? rc(x0, y, lw, lh, HD) : corner(x0, y, lw, lh, top, bot, true);
    Cs.forEach((c, i) => { b += rc(x0 + lw + i * cw, y, cw, lh, HD) + ct(x0 + lw + (i + 0.5) * cw, y + lh / 2, cw, c, 10); });
    return [b, n * rh + lh]; };
  const drawH = (x0, y0, W, lw, rh, lh, cats, pats, top, bot) => { const Cs = us(cats), Ps = us(pats).map(p => [...p]), cols = Math.max(...Ps.map(p => p.length)), cw = (W - lw) / cols; let b = '';
    Cs.forEach((c, r) => { const y = y0 + r * rh, q = Ps[r][0] === '?'; b += rc(x0, y, lw, rh, HD) + ct(x0 + lw / 2, y + rh / 2, lw, c, 10);
      for (let i = 0; i < cols; i++) b += rc(x0 + lw + i * cw, y, cw, rh, q ? '#fff3bf' : '#fff') + (q ? '' : mkG(Ps[r][i], x0 + lw + (i + 0.5) * cw, y + rh / 2, Math.min(rh, cw) * 0.3));
      if (q) b += txt(x0 + lw + cols * cw / 2, y + rh / 2 + 5, '?', 15, '#c0262b'); });
    const y = y0 + Cs.length * rh; b += top === undefined ? rc(x0, y, lw, lh, HD) : corner(x0, y, lw, lh, top, bot, true);
    for (let i = 0; i < cols; i++) b += rc(x0 + lw + i * cw, y, cw, lh, HD) + ct(x0 + lw + (i + 0.5) * cw, y + lh / 2, cw, i + 1, 10);
    return [b, Cs.length * rh + lh]; };
  FIG.add('g225_vg', (title, top, bot, cats, cnts, mark, n) => titled(title, y => drawV(1, y, TW - 2, 50, +n > 6 ? 16 : 19, 30, cats, cnts, mark, +n, top, bot)));
  FIG.add('g225_vgs', (cats, cnts, mark, n) => svg(134, +n * 15 + 26, drawV(1, 1, 132, 16, 15, 23, cats, cnts, mark, +n)[0], 'wide'));
  FIG.add('g225_hg', (title, top, bot, cats, pats) => titled(title, y => drawH(1, y, TW - 2, 54, 22, 30, cats, pats, top, bot)));
  FIG.add('g225_hgs', (cats, pats) => svg(152, us(cats).length * 20 + 20, drawH(1, 1, 150, 42, 20, 18, cats, pats)[0], 'wide'));
  FIG.add('g225_strip', p => { const a = [...String(p)]; return svg(a.length * 24 + 2, 26, a.map((ch, i) => rc(1 + i * 24, 1, 24, 24) + mkG(ch, 13 + i * 24, 13, 7)).join(''), 'wide'); });
  // 이름 줄 × 차례 칸에 ○·×를 적은 기록표 (승부차기 결과, 운동한 요일 …)
  FIG.add('g225_grid', (title, a, b, heads, names, pats) => titled(title, y0 => { const Hs = us(heads), Ns = us(names), Ps = us(pats).map(p => [...p]), lw = 40, cw = (TW - 2 - lw) / Hs.length, rh = 24; let s = corner(1, y0, lw, rh, a, b, false);
    Hs.forEach((h, i) => { s += rc(1 + lw + i * cw, y0, cw, rh, HD) + ct(1 + lw + (i + 0.5) * cw, y0 + rh / 2, cw, h, 10); });
    Ns.forEach((nm, r) => { const y = y0 + (r + 1) * rh; s += rc(1, y, lw, rh, HD) + ct(1 + lw / 2, y + rh / 2, lw, nm);
      Hs.forEach((_, i) => { s += rc(1 + lw + i * cw, y, cw, rh) + mkG(Ps[r][i], 1 + lw + (i + 0.5) * cw, y + rh / 2, Math.min(cw, rh) * 0.3); }); });
    return [s, (Ns.length + 1) * rh]; }));
  // 조사 자료 카드: 이름과 그림(이모지). 한 줄에 per 장
  FIG.add('g225_cards', (per, items) => { per = +per; const It = us(items).map(t => t.split('.')), w = (TW - 2) / per, h = 40; let b = '';
    It.forEach(([nm, e], k) => { const x = 1 + (k % per) * w, y = 1 + Math.floor(k / per) * h; b += `<rect x="${f1(x + 1.5)}" y="${f1(y + 1.5)}" width="${f1(w - 3)}" height="${h - 3}" rx="6" fill="#fffdf6" stroke="#d9cdb4" stroke-width="1.6"/>` + txt(x + w / 2, y + 22, e, 18) + txt(x + w / 2, y + 35, nm, 10); });
    return svg(TW, Math.ceil(It.length / per) * h + 2, b, 'big'); });
  // 시간표 (월~금 × 1~4교시). slots: 월요일 1~4교시, 화요일 1~4교시 …
  FIG.add('g225_time', slots => titled('시간표', y0 => { const S = us(slots), lw = 26, cw = (TW - 2 - lw) / 5, hh = 22, rh = 30; let b = corner(1, y0, lw, hh, '요일', '교시', false);
    ['월', '화', '수', '목', '금'].forEach((d, i) => { b += rc(1 + lw + i * cw, y0, cw, hh, HD) + ct(1 + lw + (i + 0.5) * cw, y0 + hh / 2, cw, d);
      for (let p = 0; p < 4; p++) b += rc(1 + lw + i * cw, y0 + hh + p * rh, cw, rh) + ct(1 + lw + (i + 0.5) * cw, y0 + hh + (p + 0.5) * rh, cw, S[i * 4 + p], 10); });
    for (let p = 0; p < 4; p++) b += rc(1, y0 + hh + p * rh, lw, rh, HD) + ct(1 + lw / 2, y0 + hh + (p + 0.5) * rh, lw, p + 1);
    return [b, hh + 4 * rh]; }));
  // 날씨: 0 맑음(해), 1 흐림(구름), 2 비(우산)
  const wicon = (k, cx, cy) => +k === 0 ? `<g stroke="#e08a00" stroke-width="1.6" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(d => { const t = d * Math.PI / 180; return `<path d="M${f1(cx + 7.5 * Math.cos(t))} ${f1(cy + 7.5 * Math.sin(t))} L${f1(cx + 10.5 * Math.cos(t))} ${f1(cy + 10.5 * Math.sin(t))}"/>`; }).join('')}<circle cx="${f1(cx)}" cy="${f1(cy)}" r="5.5" fill="#ffc93c"/></g>`
    : +k === 1 ? `<path d="M${f1(cx - 6)} ${f1(cy + 6)} a5 5 0 0 1 -1 -10 a7 7 0 0 1 13 -2 a6 6 0 0 1 1 12 Z" fill="#c3ccd6" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/>`
    : `<path d="M${f1(cx - 10)} ${f1(cy)} a10 9 0 0 1 20 0 Z" fill="#3b8fd9" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/>` + ln(`M${f1(cx)} ${f1(cy)} V${f1(cy + 7)} a2.5 2.5 0 0 1 -5 0`, OL, 1.5);
  FIG.add('g225_cal', codes => { const D = [...String(codes)], cw = (TW - 2) / 5; let b = '';
    D.forEach((k, i) => { const x = 1 + (i % 5) * cw, y = 1 + Math.floor(i / 5) * 34; b += rc(x, y, cw, 15, HD) + ct(x + cw / 2, y + 7.5, cw, `${i + 1}일`, 10) + rc(x, y + 15, cw, 19) + ct(x + cw / 2, y + 24.5, cw, WEA[+k].n, 11); });
    return svg(TW, Math.ceil(D.length / 5) * 34 + 2, b, 'big'); });
  FIG.add('g225_wx', (codes, vals, total) => { const D = [...String(codes)], V = [...us(vals), total], cw = (TW - 2) / D.length, lw = 50, tw = (TW - 2 - lw) / 4; let b = txt(TW / 2, 13, '조사 자료', 12);
    D.forEach((k, i) => { const x = 1 + i * cw; b += rc(x, 19, cw, 14, HD) + ct(x + cw / 2, 26, cw, i + 1, 10) + rc(x, 33, cw, 26) + `<g transform="translate(${f1(x + cw / 2)} 46) scale(0.82)">${wicon(k, 0, 0)}</g>`; });
    b += txt(TW / 2, 77, '날씨별 날수', 12) + rc(1, 83, lw, 38, HD) + ct(1 + lw / 2, 102, lw, '날씨') + rc(1, 121, lw, 24, HD) + ct(1 + lw / 2, 133, lw, '날수(일)');
    V.forEach((v, i) => { const x = 1 + lw + i * tw; b += rc(x, 83, tw, 38, HD) + (i < 3 ? wicon(i, x + tw / 2, 96) + txt(x + tw / 2, 117, WEA[i].n, 10) : ct(x + tw / 2, 102, tw, '합계')) + rc(x, 121, tw, 24) + ct(x + tw / 2, 133, tw, v, 12); });
    return svg(TW, 147, b, 'big'); });
  // 옷걸이에 걸린 옷. 옷 하나는 두 자리 수: 종류(0 티셔츠 1 바지 2 치마 3 점퍼 4 셔츠 5 반바지 6 스웨터 7 조끼) + 색(0 흰 1 빨강 2 노랑 3 파랑 4 초록)
  const CHEX = ['#ffffff', '#e5484d', '#f7d038', '#2f7fe0', '#3fae5a'];
  const TEE = [[8, 2], [18, 2], [25, 8], [21, 13], [19, 11], [19, 28], [7, 28], [7, 11], [5, 13], [1, 8]], LONG = [[8, 2], [18, 2], [25, 9], [25, 24], [21, 24], [20, 13], [19, 28], [7, 28], [6, 13], [5, 24], [1, 24], [1, 9]];
  const CLO = [[TEE, 'M9 2 Q13 7 17 2'], [[[6, 2], [20, 2], [22, 29], [15, 29], [13, 11], [11, 29], [4, 29]], 'M6 5 H20'], [[[8, 4], [18, 4], [24, 25], [2, 25]], 'M8 7 H18'], [LONG, 'M13 2 V28'],
    [TEE, 'M9 2 L13 7 L17 2 M13 7 V28'], [[[5, 5], [21, 5], [23, 20], [15, 20], [13, 12], [11, 20], [3, 20]], 'M5 8 H21'], [LONG, 'M9 2 Q13 7 17 2 M7 24 H19'], [[[7, 2], [10, 2], [13, 9], [16, 2], [19, 2], [21, 11], [20, 28], [6, 28], [5, 11]], 'M13 9 V28']];
  FIG.add('g225_clo', items => { const It = us(items), per = Math.ceil(It.length / 2), w = (TW - 2) / per, s = Math.min(1.5, (w - 4) / 26), rh = 30 * s + 16; let b = '';
    It.forEach((t, k) => { const r = Math.floor(k / per), n = r ? It.length - per : per, x = 1 + (TW - 2 - n * w) / 2 + (k % per) * w + (w - 26 * s) / 2, y = 6 + r * rh + 8, [pts, deco] = CLO[+t[0]];
      b += ln(`M${f1(x + 13 * s)} ${f1(y - 8)} V${f1(y + 2 * s)}`, GL, 1.4) + `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${CHEX[+t[1]]}" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/><path d="${deco}" fill="none" stroke="${OL}" stroke-width="1.1"/></g>`; });
    return svg(TW, 2 * rh + 8, `<rect x="1" y="1" width="${TW - 2}" height="${f1(2 * rh + 6)}" rx="8" fill="#eef3f8" stroke="#c7d6e4" stroke-width="1.5"/>` + ln(`M8 6 H${TW - 8} M8 ${f1(6 + rh)} H${TW - 8}`, '#8a6a45', 3) + b, 'big'); });

  const tb = (title, head, cats, ...rows) => fg('g225_tbl', title, head, cats.join('_'), ...rows.flatMap(([l, v]) => [l, v.join('_')]));
  const cards = who => fg('g225_cards', 4, who.map(w => `${w.n}.${(w.c || w.f).e}`).join('_'));
  const SN = '학생 수(명)', SC = '학생 수|(명)', eul = t => `${t}${C.hasBat(t) ? '을' : '를'}`;
  const oxGrid = (title, ks, pats, suf = '') => fg('g225_grid', title, '횟수', '이름', range(1, pats[0].length).map(v => v + suf).join('_'), ks.join('_'), pats.join('_'));
  const hgraphF = kinds => () => { const tp = pick(HT), cats = sample(tp.cats, 3), cnt = sample(range(1, 6), 3), who = pick(STU), i0 = R(0, 2);
    const g = f => fg('g225_hgs', cats.join('_'), cnt.map((n, i) => f(n, i)).join('_'));
    const B = { shift: g(n => n < W ? '·' + bar('×', n) + bar('·', W - n - 1) : row(n)), single: g(n => bar('·', n - 1) + '×' + bar('·', W - n)),
      pm: g((n, i) => row(i === i0 ? (n < W ? n + 1 : n - 1) : n)), rot: g((n, i) => row(cnt[(i + 1) % 3])), swap: g((n, i) => row(cnt[i === 0 ? 1 : i === 1 ? 0 : 2])), rot2: g((n, i) => row(cnt[(i + 2) % 3])) };
    return mk(`${ni(who)}네 반 학생들이 ${eul(tp.t)} 조사하여 나타낸 표예요.\n${tb(`${tp.t}별 학생 수`, tp.t.split(' ').pop(), [...cats, '합계'], [SN, [...cnt, sum(cnt)]])}\n표를 보고 ×를 이용하여 그래프로 바르게 나타낸 것은 어느 것일까요?`,
      g(row), [...kinds, 'pm', 'swap', 'rot', 'rot2', 'shift', 'single'].map(k => B[k]), `${tp.t}별 학생 수만큼 ×를 왼쪽에서부터 오른쪽으로 한 칸에 하나씩 빈칸 없이 그려요. ${list(cats, cnt, '명')}이에요.`); };
  const lookupF = (TP, heads) => () => { const ti = R(0, TP.length - 1), tp = TP[ti], cats = sample(tp.cats, 4), cnt = sample(range(2, 10), 4), i = R(0, 3), who = pick(STU);
    return mk(`${ni(who)}네 반 학생들이 ${eul(tp.t)} 조사하여 표로 정리한 것이에요.\n${tb(tp.t, heads[ti], [...cats, '합계'], [SN, [...cnt, sum(cnt)]])}\n${tp.ask(cats[i])}은 몇 명일까요?`,
      `${cnt[i]}명`, shuffle([...cnt.filter((_, k) => k !== i), sum(cnt)]).map(v => `${v}명`), `표에서 ${tp.ask(cats[i])} 수는 모두 ${cnt[i]}명이에요.`); };
  const axisF = TP => () => { const tp = pick(TP), cats = sample(tp.cats, 4), who = pick(STU), [x1, x2] = sample(tp.x || ['크기', '색깔', '무게', '가격'], 2), ok = `가로: ${tp.k}의 종류, 세로: ${tp.v}`;
    return mk(`${tp.q(ni(who))}\n${tb(tp.t, tp.k, [...cats, '합계'], [tp.u === '개' ? '개수(개)' : SN, ['', '', '', '', '']])}\n${eul(tp.t)} ○를 이용하여 아래에서 위로 쌓아 올리는 그래프로 나타내려고 해요. 그래프의 가로와 세로에는 각각 무엇을 나타내면 좋을까요?`,
      ok, [`가로: ${tp.k}의 ${x1}, 세로: ${tp.v}`, `가로: ${tp.k}의 종류, 세로: ${tp.k}의 ${x1}`, `가로: ${tp.k}의 ${x1}, 세로: ${tp.k}의 ${x2}`], `가로에는 ${tp.k}의 종류, 세로에는 ${J(tp.v, '을', '를')} 나타내요.`); };
  const drinkQ = (mark, f) => () => { const cats = sample(DRINK, 5), who = pick(STU), cnt = f(cats);
    const view = `${ni(who)}가 친구들이 좋아하는 음료수를 조사하여 나타낸 표와 그래프예요.\n${tb('좋아하는 음료수별 학생 수', '음료수', [...cats, '합계'], [SN, [...cnt, sum(cnt)]])}\n${fg('g225_vg', '', SC, '음료수', cats.join('_'), cnt.join('_'), mark, 4)}\n`;
    return { cats, cnt, who, view }; };
  Object.assign(T, {
    1: () => { const fs = sample(FRUIT, 5), who = sample(STU, 12).map(n => ({ n, f: pick(fs) })), t = pick(who), lab = f => `${f.e} ${f.n}`;
      return mk(`${ni(who[0].n)}네 반 학생들이 좋아하는 과일을 조사한 것이에요.\n${cards(who)}\n${ni(t.n)}가 좋아하는 과일은 어느 것일까요?`, lab(t.f), shuffle(fs.filter(f => f !== t.f)).map(lab), `자료를 보면 ${ni(t.n)}가 좋아하는 과일은 ${Y(t.f.n)}.`); },
    2: () => { const fs = sample(FOOD, 4); let cnt; do { cnt = sample(range(1, 6), 4); } while (sum(cnt) < 11 || sum(cnt) > 16);
      const who = survey(fs, cnt), mi = cnt.indexOf(Math.min(...cnt)), lab = f => `${f.e} ${f.n}`;
      return mk(`${ni(who[0].n)}네 반 학생들이 좋아하는 음식을 조사했어요.\n${cards(who)}\n가장 적은 학생들이 좋아하는 음식은 무엇일까요?`, lab(fs[mi]), fs.filter((_, i) => i !== mi).map(lab), `${list(fs.map(f => f.n), cnt, '명')}이에요. 가장 적은 학생이 좋아하는 음식은 ${fs[mi].n}${C.hasBat(fs[mi].n) ? '으로' : '로'} ${cnt[mi]}명이 좋아해요.`); },
    3: () => { const fs = sample(FRUIT, 4), cnt = shuffle([R(3, 5), R(2, 3), R(2, 3), R(2, 3)]), ti = cnt.findIndex(v => v >= 3), tf = fs[ti], who = survey(fs, cnt);
      const yes = sample(who.filter(w => w.c === tf), 3), no = pick(who.filter(w => w.c !== tf));
      return mk(`학생들이 좋아하는 과일을 조사한 자료예요.\n${cards(who)}\n${tf.n}(${tf.e})${C.hasBat(tf.n) ? '을' : '를'} 좋아한다고 답하지 않은 학생은 누구일까요?`, no.n, yes.map(w => w.n), `${yes.map(w => w.n).join(', ')}${C.hasBat(yes[2].n) ? '은' : '는'} ${J(tf.n, '을', '를')} 좋아해요. ${J(no.n, '은', '는')} ${J(no.c.n, '을', '를')} 좋아해요.`); },
    4: () => { const a = R(2, 5), b = R(4, 7), cnt = shuffle([a, b]), mi = R(0, 2); cnt.splice(mi, 0, 20 - a - b);
      const days = shuffle(WEA.flatMap((w, i) => Array(cnt[i]).fill(i))), m = R(3, 11);
      return mk(`어느 해 ${m}월의 날씨를 조사하여 기록한 것이에요.\n${fg('g225_cal', days.join(''))}\n${tb(`${m}월의 날씨 조사`, '날씨', [...WEA.map(w => w.n), '합계'], ['날수(일)', ['', '', '', '']])}\n조사한 자료를 보고 표로 정리할 때, 날수가 가장 많은 날씨는 무엇일까요?`, WEA[mi].d, [...WEA.filter((_, i) => i !== mi).map(w => w.d), '눈 온 날'], `${list(WEA.map(w => w.n), cnt, '일')}이에요. 날수가 가장 많은 날씨는 ${Y(WEA[mi].d)}.`); },
    5: () => { let cnt; do { cnt = [R(2, 6), R(2, 5), R(2, 5)]; } while (sum(cnt) !== 10); cnt = shuffle(cnt);
      const days = shuffle(WEA.flatMap((w, i) => Array(cnt[i]).fill(i))), m = R(3, 11), f = c => `㉠ ${c[0]}, ㉡ ${c[1]}, ㉢ ${c[2]}`;
      const ws = shuffle([[-1, 1, 0], [0, 1, -1], [1, 0, -1], [-1, 0, 1], [1, -1, 0], [0, -1, 1]]).map(d => cnt.map((v, i) => v + d[i])).filter(c => c.every(v => v >= 1));
      return mk(`${m}월 1일부터 10일까지의 날씨를 조사했어요.\n${fg('g225_wx', days.join(''), '㉠_㉡_㉢', 10)}\n㉠, ㉡, ㉢을 알맞게 나타낸 것은 어느 것일까요?`, f(cnt), ws.map(f), `날씨별로 표시하며 세어 보면 ${list(WEA.map(w => w.n), cnt, '일')}이에요.`); },
    6: () => { const COL = ['흰색', '빨간색', '노란색', '파란색', '초록색'], m = R(3, 4), mi = R(0, 4), cnt = COL.map((_, i) => i === mi ? m : R(1, m - 1));
      const cl = shuffle(COL.flatMap((c, i) => sample(range(0, 7), cnt[i]).map(k => `${k}${i}`))), who = pick(STU);
      return mk(`${ni(who)}의 옷걸이에 걸린 옷이에요.\n${fg('g225_clo', cl.join('_'))}\n${J(ni(who), '은', '는')} 어떤 색의 옷이 가장 많을까요?`, COL[mi], COL.filter((_, i) => i !== mi), `색깔별로 세어 보면 ${list(COL, cnt, '벌')}이에요. ${COL[mi]} 옷이 가장 많아요.`); },
    7: () => { const g = pick(TRY), ks = sample(STU, 4), cnt = sample(range(3, 8), 4), bi = cnt.indexOf(Math.max(...cnt));
      return mk(`${ni(ks[0])}가 친구들과 ${J(g[0], '을', '를')} 10번씩 하여 그 결과를 나타낸 것이에요. (○표: ${g[1]}, ×표: ${g[2]})\n${oxGrid(`${g[0]} 결과`, ks, cnt.map(n => marks(n, 10)))}\n네 사람 중 성적이 가장 좋은 사람은 누구일까요?`, ks[bi], ks.filter((_, i) => i !== bi), `○표의 수를 세어 보면 ${list(ks, cnt, '번')}이에요. 성적이 가장 좋은 사람은 ${Y(ks[bi])}.`); },
    8: () => { const ks = sample(STU, 4), cnt = [R(1, 5), R(1, 5), R(1, 5), R(1, 5)], ti = R(0, 3), n = cnt[ti];
      return mk(`가위바위보를 6번 하여 이기면 ○표, 지거나 비기면 ×표를 하여 나타낸 것이에요.\n${oxGrid('가위바위보 결과', ks, cnt.map(v => marks(v, 6)), '회')}\n${tb('학생별 가위바위보를 하여 이긴 횟수', '이름', [...ks, '합계'], ['횟수(번)', [...cnt.map((v, i) => i === ti ? '□' : v), sum(cnt)]])}\n${ni(ks[ti])}가 이긴 횟수는 몇 번일까요?`, `${n}번`, [6 - n, n + 1, n - 1, n + 2, n - 2].filter(v => v >= 0 && v <= 6).map(v => `${v}번`), `${ni(ks[ti])}의 ○표의 수를 세어 보면 ${n}번이에요.`); },
    9: () => { const g = pick(TRY), ks = sample(STU, 3), cnt = sample(range(3, 8), 3), f = c => `㉠ ${c[0]}, ㉡ ${c[1]}, ㉢ ${c[2]}`;
      const perms = shuffle([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).map(p => p.map(i => cnt[i])), off = badCounts(cnt, 1, 10).filter(c => sum(c) !== sum(cnt));
      return mk(`${ni(ks[0])}가 친구들과 ${J(g[0], '을', '를')} 10번씩 하여 그 결과를 나타낸 것이에요. (○표: ${g[1]}, ×표: ${g[2]})\n${oxGrid('', ks, cnt.map(n => marks(n, 10)))}\n${tb('', '이름', ks, [`${g[1]} 횟수(번)`, ['㉠', '㉡', '㉢']])}\n표를 완성할 때 ㉠, ㉡, ㉢에 알맞은 수를 구한 것은 어느 것일까요?`, f(cnt), [perms[0], off[0], perms[1], off[1], perms[2]].map(f), `○표를 빠뜨리지 않고 세어 보면 ${list(ks, cnt, '번')}이에요.`); },
    10: () => { const SUB = ['국어', '수학', '바른 생활', '슬기로운 생활', '즐거운 생활', '창의적 체험활동', '재량활동'], k = R(3, 6), subs = sample(SUB, k), who = pick(STU);
      const slots = shuffle([...subs, ...Array.from({ length: 20 - k }, () => pick(subs))]);
      return mk(`${ni(who)}네 반 시간표예요.\n${fg('g225_time', slots.join('_'))}\n학교에서 배우는 과목은 모두 몇 가지일까요?`, `${k}가지`, [k + 1, k - 1, k + 2, k - 2, k + 3].filter(v => v >= 1).map(v => `${v}가지`), `같은 과목은 한 번만 세어요. ${SUB.filter(s => subs.includes(s)).join(', ')}의 ${k}가지예요.`); },
    11: () => { const tp = pick([{ t: '충치 수', u: '개', q: '충치 수를' }, { t: '지난주에 읽은 책 수', h: '책 수', u: '권', q: '지난주에 읽은 책 수를' }, { t: '넣은 골 수', h: '골 수', u: '골', q: '체육 시간에 넣은 골 수를' }]), cats = range(0, 3).map(v => `${v}${tp.u}`), cnt = [R(1, 5), R(1, 5), R(1, 5), R(1, 5)], who = pick(STU), f = c => fg('g225_vgs', cats.join('_'), c.join('_'), '○', 5);
      return mk(`${ni(who)}네 반 학생들의 ${tp.q} 조사하여 만든 표예요.\n${tb(`${tp.t}별 학생 수`, tp.h || tp.t, [...cats, '합계'], [SN, [...cnt, sum(cnt)]])}\n표를 보고 ○를 이용하여 그래프를 바르게 완성한 것은 어느 것일까요?`, f(cnt), badCounts(cnt, 1, 5).map(f), `표의 학생 수만큼 그래프에 ○를 아래에서부터 그려요. ${list(cats, cnt, '명')}이에요.`); },
    12: () => { const DAYS = ['월', '화', '수', '목', '금', '토'], me = pick(STU), fam = [me, ...sample(['아버지', '어머니', '할머니', '할아버지', '언니', '오빠', '동생'], 2)], cnt = [R(2, 5), R(2, 5), R(2, 5)], f = c => fg('g225_vgs', fam.join('_'), c.join('_'), '○', 6);
      const did = cnt.map(n => { const s = sample(range(0, 5), n); return DAYS.map((_, i) => s.includes(i) ? '○' : '·').join(''); });
      return mk(`${ni(me)}네 가족이 아침 운동을 한 날에 ○표를 한 것이에요.\n${fg('g225_grid', '아침 운동을 한 날', '요일', '가족', DAYS.join('_'), fam.join('_'), did.join('_'))}\n아침 운동을 한 날수만큼 ○를 그려 그래프로 바르게 나타낸 것은 어느 것일까요?`, f(cnt), badCounts(cnt, 1, 6).map(f), `아침 운동을 한 날수를 세어 그래프에 ○표 하면 돼요. ${list(fam, cnt, '일')}이에요.`); },
    13: axisF(AX1), 14: axisF(AX2),
    15: () => { const B = [{ t: '새', cats: ['까치', '독수리', '참새', '앵무새', '비둘기', '제비'] }, { t: '곤충', cats: ['나비', '잠자리', '무당벌레', '사슴벌레', '매미', '개미'] }, { t: '꽃', cats: ['장미', '튤립', '국화', '백합', '무궁화', '해바라기'] }], tp = pick(B), cats = sample(tp.cats, 4), cnt = sample(range(1, 5), 4), ti = R(0, 3), who = pick(STU), st = v => fg('g225_strip', bar('○', v) + bar('·', 5 - v));
      return mk(`${ni(who)}네 모둠 학생들이 좋아하는 ${J(tp.t, '을', '를')} 조사하여 표와 그래프로 나타냈어요.\n${tb(`좋아하는 ${tp.t}별 학생 수`, tp.t, [...cats, '합계'], [SN, [...cnt, sum(cnt)]])}\n${fg('g225_hg', '', tp.t, SC, cats.join('_'), cnt.map((n, i) => i === ti ? '?' : bar('○', n) + bar('·', 5 - n)).join('_'))}\n표를 보고 ○를 이용하여 그래프로 나타낼 때, ${cats[ti]} 줄(? 표시한 줄)을 바르게 표시한 것은 어느 것일까요?`, st(cnt[ti]), shuffle(range(1, 5).filter(v => v !== cnt[ti])).map(st), `${J(cats[ti], '을', '를')} 좋아하는 학생은 ${cnt[ti]}명이므로 ○를 왼쪽에서부터 ${cnt[ti]}개 그려요.`); },
    16: hgraphF(['shift', 'single', 'pm']), 17: hgraphF(['rot', 'pm', 'shift']), 18: hgraphF(['single', 'swap', 'pm']),
    19: () => { const fr = pick(['사과', '배', '감', '귤', '복숭아']); let v; do { v = sample(range(11, 39), 4).map(x => x * 10); } while (sum(v) > 1000);
      const so = v.slice().sort((x, y) => x - y), d = so[3] - so[0], G = ['가', '나', '다', '라'];
      return mk(`과수원별 ${fr} 수확량을 표로 나타낸 것이에요.\n${tb(`${fr} 수확량`, '과수원', [...G, '합계'], ['수(개)', [...v, sum(v)]])}\n가장 많이 수확한 과수원과 가장 적게 수확한 과수원의 ${fr} 수의 차는 몇 개일까요?`, `${d}개`, shuffle([so[3] - so[1], so[2] - so[0], d + 10, d - 10, d + 100, d - 100].filter(x => x > 0 && x <= 1000)).map(x => `${x}개`), `가장 많은 과수원은 ${G[v.indexOf(so[3])]}(${so[3]}개), 가장 적은 과수원은 ${G[v.indexOf(so[0])]}(${so[0]}개)예요. ${so[3]} − ${so[0]} = ${d}(개)`); },
    20: lookupF(LK1, ['운동', '악기']), 21: lookupF(LK2, ['나라', '장소']),
    22: () => { const SNK = ['새우 과자', '초코 과자', '감자 과자', '양파 과자', '옥수수 과자', '쌀과자', '젤리'], cats = sample(SNK, 5); let cnt; do { cnt = [R(8, 15), R(2, 9), R(2, 9), R(2, 9), R(2, 9)]; } while (sum(cnt) > 38);
      cnt = shuffle(cnt); const s = sum(cnt), who = pick(STU);
      return mk(`${ni(who)}네 반 학생들이 좋아하는 과자를 조사하여 나타낸 표예요.\n${tb('좋아하는 과자별 학생 수', '종류', cats.slice(0, 3), [SN, cnt.slice(0, 3)])}\n${tb('', '종류', [...cats.slice(3), '합계'], [SN, [...cnt.slice(3), s]])}\n${ni(who)}네 반 학생은 모두 몇 명일까요?`, `${s}명`, [s - 1, s + 1, s + 2, s - 2, Math.max(...cnt)].map(v => `${v}명`), `합계가 ${s}명이므로 ${ni(who)}네 반 학생은 모두 ${s}명이에요.`); },
    23: () => { const SB = ['국어', '수학', '과학', '음악', '체육', '미술', '영어'], cats = sample(SB, 5); let cnt; do { cnt = [R(8, 14), R(3, 9), R(3, 9), R(3, 9), R(3, 9)]; } while (sum(cnt) > 38);
      cnt = shuffle(cnt); const s = sum(cnt), who = pick(STU);
      return mk(`${ni(who)}네 반 학생들이 좋아하는 과목을 조사하여 나타낸 표예요.\n${tb('좋아하는 과목별 학생 수', '과목', [...cats, '합계'], [SN, [...cnt, '□']])}\n${ni(who)}네 반 학생 수는 모두 몇 명일까요?`, `${s}명`, [s + 1, s - 1, s + 2, s - 2, s - cnt[4], s - 10].filter(v => v > 0).map(v => `${v}명`), `${cnt.join(' + ')} = ${s}(명)`); },
    24: () => { const m = R(1, 2), mi = R(0, 4), { cats, view } = drinkQ('×', cs => cs.map((_, i) => i === mi ? m : R(m + 1, 4)))();
      return mk(`${view}가장 적은 학생이 좋아하는 음료수는 무엇일까요?`, cats[mi], shuffle(cats.filter((_, i) => i !== mi)), `그래프에서 ×표가 가장 적은 음료수를 찾아요. ${J(cats[mi], '이', '가')} ${m}명으로 가장 적어요.`); },
    25: () => { const ks = sample(STU, 5); let cnt; do { cnt = ks.map(() => R(1, 8)); } while (Math.max(...cnt) - Math.min(...cnt) < 2 || cnt.filter(v => v === Math.max(...cnt)).length > 1 || cnt.filter(v => v === Math.min(...cnt)).length > 1);
      const mx = Math.max(...cnt), mn = Math.min(...cnt), d = mx - mn;
      return mk(`고리 던지기를 하여 고리가 걸린 개수만큼 ○표를 하여 만든 그래프예요.\n${fg('g225_vg', '고리 던지기 성적', '개수|(개)', '이름', ks.join('_'), cnt.join('_'), '○', 8)}\n가장 많이 건 사람과 가장 적게 건 사람의 걸린 고리의 개수의 차는 얼마일까요?`, `${d}개`, [...near(d, 1, 8), mx, mn].map(v => `${v}개`), `가장 많이 건 사람: ${ks[cnt.indexOf(mx)]}(${mx}개), 가장 적게 건 사람: ${ks[cnt.indexOf(mn)]}(${mn}개) → ${mx} − ${mn} = ${d}(개)`); },
    26: () => { const G = ['가', '나', '다', '라', '마'], sp = pick(['축구', '피구', '야구', '농구']), win = sample(range(2, 8), 5), lose = win.map(v => 10 - v);
      const OK = ['팀별 이긴 횟수', '팀의 성적이 좋은 순서', '팀별 진 횟수', '팀의 성적이 나쁜 순서', '가장 많이 이긴 팀', '가장 많이 진 팀'], NO = [['성적이 가장 좋은 선수', '어떤 선수의 성적이 좋은지'], ['점수를 가장 많이 낸 선수', '어떤 선수가 점수를 많이 냈는지'], ['팀별 선수 수', '팀마다 선수가 몇 명인지'], ['경기를 한 날짜', '경기를 언제 했는지']], no = pick(NO);
      return mk(`팀별 ${sp} 성적을 나타낸 표와 그래프예요.\n${tb(`팀별 ${sp} 성적`, '팀 이름', G, ['이긴 횟수', win], ['진 횟수', lose])}\n${fg('g225_vg', '', '이긴|횟수', '팀 이름', G.join('_'), win.join('_'), '○', Math.max(...win))}\n위의 표와 그래프를 보고 알 수 없는 것은 어느 것일까요?`, no[0], sample(OK, 3), `팀별 이긴 횟수와 진 횟수를 나타낸 것이므로 ${no[1]}는 알 수 없어요.`); },
    27: () => { const { cnt, view } = drinkQ('△', cs => cs.map(() => R(1, 4)))(), s = sum(cnt);
      return mk(`${view}조사한 학생은 모두 몇 명일까요?`, `${s}명`, [s - 1, s + 1, s - 2, s + 2, s - 3].filter(v => v > 0).map(v => `${v}명`), `전체 학생 수는 표의 합계를 보면 쉽게 알 수 있어요. 합계가 ${s}명이므로 조사한 학생은 모두 ${s}명이에요.`); },
    28: conv(true, undefined, true), 29: conv(false, [1, 2], true), 30: conv(false, [0, 3], true)
  });
  const A = '자료를 보고 표로 나타내기', B = '자료를 조사하여 표로 나타내기', V = '그래프로 나타내기_세로 모양 그래프', H = '그래프로 나타내기_가로 모양 그래프', P = '표의 내용 알아보기', Gn = '그래프의 내용 알아보기', K = '자료, 표, 그래프의 편리한 점 알아보기';
  const META = { 1: [A, 95], 2: [A, 85], 3: [A, 91], 4: [A, 88], 5: [A, 92], 6: [B, 90], 7: [B, 91], 8: [B, 92], 9: [B, 90], 10: [B, 88],
    11: [V, 86], 12: [V, 90], 13: [V, 74], 14: [V, 77], 15: [H, 89], 16: [H, 86], 17: [H, 83], 18: [H, 85], 19: [P, 72], 20: [P, 91],
    21: [P, 89], 22: [P, 91], 23: [P, 89], 24: [Gn, 86], 25: [Gn, 87], 26: [Gn, 62], 27: [Gn, 93], 28: [K, 71], 29: [K, 61], 30: [K, 79] };
  return C.unit({ unit: '표와 그래프', key: '2-2-4', max: 1000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_5;
