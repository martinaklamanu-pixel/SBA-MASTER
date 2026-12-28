document.head.insertAdjacentHTML('beforeend',`<style>@media screen{
nav button{min-width:0}nav button:nth-child(4)::before{content:"📊"}nav button:nth-child(5)::before{content:"📄"}nav button:nth-child(6)::before{content:"⚙️"}
.chart{width:100%;height:auto;font:11px sans-serif;fill:#14213d}
.pie{width:180px;height:180px;border-radius:50%;margin:8px auto}.key i{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:8px}
body.in-login{background:linear-gradient(160deg,#061a3d,#0b2a5b 55%,#1c56b8);min-height:100vh;padding:0}
body.in-login header,body.in-login nav{display:none}body.in-login main{max-width:420px;padding:28px 18px}
.hero{text-align:center;color:#fff;margin:5vh 0 22px}.hero .crest{width:96px;height:96px;margin:0 auto 12px;border-radius:50%;background:#fff;border:4px solid #c9a227;display:flex;align-items:center;justify-content:center;font-size:44px;overflow:hidden}
.hero img{width:80%;height:80%;object-fit:contain}.hero h1{margin:0;font-size:25px}.hero p{margin:6px 0;color:#d5e2fb}
body.in-login .box.login{margin:0;border-radius:22px;border:0;box-shadow:0 18px 40px #0006;padding:26px 20px}
body.in-login #p{text-align:center;font-size:24px;letter-spacing:8px;min-height:58px}body.in-login #go{min-height:56px;margin-top:14px;background:linear-gradient(90deg,#0b2a5b,#1c56b8)}
.foot{color:#d5e2fb;text-align:center;font-size:14px}
}</style>`);
const colours=['#0f7b4f','#1c56b8','#c9a227','#e07b24','#b00020'];
const short=s=>s.length>9?s.slice(0,8)+'.':s;
function bar(data,label){const w=Math.max(340,data.length*46);return`<svg class="chart" viewBox="0 0 ${w} 190" role="img" aria-label="${label}">${data.map(([n,v],i)=>{const x=i*w/data.length+6,bw=w/data.length-12;return`<rect x="${x}" y="${150-v*1.3}" width="${bw}" height="${v*1.3}" rx="4" fill="#1c56b8"/><text x="${x+bw/2}" y="${144-v*1.3}" text-anchor="middle">${v}</text><text x="${x+bw/2}" y="166" text-anchor="middle" font-size="9">${esc(short(n))}</text>`}).join('')}</svg>`}
V.Trackers=()=>{const T=['1','2','3'].map(t=>results(cls,t)),R=T[D.school.term-1]||[];
 const mean=x=>avg(x.rows.map(r=>r.total)),marks=R.map(mean).filter(v=>v!=null);
 const subs=(R[0]?.rows||[]).map((r,i)=>[r.s,avg(R.map(x=>x.rows[i].total))]).filter(a=>a[1]!=null);
 const count=LV.map(n=>marks.filter(v=>levelOf(v)===n).length);let at=0;
 const slices=count.map((c,i)=>{const a=at;at+=c/(marks.length||1)*100;return`${colours[i]} ${a}% ${at}%`}).join();
 const hist=Array.from({length:10},(_,i)=>marks.filter(v=>Math.min(9,Math.floor(v/10))===i).length),top=Math.max(1,...hist);
 const line=T.map((r,i)=>[i,avg(r.map(mean))]).filter(p=>p[1]!=null),px=i=>40+i*130,py=v=>130-v;
 $('#m').innerHTML=`${sel('Class',D.classes,cls)}${marks.length?`
 <h2>Subject averages (bar graph)</h2>${bar(subs,'Subject averages')}
 <h2>Performance levels (pie chart)</h2><div class="pie" style="background:conic-gradient(${slices})"></div><div class="key">${LV.map((n,i)=>`<div><i style="background:${colours[i]}"></i>${n}: ${count[i]}</div>`).join('')}</div>
 <h2>Spread of marks (histogram)</h2><svg class="chart" viewBox="0 0 340 170" role="img" aria-label="Number of learners in each mark range">${hist.map((c,i)=>`<rect x="${10+i*32}" y="${140-c/top*110}" width="31" height="${c/top*110}" fill="#c9a227"/><text x="${26+i*32}" y="${134-c/top*110}" text-anchor="middle">${c||''}</text><text x="${26+i*32}" y="156" text-anchor="middle" font-size="9">${i*10}-${i<9?i*10+9:100}</text>`).join('')}</svg>
 <h2>Class trend (line chart)</h2><svg class="chart" viewBox="0 0 340 160" role="img" aria-label="Class average by term"><path d="M20 130H320M20 30H320" stroke="#d5deee"/><polyline fill="none" stroke="#1c56b8" stroke-width="3" points="${line.map(([i,v])=>px(i)+','+py(v))}"/>${line.map(([i,v])=>`<circle cx="${px(i)}" cy="${py(v)}" r="5" fill="#0b2a5b"/><text x="${px(i)}" y="${py(v)-10}" text-anchor="middle">${v}</text>`).join('')}${[0,1,2].map(i=>`<text x="${px(i)}" y="150" text-anchor="middle">Term ${i+1}</text>`).join('')}</svg>`
 :'<h2>No charts yet</h2><p>Enter both CAT and Exam scores for this class and term to see the charts.</p>'}`;
 $('#Class').onchange=e=>{cls=e.target.value;draw()}};
const d2=draw,l2=login;
draw=()=>{document.body.classList.remove('in-login');d2();const b=document.createElement('button');b.textContent='Trackers';if(tab==='Trackers')b.className='on';b.onclick=()=>{tab='Trackers';draw()};$('#n').insertBefore(b,$('#n').children[3])};
login=()=>{l2();document.body.classList.add('in-login');const s=D.school;
 $('#m').insertAdjacentHTML('afterbegin',`<div class="hero"><div class="crest">${s.logo?`<img src="${s.logo}" alt="">`:'🎓'}</div><h1>${esc(s.name||'SBA Master')}</h1><p>${esc(s.motto||'School assessment and report cards')}</p></div>`);
 $('#m').insertAdjacentHTML('beforeend','<p class="foot">SBA Master · works offline</p>');
 $('#p').inputMode='numeric';$('#p').onkeydown=e=>{if(e.key==='Enter')$('#go').click()}};
if($('#go'))login();
