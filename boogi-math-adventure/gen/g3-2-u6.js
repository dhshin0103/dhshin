// 스쿨 go 문제 생성기 — 초3 2학기 6단원 「그림그래프」 (22개정)
// 출처: 스쿨플랫 학습지 「초3 [3-2] 06. 그림그래프」 30문제를 유형별 틀로 바꿨어요. 유형 번호는 원본 문제 번호예요.
// 표·그림그래프·붙임딱지 판은 그림으로 그려요 (g326_ 그림: 큰 그림 = 10, 작은 그림 = 1 을 크기가 다른 그림으로, 범례 상자와 함께). 그림 수는 정답과 같은 자료에서 나와요.
const GEN_3_2_6 = (C => {
  const { R, pick, shuffle, sample, J, Y, mk } = C;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const STU = ['민수', '지아', '서준', '하윤', '도윤', '수아', '준호', '유진', '지호', '서연', '예린', '현우', '다은', '태윤', '소라', '은영', '미란', '성은', '지우', '도경', '명진', '시우', '가은', '승현'];
  const ni = n => C.hasBat(n) ? n + '이' : n;   // 민준이(네, 는) / 지아(네, 는)
  const ro = w => { const f = (String(w).charCodeAt(String(w).length - 1) - 0xAC00) % 28; return w + (f === 0 || f === 8 ? '로' : '으로'); };
  const say = (n, [b, s], B = 10) => [[b, Math.floor(n / B)], [s, n % B]].filter(x => x[1]).map(x => `${x[0]} ${x[1]}개`).join(', ');
  // ◎ 10 · △ 5 · ○ 1 로 나타내기
  const pic3 = n => '◎'.repeat(Math.floor(n / 10)) + (n % 10 >= 5 ? '△' : '') + '○'.repeat(n % 5);
  const say3 = n => [['◎', Math.floor(n / 10)], ['△', n % 10 >= 5 ? 1 : 0], ['○', n % 5]].filter(x => x[1]).map(x => `${x[0]} ${x[1]}개`).join(', ');
  const swapd = n => (n % 10) * 10 + Math.floor(n / 10);
  const two = () => { const t = R(1, 5), o = pick(range(0, 9).filter(v => v !== t)); return t * 10 + o; };   // 십의 자리와 일의 자리 숫자가 다른 두 자리 수
  const distinct = (f, n) => { const s = new Set(); while (s.size < n) s.add(f()); return [...s]; };
  const uniqMax = a => a.filter(v => v === Math.max(...a)).length === 1;

  const FRUIT = ['딸기', '수박', '귤', '사과', '포도', '복숭아', '참외', '바나나'], SPORT = ['축구', '야구', '농구', '배구', '피구', '수영', '줄넘기'];
  const SUBJ = ['국어', '수학', '사회', '과학', '영어', '음악', '체육', '미술'];

  // ===== 그림 (원본 학습지처럼 표·그림그래프·붙임딱지 판을 그려서 보여 줘요. 표시는 gen/fig.js 가 SVG 로 바꿔요) =====
  const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f, { svg, txt, OL, f1, P } = FIG.h;
  const PAL = { red: '#f2726f', blue: '#5aa9ee', yellow: '#f9d04f', green: '#6cc878', purple: '#b08ae6', orange: '#f7a53a', pink: '#f59ab9', brown: '#cf9355' }, HD = '#dfe8f5', SD = '#f3f6fb', RED = '#c0262b';
  const rc = (x, y, w, h, fill, sw = 1.3, rx = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" stroke="${OL}" stroke-width="${sw}"/>`;
  const tw = (s, z) => [...String(s)].reduce((a, ch) => a + (ch === ' ' ? 0.3 : ch.charCodeAt(0) < 128 ? 0.58 : 1), 0) * z;   // 글자 너비 어림
  const fit = (x, y, s, w, z = 12, fill = OL) => txt(x, y, s, f1(Math.min(z, z * w / Math.max(1, tw(s, z)))), fill);   // 칸 너비에 맞춰 글자 크기를 줄여요
  // 그림 한 개. kind: 모양-색 (face 얼굴, dot 동그라미, sq 네모, star 별, book 책, flower 꽃, pen 색연필, ring ◎△○), t: 몇 번째 크기(0이 가장 큰 그림)
  const sym = (kind, t, nt, cx, cy, r) => { const [sh, co] = kind.split('-'), c = PAL[co] || '#fff', sw = f1(Math.max(0.9, r * 0.17)), st = `stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"`;
    const ci = (x, y, q, fill, s = st) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q)}" fill="${fill}" ${s}/>`, pg = (pts, fill) => `<polygon points="${P(pts)}" fill="${fill}" ${st}/>`;
    if (sh === 'ring') { const k = nt === 3 ? t : t * 2; return k === 0 ? ci(cx, cy, r, '#fff') + ci(cx, cy, r * 0.5, 'none') : k === 1 ? pg([[cx, cy - r], [cx + r, cy + r * 0.8], [cx - r, cy + r * 0.8]], '#fff') : ci(cx, cy, r * 0.86, '#fff'); }
    if (sh === 'face') return ci(cx, cy, r, c) + ci(cx - r * 0.36, cy - r * 0.2, r * 0.14, OL, '') + ci(cx + r * 0.36, cy - r * 0.2, r * 0.14, OL, '') + `<path d="M${f1(cx - r * 0.45)} ${f1(cy + r * 0.22)} Q${f1(cx)} ${f1(cy + r * 0.8)} ${f1(cx + r * 0.45)} ${f1(cy + r * 0.22)}" fill="none" stroke="${OL}" stroke-width="${sw}" stroke-linecap="round"/>`;
    if (sh === 'sq') return rc(cx - r * 0.9, cy - r * 0.9, r * 1.8, r * 1.8, c, sw, f1(r * 0.25));
    if (sh === 'star') return pg(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.52 : r * 1.12; return [cx + q * Math.cos(a), cy + q * Math.sin(a) + r * 0.06]; }), c);
    if (sh === 'book') return rc(cx - r, cy - r * 0.74, r * 2, r * 1.48, c, sw, f1(r * 0.15)) + `<path d="M${f1(cx)} ${f1(cy - r * 0.74)} V${f1(cy + r * 0.74)}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sh === 'flower') return Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return ci(cx + r * 0.58 * Math.cos(a), cy + r * 0.58 * Math.sin(a), r * 0.45, c); }).join('') + ci(cx, cy, r * 0.36, '#fff3b0');
    if (sh === 'pen') { const d = `M${f1(cx - r * 0.5)} ${f1(cy + r * 0.9)} L${f1(cx + r * 0.5)} ${f1(cy - r * 0.9)}`; return `<path d="${d}" stroke="${OL}" stroke-width="${f1(r * 0.62 + 1.8)}" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${f1(r * 0.62)}" stroke-linecap="round"/>`; }
    return ci(cx, cy, r, c) + (r > 5.5 ? `<path d="M${f1(cx - r * 0.5)} ${f1(cy - r * 0.3)} Q${f1(cx - r * 0.3)} ${f1(cy - r * 0.62)} ${f1(cx + r * 0.05)} ${f1(cy - r * 0.6)}" fill="none" stroke="#fff" stroke-width="${f1(r * 0.2)}" stroke-linecap="round"/>` : ''); };
  // 그림의 크기(반지름). 큰 그림과 작은 그림이 한눈에 다르게 보이도록 해요
  const RAD = (kind, nt, small) => kind.startsWith('ring') ? Array(nt).fill(small ? 5 : 5.8) : nt === 3 ? (small ? [8, 5.5, 3.5] : [9.6, 6.5, 3.9]) : (small ? [6.5, 4.2] : [8, 4.7]);
  // 한 줄에 그림을 늘어놓아요 (같은 크기끼리 5개마다 조금 띄워요)
  const rowW = (rs, cs) => { let w = 0, any = 0; cs.forEach((n, t) => { if (!n) return; w += (any ? 5 : 0) + n * (2 * rs[t] + 2) + Math.floor((n - 1) / 5) * 4; any = 1; }); return w; };
  const rowG = (kind, cs, nt, rs, x, cy, k) => { let g = '', any = 0; cs.forEach((n, t) => { if (!n) return; if (any) x += 5 * k; any = 1; const r = rs[t] * k;
    for (let i = 0; i < n; i++) { if (i && i % 5 === 0) x += 4 * k; g += sym(kind, t, nt, x + r + k, cy, r); x += 2 * r + 2 * k; } }); return g; };
  const parse = spec => String(spec).split(';').map(s => { const [name, ...v] = s.split('|'); return { name, q: v[0] === '?', cs: v[0] === '?' ? [] : v.map(Number) }; });
  const ntOf = rows => Math.max(2, ...rows.map(r => r.cs.length));
  // 범례 상자 (오른쪽 끝 xr 에 맞춰요)
  const legG = (kind, labs, xr, cy) => { const nt = labs.length, rs = RAD(kind, nt), ws = labs.map((l, t) => 2 * rs[t] + 4 + tw(l, 11.5) + 10), W = sum(ws) + 6; let x = xr - W + 8, g = rc(xr - W, cy - 12, W, 24, '#fffdf3', 1.2, 8);
    labs.forEach((l, t) => { g += sym(kind, t, nt, x + rs[t], cy, rs[t]) + txt(x + 2 * rs[t] + 4, cy + 4.2, l, 11.5, OL, 'start'); x += ws[t]; }); return g; };
  // 그림그래프: 제목 + (항목 | 그림) 표 + 범례. spec: 「항목|큰 그림 수|작은 그림 수」를 ; 로 이어요 (「항목|?」 = 물음표 칸, 「항목」 = 빈칸)
  FIG.add('g326_pg', (title, h1, h2, kind, spec, legend) => { const rows = parse(spec), nt = ntOf(rows), rs = RAD(kind, nt), W = 300, LW = 66, RH = 24, HH = 18, y0 = title ? 20 : 3, GW = W - 6 - LW;
    const k = Math.min(1, (GW - 12) / Math.max(1, ...rows.map(r => rowW(rs, r.cs)))); let b = title ? fit(W / 2, 14, title, W - 10, 13) : '';
    b += rc(3, y0, LW, HH, HD) + rc(3 + LW, y0, GW, HH, HD) + fit(3 + LW / 2, y0 + 13, h1, LW - 6, 11.5) + txt(3 + LW + GW / 2, y0 + 13, h2, 11.5);
    rows.forEach((r, i) => { const y = y0 + HH + i * RH; b += rc(3, y, LW, RH, SD) + rc(3 + LW, y, GW, RH, r.q ? '#fff6cc' : '#fff') + fit(3 + LW / 2, y + RH / 2 + 4.3, r.name, LW - 6, 12) + (r.q ? txt(3 + LW + GW / 2, y + RH / 2 + 5.5, '?', 16, RED) : rowG(kind, r.cs, nt, rs, 3 + LW + 6, y + RH / 2, k)); });
    let H = y0 + HH + rows.length * RH; b += rc(3, y0, W - 6, H - y0, 'none', 2.2); H += 3;
    if (legend) { b += legG(kind, legend.split('|'), W - 3, H + 14); H += 29; }
    return svg(W, H, b, 'wide'); });
  // 보기로 쓰는 작은 그림그래프: 항목마다 윗줄에 큰 그림, 아랫줄에 작은 그림
  FIG.add('g326_pgc', (kind, spec) => { const rows = parse(spec), nt = ntOf(rows), rs = RAD(kind, nt, true), W = 150, LW = 36, RH = 34, up = cs => cs.map((n, t) => t < nt - 1 ? n : 0), dn = cs => cs.map((n, t) => t === nt - 1 ? n : 0);
    const k = Math.min(1, (W - 4 - LW - 8) / Math.max(1, ...rows.map(r => Math.max(rowW(rs, up(r.cs)), rowW(rs, dn(r.cs)))))); let b = '';
    rows.forEach((r, i) => { const y = 2 + i * RH; b += rc(2, y, LW, RH, SD) + rc(2 + LW, y, W - 4 - LW, RH, '#fff') + fit(2 + LW / 2, y + RH / 2 + 4.3, r.name, LW - 5, 12) + rowG(kind, up(r.cs), nt, rs, 2 + LW + 4, y + 10.5, k) + rowG(kind, dn(r.cs), nt, rs, 2 + LW + 4, y + 25.5, k); });
    return svg(W, rows.length * RH + 4, b + rc(2, 2, W - 4, rows.length * RH, 'none', 2), 'wide'); });
  // 보기로 쓰는 그림 한 묶음: 윗줄에 큰 그림, 아랫줄에 가장 작은 그림
  FIG.add('g326_syms', (kind, ...v) => { const cs = v.map(Number), nt = Math.max(2, cs.length), rs = RAD(kind, nt, true), W = 150, up = cs.map((n, t) => t < nt - 1 ? n : 0), dn = cs.map((n, t) => t === nt - 1 ? n : 0);
    const k = Math.min(1, (W - 12) / Math.max(1, rowW(rs, up), rowW(rs, dn)));
    return svg(W, 40, rc(2, 2, W - 4, 36, '#fff', 1.2, 8) + rowG(kind, up, nt, rs, 6, 12, k) + rowG(kind, dn, nt, rs, 6, 29, k), 'wide'); });
  // 범례만
  FIG.add('g326_leg', (kind, legend) => { const labs = legend.split('|'), rs = RAD(kind, labs.length), w = sum(labs.map((l, t) => 2 * rs[t] + 4 + tw(l, 11.5) + 10)) + 6; return svg(300, 30, legG(kind, labs, 150 + w / 2, 15), 'wide'); });
  // 표. spec: 칸은 | 로, 줄은 ; 로 이어요. hdr: 머리 줄 번호들(예: 0, 02), n 이면 머리 없는 칸 판. 「~」 칸은 그리지 않아요
  FIG.add('g326_tbl', (title, spec, hdr = '0') => { const rows = String(spec).split(';').map(r => r.split('|')), nc = Math.max(...rows.map(r => r.length)), W = 300, grid = hdr === 'n', RH = 23, y0 = title ? 20 : 3;
    const FW = grid ? (W - 6) / nc : Math.max(44, Math.min(84, Math.max(...rows.map(r => tw(r[0], 11.5))) + 10)), CW = grid ? FW : (W - 6 - FW) / (nc - 1); let b = title ? fit(W / 2, 14, title, W - 10, 13) : '';
    rows.forEach((r, i) => r.forEach((s, j) => { if (s === '~') return; const x = 3 + (j ? FW + (j - 1) * CW : 0), w = j ? CW : FW, y = y0 + i * RH, h = !grid && String(hdr).includes(String(i));
      b += rc(x, y, w, RH, h ? HD : j === 0 && !grid ? SD : '#fff') + fit(x + w / 2, y + RH / 2 + 4.4, s, w - 5, h || (!j && !grid) ? 11.5 : 12.5, /[㉮㉯□?]/.test(s) ? RED : OL); }));
    return svg(W, y0 + rows.length * RH + 3, b, 'wide'); });
  // 붙임딱지 판: 네 칸에 딱지가 흩어져 붙어 있어요. spec: 「이름|개수」 또는 「이름|남학생 수|여학생 수」(● 남학생, ▲ 여학생)
  FIG.add('g326_board', (title, spec) => { const it = String(spec).split(';').map(s => s.split('|')), two = it[0].length > 2, W = 300, BW = 139, BH = 62; let seed = [...String(spec)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 2147483647, 7) || 1;
    const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647, H = 30 + 2 * (BH + 6) + (two ? 20 : 0), tri = (x, y) => `<polygon points="${P([[x, y - 4.8], [x + 4.8, y + 3.8], [x - 4.8, y + 3.8]])}" fill="${PAL.red}" stroke="${OL}" stroke-width="1"/>`, dot = (x, y, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.3" fill="${c}" stroke="${OL}" stroke-width="1"/>`;
    let b = rc(2, 2, W - 4, H - 4, '#fff6d6', 2, 10) + txt(W / 2, 20, title, 13);
    it.forEach(([name, n1, n2], i) => { const x = 8 + (i % 2) * (BW + 6), y = 28 + Math.floor(i / 2) * (BH + 6), marks = [...Array(+n1).fill(0), ...Array(+(n2 || 0)).fill(1)], slots = range(0, 17);
      for (let j = slots.length - 1; j > 0; j--) { const q = Math.floor(rnd() * (j + 1)); [slots[j], slots[q]] = [slots[q], slots[j]]; }
      b += rc(x, y, BW, BH, '#fff', 1.4, 6) + rc(x + 5, y + 5, tw(name, 11.5) + 12, 17, '#dcecff', 1, 5) + txt(x + 11 + tw(name, 11.5) / 2, y + 17.5, name, 11.5);
      marks.forEach((m, j) => { const s = slots[j], px = x + 12 + (s % 9) * 14.4 + (rnd() - 0.5) * 4.4, py = y + 33 + Math.floor(s / 9) * 16.5 + (rnd() - 0.5) * 4; b += m ? tri(px, py) : dot(px, py, two ? PAL.blue : PAL.orange); }); });
    if (two) b += dot(W - 126, H - 15, PAL.blue) + txt(W - 118, H - 11, '남학생', 11.5, OL, 'start') + tri(W - 66, H - 15) + txt(W - 58, H - 11, '여학생', 11.5, OL, 'start');
    return svg(W, H, b, 'wide'); });

  const tb = (title, rows, hdr = '0') => fg('g326_tbl', title, rows.map(r => r.join('|')).join(';'), hdr);
  const tc = (n, B = 10) => [Math.floor(n / B), n % B];                                   // 큰 그림 B, 작은 그림 1
  const t3 = n => [Math.floor(n / 10), n % 10 >= 5 ? 1 : 0, n % 5];                       // 10 · 5 · 1
  const tH = n => [Math.floor(n / 100), n % 100 >= 50 ? 1 : 0, (n % 50) / 10];            // 100 · 50 · 10
  const rowsOf = (cats, ts) => cats.map((c, i) => [c].concat(ts[i]).join('|')).join(';');   // ts[i]: 그림 수 배열, '?'(물음표 칸), [](빈칸)
  const graph = (title, h1, h2, kind, cats, ts, legend = '') => fg('g326_pg', title, h1, h2, kind, rowsOf(cats, ts), legend);
  const lg = (u, B = 10, S = 1) => `${B}${u}|${S}${u}`;
  const sy = (kind, t) => fg('g326_syms', kind, ...t);
  const sayP = (n, B = 10) => [['큰 그림', Math.floor(n / B)], ['작은 그림', n % B]].filter(x => x[1]).map(x => `${x[0]} ${x[1]}개`).join(', ');
  const FACES = ['face-red', 'face-blue', 'face-yellow', 'face-green', 'face-purple', 'face-orange'];

  // 01·02 합계를 알 때 빈칸 구하기
  const total = (t, cats0) => () => { const who = pick(STU), g = R(3, 6), cats = sample(cats0, 4), N = R(16, 24) * 10, i = R(0, 3); let v, x;
    do { v = [R(25, 70), R(25, 70), R(25, 70)]; x = N - sum(v); } while (x < 15 || x > 80);
    const cnt = v.slice(); cnt.splice(i, 0, '㉮'); const f = (a, b) => `㉮ ${a}, ㉯ ${b}`;
    return mk(`${ni(who)}네 학교 ${g}학년 ${N}명의 학생들이 좋아하는 ${J(t, '을', '를')} 조사하여 표로 나타냈어요.\n${tb(`좋아하는 ${t}별 학생 수`, [[t, ...cats, '합계'], ['학생 수(명)', ...cnt, '㉯']])}\n㉮, ㉯에 알맞은 수를 바르게 짝 지은 것은 어느 것일까요?`, f(x, N),
      shuffle([f(x - 1, N), f(x + 1, N), f(x, N + 10), f(x - 2, N), f(x + 2, N + 10), f(x + 10, N), f(x - 10, N - 10)]), `전체 ${N}명을 조사했으므로 ㉯ = ${N}이에요. ㉮ = ${N} − ${v.join(' − ')} = ${x}`); };

  // 10·11·12 그림그래프를 보고 가장 많은 것으로 정하기
  const best = (tp, B, lo, hi) => () => { const who = pick(STU), cats = sample(tp.cats, 4), kind = pick(FACES), cnt = distinct(() => R(lo, hi), 4);
    const mi = cnt.indexOf(Math.max(...cnt));
    return mk(`${tp.q(ni(who))}\n${graph(tp.title, tp.h, '학생 수', kind, cats, cnt.map(v => tc(v, B)), lg('명', B))}\n${tp.ask(ni(who))}`, cats[mi], cats.filter((_, i) => i !== mi),
      `큰 그림 1개는 ${B}명, 작은 그림 1개는 1명을 나타내요. ${cats.map((c, i) => `${c} ${cnt[i]}명`).join(', ')}이에요. 가장 많은 학생이 좋아하는 것은 ${cats[mi]}(${cnt[mi]}명)이므로 ${ro(cats[mi])} 정하는 것이 가장 좋아요.`); };
  const B10 = { cats: ['빨간색', '노란색', '초록색', '보라색', '파란색', '분홍색', '주황색'], title: '좋아하는 색깔별 학생 수', h: '색깔', q: w => `${w}네 반 학생들이 좋아하는 색깔을 조사하여 나타낸 그림그래프예요.`, ask: w => `${w}네 반 학생들이 반 모자를 한 가지 색깔로 맞춘다면 어떤 색으로 하는 것이 가장 좋을까요?` };
  const B11 = { cats: ['탕수육', '돈가스', '갈비탕', '마라탕', '비빔밥', '떡볶이', '카레'], title: '좋아하는 급식 메뉴별 학생 수', h: '급식 메뉴', q: w => `${w}네 학교 학생들이 좋아하는 급식 메뉴를 조사하여 나타낸 그림그래프예요.`, ask: w => `학교 축제 때 ${w}네 학교 학생들에게 줄 메뉴를 한 가지로 정한다면 어떤 음식으로 정하는 것이 가장 좋을까요?` };
  const B12 = { cats: ['단팥빵', '소금빵', '피자빵', '곰보빵', '크림빵', '식빵', '꽈배기'], title: '좋아하는 빵별 학생 수', h: '빵', q: w => `${w}네 학교 3학년 학생들이 좋아하는 빵을 조사하여 나타낸 그림그래프예요.`, ask: w => `체육대회 때 ${w}네 학교 3학년 학생들에게 줄 빵을 한 가지로 정한다면 어떤 빵으로 정하는 것이 가장 좋을까요?` };

  // 13·14 표 → 그림그래프 고르기 (보기 4개가 작은 그림그래프예요. 보기 그림이 작아서 자리 숫자는 6까지만 써요)
  const two6 = () => { const t = R(1, 5), o = pick(range(0, 6).filter(v => v !== t)); return t * 10 + o; };
  const toGraph = (t, cats0, round) => () => { const who = pick(STU), cats = sample(cats0, 3), kind = pick(FACES); let cnt = distinct(two6, 3);
    if (round && !cnt.some(v => v % 10 === 0)) { const r = pick(range(2, 5).filter(v => !cnt.includes(v * 10))) * 10; cnt[R(0, 2)] = r; }
    const line = c => fg('g326_pgc', kind, rowsOf(cats, c.map(v => tc(v)))), i = R(0, 2), k = R(0, 2);
    const ws = [cnt.map((v, j) => j === i ? swapd(v) : v), cnt.map(swapd), cnt.map((v, j) => j === k ? v + 1 : v), [cnt[1], cnt[2], cnt[0]], cnt.map((v, j) => j === k ? v + 10 : v), [cnt[2], cnt[0], cnt[1]]];
    return mk(`${ni(who)}네 학교 3학년 학생들이 좋아하는 ${J(t, '을', '를')} 조사하여 나타낸 표예요.\n${tb(`좋아하는 ${t}별 학생 수`, [[t, ...cats, '합계'], ['학생 수(명)', ...cnt, sum(cnt)]])}\n${fg('g326_leg', kind, lg('명'))}\n표를 보고 그림그래프로 바르게 나타낸 것은 어느 것일까요?`, line(cnt), [ws[0], ...shuffle(ws.slice(1))].map(line),
      `큰 그림 1개는 10명, 작은 그림 1개는 1명을 나타내요. ${cats.map((c, j) => `${c} ${cnt[j]}명 → ${sayP(cnt[j])}`).join(' / ')}`); };

  // 17·18 그림그래프 → 표 고르기
  const fromGraph = small => () => { const tp = pick(small ? FG2 : FG1), cats = tp.fixed || sample(tp.cats, 4), kind = tp.kind || pick(FACES), u = tp.u;
    const cnt = small ? shuffle([...sample(range(2, 9), 2), ...distinct(() => R(1, 4) * 10 + R(1, 9), 2)]) : distinct(() => R(1, 3) * 10 + R(1, 9), 4), s = sum(cnt);
    const f = (c, t) => `${cats.map((x, i) => `${x} ${c[i]}`).join(', ')}\n합계 ${t === undefined ? sum(c) : t}`, i = R(0, 3);
    const allTen = cnt.map(v => (Math.floor(v / 10) + v % 10) * 10), x10 = cnt.map(v => v * 10), sw = cnt.map(v => v < 10 ? v * 10 : swapd(v)), one = cnt.map((v, j) => j === i ? v + 1 : v);
    const ws = small ? [f(sw), f(allTen), f(cnt, s + 10), f(one), f(cnt, s - 1)] : [f(allTen), f(x10), f(sw), f(cnt, s + 10), f(one)];
    return mk(`${tp.q}\n${graph(tp.title, tp.h[0], tp.h[1], kind, cats, cnt.map(v => tc(v)), lg(u))}\n그림그래프를 보고 표로 바르게 나타낸 것은 어느 것일까요? (단위: ${u})`, f(cnt), [ws[0], ws[1], ...shuffle(ws.slice(2))],
      `큰 그림 1개는 10${u}, 작은 그림 1개는 1${u}${C.hasBat(u) ? '을' : '를'} 나타내요. ${cats.map((x, j) => `${x} ${cnt[j]}${u}`).join(', ')} → 합계: ${cnt.join(' + ')} = ${s}(${u})`); };
  const GA4 = ['가', '나', '다', '라'];
  const FG1 = [{ q: '학교별 선생님 수를 조사하여 나타낸 그림그래프예요.', title: '학교별 선생님 수', h: ['학교', '선생님 수'], fixed: GA4, u: '명' }, { q: '마을별 학생 수를 조사하여 나타낸 그림그래프예요.', title: '마을별 학생 수', h: ['마을', '학생 수'], fixed: GA4, u: '명' },
    { q: '모둠별 읽은 책 수를 조사하여 나타낸 그림그래프예요.', title: '모둠별 읽은 책 수', h: ['모둠', '책 수'], fixed: GA4, u: '권', kind: 'book-green' }];
  const FG2 = [{ q: '학생들이 좋아하는 채소를 조사하여 나타낸 그림그래프예요.', title: '좋아하는 채소별 학생 수', h: ['채소', '학생 수'], cats: ['오이', '가지', '양파', '피망', '당근', '호박'], u: '명' }, { q: '학생들이 좋아하는 간식을 조사하여 나타낸 그림그래프예요.', title: '좋아하는 간식별 학생 수', h: ['간식', '학생 수'], cats: ['떡볶이', '과자', '빵', '과일', '젤리', '만두'], u: '명' },
    { q: '학생들이 좋아하는 꽃을 조사하여 나타낸 그림그래프예요.', title: '좋아하는 꽃별 학생 수', h: ['꽃', '학생 수'], cats: ['장미', '튤립', '국화', '백합', '무궁화', '해바라기'], u: '명' }];

  // 22·23 붙임딱지로 조사한 자료
  const BOARD = [{ t: '좋아하는 과일', k: '과일', cats: ['사과', '배', '귤', '자두', '포도', '딸기'] }, { t: '심고 싶은 나무', k: '나무', cats: ['소나무', '행복나무', '사과나무', '벚나무', '단풍나무', '은행나무'] },
    { t: '기르고 싶은 동물', k: '동물', cats: ['강아지', '고양이', '햄스터', '토끼', '거북', '앵무새'] }, { t: '좋아하는 꽃', k: '꽃', cats: ['장미', '튤립', '국화', '백합', '무궁화', '해바라기'] }];
  const board = tp => { const cats = sample(tp.cats, 4), cnt = cats.map(() => R(3, 12)); return { cats, txt: fg('g326_board', tp.t, cats.map((c, i) => `${c}|${cnt[i]}`).join(';')) }; };

  // 28·29·30 두 그림그래프 비교하기 (mode: top = 둘 다 가장 많은 항목, frac = 분수만큼, all = 항상 많음)
  const cmp = (ctx, mode) => () => { const cats = ctx.fixed || sample(ctx.cats, 4), [g1, g2] = ctx.g, kind = pick(FACES), k = R(0, 3), den = mode === 'frac' ? pick([2, 3]) : 0; let a, b;
    do { if (mode === 'top') { a = cats.map((_, i) => i === k ? R(30, 45) : R(5, 28)); b = cats.map((_, i) => i === k ? R(30, 45) : R(5, 28)); }
      else if (mode === 'frac') { b = cats.map(() => R(4, 25)); a = cats.map(() => R(4, 25)); b[k] = R(2, 7); a[k] = b[k] * den; }
      else { b = cats.map(() => R(5, 40)); a = b.map(v => v + R(1, 12)); } } while (!uniqMax(a) || !uniqMax(b));
    const ta = sum(a), tb2 = sum(b), ga = J(g1, '이', '가'), gb = J(g2, '이', '가'), S = [];
    const add = (s, t) => S.push({ s, t });
    add(`${J(ctx.tot(g1), '이', '가')} ${ctx.tot(g2)}보다 많아요`, ta > tb2); add(`${J(ctx.tot(g2), '이', '가')} ${ctx.tot(g1)}보다 많아요`, tb2 > ta); add(`${J(ctx.tot(g1), '과', '와')} ${J(ctx.tot(g2), '은', '는')} 같아요`, ta === tb2);
    const fr = (i, d) => `${J(ctx.ph(cats[i]), '은', '는')} ${gb} ${g1}의 [1/${d}]이에요`, frR = (i, d) => `${J(ctx.ph(cats[i]), '은', '는')} ${ga} ${g2}의 [1/${d}]이에요`;
    range(0, 3).forEach(i => { [2, 3].forEach(d => { add(fr(i, d), b[i] * d === a[i]); add(frR(i, d), a[i] * d === b[i]); });
      const df = a[i] - b[i]; if (df) { add(`${J(ctx.ph(cats[i]), '은', '는')} ${df > 0 ? gb : ga} ${df > 0 ? g1 : g2}보다 ${Math.abs(df)}명 더 많아요`, false); }
      add(`${J(ctx.ph(cats[i]), '은', '는')} ${J(g1, '과', '와')} ${gb} 같아요`, df === 0);
      const j = (i + 1) % 4, or = `${J(cats[i], '이나', '나')} ${cats[j]}`, d2 = a[i] + a[j] - b[i] - b[j];
      add(`${J(ctx.ph(or), '은', '는')} ${ga} ${g2}보다 많아요`, d2 > 0); add(`${J(ctx.ph(or), '은', '는')} ${gb} ${g1}보다 많아요`, d2 < 0);
      add(ctx.top(cats[i]), a[i] === Math.max(...a) && b[i] === Math.max(...b)); });
    add(`${J(ctx.each, '은', '는')} ${ga} ${g2}보다 항상 많아요`, a.every((v, i) => v > b[i])); add(`${J(ctx.each, '은', '는')} ${gb} ${g1}보다 항상 많아요`, a.every((v, i) => v < b[i]));
    const ans = mode === 'top' ? ctx.top(cats[k]) : mode === 'frac' ? fr(k, den) : `${J(ctx.each, '은', '는')} ${ga} ${g2}보다 항상 많아요`;
    const e = mode === 'top' ? `${g1}에서는 ${J(cats[k], '이', '가')} ${a[k]}명, ${g2}에서도 ${J(cats[k], '이', '가')} ${b[k]}명으로 가장 많아요.`
      : mode === 'frac' ? `${J(ctx.ph(cats[k]), '은', '는')} ${g1} ${a[k]}명, ${g2} ${b[k]}명이에요. ${a[k]}명의 [1/${den}]은 ${b[k]}명이므로 ${gb} ${g1}의 [1/${den}]이에요.`
      : `${g1}, ${g2}의 차례로 ${cats.map((c, i) => `${c} ${a[i]}명, ${b[i]}명`).join(' / ')}이에요. 모두 ${g1} 쪽이 더 많아요.`;
    const gr = (g, c, l) => graph(`${g}의 ${ctx.title}`, ctx.h[0], ctx.h[1], kind, cats, c.map(v => tc(v)), l);
    return mk(`${J(g1, '과', '와')} ${g2}에서 ${J(ctx.title, '을', '를')} 조사하여 나타낸 그림그래프예요.\n${gr(g1, a, '')}\n${gr(g2, b, lg('명'))}\n바르게 설명한 것은 어느 것일까요?`, ans, shuffle(S.filter(x => !x.t).map(x => x.s)), e); };
  const C28 = { g: ['5학년', '6학년'], cats: ['쌀국수', '피자', '치킨', '마라탕', '떡볶이', '김밥'], h: ['메뉴', '학생 수'], title: '먹고 싶은 메뉴별 학생 수', ph: x => `${J(x, '을', '를')} 먹고 싶은 학생 수`, tot: g => `${g} 학생 수`, top: x => `두 학년에서 모두 가장 인기 있는 메뉴는 ${Y(x)}`, each: '메뉴별 먹고 싶은 학생 수' };
  const C29 = { g: ['1반', '2반'], cats: ['호주', '미국', '베트남', '스페인', '일본', '캐나다'], h: ['나라', '학생 수'], title: '가고 싶은 나라별 학생 수', ph: x => `${x}에 가고 싶은 학생 수`, tot: g => `${g} 학생 수`, top: x => `두 반에서 모두 가장 많은 학생이 가고 싶은 나라는 ${Y(x)}`, each: '나라별 가고 싶은 학생 수' };
  const C30 = { g: ['가 마을', '나 마을'], fixed: ['20대', '30대', '40대', '50대'], h: ['나이대', '사람 수'], title: '나이대별 차를 가진 사람 수', ph: x => `${x}에서 차를 가진 사람 수`, tot: g => `${g}에서 차를 가진 사람 수`, top: x => `두 마을에서 모두 차를 가진 사람이 가장 많은 나이대는 ${Y(x)}`, each: '각 나이대별 차를 가진 사람 수' };

  const T = {
    1: total('과일', FRUIT), 2: total('운동', SPORT),
    3: () => { const ks = sample(STU, 4), bi = R(0, 3), ri = pick(range(0, 3).filter(i => i !== bi)); let rec, d, x;
      do { rec = sample(range(9, 17), 4); d = R(2, 5); x = rec[ri] - d; } while (x < 6 || rec.some((v, i) => i !== bi && v === x));
      rec[bi] = x; const mi = rec.indexOf(Math.min(...rec));
      return mk(`${ni(ks[0])}네 모둠 학생들의 50m 달리기 기록을 조사하여 나타낸 표예요. ${J(ni(ks[bi]), '은', '는')} ${ks[ri]}보다 ${d}초 더 빨리 뛰었어요.\n${tb('학생별 50m 달리기 기록', [['이름', ...ks], ['기록(초)', ...ks.map((_, i) => i === bi ? '□' : rec[i])]])}\n기록이 가장 빠른 학생을 달리기 대회에 나갈 선수로 뽑는다면 누구를 뽑아야 할까요?`, ks[mi], ks.filter((_, i) => i !== mi),
        `${ni(ks[ri])}의 기록이 ${rec[ri]}초이므로 ${ni(ks[bi])}의 기록은 ${rec[ri]} − ${d} = ${x}(초)예요. 달리기는 기록이 짧을수록 빠르므로 가장 빠른 학생은 ${ks[mi]}(${rec[mi]}초)${C.hasBat(ks[mi]) ? '이에요' : '예요'}.`); },
    4: () => { const [A, B] = sample(STU, 2).map(ni), subs = sample(SUBJ, 4), i = R(0, 3), a = subs.map(() => R(3, 9)); let b; do { b = subs.map(() => R(3, 9)); } while (b[i] === a[i]);
      const tb2 = sum(b), d = Math.abs(a[i] - b[i]), win = b[i] > a[i] ? B : A, lose = b[i] > a[i] ? A : B, f = (w, n) => `${w}네 반, ${n}명`;
      return mk(`${A}네 반 학생들과 ${B}네 반 학생들이 좋아하는 과목을 조사하여 나타낸 표예요.\n${tb('좋아하는 과목별 학생 수 (단위: 명)', [['과목', ...subs, '합계'], [`${A}네 반`, ...a, ''], [`${B}네 반`, ...b.map((v, k) => k === i ? '□' : v), tb2]])}\n${J(subs[i], '을', '를')} 좋아하는 학생은 누구네 반 학생이 몇 명 더 많을까요?`, f(win, d),
        [f(lose, d), ...shuffle([f(win, d + 1), f(lose, d + 1), f(win, d + 2), f(lose, d + 2), ...(d > 1 ? [f(win, d - 1), f(lose, d - 1)] : [])])],
        `(${B}네 반의 ${subs[i]}) = ${tb2} − ${b.filter((_, k) => k !== i).join(' − ')} = ${b[i]}(명)이고 ${A}네 반은 ${a[i]}명이에요. ${win}네 반 학생이 ${Math.max(a[i], b[i])} − ${Math.min(a[i], b[i])} = ${d}(명) 더 많아요.`); },
    5: () => { const who = ni(pick(STU)), tp = pick([{ t: '음식의 종류', h: '음식', cats: ['한식', '양식', '중식', '일식'] }, { t: '운동', h: '운동', cats: ['축구', '야구', '농구', '배구'] }, { t: '계절', h: '계절', cats: ['봄', '여름', '가을', '겨울'] }]), cats = tp.cats;
      const m = cats.map(() => R(2, 8)), w = cats.map(() => R(2, 8)), lab = [...cats, '합계'], ok = [...m.map((v, i) => v + w[i]), sum(m) + sum(w)], bi = R(0, 4);
      const bad = pick((bi < 4 ? [m[bi], w[bi], ok[bi] + 1, ok[bi] - 1] : [sum(m), sum(w), ok[4] + 1, ok[4] - 1, ok[4] + 10]).filter(v => v !== ok[bi] && v > 0)), f = (i, v) => `${lab[i]} ${v}명`;
      return mk(`${who}네 반 남학생과 여학생이 좋아하는 ${J(tp.t, '을', '를')} 조사하여 나타낸 표예요.\n${tb(`좋아하는 ${tp.t}별 학생 수 (단위: 명)`, [[tp.h, ...cats, '합계'], ['남학생', ...m, sum(m)], ['여학생', ...w, sum(w)]])}\n${who}네 반 전체 학생이 좋아하는 ${J(tp.t, '을', '를')} 표 하나로 나타내려고 해요. 잘못 나타낸 것은 어느 것일까요?`, f(bi, bad), shuffle(range(0, 4).filter(i => i !== bi)).map(i => f(i, ok[i])),
        bi < 4 ? `(${J(cats[bi], '을', '를')} 좋아하는 학생 수) = ${m[bi]} + ${w[bi]} = ${ok[bi]}(명)이에요.` : `(전체 학생 수) = ${sum(m)} + ${sum(w)} = ${ok[4]}(명)이에요.`); },
    6: () => { const who = pick(STU), other = ni(pick(STU.filter(n => n !== who))); let cnt; do { cnt = range(1, 12).map(() => R(1, 7)); } while (!uniqMax(cnt));
      const N = sum(cnt), mx = cnt.indexOf(Math.max(...cnt)) + 1, m = R(1, 12); let a, b; do { [a, b] = sample(range(1, 12), 2); } while (cnt[a - 1] <= cnt[b - 1]);
      const OK = [`${mx}월에 태어난 학생이 가장 많아요`, '한 명도 태어나지 않은 달은 없어요', `조사한 학생은 모두 ${N}명이에요`, `${a}월에 태어난 학생은 ${b}월에 태어난 학생보다 ${cnt[a - 1] - cnt[b - 1]}명 더 많아요`, `${m}월에 태어난 학생은 ${cnt[m - 1]}명이에요`];
      const NO = pick([[`${m}월에는 남학생이 여학생보다 더 많이 태어났어요`, '남학생과 여학생 중 누가 더 많이 태어났는지는'], [`${J(other, '은', '는')} ${m}월에 태어났어요`, '누가 몇 월에 태어났는지는'], [`${m}월에 태어난 학생은 모두 여학생이에요`, '태어난 학생이 남학생인지 여학생인지는'], [`${m}월에 생일이 가장 빠른 학생은 ${Y(other)}`, '누구의 생일이 가장 빠른지는']]);
      const mon = (s, e) => range(s, e).map(i => `${i}월`), val = (s, e) => range(s, e).map(i => cnt[i - 1]);
      return mk(`${ni(who)}네 반 학생들이 태어난 달을 조사하여 표로 나타냈어요.\n${tb('월별 태어난 학생 수', [['월', ...mon(1, 6), '~'], ['학생 수(명)', ...val(1, 6), '~'], ['월', ...mon(7, 12), '합계'], ['학생 수(명)', ...val(7, 12), N]], '02')}\n표를 보고 알 수 있는 사실이 아닌 것은 어느 것일까요?`, NO[0], sample(OK, 3), `표에는 월별로 태어난 학생 수만 나와 있어요. ${NO[1]} 알 수 없어요.`); },
    7: () => { const who = ni(pick(STU)), g = R(3, 6), tp = pick([{ t: '학급문고 수', k: 'book-orange', u: '권' }, { t: '모은 빈 병 수', k: 'dot-blue', u: '개' }, { t: '모은 칭찬 붙임딱지 수', k: 'star-yellow', u: '장' }, { t: '심은 꽃 수', k: 'flower-pink', u: '송이' }]);
      const v = sample(range(31, 79).filter(x => x % 10), 3), [i, j] = sample(range(0, 3), 2).sort((x, y) => x - y), cnt = [], rest = [v[1], v[2]]; range(0, 3).forEach(k => cnt.push(k === i || k === j ? v[0] : rest.pop()));
      const cls = range(1, 4).map(n => `${n}반`), pairs = []; range(0, 3).forEach(x => range(x + 1, 3).forEach(y => pairs.push([x, y]))); const f = ([x, y]) => `${cls[x]}, ${cls[y]}`;
      return mk(`${who}네 학교 ${g}학년의 반별 ${J(tp.t, '을', '를')} 조사하여 나타낸 그림그래프예요.\n${graph(`반별 ${tp.t}`, '반', tp.t, tp.k, cls, cnt.map(n => tc(n)), lg(tp.u))}\n${J(tp.t, '이', '가')} 같은 두 반을 바르게 쓴 것은 어느 것일까요?`, f([i, j]), shuffle(pairs.filter(q => q[0] !== i || q[1] !== j)).map(f),
        `큰 그림의 수와 작은 그림의 수가 각각 같은 반은 ${J(cls[i], '과', '와')} ${cls[j]}이에요. 두 반 모두 ${v[0]}${tp.u}${C.hasBat(tp.u) ? '이에요' : '예요'}.`); },
    8: () => { const tp = pick([{ t: '반별 학생 수', h: '학생 수', k: 'face-green', u: '명' }, { t: '반별 안경을 쓴 학생 수', h: '학생 수', k: 'face-red', u: '명' }, { t: '반별 모은 우유갑 수', h: '우유갑 수', k: 'sq-green', u: '개' }]), cls = range(1, 4).map(n => `${n}반`), cnt = cls.map(() => R(11, 39));
      return mk(`${graph(tp.t, '반', tp.h, tp.k, cls, cnt.map(n => tc(n)), lg(tp.u))}\n위와 같이 조사한 수를 그림으로 나타낸 그래프를 무엇이라고 할까요?`, '그림그래프', shuffle(['막대그래프', '표', '꺾은선그래프', '띠그래프', '원그래프']), '한눈에 쉽게 알아볼 수 있도록 조사한 수를 그림으로 나타낸 그래프를 그림그래프라고 해요.'); },
    9: () => { const ks = sample(STU, 3), tp = pick([{ t: '색연필', k: 'pen-red', u: '자루' }, { t: '구슬', k: 'dot-blue', u: '개' }, { t: '딱지', k: 'sq-orange', u: '장' }, { t: '책', k: 'book-green', u: '권' }]), cnt = ks.map(() => R(8, 39));
      return mk(`${ni(ks[0])}네 모둠 학생들이 가지고 있는 ${tp.t} 수를 조사하여 나타낸 그래프예요.\n${graph(`학생별 가지고 있는 ${tp.t} 수`, '이름', `${tp.t} 수`, tp.k, ks, cnt.map(n => tc(n)), lg(tp.u))}\n위와 같은 그래프를 무엇이라고 할까요?`, '그림그래프', shuffle(['표', '막대그래프', '꺾은선그래프', '띠그래프', '원그래프']), '조사한 자료의 수를 그림으로 나타낸 그래프를 그림그래프라고 해요.'); },
    10: best(B10, 5, 3, 14), 11: best(B11, 5, 16, 39), 12: best(B12, 10, 25, 69),
    13: toGraph('운동', SPORT, false), 14: toGraph('과목', SUBJ, true),
    15: () => { const G = ['가', '나', '다'], kind = pick(FACES), cnt = distinct(two, 3), ti = R(0, 2); if (Math.random() < 0.5) cnt[ti] = pick(range(2, 5).filter(v => !cnt.includes(v * 10))) * 10;
      const n = cnt[ti];
      return mk(`마을별 학생 수를 조사하여 나타낸 표예요.\n${tb('마을별 학생 수', [['마을', ...G, '합계'], ['학생 수(명)', ...cnt, sum(cnt)]])}\n${graph('마을별 학생 수', '마을', '학생 수', kind, G, cnt.map((v, i) => i === ti ? '?' : tc(v)), lg('명'))}\n표를 보고 그림그래프로 나타낼 때 ${G[ti]} 마을의 그림을 바르게 나타낸 것은 어느 것일까요?`, sy(kind, tc(n)),
        [sy(kind, tc(swapd(n))), ...shuffle([n + 1, n - 1, n + 10, n - 10, n + 11].filter(v => v > 0).map(v => sy(kind, tc(v))))], `${G[ti]} 마을: ${n}명 → ${sayP(n)}로 나타내야 해요.`); },
    16: () => { const who = ni(pick(STU)), tp = pick([{ t: '별자리', cats: ['물병자리', '쌍둥이자리', '전갈자리', '사수자리', '사자자리', '처녀자리'] }, { t: '악기', cats: ['피아노', '바이올린', '기타', '드럼', '리코더', '첼로'] }, { t: '민속놀이', cats: ['윷놀이', '제기차기', '팽이치기', '연날리기', '투호', '널뛰기'] }]), cats = sample(tp.cats, 4);
      const m = cats.map(() => R(1, 7)), w = cats.map(() => R(1, 7)), n = m.map((v, i) => v + w[i]), bi = R(0, 3), p = ['◎', '○'];
      const bad = pick([n[bi] - 5, n[bi] + 5, m[bi], w[bi]].filter(v => v > 0 && v !== n[bi])), shown = n.map((v, i) => i === bi ? bad : v);
      return mk(`${who}네 반 학생들이 좋아하는 ${J(tp.t, '을', '를')} 조사한 자료예요. 학생들이 좋아하는 칸에 붙임딱지를 하나씩 붙였어요. (● 남학생, ▲ 여학생)\n${fg('g326_board', `좋아하는 ${tp.t}`, cats.map((c, i) => `${c}|${m[i]}|${w[i]}`).join(';'))}\n${graph(`좋아하는 ${tp.t}별 학생 수`, tp.t, '학생 수', 'ring', cats, shown.map(v => tc(v, 5)), lg('명', 5))}\n자료를 보고 그림그래프로 잘못 나타낸 ${J(tp.t, '은', '는')} 어느 것일까요?`, cats[bi], cats.filter((_, i) => i !== bi),
        `${J(cats[bi], '을', '를')} 좋아하는 학생은 남학생 ${m[bi]}명, 여학생 ${w[bi]}명으로 ${m[bi]} + ${w[bi]} = ${n[bi]}(명)이므로 ${say(n[bi], p, 5)}로 나타내야 해요.`); },
    17: fromGraph(false), 18: fromGraph(true),
    19: () => { const tp = pick([{ n: '팥빙수', k: 'dot-pink' }, { n: '과일', k: 'dot-red' }, { n: '공', k: 'dot-orange' }, { n: '빵', k: 'dot-brown' }]), who = ni(pick(STU)), G = GA4, kind = tp.k;
      const [a, b, c, d] = distinct(() => R(11, 39) * 10, 4), N = a + b + c + d;
      return mk(`${who}네 동네 상점에서 지난주에 판매한 ${tp.n}의 수를 조사하여 표와 그림그래프로 나타내고 있어요.\n${tb(`${tp.n} 판매량`, [['상점', ...G, '합계'], ['판매량(개)', a, '', '', d, N]])}\n${graph(`${tp.n} 판매량`, '상점', '판매량', kind, G, [[], '?', tH(c), []], '100개|50개|10개')}\n나 상점에 알맞은 그림은 어느 것일까요?`, sy(kind, tH(b)),
        shuffle([b + c, b + 10, b - 10, b + 50, b - 50, b + 100, b - 100].filter(v => v >= 100 && v < 600).map(v => sy(kind, tH(v)))), `그림그래프에서 다 상점의 판매량은 ${c}개예요. 나 상점의 판매량은 ${N} − ${a} − ${c} − ${d} = ${b}(개)예요. ${b}개는 ${[['가장 큰 그림', Math.floor(b / 100)], ['중간 그림', b % 100 >= 50 ? 1 : 0], ['가장 작은 그림', (b % 50) / 10]].filter(x => x[1]).map(x => `${x[0]} ${x[1]}개`).join(', ')}로 나타내요.`); },
    20: () => { const who = ni(pick(STU)), tp = pick([{ t: '여름 방학에 가고 싶어 하는 장소', cats: ['강릉', '부산', '경주', '제주', '여수', '속초'], ask: c => `${c}에 가고 싶어 하는 학생 수` }, { t: '체험 학습으로 가고 싶어 하는 장소', cats: ['동물원', '박물관', '놀이공원', '과학관', '수목원', '미술관'], ask: c => `${c}에 가고 싶어 하는 학생 수` }]), cats = sample(tp.cats, 4);
      const cnt = distinct(() => R(1, 4) * 10 + R(2, 9), 4), ti = R(0, 3); if (cnt[ti] % 10 < 5) cnt[ti] = Math.floor(cnt[ti] / 10) * 10 + R(5, 9); const n = cnt[ti], p = ['◎', '○'];
      return mk(`${who}네 학교 3학년 학생들이 ${J(tp.t, '을', '를')} 조사하여 나타낸 그림그래프예요.\n${graph(`${tp.t}별 학생 수`, '장소', '학생 수', 'ring', cats, cnt.map(v => tc(v)), lg('명'))}\n◎는 10명, △는 5명, ○는 1명으로 하여 단위를 바꾸어 나타낼 때 ${J(tp.ask(cats[ti]), '을', '를')} 바르게 나타낸 것은 어느 것일까요?`, pic3(n),
        shuffle([n + 1, n - 1, n + 5, n - 5, n + 10, n + 6].map(pic3)), `${J(cats[ti], '은', '는')} ${say(n, p)}이므로 ${n}명이에요. ${n}명은 ${say3(n)}로 바꾸어 나타낼 수 있어요.`); },
    21: () => { const FOOD = [{ n: '햄버거', e: '🍔' }, { n: '자장면', e: '🍜' }, { n: '김밥', e: '🍙' }, { n: '피자', e: '🍕' }, { n: '치킨', e: '🍗' }, { n: '만두', e: '🥟' }], fs = sample(FOOD, 4), N = pick([16, 20]); let cnt; do { cnt = fs.map(() => R(2, 8)); } while (sum(cnt) !== N);
      const names = sample(STU, N), who = shuffle(fs.flatMap((f, i) => Array(cnt[i]).fill(f.e))).map((e, i) => `${names[i]} ${e}`), rows = []; for (let i = 0; i < N; i += 4) rows.push(who.slice(i, i + 4));
      const f = c => `${fs.map((x, i) => `${x.e} ${c[i]}`).join(', ')}\n합계 ${sum(c)}`, ws = []; range(0, 3).forEach(i => range(0, 3).forEach(j => { if (i !== j && cnt[j] > 1) ws.push(cnt.map((v, k) => k === i ? v + 1 : k === j ? v - 1 : v)); }));
      return mk(`${ni(names[0])}네 반 학생들이 좋아하는 음식을 조사했어요. (${fs.map(x => `${x.e} ${x.n}`).join(', ')})\n${tb('', rows, 'n')}\n음식별 좋아하는 학생 수를 표로 나타낼 때, 빈칸에 알맞은 수를 차례로 쓴 것은 어느 것일까요? (단위: 명)\n${tb('음식별 좋아하는 학생 수', [['음식', ...fs.map(x => x.e), '합계'], ['학생 수(명)', '', '', '', '', '']])}`, f(cnt), shuffle(ws).map(f), `빠뜨리지 않도록 한 명씩 표시하면서 세어 보면 ${fs.map((x, i) => `${x.n} ${cnt[i]}명`).join(', ')}이고 합계는 ${N}명이에요.`); },
    22: () => { const tp = pick(BOARD), who = ni(pick(STU)), b = board(tp);
      return mk(`${who}네 학교 3학년 학생들이 ${J(tp.t, '을', '를')} 조사한 자료예요. 게시판의 칸마다 동그란 딱지가 붙어 있어요.\n${b.txt}\n자료를 수집하기 위해 사용한 방법은 어느 것일까요?`, '붙임딱지 붙이기', shuffle(['직접 손 들기', '온라인 투표하기', '직접 물어보기', '전화로 물어보기', '쪽지에 써서 내기']), `학생들이 ${tp.t} 칸에 딱지를 하나씩 붙였어요. 붙임딱지 붙이기를 하여 자료를 수집했어요.`); },
    23: () => { const tp = pick(BOARD), who = ni(pick(STU)), b = board(tp), k = tp.k;
      return mk(`${who}네 반 학생들을 대상으로 조사한 자료예요. 학생들이 칸마다 붙임딱지를 하나씩 붙였어요.\n${b.txt}\n무엇을 조사한 것일까요?`, `${who}네 반 학생들이 ${tp.t} 종류별 학생 수`, [`${b.cats[0]}의 수`, `${who}네 반 전체 학생 수`, `종류별 ${k} 수`, `학교에 있는 ${k}의 수`], `조사한 것은 ${who}네 반 학생들이 ${J(tp.t, '이', '가')} 무엇인지, 곧 ${tp.t} 종류별 학생 수예요.`); },
    24: () => { const tp = pick([{ n: '햄버거', k: 'dot-brown', u: '개' }, { n: '아이스크림', k: 'dot-pink', u: '개' }, { n: '공책', k: 'book-blue', u: '권' }, { n: '우산', k: 'dot-purple', u: '개' }]), m0 = R(3, 10), ms = [m0, m0 + 1, m0 + 2].map(m => `${m}월`), v = distinct(() => R(21, 60) * 10, 3), N = sum(v), ti = R(0, 2), x = v[ti], rest = v.filter((_, i) => i !== ti), u = tp.u;
      return mk(`어느 가게에서 3개월 동안 팔린 ${tp.n}의 수를 조사하여 나타낸 그림그래프예요.\n${graph(`월별 팔린 ${tp.n}의 수`, '월', '판매량', tp.k, ms, v.map((n, i) => i === ti ? '?' : tc(n / 10)), `100${u}|10${u}`)}\n3개월 동안 팔린 ${tp.n}의 수가 모두 ${N}${u}일 때, ${ms[ti]}에 팔린 ${tp.n}의 수는 얼마일까요?`, `${x}${u}`,
        shuffle([x + 10, x - 10, x + 20, x - 20, x + 100, x - 100, N - rest[0]]).map(w => `${w}${u}`), `큰 그림 1개는 100${u}, 작은 그림 1개는 10${u}${C.hasBat(u) ? '을' : '를'} 나타내요. ${ms.filter((_, i) => i !== ti).map((m, i) => `${m}에 팔린 ${J(tp.n, '은', '는')} ${rest[i]}${u}`).join(', ')}${C.hasBat(u) ? '이에요' : '예요'}. ${ms[ti]}에 팔린 ${J(tp.n, '은', '는')} ${N} − ${rest[0]} − ${rest[1]} = ${x}(${u})${C.hasBat(u) ? '이에요' : '예요'}.`); },
    25: () => { const who = ni(pick(STU)), BT = ['A형', 'B형', 'O형'], cnt = distinct(() => R(14, 38), 3), ri = R(0, 2); let d, more, n; do { d = R(4, 13); more = Math.random() < 0.3; n = cnt[ri] + (more ? d : -d); } while (n < 6 || n > 45 || cnt.includes(n));
      return mk(`${who}네 학교 3학년 학생들의 혈액형을 조사하여 나타낸 그림그래프예요. AB형은 ${BT[ri]}보다 ${d}명 더 ${more ? '많아요' : '적어요'}.\n${graph('혈액형별 학생 수', '혈액형', '학생 수', 'ring', [...BT, 'AB형'], [...cnt.map(t3), '?'], '10명|5명|1명')}\nAB형의 빈칸에 들어갈 그림은 어느 것일까요?`, pic3(n),
        shuffle([n + 1, n - 1, n + 5, n - 5, n + 2, n + 10].filter(v => v > 0).map(pic3)), `${BT[ri]}이 ${cnt[ri]}명이므로 AB형은 ${cnt[ri]} ${more ? '+' : '−'} ${d} = ${n}(명)이에요. ${n}명은 ${say3(n)}로 나타내요.`); },
    26: () => { const tp = pick([{ t: '자전거', k: 'dot-blue', u: '대' }, { t: '자동차', k: 'sq-red', u: '대' }, { t: '유모차', k: 'dot-purple', u: '대' }]), D = [101, 102, 103].map(v => `${v}동`), cnt = distinct(() => R(2, 5) * 10 + R(1, 9), 3), ri = R(0, 2); let d, more, n; do { d = R(3, 9); more = Math.random() < 0.6; n = cnt[ri] + (more ? d : -d); } while (n < 12 || cnt.includes(n));
      return mk(`아파트 동별 ${tp.t} 수를 조사하여 나타낸 그림그래프예요. 104동의 ${J(tp.t, '이', '가')} ${D[ri]}보다 ${d}${tp.u} 더 ${more ? '많다고' : '적다고'} 해요.\n${graph(`아파트 동별 ${tp.t} 수`, '동', `${tp.t} 수`, tp.k, [...D, '104동'], [...cnt.map(v => tc(v)), '?'], lg(tp.u))}\n104동에 알맞은 그림은 어느 것일까요?`, sy(tp.k, tc(n)),
        shuffle([n + 1, n - 1, n + 10, n - 10, cnt[ri] + (more ? -d : d), n + 2].filter(v => v > 0).map(v => sy(tp.k, tc(v)))), `${D[ri]}의 ${J(tp.t, '이', '가')} ${cnt[ri]}${tp.u}이므로 104동의 ${tp.t} 수는 ${cnt[ri]} ${more ? '+' : '−'} ${d} = ${n}(${tp.u})예요. ${n}${tp.u}는 ${sayP(n)}로 나타내요.`); },
    27: () => { const tp = pick([{ t: '젖소', k: 'dot-blue' }, { t: '돼지', k: 'dot-pink' }, { t: '닭', k: 'dot-yellow' }]), CAND = [[5, 1], [5, 2], [10, 1], [10, 2], [10, 5]], F = sample(['튼튼', '초록', '하늘', '별빛', '최고', '푸른', '햇살'], 4), val = (c, [B, S]) => c[0] * B + c[1] * S;
      let tr = CAND[1], cs = [[8, 2], [6, 1], [5, 4], [7, 0]], q1 = [0, 3], q2 = [1, 3];
      for (let i = 0; i < 300; i++) { const t = pick(CAND), c = F.map(() => [R(3, 8), R(0, 4)]), a = sample(range(0, 3), 2), b = sample(range(0, 3), 2);
        if (a.slice().sort().join() === b.slice().sort().join()) continue;
        const d = (x, k) => Math.abs(val(c[x[0]], k) - val(c[x[1]], k)), fit2 = CAND.filter(k => d(a, k) === d(a, t) && d(b, k) === d(b, t));
        if (fit2.length === 1 && d(a, t) > 0 && d(b, t) > 0 && c[a[0]].join() !== c[a[1]].join() && c[b[0]].join() !== c[b[1]].join()) { tr = t; cs = c; q1 = a; q2 = b; break; } }
      const v = cs.map(c => val(c, tr)), d1 = Math.abs(v[q1[0]] - v[q1[1]]), d2 = Math.abs(v[q2[0]] - v[q2[1]]), f = k => `큰 그림 ${k[0]}마리, 작은 그림 ${k[1]}마리`, nm = i => `${F[i]} 목장`;
      return mk(`목장별로 키우는 ${tp.t}의 수를 조사하여 나타낸 그림그래프예요.\n${graph(`목장별 키우는 ${tp.t}의 수`, '목장', `${tp.t}의 수`, tp.k, F.map((_, i) => nm(i)), cs, '')}\n${J(nm(q1[0]), '과', '와')} ${nm(q1[1])}에서 키우는 ${tp.t}의 수의 차가 ${d1}마리이고, ${J(nm(q2[0]), '과', '와')} ${nm(q2[1])}에서 키우는 ${tp.t}의 수의 차가 ${d2}마리예요. 큰 그림 1개와 작은 그림 1개가 나타내는 ${tp.t}의 수는 각각 몇 마리일까요?`, f(tr), shuffle(CAND.filter(k => k !== tr)).map(f),
        `큰 그림 1개가 ${tr[0]}마리, 작은 그림 1개가 ${tr[1]}마리이면 ${nm(q1[0])} ${v[q1[0]]}마리와 ${nm(q1[1])} ${v[q1[1]]}마리의 차가 ${d1}마리, ${nm(q2[0])} ${v[q2[0]]}마리와 ${nm(q2[1])} ${v[q2[1]]}마리의 차가 ${d2}마리가 되어 조건에 맞아요.`); },
    28: cmp(C28, 'top'), 29: cmp(C29, 'frac'), 30: cmp(C30, 'all')
  };
  const A = '표 알아보기', B = '표를 다른 방법으로 나타내기', K = '그림그래프 알아보기', H = '그림그래프 해석하기', N = '그림그래프로 나타내기', W = '표와 그림그래프 완성하기', D = '자료를 조사하여 표로 나타내기', M = '모르는 항목의 수량 구하기', V = '두 그림그래프를 비교하기';
  const META = { 1: [A, 79], 2: [A, 79], 3: [A, 76], 4: [B, 78], 5: [B, 86], 6: [B, 80], 7: [K, 86], 8: [K, 96], 9: [K, 94], 10: [H, 78],
    11: [H, 78], 12: [H, 78], 13: [N, 87], 14: [N, 87], 15: [N, 94], 16: [N, 85], 17: [W, 88], 18: [W, 89], 19: [W, 69], 20: ['그림의 단위를 바꾸어 그림그래프로 나타내기', 86],
    21: [D, 83], 22: [D, 89], 23: [D, 92], 24: [M, 77], 25: [M, 75], 26: [M, 84], 27: ['그림이 나타내는 수량 구하기', 66], 28: [V, 70], 29: [V, 64], 30: [V, 74] };
  return C.unit({ unit: '그림그래프', key: '3-2-5', max: 2000, T, META });
})(typeof GENCORE !== 'undefined' ? GENCORE : require('./core.js'));
if (typeof module !== 'undefined' && module.exports) module.exports = GEN_3_2_6;
