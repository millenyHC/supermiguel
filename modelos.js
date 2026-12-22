// Peças e personagens 3D do SuperMiguel (three.js r160)
const V=THREE,PI=Math.PI,BU={uB:{value:.0022},uC:{value:0}};
const bend=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,BU);s.vertexShader='uniform float uB,uC;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nfloat bq=min(mvPosition.z+10.,0.);mvPosition.y-=bq*bq*uB;mvPosition.x+=bq*bq*uC;gl_Position=projectionMatrix*mvPosition;')};return m};
const MAT={std:bend(new V.MeshStandardMaterial({vertexColors:true,roughness:.42,envMapIntensity:.55})),
 gloss:bend(new V.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.02,envMapIntensity:.7})),
 soft:bend(new V.MeshStandardMaterial({vertexColors:true,roughness:.7,envMapIntensity:.5})),
 gold:bend(new V.MeshStandardMaterial({color:'#ffc21a',roughness:.2,metalness:.55,emissive:'#c97800',emissiveIntensity:.35,envMapIntensity:1.5})),
 glow:c=>bend(new V.MeshBasicMaterial({color:c,transparent:true,opacity:.55,depthWrite:false,blending:V.AdditiveBlending,side:V.DoubleSide})),
 glass:bend(new V.MeshStandardMaterial({color:'#cfefff',transparent:true,opacity:.28,roughness:.05,envMapIntensity:2,depthWrite:false}))};
// geometrias base
const g0=(()=>{const c={};return(k,f)=>c[k]||(c[k]=f())})();
const SPH=()=>g0('s',()=>new V.SphereGeometry(1,26,18)),SPL=()=>g0('sl',()=>new V.SphereGeometry(1,12,9)),CYL=()=>g0('c',()=>new V.CylinderGeometry(1,1,1,22)),CON=()=>g0('k',()=>new V.ConeGeometry(1,1,20)),TOR=(t=.25)=>g0('t'+t,()=>new V.TorusGeometry(1,t,12,28)),CAP=(r=.5)=>g0('p'+r,()=>new V.CapsuleGeometry(r,1,8,16));
function RB(w,h,d,r=.12){return g0('b'+[w,h,d,r],()=>{const s=new V.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b-r+r);s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();const g=new V.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:3,steps:1});g.translate(0,0,-(d-2*r)/2);return g})}
function STAR(r=.5,d=.16){return g0('st'+r,()=>{const s=new V.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?r*.55:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const g=new V.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:3});g.translate(0,0,-d/2);return g})}
// junta peças [geo,cor,x,y,z,sx,sy,sz,rx,ry,rz] numa malha só
const _m=new V.Matrix4(),_q=new V.Quaternion(),_e=new V.Euler(),_p=new V.Vector3(),_s=new V.Vector3(),_n=new V.Matrix3(),_c=new V.Color(),_v=new V.Vector3();
function geo(parts){const P=[],N=[],C=[];for(const[g,col,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0]of parts){const a=g.attributes.position,b=g.attributes.normal,ix=g.index,k=ix?ix.count:a.count;_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz));_n.getNormalMatrix(_m);_c.set(col);for(let i=0;i<k;i++){const j=ix?ix.getX(i):i;_v.fromBufferAttribute(a,j).applyMatrix4(_m);P.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(b,j).applyMatrix3(_n).normalize();N.push(_v.x,_v.y,_v.z);C.push(_c.r,_c.g,_c.b)}}
 const o=new V.BufferGeometry();o.setAttribute('position',new V.Float32BufferAttribute(P,3));o.setAttribute('normal',new V.Float32BufferAttribute(N,3));o.setAttribute('color',new V.Float32BufferAttribute(C,3));return o}
function mesh(parts,m=MAT.gloss,x=0,y=0,z=0){const o=new V.Mesh(geo(parts),m);o.position.set(x,y,z);o.castShadow=true;return o}
const grp=(x=0,y=0,z=0,...k)=>{const g=new V.Group();g.position.set(x,y,z);if(k.length)g.add(...k);return g};
function patch(r,draw,o={}){const cv=document.createElement('canvas');cv.width=cv.height=512;draw(cv.getContext('2d'));const t=new V.CanvasTexture(cv);t.colorSpace=V.SRGBColorSpace;t.anisotropy=4;const w=o.w||1.9,g=new V.SphereGeometry(r,28,24,PI/2-w/2,w,o.t0||.75,o.th||1.8);return new V.Mesh(g,bend(new V.MeshStandardMaterial({map:t,transparent:true,roughness:.35,polygonOffset:true,polygonOffsetFactor:-2})))}
function eyes(z,x,y,r,iris='#2a1608',brow=0,bc='#2a1608'){const p=[];for(const s of[-1,1]){p.push([SPH(),'#ffffff',x*s,y,z,r,r*1.15,r*.6],[SPH(),iris,x*s*.9,y-.02*r,z+r*.38,r*.62,r*.72,r*.35],[SPL(),'#ffffff',x*s*.9+r*.22,y+r*.3,z+r*.7,r*.2,r*.2,r*.1]);if(brow)p.push([CAP(),bc,x*s,y+r*1.35,z+r*.2,r*.42,r*.9,r*.4,0,0,PI/2-s*brow])}return p}
// ---------- o herói
function makeHero(){
 const SK='#d99a6c',HR='#2e1a10',B='#1b50e0',Y='#ffc814',W='#f7f8ff',root=grp(),body=grp(0,.62,0),head=grp(0,.5,0);
 const torso=mesh([[CAP(),B,0,.13,0,.5,.34,.42],[TOR(.2),Y,0,-.14,0,.235,.235,.2,PI/2],[SPH(),B,0,-.16,0,.25,.17,.21],[CYL(),Y,0,.2,.2,.115,.03,.115,PI/2],[CYL(),W,0,.2,.212,.09,.03,.09,PI/2],[RB(.1,.62,.1,.03),Y,-.235,.1,0,.6,.5,1.4],[RB(.1,.62,.1,.03),Y,.235,.1,0,.6,.5,1.4],[TOR(.12),'#ffcf3a',0,.36,.02,.17,.17,.17,PI/2-.3]]);
 // letra M no peito
 const mm=mesh([[RB(.03,.11,.03,.008),B,-.04,.2,.232],[RB(.03,.11,.03,.008),B,.04,.2,.232],[RB(.028,.075,.03,.008),B,-.018,.215,.232,1,1,1,0,0,.55],[RB(.028,.075,.03,.008),B,.018,.215,.232,1,1,1,0,0,-.55]]);
 const sk=mesh([[SPH(),SK,0,.38,0,.47,.45,.44],[SPH(),SK,-.47,.33,-.02,.1,.14,.07],[SPH(),SK,.47,.33,-.02,.1,.14,.07],[SPH(),'#c47c55',-.49,.33,.02,.055,.085,.05],[SPH(),'#c47c55',.49,.33,.02,.055,.085,.05],[SPH(),'#cf8c60',0,.31,.445,.06,.05,.05],[CYL(),SK,0,-.03,0,.12,.14,.12]],MAT.std);
 const hp=[[SPH(),HR,0,.46,-.06,.468,.415,.425],[SPH(),'#452b1d',0,.3,-.12,.44,.34,.35]];
 let hk=0;for(const[z,y,n,w,rx,len]of[[-.34,.68,5,.3,-.9,.19],[-.17,.79,6,.33,-.45,.2],[.03,.84,6,.34,.05,.2],[.2,.79,6,.33,.5,.2]])for(let i=0;i<n;i++){const u=i/(n-1)*2-1;hp.push([SPH(),hk++%3?HR:'#402619',u*w+Math.sin(hk*2.1)*.02,y-u*u*.13+Math.sin(hk*1.7)*.02,z,.1,.085,len,rx+.1*Math.sin(hk),.35*Math.sin(hk*1.3),u*-.4])}
 for(const[x,y,z,a,q]of[[-.3,.64,.3,.075,.16],[-.17,.69,.37,.08,.17],[-.04,.68,.4,.085,.18],[.1,.69,.385,.08,.17],[.23,.66,.34,.075,.16],[-.09,.585,.435,.045,.1],[-.03,.545,.44,.035,.05],[.2,.6,.385,.045,.1]])hp.push([SPH(),z*100%3>1?HR:'#402619',x,y,z,a,q*.62,a*.9,-.5,0,x*1.6-.25]);
 const hair=mesh(hp,MAT.soft);
 const face=patch(1.012,c=>{const E=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
  E(105,330,48,30,'#e8755a55');E(407,330,48,30,'#e8755a55');
  for(const x of[160,352]){E(x,218,52,66,'#2b160c');E(x,223,48,61,'#fff');E(x+(x<200?6:-6),226,36,48,'#3a1d10');E(x+(x<200?6:-6),230,24,34,'#0d0503');E(x+18,204,13,16,'#fff');E(x-10,250,7,8,'#ffffffcc')}
  c.lineCap='round';c.strokeStyle='#2e1a10';c.lineWidth=20;for(const s of[-1,1]){c.beginPath();c.moveTo(256+s*52,126);c.quadraticCurveTo(256+s*100,88,256+s*152,128);c.stroke()}
  c.fillStyle='#6b1420';c.strokeStyle='#8c3a2c';c.lineWidth=7;c.beginPath();c.moveTo(158,338);c.quadraticCurveTo(256,372,354,338);c.quadraticCurveTo(340,440,256,442);c.quadraticCurveTo(172,440,158,338);c.stroke();c.fill();c.save();c.clip();E(256,436,58,34,'#f27d86');c.fillStyle='#fff';c.beginPath();c.moveTo(150,330);c.quadraticCurveTo(256,372,362,330);c.lineTo(346,372);c.quadraticCurveTo(256,398,166,372);c.fill();c.restore()},{t0:.82,th:1.75,w:1.95});
 face.position.set(0,.38,0);face.scale.set(.47,.45,.44);
 head.add(sk,hair,face);
 const cg=new V.PlaneGeometry(.6,.85,8,10);cg.translate(0,-.425,0);const cape=new V.Mesh(cg,bend(new V.MeshStandardMaterial({color:'#ffca10',roughness:.45,side:V.DoubleSide,emissive:'#a86500',emissiveIntensity:.18})));cape.position.set(0,.36,-.2);cape.castShadow=true;cape.userData.b=cg.attributes.position.array.slice();
 const arm=s=>{const a=grp(.27*s,.28,0),f=grp(0,-.24,0,mesh([[CAP(),B,0,-.08,0,.19,.16,.19],[TOR(.3),Y,0,-.17,0,.08,.08,.08,PI/2],[SPH(),W,0,-.27,.01,.125,.125,.125],[SPH(),W,-.08*s,-.24,.06,.05,.07,.05]]));a.add(mesh([[SPH(),Y,0,0,0,.12],[CAP(),B,0,-.12,0,.2,.17,.2]]),f);a.f=f;return a};
 const leg=s=>{const a=grp(.13*s,.46,0),f=grp(0,-.2,0,mesh([[CAP(),B,0,-.04,0,.2,.12,.2],[TOR(.35),Y,0,-.1,0,.11,.11,.11,PI/2],[SPH(),W,0,-.17,.04,.15,.13,.21],[RB(.3,.09,.44,.04),Y,0,-.245,.05],[SPH(),W,0,-.14,.14,.12,.09,.11]]));a.add(mesh([[CAP(),B,0,-.09,0,.24,.17,.24]]),f);a.f=f;return a};
 const aL=arm(-1),aR=arm(1),lL=leg(-1),lR=leg(1);body.add(torso,mm,head,cape,aL,aR);
 const helm=new V.Mesh(SPH(),MAT.glass);helm.scale.setScalar(.66);helm.position.set(0,.4,0);helm.visible=false;head.add(helm);
 const ring=mesh([[TOR(.15),Y,0,-.06,0,.36,.36,.36,PI/2]]);ring.visible=false;head.add(ring);
 root.add(body,lL,lR);return Object.assign(root,{body,head,cape,aL,aR,lL,lR,helm,ring})}
function capeWave(h,t,w){const p=h.cape.geometry.attributes.position,b=h.cape.userData.b;for(let i=0;i<p.count;i++){const y=-b[i*3+1],k=y/.85;p.array[i*3]=b[i*3]*(1+k*.45);p.array[i*3+1]=-y*(1-w*.45);p.array[i*3+2]=-k*w*.95+Math.sin(t*12-y*6+b[i*3]*3)*.07*k*(1+w)-.02}p.needsUpdate=true;h.cape.geometry.computeVertexNormals()}
// ---------- chefões (olham para +z)
function makeDog(turbo){const F='#d98a3d',L='#fff1dc',D='#a8602a',r=grp(),body=grp(0,1.55,0),head=grp(0,2.75,.75),m=MAT.soft;
 body.add(mesh([[SPH(),F,0,0,-.2,1.12,1.08,1.5],[SPH(),L,0,-.12,.62,.8,.86,.75],[SPH(),F,0,.05,-1.15,.95,.95,.8]],m));
 head.add(mesh([[SPH(),F,0,.25,0,1.08,.98,.95],[SPH(),L,0,-.12,.72,.62,.46,.55],[SPH(),L,0,.62,.62,.2,.5,.35],[SPH(),L,-.28,-.2,.95,.36,.28,.32],[SPH(),L,.28,-.2,.95,.36,.28,.32]],m),mesh([[SPH(),'#1c120e',0,.12,1.24,.22,.16,.15],[SPH(),'#7a1826',0,-.42,.85,.38,.24,.3],[SPH(),'#ff7d8c',0,-.52,1.02,.2,.07,.24,.4],[CON(),'#ffffff',-.27,-.33,1.12,.07,.17,.07,PI],[CON(),'#ffffff',.27,-.33,1.12,.07,.17,.07,PI],...eyes(.78,.4,.5,.23,'#2b1608',-.35,'#7a4218')]));
 const ear=s=>{const e=grp(.85*s,.85,-.05,mesh([[SPH(),D,.22*s,-.5,.05,.32,.78,.2,0,0,.18*s]],m));return e};const eL=ear(-1),eR=ear(1);head.add(eL,eR);
 body.add(mesh([[TOR(.25),'#e0182d',0,.72,.55,.82,.82,.9,PI/2-.35],[CON(),'#e0182d',0,.12,1.42,.72,1.1,.16,PI+.12],[SPL(),'#fff',-.12,.3,1.5,.09],[SPL(),'#fff',.12,.3,1.5,.09],[RB(.24,.09,.09,.03),'#fff',0,.3,1.5],[SPL(),'#fff',0,-.05,1.52,.08]]));
 const leg=(x,z)=>grp(x,1.1,z,mesh([[CAP(),F,0,-.35,0,.62,.6,.62],[SPH(),L,0,-.88,.14,.42,.25,.52],[SPL(),D,-.14,-.84,.6,.03,.1,.03],[SPL(),D,.14,-.84,.6,.03,.1,.03]],m));const legs=[leg(-.68,.6),leg(.68,.6),leg(-.72,-1.2),leg(.72,-1.2)];
 const tail=grp(0,2.1,-1.8,mesh([[CAP(),F,0,.5,-.1,.42,.75,.42,-.3],[SPH(),L,0,1.05,-.25,.27,.36,.27]],m));
 r.add(body,head,tail,...legs);r.armor=[];
 if(turbo){const P='#6a27c9',G='#ffc21a',A=(...p)=>{const g=mesh(p);r.armor.push(g);return g};
  head.add(A([SPH(),P,0,.72,-.08,1.12,.72,1],[TOR(.1),G,0,.62,-.02,1.09,.98,1,PI/2],[CON(),G,0,1.62,-.05,.22,.6,.22]));
  body.add(A([SPH(),P,0,.35,-.35,1.25,.95,1.35],[TOR(.09),G,0,.32,-.35,1.25,1.37,1,PI/2]),A(...[-1,1].flatMap(s=>[[CYL(),P,.55*s,1.35,-.6,.36,1.5,.36,-.5],[CON(),G,.55*s,2.2,-1.06,.37,.6,.37,-.5],[TOR(.2),G,.55*s,1.05,-.42,.37,.37,.37,PI/2-.5],[CON(),'#ff7a1a',.55*s,.45,-.1,.3,.5,.3,PI-.5]])));
  legs.forEach(l=>l.add(mesh([[CYL(),P,0,-.52,0,.46,.42,.46],[TOR(.14),G,0,-.36,0,.45,.45,.4,PI/2]])))}
 return Object.assign(r,{body,head,legs,tail,ears:[eL,eR],top:turbo?4.4:3.9})}
function makeMosq(){const r=grp(),b=grp(0,0,0),K='#26262e',W='#f4f4fa',G='#8b8fa8';const p=[[SPH(),G,0,.35,.1,.72,.68,.7]];for(let i=0;i<6;i++)p.push([SPH(),i%2?W:K,0,.15-i*.16,-.55-i*.34,.62-i*.07,.58-i*.07,.34]);p.push([SPH(),'#a9adc4',0,.75,.85,.62,.56,.55],[CYL(),G,0,.45,1.75,.1,1.3,.1,PI/2-.15],[CON(),'#c9cce0',0,.32,2.4,.26,.5,.26,-PI/2-.15],[CAP(),K,-.22,1.45,.8,.08,.5,.08,0,0,.35],[CAP(),K,.22,1.45,.8,.08,.5,.08,0,0,-.35],[SPL(),K,-.36,1.8,.8,.11],[SPL(),K,.36,1.8,.8,.11],...eyes(1.2,.32,.98,.34,'#7a1626',-.3,K));b.add(mesh(p));
 for(const s of[-1,1])for(let i=0;i<3;i++){const q=[];for(let k=0;k<5;k++)q.push([CYL(),k%2?W:K,s*(.55+k*.16),-.15-Math.abs(k-1)*.24,.35-i*.45,.06,.34,.06,0,0,s*(k<1?1.2:.55)]);b.add(mesh(q))}
 const wg=new V.CircleGeometry(1,24);wg.scale(1.25,.5,1);wg.translate(1.25,0,0);const wm=bend(new V.MeshStandardMaterial({color:'#d9ccff',transparent:true,opacity:.6,side:V.DoubleSide,roughness:.1,depthWrite:false}));const w=s=>{const m=new V.Mesh(wg,wm),g=grp(.3*s,.85,-.1,m);m.rotation.x=-PI/2+.4;g.scale.x=s;b.add(g);return g};
 r.add(b);return Object.assign(r,{b,wings:[w(-1),w(1)],top:2.2})}
function makeCrab(){const R='#ee2f22',O='#ffb18a',D='#b5160f',r=grp(),body=grp(0,1.35,0);
 body.add(mesh([[SPH(),R,0,0,0,1.75,1.05,1.15],[SPH(),O,0,-.35,.35,1.4,.75,.95],[SPL(),D,-.9,.72,.2,.14],[SPL(),D,.95,.7,.1,.17],[SPL(),D,.2,.95,-.2,.15],[SPL(),D,-.35,.92,.05,.11],[SPH(),'#7a0d16',0,-.18,1.17,.62,.33,.2],[RB(.22,.2,.1,.03),'#fff',-.22,.02,1.34],[RB(.22,.2,.1,.03),'#fff',.22,.02,1.34],[CAP(),R,-.45,1,.35,.2,.45,.2],[CAP(),R,.45,1,.35,.2,.45,.2],...eyes(.5,.46,1.45,.36,'#1c1010',-.45,D)]));
 for(const s of[-1,1])for(let i=0;i<3;i++)body.add(mesh([[CAP(),R,s*(1.65+i*.12),-.35,-.5+i*.42,.24,.6,.24,0,0,s*1],[CAP(),D,s*(2.05+i*.1),-.95,-.5+i*.45,.18,.6,.18,0,0,s*-.25]]));
 const claw=s=>{const c=grp(2.3*s,2.3,.6),p=[[SPH(),R,0,-.1,0,.78,.8,.55],[SPL(),D,.15*s,-.1,.5,.12],[SPL(),D,-.25*s,-.4,.42,.09]];
  for(let i=0;i<11;i++){const u=i/10,a=-.15+u*2.3;p.push([SPH(),i>8?O:R,s*(.0+Math.cos(a)*.85),.55+Math.sin(a)*1.05,.05,.46*(1-u*.72),.46*(1-u*.72),.42*(1-u*.65)])}
  for(let i=0;i<8;i++){const u=i/7,a=3.25-u*1.15;p.push([SPH(),i>5?O:R,s*(-.05+Math.cos(a)*.62),.5+Math.sin(a)*.8,.05,.3*(1-u*.65),.3*(1-u*.65),.3*(1-u*.6)])}
  for(let i=0;i<3;i++)p.push([CON(),'#fff',s*(.45-i*.1),.75+i*.28,.12,.09,.2,.09,0,0,s*(1.3+i*.3)]);c.add(mesh(p));c.scale.setScalar(1.2);return c};
 const cl=[claw(-1),claw(1)],arms=[-1,1].map(s=>mesh([[CAP(),R,0,0,0,.36,.7,.36]]));r.add(body,...cl,...arms);return Object.assign(r,{body,claws:cl,arms,top:3.6})}
function makeDolph(){const A='#4a3fd6',B='#b79cff',K='#15122e',r=grp(),b=grp(0,0,0);
 b.add(mesh([[SPH(),A,0,0,0,1.02,1,1.75],[SPH(),B,0,-.3,.35,.86,.78,1.5],[SPH(),A,0,.12,1.35,.78,.72,.75],[SPH(),A,0,-.08,2.05,.46,.24,.66],[SPH(),B,0,-.26,1.95,.33,.13,.58],[SPH(),K,0,.38,1.5,.8,.27,.5],...eyes(1.86,.38,.4,.23,'#e01b4c',-.45,K),[SPH(),'#fff',0,-.2,2.28,.3,.05,.32],[CON(),A,0,1.25,-.25,.55,1.1,.14,-.45]]));
 const fin=s=>grp(.85*s,-.35,.5,mesh([[SPH(),A,.55*s,-.15,-.15,.75,.12,.34,0,.4*s,-.3*s]]));const f=[fin(-1),fin(1)],tail=grp(0,0,-1.4,mesh([[SPH(),A,0,0,-.6,.5,.5,1],[SPH(),A,-.6,.05,-1.6,.75,.1,.4,0,-.5],[SPH(),A,.6,.05,-1.6,.75,.1,.4,0,.5]]));b.add(tail,...f);r.add(b);return Object.assign(r,{b,tail,fins:f,top:1.9})}
function makeEleph(){const G='#8794b0',D='#6d7993',L='#aab5cc',r=grp(),body=grp(0,2.5,-1),head=grp(0,3.6,.9);
 body.add(mesh([[SPH(),G,0,0,0,1.9,1.75,2.1],[SPH(),'#c4152f',0,.28,-.1,1.98,1.62,1.35],[TOR(.05),'#ffc21a',0,.28,1.05,1.36,1.12,1],[TOR(.05),'#ffc21a',0,.28,-1.25,1.36,1.12,1]],MAT.std));
 head.add(mesh([[SPH(),G,0,.1,0,1.32,1.28,1.15],[SPH(),L,0,.55,.55,.85,.6,.62],[CAP(),'#fffbe8',-.62,-.62,1.05,.26,.75,.26,1.15,.15],[CAP(),'#fffbe8',.62,-.62,1.05,.26,.75,.26,1.15,-.15],...eyes(1.02,.52,.42,.26,'#1b1420',-.5,D)],MAT.std));
 const ear=s=>grp(1.1*s,.35,-.15,mesh([[SPH(),G,.85*s,-.2,0,1.05,1.3,.2,0,-.3*s],[SPH(),'#e79aa8',.85*s,-.22,.12,.8,1.02,.16,0,-.3*s]],MAT.std));const ears=[ear(-1),ear(1)];
 const cr=[[CYL(),'#ffc21a',0,0,0,.72,.32,.72],[TOR(.12),'#ffc21a',0,-.14,0,.73,.73,.73,PI/2]];for(let i=0;i<8;i++){const a=i*PI/4;cr.push([CON(),'#ffc21a',Math.sin(a)*.66,.4,Math.cos(a)*.66,.2,.62,.2],[SPL(),i%2?'#ff2d4a':'#2f9bff',Math.sin(a)*.73,.02,Math.cos(a)*.73,.1],[SPL(),'#fff',Math.sin(a)*.66,.72,Math.cos(a)*.66,.08])}
 const crown=grp(0,1.38,0,mesh(cr));head.add(...ears,crown);
 const leg=(x,z)=>grp(x,1.6,z,mesh([[CYL(),G,0,-.7,0,.68,1.7,.68],[TOR(.15),'#ffc21a',0,-1.1,0,.7,.7,.7,PI/2],[SPH(),D,0,-1.5,.05,.78,.26,.82],[SPL(),'#fff',-.35,-1.45,.7,.17],[SPL(),'#fff',0,-1.45,.8,.17],[SPL(),'#fff',.35,-1.45,.7,.17]],MAT.std));const legs=[leg(-1.15,.3),leg(1.15,.3),leg(-1.15,-2.1),leg(1.15,-2.1)];
 const trunk=[];for(let i=0;i<20;i++){const m=mesh([[SPH(),i%2?G:'#7f8ca8',0,0,0,.56-i*.009]],MAT.std);trunk.push(m);r.add(m)}
 r.add(body,head,...legs);return Object.assign(r,{body,head,ears,crown,legs,trunk,top:6})}
function trunkPose(e,k,tx){const a=new V.Vector3(0,3.4,2),d=new V.Vector3(tx*k,.45*k+1.1*(1-k),2.9+k*6.6),c=new V.Vector3(tx*.3*k,1.9+k*1.9,3.4+k*1.6);e.trunk.forEach((m,i)=>{const u=i/19,q=1-u;m.position.set(q*q*a.x+2*q*u*c.x+u*u*d.x,q*q*a.y+2*q*u*c.y+u*u*d.y,q*q*a.z+2*q*u*c.z+u*u*d.z)})}
function envScene(){const s=new V.Scene(),g=new V.Mesh(new V.SphereGeometry(20,24,16),new V.ShaderMaterial({side:V.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){vec3 c=mix(vec3(.55,.42,.38),vec3(.75,.88,1.05),smoothstep(-.4,.5,p.y));gl_FragColor=vec4(c,1.);}'}));s.add(g);for(const[x,y,z,w,k]of[[6,12,6,7,9],[-9,7,4,4,5],[0,4,12,6,2.500],[5,5,-11,5,4]]){const m=new V.Mesh(new V.PlaneGeometry(w,w),new V.MeshBasicMaterial({color:new V.Color(k,k,k),side:V.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}return s}
