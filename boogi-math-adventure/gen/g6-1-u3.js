// 스쿨 go 문제 생성기 — 초6 1학기 3단원 「소수의 나눗셈」 (22개정)
// 출처: 스쿨플랫 학습지 「초6 [6-1] 03. 소수의 나눗셈」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 나눗셈은 모두 (몫 × 나누는 수)를 자연수로 먼저 만든 다음 소수점 자리만 정해 글자로 바꿔요. 실수 계산(0.1 × 3)은 쓰지 않아요.
const GEN_6_1_3 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, mk } = C;
  // fx(605, 2) → 6.05 (끝자리 0을 남겨요), st(1070, 2) → 10.7 (끝자리 0을 지워요)
  const fx = (n, p) => { if (!p) return String(n); const s = String(n).padStart(p + 1, '0'); return `${s.slice(0, -p)}.${s.slice(-p)}`; };
  const st = (n, p) => { while (p > 0 && n % 10 === 0) { n /= 10; p--; } return fx(n, p); };
  const nz = (lo, hi) => { let v; do { v = R(lo, hi); } while (v % 10 === 0); return v; };   // 끝자리가 0이 아닌 수
  const ro = w => `${w}${'036'.includes(String(w).slice(-1)) ? '으로' : '로'}`;   // 7로 / 3으로 / 0.38로
  const find = (gen, ok, fb) => { for (let i = 0; i < 500; i++) { const v = gen(); if (ok(v)) return v; } return fb; };   // 조건에 맞을 때까지 다시 뽑아요 (끝이 있어요)
  const iga = n => J(n, '이가', '가'), ineun = n => J(n, '이는', '는');
  const RIBBON = ['색 테이프', '리본', '끈', '철사', '털실'];
  // 각 자리에서 나누어떨어지는 나눗셈: 몫 h.tu (t, u에 나누는 수를 곱해도 9 이하)
  const clean = () => { const d = R(2, 4), lim = Math.floor(9 / d), q = R(1, 9) * 100 + R(1, lim) * 10 + R(1, lim); return { d, q }; };
  // (자연수)÷(자연수), 몫이 소수: k는 몫의 1000배
  const natDiv = big => find(() => { const b = pick([2, 4, 5, 8, 12, 16, 20, 25, 50]), a = R(big ? b + 1 : 1, 99); return { a, b, k: a * 1000 / b }; }, v => v.a % v.b !== 0 && Number.isInteger(v.k), { a: 27, b: 12, k: 2250 });
  // 어림셈으로 알맞은 식 찾기 (19, 20번): 몫 w.xx, 나누어지는 수를 반올림하면 w × d
  const estQ = word => () => { const d = R(2, 9), w = R(2, 9), q = w * 100 + R(1, Math.floor(49 / d)), A = st(q * d, 2), eq = p => `${A} ÷ ${d} = ${st(q, p)}`;
    return mk(`${A} ÷ ${J(d, '을', '를')} ${w * d} ÷ ${ro(d)} 어림할 수 있어요.\n다음 중 ${word} 식은 어느 것일까요?`, eq(2), shuffle([eq(0), eq(1), eq(3), eq(4)]),
      `${w * d} ÷ ${d}의 몫이 ${w}이므로 ${A} ÷ ${d}의 몫도 ${J(w, '과', '와')} 비슷해요. 그래서 ${A} ÷ ${d} = ${Y(st(q, 2))}.`); };
  // □ ÷ d = (몫의 [1/10]배, [1/100]배) (24, 25번)
  const blankQ = s => () => { const { q, d, N } = find(() => { const q = nz(11, 99), d = R(2, 9); return { q, d, N: q * d }; }, v => v.N >= 100 && v.N % 10 !== 0, { q: 38, d: 7, N: 266 }), f = s === 2 ? '[1/100]' : '[1/10]';
    return mk(`${N} ÷ ${d} = ${q}임을 이용하여 □ 안에 알맞은 수를 구하면 얼마일까요?\n□ ÷ ${d} = ${st(q, s)}`, st(N, s), shuffle([0, 1, 2, 3, 4].filter(v => v !== s).map(v => st(N, v))),
      `나누는 수가 ${ro(d)} 같고 몫이 ${q}에서 ${ro(st(q, s))} ${f}배가 되었으므로 나누어지는 수도 ${f}배가 되어야 해요. ${N}의 ${f}배는 ${Y(st(N, s))}.`); };

  const T = {
    1: () => { const { q, d, N } = find(() => { const q = nz(12, 98), d = R(2, 9); return { q, d, N: q * d }; }, v => v.N >= 100 && v.N % 10 !== 0, { q: 32, d: 6, N: 192 }), pr = (x, p) => `${x}, ${st(x, p)}`;
      return mk(`자연수의 나눗셈을 이용하여 □ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?\n${N} ÷ ${d} = □  →  ${fx(N, 2)} ÷ ${d} = □`, pr(q, 2), shuffle([pr(q, 1), pr(q, 3), pr(q + 1, 2), pr(q - 1, 2), pr(q + 10, 2)]),
        `${N} ÷ ${d} = ${Y(q)}. ${J(fx(N, 2), '은', '는')} ${N}의 [1/100]배이므로 ${fx(N, 2)} ÷ ${d}의 몫은 ${q}의 [1/100]배인 ${Y(st(q, 2))}.`); },
    2: () => { const { q, d, N } = find(() => { const q = nz(101, 499), d = R(2, 9); return { q, d, N: q * d }; }, v => v.N <= 999 && v.N % 10 !== 0, { q: 376, d: 2, N: 752 }), f = (a, b, c) => `${st(q, a)}, ${st(q, b)}, ${st(q, c)}`;
      return mk(`다음을 계산한 값을 차례로 쓴 것은 어느 것일까요?\n${N} ÷ ${d}\n${fx(N, 1)} ÷ ${d}\n${fx(N, 2)} ÷ ${d}`, f(0, 1, 2), shuffle([f(0, 2, 1), f(0, 1, 3), f(1, 2, 3), f(0, 2, 3)]),
        `나누는 수가 같을 때 나누어지는 수가 [1/10]배, [1/100]배가 되면 몫도 [1/10]배, [1/100]배가 돼요. ${N} ÷ ${d} = ${q}이므로 차례로 ${f(0, 1, 2)}${C.hasBat(st(q, 2)) ? '이에요' : '예요'}.`); },
    3: () => { const d = R(2, 8), q = nz(101, Math.floor(999 / d)), N = q * d, it = pick(RIBBON), A = fx(N, 1), u = v => `${v} cm`;
      return mk(`${it} ${A} cm를 ${d}도막으로 똑같이 나누면 한 도막은 몇 cm일까요?`, u(st(q, 1)), shuffle([u(st(q, 2)), u(st(q + 2, 1)), u(st(q - 2, 1)), u(st(q + 10, 1)), u(q)]),
        `${N} ÷ ${d} = ${q}이고, ${J(A, '은', '는')} ${N}의 [1/10]배이므로 한 도막은 ${q}의 [1/10]배인 ${st(q, 1)} cm예요.`); },
    4: () => { const { d, q } = clean(), ex = (x, y) => `${st(x * y, 2)} ÷ ${y}`, sw = Math.floor(q / 100) * 100 + (q % 10) * 10 + Math.floor(q / 10) % 10;
      const qs = shuffle([q + 1, q - 1, q + 10, q - 10, q + 100, q - 100, sw]).filter(v => v !== q && v > 100 && v < 1000);
      return mk(`다음 중 나눗셈의 몫이 ${st(q, 2)}인 것은 어느 것일까요?`, ex(q, d), qs.map(v => ex(v, R(2, 4))), `${ex(q, d)} = ${Y(st(q, 2))}.`); },
    5: () => { const { d, q } = clean(), A = st(q * d, 2), cards = shuffle([String(d), A]);
      return mk(`수 카드 두 장에 ${cards[0]}, ${J(cards[1], '이', '가')} 적혀 있어요.\n소수를 자연수로 나눈 몫은 얼마일까요?`, st(q, 2), [st(q, 1), st(q % 100, 2), ...shuffle([st(q + 10, 2), st(q + 1, 2), st(q + 9, 2)])],
        `소수를 자연수로 나눈 몫을 구해야 하므로 ${A} ÷ ${J(d, '을', '를')} 계산해요. ${A} ÷ ${d} = ${Y(st(q, 2))}.`); },
    6: () => { const { q, d, N } = find(() => { const d = R(11, 35), q = R(11, 49); return { q, d, N: q * d }; }, v => v.N <= 999 && v.N % 10 !== 0, { q: 35, d: 25, N: 875 }), A = fx(N, 1);
      return mk(`${A} ÷ ${d}의 계산 과정으로 올바른 것은 어느 것일까요?`, `[${N}/10] × [1/${d}]`, shuffle([`[${N}/10] × ${d}`, `[${N}/100] × ${d}`, `[${N}/100] × [1/${d}]`, `[${N}0/10] × [1/${d}]`]),
        `${A} ÷ ${d} = [${N}/10] × [1/${d}] = [${q}/10] = ${Y(st(q, 1))}.`); },
    7: () => { const q = nz(201, 989), [d1, d2] = sample([2, 3, 4, 5, 6, 7, 8, 9], 2), ex = (x, y) => `${st(x * y, 2)} ÷ ${y}`;
      const qs = shuffle([q + 1, q - 1, q + 10, q - 10, q + 9, q - 9]);
      return mk(`${ex(q, d1)}${C.hasBat(d1) ? '과' : '와'} 몫이 같은 나눗셈은 어느 것일까요?`, ex(q, d2), qs.map(v => ex(v, R(2, 9))),
        `${ex(q, d1)} = ${st(q, 2)}이고, ${ex(q, d2)} = ${Y(st(q, 2))}. 두 나눗셈의 몫이 같아요.`); },
    8: () => { const n = R(3, 8), q = find(() => nz(101, Math.floor(999 / n)), v => (v * n) % 10 !== 0, 182), N = q * n, it = pick(RIBBON), A = fx(N, 2), u = v => `${v} m`;
      return mk(`길이가 ${A} m인 ${J(it, '을', '를')} 똑같이 ${n}개로 잘랐어요.\n자른 ${it} 한 개의 길이는 몇 m일까요?`, u(st(q, 2)), [u(st(q, 1)), ...shuffle([q + 10, q - 10, q + 4, q - 4, q + 1].map(v => u(st(v, 2))))],
        `${A} ÷ ${n} = ${st(q, 2)}이므로 자른 ${it} 한 개의 길이는 ${st(q, 2)} m예요.`); },
    9: () => { const { d, N } = find(() => { const q = nz(11, 99), d = R(2, 9); return { q, d, N: q * d }; }, v => v.N >= 100 && v.N % 10 !== 0, { q: 59, d: 8, N: 472 }), A = fx(N, 2);
      return mk(`${A} ÷ ${d}의 계산 과정으로 옳은 것은 어느 것일까요?`, `[${N}/100] × [1/${d}]`, shuffle([`[${N}/10] × [1/${d}]`, `[${N}/10] ÷ ${d}`, `[${N}/100] ÷ [1/${d}]`, `[100/${N}] ÷ ${d}`, `[${N}/100] × ${d}`]),
        `${A} ÷ ${d} = [${N}/100] ÷ ${d} = [${N}/100] × [1/${d}]${C.hasBat(d) ? '이에요' : '예요'}.`); },
    10: () => { const { q, d, N } = find(() => { const d = pick([2, 4, 5, 6, 8]), q = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); return { q, d, N: q * d / 10 }; }, v => Number.isInteger(v.N) && v.N <= 99 && v.N % 10 !== 0 && Math.floor(v.q / 10) % 10 !== v.q % 10, { q: 135, d: 6, N: 81 });
      const [a, b, c] = String(q), A = fx(N, 1);
      return mk(`다음 나눗셈을 바르게 계산한 것은 어느 것일까요?\n${A} ÷ ${d}`, st(q, 2), shuffle([`${a}.0${b}${c}`, `${a}.${b}0${c}`, `${a}.${c}${b}`, `${a}${b}.${c}`, `${a}.${c}0${b}`]),
        `나누는 수가 같을 때 나누어지는 수가 [1/100]배가 되면 몫도 [1/100]배가 돼요. ${N}0 ÷ ${d} = ${q}이므로 ${A} ÷ ${d} = ${Y(st(q, 2))}.`); },
    11: () => { const P = [['2주일', 14], ['4일', 4], ['5일', 5], ['6일', 6], ['8일', 8], ['12일', 12], ['15일', 15]];
      const { q, p, N } = find(() => { const p = pick(P), q = nz(101, 249); return { q, p, N: q * p[1] / 10 }; }, v => Number.isInteger(v.N) && v.N % 10 !== 0 && v.N <= 999, { q: 185, p: P[0], N: 259 });
      const name = pick(NAMES), dr = pick(['생수', '물', '우유', '보리차']), A = fx(N, 1), d = p[1], [a, b, c] = String(q), u = v => `${v} L`;
      return mk(`${iga(name)} ${p[0]} 동안 마신 ${J(dr, '은', '는')} ${A} L예요.\n매일 같은 양을 마셨다면 하루에 마신 ${J(dr, '은', '는')} 몇 L일까요?`, u(st(q, 2)), [u(st(q, 1)), ...shuffle([u(`${a}.0${b}${c}`), u(st(q + 10, 2)), u(st(q - 9, 2)), u(st(q + 11, 2))])],
        `${d === 14 ? '2주일은 14일이에요. ' : ''}(하루에 마신 양) = (${p[0]} 동안 마신 양) ÷ (날수) = ${A} ÷ ${d} = ${st(q, 2)}이므로 ${st(q, 2)} L예요.`); },
    12: () => { const hs = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4), L = hs.map(h => { const u = R(1, 9), d = R(2, 9); return { h, u, d, N: (h * 100 + u) * d }; }), o = L[0];
      const good = `${st(o.N, 2)} ÷ ${o.d} = ${o.h}.0${o.u}`, bad = v => `${st(v.N, 2)} ÷ ${v.d} = ${pick([`${v.h}.${v.u}`, `${v.h}.${v.u}`, `${v.h}0.${v.u}`])}`;
      return mk('다음 중 바르게 계산한 것은 어느 것일까요?', good, L.slice(1).map(bad),
        `${Y(good)}. 소수 첫째 자리에서 나눌 수 없으면 몫의 소수 첫째 자리에 0을 쓰고 다음 자리 수를 내려 계산해요.`); },
    13: () => { const t = R(1, 3), d = 12 * t, h = R(5, 9), u0 = R(1, 9), q = h * 100 + u0, N = q * d, A = st(N, 2), u = v => `${v} g`;
      return mk(`무게가 같은 연필 ${t}타의 무게는 ${A} g이에요.\n연필 한 자루의 무게는 몇 g일까요? (연필 1타는 12자루예요.)`, u(st(q, 2)), [u(`${h}.${u0}`), u(`${h}0.${u0}`), ...(t > 1 ? [u(st(q * t, 2))] : []), u(st(q + 10, 2)), u(st(q + 1, 2))],
        `${t > 1 ? `연필 1타는 12자루이므로 ${t}타는 12 × ${t} = ${d}(자루)예요. ` : '연필 1타는 12자루예요. '}(연필 한 자루의 무게) = ${A} ÷ ${d} = ${st(q, 2)}이므로 ${st(q, 2)} g이에요.`); },
    14: () => { const S = pick([['차자표전판기', ['전기차', '자판기', '기차표', '전자기']], ['수영장경기구', ['수영장', '경기장']], ['도서관리사과', ['도서관', '관리사']], ['운동화장실내', ['운동화', '화장실', '실내화', '운동장']], ['고양이야기구', ['고양이', '이야기']]]);
      const word = pick(S[1]), rest = [...S[0]].filter(ch => !word.includes(ch)), D = [], ks = new Set();
      for (let i = 0; i < 200 && D.length < 3; i++) { const v = natDiv(false); if (!ks.has(v.k)) { ks.add(v.k); D.push(v); } }
      const dec = [], cand = [D[0].k * 10, ...(D[1].k % 10 === 0 ? [D[1].k / 10] : [])];
      for (let i = 0; i < 200 && dec.length < 3; i++) { const k = cand.length ? cand.shift() : natDiv(false).k; if (!ks.has(k) && k < 100000) { ks.add(k); dec.push(k); } }
      if (D.length < 3 || dec.length < 3) throw new Error('몫이 겹쳐요');
      const cells = shuffle([...D.map((v, i) => [v.k, word[i]]), ...dec.map((k, i) => [k, rest[i]])]).map(([k, ch]) => `${st(k, 3)} → ${ch}`);
      const mut = []; [0, 1, 2].forEach(i => rest.forEach(ch => mut.push(word.slice(0, i) + ch + word.slice(i + 1))));
      return mk(`나눗셈의 몫을 아래 표에서 찾아 순서대로 글자를 쓴 것은 어느 것일까요?\n${D.map(v => `${v.a} ÷ ${v.b}`).join(',   ')}\n${cells.slice(0, 3).join('    ')}\n${cells.slice(3).join('    ')}`, word, [...shuffle(S[1].filter(w => w !== word)).slice(0, 2), ...shuffle(mut)],
        `${D.map((v, i) => `${v.a} ÷ ${v.b} = ${st(v.k, 3)} → ${word[i]}`).join(', ')}. 순서대로 글자를 쓰면 ${Y(word)}.`); },
    15: () => { const FR = [[3, 4], [1, 4], [3, 8], [5, 8], [2, 5], [3, 5], [4, 5], [7, 8], [1, 8], [1, 5]], [f, g] = sample(FR, 2), ms = n => sample(Array.from({ length: Math.floor(99 / n) - 1 }, (_, i) => i + 2), 4);
      const [k0, ...ks] = ms(f[1]), kg = pick(ms(g[1])), ex = (r, k) => `${r[0] * k} ÷ ${r[1] * k}`, v = r => st(r[0] * 1000 / r[1], 3);
      return mk(`다음 중 몫이 ${ex(f, k0)}의 몫과 다른 것은 어느 것일까요?`, ex(g, kg), ks.map(k => ex(f, k)),
        `${ex(f, k0)} = ${f[0]} ÷ ${f[1]} = ${v(f)}이고, ${ex(g, kg)} = ${Y(v(g))}. 나머지 나눗셈의 몫은 모두 ${Y(v(f))}.`); },
    16: () => { const n = pick([2, 4, 5]), L = find(() => R(3, 30), v => v % n !== 0, 9), K = L * 100 / n, it = pick(RIBBON), u = v => `${st(v, 2)} m`;
      return mk(`${n}천 원으로 ${it} ${L} m를 살 수 있어요.\n천 원으로 ${J(it, '을', '를')} 몇 m 살 수 있을까요?`, u(K), [Math.floor(K / 100) * 100, ...shuffle([K + 5, K - 5, K + 25, K + 10, K - 10])].filter(v => v > 0).map(u),
        `${n}천 원은 천 원의 ${n}배이므로 천 원으로 살 수 있는 ${it}의 길이는 ${L} ÷ ${n} = ${st(K, 2)}, 즉 ${st(K, 2)} m예요.`); },
    17: () => { const L = sample(Array.from({ length: 41 }, (_, i) => i + 9), 5).map(w => ({ w, t: R(1, 9), u: R(1, 9), d: R(2, 9) }));
      const line = (v, ok) => { const up = v.t >= 5; return `${v.w}.${v.t}${v.u} ÷ ${v.d} → ${v.w + (up === ok ? 1 : 0)} ÷ ${v.d}`; }, o = L[0];
      return mk(`〈보기〉와 같이 소수를 소수 첫째 자리에서 반올림하여 어림한 식으로 바르게 나타낸 것은 어느 것일까요?\n〈보기〉 ${line(L[4], true)}`, line(o, true), L.slice(1, 4).map(v => line(v, false)),
        `${o.w}.${o.t}${o.u}의 소수 첫째 자리 숫자가 ${o.t}이므로 ${o.t >= 5 ? '올려서' : '버려서'} ${J(o.w + (o.t >= 5 ? 1 : 0), '이', '가')} 돼요. → ${line(o, true)}`); },
    18: () => { const p = pick([1, 2]), d = R(2, 9), q = find(() => R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9), v => (v * d) % 10 !== 0, 147), N = q * d, A = fx(N, p), rA = Math.round(N / (p === 1 ? 10 : 100)), ap = Math.round(rA / d);
      return mk(`어림셈하여 몫의 소수점의 위치를 찾으려고 해요.\n${A} ÷ ${d}\n몫에 소수점을 바르게 찍은 것은 어느 것일까요?`, st(q, p), [0, 1, 2, 3].filter(v => v !== p).map(v => st(q, v)),
        `${A} ÷ ${J(d, '을', '를')} ${rA} ÷ ${ro(d)} 어림하면 몫은 약 ${Y(ap)}. 그래서 ${A} ÷ ${d} = ${Y(st(q, p))}.`); },
    19: estQ('알맞은'),
    20: estQ('올바른'),
    21: () => { const N = nz(101, 999), d = R(2, 9), sh = shuffle([0, 1, 2]), LB = ['㉠', '㉡', '㉢'], big = Math.random() < 0.6;
      const ord = [0, 1, 2].sort((x, y) => big ? sh[x] - sh[y] : sh[y] - sh[x]), P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(a => a.map(i => LB[i]).join(', ')), ans = ord.map(i => LB[i]).join(', ');
      const vs = [0, 1, 2].map(s => fx(N, s));
      return mk(`몫이 ${big ? '큰' : '작은'} 것부터 차례로 기호를 쓴 것은 어느 것일까요?\n${[0, 1, 2].map(i => `${LB[i]} ${fx(N, sh[i])} ÷ ${d}`).join('    ')}`, ans, shuffle(P.filter(s => s !== ans)),
        `나누는 수가 ${ro(d)} 같으므로 나누어지는 수가 클수록 몫이 커요. ${vs.join(' > ')}이므로 몫이 ${big ? '큰' : '작은'} 것부터 차례로 쓰면 ${ans}이에요.`); },
    22: () => { const k = R(1, 5), ds = sample(Array.from({ length: 25 }, (_, i) => i + 5), 6), small = shuffle([0, 1, 2, 3, 4, 5]).slice(0, k);
      const E = ds.map((d, i) => { const dl = pick([nz(11, 99), nz(11, 99), R(1, 14) * 10]), lt = small.includes(i); return { s: `${st(d * 100 + (lt ? -dl : dl), 2)} ÷ ${d}`, lt }; });
      const lts = E.filter(v => v.lt).map(v => v.s);
      return mk(`몫이 1보다 작은 나눗셈은 모두 몇 개일까요?\n${E.slice(0, 3).map(v => v.s).join(',   ')}\n${E.slice(3).map(v => v.s).join(',   ')}`, `${k}개`, shuffle([1, 2, 3, 4, 5].filter(v => v !== k)).map(v => `${v}개`),
        `나누어지는 수가 나누는 수보다 작으면 몫이 1보다 작아요. 몫이 1보다 작은 나눗셈은 ${lts.join(', ')}${C.hasBat(lts[lts.length - 1]) ? '이고' : '고'}, 모두 ${k}개예요.`); },
    23: () => { const cs = find(() => sample([2, 3, 4, 5, 6, 7, 8, 9], 5), v => { const s = v.slice().sort((x, y) => y - x); return ((s[0] * 100 + s[1] * 10 + s[2]) * 10) % s[4] === 0; }, [5, 7, 3, 8, 6]);
      const so = cs.slice().sort((x, y) => y - x), N = so[0] * 100 + so[1] * 10 + so[2], s = so[4], K = N * 100 / s, A = fx(N, 1), W = [st(K, 4), ...[so[2], so[3]].filter(c => (N * 100) % c === 0).map(c => st(N * 100 / c, 3)), ...[K + 200, K - 200, K + 400].map(v => st(v, 3))];
      return mk(`수 카드 ${cs.join(', ')} 중 3장을 골라 한 번씩만 사용하여 만들 수 있는 가장 큰 소수 한 자리 수를 가장 작은 수 카드의 수로 나누었어요.\n몫은 얼마일까요?`, st(K, 3), shuffle(W),
        `${so.join(' > ')}${C.hasBat(s) ? '이므로' : '므로'} 만들 수 있는 가장 큰 소수 한 자리 수는 ${A}이고, 가장 작은 수 카드의 수는 ${Y(s)}. → ${A} ÷ ${s} = ${st(K, 3)}`); },
    24: blankQ(2),
    25: blankQ(1),
    26: () => { const { N, x } = find(() => ({ N: nz(101, 499), x: R(2, 9) }), v => (v.N * 10) % v.x === 0, { N: 139, x: 5 }), K = N * 10 / x, A = fx(N, 1), S = fx(N + 10 * x, 1);
      return mk(`${J(A, '을', '를')} 어떤 수로 나누어야 할 것을 잘못하여 더했더니 ${J(S, '이', '가')} 되었어요.\n바르게 계산한 몫은 얼마일까요?`, st(K, 2), [st(K + 100, 2), ...shuffle([K - 16, K + 8, K + 12, K - 8].map(v => st(v, 2)))],
        `어떤 수를 □라 하면 ${A} + □ = ${S}이므로 □ = ${Y(x)}. 바르게 계산하면 ${A} ÷ ${x} = ${Y(st(K, 2))}.`); },
    27: () => { const { a, b, k } = natDiv(true), fl = Math.floor(k / 1000), small = Math.random() < 0.6, ans = small ? fl + 1 : fl, V = st(k, 3);
      return mk(`□ 안에 들어갈 수 있는 가장 ${small ? '작은' : '큰'} 자연수는 얼마일까요?\n${a} ÷ ${b} ${small ? '<' : '>'} □`, ans, shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 3].filter(v => v >= 1)),
        `${a} ÷ ${b} = ${Y(V)}. ${V} ${small ? '<' : '>'} □이므로 □ 안에 들어갈 수 있는 가장 ${small ? '작은' : '큰'} 자연수는 ${Y(ans)}.`); },
    28: () => { const r = R(1, 3), c = R(r + 1, 5), m = 2 * (r + c), s = nz(205, 995), P = st(s * m, 2), u = v => `${st(v, 2)} cm`;
      return mk(`크기가 같은 정사각형 ${r * c}개를 겹치지 않게 이어 붙여 직사각형을 만들었어요.\n${Array(r).fill('⬜'.repeat(c)).join('\n')}\n이 직사각형의 둘레가 ${P} cm일 때, 정사각형의 한 변의 길이는 몇 cm일까요?`, u(s), [...((s * m) % 4 === 0 ? [u(s * m / 4)] : []), ...shuffle([s + 10, s - 10, s + 20, s - 20].map(u))],
        `직사각형의 가로는 한 변의 ${c}배, 세로는 한 변의 ${r}배이므로 둘레는 한 변의 길이의 (${c} + ${r}) × 2 = ${m}(배)예요. 그래서 한 변의 길이는 ${P} ÷ ${m} = ${st(s, 2)}, 즉 ${st(s, 2)} cm예요.`); },
    29: () => { const { n, L } = find(() => ({ n: pick([4, 5, 8, 20, 25, 40, 50]), L: R(11, 300) }), v => v.L > v.n && v.L % v.n !== 0 && (v.L * 100) % v.n === 0, { n: 20, L: 87 }), K = L * 100 / n;
      const pl = pick(['연못', '호수', '원 모양의 꽃밭', '원 모양의 광장']), [th, cn, vb] = pick([['화분', '개', '놓았어요'], ['나무', '그루', '심었어요'], ['깃발', '개', '꽂았어요'], ['가로등', '개', '세웠어요']]), u = v => `${st(v, 2)} m`;
      return mk(`둘레가 ${L} m인 ${J(pl, '이', '가')} 있어요. ${pl}의 둘레에 ${n}${cn}의 ${J(th, '을', '를')} 같은 간격으로 ${vb}.\n${th} 사이의 간격은 몇 m일까요? (단, ${th}의 두께는 생각하지 않아요.)`, u(K), [Math.floor(K / 100) * 100, ...shuffle([K + 22, K - 21, K + 50, K + 100])].map(u),
        `둥근 둘레에 ${th} ${n}${cn}${C.hasBat(cn) ? '을' : '를'} 같은 간격으로 두면 ${th} 사이의 간격도 ${n}군데 생겨요. 그래서 간격은 ${L} ÷ ${n} = ${st(K, 2)}, 즉 ${st(K, 2)} m예요.`); },
    30: () => { const { n, mn } = find(() => ({ n: pick([2, 4, 6, 8]), mn: R(1, 11) * 5 }), v => (60 + v.mn) % v.n !== 0 && ((60 + v.mn) * 100) % v.n === 0, { n: 6, mn: 15 }), Tm = 60 + mn, K = Tm * 100 / n, name = pick(NAMES), u = v => `${st(v, 2)}분`;
      const act = pick([['운동장을', '도는'], ['호수 둘레를', '도는'], ['공원을', '도는']]), mis = (100 + mn) * 100 / n;
      return mk(`${ineun(name)} 일정한 빠르기로 ${act[0]} ${n}바퀴 ${act[1]} 데 1시간 ${mn}분이 걸렸어요.\n한 바퀴 ${act[1]} 데 걸린 시간은 몇 분일까요?`, u(K), [...(Number.isInteger(mis) ? [mis] : []), ...shuffle([K + 50, K - 50, K + 100, K - 100, K + 150])].map(u),
        `1시간 ${mn}분은 ${Tm}분이에요. (한 바퀴 ${act[1]} 데 걸린 시간) = ${Tm} ÷ ${n} = ${st(K, 2)}이므로 ${st(K, 2)}분이에요.`); }
  };
  const A1 = '자연수의 나눗셈을 이용하여 (소수)÷(자연수) 알아보기', A4 = '몫이 1보다 크고 각 자리에서 나누어떨어지는 (소수)÷(자연수) 알아보기', A6 = '몫이 1보다 크고 각 자리에서 나누어떨어지지 않는 (소수)÷(자연수) 알아보기';
  const META = { 1: [A1, 95], 2: [A1, 91], 3: ['자연수의 나눗셈을 이용하여 (소수)÷(자연수) 실생활 문제 해결하기', 92], 4: [A4, 94], 5: [A4, 93],
    6: [A6, 86], 7: [A6, 84], 8: ['몫이 1보다 크고 각 자리에서 나누어떨어지지 않는 (소수)÷(자연수) 실생활 문제 해결하기', 94], 9: ['몫이 1보다 작은 (소수)÷(자연수) 알아보기', 86], 10: ['소수점 아래 0을 내려 계산하는 (소수)÷(자연수) 알아보기', 90],
    11: ['소수점 아래 0을 내려 계산하는 (소수)÷(자연수) 실생활 문제 해결하기', 88], 12: ['몫의 소수 첫째 자리가 0인 (소수)÷(자연수) 알아보기', 86], 13: ['몫의 소수 첫째 자리가 0인 (소수)÷(자연수) 실생활 문제 해결하기', 78], 14: ['(자연수)÷(자연수) 몫을 소수로 나타내기', 86], 15: ['(자연수)÷(자연수) 몫을 소수로 나타내기', 80],
    16: ['(자연수)÷(자연수) 실생활 문제 해결하기', 88], 17: ['어림셈을 이용하여 몫의 소수점 찍기', 84], 18: ['어림셈을 이용하여 몫의 소수점 찍기', 91], 19: ['어림셈을 이용하여 알맞은 식 찾고, 계산하기', 85], 20: ['어림셈을 이용하여 알맞은 식 찾고, 계산하기', 86],
    21: ['나누어지는 수와 나누는 수의 관계 이용하기', 90], 22: ['나누어지는 수와 나누는 수의 관계 이용하기', 90], 23: ['나눗셈식 만들기', 81], 24: ['모르는 수가 있는 나눗셈식', 92], 25: ['모르는 수가 있는 나눗셈식', 92],
    26: ['어떤 수 구하여 계산하기', 86], 27: ['크기 비교에 있는 □ 안에 들어갈 수 있는 수 구하기', 85], 28: ['도형 문제 해결하기', 67], 29: ['똑같은 간격으로 놓인 물건 알아보기', 77], 30: ['거리, 속력, 시간 문제 해결하기', 82] };
  return C.unit({ unit: '소수의 나눗셈', key: '6-1-2', max: 1000, T, META, allowDecimal: true });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_6_1_3;
