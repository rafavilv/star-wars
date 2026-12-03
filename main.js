const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rn=n=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*n|0,sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rn(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
// ===== FUNDO: estrelas, naves, explosões =====
let sp=1,mx=0,my=0,W,H,S=[],P=[],SH=[];const cv=$('#bg'),g=cv.getContext('2d');
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;S=Array.from({length:Math.min(260,W/4|0)},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*3+.3}))}
addEventListener('resize',rs);rs();
onmousemove=e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;$('#tie').style.transform=`translate(${mx*30}px,${my*20}px) rotate(${mx*10}deg)`};
function burst(x,y){for(let i=0;i<26;i++){const a=Math.random()*6.283,v=1+Math.random()*4;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:i%3?'255,213,74':'79,195,247'})}}
(function loop(){g.clearRect(0,0,W,H);sp+=(1-sp)*.05;
for(const s of S){s.x-=s.z*.25*sp;if(s.x<0){s.x=W;s.y=Math.random()*H}g.fillStyle=`rgba(255,255,255,${.25+s.z/4})`;g.fillRect(s.x-mx*s.z*24,s.y-my*s.z*24,sp>3?s.z*sp*1.4:s.z*.8,s.z*.8)}
if(Math.random()<.003)SH.push({x:-40,y:Math.random()*H*.7,v:3+Math.random()*4});
SH=SH.filter(o=>(o.x+=o.v)<W+60);for(const o of SH){g.fillStyle='rgba(120,200,255,.25)';g.fillRect(o.x-40,o.y,40,1.5);g.fillStyle='#cfe6ff';g.fillRect(o.x,o.y-2,8,5);g.fillRect(o.x+2,o.y-5,3,11)}
P=P.filter(p=>(p.l-=.02)>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;g.fillStyle=`rgba(${p.c},${p.l})`;g.fillRect(p.x,p.y,2.5,2.5)}
requestAnimationFrame(loop)})();
// ===== NAVEGAÇÃO =====
const V=[['films','Filmes'],['chars','Personagens'],['ost','Trilhas'],['dirs','Diretores'],['games','Jogos']];
$('#nav').innerHTML=V.map(v=>`<button data-v="${v[0]}">${v[1]}</button>`).join('');
$('#gates').innerHTML=V.map((v,i)=>`<button data-v="${v[0]}"><i>SETOR ${i+1}</i>${v[1]}</button>`).join('');
window.ph=i=>{i.outerHTML=`<span class=ph>Adicione:<br>${i.getAttribute('src')}</span>`};
const im=p=>`<img src="${p}" alt="" onerror="ph(this)">`;
function go(v){if(!$('#'+v))v='home';$$('main>section').forEach(s=>s.classList.toggle('on',s.id==v));$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));scrollTo(0,0);location.hash=v;sp=16;if(v=='ost')loadOst()}
const box=h=>{$('#mb').innerHTML=h;$('#modal').classList.add('on')};
const shut=()=>$$('#modal,#cine').forEach(x=>x.classList.remove('on','go'));
addEventListener('keydown',e=>e.key=='Escape'&&shut());
document.addEventListener('click',e=>{const t=e.target;let b;if(!t.closest('.box'))burst(e.clientX,e.clientY);
if(b=t.closest('[data-v]'))go(b.dataset.v);else if(b=t.closest('[data-f]'))film(b.dataset.f);else if(b=t.closest('[data-x]'))xinfo(b.dataset.x);else if(b=t.closest('[data-c]'))chr(+b.dataset.c);
else if(b=t.closest('[data-pf]')){shut();go('ost');loadOst().then(()=>{const i=T.findIndex(x=>x.f.k==b.dataset.pf);if(i>=0)play(i)})}else if(b=t.closest('[data-p]'))play(+b.dataset.p);else if(t.closest('.x')||t.id=='modal')shut()});
// ===== FILMES =====
const xcard=x=>`<article class=xc><div class=xp data-x="${x.k}">${im(`assets/images/films/avulsos/${x.k}.jpg`)}</div><div class=xb><div class=xm><span class=xt>${x.tp}</span><span class=xy>${x.y}</span></div><h3>${x.t}</h3><p>${x.s}</p><button data-x="${x.k}">Mais informações</button></div></article>`;
function xinfo(k){const x=X.find(v=>v.k==k);box(`<div class=mi>${im(`assets/images/films/avulsos/${k}.jpg`)}<div><h3>${x.t}</h3><dl><dt>${x.tp} · ${x.y}</dt><dd>${x.s}</dd><dt>Sobre a produção</dt><dd>${x.m}</dd><dt>Curiosidade</dt><dd>${x.f}</dd></dl></div></div>`)}
let ord='c';
function films(){$('#fg').className=ord=='x'?'xg':'grid';$('#fnote').textContent=ord=='x'?'Produções que podem ser vistas separadamente, sem seguir a ordem cronológica nem a de lançamento.':'';if(ord=='x'){$('#fg').innerHTML=X.map(xcard).join('');return}$('#fg').innerHTML=[...F].sort((a,b)=>ord=='c'?a.c-b.c:a.y-b.y).map((f,i)=>`<article class=card data-f="${f.k}">${im(`assets/images/films/${f.k}-poster.jpg`)}<div class=cap><small>${i+1}º · ${f.n} · ${f.y}</small><b>${f.t}</b></div></article>`).join('')}
$('#ft').onclick=e=>{const b=e.target.closest('button');if(b){ord=b.dataset.o;$$('#ft button').forEach(x=>x.classList.toggle('on',x==b));films()}};
function film(k){const f=F.find(x=>x.k==k);box(`<div class=mi>${im(`assets/images/films/${k}-poster.jpg`)}<div><h3>${f.t}</h3><dl><dt>${f.n} · ${f.y}</dt><dd>Direção: ${f.d}</dd><dt>Sinopse</dt><dd>${f.s}</dd><dt>Curiosidade</dt><dd>${f.f}</dd><dt>Trilha sonora (${f.m})</dt><dd>${f.r.join(' · ')}</dd></dl><br><button data-pf="${f.k}">▶ Ouvir trilha</button></div></div>`)}
// ===== PERSONAGENS =====
$('#cg').innerHTML=C.map((c,i)=>`<article class=card data-c="${i}">${im(`assets/images/characters/${sl(c[0])}.jpg`)}<div class=cap><b>${c[0]}</b></div></article>`).join('');
function chr(i){const c=C[i];if(!i)return cine();const L=['Origem','História','Personalidade','Habilidades','Importância'];
box(`<div class=mi>${im(`assets/images/characters/${sl(c[0])}.jpg`)}<div><h3>${c[0]}</h3><dl>${L.map((l,j)=>`<dt>${l}</dt><dd>${c[j+1]}</dd>`).join('')}</dl></div></div>`)}
function cine(){const c=$('#cine');$('#cw').innerHTML=im('assets/images/backgrounds/anakin-to-vader.jpg');c.classList.remove('go');c.classList.add('on');setTimeout(()=>c.classList.contains('on')&&c.classList.add('go'),1800)}
// ===== DIRETORES =====
$('#dg').innerHTML=D.map(d=>`<article class=dcard>${im(`assets/images/directors/${sl(d[0])}.jpg`)}<div><h3>${d[0]}</h3><p>${d[1]}</p>${F.filter(f=>f.d==d[0]).map(f=>`<button data-f="${f.k}">${f.n.replace('Episódio ','Ep. ')}: ${f.t}</button>`).join('')}</div></article>`).join('');
// ===== TRILHAS: prévias oficiais de 30 s via iTunes / Apple Music (sem arquivos locais) =====
const au=new Audio(),T=[];let ti=-1,oP;au.volume=.7;
const jp=u=>new Promise((ok,no)=>{const n='_j'+Math.random().toString(36).slice(2),s=document.createElement('script'),to=setTimeout(()=>{no();s.remove()},12000);window[n]=d=>{clearTimeout(to);ok(d);s.remove();delete window[n]};s.onerror=()=>{clearTimeout(to);no();s.remove()};s.src=u+'&callback='+n;document.head.append(s)});
const AP='https://itunes.apple.com/';
async function album(f){let id=f.a;if(!id){const d=await jp(`${AP}search?entity=album&limit=25&term=${encodeURIComponent(f.q)}`),re=new RegExp(f.w,'i'),a=d.results.filter(x=>re.test(x.collectionName)&&/Williams|Giacchino|Powell/.test(x.artistName)&&!/karaoke|tribute|piano|lullaby|vitamin|quartet/i.test(x.collectionName));a.sort((x,y)=>/original motion picture/i.test(y.collectionName)-/original motion picture/i.test(x.collectionName));if(!a[0])throw 0;id=a[0].collectionId}
const d=await jp(`${AP}lookup?entity=song&limit=200&id=${id}`);return{f,u:d.results[0].collectionViewUrl,l:d.results.filter(x=>x.wrapperType=='track'&&x.previewUrl)}}
function loadOst(){if(oP)return oP;$('#tl').innerHTML='<p class=hint>Conectando ao banco de dados da Aliança...</p>';
return oP=Promise.all(F.slice().sort((a,b)=>a.c-b.c).map(f=>album(f).catch(()=>({f,l:[]})))).then(R=>{T.length=0;
$('#tl').innerHTML=R.map(r=>{const s=T.length;r.l.forEach(x=>T.push({t:x.trackName.replace(/^Episode [IVX]+\s*-\s*/,''),f:r.f,p:x.previewUrl,v:x.trackViewUrl}));
return`<details${r.f.c==1?' open':''}><summary>${r.f.n}: ${r.f.t} <small>(${r.l.length} faixas)</small></summary>${r.l.length?T.slice(s).map((t,i)=>`<button class=tr data-p="${s+i}">♪ ${t.t}</button>`).join('')+(r.u?`<a class=al href="${r.u}" target=_blank rel=noopener>Álbum completo no Apple Music ↗</a>`:''):'<p class=hint>Trilha indisponível no momento.</p>'}</details>`}).join('');
if(!T.length){oP=0;$('#tl').insertAdjacentHTML('afterbegin','<p class=hint>Não foi possível carregar as trilhas. Verifique a conexão e <button id=rt>tente de novo</button></p>')}})}
$('#tl').onclick=e=>{if(e.target.id=='rt')loadOst()};
function play(i){if(!T.length)return;ti=(i+T.length)%T.length;const t=T[ti];au.src=t.p;au.play().catch(()=>{});$('#np').textContent=t.t;
$('#nf').innerHTML=`${t.f.n}: ${t.f.t} · prévia de 30 s · <a href="${t.v}" target=_blank rel=noopener>faixa completa ↗</a>`;$$('.tr').forEach(b=>b.classList.toggle('on',+b.dataset.p==ti))}
au.onerror=()=>{if(ti>=0)$('#nf').textContent='Não foi possível carregar esta prévia. Tente outra faixa.'};
au.onended=()=>play(ti+1);au.onplay=()=>$('#pp').textContent='❚❚ Pausar';au.onpause=()=>$('#pp').textContent='▶ Tocar';
const fm=s=>(s/60|0)+':'+('0'+(s%60|0)).slice(-2);
au.ontimeupdate=()=>{$('#pr').value=au.currentTime/au.duration*100||0;$('#tm').textContent=`${fm(au.currentTime)} / ${fm(au.duration||30)}`};
$('#pr').oninput=e=>au.currentTime=e.target.value/100*au.duration||0;
$('#vol').oninput=e=>{au.volume=e.target.value/100;au.muted=false;$('#mu').textContent='Mudo'};
$('#mu').onclick=()=>{au.muted=!au.muted;$('#mu').textContent=au.muted?'Som ligado':'Mudo'};
$('#pp').onclick=()=>{if(ti<0)loadOst().then(()=>play(0));else au.paused?au.play():au.pause()};
$('#pv').onclick=()=>play(ti<0?0:ti-1);$('#nx2').onclick=()=>play(ti+1);
(function wave(t){const c=$('#wv'),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);
for(let i=0;i<32;i++){const v=au.paused?2:(Math.sin(t/180+i*.7)*.5+.5)*h*.8*(.4+.6*Math.abs(Math.sin(i*1.7)))+2;x.fillStyle='#7ffbd3';x.fillRect(i*w/32+1,h-v,w/32-3,v)}requestAnimationFrame(wave)})(0);
films();go(location.hash.slice(1)||'home');
