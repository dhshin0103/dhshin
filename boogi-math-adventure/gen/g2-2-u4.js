// 스쿨 go 문제 생성기 — 초2 2학기 4단원 「시각과 시간」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 04. 시각과 시간」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 시계·거울에 비친 시계·달력은 그림으로 보여 줘요(맨 아래 「그림으로 내는 유형」). 글로 낸 유형은 「짧은바늘이 3과 4 사이, 긴바늘이 7」처럼 바늘 위치를 풀어 썼어요. 모든 수는 0~180 안에서만 나와요.
const GEN_2_2_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, ORD, mk } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const nx = h => h % 12 + 1, pv = h => h - 1 || 12;   // 다음 시, 이전 시
  const fmt = (h, m) => m ? `${h}시 ${m}분` : `${h}시`;
  const MIN1 = range(6, 58).filter(v => v % 5);   // 1분 단위 시각의 분 (긴바늘이 1을 지난 뒤)
  // 바늘 위치: 짧은바늘 / 긴바늘
  const hp = (h, m) => m ? `${J(h, '과', '와')} ${nx(h)} 사이` : `${h}`;
  const mp = m => m % 5 ? `${Math.floor(m / 5) || 12}에서 작은 눈금으로 ${m % 5}칸 더 간 곳` : `${m / 5 || 12}`;
  const obj = s => /\d$/.test(s) ? J(s, '을', '를') : `${s}을`;   // 「사이를/곳을/7을/2를」
  const hpO = (h, m) => m ? `${hp(h, m)}를` : J(h, '을', '를');
  const say = (h, m) => `시계의 짧은바늘이 ${hpO(h, m)}, 긴바늘이 ${obj(mp(m))} 가리켜요.`;
  const hands = (h, m) => `짧은바늘이 ${hp(h, m)}, 긴바늘이 ${mp(m)}`;
  const emo = (h, m) => m === 0 ? String.fromCodePoint(0x1F550 + h - 1) + ' ' : m === 30 ? String.fromCodePoint(0x1F55C + h - 1) + ' ' : '';
  const clock = (h, m) => `${emo(h, m)}${hands(h, m)}`;
  const hv = v => [Math.floor(v / 2), v % 2 ? 30 : 0];   // 30분 단위 값 → [시, 분]
  // 1분 단위 시각을 잘못 읽은 것들
  const misread = (h, m) => { const k = Math.floor(m / 5), r = m % 5;
    return uniq([fmt(k, (h % 12) * 5 + r), fmt(h, k + r), fmt(nx(h), m), fmt(h, k * 5), fmt(h, m + 5 > 59 ? m - 5 : m + 5)]).filter(s => s !== fmt(h, m)); };
  const who = (lead, h, m, wrongs, e) => { const nm = sample(NAMES, 4), ts = shuffle([fmt(h, m), ...wrongs.slice(0, 3)]), ok = nm[ts.indexOf(fmt(h, m))];
    return mk(`${lead}\n${nm.map((n, i) => `${n}: ${ts[i]}`).join('\n')}\n시각을 바르게 읽은 사람은 누구일까요?`, ok, nm.filter(n => n !== ok), `${e} 그래서 바르게 읽은 사람은 ${Y(ok)}.`); };

  const read1 = () => { const h = R(1, 12), m = pick(MIN1), k = Math.floor(m / 5), r = m % 5;
    return who(say(h, m), h, m, misread(h, m), `짧은바늘이 ${J(h, '과', '와')} ${nx(h)} 사이를 가리키므로 ${h}시이고, 긴바늘은 ${k}(${k * 5}분)에서 작은 눈금으로 ${r}칸 더 간 곳을 가리키므로 ${m}분이에요.`); };
  const before = () => { const h = R(2, 12), m = pick([5, 10, 15, 20]);
    return mk(`${h}시 ${m}분 전과 같은 시각은 어느 것일까요?`, fmt(h - 1, 60 - m), [fmt(h, 0), fmt(h, m), fmt(h, 60 - m), fmt(h - 1, m), fmt(h, 30)], `${m}분이 지나면 ${h}시가 되는 시각이므로 ${fmt(h - 1, 60 - m)}이에요.`); };
  const model = () => { const h = R(1, 11), m = pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 12]), k = Math.floor(m / 5), r = m % 5, L = (a, b) => `짧은바늘이 ${a}, 긴바늘이 ${b}`, btw = x => `${J(x, '과', '와')} ${nx(x)} 사이`;
    return mk(`${J(fmt(h, m), '을', '를')} 모형 시계에 바르게 나타낸 것은 어느 것일까요?`, hands(h, m), [L(btw(h), m), L(btw(m), h), L(btw(h), `${k + 1}에서 작은 눈금으로 ${r}칸 더 간 곳`), L(btw(pv(h)), mp(m))], `${J(fmt(h, m), '은', '는')} 짧은바늘이 ${J(h, '과', '와')} ${nx(h)} 사이에 있고, 긴바늘이 ${k || 12}에서 작은 눈금으로 ${r}칸 더 간 곳을 가리켜야 해요.`); };
  const ACT = [['줄넘기', '줄넘기를 했어요'], ['숙제', '숙제를 했어요'], ['책 읽기', '책을 읽었어요'], ['피아노 연습', '피아노 연습을 했어요'], ['그림 그리기', '그림을 그렸어요'], ['축구', '축구를 했어요'], ['수영', '수영을 했어요']];
  const hour1 = halfOK => () => { const s = halfOK ? R(4, 19) : 2 * R(2, 9), nm = pick(NAMES), [a, did] = pick(ACT), c = v => clock(...hv(v));
    return mk(`${J(nm, '은', '는')} 60분 동안 ${did}.\n${J(a, '을', '를')} 시작한 시각: ${c(s)}\n끝난 시각을 시계에 바르게 나타낸 것은 어느 것일까요?`, c(s + 2), [c(s), ...shuffle([c(s + 1), c(s + 3), c(s - 2), c(s + 4)])], `60분은 1시간이에요. ${fmt(...hv(s))}에서 긴바늘을 1바퀴 돌리면 ${Y(fmt(...hv(s + 2)))}.`); };
  const mirrorLead = '거울에 비친 시계를 보았어요. 거울 속에서는 숫자도 좌우로 뒤집혀 보여요.';
  const mh = h => 11 - h;   // 거울 때문에 잘못 읽은 시 (h는 1~10)
  // 달력
  const DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], G31 = [1, 3, 5, 7, 8, 10, 12], G30 = [4, 6, 9, 11], WD = '일월화수목금토';
  // 단위 바꾸기 문장: [옳은 문장, 틀린 문장, 바로잡는 해설]
  const STM = {
    hm: sub => { const b = 5 * R(1, 11), w = sub ? pick([50 + b, 70 + b]) : 100 + b; return [`1시간 ${b}분은 ${60 + b}분이에요.`, `1시간 ${b}분은 ${w}분이에요.`, `1시간 = 60분이므로 1시간 ${b}분 = 60분 + ${b}분 = ${60 + b}분이에요.`]; },
    dh: sub => { const a = R(2, 23), w = sub ? pick([22 + a, 26 + a, 23 + a]) : 10 + a; return [`1일 ${a}시간은 ${24 + a}시간이에요.`, `1일 ${a}시간은 ${w}시간이에요.`, `1일 = 24시간이므로 1일 ${a}시간 = 24시간 + ${a}시간 = ${24 + a}시간이에요.`]; },
    mo: () => { const m = pick([...G31, ...G30]), d = DAYS[m]; return [`${J(`${m}월`, '은', '는')} ${d}일까지 있어요.`, `${J(`${m}월`, '은', '는')} ${61 - d}일까지 있어요.`, `${J(`${m}월`, '은', '는')} ${d}일까지 있어요.`]; },
    wd: sub => { const w = R(2, 4), d = R(1, 6), ok = 7 * w + d, x = sub ? pick([ok + 1, ok - 1, ok + 7]) : 10 * w + d; return [`${w}주일 ${d}일은 ${ok}일이에요.`, `${w}주일 ${d}일은 ${x}일이에요.`, `1주일 = 7일이므로 ${w}주일 ${d}일 = ${Array(w).fill('7일').join(' + ')} + ${d}일 = ${ok}일이에요.`]; },
    ym: sub => { const m = R(1, 11), w = sub ? pick([10 + m, 14 + m, 13 + m]) : 10 + m; return [`1년 ${m}개월은 ${12 + m}개월이에요.`, `1년 ${m}개월은 ${w}개월이에요.`, `1년 = 12개월이므로 1년 ${m}개월 = 12개월 + ${m}개월 = ${12 + m}개월이에요.`]; }
  };
  const notRight = sub => () => { const ks = sample(Object.keys(STM), 4), bad = STM[ks[0]](sub);
    return mk('다음 중 바르지 않은 것은 어느 것일까요?', bad[1], ks.slice(1).map(k => STM[k](sub)[0]), bad[2]); };
  const nthDay = () => { const M = R(1, 12), d1 = R(1, 7), [wi, xi] = sample(range(0, 6), 2), n = R(2, 4), off = (xi - wi + 7) % 7, t = d1 + off, f = t > 7 ? t - 7 : t, ans = f + 7 * (n - 1), W = WD[wi], X = WD[xi];
    const chain = range(0, off).map(i => `${d1 + i}일(${WD[(wi + i) % 7]})`).join(' → ');
    return mk(`어느 해의 ${M}월 ${d1}일은 ${W}요일이에요. 같은 해 ${M}월의 ${ORD[n]} ${X}요일은 며칠일까요?`, `${ans}일`, uniq([ans - 7, d1 + 7 * (n - 1), ans + 7, ans - 3, ans + 3, ans - 1]).filter(v => v >= 1 && v <= DAYS[M]).map(v => `${v}일`),
      `${chain}이므로 ${t > 7 ? `${t}일과 그 7일 전인 ${f}일이 ${X}요일이에요. ` : ''}첫째 ${X}요일은 ${f}일이에요. 그래서 ${ORD[n]} ${X}요일은 ${[f, ...Array(n - 1).fill(7)].join(' + ')} = ${ans}(일)이에요.`); };

  const T = {
    1: () => { const h = R(1, 11), k = R(1, 11), nm = pick(NAMES), alt = k === 11 ? 50 : 5 * k + 5, K = J(k, '은', '는'), gap = `짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이를 가리키므로 ${h + 1}시라고 읽어야 해요.`;
      return mk(`${say(h, 5 * k)}\n${J(nm, '은', '는')} 이 시각을 「${h}시 ${k}분」이라고 잘못 읽었어요. 잘못 읽은 까닭과 바르게 읽은 시각으로 옳은 것은 어느 것일까요?`, `긴바늘이 가리키는 ${K} ${5 * k}분이라고 읽어야 해요. → ${h}시 ${5 * k}분`,
        [`${gap} → ${h + 1}시 ${k}분`, `긴바늘이 가리키는 ${K} ${alt}분이라고 읽어야 해요. → ${h}시 ${alt}분`, `${gap} → ${h + 1}시 ${5 * k}분`], `긴바늘이 가리키는 숫자가 1씩 커지면 나타내는 시각은 5분씩 커져요. 긴바늘이 ${J(k, '을', '를')} 가리키면 ${5 * k}분이므로 ${h}시 ${5 * k}분이에요.`); },
    2: () => { const h = R(1, 12), k = R(1, 11);
      return mk(`• 시계의 짧은바늘이 ${J(h, '과', '와')} ${nx(h)} 사이에 있어요.\n• 시계의 긴바늘이 ${J(k, '을', '를')} 가리키고 있어요.\n설명하는 시각은 몇 시 몇 분일까요?`, fmt(h, 5 * k), [fmt(h, k), fmt(nx(h), 5 * k), fmt(k, h), ...(h < 12 ? [fmt(k, 5 * h)] : []), fmt(nx(h), k)], `짧은바늘이 ${J(h, '과', '와')} ${nx(h)} 사이에 있고 긴바늘이 ${J(k, '을', '를')} 가리키고 있으므로 ${h}시 ${5 * k}분이에요.`); },
    3: read1, 4: read1, 5: before, 6: before, 7: model, 8: model, 9: hour1(false), 10: hour1(true),
    11: () => { const vs = sample(range(13, 35).map(v => 5 * v), 4), fm = shuffle([0, 0, 1, 1]), hm = v => v % 60 ? `${Math.floor(v / 60)}시간 ${v % 60}분` : `${v / 60}시간`, lab = vs.map((v, i) => fm[i] || v % 60 === 0 && v === 120 ? hm(v) : `${v}분`), top = vs.indexOf(Math.max(...vs));
      const conv = vs.map((v, i) => lab[i] === `${v}분` ? '' : `${lab[i]} = ${v}분`).filter(Boolean);
      return mk('다음 중 가장 긴 시간은 어느 것일까요?', lab[top], lab.filter((_, i) => i !== top), `1시간은 60분이에요. ${conv.join(', ')}이므로 가장 긴 시간은 ${Y(lab[top])}.`); },
    12: () => { const h = R(1, 11), k1 = R(0, 7), k2 = R(k1 + 3, 11), d = 5 * (k2 - k1), nm = pick(NAMES), [a] = pick(ACT.slice(1, 5));
      return mk(`${J(nm, '이', '가')} ${J(a, '을', '를')} 시작한 시각과 끝낸 시각이에요.\n시작한 시각: ${clock(h, 5 * k1)}\n끝낸 시각: ${clock(h, 5 * k2)}\n${J(a, '을', '를')} 한 시간은 몇 분일까요?`, `${d}분`, [k2 - k1, ...shuffle([d - 5, d + 5, d + 10, d - 10])].map(v => `${v}분`), `시작한 시각은 ${fmt(h, 5 * k1)}이고 끝낸 시각은 ${h}시 ${5 * k2}분이므로 ${J(a, '을', '를')} 한 시간은 ${d}분이에요.`); },
    13: () => { const h = R(1, 12), m = pick([5, 10, 15, 20]), b = pick([15, 20, 25, 30].filter(v => v > m)), ph = pv(h), pm = 60 + m - b;
      return mk(`${say(h, m)}\n이 시계가 나타내는 시각에서 ${b}분 전의 시각은 몇 시 몇 분일까요?`, fmt(ph, pm), [fmt(h, pm), fmt(h, m + b), fmt(h, b - m), fmt(h, 0), fmt(ph, m)], `시계가 나타내는 시각은 ${h}시 ${m}분이에요. ${m}분 전은 ${h}시이고, 거기서 ${b - m}분 더 전은 ${ph}시 ${pm}분이에요.`); },
    14: () => { const a = R(2, 3), b = 10 * R(1, 3), after = Math.random() < 0.5;
      if (after) { const h = R(1, 8), m = 5 * R(1, (55 - b) / 5);
        return mk(`${h}시 ${m}분에서 ${a}시간 ${b}분 후의 시각은 몇 시 몇 분일까요?`, fmt(h + a, m + b), [fmt(h + a - 1, m + b), fmt(h + a, m), fmt(h + a - 1, m), fmt(h + a + 1, m + b)], `${h}시 ${m}분 →(${a}시간 후)→ ${h + a}시 ${m}분 →(${b}분 후)→ ${h + a}시 ${m + b}분`); }
      const h = R(5, 12), m = b + 5 * R(0, (55 - b) / 5);
      return mk(`${h}시 ${m}분에서 ${a}시간 ${b}분 전의 시각은 몇 시 몇 분일까요?`, fmt(h - a, m - b), [fmt(h - a + 1, m - b), fmt(h - a, m), fmt(h - a + 1, m), fmt(h - a - 1, m - b)], `${h}시 ${m}분 →(${a}시간 전)→ ${h - a}시 ${m}분 →(${b}분 전)→ ${fmt(h - a, m - b)}`); },
    15: () => { const d = R(4, 11), s = R(2, 25 - d), ev = pick(['야구 경기', '축구 경기', '음악회', '운동회', '연극 공연', '체험 학습']), lab = v => `${Math.floor(v / 2)}바퀴${v % 2 ? ' 반' : ''}`, dur = `${Math.floor(d / 2)}시간${d % 2 ? ' 30분' : ''}`;
      return mk(`${J(ev, '을', '를')} 시작한 시각과 끝난 시각이에요.\n시작한 시각: ${clock(...hv(s))}\n끝난 시각: ${clock(...hv(s + d))}\n${J(ev, '을', '를')} 하는 동안 시계의 긴바늘은 몇 바퀴를 돌았을까요?`, lab(d), shuffle([d - 1, d + 1, d - 2, d + 2]).map(lab),
        `긴바늘은 1시간에 한 바퀴, 30분에 반 바퀴 돌아요. ${fmt(...hv(s))}부터 ${fmt(...hv(s + d))}까지는 ${dur}이므로 긴바늘은 ${J(lab(d), '을', '를')} 돌았어요.`); },
    16: () => { const h = R(1, 10), k = pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      return mk(`${mirrorLead}\n짧은바늘은 뒤집힌 숫자 ${J(h, '과', '와')} ${h + 1} 사이를, 긴바늘은 뒤집힌 숫자 ${J(k, '을', '를')} 가리켜요.\n이 시계가 나타내는 시각은 몇 시 몇 분일까요?`, fmt(h, 5 * k), [fmt(h, k), fmt(h, 60 - 5 * k), fmt(pv(h), 5 * k), fmt(mh(h), 60 - 5 * k), fmt(pv(h), k)], `거울에 비쳐도 바늘이 가리키는 숫자는 그대로예요. 짧은바늘: 숫자 ${J(h, '과', '와')} ${h + 1} 사이 → ${h}시, 긴바늘: 숫자 ${k} → ${5 * k}분. 그래서 ${h}시 ${5 * k}분이에요.`); },
    17: () => { const h = R(1, 10), m = pick(MIN1), k = Math.floor(m / 5), r = m % 5;
      return who(`${mirrorLead}\n짧은바늘은 뒤집힌 숫자 ${J(h, '과', '와')} ${h + 1} 사이를, 긴바늘은 뒤집힌 숫자 ${k}에서 ${k + 1} 쪽으로 작은 눈금 ${r}칸 더 간 곳을 가리켜요.`, h, m, uniq([fmt(mh(h), 60 - m), fmt(h, 60 - m), ...misread(h, m)]).filter(s => s !== fmt(h, m)),
        `짧은바늘: ${J(h, '과', '와')} ${h + 1} 사이 → ${h}시, 긴바늘: ${k}(${5 * k}분)에서 작은 눈금 ${r}칸 더 간 곳 → ${m}분. 시계가 나타내는 시각은 ${h}시 ${m}분이에요.`); },
    18: () => { const n = R(2, 7), per = n === 7 && Math.random() < 0.5 ? '1주일' : `${n}일`;
      return mk(`시계의 짧은바늘은 어느 한 시각부터 ${per}이 지나 다시 같은 시각이 될 때까지 모두 몇 바퀴를 돌까요?`, `${2 * n}바퀴`, [n, 2 * n + 2, 2 * n - 1, 2 * n + 1, 2 * n - 2].map(v => `${v}바퀴`), `1일은 24시간이므로 시계의 짧은바늘은 하루에 2바퀴를 돌아요. 그래서 ${per} 동안 ${2 * n}바퀴를 돌아요.`); },
    19: () => { const a = R(2, 20), b = pick(range(2, 20).filter(v => v !== a));
      const TR = [['day', '1일은 24시간이에요.'], ['short', '짧은바늘은 하루에 2바퀴 돌아요.'], ['a', `1일 ${a}시간은 ${24 + a}시간이에요.`], ['b', `${24 + b}시간은 1일 ${b}시간이에요.`], ['long', '긴바늘은 하루에 24바퀴 돌아요.']];
      const wa = pick([23 + a, 25 + a, 20 + a, 30 + a]), wb = pick([b + 1, b - 1, b + 4]);
      const FA = [['a', `1일 ${a}시간은 ${wa}시간이에요.`, `1일 ${a}시간 = 24시간 + ${a}시간 = ${24 + a}시간이에요.`], ['b', `${24 + b}시간은 1일 ${wb}시간이에요.`, `${24 + b}시간 = 24시간 + ${b}시간 = 1일 ${b}시간이에요.`],
        ['short', '짧은바늘은 하루에 1바퀴 돌아요.', '1일은 24시간이므로 짧은바늘은 하루에 2바퀴 돌아요.'], ['day', '1일은 12시간이에요.', '1일은 24시간이에요.']];
      const f = FA[pick([0, 0, 0, 1, 1, 2, 3])];
      return mk('다음 중 바르지 못한 것은 어느 것일까요?', f[1], sample(TR.filter(t => t[0] !== f[0]), 3).map(t => t[1]), f[2]); },
    20: () => { const TOD = [['새벽', 2, 5, '오전'], ['아침', 6, 9, '오전'], ['낮', 1, 4, '오후'], ['저녁', 6, 8, '오후'], ['밤', 9, 11, '오후']], f = t => { const h = R(t[1], t[2]), m = pick([0, 10, 20, 30, 40, 50]); return [t[0], fmt(h, m), t[3]]; };
      const xs = sample(TOD, 4).map(f), ok = xs[0], line = (x, right) => `${x[0]} ${x[1]} → ${right ? x[2] : (x[2] === '오전' ? '오후' : '오전')} ${x[1]}`;
      return mk('아침·낮·저녁·밤의 시각을 오전과 오후를 써서 나타냈어요. 바르게 나타낸 것은 어느 것일까요?', line(ok, true), xs.slice(1).map(x => line(x, false)), `밤 12시부터 낮 12시까지를 오전, 낮 12시부터 밤 12시까지를 오후라고 해요. ${ok[0]} ${J(ok[1], '은', '는')} ${ok[2]} ${Y(ok[1])}.`); },
    21: () => { const nm = pick(NAMES), m = 5 * R(1, 11), night = Math.random() < 0.3, base = night ? '밤' : '낮', ans = night ? '오전' : '오후', oth = night ? '오후' : '오전';
      const what = night ? pick(['잠에서 잠깐 깼어요', '창밖의 별을 보았어요', '화장실에 다녀왔어요']) : pick(['친구들과 점심을 먹었어요', '급식을 먹었어요', '도시락을 먹었어요', '점심을 먹고 양치질을 했어요']);
      return mk(`「${J(nm, '은', '는')} ${night ? '한밤중인 ' : ''}□ 12시 ${m}분에 ${what}.」\n□ 안에 알맞은 말과 그 까닭을 바르게 말한 것은 어느 것일까요?`, `${ans}, ${base} 12시가 지났기 때문이에요.`, [`${oth}, ${base} 12시가 지났기 때문이에요.`, `${oth}, 아직 ${base} 12시가 되지 않았기 때문이에요.`, `${ans}, 아직 ${base} 12시가 되지 않았기 때문이에요.`],
        night ? `밤 12시부터 낮 12시까지를 오전이라고 해요. 밤 12시가 지난 시각이므로 알맞은 말은 오전이에요.` : `낮 12시부터 밤 12시까지를 오후라고 해요. 낮 12시가 지난 시각이므로 알맞은 말은 오후예요.`); },
    22: () => { const kind = pick(['A', 'A', 'B', 'C']), u = v => `${v}시간`;
      if (kind === 'A') { const a = R(1, 11), ap = pick(['오전', '오후']);
        return mk(`오늘 ${ap} ${a}시부터 내일 ${ap} ${a}시까지는 몇 시간일까요?`, u(24), [a, 12, 2 * a, 30, 12 + a, 48].map(u), `오늘 ${ap} ${a}시부터 내일 ${ap} ${a}시까지는 하루예요. 하루는 24시간이에요.`); }
      const a = R(7, 11), b = R(1, 9), ans = 12 - a + b, B = kind === 'B', mid = B ? '낮' : '밤';
      return mk(B ? `오늘 오전 ${a}시부터 오늘 오후 ${b}시까지는 몇 시간일까요?` : `오늘 오후 ${a}시부터 내일 오전 ${b}시까지는 몇 시간일까요?`, u(ans), [Math.abs(a - b) || 24, a + b, ans + 12, ans + 1, ans - 1, 24].filter(v => v > 0).map(u),
        `${B ? '오전' : '오후'} ${a}시부터 ${mid} 12시까지 ${12 - a}시간, ${mid} 12시부터 ${B ? '오후' : '오전'} ${b}시까지 ${b}시간이에요. ${12 - a} + ${b} = ${ans}(시간)`); },
    23: () => { const n = pick(range(15, 34).filter(v => v % 7)), w = Math.floor(n / 7), d = n % 7, nm = pick(NAMES), a = pick(['드럼', '피아노', '줄넘기', '수영', '바이올린', '태권도', '리코더']), f = (x, y) => `${x}주일 ${y}일`;
      const ten = Math.floor(n / 10), one = n % 10;
      return mk(`${J(nm, '은', '는')} ${n}일 동안 매일 ${a} 연습을 했어요. ${J(nm, '이', '가')} ${a} 연습을 한 기간은 몇 주일 며칠일까요?`, f(w, d), [...(one >= 1 && one <= 6 ? [f(ten, one)] : []), ...shuffle([f(w - 1, d), f(w + 1, d), f(w, d < 6 ? d + 1 : d - 1), f(w, d > 1 ? d - 1 : d + 2), f(w - 1, d < 6 ? d + 1 : d - 1)])],
        `1주일은 7일이에요. ${n}일 = ${Array(w).fill('7일').join(' + ')} + ${d}일 = ${w}주일 ${d}일`); },
    24: () => { const HOL = [[3, 1, '삼일절'], [5, 5, '어린이날'], [6, 6, '현충일'], [8, 15, '광복절'], [10, 3, '개천절'], [10, 9, '한글날'], [12, 25, '성탄절']]; let M, D, ev;
      if (Math.random() < 0.5) [M, D, ev] = pick(HOL); else { M = R(1, 12); D = R(1, DAYS[M]); ev = `${pick(NAMES)}의 생일`; }
      const dm = DAYS[M], opts = [1, 2, 3].flatMap(k => [[k, -1], [k, 1]]).filter(([k, s]) => D + 7 * k * s >= 1 && D + 7 * k * s <= dm), [k, s] = pick(opts), ans = D + 7 * k * s, wd = pick(WD.split('')), dir = s < 0 ? '전' : '후', dirT = s < 0 ? '전은' : '후는';
      return mk(`어느 해의 ${M}월 달력에서 ${M}월 ${D}일 ${J(ev, '은', '는')} ${wd}요일이에요. ${M}월 ${D}일부터 ${k}주일 ${dirT} 며칠일까요?`, `${ans}일`, shuffle(uniq([D + 7 * (k - 1) * s, D + 7 * (k + 1) * s, D + k * s, ans + 1, ans - 1, D - 7 * k * s, ans + 3, ans - 3]).filter(v => v >= 1 && v <= dm && v !== D)).map(v => `${v}일`),
        `1주일은 7일이에요. ${k}주일 ${dirT} ${k > 1 ? `${Array(k).fill(7).join(' + ')} = ${7 * k}(일)` : '7일'} ${dir}이므로 ${D} ${s < 0 ? '−' : '+'} ${7 * k} = ${ans}(일)이에요. ${ans}일도 ${wd}요일이에요.`); },
    25: notRight(true), 26: notRight(false),
    27: () => { const base31 = Math.random() < 0.6, three = sample(base31 ? G31 : G30, 3), odd = pick(Math.random() < 0.2 ? [2] : base31 ? G30 : G31), all = [...three].sort((x, y) => x - y);
      return mk('다음 중 날수가 다른 하나는 어느 달일까요?', `${odd}월`, three.map(v => `${v}월`), `${odd}월의 날수: ${odd === 2 ? '28일 또는 29일' : `${DAYS[odd]}일`}, ${all.map(v => `${v}월`).join(', ')}의 날수: ${base31 ? 31 : 30}일`); },
    28: () => { const ok = sample(Math.random() < 0.6 ? G31 : G30, 2).sort((x, y) => x - y), f = p => `${p[0]}월, ${p[1]}월`, all = range(1, 12).flatMap(a => range(a + 1, 12).map(b => [a, b])).filter(([a, b]) => DAYS[a] !== DAYS[b]);
      const near = all.filter(([a, b]) => b - a <= 2), ws = uniq([...sample(near, 2), ...sample(all, 3)].map(f));
      return mk('날수가 같은 월끼리 짝 지은 것은 어느 것일까요?', f(ok), ws, `1월, 3월, 5월, 7월, 8월, 10월, 12월은 31일, 4월, 6월, 9월, 11월은 30일, 2월은 28일(29일)까지 있어요. ${f(ok)}은 날수가 ${DAYS[ok[0]]}일로 같아요.`); },
    29: nthDay, 30: nthDay
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 시계·거울에 비친 시계·달력 그림을 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g22_ 로 시작해요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  // 시계 판: 숫자 1~12, 1분 눈금 60개, 짧은바늘(빨강)은 분만큼 조금씩 더 가요. mir: 거울에 비친 모습(좌우로 뒤집힘)
  const face = (h, m, cx, cy, r, mir) => { h = +h; m = +m; const at = (deg, L) => [f1(cx + L * Math.sin(deg * Math.PI / 180)), f1(cy - L * Math.cos(deg * Math.PI / 180))];
    const ln = (a, b, sw, col) => `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
    let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f5c542" stroke="${OL}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.9)}" fill="#fff" stroke="${OL}" stroke-width="1.4"/>`;
    for (let i = 0; i < 60; i++) b += ln(at(i * 6, r * 0.9), at(i * 6, r * (i % 5 ? 0.84 : 0.79)), i % 5 ? 1 : 2, OL);
        const hd = (h % 12) * 30 + m / 2, md = m * 6;
    b += ln(at(hd + 180, r * 0.08), at(hd, r * 0.44), f1(Math.max(3.4, r * 0.075)), '#e5484d') + ln(at(md + 180, r * 0.1), at(md, r * 0.8), f1(Math.max(2, r * 0.04)), '#1d5fbf') + `<circle cx="${cx}" cy="${cy}" r="${f1(Math.max(2.6, r * 0.05))}" fill="${OL}"/>`;
    let nums = ''; for (let n = 1; n <= 12; n++) { const p = at(n * 30, r * 0.64), fs = f1(r * 0.2); nums += txt(+p[0], +p[1] + fs * 0.36, n, fs); }
    b += `<g stroke="#fff" stroke-width="${f1(r * 0.05)}" paint-order="stroke" stroke-linejoin="round">${nums}</g>`;   // 숫자는 바늘 위에 흰 테두리와 함께 그려 가려지지 않게 해요
    return +mir ? `<g transform="translate(${2 * cx} 0) scale(-1 1)">${b}</g>` : b; };
  // 시계 한 개. size b: 문제 글에 넣는 큰 시계, 그 밖: 보기에 넣는 시계
  FIG.add('g22_clock', (h, m, size, mir) => size === 'b' ? svg(200, 200, face(h, m, 100, 100, 94, mir), 'big') : svg(130, 130, face(h, m, 65, 65, 61, mir), 'wide'));
  // 이름표가 붙은 시계 1개 또는 2개(화살표로 이음)
  const tagc = (x, s) => `<rect x="${x - 50}" y="4" width="100" height="24" rx="8" fill="#e6f5fd" stroke="#8fc6ea" stroke-width="1.6"/>` + txt(x, 21, s, 13.5);
  FIG.add('g22_clocks', (l1, h1, m1, l2, h2, m2) => l2 === undefined ? svg(200, 172, tagc(100, l1) + face(h1, m1, 100, 102, 64), 'big')
    : svg(304, 172, tagc(70, l1) + face(h1, m1, 70, 102, 64) + tagc(234, l2) + face(h2, m2, 234, 102, 64) + '<path d="M142 102 H158 M153 95 L161 102 L153 109" fill="none" stroke="#d6336c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', 'big'));
  // 달력: M월, 1일의 요일(0 일요일 ~ 6 토요일), 날수, 표시할 날짜
  FIG.add('g22_cal', (M, first, days, D) => { first = +first; days = +days; D = +D; const cw = 34, ch = 23, x0 = 7, y0 = 28, rows = Math.ceil((first + days) / 7), W = 2 * x0 + 7 * cw, H = y0 + (rows + 1) * ch + 7, col = i => i === 0 ? '#d92d20' : i === 6 ? '#1d5fbf' : OL;
    let b = `<rect x="${x0}" y="${y0}" width="${7 * cw}" height="${(rows + 1) * ch}" fill="#fff"/><rect x="${x0}" y="${y0}" width="${7 * cw}" height="${ch}" fill="#e6eef6"/>` + txt(W / 2, 20, M + '월', 16), g = '';
    for (let i = 0; i <= 7; i++) g += `M${x0 + i * cw} ${y0} V${y0 + (rows + 1) * ch} `; for (let j = 0; j <= rows + 1; j++) g += `M${x0} ${y0 + j * ch} H${x0 + 7 * cw} `;
    b += `<path d="${g}" fill="none" stroke="${OL}" stroke-width="1.2"/>`;
    [...WD].forEach((w, i) => { b += txt(x0 + (i + 0.5) * cw, y0 + ch / 2 + 4.6, w, 13, col(i)); });
    for (let d = 1; d <= days; d++) { const k = first + d - 1, x = x0 + (k % 7 + 0.5) * cw, y = y0 + (Math.floor(k / 7) + 1.5) * ch;
      if (d === D) b += `<circle cx="${x}" cy="${y}" r="10" fill="#ffe08a" stroke="#e5484d" stroke-width="1.8"/>`;
      b += txt(x, y + 4.6, d, 13, col(k % 7)); }
    return svg(W, H, b, 'big'); });
  const ck = (h, m) => fg('g22_clock', h, m, 'w'), CK = (h, m, mir = 0) => fg('g22_clock', h, m, 'b', mir);
  const read1F = () => { const h = R(1, 12), m = pick(MIN1), k = Math.floor(m / 5), r = m % 5;
    return who(CK(h, m), h, m, misread(h, m), `짧은바늘이 ${J(h, '과', '와')} ${nx(h)} 사이를 가리키므로 ${h}시이고, 긴바늘은 ${k}(${k * 5}분)에서 작은 눈금으로 ${r}칸 더 간 곳을 가리키므로 ${m}분이에요.`); };
  const modelF = () => { const h = R(1, 11), m = pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 12]), k = Math.floor(m / 5), r = m % 5;
    return mk(`${J(fmt(h, m), '을', '를')} 모형 시계에 바르게 나타낸 것은 어느 것일까요?`, ck(h, m), [ck(h, 5 * m % 60), ck(m, 5 * h), ck(h, m + 5), ck(pv(h), m), ck(nx(h), m)],
      `${J(fmt(h, m), '은', '는')} 짧은바늘이 ${J(h, '과', '와')} ${nx(h)} 사이에 있고, 긴바늘이 ${k || 12}에서 작은 눈금으로 ${r}칸 더 간 곳을 가리켜야 해요.`); };
  const hour1F = halfOK => () => { const s = halfOK ? R(4, 19) : 2 * R(2, 9), nm = pick(NAMES), [a, did] = pick(ACT), c = v => ck(...hv(v));
    return mk(`${J(nm, '은', '는')} 60분 동안 ${did}. ${J(a, '을', '를')} 시작한 시각을 보고 끝난 시각을 바르게 나타낸 시계는 어느 것일까요?\n${fg('g22_clocks', '시작한 시각', ...hv(s))}`, c(s + 2), [c(s), ...shuffle([c(s + 1), c(s + 3), c(s - 2), c(s + 4)])],
      `60분은 1시간이에요. 시작한 시각은 ${fmt(...hv(s))}이고, ${fmt(...hv(s))}에서 긴바늘을 1바퀴 돌리면 ${Y(fmt(...hv(s + 2)))}.`); };
  Object.assign(T, {
    1: () => { const h = R(1, 11), k = R(1, 11), nm = pick(NAMES), alt = k === 11 ? 50 : 5 * k + 5, K = J(k, '은', '는'), gap = `짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이를 가리키므로 ${h + 1}시라고 읽어야 해요.`;
      return mk(`${CK(h, 5 * k)}\n${J(nm, '은', '는')} 시계를 보고 「${h}시 ${k}분」이라고 잘못 읽었어요. 잘못 읽은 까닭과 바르게 읽은 시각으로 옳은 것은 어느 것일까요?`, `긴바늘이 가리키는 ${K} ${5 * k}분이라고 읽어야 해요. → ${h}시 ${5 * k}분`,
        [`${gap} → ${h + 1}시 ${k}분`, `긴바늘이 가리키는 ${K} ${alt}분이라고 읽어야 해요. → ${h}시 ${alt}분`, `${gap} → ${h + 1}시 ${5 * k}분`], `시계의 짧은바늘은 ${J(h, '과', '와')} ${h + 1} 사이를, 긴바늘은 ${J(k, '을', '를')} 가리켜요. 긴바늘이 가리키는 숫자가 1씩 커지면 나타내는 시각은 5분씩 커져요. 긴바늘이 ${J(k, '을', '를')} 가리키면 ${5 * k}분이므로 ${h}시 ${5 * k}분이에요.`); },
    3: read1F, 4: read1F, 7: modelF, 8: modelF, 9: hour1F(false), 10: hour1F(true),
    12: () => { const h = R(1, 11), k1 = R(0, 7), k2 = R(k1 + 3, 11), d = 5 * (k2 - k1), nm = pick(NAMES), [a] = pick(ACT.slice(1, 5));
      return mk(`${J(nm, '이', '가')} ${J(a, '을', '를')} 시작한 시각과 끝낸 시각이에요. ${J(a, '을', '를')} 한 시간은 몇 분일까요?\n${fg('g22_clocks', '시작한 시각', h, 5 * k1, '끝낸 시각', h, 5 * k2)}`, `${d}분`, [k2 - k1, ...shuffle([d - 5, d + 5, d + 10, d - 10])].map(v => `${v}분`), `시작한 시각은 ${fmt(h, 5 * k1)}이고 끝낸 시각은 ${h}시 ${5 * k2}분이므로 ${J(a, '을', '를')} 한 시간은 ${d}분이에요.`); },
    13: () => { const h = R(1, 12), m = pick([5, 10, 15, 20]), b = pick([15, 20, 25, 30].filter(v => v > m)), ph = pv(h), pm = 60 + m - b;
      return mk(`${CK(h, m)}\n이 시계가 나타내는 시각에서 ${b}분 전의 시각은 몇 시 몇 분일까요?`, fmt(ph, pm), [fmt(h, pm), fmt(h, m + b), fmt(h, b - m), fmt(h, 0), fmt(ph, m)], `시계가 나타내는 시각은 ${h}시 ${m}분이에요. ${m}분 전은 ${h}시이고, 거기서 ${b - m}분 더 전은 ${ph}시 ${pm}분이에요.`); },
    15: () => { const d = R(4, 11), s = R(2, 25 - d), ev = pick(['야구 경기', '축구 경기', '음악회', '운동회', '연극 공연', '체험 학습']), lab = v => `${Math.floor(v / 2)}바퀴${v % 2 ? ' 반' : ''}`, dur = `${Math.floor(d / 2)}시간${d % 2 ? ' 30분' : ''}`;
      return mk(`${J(ev, '을', '를')} 시작한 시각과 끝난 시각이에요. ${J(ev, '을', '를')} 하는 동안 시계의 긴바늘은 몇 바퀴를 돌았을까요?\n${fg('g22_clocks', '시작한 시각', ...hv(s), '끝난 시각', ...hv(s + d))}`, lab(d), shuffle([d - 1, d + 1, d - 2, d + 2]).map(lab),
        `긴바늘은 1시간에 한 바퀴, 30분에 반 바퀴 돌아요. ${fmt(...hv(s))}부터 ${fmt(...hv(s + d))}까지는 ${dur}이므로 긴바늘은 ${J(lab(d), '을', '를')} 돌았어요.`); },
    16: () => { const h = R(1, 10), k = pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      return mk(`거울에 비친 시계예요. 이 시계가 나타내는 시각은 몇 시 몇 분일까요?\n${CK(h, 5 * k, 1)}`, fmt(h, 5 * k), [fmt(h, k), fmt(h, 60 - 5 * k), fmt(pv(h), 5 * k), fmt(mh(h), 60 - 5 * k), fmt(pv(h), k)], `거울에 비쳐도 바늘이 가리키는 숫자는 그대로예요. 짧은바늘: 숫자 ${J(h, '과', '와')} ${h + 1} 사이 → ${h}시, 긴바늘: 숫자 ${k} → ${5 * k}분. 그래서 ${h}시 ${5 * k}분이에요.`); },
    17: () => { const h = R(1, 10), m = pick(MIN1), k = Math.floor(m / 5), r = m % 5;
      return who(`거울에 비친 시계를 보고 시각을 말했어요.\n${CK(h, m, 1)}`, h, m, uniq([fmt(mh(h), 60 - m), fmt(h, 60 - m), ...misread(h, m)]).filter(s => s !== fmt(h, m)),
        `거울에 비쳐도 바늘이 가리키는 숫자는 그대로예요. 짧은바늘: ${J(h, '과', '와')} ${h + 1} 사이 → ${h}시, 긴바늘: ${k}(${5 * k}분)에서 작은 눈금 ${r}칸 더 간 곳 → ${m}분. 시계가 나타내는 시각은 ${h}시 ${m}분이에요.`); },
    24: () => { const HOL = [[3, 1, '삼일절'], [5, 5, '어린이날'], [6, 6, '현충일'], [8, 15, '광복절'], [10, 3, '개천절'], [10, 9, '한글날'], [12, 25, '성탄절']]; let M, D, ev;
      if (Math.random() < 0.5) [M, D, ev] = pick(HOL); else { M = R(1, 12); D = R(1, DAYS[M]); ev = `${pick(NAMES)}의 생일`; }
      const dm = DAYS[M], opts = [1, 2, 3].flatMap(k => [[k, -1], [k, 1]]).filter(([k, s]) => D + 7 * k * s >= 1 && D + 7 * k * s <= dm), [k, s] = pick(opts), ans = D + 7 * k * s, wi = R(0, 6), wd = WD[wi], dir = s < 0 ? '전' : '후', dirT = s < 0 ? '전은' : '후는';
      return mk(`어느 해의 ${M}월 달력이에요. ${M}월 ${D}일 ${ev}부터 ${k}주일 ${dirT} 며칠일까요?\n${fg('g22_cal', M, ((wi - (D - 1)) % 7 + 7) % 7, dm, D)}`, `${ans}일`, shuffle(uniq([D + 7 * (k - 1) * s, D + 7 * (k + 1) * s, D + k * s, ans + 1, ans - 1, D - 7 * k * s, ans + 3, ans - 3]).filter(v => v >= 1 && v <= dm && v !== D)).map(v => `${v}일`),
        `${M}월 ${D}일은 ${wd}요일이에요. 1주일은 7일이므로 ${k}주일 ${dirT} ${k > 1 ? `${Array(k).fill(7).join(' + ')} = ${7 * k}(일)` : '7일'} ${dir}이에요. ${D} ${s < 0 ? '−' : '+'} ${7 * k} = ${ans}(일)이에요. 달력에서 ${D}일의 ${k}칸 ${s < 0 ? '위' : '아래'}에 있는 날이고, ${ans}일도 ${wd}요일이에요.`); }
  });
  const META = { 1: ['5분 단위로 시각 읽기', 87], 2: ['5분 단위로 시각 읽기', 91], 3: ['1분 단위로 시각 읽기', 92], 4: ['1분 단위로 시각 읽기', 87], 5: ['몇 시 몇 분 전으로 시각 읽기', 78], 6: ['몇 시 몇 분 전으로 시각 읽기', 80], 7: ['시각을 시계에 나타내기', 88], 8: ['시각을 시계에 나타내기', 91], 9: ['1시간 알아보기', 85], 10: ['1시간 알아보기', 84],
    11: ['시간과 분 사이의 관계', 88], 12: ['걸린 시간 구하기', 84], 13: ['▲분 전의 시각 구하기', 79], 14: ['■시간 ▲분 전(후)의 시각 구하기', 87], 15: ['긴 바늘이 도는 횟수와 시간 사이의 관계', 70], 16: ['거울에 비친 시각 알아보기', 88], 17: ['거울에 비친 시각 알아보기', 86], 18: ['하루의 시간 알아보기', 72], 19: ['하루의 시간 알아보기', 79], 20: ['오전과 오후 알아보기', 78],
    21: ['오전과 오후 알아보기', 70], 22: ['오전과 오후에 걸쳐 걸린 시간 구하기', 69], 23: ['1주일 알아보기', 74], 24: ['달력 알아보기', 73], 25: ['1년 알아보기', 75], 26: ['1년 알아보기', 85], 27: ['각 달의 날수 알아보기', 76], 28: ['각 달의 날수 알아보기', 72], 29: ['조건에 맞는 날짜와 요일 구하기', 72], 30: ['조건에 맞는 날짜와 요일 구하기', 73] };
  return C.unit({ unit: '시각과 시간', key: '2-2-3', max: 180, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_4;
