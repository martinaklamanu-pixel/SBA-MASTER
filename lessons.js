document.head.insertAdjacentHTML('beforeend',`<style>textarea{width:100%;font:inherit;border:1.5px solid #b7c5de;border-radius:10px;padding:8px}
.note{width:100%;border-collapse:collapse;table-layout:fixed;margin-bottom:12px}.note td{border:1px solid #0b2a5b;padding:4px;vertical-align:top;white-space:pre-wrap;overflow-wrap:break-word}.note .s{background:#dce8fb}
.wk{text-align:center;background:#0b2a5b;color:#fff;font-weight:700;padding:6px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
@media screen{nav button:nth-child(7)::before{content:"📝"}nav button{font-size:11px}}
@media print{.sheet{break-after:page}.sheet:last-child{break-after:auto}.note .s{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>`);
const TERM=['2027-01-08','2027-01-15','2027-01-22','2027-01-29','2027-02-05','2027-02-12','2027-02-19','2027-02-26','2027-03-05','2027-03-12','2027-03-19','2027-03-26'];
const FIELDS={week:'Week',ending:'Week ending',day:'Day',subject:'Subject',cls:'Class',size:'Class size',duration:'Duration',strand:'Strand',sub:'Sub strand',cs:'Content standard',ind:'Indicator',lesson:'Lesson',perf:'Performance indicator',comp:'Core competencies',ref:'Reference',keys:'Keywords',starter:'Phase 1: Starter',main:'Phase 2: New learning',res:'Resources',reflect:'Phase 3: Reflection'};
const LONG=['cs','ind','perf','comp','starter','main','res','reflect'],HEADS=['week','subject','class','strand','substrand','contentstandard','indicator','resources'];
let nid='';
const nice=d=>d?d.split('-').reverse().join('-'):'';
function newNote(a){const [week,subject,c,strand,sub,cs,ind,res]=a,w=parseInt(week)||1,topic=sub||strand||'the topic',aim=String(ind||'').replace(/^\S*\d\S*\s+/,'');
 return{id:uid(),week:w,ending:(D.weeks||TERM)[w-1]||'',day:'',subject,cls:c,size:'',duration:'50 mins',strand,sub,cs,ind,lesson:'1 of 1',res,
 perf:aim?'Learners can '+aim.charAt(0).toLowerCase()+aim.slice(1):'',comp:'Communication and Collaboration (CC), Critical Thinking and Problem Solving (CP)',ref:`NaCCA ${subject||''} Curriculum`,keys:'',
 starter:`Ask learners what they already know about ${topic}.\nShare the performance indicator.`,
 main:`${topic}\n(Explain the idea here.)\n\nKey points\n1. \n2. \n3. \n\nWorked example 1\n\nWorked example 2\n\nCommon mistake and safety\n\nActivity 1 (groups):\nExample:\nDiscuss:\n\nActivity 2 (pairs):\nExample:\nDiscuss:\n\nActivity 3:\nExample:\nDiscuss:\n\nClass Exercise / Assessment\n1. \n2. \n3. \n4. \n5. `,
 reflect:`Summary: \nAnswer these questions:\n1. \n2. \n3. \nAnswers: `}}
const rows=n=>{const v=k=>n[k]??'',c=(l,k,s,sh)=>[l,k===''?'':k==='ending'?nice(n.ending):v(k),s,sh];
 return[[c('Week Ending','ending',2),c('DAY','day',2),c('Subject','subject',2,1)],[c('Duration','duration',4),c('Strand','strand',2)],[c('Class','cls',2),c('Class Size','size',2),c('Sub Strand','sub',2)],
 [c('Content Standard','cs',2),c('Indicator','ind',3),c('Lesson','lesson',1)],[c('Performance Indicator','perf',4),c('Core Competencies','comp',2)],[c('Reference','ref',6,1)],[c('Keywords','keys',6)],
 [c('Phase/Duration','',1,1),c('Learners Activities','',4,1),c('Resources','',1,1)],
 [c('PHASE 1: STARTER','',1),['',v('starter'),4],['','',1]],[c('PHASE 2: NEW LEARNING','',1),['',v('main'),4],['',v('res'),1]],[c('PHASE 3: REFLECTION','',1),['',v('reflect'),4],['','',1]]]};
const sheet=n=>`<div class="sheet"><div class="wk">WEEK ${esc(n.week)}</div><table class="note"><colgroup>${'<col style="width:16.66%">'.repeat(6)}</colgroup>${rows(n).map(r=>`<tr>${r.map(([l,t,s,sh])=>`<td colspan="${s}" class="${sh?'s':''}">${l?`<b>${l}${t!==''?': ':''}</b>`:''}${esc(t).split('\n').map(x=>HD.test(x)?`<b class="s" style="display:block;background:#dce8fb">${x}</b>`:x).join('\n')}</td>`).join('')}</tr>`).join('')}</table></div>`;
const xml=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/[\x00-\x08\x0b-\x1f]/g,'');
const run=(t,b)=>`<w:r>${b?'<w:rPr><w:b/></w:rPr>':''}<w:t xml:space="preserve">${xml(t)}</w:t></w:r>`;
const para=(a,extra='')=>`<w:p><w:pPr>${extra.includes('shd')?extra:''}<w:spacing w:after="0"/>${extra.includes('shd')?'':extra}</w:pPr>${a}</w:p>`;
function body(n){const b=['top','left','bottom','right','insideH','insideV'].map(s=>`<w:${s} w:val="single" w:sz="6" w:color="0B2A5B"/>`).join('');
 return para(run('WEEK '+n.week,1),'<w:jc w:val="center"/>')+`<w:tbl><w:tblPr><w:tblW w:w="10464" w:type="dxa"/><w:tblBorders>${b}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${'<w:gridCol w:w="1744"/>'.repeat(6)}</w:tblGrid>${rows(n).map(r=>`<w:tr>${r.map(([l,t,s,sh])=>{const lines=String(t).split('\n');return`<w:tc><w:tcPr><w:tcW w:w="${1744*s}" w:type="dxa"/><w:gridSpan w:val="${s}"/>${sh?'<w:shd w:val="clear" w:fill="DCE8FB"/>':''}</w:tcPr>${lines.map((x,i)=>para((i===0&&l?run(l+(t!==''?': ':''),1):'')+run(x,HD.test(x)),i&&HD.test(x)?'<w:shd w:val="clear" w:fill="DCE8FB"/>':'')).join('')}</w:tc>`}).join('')}</w:tr>`).join('')}</w:tbl>`}
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function zip(files){const e=new TextEncoder,out=[],dir=[];let at=0;const le=(...a)=>new Uint8Array(a.flatMap(([v,n])=>Array.from({length:n},(_,i)=>(v>>>(8*i))&255)));
 for(const[name,text]of files){const nm=e.encode(name),d=e.encode(text);let c=-1;for(const x of d)c=CRC[(c^x)&255]^(c>>>8);c=(c^-1)>>>0;const m=[[20,2],[0,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[nm.length,2],[0,2]];
  out.push(le([0x04034b50,4],...m),nm,d);dir.push(le([0x02014b50,4],[20,2],...m,[0,2],[0,2],[0,2],[0,4],[at,4]),nm);at+=30+nm.length+d.length}
 const size=dir.reduce((a,x)=>a+x.length,0);return new Blob([...out,...dir,le([0x06054b50,4],[0,4],[files.length,2],[files.length,2],[size,4],[at,4],[0,2])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function docx(list){const O='http://schemas.openxmlformats.org/';
 return zip([['[Content_Types].xml',`<?xml version="1.0"?><Types xmlns="${O}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
 ['_rels/.rels',`<?xml version="1.0"?><Relationships xmlns="${O}package/2006/relationships"><Relationship Id="r1" Type="${O}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
 ['word/document.xml',`<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="${O}wordprocessingml/2006/main"><w:body>${list.map(body).join('<w:p><w:r><w:br w:type="page"/></w:r></w:p>')}<w:p/><w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/></w:sectPr></w:body></w:document>`]])}
const give=(blob,name)=>{const f=new File([blob],name,{type:blob.type});if(navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click()}};
V.Lessons=()=>{D.notes||=[];const N=[...D.notes].sort((a,b)=>String(a.subject).localeCompare(b.subject)||String(a.cls).localeCompare(b.cls)||a.week-b.week);if(!N.some(n=>n.id===nid))nid=N[0]?.id||'';const n=N.find(x=>x.id===nid),set=()=>N.filter(x=>x.subject===n.subject&&x.cls===n.cls);
 $('#m').innerHTML=`<h2>Load a scheme of work</h2><p>CSV columns: Week, Subject, Class, Strand, Sub strand, Content standard, Indicator, Resources.</p><button id="tpl">Get blank CSV</button><input id="sc" type="file" accept=".csv" aria-label="Scheme CSV"><button id="blank">Add one blank note</button>
 <label>Week ending dates, week 1 first (year-month-day)</label><textarea id="wks" rows="3" aria-label="Week ending dates">${(D.weeks||TERM).join(', ')}</textarea>
 ${n?`<h2>Lesson notes</h2><select id="pick" aria-label="Lesson note">${N.map(x=>`<option value="${x.id}" ${x.id===nid?'selected':''}>${esc(x.subject||'No subject')} ${esc(x.cls)}, Week ${x.week} ${esc(x.sub||'')}</option>`).join('')}</select>
 <button id="w1">Word: this note</button><button id="wa1">Word: all for this subject and class</button><button id="p1">Print / PDF: this note</button><button id="pa">Print / PDF: all for this subject and class</button>
 <h2>Edit</h2>${Object.entries(FIELDS).map(([k,l])=>`<label for="n_${k}">${l}</label>${LONG.includes(k)?`<textarea id="n_${k}" data-k="${k}" rows="${k==='main'?18:4}">${esc(n[k])}</textarea>`:`<input id="n_${k}" data-k="${k}" type="${k==='ending'?'date':'text'}" value="${esc(n[k])}">`}`).join('')}<button id="rm">Delete this note</button>`:'<p>No lesson notes yet.</p>'}<div id="print"></div>`;
 const add=list=>{D.notes.push(...list);nid=list[0].id;save();draw()};
 $('#tpl').onclick=()=>give(new Blob(['Week,Subject,Class,Strand,Sub strand,Content standard,Indicator,Resources\n'],{type:'text/csv'}),'scheme.csv');
 $('#blank').onclick=()=>add([newNote([1,'Computing','B8','','','','',''])]);
 $('#sc').onchange=async e=>{const all=csv(await e.target.files[0].text()),head=(all.shift()||[]).map(h=>h.toLowerCase().replace(/[^a-z]/g,''));
  if(head.join()!==HEADS.join())return alert('The first row must match the blank CSV');if(!all.length)return alert('The file has no weeks');add(all.map(newNote));alert(all.length+' lesson notes created')};
 $('#wks').onchange=e=>{D.weeks=e.target.value.split(',').map(x=>x.trim());save()};
 if(!n)return;$('#pick').onchange=e=>{nid=e.target.value;draw()};
 $('#m').querySelectorAll('[data-k]').forEach(i=>i.oninput=()=>{n[i.dataset.k]=i.value;save()});
 const word=l=>give(docx(l),`Lesson notes ${n.subject} ${n.cls}.docx`.replace(/[\/\\:]/g,' '));
 const prn=l=>{$('#print').innerHTML=l.map(sheet).join('');print()};
 $('#w1').onclick=()=>word([n]);$('#wa1').onclick=()=>word(set());$('#p1').onclick=()=>prn([n]);$('#pa').onclick=()=>prn(set());
 $('#rm').onclick=()=>{if(confirm('Delete this lesson note?')){D.notes=D.notes.filter(x=>x.id!==nid);save();draw()}}};
const d3=draw;
draw=()=>{d3();const b=document.createElement('button');b.textContent='Lessons';if(tab==='Lessons')b.className='on';b.onclick=()=>{tab='Lessons';draw()};$('#n').append(b)};
const HD=/^(Key points|Worked example \d|Common mistake and safety|Activity \d.*|Class Exercise \/ Assessment|Summary:|Answer these questions:)/;
const bare=newNote,rep8=V.Lessons;
function detail(n){const aim=String(n.ind||'').replace(/^\S*\d\S*\s+/,'').replace(/\.$/,''),t=(aim.replace(/^(discuss|demonstrate|explain|identify|describe|examine|evaluate|explore|apply|create|use|solve|analy[sz]e|compare|assess|state)( how to| the use of)?\s+/i,'')||n.sub||n.strand||'the topic'),name=n.sub||n.strand||'Today\'s lesson',code=String(n.ind||'').match(/^\S*\d\S*/)?.[0]||'',res=n.res||'charts and pictures';
 return{comp:'Communication and Collaboration (CC), Critical Thinking and Problem Solving (CP), Creativity and Innovation (CI), Digital Literacy (DL)',ref:`NaCCA ${n.subject} Curriculum${code?', '+code:''}`,keys:[...new Set(t.toLowerCase().match(/[a-z]{6,}/g)||[])].slice(0,4).join(', '),res,
 starter:`Review the previous lesson with two quick questions.\nAsk: What do you already know about ${t}?\nAsk: Where have you seen this at home, in school or in the community?\nShare the performance indicator.`,
 main:`${name}\nUsing ${res}, introduce ${t}. Explain each new word in simple language, give a familiar example, then ask learners to give their own.\n\nKey points\n1. The meaning of the key words.\n2. Two or more examples from daily life.\n3. How it works or how it is done.\n4. Why it is important.\n\nWorked example 1\nTake one familiar example of ${t}. Think aloud and show it step by step.\n\nWorked example 2\nGive a new situation. Learners suggest each step while you write it on the board.\n\nCommon mistake and safety\nCheck for wrong meanings of key words. Remind learners to respect one another and handle materials safely.\n\nActivity 1: Think, pair, share\nPairs explain ${t} in their own words.\nExample: one sentence and one local example.\nDiscuss: Which example was clearest, and why?\n\nActivity 2: Group task\nGroups of five list and sort examples of ${t} on a chart.\nExample: sort them by use or importance.\nDiscuss: Why did your group sort them that way?\n\nActivity 3: Apply it\nEach learner describes one way to use this lesson at home or in the community.\nDiscuss: Who benefits from it?\n\nClass Exercise / Assessment\n1. Explain the main idea of the lesson in your own words.\n2. Give two examples of ${t}.\n3. State two reasons why it is important.\n4. Describe one situation where you would use it.\n5. Mention one common mistake and how to avoid it.`,
 reflect:`Summary: Today we learnt about ${t}.\nAnswer these questions:\n1. What is one new word you learnt, and what does it mean?\n2. Give one example from your community.\n3. What do you still find difficult?`}}
newNote=a=>{const n=bare(a);return Object.assign(n,detail(n))};
V.Lessons=()=>{rep8();const rm=$('#rm');if(!rm)return;rm.insertAdjacentHTML('beforebegin','<button id="re">Fill this note again from its scheme details</button>');
 $('#re').onclick=()=>{const n=D.notes.find(x=>x.id===nid);if(confirm('Replace the activities and questions in this note? Your typing there will be lost.')){Object.assign(n,detail(n));save();draw()}}};
