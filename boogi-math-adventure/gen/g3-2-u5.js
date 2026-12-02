// 스쿨 go 문제 생성기 — 초3 2학기 5단원 「들이와 무게」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-2] 05. 들이와 무게」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 그릇·저울 그림은 맨 아래 「그림으로 내는 유형」에서 그림으로 그려요. 모든 수는 0~10000 안에서만 나와요 (음수·소수 없음).
const GEN_3_2_5 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, rep, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const GA = ['가', '나', '다', '라'];
  const lm = (a, b) => `${a}L ${b}mL`, kg = (a, b) => `${a}kg ${b}g`;
  const PERM3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  // 「몇 L 몇 mL」·「몇 kg 몇 g」 계산의 오답 후보: 앞에 준 흔한 실수 + 가까운 값
  const wr = (A, B, f, extra = []) => [...extra, ...shuffle([[A + 1, B], [A - 1, B], [A, B + 200], [A, B - 200], [A + 1, B + 200], [A - 1, B - 200], [A + 1, B - 200], [A - 1, B + 200]])].filter(([a, b]) => a >= 1 && b >= 1 && b <= 999).map(([a, b]) => f(a, b));
  const bar = h => rep('🟦', h);

  // ---------- 들이 ----------
  const water = most => () => { const hs = sample(range(1, 7), 4), best = (most ? Math.max : Math.min)(...hs), ans = GA[hs.indexOf(best)], cup = pick(['그릇', '컵', '유리병', '물통']);
    return mk(`모양과 크기가 같은 ${cup} 4개에 물을 담았어요. 🟦 한 칸은 물의 높이 한 칸이에요.\n${hs.map((h, i) => `${GA[i]}: ${bar(h)}`).join('\n')}\n물의 양이 가장 ${most ? '많은' : '적은'} ${J(cup, '은', '는')} 어느 것일까요?`, ans, GA.filter(v => v !== ans),
      `${cup}의 모양과 크기가 같으므로 물의 높이가 ${most ? '높을' : '낮을'}수록 물의 양이 ${most ? '많아요' : '적어요'}. 물의 높이가 ${best}칸으로 가장 ${most ? '높은' : '낮은'} 것은 ${Y(ans)}.`); };
  const borrow = () => { const a = R(3, 9), c = R(1, a - 2), b = R(1, 8), d = R(b + 1, 9); return { a, c, b: b * 100, d: d * 100, ra: a - c - 1, rb: 1000 + (b - d) * 100 }; };
  const NEAR1 = ['큰 주스병', '큰 우유갑', '큰 음료수병'];
  const estim = (okPool, far, lead) => () => { const ok = pick(okPool), w = sample(far, 3);
    return mk(`${lead}\n다음 중 들이가 1L에 가장 가까운 것은 어느 것일까요?`, ok, w, `들이가 1L에 가장 가까운 것은 1L 물병과 크기가 비슷한 ${Y(ok)}.`); };

  // ---------- 무게 ----------
  const WK = {
    A: () => { const a = R(1, 9), t = R(1, 9) * 10, n = a * 1000 + t; return { t: `${n}g = ${kg(a, t)}`, f: `${a * 1000 + t * 10}g = ${kg(a, t)}`, why: `${n}g = ${a * 1000}g + ${t}g = ${kg(a, t)}이에요.` }; },
    B: () => { const a = R(1, 9), h = R(1, 9), t = R(1, 9), m = h * 100 + t * 10, n = a * 1000 + m; return { t: `${kg(a, m)} = ${n}g`, f: `${kg(a, m)} = ${a * 100 + h * 10 + t}g`, why: `${kg(a, m)} = ${a * 1000}g + ${m}g = ${n}g이에요.` }; },
    C: () => { const a = R(1, 9), h = R(1, 9), n = a * 1000 + h * 100; return { t: `${kg(a, h * 100)} = ${n}g`, f: `${kg(a, h * 100)} = ${a * 1000 + h * 10}g`, why: `${kg(a, h * 100)} = ${a * 1000}g + ${h * 100}g = ${n}g이에요.` }; },
    D: () => { const a = R(1, 9), h = R(1, 9), n = a * 1000 + h * 100, s = `(${a}kg보다 ${h * 100}g 더 무거운 무게)`; return { t: `${s} = ${n}g`, f: `${s} = ${a * 100 + h * 10}g`, why: `${s} = ${kg(a, h * 100)} = ${n}g이에요.` }; }
  };
  const HEAVY = ['청소기', '자전거', '책상', '수박', '냉장고', '의자', '텔레비전', '세탁기'], LIGHT = ['지우개', '연필', '각도기', '색연필', '클립', '삼각자', '풀', '숟가락', '동전'];
  const KGS = ['피아노 1대의 무게', '내 몸무게', '쌀 한 포대의 무게', '자전거 1대의 무게', '책상 1개의 무게', '세탁기 1대의 무게', '수박 1통의 무게'];
  const GS = ['도화지 10장의 무게', '동화책 1권의 무게', '연필 한 타의 무게', '지우개 1개의 무게', '달걀 1개의 무게', '공책 1권의 무게', '귤 1개의 무게', '숟가락 1개의 무게'];

  const T = {
    1: water(false), 2: water(true),
    3: () => { const hs = sample(range(2, 8), 4), best = Math.max(...hs), ans = `병 ${GA[hs.indexOf(best)]}`;
      return mk(`병 가, 나, 다, 라에 물을 가득 채운 뒤, 모양과 크기가 같은 그릇에 각각 모두 옮겨 담았어요. 🟦 한 칸은 물의 높이 한 칸이에요.\n${hs.map((h, i) => `병 ${GA[i]} → ${bar(h)}`).join('\n')}\n들이가 가장 많은 병은 어느 것일까요?`, ans, GA.map(g => `병 ${g}`),
        `모양과 크기가 같은 그릇에 옮겨 담았으므로 물의 높이가 높을수록 들이가 많아요. 물의 높이가 ${best}칸으로 가장 높은 ${ans}의 들이가 가장 많아요.`); },
    4: () => { const cs = sample(['우유병', '주스병', '물병', '꿀병', '간장병', '식초병', '음료수병'], 4), hs = sample(range(2, 8), 4), best = Math.min(...hs), ans = cs[hs.indexOf(best)];
      return mk(`${cs.slice(0, 3).join(', ')}, ${cs[3]}에 물을 가득 채운 뒤, 모양과 크기가 같은 그릇에 각각 모두 옮겨 담았어요. 🟦 한 칸은 물의 높이 한 칸이에요.\n${hs.map((h, i) => `${cs[i]} → ${bar(h)}`).join('\n')}\n들이가 가장 적은 것은 어느 것일까요?`, ans, cs,
        `모양과 크기가 같은 그릇에 옮겨 담았으므로 물의 높이를 비교해요. 물의 높이가 ${best}칸으로 가장 낮은 ${ans}의 들이가 가장 적어요.`); },
    5: () => { const nm = sample(NAMES, 4), cs = sample(range(8, 24), 4), most = Math.random() < 0.7, best = (most ? Math.min : Math.max)(...cs), who = nm[cs.indexOf(best)], b = pick(['양동이', '수조', '물통', '대야']);
      return mk(`모양과 크기가 같은 ${b} 4개에 가득 담긴 물을, 각자의 컵에 물을 가득 채워 모두 덜어 냈어요. 덜어 낸 횟수는 다음과 같아요.\n${nm.map((n, i) => `${n}: ${cs[i]}번`).join('\n')}\n들이가 가장 ${most ? '많은' : '적은'} 컵을 가지고 있는 친구는 누구일까요?`, who, nm,
        `덜어 낸 횟수가 적을수록 컵의 들이가 많아요. 덜어 낸 횟수가 ${best}번으로 가장 ${most ? '적은' : '많은'} ${who}의 컵이 들이가 가장 ${most ? '많아요' : '적어요'}.`); },
    6: () => { const n = R(1, 9);
      if (Math.random() < 0.6) return mk(`${n}L는 몇 mL일까요?`, `${n * 1000}mL`, [n, n * 10, n * 100, ...(n === 1 ? [10000] : [])].map(v => `${v}mL`), n === 1 ? `1L는 1000mL와 같아요.` : `1L = 1000mL이므로 ${n}L = ${n * 1000}mL예요.`);
      return mk(`${n * 1000}mL는 몇 L일까요?`, `${n}L`, [n * 10, n * 100, n * 1000].map(v => `${v}L`), n === 1 ? `1000mL는 1L와 같아요.` : `1000mL = 1L이므로 ${n * 1000}mL = ${n}L예요.`); },
    7: () => { const n = R(1, 5), cs = sample(['물통', '페인트 통', '세제 통', '주스병', '기름통', '간장병', '우유 통', '식초병'], 4), ok = n * 1000;
      const ws = sample([n * 100, n * 10, (n + 1) * 1000, n * 1000 + 500, n * 100 + 50, (n + 5) * 100], 3);
      return mk(`여러 가지 통의 겉에 들이가 적혀 있어요. 다음 중 들이가 ${n}L인 것은 어느 것일까요?`, `${cs[0]}: ${ok}mL`, ws.map((v, i) => `${cs[i + 1]}: ${v}mL`), `1L = 1000mL이므로 ${ok}mL는 ${n}L와 같아요. 들이가 ${n}L인 것은 ${ok}mL라고 적힌 ${Y(cs[0])}.`); },
    8: () => { const a = R(1, 9), t = R(1, 9), k = pick([1, 10, 100]), b = t * k, n = a * 1000 + b, o = [1, 10, 100].filter(v => v !== k);
      return mk(`${n}mL를 몇 L 몇 mL로 바르게 바꾼 것은 어느 것일까요?`, lm(a, b), shuffle([lm(a, t * o[0]), lm(a, t * o[1]), lm(a * 10, b), lm(a * 10, t * o[0]), lm(a * 100, t)]), `${n}mL = ${a * 1000}mL + ${b}mL = ${a}L + ${b}mL = ${lm(a, b)}예요.`); },
    9: () => { const [a1, a2, a3, a4] = sample(range(2, 9), 4), b3 = R(1, 9), b4 = R(1, 9) * 10;
      const items = shuffle([{ s: `${a1}L`, r: `${a1} 리터`, w: [`${a1} 밀리리터`, `${a1} 미터`] }, { s: `${a2}mL`, r: `${a2} 밀리리터`, w: [`${a2} 리터`, `${a2} 밀리미터`] },
        ...[[a3, b3], [a4, b4]].map(([a, b]) => ({ s: lm(a, b), r: `${a} 리터 ${b} 밀리리터`, w: [`${a}${b} 밀리리터`, `${a} 밀리리터 ${b} 리터`, `${a} 리터 ${b} 리터`] }))]), bad = items[0];
      return mk('들이를 잘못 읽은 것은 어느 것일까요?', `${bad.s} → ${pick(bad.w)}`, items.slice(1).map(x => `${x.s} → ${x.r}`), `${bad.s}는 「${bad.r}」라고 읽어요.`); },
    10: estim(NEAR1, ['작은 우유갑', '찻잔', '종이컵', '요구르트병', '숟가락', '약병'], '물병의 들이는 1L예요.'),
    11: estim(['주전자', ...NEAR1], ['밥그릇', '간장 종지', '종이컵', '욕조', '수영장', '숟가락', '요구르트병'], '들이가 1L인 물병이 있어요.'),
    12: () => { const [what, lo, hi, step, u] = pick([['어항', 3, 6, 1, 'L'], ['양동이', 5, 10, 1, 'L'], ['욕조', 20, 30, 10, 'L'], ['주전자', 2, 3, 1, 'L'], ['냄비', 2, 4, 1, 'L'],
        ['종이컵', 18, 20, 10, 'mL'], ['요구르트병', 6, 8, 10, 'mL'], ['음료수 캔', 25, 35, 10, 'mL'], ['숟가락', 1, 2, 5, 'mL'], ['약병', 3, 6, 10, 'mL']]), n = R(lo, hi) * step;
      return mk(`「${what}의 들이는 약 ${n} ★입니다.」\n★에 알맞은 단위는 어느 것일까요?`, u, [u === 'L' ? 'mL' : 'L', ...sample(['kg', 'g', 'cm', 'm', 'km', 'mm'], 2)], `${u === 'L' ? `${what}에는 1L 물병보다 많은 물이 들어가요.` : `${J(what, '은', '는')} 1L 물병보다 들이가 훨씬 적어요.`} 그래서 ${what}의 들이는 약 ${n}${u}예요.`); },
    13: () => { const a = R(1, 4), c = R(1, 4), b = R(1, 8), d = R(1, 9 - b), A = a + c, B = (b + d) * 100;
      return mk(`${lm(a, b * 100)} + ${lm(c, d * 100)}\n들이의 덧셈을 바르게 한 것은 어느 것일까요?`, lm(A, B), wr(A, B, lm), `L는 L끼리, mL는 mL끼리 더해요. ${b * 100}mL + ${d * 100}mL = ${B}mL, ${a}L + ${c}L = ${A}L이므로 ${lm(A, B)}예요.`); },
    14: () => { const a = R(1, 4), c = R(1, 4), b = R(1, 8), d = R(1, 9 - b), A = a + c, B = (b + d) * 100;
      const [c1, c2, c3] = pick([['빨간색', '노란색', '주황색'], ['파란색', '노란색', '초록색'], ['빨간색', '파란색', '보라색'], ['빨간색', '흰색', '분홍색'], ['파란색', '흰색', '하늘색'], ['검은색', '흰색', '회색']]);
      return mk(`${c1} 페인트 ${lm(a, b * 100)}와 ${c2} 페인트 ${lm(c, d * 100)}를 섞어서 ${c3} 페인트를 만들었어요. 만든 ${c3} 페인트의 양은 얼마일까요?`, lm(A, B), wr(A, B, lm),
        `(${c3} 페인트의 양) = (${c1} 페인트의 양) + (${c2} 페인트의 양) = ${lm(a, b * 100)} + ${lm(c, d * 100)} = ${lm(A, B)}예요.`); },
    15: () => { const { a, b, c, d, ra, rb } = borrow();
      return mk(`${lm(a, b)} − ${lm(c, d)}\n들이의 뺄셈을 바르게 한 것은 어느 것일까요?`, lm(ra, rb), wr(ra, rb, lm, [[a - c, rb], [a - c, d - b], [ra, d - b]]),
        `mL끼리 뺄 수 없으므로 1L를 1000mL로 받아내림해요. ${1000 + b}mL − ${d}mL = ${rb}mL, ${a - 1}L − ${c}L = ${ra}L이므로 ${lm(ra, rb)}예요.`); },
    16: () => { const { a, b, c, d, ra, rb } = borrow(), f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`들이의 뺄셈을 하려고 해요.\n   ${lm(a, b)}\n− ${lm(c, d)}\n= ㉠L ㉡mL\n㉠과 ㉡에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, f(ra, rb), wr(ra, rb, f, [[a - c, d - b], [a - c, rb], [ra, d - b]]),
        `mL끼리 뺄 수 없으므로 1L를 1000mL로 받아내림해요. ${1000 + b}mL − ${d}mL = ${rb}mL, ${a - 1}L − ${c}L = ${ra}L이므로 ${Y(f(ra, rb))}.`); },
    17: () => { const a = R(1, 4), c = R(a + 2, 8), b = R(11, 19) * 50, d = R((1000 - b) / 50 + 1, b / 50 - 1) * 50;
      const S = [a + c + 1, b + d - 1000], S1 = [a + c, b + d - 1000], D = [c - a - 1, 1000 + d - b], D1 = [c - a, b - d], D2 = [c - a, 1000 + d - b], f = (s, t) => `합: ${lm(...s)}, 차: ${lm(...t)}`;
      return mk(`${lm(a, b)}     ${lm(c, d)}\n두 들이의 합과 차를 바르게 구한 것은 어느 것일까요?`, f(S, D), shuffle([f(S1, D), f(S, D1), f(S1, D1), f(S, D2), f(S1, D2)]),
        `합: ${lm(a, b)} + ${lm(c, d)} = ${lm(...S)}, 차: ${lm(c, d)} − ${lm(a, b)} = ${lm(...D)}예요. mL끼리의 합이 1000mL를 넘으면 1L로 받아올림하고, mL끼리 뺄 수 없으면 1L를 1000mL로 받아내림해요.`); },
    18: () => { const its = [pick(['누름못', '클립', '깃털']), pick(['지우개', '연필', '딱풀']), pick(['동화책', '수학 교과서', '국어사전']), pick(['의자', '책상', '자전거', '냉장고'])], heavy = Math.random() < 0.7;
      const say = p => p.map(i => its[i]).join(', '), ord = heavy ? [3, 2, 1, 0] : [0, 1, 2, 3], rv = ord.slice().reverse(), sw = (p, i) => { const q = p.slice(); [q[i], q[i + 1]] = [q[i + 1], q[i]]; return q; };
      return mk(`${say(shuffle([0, 1, 2, 3]))}\n위의 물건을 무게가 ${heavy ? '무거운' : '가벼운'} 순서대로 바르게 나열한 것은 어느 것일까요?`, say(ord), [say(rv), ...shuffle([say(sw(ord, 0)), say(sw(ord, 1)), say(sw(ord, 2)), say(sw(rv, 1))])],
        `무게를 비교하여 ${heavy ? '무거운' : '가벼운'} 순서대로 쓰면 ${say(ord)}예요.`.replace(/([가-힣]+)예요\.$/, (m, w) => `${Y(w)}.`)); },
    19: () => { const [x, y] = sample(['장난감 기차', '신발', '필통', '가위', '풀', '귤', '사과', '야구공', '인형', '물병', '동화책', '컵'], 2), hv = pick([x, y]), lt = hv === x ? y : x, askH = Math.random() < 0.7, ans = askH ? hv : lt;
      return mk(`${J(x, '과', '와')} ${J(y, '을', '를')} 양팔저울의 양쪽 접시에 각각 1개씩 올려놓았더니, ${hv} 쪽 접시가 아래로 내려갔어요. ${J(x, '과', '와')} ${y} 중 더 ${askH ? '무거운' : '가벼운'} 것은 어느 것일까요?`, ans, [askH ? lt : hv, '두 물건의 무게가 같아요', '저울로는 알 수 없어요'],
        `양팔저울은 무거운 쪽이 아래로 내려가요. ${hv} 쪽이 내려갔으므로 ${askH ? `더 무거운 것은 ${Y(hv)}` : `${J(hv, '이', '가')} 더 무겁고, 더 가벼운 것은 ${Y(lt)}`}.`); },
    20: () => { const fs = sample(['복숭아', '참외', '사과', '배', '감', '귤', '토마토', '자두'], 3), cs = sample(range(12, 39), 3), idx = [0, 1, 2].sort((p, q) => cs[q] - cs[p]);
      const say = p => p.map(i => fs[i]).join(' > '), ok = say(idx), rv = say(idx.slice().reverse());
      return mk(`100원짜리 동전으로 물건의 무게를 재었어요.\n${fs.map((f, i) => `${f}: 동전 ${cs[i]}개`).join('\n')}\n무게가 무거운 것부터 차례대로 바르게 나열한 것은 어느 것일까요?`, ok, [rv, ...shuffle(PERM3.map(say))],
        `동전의 개수가 많을수록 무거워요. ${idx.map(i => cs[i]).join(' > ')}이므로 ${ok} 순서예요.`); },
    21: () => { const W = ['g', 'kg', 't'], N = [['mm', '길이'], ['cm', '길이'], ['m', '길이'], ['km', '길이'], ['mL', '들이'], ['L', '들이']];
      if (Math.random() < 0.65) { const ok = pick(W); return mk('다음 중 무게의 단위는 어느 것일까요?', ok, sample(N, 3).map(x => x[0]), `무게의 단위에는 g, kg, t이 있어요. mm, cm, m, km는 길이의 단위이고 mL, L는 들이의 단위예요.`); }
      const [ok, kind] = pick(N); return mk('다음 중 무게의 단위가 아닌 것은 어느 것일까요?', ok, W, `무게의 단위에는 g, kg, t이 있어요. ${ok}는 ${kind}의 단위예요.`); },
    22: () => { const ks = shuffle([WK.A, WK.B, WK.C, WK.D]).map(f => f()), ok = ks[0];
      return mk('무게 단위 사이의 관계를 바르게 나타낸 것은 어느 것일까요?', ok.t, ks.slice(1).map(k => k.f), `1kg = 1000g이에요. ${ok.why}`); },
    23: () => { const k = R(1, 3), n = R(1, 9), th = pick(['책', '멜론', '호박', '가방', '사전']), f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`${J(th, '을', '를')} 저울에 올려 무게를 재었어요. 저울의 큰 눈금 한 칸은 1kg이고, 큰 눈금 한 칸은 작은 눈금 10칸으로 똑같이 나뉘어 있어요.\n저울의 바늘이 ${k}kg 눈금에서 작은 눈금 ${n}칸을 더 간 곳을 가리켜요.\n${th}의 무게: ㉠kg ㉡g\n㉠과 ㉡에 알맞은 수를 바르게 나열한 것은 어느 것일까요?`, f(k, n * 100), shuffle([f(k, n * 10), f(k * 10, n * 10), f(k * 10, n * 100), f(k * 100, n * 10), f(k, n)]),
        `1kg이 작은 눈금 10칸이므로 작은 눈금 한 칸은 100g이에요. 바늘이 ${k}kg에서 ${n}칸 더 간 곳을 가리키므로 ${kg(k, n * 100)}이에요.`); },
    24: () => { const hv = Math.random() < 0.7, ok = pick(hv ? HEAVY : LIGHT), w = sample(hv ? LIGHT : HEAVY, 3);
      return mk(`다음 중 1kg보다 ${hv ? '무거운' : '가벼운'} 것은 어느 것일까요?`, ok, w, hv ? `${w.slice(0, 2).join(', ')}, ${J(w[2], '은', '는')} 1kg보다 가벼워서 g 단위를 사용해요. 1kg보다 무거운 것은 ${Y(ok)}.` : `${w.slice(0, 2).join(', ')}, ${J(w[2], '은', '는')} 1kg보다 무거워요. 1kg보다 가벼운 것은 ${Y(ok)}.`); },
    25: () => { const k = Math.random() < 0.7, ok = pick(k ? KGS : GS), w = sample(k ? GS : KGS, 3);
      return mk(`다음 중 ${k ? 'kg' : 'g'}으로 나타내기에 알맞은 것은 어느 것일까요?`, ok, w, k ? `${ok}는 1kg보다 무거워서 kg으로 나타내기에 알맞아요. 나머지는 1kg보다 가벼워서 g으로 나타내요.` : `${ok}는 1kg보다 가벼워서 g으로 나타내기에 알맞아요. 나머지는 1kg보다 무거워서 kg으로 나타내요.`); },
    26: () => { const [what, lo, hi, step, u] = pick([['냉장고 1대의 무게', 70, 95, 1, 'kg'], ['세탁기 1대의 무게', 60, 80, 1, 'kg'], ['수박 1통의 무게', 5, 8, 1, 'kg'], ['자전거 1대의 무게', 10, 15, 1, 'kg'],
        ['달걀 1개의 무게', 10, 12, 5, 'g'], ['연필 1자루의 무게', 5, 7, 1, 'g'], ['사과 1개의 무게', 25, 30, 10, 'g'], ['지우개 1개의 무게', 2, 3, 10, 'g'],
        ['트럭 1대의 무게', 3, 8, 1, 't'], ['코끼리 1마리의 무게', 4, 6, 1, 't'], ['버스 1대의 무게', 10, 13, 1, 't']]), n = R(lo, hi) * step;
      return mk(`「${what}는 약 ${n} □입니다.」\n□ 안에 알맞은 단위는 어느 것일까요?`, u, [...['g', 'kg', 't'].filter(v => v !== u), pick(['L', 'mL', 'cm', 'm'])], `1kg = 1000g, 1t = 1000kg이에요. ${what}는 약 ${n}${u}이에요.`); },
    27: () => { const a = R(1, 5), c = R(1, 5), b = R(2, 9), d = R(11 - b, 9), A = a + c + 1, B = (b + d) * 100 - 1000;
      return mk(`${kg(a, b * 100)} + ${kg(c, d * 100)}\n무게의 합은 얼마일까요?`, kg(A, B), wr(A, B, kg, [[A - 1, B]]),
        `g은 g끼리, kg은 kg끼리 더해요. ${b * 100}g + ${d * 100}g = ${(b + d) * 100}g이므로 1000g을 1kg으로 받아올림하면 ${kg(A, B)}이에요.`); },
    28: () => { const nm = sample(NAMES, 4), bad = R(0, 3);
      const rows = nm.map((n, i) => { const carry = i === bad || Math.random() < 0.5, a = R(1, 5), c = R(1, 4), b = carry ? R(2, 9) : R(1, 7), d = carry ? R(11 - b, 9) : R(1, 8 - b), A = a + c + (carry ? 1 : 0), B = (b + d) * 100 - (carry ? 1000 : 0);
        return { n, ex: `${kg(a, b * 100)} + ${kg(c, d * 100)}`, A, B, gs: (b + d) * 100, shown: kg(i === bad ? A - 1 : A, B) }; }), r = rows[bad];
      return mk(`${rows.map(x => `${x.n}: ${x.ex} = ${x.shown}`).join('\n')}\n잘못 계산한 친구는 누구일까요?`, r.n, nm,
        `g끼리의 합이 ${r.gs}g이므로 1000g을 1kg으로 받아올림해야 해요. ${r.ex} = ${kg(r.A, r.B)}이므로 잘못 계산한 친구는 ${Y(r.n)}.`); },
    29: () => { const [h, lo, hi] = pick([['자전거', 7, 12], ['수박', 5, 8], ['책가방', 3, 5], ['의자', 4, 6]]), l = pick(['노트북', '멜론', '국어사전', '주전자', '파인애플']);
      const a = R(lo, hi), c = R(1, 2), b = R(2, 9), d = R(1, b - 1), ra = a - c, rb = (b - d) * 100;
      return mk(`${h}: ${kg(a, b * 100)}\n${l}: ${kg(c, d * 100)}\n두 물건의 무게의 차는 몇 kg 몇 g일까요?`, kg(ra, rb), wr(ra, rb, kg), `(두 물건의 무게의 차) = ${kg(a, b * 100)} − ${kg(c, d * 100)} = ${kg(ra, rb)}이에요.`); },
    30: () => { const [crop, did, adj] = pick([['감자', '캤어요', '캔'], ['고구마', '캤어요', '캔'], ['밤', '주웠어요', '주운'], ['귤', '땄어요', '딴'], ['사과', '땄어요', '딴'], ['딸기', '땄어요', '딴']]), [n1, n2] = sample(NAMES, 2);
      const a = R(3, 9), c = R(1, a - 1), b = R(2, 9), d = R(1, b - 1), ra = a - c, rb = (b - d) * 100;
      return mk(`${J(crop, '을', '를')} ${J(n1, '은', '는')} ${kg(a, b * 100)}, ${J(n2, '은', '는')} ${kg(c, d * 100)} ${did}. ${J(n1, '이', '가')} ${adj} ${crop}의 무게는 ${J(n2, '이', '가')} ${adj} ${crop}의 무게보다 얼마나 더 무거울까요?`, kg(ra, rb), wr(ra, rb, kg),
        `(${J(n1, '이', '가')} ${adj} ${crop}의 무게) − (${J(n2, '이', '가')} ${adj} ${crop}의 무게) = ${kg(a, b * 100)} − ${kg(c, d * 100)} = ${kg(ra, rb)}이에요.`); }
  };
  // ================= 그림으로 내는 유형 (원본 학습지가 그림 문제인 것) =================
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const WAT = '#8fd0f5', nums = s => String(s).split('_').map(Number);
  const rc = (x, y, w, h, fill, sw = 2, rx = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" stroke="${OL}" stroke-width="${sw}"/>`;
  const ln = (d, col = OL, sw = 2, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const lab = (x, y, s, size = 10) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${OL}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
  // 유리 그릇 한 개: 왼쪽 x, 바닥 yb, 너비 w, 높이 H, 물의 높이 lv(px)
  const glass = (x, yb, w, H, lv) => `<path d="M${f1(x)} ${f1(yb - lv)} V${f1(yb - 5)} q0 5 5 5 H${f1(x + w - 5)} q5 0 5 -5 V${f1(yb - lv)} Z" fill="${WAT}"/>` + ln(`M${f1(x)} ${f1(yb - lv)} H${f1(x + w)}`, '#2f7fe0', 1.6)
    + ln(`M${f1(x)} ${f1(yb - H)} V${f1(yb - 5)} q0 5 5 5 H${f1(x + w - 5)} q5 0 5 -5 V${f1(yb - H)}`, OL, 2.4);
  // 모양과 크기가 같은 그릇 4개 (가~라)와 물의 높이. hs: '3_1_6_4' (한 칸 = 10)
  FIG.add('g325_cups', hs => svg(260, 120, nums(hs).map((h, i) => glass(18 + i * 62, 94, 40, 80, h * 10) + txt(38 + i * 62, 114, GA[i], 15)).join(''), 'wide'));
  // 병에 가득 채운 물을 같은 그릇에 옮겨 담기. ls: 이름 '가_나_다_라', hs: 물의 높이 '2_5_7_3' (병도 들이가 많을수록 크게 그려요)
  FIG.add('g325_pour', (ls, hs) => { const L = String(ls).split('_'), b = nums(hs).map((h, i) => { const cx = 35 + i * 67, bh = 14 + h * 3, y0 = 76 - bh;
    return txt(cx, 14, L[i], 13) + `<path d="M${cx - 4} ${y0 - 9} V${y0 - 3} L${cx - 11} ${y0 + 3} V74 q0 2 2 2 H${cx + 9} q2 0 2 -2 V${y0 + 3} L${cx + 4} ${y0 - 3} V${y0 - 9} Z" fill="#eef8fe" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>` + rc(cx - 5.5, y0 - 13, 11, 4.5, '#f59e2b', 1.6, 1.5)
      + ln(`M${cx} 81 V92 M${cx - 5} 88 L${cx} 93 L${cx + 5} 88`, '#e5484d', 2.4) + glass(cx - 22, 172, 44, 74, h * 8); }).join('');
    return svg(270, 178, b, 'wide'); });
  // 겉에 들이가 적힌 통. k: 0 우유갑, 1 뚜껑 있는 통, 2 둥근 통, 3 손잡이 병
  FIG.add('g325_tong', (k, v) => { const p = (d, fill) => `<path d="${d}" fill="${fill}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`;
    const body = [p('M28 44 L50 14 H100 L122 44 V106 H28 Z', '#fff') + ln('M28 44 H122 M50 14 V8 H100 V14', OL, 2.2), rc(24, 34, 102, 74, '#fff7e0', 2.4, 8) + rc(46, 16, 58, 18, '#f59e2b', 2.4, 4),
      p('M22 34 V96 A53 12 0 0 0 128 96 V34 Z', '#eaf7ee') + `<ellipse cx="75" cy="34" rx="53" ry="12" fill="#cfe9d6" stroke="${OL}" stroke-width="2.4"/>`,
      p('M58 8 H88 V24 L122 42 V106 H26 V42 L58 24 Z', '#eef8fe') + rc(56, 4, 34, 8, '#2f7fe0', 2, 2)][+k % 4];
    return svg(150, 118, body + txt(75, 84, `${v}mL`, 21), 'wide'); });
  // 들이의 뺄셈 그림: 1L 띠(10칸) a개와 b mL 띠 − 1L 띠 c개와 d mL 띠
  FIG.add('g325_lbar', (a, b, c, d) => { const strip = (x, y, w, k, s) => { let g = ''; for (let i = 1; i < 10; i++) g += `M${f1(x + i * w / 10)} ${y} v16 `;
      return rc(x, y, w, 16, '#fff', 0, 0) + `<rect x="${f1(x)}" y="${y}" width="${f1(w * k / 10)}" height="16" fill="${WAT}"/>` + ln(g, '#5a93cf', 0.8) + `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="16" fill="none" stroke="${OL}" stroke-width="1.6"/>` + lab(x + w / 2, y + 12, s, 10.5); };
    const group = (y, n, m) => { const rows = Math.ceil(n / 3), h = rows * 21 + 9; let g = rc(4, y, 252, h, '#fffdf6', 1.6, 8);
      for (let i = 0; i < n; i++) g += strip(12 + (i % 3) * 58, y + 7 + Math.floor(i / 3) * 21, 52, 10, '1L');
      return [g + strip(190, y + 7, 58, m / 100, `${m}mL`), h]; };
    const [g1, h1] = group(3, +a, +b), y2 = 3 + h1 + 24, [g2, h2] = group(y2, +c, +d);
    return svg(260, y2 + h2 + 3, g1 + `<circle cx="130" cy="${y2 - 12}" r="8.500" fill="#fde2e2" stroke="${OL}" stroke-width="1.6"/>` + ln(`M125 ${y2 - 12} H135`, OL, 2.4) + g2, 'wide'); });
  // 양팔저울: 왼쪽 물건 l, 오른쪽 물건 r, t: L(왼쪽이 내려감)·R(오른쪽이 내려감)
  FIG.add('g325_bal', (l, r, t) => { const s = t === 'L' ? -1 : 1, cx = 130, py = 34, dx = 78, dy = 17 * s, col = ['#ffd9a8', '#c9ecc0'];
    const pan = (x, y, name, c) => { const w = Math.max(44, [...name].length * 11 + 12), py2 = y + 50;
      return ln(`M${x} ${y} L${x - 36} ${py2} M${x} ${y} L${x + 36} ${py2}`, OL, 1.6) + rc(x - w / 2, py2 - 25, w, 24, c, 2, 6) + txt(x, py2 - 8, name, 12)
        + `<path d="M${x - 39} ${py2} H${x + 39} Q${x + 30} ${py2 + 11} ${x} ${py2 + 11} Q${x - 30} ${py2 + 11} ${x - 39} ${py2} Z" fill="#c9d0d6" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`; };
    return svg(260, 166, `<path d="M${cx - 34} 160 H${cx + 34} L${cx + 22} 148 H${cx - 22} Z" fill="#b98f58" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>` + rc(cx - 4, py, 8, 114, '#d6b17c', 2.2)
      + ln(`M${cx - dx} ${py - dy} L${cx + dx} ${py + dy}`, OL, 7) + ln(`M${cx - dx} ${py - dy} L${cx + dx} ${py + dy}`, '#e8cfa3', 3.4) + `<circle cx="${cx}" cy="${py}" r="6.500" fill="#f59e2b" stroke="${OL}" stroke-width="2"/>`
      + pan(cx - dx, py - dy, l, col[0]) + pan(cx + dx, py + dy, r, col[1]), 'big'); });
  // 눈금 저울: 한 바퀴 4kg, 큰 눈금 1kg(작은 눈금 10칸), 바늘은 k kg에서 작은 눈금 n칸 더 간 곳
  FIG.add('g325_dial', (k, n, name) => { const cx = 110, cy = 116, r = 54, v = +k * 10 + +n, P = (deg, rr) => { const a = (deg - 90) * Math.PI / 180; return [f1(cx + rr * Math.cos(a)), f1(cy + rr * Math.sin(a))]; };
    let t1 = '', t2 = ''; for (let i = 0; i < 40; i++) { const [x1, y1] = P(i * 9, r), [x2, y2] = P(i * 9, r - (i % 10 === 0 ? 12 : i % 5 === 0 ? 9 : 5)); if (i % 5 === 0) t1 += `M${x1} ${y1} L${x2} ${y2} `; else t2 += `M${x1} ${y1} L${x2} ${y2} `; }
    const w = [...name].length * 12 + 16, [nx, ny] = P(v * 9, r - 3), [bx, by] = P(v * 9 + 180, 9);
    return svg(220, 200, rc(110 - w / 2, 3, w, 22, '#ffd9a8', 2, 6) + txt(110, 19, name, 12) + rc(48, 25, 124, 7, '#c9d0d6', 2, 3) + rc(98, 32, 24, 12, '#c9d0d6', 2)
      + `<circle cx="${cx}" cy="${cy}" r="80" fill="#f3b6cf" stroke="${OL}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="2"/>` + ln(t1, OL, 1.8) + ln(t2, OL, 1)
      + txt(cx, cy - r - 7, '0', 13) + txt(cx + r + 14, cy + 4, '1kg', 11) + txt(cx, cy + r + 17, '2kg', 11) + txt(cx - r - 14, cy + 4, '3kg', 11)
      + ln(`M${bx} ${by} L${nx} ${ny}`, '#e5484d', 2.6) + `<circle cx="${cx}" cy="${cy}" r="4.500" fill="${OL}"/>`, 'big'); });

  const waterF = most => () => { const hs = sample(range(1, 7), 4), best = (most ? Math.max : Math.min)(...hs), ans = GA[hs.indexOf(best)], cup = pick(['그릇', '컵', '유리병', '물통']);
    return mk(`모양과 크기가 같은 ${cup} 4개에 물을 담았어요.\n${fg('g325_cups', hs.join('_'))}\n물의 양이 가장 ${most ? '많은' : '적은'} ${J(cup, '은', '는')} 어느 것일까요?`, ans, GA.filter(v => v !== ans),
      `${cup}의 모양과 크기가 같으므로 물의 높이가 ${most ? '높을' : '낮을'}수록 물의 양이 ${most ? '많아요' : '적어요'}. 물의 높이가 가장 ${most ? '높은' : '낮은'} 것은 ${Y(ans)}.`); };
  Object.assign(T, {
    1: waterF(false), 2: waterF(true),
    3: () => { const hs = sample(range(2, 8), 4), best = Math.max(...hs), ans = `병 ${GA[hs.indexOf(best)]}`;
      return mk(`병 가, 나, 다, 라에 물을 가득 채운 뒤, 모양과 크기가 같은 그릇에 각각 모두 옮겨 담았어요.\n${fg('g325_pour', GA.join('_'), hs.join('_'))}\n들이가 가장 많은 병은 어느 것일까요?`, ans, GA.map(g => `병 ${g}`),
        `모양과 크기가 같은 그릇에 옮겨 담았으므로 물의 높이가 높을수록 들이가 많아요. 옮겨 담은 물의 높이가 가장 높은 ${ans}의 들이가 가장 많아요.`); },
    4: () => { const cs = sample(['우유병', '주스병', '물병', '꿀병', '간장병', '식초병', '음료수병'], 4), hs = sample(range(2, 8), 4), best = Math.min(...hs), ans = cs[hs.indexOf(best)];
      return mk(`${cs.slice(0, 3).join(', ')}, ${cs[3]}에 물을 가득 채운 뒤, 모양과 크기가 같은 그릇에 각각 모두 옮겨 담았어요.\n${fg('g325_pour', cs.join('_'), hs.join('_'))}\n들이가 가장 적은 것은 어느 것일까요?`, ans, cs,
        `모양과 크기가 같은 그릇에 옮겨 담았으므로 물의 높이를 비교해요. 옮겨 담은 물의 높이가 가장 낮은 ${ans}의 들이가 가장 적어요.`); },
    7: () => { const n = R(1, 5), ks = shuffle([0, 1, 2, 3]), ok = n * 1000;
      const ws = sample([n * 100, n * 10, (n + 1) * 1000, n * 1000 + 500, n * 100 + 50, (n + 5) * 100], 3);
      return mk(`여러 가지 통의 겉에 들이가 적혀 있어요. 다음 중 들이가 ${n}L인 것은 어느 것일까요?`, fg('g325_tong', ks[0], ok), ws.map((v, i) => fg('g325_tong', ks[i + 1], v)), `1L = 1000mL이므로 ${ok}mL는 ${n}L와 같아요. 들이가 ${n}L인 것은 ${ok}mL라고 적힌 통이에요.`); },
    16: () => { const { a, b, c, d, ra, rb } = borrow(), f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`들이의 뺄셈을 하려고 해요. 그림을 보고 ㉠과 ㉡에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?\n${fg('g325_lbar', a, b, c, d)}\n   ${lm(a, b)}\n− ${lm(c, d)}\n= ㉠L ㉡mL`, f(ra, rb), wr(ra, rb, f, [[a - c, d - b], [a - c, rb], [ra, d - b]]),
        `mL끼리 뺄 수 없으므로 1L를 1000mL로 받아내림해요. ${1000 + b}mL − ${d}mL = ${rb}mL, ${a - 1}L − ${c}L = ${ra}L이므로 ${Y(f(ra, rb))}.`); },
    19: () => { const [x, y] = sample(['장난감 기차', '신발', '필통', '가위', '풀', '귤', '사과', '야구공', '인형', '물병', '동화책', '컵'], 2), hv = pick([x, y]), lt = hv === x ? y : x, askH = Math.random() < 0.7, ans = askH ? hv : lt;
      return mk(`${J(x, '과', '와')} ${J(y, '을', '를')} 양팔저울의 양쪽 접시에 각각 1개씩 올려놓았어요.\n${fg('g325_bal', x, y, hv === x ? 'L' : 'R')}\n${J(x, '과', '와')} ${y} 중 더 ${askH ? '무거운' : '가벼운'} 것은 어느 것일까요?`, ans, [askH ? lt : hv, '두 물건의 무게가 같아요', '저울로는 알 수 없어요'],
        `양팔저울은 무거운 쪽이 아래로 내려가요. ${hv} 쪽 접시가 내려갔으므로 ${askH ? `더 무거운 것은 ${Y(hv)}` : `${J(hv, '이', '가')} 더 무겁고, 더 가벼운 것은 ${Y(lt)}`}.`); },
    23: () => { const k = R(1, 3), n = R(1, 9), th = pick(['책', '멜론', '호박', '가방', '사전']), f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`${J(th, '을', '를')} 저울에 올려 무게를 재었어요.\n${fg('g325_dial', k, n, th)}\n${th}의 무게: ㉠kg ㉡g\n㉠과 ㉡에 알맞은 수를 바르게 나열한 것은 어느 것일까요?`, f(k, n * 100), shuffle([f(k, n * 10), f(k * 10, n * 10), f(k * 10, n * 100), f(k * 100, n * 10), f(k, n)]),
        `저울에서 1kg이 작은 눈금 10칸이므로 작은 눈금 한 칸은 100g이에요. 바늘이 ${k}kg에서 작은 눈금 ${n}칸을 더 간 곳을 가리키므로 ${kg(k, n * 100)}이에요.`); }
  });
  const META = { 1: ['직접 들이 비교하기', 93], 2: ['직접 들이 비교하기', 95], 3: ['간접 들이 비교하기', 92], 4: ['간접 들이 비교하기', 87], 5: ['여러 가지 방법으로 들이 비교하기', 71], 6: ['들이의 단위', 93], 7: ['들이의 단위', 93], 8: ['몇 L 몇 mL 알아보기', 83], 9: ['몇 L 몇 mL 알아보기', 94], 10: ['들이 어림하기', 96],
    11: ['들이 어림하기', 94], 12: ['알맞은 들이 단위 사용하기', 80], 13: ['들이의 덧셈', 86], 14: ['들이의 덧셈의 실생활 문제 해결하기', 88], 15: ['들이의 뺄셈', 84], 16: ['들이의 뺄셈', 86], 17: ['들이의 덧셈과 뺄셈', 80], 18: ['직접 무게 비교하기', 86], 19: ['직접 무게 비교하기', 94], 20: ['여러 가지 방법으로 무게 비교하기', 92],
    21: ['무게의 단위', 88], 22: ['몇 kg 몇 g 알아보기', 84], 23: ['저울의 눈금 읽기', 83], 24: ['무게 어림하기', 94], 25: ['알맞은 무게 단위 사용하기', 77], 26: ['알맞은 무게 단위 사용하기', 79], 27: ['무게의 덧셈', 92], 28: ['무게의 덧셈', 84], 29: ['무게의 뺄셈', 94], 30: ['무게의 뺄셈의 실생활 문제 해결하기', 86] };
  return C.unit({ unit: '들이와 무게', key: '3-2-4', max: 10000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_2_5;
