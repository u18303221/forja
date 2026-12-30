import * as T from './three.js';import {GLTFLoader} from './GLTFLoader.js';import {E3,W3} from './moves.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),R=Math.PI/180,Q=()=>new T.Quaternion(),AX=V(1,0,0),AY=V(0,1,0),AZ=V(0,0,1);
const B=import.meta.url.replace(/[^/]*$/,'');
const es=x=>x*x*(3-2*x),cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mixn=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>{if(a===undefined)return b;if(b===undefined)return a;if(typeof a=='number')return mixn(a,b,t);if(Array.isArray(a))return a.map((v,i)=>lerp(v,b[i],t));if(typeof a=='object'){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=lerp(a[k],b[k],t);return o}return t<.5?a:b};
const basis=(d,h)=>{const y=d.clone().normalize(),x=h.clone().addScaledVector(y,-h.dot(y)).normalize();return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,x.clone().cross(y)))};
// ángulo en el plano de perfil: 0 = al frente, 90 = abajo, -90 = arriba, 180 = atrás; o = apertura hacia fuera
const dir=(a,o,sg)=>V(Math.sin(o*R)*sg,-Math.sin(a*R)*Math.cos(o*R),Math.cos(a*R)*Math.cos(o*R));
const DEFK={y:.945,z:0,x:0,t:-90,tw:0,sd:0,ptw:0,psd:0,hd:0,hy:0};
const ARM={f:4,o:9,e:12,w:0},LEG={at:[.115,.0865,-.045],pole:[.12,0,1]};
const full=k=>{const p={...DEFK,...k};p.tc??=p.t;for(const s of['l','r']){p['a'+s]={fist:.35,fl:0,fy:0,fp:0,...(k['a'+s]||k.a||ARM)};p['g'+s]={fo:0,...(k['g'+s]||k.g||LEG)}}return p};
export const mir=k=>{const p={...k};[p.al,p.ar,p.gl,p.gr]=[k.ar||k.a,k.al||k.a,k.gr||k.g,k.gl||k.g];for(const q of['tw','sd','ptw','psd','hy','x'])if(p[q])p[q]=-p[q];for(const q of['al','ar','gl','gr'])if(!p[q])delete p[q];return p};
const kind=s=>s.at?'I':s.f!==undefined?'C':s.D?'D':'P';

class Human{
 constructor(g,hair,kind){this.kind=kind;this.root=g.scene;this.b={};this.root.updateMatrixWorld(true);this.root.traverse(o=>{if(o.name)this.b[o.name]=o;if(o.isMesh)o.frustumCulled=false});
  this.rq={};this.rp={};for(const k in this.b){const o=this.b[k];if(o.isBone){this.rq[k]=o.getWorldQuaternion(Q());this.rp[k]=o.getWorldPosition(V());o.userData.q=o.quaternion.clone()}}
  const d=(a,b)=>this.rp[a].distanceTo(this.rp[b]);this.L={ua:d('upperarm_l','lowerarm_l'),fa:d('lowerarm_l','hand_l'),th:d('thigh_l','calf_l'),sh:d('calf_l','foot_l')};
  this.skin();const h=hair.scene;this.root.add(h);h.updateMatrixWorld(true);h.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=new T.MeshStandardMaterial({color:kind=='m'?0x2a1c14:0x3a2216,roughness:.75})}});this.b.Head.attach(h);
  this.root.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})}
 skin(){const u={hot:{value:new T.Color(0xf0321a)}},tx=(f,c)=>{const t=new T.TextureLoader().load(B+f);t.flipY=false;if(c)t.colorSpace=T.SRGBColorSpace;return t};this.tex=[];
  this.root.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;
   if(/Eyes/.test(n)){o.material=new T.MeshStandardMaterial({color:0x2b1a10,roughness:.3});return}
   if(/Hair/.test(n)){o.material=new T.MeshStandardMaterial({color:0x2a1c14,roughness:.8});return}
   this.mesh=o;const m=new T.MeshStandardMaterial({map:tx(this.kind+'.jpg',1),normalMap:tx(this.kind+'n.jpg'),roughness:.62});m.normalScale.set(1.1,1.1);
   m.onBeforeCompile=s=>{s.uniforms.hot=u.hot;s.vertexShader='attribute float aH,aC;varying float vH,vC;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvH=aH;vC=aC;');
    s.fragmentShader='uniform vec3 hot;varying float vH,vC;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
     float cloth=max(1.-smoothstep(.06,.16,(mx-mn)/max(mx,.001)),smoothstep(.45,.55,vC));float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));
     diffuseColor.rgb=mix(mix(vec3(l),diffuseColor.rgb,.72)*1.55,vec3(.075,.095,.13)*(.85+min(l,.5)*.4),cloth);
     diffuseColor.rgb=mix(diffuseColor.rgb,hot*(.5+l*1.4),vH*mix(.85,.7,cloth));`)};o.material=m});
  const g=this.mesh.geometry,p=g.attributes.position,n=g.attributes.normal,W=this.mesh.matrixWorld,nm=new T.Matrix3().getNormalMatrix(W);this.vp=[];const c=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){const P=V().fromBufferAttribute(p,i).applyMatrix4(W),N=V().fromBufferAttribute(n,i).applyMatrix3(nm).normalize();this.vp.push([P,N]);const x=Math.abs(P.x);if(this.kind=='f'&&((P.y>.74&&P.y<1.02&&x<.3)||(P.y>1.13&&P.y<1.335&&x<.17)))c[i]=1}
  g.setAttribute('aC',new T.BufferAttribute(c,1));this.hc={}}
 muscles(id,list){const g=this.mesh.geometry;if(!this.hc[id]){const a=new Float32Array(this.vp.length);this.vp.forEach(([P,N],i)=>{let h=0;for(const m of list)h=Math.max(h,MUS[m](P,N,this.rp));a[i]=Math.min(1,h)});this.hc[id]=new T.BufferAttribute(a,1)}g.setAttribute('aH',this.hc[id])}
 setW(k,q){const o=this.b[k];o.quaternion.copy(o.parent.getWorldQuaternion(Q()).invert().multiply(q));o.updateWorldMatrix(false,false)}
 rot(k,q){this.setW(k,q.clone().multiply(this.rq[k]))}
 at(k){return this.b[k].getWorldPosition(V())}
 // direcciones de los dos huesos y eje de flexión de un miembro
 seg(sp,root,sg,cq,l1,l2,arm){let d1,d2;const def=arm?V(-1,0,0):V(1,0,0);let h=def;
  switch(kind(sp)){
   case'C':{const E=Q().setFromAxisAngle(AX,-sp.f*R);d1=V(0,-1,0).applyQuaternion(E).applyAxisAngle(AZ,sp.o*sg*R);h=V(-1,0,0).applyAxisAngle(AZ,sp.o*sg*R).applyAxisAngle(d1,sp.w*sg*R);d2=d1.clone().applyAxisAngle(h,sp.e*R);[d1,d2,h].forEach(v=>v.applyQuaternion(cq));return{d1,d2,h}}
   case'D':{const f=a=>V(a[0]*sg,a[1],a[2]).normalize();d1=f(sp.D);d2=f(sp.E);break}
   case'P':d1=dir(sp.u,sp.o||0,sg);d2=dir(sp.s,sp.os??sp.o??0,sg);h=def.clone().addScaledVector(d1,-def.dot(d1));break;
   case'I':{const t=V(sp.at[0]*sg,sp.at[1]+(arm?0:this.rp.foot_l.y-.0865),sp.at[2]).sub(root);let L=t.length();this.err=Math.max(this.err||0,L-(l1+l2));L=cl(L,.05,l1+l2-.002);t.normalize();const po=V(sp.pole[0]*sg,sp.pole[1],sp.pole[2]);po.addScaledVector(t,-po.dot(t)).normalize();
    const c=(l1*l1+L*L-l2*l2)/(2*l1*L),s=Math.sqrt(Math.max(0,1-c*c));d1=t.clone().multiplyScalar(c).addScaledVector(po,s);d2=t.multiplyScalar(L).addScaledVector(d1,-l1).normalize();h=po.clone().cross(d1).normalize();if(h.lengthSq()<.5)h=def;else{const x=d1.clone().cross(d2);if(x.lengthSq()>1e-5)h=x.normalize()}return{d1,d2,h}}}
  const x=d1.clone().cross(d2),n=x.length(),w=cl((n-.12)/.25,0,1);if(n>1e-4)h=h.clone().normalize().multiplyScalar(1-w).addScaledVector(x.multiplyScalar(1/n),w);return{d1,d2,h:h.normalize()}}
 // mezcla de dos posturas; si un miembro cambia de «ángulos» a «apoyo», interpola la posición de la mano o el pie
 limb(a,b,t,root,sg,cq,l1,l2,arm){let sp,arc=Math.max(a.arc||0,b.arc||0);
  if(kind(a)==kind(b)){sp=lerp(a,b,t);if(sp.at&&arc)sp.at[1]+=arc*Math.sin(Math.PI*t);return[this.seg(sp,root,sg,cq,l1,l2,arm),sp]}
  sp=lerp(a,b,t);if(t<.0005)return[this.seg(a,root,sg,cq,l1,l2,arm),sp];if(t>.9995)return[this.seg(b,root,sg,cq,l1,l2,arm),sp];
  const g=s=>{const r=this.seg(s,root,sg,cq,l1,l2,arm);const m=r.d1.clone().multiplyScalar(l1);return{e:kind(s)=='I'?V(s.at[0]*sg,s.at[1],s.at[2]):root.clone().add(m).addScaledVector(r.d2,l2),m}},A=g(a),C=g(b);
  const e=A.e.lerp(C.e,t);e.y+=arc*Math.sin(Math.PI*t);const m=A.m.lerp(C.m,t);return[this.seg({at:[e.x*sg,e.y,e.z],pole:[m.x*sg,m.y,m.z]},root,sg,cq,l1,l2,arm),sp]}
 pose(a,b=a,t=0){const p={};for(const k of['x','y','z','t','tc','tw','sd','ptw','psd','hd','hy'])p[k]=mixn(a[k],b[k],t);
  const E=(pt,yw,rl)=>Q().setFromEuler(new T.Euler((pt+90)*R,yw*R,rl*R,'XYZ')),pq=E(p.t,p.ptw,p.psd),cq=E(p.tc,p.tw,p.sd),pv=this.b.pelvis;
  pv.parent.updateWorldMatrix(true,false);pv.position.copy(pv.parent.worldToLocal(V(p.x,p.y,p.z)));pv.updateMatrix();
  this.rot('pelvis',pq);const mid=k=>pq.clone().slerp(cq,k);this.rot('spine_01',mid(.33));this.rot('spine_02',mid(.67));this.rot('spine_03',cq);
  const hq=cq.clone().multiply(Q().setFromEuler(new T.Euler(p.hd*R,p.hy*R,0,'YXZ')));this.rot('neck_01',cq.clone().slerp(hq,.45));this.rot('Head',hq);
  const L=this.L;for(const s of['l','r']){const sg=s=='l'?1:-1,A=a['a'+s],C=b['a'+s];
   const up=mixn(A.up||0,C.up||0,t);this.rot('clavicle_'+s,cq.clone().multiply(Q().setFromAxisAngle(AZ,up*sg*R)));
   const [r,sp]=this.limb(A,C,t,this.at('upperarm_'+s),sg,cq,L.ua,L.fa,1),h0=V(0,-sg,0),k0=basis(V(sg,0,0),h0).invert();
   this.setW('upperarm_'+s,basis(r.d1,r.h).multiply(k0).multiply(this.rq['upperarm_'+s]));
   this.setW('lowerarm_'+s,basis(r.d2,r.h).multiply(k0).multiply(this.rq['lowerarm_'+s]));
   const hb=this.b['hand_'+s];hb.quaternion.copy(hb.userData.q);if(sp.hr)hb.quaternion.multiply(Q().setFromAxisAngle(AZ,sp.hr*R));hb.updateWorldMatrix(false,false);
   if(sp.fl>.001){const f=Q().setFromAxisAngle(AX,sp.fp*R).multiply(Q().setFromAxisAngle(AY,(-90+sp.fy)*sg*R)).multiply(this.rq['hand_'+s]);this.setW('hand_'+s,hb.getWorldQuaternion(Q()).slerp(f,sp.fl))}
   const fi=(k,d)=>{const o=this.b[k];o.quaternion.copy(o.userData.q).multiply(Q().setFromAxisAngle(AX,d*sp.fist*R))};
   for(const f of['index','middle','ring','pinky']){fi(`${f}_01_${s}`,70);fi(`${f}_02_${s}`,85);fi(`${f}_03_${s}`,70)}fi('thumb_02_'+s,45);fi('thumb_03_'+s,55);
   const [q,gp]=this.limb(a['g'+s],b['g'+s],t,this.at('thigh_'+s),sg,cq,L.th,L.sh,0),l0=basis(V(0,-1,0),AX).invert();
   const S=k=>{const n=k=='thigh_'?'calf_':'foot_',d0=this.rp[n+s].clone().sub(this.rp[k+s]).normalize();return basis(d0,AX).invert()};
   this.setW('thigh_'+s,basis(q.d1,q.h).multiply(S('thigh_')).multiply(this.rq['thigh_'+s]));this.setW('calf_'+s,basis(q.d2,q.h).multiply(S('calf_')).multiply(this.rq['calf_'+s]));
   const sa=(Math.atan2(-q.d2.y,q.d2.z)/R+450)%360-90,rel=sa-62,ft=k=>{const v=k.ft??(k.at?0:rel);return kind(a['g'+s])==kind(b['g'+s])?v:v-360*Math.round((v-rel)/360)},fa=mixn(ft(a['g'+s]),ft(b['g'+s]),t),tp=mixn(+(kind(a['g'+s])=='I'),+(kind(b['g'+s])=='I'),t),yw=gp.fo*sg*R;
   const FQ=x=>Q().setFromAxisAngle(AX,x*R).multiply(Q().setFromAxisAngle(AY,yw));this.rot('foot_'+s,FQ(fa));this.setW('ball_'+s,FQ(fa*(1-tp*(Math.abs(fa)<95))).multiply(this.rq['ball_'+s]))}
  this.root.updateMatrixWorld(true)}
 lowest(step=3){const m=this.mesh,p=m.geometry.attributes.position,v=V();let lo=9,w=0;for(let i=0;i<p.count;i+=step){m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld);if(v.y<lo){lo=v.y;w=i}}const P=this.vp[w][0];return{lo:+lo.toFixed(3),at:P.toArray().map(x=>+x.toFixed(2)).join()}}
}
// ---------- músculos (zonas medidas en reposo, brazos en cruz)
const sm=(x,a,b)=>T.MathUtils.smoothstep(x,a,b),el=(P,c,r)=>1-sm(Math.hypot((Math.abs(P.x)-c[0])/r[0],(P.y-c[1])/r[1],(P.z-c[2])/r[2]),.72,1.08);
const MUS={
 chest:(P,N)=>el(P,[.09,1.38,.07],[.15,.12,.14])*sm(N.z,-.1,.35),abs:(P,N)=>el(P,[0,1.12,.05],[.17,.2,.22])*sm(N.z,-.3,.25),
 back:(P,N)=>el(P,[.08,1.33,-.1],[.17,.24,.16])*sm(-N.z,-.1,.35),lower:(P,N)=>el(P,[0,1.06,-.08],[.13,.13,.14])*sm(-N.z,-.1,.3),
 shoulders:P=>el(P,[.215,1.46,-.06],[.09,.12,.13]),biceps:(P,N)=>el(P,[.35,1.46,-.04],[.12,.1,.1])*sm(N.z,-.25,.35),triceps:(P,N)=>el(P,[.35,1.45,-.09],[.13,.1,.11])*sm(-N.z,-.35,.3),
 arms:P=>el(P,[.35,1.45,-.065],[.13,.11,.12]),thighs:(P,N)=>el(P,[.12,.74,.03],[.13,.25,.19])*sm(N.z,-.35,.25),hams:(P,N)=>el(P,[.12,.72,-.1],[.13,.2,.17])*sm(-N.z,-.3,.25),
 glutes:(P,N)=>el(P,[.09,.93,-.13],[.15,.14,.14])*sm(-N.z,-.3,.2),calves:(P,N)=>el(P,[.115,.38,-.1],[.09,.19,.12])*sm(-N.z,-.3,.25)};
const half=k=>(P,N,r)=>.5*MUS[k](P,N,r);for(const k of Object.keys(MUS))MUS['_'+k]=half(k);

// ---------- objetos
const mat=(c,r=.8)=>new T.MeshStandardMaterial({color:c,roughness:r}),sh=m=>{m.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return m};
const bx=(w,h,d,c,x=0,y=0,z=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);return m};
const cy=(r,h,c,rz=0,ru=.6)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,h,28),mat(c,ru));m.rotation.z=rz;return m};
const PR={
 chair(){const g=new T.Group(),w=0x9a7b56,k=0x3a3f47;g.add(bx(.46,.04,.42,w,0,.43,.21));for(const[x,z]of[[-.2,.03],[.2,.03],[-.2,.39],[.2,.39]])g.add(bx(.035,.42,.035,k,x,.21,z));g.add(bx(.035,.5,.035,k,-.2,.69,.39),bx(.035,.5,.035,k,.2,.69,.39),bx(.44,.2,.025,w,0,.84,.39));return sh(g)},
 wall(){const g=new T.Group();const w=bx(2.2,2.6,.06,0x59616d,0,1.3,0);w.material.emissive.set(0x1e2228);g.add(w);return sh(g)},
 pack(){const g=new T.Group();const s=new T.Shape(),w=.14,h=.19,r=.06;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r*1.4);s.quadraticCurveTo(w,h,w-r*1.4,h);s.lineTo(-w+r*1.4,h);s.quadraticCurveTo(-w,h,-w,h-r*1.4);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);
  const G=new T.ExtrudeGeometry(s,{depth:.11,bevelSize:.02,bevelThickness:.02,bevelSegments:4});G.translate(0,0,-.055);g.add(new T.Mesh(G,mat(0x2f6f8f,.85)));g.add(bx(.2,.15,.03,0x275c77,0,-.07,.085),bx(.2,.012,.034,0xd9dee5,0,.0,.086));const t=new T.Mesh(new T.TorusGeometry(.035,.009,8,20,Math.PI),mat(0x1d2126));t.position.y=.2;g.add(t);return sh(g)},
 bottle(){const g=new T.Group(),w=cy(.037,.2,0x7cc7ee,0,.15);w.material.transparent=true;w.material.opacity=.8;const c=cy(.016,.03,0xf0643c);c.position.y=.125;const n=cy(.02,.03,0x7cc7ee);n.position.y=.105;g.add(w,n,c);return sh(g)},
 db(){const g=new T.Group();g.add(cy(.014,.15,0x9aa3ae,0,.35));for(const y of[-.085,.085]){const p=cy(.047,.05,0x23272d);p.position.y=y;const r=cy(.036,.056,0xf0643c);r.position.y=y;g.add(p,r)}return sh(g)},
 band(){const g=new T.Group();for(let i=0;i<4;i++)g.add(cy(.009,1,0x35c48b,0,.5));return sh(g)},
 mat(){const s=new T.Shape(),w=.36,h=1,r=.05;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false}),mat(0xb8431c,.95));m.rotation.x=-Math.PI/2;const g=new T.Group();g.add(m);return sh(g)},
 pillow(){const m=new T.Mesh(new T.SphereGeometry(1,32,20),mat(0xe9e3d8,.95));m.scale.set(.25,.06,.17);m.position.y=.065;const g=new T.Group();g.add(m);return sh(g)},
 wheel(){const g=new T.Group();g.add(cy(.09,.035,0x23272d,Math.PI/2),cy(.06,.04,0xf0643c,Math.PI/2),cy(.014,.34,0x9aa3ae,Math.PI/2));return sh(g)}};

// ---------- escena
/* ambientes: fondo, suelo y luces */
const MOOD={dia:{bg:0x262b33,fl:0x343a45,h:[0xffffff,0x3a4048,1.55],k:[0xfff1e0,2.6],r:[0x9fc4ff,1.5]},
 noche:{bg:0x10172b,fl:0x1b2542,h:[0x8fa6e8,0x141a30,.95],k:[0xffc98f,2.3],r:[0x7d9bff,3.2]},
 logro:{bg:0x2b1710,fl:0x4a2413,h:[0xffe2cf,0x3a1a0e,1.3],k:[0xffe7d2,2.7],r:[0xff6a2a,4.5]}};
function setMood(n){const m=MOOD[n]||MOOD.dia;scene.background.set(m.bg);scene.fog.color.set(m.bg);disc.material.color.set(m.fl);hemi.color.set(m.h[0]);hemi.groundColor.set(m.h[1]);hemi.intensity=m.h[2];sun.color.set(m.k[0]);sun.intensity=m.k[1];rim.color.set(m.r[0]);rim.intensity=m.r[1];sky.visible=n==='noche'}
/* cielo: luna con halo y estrellas, siempre frente a la cámara */
function nightSky(){const g=new T.Group(),c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,30,128,128,128);gr.addColorStop(0,'rgba(255,240,214,.55)');gr.addColorStop(.3,'rgba(190,205,255,.16)');gr.addColorStop(1,'rgba(150,175,255,0)');x.fillStyle=gr;x.fillRect(0,0,256,256);x.fillStyle='#fff3dc';x.beginPath();x.arc(128,128,30,0,7);x.fill();x.fillStyle='rgba(214,196,166,.55)';for(const[a,b,r]of[[118,120,6],[138,134,8],[130,112,4]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
 const mt=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,fog:false,toneMapped:false});mt.map.colorSpace=T.SRGBColorSpace;const mo=new T.Mesh(new T.PlaneGeometry(1.5,1.5),mt);mo.name='moon';g.add(mo);
 const n=90,p=new Float32Array(n*3);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){p[i*3]=(rn()-.5)*7;p[i*3+1]=rn()*2.6;p[i*3+2]=0}const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(p,3));g.add(new T.Points(b,new T.PointsMaterial({color:0xcfdcff,size:.022,transparent:true,opacity:.8,fog:false,depthWrite:false})));return g}
let H=null,ren,scene,cam,disc,sun,hemi,rim,sky,P={},cur=null,cams={},S0={};
export const KINDS={m:'Hombre',f:'Mujer'};
export async function load(kd){const L=new GLTFLoader(),[g,h]=await Promise.all([L.loadAsync(B+kd+'.gltf'),L.loadAsync(B+kd+'h.gltf')]);
 if(!ren){ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.outputColorSpace=T.SRGBColorSpace;
  scene=new T.Scene();scene.background=new T.Color(0x262b33);scene.add(hemi=new T.HemisphereLight(0xffffff,0x3a4048,1.55));const k=sun=new T.DirectionalLight(0xfff1e0,2.6);k.position.set(2,3.6,2.2);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-2,right:2,top:2,bottom:-2,far:9});k.shadow.radius=5;k.shadow.bias=-.0008;k.shadow.normalBias=.02;scene.add(k);
  const r=rim=new T.DirectionalLight(0x9fc4ff,1.5);r.position.set(-3,2.5,-2.5);scene.add(r);disc=new T.Mesh(new T.PlaneGeometry(40,40),mat(0x343a45,1));disc.rotation.x=-Math.PI/2;disc.receiveShadow=true;scene.add(disc);scene.fog=new T.Fog(0x262b33,5.5,11);cam=new T.PerspectiveCamera(24,220/184,.1,30);for(const n in PR){P[n]=PR[n]();P[n].visible=false;scene.add(P[n])}sky=nightSky();scene.add(sky);for(const k of['bottle','db']){P[k+'2']=PR[k]();P[k+'2'].visible=false;scene.add(P[k+'2'])}}
 if(H){scene.remove(H.root);H.root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.normalMap?.dispose();o.material.dispose()}})}H=new Human(g,h,kd);scene.add(H.root);cams={};S0={};cur=null;
 await new Promise(r=>{const m=H.mesh.material,ok=()=>m.map.image&&m.normalMap.image;const t0=Date.now(),f=()=>ok()||Date.now()-t0>8000?r():setTimeout(f,40);f()});return H}
/* con mancuernas, la mochila y las botellas se dibujan como mancuernas */
let GEAR='';export function gear(g){if(g===GEAR)return false;GEAR=g;S0={};cams={};cur=null;return true}
const X=id=>GEAR==='db+'&&W3[id]||E3[id];
const PO=id=>{const p=X(id).p||{};if(!GEAR||!(p.pack||p.bottle))return p;const{pack,bottle,...r}=p;return{...r,db:1}};
const grip=p=>{for(const s of['al','ar'])if(p[s].at)p[s]={...p[s],at:[Math.max(.23,p[s].at[0]),p[s].at[1],p[s].at[2]],fist:.85};return p};
const F=id=>S0[id]??=(()=>{const e=X(id),k={},pk=GEAR&&(e.p||{}).pack;const get=n=>k[n]??=(pk?grip:x=>x)(full(typeof n=='string'?(n[0]=='~'?mir(e.k[n.slice(1)]):e.k[n]):n));return{e,fr:e.seq.map(get)}})();
const setPose=(id,u)=>{const{e,fr}=F(id);if(e.cyc){const n=fr.length,x=((u%1)+1)%1*n,i=Math.floor(x);H.pose(fr[i],fr[(i+1)%n],es(cl((x-i)/(e.mv||1),0,1)))}else H.pose(fr[0],fr[1],u)};
const hold=()=>{const a=H.at('middle_01_l'),b=H.at('middle_01_r');return a.add(b).multiplyScalar(.5)};
const tube=(m,a,b)=>{m.visible=true;m.position.copy(a).add(b).multiplyScalar(.5);const d=b.clone().sub(a);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(AY,d.normalize())};
const props=id=>{const e=X(id);if(cur!==id){cur=id;setMood(e.mood);H.muscles(id,e.m);for(const n in P)P[n].visible=false;for(const n in PO(id)){const v=PO(id)[n];if(n=='dbv'){P.db.visible=true;continue}P[n].visible=true;if(P[n+'2'])P[n+'2'].visible=true;if(Array.isArray(v)){P[n].position.set(v[3]||0,v[1]||0,v[0]);P[n].rotation.y=(v[2]||0)*R}}}
 const p=PO(id);if(p.dbv){P.db.position.copy(hold());P.db.rotation.set(0,0,p.dbv===2?Math.PI/2:0)}
 if(p.band){const c=P.band.children,h=s=>H.at('middle_01_'+s),k=s=>H.at('calf_'+s).lerp(H.at('foot_'+s),.12),f=s=>H.at('ball_'+s);c.forEach(x=>x.visible=false);
  if(p.band=='h')tube(c[0],h('l'),h('r'));else if(p.band=='f'){tube(c[0],h('l'),f('l'));tube(c[1],h('r'),f('r'));tube(c[2],f('l'),f('r'))}else for(const[i,z]of[[0,.055],[1,-.055]])tube(c[i],k('l').add(V(.05,0,z)),k('r').add(V(-.05,0,z)))}
 if(p.pack){P.pack.position.copy(hold()).add(V(...(p.pack.o||[0,0,0])));P.pack.rotation.set((p.pack.rx||0)*R,(p.pack.ry||0)*R,0)}if(p.wheel){P.wheel.position.copy(hold());P.wheel.position.y=.09}
 const bt=p.db?'db':p.bottle?'bottle':'';if(bt)for(const s of['l','r']){const o=s=='l'?P[bt]:P[bt+'2'],h=H.b['hand_'+s],q=h.getWorldQuaternion(Q()).multiply(H.rq['hand_'+s].clone().invert());o.position.copy(H.at('hand_'+s)).add(V(s=='l'?.095:-.095,-.03,.012).applyQuaternion(q));o.quaternion.copy(q.multiply(Q().setFromAxisAngle(AX,90*R)))}};
const BN=['Head','hand_l','hand_r','middle_04_leaf_l','middle_04_leaf_r','lowerarm_l','lowerarm_r','calf_l','calf_r','foot_l','foot_r','ball_leaf_l','ball_leaf_r','pelvis','upperarm_l','upperarm_r'];
const frame=(id,asp)=>cams[id+asp]??=(()=>{const e=X(id),[az,elv]=e.c||[40,10],pts=[];for(let u=0;u<=1.001;u+=e.cyc?.125:.25){setPose(id,u);cur=null;props(id);for(const b of BN){const v=H.at(b);pts.push(v);if(b=='Head'){const up=V(0,.21,0).applyQuaternion(H.b.Head.getWorldQuaternion(Q()).multiply(H.rq.Head.clone().invert()));pts.push(v.clone().add(up))}}for(const n of['pack','chair','wheel','db','db2'])if(P[n].visible){const b=new T.Box3().setFromObject(P[n]);pts.push(b.min.clone(),b.max.clone())}}
  pts.push(V(0,0,pts[13].z));for(const x of e.ext||[])pts.push(V(...x));const d=V(Math.sin(az*R)*Math.cos(elv*R),Math.sin(elv*R),Math.cos(az*R)*Math.cos(elv*R)),rt=V().crossVectors(AY,d).normalize(),up=V().crossVectors(d,rt),pr=v=>[v.dot(rt),v.dot(up),v.dot(d)];const q=pts.map(pr),mm=i=>[Math.min(...q.map(a=>a[i])),Math.max(...q.map(a=>a[i]))],[x0,x1]=mm(0),[y0,y1]=mm(1),z1=mm(2)[1],tn=Math.tan(12*R);
  const mx=(x0+x1)/2,my=(y0+y1)/2,D=1.08*Math.max(...q.map(a=>a[2]+Math.max(Math.abs(a[0]-mx)/asp,Math.abs(a[1]-my))/tn)),c=V().addScaledVector(rt,(x0+x1)/2).addScaledVector(up,(y0+y1)/2-.02);return{p:c.clone().addScaledVector(d,D),c}})();
export function render(id,u,w,h){const asp=Math.round(w/h*20)/20,c=frame(id,asp);if(cam.aspect!==w/h){cam.aspect=w/h;cam.updateProjectionMatrix()}setPose(id,u);props(id);cam.position.copy(c.p);cam.lookAt(c.c);scene.fog.near=c.p.distanceTo(c.c)+1.2;scene.fog.far=scene.fog.near+4;if(sky.visible){const f=c.c.clone().sub(c.p).normalize();sky.position.copy(c.c).addScaledVector(f,3.2);sky.quaternion.copy(cam.quaternion);const D=c.p.distanceTo(c.c)+3.2,hh=D*Math.tan(12*R);sky.getObjectByName('moon').position.set(-hh*cam.aspect*.52,hh*.56,0);sky.children[1].position.y=-hh*.05;sky.children[1].material.opacity=.65+.2*Math.sin(performance.now()/900)}const s=ren.getSize(new T.Vector2());if(s.x!=w||s.y!=h)ren.setSize(w,h,false);ren.render(scene,cam);return ren.domElement}
export const has=id=>!!X(id)&&!!H,cyc=id=>!!X(id).cyc,period=id=>X(id).per,human=()=>H,defs=E3;
export function check(id){const r=[];const{e}=F(id);for(const u of e.cyc?[0,.125,.25,.375,.5,.625,.75,.875]:[0,.25,.5,.75,1]){H.err=0;setPose(id,u);const l=H.lowest(4);r.push([u,l.lo,l.at,+(H.err).toFixed(3)])}return r}
