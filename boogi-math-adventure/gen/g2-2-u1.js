// 스쿨 go 문제 생성기 — 초2 2학기 1단원 「네 자리 수」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 01. 네 자리 수」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수·사물·이름이 바뀌고, 모든 수는 0~10000 안에서만 나와요 (음수·분수·소수 없음).
const GEN_2_2_1 = (C => {
  const { R, pick, shuffle, sample, SINO, J, Y, NAMES, rep, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const dg = n => [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];   // 천·백·십·일의 자리 숫자
  const num4 = d => d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
  // 수 읽기: 1563 → 천오백육십삼, 6002 → 육천이, 3070 → 삼천칠십
  const sino4 = n => dg(n).map((v, i) => v ? ((v > 1 || i === 3) ? SINO[v] : '') + ['천', '백', '십', ''][i] : '').join('');
  const ro = n => `${n}${[0, 3, 6].includes(n % 10) ? '으로' : '로'}`;   // 1000으로 / 7913으로 / 4041로
  const PN = ['일', '십', '백', '천'], PV = [1, 10, 100, 1000], place = p => `${PN[p]}의 자리`;
  // 숫자 d가 p 자리에 딱 한 번 들어 있는 네 자리 수 (p: 0 일, 1 십, 2 백, 3 천)
  const withD = (d, p) => [3, 2, 1, 0].reduce((s, i) => s * 10 + (i === p ? d : pick(range(i === 3 ? 1 : 0, 9).filter(v => v !== d))), 0);
  const posOf = (n, d) => String(n).split('').reverse().indexOf(String(d));
  const sym = (a, b) => a > b ? '>' : '<';
  // 네 자리 수 두 개: 천의 자리부터 다른 경우 / 백 / 십 / 일의 자리에서 처음 달라지는 경우
  const cmpPair = (k1, kinds = [0, 1, 1, 2, 2, 3]) => { const i = pick(kinds), k = k1 || R(1, 9), a = [k, R(0, 9), R(0, 9), R(0, 9)], b = a.slice();
    const [x, y] = sample(range(i === 0 ? 1 : 0, 9), 2); a[i] = x; b[i] = y; for (let j = i + 1; j < 4; j++) b[j] = R(0, 9);
    return [num4(a), num4(b)]; };
  const why = (a, b) => { const da = dg(a), db = dg(b), i = da.findIndex((v, k) => v !== db[k]);
    const head = ['천의 자리 숫자를 비교하면', '천의 자리 숫자가 같으므로 백의 자리 숫자를 비교하면', '천의 자리, 백의 자리 숫자가 각각 같으므로 십의 자리 숫자를 비교하면', '천의 자리, 백의 자리, 십의 자리 숫자가 각각 같으므로 일의 자리 숫자를 비교하면'][i];
    return `${head} ${da[i]} ${sym(a, b)} ${db[i]}이므로 ${a} ${sym(a, b)} ${Y(b)}.`; };

  // 나타내는 수가 T(몇천)인 설명과 아닌 설명
  const sameAs = (v, k, up = true) => `${up ? v - k : v + k}보다 ${k}만큼 더 ${up ? '큰' : '작은'} 수`;
  const placeQ = p => () => { const d = R(1, 9), ans = withD(d, p), ws = shuffle([0, 1, 2, 3].filter(v => v !== p)).map(q => withD(d, q));
    return mk(`다음 중 ${place(p)} 숫자가 ${d}인 수는 어느 것일까요?`, ans, ws, `${ans}에서 ${J(d, '은', '는')} ${place(p)} 숫자예요. ${ws.map(w => `${w}에서는 ${place(posOf(w, d))} 숫자`).join(', ')}예요.`); };
  const valueQ = (ps, form) => () => { const d = R(1, 9), p = pick(ps), v = d * PV[p], ans = withD(d, p), ws = shuffle([0, 1, 2, 3].filter(x => x !== p)).map(q => withD(d, q));
    return mk(form ? `다음 수 중에서 ${J(d, '이', '가')} 나타내는 수가 ${v}인 것은 어느 것일까요?` : `다음 중 숫자 ${J(d, '이', '가')} ${J(v, '을', '를')} 나타내는 수는 어느 것일까요?`, ans, ws,
      `숫자 ${J(d, '이', '가')} 나타내는 수를 알아보면 ${Y([ans, ...ws].map(n => `${n} → ${d * PV[posOf(n, d)]}`).join(', '))}. ${ans}에서 ${J(d, '은', '는')} ${place(p)} 숫자이므로 ${J(v, '을', '를')} 나타내요.`); };
  // 자릿수가 다른 두 수 (세 자리 수와 네 자리 수)
  const digitCount = fourFirst => () => { const A = R(5, 9), B = R(1, 4), a1 = R(5, 9), b1 = R(0, 4), a = A * 100 + R(0, 9) * 10 + a1, b = B * 1000 + R(0, 99) * 10 + b1, nm = sample(NAMES, 4);
    const say = shuffle([`자릿수를 비교하면 ${b}의 자릿수가 더 많으니까 ${J(b, '이', '가')} 더 커.`, `가장 높은 자리 숫자를 비교하면 ${J(A, '이', '가')} ${B}보다 크니까 ${J(a, '이', '가')} 더 커.`, `자릿수를 비교하면 ${a}의 자릿수가 더 많으니까 ${J(a, '이', '가')} 더 커.`, `일의 자리 숫자를 비교하면 ${J(a1, '이', '가')} ${b1}보다 크니까 ${J(a, '이', '가')} 더 커.`]);
    const ok = nm[say.findIndex(s => s.startsWith(`자릿수를 비교하면 ${b}의`))];
    return mk(`${fourFirst ? `${b}     ${a}` : `${a}     ${b}`}\n${say.map((s, i) => `${nm[i]}: 「${s}」`).join('\n')}\n두 수의 크기를 바르게 비교한 친구는 누구일까요?`, ok, nm.filter(n => n !== ok), `${J(a, '은', '는')} 세 자리 수이고 ${J(b, '은', '는')} 네 자리 수예요. 자릿수가 다른 두 수는 자릿수가 많은 수가 더 크므로 ${J(b, '이', '가')} 더 커요.`); };

  const T = {
    1: () => { const n = R(11, 19), k = n - 10;
      return mk(`${rep('🟡', n)}\n(🟡 하나는 100원짜리 동전 1개예요.)\n100원짜리 동전이 ${n}개 있어요. 1000원이 되도록 묶었을 때 남은 돈은 얼마일까요?`, `${k * 100}원`, [...shuffle([k - 1, k + 1, k + 2, k - 2].filter(v => v >= 1 && v <= 9)), 10, n].map(v => `${v * 100}원`), `1000은 100이 10개인 수이므로 100원짜리 동전 10개를 묶어요. 묶고 남은 동전은 ${k}개이므로 남은 돈은 ${k * 100}원이에요.`); },
    2: () => { const good = sample(['900보다 100만큼 더 큰 수', '990보다 10만큼 더 큰 수', '999보다 1만큼 더 큰 수', '1이 1000개인 수', '100이 10개인 수', '10이 100개인 수', '800보다 200만큼 더 큰 수', '700보다 300만큼 더 큰 수'], 3);
      const [bad, v] = pick([['900보다 10만큼 더 큰 수', 910], ['990보다 100만큼 더 큰 수', 1090], ['999보다 10만큼 더 큰 수', 1009], ['990보다 1만큼 더 큰 수', 991], ['10이 10개인 수', 100], ['100이 100개인 수', 10000], ['800보다 100만큼 더 큰 수', 900]]);
      return mk('다음 중 나타내는 수가 나머지 셋과 다른 것은 어느 것일까요?', bad, good, `「${bad}」는 ${J(v, '이고', '고')}, 나머지는 모두 1000을 나타내요.`); },
    3: () => { const n = R(2, 9), t = n * 1000, f = (x, y) => `${x}, ${y}`;
      const good = sample([[1, t], [10, n * 100], [100, n * 10], [1000, n], [n * 10, 100], [n * 100, 10]], 3), bad = pick([[n * 100, 1], [n * 10, 10], [n, 100], [10, n * 10], [100, n], [1, n * 100]]);
      return mk(`「${t}은 □이 □개인 수입니다.」\n□ 안에 들어갈 수 있는 수를 차례로 쓴 것 중 잘못 짝 지은 것은 어느 것일까요?`, f(...bad), good.map(g => f(...g)), `${J(bad[0], '이', '가')} ${bad[1]}개인 수는 ${Y(n * 100)}. ${good.map(g => `${J(g[0], '이', '가')} ${g[1]}개인 수`).join(', ')}는 모두 ${Y(t)}.`); },
    4: () => { const n = R(2, 9), t = n * 1000;
      const good = sample([sameAs(t, 600), `1000이 ${n}개인 수`, sameAs(t, 1), sameAs(t, 100, false), sameAs(t, 1, false), `100이 ${n * 10}개인 수`, sameAs(t, 10), sameAs(t, 400)], 3);
      const [bad, v] = pick([[`1000이 ${n - 1}개이고, 100이 9개인 수`, t - 100], [`${t - 1}보다 10만큼 더 큰 수`, t + 9], [`${t + 100}보다 10만큼 더 작은 수`, t + 90], [`${t - 100}보다 10만큼 더 큰 수`, t - 90], [`${t + 1}보다 10만큼 더 작은 수`, t - 9], [`1000이 ${n - 1}개이고, 10이 10개인 수`, t - 900]]);
      return mk('나타내는 수가 나머지 셋과 다른 것은 어느 것일까요?', bad, good, `「${bad}」는 ${J(v, '이고', '고')}, 나머지는 모두 ${J(t, '을', '를')} 나타내요.`); },
    5: () => { const ns = sample(range(1, 9), 4), n = ns[0], m = pick(range(1, 9).filter(v => v !== n)), w = k => (k > 1 ? SINO[k] : '') + '천';
      return mk('다음 중에서 수로 잘못 쓴 것은 어느 것일까요?', `${w(n)} → ${m * 1000}`, ns.slice(1).map(k => `${w(k)} → ${k * 1000}`), `${w(n)}은 ${n * 1000}이라고 써요. ${m * 1000}은 ${w(m)}이라고 읽어요.`); },
    6: () => { const [a, x, y] = sample(range(1, 9), 3), d = Math.random() < 0.6 ? [a, 0, x, y] : [a, x, 0, y], n = num4(d), [h, t, o] = d.slice(1);
      return mk(`다음 중 1000이 ${d[0]}개, 100이 ${d[1]}개, 10이 ${d[2]}개, 1이 ${d[3]}개인 수는 어느 것일까요?`, n, shuffle([[h, o, t], [t, h, o], [t, o, h], [o, h, t], [o, t, h], [h || 1, t || 1, o]].map(p => num4([a, ...p]))), `1000이 ${d[0]}개 → ${d[0] * 1000}, 100이 ${d[1]}개 → ${d[1] * 100}, 10이 ${d[2]}개 → ${d[2] * 10}, 1이 ${d[3]}개 → ${d[3]}인 수는 ${Y(n)}.`); },
    7: () => { const [a, b, c, d] = sample(range(1, 9), 4), n = num4([a, b, c, d]);
      return mk(`1000이 ${a}개, 100이 ${b}개, 10이 ${c}개, 1이 ${d}개인 수는 어느 것일까요?`, n, shuffle([[a, b, d, c], [a, c, b, d], [b, a, c, d], [a, d, c, b], [a, c, d, b], [d, c, b, a]].map(num4)), `1000이 ${a}개 → ${a * 1000}, 100이 ${b}개 → ${b * 100}, 10이 ${c}개 → ${c * 10}, 1이 ${d}개 → ${d}인 수는 ${Y(n)}.`); },
    8: () => { const h = R(11, 39), x = R(12, 19), d = R(1, 9), n = h * 100 + x * 10 + d;
      return mk(`100이 ${h}개\n10이 □개\n1이 ${d}개\n→ ${n}\n□ 안에 알맞은 수는 어느 것일까요?`, x, [x % 10, 10, x - 1, x + 1, x + 10], `100이 ${h}개이면 ${h * 100}이고, 1이 ${d}개이면 ${Y(d)}. ${J(n, '이', '가')} 되려면 ${x * 10}이 더 있어야 하므로 □ 안에 알맞은 수는 ${Y(x)}.`); },
    9: () => { const ks = sample(range(1, 9), 4), zs = [[1], [2], [3], [1, 2], [1, 3], [2, 3]];
      const mkn = (k, z) => num4([k, 0, 0, 0].map((v, i) => i === 0 ? k : z.includes(i) ? 0 : R(1, 9)));
      const wrong = n => { const d = dg(n), nz = d.filter(v => v), z = zs.find(s => s.join() === d.map((v, i) => v ? '' : i).filter(v => v !== '').join());
        const moved = zs.filter(s => s.length === z.length && s !== z).map(s => { let j = 1; return num4([d[0], 0, 0, 0].map((v, i) => i === 0 ? v : s.includes(i) ? 0 : nz[j++])); });
        return pick([...moved, +nz.join('')]); };
      const ns = ks.map(k => mkn(k, pick(zs))), ok = ns[0], bads = ns.slice(1);
      return mk('수의 읽기와 쓰기가 바르게 연결된 것은 어느 것일까요?', `${sino4(ok)} - ${ok}`, bads.map(n => `${sino4(n)} - ${wrong(n)}`), `자릿값이 없는 자리에는 0을 써요. ${sino4(ok)} → ${ok}. 나머지는 ${bads.map(n => `${sino4(n)} → ${n}`).join(', ')}${ro(bads[2]).slice(String(bads[2]).length)} 써야 해요.`); },
    10: () => { const n = R(2, 9), t = n * 1000;
      const good = sample([`1000이 ${n}개인 수`, `100이 ${n * 10}개인 수`, `10이 ${n * 100}개인 수`, sameAs(t, 100), sameAs(t, 10), sameAs(t, 1), sameAs(t, 1000)], 3);
      const [bad, v] = pick([[`${t - 910}보다 10만큼 더 큰 수`, t - 900], [`${t - 100}보다 10만큼 더 큰 수`, t - 90], [`${t - 10}보다 100만큼 더 큰 수`, t + 90], [`100이 ${n}개인 수`, n * 100], [`10이 ${n * 10}개인 수`, n * 100], [`${t - 1}보다 10만큼 더 큰 수`, t + 9]]);
      return mk(`다음 중 ${t}이 아닌 수는 어느 것일까요?`, bad, good, `「${bad}」는 ${J(v, '이고', '고')}, 나머지는 모두 ${Y(t)}.`); },
    11: () => { const n = R(2, 9), nm = pick(NAMES), who = J(nm, '은', '는');
      const [q, e] = pick([[`${who} 한 번에 1000원인 인형뽑기를 ${n}번 했어요. ${J(nm, '이', '가')} 사용한 금액은 얼마일까요?`, `1000원을 ${n}번 사용했으므로 사용한 금액은 ${n * 1000}원이에요.`],
        [`${who} 한 개에 1000원인 지우개를 ${n}개 샀어요. ${J(nm, '이', '가')} 내야 하는 돈은 얼마일까요?`, `1000원씩 ${n}개이므로 내야 하는 돈은 ${n * 1000}원이에요.`],
        [`${who} 1000원짜리 지폐 ${n}장을 저금통에 넣었어요. ${J(nm, '이', '가')} 저금한 돈은 얼마일까요?`, `1000이 ${n}개인 수는 ${n * 1000}이므로 저금한 돈은 ${n * 1000}원이에요.`],
        [`${who} 한 번에 1000원인 회전목마를 ${n}번 탔어요. ${J(nm, '이', '가')} 사용한 금액은 얼마일까요?`, `1000원을 ${n}번 사용했으므로 사용한 금액은 ${n * 1000}원이에요.`]]);
      return mk(q, `${n * 1000}원`, [...shuffle([n - 1, n + 1, n + 2, n - 2].filter(v => v >= 1 && v <= 10)).map(v => v * 1000), n * 100, 1000 + n].map(v => `${v}원`), e); },
    12: placeQ(1), 13: placeQ(2),
    14: valueQ([3, 3, 3, 2], false), 15: valueQ([3, 3, 3, 1], true),
    16: () => { const kind = pick(['TO', 'TO', 'TO', 'TH', 'T', 'O']), zero = kind === 'O' ? Math.random() < 0.5 : Math.random() < 0.25, cards = shuffle(zero ? [0, ...sample(range(1, 9), 3)] : sample(range(1, 9), 4));
      const nz = shuffle(cards.filter(v => v)), cond = { TO: [[0, nz[0]], [3, nz[1]]], TH: [[0, nz[0]], [1, nz[1]]], T: [[0, nz[0]]], O: [[3, zero ? 0 : nz[0]]] }[kind];
      const perms = a => a.length < 2 ? [a] : a.flatMap((v, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [v, ...p]));
      const hit = perms(cards).filter(p => p[0] && cond.every(([i, v]) => p[i] === v)).map(num4).sort((x, y) => x - y), c = hit.length;
      const say = cond.map(([i, v], k) => `${PN[3 - i]}의 자리 숫자가 ${k < cond.length - 1 ? J(v, '이고', '고') : `${v}인`}`).join(' ');
      return mk(`수 카드: ${cards.join('   ')}\n수 카드를 한 번씩만 사용하여 만든 네 자리 수 중에서 ${say} 수는 모두 몇 개일까요?`, `${c}개`, [c + 1, c - 1, c + 2, c * 2, c - 2, c + 3].filter(v => v > 0).map(v => `${v}개`), `조건에 맞는 수를 만들면 ${hit.map((v, i) => i === c - 1 ? ro(v) : v).join(', ')} 모두 ${c}개예요.`); },
    17: () => { const up = Math.random() < 0.65, e = up ? 9 : 0, f = () => Math.random() < 0.45 ? e : R(0, 9), n = num4([up ? R(1, 8) : R(2, 9), f(), f(), f()]), s = up ? 1 : -1, w = up ? '큰' : '작은';
      const G = [1, 10, 100, 1000].map(k => n + s * k), bad = pick([200, 20, 2, 110, 11, 101]) * s + n;
      return mk(`수: ${n}\n1만큼 더 ${w} 수: □\n10만큼 더 ${w} 수: □\n100만큼 더 ${w} 수: □\n1000만큼 더 ${w} 수: □\n다음 중 빈칸에 들어갈 수가 아닌 것은 어느 것일까요?`, bad, sample(G, 3), `${n}보다 ${[1, 10, 100, 1000].map((k, i) => `${k}만큼 더 ${w} 수는 ${G[i]}`).join(', ')}${Y(G[3]).slice(String(G[3]).length)}. ${J(bad, '은', '는')} 빈칸에 들어갈 수가 아니에요.`); },
    18: () => { const step = pick([1, 1, 10, 100, 1000]), k = R(3, 6), s = R(1001, 9999 - step * (k + 2)), ans = s + step * k, seq = range(0, k).map(i => s + step * i);
      return mk(`${s}에서부터 ${step}씩 ${k}번 뛰어 센 수는 얼마일까요?\n${s} → ${Array(k - 1).fill('□').join(' → ')} → ?`, ans, [...shuffle([1, 10, 100, 1000].filter(v => v !== step).map(v => s + v * k)), ans + step, ans - step, ans + 2 * step].filter(v => v <= 9999), `${s}에서부터 ${step}씩 ${k}번 뛰어 세면 ${seq.join(' → ')}이므로 ${Y(ans)}.`); },
    19: () => { const step = pick([100, 100, 10]), big = step * 10, hs = shuffle([R(6, 9), R(0, 5), R(0, 9)]), tops = sample(step === 100 ? range(1, 8) : range(10, 98), 4);
      const start = (top, h) => top * big + h * step + (step === 100 ? R(1, 99) : R(0, 9)), line = (s, bad) => range(0, 4).map(i => { const v = s + step * i; return bad && Math.floor(v / big) > Math.floor(s / big) ? v - big : v; }).join(' - ');
      const sb = start(tops[0], R(6, 9));
      return mk(`다음 중 ${step}씩 뛰어 세기를 잘못한 것은 어느 것일까요?`, line(sb, true), hs.map((h, i) => line(start(tops[i + 1], h), false)), `${step}씩 바르게 뛰어 세면 ${Y(line(sb, false))}. ${step === 100 ? '백의 자리 숫자가 9에서 0이 될 때 천의 자리 숫자가 1 커져요.' : '십의 자리 숫자가 9에서 0이 될 때 백의 자리 숫자가 1 커져요.'}`); },
    20: () => { const step = pick([1, 1, 10, 100]), s = step === 1 ? R(10, 98) * 100 + R(95, 97) : step === 10 ? R(1, 8) * 1000 + 900 + R(5, 7) * 10 + R(0, 9) : R(1, 7) * 1000 + R(6, 7) * 100 + R(0, 99);
      const seq = range(0, 5).map(i => s + step * i), cross = seq.find(v => Math.floor(v / (step * 10)) > Math.floor(s / (step * 10))), special = step === 1 ? cross - 90 : cross - step * 10;
      const bad = pick([special, special, s + 6 * step, s + 7 * step]);
      return mk(`규칙에 따라 뛰어 센 거예요. 빈 곳에 들어갈 수로 알맞지 않은 것은 어느 것일까요?\n${s} → ${s + step} → □ → □ → □ → □`, bad, sample(seq.slice(2), 3), `${step}씩 뛰어 세는 규칙이에요. ${J(seq.join(' → '), '이므로', '므로')} ${J(bad, '은', '는')} 빈 곳에 들어갈 수 없어요.`); },
    21: () => { const [h, v] = pick([[10, 100], [10, 100], [1, 100], [10, 1000], [1, 10]]), d = [R(1, 9), R(0, 9), R(0, 9), R(0, 9)], lg = x => 3 - Math.log10(x);
      d[lg(h)] = R(1, 5); d[lg(v)] = R(1, 6); const s = num4(d), rr = R(2, 3), cc = R(2, 4), at = (r, c) => s + c * h + r * v, ans = at(rr, cc);
      const grid = range(0, 3).map(r => range(0, 4).map(c => r === rr && c === cc ? '㉠' : (r === 0 && c < 3) || (r === 1 && c < 2) ? at(r, c) : '□').join('  ')).join('\n');
      return mk(`수 배열표에서 ㉠에 알맞은 수는 어느 것일까요?\n${grid}`, ans, [...shuffle([at(rr - 1, cc), at(rr, cc - 1), at(rr - 1, cc - 1), s + cc * h + rr * v * 10, at(rr + 1, cc)]), at(rr - 2, cc)].filter(x => x <= 9999), `가로로 ${h}씩, 세로로 ${v}씩 커지는 규칙이에요. 따라서 ㉠에 알맞은 수는 ${Y(ans)}.`); },
    22: digitCount(false), 23: digitCount(true),
    24: () => { const [a, b] = cmpPair(0, [1, 2, 2, 3, 3]);
      return mk(`${a} ○ ${b}\n○ 안에 알맞은 기호는 어느 것일까요?`, sym(a, b), ['>', '<', '=', '+'], why(a, b)); },
    25: () => { const ps = sample(range(1, 9), 4).map(k => cmpPair(k)), [a, b] = ps[0], flip = (x, y) => `${x} ${x > y ? '<' : '>'} ${y}`;
      return mk('다음 중 두 수의 크기 비교를 바르게 한 것은 어느 것일까요?', `${a} ${sym(a, b)} ${b}`, ps.slice(1).map(p => flip(p[0], p[1])), `${why(a, b)} 나머지는 ${ps.slice(1).map((p, i) => `${p[0]} ${sym(p[0], p[1])} ${i === 2 ? ro(p[1]) : p[1]}`).join(', ')} 나타내야 해요.`); },
    26: () => { const a = R(1, 9), [h, g, g2] = sample(range(0, 9), 3), [t1, t2] = sample(range(0, 9), 2), big = Math.random() < 0.6;
      const ns = shuffle([[a, h, t1, R(0, 9)], [a, h, t2, R(0, 9)], [a, g, R(0, 9), R(0, 9)], [a, g2, R(0, 9), R(0, 9)]].map(num4)), so = ns.slice().sort((x, y) => y - x), ans = big ? so[0] : so[3];
      return mk(`${ns.join('     ')}\n위의 수 중에서 가장 ${big ? '큰' : '작은'} 수는 어느 것일까요?`, ans, ns.filter(v => v !== ans), `천의 자리 숫자가 모두 같으므로 백의 자리, 십의 자리 숫자를 차례로 비교해요. ${J(so.join(' > '), '이므로', '므로')} 가장 ${big ? '큰' : '작은'} 수는 ${Y(ans)}.`); },
    27: () => { const [x, y] = sample(['공책', '볼펜', '지우개', '색연필', '가위', '풀', '필통', '자', '스케치북', '수첩'], 2), where = pick(['서점', '문구점', '가게']), exp = Math.random() < 0.65;
      const [p, q] = cmpPair(0, [0, 1, 1, 1, 2]).map(v => Math.floor(v / 10) * 10), hi = p > q ? x : y, lo = p > q ? y : x, ans = exp ? hi : lo, oth = exp ? lo : hi, f = (it, s) => `${it}, ${p} ${s} ${q}`, s = sym(p, q), r = s === '>' ? '<' : '>';
      return mk(`어느 ${where}에서 ${J(x, '은', '는')} ${p}원, ${J(y, '은', '는')} ${q}원이에요.\n더 ${exp ? '비싼' : '싼'} 것과 두 값의 크기 비교를 바르게 짝 지은 것은 어느 것일까요?`, f(ans, s), [f(oth, s), f(ans, r), f(oth, r)], `${why(p, q)} 그래서 ${J(ans, '이', '가')} 더 ${exp ? '비싸요' : '싸요'}.`); },
    28: () => { const gt = Math.random() < 0.6, a = R(1, 9), [t1, t2] = sample(range(10, 99), 2), L = x => `${a}${x}${t1}`;
      if (gt) { const h = t1 > t2 ? R(1, 7) : R(0, 6), lo = t1 > t2 ? h : h + 1, rt = a * 1000 + h * 100 + t2, bad = pick([lo - 1, lo - 1, R(0, lo - 1)]);
        return mk(`${L('□')} > ${rt}\n□ 안에 들어갈 수 없는 수는 어느 것일까요?`, bad, [lo, ...sample(range(lo + 1, 9), 2)], `□ 안에 ${J(lo, '을', '를')} 넣으면 ${L(lo)} > ${J(rt, '이고', '고')}, ${J(lo - 1, '을', '를')} 넣으면 ${L(lo - 1)} < ${Y(rt)}. □ 안에는 ${J(lo, '과', '와')} 같거나 큰 숫자가 들어갈 수 있으므로 ${J(bad, '은', '는')} 들어갈 수 없어요.`); }
      const h = t1 < t2 ? R(2, 8) : R(3, 9), hi = t1 < t2 ? h : h - 1, rt = a * 1000 + h * 100 + t2, bad = pick([hi + 1, hi + 1, R(hi + 1, 9)]);
      return mk(`${L('□')} < ${rt}\n□ 안에 들어갈 수 없는 수는 어느 것일까요?`, bad, [hi, ...sample(range(0, hi - 1), 2)], `□ 안에 ${J(hi, '을', '를')} 넣으면 ${L(hi)} < ${J(rt, '이고', '고')}, ${J(hi + 1, '을', '를')} 넣으면 ${L(hi + 1)} > ${Y(rt)}. □ 안에는 ${J(hi, '과', '와')} 같거나 작은 숫자가 들어갈 수 있으므로 ${J(bad, '은', '는')} 들어갈 수 없어요.`); },
    29: () => { const zero = Math.random() < 0.5, big = Math.random() < 0.55, cards = shuffle(zero ? [0, ...sample(range(1, 9), 3)] : sample(range(1, 9), 4)), D = cards.slice().sort((x, y) => y - x), A = D.slice().reverse(), s = a => a.join('');
      const q = `수 카드: ${cards.join('   ')}\n수 카드를 한 번씩만 사용하여 만들 수 있는 네 자리 수 중에서 가장 ${big ? '큰' : '작은'} 수는 어느 것일까요?`, small = zero ? [A[1], 0, A[2], A[3]] : A;
      if (big) return mk(q, s(D), [s([D[0], D[1], D[3], D[2]]), s([D[0], D[2], D[1], D[3]]), s([D[1], D[0], D[2], D[3]]), s(small), s([D[0], D[3], D[2], D[1]])], `가장 큰 숫자부터 차례대로 천의 자리, 백의 자리, 십의 자리, 일의 자리에 놓아요. ${D.join(' > ')}이므로 가장 큰 수는 ${Y(s(D))}.`);
      if (zero) return mk(q, s(small), [s(A), s([A[1], 0, A[3], A[2]]), s([A[1], A[2], 0, A[3]]), s(D), s([A[2], 0, A[1], A[3]])], `0은 천의 자리에 올 수 없으므로 둘째로 작은 ${J(A[1], '을', '를')} 천의 자리에 놓고, 나머지를 작은 숫자부터 차례대로 놓아요. 가장 작은 수는 ${Y(s(small))}.`);
      return mk(q, s(A), [s([A[0], A[1], A[3], A[2]]), s([A[0], A[2], A[1], A[3]]), s([A[1], A[0], A[2], A[3]]), s(D), s([A[0], A[3], A[2], A[1]])], `가장 작은 숫자부터 차례대로 천의 자리, 백의 자리, 십의 자리, 일의 자리에 놓아요. ${A.join(' < ')}이므로 가장 작은 수는 ${Y(s(A))}.`); },
    30: () => { const a = R(1, 9), b = R(0, 9), tail = R(11, 88), base = a * 1000 + b * 100, n = base + tail, less = Math.random() < 0.65, ans = less ? tail : 99 - tail;
      const ws = [...shuffle(less ? [tail - 1, tail + 1, 99 - tail, 100 - tail] : [100 - tail, 98 - tail, tail, tail + 1]), ans + 2, ans - 2, ans + 10];
      return mk(`천의 자리 숫자가 ${J(a, '이고', '고')} 백의 자리 숫자가 ${b}인 네 자리 수 중에서 ${n}보다 ${less ? '작은' : '큰'} 수는 모두 몇 개일까요?`, `${ans}개`, ws.map(v => `${v}개`),
        less ? `${a}${b}□□ < ${n}이므로 □□에는 00부터 ${tail - 1}까지 들어갈 수 있어요. 따라서 ${base}부터 ${n - 1}까지의 수는 모두 ${ans}개예요.` : `${a}${b}□□ > ${n}이므로 □□에는 ${tail + 1}부터 99까지 들어갈 수 있어요. 따라서 ${n + 1}부터 ${base + 99}까지의 수는 모두 ${ans}개예요.`); }
  };
  const META = { 1: ['천 알아보기', 81], 2: ['천 알아보기', 86], 3: ['몇천 알아보기', 62], 4: ['몇천 알아보기', 80], 5: ['몇천 쓰고 읽기', 96], 6: ['네 자리 수 알아보기', 90], 7: ['네 자리 수 알아보기', 90], 8: ['네 자리 수 쓰고 읽기', 79], 9: ['네 자리 수 쓰고 읽기', 81], 10: ['네 자리 수를 여러 가지 방법으로 나타내기', 76],
    11: ['네 자리 수를 이용한 실생활 문제 해결하기', 81], 12: ['★의 자리 숫자 알아보기', 90], 13: ['★의 자리 숫자 알아보기', 91], 14: ['각 자리의 숫자가 나타내는 값 알아보기', 89], 15: ['각 자리의 숫자가 나타내는 값 알아보기', 89], 16: ['수 카드로 네 자리 수 만들기', 72], 17: ['★만큼 더 큰 수, ▲만큼 더 작은 수', 70], 18: ['뛰어 세기', 90], 19: ['뛰어 세기', 80], 20: ['규칙 찾고 뛰어 세기', 80],
    21: ['수 배열표에서 뛰어 세기', 77], 22: ['자릿수가 다른 두 수의 크기 비교하기', 89], 23: ['자릿수가 다른 두 수의 크기 비교하기', 90], 24: ['자릿수가 같은 두 수의 크기 비교하기', 92], 25: ['자릿수가 같은 두 수의 크기 비교하기', 80], 26: ['세 수, 네 수의 크기 비교하기', 80], 27: ['수의 크기 비교를 이용한 실생활 문제 해결하기', 86], 28: ['크기 비교에서 □ 안에 들어갈 수 있는 수 구하기', 80], 29: ['수 카드로 가장 큰(작은) 네 자리 수 만들기', 84], 30: ['조건에 맞는 네 자리 수 구하기', 61] };
  return C.unit({ unit: '네 자리 수', key: '2-2-0', max: 10000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_1;
