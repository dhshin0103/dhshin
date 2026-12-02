// 스쿨 go 문제 생성기 — 초2 1학기 4단원 「길이 재기」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-1] 04. 길이 재기」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 원본이 그림 문제인 유형은 아래쪽 「그림으로 내는 유형」에서 자·막대·단위 그림으로 내요 (그림은 g214_ 로 시작). 모든 수는 0~50 안에서만 나와요.
const GEN_2_1_4 = (C => {
  const { R, pick, shuffle, sample, J, Y, NAMES, rep, mk, near } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  // ~(으)로: ㄹ받침과 받침 없는 말은 '로' (뼘으로 / 클립으로 / 연필로 / 크레파스로 / 3으로 / 7로)
  const ro = w => { const s = String(w), ch = s[s.length - 1], c = ch.charCodeAt(0);
    const rieul = /\d/.test(ch) ? [1, 7, 8].includes(+ch) : (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 === 8);
    return `${s}${C.hasBat(s) && !rieul ? '으로' : '로'}`; };
  const COL = [{ n: '빨간색', e: '🟥' }, { n: '파란색', e: '🟦' }, { n: '노란색', e: '🟨' }, { n: '초록색', e: '🟩' }, { n: '보라색', e: '🟪' }, { n: '주황색', e: '🟧' }];
  const GA = ['가', '나', '다', '라'];
  const cm = v => `${v} cm`;
  const len = o => /(높이|가로)$/.test(o) ? o : `${o}의 길이`;   // '사물함의 높이의 길이'처럼 겹치지 않게
  const cmNum = (q, ans, extra, e, lo = 1, hi = 50) => mk(q, cm(ans), [...extra, ...near(ans, lo, hi), ans + 4, ans + 5].filter(v => v >= lo && v <= hi).map(cm), e);

  // 08·09: 같은 단위(뼘)로 잰 길이 비교
  const SPAN = ['색연필', '공책', '스케치북', '달력', '책상의 짧은 쪽', '우산', '거울', '창문의 높이', '사물함의 높이'];   // 대체로 짧은 것부터
  const sameUnit = longest => () => { const idx = sample(range(0, SPAN.length - 1), 4).sort((x, y) => x - y), items = idx.map(k => ({ n: SPAN[k], v: k + 1 })), ok = longest ? items[3] : items[0], f = x => `${x.n} - ${x.v}뼘`;
    return mk(`뼘으로 물건의 길이를 재어 보았어요. 길이가 가장 ${longest ? '긴' : '짧은'} 것은 어느 것일까요?`, f(ok), items.filter(x => x !== ok).map(f),
      `같은 뼘으로 재었으므로 뼘의 수가 ${longest ? '많을수록 길이가 길어요' : '적을수록 길이가 짧아요'}. ${ok.v}뼘이 가장 ${longest ? '많으므로' : '적으므로'} ${J(ok.n, '이', '가')} 가장 ${longest ? '길어요' : '짧아요'}.`); };

  // 29·30: 더 가깝게 어림한 사람 찾기
  const closer = (things, lo, hi, tail) => () => { const t = pick(things), real = R(lo, hi), nm = sample(NAMES, 4), ds = sample(range(1, 6), 4), est = ds.map(d => Math.random() < 0.5 ? real + d : real - d);
    const best = ds.indexOf(Math.min(...ds));
    return mk(`실제 길이가 ${cm(real)}인 ${J(t, '을', '를')} 보고 네 친구가 길이를 어림했어요.\n${nm.map((n, i) => `${n}: 약 ${cm(est[i])}`).join('\n')}\n${tail}`, nm[best], nm.filter((_, i) => i !== best),
      `실제 길이와 어림한 길이의 차를 알아봐요. ${nm.map((n, i) => `${n}: ${Math.max(real, est[i])} − ${Math.min(real, est[i])} = ${ds[i]}(cm)`).join(', ')}. 차가 가장 작은 ${J(nm[best], '이', '가')} 가장 가깝게 어림했어요.`); };

  const T = {
    1: () => { const [c1, c2] = sample(COL, 2), obj = pick(['막대', '끈', '리본', '빨대']), eq = Math.random() < 0.15, a = R(3, 9), b = eq ? a : pick(range(3, 9).filter(v => v !== a));
      const longer = c => `${c.n} ${obj}의 길이가 더 길어요.`, same = `두 ${obj}의 길이가 같아요.`, ans = eq ? same : longer(a > b ? c1 : c2);
      return mk(`${c1.n} ${J(obj, '과', '와')} ${c2.n} ${J(obj, '이', '가')} 서로 엇갈려 놓여 있어서 직접 맞대어 볼 수 없어요. 그래서 종이띠에 길이를 본뜬 다음, 한쪽 끝을 맞추어 나란히 놓았어요.\n${c1.n}: ${rep(c1.e, a)}\n${c2.n}: ${rep(c2.e, b)}\n알맞은 말은 어느 것일까요?`, ans, [longer(c1), longer(c2), same, `두 ${obj}의 길이는 비교할 수 없어요.`],
        eq ? `길이를 본뜬 종이띠를 맞대어 보면 두 종이띠의 길이가 같아요. 그래서 두 ${obj}의 길이가 같아요.` : `길이를 본뜬 다음 맞대어 비교하면 ${(a > b ? c1 : c2).n} 종이띠가 더 길어요. 그래서 ${(a > b ? c1 : c2).n} ${obj}의 길이가 더 길어요.`); },
    2: () => { const ls = sample(range(3, 12), 4), cs = sample(COL, 4), hi = ls.indexOf(Math.max(...ls)), lo = ls.indexOf(Math.min(...ls)), f = (i, k) => `(${GA[i]}), (${GA[k]})`;
      const others = shuffle([0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].filter(k => k !== i).map(k => f(i, k)))).filter(s => s !== f(lo, hi));
      return mk(`여러 방향으로 놓인 막대 네 개의 길이를 종이띠에 본뜬 다음, 한쪽 끝을 맞추어 나란히 놓았어요.\n${ls.map((l, i) => `(${GA[i]}) ${rep(cs[i].e, l)}`).join('\n')}\n가장 긴 막대와 가장 짧은 막대를 순서대로 고른 것은 어느 것일까요?`, f(hi, lo), [f(lo, hi), ...others],
        `한쪽 끝을 맞추고 다른 쪽 끝을 비교해요. 가장 긴 막대는 (${GA[hi]})이고, 가장 짧은 막대는 (${GA[lo]})예요.`); },
    3: () => { const K = pick([{ o: ['지우개', '크레파스', '딱풀', '머리핀'], a: '엄지손가락 너비', w: ['뼘', '걸음', '양팔을 벌린 길이'], why: '짧은 물건의 길이는 엄지손가락 너비처럼 짧은 단위로 재는 것이 좋아요.' },
        { o: ['탁자', '책상의 긴 쪽', '식탁의 짧은 쪽', '사물함의 높이'], a: '뼘', w: ['걸음', '엄지손가락 너비', '양팔을 벌린 길이'], why: '엄지손가락 너비는 너무 짧아 여러 번 재야 하고, 걸음이나 양팔을 벌린 길이는 너무 길어요.' },
        { o: ['복도', '운동장의 긴 쪽', '교실의 긴 쪽', '강당의 긴 쪽'], a: '걸음', w: ['뼘', '엄지손가락 너비', '클립'], why: '긴 길이를 짧은 단위로 재면 너무 여러 번 재야 해서 불편해요.' }]), o = pick(K.o);
      return mk(`${J(len(o), '을', '를')} 재려고 해요. 재는 단위로 가장 좋은 것은 어느 것일까요?`, K.a, K.w, `${J(len(o), '은', '는')} ${ro(K.a)} 재는 것이 가장 좋아요. ${K.why}`); },
    4: () => { const o = pick(['공책의 긴 쪽', '수학책의 긴 쪽', '스케치북의 긴 쪽', '필통의 긴 쪽', '색종이의 한 변']), bad = pick(['양팔을 벌린 길이', '걸음', '우산', '줄넘기', '빗자루']), good = sample(['클립', '엄지손가락 너비', '지우개', '손톱의 너비', '바둑돌', '단추'], 3);
      return mk(`${o}의 길이를 재려고 해요. 재는 단위로 알맞지 않은 것은 어느 것일까요?`, bad, good, `재려는 것보다 짧은 것을 단위로 하여 길이를 재요. ${J(bad, '은', '는')} ${o}보다 길어서 알맞지 않아요.`); },
    5: () => { const o = pick(['책상의 긴 쪽', '탁자의 긴 쪽', '창문의 가로', '칠판의 짧은 쪽', '사물함의 높이', '식탁의 긴 쪽']), n = R(3, 9);
      return mk(`${J(o, '을', '를')} 뼘으로 재었어요. 한쪽 끝에서 다른 쪽 끝까지 뼘을 빈틈없이 이어서 잰 모습이에요.\n${rep('✋', n)}\n${J(len(o), '은', '는')} 뼘으로 몇 번일까요?`, `${n}번`, near(n, 1, 12).map(v => `${v}번`), `${J(o, '을', '를')} 뼘으로 재어 보면 ✋가 ${n}개이므로 ${n}번이에요.`); },
    6: () => { const o = pick(['필통', '풀', '숟가락', '색연필', '가위']), u = pick(['클립', '지우개', '바둑돌', '단추']), c = R(2, 3), k = R(2, 6);
      return mk(`${o}와 ${u}의 길이를 같은 크기의 칸으로 나타냈어요.\n${o}: ${rep('🟦', c * k)}\n${u} 1개: ${rep('🟧', c)}\n${o}의 길이는 ${ro(u)} 몇 번쯤일까요?`.replace(/^([가-힣]+)와 /, (m, w) => `${J(w, '과', '와')} `), `${k}번`, [c * k, c, k + 1, k - 1, k + 2, k - 2].filter(v => v >= 1).map(v => `${v}번`),
        `${u} 1개는 ${c}칸이고 ${J(o, '은', '는')} ${c * k}칸이에요. ${c}칸씩 ${k}번이면 ${c * k}칸이므로 ${o}의 길이는 ${ro(u)} ${k}번쯤이에요.`); },
    7: () => { const o = pick(['치약', '필통', '리코더', '국자']), [u1, u2] = pick([['크레파스', '클립'], ['지우개', '바둑돌'], ['딱풀', '단추'], ['분필', '콩']]), c = R(1, 2), m = R(2, 3), a = R(2, 3), b = a * m, f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`${o}의 길이를 여러 가지 단위로 재었어요. 길이를 같은 크기의 칸으로 나타냈어요.\n${o}: ${rep('🟩', c * m * a)}\n${u1}: ${rep('🟧', c * m)}\n${u2}: ${rep('🟦', c)}\n「${o}의 길이는 ${ro(u1)} ㉠번이고, ${ro(u2)} ㉡번입니다.」\n㉠, ㉡에 알맞은 수가 바르게 짝 지어진 것은 어느 것일까요?`, f(a, b), [f(b, a), f(a, b - 1), f(a, b + 1), f(a - 1, b), f(a + 1, b), f(a, m)],
        `${o}의 길이는 ${ro(u1)} ${a}번, ${ro(u2)} ${b}번이에요. 단위가 짧을수록 재는 횟수가 많아져요.`); },
    8: sameUnit(false), 9: sameUnit(true),
    10: () => { const [A, B] = sample(NAMES, 2), [c1, c2] = sample(COL, 2), n = R(3, 8), [l1, l2] = sample(range(2, 7), 2), o = pick(['줄넘기 줄', '끈', '리본', '털실']), wantShort = Math.random() < 0.6;
      const aLong = l1 > l2, ans = wantShort ? (aLong ? B : A) : (aLong ? A : B), cl = aLong ? c1 : c2, cs = aLong ? c2 : c1;
      return mk(`${A}의 ${o} 길이는 ${c1.n} 막대로 ${n}번이고, ${B}의 ${o} 길이는 ${c2.n} 막대로 ${n}번이에요.\n${c1.n} 막대: ${rep(c1.e, l1)}\n${c2.n} 막대: ${rep(c2.e, l2)}\n${J(o, '이', '가')} 더 ${wantShort ? '짧은' : '긴'} 사람은 누구일까요?`, ans, [ans === A ? B : A, `두 사람의 ${o} 길이가 같아요`, '알 수 없어요'],
        `잰 횟수가 ${n}번으로 같고 ${cl.n} 막대가 ${cs.n} 막대보다 더 길어요. 그래서 ${(wantShort ? cs : cl).n} 막대로 잰 ${ans}의 ${J(o, '이', '가')} 더 ${wantShort ? '짧아요' : '길어요'}.`); },
    11: () => { const U = ['클립', '크레파스', '색연필', '수학 익힘책의 긴 쪽', '우산'], idx = sample(range(0, 4), 4), nm = sample(NAMES, 4), n = R(4, 9), o = pick(['끈', '리본', '털실', '줄']), wantShort = Math.random() < 0.6;
      const best = wantShort ? idx.indexOf(Math.min(...idx)) : idx.indexOf(Math.max(...idx)), order = idx.slice().sort((x, y) => x - y).map(k => U[k]).join(' < ');
      return mk(`${nm.map((x, i) => `${x}: 내 ${J(o, '은', '는')} ${ro(U[idx[i]])} ${n}번이야.`).join('\n')}\n가장 ${wantShort ? '짧은' : '긴'} ${J(o, '을', '를')} 가지고 있는 사람은 누구일까요?`, nm[best], nm.filter((_, i) => i !== best),
        `잰 횟수가 ${n}번으로 같으므로 길이가 가장 ${wantShort ? '짧은' : '긴'} 단위로 잰 사람을 찾아요. 단위의 길이는 ${order}이므로 ${ro(U[idx[best]])} 잰 ${J(nm[best], '이', '가')} 가장 ${wantShort ? '짧은' : '긴'} ${J(o, '을', '를')} 가지고 있어요.`); },
    12: () => { const [longU, shortU] = pick([['연필', '크레파스'], ['색연필', '클립'], ['숟가락', '지우개'], ['볼펜', '딱풀'], ['젓가락', '바둑돌']]), flip = Math.random() < 0.5, u1 = flip ? shortU : longU, u2 = flip ? longU : shortU, o = pick(['식탁의 짧은 쪽', '책상의 긴 쪽', '창문의 가로', '사물함의 높이', '탁자의 긴 쪽']);
      const nl = R(3, 8), ns = nl + R(2, 7), n1 = flip ? ns : nl, n2 = flip ? nl : ns, wantLong = Math.random() < 0.6, ans = wantLong ? longU : shortU;
      return mk(`${J(len(o), '은', '는')} ${u1}의 길이로 ${n1}번, ${u2}의 길이로 ${n2}번이었어요. ${J(u1, '과', '와')} ${u2} 중에서 길이가 더 ${wantLong ? '긴' : '짧은'} 것은 어느 것일까요?`, ans, [ans === u1 ? u2 : u1, '두 물건의 길이가 같아요', '알 수 없어요'],
        `같은 길이를 잴 때 단위의 길이가 길수록 잰 횟수가 적어요. ${nl}번으로 더 적게 잰 ${J(longU, '이', '가')} ${shortU}보다 더 길어요.${wantLong ? '' : ` 그래서 더 짧은 것은 ${Y(shortU)}.`}`); },
    13: () => { const n = R(1, 9), w = ['Cm', 'CM', 'cM', 'm', 'mc', 'c'];
      return Math.random() < 0.7
        ? mk(`「${n} 센티미터」를 바르게 쓴 것은 어느 것일까요?`, `${n} cm`, shuffle([...w.map(x => `${n} ${x}`), `cm ${n}`]), `${n} 센티미터는 숫자 ${J(n, '을', '를')} 먼저 쓰고, 그 뒤에 cm를 작은 글자로 써서 ${n} cm라고 써요.`)
        : mk(`「${n} cm」를 바르게 읽은 것은 어느 것일까요?`, `${n} 센티미터`, shuffle([`${n} 미터`, `${n} 센티`, `${n} 씨엠`, `${n} 밀리미터`, `${n} 킬로미터`]), `${n} cm는 ${n} 센티미터라고 읽어요.`); },
    14: () => { const v = sample(range(2, 12), 4), big = Math.random() < 0.6, k = v.indexOf(big ? Math.max(...v) : Math.min(...v));
      const st = [`1 cm가 □번이면 ${cm(v[0])}예요.`, `${v[1]} 센티미터는 1 cm가 □번이에요.`, `1 cm가 ${v[2]}번이면 □ cm예요.`, `□ cm는 1 cm가 ${v[3]}번이에요.`];
      return mk(`${st.map((s, i) => `${GA[i]}: ${s}`).join('\n')}\n□ 안에 알맞은 수가 가장 ${big ? '큰' : '작은'} 것은 어느 것일까요?`, GA[k], GA.filter((_, i) => i !== k),
        `1 cm가 ■번이면 ■ cm예요. □ 안에 알맞은 수는 ${v.map((x, i) => `${GA[i]}: ${x}`).join(', ')}이므로 가장 ${big ? '큰' : '작은'} 것은 ${Y(GA[k])}.`); },
    15: () => { const nm = sample(NAMES, 4), v = sample(range(2, 15), 4), form = shuffle([0, 0, 1, 1]), big = Math.random() < 0.7, k = v.indexOf(big ? Math.max(...v) : Math.min(...v));
      return mk(`네 친구가 길이가 적힌 카드를 한 장씩 들고 있어요.\n${nm.map((x, i) => `${x}: ${form[i] ? `1 cm가 ${v[i]}번` : cm(v[i])}`).join('\n')}\n가장 ${big ? '긴' : '짧은'} 길이가 적힌 카드를 들고 있는 친구는 누구일까요?`, nm[k], nm.filter((_, i) => i !== k),
        `1 cm가 ■번이면 ■ cm예요. 카드에 적힌 길이는 ${nm.map((x, i) => `${x} ${cm(v[i])}`).join(', ')}이므로 가장 ${big ? '긴' : '짧은'} 길이의 카드를 든 친구는 ${Y(nm[k])}.`); },
    16: () => { const n = R(5, 12), c = pick(COL);
      return cmNum(`네 변의 길이가 모두 1 cm인 칸이 이어진 모눈종이에 ${c.n} 선을 칸의 변을 따라 곧게 그었어요. 선이 지나간 칸을 색칠하면 다음과 같아요.\n${rep(c.e, n)}\n${c.n} 선의 길이는 몇 cm일까요?`, n, [], `${c.n} 선은 1 cm가 ${n}번이므로 ${Y(cm(n))}.`, 3, 16); },
    17: () => { const o = pick(['선', '색 테이프', '끈', '빨대', '막대']), ok = `${o}의 한쪽 끝을 자의 눈금 0에 맞추고, ${J(o, '을', '를')} 자와 나란히 놓아요.`;
      const bad = [`${o}의 한쪽 끝을 눈금이 없는 자의 맨 끝에 맞추고, ${J(o, '을', '를')} 자와 나란히 놓아요.`, `${o}의 한쪽 끝을 자의 눈금 0에 맞추고, ${J(o, '을', '를')} 자에 비스듬히 기울여 놓아요.`, `${o}의 한쪽 끝을 자의 눈금 0과 1 사이에 맞추고, 다른 쪽 끝의 눈금을 그대로 읽어요.`, `${J(o, '을', '를')} 자에서 멀리 떨어뜨려 놓고, 눈으로 짐작해서 읽어요.`, `${o}의 가운데를 자의 눈금 0에 맞추고, 다른 쪽 끝의 눈금을 읽어요.`];
      return mk(`자로 ${o}의 길이를 재려고 해요. 재는 방법이 바른 것은 어느 것일까요?`, ok, sample(bad, 3), `${o}의 한쪽 끝을 자의 눈금 0에 맞추고, 기울이지 않고 자와 나란히 놓은 다음 다른 쪽 끝의 눈금을 읽어요.`); },
    18: () => { const o = pick(['연필', '색연필', '크레파스', '볼펜', '빨대']), nm = sample(NAMES, 4), k = R(0, 3);
      const ok = `${o}의 한쪽 끝을 자의 눈금 0에 맞추고 자와 나란히 놓은 다음, 다른 쪽 끝의 눈금을 읽었어.`;
      const bad = sample([`${o}의 한쪽 끝을 눈금이 없는 자의 맨 끝에 맞추고, 다른 쪽 끝의 눈금을 읽었어.`, `${o}의 한쪽 끝을 자의 눈금 0에 맞추고 ${J(o, '을', '를')} 비스듬히 기울여 놓은 다음, 다른 쪽 끝의 눈금을 읽었어.`, `${o}의 한쪽 끝을 자의 눈금 0과 1 사이에 맞추고, 다른 쪽 끝의 눈금을 그대로 읽었어.`, `${o}의 한쪽 끝을 자의 눈금 1에 맞추고, 다른 쪽 끝의 눈금을 그대로 길이라고 읽었어.`], 3);
      const st = bad.slice(); st.splice(k, 0, ok);
      return mk(`네 친구가 자로 ${o}의 길이를 재었어요.\n${nm.map((x, i) => `${x}: ${st[i]}`).join('\n')}\n${o}의 길이를 가장 바르게 잰 친구는 누구일까요?`, nm[k], nm.filter((_, i) => i !== k),
        `물건의 한쪽 끝을 자의 눈금 0에 맞추고 반듯하게 놓은 다음, 다른 쪽 끝에 있는 자의 눈금을 읽어요. 바르게 잰 친구는 ${Y(nm[k])}.`); },
    19: () => { const a = R(1, 5), len = pick(range(2, 9).filter(v => v !== a)), b = a + len, o = pick(['선', '색 테이프', '끈', '막대']);
      return cmNum(`${o}의 한쪽 끝은 자의 눈금 ${a}에, 다른 쪽 끝은 눈금 ${b}에 있어요. ${o}의 길이는 몇 cm일까요?`, len, [b, a, a + b], `자의 눈금 ${a}에서 ${b}까지 1 cm가 ${len}칸이에요. 그래서 ${o}의 길이는 ${Y(cm(len))}.`, 1, 20); },
    20: () => { const L = R(2, 6), ss = sample(range(1, 6), 4), L2 = pick([L - 1, L + 1].filter(v => v >= 1)), f = (s, l) => `눈금 ${s}부터 ${s + l}까지`;
      return mk(`색 테이프를 자 위에 놓았어요. 다음 중 나타내는 길이가 다른 하나는 어느 것일까요?`, f(ss[0], L2), ss.slice(1).map(s => f(s, L)),
        `${f(ss[0], L2)}는 1 cm가 ${L2}번이므로 ${cm(L2)}이고, 나머지는 모두 1 cm가 ${L}번이므로 ${Y(cm(L))}.`); },
    21: () => { const n = R(3, 8), c = pick(COL);
      return mk(`${c.e} 한 칸의 길이는 1 cm예요. 다음 중 ${J(cm(n), '을', '를')} 바르게 나타낸 것은 어느 것일까요?`, rep(c.e, n), shuffle([n - 1, n + 1, n - 2, n + 2]).map(v => rep(c.e, v)), `1 cm가 ${n}번이면 ${Y(cm(n))}. ${c.e}가 ${n}칸인 것을 찾아요.`); },
    22: () => { const d = R(2, 7), ts = shuffle([d, ...sample(range(1, 9).filter(v => v !== d), 3)]), k = ts.indexOf(d);
      return mk(`빨간색 점 🔴을 자의 눈금 0에 맞추었어요. 다른 점들은 다음 눈금의 위치에 있어요.\n${ts.map((t, i) => `점 ${GA[i]}: 눈금 ${t}`).join('\n')}\n빨간색 점에서 ${cm(d)} 거리에 있는 점은 어느 것일까요?`, `점 ${GA[k]}`, GA.filter((_, i) => i !== k).map(g => `점 ${g}`),
        `빨간색 점이 자의 눈금 0에 있으므로 1 cm로 ${d}번 떨어져 있는 눈금 ${d}의 점을 찾아요. 눈금 ${d}에 있는 점은 점 ${Y(GA[k])}.`); },
    23: () => { const a = R(1, 4), d = pick(range(2, 6).filter(v => v !== a)), t = a + d, ts = shuffle([t, d, ...sample(range(a + 1, 12).filter(v => v !== t && v !== d), 2)]), k = ts.indexOf(t);
      return mk(`빨간색 점 🔴이 자의 눈금 ${a}에 있어요. 다른 점들은 빨간색 점의 오른쪽에 있고, 다음 눈금의 위치에 있어요.\n${ts.map((x, i) => `점 ${GA[i]}: 눈금 ${x}`).join('\n')}\n빨간색 점에서 ${cm(d)} 거리에 있는 점은 어느 것일까요?`, `점 ${GA[k]}`, GA.filter((_, i) => i !== k).map(g => `점 ${g}`),
        `눈금 ${a}에서 1 cm로 ${d}번 더 간 곳은 눈금 ${Y(t)}. 눈금 ${t}에 있는 점은 점 ${Y(GA[k])}.`); },
    24: () => { const [c1, c2] = sample(COL, 2), p = R(5, 10), s = R(1, 4), ly = R(2, p - 1), e = s + ly, d = p - ly;
      return cmNum(`${c1.n} 테이프는 자의 눈금 0부터 ${p}까지 놓여 있고, ${c2.n} 테이프는 자의 눈금 ${s}부터 ${e}까지 놓여 있어요. ${c1.n} 테이프의 길이는 ${c2.n} 테이프의 길이보다 몇 cm 더 길까요?`, d, [Math.abs(e - p), s, ly, p].filter(v => v > 0),
        `${c1.n} 테이프의 길이는 ${cm(p)}, ${c2.n} 테이프의 길이는 눈금 ${s}에서 ${e}까지 ${Y(cm(ly))}. ${p} − ${ly} = ${d}(cm) 더 길어요.`, 1, 12); },
    25: () => { const a = R(1, 3), k = R(3, 8), lo = a + k, hi = lo + 1, up = Math.random() < 0.5, nr = up ? hi : lo, ot = up ? lo : hi, ans = nr - a, o = pick(['나무 막대', '색 테이프', '못', '끈']);
      return mk(`${o}의 한쪽 끝을 자의 눈금 ${a}에 맞추었더니, 다른 쪽 끝이 눈금 ${J(lo, '과', '와')} ${hi} 사이에 있고 ${nr}에 더 가까워요. ${o}의 길이는 약 몇 cm일까요?`, `약 ${cm(ans)}`, [ot - a, nr, ot, ans + 2, ans - 2].filter(v => v > 0).map(v => `약 ${cm(v)}`),
        `${o}의 다른 쪽 끝은 눈금 ${nr}에 가까워요. 눈금 ${a}에서 ${nr}까지는 1 cm가 ${ans}번이므로 ${o}의 길이는 약 ${Y(cm(ans))}.`); },
    26: () => { const S = ['연필', '못', '지우개', '클립', '크레파스', '딱풀', '머리핀'], L = ['칠판 긴 쪽의 길이', '줄넘기의 길이', '책상 긴 쪽의 길이', '교실 문의 높이', '복도의 길이', '운동장 긴 쪽의 길이', '교실 긴 쪽의 길이'], not = Math.random() < 0.4;
      const ans = not ? pick(L) : pick(S), w = sample(not ? S : L, 3);
      return mk(`엄지손가락의 너비를 이용하여 길이를 어림하기에 ${not ? '알맞지 않은' : '알맞은'} 것은 어느 것일까요?`, ans, w, `엄지손가락의 너비는 좁으므로 길지 않은 길이를 어림하기에 알맞아요. ${not ? `${J(ans, '은', '는')} 너무 길어서 알맞지 않아요.` : `${J(ans, '은', '는')} 길지 않아서 엄지손가락의 너비로 어림하기에 알맞아요.`}`); },
    27: () => { const [a, b] = sample(range(2, 8), 2), f = (x, y) => `가 - 약 ${cm(x)}, 나 - 약 ${cm(y)}`;
      return mk(`선 가와 선 나의 한쪽 끝을 자의 눈금 0에 맞추었어요.\n선 가: 다른 쪽 끝이 눈금 ${a}보다 조금 더 간 곳에 있어요.\n선 나: 다른 쪽 끝이 눈금 ${b}에 조금 못 미치는 곳에 있어요.\n실제 길이에 가장 가까운 것끼리 바르게 이은 것은 어느 것일까요?`, f(a, b), [f(a + 1, b), f(a, b - 1), f(a + 1, b - 1), f(b, a), f(a, b + 1)],
        `선 가의 끝은 눈금 ${a}에 가까우므로 약 ${cm(a)}이고, 선 나의 끝은 눈금 ${b}에 가까우므로 약 ${Y(cm(b))}.`); },
    28: () => { const [o, lo, hi] = pick([['엄지손톱의 너비', 1, 1], ['클립의 길이', 3, 3], ['크레파스의 길이', 6, 8], ['새 연필의 길이', 17, 19], ['수학책 긴 쪽의 길이', 26, 28], ['리코더의 길이', 32, 34]]), r = R(lo, hi);
      const w = sample([2, 3, 6, 10, 12, 19, 30, 50].filter(v => v * 2 >= r * 5 || r * 2 >= v * 5), 3);
      return mk(`「${J(o, '은', '는')} 약 □입니다.」\n□ 안에 알맞은 길이는 어느 것일까요?`, cm(r), w.map(cm), `${J(o, '은', '는')} 약 ${Y(cm(r))}. 내 뼘이나 손가락 너비와 견주어 보면 알맞은 길이를 고를 수 있어요.`); },
    29: closer(['스마트폰의 긴 쪽', '필통', '공책의 짧은 쪽', '색연필'], 13, 20, '실제 길이에 가장 가깝게 어림한 친구는 누구일까요?'),
    30: closer(['젓가락', '숟가락', '빨대', '리모컨'], 12, 22, '어림을 가장 잘한 친구는 누구일까요?')
  };
  // ===== 그림으로 내는 유형 (원본 학습지처럼 자·막대·뼘·클립 그림을 보여 줘요. 그림 도구는 gen/fig.js, 이 단원만의 그림은 g214_ 로 시작해요) =====
  // 자의 눈금과 물건의 끝은 계산한 값 그대로 그려서, 그림을 읽은 답과 계산한 답이 같아요. 길이 인수는 1 cm의 10분의 1 단위(30 → 3 cm)예요.
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1 } = FIG.h;
  const HEX = { 빨간색: '#e5484d', 파란색: '#2f7fe0', 노란색: '#f2c21a', 초록색: '#3fae5a', 보라색: '#9a5fd0', 주황색: '#f0802a' }, hexOf = i => HEX[COL[+i].n], ci = c => COL.indexOf(c);
  const rc = (x, y, w, h, fill, sw = 1.6, rx = 0, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" stroke="${OL}" stroke-width="${sw}" ${extra}/>`;
  const ln = (d, col = OL, sw = 1.6, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" ${extra}/>`;
  const nums = s => String(s).split('_').map(Number);
  // 자: 눈금 0이 x0, 1 cm = u. 몸통은 눈금 0보다 반 칸 앞에서 시작해요(눈금 없는 끝). 위쪽 변이 y
  const ruler = (x0, y, u, n, h = 25) => { let t = '', b = ''; const fs = Math.min(13, u * 0.6);
    for (let k = 0; k <= n; k++) { t += `M${f1(x0 + k * u)} ${y} v9 `; if (k < n) t += `M${f1(x0 + (k + 0.5) * u)} ${y} v5 `; b += txt(x0 + k * u, y + 10 + fs, k, fs); }
    return rc(x0 - u / 2, y, (n + 1) * u, h, '#dff1fc', 1.6, 3) + ln(t, OL, 1.3) + b; };
  // 자 위에 놓는 것 (아래쪽이 yb, x1~x2). L 선, T 색 테이프, P 연필, W 나무 막대
  const item = (kind, x1, x2, yb, col) => kind === 'L' ? ln(`M${f1(x1)} ${yb - 7} H${f1(x2)}`, col, 3.6) + ln(`M${f1(x1)} ${yb - 13} V${yb - 1} M${f1(x2)} ${yb - 13} V${yb - 1}`, col, 1.8)
    : kind === 'P' ? rc(x1, yb - 10, x2 - x1 - 11, 9, col, 1.4) + rc(x1, yb - 10, 5, 9, '#f7a8c4', 1.4) + `<polygon points="${f1(x2 - 11)},${yb - 10} ${f1(x2)},${yb - 5.5} ${f1(x2 - 11)},${yb - 1}" fill="#f3d6a2" stroke="${OL}" stroke-width="1.4" stroke-linejoin="round"/><polygon points="${f1(x2 - 3.6)},${yb - 7} ${f1(x2)},${yb - 5.5} ${f1(x2 - 3.6)},${yb - 4}" fill="${OL}"/>`
    : kind === 'W' ? rc(x1, yb - 15, x2 - x1, 14, '#d6b17c', 1.4) + ln(`M${f1(x1 + 6)} ${yb - 10} H${f1(x2 - 8)} M${f1(x1 + 12)} ${yb - 5.500} H${f1(x2 - 5)}`, '#a97f47', 1)
    : rc(x1, yb - 13, x2 - x1, 12, col, 1.4);
  // 길이를 재는 단위 한 개 (x~x+w 를 꼭 맞게 차지해요)
  const unitG = (kind, x, y, w, h) => kind === '클립' ? `<rect x="${f1(x + 1)}" y="${f1(y + 2)}" width="${f1(w - 2)}" height="${f1(h - 4)}" rx="${f1((h - 4) / 2)}" fill="#fff" stroke="#51627a" stroke-width="2"/><path d="M${f1(x + w * 0.72)} ${f1(y + h / 2)} H${f1(x + w * 0.3)} a${f1(h * 0.16)} ${f1(h * 0.16)} 0 0 1 0 ${f1(-h * 0.32)} H${f1(x + w * 0.8)}" fill="none" stroke="#51627a" stroke-width="1.8"/>`
    : kind === '지우개' ? rc(x + 0.8, y + 1, w - 1.6, h - 2, '#f7a8c4', 1.6, 2) + rc(x + w * 0.3, y + 1, w * 0.4, h - 2, '#fff', 1.4)
    : kind === '딱풀' ? rc(x + 0.8, y + 1, w - 1.6, h - 2, '#cfe36a', 1.6, 2) + rc(x + w * 0.7, y + 1, w * 0.3 - 0.8, h - 2, '#f08a3c', 1.4, 2)
    : kind === '분필' ? rc(x + 0.8, y + 3, w - 1.6, h - 6, '#fff', 1.6, 4)
    : `<polygon points="${f1(x + 0.8)},${f1(y + 2)} ${f1(x + w * 0.78)},${f1(y + 2)} ${f1(x + w - 0.8)},${f1(y + h / 2)} ${f1(x + w * 0.78)},${f1(y + h - 2)} ${f1(x + 0.8)},${f1(y + h - 2)}" fill="${kind === '색연필' ? '#3fae5a' : '#f59e2b'}" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>` + rc(x + w * 0.22, y + 2, w * 0.34, h - 4, '#fff7e0', 1.3);
  // 뼘 한 번 (엄지와 새끼손가락 끝이 x, x+w 에 닿아요)
  const hand = (x, w, y) => { const cx = x + w / 2, cy = y + 27, d = `M${f1(x + 3.5)} ${y + 5} L${f1(cx)} ${cy} L${f1(x + w - 3.5)} ${y + 5} M${f1(cx - 4.5)} ${cy} V${y + 13} M${f1(cx)} ${cy} V${y + 11} M${f1(cx + 4.500)} ${cy} V${y + 13}`;
    return ln(d, OL, 7.6, 'stroke-linecap="round" stroke-linejoin="round"') + `<ellipse cx="${f1(cx)}" cy="${cy + 2}" rx="8.5" ry="8" fill="#ffd9b0" stroke="${OL}" stroke-width="1.6"/>` + ln(d, '#ffd9b0', 4.4, 'stroke-linecap="round" stroke-linejoin="round"'); };
  const bar = (cx, cy, L, deg, col, th = 10) => `<rect x="${f1(cx - L / 2)}" y="${f1(cy - th / 2)}" width="${f1(L)}" height="${th}" fill="${col}" stroke="${OL}" stroke-width="1.5" transform="rotate(${deg} ${f1(cx)} ${f1(cy)})"/>`;

  // 엇갈린 막대 2개와 길이를 본뜬 종이띠
  FIG.add('g214_cross', (i1, i2, a, b, v) => { const u = 12, A = [[-28, 52], [24, -58], [-40, 68], [36, -34]][+v % 4];
    return svg(250, 168, bar(125, 62, +a * u, A[0], hexOf(i1), 11) + bar(125, 62, +b * u, A[1], hexOf(i2), 11) + ln('M6 124 H244', '#c7d6e4', 1.4, 'stroke-dasharray="4 4"') + rc(40, 133, +a * u, 10, hexOf(i1), 1.5) + rc(40, 150, +b * u, 10, hexOf(i2), 1.5), 'big'); });
  // 여러 방향으로 놓인 막대 4개(가~라)와 길이를 본뜬 종이띠
  FIG.add('g214_sticks', (cs, ls, v) => { const u = 8, c = nums(cs), l = nums(ls), AN = [[62, -70, 56, -64], [-58, 74, -66, 60], [70, 58, -62, -74], [-72, -56, 64, 78]][+v % 4]; let b = '';
    l.forEach((n, i) => { const cx = 36 + i * 59, cy = 68, hv = n * u / 2 * Math.abs(Math.sin(AN[i] * Math.PI / 180)); b += bar(cx, cy, n * u, AN[i], hexOf(c[i]), 9) + txt(cx, cy - hv - 8, `막대 (${GA[i]})`, 11); });
    b += ln('M6 124 H244', '#c7d6e4', 1.4, 'stroke-dasharray="4 4"');
    l.forEach((n, i) => { b += txt(22, 141 + i * 16, `(${GA[i]})`, 12) + rc(42, 132 + i * 16, n * u, 9, hexOf(c[i]), 1.4); });
    return svg(250, 198, b, 'big'); });
  // 뼘으로 n번 잰 모습
  FIG.add('g214_span', n => { n = +n; const w = Math.min(40, 228 / n), x0 = (250 - n * w) / 2; let b = rc(x0, 8, n * w, 16, '#e8cfa3', 1.8, 2), t = '';
    for (let k = 0; k < n; k++) b += hand(x0 + k * w, w, 24);
    for (let k = 0; k <= n; k++) t += `M${f1(x0 + k * w)} 17 V26 `;
    return svg(250, 68, b + ln(t, '#e5484d', 1.8), 'big'); });
  // 물건과 단위 k개 (첫 개만 진하게, 나머지는 이어 놓을 자리)
  FIG.add('g214_unit', (name, kind, k) => { k = +k; const w = Math.min(54, 220 / k), x0 = (250 - k * w) / 2; let b = rc(x0, 6, k * w, 30, '#bfe3f7', 1.8, 6) + txt(125, 26, name, 14), g = '';
    b += ln(`M${f1(x0)} 4 V74 M${f1(x0 + k * w)} 4 V74`, '#e5484d', 1.3, 'stroke-dasharray="4 3"') + unitG(kind, x0, 48, w, 20);
    for (let i = 1; i < k; i++) g += unitG(kind, x0 + i * w, 48, w, 20);
    return svg(250, 78, b + `<g opacity="0.300">${g}</g>`, 'big'); });
  // 물건을 두 가지 단위로 잰 모습 (단위 a개, b개를 이어 놓아요)
  FIG.add('g214_units', (name, k1, a, k2, b0) => { const x0 = 58, L = 196; let b = rc(x0, 6, L, 22, '#c9ecc0', 1.8, 6) + txt(28, 22, name, 12) + txt(28, 50, k1, 12) + txt(28, 78, k2, 12);
    for (let i = 0; i < +a; i++) b += unitG(k1, x0 + i * L / +a, 36, L / +a, 20);
    for (let i = 0; i < +b0; i++) b += unitG(k2, x0 + i * L / +b0, 64, L / +b0, 20);
    return svg(260, 92, b + ln(`M${x0} 3 V88 M${x0 + L} 3 V88`, '#e5484d', 1.3, 'stroke-dasharray="4 3"'), 'big'); });
  // 길이가 다른 막대 2개
  FIG.add('g214_two', (i1, i2, a, b) => { const u = 28, one = (y, n, col) => ln(`M22 ${y} H${22 + n * u}`, col, 6) + ln(`M22 ${y - 8} V${y + 8} M${22 + n * u} ${y - 8} V${y + 8}`, col, 2.4);
    return svg(240, 62, one(18, +a, hexOf(i1)) + one(44, +b, hexOf(i2)), 'big'); });
  // 1 cm 모눈 위에 그은 선
  FIG.add('g214_grid', (cols, s0, n, i) => { cols = +cols; const s = Math.min(22, 240 / cols), x0 = (250 - cols * s) / 2; let d = '';
    for (let k = 0; k <= cols; k++) d += `M${f1(x0 + k * s)} 5 V${f1(5 + 2 * s)} `; for (let j = 0; j <= 2; j++) d += `M${f1(x0)} ${f1(5 + j * s)} H${f1(x0 + cols * s)} `;
    return svg(250, f1(2 * s + 10), `<rect x="${f1(x0)}" y="5" width="${f1(cols * s)}" height="${f1(2 * s)}" fill="#fff"/>` + ln(d, '#9aa9bb', 1.2) + ln(`M${f1(x0 + +s0 * s)} ${f1(5 + s)} H${f1(x0 + (+s0 + +n) * s)}`, hexOf(i), 4), 'big'); });
  // 자 한 개와 그 위에 놓인 것들. spec: 종류.색.시작.끝 (L 선, T 테이프, U 위쪽 테이프, W 나무 막대, D 빨간 점, 가~라 검은 점)
  FIG.add('g214_rul', (n, spec) => { n = +n; const u = 242 / (n + 1), x0 = 4 + u / 2, y = /(^|_)[D가나다라]\./.test(spec) ? 42 : /(^|_)U\./.test(spec) ? 32 : 18, X = v => x0 + v / 10 * u; let b = '', top = ''; let rank = 0;
    String(spec).split('_').forEach(it => { const [k, c, p, q] = it.split('.');
      if (k === 'U') top += ln(`M${f1(X(+p))} ${y - 30} V${y} M${f1(X(+q))} ${y - 30} V${y}`, '#e5484d', 1.2, 'stroke-dasharray="3 3"') + rc(X(+p), y - 29, X(+q) - X(+p), 12, hexOf(c), 1.4);
      else if (k === 'D') b += `<circle cx="${f1(X(+p))}" cy="${y - 7}" r="4.500" fill="#e5484d" stroke="${OL}" stroke-width="1.3"/>`;
      else if (GA.includes(k)) { const yy = y - 8 - (rank++ % 2) * 14; b += ln(`M${f1(X(+p))} ${yy} V${y}`, '#9aa9bb', 1, 'stroke-dasharray="2 2"') + `<circle cx="${f1(X(+p))}" cy="${yy}" r="3.600" fill="${OL}"/>` + txt(X(+p), yy - 7, k, 12, '#1d5fbf'); }
      else b += item(k, X(+p), X(+q), y, k === 'W' ? '' : hexOf(c)); });
    return svg(250, y + 30, ruler(x0, y, u, n) + top + b, 'big'); });
  // 자 4개(가~라)에 물건을 놓은 모습. spec: 모양.시작.끝 (f 나란히, t 비스듬히)
  FIG.add('g214_rows', (n, kind, i, spec, rh) => { n = +n; rh = +rh || 46; const u = 218 / (n + 1), x0 = 28 + u / 2, X = v => x0 + v / 10 * u; let b = '';
    String(spec).split('_').forEach((it, r) => { const [m, p, q] = it.split('.'), y = 2 + r * rh + (rh - 27), g = item(kind, X(+p), X(+q), y, hexOf(i));
      b += txt(12, y + 8, GA[r], 14, '#1d5fbf') + ruler(x0, y, u, n, 24) + (m === 't' ? `<g transform="rotate(-6 ${f1(X(+p))} ${y})">${g}</g>` : g); });
    return svg(250, 4 * rh + 4, b, 'big'); });
  // 막대 4개(가~라)와 아래쪽 자. spec: 시작-끝 (cm)
  FIG.add('g214_bars', (n, spec, i) => { n = +n; const u = 218 / (n + 1), x0 = 28 + u / 2, y = 80; let b = '', g = '';
    for (let k = 0; k <= n; k++) g += `M${f1(x0 + k * u)} 4 V${y} `;
    String(spec).split('_').forEach((it, r) => { const [p, q] = it.split('-').map(Number); b += txt(12, 18 + r * 18, GA[r], 14, '#1d5fbf') + rc(x0 + p * u, 7 + r * 18, (q - p) * u, 12, hexOf(i), 1.4); });
    return svg(250, 110, ln(g, '#9aa9bb', 1, 'stroke-dasharray="2 3"') + b + ruler(x0, y, u, n), 'big'); });

  const ord4 = (q, a, e) => ({ q, c: GA.slice(), a, e });   // 보기가 가·나·다·라 로 차례가 있는 문제
  const howQ = (kind, objs, tail) => () => { const o = pick(objs), L = R(3, 5), c = pick(COL), modes = shuffle(['ok', 'edge', 'half', 'tilt']), a = modes.indexOf('ok');
    const sp = { ok: `f.0.${L * 10}`, edge: `f.-5.${L * 10 - 5}`, half: `f.5.${L * 10 + 5}`, tilt: `t.0.${L * 10}` };
    return ord4(`${tail(o)}\n${fg('g214_rows', L + 2, kind, ci(c), modes.map(m => sp[m]).join('_'), 54)}`, a,
      `${J(GA[a], '은', '는')} ${o}의 한쪽 끝을 자의 눈금 0에 맞추고 자와 나란히 놓았어요. 나머지는 한쪽 끝을 눈금 0에 맞추지 않았거나 ${J(o, '을', '를')} 비스듬히 놓았어요.`); };
  Object.assign(T, {
    1: () => { const [c1, c2] = sample(COL, 2), obj = pick(['막대', '색 테이프', '리본', '빨대']), eq = Math.random() < 0.15, a = R(3, 9), b = eq ? a : pick(range(3, 9).filter(v => v !== a));
      const longer = c => `${c.n} ${obj}의 길이가 더 길어요.`, same = `두 ${obj}의 길이가 같아요.`, ans = eq ? same : longer(a > b ? c1 : c2);
      return mk(`${c1.n} ${J(obj, '과', '와')} ${c2.n} ${J(obj, '이', '가')} 서로 엇갈려 놓여 있어요. 종이띠에 길이를 본뜬 다음, 한쪽 끝을 맞추어 나란히 놓았어요.\n${fg('g214_cross', ci(c1), ci(c2), a, b, R(0, 3))}\n알맞은 말은 어느 것일까요?`, ans, [longer(c1), longer(c2), same, `두 ${obj}의 길이는 비교할 수 없어요.`],
        eq ? `길이를 본뜬 종이띠를 맞대어 보면 두 종이띠의 길이가 같아요. 그래서 두 ${obj}의 길이가 같아요.` : `길이를 본뜬 다음 맞대어 비교하면 ${(a > b ? c1 : c2).n} 종이띠가 더 길어요. 그래서 ${(a > b ? c1 : c2).n} ${obj}의 길이가 더 길어요.`); },
    2: () => { const ls = sample(range(3, 12), 4), cs = sample(COL, 4), hi = ls.indexOf(Math.max(...ls)), lo = ls.indexOf(Math.min(...ls)), f = (i, k) => `(${GA[i]}), (${GA[k]})`;
      const others = shuffle([0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].filter(k => k !== i).map(k => f(i, k)))).filter(s => s !== f(lo, hi));
      return mk(`여러 방향으로 놓인 막대 네 개의 길이를 종이띠에 본뜬 다음, 한쪽 끝을 맞추어 나란히 놓았어요.\n${fg('g214_sticks', cs.map(ci).join('_'), ls.join('_'), R(0, 3))}\n가장 긴 막대와 가장 짧은 막대를 순서대로 고른 것은 어느 것일까요?`, f(hi, lo), [f(lo, hi), ...others],
        `한쪽 끝을 맞추고 다른 쪽 끝을 비교해요. 가장 긴 막대는 (${GA[hi]})이고, 가장 짧은 막대는 (${GA[lo]})예요.`); },
    5: () => { const o = pick(['책상의 긴 쪽', '탁자의 긴 쪽', '창문의 가로', '칠판의 짧은 쪽', '사물함의 높이', '식탁의 긴 쪽']), n = R(3, 9);
      return mk(`${J(o, '을', '를')} 뼘으로 재었어요.\n${fg('g214_span', n)}\n${J(len(o), '은', '는')} 뼘으로 몇 번일까요?`, `${n}번`, near(n, 1, 12).map(v => `${v}번`), `한쪽 끝에서 다른 쪽 끝까지 뼘을 빈틈없이 이어서 재었더니 ${n}번이에요. 그래서 ${J(len(o), '은', '는')} 뼘으로 ${n}번이에요.`); },
    6: () => { const o = pick(['필통', '풀', '숟가락', '색연필', '가위']), u = pick(['클립', '지우개', '크레파스', '분필']), k = R(2, 5);
      return mk(`${o}의 길이를 ${ro(u)} 재려고 해요.\n${fg('g214_unit', o, u, k)}\n${o}의 길이는 ${ro(u)} 몇 번쯤일까요?`, `${k}번`, [k + 1, k - 1, k + 2, k - 2, k + 3].filter(v => v >= 1).map(v => `${v}번`),
        `${J(u, '을', '를')} 빈틈없이 이어 놓으면 ${o}의 한쪽 끝에서 다른 쪽 끝까지 ${k}개를 놓을 수 있어요. 그래서 ${o}의 길이는 ${ro(u)} ${k}번쯤이에요.`); },
    7: () => { const o = pick(['치약', '필통', '리코더', '국자']), [u1, u2] = pick([['크레파스', '클립'], ['딱풀', '지우개'], ['분필', '클립'], ['색연필', '지우개']]), m = R(2, 3), a = R(2, 3), b = a * m, f = (x, y) => `㉠ ${x}, ㉡ ${y}`;
      return mk(`${o}의 길이를 여러 가지 단위로 재었어요.\n${fg('g214_units', o, u1, a, u2, b)}\n「${o}의 길이는 ${ro(u1)} ㉠번이고, ${ro(u2)} ㉡번입니다.」\n㉠, ㉡에 알맞은 수가 바르게 짝 지어진 것은 어느 것일까요?`, f(a, b), [f(b, a), f(a, b - 1), f(a, b + 1), f(a - 1, b), f(a + 1, b), f(a, m)],
        `${o}의 길이는 ${ro(u1)} ${a}번, ${ro(u2)} ${b}번이에요. 단위가 짧을수록 재는 횟수가 많아져요.`); },
    10: () => { const [A, B] = sample(NAMES, 2), [c1, c2] = sample(COL, 2), n = R(3, 8), [l1, l2] = sample(range(2, 7), 2), o = pick(['줄넘기 줄', '끈', '리본', '털실']), wantShort = Math.random() < 0.6;
      const aLong = l1 > l2, ans = wantShort ? (aLong ? B : A) : (aLong ? A : B), cl = aLong ? c1 : c2, cs = aLong ? c2 : c1;
      return mk(`${A}의 ${o} 길이는 ${c1.n} 막대로 ${n}번이고, ${B}의 ${o} 길이는 ${c2.n} 막대로 ${n}번이에요.\n${fg('g214_two', ci(c1), ci(c2), l1, l2)}\n${J(o, '이', '가')} 더 ${wantShort ? '짧은' : '긴'} 사람은 누구일까요?`, ans, [ans === A ? B : A, `두 사람의 ${o} 길이가 같아요`, '알 수 없어요'],
        `잰 횟수가 ${n}번으로 같고 ${cl.n} 막대가 ${cs.n} 막대보다 더 길어요. 그래서 ${(wantShort ? cs : cl).n} 막대로 잰 ${ans}의 ${J(o, '이', '가')} 더 ${wantShort ? '짧아요' : '길어요'}.`); },
    16: () => { const n = R(5, 11), c = pick(COL), s0 = R(0, 2), cols = Math.min(13, s0 + n + R(0, 2));
      return cmNum(`각 칸의 네 변의 길이가 모두 1 cm일 때, ${c.n} 선의 길이는 몇 cm일까요?\n${fg('g214_grid', cols, s0, n, ci(c))}`, n, [cols], `${c.n} 선은 1 cm인 칸의 변을 ${n}개 지나요. 1 cm가 ${n}번이므로 ${Y(cm(n))}.`, 3, 16); },
    17: howQ('L', ['선'], o => `자로 ${o}의 길이를 재려고 해요. 재는 방법이 바른 것은 어느 것일까요?`),
    18: howQ('P', ['연필', '색연필'], o => `자를 이용하여 ${o}의 길이를 가장 바르게 잰 것은 어느 것일까요?`),
    19: () => { const a = R(1, 4), L = pick(range(2, 7).filter(v => v !== a)), b = a + L, o = pick(['선', '색 테이프']), c = pick(COL);
      return cmNum(`${o}의 길이는 몇 cm일까요?\n${fg('g214_rul', Math.max(b + 1, 7), `${o === '선' ? 'L' : 'T'}.${ci(c)}.${a * 10}.${b * 10}`)}`, L, [b, a, a + b], `${o}의 한쪽 끝은 자의 눈금 ${a}에, 다른 쪽 끝은 눈금 ${b}에 있어요. 눈금 ${a}에서 ${b}까지 1 cm가 ${L}칸이므로 ${o}의 길이는 ${Y(cm(L))}.`, 1, 20); },
    20: () => { const L = R(2, 4), L2 = pick([L - 1, L + 1]), k = R(0, 3), ss = sample(range(0, 4), 4), ls = ss.map((_, i) => i === k ? L2 : L), n = Math.max(7, ...ss.map((s, i) => s + ls[i] + 1));
      return ord4(`색 테이프를 자 위에 놓았어요. 나타내는 길이가 다른 하나는 어느 것일까요?\n${fg('g214_rows', n, 'T', ci(pick(COL)), ss.map((s, i) => `f.${s * 10}.${(s + ls[i]) * 10}`).join('_'), 44)}`, k,
        `눈금 사이의 칸 수를 세어 봐요. ${ss.map((s, i) => `${GA[i]}: 눈금 ${s}부터 ${s + ls[i]}까지 ${cm(ls[i])}`).join(', ')}. ${GA[k]}만 ${cm(L2)}이고, 나머지는 모두 ${Y(cm(L))}.`); },
    21: () => { const n = R(3, 7), ls = shuffle([n, ...sample([n - 2, n - 1, n + 1, n + 2], 3)]), k = ls.indexOf(n), ss = ls.map(() => R(0, 2)), N = Math.max(8, ...ss.map((s, i) => s + ls[i] + 1));
      return ord4(`자를 보고 답하세요. ${J(cm(n), '을', '를')} 바르게 나타낸 것은 어느 것일까요?\n${fg('g214_bars', N, ss.map((s, i) => `${s}-${s + ls[i]}`).join('_'), ci(pick(COL)))}`, k,
        `1 cm가 ${n}번이면 ${Y(cm(n))}. ${J(GA[k], '은', '는')} 눈금 ${ss[k]}부터 ${ss[k] + n}까지 1 cm가 ${n}번이므로 ${Y(cm(n))}.`); },
    22: () => { const d = R(2, 7), ts = shuffle([d, ...sample(range(1, 9).filter(v => v !== d), 3)]), k = ts.indexOf(d);
      return mk(`빨간색 점에서 ${cm(d)} 거리에 있는 점은 어느 것일까요?\n${fg('g214_rul', 9, `D.0.0_${ts.map((t, i) => `${GA[i]}.0.${t * 10}`).join('_')}`)}`, `점 ${GA[k]}`, GA.filter((_, i) => i !== k).map(g => `점 ${g}`),
        `빨간색 점이 자의 눈금 0에 있으므로 1 cm로 ${d}번 떨어져 있는 눈금 ${d}의 점을 찾아요. 눈금 ${d}에 있는 점은 점 ${Y(GA[k])}.`); },
    23: () => { const a = R(1, 4), d = R(2, 5), t = a + d, ok = v => v !== a && v !== t && Math.abs(v - a) !== d, trap = ok(d) ? [d] : [], ts = shuffle([t, ...trap, ...sample(range(0, 10).filter(v => ok(v) && v !== d), 3 - trap.length)]), k = ts.indexOf(t);
      return mk(`빨간색 점에서 ${cm(d)} 거리에 있는 점은 어느 것일까요?\n${fg('g214_rul', 10, `D.0.${a * 10}_${ts.map((x, i) => `${GA[i]}.0.${x * 10}`).join('_')}`)}`, `점 ${GA[k]}`, GA.filter((_, i) => i !== k).map(g => `점 ${g}`),
        `빨간색 점은 자의 눈금 ${a}에 있어요. 눈금 ${a}에서 1 cm로 ${d}번 더 간 곳은 눈금 ${Y(t)}. 눈금 ${t}에 있는 점은 점 ${Y(GA[k])}.`); },
    24: () => { const [c1, c2] = sample(COL, 2), p = R(5, 9), s = R(1, 3), ly = R(2, p - 1), e = s + ly, d = p - ly;
      return cmNum(`${c1.n} 테이프의 길이는 ${c2.n} 테이프의 길이보다 몇 cm 더 길까요?\n${fg('g214_rul', Math.max(p, e) + 1, `U.${ci(c1)}.0.${p * 10}_T.${ci(c2)}.${s * 10}.${e * 10}`)}`, d, [Math.abs(e - p), s, ly, p].filter(v => v > 0),
        `${c1.n} 테이프는 자의 눈금 0부터 ${p}까지이므로 ${cm(p)}, ${c2.n} 테이프는 눈금 ${s}부터 ${e}까지이므로 ${Y(cm(ly))}. ${p} − ${ly} = ${d}(cm) 더 길어요.`, 1, 12); },
    25: () => { const a = R(1, 3), k = R(3, 6), lo = a + k, hi = lo + 1, up = Math.random() < 0.5, nr = up ? hi : lo, ot = up ? lo : hi, ans = nr - a, o = pick(['나무 막대', '색 테이프']);
      return mk(`${o}의 길이는 약 몇 cm일까요?\n${fg('g214_rul', hi + 1, `${o === '나무 막대' ? 'W' : 'T'}.${ci(pick(COL))}.${a * 10}.${lo * 10 + (up ? 7 : 3)}`)}`, `약 ${cm(ans)}`, [ot - a, nr, ot, ans + 2, ans - 2].filter(v => v > 0).map(v => `약 ${cm(v)}`),
        `${o}의 한쪽 끝은 자의 눈금 ${a}에 있고, 다른 쪽 끝은 눈금 ${J(lo, '과', '와')} ${hi} 사이에서 ${nr}에 더 가까워요. 눈금 ${a}에서 ${nr}까지는 1 cm가 ${ans}번이므로 ${o}의 길이는 약 ${Y(cm(ans))}.`); },
    27: () => { const [a, b] = sample(range(2, 8), 2), [c1, c2] = sample(COL, 2), f = (x, y) => `가 - 약 ${cm(x)}, 나 - 약 ${cm(y)}`;
      return mk(`선 가와 선 나의 실제 길이에 가장 가까운 것끼리 바르게 이은 것은 어느 것일까요?\n선 가\n${fg('g214_rul', 9, `L.${ci(c1)}.0.${a * 10 + 3}`)}\n선 나\n${fg('g214_rul', 9, `L.${ci(c2)}.0.${b * 10 - 3}`)}`, f(a, b), [f(a + 1, b), f(a, b - 1), f(a + 1, b - 1), f(b, a), f(a, b + 1)],
        `선 가의 끝은 눈금 ${a}보다 조금 더 간 곳에 있어 눈금 ${a}에 가까우므로 약 ${cm(a)}이고, 선 나의 끝은 눈금 ${b}에 조금 못 미쳐 눈금 ${b}에 가까우므로 약 ${Y(cm(b))}.`); }
  });
  const META = { 1: ['구체물을 이용하여 길이를 비교하는 방법 알아보기', 86], 2: ['구체물을 이용하여 길이를 비교하는 방법 알아보기', 70], 3: ['길이를 잴 때 사용할 수 있는 단위 알아보기', 80], 4: ['길이를 잴 때 사용할 수 있는 단위 알아보기', 79], 5: ['몸의 일부분으로 길이 재기', 85], 6: ['물건으로 길이 재기', 74], 7: ['물건으로 길이 재기', 79], 8: ['같은 단위로 잰 길이 비교하기', 75], 9: ['같은 단위로 잰 길이 비교하기', 86], 10: ['다른 단위로 잰 길이 비교하기', 75],
    11: ['다른 단위로 잰 길이 비교하기', 76], 12: ['단위의 길이 비교하기', 72], 13: ['1cm 알아보기', 91], 14: ['1cm 알아보기', 76], 15: ['cm로 나타내어 길이 비교하기', 88], 16: ['선의 길이 구하기', 89], 17: ['물체의 한쪽 끝을 자의 눈금 0에 맞추어 길이 재기', 83], 18: ['물체의 한쪽 끝을 자의 눈금 0에 맞추어 길이 재기', 84], 19: ['물체의 한쪽 끝을 자의 눈금 0에 맞추지 않았을 때 길이 재기', 81], 20: ['물체의 한쪽 끝을 자의 눈금 0에 맞추지 않았을 때 길이 재기', 80],
    21: ['자로 길이를 직접 재어 보기', 78], 22: ['길이에 맞게 선 긋기', 77], 23: ['길이에 맞게 선 긋기', 72], 24: ['주어진 자를 이용하여 길이 비교하기', 72], 25: ['길이를 약 몇 cm로 나타내기', 55], 26: ['길이 어림하기', 72], 27: ['실제 길이에 가까운 것 찾기', 84], 28: ['실제 길이에 가까운 것 찾기', 79], 29: ['더 가깝게 어림한 것 찾기', 84], 30: ['더 가깝게 어림한 것 찾기', 84] };
  return C.unit({ unit: '길이 재기', key: '2-1-3', max: 50, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_1_4;
