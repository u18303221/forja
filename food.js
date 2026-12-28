/* ================= ALIMENTOS =================
   Por 100 g: [nombre, kcal, proteína, grasa, carbohidrato, fibre, base, medida casera (g, texto)].
   Fuente: USDA FoodData Central, SR Legacy (yogur: USDA FNDDS). */
const FD={
huevo:['Huevo',155,12.6,10.6,1.12,0,'cocido',50,'huevo'],pollo:['Pechuga de pollo',165,31,3.57,0,0,'cocida, sin piel'],muslo:['Muslo de pollo',179,24.8,8.15,0,0,'cocido, sin piel'],
jurel:['Jurel o caballa',201,25.7,10.1,0,0,'cocido'],bonito:['Bonito',132,28.2,1.29,0,0,'cocido'],higado:['Hígado de pollo',167,24.5,6.51,.87,0,'cocido'],atun:['Atún en aceite',198,29.1,8.21,0,0,'escurrido'],
arroz:['Arroz',130,2.69,.28,28.2,.4,'cocido'],papa:['Papa',87,1.87,.1,20.1,1.8,'cocida'],camote:['Camote',76,1.37,.14,17.7,2.5,'cocido'],quinua:['Quinua',120,4.4,1.92,21.3,2.8,'cocida'],
avena:['Avena',379,13.2,6.52,67.7,10.1,'en crudo'],pan:['Pan integral',253,12.4,3.5,42.7,6,'',32,'rebanada'],
lenteja:['Lentejas',116,9.02,.38,20.1,7.9,'cocidas'],frejol:['Frejoles',127,8.67,.5,22.8,6.4,'cocidos'],pallar:['Pallares',115,7.8,.38,20.9,7,'cocidos'],garbanzo:['Garbanzos',164,8.86,2.59,27.4,7.6,'cocidos'],
platano:['Plátano',89,1.09,.33,22.8,2.6,'pelado'],papaya:['Papaya',43,.47,.26,10.8,1.7,'pelada'],manzana:['Manzana',52,.26,.17,13.8,2.4,''],naranja:['Naranja',47,.94,.12,11.8,2.4,'pelada'],
yogur:['Yogur natural',78,3.82,4.48,5.57,0,'entero'],leche:['Leche baja en grasa',42,3.37,.97,4.99,0,''],queso:['Queso fresco',299,18.1,23.8,2.98,0,''],
brocoli:['Brócoli',35,2.38,.41,7.18,3.3,'cocido'],lechuga:['Lechuga',14,1.36,.15,2.86,1.3,''],tomate:['Tomate',18,.88,.2,3.89,1.2,''],cebolla:['Cebolla',40,1.1,.1,9.34,1.7,''],
palta:['Palta',160,2,14.7,8.53,6.7,''],aceite:['Aceite de oliva',881,0,100,0,0,''],mani:['Maní',568,25.8,49.2,16.1,8.5,'sin sal']};
/* sustituciones: mismo papel en el plato; se iguala la proteína o el carbohidrato */
const FG=[['p',2,['pollo','muslo','bonito','jurel','atun','huevo']],['c',4,['arroz','papa','camote','quinua']],['l',4,['lenteja','frejol','pallar','garbanzo']],['f',4,['platano','papaya','manzana','naranja']],['v',0,['brocoli','lechuga','tomate']]];
const grpOf=id=>FG.find(g=>g[2].includes(id));
/* objetivos por comida: [nombre, parte de kcal, parte de proteína] */
/* medidas caseras del USDA: taza o unidad mediana en gramos */
const HOME={arroz:[158,'taza'],quinua:[185,'taza'],lenteja:[198,'taza'],frejol:[172,'taza'],brocoli:[156,'taza'],platano:[118,'mediano','medianos'],naranja:[131,'mediana','medianas'],tomate:[123,'mediano','medianos']};
const QT=['','¼','½','¾'];
const homeTxt=(id,g)=>{const h=HOME[id];if(!h)return'';const q=Math.max(1,Math.round(g/h[0]*4)),w=q>>2;return`${w||''}${QT[q%4]} ${q>4?h[2]||h[1]+'s':h[1]}`};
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
 ['Pallares con arroz y bonito',[['pallar',150],['bonito',90,'p'],['arroz',130,'c'],['cebolla',30],['tomate',80],['aceite',7]],'Guisa los pallares con la cebolla y el tomate. Sirve con arroz y bonito a la plancha.'],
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
/* peso de referencia: promedio de los últimos 7 días con registro */
const refKg=()=>{const w=S.weights,z=w[w.length-1];if(!z)return null;const f=noon(z.d)-7*DAYMS,l=w.filter(x=>+noon(x.d)>f);return Math.round(l.reduce((t,x)=>t+x.kg,0)/l.length*10)/10};
function targets(kg0){const e=S.ev,kg=kg0||refKg();if(!e||!kg)return null;
  const bmr=10*kg+6.25*e.cm-5*e.age+(e.sex==='m'?5:-161),pal=ACT[e.act||0]+.035*daysOf(S.pw)+.02*cplan().filter(Boolean).length,tdee=bmr*pal,bmi=kg/(e.cm/100)**2,lock=care(e),low=bmi<20;
  /* suelo: gasto en reposo, 1500/1200 kcal y nunca más de 500 bajo el mantenimiento; techo: +300 */
  const floor=low?tdee:Math.min(tdee,Math.max(bmr,e.sex==='m'?1500:1200,tdee-500)),top=tdee+300;let base=tdee;
  if(!lock){if(e.goal==='grasa'&&!low)base=tdee-Math.min(500,tdee*.17);else if(e.goal==='recomp'&&!low)base=tdee*.92;else if(e.goal==='musculo')base=tdee+Math.min(300,tdee*.09);base=Math.min(top,Math.max(floor,base))}
  const adj=lock?0:(S.tj||[]).reduce((t,x)=>t+x.k,0),m=lock?null:S.tg,ref=Math.min(kg,30*(e.cm/100)**2),cl=(x,a,b)=>Math.min(b,Math.max(a,x));
  const kcal=r10(cl(m&&m.k?m.k:base+adj,floor,top)),pk=lock?1.2:e.goal==='mant'?1.4:e.goal==='musculo'?1.7:e.goal==='recomp'?1.85:1.8,p=r5(cl(m&&m.p?m.p:ref*pk,ref*1.2,ref*2.2)),f=Math.max(Math.round(.7*ref),r5(kcal*.28/9)),c=Math.max(0,r5((kcal-4*p-9*f)/4));
  return{kcal,p,f,c,lock,kg,bmr:Math.round(bmr),pal:Math.round(pal*100)/100,tdee:r10(tdee),base:r10(base),adj,man:!!m,pk:Math.round(p/ref*100)/100,ref,floor:Math.ceil(floor/10)*10,top:Math.floor(top/10)*10,water:e.sex==='m'?2.5:2,bmi}}
/* ================= MENÚ ================= */
const nut=(id,g)=>{const f=FD[id];return{k:f[1]*g/100,p:f[2]*g/100,f:f[3]*g/100,c:f[4]*g/100}};
const sum=l=>l.reduce((a,b)=>({k:a.k+b.k,p:a.p+b.p,f:a.f+b.f,c:a.c+b.c}),{k:0,p:0,f:0,c:0});
const step=id=>id==='huevo'?50:id==='pan'?32:10,rnd=(id,g)=>Math.max(step(id),Math.round(g/step(id))*step(id));
/* porciones reales: [mínimo, máximo] en gramos */
const LIM={huevo:[50,150],pan:[32,128],mani:[15,40],queso:[30,60],yogur:[120,250],avena:[30,110],atun:[60,150],pollo:[60,260],muslo:[60,260],jurel:[60,260],bonito:[60,260],pallar:[80,220],arroz:[80,420],papa:[100,500],camote:[100,500],quinua:[80,420],
 lenteja:[80,220],frejol:[80,220],garbanzo:[80,300],platano:[80,220],manzana:[100,250],naranja:[100,250],papaya:[100,300],palta:[30,80]};
const lim=(id,g,b)=>{const[a,z]=LIM[id]||[b*.3,b*2.6];return Math.min(z,Math.max(a,g))};
const eggy=D=>D[1].some(x=>x[0]==='huevo');
/* huevo en una sola comida del día */
function dishOf(sl,di,egg){const l=DISH[sl];let n=(di+((S.fd||{})[sl]||0))%l.length;for(let j=0;(egg&&eggy(l[n])||S.eco&&sl==='des'&&l[n][1][0][0]==='quinua')&&j<l.length;j++)n=(n+1)%l.length;return n}
/* primero la proteína, luego el carbohidrato hasta llegar a las calorías; dk y dp corrigen lo que falte en el día */
/* con entreno de noche: más comida antes, cena moderada después */
const PM={des:.24,mm:.08,alm:.32,mer:.14,cen:.22};
const ECO={pollo:'muslo',quinua:'arroz'};
function build(sl,di,T,dk=0,dp=0,egg=false){const n=dishOf(sl,di,egg),D=DISH[sl][n],s=SLOTS.find(x=>x[0]===sl),K=T.kcal*(pm()&&trainDay(di)?PM[sl]:s[2])+dk,Pt=T.p*s[3]+dp,sw=(S.fs||{})[sl+n]||{},z=Math.min(1.5,Math.max(.6,T.kcal/2100));
  const it=D[1].map(([id,g,r])=>{const to=egg&&sw[id]==='huevo'?null:sw[id]||(S.eco&&ECO[id]&&!(id==='quinua'&&sl==='des')?ECO[id]:null),q=r==='p'?2:r==='c'?4:to?grpOf(id)[1]:0,b=to&&q?g*FD[id][q]/FD[to][q]:g;return{id:to||id,o:id,b,g:b,r}});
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
const gTxt=i=>{const f=FD[i.id];if(f[7]){const n=Math.round(i.g/f[7]);return`${n} ${f[8]}${n>1?'s':''} · ${i.g} g`}return i.id==='leche'?(i.g>200?'1 taza · 244 g':'media taza · 122 g'):i.id==='aceite'?`${fk(i.g/4.5)} cdta · ${fk(i.g)} g`:`${homeTxt(i.id,i.g)?homeTxt(i.id,i.g)+' · ':''}${Math.round(i.g)} g`};
const dishName=m=>{const c=m.it.filter(i=>i.id!==i.o);return c.length||(m.cut||[]).some(x=>x!=='aceite')?m.it.filter(i=>i.r||c.includes(i)).map(i=>FD[i.id][0].toLowerCase()).join(', ').replace(/^./,x=>x.toUpperCase()):m.name};
/* ================= PANTALLA COMER ================= */
let fday=null;
const macro=(l,v)=>`<div><b class="num">${v}<small> g</small></b><span>${l}</span></div>`;
const dias=d=>`<div class="strip" role="group" aria-label="Día del menú">${DAY3.map((x,i)=>`<button class="d fd ${i===d?'on':''}" aria-pressed="${i===d}" data-act="fday" data-v="${i}">${x}</button>`).join('')}</div>`;
const dayKey=i=>{const d=monday();d.setDate(d.getDate()+i);return dkey(d)};
const bar=(l,v,t,u)=>`<div class="fb"><span>${l}</span><div role="img" aria-label="${l}: ${Math.round(v)} de ${t} ${u}"><i style="width:${Math.min(100,t?v/t*100:0)}%"></i></div><b class="num">${Math.round(v)}<small> / ${t} ${u}</small></b></div>`;
const pack=(s,n,t,k=1)=>[s,n,Math.round(t.k*k),Math.round(t.p*k),Math.round(t.f*k),Math.round(t.c*k)];
function putLog(dk,row,rm){const o={...(S.fl||{})},lim=since(120);let l=[...(o[dk]||[])];if(rm!=null)l.splice(rm,1);if(row)l.push(row);if(l.length)o[dk]=l;else delete o[dk];for(const d in o)if(d<lim)delete o[d];S.fl=o;save()}
function vCom(){const T=targets(),ti=todayIdx(),d=fday==null?ti:fday;
  if(!T)return`<h1>Comer</h1><p class="meta mut" style="margin:10px 0 22px;font-size:17px">Para calcular tu comida necesito edad, estatura y objetivo.</p><button class="btn pri xl" data-act="eval" style="width:100%">Hacer la evaluación · 2 min</button>`;
  const M=menu(d,T),tt=sum(M.map(m=>m.t)),h=times(d),dk=dayKey(d),L=(S.fl||{})[dk]||[],E=eaten(dk),can=d<=ti;
  if(T.lock)return`<h1>Comer</h1><p class="warn">${S.ev.med?'Por tu condición médica o medicación':'Por tu edad'}, tus calorías y cantidades debe fijarlas un profesional de la salud.</p><p class="mut" style="margin:18px 0 12px">Mientras tanto, ideas de comidas caseras. Confírmalas con ese profesional.</p>${dias(d)}<div class="rows" style="margin-top:16px">${M.map((m,i)=>`<button class="row meal" data-act="meal" data-v="${i}"><div class="t"><span>${SLOTS[i][1]}</span><b>${dishName(m)}</b></div></button>`).join('')}</div>`;
  return`<h1>Comer</h1><div style="margin:16px 0">${dias(d)}</div>
  <section class="card eat"><p class="kbig"><b class="num">${can?Math.round(E.k):T.kcal}</b><span>${can?`de ${T.kcal} kcal`:'kcal previstas'}</span></p>${bar('Proteína',can?E.p:tt.p,T.p,'g')}${bar('Carbohidrato',can?E.c:tt.c,T.c,'g')}${bar('Grasa',can?E.f:tt.f,T.f,'g')}
   <div class="lks"><button class="lk" data-act="fwhy">Cómo se calcula</button><button class="lk" data-act="ftg">Ajustar</button></div></section>
  <div class="rows" style="margin-top:16px">${M.map((m,i)=>{const k=SLOTS[i][0],j=L.findIndex(x=>x[0]===k),tg=slotTag(k,d),x=j>=0?L[j]:null;return`<div class="row meal mr ${x?'ate':''}"><button class="t" data-act="meal" data-v="${i}"><span class="num">${hm(h[k])} · ${SLOTS[i][1]}${tg?` <i>${tg}</i>`:''}</span><b>${x?x[1]:dishName(m)}</b><span class="num">${x?x[2]:r5(m.t.k)} kcal · ${x?x[3]:Math.round(m.t.p)} g prot.</span></button>${can?`<button class="ck" data-act="ate" data-v="${i}" aria-pressed="${!!x}" aria-label="${x?'Quitar':'Marcar como comido'}: ${SLOTS[i][1]}"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>`:''}</div>`}).join('')}
  ${L.map((x,j)=>x[0]==='x'?`<div class="row meal mr ate"><div class="t"><span>Extra</span><b>${escH(x[1])}</b><span class="num">${x[2]} kcal · ${x[3]} g prot.</span></div><button class="ck rm" data-act="fdelx" data-v="${j}" aria-label="Quitar ${escH(x[1])}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`:'').join('')}</div>
  ${can?'<button class="btn" data-act="fadd" style="width:100%;margin-top:12px">Comí otra cosa</button>':''}
  <button class="btn" data-act="shop" style="width:100%;margin-top:12px">Lista de compras de la semana</button>
  <div class="set eco"><label>Menú</label><div class="seg"><button class="${S.eco?'':'on'}" aria-pressed="${!S.eco}" data-act="eco" data-v="false">Variado</button><button class="${S.eco?'on':''}" aria-pressed="${!!S.eco}" data-act="eco" data-v="true">Económico</button></div></div>
  <p class="small mut num" style="margin-top:14px">Menú del día: ${r10(tt.k)} kcal, ${Math.round(tt.p)} g de proteína, ${Math.round(tt.c)} de carbohidrato y ${Math.round(tt.f)} de grasa. Agua: unos ${fk(T.water)} litros${trainDay(d)?', y medio más si entrenas':''}.</p>
  ${pm()&&trainDay(d)?`<p class="small mut" style="margin-top:8px">De noche: evita café y té desde las ${hm(S.bed-8)} y cena algo que no te caiga pesado.</p>`:''}`}
/* otro alimento: de la tabla o con los datos de la etiqueta */
function openFadd(){const l=Object.entries(FD).sort((a,b)=>a[1][0].localeCompare(b[1][0],'es'));
  sheet(`<h1>Comí otra cosa</h1><form class="fa" data-form="fadd"><label>Alimento<select name="id" data-sel="fa">${l.map(([k,f])=>`<option value="${k}">${f[0]}${f[6]?`, ${f[6]}`:''}</option>`).join('')}</select></label><label>Gramos<input name="g" type="number" inputmode="numeric" min="1" max="2000" value="100" data-fag></label><p class="num mut" id="faTxt"></p><button class="btn pri">Añadir</button></form>
  <h2 style="margin-top:32px">No está en la lista</h2><p class="small mut" style="margin:6px 0 14px">Usa los datos de la etiqueta. No calculo platos que no conozco.</p><form class="fa" data-form="flab"><label>Nombre<input name="n" maxlength="40" required></label><div class="two2"><label>Calorías<input name="k" type="number" inputmode="numeric" min="0" max="4000" required></label><label>Proteína, g<input name="p" type="number" inputmode="decimal" step="0.1" min="0" max="300" required></label><label>Carbohidrato, g<input name="c" type="number" inputmode="decimal" step="0.1" min="0" max="600"></label><label>Grasa, g<input name="f" type="number" inputmode="decimal" step="0.1" min="0" max="300"></label></div><button class="btn">Añadir</button></form>`);faTxt()}
function faTxt(){const f=document.querySelector('[data-form=fadd]');if(!f)return;const id=f.elements.id.value,g=+f.elements.g.value||0,n=nut(id,g),h=g?homeTxt(id,g):'';$('#faTxt').textContent=`${h?h+' · ':''}${Math.round(n.k)} kcal · ${Math.round(n.p)} g de proteína`}
/* objetivos a mano, dentro de límites seguros */
function openTg(){const T=targets(),st=(l,k,v,u)=>`<div class="stp"><span>${l}</span><button class="btn" data-act="tg" data-k="${k}" data-v="-1" aria-label="Menos ${l}">−</button><b class="num">${v}<small> ${u}</small></b><button class="btn" data-act="tg" data-k="${k}" data-v="1" aria-label="Más ${l}">+</button></div>`;
  sheet(`<h1>Ajustar</h1><div class="card" style="margin:20px 0">${st('Calorías','k',T.kcal,'kcal')}${st('Proteína','p',T.p,'g')}</div><p>Carbohidrato ${T.c} g y grasa ${T.f} g se recalculan solos.</p><p class="small mut" style="margin-top:10px">Límites para ti: de ${T.floor} a ${T.top} kcal. ${T.man?'Con valores a mano no te propongo cambios de calorías.':'Ahora usas lo calculado.'}</p>${T.man?'<button class="btn" data-act="tgAuto" style="width:100%;margin-top:20px">Volver a lo calculado</button>':''}`)}
function setTg(k,v){const T=targets(),c=(x,a,b)=>Math.min(b,Math.max(a,x));S.tg=k==='k'?{k:c(T.kcal+50*v,T.floor,T.top),p:T.p}:{k:T.kcal,p:c(T.p+5*v,Math.ceil(T.ref*1.2/5)*5,Math.floor(T.ref*2.2/5)*5)};save();openTg();render()}
/* ================= COMPRAS ================= */
/* de cocido a crudo: menestras y granos por calorías, carnes por proteína (USDA, crudo y cocido) */
const RAW={arroz:.356,quinua:.326,frejol:.387,pallar:.34,garbanzo:.434,lenteja:.387,pollo:1.38,muslo:1.26,jurel:1.28,bonito:1.28};
const SHOP=[['Carnes y pescado',['pollo','muslo','jurel','bonito','atun']],['Huevos y lácteos',['huevo','leche','yogur','queso']],['Granos y menestras',['arroz','quinua','avena','pan','lenteja','frejol','pallar','garbanzo']],['Tubérculos y verduras',['papa','camote','brocoli','lechuga','tomate','cebolla','palta']],['Frutas y otros',['platano','papaya','manzana','naranja','mani','aceite']]];
function shopping(){const T=targets(),o={};for(let d=0;d<7;d++)for(const m of menu(d,T))for(const i of m.it)o[i.id]=(o[i.id]||0)+i.g;
  return SHOP.map(([n,l])=>[n,l.filter(id=>o[id]).map(id=>{const g=o[id]*(RAW[id]||1),up=Math.ceil(g/50-.01)*50;return[id,FD[id][0],id==='huevo'?`${Math.ceil(g/50)} unidades`:id==='pan'?`${Math.ceil(g/32)} rebanadas`:id==='leche'?(l=>`${fk(l)} litro${l>1?'s':''}`)(Math.ceil(g/250)/4):id==='aceite'?`${Math.ceil(g/4.5)} cucharaditas`:up>=1000?`${fk(up/1000)} kg`:`${up} g`]})]).filter(x=>x[1].length)}
const wkNow=()=>dkey(monday());
function openShop(){const l=shopping(),dn=S.shop&&S.shop.w===wkNow()?S.shop.d:[];
  sheet(`<h1>Compras</h1><p class="mut" style="margin-top:6px">Para 1 persona, 7 días del menú${S.eco?' económico':''}.</p>${l.map(([n,it])=>`<h2 class="shh">${n}</h2>${it.map(([id,t,q])=>`<button class="shp ${dn.includes(id)?'on':''}" aria-pressed="${dn.includes(id)}" data-act="shopT" data-v="${id}"><i><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>${t}</span><b class="num">${q}</b></button>`).join('')}`).join('')}
   <button class="btn pri" data-act="shopC" style="width:100%;margin-top:24px">Copiar lista</button><p class="small mut" style="margin-top:14px">Pesos aproximados. Granos, menestras y carnes van en crudo, sin hueso. Fruta, tubérculos y palta van limpios: compra un poco más por la cáscara. En lentejas y bonito, el paso a crudo es estimado con el del frejol y el del jurel.</p>`)}
const shopTxt=()=>shopping().map(([n,it])=>n+'\n'+it.map(x=>`- ${x[1]}: ${x[2]}`).join('\n')).join('\n\n');
const XB=`<button class="xbtn" data-act="closeSheet" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
function sheet(h){if(!$('#sheet').classList.contains('on'))history.pushState({ov:1},'');const st=$('#sheet').classList.contains('on')?$('#sheet').scrollTop:0;$('#sheet').innerHTML=`<div class="sheet-in">${XB}<div class="sbody plain">${h}</div></div>`;$('#sheet').classList.add('on');$('#sheet').scrollTop=st;mountAnims()}
let mealI=0,subI=null;
function openMeal(i){mealI=i;const T=targets(),d=fday==null?todayIdx():fday,m=menu(d,T)[i],k=m.sl;
  sheet(`<p class="mut">${SLOTS[i][1]}</p><h1>${dishName(m)}</h1>${T.lock?'':`<div class="recap four"><div><b class="num">${r5(m.t.k)}</b><span>kcal</span></div>${macro('proteína',Math.round(m.t.p))}${macro('carbohidr.',Math.round(m.t.c))}${macro('grasa',Math.round(m.t.f))}</div>`}
   <h2>Ingredientes</h2><div class="ing">${m.it.map((x,j)=>{const f=FD[x.id],sw=swaps(x.o).concat(x.o).filter(y=>!(y==='huevo'&&(k==='alm'||menu(d,T).some((q,h)=>h!==i&&q.it.some(e=>e.id==='huevo'))))&&y!==x.id&&grpOf(y)&&!x.x);return`<div class="hist"><span><b>${f[0]}</b>${f[6]?` <span class="mut">${f[6]}</span>`:''}</span><span class="num">${T.lock?'':gTxt(x)}</span></div>${sw.length&&!T.lock?(subI===j?`<div class="alts">${sw.map(y=>`<button data-act="fsub" data-k="${x.o}" data-v="${y}" data-n="${k+m.n}">${FD[y][0]}</button>`).join('')}</div>`:`<button class="lk" data-act="fopen" data-v="${j}">Cambiar ${f[0].toLowerCase()}</button>`):''}`}).join('')}</div>
   <h2 style="margin-top:26px">Preparación</h2>${m.cut?`<p class="small mut">Hoy va sin ${m.cut.map(x=>FD[x][0].toLowerCase()).join(' ni ')}, para no pasarte de calorías.</p>`:''}<p style="margin-top:8px">${m.prep}</p>
   ${!T.lock&&d<=todayIdx()?`<div class="two2" style="margin-top:22px"><button class="btn pri" data-act="ate" data-v="${i}" data-n="1">Lo comí</button><button class="btn" data-act="ate" data-v="${i}" data-n="0.5">Comí la mitad</button></div>`:''}
   <button class="btn" data-act="fnext" data-v="${k}" style="width:100%;margin-top:26px">Ver otro plato</button>`)}
function openFwhy(){const T=targets(),e=S.ev,r=(a,b)=>`<div class="hist"><span class="mut">${a}</span><b class="num" style="text-align:right">${b}</b></div>`;
  sheet(`<h1>Cómo se calcula</h1><div class="card" style="margin:20px 0">${r('Peso, promedio de tu última semana',fk(T.kg)+' kg')}${r('En reposo (Mifflin-St Jeor)',T.bmr+' kcal')}${r('Actividad: trabajo y entreno','× '+fk(T.pal))}${r('Mantenimiento',T.tdee+' kcal')}${T.lock?'':r(`Objetivo: ${GOALS[e.goal][0].toLowerCase()}`,T.base+' kcal')+(T.adj&&!T.man?r('Ajustes aceptados',(T.adj>0?'+':'−')+Math.abs(T.adj)+' kcal'):'')+(T.kcal!==T.base?r(T.man?'Puesto a mano':'Tu objetivo hoy',T.kcal+' kcal'):'')+r('Proteína',fk(T.pk)+' g por kilo')+r('Grasa','28 % de las kcal')+r('Carbohidratos','el resto')}</div>
   <p>Es una estimación: puede fallar un 10 %. Con 4 pesos en 3 semanas comparo peso, cintura, fuerza y lo que comes, y te propongo un cambio. Tú decides.</p><p style="margin-top:12px">Nunca bajo de tu gasto en reposo ni quito más de 500 kcal.</p>${(S.tj||[]).length?`<h2 style="margin-top:26px">Cambios</h2>${S.tj.slice().reverse().map(x=>`<div class="hist"><span><b class="num">${dm(x.d)} · ${x.k>0?'+':'−'}${Math.abs(x.k)} kcal</b><br><span class="small mut">${x.why}</span></span></div>`).join('')}`:''}
   <h2 style="margin-top:26px">Alimentos</h2><p style="margin-top:8px">Valores del Departamento de Agricultura de EE. UU. (USDA FoodData Central, SR Legacy; el yogur, de FNDDS). Las tablas peruanas no se pudieron consultar. Parte se tomó de nutritionvalue.org, que republica esos datos; ahí las calorías vienen de la etiqueta redondeada. Los pesos son del alimento ya cocido, salvo la avena. El bonito usa el valor del atún barrilete, el pescado más parecido en esa tabla. La taza de frejoles es la del frejol negro.</p>
   <p class="small mut" style="margin-top:12px">Si tienes una alergia, cambia el alimento o el plato. No es una dieta médica.</p>`)}
