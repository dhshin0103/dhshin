// 스쿨 go 문제 생성기 — 초3 1학기 5단원 「길이와 시간」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-1] 05. 길이와 시간」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 자·시계 그림 문제는 맨 아래 「그림으로 내는 유형」에서 그림으로 내요. 모든 수는 0~10000 안에서만 나와요 (음수·소수 없음).
const GEN_3_1_5 = (C => {
  const { R, pick, shuffle, sample, SINO, NATIVE, J, Y, NAMES, mk } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const UN = { mm: '밀리미터', cm: '센티미터', m: '미터', km: '킬로미터' };
  const GA = ['가', '나', '다', '라'], SYM = ['㉠', '㉡', '㉢', '㉣'];
  const PERM4 = (() => { const out = []; const go = (a, rest) => { if (!rest.length) out.push(a); rest.forEach((x, i) => go([...a, x], rest.filter((_, k) => k !== i))); }; go([], [0, 1, 2, 3]); return out; })();
  // 문장 4개 중 하나만 틀린(또는 하나만 맞는) 문제: 보기는 문장 그대로
  const oneBad = (q, kinds, lead) => { const as = sample(range(2, 9), 4), ks = shuffle(kinds).slice(0, 4).map((f, i) => f(as[i])), bad = ks[0];
    return mk(q, bad.f, ks.slice(1).map(k => k.t), `${lead} ${bad.fix}`); };

  // ---------- 길이 ----------
  const cmmm = (c, m) => `${c}cm ${m}mm`, kmm = (k, m) => `${k}km ${m}m`;
  const ruler = (thing, side) => { const c = R(4, 9), m = pick(range(1, 9).filter(v => v !== c)); return { c, m, txt: `${thing}의 ${side} 한쪽 끝을 자의 눈금 0에 맞추었더니, 다른 쪽 끝이 ${c}cm 눈금에서 작은 눈금 ${m}칸을 더 간 곳에 있어요.` }; };
  const LK = {
    A: (a = R(2, 9)) => { return { t: `${a}cm = ${a * 10}mm`, f: `${a}cm = ${a * 100}mm`, fix: `${a}cm = ${a * 10}mm예요.` }; },
    B: (_) => { const [a, b] = sample(range(1, 9), 2), n = a * 10 + b; return { t: `${n}mm = ${cmmm(a, b)}`, f: `${n}mm = ${cmmm(b, a)}`, fix: `${n}mm = ${a * 10}mm + ${b}mm = ${cmmm(a, b)}예요.` }; },
    C: (a = R(2, 9)) => { return { t: `${a * 10}mm = ${a}cm`, f: `${a * 10}mm = ${a * 10}cm`, fix: `${a * 10}mm = ${a}cm예요.` }; },
    D: (a = R(2, 9)) => { const b = R(1, 9), n = a * 10 + b; return { t: `${cmmm(a, b)} = ${n}mm`, f: `${cmmm(a, b)} = ${pick([a * 100 + b, a + b])}mm`, fix: `${cmmm(a, b)} = ${a * 10}mm + ${b}mm = ${n}mm예요.` }; }
  };
  const SHORT = ['500원짜리 동전 1개의 두께', '공책 표지의 두께', '쌀알 한 톨의 길이', '샤프심의 굵기', '손톱의 두께', '종이 카드 한 장의 두께', '연필심의 굵기'];
  const LONG = ['자동차의 길이', '교실 문의 높이', '새 연필의 길이', '숟가락의 길이', '우산의 길이', '책상의 높이', '버스의 길이', '운동장의 긴 쪽의 길이', '수학 교과서의 긴 쪽의 길이'];
  const unitQ = pool => () => { const [what, vals, u, why] = pick(pool), n = pick(vals);
    return mk(`「${J(what, '은', '는')} 약 ${n} □입니다.」\n□ 안에 가장 알맞은 단위는 어느 것일까요?`, u, ['mm', 'cm', 'm', 'km'].filter(v => v !== u), `${why} 그래서 ${J(what, '은', '는')} 약 ${n}${Y(u)}.`); };
  const orderQ = longFirst => () => { const n = R(1, 9), us = ['mm', 'cm', 'm', 'km'], sh = shuffle([0, 1, 2, 3]), ord = longFirst ? [3, 2, 1, 0] : [0, 1, 2, 3];
    const say = p => p.map(i => SYM[sh.indexOf(i)]).join(', '), ok = say(ord), chain = longFirst ? `${n}km > ${n}m > ${n}cm > ${n}mm` : `${n}mm < ${n}cm < ${n}m < ${n}km`;
    return mk(`${sh.map((u, i) => `${SYM[i]} ${n}${us[u]}`).join('   ')}\n길이가 ${longFirst ? '긴' : '짧은'} 것부터 순서대로 기호를 쓴 것은 어느 것일까요?`, ok, [say(ord.slice().reverse()), ...shuffle(PERM4).map(say)], `1km = 1000m, 1m = 100cm, 1cm = 10mm예요. ${chain}이므로 ${ok} 순서예요.`); };

  // ---------- 시간 ----------
  const hand = v => v % 5 === 0 ? `숫자 ${v / 5 || 12}` : `숫자 ${Math.floor(v / 5) || 12}에서 작은 눈금 ${v % 5}칸 더 간 곳`;
  const handO = v => `${hand(v)}${v % 5 === 0 ? (C.hasBat(v / 5 || 12) ? '을' : '를') : '을'}`;
  const ms = (m, s) => s ? `${m}분 ${s}초` : `${m}분`, hm = (h, m) => m ? `${h}시간 ${m}분` : `${h}시간`, hms = (h, m, s) => `${h}시간 ${m}분 ${s}초`;
  const secFix = x => `${x}초 = ${Math.floor(x / 60) * 60}초 + ${x % 60}초 = ${ms(Math.floor(x / 60), x % 60)}`;
  const TK = {
    // X초 = a분 b초
    R: (a = R(2, 9)) => { const b = R(1, 5) * 10, x = a * 60 + b, bx = pick([a * 100 + b, x + 60, x + (b <= 40 ? -10 : 10)]);
      return { t: `${x}초 = ${ms(a, b)}`, f: `${bx}초 = ${ms(a, b)}`, fix: `${bx % 60 ? secFix(bx) : `${bx}초 = ${bx / 60}분`}${bx % 60 ? '예요' : '이에요'}.` }; },
    // a분 b초 = X초
    B: (a = R(2, 9)) => { const b = R(1, 5) * 10, x = a * 60 + b, bx = pick([a * 100 + b, x + 20, x - 20]);
      return { t: `${ms(a, b)} = ${x}초`, f: `${ms(a, b)} = ${bx}초`, fix: `${ms(a, b)} = ${a * 60}초 + ${b}초 = ${x}초예요.` }; },
    // k×60초 = k분
    P: (k = R(2, 9)) => { return { t: `${k * 60}초 = ${k}분`, f: `${k * 60}초 = ${k * 6}분`, fix: `60초 = 1분이므로 ${k * 60}초 = ${k}분이에요.` }; },
    // N분 = H시간 m분
    Q: (_) => { const h = R(1, 3), m = R(1, 11) * 5, n = h * 60 + m, bn = h * 100 + m, bh = Math.floor(bn / 60), bm = bn % 60;
      return { t: `${n}분 = ${hm(h, m)}`, f: `${bn}분 = ${hm(h, m)}`, fix: bm ? `${bn}분 = ${bh * 60}분 + ${bm}분 = ${hm(bh, bm)}이에요.` : `${bn}분 = ${bh}시간이에요.` }; },
    // H시간 m분 = N분
    S: (_) => { const h = R(1, 3), m = R(1, 11) * 5, n = h * 60 + m;
      return { t: `${hm(h, m)} = ${n}분`, f: `${hm(h, m)} = ${h * 100 + m}분`, fix: `${hm(h, m)} = ${h * 60}분 + ${m}분 = ${n}분이에요.` }; }
  };
  const cmpTime = (act, verb, lo, hi, longest) => () => { const nm = sample(NAMES, 4), ts = sample(range(lo, hi).filter(v => v % 6), 4).map(v => v * 10), form = shuffle([0, 0, 1, 1]);
    const best = (longest ? Math.max : Math.min)(...ts), who = nm[ts.indexOf(best)];
    return mk(`${nm.map((n, i) => `${n}: ${form[i] ? `${ts[i]}초` : ms(Math.floor(ts[i] / 60), ts[i] % 60)}`).join('\n')}\n네 친구가 ${J(act, '을', '를')} 한 시간이에요. ${J(act, '을', '를')} 가장 ${verb} 한 친구는 누구일까요?`, who, nm.filter(n => n !== who),
      `모두 몇 분 몇 초로 나타내면 ${nm.map((n, i) => `${n} ${ms(Math.floor(ts[i] / 60), ts[i] % 60)}`).join(', ')}예요. 가장 ${verb} 한 친구는 ${Y(who)}.`); };
  const ok60 = v => v >= 1 && v <= 59;

  const T = {
    1: () => { const n = R(1, 9);
      return mk(`「${n}mm」를 바르게 읽은 것은 어느 것일까요?`, `${n} 밀리미터`, shuffle([`${n} 센티미터`, `${n} 미터`, `${n} 미리미터`, `${n} 킬로미터`, `${n} 밀리 센티미터`]), `${n}mm는 「${n} 밀리미터」라고 읽어요.`); },
    2: () => { const ok = pick(SHORT);
      return mk('길이가 1cm보다 더 짧은 것은 어느 것일까요?', ok, sample(LONG, 3), `${J(ok, '은', '는')} 1cm보다 짧아서 mm 단위로 나타내요.`); },
    3: () => { const mmN = sample(range(2, 99), 2), cmN = sample(range(2, 99), 2).map(c => [c, R(1, 9)]);
      const items = shuffle([...mmN.map(n => ({ s: `${n}mm`, r: `${n} 밀리미터`, w: [`${n} 센티미터`, `${n} 미터`] })), ...cmN.map(([c, m]) => ({ s: cmmm(c, m), r: `${c} 센티미터 ${m} 밀리미터`, w: [`${c}${m} 센티미터`, `${c} 밀리미터 ${m} 센티미터`, `${c} 센티미터 ${m} 미터`] }))]), bad = items[0];
      return mk('길이를 잘못 읽은 것은 어느 것일까요?', `${bad.s} → ${pick(bad.w)}`, items.slice(1).map(x => `${x.s} → ${x.r}`), `${bad.s}는 「${bad.r}」라고 읽어요.`); },
    4: () => { const [thing, side] = pick([['수첩', '긴 변'], ['지우개', '긴 변'], ['명함', '긴 변'], ['색종이', '한 변'], ['필통', '짧은 변'], ['카드', '긴 변']]), { c, m, txt } = ruler(thing, side);
      return mk(`${txt}\n${thing}의 ${J(side, '은', '는')} 몇 cm 몇 mm일까요?`, cmmm(c, m), [cmmm(m, c), ...shuffle([cmmm(c + 1, m), cmmm(c - 1, m), m < 9 ? cmmm(c, m + 1) : cmmm(c, m - 2), m > 1 ? cmmm(c, m - 1) : cmmm(c, m + 2)])], `${c}cm보다 ${m}mm 더 길므로 ${cmmm(c, m)}예요.`); },
    5: () => oneBad('다음 중 바르지 않은 것은 어느 것일까요?', [LK.A, LK.B, LK.C, LK.D], '1cm = 10mm예요.'),
    6: () => { const [thing, side] = pick([['스마트폰', '짧은 변'], ['계산기', '짧은 변'], ['리모컨', '짧은 변'], ['수첩', '짧은 변'], ['크레파스', '길이']]), { c, m, txt } = ruler(thing, side), f = (a, b, n) => `${a}, ${b}, ${n}`;
      return mk(`${txt}\n${thing}의 ${side}: □cm □mm = □mm\n□ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`, f(c, m, c * 10 + m), shuffle([f(c, m, c + m), f(m, c, m * 10 + c), f(c, m, c * 100 + m), f(c + 1, m, (c + 1) * 10 + m), f(c - 1, m, (c - 1) * 10 + m)]), `${c}cm보다 ${m}mm 더 길므로 ${cmmm(c, m)}예요. ${cmmm(c, m)} = ${c * 10}mm + ${m}mm = ${c * 10 + m}mm`); },
    7: () => { const n = R(1, 9), nm = sample(NAMES, 4), ok = `${n * 1000}m인 길이를 ${n}km라 쓰고 ${n} 킬로미터라고 읽어요.`;
      const lies = sample([`${n * 100}m인 길이를 ${n}km라 쓰고 ${n} 킬로미터라고 읽어요.`, `${n * 10}m인 길이를 ${n}km라 쓰고 ${n} 킬로미터라고 읽어요.`, `${n * 1000}cm인 길이를 ${n}km라 쓰고 ${n} 킬로미터라고 읽어요.`, `${n * 1000}m인 길이를 ${n}km라 쓰고 ${n} 센티미터라고 읽어요.`, `${n * 1000}m인 길이를 ${n}cm라 쓰고 ${n} 킬로미터라고 읽어요.`, `${n * 1000}mm인 길이를 ${n}km라 쓰고 ${n} 킬로미터라고 읽어요.`], 3);
      const all = shuffle([ok, ...lies]), who = nm[all.indexOf(ok)];
      return mk(`${all.map((s, i) => `${nm[i]}: ${s}`).join('\n')}\n바르게 말한 친구는 누구일까요?`, who, nm.filter(v => v !== who), `1000m = 1km예요. ${n * 1000}m인 길이를 ${n}km라 쓰고 「${n} 킬로미터」라고 읽어요.`); },
    8: () => { const n = R(1, 9), f = (k, u) => `㉠ ${k}${u}, ㉡ ${k >= 10 ? SINO[k / 10] + '십' : SINO[k]} ${UN[u]}`;
      return mk(`${n * 1000}m를 ( ㉠ )라 쓰고, 「( ㉡ )」라고 읽어요.\n㉠과 ㉡에 알맞은 말을 바르게 짝 지은 것은 어느 것일까요?`, f(n, 'km'), shuffle([f(n, 'cm'), f(n, 'mm'), f(n * 10, 'km'), `㉠ ${n}km, ㉡ ${SINO[n]} 센티미터`, `㉠ ${n}km, ㉡ ${SINO[n]} 미터`]), `1000m = 1km이므로 ${n * 1000}m를 ${n}km라 쓰고, 「${SINO[n]} 킬로미터」라고 읽어요.`); },
    9: () => { const a = R(1, 8), h = R(1, 9), t = R(1, 9), b = h * 100 + t * 10;
      return mk(`${a}km보다 ${b}m 더 긴 거리를 바르게 쓴 것은 어느 것일까요?`, kmm(a, b), shuffle([kmm(a, t * 10), kmm(a, h * 100), kmm(a + 1, h * 100), kmm(a + 1, b), kmm(a + 1, t * 10)]), `${a}km보다 ${b}m 더 긴 거리는 ${kmm(a, b)}라고 써요.`); },
    10: () => { const a = R(1, 9), b = R(1, 9) * 10;
      return mk(`${a}km보다 ${b}m 더 긴 길이를 바르게 읽은 것은 어느 것일까요?`, `${a} 킬로미터 ${b} 미터`, shuffle([`${a} 미터 ${b} 킬로미터`, `${a} 킬로미터 ${b} 킬로미터`, `${a} 미터 ${b} 미터`, `${a} 킬로미터 ${b} 센티미터`]), `${a}km보다 ${b}m 더 긴 길이는 ${kmm(a, b)}이고, 「${a} 킬로미터 ${b} 미터」라고 읽어요.`); },
    11: () => { const a = R(1, 9), b = R(1, 9), n = a * 1000 + b;
      return mk(`${n}m를 몇 km 몇 m로 바르게 바꾼 것은 어느 것일까요?`, kmm(a, b), shuffle([kmm(a * 10, b), kmm(a * 10, b * 10), kmm(a, b * 100), kmm(a, b * 10)]), `${n}m = ${a * 1000}m + ${b}m = ${a}km + ${b}m = ${kmm(a, b)}`); },
    12: () => { const a = R(1, 9), t = R(1, 9), b = t * 10, n = a * 1000 + b;
      return mk(`${n}m를 몇 km 몇 m로 바르게 바꾼 것은 어느 것일까요?`, kmm(a, b), shuffle([kmm(a, t), kmm(a, t * 100), kmm(a * 10, b), kmm(a * 10, t * 100)]), `${n}m = ${a * 1000}m + ${b}m = ${a}km + ${b}m = ${kmm(a, b)}`); },
    13: () => { const a = R(1, 9), t = R(1, 9), b = t * 10, who = pick(NAMES), place = pick(['백화점', '도서관', '박물관', '수영장', '공원', '기차역']);
      return mk(`${who}네 집에서 ${a}km보다 ${b}m 더 먼 거리에 ${J(place, '이', '가')} 있어요. ${who}네 집에서 ${place}까지의 거리를 바르게 읽은 것은 어느 것일까요?`, `${a} 킬로미터 ${b} 미터`, shuffle([`${a} 미터 ${t} 킬로미터`, `${a} 미터 ${b} 킬로미터`, `${a} 킬로미터 ${t} 미터`, `${a} 킬로미터 ${b * 10} 미터`]), `${a}km보다 ${b}m 더 먼 거리는 ${kmm(a, b)}이고, 「${a} 킬로미터 ${b} 미터」라고 읽어요.`); },
    14: () => { const vs = sample(['기차', '승용차', '버스', '지하철', '오토바이', '트럭'], 4), k = 1;
      const rows = shuffle([R(1, 9) * 10, R(1, 9) * 10, R(1, 9) * 100 + R(1, 9) * 10, R(1, 9) * 100 + R(1, 9) * 10]).map((m, i) => ({ v: vs[i], k, m, n: k * 1000 + m }));
      const bad = pick(rows), wrongN = bad.m < 100 ? pick([bad.k * 1000 + bad.m * 10, bad.k * 1000 + bad.m / 10]) : bad.k * 1000 + Math.floor(bad.m / 100) * 10 + (bad.m % 100) / 10;
      const st = (r, n) => `${J(r.v, '은', '는')} 1분 동안 ${n}m를 이동해요.`;
      return mk(`여러 교통수단이 1분 동안 움직인 거리예요.\n${rows.map(r => `${r.v}: ${kmm(r.k, r.m)}`).join('\n')}\n다음 중 잘못된 문장은 어느 것일까요?`, st(bad, wrongN), rows.filter(r => r !== bad).map(r => st(r, r.n)), `${kmm(bad.k, bad.m)} = ${bad.k * 1000}m + ${bad.m}m = ${bad.n}m이므로 ${J(bad.v, '은', '는')} 1분 동안 ${bad.n}m를 이동해요.`); },
    15: () => { const n = R(1, 9), us = ['km', 'm', 'cm', 'mm'], say = p => p.map(i => `${n}${us[i]}`).join(', '), ok = say([0, 1, 2, 3]);
      return mk('다음 중 길이가 긴 것부터 순서대로 쓴 것은 어느 것일까요?', ok, [say([3, 2, 1, 0]), ...shuffle(PERM4).map(say)], `1km = 1000m, 1m = 100cm, 1cm = 10mm예요. ${n}km > ${n}m > ${n}cm > ${n}mm`); },
    16: orderQ(false),
    17: unitQ([['공책의 두께', [4, 5, 6, 7, 8], 'mm', '공책의 두께는 1cm보다 얇아요.'], ['500원짜리 동전의 두께', [2], 'mm', '동전의 두께는 1cm보다 훨씬 얇아요.'], ['휴대 전화의 두께', [7, 8, 9], 'mm', '휴대 전화의 두께는 1cm보다 얇아요.'], ['새 연필의 길이', [17, 18, 19], 'cm', '새 연필은 한 뼘쯤 되는 길이예요.'], ['숟가락의 길이', [18, 19, 20, 21], 'cm', '숟가락은 한 뼘보다 조금 긴 길이예요.'], ['크레파스의 길이', [7, 8, 9], 'cm', '크레파스는 손가락만 한 길이예요.'], ['수학 교과서의 긴 쪽의 길이', [26, 27, 28], 'cm', '교과서의 긴 쪽은 30cm 자보다 조금 짧아요.']]),
    18: unitQ([['기차의 길이', [200, 300, 400], 'm', '기차는 운동장보다도 긴 탈것이에요.'], ['버스의 길이', [10, 11, 12], 'm', '버스는 어른 키의 여러 배만큼 길어요.'], ['교실 문의 높이', [2], 'm', '교실 문은 어른 키보다 조금 높아요.'], ['축구장의 긴 쪽의 길이', [100, 110], 'm', '축구장의 긴 쪽은 100m 달리기를 할 수 있는 길이예요.'], ['서울에서 부산까지의 거리', [390, 400], 'km', '서울에서 부산까지는 기차나 버스로 몇 시간을 가야 하는 먼 거리예요.'], ['마라톤 선수가 달리는 거리', [42], 'km', '마라톤은 두 시간 넘게 달리는 아주 먼 거리예요.'], ['비행기가 1시간 동안 날아가는 거리', [800, 900], 'km', '비행기는 아주 빨라서 1시간에 먼 도시까지 가요.']]),
    19: () => { const v = R(0, 3);
      if (v === 0) return mk('시계의 초바늘이 작은 눈금 한 칸을 가는 동안 걸리는 시간은 얼마일까요?', '1초', shuffle(['1분', '5초', '10초', '1시간', '60초']), '초바늘이 작은 눈금 한 칸을 가는 동안 걸리는 시간을 1초라고 해요.');
      if (v === 1) return mk('시계의 초바늘이 시계를 한 바퀴 도는 데 걸리는 시간은 얼마일까요?', '60초', shuffle(['1초', '5초', '12초', '30초', '1시간', '60분']), '초바늘이 시계를 한 바퀴 도는 데 걸리는 시간은 60초예요. 60초는 1분이에요.');
      if (v === 2) { const n = R(2, 9); return mk(`시계의 초바늘이 작은 눈금 ${n}칸을 가는 동안 걸리는 시간은 얼마일까요?`, `${n}초`, shuffle([`${n}분`, `${n}시간`, `${n * 5}초`, `${n * 10}초`, `${n * 5}분`]), `초바늘이 작은 눈금 한 칸을 가는 데 1초가 걸리므로 ${n}칸을 가는 데는 ${n}초가 걸려요.`); }
      const k = R(2, 11); return mk(`시계의 초바늘이 숫자 12에서 숫자 ${k}까지 가는 데 걸리는 시간은 얼마일까요?`, `${k * 5}초`, shuffle([`${k}초`, `${k}분`, `${k * 5}분`, `${k * 10}초`, `${k * 5 + 5}초`]), `숫자 12에서 숫자 ${k}까지는 작은 눈금 ${k * 5}칸이에요. 초바늘이 작은 눈금 한 칸을 가는 데 1초가 걸리므로 ${k * 5}초가 걸려요.`); },
    20: () => { const ONE = ['한쪽 눈 윙크 하기', '손뼉 한 번 치기', '눈 한 번 깜빡이기', '고개 한 번 끄덕이기', '손가락 한 번 튕기기'], MANY = ['양치질하기', '동화책 한 권 읽기', '밥 한 그릇 먹기', '운동장 한 바퀴 달리기', '머리 감기', '영화 한 편 보기', '그림 한 장 그리기', '줄넘기 100번 하기'];
      if (Math.random() < 0.6) { const ok = pick(ONE); return mk('다음 중 1초 동안 할 수 있는 일은 어느 것일까요?', ok, sample(MANY, 3), `${J(ok, '은', '는')} 1초 동안 할 수 있어요. 나머지는 1초보다 훨씬 오래 걸려요.`); }
      const ok = pick(MANY); return mk('다음 중 1초 동안 할 수 없는 일은 어느 것일까요?', ok, sample(ONE, 3), `${J(ok, '은', '는')} 1초보다 훨씬 오래 걸려요. 나머지는 1초 동안 할 수 있어요.`); },
    21: () => { const [what, lo, hi, step, u] = pick([['영화 한 편을 보는 시간', 12, 15, 10, '분'], ['점심을 먹는 시간', 4, 6, 5, '분'], ['양치질을 하는 시간', 3, 3, 1, '분'], ['하루에 잠을 자는 시간', 8, 10, 1, '시간'], ['서울에서 부산까지 버스를 타고 가는 시간', 4, 5, 1, '시간'], ['100m를 달리는 시간', 18, 22, 1, '초'], ['물 한 컵을 마시는 시간', 2, 3, 5, '초'], ['손을 씻는 시간', 3, 4, 10, '초']]), n = R(lo, hi) * step;
      return mk(`「${what}: ${n} □」\n□ 안에 알맞은 단위는 어느 것일까요?`, u, ['초', '분', '시간', '일'].filter(v => v !== u), `${J(what, '은', '는')} ${n}${u}${C.hasBat(u) ? '이' : '가'} 알맞아요.`); },
    22: () => { let h, m, s; do { h = R(1, 11); m = R(1, 59); s = R(1, 11) * 5; } while (new Set([h, m, s, s / 5]).size < 4);
      const f = (a, b, c) => `가: ${a}, 나: ${b}, 다: ${c}`;
      return mk(`시계의 짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이, 긴바늘이 ${hand(m)}, 초바늘이 ${handO(s)} 가리켜요.\n이 시각은 「가 시 나 분 다 초」예요. 가, 나, 다에 알맞은 수를 바르게 연결한 것은 어느 것일까요?`, f(h, m, s), shuffle([f(m, h, s), f(h, s, m), f(s, m, h), f(s, h, m), f(h, m, s / 5)]), `짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이에 있으므로 ${h}시, 긴바늘이 ${m}분, 초바늘이 ${s}초를 가리켜요. 시계는 ${h}시 ${m}분 ${s}초를 가리키므로 ${Y(f(h, m, s))}.`); },
    23: () => { const h = R(1, 11), m = R(1, 11) * 5, s = pick(range(6, 58).filter(v => v % 5)), f = (a, b, c) => `${a}시 ${b}분 ${c}초`;
      return mk(`시계의 짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이, 긴바늘이 ${hand(m)}, 초바늘이 ${handO(s)} 가리켜요.\n시각을 바르게 읽은 것은 어느 것일까요?`, f(h, m, s), shuffle([f(h, s, m), f(h, m, s + 1), f(h, m, s - 1), f(h + 1, m, s), f(h, m / 5, s), ...(Math.floor(s / 5) * 10 + s % 5 < 60 ? [f(h, m, Math.floor(s / 5) * 10 + s % 5)] : [])]), `짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이에 있으므로 ${h}시, 긴바늘이 숫자 ${J(m / 5, '을', '를')} 가리키므로 ${m}분, 초바늘이 숫자 ${Math.floor(s / 5)}에서 작은 눈금 ${s % 5}칸 더 간 곳을 가리키므로 ${s}초예요. 즉 ${f(h, m, s)}예요.`); },
    24: () => oneBad('다음 중 틀린 것은 어느 것일까요?', [TK.R, TK.B, TK.R, TK.B], '1분 = 60초예요.'),
    25: () => oneBad('다음 중 옳지 않은 것은 어느 것일까요?', [TK.P, TK.Q, TK.R, TK.S], '1분 = 60초, 1시간 = 60분이에요.'),
    26: cmpTime('종이접기', '짧게', 40, 59, false),
    27: cmpTime('피아노 연습', '오래', 90, 119, true),
    28: () => { const h1 = R(1, 4), h2 = R(1, 4), m1 = R(2, 40), m2 = R(2, 57 - m1), s1 = R(2, 40), s2 = R(2, 57 - s1), h = h1 + h2, m = m1 + m2, s = s1 + s2, d = v => v + 10 <= 59 ? v + 10 : v - 10;
      return mk(`${hms(h1, m1, s1)}  →(+${hms(h2, m2, s2)})→  □\n빈칸에 알맞은 시간은 어느 것일까요?`, hms(h, m, s), shuffle([hms(h, m, d(s)), hms(h, d(m), s), hms(h, d(m), d(s)), hms(h + 1, m, s), hms(h + 1, d(m), s)]), `시는 시끼리, 분은 분끼리, 초는 초끼리 더해요. ${s1}초 + ${s2}초 = ${s}초, ${m1}분 + ${m2}분 = ${m}분, ${h1}시간 + ${h2}시간 = ${h}시간이므로 ${hms(h, m, s)}예요.`); },
    29: () => { const m1 = R(5, 25), m2 = R(5, 30), s1 = R(25, 55), s2 = R(Math.max(15, 62 - s1), 58), m = m1 + m2 + 1, s = s1 + s2 - 60, d = v => v + 10 <= 59 ? v + 10 : v - 10;
      return mk(`${ms(m1, s1)} + ${ms(m2, s2)}\n시간의 덧셈을 바르게 한 것은 어느 것일까요?`, ms(m, s), shuffle([ms(m - 1, s), ms(m - 1, d(s)), ms(m, d(s)), ms(m + 1, s), ms(m + 1, d(s))]), `${s1}초 + ${s2}초 = ${s1 + s2}초 = 1분 ${s}초예요. 받아올린 1분을 더하면 1분 + ${m1}분 + ${m2}분 = ${m}분이므로 ${ms(m, s)}예요.`); },
    30: () => { const h = R(1, 5), H = h + R(2, 5), m = R(2, 57), s = R(1, 11) * 5, rh = H - h - 1, rm = 59 - m, rs = 60 - s;
      const cand = [[rh, rm + 1, rs], [rh + 1, rm, rs], [rh + 1, rm + 1, rs], [rh, rm - 10, rs], [rh, rm + 10, rs], [rh + 1, m, s]].filter(x => ok60(x[1]) && ok60(x[2])).map(x => hms(...x));
      return mk(`   ${H}시간\n− ${hms(h, m, s)}\n위 뺄셈을 바르게 계산한 것은 어느 것일까요?`, hms(rh, rm, rs), shuffle(cand), `${H}시간을 ${H - 1}시간 59분 60초로 바꾸어 계산해요. 60초 − ${s}초 = ${rs}초, 59분 − ${m}분 = ${rm}분, ${H - 1}시간 − ${h}시간 = ${rh}시간이므로 ${hms(rh, rm, rs)}예요.`); }
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 자로 잰 물건·초바늘이 있는 시계·계산 상자 그림을 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g315_ 로 시작해요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1, poly } = FIG.h;
  // 자와 물건: 물건의 왼쪽 끝은 눈금 0, 오른쪽 끝은 정확히 mm 눈금(1mm = 3.4)에 닿아요. 자는 0~8cm
  const RS = 3.4, RX = 16, RY = 80;
  const THING = { note: (x, w) => { const y = RY - 62; return `<rect x="${x}" y="${y}" width="${w}" height="62" rx="4" fill="#6fb1b5" stroke="${OL}" stroke-width="2.2"/><rect x="${f1(x + w * 0.72)}" y="${y + 1}" width="9" height="60" fill="#f5d547"/><rect x="${f1(x + w * 0.2)}" y="${y + 18}" width="${f1(w * 0.36)}" height="24" rx="3" fill="#eef7f8" stroke="${OL}" stroke-width="1.2"/>`; },
    eraser: (x, w) => { const y = RY - 40; return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="#fbd0df" stroke="${OL}" stroke-width="2.2"/><rect x="${f1(x + w * 0.3)}" y="${y}" width="${f1(w * 0.48)}" height="40" fill="#5a93cf" stroke="${OL}" stroke-width="2"/>`; },
    card: (x, w) => { const y = RY - 58; return `<rect x="${x}" y="${y}" width="${w}" height="58" rx="3" fill="#fffdf6" stroke="${OL}" stroke-width="2.2"/><circle cx="${x + 22}" cy="${y + 22}" r="10" fill="#ffd28a" stroke="${OL}" stroke-width="1.4"/><path d="M${x + 42} ${y + 17} H${f1(x + w - 14)} M${x + 42} ${y + 28} H${f1(x + w - 26)} M${x + 12} ${y + 44} H${f1(x + w - 14)}" stroke="#9aa7b8" stroke-width="2.4" stroke-linecap="round"/>`; },
    crayon: (x, w) => { const y = RY - 24, e = x + w; return poly([[e - 26, y + 3], [e - 6, y + 8], [e, y + 9], [e, y + 15], [e - 6, y + 16], [e - 26, y + 21]], '#e5484d', 2) + `<rect x="${x}" y="${y}" width="${f1(w - 26)}" height="24" rx="2" fill="#e5484d" stroke="${OL}" stroke-width="2.2"/><rect x="${x + 12}" y="${y}" width="${f1(w - 52)}" height="24" fill="#fff3d6" stroke="${OL}" stroke-width="1.6"/>`; },
    pencil: (x, w) => { const y = RY - 18, e = x + w; return poly([[e - 24, y], [e, y + 9], [e - 24, y + 18]], '#f3d9b1', 2) + poly([[e - 8, y + 6], [e, y + 9], [e - 8, y + 12]], OL, 1) + `<rect x="${x + 14}" y="${y}" width="${f1(w - 38)}" height="18" fill="#f5c542" stroke="${OL}" stroke-width="2.2"/><rect x="${x}" y="${y}" width="14" height="18" rx="3" fill="#f7a8c4" stroke="${OL}" stroke-width="2.2"/>`; },
    stick: (x, w) => { const y = RY - 20; return `<rect x="${x}" y="${y}" width="${w}" height="20" fill="#d6b17c" stroke="${OL}" stroke-width="2.2"/><path d="M${x + 10} ${y + 7} H${f1(x + w - 16)} M${x + 22} ${y + 13} H${f1(x + w - 8)}" stroke="#b98f58" stroke-width="1.4"/>`; } };
  FIG.add('g315_ruler', (kind, mm) => { mm = +mm; const w = f1(mm * RS), x1 = f1(RX + mm * RS); let t = '', n = '';
    for (let i = 0; i <= 80; i++) { const x = f1(RX + i * RS); t += `M${x} ${RY} V${RY + (i % 10 === 0 ? 16 : i % 5 === 0 ? 12 : 7)} `; if (i % 10 === 0) n += txt(x, RY + 31, i / 10, 13); }
    const guide = x => `<path d="M${x} 6 V${RY + 16}" stroke="#e5484d" stroke-width="1.1" stroke-dasharray="3 3" fill="none"/>`;
    return svg(304, 134, `<rect x="6" y="${RY}" width="292" height="46" rx="3" fill="#fff6c9" stroke="${OL}" stroke-width="2.2"/><path d="${t}" stroke="${OL}" stroke-width="1" fill="none"/>${n}${(THING[kind] || THING.stick)(RX, w)}${guide(RX)}${guide(x1)}`, 'big'); });
  // 시계 판: 숫자 1~12, 1분(1초) 눈금 60개. 바늘은 주어진 시각에 정확히 맞춰 놓아요(짧은바늘·긴바늘도 분·초만큼 조금씩 더 가요)
  const CLK = (cx, cy, r) => { const at = (deg, L) => [f1(cx + L * Math.sin(deg * Math.PI / 180)), f1(cy - L * Math.cos(deg * Math.PI / 180))];
    const ln = (a, b, sw, col) => `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
    let dial = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#8fc6ea" stroke="${OL}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="${f1(r * 0.9)}" fill="#fff" stroke="${OL}" stroke-width="1.4"/>`;
    for (let i = 0; i < 60; i++) dial += ln(at(i * 6, r * 0.9), at(i * 6, r * (i % 5 ? 0.84 : 0.79)), i % 5 ? 1 : 2, OL);
    let nums = ''; for (let k = 1; k <= 12; k++) { const p = at(k * 30, r * 0.64), fs = f1(r * 0.2); nums += txt(+p[0], +p[1] + fs * 0.36, k, fs); }
    nums = `<g stroke="#fff" stroke-width="${f1(r * 0.05)}" paint-order="stroke" stroke-linejoin="round">${nums}</g>`;   // 숫자는 바늘 위에 흰 테두리와 함께 그려요
    return { at, ln, dial, nums, dot: `<circle cx="${cx}" cy="${cy}" r="${f1(Math.max(2.6, r * 0.045))}" fill="${OL}"/>` }; };
  // 시:분:초 시계. 짧은바늘 빨강, 긴바늘 파랑, 초바늘 가느다란 초록
  FIG.add('g315_clock', (h, m, s) => { h = +h; m = +m; s = +s; const cx = 100, cy = 100, r = 94, K = CLK(cx, cy, r), hd = (h % 12) * 30 + m / 2 + s / 120, md = m * 6 + s / 10, sd = s * 6;
    return svg(200, 200, K.dial + K.ln(K.at(hd + 180, r * 0.08), K.at(hd, r * 0.44), 7, '#e5484d') + K.ln(K.at(md + 180, r * 0.1), K.at(md, r * 0.76), 4, '#1d5fbf') + K.nums + K.ln(K.at(sd + 180, r * 0.2), K.at(sd, r * 0.84), 1.8, '#0b8a4a') + K.dot, 'big'); });
  // 초바늘만 있는 시계: 처음 자리(연한 색) s1 → 나중 자리(진한 색) s2
  FIG.add('g315_sweep', (s1, s2) => { s1 = +s1; s2 = +s2; const cx = 100, cy = 100, r = 94, K = CLK(cx, cy, r), n = (s2 - s1 + 60) % 60; let arc = '';
    if (n >= 3) { const ra = r * 0.4, a = K.at(s1 * 6, ra), b = K.at(s2 * 6, ra), A = s2 * 6 * Math.PI / 180, tx = Math.cos(A), ty = Math.sin(A), nx = Math.sin(A), ny = -Math.cos(A), q = (u, v) => `${f1(+b[0] - tx * u + nx * v)} ${f1(+b[1] - ty * u + ny * v)}`;
      arc = `<path d="M${a[0]} ${a[1]} A${f1(ra)} ${f1(ra)} 0 ${n > 30 ? 1 : 0} 1 ${b[0]} ${b[1]} M${q(8, 5)} L${b[0]} ${b[1]} L${q(8, -5)}" fill="none" stroke="#d6336c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`; }
    return svg(200, 200, K.dial + K.ln([cx, cy], K.at(s1 * 6, r * 0.82), 3, '#b9c3d0') + K.nums + arc + K.ln([cx, cy], K.at(s2 * 6, r * 0.82), 3, '#e5484d') + K.dot, 'big'); });
  // 계산 상자: [a] ─(op)→ [ ? ]
  FIG.add('g315_flow', (a, op) => { const bx = (x, y, w, s, fill, st) => `<rect x="${x}" y="${y}" width="${w}" height="36" rx="6" fill="${fill}" stroke="${st}" stroke-width="2.2"/>` + (s ? txt(x + w / 2, y + 23, s, 14) : '');
    return svg(274, 116, bx(8, 70, 124, a, '#fde7d3', OL) + bx(142, 70, 124, '', '#fff', '#f08a3c') + txt(204, 95, '?', 18, '#f08a3c')
      + `<path d="M70 66 Q70 26 80 26 M194 26 Q204 26 204 62 M198 55 L204 64 L210 55" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` + bx(75, 8, 124, op, '#fde7d3', OL), 'big'); });
  const angGap = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
  // 바늘끼리 겹치지 않는 시각만 써요
  const clear = (h, m, s) => { const hd = (h % 12) * 30 + m / 2 + s / 120, md = m * 6 + s / 10, sd = s * 6; return angGap(hd, md) >= 20 && angGap(sd, md) >= 14 && angGap(sd, hd) >= 14; };
  const HANDS = '(짧은바늘은 빨간색, 긴바늘은 파란색, 가느다란 초록색 바늘은 초바늘이에요.)';
  const rulerQ = () => { const c = R(3, 7), m = pick(range(1, 9).filter(v => v !== c)); return { c, m, mm: c * 10 + m }; };
  const sideL = side => side === '길이' ? '길이를' : `${side}의 길이를`;
  Object.assign(T, {
    4: () => { const [thing, side, k] = pick([['수첩', '긴 변', 'note'], ['지우개', '긴 변', 'eraser'], ['명함', '긴 변', 'card'], ['카드', '긴 변', 'card'], ['크레파스', '길이', 'crayon'], ['연필', '길이', 'pencil']]), { c, m, mm } = rulerQ();
      return mk(`${thing}의 ${sideL(side)} 자로 재었어요. ${thing}의 ${J(side, '은', '는')} 몇 cm 몇 mm일까요?\n${fg('g315_ruler', k, mm)}`, cmmm(c, m), [cmmm(m, c), ...shuffle([cmmm(c + 1, m), cmmm(c - 1, m), m < 9 ? cmmm(c, m + 1) : cmmm(c, m - 2), m > 1 ? cmmm(c, m - 1) : cmmm(c, m + 2)])], `${thing}의 한쪽 끝이 자의 눈금 0에, 다른 쪽 끝이 ${c}cm 눈금에서 작은 눈금 ${m}칸을 더 간 곳에 있어요. ${c}cm보다 ${m}mm 더 길므로 ${cmmm(c, m)}예요.`); },
    6: () => { const [thing, side, k] = pick([['나무 막대', '길이', 'stick'], ['색연필', '길이', 'pencil'], ['크레파스', '길이', 'crayon'], ['지우개', '긴 변', 'eraser'], ['수첩', '긴 변', 'note']]), { c, m, mm } = rulerQ(), f = (a, b, n) => `${a}, ${b}, ${n}`;
      return mk(`${thing}의 ${sideL(side)} 자로 재었어요.\n${fg('g315_ruler', k, mm)}\n${thing}의 ${side}: □cm □mm = □mm\n□ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`, f(c, m, mm), shuffle([f(c, m, c + m), f(m, c, m * 10 + c), f(c, m, c * 100 + m), f(c + 1, m, (c + 1) * 10 + m), f(c - 1, m, (c - 1) * 10 + m)]), `${thing}의 한쪽 끝이 자의 눈금 0에, 다른 쪽 끝이 ${c}cm 눈금에서 작은 눈금 ${m}칸을 더 간 곳에 있어요. ${c}cm보다 ${m}mm 더 길므로 ${cmmm(c, m)}예요. ${cmmm(c, m)} = ${c * 10}mm + ${m}mm = ${mm}mm`); },
    19: () => { const v = R(0, 3), lead = '초바늘만 그린 시계예요. 초바늘이 연한 색 자리에서 진한 색 자리까지 움직였어요.';
      if (v === 1) return mk('시계의 초바늘이 시계를 한 바퀴 도는 데 걸리는 시간은 얼마일까요?', '60초', shuffle(['1초', '5초', '12초', '30초', '1시간', '60분']), '초바늘이 시계를 한 바퀴 도는 데 걸리는 시간은 60초예요. 60초는 1분이에요.');
      if (v === 0) { const s1 = R(0, 59); return mk(`${lead}\n${fg('g315_sweep', s1, (s1 + 1) % 60)}\n초바늘이 작은 눈금 한 칸을 가는 동안 걸리는 시간은 얼마일까요?`, '1초', shuffle(['1분', '5초', '10초', '1시간', '60초']), '초바늘이 작은 눈금 한 칸을 가는 동안 걸리는 시간을 1초라고 해요.'); }
      if (v === 2) { const n = R(2, 9), s1 = R(0, 11) * 5; return mk(`${lead}\n${fg('g315_sweep', s1, (s1 + n) % 60)}\n초바늘이 움직이는 데 걸린 시간은 얼마일까요?`, `${n}초`, shuffle([`${n}분`, `${n}시간`, `${n * 5}초`, `${n * 10}초`, `${n * 5}분`]), `초바늘이 숫자 ${s1 / 5 || 12}에서 작은 눈금 ${n}칸을 갔어요. 초바늘이 작은 눈금 한 칸을 가는 데 1초가 걸리므로 ${n}칸을 가는 데는 ${n}초가 걸려요.`); }
      const k = R(2, 11); return mk(`${lead}\n${fg('g315_sweep', 0, k * 5)}\n초바늘이 움직이는 데 걸린 시간은 얼마일까요?`, `${k * 5}초`, shuffle([`${k}초`, `${k}분`, `${k * 5}분`, `${k * 10}초`, `${k * 5 + 5}초`]), `초바늘이 숫자 12에서 숫자 ${k}까지 갔어요. 숫자 12에서 숫자 ${k}까지는 작은 눈금 ${k * 5}칸이에요. 초바늘이 작은 눈금 한 칸을 가는 데 1초가 걸리므로 ${k * 5}초가 걸려요.`); },
    22: () => { let h, m, s; do { h = R(1, 11); m = R(1, 59); s = R(1, 7) * 5; } while (new Set([h, m, s, s / 5]).size < 4 || !clear(h, m, s));
      const f = (a, b, c) => `가: ${a}, 나: ${b}, 다: ${c}`;
      return mk(`${fg('g315_clock', h, m, s)}\n${HANDS}\n시계가 가리키는 시각은 「가 시 나 분 다 초」예요. 가, 나, 다에 알맞은 수를 바르게 연결한 것은 어느 것일까요?`, f(h, m, s), shuffle([f(m, h, s), f(h, s, m), f(s, m, h), f(s, h, m), f(h, m, s / 5)]), `짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이에 있으므로 ${h}시, 긴바늘이 ${hand(m)}을 조금 지났으므로 ${m}분, 초바늘이 ${handO(s)} 가리키므로 ${s}초예요. 시계는 ${h}시 ${m}분 ${s}초를 가리키므로 ${Y(f(h, m, s))}.`); },
    23: () => { let h, m, s; do { h = R(1, 11); m = R(1, 11) * 5; s = pick(range(6, 34).filter(v => v % 5)); } while (!clear(h, m, s));
      const f = (a, b, c) => `${a}시 ${b}분 ${c}초`;
      return mk(`${fg('g315_clock', h, m, s)}\n${HANDS}\n시계가 가리키는 시각을 바르게 읽은 것은 어느 것일까요?`, f(h, m, s), shuffle([f(h, s, m), f(h, m, s + 1), f(h, m, s - 1), f(h + 1, m, s), f(h, m / 5, s), ...(Math.floor(s / 5) * 10 + s % 5 < 60 ? [f(h, m, Math.floor(s / 5) * 10 + s % 5)] : [])]), `짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이에 있으므로 ${h}시, 긴바늘이 숫자 ${J(m / 5, '을', '를')} 조금 지났으므로 ${m}분, 초바늘이 숫자 ${Math.floor(s / 5)}에서 작은 눈금 ${s % 5}칸 더 간 곳을 가리키므로 ${s}초예요. 즉 ${f(h, m, s)}예요.`); },
    28: () => { const h1 = R(1, 4), h2 = R(1, 4), m1 = R(2, 40), m2 = R(2, 57 - m1), s1 = R(2, 40), s2 = R(2, 57 - s1), h = h1 + h2, m = m1 + m2, s = s1 + s2, d = v => v + 10 <= 59 ? v + 10 : v - 10;
      return mk(`${fg('g315_flow', hms(h1, m1, s1), `+${hms(h2, m2, s2)}`)}\n? 에 알맞은 시간은 어느 것일까요?`, hms(h, m, s), shuffle([hms(h, m, d(s)), hms(h, d(m), s), hms(h, d(m), d(s)), hms(h + 1, m, s), hms(h + 1, d(m), s)]), `${hms(h1, m1, s1)}에 ${hms(h2, m2, s2)}를 더해요. 시는 시끼리, 분은 분끼리, 초는 초끼리 더해요. ${s1}초 + ${s2}초 = ${s}초, ${m1}분 + ${m2}분 = ${m}분, ${h1}시간 + ${h2}시간 = ${h}시간이므로 ${hms(h, m, s)}예요.`); }
  });
  const META = { 1: ['1 mm 알아보기', 90], 2: ['1 mm 알아보기', 93], 3: ['몇 cm 몇 mm', 93], 4: ['몇 cm 몇 mm', 71], 5: ['cm와 mm 단위 사이의 관계', 88], 6: ['cm와 mm 단위 사이의 관계', 69], 7: ['1 km 알아보기', 91], 8: ['1 km 알아보기', 92], 9: ['몇 km 몇 m', 84], 10: ['몇 km 몇 m', 90],
    11: ['km와 m 단위 사이의 관계', 79], 12: ['km와 m 단위 사이의 관계', 81], 13: ['km와 m 단위 사이의 관계_실생활 문제 해결하기', 87], 14: ['km와 m 단위 사이의 관계_실생활 문제 해결하기', 81], 15: ['단위가 다른 길이의 비교(km, m)', 79], 16: ['단위가 다른 길이의 비교(km, m)', 77], 17: ['알맞은 길이 단위 사용하기', 71], 18: ['알맞은 길이 단위 사용하기', 75], 19: ['1초, 60초', 91], 20: ['1초, 60초', 91],
    21: ['알맞은 시간 단위 사용하기', 88], 22: ['초 단위 시각 읽기', 88], 23: ['초 단위 시각 읽기', 83], 24: ['분과 초 사이의 관계', 80], 25: ['분과 초 사이의 관계', 84], 26: ['단위가 다른 시간의 비교', 79], 27: ['단위가 다른 시간의 비교', 71], 28: ['시간의 덧셈', 85], 29: ['시간의 덧셈', 74], 30: ['시간의 뺄셈', 66] };
  return C.unit({ unit: '길이와 시간', key: '3-1-4', max: 10000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_1_5;
