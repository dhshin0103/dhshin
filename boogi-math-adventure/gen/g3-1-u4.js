// 스쿨 go 문제 생성기 — 초3 1학기 4단원 「곱셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-1] 04. 곱셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수·사물·이름이 바뀌고, 모든 수는 0~1000 안에서만 나와요. (두 자리 수)×(한 자리 수)만 다뤄요.
const GEN_3_1_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 3으로 / 4로 / 7로
  const ex = (n, m) => `${n} × ${m}`;
  const eq = (n, m, v = n * m) => `${n} × ${m} = ${v}`;
  // (두 자리 수)×(한 자리 수)를 올림 종류로 나눠요. none: 올림 없음, tens: 십의 자리에서만, ones: 일의 자리에서만, both: 둘 다
  const kind = (n, m) => { const t = Math.floor(n / 10), o = n % 10, c = Math.floor(o * m / 10); return (c ? (t * m + c >= 10 ? 'both' : 'ones') : (t * m >= 10 ? 'tens' : 'none')); };
  const ALL = range(10, 99).flatMap(n => range(2, 9).map(m => [n, m]));
  const POOL = { none: [], tens: [], ones: [], both: [], tens0: [], round: [] };
  ALL.forEach(([n, m]) => { const k = kind(n, m); if (n % 10) POOL[k].push([n, m]); else { POOL.round.push([n, m]); if (k === 'tens') POOL.tens0.push([n, m]); } });
  const carry = (n, m) => Math.floor((n % 10) * m / 10);
  // 서로 다른 수(곱해지는 수)·서로 다른 곱을 가진 식 k개
  const distinct = (pool, k) => { const out = []; for (const x of shuffle(pool)) { if (out.every(y => y[0] !== x[0] && y[0] * y[1] !== x[0] * x[1])) out.push(x); if (out.length === k) break; } return out; };

  // 1·2번: 말·덧셈식을 곱셈으로 나타내기
  const FORMS = [(a, n) => `${a}씩 ${n}개`, (a, n) => Array(n).fill(a).join(' + '), (a, n) => `${a}의 ${n}배`, (a, n) => `${J(a, '과', '와')} ${n}의 곱`, (a, n) => `${a} 곱하기 ${n}`];
  const toMul = ask => () => { const fs = sample([0, 1, 2, 3, 4], 4), as = sample(range(2, 9), 4).map(v => v * 10);
    const items = fs.map((f, i) => { const a = as[i], n = f === 1 ? R(3, 4) : pick(range(2, 9).filter(v => v !== a / 10)); return { a, n, s: FORMS[f](a, n) }; });
    const bad = ({ a, n }) => pick([`${a / 10} × ${n}`, `${a / 10} × ${n * 10 === a ? n * 10 + 10 : n * 10 + 10 > 90 ? n * 10 - 10 : n * 10 + 10}`, ex(a, n + 1 > 9 ? n - 1 : n + 1), ex(a + 10 > 90 ? a - 10 : a + 10, n), `${n} × ${a / 10}`]);
    const ok = items[0], line = (it, r) => `${it.s} → ${r}`;
    return mk(ask, line(ok, ex(ok.a, ok.n)), items.slice(1).map(it => line(it, bad(it))), `${J(ok.s, '은', '는')} ${ok.a}${J(ok.n, '을', '를')} 곱하는 것이므로 ${ro(ex(ok.a, ok.n).replace(/(\d+)$/, '$1')).replace(/^.*$/, s => s)} 나타내요. ${items.slice(1).map(it => `${J(it.s, '은', '는')} ${ex(it.a, it.n)}`).join(', ')}${J(items[3].n, '이에요', '예요')}.`); };
  // 4·9·17번: 곱이 가장 작은(큰) 것
  const extreme = (pools, small, ask) => () => { const xs = distinct(pools.flatMap(p => POOL[p]), 4), so = xs.slice().sort((x, y) => x[0] * x[1] - y[0] * y[1]), ok = small ? so[0] : so[3];
    return mk(ask, ex(...ok), xs.filter(x => x !== ok).map(x => ex(...x)), `${xs.map(x => eq(...x)).join(', ')}${J(xs[3][0] * xs[3][1], '이므로', '이므로')} ${small ? '곱이 가장 작은' : '계산한 결과가 가장 큰'} 것은 ${Y(ex(...ok))}.`); };
  // 11·13·14번: 계산이 틀린 것 하나 찾기
  const findWrong = (badPool, okPools, ask, how) => () => { const b = pick(POOL[badPool]), [n, m] = b, p = n * m, t = Math.floor(n / 10), o = n % 10, c = carry(n, m);
    const wv = how === 'carry' ? p - 10 * c : pick([t * m * 10, p + 10, p - 10].filter(v => v !== p && v > 0));
    const oks = distinct(okPools.flatMap(k => POOL[k]).filter(x => x[0] !== n), 3);
    return mk(ask, eq(n, m, wv), oks.map(x => eq(...x)), how === 'carry' ? `일의 자리 계산 ${o} × ${m} = ${o * m}에서 올림한 수 ${J(c, '을', '를')} 십의 자리 계산에 더해야 해요. ${n} × ${m} = ${Y(p)}.` : `${t * 10} × ${m} = ${t * 10 * m}, ${o} × ${m} = ${o * m}이므로 ${n} × ${m} = ${Y(p)}.`); };
  const realTotal = n => v => `${v}${n}`;
  // 21·22번: 어림한 값과 실제 값
  const estimate = up => () => { const n = R(2, 8) * 10 + (up ? R(7, 9) : R(1, 3)), m = R(3, 9), r = Math.round(n / 10) * 10, e = r * m, a = n * m;
    const e2 = e <= 150 ? e + 100 : pick([e - 100, e + 100, e - 50]), a2 = pick([a - 10, a + 10]), f = (x, y) => `어림한 값 ${x}, 실제 값 ${y}`;
    return mk(`${J(ex(n, m), '을', '를')} 어림하여 계산한 값과 실제 값을 바르게 짝 지은 것은 어느 것일까요?`, f(e, a), [f(e2, a), f(e, a2), f(e2, a2), f(e, a2 === a - 10 ? a + 10 : a - 10)], `${J(n, '은', '는')} 약 ${ro(r)} 어림할 수 있어요. 어림하여 계산한 값은 ${eq(r, m)}, 실제 값은 ${Y(eq(n, m))}.`); };
  // 24·25번: 정사각형의 네 변
  const SQ = range(13, 24).filter(s => kind(s, 4) === 'ones');
  const square = wire => () => { const s = pick(SQ), p = s * 4, w = pick(['철사', '끈', '색 테이프', '수수깡']);
    return mk(wire ? `${J(w, '을', '를')} 겹치지 않게 사용하여 한 변의 길이가 ${s} cm인 정사각형을 만들었어요. 이 정사각형을 만드는 데 사용한 ${w}의 길이는 몇 cm일까요?` : `□ 한 변의 길이가 ${s} cm인 정사각형이 있어요. 이 정사각형의 네 변의 길이의 합은 몇 cm일까요?`,
      `${p} cm`, shuffle([p - 4, p + 4, p - 8, p + 8, p - 10, s * 2 + 4]).map(v => `${v} cm`), `정사각형은 네 변의 길이가 모두 같아요. ${wire ? `사용한 ${w}의 길이는` : '네 변의 길이의 합은'} ${s} × 4 = ${p}(cm)예요.`); };
  // 26·27번: 이어 붙인 길이
  const TAPE = POOL.both.filter(([n, m]) => n >= 12 && n <= 45 && m >= 4);
  const tape = things => () => { const [L, n] = pick(TAPE), p = L * n, t = pick(things);
    return mk(`길이가 ${L} cm인 ${t} ${n}개를 겹치지 않게 한 줄로 이어 붙였어요.\n|← ${L} cm →|← ${L} cm →|← ${L} cm →| …\n이어 붙인 ${t}의 전체 길이는 몇 cm일까요?`, `${p} cm`, shuffle([p - 10, p + 10, p - 20, p + 20, p - 30, p + 30]).map(v => `${v} cm`), `${t} 한 개의 길이에 ${t}의 수를 곱해요. ${L} × ${n} = ${p}(cm)`); };

  const NONE1 = POOL.none, TENS1 = POOL.tens, ONES1 = POOL.ones, BOTH1 = POOL.both;
  // 19번: 곱이 같은 식의 짝
  const SAME = (() => { const M = {}; ALL.filter(([n, m]) => n >= 12 && n * m >= 100).forEach(x => { (M[x[0] * x[1]] = M[x[0] * x[1]] || []).push(x); }); return Object.values(M).filter(v => v.length >= 2); })();
  // 23번: a × m = b × □
  const EQ23 = []; range(11, 49).forEach(a => range(2, 9).forEach(m => range(2, 9).forEach(b => { const P = a * m; if (b !== m && P % b === 0 && P / b >= 2 && P / b <= 9) EQ23.push([a, m, b, P / b]); })));
  // 28번: a×m < 100 < b×m
  const CMP28 = []; range(11, 49).forEach(a => range(3, 9).forEach(m => [1, 2, 3].forEach(d => { const lo = a * m, hi = (a + d) * m; if (lo < 100 && hi - 100 >= 2 && hi - 100 <= 20) CMP28.push([a, a + d, m]); })));
  // 29번: a×m > b×□
  const CMP29 = []; range(12, 49).forEach(a => range(2, 9).forEach(m => range(11, 39).forEach(b => { const P = a * m, x = Math.ceil(P / b); if (b !== a && x >= 3 && x <= 9 && b * x !== P) CMP29.push([a, m, b, x]); })));
  // 15번: 학생 수 합 × 나눠 줄 수 (일의 자리에서 올림)
  const P15 = [...range(35, 39).concat(range(45, 49)).map(t => [t, 2]), ...range(24, 29).map(t => [t, 3])];
  // 16번: 하루 쪽수 × 날수 (일의 자리에서 올림, 100보다 작게)
  const P16 = POOL.ones.filter(([s, d]) => s >= 12 && s <= 29 && d >= 3 && d <= 6);
  const MONTHS = [[3, 31], [4, 30], [5, 31], [6, 30], [7, 31], [8, 31], [9, 30], [10, 31], [11, 30]];

  const T = {
    1: toMul('다음 중 곱셈으로 바르게 나타낸 것은 어느 것일까요?'),
    2: toMul('다음 중 곱셈으로 나타낸 것 중 옳은 것은 어느 것일까요?'),
    3: () => { const a = R(2, 9), n = R(2, 9), P = a * 10 * n, w = [[a + 1, n], [a - 1, n], [a, n + 1], [a, n - 1], [a + 1, n - 1], [a - 1, n + 1]].filter(([x, y]) => x >= 1 && x <= 9 && y >= 2 && y <= 9 && x * y !== a * n);
      return mk(`곱이 ${P}인 곱셈식은 어느 것일까요?`, ex(a * 10, n), shuffle(w).map(([x, y]) => ex(x * 10, y)), `${a} × ${n} = ${a * n}이므로 ${a * 10} × ${n} = ${Y(P)}.`); },
    4: extreme(['none'], true, '곱이 가장 작은 것은 어느 것일까요?'),
    5: () => { const k = R(3, 4), d = k === 3 ? 3 : 2, n = R(1, d) * 10 + R(1, d);
      return mk(`${Array(k).fill(n).join(' + ')}\n위 덧셈식과 계산 결과가 같은 것은 어느 것일까요?`, ex(n, k), [ex(n, k - 1), ex(n, k + 1), ex(n - 1, k), ex(n + 1, k), ex(n - 1, k - 1)], `${J(n, '을', '를')} ${k}번 더한 것은 ${n}의 ${k}배와 같아요. ${Array(k).fill(n).join(' + ')} = ${ex(n, k)}`); },
    6: () => { const [n, m] = pick(NONE1.filter(x => x[1] <= 4)), t = Math.floor(n / 10), o = n % 10, om = o * m, tm = t * 10 * m, p = n * m;
      return mk(`십 모형 ${t}개와 일 모형 ${o}개가 ${m}묶음 있어요. ${J(ex(n, m), '을', '를')} 세로로 계산해요.\n일의 자리 계산: ${o} × ${m} = □\n십의 자리 계산: ${t * 10} × ${m} = ${tm}\n${n} × ${m} = □\n□ 안에 알맞은 수를 위에서부터 차례로 쓴 것은 어느 것일까요?`, `${om}, ${p}`, [`${om}, ${tm - om}`, `${om}, ${tm}`, `${t * 10}, ${tm + t * 10}`, `${o + m}, ${tm + o + m}`, `${om}, ${p + 10}`], `일의 자리를 계산한 값 ${J(om, '과', '와')} 십의 자리를 계산한 값 ${J(tm, '을', '를')} 더하여 ${J(p, '을', '를')} 구해요.`); },
    7: () => { const [v, w] = pick([['세발자전거', 3], ['자동차', 4], ['두발자전거', 2]]), n = pick(NONE1.filter(x => x[1] === w))[0], p = n * w, where = pick(['가게', '주차장', '전시장']);
      return mk(`어느 ${where}에 ${J(v, '이', '가')} ${n}대 있어요. ${where}에 있는 ${v}의 바퀴는 모두 몇 개일까요?`, `${p}개`, shuffle([p - 1, p + 1, p - 2, p + 2, p + 3, p - 3]).map(realTotal('개')), `${v} 한 대의 바퀴는 ${w}개예요. (${v} ${n}대의 바퀴 수) = ${n} × ${w} = ${p}(개)`); },
    8: () => { const k = pick([2, 2, 3]), x = k === 2 ? R(11, 14) : R(11, 13), an = sample(['토끼', '원숭이', '개', '돼지', '양', '고양이', '염소', '말', '거북', '앵무새'], 4); let ys, ages, okPair;
      do { ys = sample(range(5, 40), 2); ages = [x, k * x, ...ys]; okPair = (p, q) => ages[p] === k * ages[q] || ages[q] === k * ages[p]; }
      while (new Set(ages).size < 4 || [[0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].some(([p, q]) => okPair(p, q)));
      const ord = shuffle([0, 1, 2, 3]), A = ord.map(i => ({ n: an[i], g: ages[i] })), small = A.find(v => v.g === x), big = A.find(v => v.g === k * x);
      const pairs = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) pairs.push([A[i], A[j]]);
      const str = ([p, q]) => `${p.n}, ${q.n}`, ok = pairs.find(([p, q]) => [p, q].includes(small) && [p, q].includes(big));
      return mk(`동물들의 나이예요.\n${A.map(v => `${v.n}: ${v.g}살`).join('\n')}\n한 동물의 나이가 다른 동물 나이의 ${k}배가 되는 두 동물을 바르게 짝 지은 것은 어느 것일까요?`, str(ok), shuffle(pairs.filter(p => p !== ok)).map(str), `(${small.n} 나이) × ${k} = ${x} × ${k} = ${k * x} = (${big.n} 나이)이므로 ${big.n}의 나이는 ${small.n} 나이의 ${k}배예요.`); },
    9: extreme(['tens', 'tens0'], false, '다음 중 계산한 결과가 가장 큰 것은 어느 것일까요?'),
    10: () => { const [n, m] = pick(TENS1), t = Math.floor(n / 10), o = n % 10, p = n * m;
      return mk(`${n} × ${m} = □\n□ 안에 알맞은 수는 어느 것일까요?`, p, [t * m + o * m, ...shuffle([p - 40, p + m, p + 10, p - 10, p + 28])].filter(v => v > 0), `${t * 10} × ${m} = ${t * 10 * m}, ${o} × ${m} = ${o * m}이므로 ${n} × ${m} = ${Y(p)}.`); },
    11: findWrong('tens', ['tens'], '계산이 틀린 것은 어느 것일까요?', 'any'),
    12: () => { const xs = distinct(ONES1, 4), [ok, ...bads] = xs, wr = ([n, m], i) => { const p = n * m; return [p - 10 * carry(n, m), p + 10, p - 10 * carry(n, m)][i]; };
      return mk('다음 중 옳은 것은 어느 것일까요?', eq(...ok), bads.map((x, i) => eq(x[0], x[1], wr(x, i))), `${bads.map(x => eq(...x)).join(', ')}${J(bads[2][0] * bads[2][1], '으로', '로').slice(String(bads[2][0] * bads[2][1]).length)} 고쳐야 해요. 옳은 것은 ${Y(eq(...ok))}.`); },
    13: findWrong('ones', ['ones', 'ones', 'tens', 'round'], '다음 중 계산이 틀린 것은 어느 것일까요?', 'carry'),
    14: findWrong('ones', ['ones', 'ones', 'tens', 'round'], '다음 중에서 곱셈이 틀린 것은 어느 것일까요?', 'carry'),
    15: () => { const [tot, k] = pick(P15), a = Math.floor(tot / 2) + R(-1, 1), b = tot - a, need = tot * k, [it, u] = pick([['공책', '권'], ['연필', '자루'], ['지우개', '개'], ['색종이', '장']]), nm = pick(NAMES);
      const have = 10 * Math.floor((need - 1) / 10) - 10 * R(0, 1), [s, c] = pick([10, 20, 30, 40].flatMap(v => range(2, 9).filter(q => v * q === have).map(q => [v, q]))), ans = need - have;
      return mk(`${nm}네 학교 3학년 1반은 ${a}명, 2반은 ${b}명이에요. 1반과 2반 학생들에게 한 명당 ${J(it, '을', '를')} ${k}${u}씩 나누어 주려고 해요. 지금 한 상자에 ${s}${u}씩 들어 있는 ${J(it, '을', '를')} ${c}상자 가지고 있다면, 더 필요한 ${J(it, '은', '는')} 몇 ${u}일까요?`, `${ans}${u}`, shuffle([ans - 2, ans + 2, ans - 4, ans + 4, ans + 6, ans - 6]).filter(v => v > 0).map(realTotal(u)), `전체 학생은 ${a} + ${b} = ${tot}(명), 필요한 ${J(it, '은', '는')} ${tot} × ${k} = ${need}(${u}), 가지고 있는 ${J(it, '은', '는')} ${s} × ${c} = ${have}(${u})예요. 더 필요한 ${J(it, '은', '는')} ${need} − ${have} = ${ans}(${u})예요.`); },
    16: () => { const [s, d] = pick(P16), b = R(5, Math.floor((s - 1) / 2)), a = s - b, [M, L] = pick(MONTHS), ed = R(1, d - 1), sd = L - (d - ed) + 1, read = s * d, rem = R(1, 7) * 2, N = read + rem, nm = pick(NAMES), bk = pick(['동화책', '위인전', '과학책']);
      return mk(`${J(nm, '은', '는')} ${J(bk, '을', '를')} 매일 오전에는 ${a}쪽, 오후에는 ${b}쪽씩 읽어요. ${N}쪽짜리 ${J(bk, '을', '를')} ${M}월 ${sd}일부터 ${M + 1}월 ${ed}일까지 읽었다면 남은 쪽수는 몇 쪽일까요?`, `${rem}쪽`, shuffle([rem - 2, rem + 2, rem - 4, rem + 4, rem + s, rem + 6]).filter(v => v > 0).map(realTotal('쪽')), `하루에 ${a} + ${b} = ${s}(쪽)씩 읽고, ${M}월은 ${L}일까지 있으므로 ${d}일 동안 읽었어요. 읽은 쪽수는 ${s} × ${d} = ${read}(쪽)이므로 남은 쪽수는 ${N} − ${read} = ${rem}(쪽)이에요.`); },
    17: extreme(['both'], true, '다음 중 곱이 가장 작은 것은 어느 것일까요?'),
    18: () => { const [n, m] = pick(BOTH1), o = n % 10, om = o * m, c = carry(n, m), p = n * m;
      return mk(`${J(eq(n, m), '을', '를')} 세로로 계산할 때, 일의 자리 계산 ${o} × ${m} = ${om}에서 올림한 수 ${J(c, '을', '를')} 십의 자리 위에 작게 썼어요.\n이 수 ${J(c, '이', '가')} 실제로 나타내는 값은 얼마일까요?`, c * 10, [c, ...shuffle([10 + c, 20 + c, 30 + c, om])], `작게 쓴 ${J(c, '은', '는')} 일의 자리에서 십의 자리로 올림한 수이므로 ${J(c * 10, '을', '를')} 나타내요.`); },
    19: () => { const g = sample(SAME, 3).map(v => sample(v, 2)), L = g.map(v => v[0]), ri = shuffle([0, 1, 2]), Rr = ri.map(i => g[i][1]), ln = '가나다', rn = 'ㄱㄴㄷ';
      const f = perm => perm.map((r, i) => `${ln[i]}-${rn[r]}`).join(', '), okPerm = [0, 1, 2].map(i => ri.indexOf(i)), ok = f(okPerm);
      return mk(`${[0, 1, 2].map(i => `${ln[i]}: ${ex(...L[i])}     ${rn[i]}: ${ex(...Rr[i])}`).join('\n')}\n계산 결과가 같은 것끼리 바르게 이은 것은 어느 것일까요?`, ok, shuffle([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(f).filter(s => s !== ok)), `${[0, 1, 2].map(i => `${eq(...L[i])}, ${eq(...g[i][1])}`).join(' / ')}이므로 ${ok}끼리 이어요.`); },
    20: () => { const n = R(2, 7) * 10 + pick([1, 2, 3, 7, 8, 9]), m = R(3, 9), r = Math.round(n / 10) * 10;
      return mk(`${J(ex(n, m), '을', '를')} 어림셈하기 위한 식으로 가장 알맞은 것은 어느 것일까요?`, ex(r, m), [r - 10, r + 10, r + 20, r - 20].filter(v => v >= 10 && v <= 90).map(v => ex(v, m)), `${J(n, '을', '를')} 몇십으로 어림하면 약 ${r}이므로 ${J(ex(n, m), '을', '를')} 어림셈하기 위한 식으로 가장 알맞은 것은 ${Y(ex(r, m))}.`); },
    21: estimate(false), 22: estimate(true),
    23: () => { const [a, m, b, x] = pick(EQ23), P = a * m;
      return mk(`${a} × ${m} = ${b} × □\n□ 안에 알맞은 수는 어느 것일까요?`, x, [...shuffle([x - 1, x + 1, x - 2, x + 2]), m, x + 3, x - 3].filter(v => v >= 1 && v <= 9), `${a} × ${m} = ${Y(P)}. ${b} × □ = ${P}이므로 □ 안에 알맞은 수는 ${Y(x)}.`); },
    24: square(false), 25: square(true),
    26: tape(['리본 끈', '색 테이프', '종이띠']), 27: tape(['막대', '나무토막', '블록']),
    28: () => { const [a, b, m] = pick(CMP28), lo = a * m, hi = b * m, cnt = hi - 100;
      return mk(`${ex(a, m)}보다 크고 ${ex(b, m)}보다 작은 세 자리 수는 모두 몇 개일까요?`, `${cnt}개`, [hi - lo - 1, cnt + 1, cnt - 1, hi - lo, cnt + 2, cnt - 2].filter(v => v > 0).map(realTotal('개')), `${eq(a, m)}이고 ${Y(eq(b, m))}. ${lo}보다 크고 ${hi}보다 작은 세 자리 수는 100부터 ${hi - 1}까지 모두 ${cnt}개예요.`); },
    29: () => { const [a, m, b, x] = pick(CMP29), P = a * m;
      return mk(`${a} × ${m} > ${b} × □\n1부터 9까지의 수 중에서 □ 안에 들어갈 수 없는 가장 작은 수는 어느 것일까요?`, x, [x - 1, x + 1, x - 2, x + 2, x - 3, x + 3].filter(v => v >= 1 && v <= 9), `${eq(a, m)}이에요. ${J(eq(b, x - 1), '은', '는')} ${P}보다 작지만 ${J(eq(b, x), '은', '는')} ${P}보다 커요. 그래서 □ 안에 들어갈 수 없는 가장 작은 수는 ${Y(x)}.`.replace(`${eq(a, m)}이에요`, Y(eq(a, m)))); },
    30: () => { const [n, k] = pick(ONES1.filter(([n, m]) => n >= 12 && n <= 48 && m <= 4)), p = n * k, place = pick(['분수대', '호수', '연못', '꽃밭']), [th, u, verb] = pick([['화분', '개', '놓았어요'], ['나무', '그루', '심었어요'], ['가로등', '개', '세웠어요'], ['깃발', '개', '꽂았어요']]);
      return mk(`원 모양의 ${place} 둘레에 ${k} m 간격으로 ${J(th, '을', '를')} ${verb}. ${J(th, '이', '가')} 모두 ${n}${u}라면 ${place}의 둘레는 몇 m일까요? (단, ${th}의 두께는 생각하지 않아요.)`.replace(`${n}${u}라면`, `${n}${J(u, '이라면', '라면')}`), `${p} m`, shuffle([(n - 1) * k, (n + 1) * k, (n - 2) * k, (n + 2) * k]).map(v => `${v} m`), `${J(place, '이', '가')} 원 모양이므로 간격의 수는 ${th}의 수와 같은 ${n}군데예요. (${place}의 둘레) = ${n} × ${k} = ${p}(m)`); }
  };
  const A = '(몇십)×(몇) 계산하기', B = '올림이 없는 (몇십몇)×(몇) 계산하기', B2 = '올림이 없는 (몇십몇)×(몇) 계산하여 실생활 문제 해결하기', D = '십의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기', E = '일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기', E2 = '일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하여 실생활 문제 해결하기', F = '십, 일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기', G = '곱셈의 어림셈하기', H = '도형이 주어졌을 때 곱셈하기', I = '이어 붙인 색 테이프가 주어졌을 때 곱셈하기', K = '크기 비교에 있는 □ 안에 들어갈 수 있는 수 구하기';
  const META = { 1: [A, 85], 2: [A, 85], 3: [A, 91], 4: [B, 79], 5: [B, 90], 6: [B, 88], 7: [B2, 87], 8: [B2, 72], 9: [D, 75], 10: [D, 89],
    11: [D, 87], 12: [E, 82], 13: [E, 86], 14: [E, 83], 15: [E2, 70], 16: [E2, 64], 17: [F, 72], 18: [F, 91], 19: [F, 83], 20: [G, 84],
    21: [G, 88], 22: [G, 82], 23: ['모르는 수가 있는 곱셈식', 80], 24: [H, 89], 25: [H, 88], 26: [I, 84], 27: [I, 84], 28: [K, 68], 29: [K, 65], 30: ['똑같은 간격으로 놓인 물건을 보고 실생활 문제 해결하기', 81] };
  return C.unit({ unit: '곱셈', key: '3-1-3', max: 1000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_1_4;
