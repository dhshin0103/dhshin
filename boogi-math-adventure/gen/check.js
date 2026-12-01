// 생성기 검증: node gen/check.js  (유형마다 2000번 만들어 규칙을 확인해요)
const UNITS = [require('./g1-1-u1.js'), ...require('./g1-2.js').units];
let bad = 0; const N = 2000;
for (const G of UNITS) {
  console.log(`== ${G.key} ${G.unit} (유형 ${G.ids.length}개, 수 범위 0~${G.max})`);
  for (const id of G.ids) {
    const seen = new Set();
    for (let i = 0; i < N; i++) {
      let p; try { p = G.make(id); } catch (e) { console.log('오류', id, e.message); bad++; break; }
      seen.add(p.q + '|' + p.c[p.a]);
      const fail = m => { console.log('실패', id, m, JSON.stringify(p)); bad++; };
      if (p.c.length !== 4) { fail('보기 4개 아님'); break; }
      if (new Set(p.c).size !== 4) { fail('보기 중복'); break; }
      if (!(p.a >= 0 && p.a < 4)) { fail('정답 번호'); break; }
      if (!['하', '중'].includes(p.diff) || !p.e || !p.q) { fail('필드 누락'); break; }
      const txt = [p.q, p.e, ...p.c].join(' ');
      if (/undefined|NaN|null|\(으\)|와\(과\)|이\(가\)/.test(txt)) { fail('빈 값·조사'); break; }
      if (/\d\.\d|-\d|\d\/\d/.test(txt.replace(/ - /g, ' ').replace(/\d-(?=\d)/g, ' '))) { fail('음수·소수·분수'); break; }
      const nums = (txt.match(/\d+/g) || []).map(Number);
      if (nums.some(v => v > G.max)) { fail(`${G.max}보다 큰 수`); break; }
    }
    console.log(' ', String(id).padStart(2, '0'), G.META[id][0], '· 서로 다른 문제', seen.size);
  }
  // 게임용 묶음도 확인
  for (let i = 0; i < 300; i++) { let st; try { st = G.stages(); } catch (e) { console.log('오류 stages', G.key, e.message.slice(0, 60)); bad++; break; } if (st.length !== 6 || st.some(b => b.length !== 2 || b.some(x => !x.main || !x.twin))) { console.log('실패 stages', G.key); bad++; break; } }
}
console.log(bad ? `문제 있음 ${bad}건` : '모두 통과');
process.exit(bad ? 1 : 0);
