// 스쿨 go 문제 생성기 — 초4 1학기 6단원 「규칙 찾기」 (22개정)
// 출처: 스쿨플랫 학습지 「초4 [4-1] 06. 규칙 찾기」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 그림(저울·수 배열표·바둑돌·도형·달력)은 글자 표와 이모지 줄로 옮겼어요.
const GEN_4_1_6 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const ro = n => `${n}${[1, 7, 8].includes(n % 10) || !C.hasBat(n) ? '로' : '으로'}`;   // 33으로 / 42로 / 21로
  const P = ['일', '십', '백', '천'], ORDK = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째'];
  const dg = (n, i) => i === 0 || n >= 10 ** i ? Math.floor(n / 10 ** i) % 10 : null;   // i번째 자리 숫자 (없으면 null)
  const tbl = (op, cols, rows, cell) => [`${op} | ${cols.join(' ')}`, ...rows.map((r, i) => `${r} | ${cols.map((c, j) => cell(r, c, i, j)).join(' ')}`)].join('\n');
  const abc = (x, y, z) => `㉠ ${x}, ㉡ ${y}, ㉢ ${z}`, abcd = a => `㉠ ${a[0]}, ㉡ ${a[1]}, ㉢ ${a[2]}, ㉣ ${a[3]}`;
  const onePair = (arr, S) => arr.flatMap((x, i) => arr.slice(i + 1).filter(y => x + y === S)).length === 1;
  const lo2 = (x, y) => x < y ? [x, y] : [y, x];

  // ---------- 2~3: 등호를 사용한 식 ----------
  const E = (l, r, L, Rv) => ({ s: `${l} = ${r}`, l, r, L, R: Rv });
  const TRUE = [
    () => { const a = R(12, 79), b = R(5, 19), k = R(1, b - 2); return E(`${a} + ${b}`, `${a + k} + ${b - k}`, a + b, a + b); },
    () => { const k = pick([2, 3]), x = R(4, 15), y = R(3, 9); return E(`${x * k} × ${y}`, `${x} × ${y * k}`, x * k * y, x * k * y); },
    () => { const b = R(2, 6), q = R(4, 15), k = pick([2, 3]); return E(`${b * q} ÷ ${b}`, `${b * q * k} ÷ ${b * k}`, q, q); },
    () => { const b = R(5, 29), a = b + R(11, 60), k = R(2, 10); return E(`${a} - ${b}`, `${a + k} - ${b + k}`, a - b, a - b); },
    () => { const t = R(2, 8) * 10, o = R(1, 9), b = R(11, 29); return E(`${t + o} + ${b}`, `${t} + ${o} + ${b}`, t + o + b, t + o + b); },
    () => { const a = R(2, 8) * 10, b = R(2, 9), c = R(11, 19); return E(`${a} + ${b} - ${c}`, `${a + b} - ${c}`, a + b - c, a + b - c); }
  ];
  const FALSE = [
    () => { const a = R(12, 79), b = R(5, 19), k = R(1, b - 2), d = pick([1, -1, 2]); return E(`${a} + ${b}`, `${a + k} + ${b - k + d}`, a + b, a + b + d); },
    () => { const [k, k2] = sample([2, 3, 4], 2), x = R(4, 12), y = R(3, 9); return E(`${x * k} × ${y}`, `${x} × ${y * k2}`, x * k * y, x * y * k2); },
    () => { const b = R(2, 6), q = R(4, 15), [k, k2] = pick([[4, 2], [6, 2], [6, 3]]); return E(`${b * q} ÷ ${b}`, `${b * q * k} ÷ ${b * k2}`, q, q * k / k2); },
    () => { const b = R(5, 29), a = b + R(11, 60), k = R(2, 10), d = pick([1, -1]); return E(`${a} - ${b}`, `${a + k} - ${b + k + d}`, a - b, a - b - d); }
  ];

  // ---------- 8~9: 수 배열표 ----------
  const grid = (base, cs, rs) => range(0, 3).map(r => range(0, 4).map(c => base + r * rs + c * cs));
  const show = g => g.map(row => row.join(' ')).join('\n');

  // ---------- 10~11: 덧셈을 이용한 수 배열표 ----------
  const addT = () => { const [pr, pc] = sample([0, 1, 2], 2), A = 100 * R(1, 4) + 10 * R(0, 2) + R(0, 2), B = 10 * R(1, 4) + R(1, 4);
    return { rows: range(0, 2).map(i => A + i * 10 ** pr), cols: range(0, 3).map(j => B + j * 10 ** pc), p: pr }; };

  // ---------- 14~15: 도형의 배열 (여러 모양을 옆으로 나란히) ----------
  const side = (figs, top) => { const H = figs[figs.length - 1].length;
    return range(0, H - 1).map(r => figs.map(f => { const i = top ? r : r - (H - f.length); return i >= 0 && i < f.length ? f[i].join('') : '⬜'.repeat(f[0].length); }).join(' | ')).join('\n'); };

  // ---------- 22~23: 자릿수가 늘어나는 덧셈식 ----------
  const mirror = (s, len) => { const d = range(s, s + len - 1), a = +d.join(''), b = +d.slice().reverse().join(''); return `${a} + ${b} = ${a + b}`; };

  // ---------- 29~30: 달력의 한 부분 (가운데 수 c) ----------
  const block = c => [-7, 0, 7].map(d => `${c + d - 1} ${c + d} ${c + d + 1}`).join('\n');
  const F = (s, v) => ({ s, v, full: s.replace('□', v) });
  const calQ = (c, same, odd) => { const e = `${same.map(x => x.full).join(', ')}이므로 세 식의 □는 모두 ${Y(c)}. ${odd.full}이므로 이 식의 □는 ${Y(odd.v)}. 따라서 □ 안에 알맞은 수가 다른 하나는 「${odd.s}」예요.`;
    return mk(`${block(c)}\n달력에서 색칠한 부분이에요. 색칠한 수를 이용하여 규칙적인 계산식을 만들었어요. □ 안에 알맞은 수가 다른 하나는 어느 것일까요?`, odd.s, same.map(x => x.s), e); };

  const T = {
    1: () => { const [p, q] = sample(['볼펜', '연필', '형광펜', '사인펜', '붓', '색연필'], 2), a = pick([5, 10, 15, 20]), b = pick([5, 10, 15, 20]), s = a + b;
      const names = sample(['가위', '지우개', '딱풀', '자', '수첩', '테이프', '필통'], 4), ws = sample([s - 5, s + 5, s - 10, s + 10, s + 15, s + 20].filter(v => v > 0), 3), f = (n, w) => `${n} ${w} g`;
      return mk(`⚖️ 저울의 오른쪽 접시에 ${p}(${a} g)${C.hasBat(p) ? '과' : '와'} ${q}(${b} g)${C.hasBat(q) ? '을' : '를'} 올렸어요.\n왼쪽 접시에 무엇을 올리면 저울이 어느 쪽으로도 기울지 않아 양쪽 무게를 등호(=)로 나타낼 수 있을까요?`, f(names[0], s), ws.map((w, i) => f(names[i + 1], w)),
        `어느 한쪽으로 기울어지지 않으면 양쪽 무게가 같아요. ${J(p, '과', '와')} ${q}의 무게의 합은 ${a} + ${b} = ${s}(g)이므로 ${s} g인 ${J(names[0], '을', '를')} 올리면 돼요. → ${s} = ${a} + ${b}`); },
    2: () => { const ok = pick(TRUE)(), bad = FALSE.map(f => f());
      return mk('등호(=)를 바르게 사용한 식은 어느 것일까요?', ok.s, shuffle(bad).map(x => x.s), `등호의 왼쪽과 오른쪽의 값이 같아야 해요. ${ok.l} = ${ok.L}, ${ok.r} = ${ro(ok.R)} 같으므로 바르게 쓴 식은 「${ok.s}」예요.`); },
    3: () => { const bad = pick(FALSE)(), ok = sample(TRUE, 3).map(f => f());
      return mk('등호(=)를 사용한 식이 잘못된 것은 어느 것일까요?', bad.s, ok.map(x => x.s), `${bad.l} = ${bad.L}, ${bad.r} = ${ro(bad.R)} 양쪽의 값이 서로 달라요. 그래서 잘못된 식은 「${bad.s}」예요.`); },
    4: () => { for (;;) { const N = R(6, 9), a = R(6, 9), M = pick([70, 80, 90, 100]), S = M - N, b = R(21, Math.floor((S - 1) / 2)), c = S - b, sm = sample(range(5, 9).filter(v => v !== a), 2), d = R(21, 60), box = [a, ...sm, b, c, d];
        if (new Set(box).size < 6 || !onePair(box, S)) continue;
        return mk(`${J(N, '을', '를')} 등호를 사용한 두 가지 식으로 나타내려고 해요.\n〈보기〉 ${box.slice().sort((x, y) => x - y).join(', ')}\n${N} = ${N * a} ÷ ㉠\n${N} = ${M} - ㉡ - ㉢\n〈보기〉에서 ㉠, ㉡, ㉢에 알맞은 수를 찾아 차례로 쓴 것은 어느 것일까요? (㉡은 ㉢보다 작은 수예요.)`, abc(a, b, c),
          shuffle([abc(sm[0], b, c), abc(sm[1], b, c), abc(a, ...lo2(b, d)), abc(a, ...lo2(d, c)), abc(sm[0], ...lo2(d, c))]),
          `${N * a} ÷ ${a} = ${N}이므로 ㉠ = ${Y(a)}. ${M} - ${N} = ${S}이므로 〈보기〉에서 합이 ${S}인 두 수를 찾으면 ${J(b, '과', '와')} ${Y(c)}. → ${N} = ${M} - ${b} - ${c}`); } },
    5: () => { for (;;) { const a = R(4, 9), k = R(3, 9), N = k * a, [b, c] = lo2(...sample(range(2, 9), 2)), S = b + c, rest = N - S; if (rest < 4) continue;
        const p = R(2, rest - 2), q = rest - p, dec = sample(range(1, 10).filter(v => ![a, b, c].includes(v)), 3), box = [a, b, c, ...dec];
        if (new Set(box).size < 6 || !onePair(box, S)) continue;
        return mk(`${J(N, '을', '를')} 등호를 사용한 두 가지 식으로 나타내려고 해요.\n〈보기〉 ${box.slice().sort((x, y) => x - y).join(', ')}\n${N} = ${k} × ㉠\n${N} = ${p} + ${q} + ㉡ + ㉢\n〈보기〉에서 ㉠, ㉡, ㉢에 알맞은 수를 찾아 차례로 쓴 것은 어느 것일까요? (㉡은 ㉢보다 작은 수예요.)`, abc(a, b, c),
          shuffle([abc(dec[0], b, c), abc(dec[1], b, c), abc(a, ...lo2(b, dec[0])), abc(a, ...lo2(dec[1], c)), abc(dec[2], ...lo2(dec[0], c))]),
          `${k} × ${a} = ${N}이므로 ㉠ = ${Y(a)}. ${N} - ${p} - ${q} = ${S}이므로 〈보기〉에서 합이 ${S}인 두 수를 찾으면 ${J(b, '과', '와')} ${Y(c)}. → ${N} = ${p} + ${q} + ${b} + ${c}`); } },
    6: () => { const kind = pick(['m2', 'm3', 'add', 'half', 'sub']), k = R(6, 25), up = v => `오른쪽으로 갈수록 ${v}씩 커집니다.`, dn = v => `오른쪽으로 갈수록 ${v}씩 작아집니다.`, M2 = '오른쪽으로 갈수록 2배가 됩니다.', M3 = '오른쪽으로 갈수록 3배가 됩니다.', HF = '오른쪽으로 갈수록 절반이 됩니다.';
      const a = { m2: R(3, 9), m3: R(1, 4), add: R(5, 40), half: R(2, 9) * 16, sub: R(5, 30) + 4 * k }[kind];
      const s = range(0, 4).map(i => ({ m2: a * 2 ** i, m3: a * 3 ** i, add: a + k * i, half: a / 2 ** i, sub: a - k * i }[kind])), d = Math.abs(s[1] - s[0]), d2 = Math.abs(s[2] - s[1]);
      const ok = { m2: M2, m3: M3, add: up(k), half: HF, sub: dn(k) }[kind];
      const wrongs = { m2: [HF, M3, up(d), up(d2)], m3: [HF, M2, up(d), up(d2)], add: [M2, dn(k), up(k + 1), up(k - 1), HF], half: [M2, dn(d), dn(d2), M3], sub: [HF, up(k), dn(k + 1), dn(k - 1), M2] }[kind];
      const e = { m2: `${a}부터 시작하여 앞의 수에 2를 곱하면 바로 뒤의 수가 되므로 오른쪽으로 갈수록 2배가 되는 규칙이에요.`, m3: `${a}부터 시작하여 앞의 수에 3을 곱하면 바로 뒤의 수가 되므로 오른쪽으로 갈수록 3배가 되는 규칙이에요.`,
        add: `${s[1]} - ${s[0]} = ${k}, ${s[2]} - ${s[1]} = ${k}……이므로 ${a}부터 시작하여 오른쪽으로 갈수록 ${k}씩 커지는 규칙이에요.`, half: `${a}부터 시작하여 앞의 수를 2로 나누면 바로 뒤의 수가 되므로 오른쪽으로 갈수록 절반이 되는 규칙이에요.`,
        sub: `${s[0]} - ${s[1]} = ${k}, ${s[1]} - ${s[2]} = ${k}……이므로 ${a}부터 시작하여 오른쪽으로 갈수록 ${k}씩 작아지는 규칙이에요.` }[kind];
      return mk(`${s.join(' → ')}\n위 수 배열의 규칙을 바르게 쓴 것은 어느 것일까요?`, ok, shuffle(wrongs), e); },
    7: () => { const a = R(1, 6), r = R(3, 6), s = range(0, 3).map(i => a * r ** i), ans = s[3] * r;
      return mk(`${s.join(' → ')} → □\n수 배열의 규칙에 따라 빈칸 □에 알맞은 수는 얼마일까요?`, ans, shuffle([ans - 20, ans + 20, ans - 40, ans + 40, ans - 60]),
        `${s[0]} × ${r} = ${s[1]}, ${s[1]} × ${r} = ${s[2]}, ${s[2]} × ${r} = ${s[3]}이므로 ${a}부터 시작하여 ${r}씩 곱한 수가 오른쪽에 있는 규칙이에요. 따라서 빈칸에 알맞은 수는 ${s[3]} × ${r} = ${Y(ans)}.`); },
    8: () => { const base = 1000 * R(1, 4) + R(1, 9), cs = pick([11, 101, 110, 102, 201, 120, 210]), g = grid(base, cs, 1000), row = g[R(0, 3)];
      return mk(`${show(g)}\n수 배열표에서 가로(→)는 ${row[0]}부터 시작하여 오른쪽으로 얼마씩 커지는 규칙일까요?`, cs, shuffle([Math.floor(cs / 100) * 100, 1000, 1000 + cs % 100, cs % 100 || 10, cs + 10, 10].filter(v => v > 0)),
        `${row[0]}, ${row[1]}, ${row[2]}……로 ${row[0]}부터 시작하여 오른쪽으로 ${cs}씩 커지는 규칙이에요.`); },
    9: () => { const base = 1000 * R(1, 3) + R(1, 9), cs = pick([100, 10, 200]), rs = pick([1000, 1001, 1010, 1100, 2000]), g = grid(base, cs, rs), ci = R(0, 4), col = g.map(r => r[ci]);
      return mk(`${show(g)}\n수 배열표에서 세로(↓)는 ${col[0]}부터 시작하여 아래쪽으로 얼마씩 커지는 규칙일까요?`, rs, shuffle([cs, 10, 100, 101, 1000, 1001, rs + cs, 1100]),
        `${col[0]}, ${col[1]}, ${col[2]}……로 ${col[0]}부터 시작하여 아래쪽으로 ${rs}씩 커지는 규칙이에요.`); },
    10: () => { const { rows, cols, p } = addT();
      return mk(`${tbl('+', cols, rows, (r, c) => dg(r + c, p))}\n덧셈을 이용한 수 배열표를 보고 규칙을 찾았어요. □ 안에 알맞은 말은 어느 것일까요?\n[규칙] 두 수의 덧셈 결과에서 □의 자리 숫자를 씁니다.`, P[p], P.filter((_, i) => i !== p),
        `${rows[0]} + ${cols[0]} = ${rows[0] + cols[0]}, ${rows[1]} + ${cols[0]} = ${rows[1] + cols[0]}, ${rows[2]} + ${cols[1]} = ${rows[2] + cols[1]}……이므로 두 수의 덧셈 결과에서 ${P[p]}의 자리 숫자를 쓰는 규칙이에요.`); },
    11: () => { const { rows, cols, p } = addT(), ri = R(1, 2), ci = R(0, 3), v = dg(rows[ri] + cols[ci], p), top = dg(rows[0] + cols[0], p), mode = pick(['rule', 'a', 'vert', 'horiz']);
      const rule = pl => `두 수의 덧셈 결과에서 ${P[pl]}의 자리 숫자를 쓰는 규칙입니다.`, aSt = x => `㉠에 알맞은 수는 ${x}입니다.`, vert = k => `${top}에서 시작하는 세로(↓) 방향의 수들은 ${k}씩 커집니다.`, HZ = '가로(→) 방향으로는 같은 수가 놓입니다.';
      const st = { rule: rule(p), a: aSt(v), vert: vert(1), horiz: HZ }, bad = { rule: rule(pick([0, 1, 2].filter(x => x !== p))), a: aSt(pick([v + 1, v - 1].filter(x => x >= 0))), vert: vert(2), horiz: '가로(→) 방향의 수들은 1씩 커집니다.' }[mode];
      return mk(`${tbl('+', cols, rows, (r, c, i, j) => i === ri && j === ci ? '㉠' : dg(r + c, p))}\n덧셈을 이용한 수 배열표예요. 잘못 설명한 것은 어느 것일까요?`, bad, Object.keys(st).filter(k => k !== mode).map(k => st[k]),
        `${rows[0]} + ${cols[0]} = ${rows[0] + cols[0]}, ${rows[1]} + ${cols[0]} = ${rows[1] + cols[0]}……이므로 두 수의 덧셈 결과에서 ${P[p]}의 자리 숫자를 쓰는 규칙이에요. ㉠은 ${rows[ri]} + ${cols[ci]} = ${rows[ri] + cols[ci]}에서 ${v}이고, 세로(↓) 방향으로는 1씩 커지고 가로(→) 방향으로는 같은 수가 놓여요.`); },
    12: () => { for (;;) { const rows = sample(range(11, 49), 4).sort((x, y) => x - y), c0 = R(11, 26), cols = range(c0, c0 + 3), p = pick([0, 1, 2]), G = o => rows.map(r => cols.map(c => dg(r * c, o))).join();
        if ([0, 1, 2, 3].some(o => o !== p && G(o) === G(p))) continue;
        return mk(`${tbl('×', cols, rows, (r, c) => dg(r * c, p))}\n곱셈을 이용한 수 배열표를 보고 규칙을 찾았어요. □ 안에 알맞은 말은 어느 것일까요?\n[규칙] 두 수의 곱셈 결과에서 □의 자리 숫자를 씁니다.`, P[p], P.filter((_, i) => i !== p),
          `${rows[0]} × ${cols[0]} = ${rows[0] * cols[0]}, ${rows[0]} × ${cols[1]} = ${rows[0] * cols[1]}, ${rows[1]} × ${cols[2]} = ${rows[1] * cols[2]}……이므로 두 수의 곱셈 결과에서 ${P[p]}의 자리 숫자를 쓰는 규칙이에요.`); } },
    13: () => { for (;;) { const r0 = R(11, 16), rows = range(r0, r0 + 3), c0 = R(2, 6), cols = range(c0, c0 + 3), p = pick([0, 1]);
        const fs = [(r, c) => dg(r * c, 0), (r, c) => dg(r * c, 1), (r, c) => r * c, (r, c) => dg(r + c, 0), (r, c) => dg(r + c, 1)], G = f => rows.map(r => cols.map(c => f(r, c))).join();
        const st = ['두 수의 곱셈 결과에서 일의 자리 숫자를 씁니다.', '두 수의 곱셈 결과에서 십의 자리 숫자를 씁니다.', '두 수의 곱셈의 결과를 씁니다.', '두 수의 덧셈 결과에서 일의 자리 숫자를 씁니다.', '두 수의 덧셈 결과에서 십의 자리 숫자를 씁니다.'];
        if (fs.some((f, i) => i !== p && G(f) === G(fs[p]))) continue;
        return mk(`${tbl('×', cols, rows, fs[p])}\n곱셈을 이용한 수 배열표를 보고 찾은 규칙을 바르게 설명한 것은 어느 것일까요?`, st[p], [st[1 - p], st[2], ...shuffle([st[3], st[4]])],
          `${rows[0]} × ${cols[0]} = ${rows[0] * cols[0]}, ${rows[1]} × ${cols[1]} = ${rows[1] * cols[1]}, ${rows[2]} × ${cols[2]} = ${rows[2] * cols[2]}……이므로 두 수의 곱셈 결과에서 ${P[p]}의 자리 숫자를 쓰는 규칙이에요.`); } },
    14: () => { const hz = pick(['왼쪽', '오른쪽']), vt = pick(['위쪽', '아래쪽']), oh = hz === '왼쪽' ? '오른쪽' : '왼쪽', ov = vt === '위쪽' ? '아래쪽' : '위쪽', n = pick([3, 4]);
      const fig = k => range(0, k - 1).map(r => range(0, k - 1).map(c => r === (vt === '위쪽' ? k - 1 : 0) || c === (hz === '왼쪽' ? k - 1 : 0) ? '⚫' : '⬜'));
      const dir = (h, v) => `바둑돌이 ${h}과 ${v}으로 각각 1개씩 늘어납니다.`, cnt = k => `바둑돌의 개수가 ${k}개씩 늘어납니다.`, ok = pick([dir(hz, vt), cnt(2)]);
      return mk(`${side(range(1, n).map(fig), vt === '아래쪽')}\n바둑돌을 규칙에 따라 놓았어요. 왼쪽부터 ${ORDK.slice(0, n).join(', ')} 모양이에요. (⬜는 빈 곳)\n규칙을 바르게 설명한 것은 어느 것일까요?`, ok, shuffle([dir(hz, ov), dir(oh, ov), cnt(3), cnt(1), cnt(4)]),
        `바둑돌이 ${range(1, n).map(k => `${2 * k - 1}개`).join(', ')}로 2개씩 늘어나요. 바둑돌 1개에서 시작하여 ${hz}과 ${vt}으로 각각 1개씩 늘어나는 규칙이에요.`); },
    15: () => { const [A, B] = sample(['🟥', '🟨', '🟦', '🟩', '🟪', '🟧'], 2), mir = Math.random() < 0.5, fig = k => range(0, k - 1).map(r => range(0, k - 1).map(c => (mir ? k - 1 - c : c) >= r ? A : B));
      const good = ['가로와 세로 방향으로 사각형이 각각 1개씩 늘어나며 정사각형 모양이 됩니다.', `${A} 사각형은 1개에서 시작하여 2개, 3개, 4개, ……씩 늘어납니다.`, `${B} 사각형은 하나도 없는 상태에서 시작하여 1개, 2개, 3개, ……씩 늘어납니다.`];
      const bad = ['가로와 세로 방향으로 사각형이 각각 2개씩 늘어나며 정사각형 모양이 됩니다.', `${A} 사각형은 1개에서 시작하여 1개씩 늘어납니다.`, `${A} 사각형은 1개에서 시작하여 3개, 4개, 5개, ……씩 늘어납니다.`, `${B} 사각형은 하나도 없는 상태에서 시작하여 2개, 3개, 4개, ……씩 늘어납니다.`, `${B} 사각형은 하나도 없는 상태에서 시작하여 1개씩 늘어납니다.`, `${A} 사각형과 ${B} 사각형의 개수는 항상 같습니다.`];
      return mk(`${side(range(1, 4).map(fig), true)}\n사각형을 규칙에 따라 놓았어요. 왼쪽부터 첫째, 둘째, 셋째, 넷째 모양이에요. (⬜는 빈 곳)\n규칙을 바르게 설명한 것은 어느 것일까요?`, pick(good), shuffle(bad),
        `전체 사각형은 가로와 세로 방향으로 각각 1개씩 늘어나요. ${A} 사각형은 1개, 3개, 6개, 10개로 2개, 3개, 4개씩 늘어나고, ${B} 사각형은 0개, 1개, 3개, 6개로 1개, 2개, 3개씩 늘어나요.`); },
    16: () => { const [g, w] = pick([['▲', '△'], ['△', '▲']]), n = pick([3, 4]), t = n + pick([1, 2]), rowOf = (k, flip) => range(0, 2 * k - 2).map(i => ((i + k + (flip ? 1 : 0)) % 2 === 1 ? g : w)).join('');
      const figs = range(1, n).map(k => `${ORDK[k - 1]}: ${range(1, k).map(j => rowOf(j)).join(' / ')}`).join('\n');
      return mk(`삼각형을 규칙에 따라 늘어놓았어요. ( / 는 줄이 바뀌는 곳이에요.)\n${figs}\n${ORDK[t - 1]} 모양의 맨 아랫줄은 어느 것일까요?`, rowOf(t), [rowOf(t, true), ...shuffle([rowOf(t - 1), rowOf(t - 1, true), rowOf(t + 1), rowOf(t + 1, true)])],
        `삼각형이 한 줄씩 늘어나고, 아래로 내려갈수록 한 줄의 삼각형이 2개씩 늘어나요. 홀수 번째 줄은 ${g}부터, 짝수 번째 줄은 ${w}부터 시작하여 번갈아 놓이므로 ${ORDK[t - 1]} 모양의 맨 아랫줄은 삼각형이 ${2 * t - 1}개이고 ${t % 2 ? g : w}부터 시작해요.`); },
    17: () => { const SH = [['♡', ['❤️', '💛', '💚', '💙', '💜']], ['□', ['🟥', '🟨', '🟩', '🟦', '🟪']], ['○', ['🔴', '🟡', '🟢', '🔵', '🟣']]], CN = ['빨간색', '노란색', '초록색', '파란색', '보라색'];
      const sh = shuffle([0, 1, 2]), cl = sample([0, 1, 2, 3, 4], pick([4, 5])), L = cl.length, N = R(31, 99), em = (s, c) => SH[s][1][c], item = i => em(sh[i % 3], cl[i % L]), S = sh[(N - 1) % 3], K = cl[(N - 1) % L];
      const why = (p, x) => N % p ? `${N} ÷ ${p} = ${Math.floor(N / p)} … ${N % p}이므로 ${N}번째는 ${ORDK[N % p - 1]}와 같은 ${x}` : `${N} ÷ ${p} = ${ro(N / p)} 나누어떨어지므로 ${N}번째는 마지막과 같은 ${x}`;
      return mk(`${range(0, pick([9, 10])).map(item).join(' ')} ……\n위와 같은 규칙으로 모양을 늘어놓았어요. ${N}번째에 놓일 모양은 어느 것일까요?`, em(S, K), shuffle([...[0, 1, 2].filter(s => s !== S).map(s => em(s, K)), ...cl.filter(c => c !== K).map(c => em(S, c))]),
        `모양은 ${sh.map(s => SH[s][0]).join(', ')}가 반복되고 ${why(3, `${SH[S][0]} 모양`)}이에요. 색깔은 ${J(cl.map(c => CN[c]).join(', '), '이', '가')} 반복되고 ${why(L, CN[K])}이에요. 따라서 ${N}번째에 놓일 모양은 ${em(S, K)}예요.`); },
    18: () => { const d = pick([10, 100, 1000]), u = d / 10, down = Math.random() < 0.5, B0 = (down ? d : 4 * d) + R(11, 45) * u, Ce = d * R(1, 3) + R(11, 50) * u, ans = 2 * d;
      const lines = range(0, 3).map(i => { const b = down ? B0 + d * i : B0 - d * i, c = down ? Ce + 2 * d * (3 - i) : Ce + 2 * d * i; return `${b + c} - ${b} = ${c}`; });
      return mk(`${lines.join('\n')}\n뺄셈식의 규칙에 따라 □ 안에 알맞은 수는 얼마일까요?\n[규칙] ${d}씩 ${down ? '작아지는' : '커지는'} 수에서 ${d}씩 ${down ? '커지는' : '작아지는'} 수를 빼면 계산 결과는 □씩 ${down ? '작아집니다' : '커집니다'}.`, ans, shuffle([d, d + u, ans + u, u, 3 * d]),
        `계산 결과가 ${lines.slice(0, 3).map(l => l.split(' = ')[1]).join(', ')}……${down ? '로 작아져요' : '로 커져요'}. ${d}씩 ${down ? '작아지는' : '커지는'} 수에서 ${d}씩 ${down ? '커지는' : '작아지는'} 수를 빼면 계산 결과는 ${ans}씩 ${down ? '작아져요' : '커져요'}.`); },
    19: () => { const [d, d2] = shuffle([10, 100]), set = (da, db) => { const a = 100 * R(1, 5) + 10 * R(1, 5) + R(1, 9), b = 100 * R(1, 3) + 10 * R(1, 3) + R(1, 9); return range(0, 2).map(i => [a + da * i, b + db * i]); }, str = s => s.map(([a, b]) => `${a} + ${b} = ${a + b}`).join(', ');
      const ok = set(d, d);
      return mk(`설명에 맞는 덧셈식은 어느 것일까요?\n[설명] 더해지는 수와 더하는 수가 각각 ${d}씩 커지는 수를 더하면 두 수의 합은 ${2 * d}씩 커집니다.`, str(ok), shuffle([set(d2, d2), set(d, 0), set(0, d), set(d2, d), set(d, d2)]).map(str),
        `더해지는 수가 ${ok[0][0]}, ${ok[1][0]}, ${ro(ok[2][0])} ${d}씩 커지고, 더하는 수가 ${ok[0][1]}, ${ok[1][1]}, ${ro(ok[2][1])} ${d}씩 커지는 덧셈식을 찾아요. 이때 합은 ${ok[0][0] + ok[0][1]}, ${ok[1][0] + ok[1][1]}, ${ro(ok[2][0] + ok[2][1])} ${2 * d}씩 커져요.`); },
    20: () => { const s = R(1, 60), w = pick([5, 6, 7]), v = (r, c) => s + r * w + c, pos = sample(range(0, 2 * (w - 1) - 1), 3).map(i => [Math.floor(i / (w - 1)), i % (w - 1)]);
      const terms = ([r, c]) => [v(r, c), v(r + 1, c + 1), v(r, c + 1), v(r + 1, c)], eq = t => `${t[0]} + ${t[1]} = ${t[2]} + ${t[3]}`, t3 = terms(pos[2]), bi = R(0, 3), ans = t3[bi];
      return mk(`${range(0, 2).map(r => range(0, w - 1).map(c => v(r, c)).join(' ')).join('\n')}\n수 배열표를 보고 규칙적인 계산식을 만들었어요.\n${eq(terms(pos[0]))}\n${eq(terms(pos[1]))}\n${eq(t3.map((x, i) => i === bi ? '□' : x))}\n□ 안에 알맞은 수는 어느 것일까요?`, ans, shuffle([ans - 1, ans + 1, ans - w, ans + w, ans + w + 1, ans + w - 1].filter(x => x > 0)),
        `수 배열표에서 ↘ 방향에 있는 두 수의 합과 ↙ 방향에 있는 두 수의 합은 같아요. ${eq(t3)}이므로 □ 안에 알맞은 수는 ${Y(ans)}.`); },
    21: () => { const [a, b] = pick([[1, 3], [2, 6], [6, 1], [10, 1]]), base = R(100, 700), v = (r, c) => base + r * a + c * b, js = sample([0, 1, 2, 3], 3);
      const terms = j => [v(0, j), v(1, j + 1), v(2, j + 2), v(0, j + 2), v(1, j + 1), v(2, j)], eq = t => `${t[0]} + ${t[1]} + ${t[2]} = ${t[3]} + ${t[4]} + ${t[5]}`, t3 = terms(js[2]), bi = pick([0, 2, 3, 5]), ans = t3[bi];
      return mk(`${range(0, 2).map(r => range(0, 5).map(c => v(r, c)).join(' ')).join('\n')}\n수 배열표를 보고 규칙적인 계산식을 만들었어요.\n${eq(terms(js[0]))}\n${eq(terms(js[1]))}\n${eq(t3.map((x, i) => i === bi ? '□' : x))}\n□ 안에 알맞은 수는 어느 것일까요?`, ans, shuffle([ans - b, ans + b, ans - a, ans + a, t3[1], ans + a + b]),
        `수 배열표에서 ↘ 방향에 있는 세 수의 합과 ↙ 방향에 있는 세 수의 합은 같아요. ${eq(t3)}이므로 □ 안에 알맞은 수는 ${Y(ans)}.`); },
    22: () => { const s = R(1, 3), n = pick([3, 4]), ok = [s, 1, 2 * s, 1];
      return mk(`${range(1, n).map(len => mirror(s, len)).join('\n')}\n덧셈식의 규칙에 따라 ㉠~㉣에 들어갈 수를 차례로 쓴 것은 어느 것일까요?\n[규칙] 더해지는 수는 ㉠부터 순서대로 수가 ㉡개씩 늘어나고, 더하는 수는 더해지는 수를 거꾸로 나열한 수입니다. 계산 결과는 ㉢부터 ㉣씩 커진 숫자가 1개씩 늘어납니다.`, abcd(ok),
        shuffle([[s + 1, 1, 2 * s, 1], [s, 2, 2 * s, 1], [s, 1, s, 1], [s, 1, 2 * s, 2], [2 * s, 1, s, 1], [s, 2, 2 * s, 2]]).map(abcd),
        `더해지는 수는 ${s}부터 순서대로 수가 1개씩 늘어나고, 더하는 수는 더해지는 수를 거꾸로 나열한 수예요. 계산 결과는 ${2 * s}부터 1씩 커진 숫자가 1개씩 늘어나요.`); },
    23: () => { const [s, k, n] = pick([[1, 2, 3], [1, 2, 4], [2, 2, 3], [1, 3, 3]]), ok = [k, 2 * s, k, k];
      return mk(`${range(0, n - 1).map(i => mirror(s, 1 + k * i)).join('\n')}\n덧셈식의 규칙에 따라 ㉠~㉣에 들어갈 수를 차례로 쓴 것은 어느 것일까요?\n[규칙] 더해지는 수는 ${s}부터 순서대로 수가 ㉠개씩 늘어나고, 더하는 수는 더해지는 수를 거꾸로 나열한 수입니다. 계산 결과는 ㉡부터 ㉢씩 커진 숫자가 ㉣개씩 늘어납니다.`, abcd(ok),
        shuffle([[k, 2 * s, k, 1], [k, 2 * s, 1, k], [k, s, k, k], [1, 2 * s, k, k], [k, 2 * s, 1, 1], [k, 2 * s, k, k + 1]]).map(abcd),
        `더해지는 수는 ${s}부터 순서대로 수가 ${k}개씩 늘어나고, 더하는 수는 더해지는 수를 거꾸로 나열한 수예요. 계산 결과는 ${2 * s}부터 ${k}씩 커진 숫자가 ${k}개씩 늘어나요.`); },
    24: () => { const n = pick([3, 5, 7]), d = pick([1, 2, 3, 5, 10]), a = R(10, 200), h = (n - 1) / 2, ts = st => range(0, n - 1).map(i => st + d * i), eq = (st, x) => `${ts(st).join(' + ')} = ${st + d * h} × ${x}`;
      return mk(`${eq(a, '□')}\n${eq(a + d, '□')}\n□ 안에 공통으로 들어갈 알맞은 수는 얼마일까요?`, n, shuffle([n - 1, n + 1, n - 2, n + 2, n + 3]),
        `일정하게 커지는 연결된 ${n}개 수의 합은 가운데 수의 ${n}배예요. → ${eq(a, n)}`); },
    25: () => { const m = pick([2, 3]), o = 5 - m, str = s => s.map(([x, y]) => `${x} ÷ ${y} = ${x / y}`).join(', '), Q = () => pick([12, 15, 20, 25, 30, 45, 60]);
      const chain = (k, q = Q(), b = R(1, 3)) => range(0, 2).map(i => [q * b * k ** i, b * k ** i]), ok = chain(m);
      const arith = (q => { const b = pick([2, 4, 8]); return range(1, 3).map(i => [q * b * i, b * i]); })(Q()), same = (q => { const b = pick([2, 4, 5]); return range(1, 3).map(i => [q * b * i, b]); })(Q());
      const divOnly = (q => { const b = R(1, 2); return range(0, 2).map(i => [q * b * m * m, b * m ** i]); })(pick([5, 10, 15, 20])), numOnly = (q => { const b = R(2, 5); return range(0, 2).map(i => [q * b * m ** i, b]); })(Q());
      return mk(`설명에 알맞은 나눗셈식은 어느 것일까요?\n[설명] 나누어지는 수와 나누는 수에 각각 ${m}씩 곱하여 커지는 나눗셈식은 몫이 같습니다.`, str(ok), shuffle([arith, same, divOnly, numOnly, chain(o)]).map(str),
        `나누어지는 수가 ${ok[0][0]}, ${ok[1][0]}, ${ro(ok[2][0])} ${m}배씩, 나누는 수가 ${ok[0][1]}, ${ok[1][1]}, ${ro(ok[2][1])} ${m}배씩 커지고 몫이 ${ro(ok[0][0] / ok[0][1])} 같은 나눗셈식을 찾아요.`); },
    26: () => { const s = pick([10, 100]), k = pick(range(11, 49).filter(v => v % 10)), st = R(1, 3), f = range(0, 3).map(i => s * (st + i)), p = f.map(x => x * k), pr = (x, y) => `${x}, ${y}`;
      return mk(`${f[0]} × ${k} = ${p[0]}\n${f[1]} × ${k} = ${p[1]}\n□ × ${k} = ${p[2]}\n${f[3]} × ${k} = □\n곱셈식에서 규칙을 찾아 □ 안에 들어갈 수를 차례로 쓴 것은 어느 것일까요?`, pr(f[2], p[3]), shuffle([pr(f[2], p[3] * 10), pr(k, p[3]), pr(k, p[3] * 10), pr(f[3], p[3]), pr(f[2], p[2] + s)]),
        `${s}씩 커지는 수에 ${J(k, '을', '를')} 곱하면 계산 결과는 ${s * k}씩 커져요. → ${f[2]} × ${k} = ${p[2]}, ${f[3]} × ${k} = ${p[3]}`); },
    27: () => { let a, b, m; do { a = R(1, 3); b = R(1, 9); m = R(2, 9); } while ((b * m) % 10 === 0 || (a * m) % 10 === 0);
      const xs = range(1, 4).map(i => a * 10 ** (i + 1) + b), good = ['곱해지는 수의 0이 1개씩 늘어납니다.', `곱하는 수는 ${ro(m)} 일정합니다.`, '두 수를 곱한 결과의 0이 1개씩 늘어납니다.', '두 수를 곱한 결과의 자리 수가 1개씩 늘어납니다.'];
      const bad = ['곱해지는 수의 0이 2개씩 늘어납니다.', '곱하는 수는 1씩 커집니다.', '두 수를 곱한 결과의 0이 1개씩 줄어듭니다.', '두 수를 곱한 결과의 자리 수는 변하지 않습니다.'], f = R(0, 3);
      return mk(`${xs.map((x, i) => `${ORDK[i]}: ${x} × ${m} = ${x * m}`).join('\n')}\n곱셈식을 보고 잘못 설명한 것은 어느 것일까요?`, bad[f], good.filter((_, i) => i !== f),
        `곱해지는 수의 0이 1개씩 늘어나고 곱하는 수는 ${ro(m)} 일정해요. 이때 두 수를 곱한 결과도 0이 1개씩 늘어나요. 따라서 잘못 설명한 것은 「${bad[f]}」예요.`); },
    28: () => { const s = R(1, 40), w = pick([6, 7, 8]), xs = () => { const x = s + R(0, w - 3); return [x, x + 1, x + 2]; }, set = f => xs().map(f).join(', ');
      const RULE = [['연속하는 세 수 중 양 끝의 두 수의 합은 가운데 수의 2배와 같습니다.', x => `${x} + ${x + 2} = ${x + 1} × 2`], ['↘ 방향의 두 수의 합과 ↙ 방향의 두 수의 합은 같습니다.', x => `${x} + ${x + w + 1} = ${x + 1} + ${x + w}`],
        ['연속하는 세 수의 합은 가운데 수의 3배와 같습니다.', x => `${x} + ${x + 1} + ${x + 2} = ${x + 1} × 3`], [`위아래로 이웃한 두 수 중 아래의 수에서 위의 수를 빼면 항상 ${Y(w).replace('요', '')}`.replace(/(이에|예)$/, m => m === '이에' ? '입니다.' : '입니다.'), x => `${x + w} - ${x} = ${w}`]];
      const sets = RULE.map(r => set(r[1])), i = R(0, 3);
      return mk(`${range(0, 1).map(r => range(0, w - 1).map(c => s + r * w + c).join(' ')).join('\n')}\n수 배열표를 보고 주어진 규칙에 따라 계산식을 쓴 것은 어느 것일까요?\n[규칙] ${RULE[i][0]}`, sets[i], sets.filter((_, j) => j !== i),
        `규칙 「${RULE[i][0]}」에 맞는 계산식은 ${Y(sets[i])}.`); },
    29: () => { const c = R(9, 22), same = sample([F(`${c - 7} + ${c - 1} + ${c + 1} + ${c + 7} = □ × 4`, c), F(`${c - 1} + ${c} + ${c + 1} = □ × 3`, c), F(`${c - 7} + ${c + 7} = □ × 2`, c), F(pick([`${c - 8} + ${c + 8} = □ × 2`, `${c - 6} + ${c + 6} = □ × 2`]), c)], 3);
      const u = c + pick([1, -1]), t = c + pick([7, -7]), odd = pick([F(`${u - 7} + ${u + 7} = □ × 2`, u), F(`${u - 7} + ${u} + ${u + 7} = □ × 3`, u), F(`${t - 1} + ${t + 1} = □ × 2`, t), F(`${t - 1} + ${t} + ${t + 1} = □ × 3`, t)]);
      return calQ(c, same, odd); },
    30: () => { const c = R(9, 22), cross = pick([`${c - 8} + □ = ${c - 7} + ${c - 1}`, `□ + ${c + 8} = ${c + 1} + ${c + 7}`, `${c - 1} + ${c + 7} = □ + ${c + 6}`, `${c - 7} + ${c + 1} = ${c - 6} + □`]);
      const same = sample([F(`${c - 1} + ${c} + ${c + 1} = □ × 3`, c), F(`${c - 7} + ${c} + ${c + 7} = □ × 3`, c), F(`${c - 8} + ${c} + ${c + 8} = ${c + 6} + □ + ${c - 6}`, c), F(cross, c)], 3), t = c + pick([7, -7]), u = c + pick([1, -1]);
      const odd = pick([F(`${t - 1} + ${t} + ${t + 1} = □ × 3`, t), F(`${u - 7} + ${u} + ${u + 7} = □ × 3`, u), F(`${c - 8} + ${c} = ${c - 7} + □`, c - 1), F(`${c} + ${c + 8} = □ + ${c + 7}`, c + 1), F(`${c - 7} + □ = ${c - 6} + ${c}`, c + 1), F(`□ + ${c + 6} = ${c} + ${c - 1}`, c + 7)]);
      return calQ(c, same, odd); }
  };
  const META = { 1: ['하나의 수를 식으로 나타내기', 93], 2: ['두 식을 등호를 사용한 식으로 나타내기', 77], 3: ['두 식을 등호를 사용한 식으로 나타내기', 78], 4: ['하나의 수를 여러 가지 식으로 나타내기', 81], 5: ['하나의 수를 여러 가지 식으로 나타내기', 84], 6: ['수의 배열에서 규칙 찾기', 90], 7: ['수의 배열에서 규칙 찾기', 87], 8: ['수 배열표에서 규칙 찾기', 86], 9: ['수 배열표에서 규칙 찾기', 94], 10: ['덧셈, 뺄셈을 이용한 수 배열표에서 규칙 찾기', 70],
    11: ['덧셈, 뺄셈을 이용한 수 배열표에서 규칙 찾기', 78], 12: ['곱셈, 나눗셈을 이용한 수 배열표에서 규칙 찾기', 77], 13: ['곱셈, 나눗셈을 이용한 수 배열표에서 규칙 찾기', 73], 14: ['도형의 배열에서 모양의 규칙 찾기', 87], 15: ['도형의 배열에서 모양의 규칙 찾기', 66], 16: ['도형의 배열에서 ▲번째에 올 모양 알아보기', 86], 17: ['도형의 배열에서 ▲번째에 올 모양 알아보기', 63], 18: ['덧셈식, 뺄셈식의 배열에서 규칙 찾기', 84], 19: ['덧셈식, 뺄셈식의 배열에서 규칙 찾기', 92], 20: ['수 배열표에서 찾은 덧셈식, 뺄셈식의 배열에서 규칙 찾기', 73],
    21: ['수 배열표에서 찾은 덧셈식, 뺄셈식의 배열에서 규칙 찾기', 81], 22: ['자릿수가 늘어나는 덧셈식, 뺄셈식의 배열에서 규칙 찾기', 68], 23: ['자릿수가 늘어나는 덧셈식, 뺄셈식의 배열에서 규칙 찾기', 62], 24: ['덧셈식, 뺄셈식의 배열에서의 응용', 75], 25: ['곱셈식, 나눗셈식의 배열에서 규칙 찾기', 68], 26: ['곱셈식, 나눗셈식의 배열에서 규칙 찾기', 91], 27: ['자릿수가 늘어나는 곱셈식, 나눗셈식의 배열에서 규칙 찾기', 87], 28: ['여러 가지 연산이 있는 계산식에서 규칙 찾기', 70], 29: ['실생활에서 찾은 수의 배열에서 규칙적인 계산식 찾기', 72], 30: ['실생활에서 찾은 수의 배열에서 규칙적인 계산식 찾기', 74] };
  return C.unit({ unit: '규칙 찾기', key: '4-1-5', max: 10000000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_4_1_6;
