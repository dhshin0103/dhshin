// 스쿨 go 문제 생성기 — 초1 1학기 2단원 「여러 가지 모양」 (22개정)
// 출처: 스쿨플랫 학습지 「초1 [1-1] 02. 여러 가지 모양」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본은 모두 그림 문제라서, 입체 모양을 📦 상자 모양 · 🛢️ 둥근 기둥 모양 · ⚽ 공 모양으로, 물건 그림을 낱말(+이모지)로 옮겼어요. 수는 0~9 안에서만 나와요.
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
  const META = { 1: ['상자 모양 찾기', 92], 2: ['상자 모양 찾기', 92], 3: ['상자 모양 찾기', 89], 4: ['상자 모양 찾기', 91], 5: ['둥근 기둥 모양 찾기', 89], 6: ['둥근 기둥 모양 찾기', 86], 7: ['둥근 기둥 모양 찾기', 76], 8: ['둥근 기둥 모양 찾기', 89], 9: ['공 모양 찾기', 86], 10: ['공 모양 찾기', 94],
    11: ['공 모양 찾기', 88], 12: ['공 모양 찾기', 79], 13: ['같은 모양끼리 모으기', 85], 14: ['같은 모양끼리 모으기', 86], 15: ['같은 모양끼리 모으기', 87], 16: ['여러 가지 모양 굴려 보고 쌓아 보기', 83], 17: ['여러 가지 모양 굴려 보고 쌓아 보기', 91], 18: ['여러 가지 모양 굴려 보고 쌓아 보기', 82], 19: ['여러 가지 모양 굴려 보고 쌓아 보기', 91], 20: ['여러 가지 모양 굴려 보고 쌓아 보기', 79],
    21: ['여러 가지 모양 굴려 보고 쌓아 보기', 83], 22: ['일부분만 보고 모양 알아맞히기', 90], 23: ['여러 가지 모양 만들기', 90], 24: ['여러 가지 모양 만들기', 83], 25: ['여러 가지 모양 만들기', 87], 26: ['여러 가지 모양 만들기', 85], 27: ['이용한 모양의 개수 구하기', 85], 28: ['이용한 모양의 개수 구하기', 84], 29: ['이용한 모양의 개수 구하기', 80], 30: ['이용한 모양의 개수 구하기', 81] };
  return C.unit({ unit: '여러 가지 모양', key: '1-1-1', max: 9, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_1_1_2;
