const avg=a=>{a=a.filter(v=>v!=null);return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null};
const bars=(t,v)=>`<h3>${t}</h3>${v.map((n,i)=>`<div class="row"><span style="width:60px">Term ${i+1}</span><span style="flex:1"><span style="display:block;height:20px;width:${n||0}%;background:#1246a0"></span></span><b>${n??'-'}</b></div>`).join('')}`;
let who='';
V.Home=()=>{const T=['1','2','3'].map(t=>results(cls,t)),now=T[D.school.term-1]||[],L=D.learners.filter(l=>l.cls===cls);if(!L.some(l=>l.id===who))who=L[0]?.id||'';
 const mean=x=>x?.raw==null?null:Math.round(x.raw/x.rows.length),ranked=now.filter(x=>x.raw!=null).sort((a,b)=>b.raw-a.raw),list=a=>a.map(x=>`<li>${esc(x.l.name)}: average ${mean(x)}</li>`).join('')||'<li>None yet</li>';
 const old=!D.lastBackup||Date.now()-D.lastBackup>7*864e5;
 $('#m').innerHTML=`${old&&D.learners.length?`<p class="bad" style="padding:10px">${D.lastBackup?'Your last backup is over 7 days old.':'You have no backup yet.'} ${user.admin?'Go to Settings and save one.':'Ask the admin to save one.'}</p>`:''}<h2>Term ${esc(D.school.term)}, ${esc(D.school.year)}</h2><p>${D.learners.length} learners. ${(D.queue||[]).length} reports waiting to send.</p>${sel('Class',D.classes,cls)}
 <h3>Top performers</h3><ol>${list(ranked.slice(0,5))}</ol><h3>Need support (average below 54)</h3><ul>${list(ranked.filter(x=>mean(x)<54))}</ul>
 ${bars('Class average',T.map(r=>avg(r.map(mean))))}<p></p>${sel('Subject',D.subjects,sub)}${bars('Subject average',T.map(r=>avg(r.map(x=>x.rows.find(o=>o.s===sub)?.total))))}
 <h3>Learner</h3><select id="lw" aria-label="Learner">${L.map(l=>`<option value="${l.id}" ${l.id===who?'selected':''}>${esc(l.name)}</option>`).join('')}</select>${bars('Learner average',T.map(r=>mean(r.find(x=>x.l.id===who))))}`;
 $('#Class').onchange=e=>{cls=e.target.value;draw()};$('#Subject').onchange=e=>{sub=e.target.value;draw()};$('#lw').onchange=e=>{who=e.target.value;draw()}};
const CSS='.card{font:13px sans-serif;color:#08152e;padding:24px;width:720px;box-sizing:border-box;background:#fff}h1{font-size:20px;margin:0;color:#0b2a5b}.hd{display:flex;justify-content:space-between;align-items:center;text-align:center}.lg{height:70px}.sn,.st{height:45px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #0b2a5b;padding:3px;text-align:left}';
async function makePDF(x,n){const d=document.createElement('div');d.style.cssText='position:absolute;left:-9999px;top:0';d.innerHTML=`<div><style>${CSS}</style>${card(x,n)}</div>`;document.body.append(d);
 await Promise.all([...d.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));
 const h=Math.max(1018,d.firstChild.offsetHeight),xml=new XMLSerializer().serializeToString(d.firstChild);d.remove();
 const im=new Image;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="${h}"><foreignObject width="100%" height="100%">${xml}</foreignObject></svg>`);await im.decode();
 const c=document.createElement('canvas');c.width=1440;c.height=h*2;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
 const jpg=atob(c.toDataURL('image/jpeg',.85).split(',')[1]),k=Math.min(595/c.width,842/c.height),w=c.width*k,ht=c.height*k,op=`q ${w} 0 0 ${ht} ${(595-w)/2} ${842-ht} cm /I Do Q`;
 const objs=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>',`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n${jpg}\nendstream`,`<</Length ${op.length}>>stream\n${op}\nendstream`];
 let p='%PDF-1.4\n';const at=objs.map((o,i)=>{const s=p.length;p+=`${i+1} 0 obj\n${o}\nendobj\n`;return s});const xr=p.length;
 p+=`xref\n0 6\n0000000000 65535 f \n${at.map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
 return new File([Uint8Array.from(p,ch=>ch.charCodeAt(0))],x.l.name.replace(/[^\w ]/g,'')+' report.pdf',{type:'application/pdf'})}
const phone=p=>{p=String(p).replace(/[^\d+]/g,'');return/^[1-9]\d{8}$/.test(p)?'0'+p:p};
const base=V.Reports;
V.Reports=()=>{base();const R=results(cls,D.school.term);D.queue||=[];
 $('#print').insertAdjacentHTML('beforebegin',`<h2>Send to parent</h2><button id="wa">Share PDF (WhatsApp)</button><button id="sms">Send SMS summary</button><button id="q">Add to "to send" list</button><div id="sh"></div><h3>To send</h3>${D.queue.map(id=>{const l=D.learners.find(l=>l.id===id);return l?`<div class="row"><span style="flex:1">${esc(l.name)} (${esc(l.cls)})</span><button style="width:auto" data-x="${id}">Sent, remove</button></div>`:''}).join('')||'<p>Nothing waiting.</p>'}`);
 const cur=()=>R[$('#who').value],ok=x=>{if(!x)return false;const p=phone(x.l.phone);return confirm(`Send ${x.l.name}'s report to the parent${p?' on '+p:' (no number saved)'}?`)};
 $('#q').onclick=()=>{const x=cur();if(x&&!D.queue.includes(x.l.id)){D.queue.push(x.l.id);save();draw()}};
 $('#sms').onclick=()=>{const x=cur();if(!x)return;if(!phone(x.l.phone))return alert('No parent phone saved');if(ok(x))location.href=`sms:${phone(x.l.phone)}?body=`+encodeURIComponent(`${D.school.name}: ${x.l.name}, ${x.l.cls} Term ${D.school.term}. Position ${x.pos} of ${R.length}. Raw score ${x.raw??'incomplete'}. Aggregate ${x.agg??'-'}. Reopening ${D.school.reopen||'-'}.`)};
 $('#wa').onclick=async()=>{const x=cur();if(!ok(x))return;try{const f=await makePDF(x,R.length);$('#sh').innerHTML=`<button id="now">PDF ready: tap to share</button><p>In WhatsApp, choose the parent: ${esc(phone(x.l.phone))}</p>`;
  $('#now').onclick=async()=>{if(navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}}}catch{alert('Could not make the PDF. Use Print / Save PDF instead.')}};
 $('#m').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{D.queue=D.queue.filter(i=>i!==b.dataset.x);save();draw()})};
