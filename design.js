const plainCard=card;
card=(x,n)=>plainCard(x,n).replace('class="card','class="card nice').replace('</section>',`<style>
.nice,.nice *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.card.nice{font:13px sans-serif;border:6px double #0b2a5b;border-radius:10px;padding:16px;min-height:1010px;display:flex;flex-direction:column;background:#fff;color:#08152e}
.nice>.hd:first-child{border:2px solid #0b2a5b;border-bottom:6px solid #c9a227;border-radius:8px;padding:10px;background:#eef3fc}
.nice>.hd:first-child>div{flex:1}.nice h1{font-size:22px;letter-spacing:.5px}
.nice .lg{height:84px;width:84px;object-fit:contain;border:2px solid #0b2a5b;border-radius:8px;background:#fff;padding:2px}
.nice>p{border:1.5px solid #0b2a5b;border-left:7px solid #0b2a5b;border-radius:6px;padding:8px 10px;margin:10px 0 0;line-height:1.7}
.nice table{width:100%;border-collapse:collapse;margin-top:10px;border:2px solid #0b2a5b}
.nice td,.nice th{border:1px solid #0b2a5b;padding:6px;text-align:center}
.nice td:first-child,.nice th:first-child{text-align:left}
.nice th{background:#0b2a5b;color:#fff}.nice tr:nth-child(odd) td{background:#eef3fc}
.nice>.sg{margin-top:auto;padding-top:16px;gap:40px}
.nice>.sg>div{flex:1;min-height:90px;border:1.5px dashed #0b2a5b;border-radius:8px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:6px}
.nice>.sg br{display:none}
.card.nice.alt>.hd:first-child{background:#0b2a5b}
</style></section>`);
document.head.insertAdjacentHTML('beforeend',`<style>@media print{.card.nice{width:100%;aspect-ratio:1/1.32;min-height:0;justify-content:space-between;padding:14px;break-inside:avoid}.card.nice>*{flex-shrink:0}.card.nice>p{margin-top:8px}.card.nice table{margin-top:8px}.card.nice td,.card.nice th{padding:6px}.card.nice>.sg{margin-top:8px;padding-top:0;break-inside:avoid}.card.nice>.sg>div{min-height:85px}}</style>`);
const realPrint=window.print.bind(window);
window.print=()=>{const p=document.getElementById('print');p.style.cssText='display:block;position:absolute;left:-9999px;width:700px';
 p.querySelectorAll('.card').forEach(c=>{c.style.zoom='';c.style.minHeight='0';const h=c.scrollHeight;if(h>930)c.style.zoom=924/h});p.style.cssText='';realPrint()};
const niceCard=card;
card=(x,n)=>{const s=D.school,r=(D.rec||{})[tkey(x.l.id)]||{},days=(D.days||{})[D.school.year+'|'+D.school.term]||'';
 const c=(l,v)=>`<div><b>${l}:</b> ${esc(v===''||v==null?'-':v)}</div>`;
 const info=`<div class="info">${c('NAME',x.l.name)}${c('NO. ON ROLL',n)}${c('VACATION DATE',s.vac)}${c('PROMOTED TO',r.promo)}${c('REOPENING DATE',s.reopen)}<div></div>${c('AGGREGATE',x.agg)}${c('CLASS POSITION',x.pos)}${c('RAW SCORE',x.raw??'Incomplete')}${c('ATTENDANCE',(r.present||'-')+' of '+(days||'-'))}</div>`;
 return niceCard(x,n).replace(/<p>[\s\S]*?<\/p>/,()=>info).replace('</section>','<style>.nice .info{display:grid;grid-template-columns:3fr 2fr;gap:6px 16px;margin-top:8px;padding:9px 10px;border:1.5px solid #0b2a5b;border-left:7px solid #0b2a5b;border-radius:6px;line-height:1.4}</style></section>')};
const HEAD=[[600,'You are simply a genius. Keep it up!'],[500,'Incredible display of academic prowess. Keep it up!'],[450,'What a promising performance. Keep it up!'],[400,'Do not rest on your oars because you can go beyond the sky.'],[350,'Impressive performance, the sky can be your limit.'],[300,'Good work done, keep it up.'],[200,'There is the need for extra motivation to sit up.'],[150,'There is the need for increased parental support.'],[100,'Buck up in weaker subjects.'],[0,'There is a need to sit up.']];
const headAuto=raw=>raw==null?'':HEAD.find(h=>raw>=h[0])[1];
const TR=['Below average, you must work hard. There is a need for parental support.','You must sit up. There is a need for parental support.','Average performance, more room for improvement.','Well done but more room for improvement.','More room for improvement.','Good work done; keep improving.','Excellent, keep it up.','Incredible display of academic prowess. Keep it up!','Excellent performance. Keep working hard.'];
const listCard=card,rep4=V.Reports,set4=V.Settings;
card=(x,n)=>{const r=(D.rec||{})[tkey(x.l.id)]||{};
 return listCard(x,n).replace(/(<b>Teacher's remarks:<\/b>)[^<]*/,(m,b)=>b+' '+esc(r.remark||'')).replace(/(<b>Headteacher's remarks:<\/b>)[^<]*/,(m,b)=>b+' '+esc(r.head||headAuto(x.raw)))};
V.Reports=()=>{rep4();const R=results(cls,D.school.term);
 const fix=()=>{const x=R[$('#who').value],old=$('#remark');if(!x||!old)return;const r=D.rec[tkey(x.l.id)]||={},v=r.remark||'';
  old.outerHTML=`<select id="remark"><option value="">Choose a remark</option>${(v&&!TR.includes(v)?[v,...TR]:TR).map(t=>`<option ${t===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
  $('#remark').onchange=e=>{r.remark=e.target.value;save()};
  const h=$('#head');h.previousElementSibling.textContent="Headteacher's remark (leave empty for the automatic one)";h.placeholder=headAuto(x.raw)};
 $('#who').addEventListener('change',fix);fix()};
V.Settings=()=>{set4();const h=$('#headRemark');if(h){h.previousElementSibling.remove();h.remove()}};
const CONDUCT={'Good conduct':['Respectful, honest and dependable','Shows excellent self-discipline','Generally obedient and cooperative','Honest and reliable','Neat and orderly in appearance and work'],
'Improving':['Can be talkative during lessons','Is learning to wait for their turn','Needs to be more punctual in the mornings','Sometimes distracts others; improving','Cooperative when supervised','Needs to take more care with school property','Is learning to manage disagreements calmly','Follows rules better with encouragement','Should listen more when others are speaking'],
'Needs attention':['Needs to show more respect for classmates','Must follow class rules more consistently','Needs to work on self-control in class']};
const condCard=card,rep5=V.Reports;
card=(x,n)=>condCard(x,n).replace(/(<b>(?:Conduct|Teacher's remarks|Headteacher's remarks):<\/b>) ([^<]*)/g,'$1 <b>$2</b>').replace('</section>','<style>.nice .info div{font-weight:700}.nice .info div:first-child{font-size:1.2em;text-transform:uppercase;color:#0b2a5b}.nice table:first-of-type td:nth-child(1),.nice table:first-of-type td:nth-child(4),.nice table:first-of-type td:nth-child(5),.nice table:last-of-type td{font-weight:700}</style></section>');
V.Reports=()=>{rep5();const R=results(cls,D.school.term);
 const fix=()=>{const x=R[$('#who').value],old=$('#conduct');if(!x||!old)return;const r=D.rec[tkey(x.l.id)]||={},v=r.conduct||'';
  const opt=t=>`<option ${t===v?'selected':''}>${esc(t)}</option>`,known=Object.values(CONDUCT).flat();
  old.outerHTML=`<select id="conduct"><option value="">Choose conduct</option>${v&&!known.includes(v)?opt(v):''}${Object.entries(CONDUCT).map(([g,a])=>`<optgroup label="${g}">${a.map(opt).join('')}</optgroup>`).join('')}</select>`;
  $('#conduct').onchange=e=>{r.conduct=e.target.value;save()}};
 $('#who').addEventListener('change',fix);fix()};
const PICK={attitude:['Highly motivated and eager to learn','Works independently and with focus','Never gives up on a difficult task','Hardworking and attentive','Participates well in class','Takes corrections positively','Capable, but effort varies from day to day','Needs to complete homework more regularly','Easily distracted; needs to focus more','Capable of much more with steady effort'],
interest:['Mathematics and puzzles','Reading storybooks','Science experiments','Football','Athletics and running','Ampe and playground games','Drawing and painting','Drumming and dancing','Debate and public speaking','Gardening']};
const fullCard=card,rep6=V.Reports,set6=V.Settings,AREA=['circuit','district','region'],cap=k=>k[0].toUpperCase()+k.slice(1);
card=(x,n)=>{const r=(D.rec||{})[tkey(x.l.id)]||{},s=D.school,area=AREA.filter(k=>s[k]).map(k=>cap(k)+': '+esc(s[k])).join(' · ');
 return fullCard(x,n).replace('<br><b>Terminal Report',m=>(area?'<br>'+area:'')+m).replace(/<b>Conduct:<\/b> <b>[^<]*<\/b>/,m=>m+Object.keys(PICK).map(k=>`<br><b>${cap(k)}:</b> <b>${esc(r[k]||'')}</b>`).join(''))};
V.Reports=()=>{rep6();const R=results(cls,D.school.term);$('#ed').insertAdjacentHTML('afterend','<div id="ai"></div>');
 const fix=()=>{const x=R[$('#who').value];if(!x)return;const r=D.rec[tkey(x.l.id)]||={};
  $('#ai').innerHTML=Object.entries(PICK).map(([k,a])=>`<label for="${k}">${cap(k)}</label><select id="${k}"><option value="">Choose ${k}</option>${a.map(t=>`<option ${t===r[k]?'selected':''}>${esc(t)}</option>`).join('')}</select>`).join('');
  $('#ai').querySelectorAll('select').forEach(e=>e.onchange=()=>{r[e.id]=e.value;save()})};
 $('#who').addEventListener('change',fix);fix()};
V.Settings=()=>{set6();const at=$('#address');if(!at)return;at.insertAdjacentHTML('afterend',AREA.map(k=>F(k,cap(k),D.school[k]||'')).join(''));
 AREA.forEach(k=>$('#'+k).onchange=e=>{D.school[k]=e.target.value;save()})};
const rep7=V.Reports;
V.Reports=()=>{rep7();const R=results(cls,D.school.term);
 $('#ai').insertAdjacentHTML('afterend','<p id="miss"></p>');
 const check=()=>{const m=R.filter(x=>{const r=D.rec[tkey(x.l.id)]||{};return!r.attitude||!r.interest}).map(x=>x.l.name);$('#miss').textContent=m.length?`Attitude or Interest not yet chosen for ${m.length}: ${m.join(', ')}`:'Attitude and Interest chosen for every learner.'};
 $('#ai').addEventListener('change',check);$('#who').addEventListener('change',check);check();
 $('#sms').onclick=()=>{const x=R[$('#who').value];if(!x)return;const p=phone(x.l.phone);if(!p)return alert('No parent phone saved');if(!confirm(`Send ${x.l.name}'s results to the parent on ${p}?`))return;
  const subs=x.rows.map(o=>`${o.s}: ${o.total??`CAT ${o.cat??'-'}, Exam ${o.exam??'-'}`}`).join('\n');
  location.href=`sms:${p}?&body=`+encodeURIComponent(`${D.school.name}\n${x.l.name}, ${x.l.cls}, Term ${D.school.term}\n${subs}\nRaw score: ${x.raw??'incomplete'}\nAggregate: ${x.agg??'-'}\nPosition: ${x.pos} of ${R.length}\nReopening: ${D.school.reopen||'-'}`)}};
