// ===== ARCADE: FUGA PELO ESPAÇO e ATAQUE IMPERIAL (pixel art desenhada em canvas, sem arquivos externos) =====
(()=>{
const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn((a,b,ww,hh,k)=>{x.fillStyle=k;x.fillRect(a,b,ww,hh)});return c};
const R2=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hs=k=>{try{return+localStorage.getItem('swhi'+k)||0}catch(e){return 0}},sh2=(k,v)=>{try{localStorage.setItem('swhi'+k,v)}catch(e){}};
let SP,AGt=0,K={},PAUSE=null;
const CB0=['80,40,170','20,120,170','170,40,70','190,120,90'],CB1=['170,30,40','90,40,140','30,90,150','90,140,200'];
function sprites(){if(SP)return SP;
const ast=(n,s)=>mk(n,n,R=>{const r=n/2;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(Math.hypot(x+.5-r,y+.5-r)<r*(.82+rd(x*7+y*13+s)*.22)){const l=(x+y)/(2*n);R(x,y,1,1,l<.4?'#9a8672':l<.7?'#7a6a58':'#51443a')}R(r*.6|0,r*.7|0,2,1,'#3a3028');R(r*1.1|0,r*1.2|0,2,2,'#3a3028')});
return SP={
xw:mk(22,20,R=>{for(let i=0;i<8;i++){R(12-i,9-i,3,1,'#bfc6d2');R(12-i,10+i,3,1,'#bfc6d2')}R(2,9,17,2,'#e6eaf0');R(19,9,3,2,'#e6eaf0');R(11,9,3,2,'#3a7bd5');R(15,9,1,2,'#d33');R(2,0,6,3,'#8a93a3');R(2,17,6,3,'#8a93a3');R(0,1,2,2,'#ff7a3a');R(0,17,2,2,'#ff7a3a');R(8,0,6,1,'#777');R(8,19,6,1,'#777')}),
aw:mk(18,14,R=>{for(let x=0;x<18;x++){const h=Math.max(1,Math.round((18-x)/18*9));R(x,7-(h>>1),1,h,'#c9ced8')}R(3,6,11,2,'#d33');R(9,5,4,4,'#3a7bd5');R(0,2,4,3,'#7a8396');R(0,9,4,3,'#7a8396');R(0,3,2,1,'#ff7a3a');R(0,10,2,1,'#ff7a3a')}),
yw:mk(22,16,R=>{R(4,6,15,4,'#d8c27a');R(17,6,4,4,'#5a4a3a');R(19,7,3,2,'#3a7bd5');R(0,1,11,4,'#8a8f9a');R(0,11,11,4,'#8a8f9a');R(8,5,2,1,'#666');R(8,10,2,1,'#666');R(0,2,2,2,'#ff7a3a');R(0,12,2,2,'#ff7a3a');R(5,6,1,4,'#a33')}),
bw:mk(22,30,R=>{R(9,0,5,30,'#7f8fa8');R(10,0,3,30,'#97a6bd');R(8,11,12,8,'#c9ced8');R(17,12,4,6,'#3a7bd5');R(9,13,6,1,'#d33');R(2,10,6,10,'#555');R(0,12,2,6,'#ff7a3a');R(11,0,8,2,'#666');R(11,28,8,2,'#666')}),
tie:mk(15,13,R=>{R(0,1,2,11,'#3a4050');R(2,3,1,7,'#3a4050');R(13,1,2,11,'#3a4050');R(12,3,1,7,'#3a4050');R(0,6,2,1,'#6b7484');R(13,6,2,1,'#6b7484');R(3,6,3,1,'#888');R(9,6,3,1,'#888');R(5,4,5,5,'#59616f');R(6,5,3,3,'#1b2a44');R(7,6,1,1,'#7fd')}),
sd:mk(48,40,R=>{for(let y=0;y<40;y++){const h=Math.round(y*.56)+1;R(24-h,y,h*2,1,y%7?'#6b7484':'#8e97a8')}R(22,27,5,6,'#a2abbb');R(23,24,3,3,'#b8c0cc');R(21,36,3,3,'#4fc3f7');R(27,36,3,3,'#4fc3f7');R(15,37,3,2,'#4fc3f7');R(33,37,3,2,'#4fc3f7')}),
deb:mk(8,6,R=>{R(1,1,6,3,'#8a95a6');R(0,3,3,2,'#667');R(5,0,2,2,'#aab');R(3,4,4,1,'#445')}),
ast:[[ast(10,1),ast(10,2)],[ast(16,3),ast(16,4)],[ast(26,5),ast(26,6)]]}}
function mkbg(w,h,cols){const sw=w/3|0,sh=h/3|0,c=document.createElement('canvas');c.width=sw;c.height=sh;const g=c.getContext('2d');g.fillStyle='#04050e';g.fillRect(0,0,sw,sh);
[[.25,.3,.7],[.8,.65,.6],[.5,.95,.5]].forEach(([x,y,r],i)=>{const q=g.createRadialGradient(x*sw,y*sh,0,x*sw,y*sh,r*sw);q.addColorStop(0,`rgba(${cols[i]},.4)`);q.addColorStop(1,`rgba(${cols[i]},0)`);g.fillStyle=q;g.fillRect(0,0,sw,sh)});
const px=sw*.78|0,py=sh*.22|0,pr=Math.max(6,sw*.13|0),pc=cols[3].split(',');
for(let y=-pr;y<=pr;y++)for(let x=-pr;x<=pr;x++)if(x*x+y*y<=pr*pr){const v=Math.max(.18,.62-(x*.7+y*.7)/pr*.5)*((y/pr*3|0)%2?.9:1);g.fillStyle=`rgb(${pc[0]*v|0},${pc[1]*v|0},${pc[2]*v|0})`;g.fillRect(px+x,py+y,1,1)}return c}
const dsp=(g,s,x,y,sc=2,a=0)=>{g.save();g.translate(x|0,y|0);if(a)g.rotate(a);g.scale(sc,sc);g.drawImage(s,-s.width/2,-s.height/2);g.restore()};
const boom=(P,x,y,n=20,sp=1)=>{for(let i=0;i<n&&P.length<260;i++){const a=R2()*6.283,v=(30+R2()*140)*sp;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.5+R2()*.5,c:['#fff','#ffd54a','#ff7a1a','#e23'][i%4]})}};
const upP=(P,dt)=>{for(const p of P){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.97;p.l-=dt}for(let i=P.length-1;i>=0;i--)if(P[i].l<=0)P.splice(i,1)};
const drP=(g,P)=>{for(const p of P){g.globalAlpha=Math.min(1,p.l*2);g.fillStyle=p.c;g.fillRect(p.x|0,p.y|0,3,3)}g.globalAlpha=1};
const mkst=(W,H)=>Array.from({length:80},(_,i)=>({x:R2()*W,y:R2()*H,z:1+i%3}));
// ---------- JOGO 1: FUGA PELO ESPAÇO ----------
function fuga(W,H,S){const bg=mkbg(W,H,CB0),st=mkst(W,H);
const o={t:0,score:0,lives:3,dead:false,inv:0,shake:0,x:W/2,y:H-110,vx:0,vy:0,ob:[],ls:[],ch:[0,1,2].map(i=>({x:W/2+(i-1)*70,cd:2+i,w:0})),P:[],sp:110,spawn:1,sdx:W/2};
o.hud=()=>[o.score,'♥'.repeat(o.lives)+'<i>'+'♥'.repeat(3-o.lives)+'</i>'];
const hurt=(x,y)=>{boom(o.P,x,y,16);o.shake=.35;o.inv=1.6;if(--o.lives<=0){o.dead=true;boom(o.P,o.x,o.y,60,1.6);o.shake=.8}};
o.update=(dt,I)=>{upP(o.P,dt);o.shake=Math.max(0,o.shake-dt);for(const s of st){s.y+=s.z*40*(o.sp/150)*dt;if(s.y>H){s.y=-10;s.x=R2()*W}}if(o.dead)return;
o.t+=dt;o.score=o.t*10|0;o.inv=Math.max(0,o.inv-dt);const spd=o.sp=Math.min(110+o.t*4.5,430);
let tx=I.kx*250,ty=I.ky*230;if(I.d){tx=cl((I.px-o.x)*9,-380,380);ty=cl((I.py-46-o.y)*9,-340,340)}
o.vx+=(tx-o.vx)*Math.min(1,dt*12);o.vy+=(ty-o.vy)*Math.min(1,dt*12);o.x=cl(o.x+o.vx*dt,16,W-16);o.y=cl(o.y+o.vy*dt,H*.42,H-80);
if((o.spawn-=dt)<=0){o.spawn=Math.max(.2,.85-o.t*.011);const deb=R2()<.3,s=deb?S.deb:S.ast[R2()*3|0][R2()*2|0],x=R2()*W;o.ob.push({s,x,y:-30,vy:spd*(.8+R2()*.5),vx:o.t>20&&R2()<.3?(o.x-x)*.25:(R2()-.5)*40,a:R2()*6,w:(R2()-.5)*3,r:s.width*1.6/2*.85})}
for(const b of o.ob){b.y+=b.vy*dt;b.x+=b.vx*dt;b.a+=b.w*dt;if(o.inv<=0&&Math.hypot(b.x-o.x,b.y-o.y)<b.r+7){b.dead=1;hurt(b.x,b.y)}}o.ob=o.ob.filter(b=>!b.dead&&b.y<H+50);
const n=o.t<25?1:o.t<60?2:3;o.ch.forEach((c,i)=>{if(i>=n)return;c.x+=(cl(o.x+(i-1)*50,20,W-20)-c.x)*Math.min(1,dt*(1.5+i*.4));if((c.cd-=dt)<=0){c.cd=Math.max(.9,2.4-o.t*.02)+R2();c.w=.45}if(c.w>0&&(c.w-=dt)<=0)o.ls.push({x:c.x,y:H-44,vy:-(330+o.t*2)})});
for(const l of o.ls){l.y+=l.vy*dt;if(o.inv<=0&&Math.abs(l.x-o.x)<9&&Math.abs(l.y-o.y)<10){l.dead=1;hurt(o.x,o.y)}}o.ls=o.ls.filter(l=>!l.dead&&l.y>-20);
o.sdx+=(o.x*.3+W*.35-o.sdx)*Math.min(1,dt)};
o.draw=g=>{g.save();if(o.shake)g.translate((R2()-.5)*16*o.shake,(R2()-.5)*16*o.shake);g.drawImage(bg,0,0,W,H);g.fillStyle='#fff';
for(const s of st){g.globalAlpha=.4+s.z*.2;g.fillRect(s.x|0,s.y|0,s.z>2?2:1,s.z>2?2+Math.min(14,(o.sp-110)/22|0):1)}g.globalAlpha=1;
if(o.sp>200){g.fillStyle='rgba(200,230,255,.18)';for(let i=0;i<7;i++)g.fillRect(rd(i*3.1)*W|0,((o.t*(520+i*60)+rd(i)*H)%(H+60))-30|0,1,26)}
dsp(g,S.sd,o.sdx,H-6,2.6);o.ch.forEach((c,i)=>{const n=o.t<25?1:o.t<60?2:3;if(i>=n)return;dsp(g,S.tie,c.x,H-34,2);if(c.w>0){g.fillStyle='rgba(255,60,60,.7)';g.fillRect(c.x-3,H-52,6,6)}});
for(const b of o.ob)dsp(g,b.s,b.x,b.y,1.6,b.a);
for(const l of o.ls){g.fillStyle='#ff3030';g.fillRect(l.x-1,l.y-8,3,14);g.fillStyle='#fff';g.fillRect(l.x,l.y-6,1,10)}
if(!o.dead&&!(o.inv>0&&(o.t*14|0)%2)){g.fillStyle=R2()<.5?'#ffd54a':'#ff7a1a';const f=5+R2()*7|0;g.fillRect(o.x-19,o.y+12,4,f);g.fillRect(o.x+15,o.y+12,4,f);dsp(g,S.xw,o.x,o.y,2,-Math.PI/2+o.vx*.0006)}
drP(g,o.P);if(o.inv>1.4){g.fillStyle='rgba(255,60,60,.25)';g.fillRect(0,0,W,H)}g.restore()};
return o}
// ---------- JOGO 2: ATAQUE IMPERIAL ----------
function ataque(W,H,S){const bg=mkbg(W,H,CB1),st=mkst(W,H),O={x:W/2,y:H-30},sc=1.7;
const T={xw:{s:S.xw,hp:2,v:95,p:100,r:11},aw:{s:S.aw,hp:1,v:175,p:150,r:8},yw:{s:S.yw,hp:3,v:62,p:200,r:10},bw:{s:S.bw,hp:4,v:52,p:300,r:13}};
const o={t:0,score:0,lives:5,esc:0,dead:false,sh:[],b:[],P:[],tx:[],cool:0,spawn:1,shake:0,ax:W/2,ay:H/2,alt:0};
o.hud=()=>[o.score,'♥'.repeat(o.lives)+'<i>'+'♥'.repeat(5-o.lives)+'</i> · FUGAS '+o.esc];
o.update=(dt,I)=>{upP(o.P,dt);o.shake=Math.max(0,o.shake-dt);o.tx.forEach(t=>{t.y-=30*dt;t.l-=dt});o.tx=o.tx.filter(t=>t.l>0);for(const s of st){s.x-=s.z*4*dt;if(s.x<0)s.x=W}if(o.dead)return;
o.t+=dt;o.cool-=dt;o.ax=cl(I.px,6,W-6);o.ay=cl(I.py,6,H-52);
if(I.d&&o.cool<=0){o.cool=.2;o.alt=1-o.alt;const ox=O.x+(o.alt?-8:8),oy=O.y-8,d=Math.hypot(o.ax-ox,o.ay-oy)||1;o.b.push({x:ox,y:oy,vx:(o.ax-ox)/d*560,vy:(o.ay-oy)/d*560});boom(o.P,ox,oy,3,.2)}
const m=Math.min(2.4,1+o.t*.012);
if((o.spawn-=dt)<=0){o.spawn=Math.max(.45,1.5-o.t*.016)*(.7+R2()*.6);const pool=['xw','xw','xw'];if(o.t>8)pool.push('aw','aw');if(o.t>18)pool.push('yw','yw');if(o.t>32)pool.push('bw');
const k=T[pool[R2()*pool.length|0]],r=R2(),sd=r<.4?0:r<.8?1:2;let x,y,tx,ty;
if(sd==2){x=R2()*W;y=-30;tx=R2()<.5?-60:W+60;ty=H*(.3+R2()*.3)}else{x=sd?W+30:-30;y=30+R2()*H*.55;tx=sd?-60:W+60;ty=30+R2()*H*.55}
const d=Math.hypot(tx-x,ty-y),v=k.v*m*(.85+R2()*.3);o.sh.push({k,hp:k.hp,x,y,bx:x,by:y,vx:(tx-x)/d*v,vy:(ty-y)/d*v,ph:R2()*6,amp:R2()<.5?0:12+R2()*22,fr:2+R2()*2,f:0,in:0})}
for(const b of o.b){b.x+=b.vx*dt;b.y+=b.vy*dt}
for(const b of o.b)for(const s of o.sh)if(!b.dead&&!s.dead&&Math.hypot(b.x-s.x,b.y-s.y)<s.k.r*sc*.85+3){b.dead=1;s.hp--;s.f=.12;boom(o.P,b.x,b.y,5,.4);if(s.hp<=0){s.dead=1;o.score+=s.k.p;boom(o.P,s.x,s.y,28,1.2);o.shake=.15;o.tx.push({x:s.x,y:s.y,l:.9,t:'+'+s.k.p})}}
o.b=o.b.filter(b=>!b.dead&&b.x>-30&&b.x<W+30&&b.y>-30&&b.y<H+30);
for(const s of o.sh){if(s.dead)continue;s.bx+=s.vx*dt;s.by+=s.vy*dt;s.ph+=dt*s.fr;const sp=Math.hypot(s.vx,s.vy),w=Math.sin(s.ph)*s.amp;s.x=s.bx-s.vy/sp*w;s.y=s.by+s.vx/sp*w;s.f=Math.max(0,s.f-dt);
if(s.x>0&&s.x<W&&s.y>0&&s.y<H)s.in=1;else if(s.in&&(s.x<-20||s.x>W+20||s.y<-20||s.y>H+20)){s.dead=1;o.esc++;o.shake=.3;o.tx.push({x:cl(s.x,50,W-50),y:cl(s.y,30,H-30),l:1.1,t:'ESCAPOU!'});if(--o.lives<=0)o.dead=true}}
o.sh=o.sh.filter(s=>!s.dead)};
o.draw=g=>{g.save();if(o.shake)g.translate((R2()-.5)*16*o.shake,(R2()-.5)*16*o.shake);g.drawImage(bg,0,0,W,H);g.fillStyle='#fff';
for(const s of st){g.globalAlpha=.4+s.z*.2;g.fillRect(s.x|0,s.y|0,s.z>2?2:1,s.z>2?2:1)}g.globalAlpha=1;
for(const s of o.sh){const a=Math.atan2(s.vy,s.vx);dsp(g,s.k.s,s.x,s.y,sc,a);if(s.f>0){g.globalCompositeOperation='lighter';g.globalAlpha=.7;dsp(g,s.k.s,s.x,s.y,sc,a);g.globalCompositeOperation='source-over';g.globalAlpha=1}}
for(const b of o.b){g.save();g.translate(b.x|0,b.y|0);g.rotate(Math.atan2(b.vy,b.vx));g.fillStyle='#ff2a2a';g.fillRect(-9,-2,18,4);g.fillStyle='#ff9a9a';g.fillRect(-9,-1,18,2);g.fillStyle='#fff';g.fillRect(-6,0,12,1);g.restore()}
dsp(g,S.tie,O.x,O.y,2.2);
if(!o.dead){g.fillStyle='rgba(255,90,90,.35)';for(let t=.1;t<1;t+=.07)g.fillRect(O.x+(o.ax-O.x)*t|0,O.y-8+(o.ay-O.y+8)*t|0,2,2);
const x=o.ax|0,y=o.ay|0;g.fillStyle='#ff4b4b';[[-12,-1,7,2],[5,-1,7,2],[-1,-12,2,7],[-1,5,2,7],[-1,-1,2,2]].forEach(([a,b,w,h])=>g.fillRect(x+a,y+b,w,h));for(let i=0;i<12;i++){const a=i*Math.PI/6;g.fillRect(x+Math.cos(a)*15|0,y+Math.sin(a)*15|0,2,2)}}
drP(g,o.P);g.font='10px "Press Start 2P",monospace';g.textAlign='center';for(const t of o.tx){g.globalAlpha=Math.min(1,t.l*2);g.fillStyle=t.t[0]=='E'?'#ff4b4b':'#ffd54a';g.fillText(t.t,t.x,t.y)}g.globalAlpha=1;g.restore()};
return o}
// ---------- menu, execução, pausa e game over ----------
const GM=[{k:0,t:'FUGA PELO ESPAÇO',w:360,h:520,mw:470,d:'Você é um piloto da Aliança Rebelde e o Império está em seu encalço! Desvie de asteroides e destroços, escape dos disparos dos caças imperiais e sobreviva enquanto a velocidade aumenta.',ins:'CONTROLES: setas ou WASD para pilotar. No celular, toque e arraste. Você tem 3 vidas; cada colisão ou tiro tira uma. P ou ESC pausa.'},
{k:1,t:'ATAQUE IMPERIAL',w:560,h:340,mw:760,d:'Agora você serve ao Império. Pilote o caça imperial, mire e destrua as naves rebeldes (X-Wing, A-Wing, Y-Wing e B-Wing) antes que atravessem a tela e escapem.',ins:'CONTROLES: mova o mouse para mirar e clique com o botão esquerdo para disparar (segure para atirar sem parar). No celular, toque e arraste. Cada nave que escapa custa uma das 5 vidas. P ou ESC pausa.'}];
function ill(k,c){const S=sprites(),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(mkbg(192,108,k?CB1:CB0),0,0,192,108);g.fillStyle='#fff';for(let i=0;i<45;i++)g.fillRect(R2()*192|0,R2()*108|0,1,1);
if(!k){dsp(g,S.sd,96,108,2.4);dsp(g,S.ast[2][0],160,22,1.2,1);dsp(g,S.ast[1][1],28,34,1,2);dsp(g,S.tie,48,88,1.3);dsp(g,S.tie,144,90,1.3);g.fillStyle='#ff3030';g.fillRect(48,62,2,12);g.fillRect(144,56,2,12);g.fillStyle='#ffd54a';g.fillRect(77,72,3,7);g.fillRect(112,72,3,7);dsp(g,S.xw,96,58,2,-Math.PI/2)}
else{dsp(g,S.tie,96,96,1.8);dsp(g,S.xw,48,34,1.5,.3);dsp(g,S.aw,150,28,1.5,3.3);dsp(g,S.yw,128,62,1.3,-.3);g.fillStyle='#ff3030';for(let t=1;t<8;t++)g.fillRect(92-t*5.4|0,84-t*6.3|0,3,3);g.fillStyle='#ff4b4b';[[34,33,8,2],[55,33,8,2],[47,20,2,8],[47,41,2,8]].forEach(a=>g.fillRect(...a));['#ffd54a','#ff7a1a','#e23','#fff'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(150+i*5-6,50+i*3%7,4,4)})}}
addEventListener('keydown',e=>{if(!$('#cv'))return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code=='KeyP'||e.code=='Escape')PAUSE&&PAUSE();K[e.code]=1});
addEventListener('keyup',e=>{K[e.code]=0});addEventListener('blur',()=>{K={}});
function menu(C){AGt++;PAUSE=null;$('#gp').innerHTML=`<div class="am"><canvas class="ill" id="il" width="192" height="108"></canvas><div><h3>${C.t}</h3><p>${C.d}</p><p class="ins">${C.ins}</p><p class="rec">RECORDE: ${hs(C.k)}</p><button id="jg">▶ JOGAR</button></div></div>`;ill(C.k,$('#il'));$('#jg').onclick=()=>start(C)}
function start(C){const tok=++AGt,W=C.w,H=C.h;$('#gp').innerHTML=`<div class="ag" style="max-width:${C.mw}px"><div class="hud2"><span id="hs1"></span><span id="hs2"></span><span id="hs3"></span><button id="pz">⏸ PAUSAR</button></div><div class="ax"><canvas id="cv" width="${W}" height="${H}"></canvas><div id="ov"></div></div></div>`;
const cv=$('#cv'),g=cv.getContext('2d'),S=sprites(),gm=C.k?ataque(W,H,S):fuga(W,H,S),I={px:W/2,py:H/2,d:0,kx:0,ky:0};g.imageSmoothingEnabled=false;if(C.k)cv.style.cursor='none';
let paused=false,ended=false,last=performance.now(),hu=0;
const ov=h=>{$('#ov').innerHTML=h?`<div class="ovb">${h}</div>`:'';$('#ov').classList.toggle('on',!!h)};
const upd=()=>{const a=gm.hud();$('#hs1').textContent='PONTOS '+a[0];$('#hs2').textContent='RECORDE '+Math.max(hs(C.k),gm.score);$('#hs3').innerHTML=a[1]};
const resume=()=>{paused=false;last=performance.now();ov('')};
const pause=()=>{if(gm.dead||paused)return;paused=true;ov(`<h3>PAUSADO</h3><p>${C.ins}</p><button id="rs">▶ RETOMAR</button><button id="mn">MENU</button>`);$('#rs').onclick=resume;$('#mn').onclick=()=>menu(C)};
PAUSE=()=>paused?resume():pause();$('#pz').onclick=PAUSE;
const pos=e=>{const r=cv.getBoundingClientRect();I.px=(e.clientX-r.left)*W/r.width;I.py=(e.clientY-r.top)*H/r.height};
cv.onpointerdown=e=>{e.preventDefault();pos(e);I.d=1;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)};cv.onpointermove=pos;cv.onpointerup=cv.onpointercancel=()=>{I.d=0};cv.oncontextmenu=e=>e.preventDefault();
const over=()=>{upd();const old=hs(C.k),nr=gm.score>old;if(nr)sh2(C.k,gm.score);setTimeout(()=>{if(tok!=AGt)return;ov(`<h3 style="color:#ff5555">GAME OVER</h3><p>PONTOS ${gm.score}</p><p>${nr?'★ NOVO RECORDE! ★':'RECORDE '+old}</p><button id="ag2">↻ JOGAR NOVAMENTE</button><button id="mn">MENU</button>`);$('#ag2').onclick=()=>start(C);$('#mn').onclick=()=>menu(C)},900)};
upd();
(function loop(now){if(tok!=AGt||!$('#cv'))return;if(!paused&&(document.hidden||!$('#games').classList.contains('on')))pause();
const dt=Math.min(.05,(now-last)/1000);last=now;
if(!paused){I.kx=(K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0);I.ky=(K.ArrowDown||K.KeyS?1:0)-(K.ArrowUp||K.KeyW?1:0);gm.update(dt,I);if((hu+=dt)>.1){hu=0;upd()}if(gm.dead&&!ended){ended=true;over()}}
gm.draw(g);requestAnimationFrame(loop)})(performance.now())}
window.arcade=n=>menu(GM[n]);
})();
