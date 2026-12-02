// 생성기 검증: node gen/check.js            (gen 폴더의 모든 단원 파일)
//             node gen/check.js gen/g2-1-u3.js   (파일 하나만)
// 유형마다 2000번 만들어 규칙을 확인해요.
const fs = require('fs'), path = require('path');
const C = require('./core.js'), FIG = require('./fig.js');
const files = process.argv.slice(2).length ? process.argv.slice(2).map(f => path.resolve(f)) : fs.readdirSync(__dirname).filter(f => /^g\d.*\.js$/.test(f)).sort().map(f => path.join(__dirname, f));
files.forEach(f => require(f));
const want = process.argv.slice(2).length ? new Set(files.flatMap(f => { const m = require(f); return m.units ? m.units.map(u => u.key) : [m.key]; })) : null;
const UNITS = Object.values(C.REG).filter(u => !want || want.has(u.key)).sort((a, b) => a.key.localeCompare(b.key));
let bad = 0; const N = 2000;
for (const G of UNITS) {
  console.log(`== ${G.key} ${G.unit} (유형 ${G.ids.length}개, 수 범위 0~${G.max})`);
  for (const id of G.ids) {
    const seen = new Set();
    for (let i = 0; i < N; i++) {
      let p; try { p = G.make(id, true); } catch (e) { console.log('오류', id, e.message); bad++; break; }
      seen.add(p.q + '|' + p.c[p.a]);
      const fail = m => { console.log('실패', id, m, JSON.stringify(p)); bad++; };
      if (p.c.length !== 4) { fail('보기 4개 아님'); break; }
      if (new Set(p.c).size !== 4) { fail('보기 중복'); break; }
      if (!(p.a >= 0 && p.a < 4)) { fail('정답 번호'); break; }
      if (!['하', '중'].includes(p.diff) || !p.e || !p.q) { fail('필드 누락'); break; }
      const txt = [p.q, p.e, ...p.c].join(' ').replace(/\[\[fig:[^\]]*\]\]/g, ' ');   // 그림 표시는 글 검사에서 빼요
      if (/\[\[fig:/.test(p.q + p.c.join('')) && [p.q, ...p.c].some(t => (t.match(/\[\[fig:(\w+):?([^\]]*)\]\]/g) || []).some(m => { const r = /\[\[fig:(\w+):?([^\]]*)\]\]/.exec(m); return !FIG.render(r[1], r[2]); }))) { fail('그림 오류'); break; }
      if (/undefined|NaN|null|\[object|\(으\)|와\(과\)|이\(가\)|은\(는\)|을\(를\)/.test(txt)) { fail('빈 값·조사'); break; }
      if (!G.allowDecimal && /\d\.\d/.test(txt)) { fail('소수'); break; }
      if (/(^|[^\d\]])-\d/.test(txt.replace(/ - /g, ' ').replace(/\d-(?=\d)/g, ' '))) { fail('음수'); break; }
      const nums = (txt.replace(/\[\d+\/\d+\]/g, ' ').match(/\d+/g) || []).map(Number);
      if (nums.some(v => v > G.max)) { fail(`${G.max}보다 큰 수`); break; }
    }
    console.log(' ', String(id).padStart(2, '0'), G.META[id][0], '· 서로 다른 문제', seen.size);
  }
  for (let i = 0; i < 300; i++) { let st; try { st = G.stages(); } catch (e) { console.log('오류 stages', G.key, e.message.slice(0, 60)); bad++; break; } if (st.length !== 6 || st.some(b => b.length !== 2 || b.some(x => !x.main || !x.twin))) { console.log('실패 stages', G.key); bad++; break; } }
}
console.log(bad ? `문제 있음 ${bad}건` : '모두 통과');
process.exit(bad ? 1 : 0);
