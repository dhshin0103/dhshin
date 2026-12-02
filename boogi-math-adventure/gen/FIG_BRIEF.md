# 그림 문제로 바꾸기 — 작업 안내

목표: 학습지 원본이 그림 문제인 유형을, 글 설명 대신 **그림**으로 출제하도록 단원 생성기 파일을 고친다.
참고 구현: `gen/g4-2-u6.js` 맨 아래 「그림으로 내는 유형」 블록과 `gen/fig.js`.

## 방법
1. 문제 글(q)·보기(c) 문자열 안에 `[[fig:이름:인수1,인수2]]` 표시를 넣으면 게임이 SVG로 그린다. `FIG.f('shape', 'r5')` 가 그 표시 문자열을 만든다.
   `const FIG = typeof GENFIG !== 'undefined' ? GENFIG : require('./fig.js'), fg = FIG.f;`
2. 이미 있는 그림(fig.js): `shape`(r3~r12 정다각형, i5a 등 불규칙, sq/rect/rhom/para/trap/trap2/rtri/tri/tri2/kite/arrow, circle/oval/semi/heart/moon/sector/drop), `row`(도형 여러 개 상자), `tile`, `obj`(eraser/wood/dice/snack/tissue/book/glue/can/roll/drum/ball/marble), `dots`, `dotrect`, `trihex`, `regang`, `diag`, `mark`, `block`, `blocks`.
3. 필요한 그림이 없으면 **자기 단원 파일 안에서** 더한다 (fig.js 는 고치지 말 것):
   `FIG.add('g21_이름', (a, b) => FIG.h.svg(W, H, 내용, 'big' | 'wide' | ''))` — 도우미 `FIG.h`: `svg, poly(pts, fill, sw), reg(n, cx, cy, r, rot), txt(x, y, s, size, fill), OL(외곽선 색), dotGrid, ptsOf`.
   - 이름은 단원 접두사(`g11_`, `g21_`, `g31_` …)로 시작. 인수는 쉼표로 나뉜 문자열로 들어오므로 숫자는 `+a` 로 바꾼다. 인수 안에 쉼표·`]` 금지.
   - 크기: 보기에 넣는 작은 그림은 100×100 안팎(클래스 없음), 가로로 긴 것은 'wide'(약 150×118), 문제 글에 크게 넣는 것은 'big'(약 220×190).
   - 색: 외곽선 `FIG.h.OL`, 선 굵기 2.2~2.6, 채움은 흰색이나 밝은 단색. 글자는 `txt`.
4. 그림 유형은 `Object.assign(T, { 번호: () => mk(...) , … })` 로 기존 글 유형을 덮어쓴다(META·번호는 그대로). 수·모양은 계속 무작위.
5. 보기 4개는 서로 다른 문자열이어야 하고 정답은 하나뿐이어야 한다. 그림만으로 답이 헷갈리지 않게(비슷해 보이는 도형을 오답으로 쓰지 말 것). 해설(e)은 글로 쓴다(그림 없이 이해되게).
6. 글로 충분한 유형(원본도 글·표 문제)은 건드리지 않는다.

## 확인
- `node gen/check.js gen/<파일>` 3회 연속 「모두 통과」 (그림 표시가 실제로 그려지는지도 검사함).
- 눈으로 확인: 아래처럼 HTML 을 만들어 Playwright 로 캡처해 본다(스크래치패드에 저장). 겹침·잘림·잘못된 도형이 없는지 본다.
  `node -e "const F=require('./gen/fig.js');const G=require('./gen/<파일>');let h='<meta charset=utf-8><body style=font-family:sans-serif>';for(const id of G.ids){const p=G.make(id);if(!/\[\[fig:/.test(p.q+p.c.join('')))continue;h+='<div style=\"border:1px solid #ccc;margin:6px;padding:6px;white-space:pre-wrap\"><b>'+id+'</b> '+F.expand(p.q)+'<br>'+p.c.map((c,i)=>(i===p.a?'★':'')+(i+1)+') '+F.expand(c)).join(' &nbsp; ')+'</div>'}require('fs').writeFileSync('<스크래치패드>/fig_<단원>.html',h)"`
  Playwright: `require('playwright')`, `chromium.launch()`, `page.goto('file://…')`, `page.screenshot({path, fullPage:true})` 후 Read 로 본다.

## 보고 (200단어 이내)
바꾼 유형 번호와 그림 종류, 새로 더한 그림 이름, 그대로 둔 유형과 이유, 확신 없는 점. 커밋·푸시는 하지 않는다.
