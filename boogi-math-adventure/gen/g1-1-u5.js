// 스쿨 go 문제 생성기 — 초1 1학기 5단원 「50까지의 수」 (22개정)
// 출처: 스쿨플랫 학습지 「초1 [1-1] 05. 50까지의 수」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 부를 때마다 수·사물·이름이 바뀌고, 모든 수는 0~50 안에서만 나와요.
const GEN_1_1_5 = (C => {
  const { R, pick, shuffle, sample, SINO, NATIVE, native2, J, Y, NAMES, THINGS, rep, mk, near } = C;
  const MAX = 50;
  const uniq = arr => [...new Set(arr)];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const ok50 = v => v >= 0 && v <= MAX;
  const sino2 = n => (n >= 10 ? (n >= 20 ? SINO[Math.floor(n / 10)] : '') + '십' : '') + (n % 10 ? SINO[n % 10] : (n < 10 ? '영' : ''));   // 26 → 이십육
  const both = n => `${sino2(n)} 또는 ${J(native2(n), '이라고', '라고')}`;   // 십사 또는 열넷이라고
  const tensOf = n => Math.floor(n / 10);
  // 수를 고르는 문제: 정답 가까운 수를 오답으로
  const num = (q, ans, e, lo = 0, hi = MAX, extra = []) => mk(q, ans, [...extra, ...near(ans, lo, hi), ans + 4, ans - 4, ans + 5, ans - 5].filter(v => v >= lo && v <= hi), e);
  // 틀린 읽기 (십몇): 십영 / 십넷 / 열삼
  const badTeen = n => n === 10 ? pick(['십영', '열영']) : pick(['십' + NATIVE[n % 10], '열' + SINO[n % 10]]);
  // 틀린 읽기 (몇십몇): 10개씩 묶음을 다른 수로 읽거나, 두 가지 읽기를 섞어요
  const badRead = n => { const t = tensOf(n), u = n % 10, o = pick(range(1, 5).filter(v => v !== t && (u === 0 || v < 5))), m = o * 10 + u;
    const cand = [native2(m), sino2(m)]; if (u && t >= 2) cand.push(SINO[t] + '십' + NATIVE[u]); if (u && t === 1) cand.push('십' + NATIVE[u]);
    return pick(cand); };
  const between = word => () => { const a = Math.random() < 0.5 ? pick([18, 19, 28, 29, 38, 39, 48]) : R(10, 48), ans = a + 1;
    return mk(word ? `${J(a, '과', '와')} ${a + 2} 사이에 있는 수는 어느 것일까요?` : `${a} - □ - ${a + 2}\n수를 순서대로 쓸 때 빈 곳에 알맞은 수는 어느 것일까요?`, ans, [a, a + 2, a - 1, a + 3, a - 2].filter(ok50), `${a}보다 1만큼 더 크고, ${a + 2}보다 1만큼 더 작은 수는 ${Y(ans)}.`); };
  const tensBlank = form => () => { const t = R(1, 4), u = pick(range(1, 9).filter(v => v !== t)), n = t * 10 + u;
    return mk(`「${J(n, '은', '는')} ${form === 'a' ? '10개씩 □묶음과' : '10개씩 묶음 □개와'} 낱개 ${u}개예요.」\n□ 안에 알맞은 수는 어느 것일까요?`, t, [...(u <= 5 ? [u] : []), ...shuffle(range(1, 5).filter(v => v !== t))], `${n}에서 10개씩 묶음의 수는 ${t}, 낱개의 수는 ${Y(u)}. 그래서 □ 안에 알맞은 수는 ${Y(t)}.`); };

  const T = {
    1: () => { const nm = sample(NAMES, 4), a = R(1, 9), b = 10 - a;
      const bad = () => { const s = pick([8, 9, 11, 12]), x = R(Math.max(1, s - 9), Math.min(9, s - 1)); return [x, s - x]; };
      const cards = shuffle([[a, b], bad(), bad(), bad()]), who = nm[cards.findIndex(c => c[0] + c[1] === 10)];
      const last = cards.filter(c => c[0] + c[1] !== 10)[2], ls = last[0] + last[1];
      return mk(`친구들이 수 카드를 2장씩 가지고 있어요.\n${cards.map((c, i) => `${nm[i]}: ${c[0]}, ${c[1]}`).join('\n')}\n모아서 10이 되는 카드를 가진 사람은 누구일까요?`, who, nm.filter(v => v !== who), `${J(a, '과', '와')} ${J(b, '을', '를')} 모으면 10이에요. ${cards.filter(c => c[0] + c[1] !== 10).map(c => `${J(c[0], '과', '와')} ${J(c[1], '을', '를')} 모으면 ${c[0] + c[1]}`).join(', ')}${Y(ls).slice(String(ls).length)}.`); },
    2: () => { const b = R(1, 9), n = 10 + b, t = pick(THINGS);
      return num(`(${t.e}×10)  ${rep(t.e, b)}\n${t.n} 10${t.u}씩 묶음 1개와 낱개가 위와 같이 있어요. ${t.n}의 수는 어느 것일까요?`, n, `10${t.u}씩 묶음 1개와 낱개 ${b}${t.u}는 ${Y(n)}.`.replace(`${b}${t.u}는`, `${b}${J(t.u, '은', '는')}`), 11, 19); },
    3: () => { const b = R(1, 9), n = 10 + b;
      return mk(`「10개씩 묶음 1개와 낱개 ${b}개는 □예요.」\n□ 안에 알맞은 수는 어느 것일까요?`, n, [1 + b, 20 + b, b * 10 + 1, n + 1, n - 1, b].filter(ok50), `10개씩 묶음 1개는 10이고, 낱개 ${b}개는 ${b}이므로 ${Y(n)}.`); },
    4: () => { const ns = sample(range(10, 19), 4), good = ns[0], f = Math.random() < 0.5 ? native2 : sino2;
      return mk('다음 중 수를 바르게 읽은 것은 어느 것일까요?', `${good} - ${f(good)}`, ns.slice(1).map(n => `${n} - ${badTeen(n)}`), `${J(good, '은', '는')} ${both(good)} 읽어요. ${ns.slice(1).map(n => `${J(n, '은', '는')} ${sino2(n)} 또는 ${native2(n)}`).join(', ')}${J(native2(ns[3]), '이라고', '라고').slice(native2(ns[3]).length)} 읽어요.`); },
    5: () => { const a = R(2, 7), y = R(1, 9 - a), b = 10 + y, s = a + b, [c1, c2] = sample(['빨간색', '파란색', '노란색', '초록색', '보라색'], 2), t = pick(['구슬', '사탕', '공깃돌', '바둑돌']), sw = Math.random() < 0.5, [p, q] = sw ? [b, a] : [a, b];
      return mk(`${J(t, '이', '가')} ${c1} 주머니에 ${p}개, ${c2} 주머니에 ${q}개 들어 있어요. ${J(t, '은', '는')} 모두 몇 개일까요?`, `${s}개`, [...near(s, 11, 19), 10 + a, a + y].map(v => `${v}개`), `${J(p, '과', '와')} ${J(q, '을', '를')} 모으면 ${J(s, '이', '가')} 되므로 ${J(t, '은', '는')} 모두 ${s}개예요.`); },
    6: () => { const k = R(1, 9), ans = 10 - k;
      const S = pick([[`엘리베이터가 1층에서 사람들을 태우고 출발했어요. 2층에서 사람이 ${k}명 더 탔더니, 엘리베이터 안에 사람이 모두 10명이 되었어요. 처음에 1층에서 엘리베이터를 탄 사람은 몇 명이었을까요?`, '처음에 1층에서 엘리베이터를 탄 사람은'],
        [`버스가 첫 정류장에서 사람들을 태우고 출발했어요. 다음 정류장에서 사람이 ${k}명 더 탔더니, 버스 안에 사람이 모두 10명이 되었어요. 처음에 첫 정류장에서 버스를 탄 사람은 몇 명이었을까요?`, '처음에 첫 정류장에서 버스를 탄 사람은'],
        [`놀이터에서 친구들이 놀고 있었어요. 친구가 ${k}명 더 왔더니, 놀이터에 있는 친구가 모두 10명이 되었어요. 처음에 놀이터에서 놀고 있던 친구는 몇 명이었을까요?`, '처음에 놀이터에서 놀고 있던 친구는']]);
      return mk(S[0], `${ans}명`, [...near(ans, 1, 9), k].map(v => `${v}명`), `${k}명이 늘어서 10명이 되었어요. ${J(k, '과', '와')} 모아서 10이 되는 수는 ${ans}이므로 ${S[1]} ${ans}명이에요.`); },
    7: () => { const n = R(2, 5), es = sample(['🔺', '⭐', '🟩', '🔵', '🟡', '🍎', '🌷'], n);
      return mk(`${es.map(e => rep(e, 10)).join('\n')}\n한 줄에 10개씩 있어요.\n「10개씩 묶음 □개이므로 □예요.」\n□ 안에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${n}, ${n * 10}`, shuffle(range(1, 5).filter(v => v !== n)).map(v => `${v}, ${v * 10}`), `10개씩 묶음 ${n}개는 ${Y(n * 10)}.`); },
    8: () => { const n = R(2, 5), v = n * 10;
      return mk(`「□은 10개씩 묶음 ${n}개예요.」\n□ 안에 알맞은 수는 어느 것일까요?`, v, shuffle([v - 5, v + 5, v - 10, v + 10, v - 15, n].filter(x => x > 0 && x <= MAX)), `10개씩 묶음 ${n}개는 ${Y(v)}. 10개씩 묶음의 수는 ${n}, 낱개의 수는 0이에요.`); },
    9: () => { const n = R(2, 5), o = pick(range(1, 5).filter(v => v !== n)), o2 = pick(range(1, 5).filter(v => v !== n && v !== o)), f = (a, b) => `${a * 10}, ${native2(b * 10)}`;
      return mk(`「10개씩 묶음 ${n}개를 (가)라고 쓰고, ${sino2(n * 10)} 또는 (나)라고 읽어요.」\n(가), (나)에 알맞은 것을 차례로 쓴 것은 어느 것일까요?`, f(n, n), [f(o, o), f(n, o), f(o, n), f(n, o2)], `10개씩 묶음 ${n}개는 ${J(n * 10, '이라', '라')} 쓰고, ${both(n * 10)} 읽어요.`); },
    10: () => { const n = R(1, 5), v = n * 10;
      return mk(`「10개씩 묶음 ${n}개를 □이라고 쓰고, ${both(v)} 읽어요.」\n□ 안에 알맞은 수는 어느 것일까요?`, v, shuffle([10, 20, 30, 40, 50].filter(x => x !== v)), `10개씩 묶음 ${n}개 → ${v}(${sino2(v)}, ${native2(v)})`); },
    11: () => { const n = R(2, 5), nm = pick(NAMES), t = pick(['구슬', '사탕', '딱지', '색종이', '스티커']), u = t === '색종이' || t === '딱지' || t === '스티커' ? '장' : '개';
      return mk(`${J(nm, '이는', '는')} ${J(t, '을', '를')} 10${u}씩 묶음 ${n}개 샀어요. ${J(nm, '이가', '가')} 산 ${J(t, '은', '는')} 모두 몇 ${u}일까요?`, `${n * 10}${u}`, [n, 10, 1, n + 10, ...shuffle([20, 30, 40, 50])].map(v => `${v}${u}`), `10${u}씩 묶음 ${n}개는 ${n * 10}이므로 ${J(nm, '이가', '가')} 산 ${J(t, '은', '는')} ${n * 10}${Y(u)}.`); },
    12: tensBlank('a'), 13: tensBlank('b'),
    14: () => { const t = R(2, 4), u = R(1, 9), n = t * 10 + u, e = pick(['⚪', '🟡', '🔵', '🟢', '🟠']);
      return num(`${Array(t).fill(rep(e, 10)).join('\n')}\n${rep(e, u)}\n읽기: ${sino2(n)}, ${native2(n)}\n그림을 보고 수로 바르게 쓴 것은 어느 것일까요?`, n, `10개씩 묶음 ${t}개와 낱개 ${u}개예요. ${sino2(n)} 또는 ${J(native2(n), '은', '는')} ${J(n, '이라고', '라고')} 써요.`, 11, 50, [u * 10 + t].filter(v => v <= MAX && v !== n)); },
    15: () => { const ns = [R(11, 19), ...sample(range(21, 49).filter(v => v % 10), 2), pick([20, 30, 40, 50])], sh = shuffle(ns), good = sh[0], f = Math.random() < 0.5 ? native2 : sino2;
      return mk('다음 중 수를 바르게 읽은 것은 어느 것일까요?', `${good} - ${f(good)}`, sh.slice(1).map(n => `${n} - ${badRead(n)}`), `${J(good, '은', '는')} ${both(good)} 읽어요. ${sh.slice(1).map(n => `${J(n, '은', '는')} ${sino2(n)} 또는 ${native2(n)}`).join(', ')}${J(native2(sh[3]), '이라고', '라고').slice(native2(sh[3]).length)} 읽어요.`); },
    16: () => { const a = R(2, 4), b = pick(range(1, 9).filter(v => v !== a)), n = a * 10 + b, nm = pick(NAMES), t = pick(['곶감', '귤', '사과', '달걀', '밤', '감자']);
      return mk(`${nm}네 어머니께서 시장에서 ${J(t, '을', '를')} 10개씩 묶음 ${a}개와 낱개 ${b}개를 사 오셨어요. ${J(t, '은', '는')} 모두 몇 개일까요?`, `${n}개`, [n - 10, n + 10, n - 20, a + b, b * 10 + a].filter(v => v > 0 && v <= MAX).map(v => `${v}개`), `10개씩 묶음 ${a}개는 ${a * 10}, 낱개 ${b}개는 ${b}이므로 ${J(t, '은', '는')} 모두 ${n}개예요.`); },
    17: () => { const a = R(11, 46), f = (x, y) => `${x}, ${y}`;
      return mk(`${a} - □ - ${a + 2} - □\n수를 순서대로 쓰려고 해요. 빈칸에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(a + 1, a + 3), [f(a, a + 3), f(a + 1, a + 4), f(a, a + 4), f(a + 2, a + 4)], `${a} 바로 뒤의 수는 ${a + 1}, ${a + 2} 바로 뒤의 수는 ${Y(a + 3)}.`); },
    18: () => { const a = R(10, 48), ans = a + 2;
      return mk(`${a} - ${a + 1} - □\n수를 순서대로 쓸 때 빈 곳에 알맞은 수는 어느 것일까요?`, ans, [a - 1, a, a + 1, a + 3, a + 4].filter(ok50), `수를 순서대로 쓰면 1씩 커져요. ${a + 1} 바로 뒤의 수는 ${Y(ans)}.`); },
    19: () => { const a = R(15, 50), f = (x, y) => `${x}, ${y}`;
      return mk(`${a} - ${a - 1} - □ - ${a - 3} - □\n수를 거꾸로 세어 쓸 때 빈 곳에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f(a - 2, a - 4), [...(a < MAX ? [f(a + 1, a - 2)] : []), f(a, a - 2), f(a - 2, a - 2), f(a - 4, a - 2), f(a - 2, a - 5)], `${a}부터 1씩 작아져요. ${[0, 1, 2, 3, 4].map(i => a - i).join(' - ')}이므로 빈 곳에 알맞은 수는 ${a - 2}, ${Y(a - 4)}.`); },
    20: () => { const a = R(15, 50), ans = a - 4;
      return num(`${a} - ${a - 1} - □ - □ - ㉠\n순서를 거꾸로 하여 수를 쓸 때 ㉠에 알맞은 수는 어느 것일까요?`, ans, `순서를 거꾸로 하여 ${a}부터 쓰면 ${[0, 1, 2, 3, 4].map(i => a - i).join(', ')}${Y(ans).slice(String(ans).length)}. 그래서 ㉠에 알맞은 수는 ${Y(ans)}.`, 1, MAX); },
    21: () => { const s = R(11, 44), n = R(s + 1, s + 4), up = Math.random() < 0.6, ans = up ? n + 1 : n - 1;
      return mk(`${range(s, s + 5).join(' - ')}\n위의 수 중에서 ${n}보다 1만큼 더 ${up ? '큰' : '작은'} 수는 어느 것일까요?`, ans, [up ? n - 1 : n + 1, n, n + (up ? 2 : -2), n + (up ? 3 : -3)].filter(ok50), `${n}보다 1만큼 더 ${up ? '큰' : '작은'} 수는 ${n} 바로 ${up ? '뒤' : '앞'}의 수이므로 ${Y(ans)}.`); },
    22: () => { const ds = sample([1, 2, 3, 4], 3), it = ds.map(d => { const n = d * 10 + R(1, 9), up = Math.random() < 0.5; return { n, up, r: up ? n + 1 : n - 1, x: up ? n - 1 : n + 1 }; }), L = ['(가)', '(나)', '(다)'];
      const say = o => `${o.n}보다 1만큼 더 ${o.up ? '큰' : '작은'} 수`, f = mask => it.map((o, i) => mask[i] ? o.x : o.r).join(', ');
      return mk(`${it.map((o, i) => `${L[i]} ${say(o)}`).join('\n')}\n(가), (나), (다)에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, f([0, 0, 0]), shuffle([f([1, 0, 0]), f([0, 1, 0]), f([0, 0, 1]), f([1, 1, 1]), f([1, 1, 0]), f([0, 1, 1])]), it.map(o => `${say(o)} → ${o.r}`).join(', ') + '이에요.'.replace('이에요', Y(it[2].r).slice(String(it[2].r).length))); },
    23: between(false), 24: between(true),
    25: () => { let ps; do { const ns = sample(range(11, 50), 8); ps = [0, 1, 2, 3].map(i => [ns[2 * i], ns[2 * i + 1]]); } while (ps.some(p => tensOf(p[0]) === tensOf(p[1])));
      const st = (p, flip) => `${J(p[0], '은', '는')} ${p[1]}보다 ${(p[0] > p[1]) !== !!flip ? '커요' : '작아요'}.`, [a, b] = ps[0], big = Math.max(a, b), small = Math.min(a, b);
      return mk('두 수의 크기를 잘못 비교한 것은 어느 것일까요?', st(ps[0], true), ps.slice(1).map(p => st(p, false)), `${J(a, '은', '는')} 10개씩 묶음 ${tensOf(a)}개, ${J(b, '은', '는')} 10개씩 묶음 ${tensOf(b)}개예요. 10개씩 묶음의 수가 큰 ${J(big, '이', '가')} ${small}보다 커요.`); },
    26: () => { const t = R(1, 3), [x, y] = sample(range(0, 9), 2).sort((p, q) => p - q), a = t * 10 + x, b = t * 10 + y, others = sample(range((t + 1) * 10, 49), 2);
      return mk(`수: ${shuffle([a, b, ...others]).join('   ')}\n위의 수 중에서 가장 작은 수는 어느 것일까요?`, a, [b, ...others], `10개씩 묶음의 수가 가장 작은 수는 ${J(a, '과', '와')} ${Y(b)}. 두 수의 낱개의 수를 비교하면 ${J(a, '이', '가')} ${b}보다 작으므로 가장 작은 수는 ${Y(a)}.`); },
    27: () => { const t = R(1, 4), [x, y] = sample(range(1, 9), 2), others = sample(range(11, 49).filter(v => tensOf(v) !== t), 2), ns = shuffle([t * 10 + x, t * 10 + y, ...others]), so = ns.slice().sort((p, q) => p - q), f = a => a.join(', ');
      const sw = (i, j) => { const a = so.slice(); [a[i], a[j]] = [a[j], a[i]]; return f(a); };
      return mk(`수 카드: ${ns.join('   ')}\n수 카드에 적힌 수를 작은 수부터 차례대로 놓은 것은 어느 것일까요?`, f(so), uniq([sw(0, 1), sw(1, 2), sw(2, 3), f(so.slice().reverse()), sw(0, 2), sw(1, 3), f(ns)]), `10개씩 묶음의 수가 작은 수부터 놓고, 10개씩 묶음의 수가 같으면 낱개의 수가 작은 수부터 놓아요. → ${f(so)}`); },
    28: () => { const d = R(1, 4), u = pick(range(1, 9).filter(v => v !== d)), ans = d * 10 + u, ws = range(1, 4).filter(v => v !== d).map(v => v * 10 + d);
      return mk(`숫자 ${J(d, '이', '가')} ${J(d * 10, '을', '를')} 나타내는 수는 어느 것일까요?`, ans, ws, `${ws.join(', ')}에서 ${J(d, '은', '는')} 낱개의 수이므로 ${J(d, '을', '를')} 나타내요. ${ans}에서 ${J(d, '은', '는')} 10개씩 묶음의 수이므로 ${J(d * 10, '을', '를')} 나타내요.`); },
    29: () => { const T9 = R(2, 5), nt = R(2, 4), u = R(1, 9), n = nt * 10 + u, k = R(1, nt - 1), L = n - 10 * k, ans = T9 + L;
      return mk(`• 10개씩 묶음 ㉠개이면 ${Y(T9 * 10)}.\n• 10개씩 묶음 ${k}개와 낱개 ㉡개이면 ${Y(n)}.\n㉠과 ㉡에 알맞은 수를 모으면 얼마일까요?`, ans, [T9 + u, L, T9 + k, ans + 1, ans - 1, ans + 10, u].filter(v => v > 0 && v <= MAX), `${J(T9 * 10, '은', '는')} 10개씩 묶음 ${T9}개이므로 ㉠은 ${Y(T9)}. ${J(n, '은', '는')} 10개씩 묶음 ${k}개와 낱개 ${L}개이므로 ㉡은 ${L}이고, ${J(T9, '과', '와')} ${J(L, '을', '를')} 모으면 ${Y(ans)}.`); },
    30: () => { const n = R(20, 49), ans = R(n + 1, MAX), ws = sample(range(10, n - 1), 3), so = [ans, ...ws].sort((p, q) => p - q);
      return mk(`다음 중 ${n}보다 큰 수는 어느 것일까요?`, ans, ws, `수를 작은 수부터 차례로 쓰면 ${so.join(', ')}${Y(ans).slice(String(ans).length)}. 이 중에서 ${n}보다 큰 수는 ${Y(ans)}.`); }
  };
  const META = { 1: ['모아서 10 만들기의 실생활 문제 해결하기', 80], 2: ['십몇 알아보기', 83], 3: ['십몇 알아보기', 88], 4: ['십몇 쓰고 읽기', 80], 5: ['십몇 모으기와 가르기의 실생활 문제 해결하기', 79], 6: ['어떤 수 구하기', 71], 7: ['몇십 알아보기', 84], 8: ['몇십 알아보기', 83], 9: ['몇십 쓰고 읽기', 81], 10: ['몇십 쓰고 읽기', 84],
    11: ['몇십의 실생활 문제 해결하기', 79], 12: ['몇십몇 알아보기', 81], 13: ['몇십몇 알아보기', 82], 14: ['몇십몇 쓰고 읽기', 88], 15: ['몇십몇 쓰고 읽기', 75], 16: ['몇십몇의 실생활 문제 해결하기', 76], 17: ['50까지 수의 순서 알아보기', 86], 18: ['50까지 수의 순서 알아보기', 91], 19: ['거꾸로 세어 수의 순서 알아보기', 77], 20: ['거꾸로 세어 수의 순서 알아보기', 81],
    21: ['1만큼 더 큰 수와 1만큼 더 작은 수 알아보기', 83], 22: ['1만큼 더 큰 수와 1만큼 더 작은 수 알아보기', 77], 23: ['두 수 사이에 있는 수 알아보기', 91], 24: ['두 수 사이에 있는 수 알아보기', 91], 25: ['10개씩 묶음의 수가 다른 두 수의 크기 비교하기', 71], 26: ['여러 수의 크기 비교하기', 81], 27: ['여러 수의 크기 비교하기', 74], 28: ['밑줄 친 숫자가 나타내는 수 구하기', 72], 29: ['낱개가 몇십몇 개인 수', 69], 30: ['●보다 크고 ▲보다 작은 수 구하기', 83] };
  return C.unit({ unit: '50까지의 수', key: '1-1-4', max: MAX, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_1_1_5;
