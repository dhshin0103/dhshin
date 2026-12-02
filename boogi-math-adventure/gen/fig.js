// 스쿨 go 그림 도구 — 문제 글·보기 안의 「[[fig:이름:인수,인수…]]」 표시를 SVG 그림으로 바꿔요.
// 생성기는 표시만 쓰고(예: `[[fig:shape:r6]]`), 게임이 GENFIG.render 로 그려요. 그림은 코드로 그리므로 수·모양이 매번 바뀌어도 돼요.
const GENFIG = (() => {
  const OL = '#1f2a40', f1 = v => +v.toFixed(1);
  const svg = (w, h, body, cls = '') => `<svg class="fig${cls ? ' ' + cls : ''}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${body}</svg>`;
  const P = pts => pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(' ');
  const poly = (pts, fill = '#fff', sw = 2.4, extra = '') => `<polygon points="${P(pts)}" fill="${fill}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;
  const reg = (n, cx, cy, r, rot) => Array.from({ length: n }, (_, k) => { const a = (rot === undefined ? (n % 2 ? -90 : -90 + 180 / n) : rot) * Math.PI / 180 + k * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const txt = (x, y, s, size = 13, fill = OL, anchor = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Jua, 'Noto Sans KR', sans-serif" font-size="${size}" fill="${fill}">${s}</text>`;
  // ---- 도형 한 개 (100×100 칸). r3~r12: 정다각형, i5a…: 변의 길이가 다른 다각형
  const IRR = { i3a: [[14, 86], [90, 86], [34, 18]], i4a: [[12, 22], [80, 12], [92, 78], [24, 90]], i5a: [[30, 10], [84, 26], [90, 74], [44, 92], [10, 54]], i5b: [[40, 10], [94, 34], [82, 90], [30, 76], [6, 40]],
    i6a: [[26, 12], [70, 8], [94, 44], [78, 88], [30, 92], [8, 52]], i6b: [[20, 20], [62, 10], [92, 36], [86, 80], [40, 92], [8, 62]], i7a: [[20, 26], [58, 10], [94, 30], [92, 66], [64, 90], [28, 82], [6, 54]],
    i8a: [[20, 28], [64, 22], [94, 38], [96, 60], [76, 78], [36, 80], [8, 66], [4, 44]] };
  const SHP = { sq: [[14, 14], [86, 14], [86, 86], [14, 86]], rect: [[6, 24], [94, 24], [94, 76], [6, 76]], rhom: [[50, 6], [86, 50], [50, 94], [14, 50]], para: [[30, 22], [96, 22], [70, 78], [4, 78]],
    trap: [[30, 22], [70, 22], [94, 78], [6, 78]], trap2: [[14, 22], [60, 22], [92, 78], [14, 78]], rtri: [[14, 14], [14, 86], [88, 86]], tri: [[50, 12], [90, 86], [10, 86]], tri2: [[10, 14], [90, 14], [50, 88]],
    kite: [[50, 6], [80, 36], [50, 94], [20, 36]], arrow: [[10, 24], [58, 24], [92, 50], [58, 76], [10, 76]] };
  const CURVE = { circle: '<circle cx="50" cy="50" r="40"', oval: '<ellipse cx="50" cy="50" rx="44" ry="28"', semi: '<path d="M8 66 A42 42 0 0 1 92 66 Z"',
    heart: '<path d="M50 88 C10 60 6 34 22 20 C34 10 46 16 50 28 C54 16 66 10 78 20 C94 34 90 60 50 88 Z"', moon: '<path d="M66 10 A42 42 0 1 0 66 90 A32 32 0 1 1 66 10 Z"',
    sector: '<path d="M14 84 L14 20 A64 64 0 0 1 78 84 Z"', drop: '<path d="M50 8 C74 40 84 54 84 66 A34 34 0 0 1 16 66 C16 54 26 40 50 8 Z"' };
  const ptsOf = kind => { const m = /^r(\d+)$/.exec(kind); return m ? reg(+m[1], 50, +m[1] === 3 ? 56 : 50, +m[1] === 3 ? 46 : 42) : IRR[kind] || SHP[kind] || null; };
  const shape = (kind, fill = '#fff', label = '') => { const pts = ptsOf(kind); const body = pts ? poly(pts, fill) : `${CURVE[kind] || CURVE.circle} fill="${fill}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`;
    return svg(100, 100, body + (label ? txt(50, 56, label, 18) : '')); };
  // ---- 같은 조각으로 채운 모양. rhomstar: 마름모 n개 별, trihex: 정삼각형 6개, tristrip: 정삼각형 n개 띠, sqrow: 정사각형 n개 줄, hexflower: 정육각형 n개 둘레(가운데 1개 + n-1)
  const tile = (kind, n) => { n = +n; const F = '#29a3dd'; let body = '', W = 220, H = 200;
    if (kind === 'rhomstar') { const a = 2 * Math.PI / n, L = 46, cx = 110, cy = 100, u = t => [L * Math.cos(t), L * Math.sin(t)];
      for (let k = 0; k < n; k++) { const t = -Math.PI / 2 + k * a, p = u(t - a / 2), q = u(t + a / 2); body += poly([[cx, cy], [cx + p[0], cy + p[1]], [cx + p[0] + q[0], cy + p[1] + q[1]], [cx + q[0], cy + q[1]]], F, 2.2); } }
    else if (kind === 'trihex') { const c = reg(6, 110, 100, 78, 0); for (let k = 0; k < 6; k++) body += poly([[110, 100], c[k], c[(k + 1) % 6]], F, 2.2); }
    else if (kind === 'tristrip') { const s = Math.min(60, 400 / (n + 1)), h = s * 0.866, x0 = (W - (n + 1) * s / 2) / 2, y0 = 100 - h / 2;
      for (let k = 0; k < n; k++) { const x = x0 + k * s / 2; body += k % 2 ? poly([[x, y0], [x + s, y0], [x + s / 2, y0 + h]], F, 2.2) : poly([[x, y0 + h], [x + s, y0 + h], [x + s / 2, y0]], F, 2.2); } }
    else if (kind === 'sqgrid') { const cols = n <= 4 ? 2 : n <= 9 ? 3 : 4, rows = Math.ceil(n / cols), s = Math.min(46, 170 / Math.max(cols, rows)), x0 = (W - cols * s) / 2, y0 = (H - rows * s) / 2;
      for (let k = 0; k < n; k++) { const x = x0 + (k % cols) * s, y = y0 + Math.floor(k / cols) * s; body += poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], F, 2.2); } }
    else { const r = 30, c0 = [110, 100]; body += poly(reg(6, c0[0], c0[1], r, 0), F, 2.2); for (let k = 0; k < n - 1; k++) { const t = (30 + 60 * k) * Math.PI / 180, d = r * 1.732; body += poly(reg(6, c0[0] + d * Math.cos(t), c0[1] + d * Math.sin(t), r, 0), F, 2.2); } }
    return svg(W, H, body, 'big'); };
  // ---- 물건 그림 (상자·기둥·공)
  const box = (w, h, d, c1, c2, c3, deco = '') => { const x = (120 - w - d) / 2, y = (110 - h - d * 0.6) / 2 + d * 0.6;
    return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c1) + poly([[x, y], [x + d, y - d * 0.6], [x + w + d, y - d * 0.6], [x + w, y]], c2) + poly([[x + w, y], [x + w + d, y - d * 0.6], [x + w + d, y + h - d * 0.6], [x + w, y + h]], c3) + deco.replace(/\$x/g, f1(x)).replace(/\$y/g, f1(y)); };
  const cyl = (w, h, c1, c2, deco = '') => { const x = 60 - w / 2, y = 55 - h / 2, ry = w * 0.22;
    return `<path d="M${x} ${y} V${y + h} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h} V${y} Z" fill="${c1}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="60" cy="${y}" rx="${w / 2}" ry="${ry}" fill="${c2}" stroke="${OL}" stroke-width="2.4"/>${deco}`; };
  const OBJ = { eraser: () => box(62, 30, 22, '#f7a8c4', '#fbd0df', '#e2789f', `<rect x="$x" y="$y" width="22" height="30" fill="#fff" stroke="${OL}" stroke-width="2"/>`), wood: () => box(48, 48, 26, '#d6b17c', '#e8cfa3', '#b98f58'),
    dice: () => box(48, 48, 26, '#fff', '#f1f4f8', '#dfe5ec', `<g fill="${OL}"><circle cx="48" cy="52" r="4"/><circle cx="70" cy="74" r="4"/><circle cx="59" cy="63" r="4"/></g>`), snack: () => box(40, 62, 20, '#f59e2b', '#ffc56e', '#d07d12', txt(52, 66, '과자', 12, '#fff')),
    tissue: () => box(70, 30, 26, '#7fb6ee', '#b9d9fb', '#5a93cf'), book: () => box(56, 14, 34, '#e5484d', '#fff', '#b93338'),
    glue: () => cyl(30, 70, '#b9dc5a', '#f2c94c', txt(60, 62, '풀', 13)), can: () => cyl(40, 62, '#e5484d', '#c9d0d6', txt(60, 62, '음료', 12, '#fff')), roll: () => cyl(46, 44, '#fff', '#f1f4f8', '<ellipse cx="60" cy="33" rx="9" ry="4" fill="#c9a877" stroke="#1f2a40" stroke-width="1.6"/>'),
    drum: () => cyl(60, 34, '#f59e2b', '#fff7e0'), ball: () => `<circle cx="60" cy="58" r="34" fill="#ffb347" stroke="${OL}" stroke-width="2.4"/><path d="M26 58 Q60 40 94 58 M60 24 Q44 58 60 92" fill="none" stroke="${OL}" stroke-width="1.8"/>`,
    marble: () => `<circle cx="60" cy="58" r="26" fill="#8fd0f5" stroke="${OL}" stroke-width="2.4"/><path d="M46 46 q8 -8 18 -4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` };
  const obj = name => svg(120, 110, (OBJ[name] || OBJ.wood)());
  // ---- 점 종이
  const LAT = { 3: [[1, 5], [6, 5], [3, 0]], 4: [[1, 1], [6, 0], [7, 4], [2, 5]], 5: [[3, 0], [6, 2], [5, 5], [1, 5], [0, 2]], 6: [[2, 0], [5, 0], [7, 2], [5, 5], [2, 5], [0, 3]], 7: [[3, 0], [5, 0], [7, 2], [6, 5], [3, 5], [1, 4], [0, 2]],
    8: [[2, 0], [5, 0], [7, 1], [7, 4], [5, 5], [2, 5], [0, 4], [0, 1]], 9: [[3, 0], [5, 0], [7, 2], [7, 4], [5, 5], [3, 5], [1, 4], [0, 3], [1, 1]], 10: [[2, 0], [4, 0], [6, 1], [7, 2], [7, 4], [5, 5], [3, 5], [1, 4], [0, 3], [0, 1]] };
  const dotGrid = (cols, rows, s, x0, y0) => { let d = ''; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) d += `<circle cx="${x0 + i * s}" cy="${y0 + j * s}" r="1.900"/>`; return `<g fill="${OL}">${d}</g>`; };
  const dots = (n, flip) => { const s = 18, x0 = 14, y0 = 14, pts = (LAT[+n] || LAT[5]).map(([x, y]) => [x0 + (+flip ? 7 - x : x) * s, y0 + y * s]);
    return svg(154, 118, `<rect x="2" y="2" width="150" height="114" rx="8" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>${dotGrid(8, 6, s, x0, y0)}${poly(pts, 'none', 2.4)}`, 'wide'); };
  const dotrect = (w, h, ox = 1, oy = 1) => { const s = 18, x0 = 14, y0 = 14, X = x0 + +ox * s, Y = y0 + +oy * s;
    return svg(154, 118, `<rect x="2" y="2" width="150" height="114" rx="8" fill="#fffdf6" stroke="#d9cdb4" stroke-width="2"/>${dotGrid(8, 6, s, x0, y0)}${poly([[X, Y], [X + w * s, Y], [X + w * s, Y + h * s], [X, Y + h * s]], 'none', 2.6)}`, 'wide'); };
  // ---- 정삼각형 칸 종이 위의 육각형 (변의 길이 a, b, a, b, a, b 칸. 각은 모두 120°)
  const trihex = (a, b) => { a = +a; b = +b; const s = 20, h = s * 0.866, W = 190, H = 150; let g = '';
    for (let y = 0; y <= H + h; y += h) g += `M0 ${f1(y)} H${W} `;
    for (let x = -H; x <= W + H; x += s) g += `M${x} 0 L${f1(x + H / 1.732)} ${H} M${x} 0 L${f1(x - H / 1.732)} ${H} `;
    const dir = [[1, 0], [0.5, 0.866], [-0.5, 0.866], [-1, 0], [-0.5, -0.866], [0.5, -0.866]], len = [a, b, a, b, a, b]; let p = [0, 0]; const raw = [p];
    for (let k = 0; k < 5; k++) { p = [p[0] + dir[k][0] * len[k] * s, p[1] + dir[k][1] * len[k] * s]; raw.push(p); }
    const xs = raw.map(q => q[0]), ys = raw.map(q => q[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
    // 격자 꼭짓점에 맞춰 놓아요 (격자점: (i·s + j·s/2, j·h))
    const j0 = Math.round((H / 2 - my) / h), i0 = Math.round((W / 2 - mx - j0 * s / 2) / s), pts = raw.map(q => [q[0] + i0 * s + j0 * s / 2, q[1] + j0 * h]);
    return svg(W, H, `<rect width="${W}" height="${H}" fill="#f4fbff"/><path d="${g}" stroke="#8fc6ea" stroke-width="1" fill="none"/>${poly(pts, 'none', 2.8)}`, 'wide'); };
  // ---- 정다각형과 각·변 표시. a: 한 각에 쓸 글자(예: 140° 또는 ㉡), a2: 다른 각의 글자, s: 한 변의 글자, s2: 다른 변의 글자
  const regang = (n, a = '', a2 = '', s = '', s2 = '') => { n = +n; const cx = 110, cy = 92, r = 62, pts = reg(n, cx, cy, r); let b = poly(pts, '#fff', 2.4);
    const ang = (k, label) => { const p = pts[k], q = pts[(k + 1) % n], o = pts[(k + n - 1) % n], u = v => { const d = Math.hypot(v[0] - p[0], v[1] - p[1]); return [(v[0] - p[0]) / d, (v[1] - p[1]) / d]; }, u1 = u(q), u2 = u(o), R0 = 15;
      const m = [u1[0] + u2[0], u1[1] + u2[1]], ml = Math.hypot(m[0], m[1]) || 1;
      return `<path d="M${f1(p[0] + u2[0] * R0)} ${f1(p[1] + u2[1] * R0)} A${R0} ${R0} 0 0 ${u2[0] * u1[1] - u2[1] * u1[0] > 0 ? 1 : 0} ${f1(p[0] + u1[0] * R0)} ${f1(p[1] + u1[1] * R0)}" fill="none" stroke="#e5484d" stroke-width="2"/>${txt(p[0] + m[0] / ml * 31, p[1] + m[1] / ml * 31 + 5, label, 13, '#c0262b')}`; };
    const side = (k, label) => { const p = pts[k], q = pts[(k + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, d = Math.hypot(mx - cx, my - cy) || 1; return txt(mx + (mx - cx) / d * 17, my + (my - cy) / d * 17 + 5, label, 13, '#1d5fbf'); };
    const lo = pts.reduce((bi, q, i) => q[1] > pts[bi][1] ? i : bi, 0);
    if (a) b += ang(lo, a); if (a2) b += ang((lo + Math.floor(n / 2)) % n, a2);
    if (s) b += side((lo + 1) % n, s); if (s2) b += side((lo + n - 2) % n, s2);
    return svg(220, 184, b, 'big'); };
  // ---- 꼭짓점 이름이 붙은 다각형과 선분. kind: 변의 수 또는 rect, labels: 'ㄱㄴㄷㄹ', segs: '0-2,0-3' (꼭짓점 번호), pt: 점을 찍을 변 번호(k: 꼭짓점 k와 k+1 사이, 이름은 labels 다음 글자… 'p'로 가리켜요)
  const DG = { rect: [[40, 40], [40, 140], [200, 140], [200, 40]], 3: [[110, 24], [26, 150], [200, 150]], 4: [[60, 30], [26, 146], [204, 150], [176, 44]], 5: [[110, 20], [30, 78], [58, 156], [168, 156], [196, 78]],
    6: [[72, 26], [24, 92], [70, 158], [158, 158], [204, 92], [156, 26]], 7: [[110, 18], [46, 44], [22, 106], [66, 158], [154, 158], [198, 106], [174, 44]] };
  const diag = (kind, labels, segs = '', pt = '', plabel = '') => { const pts = DG[kind] || DG[5], cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length; let b = poly(pts, '#fff', 2.4), pp = null;
    if (pt !== '') { const k = +pt, p = pts[k], q = pts[(k + 1) % pts.length]; pp = [p[0] + (q[0] - p[0]) * 0.55, p[1] + (q[1] - p[1]) * 0.55]; }
    String(segs).split(';').filter(Boolean).forEach(sg => { const [i, j] = sg.split('-'), A = i === 'p' ? pp : pts[+i], B = j === 'p' ? pp : pts[+j]; if (A && B) b += `<path d="M${f1(A[0])} ${f1(A[1])} L${f1(B[0])} ${f1(B[1])}" stroke="${OL}" stroke-width="1.8"/>`; });
    const lab = (q, s) => { const d = Math.hypot(q[0] - cx, q[1] - cy) || 1; return txt(q[0] + (q[0] - cx) / d * 14, q[1] + (q[1] - cy) / d * 14 + 5, s, 15); };
    [...String(labels)].forEach((ch, i) => { if (pts[i]) b += lab(pts[i], ch); });
    if (pp) b += `<circle cx="${f1(pp[0])}" cy="${f1(pp[1])}" r="3.200" fill="${OL}"/>${lab(pp, plabel)}`;
    return svg(228, 180, b, 'big'); };
  // ---- 꼭짓점 한 개에 점을 찍은 다각형
  const mark = (n, v = 0) => { n = +n; const pts = n === 4 ? [[20, 16], [80, 16], [80, 86], [20, 86]] : n === 3 ? [[24, 20], [86, 86], [16, 86]] : reg(n, 50, 52, 40, -90 + (+v) * 14), k = (+v) % n;
    return svg(100, 100, poly(pts) + `<circle cx="${f1(pts[k][0])}" cy="${f1(pts[k][1])}" r="4.500" fill="#e5484d" stroke="${OL}" stroke-width="1.5"/>`); };
  // ---- 모양 조각 (패턴 블록). tri 초록 정삼각형, rhom 파란 마름모, trap 빨간 사다리꼴, hex 노란 정육각형, sq 주황 정사각형, thin 보라 얇은 마름모
  const BL = { tri: [[[30, 6], [58, 54], [2, 54]], '#5cb85c', 60], rhom: [[[30, 6], [86, 6], [58, 54], [2, 54]], '#3b8fd9', 88], trap: [[[30, 6], [86, 6], [114, 54], [2, 54]], '#e8627a', 116],
    hex: [[[30, 2], [86, 2], [114, 50], [86, 98], [30, 98], [2, 50]], '#f5c542', 116], sq: [[[4, 4], [60, 4], [60, 60], [4, 60]], '#f08a3c', 64], thin: [[[16, 2], [30, 50], [16, 98], [2, 50]], '#a77ee0', 32] };
  const block = (kind, label = '') => { const [pts, c, w] = BL[kind] || BL.tri, h = kind === 'hex' || kind === 'thin' ? 100 : kind === 'sq' ? 64 : 60, cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
    return svg(w, h, poly(pts, c, 2.2) + (label ? txt(cx, cy + 6, label, 16) : ''), 'blk'); };
  const blocks = (...a) => `<span class="figbox">${a.map(it => { const [l, k] = it.split('='); return block(k, l); }).join('')}</span>`;
  const row = (...a) => `<span class="figbox">${a.map((k, i) => shape(k, '#fff')).join('')}</span>`;
  const F = { shape, tile, obj, dots, dotrect, trihex, regang, diag, mark, block, blocks, row };
  const render = (name, args) => { try { return F[name] ? F[name](...(args === '' ? [] : String(args).split(','))) : ''; } catch (_) { return ''; } };
  const RE = /\[\[fig:(\w+):?([^\]]*)\]\]/g;
  // 글 안의 그림 표시를 모두 SVG 로. (글은 미리 HTML 이스케이프를 해 둔 것이어야 해요)
  const expand = html => String(html).replace(RE, (_, n, a) => render(n, a));
  const strip = s => String(s).replace(RE, ' ');   // 검사·글자 수 세기용: 그림 표시를 뺀 글
  const f = (name, ...args) => `[[fig:${name}:${args.join(',')}]]`;
  // 단원 파일이 자기 그림을 더할 때 써요: GENFIG.add('g21_tangram', (a, b) => GENFIG.h.svg(120, 100, …)). 이름은 단원 접두사(g21_ 등)로 시작해 겹치지 않게 해요
  const add = (name, fn) => { F[name] = fn; };
  return { render, expand, strip, f, add, RE, h: { svg, poly, reg, txt, P, f1, OL, dotGrid, ptsOf }, has: n => !!F[n] };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = GENFIG;
