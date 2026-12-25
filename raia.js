// Mundo 13: Oceano Encantado e a Raia Manta. Aqui se vence voando nas costas dela.
WD[13]={n:'Oceano Encantado',boss:'Raia Manta Gigante',img:['manta'],sp:15,sky:['#2b3fb8','#ffb3cf'],fog:'#d99fd6',sun:'#ffe3d0',amb:'#dcd6ff',bpm:128,pw:'Asas de raia!',tip:'Desvie da raia manta! Depois, pegue a concha dourada para voar nas costas dela!'};
SKY[13]=[0,0,['#0f8fd0','#c4fff0','#a8ecec','#fff6dc',1.6,.4],['#d8487a','#ffd08f','#ffb99a','#ffdcb8',1.55,.45],['#0a1048','#3f3fae','#3a3a9e','#c4ccff',1.15,1]];
PAL[13]=['#6fb6ea','#8f92f2','#5fc9d8','#ab9cf4','#7cd6cc'];EDGE[13]='#fff1fa';FN[3][13]='Raiazinha!';
FASES[13]=['agmtqCaadlHbna5hekja','a31u2Caa7pHa12nf3ka','akl5tkqHvk6mtk9dkxa','axvtqCaa6uoHy9rx21Hvtnya'];
const BRI=(x,y,z,k,c='#9ffcff')=>[SPL(),c,x,y,z,k];
const CPL=()=>g0('cpl',()=>new V.CapsuleGeometry(.5,1,3,8)),CYS=()=>g0('cys',()=>new V.CylinderGeometry(1,1,1,14)),TOS=t=>g0('tos'+t,()=>new V.TorusGeometry(1,t,6,18));
PROPS[13]=[
 // cauda de baleia
 ()=>[[SPM(),'#33489c',0,.7,0,.75,2.1,.6],[SPM(),'#33489c',0,2.5,0,.42,1.2,.35],...[-1,1].flatMap(s=>[[SPM(),'#3d56b4',s*1,3.55,0,1.35,.36,.55,0,s*.25,s*.42],[SPM(),'#4b67cc',s*1.75,3.95,-.05,.75,.2,.38,0,s*.3,s*.55]]),[TOS(.14),'#e9fbff',0,.12,0,1.5,1.5,1.3,PI/2],[TOS(.1),'#bfeaff',0,.06,0,2.2,2.2,1.5,PI/2]],
 // concha com pérola
 ()=>{const p=[[SPM(),'#8b7be0',0,.25,0,2,.4,1.6]];for(let i=0;i<9;i++){const a=(i-4)*.3;p.push([CPL(),i%2?'#ff9fc4':'#ffc2da',Math.sin(a)*1.05,1.75+Math.cos(a)*.5,-.75,.62,1.55,.42,-.22,0,-a],[CPL(),i%2?'#ff9fc4':'#ffc2da',Math.sin(a)*1.05,.55,.35+Math.cos(a)*.5,.6,1.05,.3,PI/2-.1,0,-a])}p.push([SPM(),'#ffffff',0,1.15,.35,.72],[SPL(),'#fff6ff',-.22,1.42,.92,.16]);return p},
 // farol
 ()=>{const p=[[SPL(),'#5b6aa8',0,.2,0,2.1,.9,1.9]];for(let i=0;i<5;i++)p.push([CYS(),i%2?'#ff5f7e':'#fff',0,1.2+i*1.1,0,1.05-i*.1,1.12,1.05-i*.1]);p.push([CYS(),'#33408c',0,6.3,0,.95,.2,.95],[CYS(),'#ffe98a',0,6.8,0,.48,.9,.48],[CON(),'#ff5f7e',0,7.7,0,.9,.95,.9],[SPL(),'#fff',0,8.25,0,.14],[RB(.6,1.1,.2,.08),'#33408c',0,1.2,1]);return p},
 // veleiro
 ()=>[[SPM(),'#ff7a5c',0,.55,0,2,.6,.85],[RB(3.4,.25,1.3,.1),'#fff1dc',0,1,0],[CYS(),'#a8743f',0,3.2,0,.09,4.6,.09],[CON(),'#ffffff',.72,3.3,0,1.05,3.7,.1,0,0,-.05],[CON(),'#ffd21f',-.6,2.9,0,.8,2.9,.09,0,0,.05],[STAR(.32,.05),'#ff5f7e',.72,2.6,.1],[CON(),'#ff5f7e',.3,5.6,0,.2,.6,.05,0,0,-PI/2]],
 // água-viva que flutua no céu
 ()=>{const p=[[SPM(),'#ff9fe0',0,0,0,1.5,1.05,1.5],[SPM(),'#ffd0f2',0,.32,.25,1.05,.72,1.1],[TOS(.16),'#c98af5',0,-.2,0,1.32,1.32,1.2,PI/2]];for(let i=0;i<9;i++){const a=i*.7;p.push([CPL(),i%2?'#c9a4ff':'#ffc4ec',Math.cos(a)*.85,-1.5-(i%3)*.35,Math.sin(a)*.85,.13,1.5+(i%3)*.5,.13,Math.sin(i)*.18,0,Math.cos(i*2)*.18])}for(let i=0;i<6;i++)p.push(BRI(Math.cos(i)*1.15,.35+Math.sin(i*2)*.15,Math.sin(i)*1.15,.12,'#fff7c4'));return p}];
NOVO.low[13]=[[SPH(),'#ff8a5c',0,.42,0,.62,.45,.6],...[0,1,2,3,4].map(i=>{const a=i*1.2566+.3;return[SPH(),i%2?'#ff7a4d':'#ff9a6c',Math.cos(a)*.62,.34,Math.sin(a)*.5,.52,.3,.27,0,-a,0]}),...eyes(.52,.2,.6,.15),[SPL(),'#ffe0a0',-.62,.62,.16,.09],[SPL(),'#ffe0a0',.62,.6,.1,.09],[SPL(),'#ffe0a0',.1,.86,-.1,.09]];
NOVO.wall[13]=[[RB(2,1.35,1.3,.14),'#8a5230',0,.68,0],[RB(2.08,.24,1.36,.06),'#ffc21a',0,1.3,0],[RB(.28,1.4,1.38,.05),'#ffc21a',-.66,.68,0],[RB(.28,1.4,1.38,.05),'#ffc21a',.66,.68,0],[SPH(),'#ffe14d',0,1.1,.7,.26,.3,.12],[CYL(),'#8a5230',0,1.75,-.15,.62,2,.62,0,0,PI/2],[SPL(),'#7a5cf0',0,2.6,0,.85,.95,.75],...[-1,1].flatMap(s=>[[CAP(),'#7a5cf0',s*.8,1.9,.35,.24,1.1,.24,.3,0,s*.7],[CAP(),'#8f74ff',s*.45,1.6,.65,.2,.9,.2,-.3,0,s*.35]]),...eyes(.62,.32,2.75,.24,'#22103f'),[SPH(),'#3a1a5e',0,2.3,.72,.18,.1,.08]];
NOVO.foe[13]=[[SPH(),'#ff6fa8',0,.88,0,.6,.58,.55],...[0,1,2,3,4,5].map(i=>[CAP(),i%2?'#ff86b8':'#f55c98',Math.cos(i*1.047)*.45,.25,Math.sin(i*1.047)*.42,.2,.45,.2,Math.sin(i*1.047)*-.5,0,Math.cos(i*1.047)*.5]),...ang(.48,.2,.98,.18),[SPL(),'#ffc4dc',-.3,1.3,.1,.1],[SPL(),'#ffc4dc',.2,1.38,0,.12]];
NOVO.cor[13]=['#ff5f7e','#4a3a9e','#7a5cf0','#ffc2da'];
// ---------- itens
ITEM.concha=()=>{const o=grp(),h=new V.Mesh(SPH(),MAT.glow('#b86a00')),p=[];h.scale.setScalar(1.25);for(let i=0;i<9;i++){const a=(i-4)*.3;p.push([CAP(),'#fff',Math.sin(a)*.42,.02+Math.cos(a)*.36,0,.3,.72,.3,0,0,-a])}p.push([SPH(),'#fff',0,-.42,0,.3,.2,.2]);const g=new V.Mesh(geo(p),MAT.gold);g.castShadow=true;o.add(g,h,mesh([[SPH(),'#ffffff',0,-.12,.3,.2]]));return o};
ITEM.gota=()=>{const o=grp(),m=mesh([[SPH(),'#36b6ff',0,0,0,.6],[SPL(),'#e9fbff',-.2,.26,.42,.15],[SPL(),'#e9fbff',.12,.36,.42,.07]]);o.add(m);return o};
ITEM.aro=()=>{const o=grp(),m=new V.Mesh(TOR(.17),MAT.gold),h=new V.Mesh(TOR(.17),MAT.glow('#ff9d1f'));m.scale.setScalar(1.75);h.scale.set(1.75,1.75,2.4);const p=[];for(let i=0;i<6;i++)p.push([STAR(.3,.1),'#ff5f9e',Math.cos(i*1.047)*1.75,Math.sin(i*1.047)*1.75,.3]);o.add(m,h,mesh(p));return o};
// ---------- a raia: uma peça só, com asas que ondulam
function makeManta(NU=44,NV=26){const r=grp(),b=grp(0,0,0),pos=[],col=[],ix=[],B=[],SP=3.7;
 for(let i=0;i<=NU;i++){const u=i/NU*2-1,a=Math.abs(u),zl=1.5-2.150*Math.pow(a,1.55)-.12*Math.exp(-((a/.09)**2)),zt=-1.7+1.05*(1-Math.pow(1-a,2.3)),h=.6*Math.pow(1-a,1.25)+.26*Math.exp(-((a/.2)**2))+.035;
  for(let j=0;j<NV;j++){const f=j/NV*PI*2,c=Math.cos(f),s=Math.sin(f),z=(zl+zt)/2+(zl-zt)/2*c,y=h*Math.sign(s)*Math.pow(Math.abs(s),.8)*(s>0?1:.8)*(.8+.2*c),x=u*SP;B.push([x,y,z,a]);pos.push(x,y,z);
   const v=(1+c)/2;let k=s>.02?'#26379a':'#fff7ff';
   if(s>.02){k=v>.5?'#3149b8':'#2b40a8';const om=Math.hypot((a-.3)/.17,(v-.63+a*.15)/.13);if(om<1)k='#f4f4ff';if(a>.9)k='#8fe9ff';else if(v>.9&&a>.2)k='#5fd0ff'}else{if(a>.93)k='#a9c4ff';else if(c<-.75)k='#c9cdf5'}
   _c.set(k);col.push(_c.r,_c.g,_c.b)}}
 for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const p=i*NV+j,q=i*NV+(j+1)%NV,m=p+NV,n=q+NV;ix.push(p,m,q,q,m,n)}
 const g=new V.BufferGeometry(),P=new V.Float32BufferAttribute(pos,3);P.setUsage(V.DynamicDrawUsage);g.setAttribute('position',P);g.setAttribute('color',new V.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();
 const asa=new V.Mesh(g,MAT.gloss);asa.castShadow=true;asa.frustumCulled=false;b.add(asa);
 const lob=s=>grp(.62*s,.02,1.22,mesh([[CAP(),'#3149b8',.04*s,-.02,.34,.24,.72,.2,PI/2,0,0],[SPH(),'#fff7ff',-.03*s,-.04,.62,.13,.13,.26],[SPH(),'#8fe9ff',.04*s,0,.78,.17,.14,.14]])),L=[lob(-1),lob(1)];
 const pts=[];for(let i=0;i<9;i++)for(const s of[-1,1])pts.push(BRI(s*(.25+(i%3)*.26),.72-(i%3)*.12-(i/3|0)*.07,.1-(i/3|0)*.42,.055+(i%2)*.02));
 const fc=mesh([[SPH(),'#5a1838',0,-.08,1.36,.44,.17,.2],[SPH(),'#ff8fae',0,-.15,1.46,.24,.08,.12],...eyes(1.2,.62,.4,.27,'#2a1650'),[SPH(),'#ff9fcb',-.8,.12,1.12,.17,.1,.1],[SPH(),'#ff9fcb',.8,.12,1.12,.17,.1,.1],...pts,[SPH(),'#26379a',0,.42,-1.15,.09,.36,.3,-.5],...[0,1,2,3].flatMap(i=>[-1,1].map(s=>[CAP(),'#9aa4dc',s*(.42-i*.03),-.515+i*.02,.5-i*.24,.06,.36,.06,0,0,PI/2+s*.25]))]);
 const piv=[];let up=grp(0,.02,-1.6);b.add(up);for(let i=0;i<6;i++){up.add(mesh([[CAP(),i%2?'#3149b8':'#26379a',0,0,-.28,.12-i*.014,.62,.12-i*.014,PI/2]]));piv.push(up);if(i<5){const n=grp(0,0,-.52);up.add(n);up=n}}
 b.add(fc,...L);r.add(b);
 // bate as asas: a onda corre do corpo até a ponta
 r.bate=(T,A=.8,w=3.200,dr=0)=>{const p=P.array;for(let i=0;i<B.length;i++){const[x,y,z,a]=B[i],q=Math.pow(a,1.7),d=Math.sin(T*w-a*1.5+z*.22)*A*q+dr*q;p[i*3]=x*(1-Math.abs(d)*.045*a);p[i*3+1]=y+d*1.65;p[i*3+2]=z-Math.abs(d)*.1*a}P.needsUpdate=true;g.computeVertexNormals();b.position.y=-Math.sin(T*w)*A*.16;piv.forEach((k,i)=>{k.rotation.y=Math.sin(T*3-i*.6)*.16;k.rotation.x=Math.sin(T*2.4-i*.5)*.07});L.forEach((l,i)=>{l.rotation.y=(i?-1:1)*(.12+Math.sin(T*2.5)*.12)})};r.bate(0);
 return Object.assign(r,{b,top:2.1})}
BM.manta=()=>{const r=makeManta();r.scale.setScalar(1);r.giro=0;r.zera=()=>{r.giro=0;r.rotation.set(0,0,0)};
 r.anima=(k,T,dt,o)=>{const L=G.luta&&G.luta.voo?G.luta:null,mn=G.cin&&G.cin.k=='manobra'&&!G.cin.done,mo=L||mn,q=k.st=='mergulha',ra=k.st=='rasa';
  r.giro+=((mo?PI:0)-r.giro)*Math.min(1,dt*9);r.scale.setScalar(o.w?.78:1.02);
  r.bate(T,o.w?1:q?.15:ra?.28:mo?.55:.85,mn?8:mo?5.500:3.400,q?.55:0);
  let rx=q?.75:ra?.12:k.st=='sobe'?-.65:.42+Math.sin(T*1.7)*.1,rz=Math.sin(T*1.3)*.12;if(L){rx=.1+(L.vy||0)*.055;rz=-(L.vx||0)*.07}if(mn){rx=k.rx||0;rz=0}if(o.w){rx=.5;rz=Math.sin(T*4)*.2}
  r.rotation.set(rx,(o.dz?r.rotation.y:0)+r.giro,rz);if(!mo&&!o.w&&!q&&!ra)r.position.y+=Math.sin(T*2)*.2;
  if(mo&&(!L||L.on)){const u=mn?k.rx||0:0;hero.position.set(r.position.x,r.position.y+.72*Math.cos(u)-(L?Math.sin(T*5.500)*.09:0),r.position.z+.72*Math.sin(u)+(L?.1:0));hero.rotation.set(L?0:u,PI,rz*1.25);const w=Math.sin(T*4)*.16;hero.body.rotation.x=.24;hero.aL.rotation.set(-.15,0,-1.45-w-rz*.6);hero.aR.rotation.set(-.15,0,1.45-w-rz*.6);hero.aL.f.rotation.x=hero.aR.f.rotation.x=-.12;hero.lL.rotation.set(-.42,0,-.2);hero.lR.rotation.set(.3,0,.2);hero.lL.f.rotation.x=.5;hero.lR.f.rotation.x=.35;hero.visible=true;
   if(!G.sim&&Math.random()<.5)burst(r.position.x+(Math.random()<.5?-1:1)*3.2,r.position.y,r.position.z+.4,1,['#9ffcff','#fff','#ffc2ea'],1,.12)}};return r};
// ---------- o voo: o dedinho guia a raia pelos aros dourados
const canto=(g=1)=>{[0,.18,.4].forEach((a,i)=>setTimeout(()=>tone([330,440,392][i]*g,[430,350,590][i]*g,.42,'sine',.09),a*1000))};
const TV=TAP;
function voar(){const b=G.b;G.items.forEach(i=>{if(i.t!='star')i.off=1});const h=b.max-b.hp;b.falha=b.falha||0;G.luta={voo:1,n:0,tot:4+h,t:12.5+h*1.5,x:G.x,y:G.y,tx:0,ty:2.6,vx:0,vy:0,s:.9,on:0,e:0,lx:0};b.q=[];b.st='voo';G.hint=null;G.sl=0;SF.gold();canto();
 if(!G.sim){TV.classList.remove('so','pare','mimo');TV.classList.add('on','voo');TV.querySelector('u').style.width='0%';big('VOA!');say('Arraste o dedinho para voar pelos aros!')}}
const _px13=puxa;puxa=function(){if(G.luta&&G.luta.voo)return;_px13()};
const _sf13=soltaFio;soltaFio=function(){_sf13();TV.classList.remove('voo')};
let vd=null;const leva=(dx,dy)=>{const l=G&&G.luta;if(!run||!l||!l.voo)return;l.tx=Math.max(-3.3,Math.min(3.3,l.tx+dx));l.ty=Math.max(1.1,Math.min(5.6,l.ty+dy));l.mx=.35};
addEventListener('pointerdown',e=>{if(!vd)vd={x:e.clientX,y:e.clientY,id:e.pointerId}});addEventListener('pointermove',e=>{if(!vd||e.pointerId!=vd.id)return;const k=11/Math.min(innerWidth,520);leva((e.clientX-vd.x)*k,(vd.y-e.clientY)*k);vd.x=e.clientX;vd.y=e.clientY});for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(vd&&e.pointerId==vd.id)vd=null});
addEventListener('keydown',e=>{const k=KM[e.code];if(k)leva(k=='l'?-1.1:k=='r'?1.1:0,k=='u'?1.1:k=='d'?-1.1:0)});
function fimVoo(){G.luta=null;if(!G.sim)TV.classList.remove('on','voo')}
PL.manta=(b,h,f)=>{
 for(let i=0;i<2+Math.min(1,h);i++)Q(i?.6*f:.5,()=>{b.l=other(b.l);const l=G.l;spawn({t:'gota',l,d:G.dist+10.500,y:.9,v:4+h*.7});if(h>0&&i)spawn({t:'gota',l:other(l),d:G.dist+10.500,y:.9,v:4+h*.7});SF.shot()});
 const mer=()=>{let a,c;Q(.75,()=>{a=G.l;c=a?0:Math.random()<.5?-1:1;b.par=[a,c];b.st='sobe';mark(a,'r',1.35);mark(c,'r',1.35)});Q(.85*f+.1,()=>{b.st='mergulha';b.pt=0;b.sp=0;SF.whoosh()});Q(1,()=>{b.st='';b.x=0;b.z=-19;b.y=1;b.l=0})};
 const ras=()=>{Q(.7,()=>{b.st='rasa';b.rt=0;b.bat=0;b.l=0;canto(.7);if(!G.sim&&b.i<3)say('Deslize!')});Q(1.75,()=>{b.st='';b.z=-19;b.y=4})};
 if(h==0){mer();ras()}else if(h==1){ras();mer();mer()}else{mer();ras();mer();Q(.4,()=>{spawn({t:'wave',d:G.dist+10,l:0,v:4.500});SF.boom();if(!G.air)hintB('u')})}
 let l;Q(1,()=>{l=other(G.l);mark(l,'g',2.1);spawn({t:'concha',l,d:G.dist+19,y:1});canto(1.2);const s=toward(l);if(s)hintB(s)});Q(1.9,()=>{})};
AT.manta=(b,dt,bz)=>{const L=G.luta;
 if(L&&L.voo){L.e+=dt;L.t-=dt;G.buf=0;G.vy=0;G.air=1;G.jn=1;G.sl=0;G.inv=Math.max(G.inv,0);L.mx=Math.max(0,(L.mx||0)-dt);
  let al=null;for(const i of G.items)if(i.t=='aro'&&!i.off&&!i.pg&&i.d-G.dist>-.5&&(!al||i.d<al.d))al=i;
  // empurrãozinho invisível na direção do próximo aro
  if(al&&al.d-G.dist<17){const aj=(.1+b.falha*.8)*dt;L.tx+=(al.x-L.tx)*aj;L.ty+=(al.y-L.ty)*aj}
  const px=L.x,py=L.y,k=Math.min(1,dt*8);L.x+=(L.tx-L.x)*k;L.y+=(L.ty-L.y)*k;L.vx+=((L.x-px)/dt-L.vx)*Math.min(1,dt*9);L.vy+=((L.y-py)/dt-L.vy)*Math.min(1,dt*9);
  if(L.on){b.x=L.x;b.y=L.y;b.z=0;G.x=L.x;G.y=L.y+.35}else{const v=Math.min(1,L.e/.75),s=v*v*(3-2*v);b.x+=(L.x-b.x)*v;b.z=(1-s)*-11.500+Math.sin(v*PI)*2;b.y=1.700*(1-s)+L.y*s-Math.sin(v*PI)*.9;G.x=L.x;G.y=Math.max(G.y,(L.y+.4)*s+Math.sin(v*PI)*1.6);if(v>=1){L.on=1;hit3(.2);SF.spring();burst(b.x,b.y,0,18,['#9ffcff','#fff'],6)}}
  L.s-=dt;if(L.s<=0&&L.fe==null&&L.sai!=1){L.s=1.05;const h=b.max-b.hp,p=L.lx,a=(L.k=(L.k||0)+1);L.lx=Math.max(-2.7,Math.min(2.7,Math.sin(a*2.1+b.hp)*2.7));const y=1.7+(.5+.5*Math.sin(a*1.7+b.hp*2))*3;spawn({t:'aro',x:L.lx,y,d:G.dist+38,x0:L.lx,h});for(let q=1;q<4;q++)spawn({t:'star',x:p+(L.lx-p)*q/4,y:(L.uy||2.6)+(y-(L.uy||2.6))*q/4,d:G.dist+38-G.sp*1.05*(1-q/4)});L.uy=y}
  for(const i of G.items)if(i.t=='aro'&&!i.off){if(i.pg){i.pg+=dt*4;i.d=G.dist+1;if(i.pg>1)i.off=1;continue}if(i.h>1)i.x=i.x0+Math.sin(G.t*1.8+i.d)*.5;const rel=i.d-G.dist;if(Math.abs(rel)<.5+G.sp*dt&&Math.hypot(i.x-L.x,i.y-L.y-.35)<1.8+b.falha*.35){i.pg=.01;i.v=0;L.n++;SF.gold();tone(523*2**(L.n*2/12),523*2**(L.n*2/12),.22,'triangle',.1);burst(i.x,i.y,-.5,18,['#ffd21f','#fff','#9ffcff'],6);if(!G.sim){say(NUM[L.n]+'!');TV.querySelector('u').style.width=L.n/L.tot*100+'%';if(L.n==1)TV.classList.add('so')}if(L.n>=L.tot)L.fe=.3}}
  if(L.fe!=null&&(L.fe-=dt)<=0){fimVoo();b.falha=0;strike('manobra')}
  else if(L.t<=0&&L.fe==null){fimVoo();b.falha=Math.min(3,b.falha+1);G.items.forEach(i=>{if(i.t=='aro')i.off=1});G.l=Math.max(-1,Math.min(1,Math.round(G.x/LW)));G.inv=1.5;b.st='';b.z=-14;b.q=[{t:1,f(){}}];if(!G.sim)say('Quase! Vamos voar de novo!')}return 1}
 if(b.st=='sobe'){const m=lx((b.par[0]+b.par[1])/2);b.x+=(m-b.x)*Math.min(1,dt*7);b.y+=(6.4-b.y)*Math.min(1,dt*6);b.z+=(-10-b.z)*Math.min(1,dt*4);return 1}
 if(b.st=='mergulha'){b.pt+=dt;const u=b.pt/.55;b.z=-10+Math.min(1.6,u)*10;b.y=u<1?6.4-5.9*u*u:.5-(u-1)*6;if(!b.sp&&u>.9){b.sp=1;SF.boom();hit3(.45);burst(b.x,.3,0,34,['#7fe0ff','#fff','#36b6ff'],9,.24);for(const l of b.par)if(Math.abs(lx(l)-G.x)<1.15&&G.y<2.4){hurt();break}}return 1}
 if(b.st=='rasa'){b.rt+=dt;b.x+=(0-b.x)*Math.min(1,dt*7);if(b.rt<.65){b.y+=(1.95-b.y)*Math.min(1,dt*7);b.z+=(-12.500-b.z)*Math.min(1,dt*6)}else{b.y=1.95;b.z+=19*dt;if(b.z>-9.500&&b.z<-1&&G.sl<=0)hintB('d');if(Math.abs(b.z)<1&&!b.bat&&!(G.sl>0&&G.y<.7)&&G.y<3.4){b.bat=1;hurt()}}return 1}};
CN.manobra=(c,u,b,dt)=>{if(c.done)return;const y0=c.by??(c.by=b.y),R=2.7;
 if(u<.12){const v=u/.12;b.x+=(0-b.x)*.12;b.y=y0+(2-y0)*v;b.z=0;b.rx=-.2*v}
 else if(u<.74){const v=(u-.12)/.62,a=v*PI*4;b.x*=.9;b.y=2+R*(1-Math.cos(a));b.z=-3*Math.min(1,v*3)-R*Math.sin(a);b.rx=a;if(!c.w&&v>.08){c.w=1;SF.whoosh();if(!G.sim)say('Uhuuu!')}if(!c.w2&&v>.55){c.w2=1;SF.whoosh()}burst(b.x+(Math.random()-.5)*5,b.y,b.z,2,CONF,2,.15)}
 else{const v=(u-.74)/.26;b.x+=(1.6-b.x)*.04;b.z=-3-v*5.500;b.y=2+Math.sin(Math.min(1,v*1.15)*PI)*1.8-v*1.7;b.rx=.5-v*1.3}
 G.x=b.x;G.y=Math.max(0,b.y+.6);c.z=b.z};
// ---------- Miguel numa raiazinha (fase 3)
RIDE[13]=()=>{const o=grp(),m=makeManta(22,14);m.scale.setScalar(.36);m.rotation.y=PI;m.position.y=.4;o.add(m);o.anima=(T,air)=>m.bate(T,air?1:.6,air?12:7);return o};
const RST=document.createElement('style');RST.textContent='#tap.voo .tp{animation:vv 2.2s ease-in-out infinite}#tap.voo.so .tp{visibility:hidden}@keyframes vv{0%,100%{transform:translate(-80px,0)}25%{transform:translate(0,-50px)}50%{transform:translate(80px,0)}75%{transform:translate(0,14px)}}#tap.voo u{transition:width .3s;background:linear-gradient(#a8f6ff,#2fb4ff)}#tap.voo svg path:last-child{display:none}';document.head.append(RST);
