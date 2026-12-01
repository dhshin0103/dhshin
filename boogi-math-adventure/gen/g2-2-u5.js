// 스쿨 go 문제 생성기 — 초2 2학기 5단원 「표와 그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 05. 표와 그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 그림으로 된 조사 자료·표·그래프는 글줄로 옮겼어요 (표: 「딸기 4명 · …」, 그래프: 「딸기: ○○○○」).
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
    const line = f => cats.map((c, i) => `${c} ${f(cnt[i], i)}`).join(' / '), i0 = R(0, 2);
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
  const conv = (wantWrong, tIdx) => () => { const tp = pick(CV), cats = sample(tp.cats, 4), cnt = sample(range(1, 6), 4), kids = sample(STU, 5), who = kids[4], L = tp.L, Lr = J(L, '을', '를');
    const TS = [[`표를 보니까 ${L}별 학생 수를 바로 알 수 있어.`, `${L}별 학생 수는 표의 수를 보면 바로 알 수 있어요.`], [`표를 보니까 조사한 전체 학생 수를 한눈에 알 수 있어.`, '조사한 전체 학생 수는 표의 합계를 보면 한눈에 알 수 있어요.'],
      [`그래프를 보니까 가장 많은 학생이 고른 ${Lr} 한눈에 알 수 있어.`, `그래프에서는 ○가 가장 높이 올라간 ${Lr} 찾으면 가장 많은 학생이 고른 ${Lr} 한눈에 알 수 있어요.`], [`그래프를 보니까 가장 적은 학생이 고른 ${Lr} 한눈에 알 수 있어.`, `그래프에서는 ○가 가장 적은 ${Lr} 찾으면 가장 적은 학생이 고른 ${Lr} 한눈에 알 수 있어요.`]];
    const FS = [[`그래프를 보니까 조사한 전체 학생 수도 한눈에 알 수 있어.`, '조사한 전체 학생 수를 한눈에 알 수 있는 것은 그래프가 아니라 표예요.'], [`표를 보니까 누가 어떤 ${Lr} 골랐는지 알 수 있어.`, `표로는 누가 어떤 ${Lr} 골랐는지 알 수 없어요.`], [`그래프를 보니까 누가 어떤 ${Lr} 골랐는지 알 수 있어.`, `그래프로는 누가 어떤 ${Lr} 골랐는지 알 수 없어요.`]];
    let say, ans, e;
    if (wantWrong) { const f = Math.random() < 0.6 ? FS[0] : pick(FS.slice(1)), ts = sample(TS, 3); say = shuffle([[f[0], true], ...ts.map(t => [t[0], false])]); ans = kids[say.findIndex(s => s[1])]; e = `${f[1]} 그래서 잘못 설명한 어린이는 ${Y(ans)}.`; }
    else { const t = TS[pick(tIdx)]; say = shuffle([[t[0], true], ...FS.map(f => [f[0], false])]); ans = kids[say.findIndex(s => s[1])]; e = `${t[1]} 그래프로는 전체 학생 수를 한눈에 알기 어렵고, 누가 무엇을 골랐는지는 표와 그래프로 알 수 없어요. 그래서 바르게 설명한 어린이는 ${Y(ans)}.`; }
    return mk(`${ni(who)}네 모둠 학생들이 ${tp.t}${C.hasBat(tp.t) ? '을' : '를'} 조사하여 나타낸 표와 그래프예요.\n[표] ${tbl(cats, cnt, '명')}\n[그래프]\n${graph(cats, cnt, '○')}\n${say.map((s, i) => `${kids[i]}: "${s[0]}"`).join('\n')}\n표와 그래프를 보고 ${wantWrong ? '잘못' : '바르게'} 설명한 어린이는 누구일까요?`, ans, kids.slice(0, 4).filter(k => k !== ans), e); };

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
  const A = '자료를 보고 표로 나타내기', B = '자료를 조사하여 표로 나타내기', V = '그래프로 나타내기_세로 모양 그래프', H = '그래프로 나타내기_가로 모양 그래프', P = '표의 내용 알아보기', Gn = '그래프의 내용 알아보기', K = '자료, 표, 그래프의 편리한 점 알아보기';
  const META = { 1: [A, 95], 2: [A, 85], 3: [A, 91], 4: [A, 88], 5: [A, 92], 6: [B, 90], 7: [B, 91], 8: [B, 92], 9: [B, 90], 10: [B, 88],
    11: [V, 86], 12: [V, 90], 13: [V, 74], 14: [V, 77], 15: [H, 89], 16: [H, 86], 17: [H, 83], 18: [H, 85], 19: [P, 72], 20: [P, 91],
    21: [P, 89], 22: [P, 91], 23: [P, 89], 24: [Gn, 86], 25: [Gn, 87], 26: [Gn, 62], 27: [Gn, 93], 28: [K, 71], 29: [K, 61], 30: [K, 79] };
  return C.unit({ unit: '표와 그래프', key: '2-2-4', max: 1000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_5;
