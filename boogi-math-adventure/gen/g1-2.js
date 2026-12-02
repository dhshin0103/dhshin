// 스쿨 go 문제 생성기 — 초1 2학기 (22개정) 1~6단원, 단원마다 30개 유형
// 출처: 스쿨플랫 학습지 「초1 [1-2] 01. 100까지의 수 / 02. 덧셈과 뺄셈(1) / 03. 모양과 시각 / 04. 덧셈과 뺄셈(2) / 05. 규칙 찾기 / 06. 덧셈과 뺄셈(3)」 각 30문제를 유형별 틀로 바꿨어요.
// 유형 번호는 원본 문제 번호예요. 부를 때마다 수·사물·이름이 바뀌고, 모든 수는 0~100 안에서만 나와요 (음수·분수·소수 없음).
const GEN_1_2 = (C => {
  const { R, pick, shuffle, sample, SINO, NATIVE, COUNT, native2, J, Y, NAMES, THINGS, rep, mk, near } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sino2 = n => n === 100 ? '백' : (n >= 10 ? (n >= 20 ? SINO[Math.floor(n / 10)] : '') + '십' : '') + (n % 10 ? SINO[n % 10] : (n < 10 ? '영' : ''));   // 76 → 칠십육
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) && n % 10 !== 0 || !C.hasBat(n) ? '로' : '으로'}`;   // 3으로 / 4로 / 7로
  // 수를 고르는 문제: 정답 가까운 수를 오답으로
  const num = (q, ans, e, lo = 0, hi = 100, extra = []) => mk(q, ans, [...extra, ...near(ans, lo, hi), ans + 4, ans - 4, ans + 5, ans - 5].filter(v => v >= lo && v <= hi), e);
  const tri = ok => [ok.slice().reverse(), ok.map(v => v + 1), ok.map(v => v - 1), ok.slice().reverse().map(v => v + 1), ok.slice().reverse().map(v => v - 1)].filter(a => a.every(v => v >= 0)).map(a => a.join(', '));
  const FRUIT = [{ n: '사과', e: '🍎' }, { n: '귤', e: '🍊' }, { n: '딸기', e: '🍓' }, { n: '포도', e: '🍇' }, { n: '참외', e: '🍈' }, { n: '키위', e: '🥝' }, { n: '배', e: '🍐' }, { n: '복숭아', e: '🍑' }];

  // ================= 1단원: 100까지의 수 =================
  const tens = () => R(5, 9), n2 = () => { const a = R(5, 9), b = R(1, 9); return a * 10 + b; };
  const four = () => sample(range(51, 99).filter(v => v % 10 && v % 11), 4);
  const swapd = n => (n % 10) * 10 + Math.floor(n / 10);
  const tline = t => `${t * 10} - ${sino2(t * 10)} - ${native2(t * 10)}`;
  const tbad = t => { const o = pick(range(3, 9).filter(v => v !== t)); return Math.random() < 0.5 ? `${t * 10} - ${sino2(t * 10)} - ${native2(o * 10)}` : `${t * 10} - ${sino2(o * 10)} - ${native2(t * 10)}`; };
  const nline = n => `${n} - ${sino2(n)} - ${native2(n)}`;
  const nbad = n => { const t = Math.floor(n / 10), b = n % 10, o = pick(range(4, 9).filter(v => v !== t)), ob = pick(range(1, 9).filter(v => v !== b));
    return pick([`${n} - ${sino2(n)} - ${native2(o * 10 + b)}`, `${n} - ${sino2(t * 10 + ob)} - ${native2(n)}`, `${n} - ${sino2(o * 10 + b)} - ${native2(n)}`]); };
  const mixRead = n => SINO[Math.floor(n / 10)] + '십' + NATIVE[n % 10];   // 틀린 읽기: 팔십여덟
  const cmpQ = same => () => { let a, b; if (same) { const t = R(5, 9), [x, y] = sample(range(1, 9), 2); a = t * 10 + x; b = t * 10 + y; } else { const [t1, t2] = sample(range(5, 9), 2); a = t1 * 10 + R(1, 9); b = t2 * 10 + R(1, 9); }
    const big = a > b;
    return mk(`「${J(a, '은', '는')} ${b}보다 □.  →  ${a} ○ ${b}」\n□에 알맞은 말과 ○에 알맞은 기호를 바르게 짝 지은 것은 어느 것일까요?`, big ? '큽니다, >' : '작습니다, <', ['큽니다, >', '큽니다, <', '작습니다, >', '작습니다, <'], same ? `10개씩 묶음의 수가 같으므로 낱개의 수를 비교해요. ${J(a, '은', '는')} ${b}보다 ${big ? '커요' : '작아요'}. → ${a} ${big ? '>' : '<'} ${b}` : `10개씩 묶음의 수가 ${big ? '큰' : '작은'} 쪽이 더 ${big ? '커요' : '작아요'}. ${J(a, '은', '는')} ${b}보다 ${big ? '커요' : '작아요'}. → ${a} ${big ? '>' : '<'} ${b}`); };
  const bundle = () => { const a = R(5, 9), b = pick(range(1, 9).filter(v => v !== a)), n = a * 10 + b;
    return mk(`10개씩 묶음 ${a}개와 낱개 ${b}개인 수는 어느 것일까요?`, n, [b * 10 + a, a * 10, a + b, n + 10 <= 99 ? n + 10 : n - 10, n + 1], `10개씩 ${a}묶음과 낱개 ${b}개는 ${Y(n)}.`); };
  const word2num = () => { const a = R(5, 9), b = pick(range(1, 9).filter(v => v !== a)), n = a * 10 + b, o = shuffle(range(5, 9).filter(v => v !== a)), w = native2(n);
    return mk(`「${w}」${C.hasBat(w) ? '을' : '를'} 수로 바르게 나타낸 것은 어느 것일까요?`, n, [o[0] * 10 + b, o[1] * 10 + b, swapd(n), o[2] * 10 + b], `${J(native2(a * 10), '은', '는')} ${a * 10}, ${J(NATIVE[b], '은', '는')} ${Y(b)}. 그래서 ${J(w, '은', '는')} ${Y(n)}.`); };
  const story = kind => () => { const a = R(5, 9), b = pick(range(1, 9).filter(v => v !== a)), n = a * 10 + b, sw = swapd(n);
    const S = { age: [`할머니 생신 케이크에 「${n}」 초가 꽂혀 있어요. 할머니 연세를 바르게 읽은 것은 어느 것일까요?`, n2 => `할머니의 연세는 ${n2}입니다.`, native2, sino2, `나이는 「${native2(n)} 살」처럼 읽어요.`],
      addr: [`우리 학교 주소는 「희망로 ${n}」이에요. 학교 주소를 바르게 읽은 것은 어느 것일까요?`, n2 => `우리 학교 주소는 희망로 ${n2}입니다.`, sino2, native2, `주소의 수는 「${sino2(n)}」처럼 읽어요.`],
      bus: [`버스 앞에 「${n}」번이라고 쓰여 있어요. 버스 번호를 바르게 읽은 것은 어느 것일까요?`, n2 => `버스 번호는 ${n2} 번입니다.`, sino2, native2, `번호는 「${sino2(n)} 번」처럼 읽어요.`] }[kind];
    return mk(S[0], S[1](S[2](n)), [S[1](S[3](n)), S[1](S[2](sw)), S[1](S[3](sw)), S[1](mixRead(n))], `${J(n, '은', '는')} ${sino2(n)} 또는 ${J(native2(n), '이라고', '라고')} 읽어요. ${S[4]}`); };
  const parity = (two, wantOdd, notForm) => () => { const pool = two ? range(11, 49) : range(1, 9), odd = pool.filter(v => v % 2), even = pool.filter(v => v % 2 === 0);
    const ansOdd = notForm ? !wantOdd : wantOdd, ans = pick(ansOdd ? odd : even), w = sample(ansOdd ? even : odd, 3), word = wantOdd ? '홀수' : '짝수';
    return mk(`다음 중 ${word}${notForm ? '가 아닌 것' : ''}${notForm ? '은' : '는'} 어느 것일까요?`, ans, w, `짝수는 낱개의 수가 0, 2, 4, 6, 8인 수이고, 홀수는 낱개의 수가 1, 3, 5, 7, 9인 수예요. 그래서 ${word}${notForm ? '가 아닌 것은' : '는'} ${Y(ans)}.`); };
  const T1 = {
    1: () => { const ts = sample(range(1, 9), 4), bad = ts[0], b = tbad(bad); return mk('수를 잘못 읽은 것은 어느 것일까요?', b, ts.slice(1).map(tline), `${bad * 10}은 ${sino2(bad * 10)} 또는 ${J(native2(bad * 10), '이라고', '라고')} 읽어요.`); },
    2: () => { const ts = sample(range(3, 9), 4), ok = ts[0]; return mk('수를 바르게 읽은 것은 어느 것일까요?', tline(ok), uniq(ts.slice(1).map(tbad)), `${ok * 10}은 ${sino2(ok * 10)} 또는 ${J(native2(ok * 10), '이라고', '라고')} 읽어요.`); },
    3: () => { const n = R(6, 9), who = pick(['어린이', '학생', '친구']), where = pick(['운동장', '강당', '놀이터']);
      return mk(`${where}에 ${who}들이 한 줄에 10명씩 ${n}줄로 서 있어요. ${where}에 서 있는 ${who}들은 모두 몇 명일까요?`, `${n * 10}명`, shuffle([60, 70, 80, 90, 100].filter(v => v !== n * 10)).map(v => `${v}명`), `10명씩 ${n}줄은 ${n * 10}명이에요.`); },
    4: bundle, 5: bundle,
    6: () => { const a = R(5, 9), b = pick(range(1, 9).filter(v => v !== a)), n = a * 10 + b, o = pick(range(5, 9).filter(v => v !== a)), useWord = Math.random() < 0.6;
      return mk(`연필이 10자루씩 ${a}묶음과 낱개 ${b}자루 있어요. 이 수와 관계있는 것은 어느 것일까요?`, useWord ? native2(n) : sino2(n), [native2(o * 10 + b), sino2(swapd(n)) === sino2(n) ? sino2(n + 1) : sino2(swapd(n)), String(swapd(n) === n ? n + 10 : swapd(n)), native2(a * 10 + (b % 9) + 1)], `10개씩 묶음 ${a}개와 낱개 ${b}개이므로 ${Y(n)}. ${J(n, '은', '는')} ${sino2(n)} 또는 ${J(native2(n), '이라고', '라고')} 읽어요.`); },
    7: () => { const ns = four(), ok = ns[0], f = Math.random() < 0.5 ? native2 : sino2, wr = n => { const o = pick(range(51, 99).filter(v => v !== n && v % 10)); return `${n} → ${f(o)}`; };
      return mk('수를 바르게 읽은 것은 어느 것일까요?', `${ok} → ${f(ok)}`, ns.slice(1).map(wr), `${J(ok, '은', '는')} ${sino2(ok)} 또는 ${J(native2(ok), '이라고', '라고')} 읽어요.`); },
    8: () => { const ns = four(), ok = ns[0]; return mk('수를 바르게 읽은 것은 어느 것일까요?', nline(ok), ns.slice(1).map(nbad), `${J(ok, '은', '는')} ${sino2(ok)} 또는 ${J(native2(ok), '이라고', '라고')} 읽어요.`); },
    9: () => { const ns = four(), bad = ns[0], f = () => Math.random() < 0.5 ? native2 : sino2;
      return mk('다음 중 수를 잘못 읽은 것은 어느 것일까요?', `${bad} - ${mixRead(bad)}`, ns.slice(1).map(n => `${n} - ${f()(n)}`), `${J(bad, '은', '는')} ${sino2(bad)} 또는 ${J(native2(bad), '으로', '로')} 읽어야 해요.`); },
    10: () => { const ns = four().slice(0, 3), ws = ns.map((n, i) => (i % 2 ? sino2 : native2)(n)), ok = ns.join(', '), alt = i => ns.map((n, k) => k === i ? (swapd(n) !== n ? swapd(n) : n + 1) : n).join(', ');
      return mk(`${ws.join('   ')}\n위의 말을 차례대로 수로 나타낸 것은 어느 것일까요?`, ok, [alt(0), alt(1), alt(2), ns.map(n => n >= 90 ? n - 10 : n + 10).join(', ')], ws.map((w, i) => `${w} → ${ns[i]}`).join(', ') + '처럼 나타내요.'); },
    11: word2num, 12: word2num,
    13: () => { const a = R(5, 9), b = pick(range(1, 9).filter(v => v !== a)), n = a * 10 + b, t = pick([['젤리', '봉지'], ['사탕', '봉지'], ['구슬', '상자'], ['달걀', '판'], ['초콜릿', '상자']]);
      return mk(`${J(t[0], '이', '가')} 10개씩 ${a}${J(t[1], '과', '와')} 낱개 ${b}개가 있어요. ${J(t[0], '은', '는')} 모두 몇 개일까요?`, `${n}개`, [a + b, 10 + b, b * 10 + a, a * 10, 10 + a].map(v => `${v}개`), `10개씩 ${a}${J(t[1], '은', '는')} ${a * 10}개이고 낱개 ${b}개는 ${b}개이므로 ${J(t[0], '은', '는')} 모두 ${n}개예요.`); },
    14: story('age'), 15: story('addr'), 16: story('bus'),
    17: () => { const n = R(51, 98), up = Math.random() < 0.6, ans = up ? n + 1 : n - 1;
      return mk(`${n}보다 1만큼 더 ${up ? '큰' : '작은'} 수는 어느 것일까요?`, ans, [up ? n - 1 : n + 1, n + (up ? 2 : -2), n + (up ? 10 : -10), n + (up ? 3 : -3), n - 2, n + 2].filter(v => v >= 0 && v <= 100), `${n}보다 1만큼 더 ${up ? '큰' : '작은'} 수는 ${n} 바로 ${up ? '뒤' : '앞'}의 수인 ${Y(ans)}.`); },
    18: () => { const ks = sample([1, 2, 3, 4, 5, 10], 3), bad = pick([2, 3, 4, 5, 6, 7, 8]), alt = Math.random() < 0.5, say = k => `${100 - k}보다 ${k}만큼 더 큰 수`;
      const good = uniq([say(ks[0]), say(ks[1]), '10개씩 10묶음인 수', say(ks[2])]).slice(0, 3), wrong = alt ? `${100 - bad}보다 ${bad - 1}만큼 더 큰 수` : `${99 - bad}보다 ${bad}만큼 더 큰 수`;
      return mk('다음 중 100에 대한 설명으로 틀린 것은 어느 것일까요?', wrong, good, `${wrong}는 99예요. 100은 ${100 - bad}보다 ${bad}만큼 더 큰 수예요.`); },
    19: () => { const a = R(51, 97); return mk(`${J(a, '과', '와')} ${a + 2} 사이의 수는 어느 것일까요?`, a + 1, [a, a + 2, a - 1, a + 3], `${a}-${a + 1}-${a + 2}이므로 ${J(a, '과', '와')} ${a + 2} 사이의 수는 ${Y(a + 1)}.`); },
    20: cmpQ(false), 21: cmpQ(true),
    22: () => { const t = R(5, 9), [x, y] = sample(range(1, 9), 2), a = t * 10 + x, b = t * 10 + y, big = a > b, ok = `${a} ${big ? '>' : '<'} ${b}`;
      return mk(`「${J(a, '은', '는')} ${b}보다 ${big ? '큽니다' : '작습니다'}.」를 바르게 나타낸 것은 어느 것일까요?`, ok, [`${a} ${big ? '<' : '>'} ${b}`, `${b} ${big ? '>' : '<'} ${a}`, `${a} = ${b}`], `10개씩 묶음의 수가 같으므로 낱개의 수를 비교해요. ${J(x, '이', '가')} ${y}보다 ${big ? '크므로' : '작으므로'} ${a} ${big ? '>' : '<'} ${ro(b)} 나타내요.`); },
    23: parity(true, true, false), 24: parity(true, false, false),
    25: () => { const ns = sample(range(1, 49), 5), cnt = ns.filter(v => v % 2).length, odd = ns.filter(v => v % 2);
      return mk(`수: ${ns.join('   ')}\n위의 수 중에서 홀수는 모두 몇 개일까요?`, `${cnt}개`, [cnt + 1, cnt - 1, 5 - cnt, cnt + 2, cnt - 2].filter(v => v >= 0 && v <= 5).map(v => `${v}개`), cnt ? `홀수는 둘씩 짝을 지을 수 없는 수예요. 홀수는 ${odd.join(', ')}의 ${cnt}개예요.` : '모두 둘씩 짝을 지을 수 있는 짝수예요. 홀수는 0개예요.'); },
    26: parity(false, false, false), 27: parity(true, false, true), 28: parity(true, true, true), 29: parity(false, false, true), 30: parity(false, true, true)
  };
  const M1 = { 1: ['몇십 쓰고 읽기', 78], 2: ['몇십 쓰고 읽기', 89], 3: ['몇십의 실생활 문제 해결하기', 81], 4: ['몇십몇 알아보기', 91], 5: ['몇십몇 알아보기', 92], 6: ['몇십몇 알아보기', 80], 7: ['몇십몇 쓰고 읽기', 87], 8: ['몇십몇 쓰고 읽기', 69], 9: ['몇십몇 쓰고 읽기', 85], 10: ['몇십몇 쓰고 읽기', 83],
    11: ['몇십몇 쓰고 읽기', 91], 12: ['몇십몇 쓰고 읽기', 90], 13: ['몇십몇의 실생활 문제 해결하기', 83], 14: ['수를 넣어 이야기하기', 86], 15: ['수를 넣어 이야기하기', 85], 16: ['수를 넣어 이야기하기', 89], 17: ['1만큼 더 큰 수와 1만큼 더 작은 수 알아보기', 85], 18: ['100 알아보기', 82], 19: ['두 수 사이에 있는 수 알아보기', 80], 20: ['두 수의 크기 비교하기 (10개씩 묶음의 수가 다른 경우)', 71],
    21: ['두 수의 크기 비교하기 (10개씩 묶음의 수가 같은 경우)', 82], 22: ['두 수의 크기 비교하기 (10개씩 묶음의 수가 같은 경우)', 90], 23: ['짝수와 홀수 알아보기', 80], 24: ['짝수와 홀수 알아보기', 80], 25: ['짝수와 홀수 알아보기', 81], 26: ['짝수와 홀수 알아보기', 83], 27: ['짝수와 홀수 알아보기', 81], 28: ['짝수와 홀수 알아보기', 82], 29: ['짝수와 홀수 알아보기', 85], 30: ['짝수와 홀수 알아보기', 83] };

  // ================= 2단원: 덧셈과 뺄셈(1) =================
  const abc = () => { const a = R(1, 4), b = R(1, 4), c = R(1, Math.min(4, 9 - a - b)); return [a, b, c]; };
  const sub3 = () => { const a = R(6, 9), b = R(1, a - 3), c = R(1, a - b - 1); return [a, b, c, a - b - c]; };
  const ten10 = pic => () => { const a = R(1, 9), b = 10 - a, [c1, c2] = sample(['🔴', '🔵', '🟡', '🟢', '⚪'], 2);
    return num(`${pic ? `${rep(c1, a)} ${rep(c2, b)}\n` : ''}${a} + ${b} = □\n□ 안에 알맞은 수는 어느 것일까요?`, 10, `${pic ? `구슬 ${a}개와 ${b}개를 더하면 모두 10개예요. ` : `${rep('○', a)} ${rep('○', b)} → `}${a} + ${b} = 10`, 6, 14); };
  const tenBlank = front => () => { const k = R(1, 9), x = 10 - k;
    return num(`${front ? `□ + ${k}` : `${k} + □`} = 10\n□ 안에 알맞은 수는 어느 것일까요?`, x, `${J(x, '과', '와')} ${J(k, '을', '를')} 더해야 10이 돼요. → ${front ? `${x} + ${k}` : `${k} + ${x}`} = 10`, 1, 9, [k]); };
  const from10 = pic => () => { const b = R(1, 9), r = 10 - b, t = pick(THINGS.slice(0, 9));
    return num(`${pic ? `${rep(t.e, 10)}\n${t.n} 10${t.u} 중에서 ${b}${J(t.u, '을', '를')} 덜어 냈어요.\n` : ''}10 − ${b} = □\n□ 안에 알맞은 수는 어느 것일까요?`, r, pic ? `${t.n} 10${t.u} 중에서 ${b}${J(t.u, '을', '를')} 빼면 ${r}${J(t.u, '이', '가')} 남아요. 10 − ${b} = ${r}` : `${rep('○', r)}${rep('∅', b)} → 10 − ${b} = ${r}`, 0, 10, [b]); };
  const line10 = () => { const c = R(1, 8), x = 10 - c;
    return num(`수직선에서 0부터 오른쪽으로 10칸 간 다음, 다시 왼쪽으로 □칸 되돌아왔더니 ${c}에 도착했어요.\n10 − □ = ${c} 에서 □ 안에 알맞은 수는 어느 것일까요?`, x, `오른쪽으로 10칸 간 뒤 왼쪽으로 ${x}칸 되돌아오면 ${J(c, '이', '가')} 돼요. 10 − ${x} = ${c}`, 1, 9, [c]); };
  const make10 = (where, style) => () => { const a = R(1, 9), b = 10 - a, c = pick(range(1, 9).filter(v => v !== a && v !== b)), s = 10 + c, ex = where === 'front' ? `${a} + ${b} + ${c}` : `${c} + ${a} + ${b}`, t = pick(FRUIT);
    const q = style === 'pic' ? `${ex.split(' + ').map(v => rep(t.e, +v)).join('   ')}\n접시에 놓인 ${t.n}의 수의 합은 어느 것일까요?` : style === 'say' ? `${ex}\n합이 10이 되는 두 수를 먼저 더하고, 나머지 수를 다시 더하려고 해요. 세 수의 합은 얼마일까요?` : `${ex} = □\n□ 안에 알맞은 수는 어느 것일까요?`;
    return num(q, s, `합이 10이 되는 ${J(a, '과', '와')} ${J(b, '을', '를')} 먼저 더한 뒤 ${J(c, '을', '를')} 더해요. 10 + ${c} = ${s}`, 11, 19); };
  const T2 = {
    1: () => { const [a, b, c] = abc(), ts = sample(FRUIT, 3), s = a + b + c;
      return num(`${rep(ts[0].e, a)}   ${rep(ts[1].e, b)}   ${rep(ts[2].e, c)}\n과일이 모두 몇 개인지 알아보려고 해요.\n${a} + ${b} + ${c} = □ 에서 □ 안에 알맞은 수는 어느 것일까요?`, s, `${ts[0].n} ${a}개에 ${ts[1].n} ${b}개를 더한 뒤 ${ts[2].n} ${c}개를 더하면 ${s}개예요.`, 3, 12); },
    2: () => { const [a, b, c] = abc(), s1 = a + b, t = s1 + c, ok = `${s1}, ${t}, ${t}`;
      return mk(`${a} + ${b} + ${c} = □\n앞의 두 수를 먼저 더한 값, 거기에 ${J(c, '을', '를')} 더한 값, 마지막 □에 들어갈 수를 차례로 쓴 것은 어느 것일까요?`, ok, [`${s1 - 1}, ${t - 1}, ${t - 1}`, `${s1 - 1}, ${t}, ${t}`, `${s1}, ${t - 1}, ${t - 1}`, `${s1}, ${t + 1}, ${t + 1}`, `${s1 + 1}, ${t + 1}, ${t + 1}`], `${a} + ${b} = ${s1}, ${s1} + ${c} = ${t}이므로 ${a} + ${b} + ${c} = ${Y(t)}.`); },
    3: () => { const [a, b, c] = abc(), s = a + b + c; return num(`${a} + ${b} + ${c}\n위 식을 바르게 계산한 값은 얼마일까요?`, s, `${a} + ${b} + ${c} = ${a + b} + ${c} = ${s}`, 3, 12); },
    4: () => { const [a, b, c] = abc(), ts = sample(FRUIT, 3), s = a + b + c;
      return mk(`접시에 ${ts[0].n} ${a}개, ${ts[1].n} ${b}개, ${ts[2].n} ${c}개가 있어요. 과일은 모두 몇 개일까요?`, `${s}개`, near(s, 3, 12).map(v => `${v}개`), `${a} + ${b} + ${c} = ${a + b} + ${c} = ${s}(개)`); },
    5: () => { const A = [['닭', 2], ['양', 4], ['오리', 2], ['강아지', 4], ['고양이', 4], ['참새', 2], ['비둘기', 2]]; let as; do { as = sample(A, 3); } while (as.reduce((s, x) => s + x[1], 0) > 10);
      const s = as.reduce((x, y) => x + y[1], 0);
      return mk(`${as.map(x => x[0]).join(', ')}가 한 마리씩 있어요. 세 동물의 다리 수는 모두 몇 개일까요?`.replace(/([가-힣]+)가 한 마리씩/, (m, w) => `${J(w, '이', '가')} 한 마리씩`), `${s}개`, [3, s + 2, s - 2, s + 4, s - 4, s + 1].filter(v => v > 0).map(v => `${v}개`), `${as.map(x => `${x[0]}의 다리 수: ${x[1]}개`).join(', ')}. ${as.map(x => x[1]).join(' + ')} = ${s}(개)`); },
    6: () => { const [a, b, c, r] = sub3(), t = pick(THINGS.slice(0, 9));
      return num(`${rep(t.e, a)}\n${t.n} ${a}${t.u} 중에서 ${b}${J(t.u, '을', '를')} 먼저 덜어 내고, ${c}${J(t.u, '을', '를')} 더 덜어 냈어요.\n${a} − ${b} − ${c} = □ 에서 □ 안에 알맞은 수는 얼마일까요?`, r, `앞에서부터 차례로 계산해요. ${a} − ${b} − ${c} = ${a - b} − ${c} = ${r}`, 0, 9, [a - b]); },
    7: () => { const [a, b, c, r] = sub3(); return num(`${a} − ${b} − ${c} = □\n□에 알맞은 수는 어느 것일까요?`, r, `${a} − ${b} − ${c} = ${a - b} − ${c} = ${r}`, 0, 9, [a - b]); },
    8: () => { const [a, b, c, r] = sub3(); return num(`${a}  →(−${b})→  →(−${c})→  □\n빈칸에 알맞은 수는 얼마일까요?`, r, `${a} − ${b} = ${a - b}, ${a - b} − ${c} = ${r}`, 0, 9, [a - b, c]); },
    9: ten10(true), 10: ten10(true),
    11: () => { const a = R(1, 9), b = 10 - a, [t1, t2] = sample(FRUIT, 2);
      return mk(`${rep(t1.e, a)}   ${rep(t2.e, b)}\n그림을 보고, ${a} + □ = □ 의 □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${b}, 10`, uniq([b - 1, b + 1, b - 2, b + 2, b + 3, b - 3].filter(v => v >= 1 && v <= 9)).map(v => `${v}, 10`), `${t1.n} ${a}개와 ${t2.n} ${b}개를 합하면 모두 10개예요. 덧셈식으로 나타내면 ${a} + ${b} = 10이에요.`); },
    12: ten10(false), 13: ten10(false), 14: tenBlank(false), 15: tenBlank(true),
    16: () => { const k1 = R(1, 9), k2 = pick(range(1, 9).filter(v => v !== k1)), x = 10 - k1, y = 10 - k2, f = (p, q) => `(1) ${p} (2) ${q}`;
      return mk(`(1) ${k1} + □ = 10\n(2) □ + ${k2} = 10\n□ 안에 알맞은 수끼리 짝 지은 것은 어느 것일까요?`, f(x, y), [f(x, y + 1 <= 9 ? y + 1 : y - 2), f(x, y - 1 >= 1 ? y - 1 : y + 2), f(y, x), f(x + 1 <= 9 ? x + 1 : x - 1, y)], `(1) ${J(k1, '과', '와')} ${J(x, '을', '를')} 더해야 10이 돼요. (2) ${J(y, '과', '와')} ${J(k2, '을', '를')} 더해야 10이 돼요.`); },
    17: from10(true), 18: from10(true), 19: from10(true), 20: from10(false), 21: from10(false), 22: line10, 23: line10,
    24: make10('front', 'say'), 25: make10('front', 'eq'), 26: make10('back', 'eq'), 27: make10('back', 'say'), 28: make10('back', 'pic'), 29: make10('back', 'eq'),
    30: () => { const a = R(1, 8), b = pick(range(1, 8).filter(v => v !== 10 - a && v !== a)), c = 10 - a, s = 10 + b, ex = `${a} + ${b} + ${c}`;
      return mk(`${ex}\n위 식과 합이 같은 것은 어느 것일까요?`, `10 + ${b}`, uniq([a, c, b + 1, b - 1, b + 2, b - 2, b + 3]).filter(v => v >= 1 && v !== b).map(v => `10 + ${v}`), `양 끝의 두 수 ${J(a, '과', '와')} ${J(c, '을', '를')} 먼저 더하면 10이에요. ${ex} = 10 + ${b} = ${s}`); }
  };
  const M2 = { 1: ['세 수의 덧셈', 90], 2: ['세 수의 덧셈', 86], 3: ['세 수의 덧셈', 85], 4: ['세 수의 덧셈의 실생활 문제 해결하기', 92], 5: ['세 수의 덧셈의 실생활 문제 해결하기', 89], 6: ['세 수의 뺄셈', 90], 7: ['세 수의 뺄셈', 85], 8: ['세 수의 뺄셈', 84], 9: ['10이 되는 더하기', 92], 10: ['10이 되는 더하기', 91],
    11: ['10이 되는 더하기', 92], 12: ['10이 되는 더하기', 86], 13: ['10이 되는 더하기', 85], 14: ['10이 되는 더하기에서 □ 안의 수 구하기', 84], 15: ['10이 되는 더하기에서 □ 안의 수 구하기', 84], 16: ['10이 되는 더하기에서 □ 안의 수 구하기', 83], 17: ['10에서 빼기', 91], 18: ['10에서 빼기', 92], 19: ['10에서 빼기', 91], 20: ['10에서 빼기', 84],
    21: ['10에서 빼기', 84], 22: ['10에서 빼기에서 □ 안의 수 구하기', 89], 23: ['10에서 빼기에서 □ 안의 수 구하기', 88], 24: ['앞의 두 수로 10을 만들어 세 수 더하기', 90], 25: ['앞의 두 수로 10을 만들어 세 수 더하기', 85], 26: ['뒤의 두 수로 10을 만들어 세 수 더하기', 85], 27: ['뒤의 두 수로 10을 만들어 세 수 더하기', 89], 28: ['뒤의 두 수로 10을 만들어 세 수 더하기', 84], 29: ['뒤의 두 수로 10을 만들어 세 수 더하기', 85], 30: ['양 끝의 두 수로 10을 만들어 세 수 더하기', 80] };

  // ================= 3단원: 모양과 시각 =================
  const SH = { '□': ['편지 봉투', '동화책', '공책', '창문', '스케치북', '달력', '칠판', '텔레비전', '액자', '휴지 상자'], '△': ['삼각자', '옷걸이', '삼각김밥', '트라이앵글', '조각 피자', '삼각 깃발', '위험 표지판'], '○': ['탬버린', '동전', '벽시계', '접시', '훌라후프', '단추', '피자 한 판'] };
  const SK = ['□', '△', '○'], shapeOf = x => SK.find(k => SH[k].includes(x)), ALL4 = ['□ 모양', '△ 모양', '○ 모양', '☆ 모양'];
  const findShape = sh => () => { const s = sh || pick(SK), ok = pick(SH[s]), o = SK.filter(k => k !== s), w = shuffle([...sample(SH[o[0]], 2), ...sample(SH[o[1]], 2)]).slice(0, 3);
    return mk(`다음 중에서 ${s} 모양을 찾을 수 있는 물건은 어느 것일까요?`, ok, w, `${J(ok, '은', '는')} ${s} 모양이에요. ${w.map(x => `${J(x, '은', '는')} ${shapeOf(x)} 모양`).join(', ')}이에요.`); };
  const PLACE = { '거실': ['텔레비전', '벽시계', '액자', '삼각 깃발', '달력', '창문'], '교실': ['칠판', '벽시계', '삼각자', '공책', '트라이앵글', '탬버린'] };
  const whatShape = place => () => { const x = pick(PLACE[place]), s = shapeOf(x);
    return mk(`${place}에서 ${J(x, '을', '를')} 찾았어요. ${J(x, '은', '는')} 어떤 모양일까요?`, `${s} 모양`, ALL4.filter(v => v !== `${s} 모양`), `${J(x, '은', '는')} ${s} 모양이에요.`); };
  const trace = () => { const T = [['삼각김밥', '△'], ['우유갑', '□'], ['동전', '○'], ['컵', '○'], ['지우개', '□'], ['삼각자', '△'], ['필통', '□'], ['풀 뚜껑', '○']], [x, s] = pick(T);
    return mk(`${J(x, '을', '를')} 종이 위에 대고 본떠 그렸어요. 이때 생기는 모양은 어느 것일까요?`, `${s} 모양`, ALL4.filter(v => v !== `${s} 모양`), `${J(x, '을', '를')} 종이 위에 대고 그리면 ${s} 모양이 돼요.`); };
  const pointy = k => () => { const s = { 3: '△', 0: '○', 4: '□' }[k];
    return mk(`「뾰족한 부분이 ${k ? `${k}군데입니다` : '없습니다'}.」\n설명에 맞는 모양은 어느 것일까요?`, `${s} 모양`, ALL4.filter(v => v !== `${s} 모양`), `뾰족한 부분이 ${k ? `${k}군데인` : '없는'} 모양은 ${s} 모양이에요.`); };
  const unused = () => { const [u1, u2] = sample(SK, 2), miss = SK.find(k => k !== u1 && k !== u2), a = R(1, 6), b = R(1, 6), pic = pick(['꽃', '로봇', '집', '나비', '자동차', '물고기']);
    return mk(`${u1} 모양 ${a}개와 ${u2} 모양 ${b}개로 ${pic} 그림을 꾸몄어요. 그림을 만드는 데 쓰이지 않은 모양은 어느 것일까요?`, `${miss} 모양`, [`${u1} 모양`, `${u2} 모양`, '세 모양을 모두 사용했어요'], `${u1} 모양이 ${a}개, ${u2} 모양이 ${b}개예요. ${miss} 모양은 쓰이지 않았어요.`); };
  const stick = tool => () => mk(`${tool}처럼 곧은 것을 이어 붙여서 모양을 만들 때, 만들 수 없는 모양은 어느 것일까요?`, '○ 모양', ['△ 모양', '□ 모양', pick(['◇ 모양', '뾰족한 부분이 4군데인 모양', '뾰족한 부분이 3군데인 모양'])], `○ 모양에는 곧은 선이 없으므로 ${ro2(tool)} 만들 수 없어요.`);
  const ro2 = w => `${w}${C.hasBat(w) && !/[ㄹ]/.test(w) && ((w.charCodeAt(w.length - 1) - 0xAC00) % 28 !== 8) ? '으로' : '로'}`;
  // 시각: h시 또는 h시 30분
  const tl = (h, half) => `${h}시${half ? ' 30분' : ''}`, th = (h, half) => half ? `짧은바늘이 ${J(h, '과', '와')} ${h % 12 + 1} 사이, 긴바늘이 6` : `짧은바늘이 ${h}, 긴바늘이 12`;
  const te = (h, half) => String.fromCodePoint((half ? 0x1F55C : 0x1F550) + h - 1), tv = (h, half) => h * 2 + (half ? 1 : 0);
  const readClock = () => { const h = R(1, 11), half = Math.random() < 0.8;
    return mk(`${te(h, half)} 시계의 ${th(h, half)}${half ? '을' : '를'} 가리켜요. 시각을 바르게 읽은 것은 어느 것일까요?`, tl(h, half), [tl(h, !half), tl(h + 1, half), tl(h + 1, !half), tl(half ? 6 : 12, true), tl(h - 1 || 12, half)], half ? `긴바늘이 6을 가리키므로 몇 시 30분이고, 짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이에 있으므로 ${tl(h, true)}이에요.` : `긴바늘이 12를 가리키므로 몇 시이고, 짧은바늘이 ${J(h, '을', '를')} 가리키므로 ${tl(h, false)}예요.`); };
  const activ = () => { const acts = sample(['운동하기', '책 읽기', '청소하기', '심부름 다녀오기', '텔레비전 보기', '숙제하기', '그림 그리기'], 4), ts = sample(range(2, 23), 4).map(v => [Math.floor(v / 2) || 12, v % 2 === 1]), bad = R(0, 3);
    const verb = { '운동하기': '운동을 했습니다', '책 읽기': '책을 읽었습니다', '청소하기': '청소를 했습니다', '심부름 다녀오기': '심부름을 다녀왔습니다', '텔레비전 보기': '텔레비전을 봤습니다', '숙제하기': '숙제를 했습니다', '그림 그리기': '그림을 그렸습니다' };
    const wrongT = ts[bad][1] ? tl(ts[bad][0] === 12 ? 6 : 12, true) === tl(...ts[bad]) ? tl(ts[bad][0], false) : tl(6, true) === tl(...ts[bad]) ? tl(ts[bad][0] % 12 + 1, true) : tl(ts[bad][0] % 12 + 1, true) : tl(12, true);
    const st = acts.map((a, i) => `${i === bad ? wrongT : tl(...ts[i])}에 ${verb[a]}.`);
    return mk(`${acts.map((a, i) => `${a}: ${te(...ts[i])} ${th(...ts[i])}`).join('\n')}\n시계를 보고 오늘 한 일에 대한 설명으로 옳지 않은 것은 어느 것일까요?`, st[bad], st.filter((_, i) => i !== bad), `${acts[bad]}의 시각은 ${tl(...ts[bad])}${ts[bad][1] ? '이에요' : '예요'}.`); };
  const order = (what, first, lo, hi) => () => { const nm = sample(NAMES, 3), ts = sample(range(lo, hi), 3).map(v => [Math.floor(v / 2), v % 2 === 1]), idx = [0, 1, 2].sort((x, y) => tv(...ts[x]) - tv(...ts[y])), ok = idx.map(i => nm[i]).join(', ');
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => nm[i]).join(', ')).filter(s => s !== ok);
    return mk(`${nm.map((n, i) => `${n}: ${te(...ts[i])} ${th(...ts[i])}`).join('\n')}\n세 친구가 ${what} 시각이에요. ${first} 순서대로 이름을 바르게 쓴 것은 어느 것일까요?`, ok, shuffle(perms), `${what} 시각은 ${nm.map((n, i) => `${n}: ${tl(...ts[i])}`).join(', ')}이므로 ${ok} 순서예요.`); };
  const between = () => { const lo = R(2, 14), span = R(4, 6), hi = lo + span, inside = R(lo + 1, hi - 1), f = v => [Math.floor(v / 2) || 12, v % 2 === 1], outs = sample(range(2, 23).filter(v => v < lo || v > hi), 3);
    const all = shuffle([inside, ...outs]);
    return mk(`${all.map((v, i) => `${'가나다라'[i]}: ${te(...f(v))} ${th(...f(v))}`).join('\n')}\n다음 중 ${J(tl(...f(lo)), '과', '와')} ${tl(...f(hi))} 사이의 시각을 나타내는 시계는 어느 것일까요?`, '가나다라'[all.indexOf(inside)], '가나다라'.split('').filter((_, i) => i !== all.indexOf(inside)), `${all.map((v, i) => `${'가나다라'[i]}: ${tl(...f(v))}`).join(', ')}. ${J(tl(...f(lo)), '과', '와')} ${tl(...f(hi))} 사이의 시각은 ${tl(...f(inside))}${f(inside)[1] ? '이에요' : '예요'}.`); };
  const T3 = {
    1: findShape('□'), 2: findShape('△'), 3: findShape('○'), 4: whatShape('거실'), 5: whatShape('교실'),
    6: () => { const TB = { '네모 접시': '□', '과자 상자': '□', '식빵': '□', '냅킨': '□', '조각 피자': '△', '삼각김밥': '△', '조각 케이크': '△', '동그란 접시': '○', '피자 한 판': '○', '쿠키': '○', '호떡': '○' }, shapeOf = x => TB[x], items = sample(Object.keys(TB), 4), cnt = s => items.filter(x => shapeOf(x) === s).length, nm = sample(NAMES, 4), tS = pick(SK);
      const has = SK.filter(s => cnt(s) > 0), no = SK.filter(s => cnt(s) === 0), truth = `${tS} 모양이 ${cnt(tS) ? `${cnt(tS)}개 있어` : '없어'}.`;
      const lies = shuffle([...has.map(s => `${s} 모양이 없어.`), ...no.map(s => `${s} 모양이 있어.`), ...SK.filter(s => s !== tS || true).map(s => `${s} 모양이 ${cnt(s) + 1}개 있어.`)]).filter(v => v !== truth);
      const ls = uniq(lies).slice(0, 3), all = [truth, ...ls];
      return mk(`식탁 위에 ${items.join(', ')}가 있어요.\n${all.map((s, i) => `${nm[i]}: ${s}`).sort(() => Math.random() - 0.5).join('\n')}\n식탁 위의 물건을 보고 바르게 이야기한 친구는 누구일까요?`.replace(/([가-힣 ]+)가 있어요\./, (m, w) => `${J(w, '이', '가')} 있어요.`), nm[0], nm.slice(1), `${items.map(x => `${x}(${shapeOf(x)})`).join(', ')}이므로 □ 모양 ${cnt('□')}개, △ 모양 ${cnt('△')}개, ○ 모양 ${cnt('○')}개예요.`); },
    7: trace, 8: trace,
    9: () => { const xs = sample([...SH['□'], ...SH['△'], ...SH['○']], 4), ok = xs[0], bad = x => `${x} - ${pick(SK.filter(k => k !== shapeOf(x)))} 모양`;
      return mk('물건과 모양을 알맞게 짝 지은 것은 어느 것일까요?', `${ok} - ${shapeOf(ok)} 모양`, xs.slice(1).map(bad), `${J(ok, '은', '는')} ${shapeOf(ok)} 모양이에요. ${xs.slice(1).map(x => `${J(x, '은', '는')} ${shapeOf(x)} 모양`).join(', ')}이에요.`); },
    10: pointy(3), 11: pointy(0), 12: pointy(4), 13: unused, 14: unused,
    15: () => { const tgt = pick(SK), row = shuffle([...Array(R(1, 5)).fill(tgt), ...Array(R(1, 3)).fill(SK.filter(k => k !== tgt)[0]), ...Array(R(1, 3)).fill(SK.filter(k => k !== tgt)[1])]), c = row.filter(x => x === tgt).length, col = pick(['노란색', '파란색', '초록색']);
      return mk(`${row.join(' ')}\n${tgt} 모양은 ${ro2(col)} 칠하려고 해요. ${ro2(col)} 칠해야 할 ${tgt} 모양은 몇 개일까요?`, `${c}개`, near(c, 0, 9).map(v => `${v}개`), `${tgt} 모양만 골라 세어 보면 ${c}개예요.`); },
    16: () => { const n = [R(1, 3), R(2, 4), R(1, 3)], row = shuffle(SK.flatMap((s, i) => Array(n[i]).fill(s))), f = a => `□ ${a[0]}개, △ ${a[1]}개, ○ ${a[2]}개`;
      return mk(`${row.join(' ')}\n□ 모양, △ 모양, ○ 모양은 각각 몇 개씩일까요?`, f(n), [f([n[0] + 1, n[1], n[2]]), f([n[0], n[1] + 1, n[2]]), f([n[0], n[1] - 1, n[2] + 1]), f([n[0] + 1, n[1] - 1, n[2]]), f([n[0], n[1], n[2] + 1])], `모양별로 표시하며 세어 보면 ${f(n)}예요.`); },
    17: stick('성냥개비'), 18: stick(pick(['수수깡', '빨대', '나무젓가락'])),
    19: () => mk(`□ 모양 색종이를 점선을 따라 한 번 오렸어요. △ 모양이 만들어지는 것은 어느 것일까요?`, pick(['한 꼭짓점에서 마주 보는 꼭짓점까지 비스듬히 오리기', '왼쪽 위 꼭짓점에서 오른쪽 아래 꼭짓점까지 오리기']), ['가운데를 위에서 아래로 곧게 오리기', '가운데를 왼쪽에서 오른쪽으로 곧게 오리기', '한쪽 변과 나란하게 곧게 오리기'], '꼭짓점에서 마주 보는 꼭짓점까지 오리면 △ 모양 2개가 만들어져요. 나머지는 모두 □ 모양이 만들어져요.'),
    20: () => mk('□ 모양 색종이를 점선을 따라 잘랐어요. 만들어지는 모양이 나머지 셋과 다른 것은 어느 것일까요?', pick(['가로와 세로로 한 번씩 곧게 잘라 네 조각 만들기', '가운데를 위에서 아래로 곧게 자르기']), ['한 꼭짓점에서 마주 보는 꼭짓점까지 자르기', '한 꼭짓점에서 마주 보는 변 쪽으로 비스듬히 여러 번 자르기', '마주 보는 꼭짓점끼리 두 번 잘라 네 조각 만들기'], '곧게 가로·세로로 자르면 □ 모양이 만들어지고, 나머지는 모두 △ 모양이 만들어져요.'),
    21: () => { const n = R(2, 4); return mk(`□ 모양 색종이 ${n}장을 각각 한 꼭짓점에서 마주 보는 꼭짓점까지 한 번씩 잘랐어요. △ 모양은 모두 몇 개 만들어질까요?`, `${2 * n}개`, [n, 2 * n + 1, 2 * n - 1, 2 * n + 2, n + 1].map(v => `${v}개`), `색종이 1장을 자르면 △ 모양이 2개 만들어져요. ${Array(n).fill(2).join(' + ')} = ${2 * n}(개)`); },
    22: readClock, 23: readClock,
    24: () => { const h = R(1, 11), half = Math.random() < 0.8;
      return mk(`${tl(h, half)}${half ? '을' : '를'} 모형 시계에 바르게 나타낸 것은 어느 것일까요?`, th(h, half), [th(h + 1, half), th(h, !half), th(h - 1 || 12, half), th(half ? 6 : 12, true)], `${tl(h, half)} → ${th(h, half)}${half ? '을' : '를'} 가리켜야 해요.`); },
    25: activ, 26: activ, 27: order('잠자리에 든', '일찍 잠자리에 든', 16, 21), 28: order('아침에 일어난', '가장 먼저 일어난', 12, 18), 29: between, 30: between
  };
  const M3 = { 1: ['여러 가지 모양 찾기', 90], 2: ['여러 가지 모양 찾기', 90], 3: ['여러 가지 모양 찾기', 91], 4: ['모양을 찾아 설명하기', 90], 5: ['모양을 찾아 설명하기', 78], 6: ['모양을 찾아 설명하기', 76], 7: ['여러 가지 모양 알아보기', 85], 8: ['여러 가지 모양 알아보기', 88], 9: ['여러 가지 모양 알아보기', 81], 10: ['여러 가지 모양의 특징 알아보기', 89],
    11: ['여러 가지 모양의 특징 알아보기', 89], 12: ['여러 가지 모양의 특징 알아보기', 89], 13: ['만들어진 모양을 보고 이용한 모양 찾기', 86], 14: ['만들어진 모양을 보고 이용한 모양 찾기', 87], 15: ['만들어진 모양을 보고 이용한 모양의 수 구하기', 80], 16: ['만들어진 모양을 보고 이용한 모양의 수 구하기', 69], 17: ['성냥개비로 만든 모양 알아보기', 76], 18: ['성냥개비로 만든 모양 알아보기', 77], 19: ['색종이로 만든 모양 알아보기', 84], 20: ['색종이로 만든 모양 알아보기', 77],
    21: ['색종이로 만든 모양 알아보기', 80], 22: ['몇 시 30분 알아보기', 87], 23: ['몇 시 30분 알아보기', 90], 24: ['몇 시 30분 알아보기', 91], 25: ['시각 읽기의 실생활 문제 해결하기', 78], 26: ['시각 읽기의 실생활 문제 해결하기', 77], 27: ['시각의 순서 알아보기', 72], 28: ['시각의 순서 알아보기', 70], 29: ['시각과 시각 사이의 시각 구하기', 67], 30: ['시각과 시각 사이의 시각 구하기', 66] };

  // ===== 3단원 그림으로 내는 유형 (원본 학습지처럼 물건·꾸민 그림·색종이·시계를 그림으로 보여 줘요. 그림 이름은 g12_ 로 시작해요) =====
  {
    const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, poly, txt, OL, reg, ptsOf } = FIG.h;
    const ci = (x, y, r, f = '#fff', sw = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${OL}" stroke-width="${sw}"/>`;
    const rc = (x, y, w, h, f = '#fff', sw = 2.4, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    const ln = (x1, y1, x2, y2, sw = 2, c = OL, extra = '') => `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linecap="round" ${extra}/>`;
    const pa = (d, f = 'none', sw = 2, c = OL) => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const gt = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
    const dots = (ps, r, f) => ps.map(([x, y]) => ci(x, y, r, f, 1.2)).join('');
    // ---- 시계 (긴바늘: 파란색, 12 또는 6. 짧은바늘: 빨간색, 「몇 시 30분」이면 두 수의 한가운데)
    const clockBody = (h, half) => { let b = ci(50, 50, 46, '#fff', 3);
      for (let i = 1; i <= 12; i++) { const t = i * Math.PI / 6; b += ln(50 + 42.5 * Math.sin(t), 50 - 42.5 * Math.cos(t), 50 + 45 * Math.sin(t), 50 - 45 * Math.cos(t), 1.6) + txt(50 + 35.5 * Math.sin(t), 50 - 35.5 * Math.cos(t) + 3.6, i, 10); }
      const a = ((+h % 12) + (+half ? 0.5 : 0)) * Math.PI / 6, m = +half ? Math.PI : 0;
      return b + ln(50, 50, 50 + 27 * Math.sin(m), 50 - 27 * Math.cos(m), 2.6, '#1d5fbf') + ln(50, 50, 50 + 17 * Math.sin(a), 50 - 17 * Math.cos(a), 4.4, '#e5484d') + `<circle cx="50" cy="50" r="3.2" fill="${OL}"/>`; };
    FIG.add('g12_clock', (h, half, cls = '', label = '') => label ? svg(100, 120, txt(50, 14, label, 14) + gt(0, 20, 1, clockBody(h, half)), cls) : svg(100, 100, clockBody(h, half), cls));
    // 이름표가 붙은 시계 여러 개 (2개씩 줄지어요). 인수: 이름, 시, 30분(0/1) …
    FIG.add('g12_clocks', (...a) => { const n = a.length / 3, rows = Math.ceil(n / 2); let b = '';
      for (let i = 0; i < n; i++) b += gt(6 + (i % 2) * 114, 4 + Math.floor(i / 2) * 126, 1, txt(50, 13, a[i * 3], 12) + gt(0, 19, 1, clockBody(a[i * 3 + 1], a[i * 3 + 2])));
      return svg(226, rows * 126 + 2, b, 'big'); });
    // ---- 물건 (100×100 칸)
    const TH = {
      env: ['편지 봉투', '□', () => rc(10, 24, 80, 54, '#fff') + rc(70, 31, 13, 15, '#f7a8c4', 1.6) + ln(22, 52, 56, 52, 1.8) + ln(22, 62, 48, 62, 1.8)],
      book: ['동화책', '□', () => rc(22, 10, 56, 80, '#a48fd6') + rc(31, 20, 38, 18, '#fff', 1.6) + txt(50, 33, '동화책', 10) + pa('M50 50 l5 10 l11 1 l-8 8 l2 11 l-10 -6 l-10 6 l2 -11 l-8 -8 l11 -1 Z', '#ffd54a', 1.4)],
      note: ['공책', '□', () => rc(22, 10, 56, 80, '#ffe08a') + [28, 42, 56, 70].map(y => ln(34, y, 68, y, 1.4)).join('') + [22, 36, 50, 64, 78].map(y => ln(18, y, 26, y, 2.4)).join('')],
      window: ['창문', '□', () => rc(12, 12, 76, 76, '#bfe6fb', 4) + ln(50, 12, 50, 88, 3) + ln(12, 50, 88, 50, 3)],
      cal: ['달력', '□', () => rc(16, 14, 68, 74, '#fff') + rc(16, 14, 68, 18, '#e5484d') + [44, 56, 68].map(y => ln(16, y, 84, y, 1.2)).join('') + [33, 50, 67].map(x => ln(x, 32, x, 88, 1.2)).join('')],
      board: ['칠판', '□', () => rc(6, 22, 88, 54, '#c98a3c') + rc(12, 28, 76, 42, '#2f7d57', 1.6) + ln(22, 40, 44, 40, 2, '#fff') + ln(22, 50, 58, 50, 2, '#fff')],
      tv: ['텔레비전', '□', () => rc(8, 20, 84, 54, '#39424e', 2.4, 4) + rc(15, 27, 70, 40, '#9fd3f0', 1.6) + ln(50, 74, 50, 84, 3) + ln(34, 85, 66, 85, 3)],
      frame: ['액자', '□', () => rc(14, 14, 72, 72, '#c98a3c') + rc(25, 25, 50, 50, '#eaf7e4', 1.6) + pa('M25 66 Q40 48 52 62 Q62 52 75 64 V75 H25 Z', '#8fc97a', 1.4)],
      setsq: ['삼각자', '△', () => poly([[16, 84], [16, 14], [86, 84]], '#bfe6fb') + poly([[30, 72], [30, 46], [56, 72]], '#fff', 1.6)],
      kimbap: ['삼각김밥', '△', () => pa('M50 12 Q56 12 60 19 L90 76 Q94 86 82 86 L18 86 Q6 86 10 76 L40 19 Q44 12 50 12 Z', '#2b2f36', 2.4) + pa('M50 20 L64 44 H36 Z', '#fff', 1.6)],
      tri: ['트라이앵글', '△', () => ln(50, 4, 50, 18, 2) + pa('M62 78 H16 L50 18 L84 78 H74', 'none', 8) + pa('M62 78 H16 L50 18 L84 78 H74', 'none', 4, '#cfd8e0') + ln(72, 44, 94, 34, 3.4)],
      pizza: ['조각 피자', '△', () => poly([[50, 92], [16, 18], [84, 18]], '#ffd27a') + ln(18, 20, 82, 20, 7, '#c98a3c') + ln(40, 36, 46, 42, 3.4, '#e5484d') + ln(62, 38, 56, 46, 3.4, '#e5484d') + ln(48, 60, 53, 66, 3.4, '#8fc97a')],
      flag: ['삼각 깃발', '△', () => ln(20, 8, 20, 94, 3.4) + poly([[20, 12], [88, 36], [20, 60]], '#e5484d')],
      sign: ['위험 표지판', '△', () => poly([[50, 10], [92, 84], [8, 84]], '#ffd54a', 4) + pa('M54 34 L42 58 H56 L46 78', 'none', 4.4)],
      sandwich: ['샌드위치', '△', () => poly([[12, 82], [88, 82], [12, 20]], '#f4d9a6') + ln(22, 72, 22, 44, 3, '#8fc97a') + ln(30, 74, 60, 74, 3, '#e5484d')],
      tamb: ['탬버린', '○', () => ci(50, 50, 38, '#f6c56b') + ci(50, 50, 28, '#fffaf0', 1.6) + dots(reg(6, 50, 50, 33, 0), 5, '#c9d0d6')],
      coin: ['동전', '○', () => ci(50, 50, 36, '#d7dbe0') + ci(50, 50, 29, 'none', 1.4) + txt(50, 57, '100', 19)],
      clock: ['벽시계', '○', () => ci(50, 50, 38, '#fff', 4.5) + dots(reg(12, 50, 50, 29, 0), 1.6, OL) + ln(50, 50, 50, 28, 2.4) + ln(50, 50, 64, 58, 3.6) + `<circle cx="50" cy="50" r="3" fill="${OL}"/>`],
      plate: ['접시', '○', () => ci(50, 50, 38, '#fff') + ci(50, 50, 25, '#eef2f6', 1.6)],
      button: ['단추', '○', () => ci(50, 50, 34, '#7fb6ee') + ci(50, 50, 26, 'none', 1.4) + dots([[43, 43], [57, 43], [43, 57], [57, 57]], 3.4, '#fff')],
      pizzaw: ['피자 한 판', '○', () => ci(50, 50, 39, '#c98a3c') + ci(50, 50, 32, '#ffd27a', 1.6) + dots([[40, 38], [62, 42], [46, 62], [64, 62], [34, 54]], 5, '#e5484d')],
      cookie: ['쿠키', '○', () => ci(50, 50, 34, '#d9a55f') + dots([[40, 40], [58, 36], [62, 56], [44, 60], [50, 48]], 3.6, '#6b4423')],
      sqplate: ['네모 접시', '□', () => rc(14, 14, 72, 72, '#fff', 2.4, 5) + rc(27, 27, 46, 46, '#eef2f6', 1.6, 3)],
      napkin: ['냅킨', '□', () => rc(18, 18, 64, 64, '#ffc9d6') + `<rect x="25" y="25" width="50" height="50" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>`],
      cracker: ['네모 과자', '□', () => rc(18, 18, 64, 64, '#f2c57c') + [39, 61].map(v => ln(v, 18, v, 82, 1.6, '#b9843a') + ln(18, v, 82, v, 1.6, '#b9843a')).join('')],
      milk: ['우유갑', '□', () => poly([[64, 44], [82, 34], [82, 80], [64, 90]], '#dfe5ec') + poly([[64, 44], [82, 34], [74, 18], [60, 28]], '#5a93cf') + rc(26, 44, 38, 46, '#fff') + poly([[26, 44], [64, 44], [60, 28], [30, 28]], '#7fb6ee') + rc(30, 18, 30, 10, '#fff', 2) + txt(45, 73, '우유', 13, '#1d5fbf')],
      can: ['음료수 캔', '○', () => pa('M30 26 V78 A20 8 0 0 0 70 78 V26 Z', '#e5484d', 2.4) + `<ellipse cx="50" cy="26" rx="20" ry="8" fill="#c9d0d6" stroke="${OL}" stroke-width="2.4"/>` + txt(50, 64, '음료', 12, '#fff')]
    };
    const nm = k => TH[k][0], so = k => TH[k][1], tf = k => fg('g12_th', k);
    FIG.add('g12_th', k => svg(100, 100, (TH[k] || TH.env)[2]()));
    const FLAT = { '□': ['env', 'book', 'note', 'window', 'cal', 'board', 'tv', 'frame'], '△': ['setsq', 'kimbap', 'tri', 'pizza', 'flag', 'sign', 'sandwich'], '○': ['tamb', 'coin', 'clock', 'plate', 'button', 'pizzaw', 'cookie'] };
    // ---- 색칠한 모양 한 개. kind: sq rect tri rtri circle star, c: 색 번호(0 흰색)
    const PAL = ['#fff', '#7aa7e8', '#8fc97a', '#e58a8a', '#ffd54a', '#d8b4e8', '#ffc9a3'];
    const shBody = (kind, c) => kind === 'circle' ? ci(50, 50, 40, PAL[+c || 0]) : poly(kind === 'star' ? Array.from({ length: 10 }, (_, i) => { const t = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 19 : 44; return [50 + r * Math.cos(t), 54 + r * Math.sin(t)]; }) : ptsOf(kind) || ptsOf('sq'), PAL[+c || 0]);
    FIG.add('g12_sh', (kind, c) => svg(100, 100, shBody(kind, c)));
    const KIND = { '□': ['sq', 'rect'], '△': ['tri', 'rtri'], '○': ['circle'], '☆': ['star'] }, CI = { '□': 1, '△': 2, '○': 3, '☆': 4 };
    const sf = (s, white, kind) => fg('g12_sh', kind || KIND[s][0], white ? 0 : CI[s]);   // 모양 보기 그림
    const shapeCh = (s, white) => [sf(s, white), ['□', '△', '○', '☆'].filter(v => v !== s).map(v => sf(v, white))];
    // 물건 — 모양 짝
    FIG.add('g12_pair', (k, kind, c) => svg(170, 100, gt(2, 10, 0.8, (TH[k] || TH.env)[2]()) + ln(90, 50, 108, 50, 2.4) + gt(114, 22, 0.56, shBody(kind, c)), 'wide'));
    // 방 안 (벽에 물건 3개), 식탁 위 (물건 4개)
    FIG.add('g12_room', (place, a, b, c) => svg(240, 150, `<rect width="240" height="112" fill="${place === 'c' ? '#fdf3dc' : '#ffe9ee'}"/><rect y="112" width="240" height="38" fill="${place === 'c' ? '#e3c08f' : '#f6c9d3'}"/>` + ln(0, 112, 240, 112, 2, '#b89b74')
      + [a, b, c].map((k, i) => gt(10 + i * 78, 22, 0.64, (TH[k] || TH.env)[2]())).join('')
      + (place === 'c' ? [24, 96, 168].map(x => `<path d="M${x} 128 h48 M${x + 6} 128 v18 M${x + 42} 128 v18" stroke="#8a5a2b" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('') : pa('M62 146 V124 Q62 118 70 118 H170 Q178 118 178 124 V146', '#f7a8c4', 2.2)), 'big'));
    FIG.add('g12_table', (...ks) => svg(240, 120, `<path d="M30 12 H210 L236 108 H4 Z" fill="#d5efcf" stroke="#9cc98f" stroke-width="2" stroke-linejoin="round"/>` + ks.map((k, i) => gt(12 + i * 55, 30 + (i % 2) * 16, 0.52, (TH[k] || TH.env)[2]())).join(''), 'big'));
    // 본뜨기: 물건 → 빈 종이
    FIG.add('g12_trace', k => svg(220, 110, gt(6, 5, 1, (TH[k] || TH.env)[2]()) + pa('M112 55 H130 M124 47 L132 55 L124 63', 'none', 3.4, '#e0457b') + `<rect x="142" y="14" width="70" height="82" rx="8" fill="#fffdf6" stroke="#8fa3b8" stroke-width="2" stroke-dasharray="6 4"/>` + txt(177, 66, '?', 30, '#8fa3b8'), 'big'));
    // ---- □ △ ○ 로 꾸민 그림. 조각: ['s', x, y, 가로, 세로] ['t', 꼭짓점 3개] ['c', x, y, 반지름] ['l', 선]
    const DECO = {
      flower: (n, pot) => { n = +n; const by = +pot ? 150 : 172, o = [['l', 110, 60, 110, by], ['t', 108, by - 10, 64, by - 40, 84, by - 4], ['t', 112, by - 10, 156, by - 40, 136, by - 4]];
        if (+pot) o.push(['s', 86, 150, 48, 24]);
        for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n - Math.PI / 2; o.push(['c', 110 + 33 * Math.cos(a), 58 + 33 * Math.sin(a), 11]); }
        return [...o, ['c', 110, 58, 19]]; },
      house: (w, sun, tree) => [['s', 50, 82, 90, 80], ['t', 38, 82, 152, 82, 95, 30], ['s', 84, 122, 22, 40], ['s', 60, 94, 18, 18], ...(+w > 1 ? [['s', 112, 94, 18, 18]] : []), ...(+sun ? [['c', 186, 34, 16]] : []), ...(+tree ? [['s', 181, 134, 10, 28], ['t', 164, 134, 208, 134, 186, 84]] : [])],
      robot: (hat, b) => [['s', 85, 36, 50, 40], ['c', 98, 54, 6], ['c', 122, 54, 6], ['s', 70, 80, 80, 60], ['s', 46, 86, 20, 44], ['s', 154, 86, 20, 44], ['s', 84, 144, 20, 30], ['s', 116, 144, 20, 30], ...Array.from({ length: +b }, (_, i) => ['c', 110, 94 + i * 16, 6]), ...(+hat ? [['t', 92, 36, 128, 36, 110, 10]] : [])],
      train: (n, flag) => { n = +n; const x0 = (220 - (n * 64 - 8) - 22) / 2, o = [], xl = x0 + (n - 1) * 64;
        for (let i = 0; i < n; i++) { const x = x0 + i * 64; if (i) o.push(['l', x - 8, 112, x, 112]); o.push(['s', x, 84, 56, 40], ['c', x + 14, 133, 9], ['c', x + 42, 133, 9]); }
        o.push(['s', xl + 34, 62, 12, 22]); if (+flag) o.push(['t', xl + 56, 124, xl + 56, 100, xl + 78, 124]); return o; },
      rocket: k => [['t', 95, 140, 125, 140, 110, 174], ['s', 85, 50, 50, 90], ['t', 85, 50, 135, 50, 110, 10], ['t', 85, 140, 85, 100, 55, 140], ['t', 135, 140, 135, 100, 165, 140], ...Array.from({ length: +k }, (_, i) => ['c', 110, 68 + i * 24, 8])],
      boat: (sail, sun, k) => [['s', 70, 122, 80, 32], ['t', 70, 122, 70, 154, 38, 122], ['t', 150, 122, 150, 154, 182, 122], ['s', 92, 88, 32, 34], ['l', 108, 88, 108, 50], ['t', 108, 50, 108, 72, 132, 61], ...(+sail ? [['t', 134, 122, 134, 74, 170, 122]] : []), ...(+sun ? [['c', 46, 46, 15]] : []), ...Array.from({ length: +k }, (_, i) => ['c', 90 + i * 20, 138, 6])],
      tree: (n, m, hat) => { n = +n; const o = [], by = 132, top = +m === 3 ? 58 : 70; o.push(['s', 53, by, 14, 172 - by]);
        for (let i = n - 1; i >= 0; i--) { const ay = 102 - (n - 1 - i) * 30, hw = 16 + i * 6; o.push(['t', 60 - hw, ay + 30, 60 + hw, ay + 30, 60, ay]); }
        if (+m === 3) o.push(['c', 160, 144, 26], ['c', 160, 100, 18], ['c', 160, 70, 12]); else o.push(['c', 160, 140, 30], ['c', 160, 90, 20]);
        o.push(+hat ? ['t', 146, top, 174, top, 160, top - 22] : ['s', 149, top - 20, 22, 20]); return o; },
      ice: n => { const r = +n === 3 ? 15 : +n === 2 ? 19 : 24; return [['t', 84, 96, 136, 96, 110, 174], ...Array.from({ length: +n }, (_, i) => ['c', 110, 96 - r - i * 2 * r, r])]; }
    };
    const PICN = { flower: '꽃', house: '집', robot: '로봇', train: '기차', rocket: '로켓', boat: '배', tree: '나무와 눈사람', ice: '아이스크림' };
    const cnt = o => ['s', 't', 'c'].map(k => o.filter(p => p[0] === k).length);   // [□, △, ○] 개수
    FIG.add('g12_deco', (name, c, ...p) => { const f = PAL[+c || 0];
      return svg(220, 180, (DECO[name] || DECO.house)(...p).map(q => q[0] === 's' ? rc(q[1], q[2], q[3], q[4], f, 2.2) : q[0] === 'c' ? ci(+q[1].toFixed(1), +q[2].toFixed(1), q[3], f, 2.2) : q[0] === 't' ? poly([[q[1], q[2]], [q[3], q[4]], [q[5], q[6]]], f, 2.2) : ln(q[1], q[2], q[3], q[4], 3)).join(''), 'big'); });
    const RND = { flower: () => [R(5, 8), R(0, 1)], house: () => [R(1, 2), R(0, 1), R(0, 1)], robot: () => [R(0, 1), R(1, 3)], train: () => [R(2, 3), R(0, 1)], rocket: () => [R(0, 3)], boat: () => [R(0, 1), R(0, 1), R(0, 3)], tree: () => [R(1, 3), R(2, 3), R(0, 1)], ice: () => [R(1, 3)] };
    const deco = ok => { for (;;) { const name = pick(Object.keys(RND)), p = RND[name](), n = cnt(DECO[name](...p)); if (ok(n)) return { name, p, n }; } };
    const unusedQ = () => { const miss = R(0, 2), d = deco(n => n[miss] === 0 && n.filter(v => v > 0).length === 2), used = [0, 1, 2].filter(i => i !== miss);
      return mk(`${PICN[d.name]} 그림을 꾸미는 데 쓰이지 않은 모양은 어느 것일까요?\n${fg('g12_deco', d.name, R(4, 6), ...d.p)}`, sf(SK[miss]), [...used.map(i => sf(SK[i])), '세 모양을 모두 사용했어요'],
        `${SK[used[0]]} 모양 ${d.n[used[0]]}개와 ${SK[used[1]]} 모양 ${d.n[used[1]]}개로 꾸몄어요. ${SK[miss]} 모양은 쓰이지 않았어요.`); };
    // ---- 색종이와 점선. 한 번 자르기(100×100), 칸마다 자르기(큰 그림)
    const DASH = 'stroke-dasharray="5 4"', CUT = { d1: [[10, 10, 90, 90]], d2: [[90, 10, 10, 90]], x: [[10, 10, 90, 90], [90, 10, 10, 90]], fan1: [[10, 90, 50, 10], [10, 90, 90, 10], [10, 90, 90, 50]], fan2: [[10, 50, 90, 10], [10, 50, 90, 50], [10, 50, 90, 90]],
      v: [[50, 10, 50, 90]], h: [[10, 50, 90, 50]], plus: [[50, 10, 50, 90], [10, 50, 90, 50]], v3: [[37, 10, 37, 90], [63, 10, 63, 90]], h3: [[10, 37, 90, 37], [10, 63, 90, 63]], tee: [[50, 10, 50, 90], [50, 50, 90, 50]] };
    const PAPER = ['#8fc6ea', '#c9dba0', '#ffd9a0', '#f7b9cd'];
    FIG.add('g12_cut', (k, c) => svg(100, 100, rc(10, 10, 80, 80, PAPER[+c % 4], 2.2) + (CUT[k] || CUT.v).map(l => ln(l[0], l[1], l[2], l[3], 2, OL, DASH)).join('')));
    FIG.add('g12_grid', (cols, mask, dir, c) => { cols = +cols; const s = 60, x0 = (220 - cols * s) / 2, y0 = 10; let b = rc(x0, y0, cols * s, 2 * s, PAPER[+c % 4], 2.4);
      for (let i = 1; i < cols; i++) b += ln(x0 + i * s, y0, x0 + i * s, y0 + 2 * s, 2, OL, DASH);
      b += ln(x0, y0 + s, x0 + cols * s, y0 + s, 2, OL, DASH);
      for (let i = 0; i < cols * 2; i++) if (+mask >> i & 1) { const x = x0 + (i % cols) * s, y = y0 + Math.floor(i / cols) * s, d = +dir >> i & 1; b += ln(x + (d ? s : 0), y, x + (d ? 0 : s), y + s, 2, OL, DASH); }
      return svg(220, 140, b, 'big'); });
    const TRI_CUT = ['d1', 'd2', 'x', 'fan1', 'fan2'], SQ_CUT = ['v', 'h', 'plus', 'v3', 'h3', 'tee'];
    // ---- 시각 문제 (시계 그림)
    const cf = (h, half, cls = '', label = '') => fg('g12_clock', h, half ? 1 : 0, cls, label), hv = v => [Math.floor(v / 2) || 12, v % 2 === 1];
    const readQ = () => { const h = R(1, 11), half = Math.random() < 0.8;
      return mk(`시계를 보고 시각을 바르게 읽은 것은 어느 것일까요?\n${cf(h, half, 'big')}`, tl(h, half), [tl(h, !half), tl(h + 1, half), tl(h + 1, !half), tl(half ? 6 : 12, true), tl(h - 1 || 12, half)], half ? `긴바늘이 6을 가리키므로 몇 시 30분이고, 짧은바늘이 ${J(h, '과', '와')} ${h + 1} 사이에 있으므로 ${tl(h, true)}이에요.` : `긴바늘이 12를 가리키므로 몇 시이고, 짧은바늘이 ${J(h, '을', '를')} 가리키므로 ${tl(h, false)}예요.`); };
    const activQ = () => { const VERB = { '운동하기': '운동을 했습니다', '책 읽기': '책을 읽었습니다', '청소하기': '청소를 했습니다', '심부름 가기': '심부름을 다녀왔습니다', '텔레비전 보기': '텔레비전을 봤습니다', '숙제하기': '숙제를 했습니다', '그림 그리기': '그림을 그렸습니다' };
      const acts = sample(Object.keys(VERB), 4), ts = sample(range(2, 23), 4).map(hv), bad = R(0, 3), wrongT = ts[bad][1] ? tl(ts[bad][0] % 12 + 1, true) : tl(12, true);
      const st = acts.map((a, i) => `${i === bad ? wrongT : tl(...ts[i])}에 ${VERB[a]}.`);
      return mk(`${fg('g12_clocks', ...acts.flatMap((a, i) => [a, ts[i][0], ts[i][1] ? 1 : 0]))}\n시계를 보고 오늘 한 일에 대한 설명으로 옳지 않은 것은 어느 것일까요?`, st[bad], st.filter((_, i) => i !== bad), `${acts[bad]} 시계는 ${th(...ts[bad])}${ts[bad][1] ? '을' : '를'} 가리키므로 ${tl(...ts[bad])}${ts[bad][1] ? '이에요' : '예요'}.`); };
    const orderQ = (what, first, lo, hi) => () => { const ns = sample(NAMES, 3), ts = sample(range(lo, hi), 3).map(v => [Math.floor(v / 2), v % 2 === 1]), idx = [0, 1, 2].sort((x, y) => tv(...ts[x]) - tv(...ts[y])), ok = idx.map(i => ns[i]).join(', ');
      const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => ns[i]).join(', ')).filter(s => s !== ok);
      return mk(`세 친구가 ${what} 시각이에요. ${first} 순서대로 이름을 바르게 쓴 것은 어느 것일까요?\n${ns.map((n, i) => cf(ts[i][0], ts[i][1], '', n)).join(' ')}`, ok, shuffle(perms), `${what} 시각은 ${ns.map((n, i) => `${n}: ${tl(...ts[i])}`).join(', ')}이므로 ${ok} 순서예요.`); };
    const betweenQ = () => { const lo = R(2, 14), hi = lo + R(4, 6), inside = R(lo + 1, hi - 1), outs = sample(range(2, 23).filter(v => v < lo || v > hi), 3);
      return mk(`다음 중 ${J(tl(...hv(lo)), '과', '와')} ${tl(...hv(hi))} 사이의 시각을 나타내는 시계는 어느 것일까요?`, cf(...hv(inside), 'wide'), outs.map(v => cf(...hv(v), 'wide')), `시계가 나타내는 시각 가운데 ${J(tl(...hv(lo)), '과', '와')} ${tl(...hv(hi))} 사이의 시각은 ${tl(...hv(inside))}${hv(inside)[1] ? '이에요' : '예요'}. 나머지 시계는 ${outs.sort((a, b) => a - b).map(v => tl(...hv(v))).join(', ')}${hv(outs[2])[1] ? '이에요' : '예요'}.`); };
    const findQ = s => () => { const ok = pick(FLAT[s]), o = SK.filter(k => k !== s), w = shuffle([...sample(FLAT[o[0]], 2), ...sample(FLAT[o[1]], 2)]).slice(0, 3);
      return mk(`다음 중에서 ${s} 모양을 찾을 수 있는 물건은 어느 것일까요?`, tf(ok), w.map(tf), `${J(nm(ok), '은', '는')} ${s} 모양이에요. ${w.map(x => `${J(nm(x), '은', '는')} ${so(x)} 모양`).join(', ')}이에요.`); };
    const roomQ = (place, pool) => () => { const ks = shuffle(pool.map(pick)), x = pick(ks), [a, w] = shapeCh(so(x));
      return mk(`${place}에 있는 ${J(nm(x), '은', '는')} 어떤 모양일까요?\n${fg('g12_room', place === '교실' ? 'c' : 'l', ...ks)}`, a, w, `${J(nm(x), '은', '는')} ${so(x)} 모양이에요.`); };
    const traceQ = () => { const x = pick(['kimbap', 'setsq', 'sandwich', 'milk', 'note', 'cracker', 'coin', 'can', 'plate', 'cookie']), [a, w] = shapeCh(so(x), true);
      return mk(`${J(nm(x), '을', '를')} 종이 위에 대고 본떠 그렸어요. 이때 생기는 모양은 어느 것일까요?\n${fg('g12_trace', x)}`, a, w, `${J(nm(x), '을', '를')} 종이 위에 대고 그리면 ${so(x)} 모양이 돼요.`); };
    const pointyQ = k => () => { const s = { 3: '△', 0: '○', 4: '□' }[k];
      return mk(`「뾰족한 부분이 ${k ? `${k}군데입니다` : '없습니다'}.」\n설명에 맞는 모양은 어느 것일까요?`, sf(s, false, pick(KIND[s])), ['□', '△', '○', '☆'].filter(v => v !== s).map(v => sf(v, false, pick(KIND[v]))), `뾰족한 부분이 ${k ? `${k}군데인` : '없는'} 모양은 ${s} 모양이에요.`); };
    Object.assign(T3, {
      1: findQ('□'), 2: findQ('△'), 3: findQ('○'),
      4: roomQ('거실', [['tv', 'frame', 'window', 'cal'], ['flag'], ['clock']]), 5: roomQ('교실', [['board', 'note', 'cal', 'window'], ['setsq', 'tri'], ['clock', 'tamb']]),
      6: () => { const items = sample(['sqplate', 'napkin', 'cracker', 'pizza', 'kimbap', 'sandwich', 'plate', 'pizzaw', 'cookie'], 4), c = s => items.filter(x => so(x) === s).length, ns = sample(NAMES, 4), tS = pick(SK);
        const truth = `${tS} 모양이 ${c(tS) ? `${c(tS)}개 있어` : '없어'}.`, lies = shuffle([...SK.map(s => c(s) ? `${s} 모양이 없어.` : `${s} 모양이 있어.`), ...SK.map(s => `${s} 모양이 ${c(s) + 1}개 있어.`)]).slice(0, 3);
        return mk(`식탁 위의 물건을 보고 바르게 이야기한 친구는 누구일까요?\n${fg('g12_table', ...items)}\n${shuffle([truth, ...lies].map((s, i) => `${ns[i]}: ${s}`)).join('\n')}`, ns[0], ns.slice(1), `식탁 위에는 ${items.map(x => `${nm(x)}(${so(x)})`).join(', ')}${C.hasBat(nm(items[3])) ? '이' : '가'} 있어요. □ 모양 ${c('□')}개, △ 모양 ${c('△')}개, ○ 모양 ${c('○')}개예요.`); },
      7: traceQ, 8: traceQ,
      9: () => { const xs = sample(Object.values(FLAT).flat(), 4), pf = (x, s) => fg('g12_pair', x, KIND[s][0], CI[s]);
        return mk('물건과 모양을 알맞게 짝 지은 것은 어느 것일까요?', pf(xs[0], so(xs[0])), xs.slice(1).map(x => pf(x, pick(SK.filter(k => k !== so(x))))), `${J(nm(xs[0]), '은', '는')} ${so(xs[0])} 모양이에요. ${xs.slice(1).map(x => `${J(nm(x), '은', '는')} ${so(x)} 모양`).join(', ')}이에요.`); },
      10: pointyQ(3), 11: pointyQ(0), 12: pointyQ(4), 13: unusedQ, 14: unusedQ,
      15: () => { const t = R(0, 2), d = deco(n => n[t] >= 1 && n[t] <= 9), tgt = SK[t], col = pick(['노란색', '파란색', '초록색']);
        return mk(`${tgt} 모양은 ${ro2(col)} 칠하려고 해요. ${ro2(col)} 칠해야 할 ${tgt} 모양은 몇 개일까요?\n${fg('g12_deco', d.name, 0, ...d.p)}`, `${d.n[t]}개`, near(d.n[t], 0, 9).map(v => `${v}개`), `${tgt} 모양만 골라 세어 보면 ${d.n[t]}개예요.`); },
      16: () => { const d = deco(n => n.every(v => v >= 1 && v <= 9)), n = d.n, f = a => `□ ${a[0]}개, △ ${a[1]}개, ○ ${a[2]}개`;
        return mk(`□ 모양, △ 모양, ○ 모양은 각각 몇 개씩일까요?\n${fg('g12_deco', d.name, 0, ...d.p)}`, f(n), [f([n[0] + 1, n[1], n[2]]), f([n[0], n[1] + 1, n[2]]), f([n[0], n[1] - 1, n[2] + 1]), f([n[0] + 1, n[1] - 1, n[2]]), f([n[0], n[1], n[2] + 1])], `모양별로 표시하며 세어 보면 ${f(n)}예요.`); },
      17: () => mk('성냥개비처럼 곧은 것을 이어 붙여서 모양을 만들 때, 만들 수 없는 모양은 어느 것일까요?', fg('g12_sh', 'circle', 0), sample(['tri', 'sq', 'rhom', 'rtri', 'rect'], 3).map(k => fg('g12_sh', k, 0)), '○ 모양에는 곧은 선이 없으므로 성냥개비로 만들 수 없어요.'),
      18: () => { const tool = pick(['수수깡', '빨대', '나무젓가락']);
        return mk(`${tool}처럼 곧은 것을 이어 붙여서 모양을 만들 때, 만들 수 없는 모양은 어느 것일까요?`, sf('○'), [sf('△', false, pick(KIND['△'])), sf('□'), sf('□', false, 'rect')], `○ 모양에는 곧은 선이 없으므로 ${ro2(tool)} 만들 수 없어요.`); },
      19: () => { const c = R(0, 3);
        return mk('□ 모양 색종이를 점선을 따라 오렸어요. △ 모양이 만들어지는 것은 어느 것일까요?', fg('g12_cut', pick(['d1', 'd2', 'x']), c), sample(SQ_CUT, 3).map(k => fg('g12_cut', k, c)), '꼭짓점에서 마주 보는 꼭짓점까지 비스듬히 오리면 △ 모양이 만들어져요. 나머지는 곧게 가로나 세로로 오려서 모두 □ 모양이 만들어져요.'); },
      20: () => { const c = R(0, 3), odd = Math.random() < 0.6;
        return mk('□ 모양 색종이를 점선을 따라 잘랐어요. 만들어지는 모양이 나머지 셋과 다른 것은 어느 것일까요?', fg('g12_cut', pick(odd ? SQ_CUT : TRI_CUT), c), sample(odd ? TRI_CUT : SQ_CUT, 3).map(k => fg('g12_cut', k, c)), odd ? '가로나 세로로 곧게 자르면 □ 모양이 만들어지고, 나머지는 비스듬히 잘라서 모두 △ 모양이 만들어져요.' : '비스듬히 자르면 △ 모양이 만들어지고, 나머지는 가로나 세로로 곧게 잘라서 모두 □ 모양이 만들어져요.'); },
      21: () => { const cols = R(2, 3), N = cols * 2, cells = sample(range(0, N - 1), pick(range(1, N - 1).filter(v => N - v !== 2 * v))), k = cells.length, a = N - k, b = 2 * k, f = (x, y) => `□ ${x}개, △ ${y}개`;
        return mk(`색종이를 점선을 따라 모두 잘랐어요. □ 모양과 △ 모양은 각각 몇 개 만들어질까요?\n${fg('g12_grid', cols, cells.reduce((s, i) => s + (1 << i), 0), R(0, 63), R(0, 3))}`, f(a, b), [f(a, k), f(b, a), f(a + 1, b), f(a, b + 1), f(N, b)], `곧게 자른 칸은 □ 모양이 1개씩, 비스듬히 한 번 더 자른 칸은 △ 모양이 2개씩 만들어져요. 그래서 □ 모양 ${a}개, △ 모양 ${b}개예요.`); },
      22: readQ, 23: readQ,
      24: () => { const h = R(1, 11), half = Math.random() < 0.8, c = (x, y) => cf(x, y, 'wide');
        return mk(`${tl(h, half)}${half ? '을' : '를'} 모형 시계에 바르게 나타낸 것은 어느 것일까요?`, c(h, half), [c(h + 1, half), c(h, !half), c(h - 1 || 12, half), c(half ? 6 : 12, true)], `${tl(h, half)} → ${th(h, half)}${half ? '을' : '를'} 가리켜야 해요.`); },
      25: activQ, 26: activQ, 27: orderQ('잠자리에 든', '일찍 잠자리에 든', 16, 21), 28: orderQ('아침에 일어난', '가장 먼저 일어난', 12, 18), 29: betweenQ, 30: betweenQ
    });
  }

  // ================= 4단원: 덧셈과 뺄셈(2) =================
  const addp = () => { const a = R(5, 9), b = R(Math.max(2, 11 - a), 9); return [a, b, a + b]; };   // 받아올림이 있는 (몇)+(몇)
  const subp = () => { const x = R(11, 17), o = x % 10, y = R(o + 1, 9); return [x, y, x - y]; };   // 받아내림이 있는 (십몇)−(몇)
  const eqPick = () => { const [a, b, s] = addp(), nm = pick(NAMES), [t1, t2] = sample(FRUIT, 2), sw = Math.random() < 0.5, [x, y] = sw ? [b, a] : [a, b];
    return mk(`${J(nm, '이', '가')} ${t1.n} ${a}개와 ${t2.n} ${b}개를 먹었어요. ${J(nm, '이', '가')} 먹은 과일이 모두 몇 개인지 덧셈식으로 바르게 나타낸 것은 어느 것일까요?`, `${x} + ${y} = ${s}`, [`${x} + ${y} = ${s + 1}`, `${y} + ${x} = ${s - 1}`, `${x} + ${y} = ${s - 2}`, `${y} + ${x} = ${s + 2}`], `○를 ${a}개 그리고 △를 ${10 - a}개 그려 10을 만든 다음, △를 ${b - (10 - a)}개 더 그리면 ${J(s, '이', '가')} 돼요. ${a} + ${b} = ${s}`); };
  const split10 = () => { const b = R(5, 9), a = R(Math.max(2, 12 - b), 9), y = 10 - b, x = a - y, s = a + b;
    return num(`「${a} + ${b}」를 계산하려고 ${J(a, '을', '를')} ${J(x, '과', '와')} ${ro(y)} 갈랐어요.\n${x} + ${y} + ${b} = □ 에서 □ 안에 알맞은 수는 어느 것일까요?`, s, `${b}에 ${J(y, '을', '를')} 더하면 10이 되므로 ${J(a, '을', '를')} ${J(x, '과', '와')} ${ro(y)} 갈라요. ${J(y, '과', '와')} ${J(b, '을', '를')} 먼저 더해 10을 만든 뒤 ${J(x, '을', '를')} 더하면 ${Y(s)}.`, 10, 19); };
  const cards = () => { const s = R(11, 16), p = R(s - 9, 9), mkp = t => { const x = R(Math.max(1, t - 9), Math.min(9, t - 1)); return `${x}, ${t - x}`; };
    return mk(`합이 ${J(s, '이', '가')} 되는 두 수 카드는 어느 것일까요?`, `${p}, ${s - p}`, [mkp(s - 1), mkp(s + 1), mkp(s - 2), mkp(s - 3)], `두 수의 합을 구해 보면 ${p} + ${s - p} = ${Y(s)}.`); };
  const three = (lines, ok, e, head = '□ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?') => mk(`${lines.join('\n')}\n${head}`, ok.join(', '), tri(ok), e);
  const pairCmp = () => { const P = [['크레파스', '연필', '자루'], ['빵', '접시', '개'], ['칫솔', '치약', '개'], ['숟가락', '포크', '개'], ['모자', '장갑', '개'], ['우산', '장화', '개']], [A, B, u] = pick(P), big = R(11, 15), small = R(big - 8 > 4 ? big - 8 : 4, 9), d = big - small, aBig = Math.random() < 0.5, [na, nb] = aBig ? [big, small] : [small, big], win = aBig ? A : B, lose = aBig ? B : A;
    return mk(`${A} ${na}${u}, ${B} ${nb}${u}가 있어요. ${J(A, '과', '와')} ${B} 중 어느 것이 몇 ${u} 더 많은지 바르게 쓴 것은 어느 것일까요?`, `${win}, ${d}${u}`, [`${win}, ${d + 1}${u}`, `${lose}, ${d}${u}`, `${lose}, ${d - 1}${u}`, `${win}, ${d - 1}${u}`], `${J(A, '과', '와')} ${J(B, '을', '를')} 하나씩 짝 지으면 ${J(win, '이', '가')} ${d}${u} 더 많아요. ${big} − ${small} = ${d}`); };
  const sub1 = style => () => { const [x, y, r] = subp();
    return num(style === 'v' ? `  ${x}\n−  ${y}\n────\n   □\n□ 안에 알맞은 수는 어느 것일까요?` : `「${x} − ${y}」를 바르게 계산한 것은 어느 것일까요?`, r, `${x} − ${y} = 10 − ${y} + ${x - 10} = ${10 - y} + ${x - 10} = ${r}`, 1, 12); };
  const T4 = {
    1: () => { const a = R(7, 9), b = R(11 - a, 5), s = a + b, t = pick([['자전거', '대'], ['자동차', '대'], ['참새', '마리'], ['풍선', '개']]), mid = range(a + 1, s - 1);
      return mk(`${t[0]} ${a}${J(t[1], '이', '가')} 있고 ${b}${J(t[1], '이', '가')} 더 왔어요. 이어 세기로 구하려고 해요.\n「${a}부터 □만큼 이어 세면 ${[...mid, '□'].join(', ')}. 따라서 모두 ${a} + ${b} = □${t[1]}」\n□ 안에 알맞은 수를 순서대로 쓴 것은 어느 것일까요?`, `${b}, ${s}, ${s}`, [`${b - 1}, ${s}, ${s}`, `${b}, ${s}, ${s + 1}`, `${b - 1}, ${s - 1}, ${s - 1}`, `${b}, ${s - 1}, ${s}`, `${b + 1}, ${s}, ${s}`], `${a}부터 ${b}만큼 이어 세면 ${[...mid, s].join(', ')}. 그래서 ${a} + ${b} = ${s}`); },
    2: () => { const [a, b, s] = addp(), t = pick(['빵', '쿠키', '사탕', '구슬']);
      return mk(`상자 안에 ${J(t, '이', '가')} ${a}개 있어요. ${b}개를 더 넣으면 모두 몇 개인지 십 배열판으로 구해요.\n「처음 있던 수만큼 🔴를 (가)개 그리고, 더 넣은 수만큼 🔵를 (나)개 그리면 모두 ${a} + ${b} = (다)개」\n(가), (나), (다)에 알맞은 수를 순서대로 구한 것은 어느 것일까요?`, `${a}, ${b}, ${s}`, [`${a}, ${b - 1}, ${s - 1}`, `${a}, ${b - 1}, ${s}`, `${a}, ${b}, ${s - 1}`, `${a}, ${b}, ${s + 1}`, `${b}, ${a}, ${s + 1}`], `🔴를 ${a}개, 🔵를 ${b}개 그리면 모두 ${a} + ${b} = ${s}(개)예요.`); },
    3: eqPick, 4: eqPick, 5: split10, 6: split10, 7: split10, 8: split10, 9: cards, 10: cards,
    11: () => { const k = R(6, 9), a = R(Math.max(7, 14 - k), 9), v = i => a - i + k;
      return mk(`${a} + ${k} = ${v(0)}\n${a - 1} + ${k} = □\n${a - 2} + ${k} = ${v(2)}\n${a - 3} + ${k} = □\n규칙을 찾아 빈칸에 알맞은 수를 순서대로 구한 것은 어느 것일까요?`, `${v(1)}, ${v(3)}`, [`${v(3)}, ${v(1)}`, `${v(1) - 1}, ${v(3) - 1}`, `${v(1) + 1}, ${v(3) + 1}`, `${v(1)}, ${v(3) + 1}`], `1씩 작아지는 수에 같은 수를 더하면 합도 1씩 작아져요. 빈칸에 알맞은 수는 ${v(1)}, ${Y(v(3))}.`); },
    12: () => { const k = R(6, 9), a = R(Math.max(2, 11 - k), 7), ok = [a + k, a + 1 + k, a + 2 + k]; return three([0, 1, 2].map(i => `${a + i} + ${k} = □`), ok, `${[0, 1, 2].map(i => `${a + i} + ${k} = ${ok[i]}`).join(', ')}. 더해지는 수가 1씩 커지고 더하는 수가 같으면 합도 1씩 커져요.`); },
    13: () => { const a = R(5, 9), k = R(Math.max(4, 13 - a), 9), ok = [a + k, a + k - 1, a + k - 2]; return three([0, 1, 2].map(i => `${a} + ${k - i} = □`), ok, `${[0, 1, 2].map(i => `${a} + ${k - i} = ${ok[i]}`).join(', ')}. 더해지는 수가 같고 더하는 수가 1씩 작아지면 합도 1씩 작아져요.`); },
    14: () => { const b = R(4, 7), s = R(Math.max(11, b + 3), Math.min(16, b + 9)), x = s - b, ok = [x, x - 1, x - 2]; return three([0, 1, 2].map(i => `□ + ${b + i} = ${s}`), ok, `${x}에 ${J(b, '을', '를')} 더해야 ${J(s, '이', '가')} 돼요. 더하는 수가 1씩 커지면 더해지는 수는 1씩 작아져야 합이 같아요.`, `합이 ${J(s, '이', '가')} 되도록 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`); },
    15: () => { const a = R(4, 7), s = R(Math.max(11, a + 3), Math.min(16, a + 9)), x = s - a, ok = [x, x - 1, x - 2]; return three([0, 1, 2].map(i => `${a + i} + □ = ${s}`), ok, `${a}에 ${J(x, '을', '를')} 더해야 ${J(s, '이', '가')} 돼요. 더해지는 수가 1씩 커지면 더하는 수는 1씩 작아져야 합이 같아요.`, `합이 ${J(s, '이', '가')} 되도록 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`); },
    16: () => { const a = R(7, 9), s = R(Math.max(11, a + 2), Math.min(16, a + 7)), x = s - a, ok = [x, x + 1, x + 2]; return three([0, 1, 2].map(i => `${a - i} + □ = ${s}`), ok, `${a}에 ${J(x, '을', '를')} 더해야 ${J(s, '이', '가')} 돼요. 더해지는 수가 1씩 작아지면 더하는 수는 1씩 커져야 합이 같아요.`, `합이 ${J(s, '이', '가')} 되도록 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`); },
    17: () => { const n = R(11, 14), k = R(2, 4), t = pick(FRUIT), back = range(1, k).map(i => n - i), r = n - k, f = (arr, last) => [...arr, last].join(', ');
      return mk(`${t.n} ${n}개 중 ${k}개를 먹으면 남은 ${J(t.n, '은', '는')} 몇 개인지 거꾸로 세기로 구해요.\n「${n}부터 ${k}만큼 거꾸로 세면 ${back.map(() => '□').join(', ')}. 따라서 남은 ${J(t.n, '은', '는')} ${n} − ${k} = □개」\n빈칸에 알맞은 수를 순서대로 구한 것은 어느 것일까요?`, f(back, r), [f(back, r + 1), f(back.map(v => v + 1), r + 1), f(back.map(v => v + 1), r), f(back, r - 1)], `${n}부터 ${k}만큼 거꾸로 세면 ${back.join(', ')}. 그래서 ${n} − ${k} = ${r}`); },
    18: pairCmp, 19: pairCmp, 20: pairCmp, 21: sub1('v'), 22: sub1('v'), 23: sub1('h'),
    24: () => { const [x, y, r] = subp(), t = pick([['자동차', '대', '주차장', '주차'], ['자전거', '대', '보관대', '보관'], ['책', '권', '책꽂이', '정리']]);
      return mk(`${t[0]} ${x}${J(t[1], '을', '를')} ${t[3]}할 수 있는 ${t[2]}에 ${y}${J(t[1], '이', '가')} ${t[3]}되어 있어요. 앞으로 몇 ${t[1]}를 더 ${t[3]}할 수 있을까요?`.replace(`몇 ${t[1]}를`, `몇 ${J(t[1], '을', '를')}`), `${r}${t[1]}`, near(r, 1, 12).map(v => `${v}${t[1]}`), `${x} − ${y} = ${x} − ${x - 10} − ${y - (x - 10)} = 10 − ${y - (x - 10)} = ${r}(${t[1]})`); },
    25: () => { const x = R(13, 16), y = R(Math.max(x - 9 + 2, x % 10 + 3), 9), ok = [x - y, x - y + 1, x - y + 2]; return three([0, 1, 2].map(i => `${x} − ${y - i} = □`), ok, `${[0, 1, 2].map(i => `${x} − ${y - i} = ${ok[i]}`).join(', ')}. 빼지는 수가 같고 빼는 수가 1씩 작아지면 차는 1씩 커져요.`); },
    26: () => { const y = R(6, 9), x = R(Math.max(13, y + 4), Math.min(17, y + 9)), ok = [x - y, x - 1 - y, x - 2 - y]; return three([0, 1, 2].map(i => `${x - i} − ${y} = □`), ok, `${[0, 1, 2].map(i => `${x - i} − ${y} = ${ok[i]}`).join(', ')}. 빼지는 수가 1씩 작아지고 빼는 수가 같으면 차도 1씩 작아져요.`); },
    27: () => { const x = R(12, 16), y = R(x % 10 + 1, 7), ok = [x - y, x - y - 1, x - y - 2]; return three([0, 1, 2].map(i => `${x} − ${y + i} = □`), ok, `${[0, 1, 2].map(i => `${x} − ${y + i} = ${ok[i]}`).join(', ')}. 빼지는 수가 같고 빼는 수가 1씩 커지면 차는 1씩 작아져요.`); },
    28: () => { const d = R(6, 9), x = R(Math.max(13, d + 4), d + 9 > 18 ? 18 : d + 9), y = x - d, ok = [y, y - 1, y - 2]; return three([0, 1, 2].map(i => `${x - i} − □ = ${d}`), ok, `${x}에서 ${J(y, '을', '를')} 빼야 ${J(d, '이', '가')} 돼요. 빼지는 수와 빼는 수가 모두 1씩 작아지면 차가 같아요.`, `차가 ${J(d, '이', '가')} 되도록 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`); },
    29: () => { const d = R(5, 8), y = R(Math.max(5, 13 - d), 9), x = d + y, ok = [x, x - 1, x - 2]; return three([0, 1, 2].map(i => `□ − ${y - i} = ${d}`), ok, `${x}에서 ${J(y, '을', '를')} 빼야 ${J(d, '이', '가')} 돼요. 빼지는 수와 빼는 수가 모두 1씩 작아지면 차가 같아요.`, `차가 ${J(d, '이', '가')} 되도록 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`); },
    30: () => { const d = R(6, 9), y = R(2, 16 - d - 2 > 7 ? 7 : 16 - d - 2), x = d + y, ok = [y, y + 1, y + 2]; return three([0, 1, 2].map(i => `${x + i} − □ = ${d}`), ok, `${x}에서 ${J(y, '을', '를')} 빼야 ${J(d, '이', '가')} 돼요. 빼지는 수와 빼는 수가 모두 1씩 커지면 차가 같아요.`, `차가 ${J(d, '이', '가')} 되도록 □ 안에 알맞은 수를 차례대로 쓴 것은 어느 것일까요?`); }
  };
  const M4 = { 1: ['이어 세기를 통해 두 수를 더하기', 78], 2: ['그림을 그리는 방법을 통해 두 수를 더하기', 77], 3: ['그림을 그리는 방법을 통해 두 수를 더하기', 66], 4: ['그림을 그리는 방법을 통해 두 수를 더하기', 68], 5: ['뒤의 수를 10으로 만들어 더하기', 90], 6: ['뒤의 수를 10으로 만들어 더하기', 92], 7: ['뒤의 수를 10으로 만들어 더하기', 91], 8: ['뒤의 수를 10으로 만들어 더하기', 91], 9: ['(몇)+(몇)=(십몇)의 계산하기', 82], 10: ['(몇)+(몇)=(십몇)의 계산하기', 83],
    11: ['합이 변하는 경우 덧셈식에서 규칙 찾기', 80], 12: ['합이 변하는 경우 덧셈식에서 규칙 찾기', 87], 13: ['합이 변하는 경우 덧셈식에서 규칙 찾기', 85], 14: ['합이 같은 덧셈식에서 규칙 찾기', 78], 15: ['합이 같은 덧셈식에서 규칙 찾기', 81], 16: ['합이 같은 덧셈식에서 규칙 찾기', 81], 17: ['거꾸로 세기를 통해 두 수를 빼기', 75], 18: ['하나씩 짝을 짓는 방법을 통해 두 수를 빼기', 80], 19: ['하나씩 짝을 짓는 방법을 통해 두 수를 빼기', 84], 20: ['하나씩 짝을 짓는 방법을 통해 두 수를 빼기', 72],
    21: ['(십몇)−(몇)의 계산하기', 79], 22: ['(십몇)−(몇)의 계산하기', 80], 23: ['(십몇)−(몇)의 계산하기', 84], 24: ['(십몇)−(몇)의 실생활 문제 해결하기', 76], 25: ['차가 변하는 경우 뺄셈식에서 규칙 찾기', 77], 26: ['차가 변하는 경우 뺄셈식에서 규칙 찾기', 84], 27: ['차가 변하는 경우 뺄셈식에서 규칙 찾기', 81], 28: ['차가 같은 뺄셈식에서 규칙 찾기', 76], 29: ['차가 같은 뺄셈식에서 규칙 찾기', 77], 30: ['차가 같은 뺄셈식에서 규칙 찾기', 80] };

  // ================= 5단원: 규칙 찾기 =================
  const PAT = { 'AB': [0, 1], 'AAB': [0, 0, 1], 'ABB': [0, 1, 1], 'AABB': [0, 0, 1, 1] }, PK = Object.keys(PAT);
  const seq = (pat, len, sym) => Array.from({ length: len }, (_, i) => sym[pat[i % pat.length]]);
  const OBJ = [{ n: '축구공', e: '⚽' }, { n: '농구공', e: '🏀' }, { n: '야구공', e: '⚾' }, { n: '모자', e: '🧢' }, { n: '안경', e: '👓' }, { n: '닭', e: '🐔' }, { n: '병아리', e: '🐤' }, { n: '토끼', e: '🐰' }, { n: '당근', e: '🥕' }, { n: '연필', e: '✏️' }, { n: '지우개', e: '🧽' }, { n: '우산', e: '☂️' }, { n: '선물', e: '🎁' }, { n: '다람쥐', e: '🐿️' }, { n: '도토리', e: '🌰' }];
  const SYM = [['🔴', '🔵'], ['🟡', '🟢'], ['⚫', '⚪'], ['🟠', '🟡'], ['🟣', '🟡']], SYMN = { '🔴': '빨간색', '🔵': '파란색', '🟡': '노란색', '🟢': '초록색', '⚫': '검은색', '⚪': '흰색', '🟠': '주황색', '🟣': '분홍색' };
  const say = (pat, items) => `${pat.map(i => items[i].n || items[i]).join(', ')}`, rpt = w => `${J(w, '이', '가')} 반복`;
  const fillOne = (pool, pats) => () => { const pat = pick(pats), k = Math.max(...pat) + 1, items = sample(pool, Math.max(4, k)), len = pat.length * 2 + R(1, 3), row = seq(pat, len, items), pos = R(1, len - 2), ans = row[pos], lab = x => x.n ? `${x.e} ${x.n}` : x;
    return mk(`${row.map((x, i) => i === pos ? '□' : (x.e || x)).join(' ')}\n규칙에 따라 빈 곳에 알맞은 것을 고르세요.`, lab(ans), items.filter(x => x !== ans).map(lab), `${rpt(pat.map(i => items[i].n || items[i]).join(', '))}돼요. 그래서 빈 곳에는 ${J(ans.n || ans, '이', '가')} 와요.`); };
  const fillTwo = (pool, pats) => () => { const pat = pick(pats), k = Math.max(...pat) + 1, items = sample(pool, k), len = pat.length * 2 + R(0, pat.length - 1), row = seq(pat, len + 2, items), e = x => x.e || x, ans = e(row[len]) + ' ' + e(row[len + 1]);
    const all = uniq(items.flatMap(x => items.map(y => e(x) + ' ' + e(y)))), ex = pool.filter(p => !items.includes(p)), more = [e(items[0]) + ' ' + e(ex[0]), e(ex[0]) + ' ' + e(items[0]), e(items[k - 1]) + ' ' + e(ex[0])];
    return mk(`${row.slice(0, len).map(e).join(' ')} □ □\n규칙에 따라 빈칸 두 곳에 알맞은 것을 차례로 고르세요.`, ans, shuffle([...all, ...more]), `${rpt(pat.map(i => items[i].n || items[i]).join(', '))}돼요. 그래서 빈칸에는 차례로 ${ans}가 와요.`); };
  const whoRule = thing => () => { const pat = PAT[pick(PK)], si = R(0, SYM.length - 1), sym = SYM[si], rule = pat.map(i => SYMN[sym[i]]).join(', '), names = sample(NAMES, 4), pats = shuffle(PK), okName = names[pats.findIndex(p => PAT[p].join() === pat.join())];
    return mk(`규칙: ${rule}이 반복됩니다.\n${names.map((n, i) => `${n}: ${seq(PAT[pats[i]], 10, sym).join('')}`).join('\n')}\n주어진 규칙에 맞게 ${J(thing, '을', '를')} 놓은 사람은 누구일까요?`, okName, names.filter(n => n !== okName), `${J(okName, '은', '는')} ${rule}이 반복되도록 ${J(thing, '을', '를')} 놓았어요.`); };
  const nextNames = () => { const [a, b] = sample(OBJ, 2), nm = pick(NAMES), len = pick([4, 5, 6]), row = seq([0, 1], len + 2, [a, b]);
    return mk(`${nm}: 「${a.n}, ${J(b.n, '이', '가')} 반복되는 규칙을 만들었어.」\n${row.slice(0, len).map(x => x.e).join(' ')} □ □\n규칙에 맞게 빈칸에 놓을 물건의 이름을 차례로 쓴 것은 어느 것일까요?`, `${row[len].n}, ${row[len + 1].n}`, [`${row[len + 1].n}, ${row[len].n}`, `${a.n}, ${a.n}`, `${b.n}, ${b.n}`], `${a.n}, ${rpt(b.n)}되므로 빈칸에는 차례로 ${row[len].n}, ${J(row[len + 1].n, '을', '를')} 놓아야 해요.`); };
  const descRule = () => { const [a, b] = sample(OBJ, 2), pk = pick(PK), pat = PAT[pk], row = seq(pat, pat.length * 2 + R(1, 2), [a, b]), d = p => `${rpt(PAT[p].map(i => [a, b][i].n).join(', '))}됩니다.`;
    return mk(`${row.map(x => x.e).join(' ')}\n규칙을 바르게 설명한 것은 어느 것일까요?`, d(pk), PK.filter(p => p !== pk).map(d), `${rpt(pat.map(i => [a, b][i].n).join(', '))}돼요.`); };
  const wrongDesc = () => { const [a, b] = sample(OBJ, 2), pk = pick(PK), pat = PAT[pk], len = pat.length * 2 + R(1, 2), row = seq(pat, len + 1, [a, b]), k = R(2, Math.min(9, len)), other = pick(PK.filter(p => p !== pk));
    const good = [`${C.ORD[k]} 그림은 ${row[k - 1].n}입니다.`, `빈칸 없이 이어 놓으면 다음에는 ${J(row[len].n, '이', '가')} 옵니다.`, `${a.n}${pat.filter(i => i === 0).length > 1 ? `가 ${pat.filter(i => i === 0).length}번` : '가 1번'}, ${b.n}${pat.filter(i => i === 1).length > 1 ? `가 ${pat.filter(i => i === 1).length}번` : '가 1번'}씩 반복됩니다.`.replace(/([가-힣]+)가 (\d)번/g, (m, w, n) => `${J(w, '이', '가')} ${n}번`)];
    const bad = `${rpt(PAT[other].map(i => [a, b][i].n).join(', '))}됩니다.`;
    return mk(`${row.slice(0, len).map(x => x.e).join(' ')}\n규칙을 잘못 설명한 것은 어느 것일까요?`, bad, good, `${rpt(pat.map(i => [a, b][i].n).join(', '))}돼요.`); };
  const colorNext = two => () => { const cols = sample([['🟦', '파란색'], ['🟩', '초록색'], ['🟨', '노란색'], ['🟥', '빨간색']], 2), sym = cols.map(c => c[0]), pk = pick(PK), pat = PAT[pk], len = pick([6, 8]), row = seq(pat, len + 2, sym), ans = row.slice(len).join('');
    return two ? mk(`${row.slice(0, len).join('')}□□\n${seq(pat.map(i => 1 - i), len, sym).join('')}⬜⬜\n윗줄의 규칙에 맞게 색칠할 때 □□에 알맞은 것은 어느 것일까요?`, ans, [sym[0] + sym[0], sym[0] + sym[1], sym[1] + sym[0], sym[1] + sym[1]], `윗줄은 ${pat.map(i => cols[i][1]).join(', ')}이 반복돼요. 그래서 □□에는 ${ans}가 와요.`)
      : mk(`${row.slice(0, len).join('')} □□\n규칙에 맞게 색칠하면 □□에 알맞은 것은 어느 것일까요?`, ans, [sym[0] + sym[0], sym[0] + sym[1], sym[1] + sym[0], sym[1] + sym[1]], `${pat.map(i => cols[i][1]).join(', ')}이 반복돼요. 그래서 □□에는 ${ans}가 와요.`); };
  // 무늬 꾸미기: 작은 무늬(가로 w칸 × 세로 h칸)를 되풀이해 만든 큰 무늬 (원본은 보도블록·타일 그림)
  const tile = (h, w) => () => { const pal = pick([['🟦', '🟨'], ['🟩', '⬜'], ['🟥', '🟨'], ['🟪', '⬜'], ['◆', '◇'], ['▲', '△']]); let u;
    const gen = () => Array.from({ length: h }, () => Array.from({ length: w }, () => pal[R(0, 1)])), key = t => t.map(r => r.join('')).join(' / '), ok1 = t => new Set(t.flat()).size === 2 && !(w === 2 && t.every(r => r[0] === r[1])) && !(h === 2 && w > 0 && t[0].join() === t[1].join()) && !(w === 3 && t.every(r => r[0] === r[1] && r[1] === r[2]));
    do { u = gen(); } while (!ok1(u));
    const big = Array.from({ length: h === 1 ? 2 : 4 }, (_, r) => Array.from({ length: w * 3 }, (_, c) => u[r % h][c % w]).join('')).join('\n'), ws = new Set(); let guard = 0;
    const shifts = new Set(); for (let dr = 0; dr < h; dr++) for (let dc = 0; dc < w; dc++) shifts.add(key(u.map((_, r) => u[(r + dr) % h].map((_, c2) => u[(r + dr) % h][(c2 + dc) % w]))));
    while (ws.size < 3 && guard++ < 400) { const t = gen(); if (!shifts.has(key(t))) ws.add(key(t)); }
    return mk(`${big}\n위 무늬는 어떤 모양을 규칙적으로 되풀이해서 꾸민 것일까요?`, key(u), [...ws], `「${key(u)}」 모양이 옆으로${h > 1 ? ', 아래로' : ''} 되풀이돼요.`); };
  const T5 = {
    1: fillOne(['♩', '♪', '♫', '♬'], [[0, 1], [0, 0, 1], [0, 1, 1]]), 2: fillTwo(OBJ, [[0, 0, 1], [0, 1, 1]]), 3: fillTwo(['○', '◇', '△', '☆'], [[0, 1, 1, 2], [0, 1, 2]]), 4: fillTwo(['○', '△', '◇', '☆'], [[0, 1, 1, 2], [0, 0, 1, 2]]),
    5: fillOne(['←', '↓', '→', '↑'], [[0, 1, 2, 3], [0, 1, 2], [0, 1, 0, 2]]),
    6: whoRule('연결 모형'), 7: whoRule('공깃돌'), 8: whoRule('바둑돌'), 9: nextNames, 10: nextNames, 11: descRule, 12: descRule, 13: wrongDesc, 14: wrongDesc,
    15: colorNext(false), 16: colorNext(true), 17: tile(2, 2), 18: tile(1, 3), 19: tile(1, 3), 20: tile(2, 3), 21: tile(2, 2),
    22: () => { const d = pick([2, 3, 5, 10]), up = Math.random() < 0.6, a = up ? R(11, 99 - 4 * d) : R(11 + 4 * d, 99), s = range(0, 4).map(i => a + (up ? i : -i) * d), f = (k, u) => `${k}씩 ${u ? '커집니다' : '작아집니다'}.`;
      return mk(`${s.join(' - ')}\n어떤 규칙이 있을까요?`, f(d, up), [f(d, !up), f(d === 10 ? 5 : 10, up), f(d === 3 ? 2 : 3, up), f(d === 10 ? 5 : 10, !up)], `${s[0]}부터 ${d}씩 ${up ? '커지는' : '작아지는'} 규칙이에요.`); },
    23: () => { const d = R(2, 5), a = R(11, 60), s = range(0, 4).map(i => a + i * d), nx = a + 5 * d, f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`「${a}부터 시작하여 ㉠씩 커지는 규칙」\n${s.join(' - ')} - ㉡\n㉠과 ㉡에 알맞은 수를 각각 바르게 쓴 것은 어느 것일까요?`, f(d, nx), [f(d, nx - 1), f(d - 1, nx - 1), f(d + 1, nx), f(d + 1, nx + 1), f(d - 1, nx - 2)], `${a}부터 ${d}씩 커지는 규칙이므로 ㉠ = ${Y(d)}. ${s[4]}보다 ${d}만큼 더 큰 수는 ${nx}이므로 ㉡ = ${Y(nx)}.`); },
    24: () => { const d = R(2, 5), a = R(40, 99), s = range(0, 4).map(i => a - i * d), nx = a - 5 * d, f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`「${a}부터 시작하여 ㉠씩 작아지는 규칙」\n${s.join(' - ')} - ㉡\n㉠과 ㉡에 알맞은 수를 각각 바르게 쓴 것은 어느 것일까요?`, f(d, nx), [f(d, nx + 1), f(d - 1, nx + 1), f(d + 1, nx), f(d + 1, nx - 1), f(d, nx - 1)], `${a}부터 ${d}씩 작아지는 규칙이므로 ㉠ = ${Y(d)}. ${s[4]}보다 ${d}만큼 더 작은 수는 ${nx}이므로 ㉡ = ${Y(nx)}.`); },
    25: () => { const d = pick([1, 2]), a = R(60, 95), s = range(0, 4).map(i => a - i * d), bad = s[3] - d - pick([1, 2]), row = [...s.slice(0, 4), bad];
      return mk(`${row.join(' - ')}\n다음 중 규칙에 맞지 않는 수는 어느 것일까요?`, bad, s.slice(0, 4), `${a}부터 ${d}씩 작아지는 규칙이에요. ${s[3]} 다음에는 ${J(s[3] - d, '이', '가')} 와야 해요.`); },
    26: () => { const d = pick([2, 3, 5]), a = R(11, 60), s = range(0, 4).map(i => a + i * d), bad = s[3] + d + pick([1, 2]), row = [...s.slice(0, 4), bad];
      return mk(`${row.join(' - ')}\n다음 중 규칙에 맞지 않는 수는 어느 것일까요?`, bad, s.slice(0, 4), `${a}부터 ${d}씩 커지는 규칙이에요. ${s[3]} 다음에는 ${J(s[3] + d, '이', '가')} 와야 해요.`); },
    27: () => { const horiz = Math.random() < 0.5, t = R(5, 8), c = R(1, 5), s = horiz ? range(t * 10 + 1, t * 10 + 10) : range(0, 3).map(i => (t - 3 + i) * 10 + c), f = (k, u) => `${k}씩 ${u ? '커지는' : '작아지는'} 규칙`;
      return mk(`수 배열표(한 줄에 10칸씩)에서 ${s[0]}부터 ${s[s.length - 1]}까지 ${horiz ? '가로(→)' : '세로(↓)'}로 어떤 규칙이 있을까요?\n${s.join('  ')}`, f(horiz ? 1 : 10, true), [f(horiz ? 10 : 1, true), f(horiz ? 1 : 10, false), f(horiz ? 10 : 1, false), f(5, true)], `${s.slice(0, 4).join('-')}… 처럼 ${horiz ? '낱개의 수가 1씩' : '10개씩 묶음의 수가 1씩 커져 10씩'} 커져요.`); },
    28: () => { const d = pick([3, 4, 6, 7, 8, 9]), a = R(10, 20), s = range(0, 4).map(i => a + i * d), f = k => `${k}씩 커지는 규칙`;
      return mk(`수 배열표에서 색칠한 수: ${s.join(', ')}\n색칠한 수들은 어떤 규칙이 있을까요?`, f(d), [f(1), f(10), f(d + 1), f(d - 1), f(5)].filter(v => v !== f(d)), `${s.join(' - ')}는 ${d}씩 커지는 규칙이에요.`.replace(/(\d+)는 /, (m, n) => `${J(n, '은', '는')} `)); },
    29: () => { const w = R(4, 7), c = R(2, w - 1), s = [c, c + w, c + 2 * w], f = (k, u = true) => `${k}씩 ${u ? '커지는' : '작아지는'} 규칙`;
      return mk(`1부터 차례로 한 줄에 ${w}칸씩 수를 쓴 표가 있어요. ${c}째 세로줄을 색칠했어요.\n색칠한 칸에 들어갈 수 ${s.join(', ')}에는 어떤 규칙이 있을까요?`, f(w), [f(1), f(2 === w ? 3 : 2), f(w + 1), f(w - 1), f(w, false)].filter(v => v !== f(w)), `아래로 한 칸씩 갈 때마다 ${w}씩 커지는 규칙이 있어요.`); },
    30: () => { const d = R(3, 9), a = R(51, 97 - 2 * d), tr = (x, k) => [x, x + k, x + 2 * k].join(', '); let b; do { b = R(51, 97 - 2 * d); } while (b === a);
      return mk(`색칠한 칸의 수: ${tr(a, d)}\n색칠한 칸의 수들과 같은 규칙으로 된 수로 짝 지어진 것은 어느 것일까요?`, tr(b, d), [tr(b, 1), tr(b, d + 1 > 9 ? d - 2 : d + 1), tr(b, d - 1), tr(R(51, 80), d === 2 ? 3 : 2)], `${tr(a, d).replace(/, /g, ' - ')}는 ${d}씩 커지는 규칙이에요. ${tr(b, d)}도 ${d}씩 커져요.`.replace(/(\d+)는 /, (m, n) => `${J(n, '은', '는')} `)); }
  };
  const M5 = { 1: ['규칙을 찾아 빈칸 채우기', 93], 2: ['규칙을 찾아 빈칸 채우기', 81], 3: ['규칙을 찾아 빈칸 채우기', 85], 4: ['규칙을 찾아 빈칸 채우기', 86], 5: ['규칙을 찾아 빈칸 채우기', 83], 6: ['주어진 규칙에 맞게 구체물을 놓은 것 찾기', 85], 7: ['주어진 규칙에 맞게 구체물을 놓은 것 찾기', 87], 8: ['주어진 규칙에 맞게 구체물을 놓은 것 찾기', 87], 9: ['주어진 규칙에 맞게 구체물을 놓은 것 찾기', 90], 10: ['주어진 규칙에 맞게 구체물을 놓은 것 찾기', 90],
    11: ['구체물을 이용하여 규칙 만들기', 85], 12: ['구체물을 이용하여 규칙 만들기', 88], 13: ['구체물을 이용하여 규칙 만들기', 71], 14: ['구체물을 이용하여 규칙 만들기', 71], 15: ['규칙을 찾아 색칠하기', 85], 16: ['규칙을 찾아 색칠하기', 89], 17: ['규칙을 만들어 무늬 꾸미기', 81], 18: ['규칙을 만들어 무늬 꾸미기', 71], 19: ['규칙을 만들어 무늬 꾸미기', 73], 20: ['규칙을 만들어 무늬 꾸미기', 78],
    21: ['규칙을 만들어 무늬 꾸미기', 71], 22: ['수 배열에서 규칙 찾기', 87], 23: ['수 배열에서 규칙 찾기', 71], 24: ['수 배열에서 규칙 찾기', 69], 25: ['수 배열에서 규칙 찾기', 75], 26: ['수 배열에서 규칙 찾기', 75], 27: ['수 배열표에서 규칙 찾기', 87], 28: ['수 배열표에서 규칙 찾기', 76], 29: ['수 배열표에서 규칙 찾기', 72], 30: ['수 배열표에서 규칙 찾기', 71] };

  // ================= 6단원: 덧셈과 뺄셈(3) =================
  const box = '□ 안에 알맞은 수는 어느 것일까요?';
  const tu = () => { const a = R(1, 9), t = R(1, 8) * 10; return [a, t, a + t]; };
  const tuPic = () => { const a = R(1, 9), t = R(1, 4), s = a + t * 10; return mk(`${rep('🔵', a)}   ${Array(t).fill('🟡×10').join(' ')}\n낱개 ${a}개와 10개씩 묶음 ${t}개가 있어요.\n${a} + ${t * 10} = □\n${box}`, s, [a * 10 + t, s + 10, s - 1, s + 1, (a + t) * 10].filter(v => v > 0 && v <= 100), `낱개 ${a}개와 10개씩 ${t}묶음은 ${Y(s)}.`); };
  const tuPlain = () => { const [a, t, s] = tu(), sw = Math.random() < 0.5, ex = sw ? `${a} + ${t}` : `${t} + ${a}`; return num(`${ex} = □\n${box}`, s, `낱개의 수끼리 더한 다음 10개씩 묶음의 수를 그대로 써요. ${ex} = ${s}`, t, t + 9, [a * 10 + t / 10]); };
  const n1 = style => () => { const x = R(1, 8), y = R(1, 7), z = R(1, 9 - y), n = x * 10 + y, s = n + z;
    return num(style === 'v' ? `  ${n}\n+  ${z}\n────\n   □\n다음을 바르게 계산한 것은 어느 것일까요?` : `${n} + ${z} = □\n${box}`, s, `낱개의 수끼리 더하면 ${y} + ${z} = ${y + z}이고, 10개씩 묶음의 수 ${x}${C.hasBat(x) ? '은' : '는'} 그대로 써요. ${n} + ${z} = ${s}`, x * 10, x * 10 + 9, [n + z * 10 <= 100 ? n + z * 10 : s - 2]); };
  const tt = () => { const a = R(1, 7), b = R(1, 8 - a), s = (a + b) * 10; return num(`${a * 10} + ${b * 10} = □\n${box}`, s, `10개씩 묶음 ${a}개와 ${b}개를 더하면 ${a + b}개예요. ${a * 10} + ${b * 10} = ${s}`, s - 3, s + 3, [a + b]); };
  const nn = () => { const x1 = R(1, 7), x2 = R(1, 8 - x1), y1 = R(1, 7), y2 = R(1, 9 - y1), a = x1 * 10 + y1, b = x2 * 10 + y2, s = a + b;
    return mk(`${a} + ${b} = □\n${box}`, s, [s - 1, s + 1, s + 10 <= 100 ? s + 10 : s - 10, Math.abs(a - b) || s + 2, s - 2], `낱개의 수끼리 더한 다음 10개씩 묶음의 수끼리 더해요. ${y1} + ${y2} = ${y1 + y2}, ${x1 * 10} + ${x2 * 10} = ${(x1 + x2) * 10}이므로 ${a} + ${b} = ${s}`); };
  const m1 = style => () => { const x = R(1, 8), y = R(2, 9), z = R(1, y), n = x * 10 + y, r = n - z;
    const q = style === 'pic' ? `${Array(x).fill('🔴×10').join(' ')} ${rep('🔴', y)}\n10개씩 묶음 ${x}개와 낱개 ${y}개 중에서 낱개 ${z}개를 덜어 냈어요.\n${n} − ${z} = □\n${box}` : style === 'diff' ? `두 수 ${n}, ${z}의 차는 얼마일까요?` : `${n} − ${z} = □\n${box}`;
    return mk(q, r, [x, y - z, r + 10 <= 100 ? r + 10 : r - 10, r + 1, r - 1, n + z].filter(v => v >= 0 && v <= 100), `낱개의 수끼리 뺀 다음 10개씩 묶음의 수를 그대로 써요. ${y} − ${z} = ${y - z}이므로 ${n} − ${z} = ${r}`); };
  const tm = style => () => { const a = R(3, 9), b = R(1, a - 1), r = (a - b) * 10;
    return mk(style === 'v' ? `  ${a * 10}\n− ${b * 10}\n────\n다음 뺄셈을 바르게 한 것은 어느 것일까요?` : `10개씩 묶음 ${a}개 중에서 ${b}개를 덜어 냈어요.\n${a * 10} − ${b * 10} = □\n${box}`, r, [r - 1, r + 1, r + 10, a - b, r - 10].filter(v => v > 0 && v <= 100), `10개씩 묶음 ${a}개에서 ${b}개를 빼면 ${a - b}개가 남아요. ${a * 10} − ${b * 10} = ${r}`); };
  const mm = style => () => { const x1 = R(3, 9), x2 = R(1, x1 - 1), y1 = R(1, 9), y2 = R(0, y1), a = x1 * 10 + y1, b = x2 * 10 + y2, r = a - b;
    return mk(style === 'arrow' ? `${a}  →(−${b})→  □\n빈 곳에 알맞은 수는 어느 것일까요?` : `${a} − ${b} = □\n${box}`, r, [r - 1, r + 1, r + 10 <= 100 ? r + 10 : r - 2, r - 10 > 0 ? r - 10 : r + 2, r + 2], `낱개의 수는 낱개의 수끼리, 10개씩 묶음의 수는 10개씩 묶음의 수끼리 계산해요. ${a} − ${b} = ${r}`); };
  const T6 = {
    1: tuPic, 2: tuPic, 3: tuPlain, 4: tuPlain,
    5: () => { const x = R(1, 4), y = R(1, 5), z = R(1, 9 - y), n = x * 10 + y, s = n + z; return mk(`${Array(x).fill('🥚×10').join(' ')} ${rep('🥚', y)}   +   ${rep('🥚', z)}\n${n} + ${z} = □\n${box}`, s, [s + 10, n * 10 + z > 100 ? s - 1 : s + 1, z * 10 + n > 100 ? s - 2 : z * 10 + n, s - 1, s + 2], `낱개의 수끼리 더하면 ${y} + ${z} = ${y + z}이고, 10개씩 묶음 ${x}개는 그대로예요. ${n} + ${z} = ${s}`); },
    6: n1('v'), 7: n1('h'), 8: n1('h'),
    9: () => { const a = R(1, 6), b = R(1, 8 - a), s = (a + b) * 10; return mk(`「${a * 10} + ${b * 10}」을 계산하여 「${a + b}」라고 잘못 썼어요. 바르게 계산한 값은 어느 것일까요?`.replace(`「${a + b}」라고`, `「${a + b}」${C.hasBat(a + b) ? '이라고' : '라고'}`), s, [a + b, a * 10 + b, s + 10, s - 10].filter(v => v > 0), `일의 자리에 0을 꼭 써야 해요. ${a * 10} + ${b * 10} = ${s}`); },
    10: tt, 11: tt, 12: nn, 13: nn, 14: nn, 15: m1('pic'),
    16: () => { const x = R(1, 8), y = R(2, 9), z = R(1, y), o = y - z, n = x * 10 + y, r = x * 10 + o;
      return mk(`「${n} − ${z}」를 세로로 계산해요. 먼저 낱개끼리 계산한 값과, 다 계산한 값을 차례로 쓴 것은 어느 것일까요?`, `${o}, ${r}`, [`${o}, ${r + 10}`, `${o + 1 <= 9 ? o + 1 : o - 1}, ${r}`, `${o}, ${x}`, `${z}, ${r}`, `${y}, ${r + 10}`], `먼저 낱개의 수부터 계산해요. ${y} − ${z} = ${o}이고, 10개씩 묶음의 수 ${J(x, '은', '는')} 그대로 쓰므로 ${n} − ${z} = ${Y(r)}.`); },
    17: m1('h'), 18: m1('diff'), 19: tm('pic'),
    20: () => { const a = R(3, 9), b = R(1, a - 1), f = (p, q) => `${p * 10}, ${q * 10}`;
      return mk(`10개씩 묶음 ${a}개 중에서 ${b}개를 덜어 냈어요.\n${a * 10} − □ = □\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(b, a - b), uniq([f(a - b, b), f(b, a - b + 1), f(b + 1, a - b), f(b, b), f(a - b, a - b), f(b - 1 || b + 2, a - b)]).filter(v => v !== f(b, a - b)), `10개씩 ${a}묶음에서 10개씩 ${b}묶음을 빼면 10개씩 ${a - b}묶음이 남아요. ${a * 10} − ${b * 10} = ${(a - b) * 10}`); },
    21: tm('v'), 22: mm('h'), 23: mm('h'), 24: mm('arrow'),
    25: () => { const k = R(1, 4), t = R(2, 8), o = R(0, 7 - k), a = t * 10 + o, s = [a + k, a + 1 + k, a + 2 + k];
      return mk(`${a} + ${k} = □\n${a + 1} + ${k} = □\n${a + 2} + ${k} = □   →  합이 □씩 커집니다.\n□ 안에 알맞은 수를 순서대로 쓴 것은 어느 것일까요?`, `${s.join(', ')}, 1`, [`${s[0]}, ${s[0] - 1}, ${s[0] - 2}, 1`, `${s[0]}, ${s[0] + 2}, ${s[0] + 4}, 2`, `${s[0]}, ${s[0] - 2}, ${s[0] - 4}, 2`, `${s.join(', ')}, 2`], `${a} + ${k} = ${s[0]}, ${a + 1} + ${k} = ${s[1]}, ${a + 2} + ${k} = ${s[2]}. 더해지는 수가 1씩 커지고 더하는 수가 같으면 합도 1씩 커져요.`); },
    26: () => { const t = R(2, 8) * 10, k = R(1, 6), s = [t + k, t + k + 1, t + k + 2];
      return mk(`${t} + ${k} = □\n${t} + ${k + 1} = □\n${t} + ${k + 2} = □   →  합이 □씩 커집니다.\n□ 안에 알맞은 수를 순서대로 쓴 것은 어느 것일까요?`, `${s.join(', ')}, 1`, [`${s[0] - 1}, ${s[0] + 1}, ${s[0] + 3}, 2`, `${s[0]}, ${s[0] - 1}, ${s[0] - 2}, 1`, `${s.join(', ')}, 2`, `${s[0] - 1}, ${s[0]}, ${s[0] + 1}, 1`], `${t} + ${k} = ${s[0]}, ${t} + ${k + 1} = ${s[1]}, ${t} + ${k + 2} = ${s[2]}. 더해지는 수가 같고 더하는 수가 1씩 커지면 합도 1씩 커져요.`); },
    27: () => { const t = R(2, 8) * 10, k = R(3, 9), s = [t + k, t + k - 1, t + k - 2];
      return mk(`${t} + ${k} = □\n${t} + ${k - 1} = □\n${t} + ${k - 2} = □   →  합이 □씩 작아집니다.\n□ 안에 알맞은 수를 순서대로 쓴 것은 어느 것일까요?`, `${s.join(', ')}, 1`, [`${s[0]}, ${s[0] + 1}, ${s[0] + 2}, 1`, `${s[2]}, ${s[1]}, ${s[0]}, 1`, `${s[0]}, ${s[0] - 2}, ${s[0] - 4}, 2`, `${s.join(', ')}, 2`], `${t} + ${k} = ${s[0]}, ${t} + ${k - 1} = ${s[1]}, ${t} + ${k - 2} = ${s[2]}. 더해지는 수가 같고 더하는 수가 1씩 작아지면 합도 1씩 작아져요.`); },
    28: () => { const b = R(1, 3), o = R(1, 9), a = (b + 1) * 10 + o, m = Math.min(4, 9 - b - 1 + 1), xs = range(0, 3).map(i => a + i * 10).filter(v => v < 100), r = xs.map(v => v - b * 10), n = xs.length;
      return mk(`${xs.map(v => `${v} − ${b * 10} = □`).join('\n')}\n빈칸에 알맞은 수를 순서대로 쓴 것은 어느 것일까요?`, r.join(', '), [r.map((v, i) => r[0] - i).join(', '), r.map((v, i) => r[0] + i).join(', '), r.map((v, i) => r[0] + i * 20).filter(v => v <= 100).join(', '), r.map(v => v + 10).join(', ')].filter(s => s.split(', ').length === n), `10씩 커지는 수에서 같은 수를 빼면 차도 10씩 커져요.`); },
    29: () => { const a = R(4, 9) * 10 + R(1, 9), s = [a - 10, a - 20, a - 30];
      return mk(`${a} − 10 = □\n${a} − 20 = □\n${a} − 30 = □   →  차가 □씩 작아집니다.\n□ 안에 알맞은 수를 순서대로 쓴 것은 어느 것일까요?`, `${s.join(', ')}, 10`, [`${s[0]}, ${s[0] - 1}, ${s[0] - 2}, 1`, `${s[0]}, ${s[0] + 1}, ${s[0] + 2}, 1`, `${s[0]}, ${s[0] - 5}, ${s[0] - 10}, 5`, `${s.join(', ')}, 1`], `${a} − 10 = ${s[0]}, ${a} − 20 = ${s[1]}, ${a} − 30 = ${s[2]}. 빼지는 수가 같고 빼는 수가 10씩 커지면 차는 10씩 작아져요.`); },
    30: () => { const a = R(1, 4) * 10 + R(1, 4), b = 10 + R(1, 5), ga = a + b + 30, c = R(5, 9) * 10 + R(6, 9), d = 10 + R(1, 5), na = c - 3 - d, f = (x, y) => `${x}, ${y}`;
      return mk(`${a} + ${b} = ${a + b}\n${a} + ${b + 10} = □\n${a} + ${b + 20} = □\n${a} + ${b + 30} = (가)\n\n${c} − ${d} = ${c - d}\n${c - 1} − ${d} = □\n${c - 2} − ${d} = □\n${c - 3} − ${d} = (나)\n규칙을 이용하여 (가), (나)에 알맞은 수를 순서대로 구한 것은 어느 것일까요?`, f(ga, na), [f(ga - 10, na), f(ga, na + 1), f(ga - 10, na + 1), f(ga, na - 1), f(ga + 10 <= 100 ? ga + 10 : ga - 20, na)], `같은 수에 10씩 커지는 수를 더하면 합도 10씩 커지므로 (가) = ${Y(ga)}. 1씩 작아지는 수에서 같은 수를 빼면 차도 1씩 작아지므로 (나) = ${Y(na)}.`); }
  };
  const M6 = { 1: ['받아올림이 없는 (몇십)+(몇)', 88], 2: ['받아올림이 없는 (몇십)+(몇)', 91], 3: ['받아올림이 없는 (몇십)+(몇)', 86], 4: ['받아올림이 없는 (몇십)+(몇)', 85], 5: ['받아올림이 없는 (몇십몇)+(몇)', 89], 6: ['받아올림이 없는 (몇십몇)+(몇)', 86], 7: ['받아올림이 없는 (몇십몇)+(몇)', 84], 8: ['받아올림이 없는 (몇십몇)+(몇)', 87], 9: ['받아올림이 없는 (몇십)+(몇십)', 78], 10: ['받아올림이 없는 (몇십)+(몇십)', 89],
    11: ['받아올림이 없는 (몇십)+(몇십)', 88], 12: ['받아올림이 없는 (몇십몇)+(몇십몇)', 84], 13: ['받아올림이 없는 (몇십몇)+(몇십몇)', 84], 14: ['받아올림이 없는 (몇십몇)+(몇십몇)', 85], 15: ['받아내림이 없는 (몇십몇)−(몇)', 88], 16: ['받아내림이 없는 (몇십몇)−(몇)', 80], 17: ['받아내림이 없는 (몇십몇)−(몇)', 86], 18: ['받아내림이 없는 (몇십몇)−(몇)', 85], 19: ['(몇십)−(몇십)', 90], 20: ['(몇십)−(몇십)', 88],
    21: ['(몇십)−(몇십)', 87], 22: ['받아내림이 없는 (몇십몇)−(몇십몇)', 82], 23: ['받아내림이 없는 (몇십몇)−(몇십몇)', 83], 24: ['받아내림이 없는 (몇십몇)−(몇십몇)', 84], 25: ['덧셈식에서 규칙 찾기', 85], 26: ['덧셈식에서 규칙 찾기', 86], 27: ['덧셈식에서 규칙 찾기', 85], 28: ['뺄셈식에서 규칙 찾기', 82], 29: ['뺄셈식에서 규칙 찾기', 81], 30: ['뺄셈식에서 규칙 찾기', 78] };

  const U = (unit, key, T, META) => C.unit({ unit, key, max: 100, T, META });
  return { units: [U('100까지의 수', '1-2-0', T1, M1), U('덧셈과 뺄셈(1)', '1-2-1', T2, M2), U('모양과 시각', '1-2-2', T3, M3), U('덧셈과 뺄셈(2)', '1-2-3', T4, M4), U('규칙 찾기', '1-2-4', T5, M5), U('덧셈과 뺄셈(3)', '1-2-5', T6, M6)] };
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_1_2;
