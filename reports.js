const B0={grade:'80,70,60,55,50,45,40,35',level:'80,68,54,40'},LV=['Highly Proficient','Proficient','Approaching Proficiency','Developing','Emerging'];
const bands=k=>(D.set[k]||B0[k]).split(',').map(Number);
const gradeOf=t=>{const i=bands('grade').findIndex(m=>t>=m);return i<0?9:i+1};
const levelOf=t=>{const i=bands('level').findIndex(m=>t>=m);return LV[i<0?4:i]};
const rank=(all,v)=>v==null?'-':1+all.filter(x=>x!=null&&x>v).length;
function results(c,term){
 const L=D.learners.filter(l=>l.cls===c),k=(l,s)=>[D.school.year,term,l.id,s].join('|');
 const subs=D.subjects.filter(s=>L.some(l=>{const o=D.scores[k(l,s)];return o&&(o.cat!=null||o.exam!=null)}));
 const R=L.map(l=>{const rows=subs.map(s=>{const o=D.scores[k(l,s)]||{},S=D.set,full=o.cat!=null&&o.exam!=null;return{s,cat:o.cat,exam:o.exam,total:full?Math.round(o.cat/S.catMax*S.catW+o.exam/S.examMax*S.examW+1e-9):null}});
  const done=rows.length&&rows.every(r=>r.total!=null),raw=done?rows.reduce((a,r)=>a+r.total,0):null;
  const core=[/english/i,/math/i,/^(integrated )?science$/i,/social/i].map(x=>rows.find(r=>x.test(r.s)));
  const other=rows.filter(r=>!core.includes(r)&&r.total!=null).map(r=>gradeOf(r.total)).sort((a,b)=>a-b);
  const agg=core.every(r=>r&&r.total!=null)&&other.length>1?core.reduce((a,r)=>a+gradeOf(r.total),other[0]+other[1]):null;
  return{l,rows,raw,agg}});
 R.forEach(x=>{x.pos=rank(R.map(y=>y.raw),x.raw);x.rows.forEach((r,i)=>r.pos=rank(R.map(y=>y.rows[i].total),r.total))});
 return R}
const tkey=id=>[D.school.year,D.school.term,id].join('|');
const suggest=x=>{if(x.raw==null)return'';const a=x.raw/x.rows.length;return a>=80?'Excellent work. Keep it up.':a>=68?'Very good performance. Aim even higher.':a>=54?'Good effort. More practice will help.':a>=40?'Fair. Needs to study more regularly.':'Needs close support at school and at home.'};
function card(x,all){const s=D.school,r=(D.rec||{})[tkey(x.l.id)]||{},days=(D.days||{})[D.school.year+'|'+D.school.term]||'',img=(u,c)=>u?`<img class="${c}" src="${u}" alt="">`:'';
 const fee=['arrears','next','levy'].map(f=>+r[f]||0),B=bands('grade'),I=bands('level');
 const terms=['1','2','3'].map(t=>+t>+s.term?null:results(x.l.cls,t).find(y=>y.l.id===x.l.id));
 return`<section class="card"><div class="hd">${img(s.logo,'lg')}<div><h1>${esc(s.name)}</h1>${esc(s.address)} ${esc(s.phone)}<br><b>Terminal Report: ${esc(x.l.cls)}, Term ${esc(s.term)}, ${esc(s.year)}</b></div>${img(x.l.photo,'lg')}</div>
<p><b>Name:</b> ${esc(x.l.name)} &nbsp; <b>On roll:</b> ${all} &nbsp; <b>Position:</b> ${x.pos} &nbsp; <b>Aggregate:</b> ${x.agg??'-'} &nbsp; <b>Raw score:</b> ${x.raw??'Incomplete'}<br><b>Attendance:</b> ${esc(r.present??'-')} of ${esc(days||'-')} &nbsp; <b>Promotion:</b> ${esc(r.promo||'-')} &nbsp; <b>Vacation:</b> ${esc(s.vac||'-')} &nbsp; <b>Reopening:</b> ${esc(s.reopen||'-')}</p>
<table><tr><th>Subject<th>CAT<th>Exam<th>Total<th>Grade<th>Position<th>Interpretation</tr>${x.rows.map(o=>`<tr><td>${esc(o.s)}<td>${o.cat??'-'}<td>${o.exam??'-'}<td>${o.total??'-'}<td>${o.total==null?'-':gradeOf(o.total)}<td>${o.pos}<td>${o.total==null?'Missing':levelOf(o.total)}</tr>`).join('')}</table>
<p><b>Conduct:</b> ${esc(r.conduct)}<br><b>Teacher's remarks:</b> ${esc(r.remark??suggest(x))}</p>
<table><tr><th><th>Term 1<th>Term 2<th>Term 3</tr><tr><td>Aggregate${terms.map(y=>`<td>${y?.agg??'-'}`).join('')}</tr><tr><td>Raw score${terms.map(y=>`<td>${y?.raw??'-'}`).join('')}</tr></table>
<p><b>Grades:</b> ${B.map((m,i)=>`${i+1} = ${m}+`).join(', ')}, 9 = below ${B[7]}<br><b>Levels:</b> ${LV.map((n,i)=>`${n} ${i<4?I[i]+'+':'below '+I[3]}`).join(', ')}</p>
<p><b>Fees (GH₵):</b> Arrears ${fee[0]}, Next term ${fee[1]}, Levies ${fee[2]}, <b>Total ${fee[0]+fee[1]+fee[2]}</b></p>
<div class="hd sg"><div>${img(s.signature,'sn')}<br>Head's signature</div><div>${img(s.stamp,'st')}<br>Stamp</div></div></section>`}
V.Reports=()=>{const R=results(cls,D.school.term),dk=D.school.year+'|'+D.school.term;D.rec||={};D.days||={};
 $('#m').innerHTML=`${sel('Class',D.classes,cls)}<p>${R.filter(x=>x.raw==null).length} learners have missing scores.</p>${D.set.catW+D.set.examW!==100?'<p class="bad">CAT and Exam weights do not add to 100. Fix this in Settings.</p>':''}
${F('days','Days school opened this term',D.days[dk]??'','number')}<label>Learner</label><select id="who" aria-label="Learner">${R.map((x,i)=>`<option value="${i}">${esc(x.l.name)}</option>`).join('')}</select><div id="ed"></div>
<button id="one">Print this report / Save PDF</button><button id="allc">Print whole class / Save PDF</button>
${user.admin?F('gb','Lowest mark for grades 1 to 8',D.set.grade||B0.grade)+F('lb','Lowest mark for the top 4 levels',D.set.level||B0.level):''}<div id="print"></div>`;
 $('#Class').onchange=e=>{cls=e.target.value;draw()};
 $('#days').onchange=e=>{D.days[dk]=e.target.value;save()};
 const edit=()=>{const x=R[$('#who').value];if(!x)return;const r=D.rec[tkey(x.l.id)]||={};
  $('#ed').innerHTML=F('present','Days present',r.present??'','number')+F('conduct','Conduct',r.conduct??'')+F('remark',"Teacher's remarks",r.remark??suggest(x))+F('promo','Promotion status',r.promo??'')+F('arrears','Fees arrears',r.arrears??'','number')+F('next','Next term fees',r.next??'','number')+F('levy','Levies',r.levy??'','number')+'<button id="cp">Use these fees (next term, levies) for whole class</button>';
  $('#ed').querySelectorAll('input').forEach(i=>i.oninput=()=>{r[i.id]=i.value;save()});
  $('#cp').onclick=()=>{R.forEach(y=>Object.assign(D.rec[tkey(y.l.id)]||={},{next:r.next,levy:r.levy}));save();alert('Fees copied')}};
 $('#who').onchange=edit;edit();
 for(const[id,k]of[['gb','grade'],['lb','level']])if($('#'+id))$('#'+id).onchange=e=>{const a=e.target.value.split(',').map(Number);if(a.length===B0[k].split(',').length&&a.every((v,i)=>v>=0&&v<=100&&(!i||v<a[i-1]))){D.set[k]=a.join();save()}else{alert('Enter marks from highest to lowest, with commas');draw()}};
 const out=list=>{if(!list.length)return alert('No learners');$('#print').innerHTML=list.map(x=>card(x,R.length)).join('');Promise.all([...$('#print').querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>print())};
 $('#one').onclick=()=>out(R[$('#who').value]?[R[$('#who').value]]:[]);$('#allc').onclick=()=>out(R)};
