const baseSet=V.Settings;let lid='';
function drop(ids){D.learners=D.learners.filter(l=>!ids.includes(l.id));D.queue=(D.queue||[]).filter(i=>!ids.includes(i));for(const o of[D.scores,D.rec||{}])for(const k in o)if(ids.includes(k.split('|')[2]))delete o[k]}
V.Settings=()=>{baseSet();if(!user.admin)return;const L=D.learners.filter(l=>l.cls===cls);if(!L.some(l=>l.id===lid))lid=L[0]?.id||'';const l=L.find(x=>x.id===lid);
$('#out').insertAdjacentHTML('beforebegin',`<h2>Manage learners</h2>${sel('mc',D.classes,cls)}<button id="new">Add new learners</button>
${l?`<label>Learner</label><select id="ml" aria-label="Learner">${L.map(x=>`<option value="${x.id}" ${x.id===lid?'selected':''}>${esc(x.name)}</option>`).join('')}</select>${F('en','Name',l.name)}${F('es','Gender (M or F)',l.sex)}${F('ep',"Parent's phone",l.phone,'tel')}<label>New photo</label><input id="ef" type="file" accept="image/*"><label>Class</label>${sel('ec',D.classes,l.cls)}<button id="us">Save changes</button><button id="del">Delete this learner</button>
<label>Move the whole class to</label>${sel('to',D.classes,cls)}<button id="mv">Move class</button><button id="dc">Delete all learners in this class</button>`:'<p>No learners in this class.</p>'}
<h2>Remove teachers and pictures</h2>${D.teachers.map((t,i)=>`<button data-t="${i}">Remove teacher ${esc(t.name)}</button>`).join('')}${['logo','stamp','signature'].filter(k=>D.school[k]).map(k=>`<button data-r="${k}">Remove ${k}</button>`).join('')}
<h2>Change admin PIN</h2>${F('op','Old PIN','','password')}${F('np','New PIN (4 or more digits)','','password')}<button id="cpin">Change PIN</button>`);
const done=()=>{save();draw()};
$('#mc').onchange=e=>{cls=e.target.value;draw()};$('#new').onclick=()=>{tab='Classes';draw()};
$('#m').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{if(confirm('Remove this teacher?')){D.teachers.splice(b.dataset.t,1);done()}});
$('#m').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(confirm('Remove this picture?')){delete D.school[b.dataset.r];done()}});
$('#cpin').onclick=()=>{const n=$('#np').value,h=hash(n);if(hash($('#op').value)!==D.admin)return alert('Old PIN is wrong');if(!/^\d{4,}$/.test(n)||D.teachers.some(t=>t.pin===h))return alert('Use a different PIN of 4 or more digits');D.admin=h;save();alert('PIN changed');draw()};
if(!l)return;let photo=l.photo;$('#ml').onchange=e=>{lid=e.target.value;draw()};$('#ef').onchange=e=>pic(e.target.files[0],240,d=>photo=d);
$('#us').onclick=()=>{const n=$('#en').value.trim();if(!n)return alert('Type the name');Object.assign(l,{name:n,sex:$('#es').value.trim().toUpperCase(),phone:$('#ep').value.trim(),photo,cls:$('#ec').value});alert('Saved');done()};
$('#del').onclick=()=>{if(confirm(`Delete ${l.name} and all their scores? This cannot be undone.`)){drop([l.id]);done()}};
$('#mv').onclick=()=>{const t=$('#to').value;if(t!==cls&&confirm(`Move ${L.length} learners to ${t}? Print this class's reports first.`)){L.forEach(x=>x.cls=t);cls=t;done()}};
$('#dc').onclick=()=>{if(confirm(`Delete all ${L.length} learners in ${cls}? Save a backup first. This cannot be undone.`)){drop(L.map(x=>x.id));done()}}};
