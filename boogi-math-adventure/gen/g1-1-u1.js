// 스쿨 go 문제 생성기 — 초1 1학기 1단원 「9까지의 수」 (22개정)
// 출처: 스쿨플랫 학습지 「초1 9까지의 수 · 1, 2, 3, 4, 5 알아보기 ~ 9까지 수의 활용」 대표 문제 30개를 유형별 틀로 바꿨어요.
// 부를 때마다 수·사물·이름이 바뀌어요. 모든 수는 0~9 안에서만 나와요 (음수·분수·소수 없음).
// 결과: { id, type, diff: '하'|'중', q, c: [보기 4개], a: 정답 번호(0~3), e: 해설 }
// 난이도: 원본 정답률 80% 이상 = 하, 80% 미만 = 중
const GEN_1_1_1 = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[R(0, arr.length - 1)];
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const SINO = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
  const COUNT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'];   // 한 개, 두 개 …
  const ORD = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
  const BAT = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0];   // 숫자를 읽었을 때 받침이 있는지 (영 일 이 삼 사 오 육 칠 팔 구)
  const hasBat = w => { const s = String(w), ch = s[s.length - 1]; if (/\d/.test(ch)) return !!BAT[+ch]; const c = ch.charCodeAt(0); return c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 > 0 : false; };
  const J = (w, a, b) => `${w}${hasBat(w) ? a : b}`;   // J('사과', '은', '는') → 사과는
  const Y = w => J(w, '이에요', '예요');   // 4예요 / 3이에요
  const NAMES = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '부기', '송이', '달이', '로키', '샌디'];
  const THINGS = [{ n: '사과', e: '🍎', u: '개' }, { n: '귤', e: '🍊', u: '개' }, { n: '야구공', e: '⚾', u: '개' }, { n: '자동차', e: '🚗', u: '대' }, { n: '자전거', e: '🚲', u: '대' },
    { n: '당근', e: '🥕', u: '개' }, { n: '도토리', e: '🌰', u: '개' }, { n: '쿠키', e: '🍪', u: '개' }, { n: '풍선', e: '🎈', u: '개' }, { n: '연필', e: '✏️', u: '자루' }, { n: '별', e: '⭐', u: '개' }, { n: '꽃', e: '🌷', u: '송이' }];
  const ANIMALS = [{ n: '고양이', e: '🐱' }, { n: '벌', e: '🐝' }, { n: '참새', e: '🐦' }, { n: '나비', e: '🦋' }, { n: '다람쥐', e: '🐿️' }, { n: '토끼', e: '🐰' }, { n: '거북', e: '🐢' }, { n: '강아지', e: '🐶' }];
  const BEADS = [{ n: '빨간색', e: '🔴' }, { n: '노란색', e: '🟡' }, { n: '파란색', e: '🔵' }, { n: '초록색', e: '🟢' }, { n: '보라색', e: '🟣' }, { n: '검은색', e: '⚫' }, { n: '주황색', e: '🟠' }];
  const rep = (e, n) => n ? Array(n).fill(e).join('') : '(없음)';
  const clamp = v => Math.max(0, Math.min(9, v));
  // 정답 1개 + 오답 후보에서 겹치지 않는 3개를 골라 섞어요
  const mk = (q, ans, wrongs, e) => {
    const A = String(ans), W = [...new Set(wrongs.map(String))].filter(w => w !== A).slice(0, 3);
    if (W.length < 3) throw new Error('오답이 모자라요: ' + q);
    const c = shuffle([A, ...W]);
    return { q, c, a: c.indexOf(A), e };
  };
  const near = (n, lo = 0, hi = 9) => shuffle([n - 1, n + 1, n - 2, n + 2, n + 3, n - 3].filter(v => v >= lo && v <= hi));   // 가까운 수부터 오답 후보

  const T = {
    // 01 | 1부터 5까지의 수 알아보기
    1: () => { const n = R(1, 5), forms = k => [rep('○', k), NATIVE[k], SINO[k]], fi = R(0, 2), o = shuffle([1, 2, 3, 4, 5].filter(v => v !== n));
      return mk(`다음 중 ${n}인 것은 어느 것일까요?`, forms(n)[fi], [forms(o[0])[(fi + 1) % 3], forms(o[1])[(fi + 2) % 3], forms(o[2])[fi]], `${J(n, '은', '는')} ${rep('○', n)} → ${NATIVE[n]} → ${J(SINO[n], '이라고', '라고')} 나타내요.`); },
    // 02 | 1부터 5까지의 수 알아보기
    2: () => { const n = R(1, 5), nm = pick(NAMES), t = pick(THINGS);
      return mk(`${J(nm, '은', '는')} ${J(t.n, '을', '를')} ${COUNT[n]} ${t.u} 가지고 있어요. 바르게 나타낸 것은 어느 것일까요?`, rep(t.e, n), near(n, 1, 6).map(v => rep(t.e, v)), `${COUNT[n]} ${t.u}는 수로 ${Y(n)}. ${t.e}가 ${n}개인 것을 찾아요.`); },
    // 03 | 1부터 5까지의 수만큼 나타내기
    3: () => { const n = R(1, 5), t = pick(THINGS);
      return mk(`${rep(t.e, n)}\n${t.n}의 수만큼 ○를 그리려고 해요. 알맞게 그린 것은 어느 것일까요?`, rep('○', n), near(n, 1, 7).map(v => rep('○', v)), `${J(t.n, '을', '를')} 하나씩 세면 ${Y(n)}. ○를 ${n}개 그린 것을 찾아요.`); },
    // 04 | 1부터 5까지의 수 쓰기 (원본은 숫자 쓰는 순서 그림 → 수를 숫자로 쓰는 문제로 바꿈)
    4: () => { const n = R(1, 5), t = pick(THINGS);
      return mk(`${rep(t.e, n)}\n${t.n}의 수를 숫자로 바르게 쓴 것은 어느 것일까요?`, n, near(n, 0, 9), `하나씩 세면 ${NATIVE[n]}, 숫자로 ${J(n, '이라고', '라고')} 써요.`); },
    // 05 | 1부터 5까지의 수 쓰기
    5: () => { const n = R(1, 5), t = pick(THINGS);
      return mk(`${rep(t.e, n)}\n${J(t.n, '은', '는')} 몇 ${t.u}일까요?`, `${n}${t.u}`, near(n, 1, 9).map(v => `${v}${t.u}`), `하나씩 짚으며 ${Array.from({ length: n }, (_, i) => NATIVE[i + 1]).join(', ')}! 하고 세어 봐요. 모두 ${n}${Y(t.u)}.`); },
    // 06 | 6부터 9까지의 수 쓰기
    6: () => { const n = R(6, 9), t = pick(THINGS);
      return mk(`${rep(t.e, n)}\n그림을 세어 보고, □ 안에 알맞은 수를 고르세요.`, n, near(n, 3, 9), `그림의 수를 세어 보면 ${Y(n)}.`); },
    // 07 | 6부터 9까지의 수 쓰기
    7: () => { const n = R(6, 9), t = pick(THINGS);
      return mk(`${rep(t.e, n)}\n${t.n}의 수를 세어 빈칸에 쓸 때 알맞은 수는 어느 것일까요?`, n, near(n, 4, 9), `손으로 짚어 가며 하나, 둘, 셋 … 으로 세면 ${J(t.n, '은', '는')} 모두 ${n}${Y(t.u)}.`); },
    // 08 | 6부터 9까지의 수를 세기 (부분 또는 전체의 수 세기)
    8: () => { const n = R(6, 9), a = R(2, n - 2), [c1, c2] = sample(BEADS, 2), row = shuffle([...Array(a).fill(c1.e), ...Array(n - a).fill(c2.e)]).join('');
      return mk(`${row}\n색깔에 상관없이 구슬의 수를 세어 보고, 알맞은 수를 고르세요.`, n, [a, n - a, ...near(n, 2, 9)], `${c1.n} ${a}개와 ${c2.n} ${n - a}개를 모두 세면 ${Y(n)}.`); },
    // 09 | 6부터 9까지의 수를 세기 (부분 또는 전체의 수 세기)
    9: () => { const t = pick(THINGS), n = R(7, 9), m = R(5, n - 1), left = n - m;
      return mk(`${rep(t.e, n)}\n${J(t.n, '을', '를')} ${m}${t.u}만큼 묶으면, 묶지 않은 ${J(t.n, '은', '는')} 몇 ${t.u}일까요?`, `${left}${t.u}`, [m, n, left + 1, left - 1, left + 2].filter(v => v >= 0 && v <= 9).map(v => `${v}${t.u}`), `${J(t.n, '은', '는')} 모두 ${n}${Y(t.u)}. ${m}${J(t.u, '을', '를')} 묶으면 묶지 않은 것은 ${left}${Y(t.u)}.`); },
    // 10 | 몇째 알아보기
    10: () => { const s = R(1, 6), seq = k => [0, 1, 2, 3].map(i => ORD[k + i]), ok = seq(s), skip = [ORD[s], ORD[s + 2], ORD[s + 3], ORD[Math.min(9, s + 4)] || ORD[9]];
      const sw = [ok[0], ok[2], ok[1], ok[3]], rev = ok.slice().reverse(), rpt = [ok[0], ok[1], ok[1], ok[2]];
      return mk('순서를 바르게 나타낸 것은 어느 것일까요?', ok.join(' - '), shuffle([skip, sw, rev, rpt]).map(x => x.join(' - ')), `${ok[0]} 다음에는 ${ok[1]}, ${ok[2]}, ${ok[3]}의 순서로 와요.`); },
    // 11 | 순서를 수로 나타내기
    11: () => { const n = R(1, 9);
      return mk(`수 ${J(n, '과', '와')} 관계있는 순서는 어느 것일까요?`, ORD[n], near(n, 1, 9).map(v => ORD[v]), `수의 순서를 차례로 쓰면 ${J(n, '은', '는')} ${Y(ORD[n])}.`); },
    // 12 | 기준을 넣어 순서 알아보기
    12: () => { const row = sample(ANIMALS, 5), right = Math.random() < 0.4, k = R(1, 5), idx = right ? 5 - k : k - 1, side = right ? '오른쪽' : '왼쪽';
      return mk(`${row.map(x => x.e).join(' ')}\n(${row.map(x => x.n).join(', ')})\n${side}에서 ${ORD[k]}에 놓여 있는 것은 어느 것일까요?`, row[idx].n, shuffle(row.filter((_, i) => i !== idx).map(x => x.n)), `${side}에서부터 첫째, 둘째 … 로 세면 ${ORD[k]}는 ${Y(row[idx].n)}.`); },
    // 13 | 기준을 넣어 순서 알아보기
    13: () => { const row = sample(NAMES, 5), right = Math.random() < 0.4, i = R(0, 4), k = right ? 5 - i : i + 1, side = right ? '오른쪽' : '왼쪽';
      return mk(`친구들이 ${row.join(' - ')} 순서로 서 있어요. ${J(row[i], '은', '는')} ${side}에서부터 몇째에 있을까요?`, ORD[k], [ORD[6 - k], ...near(k, 1, 5).map(v => ORD[v]), ORD[6]], `${side}에서부터 첫째, 둘째 … 로 세면 ${J(row[i], '은', '는')} ${Y(ORD[k])}.`); },
    // 14 | 수의 순서 알아보기 (둘째·다섯째 칸이 빈칸)
    14: () => { const s = R(0, 5), seq = [0, 1, 2, 3, 4].map(i => s + i), [x, y] = [seq[1], seq[4]];
      return mk(`${seq.map((v, i) => i === 1 || i === 4 ? '□' : v).join(' - ')}\n순서에 맞게 빈칸에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${x}, ${y}`, [`${clamp(x - 1)}, ${y}`, `${x}, ${clamp(y - 1)}`, `${clamp(x + 1)}, ${y}`, `${y}, ${x}`, `${clamp(x - 1)}, ${clamp(y - 1)}`], `${seq[0]} 다음의 수는 ${x}이고, ${seq[3]} 다음의 수는 ${Y(y)}.`); },
    // 15 | 수의 순서 알아보기 (셋째·다섯째 칸이 빈칸)
    15: () => { const s = R(0, 5), seq = [0, 1, 2, 3, 4].map(i => s + i), [x, y] = [seq[2], seq[4]];
      return mk(`${seq.map((v, i) => i === 2 || i === 4 ? '□' : v).join(' - ')}\n순서에 맞게 빈칸에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${x}, ${y}`, [`${clamp(x - 1)}, ${y}`, `${x}, ${clamp(y - 1)}`, `${clamp(x + 1)}, ${y}`, `${y}, ${x}`, `${clamp(x + 1)}, ${clamp(y - 1)}`], `${seq[1]} 다음의 수는 ${x}이고, ${seq[3]} 다음의 수는 ${Y(y)}.`); },
    // 16 | 몇째에 놓인 수 카드의 수 구하기
    16: () => { const from0 = Math.random() < 0.4, k = R(3, 9), ans = from0 ? k - 1 : k, st = from0 ? 0 : 1;
      return mk(`${st}에서 9까지의 수 카드를 ${st}부터 수의 순서대로 놓았어요. 이때 ${ORD[k]}에 놓인 수 카드의 수는 얼마일까요?`, ans, [from0 ? k : k - 1, ...near(ans, 0, 9)], `${st}부터 순서대로 놓으면 ${Array.from({ length: k }, (_, i) => st + i).join(', ')} … 이에요. ${ORD[k]}에 놓인 수는 ${Y(ans)}.`); },
    // 17 | 순서 사이에 있는 물건 알아보기
    17: () => { const a = R(0, 7), b = a + 2;
      return mk(`다음 중 ${J(a, '과', '와')} ${b} 사이의 수는 어느 것일까요?`, a + 1, [a, b, ...near(a + 1, 0, 9)], `수를 작은 순서대로 쓰면 ${a}, ${a + 1}, ${b}이므로 ${J(a, '과', '와')} ${b} 사이의 수는 ${Y(a + 1)}.`); },
    // 18 | 순서 사이에 있는 물건 알아보기
    18: () => { const row = sample(BEADS, 6), k = R(1, 4), mid = row[k];
      return mk(`${row.map(x => x.e).join(' ')}\n왼쪽에서부터 ${ORD[k]}와 ${ORD[k + 2]} 사이에 있는 구슬의 색은 어느 것일까요?`, mid.n, [row[k - 1].n, row[k + 1].n, ...shuffle(row.filter((_, i) => Math.abs(i - k) > 1).map(x => x.n))], `${ORD[k]}와 ${ORD[k + 2]} 사이에 있는 구슬은 ${ORD[k + 1]} 구슬이에요. 왼쪽에서 ${ORD[k + 1]}는 ${Y(mid.n)}.`); },
    // 19 | 아무것도 없는 것을 나타내는 수 알아보기
    19: () => { const s = R(0, 1), seq = [0, 1, 2, 3, 4].map(i => s + i), [x, y] = [seq[0], seq[2]];
      return mk(`${seq.map((v, i) => i === 0 || i === 2 ? '□' : v).join(' - ')}\n수를 순서대로 늘어놓았어요. 빈칸에 알맞은 수를 차례로 쓴 것은 어느 것일까요?`, `${x}, ${y}`, [`${x}, ${seq[1]}`, `${seq[1]}, ${seq[1]}`, `${y}, ${y}`, `${y}, ${seq[4] + 1}`, `${x + 1}, ${y + 1}`], `오른쪽으로 갈수록 1씩 커져요. ${seq[1]}보다 1만큼 더 작은 수는 ${x}, 1만큼 더 큰 수는 ${Y(y)}.`); },
    // 20 | 아무것도 없는 것을 수로 쓰기 (원본은 숫자 쓰는 순서 그림 → 0을 쓰는 상황 문제로 바꿈)
    20: () => { const n = R(2, 8), nm = pick(NAMES), t = pick([THINGS[0], THINGS[1], THINGS[7], THINGS[8]]);
      return mk(`접시에 ${t.n} ${n}${t.u}가 있었어요. ${J(nm, '이', '가')} ${n}${J(t.u, '을', '를')} 모두 가져갔어요. 접시에 남은 ${t.n}의 수를 쓰면 어느 것일까요?`, 0, [n, 1, n + 1, n - 1], `아무것도 없는 것을 수로 0이라 쓰고, '영'이라고 읽어요.`); },
    // 21 | 아무것도 없는 것을 수로 쓰기
    21: () => { const ok = `0이라 쓰고, '영'이라고 읽어요.`, bad = [`1이라 쓰고, '일'이라고 읽어요.`, `1이라 쓰고, '영'이라고 읽어요.`, `0이라 쓰고, '육'이라고 읽어요.`, `2라 쓰고, '이'라고 읽어요.`, `0이라 쓰고, '일'이라고 읽어요.`, `6이라 쓰고, '영'이라고 읽어요.`];
      return mk(`다음 중 '아무것도 없습니다.'를 나타내는 수에 대한 설명으로 옳은 것은 어느 것일까요?`, ok, shuffle(bad), `아무것도 없는 것은 0이라 쓰고, '영'이라고 읽어요.`); },
    // 22 | 많습니다, 적습니다
    22: () => { const [t1, t2] = sample(THINGS.slice(0, 9), 2), a = R(1, 9), b = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => Math.abs(v - a) >= 2)), more = a > b;
      return mk(`${t1.n} ${rep(t1.e, a)}\n${t2.n} ${rep(t2.e, b)}\n${J(t1.n, '은', '는')} ${t2.n}보다 □. □ 안에 알맞은 말은 무엇일까요?`, more ? '많습니다' : '적습니다', [more ? '적습니다' : '많습니다', '같습니다', more ? '1개 더 많습니다' : '1개 더 적습니다'], `${J(t1.n, '은', '는')} ${a}개, ${J(t2.n, '은', '는')} ${b}개예요. ${a}개는 ${b}개보다 ${more ? '많으' : '적으'}므로 ${J(t1.n, '은', '는')} ${t2.n}보다 ${more ? '많아요' : '적어요'}.`); },
    // 23 | 많습니다, 적습니다
    23: () => { const ts = sample(THINGS.slice(0, 9), 3), ns = sample([3, 4, 5, 6, 7, 8, 9], 3), mx = ns.indexOf(Math.max(...ns));
      return mk(`${ts.map((t, i) => `${t.n} ${rep(t.e, ns[i])}`).join('\n')}\n가장 많은 것은 어느 것일까요?`, ts[mx].n, [...ts.filter((_, i) => i !== mx).map(t => t.n), '모두 같아요'], `하나씩 짝 지어 보면 ${ts[mx].n}(${ns[mx]}개)가 남아요. 그래서 ${J(ts[mx].n, '이', '가')} 가장 많아요.`); },
    // 24 | 큽니다, 작습니다
    24: () => { const a = R(1, 9), b = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => Math.abs(v - a) >= 2)), big = a > b;
      return mk(`${rep('●', a)} (${a})\n${rep('●', b)} (${b})\n${J(a, '은', '는')} ${b}보다 □. □ 안에 알맞은 말은 무엇일까요?`, big ? '큽니다' : '작습니다', [big ? '작습니다' : '큽니다', '같습니다', big ? '1만큼 더 큽니다' : '1만큼 더 작습니다'], `바둑돌 ${a}개와 ${b}개를 하나씩 짝 지으면 ${big ? a : b}개인 쪽이 남아요. 그래서 ${J(a, '은', '는')} ${b}보다 ${big ? '커요' : '작아요'}.`); },
    // 25 | 수를 세어 두 수를 비교하기
    25: () => { let cards, k, cnt; do { cards = sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 6); k = R(2, 6); cnt = cards.filter(v => v > k).length; } while (cnt < 1 || cnt > 5);
      const big = cards.filter(v => v > k).sort((x, y) => x - y);
      return mk(`수 카드: ${cards.join('  ')}\n수 카드 중 ${k}보다 큰 수는 모두 몇 장일까요?`, `${cnt}장`, [6 - cnt, cnt + 1, cnt - 1, cnt + 2].filter(v => v >= 0 && v <= 6).map(v => `${v}장`), `${k}보다 큰 수는 ${big.join(', ')}(으)로 모두 ${cnt}장이에요.`); },
    // 26 | 수의 순서를 이용하여 두 수를 비교하기 (원본은 정답 2개 고르기 → 모두 고른 묶음 1개 고르기로 바꿈)
    26: () => { const s = R(1, 4), nums = [0, 1, 2, 3, 4, 5].map(i => s + i).filter(v => v <= 9), k = s + 2, ok = nums.filter(v => v < k);
      return mk(`수: ${shuffle(nums).join('  ')}\n${k}보다 작은 수를 모두 고른 것은 어느 것일까요?`, ok.join(', '), [[...ok, k].join(', '), nums.filter(v => v > k).slice(0, 2).join(', '), [ok[0]].join(', '), [ok[1], k].join(', ')], `수를 순서대로 썼을 때 ${k}보다 작은 수는 ${k}보다 앞에 있는 수예요. 그래서 ${Y(ok.join(', '))}.`); },
    // 27 | 가장 큰 수와 가장 작은 수 찾기
    27: () => { const ns = sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 4), so = ns.slice().sort((x, y) => x - y), [mn, m2, m3, mx] = so;
      return mk(`수: ${ns.join('   ')}\n가장 큰 수와 가장 작은 수를 차례로 쓴 것은 어느 것일까요?`, `${mx}, ${mn}`, [`${mn}, ${mx}`, `${mx}, ${m2}`, `${m3}, ${mn}`, `${m3}, ${m2}`], `수를 작은 순서대로 쓰면 ${Y(so.join(', '))}. 가장 큰 수는 ${mx}, 가장 작은 수는 ${Y(mn)}.`); },
    // 28 | 크기 비교 실생활 문제 해결하기
    28: () => { const nm = sample(NAMES, 3), ns = sample([2, 3, 4, 5, 6, 7, 8, 9], 3), t = pick([{ n: '구슬', u: '개' }, { n: '딱지', u: '장' }, { n: '사탕', u: '개' }, { n: '스티커', u: '장' }]), less = Math.random() < 0.5, target = less ? Math.min(...ns) : Math.max(...ns), i = ns.indexOf(target);
      return mk(`${nm.map((x, j) => `${J(x, '은', '는')} ${J(t.n, '을', '를')} ${ns[j]}${t.u}`).join(', ')} 가지고 있어요. 누가 ${J(t.n, '을', '를')} 가장 ${less ? '적게' : '많이'} 가지고 있을까요?`, nm[i], [...nm.filter((_, j) => j !== i), `세 사람이 가진 ${t.n} 수가 같아요.`], `${ns.join(', ')} 중에서 가장 ${less ? '작은' : '큰'} 수는 ${Y(target)}. 그래서 ${t.n} ${target}${J(t.u, '을', '를')} 가진 ${J(nm[i], '이', '가')} 가장 ${less ? '적게' : '많이'} 가지고 있어요.`); },
    // 29 | □ 안에 알맞은 수 구하기
    29: () => { const [p, q] = sample([2, 3, 4, 5, 6, 7], 2), m = Math.min(p, q), list = Array.from({ length: m }, (_, i) => i);
      return mk(`• ${J(p, '은', '는')} □보다 큽니다.\n• □은(는) ${q}보다 작습니다.\n0부터 9까지의 수 중에서 □ 안에 공통으로 들어갈 수 있는 수는 모두 몇 개일까요?`, `${m}개`, [Math.max(p, q), m - 1, m + 1, Math.max(p, q) - 1, m + 2].filter(v => v >= 1 && v <= 9).map(v => `${v}개`), `${p}보다 작은 수는 ${Array.from({ length: p }, (_, i) => i).join(', ')}, ${q}보다 작은 수는 ${Array.from({ length: q }, (_, i) => i).join(', ')}이에요. 공통으로 들어갈 수 있는 수는 ${list.join(', ')}(으)로 모두 ${m}개예요. (0도 세어요.)`); },
    // 30 | 조건을 만족하는 수 구하기
    30: () => { const [n1, n2] = sample(NAMES, 2), x = R(4, 7), k = R(2, Math.min(5, x)), ans = x - k;
      return mk(`${n1}: ${x - 3}보다 크고 ${x + 1}보다 작은 수를 뽑았어요. 또, 이 수는 ${x - 1}보다 크고 ${x + 2}보다 작아요.\n${n2}: ${J(n1, '이', '가')} 뽑은 수보다 ${k}만큼 더 작은 수를 뽑았어요.\n${J(n2, '이', '가')} 뽑은 수를 고르세요.`, ans, [x, k, ans + 1, ans - 1, x - 1, ans + 2].filter(v => v >= 0 && v <= 9), `${x - 3}보다 크고 ${x + 1}보다 작은 수는 ${x - 2}, ${x - 1}, ${x}이고, ${x - 1}보다 크고 ${x + 2}보다 작은 수는 ${x}, ${Y(x + 1)}. 그래서 ${J(n1, '이', '가')} 뽑은 수는 ${Y(x)}. ${J(n2, '이', '가')} 뽑은 수는 ${x}보다 ${k}만큼 더 작은 수인 ${Y(ans)}.`); }
  };
  // [유형 이름, 원본 정답률(%)]
  const META = { 1: ['1부터 5까지의 수 알아보기', 83], 2: ['1부터 5까지의 수 알아보기', 88], 3: ['1부터 5까지의 수만큼 나타내기', 78], 4: ['1부터 5까지의 수 쓰기', 76], 5: ['1부터 5까지의 수 쓰기', 83],
    6: ['6부터 9까지의 수 쓰기', 85], 7: ['6부터 9까지의 수 쓰기', 84], 8: ['6부터 9까지의 수를 세기', 81], 9: ['6부터 9까지의 수를 세기', 71], 10: ['몇째 알아보기', 90],
    11: ['순서를 수로 나타내기', 87], 12: ['기준을 넣어 순서 알아보기', 84], 13: ['기준을 넣어 순서 알아보기', 84], 14: ['수의 순서 알아보기', 88], 15: ['수의 순서 알아보기', 89],
    16: ['몇째에 놓인 수 카드의 수 구하기', 77], 17: ['순서 사이에 있는 물건 알아보기', 82], 18: ['순서 사이에 있는 물건 알아보기', 72], 19: ['아무것도 없는 것을 나타내는 수 알아보기', 78], 20: ['아무것도 없는 것을 수로 쓰기', 76],
    21: ['아무것도 없는 것을 수로 쓰기', 79], 22: ['많습니다, 적습니다', 91], 23: ['많습니다, 적습니다', 87], 24: ['큽니다, 작습니다', 86], 25: ['수를 세어 두 수를 비교하기', 67],
    26: ['수의 순서를 이용하여 두 수를 비교하기', 73], 27: ['가장 큰 수와 가장 작은 수 찾기', 70], 28: ['크기 비교 실생활 문제 해결하기', 74], 29: ['□ 안에 알맞은 수 구하기', 52], 30: ['조건을 만족하는 수 구하기', 59] };
  const ids = Object.keys(T).map(Number);
  const make = id => { const [type, rate] = META[id]; return { id, type, diff: rate >= 80 ? '하' : '중', ...T[id]() }; };
  const all = () => ids.map(make);
  // 게임용: 6묶음 × 2세트 (세트 = 같은 유형의 문제 2개: 본 문제 + 쌍둥이 문제). 앞 묶음일수록 쉬워요
  const BANDS = [[1, 2, 3, 4, 5], [6, 7, 8, 20, 21], [14, 15, 17, 23, 24], [10, 11, 12, 13, 22], [9, 16, 18, 19, 25], [26, 27, 28, 29, 30]];
  const strip = ({ q, c, a, e }) => ({ q, c, a, e });
  // prev: 지난번 유형 번호(6×2), keep: 유형을 그대로 둘 자리('묶음-세트', 예: 오답으로 남은 문제). 수는 부를 때마다 새로 뽑아요
  const stages = (prev, keep) => BANDS.map((b, bi) => { const old = (prev && prev[bi]) || [], held = k => !!(keep && keep.has(`${bi}-${k}`) && b.includes(old[k]));
    const ids = [null, null]; [0, 1].forEach(k => { if (held(k) && !ids.includes(old[k])) ids[k] = old[k]; });
    [0, 1].forEach(k => { if (ids[k] === null) ids[k] = pick(b.filter(v => !ids.includes(v))); });
    return ids.map(id => { const m = make(id); let t = make(id); for (let i = 0; i < 8 && t.q === m.q && t.c.join() === m.c.join(); i++) t = make(id); return { main: strip(m), twin: strip(t), gen: id }; }); });
  return { unit: '9까지의 수', key: '1-1-0', ids, make, all, stages, META };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_1_1_1;
