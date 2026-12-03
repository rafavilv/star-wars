// ===== JOGO 1: BATALHA PIXEL (turnos) =====
function spr(f,mini){const c=document.createElement('canvas'),x=c.getContext('2d'),t=f.t||'j',X=f.x||'',fur=t=='f';c.width=16;c.height=24;c.className='sp';c.style.height=`calc(var(--sh,64px)*${f.z||1})`;
const R=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a,b,w,h)};
if(t=='d1'){R(4,7,8,4,'#d8e0ee');R(4,8,8,1,'#2a4aa8');R(9,8,1,1,'#f33');R(4,11,8,8,'#eef2f9');R(6,12,3,3,'#2a4aa8');R(10,12,1,5,'#2a4aa8');R(3,13,1,6,'#aab');R(12,13,1,6,'#aab');R(3,19,3,4,'#99a');R(10,19,3,4,'#99a');R(7,19,2,5,'#778')}
else if(t=='d2'){const g='#e0b030',d='#a97d10';R(5,2,6,6,g);R(6,4,2,1,'#fff');R(9,4,2,1,'#fff');R(7,6,2,1,d);R(4,8,8,8,g);R(6,10,4,2,d);R(3,9,2,7,g);R(11,9,2,7,g);R(5,16,2,7,g);R(9,16,2,7,g);R(4,22,3,2,d);R(9,22,3,2,d)}
else{if(f.c)R(2,8,3,15,f.c);
R(5,16,2,6,f.l);R(9,16,2,6,f.l);R(4,22,3,2,'#1a1a1a');R(9,22,3,2,'#1a1a1a');R(4,8,8,8,f.r);R(4,14,8,1,f.a);
if(f.c){R(4,17,8,5,f.c);R(7,17,2,5,'#0007')}
if(X=='vest'){R(5,8,2,7,'#222');R(9,8,2,7,'#222')}
if(fur)for(let i=0;i<6;i++){R(5+i,9+i,1,1,'#2a1a0a');R(6+i,9+i,1,1,'#aaa')}
R(3,9,2,5,f.r);R(11,9,2,4,f.r);R(3,14,2,1,f.s);R(11,13,2,1,f.s);
if(t=='h'){R(4,1,8,7,f.h);if(X=='tvisor'){R(5,4,6,1,f.s);R(7,4,2,4,f.s)}else{R(5,0,6,1,f.h);R(5,3,6,5,f.s);R(6,5,1,1,'#000');R(9,5,1,1,'#000');R(7,7,2,1,'#000')}}
else{R(fur?4:5,fur?1:2,fur?8:6,fur?8:6,f.s);if(X=='ears'){R(2,3,3,2,f.s);R(11,3,3,2,f.s)}
if(X=='hood'){R(4,1,8,8,f.h);R(5,3,6,5,f.s)}else if(f.h&&!fur){R(5,1,6,2,f.h);R(4,2,1,3,f.h)}
R(6,5,1,1,'#111');R(9,5,1,1,'#111');if(X=='beard')R(5,7,6,2,f.h);if(X=='buns'){R(3,2,2,3,f.h);R(11,2,2,3,f.h)}
if(X=='horns'){R(5,0,1,2,'#111');R(10,0,1,2,'#111');R(6,3,1,3,'#111');R(9,3,1,3,'#111')}
if(X=='lekku'){R(4,1,1,9,f.h);R(11,1,1,9,f.h);R(4,4,1,1,'#4a6fa5');R(4,7,1,1,'#4a6fa5');R(11,4,1,1,'#4a6fa5');R(11,7,1,1,'#4a6fa5')}
if(fur)R(7,7,2,1,'#2a1a0a')}
const w=f.w;if(w==='b'){R(12,12,4,2,'#555');R(15,11,1,1,'#999');R(12,14,1,1,'#333')}
else if(w){x.shadowColor=w;x.shadowBlur=2;R(13,2,1,10,w);if(f.w2)R(13,14,1,8,w);x.shadowBlur=0;R(13,12,1,2,'#bbb');if(X=='guard')R(12,10,3,1,w)}}
return c}
// --- arenas em pixel art (192x108, desenhadas por código; animadas) ---
const B=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},CI=(g,cx,cy,r,c)=>{for(let y=-r;y<=r;y++){const w=Math.sqrt(r*r-y*y);B(g,cx-w,cy+y,w*2,1,c)}},
rd=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)},
bands=(g,y0,y1,c1,c2)=>{const n=(y1-y0)/3|0;for(let i=0;i<n;i++){const k=i/n;B(g,0,y0+i*3,192,4,`rgb(${c1.map((v,j)=>v+(c2[j]-v)*k|0)})`)}};
const AR=[
['Mustafar',(g,t)=>{bands(g,0,70,[30,5,5],[200,60,10]);[[30,38],[96,30],[160,42]].forEach(([c,p])=>{for(let y=p;y<70;y++)B(g,c-(y-p)*1.2,y,(y-p)*2.4,1,'#1a0c0c');B(g,c-4,p,8,2,t%600<300?'#ff7a1a':'#ffb000')});B(g,0,70,192,38,'#1a0a0a');for(let x=0;x<192;x+=4)B(g,x,84+Math.sin((x+t/40)/9)*3,4,9,(x+t/90|0)%3?'#ff6a00':'#ffb000');for(let i=0;i<24;i++)B(g,rd(i)*192+Math.sin(t/300+i)*3,108-((t/(15+i%7*4)+rd(i+9)*108)%108),1,1,'#ffb040')}],
['Tatooine',g=>{bands(g,0,80,[246,162,74],[250,222,150]);CI(g,134,26,11,'#fff4c0');CI(g,158,40,6,'#ffe2a0');[[72,'#d9a45a',7,.05],[80,'#c58a3c',9,.035],[92,'#a56c2a',6,.06]].forEach(([y,c,a,f],i)=>{for(let x=0;x<192;x+=2)B(g,x,y+Math.sin(x*f+i*2)*a,2,108,c)})}],
['Endor',(g,t)=>{bands(g,0,108,[10,36,30],[40,86,56]);for(let i=0;i<14;i++)B(g,i*14+rd(i)*6,30+rd(i+3)*20,6,60,'#14301f');[[18,18],[66,16],[122,18],[170,16]].forEach(([x,w])=>{B(g,x,0,w,108,'#3b2616');for(let y=0;y<108;y+=6)B(g,x+(y%12?2:w-4),y,2,5,'#2a1a0e')});B(g,0,0,192,12,'#1c4a2a');for(let x=0;x<192;x+=6)B(g,x,8+rd(x)*8,6,6,'#235c33');B(g,0,92,192,16,'#1d3a1d');for(let i=0;i<5;i++)B(g,((t/60+i*40)%232)-20,78+i*2,40,3,'rgba(220,255,230,.12)');for(let i=0;i<9;i++)if((t/400+i)%3<1.6)B(g,rd(i+20)*192,50+rd(i+30)*40,1,1,'#fffa9a')}],
['Coruscant',(g,t)=>{bands(g,0,108,[8,6,30],[70,34,90]);for(let i=0;i<13;i++){const x=i*15,h=40+rd(i)*48,w=10+rd(i+7)*5;B(g,x,108-h,w,h,'#0f0f2a');for(let y=108-h+3;y<100;y+=5)for(let k=2;k<w-1;k+=4)if(rd(i*99+y+k)>.55)B(g,x+k,y,2,2,rd(y+k)>.5?'#ffd86b':'#6bd8ff')}B(g,0,98,192,10,'#161638');B(g,0,98,192,1,'#6bd8ff');for(let i=0;i<4;i++){const x=((t/(18+i*7)+i*60)%230)-20,y=24+i*14;B(g,x,y,5,2,'#fff');B(g,x-12,y,12,1,'#ff4b4b')}}],
['Estrela da Morte',(g,t)=>{B(g,0,0,192,108,'#2b2f38');for(let x=0;x<192;x+=16)B(g,x,0,1,108,'#1c1f26');for(let y=0;y<108;y+=18)B(g,0,y,192,1,'#1c1f26');B(g,66,10,60,28,'#05070d');for(let i=0;i<20;i++)B(g,68+rd(i)*56,12+rd(i+4)*24,1,1,'#fff');CI(g,96,24,6,'#3a5a7a');B(g,0,44,192,2,t%1200<600?'#4fc3f7':'#2a7aa8');B(g,0,80,192,28,'#3a3f4a');g.fillStyle='#22262e';for(let i=-6;i<=6;i++){g.beginPath();g.moveTo(96,80);g.lineTo(96+i*40,108);g.lineTo(96+i*40+2,108);g.fill()}if(t%1000<500){B(g,4,4,6,6,'#ff4b4b');B(g,182,4,6,6,'#ff4b4b')}}],
['Geonosis',(g,t)=>{bands(g,0,70,[200,100,58],[236,170,112]);CI(g,40,22,7,'#ffe9c0');[[10,50,40],[60,40,34],[110,56,44],[158,44,40]].forEach(([x,y,w])=>{B(g,x,y,w,70,'#8b3a1f');B(g,x,y,w,4,'#a8502c');B(g,x+w-8,y+4,8,66,'#6e2c16');B(g,x+4,y-6,w-14,6,'#8b3a1f')});B(g,0,70,192,38,'#b05a2c');for(let x=0;x<192;x+=8)B(g,x,76+rd(x)*20,6,2,'#9a4a22');B(g,0,40,14,68,'#7a2f18');B(g,178,40,14,68,'#7a2f18');for(let i=0;i<14;i++)B(g,(t/(30+i*5)+rd(i)*192)%192,60+rd(i+9)*40,2,1,'rgba(255,220,170,.5)')}]];
let arI=rn(AR.length),arK=0;
function arStart(){const k=++arK;(function f(){const c=$('#ar');if(!c||k!=arK)return;AR[arI][1](c.getContext('2d'),performance.now());requestAnimationFrame(f)})()}
const sleep=t=>new Promise(r=>setTimeout(r,t));let G;
function sel(){$('#gp').innerHTML=`<p class=hint>1P: escolha a ARENA e o seu LUTADOR. O 2P (CPU) será sorteado.</p><div class=chips>${AR.map((a,i)=>`<button data-ar="${i}"${i==arI?' class=on':''}>${a[0]}</button>`).join('')}</div><div class=roster>${FT.map((f,i)=>`<button class=fc data-i="${i}"><b></b>${f.n}<small>HP ${f.hp} · ATK ${f.at}</small></button>`).join('')}</div>`;$$('.fc').forEach(b=>b.querySelector('b').append(spr(FT[b.dataset.i])))}
function fight(a){let b;do b=rn(FT.length);while(b==a);const m=i=>({f:FT[i],hp:FT[i].hp,df:0,cd:0});G={p:m(a),e:m(b),busy:0,last:''};
$('#gp').innerHTML=`<div class=arena><div class=hud>${[['p','1P','t1'],['e','2P · CPU','t2']].map(([k,l,c])=>`<div class="pl ${k}"><i class="tag ${c}">${l}</i><span>${G[k].f.n}</span><div class=hb><i id="hp-${k}"></i></div><small id="ht-${k}"></small></div>`).join('')}</div><div class=stage><canvas id=ar width=192 height=108></canvas><div id=s-p></div><div id=s-e></div></div><div id=log>Que a Força esteja com você!</div><div class=acts><button data-a=a>Atacar</button><button data-a=d>Defender</button><button data-a=s id=sa></button><button id=ta>Arena: <span id=an>${AR[arI][0]}</span></button></div></div>`;
$('#s-p').append(spr(G.p.f));$('#s-e').append(spr(G.e.f));bars();arStart()}
function bars(){['p','e'].forEach(k=>{const o=G[k],h=$('#hp-'+k);h.style.width=o.hp/o.f.hp*100+'%';h.classList.toggle('low',o.hp<o.f.hp*.3);$('#ht-'+k).textContent=`${o.hp}/${o.f.hp}`});const s=$('#sa');s.textContent=G.p.cd?`${G.p.f.sp} (${G.p.cd})`:G.p.f.sp;s.disabled=!!G.p.cd}
function bot(){const e=G.e,r=Math.random();if(e.hp<e.f.hp*.3&&r<.5)return'd';if(G.last=='d')return r<.5?'d':'a';return!e.cd&&r<.5?'s':r<.85?'a':'d'}
async function turn(a){if(G.busy)return;G.busy=1;G.last=a;await act(G.p,G.e,a,'p');if(G.e.hp>0){await sleep(800);await act(G.e,G.p,bot(),'e')}
if(G.p.hp>0&&G.e.hp>0)G.busy=0;else{const w=G.p.hp>0;$('#log').innerHTML=`<b>${w?'VITÓRIA!':'DERROTA...'}</b> ${w?G.e.f.n+' foi derrotado.':G.p.f.n+' caiu.'}<br><button id=re>Jogar de novo</button>`}}
async function act(a,d,t,k){const o=k=='p'?'e':'p',A=$('#s-'+k),D=$('#s-'+o),st=$('.stage');let m=a.f.n;
if(t=='d'){a.df=1;m+=' assume postura de defesa';$('#log').textContent=m}
else{let v=Math.round((t=='s'?a.f.sd:a.f.at*1.2)*(.85+Math.random()*.3)),b=d.df;if(b){v=Math.round(v/2);d.df=0}if(t=='s')a.cd=3;
m+=(t=='s'?` usa ${a.f.sp}`:' ataca')+(b?' (bloqueado em parte)':'')+`: ${v} de dano`;$('#log').textContent=m;
A.classList.add('l'+k);await sleep(250);d.hp=Math.max(0,d.hp-v);D.classList.add('hit');st.classList.remove('imp');void st.offsetWidth;st.classList.add('imp');
if(t=='s'){$('.arena').classList.add('shake');setTimeout(()=>$('.arena').classList.remove('shake'),400)}
const s=document.createElement('span');s.className='dm';s.textContent=(t=='s'?'★':'')+v;D.append(s);setTimeout(()=>s.remove(),900);bars();await sleep(450);A.classList.remove('l'+k);D.classList.remove('hit')}
if(t!='s'&&a.cd)a.cd--;bars()}
$('#gp').onclick=e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.ar!=null){arI=+b.dataset.ar;$$('[data-ar]').forEach(x=>x.classList.toggle('on',x==b))}
else if(b.dataset.i){b.classList.add('pick');setTimeout(()=>fight(+b.dataset.i),380)}
else if(b.dataset.a)turn(b.dataset.a);else if(b.id=='ta'){arI=(arI+1)%AR.length;$('#an').textContent=AR[arI][0]}else if(b.id=='re')sel()};
// ===== JOGO 2: adivinhe o filme pela capa =====
// Pôsteres: assets/images/games/posters/episode-1.jpg ... episode-9.jpg (sem título e sem número)
async function quiz(k){const gp=$('#gp');gp.innerHTML='<p class=hint>Carregando imagens...</p>';
const M=F.filter(f=>f.e),C2=M.map(f=>({u:`assets/images/games/posters/episode-${f.e}.jpg`,a:f}));
const ok=(await Promise.all(C2.map(c=>new Promise(r=>{const i=new Image();i.onload=()=>r(c);i.onerror=()=>r(0);i.src=c.u})))).filter(Boolean);
if(!ok.length){gp.innerHTML=`<p class=hint>Nenhuma imagem encontrada ainda.<br><br>Adicione assets/images/games/posters/episode-1.jpg até episode-9.jpg (sem título nem número).</p>`;return}
const R=sh(ok).slice(0,10);let i=0,pt=0;
const step=()=>{if(i>=R.length){gp.innerHTML=`<div class=hint><h2>${pt} / ${R.length}</h2><p>${pt==R.length?'Mestre Jedi!':pt>R.length/2?'Cavaleiro Jedi':'Padawan, continue treinando'}</p><br><button id=again>Jogar de novo</button></div>`;$('#again').onclick=()=>quiz(k);return}
const r=R[i],o=sh([r.a,...sh(M.filter(m=>m!=r.a)).slice(0,3)]);
gp.innerHTML=`<div class=q2><p id=sc>Rodada ${i+1}/${R.length} · Pontos: ${pt}</p><div class=pz><img src="${r.u}" alt="">${k==1&&CZ[r.a.e]?`<i class=cz style="left:${CZ[r.a.e][0]}%;top:${CZ[r.a.e][1]}%;width:${CZ[r.a.e][2]}%;height:${CZ[r.a.e][3]}%">DADOS CLASSIFICADOS</i>`:''}</div><div class=opts>${o.map(m=>`<button data-k="${m.k}">${m.n}: ${m.t}</button>`).join('')}</div><button id=nx hidden></button></div>`;
$$('.opts button').forEach(b=>b.onclick=()=>{const right=b.dataset.k==r.a.k;if(right)pt++;$$('.opts button').forEach(x=>{x.disabled=1;x.style.opacity=1;if(x.dataset.k==r.a.k)x.classList.add('ok')});if(!right)b.classList.add('no');$('#sc').textContent=(right?'Acertou! ':'Errou. ')+`Pontos: ${pt}`;$('#nx').hidden=0;$('#nx').textContent=i+1<R.length?'Próxima rodada':'Ver resultado'});
$('#nx').onclick=()=>{i++;step()}};step()}
$('#gt').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#gt button').forEach(x=>x.classList.toggle('on',x==b));[sel,()=>quiz(1),()=>arcade(0),()=>arcade(1)][b.dataset.g]()};sel();
