// SuperMiguel 3D: corrida em 3 faixas + batalhas de chefão
const $=i=>document.getElementById(i),LW=2.35,TL=4,ROW=8;
const NUM=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze'];
const WD=[0,
{n:'Mundo dos Bloquinhos',boss:'Superauau',img:['dog'],sp:11.5,sky:['#0f7df0','#9fdcff'],fog:'#a9deff',sun:'#fff1d6',amb:'#d6ecff',bpm:126,pw:'Superpulo!',tip:'Desvie dos ossos. Quando a bola dourada vier, fique na frente dela para chutar!'},
{n:'Fábrica de Brinquedos',boss:'Superauau Turbo',img:['dog2'],sp:12.8,sky:['#6a35b8','#ff9a5a'],fog:'#ffa877',sun:'#ffd6a0',amb:'#d9b4ff',bpm:136,pw:'Botas a jato!',tip:'Saia da frente quando ele correr! Quando ele ficar tonto, pule nele!'},
{n:'Praia do Mangue',boss:'Mosquito e Caranguejo',img:['crab','mosq'],sp:13.4,sky:['#0a86e6','#8fe8ff'],fog:'#9be9f5',sun:'#fff3cf',amb:'#d2f7ff',bpm:132,pw:'Lança-bolhas!',tip:'Fique na frente do mosquito para acertar as bolhas nele!'},
{n:'Fundo do Mar',boss:'Golfinho do Mal',img:['dolph'],sp:13.8,sky:['#0b2f8f','#1aa9c9'],fog:'#1583b8',sun:'#c9f4ff',amb:'#8fd0ff',bpm:118,pw:'Torpedo!',tip:'Passe por dentro dos anéis dourados e vire um torpedo!'},
{n:'Templo da Selva',boss:'Rei Elefante',img:['eleph'],sp:14.6,sky:['#ee6a1e','#ffd36b'],fog:'#f3bf62',sun:'#ffe2a6',amb:'#ffe7bd',bpm:144,pw:'Superforça!',tip:'Pule as ondas do chão! Quando a tromba encostar no chão, suba por ela!'}];
let save={};try{save=JSON.parse(localStorage.getItem('supermiguel')||'{}')}catch(e){}
const done=n=>save[n]?5:save['f'+n]||0,ORD=[1,2,3,4,5,6,7,8,9,10,11,12,13],antes=n=>ORD[ORD.indexOf(n)-1],depois=n=>ORD[ORD.indexOf(n)+1],aberto=n=>n==1||done(n)>0||(ORD.includes(n)&&(done(antes(n))>=5||done(depois(n)||0)>0)),PT=[0,1,2,3,4,5,2,1,8,2,4,0,3,2],gm=(n,k)=>save['g'+n+'-'+k]||0;
const store=()=>{try{localStorage.setItem('supermiguel',JSON.stringify(save))}catch(e){}};
// ---------- som
let AC,mast,muted=false,seqT=0,seqI=0;
function tone(f,f2,d,ty='square',v=.05,at=0){if(muted||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=(at||AC.currentTime);o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(mast);o.start(t);o.stop(t+d)}
function noise(d,v=.15,fq=900,at=0){if(muted||!AC)return;const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),q=b.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*(1-i/q.length);n.buffer=b;const f=AC.createBiquadFilter(),g=AC.createGain();f.frequency.value=fq;g.gain.value=v;n.connect(f).connect(g).connect(mast);n.start(at||AC.currentTime)}
const SF={jump:()=>tone(280,680,.16),dbl:()=>tone(420,980,.18),lane:()=>tone(500,700,.06,'sine',.06),star:()=>{const k=[0,2,4,7,9,12][G?G.combo%6:0];tone(880*2**(k/12),880*2**(k/12),.13,'triangle',.08)},hit:()=>{tone(260,60,.35,'sawtooth',.09);noise(.25)},pop:()=>{tone(700,160,.13);noise(.1,.1,2500)},boom:()=>{tone(130,30,.5,'sawtooth',.13);noise(.4,.35,500)},shot:()=>tone(600,1200,.08,'sine',.06),pw:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.2,'triangle',.1),i*80)),spring:()=>tone(180,1100,.3),slide:()=>noise(.25,.12,1800),warn:()=>{tone(660,660,.09,'square',.05);setTimeout(()=>tone(660,660,.09,'square',.05),140)},gold:()=>{tone(1047,1047,.12,'triangle',.1);setTimeout(()=>tone(1568,1568,.2,'triangle',.1),90)},whoosh:()=>noise(.5,.25,1200)};
addEventListener('pointerdown',()=>{if(!AC)try{AC=new(window.AudioContext||webkitAudioContext);mast=AC.createDynamicsCompressor();mast.connect(AC.destination)}catch(e){}if(AC&&AC.state=='suspended')AC.resume()},true);
const MEL=[[0,4,7,12,7,4,9,7],[5,9,12,9,5,9,14,12],[7,11,14,11,7,14,11,7],[0,7,12,16,12,7,4,2]],BASS=[0,5,7,0];
function music(){if(!AC||muted||!run||!G||AC.state!='running'){seqT=0;return}const d=60/(WD[G.n].bpm*(G.mode=='boss'?1.12:1))/2;if(seqT<AC.currentTime-.2)seqT=AC.currentTime+.05;const root=[0,262,220,294,196,233,262,247,208,277,262,220,262,233][G.n];while(seqT<AC.currentTime+.25){const b=(seqI>>3)&3,i=seqI&7,m=MEL[b][i],f=q=>root*2**(q/12);if((seqI>>5)%2||i%2==0)tone(f(m)*2,f(m)*2,.12,'triangle',.028,seqT);if(i%2==0)tone(f(BASS[b])/2,f(BASS[b])/2,.18,G.mode=='boss'?'sawtooth':'square',.03,seqT);if(i%4==0)tone(150,45,.12,'sine',.12,seqT);if(i%2)noise(.04,.05,7000,seqT);if(i==4)noise(.1,.08,2500,seqT);seqT+=d;seqI++}}
function say(t){try{const S=speechSynthesis;S.cancel();if(muted||!t)return;const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';const v=S.getVoices().find(v=>/^pt.BR/i.test(v.lang));if(v)u.voice=v;u.rate=1.05;u.pitch=1.15;S.speak(u)}catch(e){}}
// ---------- cena
const R3=new V.WebGLRenderer({canvas:$('cv'),antialias:true,powerPreference:'high-performance'});R3.shadowMap.enabled=true;R3.shadowMap.type=V.PCFSoftShadowMap;
const S=new V.Scene(),cam=new V.PerspectiveCamera(60,1,.1,260);S.environment=new V.PMREMGenerator(R3).fromScene(envScene(),.03).texture;
const sun=new V.DirectionalLight('#fff',1.8),hemi=new V.HemisphereLight('#fff','#a08060',.45);sun.position.set(-9,18,8);sun.target.position.set(0,0,-10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-13,right:13,top:22,bottom:-14,near:1,far:60});sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;S.add(sun,sun.target,hemi);
S.fog=new V.Fog('#fff',45,150);
let PR=Math.min(2,devicePixelRatio||1);
function size(){const w=innerWidth,h=innerHeight;R3.setPixelRatio(PR);R3.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?70:54;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
let hero=makeHero();S.add(hero);
const world=grp();S.add(world);
const skyM=new V.ShaderMaterial({side:V.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new V.Color()},b:{value:new V.Color()}},vertexShader:'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 q;void main(){vec3 p=normalize(q);float k=pow(clamp(p.y*1.7+.02,0.,1.),.7);vec3 c=mix(b,a,k);vec3 s=normalize(vec3(-.25,.28,-1.));float d=max(dot(p,s),0.);c+=vec3(1.,.9,.6)*(pow(d,260.)*.9+pow(d,9.)*.16);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});
const sky=new V.Mesh(new V.SphereGeometry(230,32,20),skyM);sky.renderOrder=-1;S.add(sky);
const GEO={};const cg=(k,f)=>GEO[k]||(GEO[k]=f());
const PAL=[0,[['#ff4a45','#ffab12','#2491ff','#7a52f0','#22bd66']],[['#7b45c9','#9457dd','#6938b0','#ff9a2e','#e0b03a']],[['#ffd071','#f5b84a','#ffdd92','#f0aa3c','#ffc65e']],[['#4a49c9','#2f86c9','#6a53d6','#3b6fd0','#2ba6b8']],[['#a98647','#7f9a35','#bd9a55','#6d8f2c','#95773a']]].map(p=>p&&p[0]);
const EDGE=['','#ffffff','#ffc21a','#fff6d9','#57f0df','#6fbf3a'];
// cenário lateral por mundo
const CNDL=(h=3,col='#ff5f84')=>{const p=[[CYL(),'#fff',0,h/2,0,.42,h,.42]];for(let i=0;i<4;i++)p.push([TOR(.3),col,0,.4+i*h*.25,0,.42,.42,.5,PI/2+.35]);p.push([CYL(),'#333',0,h+.15,0,.05,.35,.05],[SPH(),'#ff9a1f',0,h+.62,0,.24,.42,.24],[SPH(),'#fff2a0',0,h+.55,0,.13,.25,.13]);return p};
const CLOUD=()=>[[SPL(),'#fff',0,0,0,2.2,1.4,1.5],[SPL(),'#fff',1.8,-.2,.2,1.6,1,1.2],[SPL(),'#fff',-1.9,-.25,0,1.5,.95,1.2],[SPL(),'#fff',.6,.8,-.2,1.4,1.1,1.1],[SPL(),'#fff',3,-.5,0,.9,.6,.8]];
const PROPS=[0,
[()=>[[RB(2.4,2.4,2.4,.25),'#ff6f61',0,1.2,0],[RB(1.9,1.9,1.9,.2),'#46a6ff',.2,3.3,0,1,1,1,0,.5],[STAR(.7,.2),'#ffd21f',0,1.2,1.25],[SPH(),'#ffb52e',.2,4.9,0,.8]],
 ()=>[[CYL(),'#fff',0,1.6,0,1,2.8,1],[CYL(),'#ff9ec4',0,3.2,0,1.05,.5,1.05],[SPH(),'#ffd9a8',0,3.7,0,.6,.7,.6],[SPH(),'#ffd9a8',0,4.4,0,.28,.4,.28],[CYL(),'#8fd0ff',0,1.2,0,1.03,1.8,1.03]],
 ()=>[[TOR(.22),'#3ec97a',0,2.6,0,1.1,1.1,1.1],[RB(2.6,1.5,.5,.24),'#ffd21f',0,1.2,.2],[SPH(),'#ffb48a',0,1.1,.9,.5,.5,.7]],
 ()=>[[CYL(),'#fff',0,1.6,0,.05,3.6,.05],[SPH(),'#ff4d6b',0,4.4,0,1,1.25,1],[SPH(),'#46a6ff',1.2,3.7,.2,.85,1.05,.85],[CYL(),'#fff',.6,1.4,.1,.05,3.2,.05,0,0,-.35]],
 CLOUD],
[()=>{const p=[[CYL(),'#ffb02e',0,2,0,1.6,.6,1.6,PI/2],[CYL(),'#7b45c9',0,2,.1,.7,.7,.7,PI/2]];for(let i=0;i<8;i++){const a=i*PI/4;p.push([RB(.7,.7,.6,.1),'#ffb02e',Math.cos(a)*1.75,2+Math.sin(a)*1.75,0,1,1,1,0,0,a])}return p},
 ()=>[[CYL(),'#b34a5e',0,3,0,.9,6,.9],[CYL(),'#ffd08a',0,5.9,0,1.05,.5,1.05],[CYL(),'#ffd08a',0,3.5,0,.96,.3,.96],[SPL(),'#ffe9dc',.2,7.2,0,.9,.7,.9],[SPL(),'#ffe9dc',.9,8.2,0,1.2,.9,1]],
 ()=>[[RB(3,3,2.4,.2),'#8b3f9e',0,1.5,0],[RB(.8,1.1,.2,.06),'#ffe27a',-.7,1.8,1.2],[RB(.8,1.1,.2,.06),'#ffe27a',.7,1.8,1.2],[CON(),'#ff7a4d',0,3.9,0,2.3,1.8,2.3]],
 ()=>[[CYL(),'#2f9bff',0,.9,0,.8,1.8,.8,0,0,PI/2],[RB(1.2,1.5,1.4,.15),'#ff4d5e',1.1,1.3,0],[CYL(),'#ffc21a',-.6,1.9,0,.25,.8,.25],...[-.7,.1,1.1].map(x=>[CYL(),'#33264f',x,.4,.8,.42,.25,.42,PI/2])],
 ()=>CLOUD().map(q=>(q=[...q],q[1]='#ffd2c2',q))],
[()=>{const p=[];for(let i=0;i<6;i++)p.push([CYL(),i%2?'#a8743f':'#bd8850',i*i*.05,.5+i*.85,0,.34-i*.02,.95,.34-i*.02,0,0,-.08*i]);for(let i=0;i<8;i++){const a=i*PI/4;p.push([SPH(),i%2?'#2fae4e':'#46c964',1.4+Math.cos(a)*1.2,5.3-.25,Math.sin(a)*1.2,1.35,.12,.42,0,-a,-.35])}p.push([SPL(),'#7a4a25',1.3,4.9,.3,.28],[SPL(),'#7a4a25',1.6,4.85,-.2,.28]);return p},
 ()=>[[RB(3,1.6,2.4,.2),'#f2c264',0,.8,0],[CYL(),'#f7cf7a',-1.2,1.8,.8,.55,2.4,.55],[CYL(),'#f7cf7a',1.2,1.8,.8,.55,2.4,.55],[CON(),'#ff6f61',-1.2,3.6,.8,.75,1.2,.75],[CON(),'#46a6ff',1.2,3.6,.8,.75,1.2,.75],[SPH(),'#c98f3a',0,.5,1.2,.45,.75,.1]],
 ()=>[[CYL(),'#fff',0,1.6,0,.08,3.4,.08],[CON(),'#ff4d5e',0,3.5,0,2,.9,2],[CON(),'#fff',0,3.62,0,1.3,.75,1.3],[SPH(),'#ffd21f',1.6,.5,.8,.55]],
 ()=>[[SPL(),'#c9b89a',0,.4,0,1.5,1,1.2],[SPL(),'#b5a384',1.3,.2,.3,.9,.7,.8],[SPH(),'#ff8a5c',-1.4,.15,.8,.5,.2,.5]],
 CLOUD],
[()=>{const p=[[CYL(),'#ff5fa8',0,.8,0,.3,1.6,.3]];for(let i=0;i<9;i++){const a=i*2.4,h=1.3+i*.3;p.push([CAP(),i%2?'#ff7fc0':'#ff5fa8',Math.cos(a)*.6,h,Math.sin(a)*.5,.36,.9,.36,Math.sin(a)*.6,0,-Math.cos(a)*.7],[SPL(),'#ffd0ea',Math.cos(a)*1.05,h+.75,Math.sin(a)*.9,.25])}return p},
 ()=>{const p=[];for(let i=0;i<5;i++)for(let k=0;k<6;k++)p.push([SPL(),k%2?'#23c98d':'#1aa877',(i-2)*.5+Math.sin(k+i)*.25,.5+k*.8,Math.cos(i)*.5,.2,.55,.12]);return p},
 ()=>[[SPL(),'#8a6cf0',0,1,0,1.5,1.3,1.4],[SPL(),'#a98cff',1.4,.6,.4,1,.8,.9],...[0,1,2,3,4,5].map(i=>[CYL(),'#6fffe6',Math.cos(i)*.9,2+Math.sin(i*2)*.2,Math.sin(i)*.8,.16,.9,.16])],
 ()=>[[SPH(),'#ffb84d',0,.9,0,1.4,1,1],...[0,1,2,3,4].map(i=>[SPH(),'#ffd9a0',(i-2)*.55,1.1,.75,.12,.8,.2,-.3,0,(i-2)*-.25])],
 ()=>[[SPL(),'#ff9ad8',0,3,0,1.2,.9,1.2],...[-.6,-.2,.2,.6].map(x=>[CAP(),'#ffc8ee',x,1.6,0,.1,1.6,.1])]],
[()=>{const p=[[CYL(),'#7a4e28',0,2.2,0,.5,4.6,.5]];for(let i=0;i<7;i++){const a=i*.9;p.push([SPL(),i%2?'#3f9a34':'#57b843',Math.cos(a)*1.4,4.8+Math.sin(i*2)*.6,Math.sin(a)*1.4,1.5,1.1,1.4])}p.push([SPL(),'#6ccc50',0,5.9,0,1.6,1.1,1.5]);return p},
 ()=>[[RB(2.4,.7,2.4,.12),'#c9b083',0,.35,0],[CYL(),'#d9c294',0,2.6,0,.8,4,.8],[RB(2.2,.6,2.2,.12),'#c9b083',0,4.8,0],[SPL(),'#5cae3c',.6,5.1,.5,.8,.4,.7],[TOR(.15),'#ffc21a',0,3.6,0,.85,.85,.85,PI/2]],
 ()=>[[RB(2.2,2.8,1.8,.3),'#a8946a',0,1.4,0],[SPL(),'#3a2f22',-.5,1.9,.85,.3,.35,.15],[SPL(),'#3a2f22',.5,1.9,.85,.3,.35,.15],[RB(1,.3,.2,.05),'#3a2f22',0,.9,.9],[RB(2.6,.5,2.2,.12),'#c4ad7c',0,3,0],[SPL(),'#5cae3c',-.7,3.3,.3,.8,.35,.7]],
 ()=>{const p=[];for(let i=0;i<9;i++){const a=i*.7;p.push([SPL(),i%2?'#3fae3a':'#2f8f36',Math.cos(a)*.9,.9,Math.sin(a)*.9,1.1,.12,.35,0,-a,.6])}p.push([SPL(),'#ff5c7a',0,1.2,0,.4]);return p},
 ()=>CLOUD().map(q=>(q=[...q],q[1]='#fff0cf',q))]];
const SKY=[0,
[0,0,['#ff7a3d','#ffd9a0','#ffd2a6','#ffd9a8',1.55,.4],['#e0559a','#ffc7dd','#ffc4da','#ffe0ea',1.5,.45],['#0b1a5e','#4a4fc4','#4348b0','#b9c6ff',1.15,.95]],
[0,0,['#1f7fd0','#bfe3ff','#b5daf5','#fff0d8',1.6,.35],['#c22f6a','#ff9d7a','#ff9a80','#ffd0b8',1.5,.45],['#150b3f','#5c2f9e','#50298c','#cbb0ff',1.15,.95]],
[0,0,['#0fa38f','#b9ffe6','#aaf5dd','#fff6d8',1.6,.35],['#f0683a','#ffcf8f','#ffc98c','#ffdcb0',1.55,.4],['#07225e','#2f6fbd','#2a63aa','#bcd8ff',1.15,.95]],
[0,0,['#06564f','#28c79a','#1c9f80','#d0ffea',1.3,.9],['#3a1470','#a04fd0','#8440b8','#ecd0ff',1.3,.95],['#040d33','#17457f','#123a6e','#a8d4ff',1.05,1.05]],
[0,0,['#1c8fd6','#c9f0c0','#b9e2b6','#fffbe0',1.6,.35],['#b0321e','#ff9a4d','#f28c48','#ffc890',1.55,.45],['#0a1a3d','#2e6b6b','#28605f','#bfe6d8',1.15,.95]]];
const stars3=(()=>{const P=[];for(let i=0;i<260;i++){const f=k=>{const x=Math.sin(i*k)*43758.5453;return x-Math.floor(x)},a=f(12.9898)*PI*2,y=.1+.85*f(78.233),q=Math.sqrt(1-y*y);P.push(Math.cos(a)*q*200,y*200,Math.sin(a)*q*200)}const g=new V.BufferGeometry();g.setAttribute('position',new V.Float32BufferAttribute(P,3));return new V.Points(g,new V.PointsMaterial({color:'#fff',size:3,sizeAttenuation:false,fog:false,transparent:true,opacity:.9}))})();stars3.visible=false;S.add(stars3);
let trk,props=[],ground,cake,bub;const DM=new V.Object3D();
function buildWorld(n,ph=1){while(world.children.length){const o=world.children[0];world.remove(o);if(o.isInstancedMesh)o.dispose()}
 const w=WD[n];skyM.uniforms.a.value.set(w.sky[0]);skyM.uniforms.b.value.set(w.sky[1]);S.fog.color.set(w.fog);S.fog.near=n==4?22:42;S.fog.far=n==4?95:150;sun.color.set(w.sun);hemi.color.set(w.amb);hemi.groundColor.set(w.fog);sun.intensity=n==4?1.3:1.6;hemi.intensity=n==4?.9:.32;stars3.visible=ph==4&&n!=4;const K=SKY[n][ph];if(K){skyM.uniforms.a.value.set(K[0]);skyM.uniforms.b.value.set(K[1]);S.fog.color.set(K[2]);sun.color.set(K[3]);hemi.groundColor.set(K[2]);sun.intensity=K[4];hemi.intensity=K[5]}const hue=[0,0,.05,-.05,.09,0][ph]*(n==1?0:n==3||n==6?.25:1);
 const e=EDGE[n],tg=cg('tile',()=>geo([[RB(LW-.08,.7,TL-.08,.13),'#fff',0,-.35,0],[RB(LW-.5,.08,TL-.5,.03),'#ffffff',0,0,0]]));
 trk=new V.InstancedMesh(tg,MAT.std,3*40);trk.receiveShadow=true;trk.frustumCulled=false;for(let i=0;i<120;i++){_c.set(PAL[n][(i*7+(i/3|0)*(ph==2?1:ph==3?2:3))%5]).offsetHSL(hue,ph==4?.05:0,ph==4?-.05:0);trk.setColorAt(i,_c)}world.add(trk);
 const eg=cg('edge',()=>geo([[RB(.34,.5,TL-.1,.12),'#fff',-LW*1.5-.2,.02,0],[RB(.34,.5,TL-.1,.12),'#fff',LW*1.5+.2,.02,0],[RB(LW*3+.8,1.1,1,.2),'#fff',0,-1.2,0]]));const ed=new V.InstancedMesh(eg,MAT.gloss,40);ed.receiveShadow=true;ed.frustumCulled=false;for(let i=0;i<40;i++){_c.set(e);ed.setColorAt(i,_c)}world.add(ed);trk.ed=ed;
 props=PROPS[n].map((f,k)=>k<4&&ph<5&&k==(ph+1)%4?null:[f,k]).filter(Boolean).map(([f,k])=>{const m=new V.InstancedMesh(cg('pr'+n+k,()=>geo(f())),MAT.std,k==4?16:14);m.frustumCulled=false;world.add(m);m.k=k;return m});
 const cd=new V.InstancedMesh(cg('cd',()=>geo(CNDL(4))),MAT.std,Math.max(2,n)*2);cd.frustumCulled=false;cd.k=9;world.add(cd);props.push(cd);
 ground=new V.Mesh(cg('gr',()=>{const g=new V.PlaneGeometry(400,300,1,30);g.rotateX(-PI/2);return g}),bend(new V.MeshStandardMaterial({color:['','#dff3ff','#c95d6e','#28c4dc','#3f7fc4','#5aa536','#f0a21a','#b8662a','#c99a62','#2b9fa8','#5f8f4e','#1f86a8','#62b84a','#1d4fae'][n],roughness:n==13?.3:n==3||n==6||n>8?.08:.9,envMapIntensity:n==3||n==6||n>8?1.3:.4})));ground.position.set(0,n==1?-9:-3.2,-120);world.add(ground);
 // bolo gigante no horizonte
 const p=[[CYL(),'#ffb3d1',0,5,0,17,10,17],[CYL(),'#fff',0,10,0,17.3,2,17.3],[CYL(),'#ff8fbd',0,15,0,12,9,12],[CYL(),'#fff',0,19.5,0,12.3,1.6,12.3]];for(let i=0;i<16;i++){const a=i*PI/8;p.push([SPL(),'#fff',Math.cos(a)*17,8.6,Math.sin(a)*17,2,2.6,2],[SPL(),i%2?'#ffd21f':'#ff4d6b',Math.cos(a)*14.500,11.8,Math.sin(a)*14.500,1.1])}for(let i=0;i<n;i++)for(const q of CNDL(4,['#ff5f84','#46a6ff','#3ec97a','#ffb52e','#8b6cf0'][i%5])){const z=[...q];z[2]=z[2]*2.2+(i-(n-1)/2)*Math.min(4.2,22/n);z[3]=(z[3]||0)*2.2+20;z[4]=(z[4]||0)*2.2;const a=z[5]??1;z[6]=(z[6]??a)*2.2;z[7]=(z[7]??a)*2.2;z[5]=a*2.2;p.push(z)}
 cake=new V.Mesh(geo(p),new V.MeshStandardMaterial({vertexColors:true,roughness:.6}));cake.position.set(n==1||n==4?14:-14,-6,-140);cake.scale.setScalar(1.25);cake.material.fog=false;cake.material.color.set(['','#e9f1ff','#ffc9c0','#eafcff','#ffffff','#ffe2ad','#fff1c0','#ffe0c0','#f1e6ff','#e8fff4','#fff0b8','#f0fbff','#fff4f8','#ffe6f4'][n]);if(ph==4)cake.material.color.multiplyScalar(.75);world.add(cake);
 bub=null;if(n==4){bub=new V.InstancedMesh(SPL(),MAT.glass,60);bub.frustumCulled=false;world.add(bub)}}
const hs=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
function drawWorld(dist,t,gaps){const i0=Math.floor(dist/TL)-3;for(let i=0;i<40;i++){const r=i0+i,z=-(r*TL+TL/2-dist);let any=0;for(let l=0;l<3;l++){const g=gaps&&gaps.has(r*3+l);DM.position.set((l-1)*LW,g?-60:0,z);DM.rotation.set(0,0,0);DM.scale.setScalar(1);DM.updateMatrix();trk.setMatrixAt(((r%40+40)%40)*3+l,DM.matrix);any+=g?1:0}DM.position.set(0,any==3?-60:0,z);DM.updateMatrix();trk.ed.setMatrixAt((r%40+40)%40,DM.matrix)}trk.instanceMatrix.needsUpdate=trk.ed.instanceMatrix.needsUpdate=true;
 for(const m of props){const cl=m.k==4,cd=m.k==9,N=m.count,gp=cl?14:cd?ROW*4:22,st=cd?0:m.k*4.4;const per=cd?N/2:N,j0=Math.floor((dist-12)/gp);for(let j=0;j<per;j++){const q=j0+j;for(let s=0;s<(cd?2:1);s++){const h=hs(q,m.k+1),h2=hs(q,m.k+7),sd=cd?(s?1:-1):(q+m.k)%2?1:-1,z=-(q*gp+st-dist);DM.scale.setScalar(cl?1+h:cd?1:.95+h*.55);DM.rotation.set(0,cd?0:(h-.5)*1.2,0);DM.position.set(sd*(cl?14+h*22:cd?LW*1.5+1.6:LW*1.5+3.4+h*5.5),cl?(G&&G.n==4?1:7)+h2*9:cd?-1:(ground.position.y<-5?-2.6+h2*1.6:ground.position.y),z);if(!cl&&!cd&&ground.position.y<-5)DM.position.y+=Math.sin(t*1.3+q)*.25;DM.updateMatrix();m.setMatrixAt(cd?j*2+s:j,DM.matrix)}}m.instanceMatrix.needsUpdate=true}
 if(bub){for(let i=0;i<60;i++){DM.scale.setScalar(.06+hs(i,2)*.16);DM.rotation.set(0,0,0);DM.position.set((hs(i,1)-.5)*22,((hs(i,3)*14+t*(1+hs(i,4)*2))%14)-1,-((hs(i,5)*50-dist*.9)%50+50)%50+6);DM.updateMatrix();bub.setMatrixAt(i,DM.matrix)}bub.instanceMatrix.needsUpdate=true}}
// ---------- modelos das coisas do caminho
const ang=(z,x,y,r)=>eyes(z,x,y,r,'#1a1020',-.45,'#1a1020');
const ITEM={
 star:()=>new V.Mesh(STAR(.42,.14),MAT.gold),
 low:n=>mesh([0,[[RB(1.05,.95,1,.12),'#ff5f61',-.52,.48,0],[RB(1.05,.95,1,.12),'#3f9dff',.55,.48,0],[STAR(.26,.08),'#fff',-.52,.48,.52],[SPH(),'#ffd21f',.55,.48,.5,.27,.27,.08]],[[CYL(),'#ff6a3d',0,.5,0,.5,2,.5,0,0,PI/2],[TOR(.18),'#ffd24a',-.6,.5,0,.5,.5,.5,0,PI/2],[TOR(.18),'#ffd24a',.6,.5,0,.5,.5,.5,0,PI/2]],[[CYL(),'#a9713a',0,.45,0,.45,2.1,.45,0,0,PI/2],[CYL(),'#f0cf96',1.06,.45,0,.36,.04,.36,0,0,PI/2],[CYL(),'#f0cf96',-1.06,.45,0,.36,.04,.36,0,0,PI/2],[SPH(),'#ff7a4d',.3,.95,.1,.24,.12,.24]],[[SPL(),'#ff6f9f',-.5,.35,0,.6,.6,.55],[SPL(),'#ff94b8',.45,.35,0,.62,.55,.55],[SPL(),'#ffc1d6',0,.7,.1,.4,.35,.4]],[[RB(2.1,.9,.9,.16),'#b59c68',0,.45,0],[SPL(),'#5cae3c',-.5,.92,0,.5,.16,.42],[RB(.5,.4,.1,.04),'#8a7446',.3,.45,.46]]][n]),
 wall:n=>mesh([0,[[RB(2.1,1.5,1.3,.18),'#8b6cf0',0,.75,0],[RB(1.9,1.4,1.2,.18),'#ffb52e',0,2.2,0,1,1,1,0,.25],[STAR(.42,.1),'#fff',0,.75,.68],[SPH(),'#ff5f61',0,2.2,.7,.38,.38,.1],[RB(1,1,1,.14),'#3ec97a',0,3.4,0,1,1,1,0,-.3]],[[RB(2.1,3.2,1.2,.15),'#55307f',0,1.6,0],[CYL(),'#ffc21a',0,2.2,.6,.7,.25,.7,PI/2],[CYL(),'#55307f',0,2.2,.7,.3,.25,.3,PI/2],[RB(1.7,.35,.12,.04),'#ff6a3d',0,.8,.62],[RB(2.3,.35,1.4,.1),'#ffc21a',0,3.3,0]],[[CYL(),'#f0c06a',0,1.4,0,.95,2.8,.95],[CYL(),'#f7d389',0,2.9,0,1.08,.4,1.08],[CON(),'#ff5f61',0,3.8,0,.95,1.4,.95],[SPH(),'#b67f38',0,.7,.9,.35,.6,.12],[SPH(),'#b67f38',0,2,.93,.2,.3,.08]],[[SPL(),'#39347f',0,1.1,0,1.1,1.5,.9],[SPL(),'#4d47a6',.2,2.4,0,.8,1.1,.7],[CAP(),'#ff5fa8',-.6,2.2,.4,.25,.9,.25,0,0,.4],[CAP(),'#6fffe6',.6,1.4,.7,.2,.7,.2,0,0,-.3]],[[RB(2,1.6,1.3,.2),'#a18c5e',0,.8,0],[RB(1.8,1.6,1.2,.2),'#b8a374',0,2.4,0],[SPL(),'#2c241a',-.4,2.6,.58,.22,.28,.1],[SPL(),'#2c241a',.4,2.6,.58,.22,.28,.1],[RB(.9,.3,.12,.04),'#2c241a',0,2,.6],[SPL(),'#5cae3c',0,3.2,0,1,.3,.7]]][n]),
 bar:n=>{const A=['','#ff5f61','#ff6a3d','#2fae8e','#ff5fa8','#7a4e28'][n],p=[[CYL(),A,-1.02,1.5,0,.13,3,.13],[CYL(),A,1.02,1.5,0,.13,3,.13],[RB(2.2,1.5,.5,.16),A,0,2,0]];for(let i=0;i<3;i++)p.push([RB(.35,1.3,.54,.05),'#fff',-.7+i*.7,2,0,1,1,1,0,0,.45]);return mesh(p)},
 foe:n=>mesh([0,[[SPH(),'#ff4d5e',0,.62,0,.6],[TOR(.12),'#fff',0,.62,0,.6,.6,.6,PI/2],...ang(.5,.2,.75,.17),[SPH(),'#33205c',-.25,.08,.1,.2,.11,.28],[SPH(),'#33205c',.25,.08,.1,.2,.11,.28]],[[RB(1,.9,.8,.14),'#c9d3e6',0,.7,0],[CYL(),'#8895b5',0,1.25,0,.05,.4,.05],[SPL(),'#ff4d4d',0,1.5,0,.14],...ang(.42,.23,.85,.18),[RB(.6,.12,.1,.03),'#ff6a3d',0,.45,.42],[CYL(),'#55307f',-.3,.18,0,.2,.25,.2,0,0,PI/2],[CYL(),'#55307f',.3,.18,0,.2,.25,.2,0,0,PI/2]],[[SPH(),'#ff6a3d',0,.5,0,.7,.42,.5],...ang(.4,.22,.9,.17),[SPH(),'#ff6a3d',-.75,.8,.25,.25,.32,.2],[SPH(),'#ff6a3d',.75,.8,.25,.25,.32,.2]],[[SPH(),'#ffb52e',0,.75,0,.62],...[0,1,2,3,4,5,6,7,8,9].map(i=>[CON(),'#fff0c0',Math.cos(i*.63)*.68,.75+Math.sin(i*.63)*.68,0,.08,.3,.08,0,0,i*.63-PI/2]),...ang(.52,.22,.88,.18)],[[SPH(),'#7a4a28',0,.62,0,.62],...ang(.52,.2,.75,.17),[SPH(),'#4c9a34',0,1.25,0,.5,.1,.3,0,0,.3],[SPH(),'#33220f',-.25,.08,.1,.2,.11,.28],[SPH(),'#33220f',.25,.08,.1,.2,.11,.28]]][n]),
 saw:n=>{const c=n==5?'#8a5b32':n==4?'#3a3a55':'#9fb0cf',p=[[SPH(),c,0,0,0,.72,.72,.72],...ang(.62,.24,.12,.2)];for(let i=0;i<14;i++){const a=i*PI/7;p.push([CON(),n==1?'#ffb52e':'#eef3ff',Math.cos(a)*.85,Math.sin(a)*.85,0,.17,.42,.17,0,0,a-PI/2])}return mesh(p)},
 spring:()=>mesh([[CYL(),'#2b3f8f',0,.12,0,.95,.24,.95],[TOR(.2),'#c9d6ff',0,.32,0,.6,.6,.6,PI/2],[TOR(.2),'#c9d6ff',0,.48,0,.6,.6,.6,PI/2],[CYL(),'#ff3347',0,.68,0,.98,.22,.98],[CYL(),'#fff',0,.8,0,.6,.05,.6],[STAR(.4,.06),'#ffd21f',0,.85,0,1,1,1,-PI/2]]),
 boost:()=>{const p=[];for(let i=0;i<3;i++)for(const s of[-1,1])p.push([RB(1.05,.1,.36,.04),i%2?'#8ff6ff':'#1fc8ff',s*.36,.06,1-i*.95,1,1,1,0,s*.75]);return mesh(p)},
 cap:()=>{const g=grp(),m=mesh([[SPH(),'#1b50e0',0,0,0,.62],[TOR(.16),'#ffc814',0,0,0,.66,.66,.66,PI/2],[TOR(.16),'#ffc814',0,0,0,.66,.66,.66]]),q=new V.Mesh(STAR(.44,.12),MAT.gold);q.position.z=.62;g.add(m,q);const h=new V.Mesh(SPH(),MAT.glow('#ffe27a'));h.scale.setScalar(1.05);g.add(h);return g},
 heart:()=>mesh([[SPH(),'#ff2d4a',-.23,.15,0,.33,.33,.24],[SPH(),'#ff2d4a',.23,.15,0,.33,.33,.24],[CON(),'#ff2d4a',0,-.24,0,.51,.72,.24,PI]]),
 bone:()=>mesh([[CYL(),'#fff6e0',0,0,0,.16,1.1,.16,0,0,PI/2],[SPH(),'#fff6e0',-.6,.17,0,.24],[SPH(),'#fff6e0',-.6,-.17,0,.24],[SPH(),'#fff6e0',.6,.17,0,.24],[SPH(),'#fff6e0',.6,-.17,0,.24]]),
 ball:()=>{const g=grp(),m=new V.Mesh(SPH(),MAT.gold);m.scale.setScalar(.8);m.castShadow=true;const h=new V.Mesh(SPH(),MAT.glow('#fff0a0'));h.scale.setScalar(1.15);g.add(m,h,mesh([[TOR(.1),'#fff',0,0,0,.8,.8,.8]]));return g},
 wave:()=>{const p=[];for(let i=0;i<9;i++)p.push([CON(),i%2?'#ffdf6b':'#fff',(i-4)*.85,.4,0,.6,1.05+(i%2)*.3,.45]);return mesh(p)},
 drop:()=>mesh([[SPH(),'#9b4fe0',0,0,0,.42],[SPH(),'#e3c4ff',-.12,.14,.3,.12]]),
 urch:()=>{const p=[[SPH(),'#5a1f6e',0,0,0,.6],...ang(.5,.2,.1,.17)];for(let i=0;i<22;i++){const a=i*2.4,y=1-i/11,r=Math.sqrt(1-y*y);p.push([CON(),'#b457d6',Math.cos(a)*r*.78,y*.78,Math.sin(a)*r*.78,.09,.45,.09,Math.sin(a)*r*1.5+(y<0?PI*.5:0),0,-Math.cos(a)*r*1.5])}return mesh(p)},
 nut:()=>mesh([[SPH(),'#e0a558',-.32,0,0,.52,.5,.5],[SPH(),'#e0a558',.32,0,0,.55,.53,.53],[TOR(.08),'#b87c36',-.32,0,0,.5,.5,.5,0,PI/2],[TOR(.08),'#b87c36',.32,0,0,.53,.53,.53,0,PI/2]]),
 ring:()=>{const g=grp(),m=new V.Mesh(TOR(.13),MAT.gold);m.scale.setScalar(1.05);const h=new V.Mesh(TOR(.4),MAT.glow('#ffe27a'));h.scale.setScalar(1.02);g.add(m,h);return g},
 bub:()=>{const g=grp(),m=new V.Mesh(SPH(),MAT.glass),h=new V.Mesh(SPH(),MAT.glow('#6fd6ff'));m.scale.setScalar(.42);h.scale.setScalar(.36);g.add(m,h);return g},
 clawg:()=>{const g=grp(),h=new V.Mesh(CYL(),MAT.glow('#ffd21f'));h.scale.set(1,.1,1);h.position.y=.1;g.add(ITEM.spring(),h);return g},
 mark:()=>{const m=new V.Mesh(cg('mk',()=>{const g=new V.PlaneGeometry(LW-.2,34,1,18);g.rotateX(-PI/2);g.translate(0,.09,-13);return g}),0);return m},
 trunk:()=>grp(),
 roll:n=>mesh([[SPH(),['','#ff5f61','#8895b5','#c98f3a','#5a1f6e','#a18c5e'][n],0,0,0,.92],[TOR(.14),['','#fff','#ff9a2e','#7a4a25','#b457d6','#6d5a35'][n],0,0,0,.9,.9,.9],[TOR(.14),['','#ffd21f','#ff9a2e','#7a4a25','#b457d6','#6d5a35'][n],0,0,0,.9,.9,.9,0,PI/2],...[0,1,2,3].map(i=>[STAR(.24,.1),'#fff3d0',Math.cos(i*PI/2+.78)*.62,Math.sin(i*PI/2+.78)*.62,0,1,1,14*.1])]),
 gift:()=>{const g=grp(),h=new V.Mesh(SPH(),MAT.glow('#ff9de0'));h.scale.setScalar(1);g.add(mesh([[RB(.85,.7,.85,.1),'#ff3f8e',0,0,0],[RB(1,.24,1,.08),'#ff6fae',0,.42,0],[RB(.2,1.02,.9,.05),'#ffe14d',0,.06,0,1,1,1.12],[RB(.9,1.02,.2,.05),'#ffe14d',0,.06,0,1.12,1,1],[TOR(.28),'#ffe14d',-.2,.72,0,.2,.2,.2,0,0,.4],[TOR(.28),'#ffe14d',.2,.72,0,.2,.2,.2,0,0,-.4]]),h);return g},
 goal:()=>{const p=[];for(const x of[-1,1])for(const q of CNDL(4.6,x<0?'#ff5f84':'#46a6ff')){const z=[...q];z[2]=(z[2]||0)+x*4;p.push(z)}p.push([RB(8.6,1.1,.6,.25),'#ffd21f',0,4.9,0],[RB(7.8,.6,.66,.18),'#1b50e0',0,4.9,0]);for(let i=0;i<5;i++)p.push([STAR(.3,.1),'#fff',(i-2)*1.5,4.9,.36]);for(let i=0;i<24;i++)p.push([RB(LW*3/12,.05,.6,.01),(i+(i/12|0))%2?'#fff':'#22252f',(i%12-5.5)*LW*3/12,.05,(i/12|0)*.6]);return mesh(p)}};
const RIDE=[0,()=>mesh([[RB(1.25,.5,2,.2),'#ff3347',0,.42,0],[RB(1.1,.4,.5,.12),'#ffd21f',0,.62,-.85],[SPH(),'#fff',-.35,.5,-1.02,.16],[SPH(),'#fff',.35,.5,-1.02,.16],...[-.62,.62].flatMap(x=>[-.62,.62].map(z=>[CYL(),'#22252f',x,.28,z,.3,.22,.3,0,0,PI/2]))]),
 ()=>mesh([[RB(1,.16,2.3,.07),'#2f8bff',0,.45,0],[RB(.5,.05,2.1,.02),'#ffd21f',0,.54,0],...[-.45,.45].flatMap(x=>[[CYL(),'#eef3ff',x,.32,.7,.2,.9,.2,PI/2],[CON(),'#ff5a1f',x,.32,1.45,.2,.7,.2,PI/2],[CON(),'#ff3347',x,.32,.05,.2,.4,.2,-PI/2]])]),
 ()=>mesh([[SPH(),'#ff6a3d',0,.4,0,.62,.1,1.5],[SPH(),'#fff',0,.44,0,.4,.09,1.35],[SPH(),'#2f8bff',0,.47,0,.14,.08,1.25],[CON(),'#ff6a3d',0,.2,1.05,.1,.5,.3,PI]]),
 ()=>mesh([[SPH(),'#2fae6e',0,.35,0,.85,.42,1],[TOR(.1),'#bff0a0',0,.3,0,.85,.98,.8,PI/2],[SPH(),'#8fdc7a',0,.42,-1.2,.32,.3,.4],[SPL(),'#111',-.2,.52,-1.45,.07],[SPL(),'#111',.2,.52,-1.45,.07],...[-1,1].flatMap(x=>[[SPH(),'#8fdc7a',x*.95,.25,-.5,.55,.09,.28,0,x*.5],[SPH(),'#8fdc7a',x*.8,.25,.7,.38,.08,.2,0,-x*.5]]),...[0,1,2,3,4].map(i=>[SPL(),'#1f8a55',Math.cos(i*1.26)*.42,.68,Math.sin(i*1.26)*.5,.2,.09,.2])]),
 ()=>mesh([[RB(1.35,.7,1.9,.12),'#8a5b32',0,.6,0],[RB(1.45,.14,2,.05),'#ffc21a',0,.95,0],[RB(1.45,.14,2,.05),'#ffc21a',0,.32,0],...[-.6,.6].flatMap(x=>[-.6,.6].map(z=>[CYL(),'#5a6484',x,.24,z,.26,.16,.26,0,0,PI/2]))])],RC={};let rideM=null;
const MRED=bend(new V.MeshBasicMaterial({color:'#ff1f35',transparent:true,opacity:.6,depthWrite:false})),MGOLD=bend(new V.MeshBasicMaterial({color:'#ffcf1f',transparent:true,opacity:.7,depthWrite:false}));
const pool={};
function getM(it,n){const k=it.t+(['low','wall','bar','foe','saw','roll'].includes(it.t)?n:'');const p=pool[k]||(pool[k]=[]);let m=p.pop();if(!m){const src=pool['#'+k]||(pool['#'+k]=ITEM[it.t](n));m=src.clone()}m.pk=k;if(it.t=='mark')m.material=it.c=='g'?MGOLD:MRED;m.visible=true;S.add(m);return m}
const freeM=it=>{if(it.m){S.remove(it.m);pool[it.m.pk].push(it.m);it.m=null}};
// partículas
const PN=220,pt=new V.InstancedMesh(new V.OctahedronGeometry(1),new V.MeshBasicMaterial(),PN);pt.frustumCulled=false;S.add(pt);const PA=[];for(let i=0;i<PN;i++){PA.push({l:0});pt.setColorAt(i,_c.set('#fff'))}let pi_=0;
const CONF=['#ffd21f','#ff4d5e','#2f8bff','#35d07f','#ff7bd0','#ffffff'];
function burst(x,y,z,k,col,sp=6,sz=.13){if(!G||G.sim)return;for(let i=0;i<k;i++){const p=PA[pi_++%PN],a=Math.random()*7,u=Math.random();Object.assign(p,{x,y,z,vx:Math.cos(a)*sp*u,vy:(Math.random()*.9+.1)*sp,vz:Math.sin(a)*sp*u,l:.5+Math.random()*.6,s:sz*(.6+Math.random())});pt.setColorAt((pi_-1)%PN,_c.set(Array.isArray(col)?col[i%col.length]:col))}pt.instanceColor.needsUpdate=true}
function drawPt(dt,sp){for(let i=0;i<PN;i++){const p=PA[i];if(p.l>0){p.l-=dt;p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=(p.vz+sp*.5)*dt;DM.position.set(p.x,p.y,p.z);DM.scale.setScalar(p.s*Math.min(1,p.l*3));DM.rotation.set(p.l*9,p.l*7,0)}else DM.scale.setScalar(0);DM.updateMatrix();pt.setMatrixAt(i,DM.matrix)}pt.instanceMatrix.needsUpdate=true}
// ---------- fases: cada linha é "esquerda meio direita"
const MO={
 a:['.s.','.s.','.s.'],b:['s..','sWW','s..'],c:['..s','WWs','..s'],d:['.s.','WsW','.s.'],e:['...','LLL','...'],f:['...','GGG','...'],g:['.s.','.F.','s..','F..','.s.'],h:['...','BBB','...'],i:['s..','sW.','.s.','W.s','..s'],
 j:['.P.','...','...'],k:['T..','.s.','s.s'],l:['..s','WWs','.s.','sWW','s..'],m:['...','LLL','...','BBB','...'],n:['.s.','.S.','...','.S.','...'],o:['FsF','.s.','s.s','LFL','...'],p:['GG.','..s','.s.','.GG','s..'],q:['WLW','...','WBW','...'],r:['sFs','FsF','.s.'],
 t:['WWs','..s','LLL','s..','sWW','...'],u:['GGG','...','LLL','...','GGG','...'],v:['.S.','WWs','..s','sWW','.S.'],x:['BWB','...','LWL','...','.H.'],y:['LBL','.s.','BLB','...'],C:['.C.','...','...'],H:['.H.','...'],
 1:['.s.','XsX','XsX','X.s','XXs','XXs','X.s','XsX','.s.'],2:['.s.','XsX','s.X','sXX','sXX','s.X','XsX','.s.'],3:['...','XXX','...'],5:['R..','.s.','..R','.s.','.R.','...'],6:['R.R','.s.','.RR','s..','RR.','..s','...'],7:['...','PPP','GGG','...','...'],9:['.S.','...','LLL','...','.S.','...']};
const FASES=[0,
['aeabahacaeHaCaaadjaeba','a1afa2apaCaaj3aH1kf2a7ea','akebk5acHikm5ealkdi5ak','agmbnaoHaCaat5lqgu1mnra'],
['aebgfaihCaaadjHkcmegla','a13faCaa2p7aH1u3k2fa','akm5lkiH6qkt5mlk6dka','agonCaavmHutrq6n2xla'],
['agdbmCaafihHcgrjelaa','a2u1Caap37Ha12n3ufka','akl6tkm5Hqkl6vkt5mia','aorqCaavt6Hyn1uxr92la'],
['abnmCaadlhHcgn5qjea','a1nCaa23pHu172nf3ka','ak6tlkqHv5kmt6yki9a','avrxCaa6uHoty9n2vqla'],
['agtmCaadqlHn6ohjua','a13u2Caa7pHn12u39nfa','akt6vkyqHlk6x5ktm9ka','axtv6Caayou9H12rqxv6tya']];
const FN=['','A corrida!','A ponte no céu!',['','Carrinho!','Foguete!','Surfe!','Tartaruga!','Carrinho da mina!'],'O superdesafio!'];
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function build(n,ph){const it=[],gaps=new Set();let r=4;const rows=[];for(const ch of ph==5?'a':FASES[n][ph-1])for(const q of MO[ch])rows.push(q);
 rows.forEach((q,ri)=>{const d=(r+ri)*ROW;for(let l=0;l<3;l++){const k=q[l];const A=(t,o={})=>it.push({t,d,l:l-1,y:0,...o});
  if(k=='s')for(let i=0;i<3;i++)it.push({t:'star',d:d-2.6+i*2.6,l:l-1,y:.9});
  if(k=='L'){A('low');if(l==1||q!='LLL')for(let i=0;i<3;i++)it.push({t:'star',d:d-2.2+i*2.2,l:l-1,y:2.1+(i==1?.7:0)})}
  if(k=='W')A('wall');if(k=='B')A('bar');if(k=='F')A('foe');if(k=='S')it.push({t:'saw',d,l:0,y:.85,ph:ri});
  if(k=='G'){gaps.add(Math.floor(d/TL)*3+l);it.push({t:'star',d:d+TL/2,l:l-1,y:2.6})}
  if(k=='X'){const g=Math.floor(d/TL);gaps.add(g*3+l);gaps.add((g+1)*3+l);if(q=='XXX')for(let i=0;i<3;i++)it.push({t:'star',d:d+1.5+i*2.5,l:l-1,y:2.8+(i==1?.8:0)})}
  if(k=='R')A('roll',{y:.95,rv:5+n*.4});
  if(k=='P'){A('spring');for(let i=0;i<7;i++)it.push({t:'star',d:d+5+i*2,l:l-1,y:4.2+Math.sin(i/6*PI)*2})}
  if(k=='T')A('boost');if(k=='C')A('cap',{y:1.1});if(k=='H')A('heart',{y:1.1})}});
 for(const i of it)i.v=0;
 if(ph<5){const N=rows.length;[.24,.55,.86].forEach((u,gi)=>{for(let t=0;t<N;t++){const ri=Math.min(N-2,Math.floor(u*N)+t),q=rows[ri],l=[2,0,1].map(v=>(v+gi*2+n)%3).find(l=>q[l]=='.'&&!'XGLWBRFPS'.includes((rows[ri-1]||'...')[l])&&!'PS'.split('').some(c=>q.includes(c)));if(l!=null){it.push({t:'gift',gi,d:(r+ri)*ROW,l:l-1,y:gi==1?3.3:1,v:0});break}}});it.push({t:'goal',d:(r+N+2)*ROW,l:0,y:0,v:0})} return{items:it.sort((a,b)=>a.d-b.d),gaps,end:(r+rows.length+1)*ROW}}
let G=null,run=false;
function enter(n,ph=1){clearG();if(n==11){PESCA.entra(ph);return}const boss=ph==5,b=build(n,ph);G={n,ph,...b,gf:0,base:WD[n].sp*(boss?1:.88+ph*.045+(ph==3?.08:0)),dist:boss?b.end:0,sp:WD[n].sp,x:0,l:0,y:0,vy:0,air:0,jn:0,buf:0,sl:0,hp:5,inv:0,stars:0,combo:0,cT:0,pw:0,boost:0,mode:'run',t:0,hs:0,shake:0,flip:0,cin:null,b:null,land:0,seen:{},ts:1,shootT:0,rings:0,wt:0,sim:0};buildWorld(n,ph);if(rideM)S.remove(rideM);rideM=null;if(ph==3){rideM=RC[n]||(RC[n]=RIDE[n]());S.add(rideM)}hero.helm.visible=hero.ring.visible=n==4;hud()}
function clearG(){soltaFio();PESCA.limpa();PETS.some();if(G){G.items.forEach(freeM);if(G.b){S.remove(G.b.m);if(G.b.m2)S.remove(G.b.m2)}}for(const p of PA)p.l=0}
const spawn=o=>{const i={y:0,v:0,l:0,...o};G.items.push(i);return i};
const lx=l=>l*LW;
// ---------- entrada
function act(k){if(!run||!G||G.pesca||G.mode=='win'||G.cin||G.luta)return;G.act=k;if(k=='l'&&G.l>-1){G.l--;SF.lane();G.lean=.25}if(k=='r'&&G.l<1){G.l++;SF.lane();G.lean=-.25}if(k=='u')G.buf=.16;if(k=='d'){if(G.air){G.vy=-26;G.sl=.55}else G.sl=.65;SF.slide()}if(G.hint&&(G.hint==k||G.hint=='s'&&(k=='l'||k=='r')))G.hint=null}
let p0=null;const cvs=$('cv');
cvs.addEventListener('pointerdown',e=>{if(run&&G&&G.pesca){PESCA.toque(e.clientX,e.clientY);return}if(run&&G&&G.luta)puxa();p0={x:e.clientX,y:e.clientY,id:e.pointerId,m:0}});
addEventListener('pointermove',e=>{if(!p0||e.pointerId!=p0.id)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(Math.hypot(dx,dy)>26){act(Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d'));p0.x=e.clientX;p0.y=e.clientY;p0.m=1}});
addEventListener('pointerup',e=>{if(p0&&e.pointerId==p0.id){if(!p0.m)act('u');p0=null}});addEventListener('pointercancel',()=>p0=null);
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',Space:'u',ArrowDown:'d',KeyS:'d'};
addEventListener('keydown',e=>{if(e.code=='Escape')pausa();if(run&&KM[e.code]&&!e.repeat){if(G&&G.pesca)PESCA.toque(innerWidth/2,innerHeight*.45);if(G&&G.luta)puxa();act(KM[e.code]);e.preventDefault()}});
addEventListener('contextmenu',e=>e.preventDefault());
// ---------- regras
function hurt(){if(G.inv>0||G.cin||G.mode=='win'||G.boost>0)return;G.hp--;G.inv=1.8;G.shake=.5;G.hs=.08;G.fl=.45;G.combo=0;SF.hit();burst(G.x,1,0,14,['#fff','#ff4d5e']);hud();if(G.hp<=0)G.over=1}
function hit3(r){G.shake=Math.max(G.shake,r)}
function step(dt){
 if(G.hs>0){G.hs-=dt;return}
 G.t+=dt;const n=G.n,sea=n==4,bs=G.mode=='boss',pt=PT[n],forte=G.pw>0&&(pt==4||pt==5||pt==8);
 if(G.inv>0)G.inv-=dt;if(G.boost>0)G.boost-=dt;if(G.sl>0)G.sl-=dt;if(G.flip>0)G.flip-=dt;if(G.shake>0)G.shake-=dt;if(G.fl>0)G.fl-=dt;if(G.land>0)G.land-=dt;if(G.cT>0)G.cT-=dt;else G.combo=0;
 if(G.pw>0){G.pw-=dt;if(G.pw<=0)G.inv=Math.max(G.inv,.8)}
 const tsp=G.mode=='win'?0:G.base*(G.boost>0?1.75:1)*(G.pw>0&&(pt==2||pt==4)?1.35:1)*Math.min(1,.55+G.t*.5);G.sp+=(tsp-G.sp)*Math.min(1,dt*5);G.dist+=G.sp*dt;
 if(G.cin){cine(dt)}else{
  G.x+=(lx(G.l)-G.x)*Math.min(1,dt*15);
  const ri=Math.floor(G.dist/TL),li=Math.max(0,Math.min(2,Math.round(G.x/LW)+1)),hole=G.gaps.has(ri*3+li)&&G.inv<=0&&G.boost<=0&&G.mode=='run';
  const jet=G.pw>0&&pt==2;G.buf-=dt;
  if(jet){G.y+=(4.3-G.y)*Math.min(1,dt*5);G.vy=0;G.air=1;G.jn=0}
  else{
   const sup=G.pw>0&&pt==1;
   if(G.buf>0&&(!G.air||G.jn<1)){if(G.air){G.jn=1;G.flip=.45;G.vy=sea?10.5:12.5;SF.dbl();burst(G.x,G.y,0,8,['#ffd21f','#fff'],3)}else{G.vy=(sea?11:13.6)*(sup?1.35:1);SF.jump();burst(G.x,.1,0,5,'#fff',2.500)}G.air=1;G.buf=0;G.sl=0}
   if(G.air||hole){G.air=1;G.vy-=(sea?25:38)*dt;G.y+=G.vy*dt;if(G.y<=0&&!hole&&G.y>-1.6&&G.vy<0){if(G.vy<-10)burst(G.x,.1,0,6,'#fff',3);G.y=0;G.vy=0;G.air=0;G.jn=0;G.land=.15}
    if(G.y<-7){G.y=5;G.vy=0;G.hp--;G.inv=2.6;G.fl=.45;SF.hit();hud();if(G.hp<=0)G.over=1}}}}
 // bolhas automáticas
 if((pt==3&&G.pw>0||(bs&&G.b.k=='mosq'))&&!G.cin){G.shootT-=dt;if(G.shootT<=0){G.shootT=.28;spawn({t:'bub',d:G.dist+1,x:G.x,y:G.y+1,v:-26});SF.shot()}}
 const X=G.x,Y=G.y,low=G.sl>0&&Y<.5;
 for(const i of G.items){if(i.off||i.fly)continue;if(i.rv&&i.d-G.dist<46)i.v=i.rv;i.d-=i.v*dt;if(i.t=='mark'){i.life-=dt;if(i.life<=0)i.off=1;i.d=G.dist;continue}
  let rel=i.d-G.dist;if(rel<-3.500){i.off=1;i.keep=0;continue}
  if(i.t=='bub'){if(rel>34)i.off=1;else for(const o of G.items)if((o.t=='foe'||o.t=='saw'||o.t=='roll')&&!o.off&&Math.abs(o.d-i.d)<1.2&&Math.abs((o.x??lx(o.l))-i.x)<1.2){o.off=i.off=1;SF.pop();burst(i.x,1,-rel,12,CONF)}if(!i.off&&bs&&G.b.k=='mosq'&&rel>-G.b.z-1.500&&Math.abs(G.b.x-i.x)<1.4){i.off=1;mosqHit()}continue}
  if(rel>16)continue;
  if(i.t=='saw')i.x=Math.sin(G.t*2.1+i.ph)*LW;
  const ix=i.x??lx(i.l),dx=Math.abs(ix-X),near=Math.abs(rel)<.85+G.sp*dt,wide=i.t=='wave'||i.t=='goal';
  if((G.pw>0||G.boost>0)&&i.t=='star'&&rel<6&&dx<LW*1.6){i.x=ix+(X-ix)*dt*9;i.y+=(Y+1-i.y)*dt*9}
  if(!near||(!wide&&dx>1.15))continue;
  const smash=()=>{i.off=1;SF.boom();hit3(.25);burst(ix,1.2,-rel,20,PAL[n],8,.22)};
  switch(i.t){
   case'star':if(Math.abs(i.y-Y-.9)<1.35){i.off=1;G.stars++;G.combo++;G.cT=1;SF.star();burst(ix,i.y,-rel,4,'#ffd21f',3,.09);hudS()}break;
   case'heart':if(Math.abs(i.y-Y-.9)<1.5){i.off=1;G.hp=Math.min(5,G.hp+1);SF.pw();burst(ix,1.2,0,12,'#ff4d6b');hud()}break;
   case'gift':if(Math.abs(i.y-Y-.9)<1.6){i.off=1;G.gf|=1<<i.gi;SF.pw();burst(ix,i.y,-rel,26,['#ff3f8e','#ffe14d','#fff'],8);big('PRESENTE!');if(!G.sim)say('Presente!');hud()}break;
   case'goal':i.off=1;i.keep=1;chegou();break;
   case'cap':if(Y<2.6){i.off=1;power()}break;
   case'boost':if(Y<.5){i.off=1;G.boost=1.5;SF.whoosh();burst(ix,.5,0,14,['#8ff6ff','#fff'],7)}break;
   case'spring':if(Y<1&&G.vy<=0){G.vy=19;G.air=1;G.jn=0;G.y=.3;G.flip=.5;SF.spring();i.off=1;i.keep=1;burst(ix,.6,0,10,['#ff3347','#fff'])}break;
   case'low':if(Y<.85){if(G.boost>0||forte)smash();else{i.off=1;hurt();burst(ix,.6,0,10,PAL[n])}}break;
   case'wall':if(Y<3){if(G.boost>0||forte)smash();else{i.off=1;hurt();burst(ix,1.2,0,16,PAL[n])}}break;
   case'bar':if(!low&&Y<2.6){if(G.boost>0||forte)smash();else{i.off=1;hurt()}}break;
   case'foe':case'saw':case'roll':if(G.boost>0||forte||(low&&i.t!='roll')||(i.t=='foe'&&G.vy<-1&&Y>.3)){i.off=1;SF.pop();burst(ix,.8,0,16,CONF);if(!low&&G.air){G.vy=12;G.jn=0}G.stars+=2;hudS()}else if(Y<(i.t=='roll'?1.55:1.35)){i.off=1;hurt()}break;
   case'bone':case'drop':case'nut':case'urch':if(Y<1.35){i.off=1;hurt()}break;
   case'wave':if(Y<.8){i.off=1;hurt()}break;
   case'ball':if(Y<2.4){i.off=1;strike('kick')}break;
   case'raio':i.off=1;b_perto();burst(ix,1,0,16,['#ffd21f','#fff'],6);break;
   case'vara':i.off=1;lutar();break;
   case'petisco':i.off=1;mimar();break;
   case'concha':if(Y<2.6){i.off=1;voar()}break;
   case'gota':if(Y<1.35){i.off=1;hurt()}break;
   case'chin':if(Y<1.35){i.off=1;hurt()}break;
   case'flor':if(Y<1.3&&G.vy<=0){i.off=1;i.keep=1;quica(i)}break;
   case'ferrao':if(Y<1.35){i.off=1;hurt()}break;
   case'pena':if(Y<2.4){i.off=1;strike('cocega')}break;
   case'anzol':if(Y>1.3){i.off=1;strike('pesca')}break;
   case'ring':i.off=1;G.rings++;SF.gold();burst(ix,1.2,0,12,'#ffd21f',4);if(G.rings>=5){G.rings=0;strike('torp')}break;
   case'clawg':if(Y<1.6){i.off=1;strike('launch')}break;
   case'trunk':if(Y<2){i.off=1;strike('climb')}break}}
 if(G.items.some(i=>i.off&&!i.keep))G.items=G.items.filter(i=>{if(i.off&&!i.keep){freeM(i);return false}if(i.d-G.dist<-9){freeM(i);return false}return true});
 if(G.mode=='run'&&G.ph==5&&!G.b)startBoss();
 if(G.b)boss(dt);else if(G.mode=='win'){G.wt+=dt;if(Math.random()<.6)burst((Math.random()-.5)*8,5.5,-2-Math.random()*5,3,CONF,3,.16);if(G.wt>2.6&&!G.wd){G.wd=1;G.won=1}}}
function chegou(){G.mode='win';G.wt=0;G.l=0;G.pw=0;G.boost=0;G.inv=0;G.hint=null;G.items.forEach(i=>{if(i.t=='goal'){i.d=G.dist+4.500}else i.off=1});SF.pw();SF.boom();big('CHEGOU!');if(!G.sim)say('Você conseguiu!')}
function power(){G.pw=[0,8,7,9,6,8,7,9,8,7,7,0,9,8][G.n];SF.pw();big(WD[G.n].pw);if(!G.sim)say(WD[G.n].pw);burst(G.x,1.2,0,30,CONF,8);if(PT[G.n]==2)for(let i=0;i<22;i++)spawn({t:'star',d:G.dist+10+i*4.6,l:Math.round(Math.sin(i*.55)),y:5.2})}
// ---------- chefões
const BM={dog:()=>makeDog(0),dog2:()=>makeDog(1),mosq:makeMosq,crab:makeCrab,dolph:makeDolph,eleph:makeEleph},BC={};
const BT={};
const bm=k=>BC[k]||(BC[k]=BM[k]());
function startBoss(){G.mode='boss';const k=['','dog','dog2','mosq','dolph','eleph','abelha','esq','gig','casc','tucu','','pom','manta'][G.n],hp=[0,4,3,5,3,3,3,3,3,3,4,0,4,3][G.n];G.pw=0;setBoss(k,hp);G.items=G.items.filter(i=>{if(i.d>G.end-26&&i.t!='mark'){freeM(i);return false}return true});G.gaps=new Set();big('CHEFÃO!');SF.boom();if(!G.sim)say(WD[G.n].tip);hud()}
function setBoss(k,hp){const m=bm(k);m.scale.setScalar(1);m.rotation.set(0,0,0);m.visible=true;S.add(m);if(m.armor)m.armor.forEach(a=>a.visible=true);if(m.crown){m.crown.visible=true;m.crown.position.set(0,1.38,0)}
 if(m.zera)m.zera();
 G.b={k,m,hp,max:hp,x:0,y:14,vy:0,z:ZB(k),l:0,st:'in',t:1.1,q:[{t:2.6,f(){}}],i:0,diz:0,hop:0,tr:0,claw:null,hurt:0,ang:0};}
const ZB=k=>k=='eleph'?-12.500:k=='gig'?-13:-11.500,flyer=b=>['mosq','dolph','casc','carpa','tucu','abelha','manta'].includes(b.k);
const mark=(l,c,life)=>{spawn({t:'mark',l,c,life,d:G.dist});c=='g'?SF.gold():SF.warn()};
const Q=(t,f)=>G.b.q.push({t,f});
const other=l=>{const o=[-1,0,1].filter(v=>v!=l);return o[Math.random()*2|0]};
const hintB=k=>{G.hint=k;G.hintT=1.6};
const toward=l=>l<G.l?'l':l>G.l?'r':null;
function plan(b){const h=b.max-b.hp,f=1-h*.12;b.i++;if(PL[b.k])PL[b.k](b,h,f);
 if(b.k=='dog'){for(let i=0;i<2+h;i++)Q(i?.62*f+.15:.5,()=>{b.hop=.35;const l=G.l;spawn({t:'bone',l,d:G.dist+10.500,y:.8,v:5+h});if(h>1)spawn({t:'bone',l:other(l),d:G.dist+14.500,y:.8,v:5+h});SF.shot()});
  let gl=0;Q(.9,()=>{gl=other(G.l);mark(gl,'g',1.9)});Q(.45,()=>{b.hop=.4;b.l=gl;spawn({t:'ball',l:gl,d:G.dist+10.500,y:.9,v:1});SF.shot();const s=toward(gl);if(s)hintB(s)});Q(1.5,()=>b.l=0)}
 if(b.k=='dog2'){for(let i=0;i<2;i++){Q(.5,()=>{b.l=G.l;b.st='aim';mark(b.l,'r',.85)});Q(.8*f+.05,()=>{b.st='dash';b.dv=-34;SF.whoosh()});Q(1.35,()=>{b.st='';b.z=-11.500;b.y=12;b.vy=0})}
  Q(.9,()=>{b.st='tonto';b.l=other(G.l);b.x=lx(b.l);b.diz=9;mark(b.l,'g',2.6);const s=toward(b.l);if(s)hintB(s)});Q(3.4,()=>{if(b.st=='tonto'){b.st='';b.diz=0;b.z=-11.500;b.y=8;b.vy=0}})}
 if(b.k=='mosq'){Q(.75*f,()=>{b.l=other(b.l)});Q(.45,()=>{spawn({t:'drop',l:b.l,d:G.dist+10.500,y:1,v:4+h*.6});SF.shot()});if(h>1)Q(.35,()=>spawn({t:'drop',l:G.l,d:G.dist+10.500,y:1,v:4}))}
 if(b.k=='crab'){let a,c;for(let i=0;i<1+Math.min(1,h);i++){Q(.6,()=>{a=G.l;c=other(a);mark(a,'r',.95);mark(c,'r',.95);b.st='aim'});Q(.95*f,()=>{b.claw={ls:[a,c],t:.5};b.st='';SF.boom();hit3(.35);for(const l of[a,c]){burst(lx(l),.3,0,14,PAL[3]);if(Math.abs(lx(l)-G.x)<1.2&&G.y<1.5)hurt()}})}
  let l;Q(.75,()=>{l=other(G.l);mark(l,'g',2);b.st='preso';b.pl=l;spawn({t:'clawg',l,d:G.dist+17,v:0});const s=toward(l);if(s)hintB(s)});Q(1.9,()=>b.st='')}
 if(b.k=='dolph'){let l=0,d;Q(.4,()=>{b.hop=.4;d=G.dist+15;for(let i=0;i<5;i++){const p=l;l=Math.max(-1,Math.min(1,l+[1,-1,-1,1,1][(i+b.i)%5]));if(l==p&&i%2)l=l>0?0:l<0?0:1;spawn({t:'ring',l,d:d+i*7.5,y:1.1});const u=[-1,0,1].filter(v=>v!=l);spawn({t:'urch',l:u[(i+h)%2],d:d+i*7.5+(h?0:2),y:1});if(h>1&&i%2)spawn({t:'urch',l:u[(i+h+1)%2],d:d+i*7.5,y:1})}});Q(3.6,()=>{b.st='aim';b.l=G.l;mark(G.l,'r',.9)});Q(.85,()=>{b.st='dash';b.dv=-34;SF.whoosh()});Q(1.3,()=>{b.st='';b.z=-11.500;b.y=9})}
 if(b.k=='eleph'){for(let i=0;i<2+Math.min(1,h);i++)Q(i?.95*f:.5,()=>{b.hop=.45;b.land=1});if(h)Q(.8,()=>{const l=G.l;spawn({t:'nut',l,d:G.dist+10.500,y:.6,v:5});spawn({t:'nut',l:other(l),d:G.dist+10.500,y:.6,v:5});SF.shot()});
  let l;Q(1.3,()=>{l=other(G.l);mark(l,'g',2.3);b.st='tromba';b.tl=l;const s=toward(l);if(s)hintB(s)});Q(.45,()=>spawn({t:'trunk',l,d:G.dist+15,v:0}));Q(1.9,()=>b.st='')}}
function boss(dt){const b=G.b;
 if(b.hurt>0)b.hurt-=dt;if(b.diz>0)b.diz-=dt;if(G.mode=='win'){winStep(dt);return}
 if(b.fuga){b.fuga-=dt;b.y+=(b.fuga>.9?9:-14)*dt;b.x+=5*dt;if(b.fuga<=0){S.remove(b.m);setBoss('carpa',3);G.b.y=-6;big('MAIS UM!');SF.boom();if(!G.sim)say('Agora a carpa gigante! Pule e agarre o anzol dourado!');hud()}return}
 if(b.cage){b.cage-=dt;b.y+=6*dt;b.z-=3*dt;if(b.cage<=0){S.remove(b.m);setBoss('crab',3);G.b.y=12;big('MAIS UM!');if(!G.sim)say('Agora o caranguejo! Pule na mola dourada!');hud()}return}
 if(!G.cin&&!G.luta&&!(G.hs>0)){const q=b.q[0];if(!q)plan(b);else{q.t-=dt;if(q.t<=0){b.q.shift();q.f()}}}
 const bz=ZB(b.k),fl=flyer(b);
 if(AT[b.k]&&AT[b.k](b,dt,bz)){}
 else if(b.st=='dash'){b.z-=b.dv*dt;b.x+=(lx(b.l)-b.x)*Math.min(1,dt*14);if(Math.abs(b.z)<1.8&&Math.abs(b.x-G.x)<1.5&&G.y<2.6)hurt();if(b.z>12){b.st='fora';b.z=30}}
 else if(b.st=='tonto'){b.z+=4.300*dt;if(b.z>-3.6&&b.z<.5&&Math.abs(G.x-b.x)<1.3&&!G.cin){if(G.y>.5)strike('stomp');else if(b.z>-2.4&&!b.bmp){b.bmp=1;G.vy=12;G.air=1;G.jn=0;G.y=.6;hit3(.2);SF.pop()}}if(b.z>-5.500&&!G.air&&Math.abs(G.x-b.x)<1.3)hintB('u');if(b.z>4){b.st='';b.bmp=0;b.diz=0;b.z=bz;b.y=9;b.vy=0}}
 else if(b.st!='fora'){if(b.st!='aim'){b.bmp=0}b.z+=(bz-b.z)*Math.min(1,dt*3);b.x+=(lx(b.k=='eleph'||b.k=='crab'?0:b.l)-b.x)*Math.min(1,dt*(b.k=='mosq'?7:4))}
 if(!fl){if(b.y>0||b.vy){b.vy-=34*dt;b.y+=b.vy*dt;if(b.y<=0){b.y=0;b.vy=0;hit3(.3);SF.boom();burst(b.x,.2,b.z+1,16,PAL[G.n],7,.2);if(b.land){b.land=0;spawn({t:'wave',d:G.dist-b.z-2.500,l:0,v:3.500+(b.max-b.hp)});if(!G.air)hintB('u')}}}if(b.hop>0&&b.y<=0){b.vy=b.k=='eleph'?11:8;b.y=.01;b.hop=0}}
 else{const ty={mosq:2.4,casc:1.3,abelha:2.3,manta:2.7}[b.k]||1.7;b.y+=(ty-b.y)*Math.min(1,dt*3)}
 if(b.claw){b.claw.t-=dt;if(b.claw.t<=0)b.claw=null}}
function mosqHit(){const b=G.b;if(b.cage||b.st=='in'&&b.y>6)return;b.hp--;b.hurt=.35;SF.pop();burst(b.x,b.y+.6,b.z,14,CONF);count();hud();if(b.hp<=0){b.cage=1.8;b.q=[];SF.pw();G.items.forEach(i=>{if(i.t=='drop')i.off=1})}}
const count=()=>{if(!G.sim)say(NUM[G.b.max-G.b.hp])};
function strike(k){G.items.forEach(i=>{if(!['star','bub'].includes(i.t))i.off=1});G.cin={k,t:0,d:{kick:.55,stomp:.75,launch:1.15,torp:1,climb:1.5,rabo:1.7,cocega:1.7,barriga:.8,pesca:1.35,puxao:1.3,rodeio:2.2,amor:1.9,manobra:2.5}[k],x:G.x,y:G.y,done:0};G.b.q=[];G.hint=null;G.sl=0;if(k=='kick'){SF.boom();G.hs=.06;spawn({t:'ball',d:G.dist+1,x:G.x,y:1,v:0,fly:1})}else SF.whoosh();if(k=='launch')SF.spring();if(k=='cocega'){[0,1,2,3,4,5].forEach(i=>setTimeout(()=>tone(300+i%2*140,240+i%2*140,.12,'triangle',.1),i*170));if(!G.sim)say('Ha ha ha! Cócegas não!')}}
function cine(dt){const c=G.cin,b=G.b;c.t+=dt;const u=Math.min(1,c.t/c.d),hy=b.m.top,sm=u*u*(3-2*u);G.air=1;c.z=0;
 if(c.k=='kick'){G.y=Math.sin(u*PI)*1.2;G.x=c.x}
 if(c.k=='stomp'){G.x+=(b.x-G.x)*Math.min(1,dt*10);G.y=c.y+(hy+.6-c.y)*Math.sin(Math.min(1,u*1.05)*PI*.5)+Math.sin(u*PI)*2;c.z=(b.z+.4)*sm;G.flip=.45*(1-u)}
 if(c.k=='launch'||c.k=='torp'){const top=c.k=='launch'?7:.6;G.x=c.x+(b.x-c.x)*sm;G.y=c.y+(hy*(c.k=='launch'?.95:.35)-c.y)*sm+Math.sin(u*PI)*top;c.z=(b.z+1.2)*(c.k=='torp'?u*u:sm)}
 if(c.k=='climb'){if(u<.55){const v=u/.55;G.x=c.x+(b.x-c.x)*v;c.z=-9*v;G.y=.3+v*v*3.4}else{const v=(u-.55)/.45;G.x=b.x;c.z=-9-3*v;G.y=3.8+(hy-3.8)*v+Math.sin(v*PI)*4.500;G.flip=.45*(1-v)}}
 if(CN[c.k])CN[c.k](c,u,b,dt);
 if(u>=1&&!c.done){c.done=1;G.items.forEach(i=>{if(i.fly)i.off=1});bossHit(c)}
 if(c.done){c.r=(c.r||0)+dt;const v=Math.min(1,c.r/.55);if(c.k!='kick'){G.y=c.hy0+Math.sin(v*PI*.5)*2-v*v*(c.hy0+1);c.z=c.z0*(1-v);G.x+=(lx(G.l)-G.x)*Math.min(1,dt*8);G.flip=.45*(1-v)}if(v>=1){G.cin=null;G.y=Math.max(0,c.k=='kick'?0:G.y);G.vy=-2;G.inv=Math.max(G.inv,.8);if(b.hp<=0){if(b.k=='casc'){b.fuga=1.7;b.q=[]}else win()}}}else{c.hy0=G.y;c.z0=c.z}}
function bossHit(c){const b=G.b;b.hp--;b.hurt=b.k=='pom'?0:.9;b.diz=b.k=='pom'?0:1.3;b.st='';b.q=[{t:1.5,f(){}}];G.hs=.12;hit3(.7);SF.boom();SF.pw();burst(b.x,b.m.top*.7,b.z+1,46,CONF,11,.24);big(b.k=='pom'?'AU AU!':b.k=='manta'?'UHUU!':['','POW!','BUM!','TUM!'][1+(b.hp%3)]);count();hud();
 if(b.m.armor&&b.m.armor[b.hp]){const a=b.m.armor[b.hp];a.visible=false;burst(b.x,3,b.z,26,['#6a27c9','#ffc21a'],9,.3)}if(b.k=='eleph'&&b.hp<=0)b.crownFly=1}
function win(){G.mode='win';G.wt=0;G.hint=null;G.items.forEach(i=>{if(!i.m||i.t!='star')i.off=1});SF.pw();big('VITÓRIA!');if(!G.sim)say('Você venceu!');G.b.st='';G.b.l=0;G.l=0}
function winStep(dt){const b=G.b;G.wt+=dt;b.y+=((flyer(b)?1.7:Math.abs(Math.sin(G.wt*6))*.7)-b.y)*Math.min(1,dt*9);b.z+=((b.k=='gig'?-13:-5.500)-b.z)*Math.min(1,dt*2.500);b.x+=((b.k=='mosq'?0:b.k=='gig'?3.6:2.8)-b.x)*Math.min(1,dt*2.500);if(Math.random()<.5)burst((Math.random()-.5)*8,6,-3-Math.random()*5,3,CONF,3,.16);if(G.wt>3.6&&!G.wd){G.wd=1;G.won=1}}
// ---------- animação
let lastT=0,VZ=0;const camP=new V.Vector3(0,5,9),camL=new V.Vector3();
function poseHero(dt,T){const h=hero,air=G.air&&G.y>.05,sp=G.sp/12,sea=G.n==4,c=G.cin,ph=G.dist*1.05;VZ=c?c.z||0:0;h.position.set(G.x,G.y,VZ);h.visible=!(G.inv>0&&G.inv<50&&!c&&G.mode!='win'&&Math.sin(T*38)>.35);
 let aL=0,aR=0,lL=0,lR=0,fL=-.2,fR=-.2,aLz=-.18,aRz=.18,bx=.16,by=0,fa=-.5,cape=.55,pit=0;const s=Math.sin(ph),co=Math.cos(ph);
 if(G.mode=='win'){const w=Math.sin(T*8);h.rotation.y+=(0-h.rotation.y)*Math.min(1,dt*7);aRz=2.6+w*.25;aLz=-2.6+w*.25;by=Math.abs(w)*.16;bx=0;cape=.18;fa=-.2;lL=w*.3;lR=-w*.3}
 else{h.rotation.y=PI;const jet=G.pw>0&&PT[G.n]==2,rd=G.ph==3,fly=c&&c.k!='kick'&&c.k!='puxao'&&c.k!='amor'||jet||(sea&&!rd);
  if(fly){pit=c&&c.k=='climb'&&c.t/c.d<.55?.5:sea&&!c?.75:1.05;aR=-2.9;aL=.5;aLz=-.3;lL=.25+s*.35*(sea?1:.3);lR=.25-s*.35*(sea?1:.3);cape=.22;fa=-.1;by=sea?.15+Math.sin(T*3)*.08:0;if(c&&c.k=='climb'&&c.t/c.d<.55){lL=s*1.1;lR=-s*1.1;aR=s;aL=-s}}
  else if(rd){const w=Math.sin(T*3);aLz=-1.15+w*.15;aRz=1.15+w*.15;lL=-.35;lR=.3;fL=.35;fR=.35;fa=-.25;bx=.22;by=-.05;cape=.8;if(G.sl>0&&!air){bx=1.1;by=-.3;lL=-1.1;lR=-1.1;fL=fR=1.7;aLz=-.4;aRz=.4}else if(air){aLz=-1.9;aRz=1.9;lL=lR=-.6;fL=fR=1}}
  else if(G.sl>0&&!air){pit=-.8;by=-.25;lL=-.5;lR=-.25;aL=aR=.8;cape=.3}
  else if(air){aR=-2.7;aL=.6;lL=-1;lR=.45;fL=1.3;fR=.7;cape=.35+Math.max(0,-G.vy*.03);bx=.05}
  else{aL=s*1.15;aR=-s*1.15;lL=-s*1.05;lR=s*1.05;fL=.25+Math.max(0,co)*1.3;fR=.25+Math.max(0,-co)*1.3;fa=-1.35;by=Math.abs(co)*.12;bx=.2;cape=.75}
  h.rotation.z=(h.rotation.z||0)+(((lx(G.l)-G.x)*-.14)-h.rotation.z)*Math.min(1,dt*14)}
 const k=Math.min(1,dt*18),L=(o,p,v)=>o.rotation[p]+=(v-o.rotation[p])*k;
 h.rotation.x=G.mode=='win'?0:-0;h.body.rotation.x=0;const pv=h.pv||(h.pv=0);h.pv+=(pit-pv)*Math.min(1,dt*10);h.rotation.x=-h.pv*(G.mode=='win'?0:1)*-1*-1;if(G.flip>0)h.rotation.x-=(1-G.flip/.45)*PI*2;
 if(Math.abs(h.pv)>.05||G.flip>0){h.position.y+=.55*Math.min(1,Math.abs(h.pv))*(h.pv>0?1:.2)}
 if(rideM){const y0=[0,.32,.5,.42,.62,.4,.55,.42,.45,.45,.55,0,.98,.62][G.n];h.position.y+=G.mode=='win'?0:y0;if(rideM.anima)rideM.anima(T,air);rideM.position.set(G.x,G.y+Math.abs(Math.sin(T*18))*.03,G.mode=='win'?99:0);rideM.rotation.set(air&&G.mode!='win'?.18:0,0,(lx(G.l)-G.x)*-.12);if(G.flip>0)rideM.rotation.x-=(1-G.flip/.45)*PI*2}
 L(h.aL,'x',aL);L(h.aR,'x',aR);L(h.aL,'z',aLz);L(h.aR,'z',aRz);L(h.aL.f,'x',fa);L(h.aR.f,'x',fa);L(h.lL,'x',lL);L(h.lR,'x',lR);L(h.lL.f,'x',fL);L(h.lR.f,'x',fR);L(h.body,'x',bx);
 h.body.position.y=.62+by;h.head.rotation.x=-bx*.6-Math.max(0,h.pv)*.75;h.head.rotation.z=Math.sin(ph)*.05;const sq=G.land>0?1-Math.sin(G.land/.15*PI)*.16:1;h.mg=(h.mg||1)+((G.pw>0&&PT[G.n]==8?2.1:1)-(h.mg||1))*Math.min(1,dt*7);const hm=1.12*h.mg;h.scale.set(hm*(2-sq),hm*sq,hm*(2-sq));capeWave(h,T,cape);
 if(G.boost>0||(G.pw>0&&[2,4].includes(PT[G.n]))||(c&&c.k!='kick'))burst(G.x+(Math.random()-.5)*.5,G.y+.5,VZ+.6,1,PT[G.n]==2&&G.pw>0?['#ffb02e','#ff5a1f']:['#8ff6ff','#ffd21f'],1.500,.16)}
function poseBoss(T,dt){const b=G.b;if(!b){if(pool.dz)pool.dz.visible=false;return}const m=b.m,h=b.hurt>0?Math.sin(T*50)*.12:0,dz=b.diz>0||b.st=='tonto';m.position.set(b.x+h,b.y,b.z);m.visible=b.st!='fora';const w=G.mode=='win',aim=b.st=='aim';
 const sq=aim?.84+Math.sin(T*40)*.02:dz?.92+Math.sin(T*9)*.04:1+Math.sin(T*6)*.02,pf=w?1:1;m.scale.set(pf*(2-sq),pf*sq,pf*(2-sq));m.rotation.z=dz?Math.sin(T*5)*.12:w?Math.sin(T*7)*.08:0;m.rotation.y=dz?Math.sin(T*3)*.25:Math.sin(T*1.7)*.07;
 if(m.anima)m.anima(b,T,dt,{w,dz,aim});
 const rn=Math.sin(T*(b.st=='dash'?24:15));
 if(m.legs)m.legs.forEach((l,i)=>l.rotation.x=(w||dz?0:rn*(i%3?.7:-.7)*(m.trunk?.55:1)));
 if(m.tail&&!m.fins&&!m.anima)m.tail.rotation.z=Math.sin(T*(w?20:11))*.6;if(m.ears)m.ears.forEach((e,i)=>{const s=i?1:-1;if(m.trunk)e.rotation.y=s*(.25+Math.sin(T*5)*.25);else e.rotation.z=s*(.15+Math.abs(Math.sin(T*8))*.3)});
 if(m.head)m.head.rotation.x=aim?.3:Math.sin(T*7)*.04;
 if(m.wings){m.b.rotation.x=.1;m.wings.forEach((g,i)=>g.rotation.z=(i?1:-1)*Math.sin(T*70)*.6);m.position.y+=Math.sin(T*4)*.3;if(b.cage){m.scale.setScalar(Math.max(.4,b.cage/1.8));m.rotation.y=T*8;if(!b.bb){b.bb=new V.Mesh(SPH(),MAT.glass)}m.add(b.bb);b.bb.scale.setScalar(2.4)}else if(b.bb){m.remove(b.bb);b.bb=null}}
 if(m.fins){m.b.rotation.x=Math.sin(T*6)*.1;m.tail.rotation.x=Math.sin(T*(b.st=='dash'?26:9))*.45;m.position.y+=Math.sin(T*3)*.25;m.fins.forEach((f,i)=>f.rotation.z=(i?-1:1)*(.2+Math.sin(T*6)*.25))}
 if(m.claws)m.claws.forEach((c,i)=>{const s=i?1:-1;let tx=2.4*s,ty=2.6+Math.sin(T*5+i)*.2+(aim?2.4:0),tz=.6,rx=0;if(b.claw&&b.claw.ls){const l=[...b.claw.ls].sort((x,y)=>x-y)[i];tx=lx(l)-b.x;ty=.7;tz=-b.z-1.500;rx=1.3}c.position.x+=(tx-c.position.x)*.35;c.position.y+=(ty-c.position.y)*.35;c.position.z+=(tz-c.position.z)*.35;c.rotation.x+=(rx-c.rotation.x)*.3;c.rotation.z=Math.sin(T*6+i)*.1;const a=m.arms[i],x0=1.5*s,y0=1.4,z0=.3,dx=c.position.x-x0,dy=c.position.y-.4-y0,dq=c.position.z-z0,L=Math.hypot(dx,dy,dq);a.position.set(x0+dx/2,y0+dy/2,z0+dq/2);a.scale.set(1,L/1.25,1);a.quaternion.setFromUnitVectors(_v.set(0,1,0),_p.set(dx/L,dy/L,dq/L))});
 if(m.trunk){const on=b.st=='tromba'||(G.cin&&G.cin.k=='climb'&&!G.cin.done);b.tr+=((on?1:0)-b.tr)*Math.min(1,dt*6);trunkPose(m,b.tr,lx(b.tl||0)-b.x);if(b.crownFly){m.crown.position.y+=dt*9;m.crown.rotation.x+=dt*8;if(m.crown.position.y>14)m.crown.visible=false}else m.crown.rotation.x=0}
 if(dz||w){const g=pool.dz||(pool.dz=(()=>{const g=grp();for(let i=0;i<5;i++){const s=new V.Mesh(STAR(.42,.14),MAT.gold);s.position.set(Math.cos(i*1.257)*1.5,0,Math.sin(i*1.257)*1.5);g.add(s)}return g})());g.visible=dz;if(!g.parent)S.add(g);g.position.set(b.x,b.y+m.top*sq+.5,b.z+.5);g.rotation.y=T*5}else if(pool.dz)pool.dz.visible=false}
function poseItems(T){for(const i of G.items){const rel=i.d-G.dist;if(i.t!='mark'&&rel>85){continue}if(i.off&&!i.keep)continue;if(!i.m)i.m=getM(i,G.n);const m=i.m,x=i.x??lx(i.l);m.position.set(x,i.y,-rel);
 switch(i.t){case'star':m.rotation.y=Math.sin(T*3+i.d*.25)*.9;break;case'cap':m.rotation.y=T*2.500;m.position.y=1.3+Math.sin(T*4)*.2;break;case'gift':m.rotation.y=T*2.200;m.position.y=i.y+Math.sin(T*4)*.15;m.scale.setScalar(1.15);break;case'roll':m.rotation.x=T*8;break;case'heart':m.rotation.y=T*3;m.position.y=1.2+Math.sin(T*4)*.15;m.scale.setScalar(1.3);break;case'foe':m.position.y=Math.abs(Math.sin(T*7+i.d))*.25;m.rotation.z=Math.sin(T*7+i.d)*.12;break;case'saw':m.position.x=Math.sin(G.t*2.1+i.ph)*LW;m.rotation.z=T*5;m.position.y=1;break;case'bone':m.rotation.z=T*13;m.position.y=.9;break;case'nut':case'drop':case'urch':m.rotation.z=T*5;m.position.y=.9;break;case'ball':m.rotation.x=T*9;if(i.fly){const c=G.cin;if(c){const u=Math.min(1,c.t/c.d);m.position.set(c.x+(G.b.x-c.x)*u,1+(2.6-1)*u+Math.sin(u*PI)*1.8,G.b.z*u)}}else m.position.y=.95+Math.abs(Math.sin(T*8))*.5;break;case'raio':m.rotation.y=T*4;m.position.y=1.1+Math.sin(T*6)*.15;break;case'concha':m.rotation.y=Math.sin(T*3)*.7;m.position.y=1.05+Math.sin(T*5)*.15;break;case'gota':m.scale.set(1+Math.sin(T*16)*.09,1-Math.sin(T*16)*.09,1);m.position.y=.9;break;case'aro':m.rotation.z=T*1.5;m.scale.setScalar(i.pg?1+i.pg*2:1+Math.sin(T*7)*.05);break;case'petisco':m.rotation.y=T*2.500;m.position.y=1.1+Math.sin(T*5)*.15;break;case'chin':m.rotation.y=T*9;m.rotation.z=T*3;m.position.y=.9;break;case'flor':m.scale.setScalar(1+Math.sin(T*9)*.06);break;case'ferrao':m.rotation.z=T*11;m.position.y=.95;break;case'vara':m.rotation.y=T*2.500;m.position.y=.9+Math.sin(T*5)*.15;break;case'pena':m.rotation.z=Math.sin(T*9)*.4;m.position.y=1.2;break;case'anzol':m.position.y=0;m.rotation.z=Math.sin(T*3)*.08;break;case'ring':m.rotation.y=Math.sin(T*3+i.d)*.35;break;case'wave':m.scale.set(1,1+Math.sin(T*22)*.15,1);break;case'mark':m.position.z=0;break;case'bub':m.position.y=i.y;break}}
 MRED.opacity=.4+Math.sin(T*22)*.25;MGOLD.opacity=.55+Math.sin(T*14)*.2}
function camera3(dt,T){const pt=innerWidth<innerHeight,w=G.mode=='win',b=G.mode=='boss',c=G.cin;let px=G.x*.72,py=(pt?4.7:4.1)+G.y*.42,pz=pt?8.6:7.6,tx=G.x*.62,ty=1.5+G.y*.45,tz=-7;
 if(b){py+=.5;pz+=.6;ty+=pt?1:.6;tz=-9;if(G.b&&G.b.k=='gig'){ty+=pt?2:1.5;pz+=pt?1.8:1.2}}if(G.pw>0&&PT[G.n]==8){pz+=2.6;py+=1.2}if(c&&c.k!='kick'){pz+=VZ*.55;px=c.k=='rodeio'||c.k=='amor'||c.k=='manobra'?G.x*.5:G.x+3*Math.sin(Math.min(1,c.t/c.d)*PI);tz=VZ-4;ty=G.y+.5}if(G.luta&&G.luta.voo){py=4.9+G.y*.62;pz+=1.3;ty=.9+G.y*.68;px=G.x*.6}if(w){const a=Math.min(1,G.wt/1.2);px=G.x*.2+Math.sin(G.wt*.5)*1.2+.6;py=2.4;pz=6.8;tx=(G.b?1.1:0)*a;if(G.b&&G.b.k=='gig')ty+=0;ty=(pt?.6:1.1)+(G.b&&G.b.k=='gig'?1.6:0);tz=-2;if(G.b&&G.b.k=='pom'){tx=0;pz=8.2;py=2.7}}
 const k=Math.min(1,dt*(w?3:9));camP.x+=(px-camP.x)*k;camP.y+=(py-camP.y)*k;camP.z+=(pz-camP.z)*k;camL.x+=(tx-camL.x)*k;camL.y+=(ty-camL.y)*k;camL.z+=(tz-camL.z)*k;
 const s=G.shake>0?G.shake*.35:0;cam.position.set(camP.x+Math.sin(T*61)*s,camP.y+Math.sin(T*47)*s,camP.z);cam.lookAt(camL);cam.rotateZ((G.x-lx(G.l))*.012);
 const f=(pt?70:54)+(G.boost>0||(G.pw>0&&[2,4].includes(PT[G.n]))?9:0);if(Math.abs(cam.fov-f)>.1){cam.fov+=(f-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix()}
 BU.uC.value+=((G.mode=='run'?Math.sin(G.dist*.011)*.0016:0)-BU.uC.value)*Math.min(1,dt)}
// ---------- HUD
const HT=f=>`<svg viewBox="0 0 24 24"><path d="M12 21C-2 11 4 3 8.500 3 11 3 12 5.500 12 5.500S13 3 15.500 3C20 3 26 11 12 21z" fill="${f?'#ff3347':'#0a1f5c99'}" stroke="#fff" stroke-width="2"/></svg>`;
const GI=f=>`<svg viewBox="0 0 24 24"><path d="M4 11h16v10H4zM3 7h18v5H3zM12 7C6 7 6 2 9 2s3 5 3 5 0-5 3-5 3 5-3 5z" fill="${f?'#ff3f8e':'#0a1f5c99'}" stroke="#fff" stroke-width="1.800" stroke-linejoin="round"/><path d="M12 7v14" stroke="${f?'#ffe14d':'#fff8'}" stroke-width="3"/></svg>`;
function hudS(){if(!G.sim)$('sn').textContent=G.stars}
function hud(){if(G.sim)return;$('hearts').innerHTML=[0,1,2,3,4].map(i=>HT(i<G.hp)).join('');hudS();const b=G.b;$('bar').style.display=b?'none':'';$('hp').style.display=b?'flex':'none';if(b)$('hp').innerHTML=Array.from({length:b.max},(_,i)=>`<b class="${(b.k=='pom'?i<b.max-b.hp:i<b.hp)?'f':''}"></b>`).join('');$('gf').innerHTML=G.ph<5?[0,1,2].map(i=>GI(G.gf>>i&1)).join(''):''}
function big(t){if(G.sim)return;const e=$('big');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
let hk='';function hudTick(){if(G.mode=='run'){const u=Math.min(1,G.dist/G.end)*100;$('bar').children[0].style.width=u+'%';$('bar').querySelector('.me').style.left=u+'%'}$('fl').style.opacity=G.fl>0?G.fl:0;const k=G.hint&&G.hint!='s'?G.hint:'';if(k!=hk){hk=k;$('hint').className=k?'on '+k:''}}
// dicas de gesto: só na primeira vez de cada obstáculo no ano 1
function tutor(dt){if(G.hintT>0){G.hintT-=dt;if(G.hintT<=0)G.hint=null}G.ts=1;if(G.n!=1||G.ph>1||G.mode!='run')return;for(const i of G.items){const rel=i.d-G.dist;if(rel<0||rel>12||i.off)continue;const k={low:'u',bar:'d',wall:'s'}[i.t];if(!k||G.seen[k]||i.l!=G.l)continue;let q=k;if(k=='s'){q=[-1,1].map(s=>G.l+s).find(l=>Math.abs(l)<2&&!G.items.some(o=>o.t=='wall'&&o.l==l&&Math.abs(o.d-i.d)<3));q=q<G.l?'l':'r'}if(rel<9.500){if(!G.tk||G.tk!=i){G.tk=i;G.hint=q;G.hintT=9;G.act=null;say({u:'Deslize para cima para pular!',d:'Deslize para baixo para escorregar!',l:'Deslize para o lado!',r:'Deslize para o lado!'}[q])}if(G.act==q||(q=='u'&&G.air)){G.seen[k]=1;G.hint=null}else G.ts=rel<7?.12:.5}break}}
// ---------- telas
const show=id=>{for(const s of['title','worlds','mapa','pop'])$(s).classList.toggle('on',s==id);run=id=='';$('hud').classList.toggle('on',run||id=='pop'&&!!G&&G.mode!='win');if($('quiz'))$('quiz').classList.toggle('on',run&&!!G&&!!G.pesca&&G.pesca.st=='quiz');$('top').classList.toggle('on',run);p0=null};
const IC={map:'<path fill="#0a1f5c" d="M2 5l6-2.500 8 3 6-2.500v16l-6 2.500-8-3-6 2.500z"/><path d="M8 3v15M16 6v15" stroke="#fff" stroke-width="1.500"/>',go:'<path fill="#0a1f5c" d="M6 3v18l15-9z"/>',home:'<path fill="#0a1f5c" d="M3 11 12 3l9 8h-2v10h-5v-6h-4v6H5V11z"/>',again:'<path d="M20 12a8 8 0 1 1-3-6.200M20 2v5h-5" stroke="#0a1f5c" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',blow:'<path d="M2 9h12a3 3 0 1 0-3-3M2 14h16a3 3 0 1 1-3 3M2 19h7" stroke="#0a1f5c" stroke-width="3" fill="none" stroke-linecap="round"/>'};
function pop(html,btns,talk){$('box').innerHTML=html;for(const[t,f,i]of btns){const b=document.createElement('button');b.className='go';b.setAttribute('aria-label',t);b.innerHTML='<svg viewBox="0 0 24 24">'+IC[i]+'</svg>';b.onclick=f;$('box').append(b)}if(talk)say(talk);show('pop')}
function worlds(){clearG();if(rideM){S.remove(rideM);rideM=null}G=null;$('list').innerHTML=WD.slice(1).map((w,i)=>!w?`<button class="w lk sp" data-n="${i+1}" aria-label="Ano ${i+1}: surpresa"><span class="lil">${i+1}</span><span class="lil q">?</span></button>`:`<button class="w ${aberto(i+1)?'':'lk'}" data-n="${i+1}" aria-label="Ano ${i+1}: ${w.n}" style="background-image:url(img/bg${i+1}.webp)"><span class="lil">${i+1}</span>${aberto(i+1)?'':LOCK}${done(i+1)>=5?'<svg class="st" viewBox="0 0 24 24"><path fill="#ffd21f" stroke="#fff" stroke-width="1.500" d="m12 2 3 6.500 7 .8-5.200 4.800L18.200 21 12 17.500 5.800 21l1.400-6.900L2 9.300l7-.8z"/></svg>':''}<span class="cds ${done(i+1)>=5?'done':''}">${'<u></u>'.repeat(i+1)}</span>${w.img.map((s,j)=>`<img src="img/${s}.webp" alt="" class="${j?'two':''}">`).join('')}</button>`).join('');show('worlds')}
$('list').onclick=e=>{const b=e.target.closest('.w');if(!b)return;const n=+b.dataset.n;if(!WD[n]){trancado(b);say('Surpresa! Esse mundo está chegando!');return}if(aberto(n)){mapa(n);say('Ano '+NUM[n]+'!')}else trancado(b)};
const LOCK='<svg class="lock" viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="#fff" stroke-width="3"/><rect x="4" y="10" width="16" height="12" rx="3" fill="#ffd21f" stroke="#fff" stroke-width="1.500"/><circle cx="12" cy="15" r="1.900" fill="#0a1f5c"/><path d="M12 15v4" stroke="#0a1f5c" stroke-width="2"/></svg>';
const trancado=b=>{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');tone(220,150,.25,'triangle',.1);say('Ainda está trancado! Termine a fase anterior.')};
const PTS=[[26,84],[70,69],[29,53],[71,38],[45,18]];let mn=1;
function mapa(n,novo){clearG();if(rideM){S.remove(rideM);rideM=null}G=null;mn=n;const f=done(n),cur=Math.min(5,f+1),w=WD[n],P=PTS.map(p=>p.join(' ')),d=`M${P[0]}C26 74 72 80 70 69S28 64 29 53 72 49 71 38 66 24 45 18`;
 $('mapa').style.backgroundImage=`url(img/bg${n}.webp)`;$('mp').innerHTML=`<svg class="rt" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${d}" class="r1"/><path d="${d}" class="r2"/></svg>`+PTS.map(([x,y],i)=>{const k=i+1,ok=k<=f+1,g=gm(n,k);return`<button class="nd ${k==5?'bs':''} ${ok?'':'lk'} ${k<=f?'ok':''} ${k==cur?'cur':''} ${novo==k?'novo':''}" style="left:${x}%;top:${y}%" data-k="${k}" aria-label="${k==5?'Chefão':'Fase '+k}${ok?'':', trancada'}">${k==5?`<img src="img/${w.img[0]}.webp" alt="">`:`<b>${k}</b>`}${ok?'':LOCK}${k<5&&ok?`<span class="g3">${[0,1,2].map(j=>GI(g>>j&1)).join('')}</span>`:''}</button>`}).join('')+`<img class="eu" src="img/idle.webp" alt="" style="left:${PTS[cur-1][0]}%;top:${PTS[cur-1][1]}%">`;$('mt').textContent=n;show('mapa')}
$('mp').onclick=e=>{const b=e.target.closest('.nd');if(!b)return;const k=+b.dataset.k;if(k<=done(mn)+1)start(mn,k);else trancado(b)};
$('mv').onclick=worlds;
function start(n,ph=1){enter(n,ph);camP.set(0,3,7);show('');if(ph<5){big('FASE '+ph);const t=n==11?FP[ph]:ph==3?FN[3][n]:FN[ph];say('Fase '+NUM[ph]+'! '+t)}}
function over(){pop('<h2>Quase!</h2>',[['Tentar de novo',()=>{G.hp=5;G.inv=2.5;G.over=0;hud();show('')},'again'],['Mapa',()=>mapa(G.n),'map']],'Quase! Vamos de novo?')}
const lg=(c,x,y,x2,y2,a,b)=>{const g=c.createLinearGradient(x,y,x2,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function passou(){const n=G.n,k=G.ph,key='g'+n+'-'+k;save[key]=(save[key]||0)|G.gf;save['f'+n]=Math.max(save['f'+n]||0,k);store();const c=[0,1,2].filter(i=>G.gf>>i&1).length;pop(`<div class="gg">${[0,1,2].map(i=>GI(G.gf>>i&1)).join('')}</div>`,[[k==4?'Chefão':'Próxima fase',()=>{mapa(n,k+1);tone(500,1000,.3,'triangle',.1);setTimeout(()=>{if(!run&&$('mapa').classList.contains('on')&&mn==n)start(n,k+1)},1700)},'go'],['Mapa',()=>mapa(n,k+1),'map']],(c==3?'Uau! Pegou todos os presentes!':c?'Você pegou '+(c==1?'um presente':'dois presentes')+'!':'Muito bem!')+(k==4?' O chefão está esperando!':' Fase '+NUM[k+1]+' liberada!'))}
function won(){if(G.ph<5){passou();return}const n=G.n,s=G.stars;let out=0;const cakeD=()=>{const c=$('cake').getContext('2d'),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,320,200);c.fillStyle=lg(c,0,95,0,200,'#ffc2dc','#f07bb0');rr(50,110,220,80,14);c.fill();c.fillStyle='#fff';rr(50,104,220,26,13);c.fill();for(let i=0;i<8;i++){c.beginPath();c.arc(66+i*27,128,12+i%3*3,0,7);c.fill()}for(let i=0;i<n;i++){const x=160+(i-(n-1)/2)*Math.min(38,205/n);c.fillStyle='#fff';rr(x-10,58,20,50,5);c.fill();c.save();c.clip();c.strokeStyle=CONF[i%5];c.lineWidth=8;for(let q=-20;q<80;q+=20){c.beginPath();c.moveTo(x-13,108-q);c.lineTo(x+13,94-q);c.stroke()}c.restore();c.strokeStyle='#333';c.lineWidth=3;c.beginPath();c.moveTo(x,58);c.lineTo(x,50);c.stroke();if(i>=out){c.fillStyle='#ffd21f55';c.beginPath();c.arc(x,38,24,0,7);c.fill();c.fillStyle='#ff9d1f';c.beginPath();c.ellipse(x,38,8,15,0,0,7);c.fill();c.fillStyle='#fff3a0';c.beginPath();c.ellipse(x,42,4,8,0,0,7);c.fill()}}};
 const end=()=>{save[n]=Math.max(save[n]||0,s,1);save['f'+n]=5;store();SF.pw();const nx=depois(n),t=!nx?'Você venceu todos os mundos!':(n==1?'Um ano completo!':NUM[n][0].toUpperCase()+NUM[n].slice(1)+' anos completos!');pop(`<h2>${t}</h2>`,!nx?[['Outro ano',worlds,'home']]:[['Próximo ano',()=>mapa(nx,1),'go'],['Outro ano',worlds,'home']],t+' Parabéns, Miguel!')};
 const blow=()=>{if(out>=n)return;out++;tone(400+out*120,400+out*120,.3,'triangle',.12);say(NUM[out]);cakeD();if(out==n)setTimeout(end,1000)};
 pop('<canvas id="cake" width="640" height="400"></canvas>',[['Soprar',blow,'blow']],'Sopre as velinhas!');$('cake').onclick=blow;cakeD()}
let hold=0;const lg0=document.querySelector('#title h1');lg0.addEventListener('pointerdown',()=>{hold=setTimeout(()=>{for(const i of ORD)save['f'+i]=Math.max(save['f'+i]||0,4);store();SF.pw();say('Todas as fases liberadas!');lg0.style.color='#7dff9a'},3000)});for(const e of['pointerup','pointercancel','pointerleave'])lg0.addEventListener(e,()=>clearTimeout(hold));
$('play').onclick=()=>{worlds();say('Escolha um ano!')};
$('snd').onclick=()=>{muted=!muted;if(muted)say('');$('wave').style.display=muted?'none':''};
const pausa=()=>{if(G&&run&&G.mode!='win')pop('<h2>Pausa</h2>',[['Continuar',()=>show(''),'go'],['Mapa',()=>mapa(G.n),'map']])};
$('pause').onclick=pausa;document.addEventListener('visibilitychange',()=>{if(document.hidden)pausa()});
// ---------- laço
let slow=0,fr=0;
function frame(dt,T){
 if(!G){ // vitrine da abertura
  if(!trk||trk.parent!=world||frame.n!=1){buildWorld(1,1);frame.n=1;hero.helm.visible=hero.ring.visible=false}drawWorld(T*5,T,null);hero.visible=true;hero.position.set(0,Math.abs(Math.sin(T*5))*.12,0);hero.rotation.set(0,Math.sin(T*.8)*.35,0);hero.scale.setScalar(1.12);hero.pv=0;const w=Math.sin(T*7);hero.aR.rotation.set(0,0,2.55+w*.25);hero.aL.rotation.set(0,0,-.55);hero.aL.f.rotation.x=0;hero.aR.f.rotation.x=0;for(const l of[hero.lL,hero.lR]){l.rotation.x=0;l.f.rotation.x=0}hero.body.rotation.x=0;hero.body.position.y=.62;hero.head.rotation.set(0,0,w*.06);capeWave(hero,T,.3);
  frame.b=frame.b||[['dog',-2.500,-6.500],['eleph',2.9,-11],['crab',-3.9,-17],['dolph',.9,-13]].map(([k,x,z])=>({m:bm(k),k,x,z}));for(const q of frame.b){if(!q.m.parent)S.add(q.m);q.m.visible=true;q.m.scale.setScalar(q.k=='dolph'?.7:.62);q.m.position.set(q.x,q.k=='dolph'?4.2+Math.sin(T*2)*.3:Math.abs(Math.sin(T*4+q.x))*.3,q.z);q.m.rotation.set(0,-q.x*.06,Math.sin(T*3+q.x)*.05);if(q.m.trunk)trunkPose(q.m,.1,1);if(q.m.arms)q.m.arms.forEach((a,i)=>{const s=i?1:-1;q.m.claws[i].position.set(2.4*s,2.7+Math.sin(T*4+i)*.2,.6);q.m.claws[i].rotation.set(0,0,0);a.position.set(1.95*s,1.8,.45);a.scale.set(1,.7,1);a.rotation.set(0,0,-.6*s)})}
  const pt=innerWidth<innerHeight;cam.position.set(.3,1.9,pt?6.4:5.6);cam.lookAt(0,pt?1.35:1.5,0);if(Math.abs(cam.fov-54)>.1){cam.fov=pt?52:44;cam.updateProjectionMatrix()}BU.uC.value=0;drawPt(dt,0);R3.render(S,cam);return}
 if(frame.b){for(const q of frame.b)if(!G.b||G.b.m!=q.m)S.remove(q.m);frame.b=null;size()}frame.n=0;if(G.pesca){PESCA.frame(dt,T);return}
 if(run){tutor(dt);let left=dt*G.ts;while(left>0){step(Math.min(1/60,left));left-=1/60}}
 drawWorld(G.dist,T,G.gaps);poseHero(dt,T);PETS.segue(dt,T);poseItems(T);poseBoss(T,dt);drawPt(dt,G.sp);camera3(dt,T);hudTick();R3.render(S,cam);
 if(run&&G.over)over();else if(run&&G.won){G.won=0;won()}}
let auto=true;function loop(t){if(auto)requestAnimationFrame(loop);const dt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;fr++;if(run&&fr>60){slow+=((dt>.026?1:0)-slow)*.02;if(slow>.6&&PR>1){PR=Math.max(1,PR-.4);slow=0;size()}}if(!run&&G&&fr%2)return;frame(dt,t/1000)}
setInterval(music,90);$('load').remove();show('title');requestAnimationFrame(loop);
