/* ================= MÚSCULOS ================= */
/* '_' = trabajo secundario: cuenta media serie */
const MUSC={flex_pared:'chest _triceps _shoulders',flex_incl:'chest _triceps',flex_rod:'chest _triceps _shoulders',flex:'chest _triceps _shoulders',flex_diam:'triceps chest',flex_decl:'chest _shoulders _triceps',
 fondos:'triceps _chest',pike:'shoulders _triceps',press:'shoulders _triceps',curl:'biceps',elev_front:'shoulders',patada:'triceps',remo:'back _biceps',peso_muerto:'hams glutes lower',superman:'lower _glutes _back',
 birddog:'lower _glutes _abs',sentadilla:'thighs _glutes',sent_alcance:'thighs _glutes _shoulders',zancada:'thighs _glutes',wallsit:'thighs',puente:'glutes hams',talones:'calves',plancha:'abs _shoulders',crunch:'abs',
 elev_piernas:'abs',press_suelo:'chest _triceps',deadbug:'abs',angel:'back _shoulders',jacks:'shoulders calves _thighs',bicicleta:'abs',crunch_inv:'abs',plancha_toque:'abs shoulders',rueda:'abs _shoulders',
 escalador:'abs thighs _shoulders',marcha:'thighs _abs',rodilla_codo:'abs _thighs',
 goblet:'thighs _glutes',elev_lat:'shoulders',tri_sobre:'triceps',apertura_banda:'back _shoulders',jalon_banda:'back _biceps',remo_banda:'back _biceps',paso_lateral:'glutes _thighs'};
const MGR=[['chest','Pecho'],['back','Espalda'],['shoulders','Hombros'],['biceps','Bíceps'],['triceps','Tríceps'],['abs','Core'],['glutes','Glúteos'],['thighs','Cuádriceps'],['hams','Isquios'],['calves','Pantorrillas']];
const SMALL=['biceps','triceps','shoulders','calves','hams'];
/* series semanales: [mínimo, máximo] por nivel del plan */
const VOL={1:[4,14],2:[6,18],3:[6,20]};
const DIF={flex_pared:1,flex_incl:1,flex_rod:2,flex:3,flex_diam:3,flex_decl:3,fondos:2,pike:3,press:2,curl:1,elev_front:1,patada:1,remo:2,peso_muerto:2,superman:1,birddog:1,sentadilla:1,sent_alcance:1,zancada:2,wallsit:2,puente:1,talones:1,
 plancha:2,crunch:1,elev_piernas:2,press_suelo:1,deadbug:1,angel:1,jacks:1,bicicleta:2,crunch_inv:2,plancha_toque:3,rueda:3,escalador:2,marcha:1,rodilla_codo:1,circ_brazos:1,gato:1,nino:1,est_isquios:1,est_cuad:1,est_gemelo:1,est_pecho:1,
 goblet:2,elev_lat:1,tri_sobre:2,apertura_banda:1,jalon_banda:1,remo_banda:1,paso_lateral:1};
const DIFN=['','Fácil','Media','Difícil'];

/* ================= SESIONES ================= */
/* [ejercicio, series, repeticiones o segundos, desde qué semana del bloque]; orden = prioridad */
const T3={ // 2–3 días: cuerpo completo
A:{name:'Cuerpo completo',lv:{
 1:[['sentadilla',3,14],['flex_incl',3,9],['remo',3,12],['puente',3,15],['crunch',2,12],['deadbug',2,8],['talones',2,15]],
 2:[['flex_rod',3,10],['zancada',3,9],['remo',3,13],['peso_muerto',3,12],['curl',2,13],['rueda',2,8],['talones',3,18]],
 3:[['zancada',3,11],['flex',3,9],['remo',4,13],['peso_muerto',3,13],['curl',3,13],['rueda',3,8],['talones',3,20]]}},
B:{name:'Hombros, glúteos y más',lv:{
 1:[['press',3,12],['puente',3,15],['flex_pared',3,14],['sentadilla',3,14],['crunch',2,12],['patada',2,12],['talones',2,15]],
 2:[['sentadilla',3,18],['press',3,12],['remo',3,13],['puente',3,17],['fondos',3,8],['plancha',3,35],['talones',3,18]],
 3:[['sentadilla',3,20],['pike',3,8],['remo',4,14],['puente',3,18],['fondos',3,10],['plancha_toque',3,8],['talones',3,20]]}},
C:{name:'Espalda, pecho y más',lv:{
 1:[['remo',3,12],['press_suelo',3,12],['sentadilla',3,14],['superman',2,10],['elev_front',2,12],['birddog',2,8],['curl',2,12]],
 2:[['press_suelo',3,14],['remo',3,13],['zancada',3,9],['peso_muerto',3,12],['elev_front',2,13],['bicicleta',2,10],['patada',2,13]],
 3:[['flex_decl',3,8],['remo',3,15],['zancada',3,11],['peso_muerto',3,13],['flex_diam',2,8],['bicicleta',3,11],['elev_front',2,13]]}}};
const T4={ // 4 días: tren superior e inferior alternos
A:{name:'Tren superior A',up:1,lv:{
 1:[['flex_incl',3,9],['remo',3,12],['press_suelo',3,12],['apertura_banda',2,14],['elev_lat',2,12],['curl',2,12],['tri_sobre',2,12]],
 2:[['flex_rod',3,10],['remo',4,12],['press_suelo',3,12],['jalon_banda',3,13],['elev_lat',3,12],['curl',2,12],['tri_sobre',2,12]],
 3:[['flex',4,9],['remo',4,13],['press_suelo',3,13],['jalon_banda',3,14],['elev_lat',3,13],['curl',2,13],['tri_sobre',2,13]]}},
B:{name:'Tren inferior A',lo:1,lv:{
 1:[['goblet',3,12],['peso_muerto',3,12],['talones',3,15],['paso_lateral',2,12],['crunch',3,12],['deadbug',2,8]],
 2:[['goblet',3,14],['peso_muerto',3,12],['zancada',2,9],['talones',3,18],['rueda',3,7],['deadbug',2,8]],
 3:[['goblet',4,14],['peso_muerto',3,14],['zancada',3,10],['talones',3,20],['rueda',3,8],['deadbug',2,9]]}},
C:{name:'Tren superior B',up:1,lv:{
 1:[['press',3,10],['jalon_banda',3,12],['flex_pared',3,14],['remo_banda',3,14],['curl',2,12],['patada',2,12],['plancha',2,20]],
 2:[['press',3,12],['remo_banda',3,15],['flex_incl',3,12],['fondos',3,8],['apertura_banda',2,15],['curl',3,12],['plancha',2,35]],
 3:[['press',4,12],['remo_banda',4,15],['flex_decl',3,8],['fondos',3,10],['apertura_banda',2,16],['curl',3,13],['plancha_toque',2,8]]}},
D:{name:'Tren inferior B',lo:1,lv:{
 1:[['puente',3,15],['sentadilla',3,15],['peso_muerto',2,12],['talones',3,15],['birddog',2,7],['crunch',2,12],['paso_lateral',2,12]],
 2:[['zancada',3,9],['puente',4,16],['paso_lateral',2,12],['talones',3,18],['bicicleta',3,10],['superman',2,11],['plancha',2,30]],
 3:[['zancada',3,11],['puente',4,18],['paso_lateral',2,14],['talones',3,20],['bicicleta',3,11],['superman',2,12],['wallsit',2,45]]}}};
const OLDN={A:'Pecho y brazos',B:'Piernas y core',C:'Espalda y postura',D:'Cuerpo completo'};
const sesName=s=>s.nm||OLDN[s.r]||'Sesión';
const maxD=()=>S.ev&&S.ev.days?S.ev.days:6;
const phKey=w=>(w>=9&&!S.hold)?5:w>=5?4:3;
/* 4 días desde la semana 1 si tú los tienes; sin evaluación o con cuidado médico, entrada gradual */
const daysOf=w=>S.ev?Math.min(maxD(),care(S.ev)?3:4):phKey(w)===3?3:4;
const tplOf=w=>daysOf(w)>=4?T4:T3;
const cyc=(w=S.pw)=>Object.keys(tplOf(w));
const rt=k=>RT[k]?RT[k]:tplOf(S.pw)[k]||tplOf(S.pw).A;

/* ================= MATERIAL, MOLESTIAS Y VARIANTES ================= */
const has=g=>!S.ev||!S.ev.gear||S.ev.gear.includes(g);
const dumb=()=>!!(S.ev&&S.ev.gear&&S.ev.gear.includes('mancuernas'));
const bands=()=>!!(S.ev&&S.ev.gear&&S.ev.gear.includes('bandas'));
const GS={goblet:['sentadilla',16,'mancuernas'],tri_sobre:['patada',12,'mancuernas'],apertura_banda:['angel',12,'bandas'],jalon_banda:['remo',12,'bandas'],remo_banda:['remo',12,'bandas'],paso_lateral:['puente',15,'bandas'],
 flex_incl:['flex_pared',14,'silla'],fondos:['patada',12,'silla'],flex_decl:['flex',8,'silla'],rueda:['plancha',30,'rueda']};
const lack=id=>!!GS[id]&&!(GS[id][2]==='mancuernas'?dumb():GS[id][2]==='bandas'?bands():has(GS[id][2]));
const UP={flex_pared:['flex_incl',9],flex_incl:['flex_rod',8],flex_rod:['flex',6],sentadilla:['zancada',8],crunch:['crunch_inv',10],plancha:['plancha_toque',8]};
const canUp=id=>!!UP[id]&&!S.swap[UP[id][0]]&&!lack(UP[id][0]);
/* reemplazo elegido en la ficha; repeticiones de partida del plan */
const BASE={};for(const t of[T3,T4])for(const k in t)for(const l of[3,2,1])for(const x of t[k].lv[l]||[])BASE[x[0]]=x[2];
function resolve(id,v){let al=0;for(let g=0;g<9;g++){const n=(S.alt||{})[id];if(!al&&n&&EX[n]){al=1;id=n;v=BASE[n]||(EX[n].timed?30:10);continue}if((S.up||{})[id]&&canUp(id))[id,v]=UP[id];else if(S.swap[id]&&SUB[id])[id,v]=SUB[id];else if(lack(id))[id,v]=GS[id];else break}return[id,v]}
const PAIN={rodilla:['Rodilla',['goblet','sentadilla','zancada','wallsit','escalador','jacks']],lumbar:['Espalda baja',['peso_muerto','superman','elev_piernas','rueda','crunch','bicicleta']],
 hombro:['Hombro',['press','pike','fondos','flex_decl','elev_front','elev_lat','tri_sobre','jalon_banda']],muneca:['Muñeca',['flex','flex_rod','flex_incl','flex_diam','flex_decl','plancha_toque','fondos','escalador','pike']],cuello:['Cuello',['crunch','bicicleta','crunch_inv']]};
const painIds=a=>PAIN[a][1].filter(id=>SUB[id]);

/* ================= NIVEL Y EVALUACIÓN ================= */
const LVN=['Principiante absoluto','Principiante','Intermedio','Avanzado'];
function levelOf(e){const c=e.can||[],rod=c.includes('rod'),fl=c.includes('flex'),sq=c.includes('sent'),pl=c.includes('pla');
  if(trained(e))return e.off===3?1:2;if(e.exp===0)return rod&&sq?1:0;if(e.exp===1)return 1;
  if(e.exp===3&&fl&&sq&&pl)return 3;return sq?2:1}
const care=e=>!!(e&&(e.med||e.age<18));
/* vuelve después de 6 meses o más de gimnasio; sin dolor ni condición médica */
const fit=e=>!!e&&!care(e)&&!(e.pain||[]).length&&(e.can||[]).includes('sent');
const trained=e=>fit(e)&&e.exp===0&&e.prev>=2;
/* con experiencia: calibra pesos por repeticiones de reserva */
const strong=e=>trained(e)||fit(e)&&e.exp>=2;
const moveTo=e=>S.setup&&S.sessions.length?strong(e)&&!S.recol?Math.max(S.pw,startWeek(e)):S.pw:startWeek(e);
function startWeek(e){const l=levelOf(e);if(care(e)||l===0)return 1;if(trained(e))return e.off===3?3:5;if(l===1)return e.can.includes('rod')&&e.can.includes('sent')?2:1;return (e.pain||[]).length?5:l===2?5:9}
const GOALS={grasa:['Perder grasa','Déficit moderado y fuerza para conservar músculo'],musculo:['Ganar músculo','Más descanso entre series y un poco más de comida'],recomp:['Recomposición','Menos grasa y más músculo a la vez'],mant:['Mantenerme','Salud, fuerza y energía']};
const goal=()=>S.ev?S.ev.goal:'recomp';

/* ================= DURACIÓN ================= */
const isAux=it=>it[3]==='w'||it[3]==='c';
const setSec=it=>EX[it[0]].timed?it[2]+(isAux(it)?10:5):it[2]*(EX[it[0]].side?7:3.5);
/* mismas reglas que el reproductor: descanso entre series y al cambiar de ejercicio */
function durOf(items,rest){const d={w:0,work:0,rest:0,tr:0,c:0};
  items.forEach((it,i)=>{const s=setSec(it),nx=items[i+1];
    if(isAux(it))d[it[3]]+=s*it[1]+(nx&&!EX[nx[0]].timed?10:0);
    else{d.work+=s*it[1];d.rest+=(it[1]-1)*rest;if(nx&&!isAux(nx))d.tr+=rest}});
  d.total=d.w+d.work+d.rest+d.tr+d.c;return d}
const mins=s=>Math.round(s/60);
const MODES={x:['Express',20],n:['Normal',40],c:['Completa',60]};
function modesOk(){const m=S.ev?S.ev.min:60,novice=S.pw<=2&&(!S.ev||levelOf(S.ev)===0||care(S.ev));return['x','n','c'].filter(k=>MODES[k][1]<=m&&!(k==='c'&&(novice||S.rein>0)))}
const defMode=()=>{const o=modesOk();return S.ev?o[o.length-1]:'n'};
const modeToday=()=>S.md&&S.md.d===dkey()&&modesOk().includes(S.md.m)?S.md.m:defMode();
const restOf=m=>m==='x'?45:goal()==='musculo'?75:60;
const warm=(k,m)=>{const t=rt(k),a=[['marcha',1,60,'w'],['circ_brazos',1,30,'w']];if(m==='x')return a;a.push(['gato',1,30,'w']);if(!t.up)a.push(['puente',1,10,'w']);if(!t.lo)a.push(['angel',1,8,'w']);return a};
const cool=(k,m)=>{const t=rt(k);if(m==='x')return t.up?[['est_pecho',1,30,'c']]:[['est_isquios',1,30,'c']];
  return(t.up?['est_pecho','nino']:t.lo?['est_cuad','est_isquios','est_gemelo','nino']:['est_pecho','est_cuad','est_isquios','nino']).map(id=>[id,1,EX[id].side?40:30,'c'])};
function session(k,mode=modeToday()){
  let rest=restOf(mode);const wu=warm(k,mode),cd=cool(k,mode);let m=routine(k).map(x=>x.slice()),cut=0,held=[];
  const tot=()=>durOf([...wu,...m,...cd],rest).total/60;
  if(mode==='x'){m=m.slice(0,5).map(x=>[x[0],2,x[2]]);while(tot()>20&&m.length>3){m.pop();cut=1}}
  else{
    if(mode==='c'){m.slice(0,4).forEach(x=>{if(x[1]<4)x[1]++});if(goal()==='grasa'&&!care(S.ev)&&!late()&&!m.some(x=>x[0]==='rodilla_codo'))m.push(['rodilla_codo',3,40])}
    const lim=MODES[mode][1];while(tot()>lim){cut=1;const i=m.map(x=>x[1]>2).lastIndexOf(true);if(i>=3||(m.length<=5&&i>=0))m[i][1]--;else if(m.length>5)m.pop();else break}}
  /* tope semanal por músculo, contando lo ya hecho */
  const done=volDone(),max=VOL[cfg(S.pw).lv][1],fill=[],pr=id=>(MUSC[id]||'').split(' ').filter(q=>q[0]!=='_');
  for(const x of m){const p=(MUSC[x[0]]||'').split(' ').filter(q=>q[0]!=='_');const v=volOf(m);if(x[1]>2&&p.some(q=>(done[q]||0)+(v[q]||0)>max)){x[1]--;held.push(x[0])}}
  /* superior/inferior: de 35 a 40 min con series útiles (3 como máximo) y después con más descanso */
  if(mode==='n'&&daysOf(S.pw)>=4&&!(S.deN>0)){const vp=volPlan();while(tot()<35&&!(S.rein>0)){const v=volOf(m),r=volOf(routine(k)),c=m.filter(x=>x[1]<3&&!pr(x[0]).some(q=>(vp[q]||0)+(v[q]||0)-(r[q]||0)+1>max||(done[q]||0)+(v[q]||0)+1>max)).sort((a,b)=>a[1]-b[1])[0];if(!c)break;c[1]++;fill.push(c[0]);if(tot()>40){c[1]--;fill.pop();break}}
    while(tot()<35&&rest<90)rest+=5}
  const items=[...wu,...m,...cd];return{items,main:m,rest,mode,d:durOf(items,rest),cut,held,fill}}
function why(s){const d=s.d,w=S.pw,r=[['Calentar',d.w],['Trabajo',d.work],['Descansos entre series',d.rest],['Cambios de ejercicio',d.tr],['Vuelta a la calma',d.c]];
  const sets=s.main.reduce((t,x)=>t+x[1],0),t=[`${s.main.length} ejercicios y ${sets} series, con ${s.rest} s de descanso.`];
  if(cfg(w).ds==='half')t.push('Semana suave: primero la técnica.');
  if(S.deN>0)t.push('Hoy hay una serie menos por ejercicio: vienes con fatiga.');
  if(s.mode==='x')t.push('Express: solo los ejercicios principales.');else if(s.cut)t.push(`Recorté lo menos importante para no pasar de ${MODES[s.mode][1]} minutos.`);
  if(s.held.length)t.push('Quité series donde ya llegaste al tope de la semana.');
  return{r,t}}

/* ================= VOLUMEN SEMANAL ================= */
function volOf(items){const o={};for(const[id,st,,x]of items){if(x)continue;for(const m of(MUSC[id]||'').split(' ')){const h=m[0]==='_',n=h?m.slice(1):m;o[n]=(o[n]||0)+st*(h?.5:1)}}return o}
function volPlan(w=S.pw){const ks=cyc(w),o={};for(const k of ks){const v=volOf(routine(k,w));for(const m in v)o[m]=(o[m]||0)+v[m]*daysOf(w)/ks.length}return o}
function volDone(m0=dkey(monday())){const o={};for(const s of S.sessions){if(!s.ex||dkey(monday(new Date(s.d+'T12:00')))!==m0)continue;const v=volOf(s.ex.map(e=>[e[0],e[2].length]));for(const m in v)o[m]=(o[m]||0)+v[m]}return o}

/* ================= ADAPTACIÓN ================= */
/* sube como máximo 3 ejercicios por sesión y una sola variable en cada uno */
function adapt(P,rate,pain){const out=[],cand=[];S.xb=S.xb||{};S.lc=S.lc||{};S.hc=S.hc||{};S.up=S.up||{};
  P.items.forEach((it,i)=>{const id=it[0];if(isAux(it)||(P.skipped||[]).includes(id))return;const l=(P.log||{})[i]||[];if(!l.length)return;
    const tm=EX[id].timed,avg=Math.floor(l.reduce((a,b)=>a+b,0)/l.length),d=avg-it[2],full=l.length>=it[1],nm=EX[id].name;
    if(!tm&&d<=-3){S.xb[id]=Math.max(-4,(S.xb[id]||0)-2);S.hc[id]=0;out.push([nm,'−2 rep']);return}
    if(rate==='D'||pain||!full||(P.calq||{})[id])return;
    if(d>=0&&it[2]>=capOf(id)&&canUp(id)){S.hc[id]=(S.hc[id]||0)+1;if(S.hc[id]>=2){cand.push([99,()=>{S.up[id]=true;S.hc[id]=0;return[nm,'→ '+EX[UP[id][0]].name.toLowerCase()]}]);return}}
    if(tm||d<2)return;
    cand.push([d,()=>{if(LOADED[id]&&raiseLoad(id)){S.lc[id]=0;S.xb[id]=0;return[nm,loadTxt(id)]}const a=Math.min(4,d,capOf(id)-it[2]);if(a>0){S.xb[id]=(S.xb[id]||0)+a;return[nm,`+${a} rep`]}return null}])});
  cand.sort((a,b)=>b[0]-a[0]);let n=0;for(const c of cand){if(n>=3)break;const r=c[1]();if(r){out.push(r);n++}}
  return out}
const fatigue=a=>(a.rate==='D'?2:0)+(a.feel===2?1:0)+(a.sleep===2?1:0);
/* dos sesiones cargadas de las tres últimas = semana ligera */
function recover(a){const l=S.sessions.slice(-3).filter(s=>(s.fat||0)>=2).length;
  if(l>=2&&!(S.deN>0)){S.deN=daysOf(S.pw);return'Vienes con fatiga: tus próximas sesiones llevan una serie menos.'}
  if(fatigue(a)>=3){S.deN=Math.max(S.deN||0,1);return'La próxima sesión lleva una serie menos para que te recuperes.'}
  return a.sleep===2?'Dormir poco frena los resultados: hoy intenta llegar a 7 horas.':''}
/* semana cerrada con menos de la mitad de las sesiones: no se sube */
function weekCheck(){migr();const k=dkey(monday());if(!S.setup||P||S.wk===k)return;const old=S.wk;S.wk=k;if(old&&daysOf(S.pw)>=4)S.cycle=0;const ow=S.wo&&S.wo.w===old?S.wo.p.filter(Boolean).length:0;if(ow)S.ws=[];
  if(old&&old>=(S.since||'')&&!gap()){const n=new Set(S.sessions.filter(s=>!s.par&&dkey(monday(new Date(s.d+'T12:00')))===old).map(s=>s.d)).size,g=ow||daysOf(S.pw);
    if(n<Math.ceil(g/2)){S.ws=[];S.note=`La semana pasada hiciste ${n} de ${g} sesiones. Repetimos la semana ${S.pw} antes de subir.`}}
  store();if(tab==='hoy')render()}

/* ================= EVALUACIÓN (PANTALLAS) ================= */
let QZ=null;
const QO={goal:Object.entries(GOALS).map(([k,v])=>[k,...v]),
 exp:[[0,'Ahora no entreno','Empiezo o vuelvo a empezar'],[1,'Menos de 6 meses','Aún aprendo los movimientos'],[2,'De 6 meses a 2 años','Entreno con regularidad'],[3,'Más de 2 años','Domino la técnica']],
 prev:[[0,'No',''],[1,'Menos de 6 meses',''],[2,'De 6 meses a 2 años',''],[3,'Más de 2 años','']],
 off:[[1,'Menos de 3 meses',''],[2,'De 3 a 12 meses',''],[3,'Más de 1 año','']],
 days:[[2,'2 días','Cuerpo completo'],[3,'3 días','Cuerpo completo'],[4,'4 días','Superior e inferior: lunes, martes, jueves y sábado'],[6,'5 días o más','4 de fuerza y cardio suave']],
 min:[[20,'Hasta 20 minutos','Express'],[40,'Hasta 40 minutos','Normal'],[60,'Hasta 60 minutos','Completa']],
 act:[[0,'Sentado casi todo el día','Oficina, computadora'],[1,'De pie o caminando','Tienda, docencia, casa'],[2,'Trabajo físico','Carga, obra, campo']],
 med:[[false,'No',''],[true,'Sí','Corazón, presión, diabetes, embarazo o parto en el último año, cirugía reciente u otra']],
 gear:[['silla','Silla firme o banco',''],['mancuernas','Mancuernas',''],['bandas','Bandas elásticas',''],['rueda','Rueda abdominal','']],
 pain:[...Object.entries(PAIN).map(([k,v])=>[k,v[0],''])],
 can:[['sent','15 sentadillas seguidas',''],['rod','8 flexiones de rodillas',''],['flex','10 flexiones clásicas',''],['pla','Plancha 30 segundos','']]};
const QS=[['body','Tus datos','Para calcular calorías y carga.'],['goal','¿Qué quieres lograr?',''],['exp','¿Cuánto llevas entrenando?','Sin parar, hasta hoy.'],['prev','¿Entrenaste con pesas antes?',''],['off','¿Hace cuánto lo dejaste?',''],['days','¿Cuántos días puedes, como máximo?','Con eso reparto los músculos de la semana.'],['min','¿Cuánto tiempo tienes por sesión?','Como máximo.'],
 ['gear','¿Qué tienes en casa?','Con mochila y botellas de agua cuento siempre.',1],['pain','¿Algo te molesta al moverte?','Cambiaré esos ejercicios.',1],['med','¿Tienes una condición médica o tomas medicamentos?','Solo guardo sí o no.'],['can','¿Qué puedes hacer hoy con comodidad?','Marca todo lo que te salga.',1],['act','¿Cómo es tu trabajo?',''],['end','Últimos detalles','']];
/* preguntas que tocan según las respuestas */
const steps=()=>QS.filter(([k])=>(!QZ.only||QZ.only.includes(k))&&(k!=='prev'||QZ.a.exp===0)&&(k!=='off'||QZ.a.exp===0&&QZ.a.prev>=2));
function openEval(only){const e=S.ev||{},w=S.weights[S.weights.length-1];QZ={i:0,err:'',only,a:{gear:['silla'],pain:[],can:[],...e,kg:w?w.kg:'',when:S.when,body:S.body,hr:S.hr,bed:S.bed}};renderEval();$('#onboard').classList.add('on')}
function renderEval(){const q=steps()[QZ.i],[k,h,sub,multi]=q||[],a=QZ.a,ob=$('#onboard');
  if(!q)return evalResult();
  const opt=(kk,l)=>l.map(([v,t,d])=>{const on=multi?a[kk].includes(v):a[kk]===v;return`<button class="${on?'on':''}" aria-pressed="${on}" data-act="${multi?'evTog':'evSet'}" data-k="${kk}" data-v="${v}"><b>${t}</b>${d?`<span>${d}</span>`:''}</button>`}).join('');
  const seg=(kk,l)=>`<div class="seg">${l.map(([v,t])=>`<button class="${a[kk]===v?'on':''}" aria-pressed="${a[kk]===v}" data-act="evPick" data-k="${kk}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const inp=(kk,l,u,st)=>`<label class="fl"><span>${l}</span><span class="fi"><input data-ev="${kk}" type="number" inputmode="${st?'decimal':'numeric'}" step="${st||1}" value="${a[kk]||''}"><i>${u}</i></span></label>`;
  const body=k==='body'?`<div class="set"><label>Sexo, para la fórmula de calorías</label>${seg('sex',[['m','Hombre'],['f','Mujer']])}</div>${inp('age','Edad','años')}${inp('kg','Peso','kg',.1)}${inp('cm','Estatura','cm')}`
    :k==='end'?`<div class="set"><label>¿A qué hora entrenas?</label>${seg('when',[['am','Mañana'],['pm','Noche']])}${a.when==='pm'?hours(a.hr,a.bed):''}</div><div class="set"><label>¿Quién muestra los ejercicios?</label>${seg('body',[['m','Hombre'],['f','Mujer']])}</div>`
    :`<div class="opt">${k==='pain'?`<button class="${a.pain.length?'':'on'}" aria-pressed="${!a.pain.length}" data-act="evNone"><b>Nada</b></button>`:''}${opt(k,QO[k])}</div>${k==='gear'&&a.gear.includes('mancuernas')?inp('maxkg','Tu mancuerna más pesada','kg',.5)+'<p class="small mut">Opcional. Así no te pido más peso del que tienes.</p>':''}`;
  ob.innerHTML=`<div class="ob ev"><div class="evt"><button class="xbtn" data-act="evBack" aria-label="Atrás"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><div class="evb"><i style="width:${(QZ.i+1)/steps().length*100}%"></i></div><span class="small mut num">${QZ.i+1}/${steps().length}</span></div>
   <h1>${h}</h1>${sub?`<p class="mut">${sub}</p>`:''}<div class="evq">${body}</div>${QZ.err?`<p class="hot" role="alert">${QZ.err}</p>`:''}
   ${multi||k==='body'||k==='end'?`<button class="btn pri xl" data-act="evNext">Seguir</button>`:''}${QZ.i===0&&S.setup?'<button class="btn ghost sm" data-act="evClose" style="color:var(--mut)">Ahora no</button>':''}</div>`;ob.scrollTop=0}
function evNext(){const a=QZ.a,k=steps()[QZ.i][0];QZ.err='';
  if(k==='body'){if(!a.sex)QZ.err='Elige hombre o mujer.';else if(!(a.age>=14&&a.age<=90))QZ.err='Escribe una edad entre 14 y 90.';else if(!(a.kg>=30&&a.kg<=250))QZ.err='Escribe tu peso en kilos.';else if(!(a.cm>=120&&a.cm<=220))QZ.err='Escribe tu estatura en centímetros, por ejemplo 171.'}
  if(!QZ.err)QZ.i++;renderEval()}
const evPack=a=>({v:1,d:dkey(),sex:a.sex,age:a.age,cm:a.cm,goal:a.goal,exp:a.exp,days:a.days,min:a.min,act:a.act,med:a.med,gear:a.gear,pain:a.pain,can:a.can,...(a.exp===0&&a.prev!=null?{prev:a.prev}:{}),...(a.exp===0&&a.prev>=2&&a.off?{off:a.off}:{}),...(a.gear.includes('mancuernas')&&a.maxkg>=1?{maxkg:Math.min(60,a.maxkg)}:{})});
function evalResult(){const a=QZ.a,e=evPack(a),keep=S.setup&&S.sessions.length,w=moveTo(e),old=[S.ev,S.pw,S.swap];
  S.ev=e;S.pw=w;S.swap={...S.swap};e.pain.flatMap(painIds).forEach(id=>S.swap[id]=true);
  const s=session(cyc()[0],defMode()),t=targets(a.kg),pl=plan().map((x,i)=>x?DAYN[i].replace('el ',''):'').filter(Boolean),cd=cplan().filter(Boolean).length;[S.ev,S.pw,S.swap]=old;
  const r=(l,v)=>`<div class="hist"><span class="mut">${l}</span><b style="text-align:right">${v}</b></div>`;
  $('#onboard').innerHTML=`<div class="ob ev"><div class="evt"><button class="xbtn" data-act="evBack" aria-label="Atrás"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button></div><p class="mut">Tu nivel</p><h1 style="margin-top:0">${LVN[levelOf(e)]}</h1>
   <div class="card" style="margin:18px 0">${r('Objetivo',GOALS[e.goal][0])}${r(!keep?'Empiezas en':w>S.pw?'Subes a':'Sigues en',`semana ${w} de 12`)}${r('Fuerza',pl.join(', '))}${cd?r('Cardio suave',`${cd} ${cd===1?'día':'días'}`):''}${r('Duración',`${mins(s.d.total)} min por sesión`)}${t.lock?'':r('Comida',`${t.kcal} kcal al día`)}</div>
   ${e.med?'<p class="warn"><b>Antes de empezar, consulta a tu médico.</b> Hasta entonces la app no te pone objetivos de comida y el plan arranca en lo más suave.</p>':e.age<18?'<p class="warn">Con menos de 18 años, los objetivos de comida los fija un profesional.</p>':''}
   ${keep?`<p class="small mut" style="margin-bottom:14px">${w>S.pw?'Tus cargas y tu historial':'Tu semana, tus cargas y tu historial'} se conservan.</p>`:''}<button class="btn pri xl" data-act="evGo">${keep?'Guardar':'Crear mi plan'}</button></div>`;$('#onboard').scrollTop=0}
function evGo(){const a=QZ.a,e=evPack(a),keep=S.setup&&S.sessions.length,d0=S.setup?daysOf(S.pw):0,ng=S.ev&&S.ev.goal!==e.goal;
  const w0=S.pw,w1=moveTo(e),up=keep&&w1>w0;
  if(!keep){S.pw=w1;S.since=dkey();S.ws=[];S.cycle=0}
  if(up){Object.assign(S,{pw:w1,ws:[],rep:0,bonus:0,ease:false,xb:{},recol:dkey()})}
  (S.evsw||[]).forEach(id=>delete S.swap[id]);S.evsw=[...new Set([...e.pain.flatMap(painIds),...(strong(e)&&!e.can.includes('rod')&&!e.can.includes('flex')?['flex_rod']:[])])].filter(id=>!S.swap[id]);S.evsw.forEach(id=>S.swap[id]=true);
  S.ev=e;S.when=a.when;S.body=a.body;S.setup=true;S.split=1;S.hr=a.hr;S.bed=a.bed;delete S.md;
  if(d0!==daysOf(S.pw)){S.dsince=dkey();S.wo=null}if(daysOf(S.pw)>=4&&d0!==daysOf(S.pw)){const w=weekInfo(),t=todayIdx();S.cycle=plan().slice(0,t+(w.days[t].done?1:0)).filter(Boolean).length%4;S.ws=[]}if(trained(e)&&(up||!keep))S.rein=daysOf(S.pw)*(e.off===3?2:1);
  putKg(a.kg);S.note=strong(e)&&(up||!keep)?`${up?`Subes a la semana ${w1}. `:''}En cada ejercicio te preguntaré cuántas repeticiones más podías hacer, para encontrar tu peso. Si tienes agujetas fuertes, haz Express.`:keep?(ng?`Plan recalculado para: ${GOALS[e.goal][0].toLowerCase()}.`:'Plan ajustado a tus respuestas.'):'Empezamos por la técnica. Mídete hoy la cintura para comparar.';
  save();QZ=null;$('#onboard').classList.remove('on');tab='hoy';render();scrollTo(0,0)}
function putKg(kg){kg=Math.round(kg*10)/10;const r={d:dkey(),kg},i=S.weights.findIndex(w=>w.d===r.d);if(i>=0)S.weights[i]=r;else if(!S.weights.length||S.weights[S.weights.length-1].kg!==kg)S.weights.push(r)}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.ev;if(k&&QZ)QZ.a[k]=parseFloat(String(e.target.value).replace(',','.'))});
