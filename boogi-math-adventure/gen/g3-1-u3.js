// 스쿨 go 문제 생성기 — 초3 1학기 3단원 「나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-1] 03. 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 모든 나눗셈은 곱셈구구 범위(나누어지는 수 81 이하)에서 나누어떨어져요.
const GEN_3_1_3 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, rep, mk, near } = C;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const ro = n => `${n}${[3, 6, 0].includes(n % 10) ? '으로' : '로'}`;   // 3으로 / 4로 / 7로
  const FOOD = [{ n: '밤', e: '🌰' }, { n: '과자', e: '🍪' }, { n: '복숭아', e: '🍑' }, { n: '초콜릿', e: '🍫' }, { n: '사과', e: '🍎' }, { n: '귤', e: '🍊' }, { n: '사탕', e: '🍬' }, { n: '도넛', e: '🍩' }, { n: '딸기', e: '🍓' }];
  // 서로 다른 두 수 a, b (나누는 수 a, 몫 b)
  const fact = (lo = 2, hi = 9, maxD = 81) => { let a, b; do { [a, b] = sample(range(lo, hi), 2); } while (a * b > maxD); return [a, b, a * b]; };
  const div = (D, a, b) => `${D} ÷ ${a} = ${b}`, mul = (a, b) => `${a} × ${b} = ${a * b}`;
  // D의 다른 곱셈식 (a를 쓰지 않는 것)
  const others = (D, a) => range(2, 9).filter(c => D % c === 0 && c !== a && D / c !== a && D / c >= 2 && D / c <= 9).map(c => mul(c, D / c));
  const groups = (e, size, cnt) => Array(cnt).fill(rep(e, size)).join('  ');

  // 5·6: 똑같이 나누기
  const bundlePic = () => { const D = pick([12, 18, 20]), t = pick(FOOD), ps = range(2, 10).filter(g => D % g === 0 && D / g >= 2), a = pick(ps), b = D / a;
    return mk(`${rep(t.e, D)}\n${t.n} ${D}개를 한 사람에게 ${a}개씩 나누어 주려고 해요. ${J(t.n, '을', '를')} 바르게 묶은 것은 어느 것일까요?`, groups(t.e, a, b), shuffle(ps.filter(g => g !== a)).map(g => groups(t.e, g, D / g)), `${D}개를 ${a}개씩 묶으면 ${b}묶음이 돼요.`); };
  // 10·11: 뺄셈식 → 나눗셈식 빈칸
  const subBlank = () => { const b = R(3, 5), a = pick(range(2, 9).filter(v => v !== b)), D = a * b, t = pick(FOOD), f = (x, y, z) => `${x}, ${y}, ${z}`;
    return mk(`${D <= 20 ? rep(t.e, D) + '\n' : ''}${t.n} ${D}개를 ${a}개씩 몇 번 덜어 낼 수 있는지 뺄셈식으로 나타낸 뒤 나눗셈식으로 나타내려고 해요.\n${D}${' − ' + a}${(' − ' + a).repeat(b - 2)} − ㉠ = 0\n→ ${D} ÷ ㉡ = ㉢\n㉠, ㉡, ㉢에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(a, a, b), shuffle([f(b, a, b), f(b, b, a), f(a, b, a), f(a, b, b), f(b, a, a)]), `${D}에서 ${J(a, '을', '를')} ${b}번 빼면 0이 되므로 나눗셈식으로 나타내면 ${Y(div(D, a, b))}.`); };
  // 12·13: 뺄셈식 → 나눗셈식
  const subToDiv = (lo, hi) => () => { const b = R(lo, hi), a = pick(range(2, 9).filter(v => v !== b)), D = a * b, ex = `${D}${(' − ' + a).repeat(b)} = 0`;
    return mk(`${ex}\n뺄셈식을 나눗셈식으로 바르게 나타낸 것은 어느 것일까요?`, div(D, a, b), shuffle([div(D, a, a), div(D, b, a), div(D, b, b), div(D, a, b + 1), div(D, a, b - 1)]), `${D}에서 ${J(a, '을', '를')} ${b}번 빼면 0이 돼요. → ${div(D, a, b)}`); };
  // 14~16: 문장 → 나눗셈식
  const give = () => { const [a, b, D] = fact(), t = pick([['색종이', '장'], ['연필', '자루'], ['공책', '권'], ['스티커', '장'], ['구슬', '개']]), g = pick([['한 모둠에', '모둠에게', '모둠'], ['한 명에게', '명에게', '명']]);
    return mk(`「${t[0]} ${D}${J(t[1], '을', '를')} ${g[0]} ${a}${t[1]}씩 나누어 준다면 ${b}${g[1]} 나누어 줄 수 있어요.」\n위 글을 나눗셈식으로 알맞게 나타낸 것은 어느 것일까요?`, div(D, a, b), shuffle([div(D, b, a), mul(a, b), mul(b, a), `${D} − ${a} = ${D - a}`]), `${t[0]} ${D}${J(t[1], '을', '를')} ${a}${t[1]}씩 묶으면 ${b}묶음이 되므로 나눗셈식으로 나타내면 ${Y(div(D, a, b))}.`); };
  const pack = list => () => { const [a, b, D] = fact(), t = pick(list);
    return mk(`「${t[0]} ${D}${J(t[1], '을', '를')} ${t[2]} 한 개에 ${a}${t[1]}씩 담으려면 ${J(t[2], '은', '는')} 모두 ${b}개가 있어야 해요.」\n위 문장을 나눗셈식으로 바르게 나타낸 것은 어느 것일까요?`, div(D, a, b), shuffle([div(D, b, a), mul(a, b), mul(b, a), `${D} − ${a} = ${D - a}`]), `${t[0]} ${D}${J(t[1], '을', '를')} ${a}${t[1]}씩 묶으면 ${b}묶음이 되므로 나눗셈식으로 바르게 나타낸 것은 ${Y(div(D, a, b))}.`); };
  // 21~24: 몫을 구할 때 필요한 곱셈식
  const needMul = say => () => { const a = R(2, 9), b = R(2, 9), D = a * b, ok = mul(a, b);
    const w = uniq([...shuffle(others(D, a)).slice(0, 2), ...shuffle([b - 1, b + 1, b + 2, b - 2].filter(v => v >= 1 && v <= 9)).map(v => mul(a, v)), ...shuffle([a - 1, a + 1].filter(v => v >= 2 && v <= 9)).map(v => mul(v, b))]);
    return mk(say(`${D} ÷ ${a}`), ok, w, `${D} ÷ ${a} = □ ↔ ${a} × □ = ${D}. ${a}단 곱셈구구에서 ${ok}이므로 몫은 ${Y(b)}.`); };
  // 29·30: ○단 곱셈구구로 몫을 구할 수 있는 나눗셈
  const whichDan = say => () => { const k = R(3, 9), b = R(2, 9), ok = `${k * b} ÷ ${k}`;
    const pool = []; for (const d of range(2, 9)) for (const q of range(2, 9)) if (d !== k && q !== k && (d * q) % k !== 0) pool.push(`${d * q} ÷ ${d}`);
    return mk(say(k), ok, sample(pool, 3), `□ ÷ △의 몫을 구할 때에는 △단 곱셈구구를 이용해요. 나누는 수가 ${k}인 것은 ${Y(ok)}. → ${div(k * b, k, b)} ↔ ${mul(k, b)}`); };

  const T = {
    1: () => { const [a, b, D] = fact();
      return mk(`「${D} 나누기 ${J(a, '은', '는')} ${J(b, '과', '와')} 같습니다.」\n문장을 나눗셈식으로 바르게 나타낸 것은 어느 것일까요?`, div(D, a, b), shuffle([div(D, b, a), div(a, b, D), `${D} × ${a} = ${b}`, `${D} − ${a} = ${b}`]), `${J(D, '은', '는')} 나누어지는 수, ${J(a, '은', '는')} 나누는 수, ${J(b, '은', '는')} 몫이에요. → (나누어지는 수) ÷ (나누는 수) = (몫)`); },
    2: () => { const [a, b, D] = fact(), a2 = a < 9 && a + 1 !== b ? a + 1 : a - 1;
      return mk(`「${J(D, '을', '를')} ${ro(a)} 나누면 ${J(b, '이', '가')} 됩니다.」\n나눗셈식으로 바르게 나타낸 것은 어느 것일까요?`, div(D, a, b), shuffle([div(D, b, a), div(a2 * b, a2, b), div(a, b, D), div(D, a, a)]), `나눗셈식으로 나타내면 ${Y(div(D, a, b))}.`); },
    3: () => { const [a, b, D] = fact(), L = ['㉠', '㉡', '㉢', '㉣'], ok = sample([0, 1, 2, 3], 2).sort(), is = i => ok.includes(i);
      const st = [`나누어지는 수는 ${Y(is(0) ? D : a)}.`, `몫은 ${Y(is(1) ? b : a)}.`, is(2) ? `「${D} 나누기 ${J(a, '은', '는')} ${J(b, '과', '와')} 같습니다.」라고 읽어요.` : `「${a} 나누기 ${J(D, '은', '는')} ${J(b, '과', '와')} 같습니다.」라고 읽어요.`, `나누는 수는 ${Y(is(3) ? a : D)}.`];
      const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(p => `${L[p[0]]}, ${L[p[1]]}`), ans = `${L[ok[0]]}, ${L[ok[1]]}`;
      return mk(`${div(D, a, b)}\n${st.map((s, i) => `${L[i]} ${s}`).join('\n')}\n위 나눗셈식에 대한 설명으로 옳은 것끼리 짝 지은 것은 어느 것일까요?`, ans, shuffle(pairs.filter(p => p !== ans)), `나누어지는 수는 ${D}, 나누는 수는 ${a}, 몫은 ${Y(b)}. 또, 「${D} 나누기 ${J(a, '은', '는')} ${J(b, '과', '와')} 같습니다.」라고 읽어요.`); },
    4: () => { const q = R(2, 9), a = pick(range(2, 9).filter(v => v !== q)), cs = sample(range(2, 9).filter(v => v !== q), 2), de = [1, 2, 3].map(() => sample(range(2, 9).filter(v => v !== q), 2));
      const ok = div(q * a, a, q), w = [...cs.map(c => div(q * c, q, c)), ...de.map(([d, e]) => div(d * e, d, e))];
      return mk(`몫이 ${q}인 나눗셈식은 어느 것일까요?`, ok, w, `${ok}의 몫은 ${Y(q)}. ${div(q * cs[0], q, cs[0])}의 몫은 ${Y(cs[0])}.`); },
    5: () => { const [a, b, D] = fact(2, 9, 30), t = pick(FOOD);
      return mk(`${rep(t.e, D)}\n${t.n} ${D}개를 ${a}묶음으로 똑같이 나누면 한 묶음에 있는 ${t.n}의 개수는 몇 개일까요?`, `${b}개`, uniq([a, ...near(b, 1, 15)]).map(v => `${v}개`), `${t.n} ${D}개를 ${a}묶음으로 똑같이 나누면 한 묶음에 있는 ${t.n}의 개수는 ${b}개예요.`); },
    6: () => { const [a, b, D] = fact(2, 9, 30), t = pick(FOOD), box = pick(['상자', '접시', '봉지', '바구니']), f = (x, y) => `${box} ${y}개에 ${x}개씩`;
      return mk(`${rep(t.e, D)}\n${t.n} ${D}개를 ${box} ${a}개에 똑같이 나누어 담으려고 해요. ${J(t.n, '을', '를')} 알맞게 나눈 것은 어느 것일까요?`, f(b, a), shuffle([f(a, b), f(b + 1, a), f(b - 1, a), f(b, a + 1)]), `${t.n} ${D}개를 ${box} ${a}개에 똑같이 나누어 담아야 하므로 ${box} 한 개에 ${b}개씩 담아야 해요.`); },
    7: bundlePic, 8: bundlePic,
    9: () => { const [b, a] = pick([[3, 4], [4, 3], [2, 6], [6, 2], [3, 6], [6, 3], [2, 9], [4, 6], [6, 4], [3, 8], [4, 5], [5, 4], [2, 8], [2, 10]]), D = a * b, t = pick(FOOD), first = Math.random() < 0.5;   // b개씩 a묶음
      const ok = first ? div(D, b, a) : div(D, a, b);
      return mk(`${Array(a).fill(rep(t.e, b)).join('  ')}\n그림을 보고 알맞게 나타낸 나눗셈식은 어느 것일까요?`, ok, [mul(b, a), `${D} − ${b} = ${D - b}`, div(D + b, b, a + 1), div(D - b, b, a - 1)], `${t.n} ${D}개를 ${b}개씩 묶으면 ${a}묶음이에요. → ${div(D, b, a)}, ${div(D, a, b)}`); },
    10: subBlank, 11: subBlank,
    12: subToDiv(4, 6), 13: subToDiv(5, 7),
    14: give,
    15: pack([['색종이', '장', '봉투'], ['엽서', '장', '봉투'], ['딱지', '장', '상자'], ['카드', '장', '주머니']]),
    16: pack([['사탕', '개', '봉지'], ['구슬', '개', '주머니'], ['쿠키', '개', '상자'], ['딸기', '개', '접시'], ['젤리', '개', '봉지']]),
    17: () => { const [r, c] = pick([[2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9], [3, 4], [3, 5], [3, 6], [3, 7], [3, 8]]), D = r * c, t = pick(FOOD);
      const fs = range(2, D / 2).filter(x => D % x === 0), good = shuffle(fs.flatMap(x => [mul(x, D / x), div(D, x, D / x)]));
      const ans = pick([mul(r, c + 1), mul(r + 1, c), div(r * (c + 1), r, c + 1), div((r + 1) * c, c, r + 1)]);
      return mk(`${Array(r).fill(rep(t.e, c)).join('\n')}\n그림을 보고 만들 수 있는 곱셈식이나 나눗셈식이 아닌 것은 어느 것일까요?`, ans, good, `${t.n} ${D}개를 ${fs.map(x => `${x}개씩`).join(', ')} 똑같이 나누어 묶을 수 있어요. ${J(ans, '은', '는')} ${D}개로 만들 수 있는 식이 아니에요.`); },
    18: () => { const [a, b, D] = fact(), [n1, n2] = sample(NAMES, 2), big = Math.max(a, b), small = Math.min(a, b), who = a > b ? n1 : n2, other = a > b ? n2 : n1, f = (n, v) => `${n}, □ = ${v}`;   // n1의 □ = a, n2의 □ = b
      return mk(`${J(mul(a, b), '을', '를')} ${J(n1, '과', '와')} ${J(n2, '이', '가')} 나눗셈식으로 각각 나타냈어요.\n${n1}: ${D} ÷ □ = ${b}\n${n2}: ${D} ÷ □ = ${a}\n□ 안에 알맞은 수가 더 큰 사람과 그 수를 바르게 짝 지은 것은 어느 것일까요?`, f(who, big), [f(other, big), f(who, small), f(other, small)], `${n1}: ${div(D, a, b)}이므로 □ = ${a}, ${n2}: ${div(D, b, a)}이므로 □ = ${Y(b)}. □ 안에 알맞은 수가 더 큰 사람은 ${Y(who)}.`); },
    19: () => { const [a, b, D] = fact(), ok = Math.random() < 0.5 ? mul(a, b) : mul(b, a);
      return mk(`${div(D, a, b)}\n나눗셈식을 곱셈식으로 바르게 나타낸 것은 어느 것일까요?`, ok, shuffle([mul(a, a), mul(b, b), ...[b - 1, b + 1].filter(v => v >= 2 && v <= 9).map(v => mul(a, v)), ...[a - 1, a + 1].filter(v => v >= 2 && v <= 9).map(v => mul(b, v))]), `하나의 나눗셈식을 곱셈식 2개로 나타낼 수 있어요. ${div(D, a, b)} → ${mul(a, b)}, ${mul(b, a)}`); },
    20: () => { const [a, b, D] = fact(), ok = Math.random() < 0.5 ? div(D, a, b) : div(D, b, a);
      return mk(`곱셈식 ${J(mul(a, b), '을', '를')} 나눗셈식으로 바르게 나타낸 것은 어느 것일까요?`, ok, shuffle([div(b, a, D), div(a, b, D), div(D, a, a), div(D, b, b), `${Math.max(a, b)} ÷ ${Math.min(a, b)} = ${Math.max(a, b) - Math.min(a, b)}`]), `하나의 곱셈식을 나눗셈식 2개로 나타낼 수 있어요. ${mul(a, b)} → ${div(D, a, b)}, ${div(D, b, a)}`); },
    21: needMul(x => `${x}의 몫을 구할 때 필요한 곱셈식은 어느 것일까요?`),
    22: needMul(x => `${x}의 몫을 구하려고 해요. 필요한 곱셈식은 어느 것일까요?`),
    23: needMul(x => `다음 중 ${x}의 몫을 구할 때 필요한 곱셈식은 어느 것일까요?`),
    24: needMul(x => `${x}의 몫을 구할 때, 필요한 곱셈식은 어느 것일까요?`),
    25: () => { const rows = [6, 7, 8, 9], cols = range(3, 9), all = {};
      for (const r of rows) for (const c of cols) { all[`${r * c} ÷ ${r}`] = c; all[`${r * c} ÷ ${c}`] = r; }
      const keys = Object.keys(all), q = R(3, 9), [given, ok] = sample(keys.filter(k => all[k] === q), 2), w = [], used = new Set([q]);
      for (const k of shuffle(keys)) if (!used.has(all[k]) && w.length < 3) { w.push(k); used.add(all[k]); }
      const tb = [`× | ${cols.join(' ')}`, ...rows.map(r => `${r} | ${cols.map(c => r * c).join(' ')}`)].join('\n');
      return mk(`${tb}\n곱셈표를 이용하여 나눗셈의 몫을 구하려고 해요. ${J(given, '과', '와')} 몫이 같은 나눗셈은 어느 것일까요?`, ok, w, `${given} = ${q}, ${ok} = ${q}, ${w.map(k => `${k} = ${all[k]}`).join(', ')}. 몫이 같은 것은 ${Y(ok)}.`); },
    26: () => { const k = R(3, 9), s = Math.min(Math.max(k - 1, 2), 7), rows = [s, s + 1, s + 2], cols = range(1, 9), ans = k * R(2, 9);
      const w = uniq(rows.filter(r => r !== k).flatMap(r => cols.map(c => r * c)).filter(v => v % k !== 0 && v > k));
      const tb = [`× | ${cols.join(' ')}`, ...rows.map(r => `${r} | ${cols.map(c => r * c).join(' ')}`)].join('\n');
      return mk(`${tb}\n곱셈표를 보고 ${ro(k)} 똑같이 나누어지는 수를 찾으면 어느 것일까요?`, ans, shuffle(w), `${ro(k)} 똑같이 나누어지는 수는 ${k}단 곱셈구구에 있는 수예요. ${mul(k, ans / k)}이므로 ${Y(ans)}.`); },
    27: () => { const [a, b, D] = fact();
      return mk(`${D} ÷ ${a}의 몫을 구하려고 할 때 이용해야 할 곱셈구구는 몇 단 곱셈구구일까요?`, `${a}단 곱셈구구`, shuffle(range(2, 9).filter(v => v !== a && v !== b)).map(v => `${v}단 곱셈구구`), `${D} ÷ ${a}의 몫을 구하려면 나누는 수인 ${a}단 곱셈구구를 이용해야 해요. → ${mul(a, b)}`); },
    28: () => { const [a, b, D] = fact(), a2 = pick(range(2, 9).filter(v => v !== a && v !== b));
      return mk(`${D} ÷ ${a}의 몫을 구할 때 필요한 곱셈구구는 어느 것일까요?`, mul(a, b), shuffle([...[b - 1, b + 1, b - 2, b + 2].filter(v => v >= 1 && v <= 9).map(v => mul(a, v)), mul(a2, pick(range(2, 9).filter(v => a2 * v !== D)))]), `${D} ÷ ${a}의 몫을 구할 때에는 ${a}단 곱셈구구를 이용해요. → ${mul(a, b)}`); },
    29: whichDan(k => `${k}단 곱셈구구를 이용하여 몫을 구할 수 있는 나눗셈은 어느 것일까요?`),
    30: whichDan(k => `다음 중 ${k}단 곱셈구구로 몫을 구할 수 있는 나눗셈식은 어느 것일까요?`)
  };
  const META = { 1: ['나눗셈식 알아보기', 94], 2: ['나눗셈식 알아보기', 93], 3: ['나눗셈식 알아보기', 70], 4: ['나눗셈식 알아보기', 92], 5: ['똑같이 나누어 한 묶음 안에 있는 개수 구하기', 88],
    6: ['똑같이 나누어 묶음의 개수 구하기', 68], 7: ['똑같이 나누어 묶음의 개수 구하기', 81], 8: ['똑같이 나누어 묶음의 개수 구하기', 80], 9: ['똑같이 나누어 묶음의 개수 구하기', 76], 10: ['뺄셈식 이용하여 똑같이 나누기', 73],
    11: ['뺄셈식 이용하여 똑같이 나누기', 72], 12: ['뺄셈식 이용하여 똑같이 나누기', 79], 13: ['뺄셈식 이용하여 똑같이 나누기', 76], 14: ['똑같이 나누어 묶음의 개수 구하는 실생활 문제 해결하기', 90], 15: ['똑같이 나누어 묶음의 개수 구하는 실생활 문제 해결하기', 84],
    16: ['똑같이 나누어 묶음의 개수 구하는 실생활 문제 해결하기', 83], 17: ['곱셈과 나눗셈의 관계', 82], 18: ['곱셈과 나눗셈의 관계', 86], 19: ['곱셈과 나눗셈의 관계', 92], 20: ['곱셈과 나눗셈의 관계', 83],
    21: ['나눗셈의 몫을 곱셈식으로 구하기', 92], 22: ['나눗셈의 몫을 곱셈식으로 구하기', 92], 23: ['나눗셈의 몫을 곱셈식으로 구하기', 91], 24: ['나눗셈의 몫을 곱셈식으로 구하기', 92], 25: ['나눗셈의 몫을 곱셈표를 이용하여 구하기', 77],
    26: ['나눗셈의 몫을 곱셈표를 이용하여 구하기', 80], 27: ['나눗셈의 몫을 곱셈구구를 이용하여 구하기', 95], 28: ['나눗셈의 몫을 곱셈구구를 이용하여 구하기', 93], 29: ['나눗셈의 몫을 곱셈구구를 이용하여 구하기', 90], 30: ['나눗셈의 몫을 곱셈구구를 이용하여 구하기', 94] };
  return C.unit({ unit: '나눗셈', key: '3-1-2', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_1_3;
