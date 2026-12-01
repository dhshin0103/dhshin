// 스쿨 go 문제 생성기 — 초2 2학기 6단원 「규칙 찾기」 (22개정)
// 출처: 스쿨플랫 학습지 「초2 [2-2] 06. 규칙 찾기」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 그림(무늬·쌓기나무·표·달력)은 이모지 줄과 글자 표로 옮겼어요.
const GEN_2_2_6 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const seq = (pat, len, sym, from = 0) => Array.from({ length: len }, (_, i) => sym[pat[(from + i) % pat.length]]);
  const ea = n => J(n, '이어야', '여야');   // 30이어야 / 27이어야 / 4여야

  // ---------- 1~4: 반복되는 규칙 (한 가지) ----------
  const SHAPE = ['○', '◇', '☆', '△', '♡', '◎'], EMO = ['🔺', '🟩', '🔶', '🔵', '⭐', '💜'], DARK = ['♥', '◆', '★', '●', '▲', '♣'];
  const one = (pool, pats, lens) => () => { const pat = pick(pats), items = sample(pool, 4), len = pick(lens), row = seq(pat, len, items), pos = len === 8 && pat.length === 4 ? R(4, 7) : len - 1, ans = row[pos];
    return mk(`${row.map((x, i) => i === pos ? '□' : x).join(' ')}\n규칙을 찾아 □ 안에 알맞은 모양을 고르세요. 어느 것일까요?`, ans, items.filter(x => x !== ans), `${[...pat].map(i => items[i]).join(' ')} 모양이 차례로 반복돼요. 그래서 □ 안에는 ${ans} 모양이 와요.`); };

  // ---------- 5~7: 반복되는 규칙 (두 가지: 모양과 색) ----------
  const SE = { '□': ['🟥', '🟦', '🟩', '🟨', '🟪', '🟧'], '♡': ['❤️', '💙', '💚', '💛', '💜', '🧡'], '○': ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠'] }, CN = ['빨간색', '파란색', '초록색', '노란색', '보라색', '주황색'];
  const two = kind => () => { const sh = sample(Object.keys(SE), 2), spat = pick([[0, 1, 0], [0, 1, 1], [0, 0, 1]]), col = sample(range(0, 5), 2);
    const cell = i => SE[sh[spat[i % 3]]][col[i % 2]], rows = [0, 1].map(r => range(0, 8).map(c => cell(r * 9 + c)).join('')).join('\n');
    const sname = spat.map(i => `${sh[i]} 모양`).join(', '), c0 = CN[col[0]], c1 = CN[col[1]];
    const good = [`${sname}이 반복됩니다.`, `${c0}, ${c1}이 반복됩니다.`, '↗ 방향으로 같은 색이 반복됩니다.', '↘ 방향으로 같은 색이 반복됩니다.'];
    const bad = { shape: `${sh[0]} 모양, ${sh[1]} 모양이 반복됩니다.`, down: '↓ 방향으로 같은 색이 반복됩니다.', color: `${c0}, ${c1}, ${c1}이 반복됩니다.` }[kind];
    const e = { shape: `모양은 ${sname}이 반복돼요. ${sh[0]} 모양, ${sh[1]} 모양만 반복되는 것이 아니에요.`, down: `↓ 방향으로는 ${J(c0, '과', '와')} ${c1}이 서로 달라요. ↗ 방향 또는 ↘ 방향으로 같은 색이 반복돼요.`, color: `색은 ${c0}, ${c1}이 반복돼요.` }[kind];
    return mk(`${rows}\n그림을 보고 규칙을 잘못 설명한 것은 어느 것일까요?`, bad, shuffle(good), e); };

  // ---------- 8~10: 숫자로 바꾸어 나타내기 ----------
  const SETS = [[['장갑', '🧤'], ['양말', '🧦'], ['목도리', '🧣']], [['야구공', '⚾'], ['축구공', '⚽'], ['농구공', '🏀']], [['집게', '📎'], ['크레파스', '🖍️'], ['자', '📏']], [['사과', '🍎'], ['귤', '🍊'], ['포도', '🍇']], [['강아지', '🐶'], ['고양이', '🐱'], ['토끼', '🐰']], [['모자', '🧢'], ['안경', '👓'], ['우산', '☂️']]];
  const P3 = [[0, 1, 2]], P4 = [[0, 0, 1, 2], [0, 1, 1, 2], [0, 1, 2, 2]];
  const toNum = (pats, widths) => () => { const pat = pick(pats), p = pat.length, w = pick(widths.filter(v => v % p)), it = shuffle(pick(SETS)), num = [1, 2, 3];
    const two = (pt, off) => `${seq(pt, w, num).join(' ')} / ${seq(pt, w, num, off).join(' ')}`, ok = two(pat, w);
    const wrongs = [two(pat, 0), ...range(1, p - 1).filter(o => o !== w % p).map(o => two(pat, o)), ...shuffle([...P3, ...P4].filter(q => q.join() !== pat.join())).map(q => two(q, w))];
    return mk(`${seq(pat, w, it).map(x => x[1]).join(' ')}\n${seq(pat, w, it, w).map(x => x[1]).join(' ')}\n위와 같은 규칙으로 놓여 있는 ${it.map(x => x[0]).join(', ')}${C.hasBat(it[2][0]) ? '을' : '를'} 보고 ${J(it[0][0], '은', '는')} 1, ${J(it[1][0], '은', '는')} 2, ${J(it[2][0], '은', '는')} 3으로 바꾸어 표로 나타냈어요. 바르게 나타낸 것은 어느 것일까요? (/ 는 줄이 바뀌는 곳이에요.)`, ok, wrongs,
      `${pat.map(i => it[i][0]).join(', ')}의 차례로 반복돼요. 수로 바꾸면 윗줄은 ${seq(pat, w, num).join(' ')}, 아랫줄은 ${Y(seq(pat, w, num, w).join(' '))}.`); };

  // ---------- 11~13: 회전하는 무늬 ----------
  const turn = (arrows, fixedPos) => () => { const cw = Math.random() < 0.5, s = R(0, 3), row = range(0, 6).map(i => arrows[(((s + (cw ? i : -i)) % 4) + 4) % 4]), pos = fixedPos || R(4, 6), ans = row[pos];
    return mk(`${row.map((x, i) => i === pos ? '□' : x).join(' ')}\n화살표가 규칙에 따라 돌아가고 있어요. □ 안에 알맞은 모양은 어느 것일까요?`, ans, arrows.filter(x => x !== ans), `화살표가 시계 ${cw ? '' : '반대 '}방향으로 한 칸씩(네 번 돌면 제자리) 돌아가는 규칙이에요. ${row[pos - 1]} 다음에는 ${ans} 모양이 와요.`); };
  const clockE = h => String.fromCodePoint(0x1F550 + h - 1), hr = v => ((v % 12) + 12) % 12 || 12;

  // ---------- 15~19: 쌓기나무 ----------
  const STACK = ['1층 🟫', '1층 🟫🟫', '1층 🟫🟫🟫', '1층 🟫, 2층 🟫', '1층 🟫🟫, 2층 🟫', '1층 🟫🟫🟫, 2층 🟫', '1층 🟫🟫, 2층 🟫🟫'], CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦'];
  const blocks = ns => ns.map(n => '🟫'.repeat(n)).join(' | ');
  const grow = (as, ds, show) => () => { const a = pick(as), d = pick(ds), s = range(0, show - 1).map(i => a + i * d), ans = a + show * d;
    return mk(`${blocks(s)} | □\n위와 같은 규칙으로 쌓기나무를 늘어놓았어요. □에 들어갈 모양의 쌓기나무는 몇 개일까요?`, `${ans}개`, shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans - d, ans + d].filter(v => v >= 1)).map(v => `${v}개`), `쌓기나무의 개수가 ${s.slice(0, 3).map(v => `${v}개`).join(', ')}……로 ${d}개씩 늘어나는 규칙이에요. 따라서 □에 들어갈 모양의 쌓기나무는 ${s[show - 1]} + ${d} = ${ans}(개)예요.`); };

  // ---------- 20~29: 덧셈표·곱셈표 ----------
  const tbl = (op, cols, rows, cell, colLab = c => c, rowLab = r => r) => [`${op} | ${cols.map(colLab).join(' ')}`, ...rows.map(r => `${rowLab(r)} | ${cols.map(c => cell(r, c)).join(' ')}`)].join('\n');
  const hd = (s, d) => range(0, 4).map(i => s + i * d), add = (r, c) => r + c;
  const diag = (a, k) => `빨간색 선 위에 있는 수들은 ${a}부터 ${k}씩 커집니다.`, right = k => `같은 줄에서 오른쪽으로 갈수록 ${k}씩 커집니다.`, down = k => `같은 줄에서 아래쪽으로 갈수록 ${k}씩 커집니다.`;
  const LINE1 = '맨 왼쪽 위 칸에서 맨 오른쪽 아래 칸까지(↘ 방향) 빨간색 선을 그었어요.', LINE2 = '맨 왼쪽 아래 칸에서 맨 오른쪽 위 칸까지(↗ 방향) 빨간색 선을 그었어요.';
  const addQ = (h, line) => `${tbl('+', h, h, add)}\n덧셈표에 ${line}\n덧셈표를 보고 바르게 설명한 것은 어느 것일까요?`;
  const mulRow = () => { const n = R(2, 8), rows = [n - 1, n, n + 1], say = k => `${k}씩 커집니다.`;
    return mk(`${tbl('×', range(1, 7), rows, (r, c) => r * c, c => c, r => r === n ? `▶${r}` : r)}\n곱셈표에서 ▶ 표시한 줄의 수들에 색칠했어요. 색칠한 수들은 어떤 규칙이 있을까요?`, say(n), shuffle([n - 1, n + 1, n + 2, n - 2, n + 3].filter(v => v >= 1 && v <= 9)).map(say), `색칠한 수는 ${range(1, 7).map(c => n * c).join(', ')}${J('', '', '')}로 ${n}단 곱셈구구예요. ${n}씩 커지는 규칙이 있어요.`); };
  const LAB = ['㉠', '㉡', '㉢', '㉣'];
  const mulFill = (heads, notForm) => () => { const h = pick(heads), ri = sample(range(0, h.length - 1), 4).sort((a, b) => a - b), ci = sample(range(0, h.length - 1), 4), cells = ri.map((r, k) => ({ r: h[r], c: h[ci[k]], lab: LAB[k] }));
    const at = (r, c) => { const f = cells.find(x => x.r === r && x.c === c); return f ? f.lab : r * c; };
    const wrongV = x => { const v = x.r * x.c; return pick([v + x.r, v - x.r, v + x.c, v - x.c, v + 1, v - 1, v + 2].filter(w => w > 0 && w <= 81 && w !== v)); };
    const odd = R(0, 3), ch = cells.map((x, k) => `${x.lab} ${(k === odd) === !!notForm ? wrongV(x) : x.r * x.c}`), o = cells[odd], v = o.r * o.c;
    return mk(`${tbl('×', h, h, at)}\n곱셈표의 ㉠~㉣에 알맞은 수${notForm ? '가 아닌 것은' : '를 바르게 쓴 것은'} 어느 것일까요?`, ch[odd], ch.filter((_, k) => k !== odd),
      notForm ? `${o.lab} 칸은 ${o.r} × ${o.c} = ${ea(v)} 해요. 나머지 칸은 ${cells.filter(x => x !== o).map(x => `${x.lab} ${x.r * x.c}`).join(', ')}${Y(cells.filter(x => x !== o).slice(-1)[0].r * cells.filter(x => x !== o).slice(-1)[0].c).replace(/^\d+/, '')}.` : `${o.lab} 칸은 ${o.r} × ${o.c} = ${Y(v)}. 다른 칸에 알맞은 수는 ${cells.filter(x => x !== o).map(x => `${x.lab} ${x.r * x.c}`).join(', ')}${Y(cells.filter(x => x !== o).slice(-1)[0].r * cells.filter(x => x !== o).slice(-1)[0].c).replace(/^\d+/, '')}.`); };

  const T = {
    1: () => { const items = sample(SHAPE, 3), row = seq([0, 1, 2], 9, items), [p1, p2] = pick([[6, 8], [6, 7], [7, 8], [5, 7], [4, 8]]), ans = `${row[p1]}, ${row[p2]}`;
      return mk(`${row.map((x, i) => i === p1 || i === p2 ? '□' : x).join(' ')}\n규칙을 찾아 빈칸 □에 들어갈 모양을 차례로 쓴 것은 어느 것일까요?`, ans, shuffle(items.flatMap(x => items.map(y => `${x}, ${y}`))), `${items.join(' ')} 모양이 차례로 반복돼요. 그래서 빈칸에는 차례로 ${ans} 모양이 들어가요.`); },
    2: () => { const items = sample(EMO, 3), len = pick([6, 7, 8]), row = seq([0, 1, 2], len + 2, items), ans = `${row[len]} ${row[len + 1]}`;
      return mk(`${row.slice(0, len).join(' ')} □ □\n규칙에 맞게 빈칸 두 곳에 들어갈 모양을 차례로 나타낸 것은 어느 것일까요?`, ans, shuffle(items.flatMap(x => items.filter(y => y !== x).map(y => `${x} ${y}`))), `${items.join(' ')} 모양이 차례로 반복되는 규칙이에요. 그래서 빈칸에는 차례로 ${ans} 모양이 들어가요.`); },
    3: one(DARK, [[0, 1, 2]], [7, 8, 9]),
    4: one(['🔷', '⭐', '🟥', '🟢', '🔶', '💜'], [[0, 1, 2, 2], [0, 0, 1, 2], [0, 1, 1, 2]], [8]),
    5: two('shape'), 6: two('down'), 7: two('color'),
    8: toNum(P3, [4, 5]), 9: toNum(P3, [5, 7]), 10: toNum(P4, [6, 7]),
    11: turn(['⬆️', '➡️', '⬇️', '⬅️'], 5), 12: turn(['↗️', '↘️', '↙️', '↖️']),
    13: () => { const cw = Math.random() < 0.5, k = pick([1, 2, 3]), s = R(1, 12), hs = range(0, 6).map(i => hr(s + (cw ? i : -i) * k)), ans = hs[6], lab = h => `${clockE(h)} ${h}시`;
      return mk(`${hs.slice(0, 6).map(clockE).join(' ')} □\n시계의 짧은바늘이 규칙에 따라 돌아가고 있어요. 마지막 □ 안에 알맞은 시계는 어느 것일까요?`, lab(ans), shuffle([hr(ans + 1), hr(ans - 1), hr(ans + 2), hr(ans - 2), hr(ans + 3), hr(ans - 3)]).map(lab), `짧은바늘이 ${hs.slice(0, 4).join(', ')}……을 가리켜요. 시계 ${cw ? '' : '반대 '}방향으로 숫자 ${k}칸씩 돌아가는 규칙이므로 ${hs[5]}시 다음에는 ${ans}시가 와요.`); },
    14: () => { const FR = [['딸기', '🍓'], ['레몬', '🍋'], ['사과', '🍎'], ['귤', '🍊'], ['포도', '🍇'], ['복숭아', '🍑'], ['키위', '🥝']], [a, b] = sample(FR, 2), all = range(1, 5).flatMap(k => [a, ...Array(k).fill(b)]), p = R(9, 14), x = all[p], y = all[p + 1], f = (u, v) => `${u[1]} ${v[1]}`;
      return mk(`${all.slice(0, p).map(u => u[1]).join(' ')} □ □\n규칙에 따라 ${J(a[0], '과', '와')} ${J(b[0], '을', '를')} 늘어놓았어요. 빈칸 두 곳에 알맞은 과일을 차례로 나타낸 것은 어느 것일까요?`, f(x, y), [f(a, a), f(a, b), f(b, a), f(b, b)], `${J(a[0], '과', '와')} ${J(b[0], '이', '가')} 반복되고, ${J(b[0], '은', '는')} 1개씩 늘어나는 규칙이에요. 따라서 빈칸은 차례로 ${x[0]}, ${Y(y[0])}.`); },
    15: () => { const sh = sample(STACK, 4), n = pick([5, 6]), row = seq([0, 1, 2], n + 1, sh), ans = row[n];
      return mk(`쌓기나무를 규칙에 따라 쌓아 차례로 늘어놓았어요.\n${row.slice(0, n).map((x, i) => `${CIRC[i]} ${x}`).join('\n')}\n${CIRC[n]} □\n□ 안에 알맞은 모양은 어느 것일까요?`, ans, sh.filter(x => x !== ans), `「${sh[0]}」, 「${sh[1]}」, 「${sh[2]}」 모양이 차례로 반복돼요. 그래서 □ 안에는 「${ans}」 모양이 와요.`); },
    16: () => { let h; do { h = sample([1, 2, 3, 4], 3); } while ((h[0] < h[1] && h[1] < h[2]) || (h[0] > h[1] && h[1] > h[2]));
      const n = pick([6, 7, 8]), col = seq([0, 1, 2], n, h), top = Math.max(...h), art = range(1, top).map(k => col.map(v => v >= top + 1 - k ? '🟫' : '⬜').join('')).join('\n'), f = a => `쌓기나무가 왼쪽에서 오른쪽으로 ${a.map(v => `${v}개`).join(', ')}씩 반복되는 규칙입니다.`;
      const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => h[i])).filter(a => a.join() !== h.join());
      return mk(`${art}\n규칙에 따라 쌓기나무를 쌓았어요. (🟫는 쌓기나무, ⬜는 빈 곳이에요.)\n규칙을 바르게 설명한 것은 어느 것일까요?`, f(h), [`쌓기나무가 왼쪽에서 오른쪽으로 ${top}개부터 1개씩 줄어드는 규칙입니다.`, ...shuffle(perms).map(f)], `왼쪽부터 쌓기나무의 수를 세어 보면 ${col.map(v => `${v}개`).join(', ')}예요. ${h.map(v => `${v}개`).join(', ')}씩 반복되는 규칙이에요.`); },
    17: () => { const h = sample([1, 2, 3, 4], 3), n = pick([4, 5, 6]), s = seq([0, 1, 2], n + 1, h), ans = s[n];
      return mk(`${blocks(s.slice(0, n))} | □\n위와 같은 규칙으로 쌓기나무를 늘어놓았어요. □에 들어갈 모양의 쌓기나무는 몇 개일까요?`, `${ans}개`, shuffle([1, 2, 3, 4, 5].filter(v => v !== ans)).map(v => `${v}개`), `쌓기나무의 개수가 ${h.map(v => `${v}개`).join(', ')}로 반복되는 규칙이에요. 따라서 □에 들어갈 모양의 쌓기나무는 ${ans}개예요.`.replace(/(\d)개로 반복/, (m, d) => `${d}개가 반복`)); },
    18: grow([1, 2], [2, 3], 3), 19: grow([1, 2, 3], [1], 4),
    20: () => { const d = pick([1, 2]), s = d === 2 ? R(1, 2) : R(1, 4), h = hd(s, d);
      return mk(addQ(h, LINE1), diag(2 * s, 2 * d), [diag(2 * s, d), right(2 * d), right(3 * d), down(2 * d)], `빨간색 선 위의 수들은 ${h.map(v => v * 2).join(', ')}${J(h[4] * 2, '이므로', '이므로')} ${2 * s}부터 ${2 * d}씩 커져요. 같은 줄에서 오른쪽이나 아래쪽으로 갈수록 ${d}씩 커져요.`); },
    21: () => { const d = pick([1, 2]), s = R(0, d === 2 ? 2 : 3), h = hd(s, d), rt = Math.random() < 0.5;
      return mk(addQ(h, LINE1), (rt ? right : down)(d), [diag(2 * s, 4 * d), diag(h[0] + h[1], 4 * d), right(4 * d), down(4 * d)], `같은 줄에서 오른쪽으로 갈수록 ${d}씩, 아래쪽으로 갈수록 ${d}씩 커져요. 빨간색 선 위의 수들은 ${h.map(v => v * 2).join(', ')}${J(h[4] * 2, '이므로', '이므로')} ${2 * s}부터 ${2 * d}씩 커져요.`); },
    22: () => { const d = pick([1, 2]), s = d === 2 ? R(1, 2) : R(1, 4), h = hd(s, d), K = h[0] + h[4];
      return mk(addQ(h, LINE2), `빨간색 선 위에 있는 수들은 모두 ${K}입니다.`, [`빨간색 선 위에 있는 수들은 ${K}부터 ${4 * d}씩 작아집니다.`, diag(K, 4 * d), right(4 * d), down(4 * d)], `빨간색 선 위의 수들은 ${h.map((v, i) => `${h[4 - i]} + ${v}`).slice(0, 2).join(', ')}……처럼 모두 ${Y(K)}. 같은 줄에서 오른쪽이나 아래쪽으로 갈수록 ${d}씩 커져요.`); },
    23: mulRow, 24: mulRow,
    25: () => { const n = R(2, 8), say = k => `${k}씩 커집니다.`;
      return mk(`${tbl('×', [n - 1, n, n + 1], range(1, 6), (r, c) => r * c, c => c === n ? `▼${c}` : c)}\n곱셈표에서 ▼ 표시한 세로줄의 수들에 색칠했어요. 색칠한 수에는 어떤 규칙이 있을까요?`, say(n), shuffle([n - 1, n + 1, n + 2, n - 2, n + 3].filter(v => v >= 1 && v <= 9)).map(say), `색칠한 수는 ${range(1, 6).map(r => n * r).join(', ')}……으로 ${n}단 곱셈구구예요. 아래쪽으로 갈수록 ${n}씩 커져요.`); },
    26: mulFill([[1, 3, 5, 7, 9], [2, 4, 6, 8], [1, 3, 5, 7], [3, 5, 7, 9]], false),
    27: mulFill([[2, 3, 4, 5, 6], [3, 4, 5, 6, 7], [4, 5, 6, 7, 8], [5, 6, 7, 8, 9]], true),
    28: mulFill([[3, 5, 7, 9], [2, 4, 6, 8], [1, 3, 5, 7, 9], [2, 3, 5, 7, 9]], true),
    29: () => { const d = pick([1, 2]), a = d === 2 ? pick([8, 10, 12, 14]) : R(7, 13), h = range(0, 3).map(i => i * d), g = (r, c) => a + (r + c) * d, f = (x, y, z) => `㉠ ${x}, ㉡ ${y}, ㉢ ${z}`;
      const frag = [`${g(0, 0)} ㉠ ⬜`, `⬜ ${g(1, 1)} ㉡`, `㉢ ⬜ ${g(2, 2)}`].join('\n');
      return mk(`${tbl('+', h, h, add)}\n위 덧셈표와 같은 규칙으로 만든 더 큰 덧셈표의 한 부분이에요. (⬜는 가려진 칸)\n${frag}\n㉠, ㉡, ㉢에 알맞은 수를 바르게 쓴 것은 어느 것일까요?`, f(g(0, 1), g(1, 2), g(2, 0)), [f(g(0, 1), g(1, 2), a + d), f(g(0, 1), a + 2 * d, g(2, 0)), f(a + 2 * d, g(1, 2), g(2, 0)), f(g(0, 1), g(1, 2), a + 3 * d), f(g(0, 1), a + 4 * d, g(2, 0))],
        `덧셈표의 규칙은 오른쪽으로 ${d}씩 커지고, 아래쪽으로 ${d}씩 커져요. 그래서 ㉠ = ${g(0, 1)}, ㉡ = ${g(1, 2)}, ㉢ = ${Y(g(2, 0))}.`); },
    30: () => { const D = ['일', '월', '화', '수', '목', '금', '토'], KW = ['', '첫째', '둘째', '셋째', '넷째'], w0 = R(1, 6), k = pick([3, 4]), t = pick(range(0, 6)), ans = 1 + t - w0 + 7 * (k - 1), sat = 7 - w0;
      const week1 = range(0, 6).map(i => i < w0 ? '·' : i - w0 + 1).join(' ');
      const first = t >= w0 ? t - w0 + 1 : sat + t + 1, fw = t >= w0 ? 1 : 2, steps = range(fw + 1, k).map(j => `${KW[j]} 주 ${D[t]}요일은 ${first + 7 * (j - fw - 1)} + 7 = ${first + 7 * (j - fw)}(일)`);
      const e = `일주일은 7일이므로 7일마다 같은 요일이 반복돼요. ${t >= w0 ? `첫째 주 ${D[t]}요일이 ${first}일이므로` : `첫째 주 토요일이 ${sat}일이므로 둘째 주 ${D[t]}요일은 ${sat} + ${t + 1} = ${first}(일),`} ${steps.join(', ')}이에요.`;
      return mk(`${D.join(' ')}\n${week1}  ← 첫째 주\n달력의 일부분이 찢어져 첫째 주만 보여요. ${KW[k]} 주(위에서 ${KW[k]} 줄) ${D[t]}요일은 며칠일까요?`, `${ans}일`, [ans - 7, ans + 1, ans - 1, ans + 7, ans + 2, ans - 2].filter(v => v >= 1 && v <= 31).map(v => `${v}일`), e); }
  };
  const META = { 1: ['반복되는 규칙 찾기_ 한 가지', 88], 2: ['반복되는 규칙 찾기_ 한 가지', 93], 3: ['반복되는 규칙 찾기_ 한 가지', 94], 4: ['반복되는 규칙 찾기_ 한 가지', 83], 5: ['반복되는 규칙 찾기_ 두 가지', 73], 6: ['반복되는 규칙 찾기_ 두 가지', 84], 7: ['반복되는 규칙 찾기_ 두 가지', 80], 8: ['숫자로 바꾸어 나타내고 규칙 찾기', 85], 9: ['숫자로 바꾸어 나타내고 규칙 찾기', 84], 10: ['숫자로 바꾸어 나타내고 규칙 찾기', 84],
    11: ['회전하는 무늬에서 규칙 찾기', 80], 12: ['회전하는 무늬에서 규칙 찾기', 78], 13: ['회전하는 무늬에서 규칙 찾기', 76], 14: ['개수가 늘어나는 규칙 찾기', 87], 15: ['쌓은 모양에서 규칙 찾기', 94], 16: ['쌓은 모양에서 규칙 찾기', 76], 17: ['쌓기나무 수 구하기', 87], 18: ['쌓기나무 수 구하기', 83], 19: ['쌓기나무 수 구하기', 86], 20: ['규칙을 찾아 덧셈표 완성하기', 74],
    21: ['규칙을 찾아 덧셈표 완성하기', 73], 22: ['규칙을 찾아 덧셈표 완성하기', 75], 23: ['곱셈표에서 규칙 찾기', 95], 24: ['곱셈표에서 규칙 찾기', 94], 25: ['곱셈표에서 규칙 찾기', 93], 26: ['규칙을 찾아 곱셈표 완성하기', 76], 27: ['규칙을 찾아 곱셈표 완성하기', 82], 28: ['규칙을 찾아 곱셈표 완성하기', 77], 29: ['덧셈표에 있는 규칙에 맞게 빈칸 채우기', 82], 30: ['달력에서 규칙 찾기', 71] };
  return C.unit({ unit: '규칙 찾기', key: '2-2-5', max: 100, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_2_2_6;
