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


/* Simplified teacher-first lesson note workflow */
V.Lessons=()=>{
 D.notes||=[];
 const notes=[...D.notes].sort((a,b)=>String(a.subject).localeCompare(String(b.subject))||String(a.cls).localeCompare(String(b.cls))||Number(a.week)-Number(b.week));
 if(!nid||!notes.some(x=>x.id===nid)) nid=notes[0]?.id||'';
 let n=notes.find(x=>x.id===nid);
 const escv=x=>esc(x??'');
 $('#m').innerHTML=`
 <section class="lesson-simple">
  <div class="lesson-intro"><span class="lesson-kicker">TEACHER WORKSPACE</span><h2>Simple Lesson Note Generator</h2><p>Enter a few details. The system prepares the GES lesson-note structure for you. You can edit everything before printing.</p></div>
  <div class="lesson-panel">
   <h3>1. Create a lesson note</h3>
   <div class="lesson-grid">
    <label>Subject <input id="ls-subject" placeholder="e.g. Computing"></label>
    <label>Class <select id="ls-class"><option>Basic 7</option><option>Basic 8</option><option selected>Basic 9</option></select></label>
    <label>Week <input id="ls-week" type="number" min="1" max="52" value="1"></label>
    <label>Week ending <input id="ls-ending" type="date" value="${(D.weeks||TERM)[0]||''}"></label>
    <label>Day <select id="ls-day"><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option></select></label>
    <label>Duration <select id="ls-duration"><option>40 minutes</option><option selected>50 minutes</option><option>60 minutes</option><option>80 minutes</option></select></label>
   </div>
   <label class="lesson-full">Topic <input id="ls-topic" placeholder="Enter the lesson topic" required></label>
   <label class="lesson-full">What should learners be able to do? <input id="ls-indicator" placeholder="Optional: e.g. identify and explain the parts of a spreadsheet"></label>
   <label class="lesson-full">Teaching and learning resources <input id="ls-resources" placeholder="Optional: board, charts, locally available materials"></label>
   <button id="ls-generate" class="lesson-primary">Generate detailed lesson note</button>
   <p class="lesson-hint">You do not need to complete every field. Topic, subject and class are enough to start.</p>
  </div>
  <div class="lesson-panel">
   <h3>2. Your saved lesson notes</h3>
   ${notes.length?`<label>Choose a note <select id="ls-pick">${notes.map(x=>`<option value="${x.id}" ${x.id===nid?'selected':''}>${esc(x.subject||'Subject')} · ${esc(x.cls||'Class')} · Week ${esc(x.week)} · ${esc(x.sub||x.strand||'Lesson')}</option>`).join('')}</select></label>`:'<p class="lesson-hint">No saved lesson notes yet. Create your first note above.</p>'}
   ${n?`<div class="lesson-actions"><button id="ls-word">Download Word</button><button id="ls-print">Print / Save PDF</button><button id="ls-delete" class="lesson-danger">Delete note</button></div>
   <div class="lesson-edit"><h3>3. Review and edit the generated note</h3>
    <div class="lesson-grid">
     <label>Strand <input data-k="strand" value="${escv(n.strand)}"></label>
     <label>Sub-strand <input data-k="sub" value="${escv(n.sub)}"></label>
     <label>Content standard <input data-k="cs" value="${escv(n.cs)}"></label>
     <label>Performance indicator <input data-k="perf" value="${escv(n.perf)}"></label>
    </div>
    <label>Phase 1 – Starter <textarea data-k="starter" rows="5">${escv(n.starter)}</textarea></label>
    <label>Phase 2 – Main teaching and learning activities <textarea data-k="main" rows="18">${escv(n.main)}</textarea></label>
    <label>Phase 3 – Reflection and assessment <textarea data-k="reflect" rows="7">${escv(n.reflect)}</textarea></label>
    <details><summary>More lesson-note settings</summary>
     ${[['size','Class size'],['comp','Core competencies'],['ref','Reference'],['keys','Keywords'],['res','Resources']].map(([k,l])=>`<label>${l}<textarea data-k="${k}" rows="2">${escv(n[k])}</textarea></label>`).join('')}
    </details>
   </div>`:''}
  </div>
  <details class="lesson-panel"><summary>Import an existing scheme of work (optional)</summary>
   <p>Use this only if you already have a scheme saved as CSV. It is no longer required to create a lesson note.</p>
   <button id="ls-template">Download blank CSV template</button>
   <input id="ls-csv" type="file" accept=".csv" aria-label="Import scheme of work">
  </details>
 </section>
 <div id="print"></div>`;
 const add=list=>{D.notes.push(...list);nid=list[0].id;save();draw()};
 const field=id=>document.getElementById(id)?.value?.trim()||'';
 $('#ls-generate').onclick=()=>{
  const subject=field('ls-subject'),topic=field('ls-topic'),cls=field('ls-class');
  if(!subject||!topic){alert('Please enter the subject and topic.');return}
  const week=field('ls-week')||'1',ending=field('ls-ending'),day=field('ls-day'),duration=field('ls-duration'),indicator=field('ls-indicator'),resources=field('ls-resources')||'chalkboard, textbooks, charts and locally available materials';
  const x=newNote([week,subject,cls,topic,topic,'',indicator,resources]);
  x.strand=topic; x.sub=topic; x.ending=ending; x.day=day; x.duration=duration; x.res=resources;
  x.perf=indicator?`Learners will be able to ${indicator.charAt(0).toLowerCase()+indicator.slice(1).replace(/[.]$/,'')}.`:`Learners will be able to explain the meaning of ${topic}, give examples and apply the knowledge in familiar situations.`;
  Object.assign(x,detail(x));
  x.main=`${topic}\n\nLESSON DEVELOPMENT\n\nA. Introduction and explanation\nIntroduce ${topic} using familiar examples. Explain the meaning of the topic and important terms in simple language. Write the key terms on the board and guide learners to explain them in their own words.\n\nB. Detailed teaching points\n1. Meaning: Explain what ${topic} means and clarify the important ideas.\n2. Main features or parts: Describe the important features, parts or steps related to the topic.\n3. Uses and importance: Explain why the topic is useful and connect it to home, school and community situations.\n4. Examples: Work through at least two examples. Demonstrate each step clearly and check understanding after each example.\n\nC. Teacher demonstration\nUse ${resources} to demonstrate the main concept. Think aloud while demonstrating, invite learners to suggest the next step and correct misconceptions immediately.\n\nD. Guided practice\nWork through a new example with the class. Ask short questions at each stage and allow learners to explain their answers.\n\nE. Learner activities\nActivity 1 – Individual: Learners write or explain the meaning of ${topic} and give one example.\nActivity 2 – Pair work: Learners discuss two examples and compare their answers.\nActivity 3 – Group work: Groups complete a practical or written task based on the topic and present their findings.\n\nF. Assessment\n1. Define or explain ${topic}.\n2. State two important features, parts or steps.\n3. Give two examples.\n4. Explain one use or importance of the topic.\n5. Apply what you have learnt to a new situation.\n\nTeacher checks responses, gives feedback and supports learners who need help.\n\nNOTE: Add topic-specific facts, worked solutions and examples in this section before final printing.`;
  x.starter=`1. Welcome learners and organise the class.\n2. Review the previous lesson with two short oral questions.\n3. Display or mention a familiar situation related to ${topic}.\n4. Ask learners what they already know about the topic.\n5. Introduce the lesson topic, share the learning objective and explain what learners are expected to achieve.`;
  x.reflect=`PHASE 3 – REFLECTION AND PLENARY\n1. Invite learners to summarise the main ideas learnt about ${topic}.\n2. Ask learners to mention one new thing they have learnt.\n3. Correct misunderstandings and reinforce the key points.\n\nASSESSMENT QUESTIONS\n1. What is ${topic}?\n2. State two important points about the topic.\n3. Give two examples related to the topic.\n4. Explain one importance or use of the topic.\n5. Describe how you would apply what you have learnt.\n\nHOMEWORK\nWrite a short explanation of ${topic} and provide three relevant examples.\n\nTEACHER REFLECTION\nWere the lesson objectives achieved? ____________________\nLearners who need support: ____________________\nWhat should be improved in the next lesson? ____________________`;
  D.notes.push(x);nid=x.id;save();draw();
 };
 if(n){
  $('#ls-pick').onchange=e=>{nid=e.target.value;draw()};
  $('#m').querySelectorAll('[data-k]').forEach(el=>el.oninput=()=>{n[el.dataset.k]=el.value;save()});
  $('#ls-word').onclick=()=>give(docx([n]),`Lesson note ${n.subject} ${n.cls} Week ${n.week}.docx`.replace(/[\/\\:]/g,' '));
  $('#ls-print').onclick=()=>{$('#print').innerHTML=sheet(n);print()};
  $('#ls-delete').onclick=()=>{if(confirm('Delete this lesson note?')){D.notes=D.notes.filter(x=>x.id!==nid);nid='';save();draw()}};
 }
 $('#ls-template').onclick=()=>give(new Blob(['Week,Subject,Class,Strand,Sub strand,Content standard,Indicator,Resources\n'],{type:'text/csv'}),'scheme.csv');
 $('#ls-csv').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const all=csv(await f.text()),head=(all.shift()||[]).map(h=>h.toLowerCase().replace(/[^a-z]/g,''));if(head.join()!==HEADS.join())return alert('The first row must match the CSV template.');if(!all.length)return alert('The file has no lesson rows.');add(all.map(newNote));alert(all.length+' lesson notes imported.')}catch(err){alert('Could not read this CSV file. Please check the template.')}};
};
document.head.insertAdjacentHTML('beforeend',`<style>
.lesson-simple{max-width:900px;margin:auto;color:#17243a}.lesson-intro{padding:18px 4px 12px}.lesson-kicker{font-size:11px;letter-spacing:2px;font-weight:800;color:#8b6412}.lesson-intro h2{font-size:25px;margin:6px 0;color:#0b2a5b}.lesson-intro p,.lesson-hint{color:#5c6b82;font-size:13px;line-height:1.5}.lesson-panel{background:#fff;border:1px solid #d5deee;border-radius:15px;padding:16px;margin:0 0 14px;box-shadow:0 3px 12px #0b2a5b0d}.lesson-panel h3,.lesson-edit h3{font-size:16px;color:#0b2a5b;margin:0 0 13px}.lesson-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.lesson-simple label{display:block;font-size:12px;font-weight:700;color:#34435a;margin:9px 0}.lesson-simple input,.lesson-simple select,.lesson-simple textarea{display:block;width:100%;margin-top:5px;padding:11px;border:1px solid #bdc9da;border-radius:9px;background:#fff;color:#17243a;font:inherit;font-size:14px;box-sizing:border-box}.lesson-simple textarea{line-height:1.5;resize:vertical}.lesson-full{margin-top:10px!important}.lesson-primary{width:100%;margin-top:13px;padding:13px;background:#0b2a5b;color:white;font-weight:800;border-radius:10px}.lesson-actions{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.lesson-actions button,.lesson-panel button{padding:10px 13px;border-radius:9px}.lesson-danger{background:#fff;color:#a3001b;border:1px solid #a3001b}.lesson-edit{border-top:1px solid #e2e8f0;margin-top:12px;padding-top:14px}.lesson-edit details{margin-top:12px;padding:10px;background:#f5f7fb;border-radius:9px}.lesson-edit summary,.lesson-panel summary{font-weight:800;color:#0b2a5b;cursor:pointer}.lesson-panel>summary{font-weight:800;color:#0b2a5b;cursor:pointer}.lesson-simple button{cursor:pointer}@media(max-width:520px){.lesson-grid{grid-template-columns:1fr}.lesson-intro h2{font-size:22px}}
</style>`);
