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
