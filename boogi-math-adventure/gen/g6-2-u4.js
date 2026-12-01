// 스쿨 go 문제 생성기 — 초6 2학기 4단원 「비례식과 비례배분」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-2] 04. 비례식과 비례배분」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 소수는 모두 정수로 계산한 뒤 D()로 적어요. 비를 고르는 문제의 오답은 정답과 비율이 같지 않은 것만 남겨요(ratio()).
const GEN_6_2_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const coin = () => Math.random() < 0.5;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '하림', '수진'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 서준이(가, 는) / 지아(가, 는)
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 3으로 / 4로 / 7로
  const fr = (a, b) => b === 1 ? `${a}` : `[${a}/${b}]`;
  const redp = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
  const red = (a, b) => fr(...redp(a, b));
  const fy = a => C.hasBat(a) ? '이에요' : '예요';   // 분수는 분자로 정해요: [3/8]이에요 / [2/5]예요
  // 정수 n을 10^p로 나눈 소수: D(78, 1) → 7.8, D(2232, 2) → 22.32, D(30, 1) → 3
  const D = (n, p) => { const s = String(n).padStart(p + 1, '0'), f = s.slice(-p).replace(/0+$/, ''); return f ? `${s.slice(0, -p)}.${f}` : s.slice(0, -p); };
  const val = s => { const m = /^(\d+)?\[(\d+)\/(\d+)\]$/.exec(s); if (m) return (+m[1] || 0) + m[2] / m[3]; return /^\d+(\.\d+)?$/.test(s) ? +s : null; };
  // 값이 정답과 같거나 서로 같은 오답은 빼요
  const mkv = (q, ans, wrongs, e) => { const A = String(ans), seen = [val(A)], W = [];
    wrongs.map(String).forEach(w => { const v = val(w); if (v !== null) { if (seen.some(x => x !== null && Math.abs(x - v) < 1e-9)) return; seen.push(v); } W.push(w); });
    return mk(q, A, W, e); };
  const rt = (a, b) => `${a} : ${b}`;
  const same = (a, b, c, d) => a * d === b * c;
  // 정답 비 p : q, 오답은 비율이 정답과 다른 것만 써요
  const ratio = (q, [p, r], wrongs, e) => mk(q, rt(p, r), wrongs.filter(([x, y]) => x > 0 && y > 0 && x !== y && !same(p, r, x, y)).map(([x, y]) => rt(x, y)), e);
  const coprime = (lo, hi) => { let a, b; do { [a, b] = sample(range(lo, hi), 2); } while (gcd(a, b) !== 1); return [a, b]; };
  const fin = (x, y) => { const [p, q] = redp(x, y); return p === x ? `${x} : ${y}${fy(y)}` : `${x} : ${y}이고, 더 간단히 하면 ${p} : ${q}${fy(q)}`; };

  // 13·14 여러 가지 비를 가장 간단한 자연수의 비로: { l: 비, p, q: 정답, bad: 틀린 답(비율이 다름), part: 덜 간단한 답, how: 풀이 }
  const ITEM = [
    () => { const g = pick([4, 6, 8, 12]), [p, q] = coprime(2, 9), a = g * p, b = g * q;
      return { l: rt(a, b), p, q, bad: pick([[p, q + 1], [p + 1, q], [q, p]]), part: [a / 2, b / 2], how: `전항과 후항을 ${ro(g)} 나누면 ${p} : ${q}${fy(q)}` }; },
    () => { let g, p, q; do { g = R(2, 4); [p, q] = coprime(2, 9); } while (g * p % 10 === 0 || g * q % 10 === 0);
      return { l: rt(D(g * p, 1), D(g * q, 1)), p, q, bad: pick([[q, p], [p, q + 1], [p + 1, q]]), how: `전항과 후항에 10을 곱하면 ${g * p} : ${g * q}이고, 다시 ${ro(g)} 나누면 ${p} : ${q}${fy(q)}` }; },
    () => { let a, c, d, p, q; do { a = R(2, 9); d = R(3, 9); c = pick(range(1, d - 1).filter(v => gcd(v, d) === 1)); [p, q] = redp(d, a * c); } while (a === d || p === q || same(p, q, c, a));
      return { l: rt(fr(1, a), fr(c, d)), p, q, bad: [c, a], how: `전항과 후항에 두 분모의 공배수 ${J(a * d, '을', '를')} 곱하면 ${fin(d, a * c)}` }; },
    () => { const d = pick([7, 9, 11, 13, 17, 19]), [n, m] = sample(range(2, d - 1), 2), [p, q] = redp(d + n, m);
      return { l: rt(`1${fr(n, d)}`, fr(m, d)), p, q, bad: [10 + n, m], how: `대분수를 가분수로 고치면 ${fr(d + n, d)} : ${fr(m, d)}이고, 전항과 후항에 ${J(d, '을', '를')} 곱하면 ${fin(d + n, m)}` }; },
    () => { let a, d, c, f; do { a = pick(range(2, 29).filter(v => v % 10)); d = pick([2, 5, 10]); c = pick(range(1, d - 1).filter(v => gcd(v, d) === 1)); f = c * 10 / d; } while (a === f);
      const [p, q] = redp(a, f);
      return { l: rt(D(a, 1), fr(c, d)), p, q, bad: [q, p], how: `분수를 소수로 고치면 ${D(a, 1)} : ${D(f, 1)}이고, 전항과 후항에 10을 곱하면 ${fin(a, f)}` }; }
  ];
  const showI = (it, r) => `${it.l} → ${rt(...r)}`;

  // 15·16 비례식이 아닌 등식
  const EQ = [
    () => { const x = R(2, 6), y = R(2, 6), c = R(1, x * y - 1); return `${x} × ${y} = ${c} + ${x * y - c}`; },
    () => { const [x, y] = sample(range(2, 9), 2); return `${x} × ${y} = ${y} × ${x}`; },
    () => { const x = R(2, 9), y = R(2, 9); return `${x * y} ÷ ${x} = ${y}`; },
    () => { const x = R(2, 8), y = R(2, 9); return `${x} + ${y} = ${x + 1} + ${y - 1}`; },
    () => { const x = R(2, 9), y = R(3, 12); return `${x} × ${y} = ${x * y}`; }
  ];
  const propN = () => { const [a, b] = sample(range(1, 9), 2), k = R(2, 4); return coin() ? { s: `${a} : ${b} = ${a * k} : ${b * k}`, a, b, k, up: true } : { s: `${a * k} : ${b * k} = ${a} : ${b}`, a, b, k, up: false }; };
  // 17·18 네 항이 모두 다른 비례식
  const four = () => { let a, b, k, t; do { [a, b] = sample(range(2, 9), 2); k = R(2, 5); t = coin() ? [a, b, a * k, b * k] : [a * k, b * k, a, b]; } while (new Set(t).size < 4); return t; };
  const pairs = (t, ans) => { const all = [[0, 3], [1, 2], [0, 2], [1, 3], [0, 1], [2, 3]].map(([i, j]) => `${t[i]}, ${t[j]}`); return [all[ans], [all[1 - ans], ...shuffle(all.slice(2))]]; };
  // 25·26 빠르기의 비로 식 세우기
  const SPEED = [['자전거', '오토바이'], ['자전거', '자동차'], ['버스', '기차'], ['킥보드', '자전거'], ['트럭', '고속 열차']];
  const speedQ = big => () => { const [a, b] = pick([[2, 3], [3, 4], [4, 5], [3, 5], [5, 6], [4, 7], [5, 8], [5, 7], [2, 5], [3, 7], [7, 9]]), [s, f] = pick(SPEED), k = big ? R(3, 9) : R(1, 2), d = a * k;
      return mk(`빠르기의 비가 ${a} : ${b}인 ${J(s, '과', '와')} ${J(f, '이', '가')} 동시에 같은 장소에서 같은 방향으로 출발했어요. ${J(s, '이', '가')} ${d} km 달렸을 때, ${J(f, '이', '가')} ${s}보다 □ km 앞에 있다고 해요. □를 구하는 바른 식은 어느 것일까요?`,
        `${a} : ${b} = ${d} : (${d} + □)`, [`${a} : ${b} = ${d} : □`, ...shuffle([`${b} : ${a} = □ : ${b - a}`, `${a} : ${b} = ${d} : (${d} − □)`, `${a} : ${b} = (${d} + □) : ${d}`, `${b} : ${a} = ${d} : (${d} + □)`])],
        `${J(s, '이', '가')} 달린 거리는 ${d} km, ${J(f, '이', '가')} 달린 거리는 (${d} + □) km예요. 달린 거리의 비는 빠르기의 비와 같으므로 ${a} : ${b} = ${d} : (${d} + □)예요.`); };
  // 28·29 비례배분한 결과
  const share = () => { const [p, q] = coprime(1, 7), k = R(3, 12), N = (p + q) * k, A = p * k, B = q * k;
    const bad = pick([[B, A], [A + k, B - k], [A - k, B + k], [p * (k - 1), q * (k - 1)]].filter(([x, y]) => x > 0 && y > 0 && !(x === A && y === B)));
    const f = (x, y) => `${J(N, '을', '를')} ${p} : ${ro(q)} 비례배분 → ${x}, ${y}`;
    return { N, ok: f(A, B), bad: f(...bad), how: `${J(N, '을', '를')} ${p} : ${ro(q)} 비례배분하면 ${N} × [${p}/${p + q}] = ${A}, ${N} × [${q}/${p + q}] = ${Y(B)}.` }; };
  const shares = () => { let s; do { s = [0, 1, 2, 3].map(share); } while (new Set(s.map(v => v.N)).size < 4); return s; };

  const T = {
    1: () => { const [a, b, c] = sample(range(1, 9), 3);
      return mk(`다음 중 전항이 ${a}, 후항이 ${b}인 비는 어느 것일까요?`, rt(a, b), [rt(b, a), ...shuffle([rt(a, c), rt(c, b), rt(c, a), rt(b, c)])],
        `비 ${a} : ${b}에서 기호 : 앞에 있는 ${J(a, '을', '를')} 전항, 뒤에 있는 ${J(b, '을', '를')} 후항이라고 해요.`); },
    2: () => { const n = R(2, 9), m = pick(range(11, 99).filter(v => v % 10)), r = rt(n, D(m, 1));
      return mk(`다음 비의 전항과 후항에 각각 같은 수를 곱하여 비율이 같은 비를 구하려고 해요. 곱할 수 없는 수는 어느 것일까요?\n「${r}」`, '0', shuffle([D(m, 1), n, '1', '10', '100', '[1/2]']),
        '비의 전항과 후항에 0이 아닌 같은 수를 곱해야 비율이 같아요. 0을 곱하면 0 : 0이 되므로 곱할 수 없는 수는 0이에요.'); },
    3: () => { const g = pick([6, 8, 10, 12, 18, 20]), [p, q] = coprime(2, 7), a = g * p, b = g * q;
      return mk(`비의 전항과 후항을 같은 수로 나누어 비율이 같은 비 ● : ■를 만들려고 해요.\n「${a} : ${b}  →  (${a} ÷ □) : (${b} ÷ □)  →  ● : ■」\n□ 안에 공통으로 들어갈 수 없는 수는 어느 것일까요?`, '0', shuffle(range(2, g).filter(v => g % v === 0)),
        '비의 전항과 후항을 0이 아닌 같은 수로 나누어도 비율은 같아요. 어떤 수를 0으로 나눌 수는 없으므로 □ 안에 들어갈 수 없는 수는 0이에요.'); },
    4: () => { const g = pick([6, 10, 12, 15, 20]), [p, q] = coprime(2, 6), a = g * p, b = g * q;
      return mk(`□ 안에 공통으로 들어갈 수 없는 수는 어느 것일까요?\n「${a} : ${b} = (${a} ÷ □) : (${b} ÷ □)」`, '0', [...sample(range(2, g).filter(v => g % v === 0), 2), ...shuffle([2 * g, 1])],
        '비의 전항과 후항을 0이 아닌 같은 수로 나누어도 비율은 같아요. 0으로는 나눌 수 없으므로 □ 안에 공통으로 들어갈 수 없는 수는 0이에요.'); },
    5: () => { const g = pick([4, 6, 8, 9, 10, 12]), [p, q] = coprime(2, 9), a = g * p, b = g * q, d = g % 2 ? 3 : 2;
      return ratio(`다음 비를 가장 간단한 자연수의 비로 나타낸 것은 어느 것일까요?\n「${a} : ${b}」`, [p, q], shuffle([[a / d, b / g], [a / g, b / d], [q, p], [p, q + 1], [p + 1, q]]),
        `전항과 후항을 두 수의 최대공약수 ${ro(g)} 나눠요. ${a} : ${b} = (${a} ÷ ${g}) : (${b} ÷ ${g}) = ${p} : ${q}`); },
    6: () => { const g = pick([3, 5, 7, 9]), [p, q] = coprime(2, 9), a = g * p, b = g * q;
      return mk(`비 ${a} : ${J(b, '을', '를')} 간단한 자연수의 비로 나타내려고 해요. 알맞은 방법은 어느 것일까요?`, '각 항을 두 수의 공약수로 나눠요.',
        shuffle(['각 항을 두 수의 공배수로 나눠요.', '각 항에 두 수의 공약수를 곱해요.', '각 항에 두 수의 공배수를 곱해요.', '각 항에 10, 100 같은 수를 곱해요.']),
        `(자연수) : (자연수)의 비는 전항과 후항을 각각 공약수로 나누어 간단한 자연수의 비로 나타내요. ${J(a, '과', '와')} ${b}의 공약수 ${ro(g)} 나누면 ${a} : ${b} = (${a} ÷ ${g}) : (${b} ÷ ${g}) = ${p} : ${q}${fy(q)}.`); },
    7: () => { let g, p, q, a, b; do { g = pick([2, 3, 4, 6]); [p, q] = coprime(3, 19); a = g * p; b = g * q; } while (a % 10 === 0 || b % 10 === 0 || Math.max(a, b) > 150);
      return ratio(`다음 비를 가장 간단한 자연수의 비로 나타낸 것은 어느 것일까요?\n「${D(a, 1)} : ${D(b, 1)}」`, [p, q], shuffle([[q, p], [p + 1, q], [p, q + 1], [p + 2, q], [p, q + 2]]),
        `전항과 후항에 10을 곱한 다음 ${ro(g)} 나눠요. ${D(a, 1)} : ${D(b, 1)} = ${a} : ${b} = (${a} ÷ ${g}) : (${b} ÷ ${g}) = ${p} : ${q}`); },
    8: () => { const G = [
        () => { const n = R(2, 9), m = pick(range(11, 49).filter(v => v % 10)); return { x: `${n}`, y: D(m, 1), k: 10, ok: [10 * n, m], bad: [n, m] }; },
        () => { const [a, b] = sample(range(1, 9), 2); return { x: D(a, 2), y: D(b, 1), k: 100, ok: [a, 10 * b], bad: [a, b] }; },
        () => { const a = pick(range(101, 199).filter(v => v % 10)), b = pick(range(11, 49).filter(v => v % 10)); return { x: D(a, 2), y: D(b, 1), k: 100, ok: [a, 10 * b], bad: [a, b] }; },
        () => { const a = pick(range(11, 49).filter(v => v % 10)), b = R(2, 9); return { x: D(a, 1), y: D(b, 1), k: 10, ok: [a, b], bad: coin() ? [a, 10 * b] : [10 * a, b] }; }];
      const ts = shuffle(G); let c; do { c = ts[0](); } while (gcd(...c.ok) !== 1);
      const f = (it, r) => `${it.x} : ${it.y} → ${rt(...r)}`;
      return mk('간단한 자연수의 비로 바르게 나타낸 것은 어느 것일까요?', f(c, c.ok), ts.slice(1).map(g => { const it = g(); return f(it, it.bad); }),
        `전항과 후항에 같은 수 ${J(c.k, '을', '를')} 곱해요. ${c.x} : ${c.y} → (${c.x} × ${c.k}) : (${c.y} × ${c.k}) → ${rt(...c.ok)}`); },
    9: () => { const a = R(1, 9), b = R(1, 9), x = D(a, 1), y = D(b, 2);
      return mk(`□ 안에 공통으로 들어갈 수 없는 수는 어느 것일까요?\n「${x} : ${y} = (${x} × □) : (${y} × □)」`, '0', shuffle(['10', '100', '[1/10]', '2', '5', '[1/2]', '50']),
        '비의 전항과 후항에 0이 아닌 같은 수를 곱해야 비율이 같아요. 어떤 수에 0을 곱하면 항상 0이므로 0 : 0이 되어 비율이 같지 않아요.'); },
    10: () => { let n, a, b; do { n = R(2, 9); b = R(3, 15); a = pick(range(2, b - 1).filter(v => gcd(v, b) === 1)); } while (gcd(n, a) !== 1 || n * b > 120);
      const flip = coin(), o = ([x, y]) => flip ? [y, x] : [x, y], l = flip ? rt(fr(a, b), n) : rt(n, fr(a, b));
      return ratio(`다음 비를 간단한 자연수의 비로 바르게 나타낸 것은 어느 것일까요?\n「${l}」`, o([n * b, a]), [[n, a], ...shuffle([[n, b], [n + b, a], [n + b, b], [a, n * b], [n * b, b]])].map(o),
        `${l}의 전항과 후항에 분모 ${J(b, '을', '를')} 곱하면 ${rt(...o([n * b, a]))}${fy(flip ? n * b : a)}.`); },
    11: () => { const [p, q] = coprime(2, 9).sort((x, y) => x - y), m = pick(range(q + 1, 2 * q + 1).filter(v => gcd(v, p) === 1 && gcd(v, q) === 1)), k = pick([1, 2, 3].filter(v => p * v % 10 && q * v % 10));
      const [s, e] = pick([[rt(fr(1, q), fr(1, p)), `전항과 후항에 각각 ${J(p * q, '을', '를')} 곱하면 ([1/${q}] × ${p * q}) : ([1/${p}] × ${p * q})이므로`],
        [rt(D(p * k, 1), D(q * k, 1)), `전항과 후항에 각각 10을 곱하면 ${p * k} : ${q * k}이므로`], [rt(fr(p, m), fr(q, m)), `전항과 후항에 각각 ${J(m, '을', '를')} 곱하면`]]);
      const x = pick(range(1, 9).filter(v => v !== q && v !== p));
      return mk(`간단한 자연수의 비로 나타내었을 때 ${p} : ${J(q, '이', '가')} 되는 것은 어느 것일까요?`, s,
        shuffle([rt(fr(1, p), fr(1, q)), rt(D(p, 1), D(x, 1)), rt(p, D(q, 1)), rt(fr(p, q), fr(q, p)), rt(D(q, 1), D(p, 1))]), `${s}의 ${e} ${p} : ${J(q, '이', '가')} 돼요.`); },
    12: () => { let m, w, d, n, f; do { m = pick([3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 16, 18]); w = R(1, 2); d = pick([2, 5, 5]); n = R(1, d - 1); f = w * 10 + n * 10 / d; } while (m === f);
      const flip = Math.random() < 0.3, o = ([x, y]) => flip ? [y, x] : [x, y], mx = `${w}${fr(n, d)}`, l = flip ? rt(mx, D(m, 1)) : rt(D(m, 1), mx), dl = flip ? rt(D(f, 1), D(m, 1)) : rt(D(m, 1), D(f, 1));
      const [P, Q] = redp(m, f), [X, Yv] = o([m, f]), A = o([P, Q]);
      return ratio(`${l}${C.hasBat(flip ? m : n) ? '을' : '를'} 가장 간단한 자연수의 비로 나타낸 것은 어느 것일까요?`, A, [[Q, P], ...shuffle([[m, w * d + n], [m, d], [P + 1, Q], [P, Q + 1], [P, Q + 2]])].map(o),
        `분수를 소수로 고친 다음 전항과 후항에 10을 곱해요. ${l} = ${dl} = ${X} : ${Yv}${P === m ? '' : ` = ${rt(...A)}`}`); },
    13: () => { const its = sample(ITEM, 4).map(g => g()), c = its[0], w = its.slice(1);
      return mk('가장 간단한 자연수의 비로 바르게 나타낸 것은 어느 것일까요?', showI(c, [c.p, c.q]), w.map(it => showI(it, it.part || it.bad)),
        `${c.l}의 ${c.how}. 나머지를 바르게 나타내면 ${w.map(it => showI(it, [it.p, it.q])).join(', ')}${fy(w[2].q)}.`); },
    14: () => { const its = sample(ITEM, 4).map(g => g()), c = its[0], ok = its.slice(1);
      return mk('가장 간단한 자연수의 비로 잘못 나타낸 것은 어느 것일까요?', showI(c, c.bad), ok.map(it => showI(it, [it.p, it.q])),
        `${c.l}의 ${c.how}. 그래서 「${showI(c, c.bad)}」${fy(c.bad[1]) === '이에요' ? '은' : '는'} 잘못 나타낸 것이에요.`); },
    15: () => { const P = propN(), { a, b, k } = P;
      return mk('다음 중 비례식은 어느 것일까요?', P.s, sample(EQ, 3).map(g => g()),
        `비율이 같은 두 비를 기호 =를 사용하여 나타낸 식을 비례식이라고 해요. ${P.up ? `${a} : ${b} = (${a} × ${k}) : (${b} × ${k}) = ${a * k} : ${b * k}` : `${a * k} : ${b * k} = (${a * k} ÷ ${k}) : (${b * k} ÷ ${k}) = ${a} : ${b}`}`); },
    16: () => { const L = ['㉠', '㉡', '㉢', '㉣'], P = propN(); let p, q, m; do { [p, q] = coprime(2, 9); m = pick([2, 4, 5]); } while (p * m % 10 === 0 && q * m % 10 === 0);
      const its = shuffle([{ s: P.s, ok: 1 }, { s: `${D(p * m, 1)} : ${D(q * m, 1)} = ${p} : ${q}`, ok: 1 }, ...sample(EQ, 2).map(g => ({ s: g(), ok: 0 }))]);
      const ix = [0, 1, 2, 3].filter(i => its[i].ok), f = (i, j) => `${L[i]}, ${L[j]}`, all = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
      return mk(`비례식을 모두 찾아 기호를 쓴 것은 어느 것일까요?\n${its.map((t, i) => `${L[i]} ${t.s}`).join('\n')}`, f(...ix), shuffle(all.filter(v => v.join() !== ix.join())).map(v => f(...v)),
        `비율이 같은 두 비를 기호 =를 사용하여 나타낸 식을 찾으면 ${L[ix[0]]}과 ${L[ix[1]]}이에요.`); },
    17: () => { const t = four(), [A, W] = pairs(t, 0);
      return mk(`다음 비례식에서 외항을 모두 고른 것은 어느 것일까요?\n「${t[0]} : ${t[1]} = ${t[2]} : ${t[3]}」`, A, W,
        `비례식 ${t[0]} : ${t[1]} = ${t[2]} : ${t[3]}에서 바깥쪽에 있는 ${J(t[0], '과', '와')} ${J(t[3], '을', '를')} 외항이라고 해요.`); },
    18: () => { const t = four(), [A, W] = pairs(t, 1);
      return mk(`다음 비례식에서 내항을 모두 고른 것은 어느 것일까요?\n「${t[0]} : ${t[1]} = ${t[2]} : ${t[3]}」`, A, W,
        `비례식 ${t[0]} : ${t[1]} = ${t[2]} : ${t[3]}에서 안쪽에 있는 ${J(t[1], '과', '와')} ${J(t[2], '을', '를')} 내항이라고 해요.`); },
    19: () => { const [a, b] = coprime(2, 9), ok = coin(), unit = coin(); let s, o, i;
      if (unit) { const [x, y] = ok ? [b, a] : [a, b]; s = `${a} : ${b} = ${fr(1, x)} : ${fr(1, y)}`; o = [`${a} × ${fr(1, y)}`, red(a, y)]; i = [`${b} × ${fr(1, x)}`, red(b, x)]; }
      else { const n = pick(range(Math.max(a, b) + 1, 13).filter(v => gcd(v, a) === 1 && gcd(v, b) === 1)), [x, y] = ok ? [a, b] : [b, a];
        s = `${a} : ${b} = ${fr(x, n)} : ${fr(y, n)}`; o = [`${a} × ${fr(y, n)}`, red(a * y, n)]; i = [`${b} × ${fr(x, n)}`, red(b * x, n)]; }
      const CH = ['외항의 곱과 내항의 곱이 같으므로 비례식이에요.', '외항의 곱과 내항의 곱이 다르므로 비례식이 아니에요.', '외항의 곱과 내항의 곱이 같지만 비례식이 아니에요.', '외항의 곱과 내항의 곱이 다르지만 비례식이에요.'];
      return mk(`다음 식에 대한 설명으로 옳은 것은 어느 것일까요?\n「${s}」`, CH[ok ? 0 : 1], CH.filter((_, k) => k !== (ok ? 0 : 1)),
        `(외항의 곱) = ${o[0]} = ${o[1]}, (내항의 곱) = ${i[0]} = ${i[1]}${fy(parseInt(i[1].replace('[', ''), 10))}. 외항의 곱과 내항의 곱이 ${ok ? '같으므로 비례식이에요' : '다르므로 비례식이 아니에요'}.`); },
    20: () => { const [a, b] = sample(range(2, 9), 2), k = R(2, 4), up = coin(), t = up ? [a, b, a * k, b * k] : [a * k, b * k, a, b], f = v => `${v[0]} : ${v[1]} = ${v[2]} : ${v[3]}`;
      const W = [() => { const [x, y] = sample(range(2, 9), 2), c = R(2, 4); return [x, y, x + c, y + c]; }, () => { const [x, y] = sample(range(2, 9), 2); return [x, y, y, x]; },
        () => { const [x, c] = sample(range(2, 5), 2); return [x * c, x, x, 1]; }, () => { const [x, y] = sample(range(2, 9), 2); return [x, y, x + 10, y + 10]; }];
      return mk('다음 중 참인 비례식은 어느 것일까요?', f(t), sample(W, 3).map(g => f(g())),
        `비례식에서 외항의 곱과 내항의 곱은 같아요. ${f(t)} → (외항의 곱) = ${t[0]} × ${t[3]} = ${t[0] * t[3]}, (내항의 곱) = ${t[1]} × ${t[2]} = ${t[1] * t[2]}`); },
    21: () => { const cN = () => { const [a, b] = sample(range(2, 9), 2), k = R(2, 4); return [`${a} : ${b} = ${a * k} : ${b * k}`, `${a} × ${b * k} = ${a * b * k}, ${b} × ${a * k} = ${a * b * k}`]; };
      const cD = () => { const [a, b] = sample(range(2, 9), 2), k = pick([5, 10, 20]); return [`${D(a, 1)} : ${D(b, 1)} = ${a * k} : ${b * k}`, `${D(a, 1)} × ${b * k} = ${D(a * b * k, 1)}, ${D(b, 1)} × ${a * k} = ${D(a * b * k, 1)}`]; };
      const cF = () => { let a, b, c, d; do { [b, d] = sample(range(2, 7), 2); a = R(1, 7); c = R(1, 7); } while (gcd(a, b) > 1 || gcd(c, d) > 1 || gcd(a * d, b * c) > 1 || a * d === b * c || a * d > 60 || b * c > 60);
        return [`${fr(a, b)} : ${fr(c, d)} = ${a * d} : ${b * c}`, `${fr(a, b)} × ${b * c} = ${a * c}, ${fr(c, d)} × ${a * d} = ${a * c}`]; };
      const wD = () => { const [a, b] = sample(range(2, 9), 2), k = pick([5, 10]); return `${D(a, 1)} : ${D(b, 1)} = ${a * k} : ${b * k + pick([1, 2, 3])}`; };
      const wM = () => { const a = R(2, 9), d = pick(range(2, 9).filter(v => v !== a)); return `${D(a, 1)} : ${fr(1, d)} = ${a} : ${d}`; };
      const wN = () => { const a = R(2, 9), k = R(2, 3), x = R(11, 25); return `${a} : ${a * k} = ${x} : ${x * k + pick([10, 20])}`; };
      const wF = () => { let a, b, c, d; do { [b, d] = sample(range(2, 7), 2); a = R(1, 7); c = R(1, 7); } while (gcd(a, b) > 1 || gcd(c, d) > 1 || c === d || a === c && b === d);
        return `${fr(a, b)} : ${fr(c, d)} = ${a * c} : ${b * d}`; };
      const [s, pr] = pick([cD, cF, cF, cD, cN])();
      return mk('다음 중 참인 비례식은 어느 것일까요?', s, sample([wD, wM, wN, wF], 3).map(g => g()),
        `외항의 곱과 내항의 곱이 같은 식을 찾아요. ${s} → ${pr}${fy(pr)}. 외항의 곱과 내항의 곱이 같으므로 참인 비례식이에요.`); },
    22: () => { let a, k; do { a = pick(range(11, 29).filter(v => v % 10)); k = R(2, 3); } while (a * k % 10 === 0);
      const b = pick(range(11, 49).filter(v => v % 10 && v !== a)), ans = b * k * a, s = D(ans, 2);
      return mk(`다음 비례식에서 외항의 곱은 얼마일까요?\n「${D(a, 1)} : ${D(b, 1)} = ${D(a * k, 1)} : □」`, s, [D(a * k * a, 2), ...shuffle([D(b * k, 1), D(ans, 1), D(a * b, 2), D(ans - 100, 2), D(ans + 100, 2)])],
        `비례식에서 외항의 곱과 내항의 곱은 같아요. (내항의 곱) = ${D(b, 1)} × ${D(a * k, 1)} = ${s}이므로 외항의 곱도 ${Y(s)}.`); },
    23: () => { const [a, d] = sample(range(2, 12), 2), outer = coin(), ans = a * d, s = outer ? `${a} : ㉠ = ㉡ : ${d}` : `㉠ : ${a} = ${d} : ㉡`;
      return mk(`다음 비례식에서 ㉠ × ㉡의 값은 얼마일까요?\n「${s}」`, ans, [a + d, ...shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans + 3])].filter(v => v > 0),
        `비례식에서 ${outer ? '내항의 곱은 외항의 곱' : '외항의 곱은 내항의 곱'}과 같아요. ㉠ × ㉡ = ${a} × ${d} = ${Y(ans)}.`); },
    24: () => { let w, d, n, A, B, Dd, n0, d0; do { w = R(1, 3); d = pick([2, 5, 5]); n = R(1, d - 1); A = w * 10 + n * 10 / d; B = pick([15, 25, 35, 45, 55, 65, 12, 18, 24, 36]); Dd = R(2, 9); [n0, d0] = redp(A * Dd, 10 * B); }
      while (d0 === 1 || d0 > 60 || n0 > 60 || A === B || n0 === 1 || n0 >= d0);
      const mx = `${w}${fr(n, d)}`, [bn, bd] = redp(B, 10);
      return mkv(`다음 비례식에서 □ 안에 알맞은 수는 어느 것일까요?\n「${mx} : ${D(B, 1)} = □ : ${D(Dd, 1)}」`, fr(n0, d0),
        [red(d0, n0), ...shuffle([red(n0, bn), red(bn, n0), red(n0 > 10 ? n0 - 10 : n0 + 10, d0), red(n0, d0 + n0), red(n0 + bd, d0)])].filter(v => v.includes('[')),
        `내항의 곱과 외항의 곱은 같아요. □ × ${D(B, 1)} = ${mx} × ${D(Dd, 1)} = ${D(A * Dd, 2)}이므로 □ = ${D(A * Dd, 2)} ÷ ${D(B, 1)} = ${fr(n0, d0)}${fy(n0)}.`); },
    25: speedQ(false),
    26: speedQ(true),
    27: () => { let p, q, k; do { [p, q] = coprime(2, 9); k = R(6, 40); } while ((p + q) * k > 480 || (p + q) * k < 60);
      const N = (p + q) * k, A = p * k, B = q * k, f = (x, y) => `${x}, ${y}`;
      const W = [[B, A], [A - k, B + k], [A + k, B - k], [k, N - k], [A, N], [A + 2 * k, B - 2 * k], ...(N % p === 0 && N % q === 0 ? [[N / q, N / p]] : [])].filter(([x, y]) => x > 0 && y > 0);
      return mk(`${J(N, '을', '를')} ${p} : ${ro(q)} 나누었을 때, 나눈 두 수를 차례로 쓴 것은 어느 것일까요?`, f(A, B), [W[0], ...shuffle(W.slice(1))].map(v => f(...v)),
        `${N} × [${p}/${p + q}] = ${A}, ${N} × [${q}/${p + q}] = ${B}이므로 나눈 두 수는 차례로 ${A}, ${Y(B)}.`); },
    28: () => { const s = shares();
      return mk('다음 중 비례배분을 잘못한 것은 어느 것일까요?', s[0].bad, s.slice(1).map(v => v.ok), `${s[0].how} 그래서 「${s[0].bad}」${C.hasBat(s[0].bad) ? '은' : '는'} 잘못 구한 것이에요.`); },
    29: () => { const s = shares();
      return mk('다음 중 비례배분을 알맞게 한 것은 어느 것일까요?', s[0].ok, s.slice(1).map(v => v.bad), `${s[0].how} 그래서 알맞게 구한 것은 「${s[0].ok}」${fy(s[0].ok)}.`); },
    30: () => { const [n1, n2] = sample(STU, 2).map(ni), th = pick(['이익금', '용돈', '상금', '색종이', '사탕', '구슬', '찰흙']), [p, q] = coprime(2, 9), second = Math.random() < 0.6, [who, x, o] = second ? [n2, q, p] : [n1, p, q];
      return mkv(`${J(th, '을', '를')} ${J(n1, '과', '와')} ${J(n2, '이', '가')} ${p} : ${q}의 비로 나누어 가지려고 해요. ${J(who, '은', '는')} 전체 ${th}의 얼마를 가지게 될까요?`, fr(x, p + q),
        [fr(o, p + q), ...shuffle([fr(p, q), fr(q, p), `[${x}/${2 * x}]`, fr(x, p * q)])],
        `${J(who, '이', '가')} 가지는 ${th}의 비율은 ${x} ÷ (${p} + ${q}) = ${fr(x, p + q)}${fy(x)}.`); }
  };
  const P1 = '비의 성질(2)_0이 아닌 같은 수 나누기', N = '(자연수):(자연수)를 간단한 자연수의 비로 나타내기', S = '(소수):(소수)를 간단한 자연수의 비로 나타내기', F = '(분수):(분수)를 간단한 자연수의 비로 나타내기', M = '소수와 분수의 비를 간단한 자연수의 비로 나타내기';
  const A = '비례식 알아보기', B = '외항, 내항', G = '비례식의 성질', H = '비례식의 □의 값 구하기', I = '비례식을 이용하여 비가 주어진 실생활 문제 해결하기', K = '비례배분 알아보기';
  const META = { 1: ['전항, 후항 알아보기', 96], 2: ['비의 성질(1)_0이 아닌 같은 수 곱하기', 89], 3: [P1, 86], 4: [P1, 84], 5: [N, 88], 6: [N, 78], 7: [S, 74], 8: [S, 87], 9: [S, 85], 10: [F, 76],
    11: [F, 75], 12: [M, 91], 13: [M, 66], 14: [M, 73], 15: [A, 94], 16: [A, 91], 17: [B, 91], 18: [B, 91], 19: [G, 79], 20: [G, 90], 21: [G, 80], 22: [H, 67], 23: [H, 93], 24: [H, 73],
    25: [I, 60], 26: [I, 56], 27: [K, 74], 28: [K, 87], 29: [K, 88], 30: ['비례배분을 이용하여 비가 주어진 실생활 문제 해결하기', 70] };
  return C.unit({ unit: '비례식과 비례배분', key: '6-2-3', max: 500, allowDecimal: true, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_2_4;
