document.head.insertAdjacentHTML('beforeend',`<style>@media screen{
body{background:#eef2f9;color:#14213d;padding-bottom:96px}
header{background:linear-gradient(135deg,#0b2a5b,#1c56b8);padding:18px 16px;font-size:20px;display:flex;align-items:center;gap:12px;border-bottom:4px solid #c9a227;position:sticky;top:0;z-index:2}
header img{height:40px;width:40px;object-fit:contain;background:#fff;border-radius:50%;padding:3px}
main{max-width:640px;padding:14px}
.box{background:#fff;border:1px solid #d5deee;border-radius:14px;padding:14px;margin:0 0 14px;box-shadow:0 2px 8px #0b2a5b14;overflow-x:auto}
.box h2{margin:0 0 10px;font-size:18px;border-bottom:2px solid #eef2f9;padding-bottom:8px}
input,select{border:1.5px solid #b7c5de;border-radius:10px}input:focus,select:focus{outline:3px solid #9bbcf5;border-color:#1246a0}
td input.miss,input.miss{background:#fff3c4}td input.bad,input.bad{border-color:#b00020;background:#ffe5e9}
button{border:0;border-radius:10px;background:#1246a0;box-shadow:0 2px 0 #0b2a5b}
#del,#dc,[data-t],[data-r]{background:#fff;color:#a3001b;border:1.5px solid #a3001b;box-shadow:none}
nav{background:#fff;border-top:1px solid #d5deee;padding:6px 4px;z-index:3}
nav button{color:#4a5a7a;background:none;box-shadow:none;border-radius:12px;font-size:12px}
nav button::before{display:block;font-size:22px}
nav button:nth-child(1)::before{content:"🏠"}nav button:nth-child(2)::before{content:"👥"}nav button:nth-child(3)::before{content:"✏️"}nav button:nth-child(4)::before{content:"📄"}nav button:nth-child(5)::before{content:"⚙️"}
nav .on{background:#e3ecfc;color:#0b2a5b}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
.tiles button{margin:0;min-height:96px;background:#fff;color:#0b2a5b;border:1px solid #d5deee;border-top:5px solid #1246a0;box-shadow:0 2px 8px #0b2a5b14}
.tiles b{display:block;font-size:28px}
.login{margin-top:8vh;text-align:center;border-top:6px solid #c9a227;padding:26px 18px}
}</style>`);
const oldDraw=draw,oldLogin=login;
function box(){const m=$('#m');let b=null;[...m.children].forEach(e=>{if(e.id==='print'){b=null;return}if(!b||e.tagName==='H2'){b=document.createElement('div');b.className='box';e.before(b)}b.append(e)})}
function brand(){const s=D.school;$('#h').innerHTML=`${s.logo?`<img src="${s.logo}" alt="">`:''}<span>${esc(s.name||'SBA Master')}</span>`}
draw=()=>{oldDraw();brand();box();if(tab==='Home'){const n=new Set(D.learners.map(l=>l.cls)).size;
 $('#m').insertAdjacentHTML('afterbegin',`<div class="tiles">${[['Classes',D.learners.length,'Learners'],['Classes',n,'Classes in use'],['Scores','✏️','Enter scores'],['Reports','📄','Report cards']].map(([t,v,l])=>`<button data-go="${t}"><b>${v}</b>${l}</button>`).join('')}</div>`);
 $('#m').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{tab=b.dataset.go;draw()})}};
login=()=>{oldLogin();brand();box();$('#m .box').classList.add('login')};
