// 스쿨 go 문제 생성기 — 초1 1학기 2단원 「여러 가지 모양」 (22개정)
// 출처: 스쿨플랫 학습지 「초1 [1-1] 02. 여러 가지 모양」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 모두 그림 문제라서, 맨 아래 「그림으로 내는 유형」에서 물건·입체 모양·쌓은 모양을 그림으로 그려서 내요. 모양 이름은 📦 상자 모양 · 🛢️ 둥근 기둥 모양 · ⚽ 공 모양으로 써요. 수는 0~9 안에서만 나와요.
const GEN_1_1_2 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, rep, mk, near } = C;
  const SK = ['box', 'cyl', 'ball'];
  const S = { box: { n: '상자 모양', e: '📦' }, cyl: { n: '둥근 기둥 모양', e: '🛢️' }, ball: { n: '공 모양', e: '⚽' } };
  const lab = k => `${S[k].e} ${S[k].n}`;
  const RAW = {
    box: [['선물 상자', '🎁'], ['주사위', '🎲'], ['택배 상자', '📦'], ['동화책', '📕'], ['벽돌', '🧱'], ['각얼음', '🧊'], ['서랍장', '🗄️'], ['공구 상자', '🧰'], ['지우개'], ['냉장고'], ['휴지 상자'], ['구급상자'], ['과자 상자'], ['두부'], ['사전']],
    cyl: [['음료수 캔', '🥫'], ['두루마리 휴지', '🧻'], ['북', '🥁'], ['건전지', '🔋'], ['양초', '🕯️'], ['통조림'], ['딱풀'], ['감자칩 통'], ['분유 통'], ['참치 캔']],
    ball: [['축구공', '⚽'], ['농구공', '🏀'], ['야구공', '⚾'], ['배구공', '🏐'], ['테니스공', '🎾'], ['수박', '🍉'], ['오렌지', '🍊'], ['지구본', '🌍'], ['구슬', '🔮'], ['당구공', '🎱'], ['탁구공'], ['비치볼'], ['볼링공']]
  };
  const IT = {}; SK.forEach(k => { IT[k] = RAW[k].map(([n, e]) => ({ n, e, s: k })); });
  const show = x => x.e ? `${x.e} ${x.n}` : x.n;
  const small = k => IT[k].filter(x => !['냉장고', '서랍장'].includes(x.n));
  const others = s => shuffle(SK.filter(k => k !== s));
  // 모양이 s가 아닌 물건 n개 (두 모양이 모두 섞이게)
  const notOf = (s, n = 3) => { const [a, b] = others(s), k = R(1, n - 1); return shuffle([...sample(IT[a], k), ...sample(IT[b], n - k)]); };
  const why = xs => xs.map(x => `${J(x.n, '은', '는')} ${S[x.s].n}`).join(', ') + '이에요.';
  const L = '가나다라마';
  const listQ = xs => xs.map((x, i) => `${L[i]}: ${x.t || show(x)}`).join('\n');

  // 모양을 주고 물건 찾기
  const find = (s, qf) => () => { const ok = pick(IT[s]), w = notOf(s);
    return mk(qf(lab(s)), show(ok), w.map(show), `${J(ok.n, '은', '는')} ${lab(s)}이에요. ${why(w)}`); };
  // 모양의 특징을 말로 주고 물건 찾기
  const DESC = { box: ['뾰족한 부분과 평평한 부분이 있고, 둥근 부분은 없어요.', '평평한 부분으로만 둘러싸여 있고, 뾰족한 부분이 있어요.'],
    cyl: ['위와 아래는 평평하고, 옆은 둥글어요.', '평평한 부분도 있고 둥근 부분도 있어요. 뾰족한 부분은 없어요.'],
    ball: ['평평한 부분과 뾰족한 부분이 없고, 전체가 둥글어요.', '어느 쪽에서 보아도 동그랗고, 평평한 부분이 없어요.'] };
  const desc = s => () => { const ok = pick(IT[s]), w = notOf(s), d = pick(DESC[s]);
    return mk(`「${d}」\n설명과 같은 모양의 물건은 어느 것일까요?`, show(ok), w.map(show), `설명과 같은 모양은 ${lab(s)}이에요. ${J(ok.n, '은', '는')} ${S[s].n}이에요.`); };
  // 가~라 가운데 고르기
  const labelled = s => () => { const ok = pick(IT[s]), xs = shuffle([ok, ...notOf(s)]), i = xs.indexOf(ok);
    return mk(`${listQ(xs)}\n${lab(s)}으로 알맞은 것은 어느 것일까요?`, L[i], L.slice(0, 4).split('').filter((_, k) => k !== i), `${L[i]}의 ${J(ok.n, '이', '가')} ${lab(s)}이에요. ${why(xs.filter(x => x !== ok))}`); };
  // 정답 2개짜리 → 알맞게 짝 지은 것 고르기. xs: 물건들, good: 정답인지 가리는 함수
  const pairQ = (xs, good, tail, e) => { const idx = xs.map((_, i) => i), ok = idx.filter(i => good(xs[i])), f = p => p.map(i => L[i]).join(', ');
    const all = []; idx.forEach(i => idx.forEach(j => { if (i < j) all.push([i, j]); }));
    const one = shuffle(all.filter(p => p.filter(i => ok.includes(i)).length === 1)), none = shuffle(all.filter(p => p.every(i => !ok.includes(i))));
    return mk(`${listQ(xs)}\n${tail}`, f(ok), [...one.slice(0, 2), ...none, ...one.slice(2)].map(f), e(ok.map(i => xs[i]), f(ok))); };
  // 같은 모양끼리 모으기
  const same = s => () => { const [ref, ok] = sample(IT[s], 2), w = notOf(s);
    return mk(`${J(show(ref), '과', '와')} 같은 모양의 물건은 어느 것일까요?`, show(ok), w.map(show), `${J(ref.n, '은', '는')} ${lab(s)}이에요. ${J(ok.n, '도', '도')} ${S[s].n}이에요.`); };
  // 굴려 보기: 물건 고르기
  const roll = (s, q, e) => () => { const ok = pick(small(s)), w = notOf(s).filter(x => small(x.s).includes(x)); if (w.length < 3) return roll(s, q, e)();
    return mk(q, show(ok), w.map(show), `${J(ok.n, '은', '는')} ${lab(s)}이에요. ${e}`); };
  // 만든 모양
  const THING = ['로봇', '기차', '자동차', '성', '집', '케이크', '탑', '기린', '강아지', '비행기', '미끄럼틀', '의자'];
  const row = cnt => shuffle(SK.flatMap(k => Array(cnt[k] || 0).fill(S[k].e))).join(' ');
  const say = (cnt, ks) => ks.map(k => `${lab(k)} ${cnt[k]}개`);
  const ALLUSED = '세 모양을 모두 사용했어요';
  const unusedRow = () => { const miss = pick(SK), [a, b] = others(miss), cnt = { [a]: R(1, 4), [b]: R(1, 4) }, th = pick(THING);
    return mk(`여러 가지 모양으로 ${J(th, '을', '를')} 만들었어요.\n${row(cnt)}\n${J(th, '을', '를')} 만드는 데 사용하지 않은 모양은 어느 것일까요?`, lab(miss), [lab(a), lab(b), ALLUSED], `${say(cnt, [a, b]).join(', ')}를 사용했어요. ${lab(miss)}은 사용하지 않았어요.`); };
  // 부분별로 나타낸 모양: [부분 이름, 쓸 수 있는 모양, 최소, 최대]
  const FIGS = [
    { n: '기린', p: [['머리', ['cyl', 'box'], 1, 1], ['뿔', ['ball', 'cyl'], 2, 2], ['목', ['box', 'cyl'], 1, 1], ['몸통', ['box', 'cyl'], 1, 1], ['다리', ['cyl', 'box'], 4, 4]] },
    { n: '로봇', p: [['머리', ['ball', 'box', 'cyl'], 1, 1], ['몸통', ['box', 'cyl'], 1, 1], ['팔', ['cyl', 'box'], 2, 2], ['다리', ['cyl', 'box'], 2, 2], ['발', ['box', 'ball'], 2, 2]] },
    { n: '자동차', p: [['몸통', ['box'], 1, 2], ['바퀴', ['cyl'], 2, 4], ['전조등', ['ball', 'cyl'], 1, 2]] },
    { n: '기차', p: [['몸통', ['box', 'cyl'], 2, 3], ['바퀴', ['cyl'], 2, 4], ['굴뚝', ['cyl', 'box'], 1, 1]] },
    { n: '성', p: [['벽', ['box'], 2, 3], ['기둥', ['cyl', 'box'], 2, 3], ['지붕 장식', ['ball', 'box', 'cyl'], 1, 2]] },
    { n: '강아지', p: [['머리', ['ball', 'box'], 1, 1], ['몸통', ['box', 'cyl'], 1, 1], ['다리', ['cyl', 'box'], 4, 4], ['꼬리', ['cyl', 'ball'], 1, 1]] }
  ];
  // ok(cnt)가 참이 되는 모양을 뽑아요. ban: 쓰지 않을 모양
  const fig = (ok, ban) => { for (let t = 0; t < 300; t++) { const F = pick(FIGS), parts = F.p.map(([n, al, lo, hi]) => { const a = al.filter(k => k !== ban); return a.length ? { n, s: pick(a), c: R(lo, hi) } : null; });
      if (parts.includes(null)) continue; const cnt = { box: 0, cyl: 0, ball: 0 }; parts.forEach(p => { cnt[p.s] += p.c; });
      if (cnt.box + cnt.cyl + cnt.ball <= 9 && ok(cnt)) return { n: F.n, parts, cnt, txt: parts.map(p => `${p.n}: ${rep(S[p.s].e, p.c)}`).join('\n') }; }
    const parts = [{ n: '몸통', s: 'box', c: 2 }, { n: '바퀴', s: 'cyl', c: 4 }, { n: '전조등', s: ban === 'ball' ? 'cyl' : 'ball', c: 2 }], cnt = { box: 2, cyl: ban === 'ball' ? 6 : 4, ball: ban === 'ball' ? 0 : 2 };
    return { n: '자동차', parts, cnt, txt: parts.map(p => `${p.n}: ${rep(S[p.s].e, p.c)}`).join('\n') }; };
  const cntCh = (c, cnt, s) => [...SK.filter(k => k !== s).map(k => cnt[k]).filter(v => v > 0), ...near(c, 1, 9)].map(v => `${v}개`);
  const countRow = s => () => { let cnt; do { cnt = { box: R(1, 4), cyl: R(1, 4), ball: R(1, 3) }; cnt[s] = R(1, 5); } while (cnt.box + cnt.cyl + cnt.ball > 9);
    const th = pick(THING), c = cnt[s];
    return mk(`여러 가지 모양으로 ${J(th, '을', '를')} 만들었어요.\n${row(cnt)}\n${lab(s)}은 모두 몇 개 사용했을까요?`, `${c}개`, cntCh(c, cnt, s), `${S[s].e} 모양만 찾아 하나씩 세어 보면 ${lab(s)}은 ${c}개예요.`); };
  const countFig = s => () => { const F = fig(cnt => cnt[s] >= 1 && SK.filter(k => cnt[k] > 0).length >= 2), c = F.cnt[s], mine = F.parts.filter(p => p.s === s);
    return mk(`여러 가지 모양으로 ${J(F.n, '을', '를')} 만들었어요.\n${F.txt}\n${lab(s)}은 몇 개 사용했을까요?`, `${c}개`, cntCh(c, F.cnt, s), `${lab(s)}은 ${mine.map(p => `${p.n}에 ${p.c}개`).join(', ')} 있어요. ${mine.length > 1 ? '모두 세어 보면' : '그래서'} ${c}개예요.`); };

  const T = {
    // 01~04 | 상자 모양 찾기
    1: find('box', l => `${l}인 물건은 어느 것일까요?`),
    2: desc('box'),
    3: find('box', l => `다음 중 ${l}은 어느 것일까요?`),
    4: labelled('box'),
    // 05~08 | 둥근 기둥 모양 찾기
    5: find('cyl', l => `${l}은 어느 것일까요?`),
    6: labelled('cyl'),
    7: () => { const xs = shuffle([...sample(IT.cyl, 2), ...notOf('cyl', 3)]);
      return pairQ(xs, x => x.s === 'cyl', `${lab('cyl')}을 모두 찾아 바르게 짝 지은 것은 어느 것일까요?`, (g, f) => `${g.map(x => x.n).join(', ')}${C.hasBat(g[1].n) ? '이' : '가'} ${lab('cyl')}이에요. 그래서 ${Y(f)}.`); },
    8: desc('cyl'),
    // 09~12 | 공 모양 찾기
    9: () => { const bad = pick([...IT.box, ...IT.cyl]), w = sample(IT.ball, 3);
      return mk(`다음 중 ${lab('ball')}이 아닌 것은 어느 것일까요?`, show(bad), w.map(show), `${J(bad.n, '은', '는')} ${lab(bad.s)}이에요. 공 모양이 아니에요.`); },
    10: desc('ball'),
    11: () => { let cnt; do { cnt = { box: R(1, 3), cyl: R(1, 3), ball: R(1, 4) }; } while (cnt.box + cnt.cyl + cnt.ball > 8 || cnt.box + cnt.cyl + cnt.ball < 5);
      const c = cnt.ball;
      return mk(`${row(cnt)}\n그림에서 ${lab('ball')}은 몇 개일까요?`, `${c}개`, cntCh(c, cnt, 'ball'), `${S.ball.e} 모양만 찾아 하나씩 세어 보면 ${c}개예요.`); },
    12: () => { const c = R(1, 4), balls = sample(IT.ball, c), rest = notOf('ball', R(Math.max(2, 5 - c), 7 - c)), xs = shuffle([...balls, ...rest]);
      return mk(`${xs.map(show).join(', ')}\n위의 물건 중에서 ${lab('ball')}은 몇 개일까요?`, `${c}개`, near(c, 1, 6).map(v => `${v}개`), `${lab('ball')}을 모두 찾으면 ${Y(xs.filter(x => x.s === 'ball').map(x => x.n).join(', '))}. 그래서 ${c}개예요.`); },
    // 13~15 | 같은 모양끼리 모으기
    13: same('ball'), 14: same('box'), 15: same('cyl'),
    // 16~21 | 여러 가지 모양 굴려 보고 쌓아 보기
    16: roll('cyl', '눕혀서 굴렸을 때 한쪽 방향으로만 잘 굴러가는 물건은 어느 것일까요?', '둥근 기둥 모양은 눕히면 한쪽 방향으로만 잘 굴러가요. 공 모양은 어느 쪽으로나 잘 굴러가고, 상자 모양은 잘 굴러가지 않아요.'),
    17: roll('box', '굴렸을 때 잘 굴러가지 않는 물건은 어느 것일까요?', '상자 모양은 둥근 부분이 없어서 잘 굴러가지 않아요. 둥근 기둥 모양이나 공 모양은 잘 굴러가요.'),
    18: () => { const b = pick(IT.ball), [c1, c2] = sample(IT.cyl, 2), x = pick(small('box'));
      const xs = shuffle([{ ...b, go: 1 }, { ...c1, t: `눕혀 놓은 ${show(c1)}`, go: 1 }, { ...c2, t: `똑바로 세워 놓은 ${show(c2)}` }, x]);
      return pairQ(xs, v => v.go, '비스듬한 판 위에 물건을 위와 같이 놓았어요. 잘 굴러가는 것을 모두 찾아 바르게 짝 지은 것은 어느 것일까요?', (g, f) => `공 모양과 눕혀 놓은 둥근 기둥 모양은 둥근 부분이 닿아서 잘 굴러가요. 평평한 부분이 닿으면 굴러가지 않아요. 그래서 ${Y(f)}.`); },
    19: () => { const nm = pick(NAMES), q = pick([`${J(nm, '이', '가')} 여러 가지 모양을 굴려 보았어요. 어느 방향으로 굴려도 가장 잘 굴러가는 모양은 어느 것일까요?`, `${J(nm, '이', '가')} 여러 가지 모양을 굴려 보고 있어요. 어느 방향으로나 가장 잘 굴러가는 모양은 어느 것일까요?`, '어느 방향으로 굴려도 가장 잘 굴러가는 모양은 어느 것일까요?']);
      return mk(q, lab('ball'), [`눕혀 놓은 ${lab('cyl')}`, `세워 놓은 ${lab('cyl')}`, lab('box')], `${lab('ball')}은 전체가 둥글어서 어느 방향으로 굴려도 잘 굴러가요.`); },
    20: () => { const xs = shuffle([...sample(IT.ball, 2), pick(IT.cyl), pick(small('box'))]);
      return pairQ(xs, v => v.s === 'ball', '어느 쪽으로 굴려도 잘 굴러가는 물건을 모두 찾아 바르게 짝 지은 것은 어느 것일까요?', (g, f) => `${g.map(v => v.n).join(', ')}${C.hasBat(g[1].n) ? '은' : '는'} 공 모양이라서 어느 쪽으로 굴려도 잘 굴러가요. 둥근 기둥 모양은 한쪽 방향으로만 굴러가고, 상자 모양은 잘 굴러가지 않아요.`); },
    21: roll('ball', '어느 방향에서 보아도 같은 모양이고, 어느 방향으로나 잘 굴러가는 물건은 어느 것일까요?', '공 모양은 어느 방향에서 보아도 동그랗고, 어느 방향으로나 잘 굴러가요.'),
    // 22 | 일부분만 보고 모양 알아맞히기
    22: () => { const s = pick(['cyl', 'cyl', 'box', 'ball']), nm = pick(NAMES), how = pick(['돋보기로 어떤 모양의 일부분을 살펴보았더니', '구멍이 뚫린 종이로 어떤 모양을 가리고 일부분만 보았더니']);
      const V = { box: ['뾰족한 부분이 보였어요.', '뾰족한 부분이 있는 모양은'], cyl: ['평평한 부분과 둥근 부분이 함께 보였어요.', '평평한 부분과 둥근 부분이 함께 있는 모양은'], ball: ['이쪽저쪽 어디를 보아도 둥근 부분만 보였어요.', '어디를 보아도 둥근 부분만 있는 모양은'] }[s];
      return mk(`${J(nm, '이', '가')} ${how} ${V[0]}\n알맞은 모양은 어느 것일까요?`, lab(s), [...SK.filter(k => k !== s).map(lab), '세 모양 모두'], `${V[1]} ${lab(s)}이에요.`); },
    // 23~26 | 여러 가지 모양 만들기
    23: unusedRow,
    24: () => { const miss = pick(SK), [a, b] = others(miss), F = fig(cnt => cnt[a] > 0 && cnt[b] > 0, miss);
      return mk(`여러 가지 모양으로 ${J(F.n, '을', '를')} 만들었어요.\n${F.txt}\n${J(F.n, '을', '를')} 만드는 데 사용하지 않은 모양은 어느 것일까요?`, lab(miss), [lab(a), lab(b), ALLUSED], `${say(F.cnt, [a, b]).join(', ')}로 만든 모양이에요. ${lab(miss)}은 사용하지 않았어요.`); },
    25: () => { const miss = pick(SK), [a, b] = others(miss), cnt = { [a]: R(1, 5), [b]: R(1, 4) }, th = pick(THING);
      return mk(`${say(cnt, [a, b]).join('와 ')}를 사용해서 ${J(th, '을', '를')} 만들었어요. ${J(th, '을', '를')} 만드는 데 사용하지 않은 모양은 무엇일까요?`, lab(miss), [lab(a), lab(b), ALLUSED], `${J(S[a].n, '과', '와')} ${J(S[b].n, '을', '를')} 사용했어요. ${lab(miss)}은 사용하지 않았어요.`); },
    26: () => { const s = pick(SK), [a, b] = others(s), ths = sample(THING, 4), e = k => S[k].e, mix = (...ks) => shuffle(ks).map(e).join('');
      const w = shuffle([rep(e(a), R(2, 4)), mix(s, s, a), mix(s, a, a, b), mix(s, s, s, b), mix(s, b)]).slice(0, 3);
      return mk(`${lab(s)}만 사용하여 만든 것은 어느 것일까요?`, `${ths[0]}: ${rep(e(s), R(2, 5))}`, w.map((v, i) => `${ths[i + 1]}: ${v}`), `${J(ths[0], '은', '는')} ${lab(s)}만 사용했어요. 나머지는 다른 모양을 사용했어요.`); },
    // 27~30 | 이용한 모양의 개수 구하기
    27: countRow('cyl'), 28: countRow('box'), 29: countFig('cyl'), 30: countFig('box')
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 물건·입체 모양·쌓은 모양 그림을 보여 줘요. 그림 표시는 gen/fig.js 가 그려요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, H = FIG.h, OL = H.OL;
  // 색: [앞면, 밝은 면, 어두운 면]
  const PAL = [['#8fc7f2', '#c9e5fb', '#5f9fd4'], ['#f7a8c4', '#fcd5e2', '#e2789f'], ['#a9dc8a', '#d5f0c4', '#7fb961'], ['#ffd76a', '#ffedb5', '#e0b23c'], ['#c3a6ee', '#e2d5f8', '#9c7cd0'], ['#ffb877', '#ffdcba', '#e08f45']];
  const ST = `stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"`, n1 = v => +(+v).toFixed(1);
  // 상자(앞면 왼쪽 위 x, y · 너비 · 높이 · 깊이), 세운 기둥(가운데 x · 윗면 y · 너비 · 높이), 눕힌 기둥, 앞을 보는 기둥, 공
  const bx = (x, y, w, h, d, c) => H.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c[0]) + H.poly([[x, y], [x + d, y - d / 2], [x + w + d, y - d / 2], [x + w, y]], c[1]) + H.poly([[x + w, y], [x + w + d, y - d / 2], [x + w + d, y + h - d / 2], [x + w, y + h]], c[2]);
  const cy = (cx, y, w, h, c, ry = Math.min(w * 0.2, 12)) => `<path d="M${n1(cx - w / 2)} ${n1(y)} V${n1(y + h)} A${n1(w / 2)} ${n1(ry)} 0 0 0 ${n1(cx + w / 2)} ${n1(y + h)} V${n1(y)} Z" fill="${c[0]}" ${ST}/><ellipse cx="${n1(cx)}" cy="${n1(y)}" rx="${n1(w / 2)}" ry="${n1(ry)}" fill="${c[1]}" ${ST}/>`;
  const cl = (x, yc, len, r, c) => { const rx = r * 0.4; return `<path d="M${n1(x)} ${n1(yc - r)} H${n1(x + len)} A${n1(rx)} ${n1(r)} 0 0 1 ${n1(x + len)} ${n1(yc + r)} H${n1(x)} Z" fill="${c[0]}" ${ST}/><ellipse cx="${n1(x)}" cy="${n1(yc)}" rx="${n1(rx)}" ry="${n1(r)}" fill="${c[1]}" ${ST}/>`; };
  const cf = (cx, yc, r, d, c) => { const bX = cx + d, bY = yc - d / 2, nx = 0.447 * r, ny = 0.894 * r;
    return `<circle cx="${n1(bX)}" cy="${n1(bY)}" r="${r}" fill="${c[0]}" ${ST}/><path d="M${n1(cx + nx)} ${n1(yc + ny)} L${n1(bX + nx)} ${n1(bY + ny)} L${n1(bX - nx)} ${n1(bY - ny)} L${n1(cx - nx)} ${n1(yc - ny)} Z" fill="${c[0]}"/><path d="M${n1(cx + nx)} ${n1(yc + ny)} L${n1(bX + nx)} ${n1(bY + ny)} M${n1(bX - nx)} ${n1(bY - ny)} L${n1(cx - nx)} ${n1(yc - ny)}" fill="none" ${ST}/><circle cx="${n1(cx)}" cy="${n1(yc)}" r="${r}" fill="${c[1]}" ${ST}/>`; };
  const bl = (cx, yc, r, c) => `<circle cx="${n1(cx)}" cy="${n1(yc)}" r="${n1(r)}" fill="${c[0]}" ${ST}/><path d="M${n1(cx - r * 0.55)} ${n1(yc - r * 0.3)} Q${n1(cx - r * 0.4)} ${n1(yc - r * 0.62)} ${n1(cx - r * 0.05)} ${n1(yc - r * 0.66)}" fill="none" stroke="#fff" stroke-width="${n1(Math.max(2, r * 0.13))}" stroke-linecap="round"/>`;
  const ln = (d, col = OL, sw = 1.8) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // ---- 입체 모양 한 개 (120×110). bc 네모난 상자, bf 납작한 상자, bt 길쭉한 상자, cs 세운 기둥, cw 낮은 기둥, cl 눕힌 기둥, ba 공 + 색 번호
  const SOL = { bc: c => bx(28, 40, 52, 52, 24, c), bf: c => bx(14, 54, 68, 28, 32, c), bt: c => bx(38, 28, 36, 66, 20, c), cs: c => cy(60, 24, 44, 62, c), cw: c => cy(60, 46, 72, 28, c), cl: c => cl(26, 56, 70, 23, c), ba: c => bl(60, 56, 34, c) };
  const SOLK = { box: ['bc', 'bf', 'bt'], cyl: ['cs', 'cw', 'cl'], ball: ['ba'] };
  // ---- 더 그린 물건 (120×110)
  const GRAY = ['#eef2f6', '#fff', '#cfd8e1'];
  const MY = {
    gift: () => bx(30, 44, 50, 46, 24, ['#f26d6d', '#f9a3a3', '#cf4747']) + H.poly([[49, 44], [61, 44], [61, 90], [49, 90]], '#ffd76a', 2) + H.poly([[49, 44], [61, 44], [85, 32], [73, 32]], '#ffd76a', 2) + `<ellipse cx="58" cy="27" rx="9" ry="5" fill="#ffd76a" ${ST}/><ellipse cx="78" cy="27" rx="9" ry="5" fill="#ffd76a" ${ST}/>`,
    fridge: () => bx(36, 16, 40, 82, 18, GRAY) + ln('M36 46 H76') + ln('M42 32 V40 M42 54 V68', OL, 2.6),
    parcel: () => bx(20, 48, 62, 40, 30, ['#dcb37c', '#ecd2a6', '#bb8f58']) + H.poly([[45, 48], [57, 48], [57, 66], [45, 66]], '#fff3d6', 1.8) + H.poly([[45, 48], [57, 48], [87, 33], [75, 33]], '#fff3d6', 1.8),
    battery: () => cy(60, 28, 36, 62, ['#7fcf7a', '#d9dee4', '#5aa955']) + cy(60, 21, 12, 6, ['#d9dee4', '#f3f5f7', '#aab3bd'], 3) + H.txt(60, 68, '+', 22, '#fff'),
    tuna: () => cy(60, 48, 72, 26, ['#5fa8e6', '#dfe5ec', '#3f86c4']) + H.txt(60, 78, '참치', 13, '#fff'),
    chips: () => cy(60, 20, 36, 72, ['#f26d6d', '#fff', '#cf4747'], 7) + H.txt(60, 66, '칩', 15, '#fff'),
    soccer: () => { let b = `<circle cx="60" cy="56" r="34" fill="#fff" ${ST}/>` + H.poly(H.reg(5, 60, 56, 11), OL, 1); const P = (r, a) => [60 + r * Math.cos(a * Math.PI / 180), 56 + r * Math.sin(a * Math.PI / 180)];
      for (let k = 0; k < 5; k++) { const a = -90 + 72 * k, p = P(11, a), q = P(23, a); b += ln(`M${n1(p[0])} ${n1(p[1])} L${n1(q[0])} ${n1(q[1])}`) + H.poly([P(23, a), P(31, a - 14), P(33.200, a), P(31, a + 14)], OL, 1); } return b; },
    melon: () => `<circle cx="60" cy="56" r="34" fill="#6cc24a" ${ST}/>` + ['M60 22 Q46 56 60 90', 'M60 22 Q74 56 60 90', 'M60 22 Q16 56 60 90', 'M60 22 Q104 56 60 90'].map(d => ln(d, '#256b2c', 3.4)).join('') + ln('M60 22 q2 -8 8 -9', OL, 2.6),
    baseball: () => `<circle cx="60" cy="56" r="30" fill="#fff" ${ST}/>` + ln('M40 34 Q54 56 40 78', '#e5484d', 2.2) + ln('M80 34 Q66 56 80 78', '#e5484d', 2.2),
    tennis: () => `<circle cx="60" cy="58" r="27" fill="#d7e84a" ${ST}/>` + ln('M40 40 Q58 58 40 76', '#fff', 3) + ln('M80 40 Q62 58 80 76', '#fff', 3)
  };
  const OLD = ['eraser', 'wood', 'dice', 'snack', 'tissue', 'book', 'glue', 'can', 'roll', 'drum', 'ball', 'marble'];
  // ---- 비스듬한 판 위에 놓은 모양. rba 공, rcl 눕힌 기둥(둥근 부분이 닿음), rcs 세운 기둥, rbf·rbc 상자 + 색 번호
  const RAMP = { ba: c => bl(0, -17, 17, c), cl: c => cf(0, -15, 15, 10, c), cs: c => cy(0, -45, 26, 40, c, 5), bf: c => bx(-20, -18, 36, 18, 10, c), bc: c => bx(-15, -27, 27, 27, 10, c) };
  const ramp = (k, c) => bx(12, 60, 16, 34, 6, PAL[5]) + H.poly([[20, 44], [112, 85], [112, 92], [20, 51]], '#b9d6c0') + `<g transform="translate(50 57.400) rotate(24)">${RAMP[k](c)}</g>`;
  // 그림 한 칸(120×110)의 내용
  const item = tok => { tok = String(tok); if (OLD.includes(tok)) return FIG.render('obj', tok).replace(/^<svg[^>]*>|<\/svg>$/g, ''); if (MY[tok]) return MY[tok]();
    let m = /^r(ba|cl|cs|bf|bc)(\d)$/.exec(tok); if (m) return ramp(m[1], PAL[+m[2] % 6]);
    m = /^(bc|bf|bt|cs|cw|cl|ba)(\d)$/.exec(tok); return m ? SOL[m[1]](PAL[+m[2] % 6]) : SOL.bc(PAL[0]); };
  FIG.add('g11_o', tok => H.svg(120, 110, item(tok)));
  // 여러 칸을 한 상자에 모아 그려요. mode L: 가·나·다… 이름표를 붙여요
  FIG.add('g11_set', (mode, ...toks) => { const n = toks.length, cols = n <= 4 ? 2 : n <= 6 ? 3 : 4, rows = Math.ceil(n / cols), W = cols * 124 + 12, Ht = rows * 118 + 12;
    let b = `<rect x="2" y="2" width="${W - 4}" height="${Ht - 4}" rx="14" fill="#fff" stroke="#c7d6e4" stroke-width="3"/>`;
    toks.forEach((t, i) => { const r = Math.floor(i / cols), inRow = r === rows - 1 ? n - cols * (rows - 1) : cols, x = 8 + (i % cols) * 124 + (cols - inRow) * 62, y = 8 + r * 118;
      b += `<g transform="translate(${x} ${y})">${item(t)}${mode === 'L' ? H.txt(15, 24, L[i], 23, '#1d5fbf') : ''}</g>`; });
    return H.svg(W, Ht, b, 'big'); });
  // 돋보기로 본 모양의 한 부분
  FIG.add('g11_mag', (k, ci) => { const c = PAL[+ci % 6], id = `g11m${k}${+ci % 6}`;
    const part = k === 'box' ? bx(-50, 56, 112, 130, 60, c) : k === 'cyl' ? cy(26, 50, 124, 150, c, 26) : bl(22, 84, 74, c);
    return H.svg(150, 118, `<path d="M96 84 L132 110" stroke="#b98f58" stroke-width="11" stroke-linecap="round"/><defs><clipPath id="${id}"><circle cx="62" cy="56" r="44"/></clipPath></defs><circle cx="62" cy="56" r="44" fill="#f4fbff"/><g clip-path="url(#${id})">${part}</g><circle cx="62" cy="56" r="44" fill="none" stroke="${OL}" stroke-width="4.500"/>`, 'wide'); });
  // ---- 여러 가지 모양으로 만든 모양. 모양마다 색을 다르게 칠해요. { b: 그림, n: 모양별 개수 }
  const scene = p => { const o = { b: '', n: { box: 0, cyl: 0, ball: 0 } }, C3 = { box: PAL[+p % 6], cyl: PAL[(+p + 2) % 6], ball: PAL[(+p + 4) % 6] };
    o.box = (...a) => { o.n.box++; o.b += bx(...a, C3.box); }; o.cy = (...a) => { o.n.cyl++; o.b += cy(...a.slice(0, 4), C3.cyl, a[4]); }; o.cl = (...a) => { o.n.cyl++; o.b += cl(...a, C3.cyl); };
    o.cf = (...a) => { o.n.cyl++; o.b += cf(...a, C3.cyl); }; o.ball = (...a) => { o.n.ball++; o.b += bl(...a, C3.ball); }; return o; };
  const spread = (n, lo, hi) => Array.from({ length: n }, (_, i) => n === 1 ? (lo + hi) / 2 : lo + (hi - lo) * i / (n - 1));
  // 쌓은 탑: seq 는 아래부터 b 상자, c 기둥, a 공
  const stack = (o, seq, cx, base, W0, hh, dw, d) => { let y = base, prev = ''; const allA = /^a+$/.test(String(seq)); [...String(seq)].forEach((k, i) => { const w = W0 - dw * i;
    if (k === 'b') { const yb = prev === 'c' ? y + 2 : y; o.box(cx - w / 2 - d / 2, yb - hh, w, hh, d); y = yb - hh - d * 0.25; }
    else if (k === 'c') { const ry = Math.min(6, hh * 0.25), yb = prev === 'b' ? y - ry + d * 0.2 : prev === 'c' ? y : y - ry; o.cy(cx, yb - hh, w, hh, ry); y = yb - hh; }
    else { const r = hh * (allA ? 0.9 : 0.75) * (1 - 0.15 * i); o.ball(cx, y - r + (i ? 2 : 0), r); y -= 2 * r - (i ? 3 : 1); }
    prev = k; }); return y; };
  const BUILD = {
    car: (c2, nw, nl, p) => { const o = scene(p); spread(+nw, +nw === 2 ? 62 : 50, +nw === 2 ? 150 : 166).forEach(x => o.cf(x, 152, 15, 12)); o.box(25, 110, 160, 28, 24);
      if (+nl >= 1) o.ball(50, 93, 11); if (+c2) o.box(85, 68, 62, 36, 16); if (+nl >= 2) o.ball(176, 93, 11); return o; },
    tab: (pk, np, tk, nt, p) => { const o = scene(p); o.box(25, 140, 150, 22, 30); spread(+np, 62, 156).forEach(x => pk === 'b' ? o.box(x - 13, 92, 24, 42, 8) : o.cy(x, 92, 26, 42, 5)); o.box(30, 78, 150, 18, 30);
      spread(+nt, 72, 164).forEach(x => tk === 'b' ? o.box(x - 12, 50, 22, 22, 8) : tk === 'c' ? o.cy(x, 42, 26, 30, 5) : o.ball(x, 60, 12)); return o; },
    ani: (lk, nk, hk, hn, p) => { const o = scene(p); [[97, 104], [165, 104], [71, 117], [139, 117]].forEach(([x, y]) => lk === 'b' ? o.box(x - 9, y, 16, 49, 5) : o.cy(x, y, 18, 49, 4)); o.box(60, 95, 90, 26, 30);
      nk === 'b' ? o.box(74, 42, 18, 46, 8) : o.cy(84, 42, 18, 46, 4); hk === 'c' ? o.cl(50, 30, 52, 12) : hk === 'b' ? o.box(52, 20, 50, 22, 10) : o.ball(84, 28, 15);
      if (+hn && hk !== 'a') { const y = hk === 'c' ? 14 : 12; o.ball(78, y, 5); o.ball(94, y, 5); } return o; },
    tow: (seq, p) => { const o = scene(p); o.top = stack(o, seq, 110, 172, 150, 34, 26, 14); return o; }
  };
  const build = a => (BUILD[a[0]] || BUILD.tow)(...a.slice(1));
  FIG.add('g11_bd', (...a) => { const o = build(a), cut = Math.max(0, Math.floor((o.top || 0) - 26)); return H.svg(220, 190 - cut, `<g transform="translate(0 ${-cut})">${o.b}</g>`, 'big'); });
  FIG.add('g11_st', (seq, p) => { const o = scene(p); stack(o, seq, 58, 104, 84, 22, 16, 10); return H.svg(120, 110, o.b); });

  // ---- 그림 문제에 쓰는 물건
  const OB = { box: [['eraser', '지우개'], ['wood', '나무토막'], ['dice', '주사위'], ['snack', '과자 상자'], ['tissue', '휴지 상자'], ['book', '책'], ['gift', '선물 상자'], ['fridge', '냉장고'], ['parcel', '택배 상자']],
    cyl: [['glue', '딱풀'], ['can', '음료수 캔'], ['roll', '두루마리 휴지'], ['drum', '북'], ['battery', '건전지'], ['tuna', '참치 캔'], ['chips', '감자칩 통']],
    ball: [['ball', '농구공'], ['marble', '구슬'], ['soccer', '축구공'], ['melon', '수박'], ['baseball', '야구공'], ['tennis', '테니스공']] };
  const PI = {}; SK.forEach(k => { PI[k] = OB[k].map(([t, n]) => ({ t, n, s: k })); });
  const pf = x => fg('g11_o', x.t), noBig = xs => xs.filter(x => x.t !== 'fridge');
  const pNot = (s, n = 3, pool = PI) => { const [a, b] = others(s), k = R(1, n - 1); return shuffle([...sample(pool[a], k), ...sample(pool[b], n - k)]); };
  const SMALL = { box: noBig(PI.box), cyl: PI.cyl, ball: PI.ball };
  const sol = s => `${pick(SOLK[s])}${R(0, 5)}`, sf = t => fg('g11_o', t);
  const setF = (mode, xs) => fg('g11_set', mode, ...xs.map(x => x.t || x));
  // 모양 이름을 주고 물건 그림 고르기
  const pFind = (s, q) => () => { const ok = pick(PI[s]), w = pNot(s); return mk(q, pf(ok), w.map(pf), `${J(ok.n, '은', '는')} ${lab(s)}이에요. ${why(w)}`); };
  // 입체 모양 그림을 보고 같은 모양의 물건 고르기
  const pLike = s => () => { const ok = pick(PI[s]), w = pNot(s);
    return mk(`다음과 같은 모양의 물건은 어느 것일까요?\n${sf(sol(s))}`, pf(ok), w.map(pf), `그림은 ${lab(s)}이에요. ${J(ok.n, '도', '도')} ${S[s].n}이에요. ${why(w)}`); };
  // 물건 그림을 보고 같은 모양의 물건 고르기
  const pSame = s => () => { const [ref, ok] = sample(PI[s], 2), w = pNot(s);
    return mk(`다음 물건과 같은 모양의 물건은 어느 것일까요?\n${pf(ref)}`, pf(ok), w.map(pf), `${J(ref.n, '은', '는')} ${lab(s)}이에요. ${J(ok.n, '도', '도')} ${S[s].n}이에요.`); };
  // 가~라 이름표가 붙은 그림에서 하나 고르기
  const pLab = s => () => { const ok = pick(PI[s]), xs = shuffle([ok, ...pNot(s)]), i = xs.indexOf(ok);
    return mk(`${lab(s)}인 물건을 찾아 보세요.\n${setF('L', xs)}`, L[i], L.slice(0, 4).split('').filter((_, k) => k !== i), `${L[i]}의 ${J(ok.n, '이', '가')} ${lab(s)}이에요. ${why(xs.filter(x => x !== ok))}`); };
  // 이름표가 붙은 그림에서 둘을 골라 짝 짓기
  const pPair = (xs, good, head, e) => { const idx = xs.map((_, i) => i), ok = idx.filter(i => good(xs[i])), f = p => p.map(i => L[i]).join(', ');
    const all = []; idx.forEach(i => idx.forEach(j => { if (i < j) all.push([i, j]); }));
    const one = shuffle(all.filter(p => p.filter(i => ok.includes(i)).length === 1)), none = shuffle(all.filter(p => p.every(i => !ok.includes(i))));
    return mk(`${head}\n${setF('L', xs)}`, f(ok), [...one.slice(0, 2), ...none, ...one.slice(2)].map(f), e(ok.map(i => xs[i]), f(ok))); };
  // 굴려 보기: 입체 모양 그림 고르기
  const cols3 = () => sample([0, 1, 2, 3, 4, 5], 4);
  // 만든 모양 뽑기
  const rb = () => pick(['b', 'c']);
  const RND = { car: () => ['car', R(0, 1), R(2, 4), R(0, 2)], tab: () => { const nt = R(0, 3); return ['tab', rb(), R(2, 3), nt ? pick(['b', 'c', 'a', 'a']) : 'n', nt]; },
    ani: () => { const hk = pick(['c', 'c', 'b', 'a']); return ['ani', rb(), rb(), hk, hk === 'a' ? 0 : R(0, 1)]; },
    tow: () => { const m = R(2, 4), top = R(0, 1), base = pick(['b', 'c', 'm', 'm']); return ['tow', Array.from({ length: m - top }, () => base === 'm' ? rb() : base).join('') + (top ? 'a' : '')]; } };
  const made = (kinds, ok) => { for (let t = 0; t < 500; t++) { const a = [...RND[pick(kinds)](), R(0, 5)], n = build(a).n; if (n.box + n.cyl + n.ball <= 9 && ok(n)) return { a, n, f: fg('g11_bd', ...a) }; }
    const a = ['tow', 'bc', 0]; return { a, n: build(a).n, f: fg('g11_bd', ...a) }; };
  const NM = { car: '자동차', tab: '탑', ani: '기린', tow: '탑' };
  const used = n => SK.filter(k => n[k] > 0);
  const pUnused = kinds => () => { const miss = pick(SK), [a, b] = others(miss), M = made(miss === 'box' ? ['tow'] : kinds, n => n[miss] === 0 && n[a] > 0 && n[b] > 0), ci = cols3();
    if (M.n[miss] !== 0) return pUnused(kinds)();
    return mk(`여러 가지 모양으로 ${J(NM[M.a[0]], '을', '를')} 만들었어요.\n${M.f}\n만드는 데 사용하지 않은 모양은 어느 것일까요?`, sf(`${pick(SOLK[miss])}${ci[0]}`), [sf(`${pick(SOLK[a])}${ci[1]}`), sf(`${pick(SOLK[b])}${ci[2]}`), ALLUSED],
      `${say(M.n, [a, b]).join(', ')}를 사용했어요. ${lab(miss)}은 사용하지 않았어요.`); };
  const pCount = (s, kinds) => () => { const M = made(kinds, n => n[s] >= 1 && used(n).length >= 2), c = M.n[s], th = NM[M.a[0]];
    return mk(`여러 가지 모양으로 ${J(th, '을', '를')} 만들었어요.\n${M.f}\n${lab(s)}은 모두 몇 개 사용했을까요?`, `${c}개`, cntCh(c, M.n, s), `${S[s].n}만 찾아 하나씩 세어 보면 ${c}개예요. (${say(M.n, used(M.n)).join(', ')})`); };

  Object.assign(T, {
    // 01~04 | 상자 모양 찾기
    1: pFind('box', `${lab('box')}인 물건은 어느 것일까요?`), 2: pLike('box'), 3: pFind('box', `다음 중 ${lab('box')}은 어느 것일까요?`), 4: pLab('box'),
    // 05~08 | 둥근 기둥 모양 찾기
    5: pFind('cyl', `${lab('cyl')}은 어느 것일까요?`), 6: pLab('cyl'),
    7: () => { const xs = shuffle([...sample(PI.cyl, 2), ...pNot('cyl', 3)]);
      return pPair(xs, x => x.s === 'cyl', `${sf(`${pick(['cs', 'cw'])}${R(0, 5)}`)}\n위와 같은 모양의 물건을 모두 찾아 바르게 짝 지은 것은 어느 것일까요?`, (g, f) => `그림은 ${lab('cyl')}이에요. ${g.map(x => x.n).join(', ')}${C.hasBat(g[1].n) ? '이' : '가'} ${S.cyl.n}이에요. 그래서 ${Y(f)}.`); },
    8: pFind('cyl', `다음 중 ${lab('cyl')}인 물건은 어느 것일까요?`),
    // 09~12 | 공 모양 찾기
    9: () => { const bad = pick([...PI.box, ...PI.cyl]), w = sample(PI.ball, 3);
      return mk(`다음 중 ${lab('ball')}이 아닌 것은 어느 것일까요?`, pf(bad), w.map(pf), `${J(bad.n, '은', '는')} ${lab(bad.s)}이에요. 공 모양이 아니에요.`); },
    10: pLike('ball'),
    11: () => { let cnt; do { cnt = { box: R(1, 3), cyl: R(1, 3), ball: R(1, 4) }; } while (cnt.box + cnt.cyl + cnt.ball > 8 || cnt.box + cnt.cyl + cnt.ball < 5);
      const c = cnt.ball, xs = shuffle(SK.flatMap(k => Array.from({ length: cnt[k] }, () => sol(k))));
      return mk(`그림에서 ${lab('ball')}은 몇 개일까요?\n${setF('N', xs)}`, `${c}개`, cntCh(c, cnt, 'ball'), `공 모양만 찾아 하나씩 세어 보면 ${c}개예요. (${say(cnt, SK).join(', ')})`); },
    12: () => { const c = R(1, 4), balls = sample(PI.ball, c), rest = pNot('ball', R(Math.max(2, 5 - c), 7 - c)), xs = shuffle([...balls, ...rest]);
      return mk(`그림에서 ${lab('ball')}인 물건은 몇 개일까요?\n${setF('N', xs)}`, `${c}개`, near(c, 1, 6).map(v => `${v}개`), `${lab('ball')}을 모두 찾으면 ${Y(xs.filter(x => x.s === 'ball').map(x => x.n).join(', '))}. 그래서 ${c}개예요.`); },
    // 13~15 | 같은 모양끼리 모으기
    13: pSame('ball'), 14: pSame('box'), 15: pSame('cyl'),
    // 16~21 | 여러 가지 모양 굴려 보고 쌓아 보기
    16: () => { const ci = cols3(), [b1, b2] = sample(SOLK.box, 2);
      return mk('눕혀서 굴렸을 때 한쪽 방향으로만 잘 굴러가는 모양은 어느 것일까요?', sf(`${pick(SOLK.cyl)}${ci[0]}`), [sf(`ba${ci[1]}`), sf(`${b1}${ci[2]}`), sf(`${b2}${ci[3]}`)], '둥근 기둥 모양은 눕히면 한쪽 방향으로만 잘 굴러가요. 공 모양은 어느 쪽으로나 잘 굴러가고, 상자 모양은 잘 굴러가지 않아요.'); },
    17: () => { const ci = cols3();
      return mk('굴렸을 때 잘 굴러가지 않는 모양은 어느 것일까요?', sf(`${pick(SOLK.box)}${ci[0]}`), [sf(`ba${ci[1]}`), sf(`${pick(['cs', 'cw'])}${ci[2]}`), sf(`cl${ci[3]}`)], '상자 모양은 둥근 부분이 없어서 잘 굴러가지 않아요. 둥근 기둥 모양이나 공 모양은 잘 굴러가요.'); },
    18: () => { const ci = cols3(), xs = shuffle([{ t: `rba${ci[0]}`, go: 1 }, { t: `rcl${ci[1]}`, go: 1 }, { t: `rcs${ci[2]}` }, { t: `${pick(['rbf', 'rbc'])}${ci[3]}` }]);
      return pPair(xs, v => v.go, '비스듬한 판 위에 모양을 그림과 같이 놓았어요. 잘 굴러가는 것을 모두 찾아 바르게 짝 지은 것은 어느 것일까요?', (g, f) => `공 모양과 눕혀 놓은 둥근 기둥 모양은 둥근 부분이 닿아서 잘 굴러가요. 평평한 부분이 닿으면 굴러가지 않아요. 그래서 ${Y(f)}.`); },
    19: () => { const ci = cols3();
      return mk('어느 방향으로 굴려도 가장 잘 굴러가는 모양은 어느 것일까요?', sf(`ba${ci[0]}`), [sf(`cs${ci[1]}`), sf(`cl${ci[2]}`), sf(`${pick(SOLK.box)}${ci[3]}`)], `${lab('ball')}은 전체가 둥글어서 어느 방향으로 굴려도 잘 굴러가요.`); },
    20: () => { const xs = shuffle([...sample(PI.ball, 2), pick(PI.cyl), pick(SMALL.box)]);
      return pPair(xs, v => v.s === 'ball', '어느 쪽으로 굴려도 잘 굴러가는 물건을 모두 찾아 바르게 짝 지은 것은 어느 것일까요?', (g, f) => `${g.map(v => v.n).join(', ')}${C.hasBat(g[1].n) ? '은' : '는'} 공 모양이라서 어느 쪽으로 굴려도 잘 굴러가요. 둥근 기둥 모양은 한쪽 방향으로만 굴러가고, 상자 모양은 잘 굴러가지 않아요.`); },
    21: () => { const ok = pick(PI.ball), w = pNot('ball', 3, SMALL);
      return mk('어느 방향에서 보아도 같은 모양이고, 어느 방향으로나 잘 굴러가는 물건은 어느 것일까요?', pf(ok), w.map(pf), `${J(ok.n, '은', '는')} ${lab('ball')}이에요. 공 모양은 어느 방향에서 보아도 동그랗고, 어느 방향으로나 잘 굴러가요.`); },
    // 22 | 일부분만 보고 모양 알아맞히기
    22: () => { const s = pick(['cyl', 'cyl', 'box', 'ball']), ok = pick(PI[s]), w = pNot(s);
      const V = { box: '뾰족한 부분이 보이면', cyl: '평평한 부분과 둥근 부분이 함께 보이면', ball: '둥근 부분만 보이면' }[s];
      return mk(`돋보기로 어떤 모양의 한 부분을 보았어요.\n${fg('g11_mag', s, R(0, 5))}\n이 모양과 같은 모양의 물건은 어느 것일까요?`, pf(ok), w.map(pf), `${V} ${lab(s)}이에요. ${J(ok.n, '이', '가')} ${S[s].n}이에요.`); },
    // 23~26 | 여러 가지 모양 만들기
    23: pUnused(['tab', 'tow']), 24: pUnused(['car']), 25: pUnused(['tab', 'ani']),
    26: () => { const s = pick(SK), p = R(0, 5), k = { box: 'b', cyl: 'c', ball: 'a' }[s], ok = k.repeat(s === 'ball' ? R(2, 3) : R(2, 4)), ws = new Set();
      for (let t = 0; t < 200 && ws.size < 3; t++) { const q = RND.tow()[1]; if (![...q].every(ch => ch === k)) ws.add(q); }
      return mk(`${lab(s)}만 사용하여 만든 것은 어느 것일까요?`, fg('g11_st', ok, p), [...ws].map(q => fg('g11_st', q, p)), `${lab(s)}만 쌓아서 만든 것을 찾아요. 나머지는 다른 모양도 함께 사용했어요.`); },
    // 27~30 | 이용한 모양의 개수 구하기
    27: pCount('cyl', ['car', 'tab', 'tow']), 28: pCount('box', ['car', 'tab', 'tow']), 29: pCount('cyl', ['ani']), 30: pCount('box', ['ani'])
  });
  const META = { 1: ['상자 모양 찾기', 92], 2: ['상자 모양 찾기', 92], 3: ['상자 모양 찾기', 89], 4: ['상자 모양 찾기', 91], 5: ['둥근 기둥 모양 찾기', 89], 6: ['둥근 기둥 모양 찾기', 86], 7: ['둥근 기둥 모양 찾기', 76], 8: ['둥근 기둥 모양 찾기', 89], 9: ['공 모양 찾기', 86], 10: ['공 모양 찾기', 94],
    11: ['공 모양 찾기', 88], 12: ['공 모양 찾기', 79], 13: ['같은 모양끼리 모으기', 85], 14: ['같은 모양끼리 모으기', 86], 15: ['같은 모양끼리 모으기', 87], 16: ['여러 가지 모양 굴려 보고 쌓아 보기', 83], 17: ['여러 가지 모양 굴려 보고 쌓아 보기', 91], 18: ['여러 가지 모양 굴려 보고 쌓아 보기', 82], 19: ['여러 가지 모양 굴려 보고 쌓아 보기', 91], 20: ['여러 가지 모양 굴려 보고 쌓아 보기', 79],
    21: ['여러 가지 모양 굴려 보고 쌓아 보기', 83], 22: ['일부분만 보고 모양 알아맞히기', 90], 23: ['여러 가지 모양 만들기', 90], 24: ['여러 가지 모양 만들기', 83], 25: ['여러 가지 모양 만들기', 87], 26: ['여러 가지 모양 만들기', 85], 27: ['이용한 모양의 개수 구하기', 85], 28: ['이용한 모양의 개수 구하기', 84], 29: ['이용한 모양의 개수 구하기', 80], 30: ['이용한 모양의 개수 구하기', 81] };
  return C.unit({ unit: '여러 가지 모양', key: '1-1-1', max: 9, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_1_1_2;
