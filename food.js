/* ================= ALIMENTOS =================
   Por 100 g: [nombre, kcal, proteína, grasa, carbohidrato, fibre, base, medida casera (g, texto)].
   Fuente: USDA FoodData Central, SR Legacy (yogur: USDA FNDDS). */
const FD={
huevo:['Huevo',155,12.6,10.6,1.12,0,'cocido',50,'huevo'],pollo:['Pechuga de pollo',165,31,3.57,0,0,'cocida, sin piel'],muslo:['Muslo de pollo',179,24.8,8.15,0,0,'cocido, sin piel'],
jurel:['Jurel o caballa',201,25.7,10.1,0,0,'cocido'],atun:['Atún en aceite',198,29.1,8.21,0,0,'escurrido'],
arroz:['Arroz',130,2.69,.28,28.2,.4,'cocido'],papa:['Papa',87,1.87,.1,20.1,1.8,'cocida'],camote:['Camote',76,1.37,.14,17.7,2.5,'cocido'],quinua:['Quinua',120,4.4,1.92,21.3,2.8,'cocida'],
avena:['Avena',379,13.2,6.52,67.7,10.1,'en crudo'],pan:['Pan integral',253,12.4,3.5,42.7,6,'',32,'rebanada'],
lenteja:['Lentejas',116,9.02,.38,20.1,7.9,'cocidas'],frejol:['Frejoles',127,8.67,.5,22.8,6.4,'cocidos'],garbanzo:['Garbanzos',164,8.86,2.59,27.4,7.6,'cocidos'],
platano:['Plátano',89,1.09,.33,22.8,2.6,'pelado'],papaya:['Papaya',43,.47,.26,10.8,1.7,'pelada'],manzana:['Manzana',52,.26,.17,13.8,2.4,''],naranja:['Naranja',47,.94,.12,11.8,2.4,'pelada'],
yogur:['Yogur natural',78,3.82,4.48,5.57,0,'entero'],leche:['Leche baja en grasa',42,3.37,.97,4.99,0,''],queso:['Queso fresco',299,18.1,23.8,2.98,0,''],
brocoli:['Brócoli',35,2.38,.41,7.18,3.3,'cocido'],lechuga:['Lechuga',14,1.36,.15,2.86,1.3,''],tomate:['Tomate',18,.88,.2,3.89,1.2,''],cebolla:['Cebolla',40,1.1,.1,9.34,1.7,''],
palta:['Palta',160,2,14.7,8.53,6.7,''],aceite:['Aceite de oliva',881,0,100,0,0,''],mani:['Maní',568,25.8,49.2,16.1,8.5,'sin sal']};
/* sustituciones: mismo papel en el plato; se iguala la proteína o el carbohidrato */
const FG=[['p',2,['pollo','muslo','jurel','atun','huevo']],['c',4,['arroz','papa','camote','quinua']],['l',4,['lenteja','frejol','garbanzo']],['f',4,['platano','papaya','manzana','naranja']],['v',0,['brocoli','lechuga','tomate']]];
const grpOf=id=>FG.find(g=>g[2].includes(id));
/* objetivos por comida: [nombre, parte de kcal, parte de proteína] */
const SLOTS=[['des','Desayuno',.25,.2],['mm','Media mañana',.1,.07],['alm','Almuerzo',.33,.36],['mer','Merienda',.1,.1],['cen','Cena',.22,.27]];
/* ingredientes: [alimento, gramos base, papel]; p y c se ajustan a tu objetivo, el resto es fijo */
const DISH={
des:[['Avena con leche, plátano y huevo',[['avena',50,'c'],['leche',244],['platano',100],['huevo',100,'p']],'Cocina la avena con la leche 5 minutos. Sirve con el plátano en rodajas y los huevos sancochados.'],
 ['Pan con huevo y palta',[['pan',64,'c'],['huevo',100,'p'],['palta',40],['papaya',150]],'Sancocha los huevos 10 minutos. Unta la palta en el pan. Acompaña con papaya.'],
 ['Quinua con leche y manzana',[['quinua',180,'c'],['leche',244],['manzana',120],['huevo',100,'p']],'Calienta la quinua cocida con la leche y la manzana picada. Come los huevos aparte.'],
 ['Pan con pollo y tomate',[['pan',64,'c'],['pollo',60,'p'],['tomate',80],['naranja',150]],'Deshilacha el pollo cocido y arma el pan con el tomate.']],
mm:[['Yogur con fruta',[['yogur',150,'p'],['manzana',100,'c']],'Pica la fruta sobre el yogur.'],['Huevo y fruta',[['huevo',50,'p'],['naranja',150,'c']],'Lleva el huevo ya sancochado.'],['Fruta con maní',[['platano',80,'c'],['mani',20,'p']],'Maní tostado sin sal, un puñado pequeño.']],
alm:[['Pollo con arroz y ensalada',[['pollo',130,'p'],['arroz',200,'c'],['lechuga',60],['tomate',100],['aceite',9]],'Pollo a la plancha. Aliña la ensalada con el aceite y limón.'],
 ['Lentejas con arroz y pollo',[['lenteja',150],['pollo',90,'p'],['arroz',130,'c'],['cebolla',30],['tomate',80],['aceite',7]],'Guisa las lentejas con la cebolla y el tomate. Sirve con el arroz y el pollo.'],
 ['Pescado con camote y ensalada',[['jurel',130,'p'],['camote',250,'c'],['lechuga',60],['tomate',80],['cebolla',30]],'Pescado a la plancha o al horno. Camote sancochado y sarsa de cebolla con limón.'],
 ['Pollo con quinua y brócoli',[['pollo',130,'p'],['quinua',200,'c'],['brocoli',120],['aceite',9]],'Saltea el pollo en trozos con el aceite. Mezcla con la quinua y el brócoli.'],
 ['Frejoles con arroz y pescado',[['frejol',150],['jurel',90,'p'],['arroz',130,'c'],['cebolla',30],['tomate',60]],'Calienta los frejoles. Sirve con arroz, pescado a la plancha y sarsa de cebolla.']],
mer:[['Pan con atún',[['pan',32,'c'],['atun',40,'p'],['tomate',50]],'Mezcla el atún escurrido con tomate picado y limón.'],['Yogur con avena',[['yogur',150,'p'],['avena',20,'c']],'Mezcla y deja reposar 5 minutos.'],['Pan con queso fresco',[['pan',32,'c'],['queso',30,'p'],['tomate',50]],'Arma el pan con el queso y el tomate.']],
cen:[['Pollo con papa y brócoli',[['muslo',100,'p'],['papa',200,'c'],['brocoli',120],['aceite',5]],'Dora el pollo en una sartén. Sirve con papa sancochada y brócoli al vapor.'],
 ['Garbanzos con atún',[['garbanzo',120,'c'],['atun',90,'p'],['tomate',100],['cebolla',30],['lechuga',50]],'Mezcla todo en frío con limón.'],
 ['Pescado con ensalada y camote',[['jurel',110,'p'],['camote',150,'c'],['lechuga',60],['tomate',100]],'Pescado a la plancha 4 minutos por lado. Camote sancochado.'],
 ['Tortilla con papa y ensalada',[['huevo',150,'p'],['papa',180,'c'],['tomate',100],['lechuga',50]],'Bate los huevos y cuájalos con la papa en rodajas. Acompaña con ensalada.']]};
const PDEN={}; for(const k in FD)PDEN[k]=FD[k][2]/100;
/* ================= OBJETIVOS ================= */
const ACT=[1.2,1.35,1.5];
const r10=x=>Math.round(x/10)*10,r5=x=>Math.round(x/5)*5;
function trendKg(){const w=S.weights.filter(x=>(new Date(dkey()+'T12:00')-new Date(x.d+'T12:00'))/864e5<=35);if(w.length<4)return null;const t=w.map(x=>new Date(x.d+'T12:00')/6048e5),k=w.map(x=>x.kg);if(t[t.length-1]-t[0]<3)return null;
  const a=t.reduce((x,y)=>x+y)/t.length,b=k.reduce((x,y)=>x+y)/k.length;return t.reduce((s,x,i)=>s+(x-a)*(k[i]-b),0)/t.reduce((s,x)=>s+(x-a)**2,0)}
function targets(kg){const e=S.ev,w=S.weights[S.weights.length-1];kg=kg||(w&&w.kg);if(!e||!kg)return null;
  const bmr=10*kg+6.25*e.cm-5*e.age+(e.sex==='m'?5:-161),pal=ACT[e.act||0]+.035*daysOf(S.pw)+.02*cplan().filter(Boolean).length,tdee=bmr*pal,bmi=kg/(e.cm/100)**2;
  const lock=care(e),min=Math.max(bmr,e.sex==='m'?1500:1200);let k=tdee,adj=0,why='';
  if(!lock){if(e.goal==='grasa'&&bmi>=20)k=tdee-Math.min(500,tdee*.17);else if(e.goal==='recomp'&&bmi>=20)k=tdee*.92;else if(e.goal==='musculo')k=tdee+Math.min(300,tdee*.09);
    const tr=trendKg();if(tr!==null){if(tr<-kg*.01){adj=150;why='Bajas más de un 1 % por semana: te subo 150 kcal.'}else if(e.goal==='grasa'&&tr>-.1){adj=-100;why='Tu peso no baja: te quito 100 kcal.'}else if(e.goal==='musculo'&&tr<.05){adj=100;why='Tu peso no sube: te sumo 100 kcal.'}}
    k=Math.max(k+adj,Math.min(min,tdee))}
  const ref=Math.min(kg,30*(e.cm/100)**2),pk=lock?1.2:e.goal==='mant'?1.4:e.goal==='musculo'?1.7:1.8,kcal=r10(k),p=r5(ref*pk),f=Math.max(Math.round(.7*ref),r5(kcal*.28/9)),c=r5((kcal-4*p-9*f)/4);
  return{kcal,p,f,c,lock,bmr:Math.round(bmr),pal:Math.round(pal*100)/100,tdee:r10(tdee),pk,adj,why,water:e.sex==='m'?2.5:2,bmi}}
/* ================= MENÚ ================= */
const nut=(id,g)=>{const f=FD[id];return{k:f[1]*g/100,p:f[2]*g/100,f:f[3]*g/100,c:f[4]*g/100}};
const sum=l=>l.reduce((a,b)=>({k:a.k+b.k,p:a.p+b.p,f:a.f+b.f,c:a.c+b.c}),{k:0,p:0,f:0,c:0});
const step=id=>id==='huevo'?50:id==='pan'?32:10,rnd=(id,g)=>Math.max(step(id),Math.round(g/step(id))*step(id));
/* porciones reales: [mínimo, máximo] en gramos */
const LIM={huevo:[50,150],pan:[32,128],mani:[15,40],queso:[30,60],yogur:[120,250],avena:[30,110],atun:[60,150],pollo:[60,260],muslo:[60,260],jurel:[60,260],arroz:[80,420],papa:[100,500],camote:[100,500],quinua:[80,420],
 lenteja:[80,220],frejol:[80,220],garbanzo:[80,300],platano:[80,220],manzana:[100,250],naranja:[100,250],papaya:[100,300],palta:[30,80]};
const lim=(id,g,b)=>{const[a,z]=LIM[id]||[b*.3,b*2.6];return Math.min(z,Math.max(a,g))};
const eggy=D=>D[1].some(x=>x[0]==='huevo');
/* huevo en una sola comida del día */
function dishOf(sl,di,egg){const l=DISH[sl];let n=(di+((S.fd||{})[sl]||0))%l.length;for(let j=0;egg&&eggy(l[n])&&j<l.length;j++)n=(n+1)%l.length;return n}
/* primero la proteína, luego el carbohidrato hasta llegar a las calorías; dk y dp corrigen lo que falte en el día */
function build(sl,di,T,dk=0,dp=0,egg=false){const n=dishOf(sl,di,egg),D=DISH[sl][n],s=SLOTS.find(x=>x[0]===sl),K=T.kcal*s[2]+dk,Pt=T.p*s[3]+dp,sw=(S.fs||{})[sl+n]||{},z=Math.min(1.5,Math.max(.6,T.kcal/2100));
  const it=D[1].map(([id,g,r])=>{const to=egg&&sw[id]==='huevo'?null:sw[id],q=r==='p'?2:r==='c'?4:to?grpOf(id)[1]:0,b=to&&q?g*FD[id][q]/FD[to][q]:g;return{id:to||id,o:id,b,g:b,r}});
  it.forEach(i=>{if(!i.r)i.g=i.id==='leche'?(z<.75?122:244):i.id==='aceite'?Math.round(i.g*z/4.5)*4.5||4.5:rnd(i.id,(LIM[i.id]?lim(i.id,i.g*z,i.b):i.g*z))});
  const base=sum(it.filter(i=>!i.r).map(i=>nut(i.id,i.g))),P0=it.find(i=>i.r==='p'),C0=it.find(i=>i.r==='c'),cap=(i,g)=>rnd(i.id,Math.min(lim(i.id,g,i.b),sl==='des'&&i.id==='huevo'?100:1e4));
  let gc=C0.b;for(let j=0;j<4;j++){P0.g=cap(P0,(Pt-base.p-nut(C0.id,gc).p)/PDEN[P0.id]);gc=lim(C0.id,(K-base.k-nut(P0.id,P0.g).k)/(FD[C0.id][1]/100),C0.b)}
  C0.g=cap(C0,gc);return{sl,n,name:D[0],prep:D[2],it,t:sum(it.map(i=>nut(i.id,i.g)))}}
function menu(di,T){let M,dk=0,dp=0;for(let j=0;j<6;j++){let egg=false;M=SLOTS.map(([k])=>{const w=k==='alm'?.5:k==='cen'?.35:k==='des'?.15:0;const m=build(k,di,T,dk*w,k==='des'?0:dp*(k==='alm'?.55:k==='cen'?.45:0),egg);egg=egg||m.it.some(i=>i.id==='huevo');return m});const t=sum(M.map(m=>m.t));dk+=T.kcal-t.k;dp+=T.p-t.p}
  /* si aún falta energía, se completa con maní y plátano en las meriendas */
  const more=(m,id,g)=>{const e=m.it.find(i=>i.id===id);if(e)e.g+=g;else m.it.push({id,o:id,g,b:g,x:1});m.t=sum(m.it.map(i=>nut(i.id,i.g)))};
  const add=[[1,'platano',100],[3,'mani',20],[3,'platano',100],[1,'mani',20],[0,'platano',100],[0,'mani',20],[4,'palta',60],[2,'palta',60],[2,'platano',100],[4,'naranja',150],[2,'naranja',150]];
  for(const[i,id,g]of add){const f=T.kcal-sum(M.map(m=>m.t)).k,k=nut(id,g).k;if(f<k*.6)continue;more(M[i],id,g)}
  /* si sobra, se reduce a la mitad lo que más pesa y no aporta proteína */
  for(let j=0;j<12;j++){const o=sum(M.map(m=>m.t)).k-T.kcal;if(o<T.kcal*.04)break;const c=M.flatMap(m=>m.it.filter(i=>i.r!=='p'&&!i.h&&grpOf(i.id)?.[0]!=='v'&&(i.id!=='leche'||i.g>200)&&(i.id!=='pan'||i.g>32)&&nut(i.id,i.g).k>40).map(i=>[m,i])).sort((a,b)=>nut(b[1].id,b[1].g).k-nut(a[1].id,a[1].g).k)[0];if(!c)break;const[m,i]=c;i.h=1;i.g=i.id==='leche'?122:i.id==='aceite'?4.5:rnd(i.id,Math.max((LIM[i.id]||[0])[0],i.g/2,i.g-o/(FD[i.id][1]/100)));m.t=sum(m.it.map(x=>nut(x.id,x.g)))}
  /* último recurso con pocas calorías: quitar un acompañamiento, nunca la proteína ni la verdura */
  const opt=(m,i,h)=>m.it.length>1&&i.r!=='p'&&(!i.r?['palta','platano','papaya','naranja','manzana','aceite','lenteja','frejol'].includes(i.id):(h===1||h===3)?['mani','platano','avena','pan'].includes(i.id)&&m.it.filter(x=>x.r).length>1:h===4&&['arroz','papa','camote','pan'].includes(i.id));
  for(let j=0;j<4;j++){const o=sum(M.map(m=>m.t)).k-T.kcal;if(o<T.kcal*.06)break;const c=M.flatMap((m,h)=>m.it.filter(i=>opt(m,i,h)).map(i=>[m,i,Math.abs(nut(i.id,i.g).k-o)])).sort((a,b)=>a[2]-b[2])[0];if(!c)break;const[m,i]=c;m.it=m.it.filter(x=>x!==i);(m.cut=m.cut||[]).push(i.id);m.t=sum(m.it.map(x=>nut(x.id,x.g)))}
  return M}
const swaps=id=>{const g=grpOf(id);return g?g[2].filter(x=>x!==id):[]};
const gTxt=i=>{const f=FD[i.id];if(f[7]){const n=Math.round(i.g/f[7]);return`${n} ${f[8]}${n>1?'s':''} · ${i.g} g`}return i.id==='leche'?(i.g>200?'1 taza · 244 g':'media taza · 122 g'):i.id==='aceite'?`${fk(i.g/4.5)} cdta · ${fk(i.g)} g`:`${Math.round(i.g)} g`};
const dishName=m=>{const c=m.it.filter(i=>i.id!==i.o);return c.length||(m.cut||[]).some(x=>x!=='aceite')?m.it.filter(i=>i.r||c.includes(i)).map(i=>FD[i.id][0].toLowerCase()).join(', ').replace(/^./,x=>x.toUpperCase()):m.name};
/* ================= PANTALLA COMER ================= */
let fday=null;
const macro=(l,v)=>`<div><b class="num">${v}<small> g</small></b><span>${l}</span></div>`;
const dias=d=>`<div class="strip" role="group" aria-label="Día del menú">${DAY3.map((x,i)=>`<button class="d fd ${i===d?'on':''}" aria-pressed="${i===d}" data-act="fday" data-v="${i}">${x}</button>`).join('')}</div>`;
function vCom(){const T=targets(),ti=todayIdx(),d=fday==null?ti:fday;
  if(!T)return`<h1>Comer</h1><p class="meta mut" style="margin:10px 0 22px;font-size:17px">Para calcular tu comida necesito edad, estatura y objetivo.</p><button class="btn pri xl" data-act="eval" style="width:100%">Hacer la evaluación · 2 min</button>`;
  const M=menu(d,T),tt=sum(M.map(m=>m.t));
  if(T.lock)return`<h1>Comer</h1><p class="warn">${S.ev.med?'Por tu condición médica o medicación':'Por tu edad'}, tus calorías y cantidades debe fijarlas un profesional de la salud.</p><p class="mut" style="margin:18px 0 12px">Mientras tanto, ideas de comidas caseras. Confírmalas con ese profesional.</p>${dias(d)}<div class="rows" style="margin-top:16px">${M.map((m,i)=>`<button class="row meal" data-act="meal" data-v="${i}"><div class="t"><span>${SLOTS[i][1]}</span><b>${dishName(m)}</b></div></button>`).join('')}</div>`;
  return`<h1>Comer</h1><section class="kc"><p><b class="num">${T.kcal}</b><span>kcal al día</span></p><div class="recap">${macro('proteína',T.p)}${macro('carbohidrato',T.c)}${macro('grasa',T.f)}</div>
   <p class="small mut">Agua: unos ${fk(T.water)} litros al día, contando la de los alimentos. ${plan()[d]?'Medio litro más si entrenas.':''}</p>${T.why?`<p class="small hot" style="margin-top:8px">${T.why}</p>`:''}
   <button class="lk" data-act="fwhy">Cómo se calcula</button></section>
  ${dias(d)}
  <div class="rows" style="margin-top:16px">${M.map((m,i)=>`<button class="row meal" data-act="meal" data-v="${i}"><div class="t"><span>${SLOTS[i][1]}</span><b>${dishName(m)}</b></div><div class="q num">${r5(m.t.k)}<small>${Math.round(m.t.p)} g prot.</small></div></button>`).join('')}</div>
  <p class="small mut num" style="margin-top:14px">Total del menú: ${r10(tt.k)} kcal · ${Math.round(tt.p)} g de proteína · ${Math.round(tt.c)} g de carbohidrato · ${Math.round(tt.f)} g de grasa</p>`}
const XB=`<button class="xbtn" data-act="closeSheet" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
function sheet(h){if(!$('#sheet').classList.contains('on'))history.pushState({ov:1},'');const st=$('#sheet').classList.contains('on')?$('#sheet').scrollTop:0;$('#sheet').innerHTML=`<div class="sheet-in">${XB}<div class="sbody plain">${h}</div></div>`;$('#sheet').classList.add('on');$('#sheet').scrollTop=st;mountAnims()}
let mealI=0,subI=null;
function openMeal(i){mealI=i;const T=targets(),d=fday==null?todayIdx():fday,m=menu(d,T)[i],k=m.sl;
  sheet(`<p class="mut">${SLOTS[i][1]}</p><h1>${dishName(m)}</h1>${T.lock?'':`<div class="recap four"><div><b class="num">${r5(m.t.k)}</b><span>kcal</span></div>${macro('proteína',Math.round(m.t.p))}${macro('carbohidr.',Math.round(m.t.c))}${macro('grasa',Math.round(m.t.f))}</div>`}
   <h2>Ingredientes</h2><div class="ing">${m.it.map((x,j)=>{const f=FD[x.id],sw=swaps(x.o).concat(x.o).filter(y=>!(y==='huevo'&&(k==='alm'||menu(d,T).some((q,h)=>h!==i&&q.it.some(e=>e.id==='huevo'))))&&y!==x.id&&grpOf(y)&&!x.x);return`<div class="hist"><span><b>${f[0]}</b>${f[6]?` <span class="mut">${f[6]}</span>`:''}</span><span class="num">${T.lock?'':gTxt(x)}</span></div>${sw.length&&!T.lock?(subI===j?`<div class="alts">${sw.map(y=>`<button data-act="fsub" data-k="${x.o}" data-v="${y}" data-n="${k+m.n}">${FD[y][0]}</button>`).join('')}</div>`:`<button class="lk" data-act="fopen" data-v="${j}">Cambiar ${f[0].toLowerCase()}</button>`):''}`}).join('')}</div>
   <h2 style="margin-top:26px">Preparación</h2>${m.cut?`<p class="small mut">Hoy va sin ${m.cut.map(x=>FD[x][0].toLowerCase()).join(' ni ')}, para no pasarte de calorías.</p>`:''}<p style="margin-top:8px">${m.prep}</p>
   <button class="btn" data-act="fnext" data-v="${k}" style="width:100%;margin-top:26px">Ver otro plato</button>`)}
function openFwhy(){const T=targets(),e=S.ev,r=(a,b)=>`<div class="hist"><span class="mut">${a}</span><b class="num" style="text-align:right">${b}</b></div>`;
  sheet(`<h1>Cómo se calcula</h1><div class="card" style="margin:20px 0">${r('En reposo (Mifflin-St Jeor)',T.bmr+' kcal')}${r('Actividad: trabajo y entreno','× '+fk(T.pal))}${r('Mantenimiento',T.tdee+' kcal')}${T.lock?'':r(`Objetivo: ${GOALS[e.goal][0].toLowerCase()}`,T.kcal+' kcal')+r('Proteína',fk(T.pk)+' g por kilo')+r('Grasa','28 % de las kcal')+r('Carbohidratos','el resto')}</div>
   <p>Es una estimación: puede fallar un 10 %. Cuando tengas 4 pesos en 3 semanas, la ajusto con tu resultado real.</p><p style="margin-top:12px">Nunca bajo de tu gasto en reposo ni quito más de 500 kcal.</p>
   <h2 style="margin-top:26px">Alimentos</h2><p style="margin-top:8px">Valores del Departamento de Agricultura de EE. UU. (USDA FoodData Central, SR Legacy; el yogur, de FNDDS). Las tablas peruanas no se pudieron consultar. Parte se tomó de nutritionvalue.org, que republica esos datos; ahí las calorías vienen de la etiqueta redondeada. Los pesos son del alimento ya cocido, salvo la avena.</p>
   <p class="small mut" style="margin-top:12px">Si tienes una alergia, cambia el alimento o el plato. No es una dieta médica.</p>`)}
