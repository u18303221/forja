/* ================= ANÁLISIS: tendencias y propuestas con motivo ================= */
const DAYMS=864e5,noon=d=>new Date(d+'T12:00'),since=n=>dkey(new Date(Date.now()-n*DAYMS));
/* promedio semanal: [lunes, promedio] */
function weekly(l,f){const o={};for(const x of l||[]){const k=dkey(monday(noon(x.d)));(o[k]=o[k]||[]).push(f(x))}return Object.keys(o).sort().map(k=>[k,Math.round(o[k].reduce((a,b)=>a+b,0)/o[k].length*10)/10])}
/* pendiente por semana; null si hay pocos datos */
function slope(l,f,n,span,days=42){const w=(l||[]).filter(x=>x.d>=since(days));if(w.length<n)return null;const t=w.map(x=>noon(x.d)/(7*DAYMS)),v=w.map(f);if(t[t.length-1]-t[0]<span)return null;
  const a=t.reduce((x,y)=>x+y)/t.length,b=v.reduce((x,y)=>x+y)/v.length;return t.reduce((s,x,i)=>s+(x-a)*(v[i]-b),0)/t.reduce((s,x)=>s+(x-a)**2,0)}
const waistS=()=>slope(S.waist,x=>x.cm,2,2);
/* registro de un ejercicio: [fecha, meta, reps promedio, carga, serie completa] */
function hist(id){const o=[];for(const s of S.sessions)for(const[i,t,l,kg]of s.ex||[])if(i===id&&l.length)o.push([s.d,t,Math.round(l.reduce((a,b)=>a+b,0)/l.length*10)/10,kg||0]);return o}
const strIdx=(id,x)=>LOADED[id]&&LOADED[id][0]!=='r'&&x[3]?x[3]*(1+x[2]/30):x[2];
/* índice de fuerza: 100 = primer registro */
function strength(id){let h=hist(id);if(LOADED[id]&&LOADED[id][0]==='r'&&h.length)h=h.filter(x=>x[3]===h[h.length-1][3]);else if(LOADED[id]&&h.some(x=>x[3]))h=h.filter(x=>x[3]);if(!h.length)return[];const b=strIdx(id,h[0])||1;return h.map(x=>[x[0],Math.round(strIdx(id,x)/b*100)])}
const doneIds=()=>[...new Set(S.sessions.flatMap(s=>(s.ex||[]).map(e=>e[0])))].filter(id=>EX[id]);
function strengthAll(days=42){const f=since(days),l=doneIds().filter(id=>!EX[id].timed).map(id=>strength(id).filter(x=>x[0]>=f)).filter(h=>h.length>=3).map(h=>(h[h.length-1][1]/h[0][1]-1)*100).sort((a,b)=>a-b);return l.length?{pct:Math.round(l[l.length>>1]),n:l.length}:null}
/* sesiones hechas y previstas en las últimas semanas cerradas */
function adher(n=4){const f=S.sessions[0];if(!f)return null;const a=dkey(monday(noon(f.d>(S.since||'')?f.d:S.since))),w=weeks().slice(0,7).filter(x=>x[0]>=a&&x[0]>=(S.dsince||'')).slice(-n);if(!w.length)return null;const g=daysOf(S.pw);return{done:w.reduce((t,x)=>t+Math.min(g,x[1]),0),plan:g*w.length,weeks:w.length}}
const eaten=d=>sum(((S.fl||{})[d]||[]).map(x=>({k:x[2],p:x[3],f:x[4],c:x[5]})));
/* días con registro completo: al menos la mitad de las calorías; hoy no cuenta */
function foodAvg(n=7){const T=targets();if(!T)return null;const l=Object.keys(S.fl||{}).filter(d=>d>=since(n)&&d<dkey()).map(eaten).filter(e=>e.k>=T.kcal*.5);if(!l.length)return{n:0};const t=sum(l);return{n:l.length,k:t.k/l.length,p:t.p/l.length}}

/* ejercicio estancado: no llega a la meta en 2 de las 3 últimas veces, o 4 veces igual durante 3 semanas */
function stalled(){const now=new Set(cyc().flatMap(k=>routine(k).map(x=>x[0]))),o=[];
  for(const id of now){const h=hist(id),l=h.slice(-3);if(h.length<3||h[h.length-1][0]<since(21))continue;
    if(l.filter(x=>x[2]<x[1]-1).length>=2){o.push([id,'miss',l]);continue}
    const q=h.slice(-4);if(q.length===4&&!EX[id].timed&&(noon(q[3][0])-noon(q[0][0]))/DAYMS>=21&&q.every(x=>x[2]===q[0][2]&&x[3]===q[0][3]))o.push([id,'flat',q])}
  return o}
/* propuesta de calorías: máximo una cada 14 días y solo con datos suficientes */
function kcalPlan(){const T=targets(),e=S.ev;if(!T||T.lock||S.tg)return null;const last=(S.tj||[]).slice(-1)[0];if(last&&last.d>since(14))return null;
  const from=last&&last.d,W=S.weights.filter(x=>!from||x.d>=from),wk=weekly(W.filter(x=>x.d>=since(42)),x=>x.kg),s=slope(W,x=>x.kg,4,2.9);if(wk.length<3||s===null)return null;
  const kg=T.kg,ws=waistS(),st=strengthAll(),F=foodAvg(14),n1=v=>fk(Math.abs(Math.round(v*10)/10)),ok=F.n>=4&&Math.abs(F.k/T.kcal-1)<=.1;
  if(s<-kg*.01)return{k:150,t:'Comer 150 kcal más',why:`Bajas ${n1(s)} kg por semana, más del 1 % de tu peso. A ese ritmo también se pierde músculo.`};
  const cut=e.goal==='grasa'||e.goal==='recomp',flat=s>-.1,down=ws!==null&&ws<-.1,up=st&&st.pct>=3;
  if(cut&&flat){
    if(e.goal==='recomp'&&(down||up))return{t:'Mantener tus calorías',why:`Tu peso casi no cambia, pero ${[down?`tu cintura baja ${n1(ws)} cm por semana`:'',up?`tu fuerza subió ${st.pct} %`:''].filter(Boolean).join(' y ')}. Eso es recomposición.`};
    if(e.goal==='recomp'&&ws===null)return{t:'Mídete la cintura',why:'Tu peso no cambia y sin cintura no sé si pierdes grasa. Dos medidas en dos semanas bastan.',go:'prog'};
    if(!ok)return{t:F.n<4?'Registra tu comida 4 días':'Acércate a tu objetivo de calorías',why:F.n<4?'Tu peso no baja, pero no sé cuánto comes. No cambio calorías a ciegas.':`Comes unas ${r10(F.k)} kcal y tu objetivo es ${T.kcal}. Primero eso, luego ajusto.`,go:'com'};
    if(T.kcal-100<T.floor)return null;
    return{k:-100,t:'Comer 100 kcal menos',why:`Llevas ${wk.length} semanas sin bajar de peso${ws!==null?' ni de cintura':''} y cumples con la comida.`}}
  if(e.goal==='musculo'&&s<.05)return F.n>=4&&!ok?{t:'Llega a tus calorías',why:`Comes unas ${r10(F.k)} kcal de ${T.kcal}. Sin eso cuesta ganar músculo.`,go:'com'}:{k:100,t:'Comer 100 kcal más',why:`Tu peso no sube en ${wk.length} semanas.`};
  return null}
/* propuestas ordenadas por importancia; cada una dice por qué y tú decides */
function advice(){const o=[],T=targets(),hid=S.adv||{},add=(id,t,why,act,lb)=>{if(!(hid[id]>since(7)))o.push({id,t,why,act,lb})};if(!S.setup||S.alert)return o;
  const L=S.sessions.filter(s=>!s.par).slice(-4),A=adher(),z=L[L.length-1],e=S.ev;
  if(z&&z.rate==='F'&&!z.pain&&e&&!care(e)&&(e.exp===0&&e.prev==null||strong(e)&&!S.recol&&startWeek(e)>S.pw))add('prev','¿Ya entrenabas antes?','Tu última sesión fue fácil. Con unas preguntas ajusto tu nivel y tus pesos.','prev','Responder');
  if(S.deN>0)add('fat','Sesiones con una serie menos','Las últimas fueron muy duras o dormiste mal. Es para que te recuperes, no un retroceso.');
  if(A&&A.weeks>=2&&A.done/A.plan<.6){const d=daysOf(S.pw);add('adh',d>2?`Pasar a ${d-1} días por semana`:'Usar sesiones Express',`En ${A.weeks} semanas hiciste ${A.done} de ${A.plan} sesiones. Un plan que cumples rinde más que uno que no.`,d>2&&S.ev?'days':'',d>2&&S.ev?'Cambiar':'')}
  for(const[id,k,h]of stalled().slice(0,2)){const n=EX[id].name,z=h[h.length-1];
    if(k==='miss'){const low=LOADED[id]&&stepLoad(id,-1)<loadOf(id);if(low||SUB[id])add('st-'+id,low?`${n}: baja a ${loadTxt(id,stepLoad(id,-1)).toLowerCase()}`:`${n}: usa una versión más fácil`,`Tu meta era ${z[1]} y haces ${fk(z[2])}. Con menos carga completas las series y vuelves a subir.`,low?'down:'+id:'easy:'+id,'Aplicar')}
    else{const up=LOADED[id]&&stepLoad(id)>loadOf(id);add('st-'+id,up?`${n}: prueba ${loadTxt(id,stepLoad(id)).toLowerCase()}`:`${n}: suma 2 repeticiones`,`Llevas 4 sesiones iguales en 3 semanas: el músculo ya se acostumbró.`,(up?'up:':'reps:')+id,'Aplicar')}}
  if(L.length>=3&&L.slice(-3).every(s=>s.rate==='F'))add('easy','Sube el peso si te sobra','Tus 3 últimas sesiones fueron fáciles. Debes terminar cada serie pudiendo hacer solo 2 o 3 más.');
  if(T&&!T.lock){const F=foodAvg(7);if(F&&F.n>=3&&F.p<T.p*.85){const g=Math.round(T.p-F.p);add('prot',`Te faltan unos ${g} g de proteína`,`Promedio de ${F.n} días: ${Math.round(F.p)} de ${T.p} g. Equivale a ${r10(g/.31)} g de pechuga cocida o ${Math.ceil(g/6.3)} huevos.`,'com','Ver comida')}
    const K=kcalPlan();if(K)add('kc'+(K.k||K.t),K.t,K.why,K.k?'kcal:'+K.k:K.go||'',K.k?'Aplicar':K.go?'Ir':'')}
  return o}
function applyAdvice(id){const a=advice().find(x=>x.id===id);if(!a)return;const[k,v]=(a.act||'').split(':');
  if(k==='prev'){openEval(['exp','prev','off','gear','pain','med','can']);return}
  if(k==='com'||k==='prog'){tab=k;fday=null;render();scrollTo(0,0);if(k==='prog')loadFotos();return}
  if(k==='kcal'){S.tj=[...(S.tj||[]),{d:dkey(),k:+v,why:a.why}].slice(-20)}
  else if(k==='down'||k==='up'){S.load={...S.load,[v]:stepLoad(v,k==='up'?1:-1)};S.xb={...S.xb,[v]:0}}
  else if(k==='easy')S.swap[v]=true;else if(k==='reps')S.xb={...S.xb,[v]:Math.min(6,((S.xb||{})[v]||0)+2)};
  else if(k==='days'){S.ev={...S.ev,days:daysOf(S.pw)-1};S.ws=[];S.cycle=0;S.wo=null;S.dsince=dkey();delete S.md}
  S.adv={...S.adv,[id]:dkey()};save();render()}
const advCard=(a,big)=>`<div class="adv"><p><b>${a.t}</b><span>${a.why}</span></p><div>${a.lb?`<button class="btn pri sm" data-act="advOk" data-v="${a.id}">${a.lb}</button>`:''}<button class="btn sm" data-act="advNo" data-v="${a.id}">${a.lb?'Ahora no':'Vale'}</button></div></div>`;

/* ================= ENTRENO NOCTURNO ================= */
const hm=h=>{h=((h%24)+24)%24;const m=Math.round((h%1)*60);return`${Math.floor(h)}:${pad(m)}`};
const pm=()=>S.when==='pm';
/* termina a menos de una hora de dormir */
const late=(min=45)=>pm()&&S.hr+min/60>(S.bed<12?S.bed+24:S.bed)-1;
const trainDay=di=>!!plan()[di];
function times(di){const t=trainDay(di);return pm()&&t?{des:7.5,mm:10.5,alm:13,mer:S.hr-1.5,cen:S.hr+1}:!pm()&&t?{des:7.75,mm:10.5,alm:13,mer:17,cen:19.5}:{des:7.5,mm:10.5,alm:13,mer:17,cen:19.5}}
const slotTag=(k,di)=>pm()&&trainDay(di)?{mer:'antes de entrenar',cen:'después de entrenar'}[k]||'':!pm()&&trainDay(di)&&k==='des'?'después de entrenar':'';

/* ================= PIEZAS DE PANTALLA ================= */
const hopt=(a,b,v)=>{let o='';for(let h=a;h<=b;h+=.5)o+=`<option value="${h%24}" ${h%24===v?'selected':''}>${hm(h)}</option>`;return o};
const hours=(h,b)=>`<div class="hrs"><label>Empiezo a las<select data-sel="hr">${hopt(17,22.5,h)}</select></label><label>Me duermo a las<select data-sel="bed">${hopt(21,26,b)}</select></label></div>`;
function eatCard(){const T=targets();if(!T||T.lock)return'';const E=eaten(dkey()),ti=todayIdx(),h=times(ti),L=(S.fl||{})[dkey()]||[],n=new Date().getHours()+new Date().getMinutes()/60,i=SLOTS.findIndex(s=>h[s[0]]>=n-1&&!L.some(x=>x[0]===s[0]));
  const m=i<0?null:menu(ti,T)[i],tg=m?slotTag(SLOTS[i][0],ti):'';
  return`<div class="sec"><h2>Comida de hoy</h2><div class="card">${bar('Calorías',E.k,T.kcal,'')}${bar('Proteína',E.p,T.p,'g')}${m?`<div class="next" style="margin-top:14px"><p><span class="num">${hm(h[SLOTS[i][0]])} · ${SLOTS[i][1]}${tg?', '+tg:''}</span><b>${dishName(m)}</b></p></div>`:''}<button class="btn sm" data-act="tab" data-v="com" style="width:100%;margin-top:14px">Registrar comida</button></div></div>`}
function logMeal(i,n){const T=targets(),d=fday==null?todayIdx():fday,k=SLOTS[i][0],dk=dayKey(d),l=(S.fl||{})[dk]||[],j=l.findIndex(x=>x[0]===k);
  if(j>=0&&!n)putLog(dk,null,j);else{const m=menu(d,T)[i],r=pack(k,dishName(m)+(n===.5?', la mitad':''),m.t,n||1);putLog(dk,r,j>=0?j:null)}
  if(n)history.back();render()}
/* calibrar: repeticiones que quedaban tras la serie 1 y, si cambió el peso, tras la 2 */
const LEG=['goblet','peso_muerto','paso_lateral','zancada','puente'],RIRT=['0–1','2–3','4–5','6+'];
function rirAsk(){const it=P.items[P.i],id=it[0],q=P.cq=P.cq||{};if(RT[P.k]||P.phase!=='rest'||!strong(S.ev)||isAux(it)||EX[id].timed||(S.cal||{})[id]||!((P.log||{})[P.i]||[]).length)return'';
  if(P.set>1&&q[P.i]==null||P.set===3&&LOADED[id]&&q[P.i]===1)return`<div class="rir"><p>¿Cuántas más podías hacer?</p><div>${RIRT.map((t,i)=>`<button data-act="rir" data-v="${i}">${t}</button>`).join('')}</div></div>`;return''}
function rir(r){const id=P.items[P.i][0],L=LOADED[id];let m='Peso justo.',ch=0;P.cq[P.i]=P.set>2?2:1;(P.calq=P.calq||{})[id]=1;
  const xb=n=>S.xb={...S.xb,[id]:Math.max(-4,Math.min(6,((S.xb||{})[id]||0)+n))},ok=()=>S.cal={...S.cal,[id]:dkey()};
  if(L){const c0=loadOf(id),st=r<2?r-1:L[0]==='r'?1:LEG.includes(id)?(r===2?2:4):r-1;for(let i=0;i<Math.abs(st);i++)S.load={...S.load,[id]:stepLoad(id,Math.sign(st))};S.lc={...S.lc,[id]:0};ch=loadOf(id)!==c0;
    if(ch)m=`Siguiente serie: ${loadTxt(id).toLowerCase()}`;else if(r>1){xb(3);ok();m='No tienes más peso: la próxima vez, 3 repeticiones más.'}else{ok();if(!r)m='Haz menos repeticiones en la siguiente.'}}
  else{ok();if(r===3&&canUp(id)){S.up={...S.up,[id]:true};m=`La próxima vez: ${EX[UP[id][0]].name.toLowerCase()}.`}else if(r>1){xb(3);m='La próxima vez, 3 repeticiones más.'}else if(!r){xb(-2);m='La próxima vez, 2 repeticiones menos.'}else m='Repeticiones justas.'}
  save();document.querySelectorAll('.rir').forEach(x=>x.innerHTML=`<p role="status"><b>${m}</b></p>`);if(L)document.querySelectorAll('.ldt').forEach(x=>x.textContent=loadTxt(id))}
const MNM=Object.fromEntries(MGR);
function musTxt(id){const l=(MUSC[id]||'').split(' ').filter(Boolean),a=l.filter(x=>x[0]!=='_').map(x=>MNM[x]),b=l.filter(x=>x[0]==='_').map(x=>MNM[x.slice(1)].toLowerCase());return a.length?`Trabaja: ${a.join(' y ').toLowerCase()}${b.length?`. Ayuda: ${b.join(' y ')}`:''}`:EX[id].m}
function exNow(id){for(const k of cyc()){const s=session(k,defMode()),x=s.main.find(i=>i[0]===id);if(x){const h=hist(id).pop();return`<p class="num" style="margin-bottom:14px"><b>${x[1]} series de ${x[2]}${EX[id].timed?' s':' repeticiones'}${EX[id].side?' por lado':''}</b>, descanso ${s.rest} s.${h?` <span class="mut">Última vez: ${fk(h[2])}${EX[id].timed?' s':''} de promedio.</span>`:''}</p>`}}return''}
const loadBox=id=>`<div class="card stp w" style="margin-bottom:22px"><button class="btn" data-act="ld" data-k="${id}" data-v="-1" aria-label="Menos peso">−</button><b class="num" data-ldv>${loadTxt(id)}</b><button class="btn" data-act="ld" data-k="${id}" data-v="1" aria-label="Más peso">+</button></div>`;
/* mismo músculo principal, con tu material y sin repetir lo que ya haces ese día */
function altsOf(id){const p=x=>(MUSC[x]||'').split(' ')[0],same=new Set(cyc().filter(k=>routine(k).some(x=>x[0]===id)).flatMap(k=>routine(k).map(x=>x[0])));
  return Object.keys(MUSC).filter(x=>x!==id&&EX[x]&&p(x)===p(id)&&!same.has(x)&&!lack(x)&&!S.swap[x]&&(DIF[x]||1)<=(DIF[id]||1)+1).sort((a,b)=>Math.abs((DIF[a]||1)-(DIF[id]||1))-Math.abs((DIF[b]||1)-(DIF[id]||1))).slice(0,4)}
function altBox(id){if(EX[id].g==='movilidad'||!MUSC[id])return'';const o=Object.keys(S.alt||{}).find(k=>S.alt[k]===id);if(o)return`<button class="btn sm" data-act="alt" data-k="${o}" data-v="" style="width:100%;margin-top:12px">Reemplaza a ${EX[o].name.toLowerCase()} · Deshacer</button>`;
  if(!cyc().some(k=>routine(k).some(x=>x[0]===id)))return'';const l=altsOf(id);return l.length?`<h2 style="margin-top:28px;font-size:18px">Cambiar por</h2><div class="alts2">${l.map(x=>`<button data-act="alt" data-k="${id}" data-v="${x}">${EX[x].name}</button>`).join('')}</div>`:''}
/* últimos 7 días contra el objetivo */
function dayBars(j,t,u){const l=[];for(let i=6;i>=0;i--){const d=since(i);l.push([d,Math.round(eaten(d)[j])])}const mx=Math.max(t*1.15,...l.map(x=>x[1])),H=82;
  return`<div class="db" role="img" aria-label="${l.map(x=>`${dm(x[0])}: ${x[1]} ${u}`).join(', ')}"><u style="bottom:${22+t/mx*H}px"></u>${l.map(([d,v])=>`<div><i class="${v?'':'z'}" style="height:${Math.max(3,v/mx*H)}px"></i><span>${'DLMXJVS'[noon(d).getDay()]}</span></div>`).join('')}</div>`}
/* cómo vas: peso, cintura, fuerza y constancia juntos */
function verdict(){const ws=waistS(),st=strengthAll(),wk=weekly(S.weights,x=>x.kg),dw=wk.length>1?wk[wk.length-1][1]-wk[0][1]:null,M=S.waist||[],dc=M.length>1?M[M.length-1].cm-M[0].cm:null,A=adher();
  const good=[ws!==null&&ws<-.05?'tu cintura baja':'',st&&st.pct>=3?'tu fuerza sube':''].filter(Boolean),c=(v,t)=>`<div><b class="num">${v}</b><span>${t}</span></div>`;
  const t=good.length?`Vas bien: ${good.join(' y ')}${dw!==null&&dw>-.3?', aunque el peso se mueva poco':''}.`:dc===null||!st?'Con dos medidas de cintura y tres sesiones por ejercicio te digo cómo vas.':'Aún sin cambios claros en cintura ni fuerza.';
  return`<div class="card"><div class="vs">${c(dc===null?'—':sg1(dc)+' cm','cintura')}${c(st?`${st.pct>0?'+':''}${st.pct} %`:'—','fuerza, 6 semanas')}${c(dw===null?'—':sg1(dw)+' kg','peso, promedio semanal')}${c(A?`${A.done} de ${A.plan}`:'—','sesiones, 4 semanas')}</div><p style="margin-top:16px">${t}</p></div>`}
/* cambio a superior/inferior en datos anteriores; no altera la fecha de guardado */
function migr(){if(!S.setup||!S.ev||S.split||P)return;S.split=1;if(daysOf(S.pw)>=4){S.dsince=dkey();const w=weekInfo(),t=todayIdx();S.cycle=plan().slice(0,t+(w.days[t].done?1:0)).filter(Boolean).length%4;S.note='Ahora entrenas 4 días: lunes y jueves tren superior, martes y sábado tren inferior.'}store();render()}
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.sel;if(k==='hr'||k==='bed'){if(QZ){QZ.a[k]=+t.value;return}S[k]=+t.value;save();render()}else if(k==='fa')faTxt()});
document.addEventListener('input',e=>{if('fag'in e.target.dataset)faTxt()});
