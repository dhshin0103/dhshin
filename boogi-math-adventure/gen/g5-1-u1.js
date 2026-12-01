// 스쿨 go 문제 생성기 — 초5 1학기 1단원 「자연수의 혼합 계산」 (22개정)
// 출처: 스쿨플랫 학습지 「초5 [5-1] 01. 자연수의 혼합 계산」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수가 바뀌어요. 식은 코드가 계산 순서대로 직접 계산하고, 중간 계산과 답은 모두 자연수예요 (음수·나머지 없음). 모든 수는 0~10000 안에서만 나와요.
const GEN_5_1_1 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  const MAX = 10000;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  const until = (gen, cond) => { for (let t = 0; t < 20000; t++) { const v = gen(); if (cond(v)) return v; } throw new Error('조건에 맞는 수를 못 찾았어요'); };
  const safe = f => () => { for (let t = 0; ; t++) { try { return f(); } catch (e) { if (t >= 50) throw e; } } };
  // 식 뒤에 조사 붙이기: 「… (14 − 8)」처럼 괄호로 끝나도 마지막 수를 보고 골라요
  const JJ = (s, a, b) => `${s}${C.hasBat(String(s).replace(/[^\d가-힣]+$/, '')) ? a : b}`;

  // ---------- 식 다루기 ----------
  // 식 = [수, 연산, 수, 연산, …] 배열. ( )로 묶인 부분은 안쪽 배열이에요. 예: 77 − (29 + 31) → [77, '−', [29, '+', 31]]
  const str = e => e.map(t => Array.isArray(t) ? `(${str(t)})` : t).join(' ');
  const flat = e => e.flatMap(t => Array.isArray(t) ? flat(t) : [t]);
  const nums = e => flat(e).filter(t => typeof t === 'number');
  const ap = (a, o, b) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : (b !== 0 && a % b === 0 ? a / b : NaN);
  // 한 단계 계산: ( ) 안 → 곱셈·나눗셈(앞에서부터) → 덧셈·뺄셈(앞에서부터). ltr = true 이면 (흔한 실수) 무조건 앞에서부터
  const step = (e, ltr) => {
    const gi = e.findIndex(Array.isArray);
    if (gi >= 0) { const r = step(e[gi], ltr); return { ...r, e: [...e.slice(0, gi), r.e.length === 1 ? r.e[0] : r.e, ...e.slice(gi + 1)], top: false }; }
    let i = ltr ? 1 : e.findIndex(t => t === '×' || t === '÷'); if (i < 0) i = 1;
    const a = e[i - 1], o = e[i], b = e[i + 1], v = ap(a, o, b);
    return { e: [...e.slice(0, i - 1), v, ...e.slice(i + 2)], s: `${a} ${o} ${b}`, a, o, b, v, top: i === 1 };
  };
  // 끝까지 계산. ok: 모든 단계가 0 이상의 정수, nice: 문제로 내기 좋은 식(중간값 1 이상, 1을 곱하거나 1로 나누지 않음), inOrder: 앞에서부터 차례로 계산되는 식
  const run = (e, ltr) => { const states = [], firsts = []; let cur = e, nice = true, inOrder = true, big = Math.max(...nums(e));
    while (!(cur.length === 1 && !Array.isArray(cur[0]))) { const r = step(cur, ltr);
      if (!Number.isInteger(r.v) || r.v < 0) return { ok: false, nice: false };
      if (r.v < 1 || ((r.o === '×' || r.o === '÷') && (r.a < 2 || r.b < 2))) nice = false;
      if (!r.top) inOrder = false;
      big = Math.max(big, r.v); cur = r.e; states.push(cur); firsts.push(r); }
    return { ok: true, nice, inOrder, v: cur[0], states, first: firsts[0], big }; };
  const sol = e => { const r = run(e); return [str(e), ...r.states.slice(0, -1).map(str), Y(r.v)].join(' = '); };   // 풀이 한 줄
  // 흔한 실수로 나오는 값: 무조건 앞에서부터 / ( )를 무시 / 둘 다
  const mistakes = (e, ans) => { const w = (x, l) => { const r = run(x, l); return r.ok ? r.v : null; };
    return shuffle(uniq([w(e, true), w(flat(e), false), w(flat(e), true)].filter(v => v !== null && v !== ans && v <= MAX))); };
  // 틀 문자열로 식 만들기. s: 2~9, t: 11~19, m: 11~60, b: 40~99, h: 몇십·몇백몇십(20~200)
  const LET = { s: () => R(2, 9), t: () => R(11, 19), m: () => R(11, 60), b: () => R(40, 99), h: () => R(2, 20) * 10 };
  const OPS = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  const parse = p => { const st = [[]]; for (const ch of p.replace(/\s/g, '')) { if (ch === '(') st.push([]); else if (ch === ')') { const g = st.pop(); st[st.length - 1].push(g); } else st[st.length - 1].push(LET[ch] ? LET[ch]() : OPS[ch]); } return st[0]; };
  const distinct = e => { const n = nums(e); return new Set(n).size === n.length; };
  // 틀 가운데 하나를 골라, 계산이 모두 자연수로 되는 식이 나올 때까지 수를 다시 뽑아요
  const gen = (pats, { lim = 1000, same = false, cond } = {}) => { const p = pick(pats);
    return until(() => parse(p), e => { const r = run(e); return r.ok && r.nice && r.big <= lim && (same || distinct(e)) && (!cond || cond(e, r)); }); };

  const R_PM = '덧셈과 뺄셈이 섞여 있는 식은 앞에서부터 차례대로 계산해요.';
  const R_MD = '곱셈과 나눗셈이 섞여 있는 식은 앞에서부터 차례대로 계산해요.';
  const R_PAR = '( )가 있는 식에서는 ( ) 안을 가장 먼저 계산해요.';
  const R_MUL = '덧셈, 뺄셈, 곱셈이 섞여 있는 식에서는 곱셈을 먼저 계산해요.';
  const R_DIV = '덧셈, 뺄셈, 나눗셈이 섞여 있는 식에서는 나눗셈을 먼저 계산해요.';
  const R_ALL = '덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 식에서는 곱셈과 나눗셈을 먼저 계산해요.';

  // 가장 먼저 계산해야 할 부분 고르기 (1, 2, 5, 6, 12, 14)
  const firstQ = (mkExpr, head, rule) => () => { const e = mkExpr(), ans = run(e).first.s, F = flat(e), ops = uniq(F.filter(t => typeof t === 'string')), n = (F.length + 1) / 2;
    const adj = [], etc = [];
    for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) for (const o of ops) { const s = `${F[2 * i]} ${o} ${F[2 * k]}`; if (s === ans) continue; (k === i + 1 && o === F[2 * i + 1] ? adj : etc).push(s); }
    return mk(head(str(e)), ans, [...shuffle(adj).slice(0, R(2, 3)), ...shuffle(etc), ...adj], `${rule} 그래서 ${JJ(ans, '을', '를')} 가장 먼저 계산해요.`); };
  const askFirst = s => `다음 식에서 가장 먼저 계산해야 할 부분은 어느 것일까요?\n${s}`;
  // 덧셈과 뺄셈만 있는 식 (1, 2)
  const pmExpr = (lets, firstOp) => () => until(() => { const e = []; lets.forEach((l, i) => { if (i) e.push(i === 1 && firstOp ? firstOp : pick(['+', '−'])); e.push(LET[l]()); }); return e; },
    e => { const r = run(e); return r.ok && r.nice && distinct(e) && e.includes('+') && e.includes('−'); });
  // 곱셈과 나눗셈만 있는 긴 식 (5)
  const mdExpr = () => until(() => { const e = [R(2, 9)]; let v = e[0];
    for (let i = 0; i < 5; i++) { const ds = range(2, 30).filter(d => v % d === 0 && v / d >= 2 && !e.includes(d));
      if (ds.length && (Math.random() < 0.55 || v > 60)) { const d = pick(ds); e.push('÷', d); v /= d; } else { const f = R(2, 12); e.push('×', f); v *= f; } }
    return e; }, e => { const r = run(e); return r.ok && r.nice && r.big <= 600 && distinct(e) && e.filter(t => t === '×').length >= 2 && e.filter(t => t === '÷').length >= 2; });
  // □ 안에 알맞은 수 / 계산 결과 구하기 (7, 13, 15, 16, 20, 21, 27, 28)
  const calcQ = (pats, opt, head, rule) => () => { const e = gen(pats, opt), ans = run(e).v;
    return mk(head(str(e)), ans, [...mistakes(e, ans).slice(0, 2), ...shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans + 10, ans - 10].filter(v => v >= 0))], `${rule} ${sol(e)}.`); };
  const askBox = s => `${s} = □\n□ 안에 알맞은 수는 어느 것일까요?`;
  const askVal = s => `다음을 계산하면 얼마일까요?\n${s}`;
  // ( )만 다른 두 식의 계산 결과 짝 짓기 (8, 9)
  const pairQ = mkPair => () => { const [A, B, extra] = mkPair(), v1 = run(A).v, v2 = run(B).v, f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
    const x = pick([...extra, v1 + v2].filter(v => Number.isInteger(v) && v >= 1 && v !== v1 && v !== v2));
    return mk(`㉠ ${str(A)}\n㉡ ${str(B)}\n두 식의 계산 결과를 바르게 짝 지은 것은 어느 것일까요?`, f(v1, v2), shuffle([f(v2, v1), f(v1, x), f(x, v2), f(x, v1), f(v2, x)]), `( ) 안을 먼저 계산해요. ㉠ ${sol(A)}. ㉡ ${sol(B)}.`); };
  // 어떤 계산을 가장 먼저 해야 하는 식 고르기 (23, 24)
  const opFirstQ = (op, word, okPats, noPats, rule) => () => { const A = gen(okPats, { lim: 200, cond: (e, r) => r.first.o === op }), fa = run(A).first.s;
    const ws = until(() => sample(noPats, 3).map(p => gen([p], { lim: 200, cond: (e, r) => r.first.o !== op && flat(e).includes(op) })), a => new Set([A, ...a].map(str)).size === 4);
    return mk(`${word}을 가장 먼저 계산해야 하는 식은 어느 것일까요?`, str(A), ws.map(str), `${rule} ${JJ(str(A), '은', '는')} ( ) 안의 ${JJ(fa, '을', '를')} 가장 먼저 계산해요.`); };
  // 실생활 문제: 먹고 다시 채워 넣기 (17, 19)
  const refill = (pool, verbs) => () => { const verb = pick(verbs), [item, box] = pick(pool), p = R(3, 7), q = pick(range(2, 9).filter(v => v !== p)), r = R(11, 19), N = p * q + R(1, 6) * 5, f = s => s;
    return mk(`${box}에 ${J(item, '이', '가')} ${N}개 있어요. 친구 ${p}명이 ${q}개씩 ${verb} 다시 ${r}개를 채워 놓았다면 지금 ${box}에 있는 ${J(item, '은', '는')} 모두 몇 개일까요?\n이 문제에 알맞은 식은 어느 것일까요?`, f(`${N} − ${p} × ${q} + ${r}`),
      shuffle([`${p} × ${q} + ${r}`, `${N} − ${p} × ${q} − ${r}`, `${N} × ${p} − ${q} × ${r}`, `${N} − ${p} × (${q} + ${r})`, `${N} + ${p} × ${q} − ${r}`]),
      `(지금 ${box}에 있는 ${item} 수) = (처음 ${item} 수) − (친구들이 ${verb === '먹고' ? '먹은' : '가져간'} ${item} 수) + (채워 놓은 ${item} 수)이므로 식으로 나타내면 다음과 같아요. → ${N} − ${p} × ${q} + ${r}`); };

  const T = {
    1: firstQ(pmExpr(['b', 'b', 'm', 'm', 's']), askFirst, R_PM),
    2: firstQ(pmExpr(['b', 'm', 'm', 't'], '−'), askFirst, R_PM),
    3: () => { const a = R(11, 39), b = R(2, 9), c = R(2, 5), y = R(11, 40), z = R(11, 40), x = a + b + R(5, 50);
      const ans = pick([`${x} − (${a} + ${b})`, `${x} − (${a} + ${b}) + ${c}`]);
      return mk(`다음 중 ${a} + ${J(b, '을', '를')} 가장 먼저 계산해야 하는 식은 어느 것일까요?`, ans,
        shuffle([`${a + R(5, 40)} − ${a} + ${b} − ${c}`, `${y + a + R(3, 30)} − ${y} − ${a} + ${b}`, `${z} + (${a + R(3, 30)} − ${a} + ${b})`, `${a + R(5, 40)} − ${a} + ${b} + ${c}`]),
        `${R_PAR} ${JJ(ans, '은', '는')} ( ) 안의 ${a} + ${J(b, '을', '를')} 가장 먼저 계산해요. 나머지 식에서는 ${a} + ${b}보다 앞에 있는 뺄셈을 먼저 계산해요.`); },
    4: () => { const o = pick(['+', '−']), [a, b] = until(() => [R(21, 49), R(11, 39)], ([p, q]) => p - q >= 5), x = a + b + R(5, 40), e = `${x} − (${a} ${o} ${b})`;
      return mk(`다음 식에서 가장 먼저 계산해야 하는 것은 어느 것일까요?\n${e}`, `${a} ${o} ${b}`, shuffle([`${x} − ${a}`, `${x} − ${b}`, `${x} + ${b}`, `${x} + ${a}`, '순서는 상관없어요.']),
        `덧셈과 뺄셈이 섞여 있고 ( )가 있는 식에서는 ( ) 안을 가장 먼저 계산해요. 그래서 ${a} ${o} ${J(b, '을', '를')} 가장 먼저 계산해요.`); },
    5: firstQ(mdExpr, askFirst, R_MD),
    6: firstQ(() => gen(['m / s * t', 's * t / s', 'm * s / s', 'b / s * s'], { lim: 600 }), s => `다음 식에서 가장 먼저 계산해야 하는 부분은 어느 것일까요?\n${s}`, R_MD),
    7: calcQ(['h * s / (m / s)', 'h / (s * s) * s', 'm * (m / s) / s', 'h * s / (s * s)'], { lim: 2000, same: true }, askBox, '( ) 안을 먼저 계산하고, 곱셈과 나눗셈은 앞에서부터 차례대로 계산해요.'),
    8: pairQ(() => until(() => { const b = R(2, 4), d = R(2, 4), c = d * R(2, 3), a = b * c * d * R(2, 4);
      return [[a, '÷', [b, '×', c], '÷', d], [a, '÷', b, '×', [c, '÷', d]], [a / b, a / d, a / (b * c)]]; }, ([A, B]) => run(A).nice && run(B).nice && run(A).v !== run(B).v)),
    9: pairQ(() => until(() => { const a = R(5, 30), b = R(2, 9), c = R(2, 5), d = pick(range(2, 5).filter(v => v !== c));
      return [[a, '×', b, '÷', [c, '×', d]], [a, '×', b, '÷', c, '×', d], [a * b / c, a * b / d, a * b]]; }, ([A, B]) => { const p = run(A), q = run(B); return p.ok && q.ok && p.nice && q.nice && p.v >= 2; })),
    10: () => { const S = pick([{ it: '연필', un: '타', k: 12, u: '자루', intro: '연필 1타는 12자루예요.' }, { it: '달걀', un: '판', k: 30, u: '개', intro: '달걀 한 판은 30개예요.' }, { it: '지우개', un: '상자', k: 24, u: '개', intro: '지우개 한 상자에는 지우개가 24개 들어 있어요.' }, { it: '공책', un: '묶음', k: 10, u: '권', intro: '공책 한 묶음은 10권이에요.' }]), k = S.k;
      const [n, m] = until(() => [R(3, 12), R(4, 40)], ([x, y]) => x !== y && x !== k && y !== k && (k * x) % y === 0 && k * x / y >= 2);
      return mk(`${S.intro}\n${S.it} ${n}${J(S.un, '을', '를')} ${m}명에게 똑같이 나누어 주면 한 사람이 ${J(S.it, '을', '를')} 몇 ${S.u}씩 받을까요?\n이 문제를 식으로 바르게 나타낸 것은 어느 것일까요?`, `${k} × ${n} ÷ ${m}`,
        shuffle([`${n + m} ÷ ${n}`, `${k} ÷ ${m} ÷ ${n}`, `${k} ÷ ${n} × ${m}`, `${m} ÷ ${n} × ${k}`, `${k} × ${m} ÷ ${n}`]),
        `${S.it} ${n}${J(S.un, '은', '는')} ${k} × ${n}(${S.u})${C.hasBat(S.u) ? '이에요' : '예요'}. 이것을 ${m}명에게 똑같이 나누어 주므로 한 사람이 받는 ${S.it} 수는 ${k} × ${n} ÷ ${Y(m)}.`); },
    11: () => { const b = R(2, 9), c = R(2, 9), p = b * c, d = R(2, 20), plus = Math.random() < 0.6, o1 = plus ? '+' : '−', o2 = plus ? '−' : '+', a = plus ? R(17, 40) : p + R(3, 30);   // a + p가 d(최대 20)보다 항상 커서 음수가 나오지 않아요
      const ch = v => { const s = plus ? a + v : a - v, r = plus ? s - d : s + d; return [v, s, r]; }, [, s, r] = ch(p), f = t => t.join(', ');
      const ws = [ch(p + 1), ch(p - 1), ch(b + c), [p, s + 1, r + 1], [p, s - 1, r - 1], [p, s + 10, r + 10]].filter(t => t.every(v => v >= 0)).map(f);
      return mk(`${a} ${o1} ${b} × ${c} ${o2} ${d} = ${a} ${o1} □ ${o2} ${d}\n= □ ${o2} ${d}\n= □\n□ 안에 알맞은 수를 차례대로 바르게 쓴 것은 어느 것일까요?`, f([p, s, r]), [...shuffle(ws.slice(0, 3)), ...shuffle(ws.slice(3))],
        `곱셈을 먼저 계산한 다음 덧셈과 뺄셈을 앞에서부터 차례대로 계산해요. ${a} ${o1} ${b} × ${c} ${o2} ${d} = ${a} ${o1} ${p} ${o2} ${d} = ${s} ${o2} ${d} = ${Y(r)}.`); },
    12: firstQ(() => gen(['m - s + t * t + s', 'm + s * t - s + m', 'm + m - s * s + t']), s => `${JJ(s, '을', '를')} 계산하려고 해요. 가장 먼저 계산해야 하는 부분은 어느 것일까요?`, R_MUL),
    13: calcQ(['m + s * s - s', 'm - s * s + s', 'm + m - s * s', 's * s - s + m'], { cond: (e, r) => !r.inOrder }, askBox, '곱셈을 먼저 계산한 다음 앞에서부터 차례대로 계산해요.'),
    14: firstQ(() => gen(['b - (m - s * s) + m', 'b + (m - s * s) - t', 'm + (b - s * s) - s']), s => `다음 식을 계산할 때, 가장 먼저 계산해야 하는 부분은 어느 것일까요?\n${s}`, '( ) 안을 먼저 계산하고, ( ) 안에서는 곱셈을 먼저 계산해요.'),
    15: calcQ(['s * (s + s) - t + m', '(m + s) * s - m', 'm + s * (t - s) - s', '(m - t) * s + m - s'], { same: true }, askBox, '( ) 안을 가장 먼저 계산하고, 그다음 곱셈을 계산해요.'),
    16: calcQ(['m + t - s * (t - s)', 'b - (t - s) * s + m', 'b - s * (s + s) + t', 'm + m - (t - s) * s'], { same: true }, askBox, '( ) 안을 가장 먼저 계산하고, 그다음 곱셈을 계산해요.'),
    17: refill([['살구', '상자'], ['귤', '바구니'], ['자두', '상자'], ['딸기', '접시']], ['먹고']),
    18: () => { const [X, Yn, un] = pick([['우유', '과자', '봉지'], ['지우개', '공책', '권'], ['요구르트', '빵', '봉지'], ['사탕', '젤리', '봉지'], ['연필', '색종이', '묶음']]), name = pick(NAMES);
      const [a, n, b, m] = until(() => [R(4, 12) * 50, R(2, 5), R(8, 19) * 50, R(2, 5)], ([p, q, r, s]) => p !== r && q !== s && p * q < r * s), tot = a * n + b * m, P = [2000, 3000, 4000, 5000, 10000].find(v => v > tot);
      const ans = pick([`${P} − ${a} × ${n} − ${b} × ${m}`, `${P} − (${a} × ${n} + ${b} × ${m})`]);
      return mk(`${J(name, '이는', '는')} 한 개에 ${a}원 하는 ${X} ${n}개와 한 ${un}에 ${b}원 하는 ${Yn} ${m}${J(un, '을', '를')} 사고 ${P}원을 냈어요. 거스름돈으로 얼마를 받아야 할까요?\n이 문제를 식으로 바르게 나타낸 것은 어느 것일까요?`, ans,
        shuffle([`${P} − ${a} × ${n} + ${b} × ${m}`, `${a} × ${n} + ${b} × ${m} − ${P}`, `${P} − (${b} × ${m} − ${a} × ${n})`, `(${P} − ${a}) × ${n} − ${b} × ${m}`]),
        `낸 돈에서 ${X} 값 ${a} × ${J(n, '과', '와')} ${Yn} 값 ${b} × ${J(m, '을', '를')} 차례대로 빼거나, 두 값의 합을 한꺼번에 빼면 돼요. → ${ans}`); },
    19: refill([['군밤', '쟁반'], ['쿠키', '접시'], ['만두', '쟁반'], ['사탕', '바구니']], ['먹고', '가져가고']),
    20: calcQ(['b / s + m - t', 'm + b / s - t', 'b / s - s + m'], {}, askVal, '나눗셈을 먼저 계산한 다음 앞에서부터 차례대로 계산해요.'),
    21: calcQ(['b - t + m / s', 'm + t - b / s', 'b - m / s + t'], {}, askVal, '나눗셈을 먼저 계산한 다음 앞에서부터 차례대로 계산해요.'),
    22: () => { const pats = ['t + m - b / s', 'b / s - t + m', 'b - s * s + m', 'm + s * s - t', 'b / s + m - t', 'm - s * s + b / s'];
      const es = until(() => sample(pats, 4).map(p => gen([p], { cond: (e, r) => !r.inOrder || Math.random() < 0.3 })), a => new Set(a.map(str)).size === 4), [bad, ...ok] = es, v = run(bad).v;
      const wv = pick([...mistakes(bad, v).filter(x => x >= 1), ...[v + 6, v - 6, v + 10, v - 10, v + 4].filter(x => x >= 1)].slice(0, 2)), f = (e, x) => `${str(e)} = ${x}`;
      return mk('계산 결과가 틀린 것은 어느 것일까요?', f(bad, wv), ok.map(e => f(e, run(e).v)), `곱셈과 나눗셈을 먼저 계산한 다음 앞에서부터 차례대로 계산해요. 바르게 계산하면 ${sol(bad)}.`); },
    23: opFirstQ('−', '뺄셈', ['m / (t - s) + s', '(b - m) / s + t', 's + (b - m) / s'], ['(m + s) / s - s', 'b - m / s + s', 's + m / s - s', 'b - (m + s) / s', 'm / s - s + t'], `${R_DIV} 이때 ( )가 있으면 ( ) 안을 가장 먼저 계산해요.`),
    24: opFirstQ('+', '덧셈', ['t + (m + s) / s', '(m + s) / s - s', 'b - (m + t) / s'], ['m + m / s - t', 'b - m + m / s', '(b - t) + m / s', 's + m / s - s', 'm / s + m - s'], `${R_DIV} 이때 ( )가 있으면 ( ) 안을 가장 먼저 계산해요.`),
    25: () => { const A = gen(['s * s - s + m', 'm / s + m - s', 's * s + m - t', 'm / s - s + t', 's * t / s + m'], { cond: (e, r) => r.inOrder });
      const ws = until(() => sample(['m + s / s - s', 'b - s * s + t', 's / s + t * s', 'm + s * s - s', 'b - m / s + s', 's * s + t * s'], 3).map(p => gen([p], { cond: (e, r) => !r.inOrder })), a => new Set([A, ...a].map(str)).size === 4);
      return mk('앞에서부터 차례대로 계산해야 하는 식은 어느 것일까요?', str(A), ws.map(str), `${R_ALL} ${JJ(str(A), '은', '는')} 곱셈과 나눗셈이 덧셈과 뺄셈보다 앞에 있어서 앞에서부터 차례대로 계산해요.`); },
    26: () => { const e = gen(['s * s / s + s - s', 'm * s + s + s', 'b - s * s / s', 'm - s / s + s / s', 'b + s * s + s', 'm + s / s - s * s', 'b - s + s * s'], { same: true }), ans = run(e).v, F = flat(e), n = (F.length - 1) / 2;
      const cards = range(1, n).map(i => `「${F[2 * i - 1]} ${F[2 * i]}」`).join(', ');
      return mk(`수 ${JJ(F[0], '이', '가')} 사다리를 타고 내려가면서 ${cards}${C.hasBat(F[F.length - 1]) ? '을' : '를'} 차례대로 만났어요.\n만난 순서대로 하나의 식으로 나타내어 계산한 결과는 얼마일까요?`, ans,
        [...mistakes(e, ans).slice(0, 2), ...shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans + 10, ans - 10].filter(v => v >= 0))], `하나의 식으로 나타내면 ${JJ(str(e), '이에요', '예요')}. ${R_ALL} ${sol(e)}.`); },
    27: calcQ(['m + s * (b / s + t) - t', 'b + (m - b / s) * s - t', 'b - (m / s + s) * s + t', 'm + (t + b / s) * s - m'], { same: true }, askVal, '( ) 안을 먼저 계산하고, ( ) 안에서는 나눗셈을 먼저 계산해요.'),
    28: calcQ(['(m - t) * (t + m) / s', '(m + m) / s * (t - s)', '(b - t) / s * (s + s)', '(m - s) * (t + s) / s'], { same: true }, s => `다음 식을 계산하면 얼마일까요?\n${s}`, '( ) 안을 먼저 계산한 다음, 곱셈과 나눗셈을 앞에서부터 차례대로 계산해요.'),
    29: () => { const [A, B, th] = pick([['사과맛 사탕', '딸기맛 사탕', '사탕'], ['초코 쿠키', '버터 쿠키', '쿠키'], ['빨간 구슬', '파란 구슬', '구슬'], ['포도 젤리', '레몬 젤리', '젤리']]), name = pick(NAMES);
      const [a, b, n, m] = until(() => sample(range(2, 9), 4), ([p, q, r, s]) => ((p + q) * r) % s === 0 && (p + q) * r / s >= 2);
      return mk(`${J(name, '이는', '는')} 한 봉지에 ${A} ${a}개와 ${B} ${b}개가 들어 있는 ${J(th, '을', '를')} ${n}봉지 사서 ${m}명에게 남김없이 똑같이 나누어 주려고 해요. 한 명에게 주는 ${J(th, '은', '는')} 몇 개일까요?\n이 문제에 알맞은 식은 어느 것일까요?`, `(${a} + ${b}) × ${n} ÷ ${m}`,
        shuffle([`${a} + ${b} × ${n} ÷ ${m}`, `${a} × ${b} × ${n} − ${m}`, `${a} × ${b} × ${n} ÷ ${m}`, `(${a} × ${b}) + ${n} ÷ ${m}`, `(${a} + ${b}) ÷ ${n} × ${m}`]),
        `(한 명에게 주는 ${th} 수) = (전체 ${th} 수) ÷ ${m} = (한 봉지에 있는 ${th} 수) × ${n} ÷ ${m}이므로 식으로 나타내면 다음과 같아요. → (${a} + ${b}) × ${n} ÷ ${m}`); },
    30: () => { const th = pick(['사탕', '구슬', '초콜릿', '딱지']), name = pick(NAMES), m = R(3, 8), k = R(2, m - 1), a = pick(range(2, 9).filter(v => v !== m && v !== k)), N = a + m * R(4, 12);
      return mk(`${J(name, '이는', '는')} ${th} ${N}개 중에서 ${a}개를 친구에게 주고, 남은 ${J(th, '을', '를')} 봉투 ${m}개에 똑같이 나누어 담은 다음 봉투 ${k}개를 가졌어요. ${J(name, '이가', '가')} 가진 ${J(th, '은', '는')} 몇 개일까요?\n이 문제에 알맞은 식은 어느 것일까요?`, `(${N} − ${a}) ÷ ${m} × ${k}`,
        shuffle([`${N} − ${a} ÷ ${m} + ${k}`, `${N} − ${a} ÷ ${m} × ${k}`, `(${N} − ${a}) ÷ ${m} + ${k}`, `(${N} − ${a}) ÷ (${m} × ${k})`, `(${N} − ${a}) × ${m} ÷ ${k}`]),
        `(${J(name, '이가', '가')} 가진 ${th} 수) = (봉투 1개에 담은 ${th} 수) × ${k} = (친구에게 주고 남은 ${th} 수) ÷ ${m} × ${k}이므로 식으로 나타내면 다음과 같아요. → (${N} − ${a}) ÷ ${m} × ${k}`); }
  };
  Object.keys(T).forEach(id => { T[id] = safe(T[id]); });

  const A = '덧셈과 뺄셈이 섞여 있고, ( )가 없는 식', B = '덧셈과 뺄셈이 섞여 있고, ( )가 있는 식', D = '곱셈과 나눗셈이 섞여 있고, ( )가 없는 식', E = '곱셈과 나눗셈이 섞여 있고, ( )가 있는 식',
    F = '( )만 다른 곱셈과 나눗셈이 섞여 있는 식 비교하기', G = '곱셈과 나눗셈이 섞여 있는 실생활 문제 해결하기', H = '덧셈, 뺄셈, 곱셈이 섞여 있고, ( )가 없는 식', I = '덧셈, 뺄셈, 곱셈이 섞여 있고, ( )가 있는 식',
    K = '덧셈, 뺄셈, 곱셈이 섞여 있는 실생활 문제 해결하기', L = '덧셈, 뺄셈, 나눗셈이 섞여 있고, ( )가 없는 식', M = '덧셈, 뺄셈, 나눗셈이 섞여 있고, ( )가 있는 식',
    N = '덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있고, ( )가 없는 식', O = '덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있고, ( )가 있는 식', P = '덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 실생활 문제 해결하기';
  const META = { 1: [A, 95], 2: [A, 91], 3: [B, 95], 4: [B, 96], 5: [D, 88], 6: [D, 93], 7: [E, 89], 8: [F, 91], 9: [F, 90], 10: [G, 84],
    11: [H, 88], 12: [H, 94], 13: [H, 92], 14: [I, 89], 15: [I, 89], 16: [I, 86], 17: [K, 83], 18: [K, 50], 19: [K, 83], 20: [L, 93],
    21: [L, 90], 22: [L, 84], 23: [M, 91], 24: [M, 92], 25: [N, 88], 26: [N, 69], 27: [O, 84], 28: [O, 83], 29: [P, 75], 30: [P, 61] };
  return C.unit({ unit: '자연수의 혼합 계산', key: '5-1-0', max: MAX, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_5_1_1;
