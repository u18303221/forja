// Posturas en metros y grados. t = ángulo cadera→hombros (-90 de pie, 0 boca abajo, 180 boca arriba); tc = pecho.
// a/g = ambos brazos/piernas; al/ar, gl/gr = izquierdo/derecho. at = apoyo (hacia fuera, alto, al frente); pole = hacia dónde apunta codo o rodilla.
// u/s = ángulo del primer y segundo hueso; f/o/e/w = hombro adelante, abierto, codo y giro respecto al pecho. '~X' = X en espejo.
const c=a=>Math.cos(a*Math.PI/180),s=a=>Math.sin(a*Math.PI/180),LG=.886;
const ft={at:[.115,.0865,-.045],pole:[.12,0,1]},stand={t:-90};
const guard={f:25,o:14,e:108,w:-12,fist:.9},side={f:3,o:9,e:10,w:0};
// tabla: cuerpo recto apoyado en las puntas; ay = altura del tobillo, t = inclinación
const plank=(t,z0=-.9,ay=.18,x=.09,f=62)=>({t,y:ay-s(t)*(LG-.022),z:z0+c(t)*(LG-.022),g:{at:[x,ay,z0],ft:f,pole:[0,-1,.3]}});
const shz=p=>p.z+.5*c(p.t)+.03,flat=(x,z,y=.075,fy=8)=>({at:[x,y,z],fl:1,fy,fist:0,pole:[.75,.35,-.75]});
const kneel=(t,kz,sh=192)=>({t,y:.075-s(t)*.41,z:kz+c(t)*.41,g:{u:180+t,s:sh,ft:sh-25,o:3}});
const quad={y:.505,z:0,t:-5,hd:-14,a:{at:[.19,.075,.5],fl:1,fy:0,fist:0,pole:[.2,0,-1]},g:{u:90,s:181,ft:165}};
const sup={y:.115,z:0,t:180},knees={at:[.13,.0865,.46],pole:[0,1,.2]},rest={at:[.27,.07,-.02],fl:1,fy:0,fist:0,pole:[1,0,0]};
const P1=plank(-15.5),P2=plank(-3.2),hz=shz(P1)-.02;
const I1=plank(-34,-.95),I2=plank(-23.5,-.95),D1=plank(3.2,-.95,.64),D2=plank(17,-.95,.64),W1=plank(-68,-.05,.0865,.1,0),W2=plank(-59,-.05,.0865,.1,0);
const wz=shz(W1)+.44,iz=shz(I1)+.02;
export const E3={
// escenas que no son ejercicios
descanso:{m:[],c:[58,7],per:6,mood:'noche',p:{mat:[-.08],pillow:[-.72]},ext:[[0,1.25,-.3]],k:{A:{y:.125,z:0,t:180,hd:20,hy:-10,a:{D:[.93,.32,-.3],E:[-.72,.12,-.62],fist:.1},gl:{at:[.13,.1,.47],pole:[.05,1,.2]},gr:{at:[-.07,.56,.2],pole:[1,.3,.45],ft:-28}},B:{y:.128,z:0,t:180,tc:183,hd:19,hy:-10,a:{D:[.93,.32,-.3],E:[-.72,.12,-.62],fist:.1},gl:{at:[.13,.1,.47],pole:[.05,1,.2]},gr:{at:[-.07,.565,.2],pole:[1,.3,.45],ft:-36}}},seq:['A','B']},
hecho:{m:[],c:[24,2],per:2.6,mood:'logro',k:{A:{hd:-10,sd:-2,g:{at:[.17,.0865,-.045],pole:[.3,0,1],fo:12},a:{D:[.72,.68,.06],E:[-.12,1,.04],fist:1}},B:{y:.93,hd:-14,sd:2,g:{at:[.17,.0865,-.045],pole:[.3,0,1],fo:12},a:{D:[.6,.8,.06],E:[-.02,1,.02],fist:1}}},seq:['A','B']},
flex_pared:{m:['chest','_triceps','_shoulders'],c:[106,8],p:{wall:[wz+.075]},k:{A:{...W1,g:{at:[.1,.0865,-.05],pole:[0,0,1]},a:{at:[.24,1.27,wz],fl:1,fp:-90,fy:0,fist:0,pole:[.8,-.8,-.2]}},B:{...W2,hd:-8,g:{at:[.1,.105,-.05],ft:8,pole:[0,0,1]},a:{at:[.24,1.27,wz],fl:1,fp:-90,fy:0,fist:0,pole:[.8,-.8,-.4]}}},seq:['A','B']},
flex_incl:{m:['chest','_triceps'],c:[62,10],p:{chair:[iz+.13,0,-90,.21]},k:{A:{...I1,hd:-10,a:flat(.19,iz,.53)},B:{...I2,hd:-14,a:flat(.19,iz,.53)}},seq:['A','B']},
flex_rod:{m:['chest','_triceps','_shoulders'],c:[62,14],k:{A:{...kneel(-29,-.42),hd:-12,a:flat(.25,.42)},B:{...kneel(-7.5,-.42),hd:-18,a:flat(.25,.42)}},seq:['A','B']},
flex:{m:['chest','_triceps','_shoulders'],c:[62,14],k:{A:{...P1,hd:-10,a:flat(.25,hz)},B:{...P2,hd:-18,a:flat(.25,hz)}},seq:['A','B']},
flex_diam:{m:['triceps','chest'],c:[52,16],k:{A:{...P1,hd:-10,a:{...flat(.07,hz-.03),fy:-35,pole:[.5,.2,-1]}},B:{...P2,y:P2.y+.02,hd:-18,a:{...flat(.07,hz-.03),fy:-35,pole:[.8,.3,-.9]}}},seq:['A','B']},
flex_decl:{m:['chest','_shoulders','_triceps'],c:[62,12],p:{chair:[-.86,0,180]},k:{A:{...D1,hd:-18,a:flat(.25,shz(D1)-.05)},B:{...D2,hd:-24,a:flat(.25,shz(D1)-.05)}},seq:['A','B']},
fondos:{m:['triceps','_chest'],c:[62,10],p:{chair:[-.13,0,180]},k:{A:{y:.52,z:.06,t:-92,g:{at:[.12,.0865,.58],pole:[.1,1,.3]},a:{at:[.24,.535,-.17],fl:1,fy:0,fist:.2,pole:[.15,0,-1]}},B:{y:.29,z:.09,t:-94,g:{at:[.12,.0865,.58],pole:[.1,1,.3]},a:{at:[.24,.535,-.17],fl:1,fy:0,fist:.2,pole:[.25,.3,-1]}}},seq:['A','B']},
pike:{m:['shoulders','_triceps'],c:[66,10],k:{A:{y:.80,z:0,t:47,hd:6,g:{at:[.12,.178,-.61],ft:58,pole:[0,0,1]},a:flat(.22,.70)},B:{y:.70,z:.085,t:47,hd:-6,g:{at:[.12,.178,-.61],ft:58,pole:[0,0,1]},a:flat(.22,.70)}},seq:['A','B']},
press:{m:['shoulders','_triceps'],c:[48,8],p:{pack:{}},k:{A:{a:{at:[.155,1.36,.2],pole:[.35,-1,.1],fist:.3}},B:{a:{at:[.155,1.9,.04],pole:[1,0,.5],fist:.3},hd:-6}},seq:['A','B']},
curl:{m:['biceps'],c:[42,8],p:{bottle:1},k:{A:{a:{f:2,o:8,e:10,w:-8,fist:.85}},B:{a:{f:10,o:7,e:132,w:-14,fist:.85}}},seq:['A','B']},
elev_front:{m:['shoulders'],c:[50,8],p:{bottle:1},k:{A:{a:{f:8,o:4,e:8,w:0,fist:.85}},B:{a:{f:88,o:3,e:6,w:0,fist:.85}}},seq:['A','B']},
patada:{m:['triceps'],c:[72,8],p:{bottle:1},k:{A:{y:.87,z:-.16,t:-42,hd:-22,g:ft,a:{f:-6,o:5,e:88,w:0,fist:.85}},B:{y:.87,z:-.16,t:-42,hd:-22,g:ft,a:{f:-12,o:5,e:6,w:0,fist:.85}}},seq:['A','B']},
remo:{m:['back','_biceps'],c:[58,8],p:{pack:{o:[0,-.1,.02]}},k:{A:{y:.84,z:-.2,t:-40,hd:-22,g:ft,a:{at:[.15,.66,.17],pole:[.3,0,-1],fist:.6}},B:{y:.84,z:-.2,t:-40,hd:-22,g:ft,a:{at:[.16,.88,-.01],pole:[.35,.5,-1],fist:.6}}},seq:['A','B']},
peso_muerto:{m:['hams','glutes','lower'],c:[72,8],p:{pack:{o:[0,-.1,.05]}},k:{A:{a:{at:[.15,.93,.13],pole:[1,0,-.6],fist:.6}},B:{y:.86,z:-.25,t:-34,hd:-20,g:{at:[.115,.0865,-.045],pole:[.1,0,1]},a:{at:[.15,.62,.1],pole:[1,.2,-.4],fist:.6}}},seq:['A','B']},
superman:{m:['lower','glutes','_back'],c:[62,16],k:{A:{y:.165,z:0,t:0,hd:-6,a:{u:2,s:2,o:12,fl:.7,fist:0},g:{u:179,s:180,ft:158,o:3}},B:{y:.165,z:0,t:-3,tc:-20,hd:2,a:{u:-17,s:-17,o:12,fl:.7,fist:0},g:{u:193,s:194,ft:172,o:3}}},seq:['A','B']},
birddog:{m:['lower','glutes','_abs'],c:[66,12],cyc:1,mv:.6,per:7.2,k:{N:quad,B:{...quad,hd:-6,al:{u:-7,s:-7,o:4,fl:.6,fist:0},gr:{u:181,s:182,ft:158}}},seq:['N','B','N','~B']},
sentadilla:{m:['thighs','glutes'],c:[48,8],k:{A:{g:{at:[.17,.0865,-.045],pole:[.3,0,1],fo:14},a:{f:12,o:7,e:12,w:0}},B:{y:.50,z:-.25,t:-50,hd:-24,g:{at:[.17,.0865,-.045],pole:[.42,0,1],fo:14},a:{f:98,o:3,e:8,w:0,fist:0}}},seq:['A','B']},
sent_alcance:{m:['thighs','glutes','_shoulders'],c:[48,8],per:1.8,k:{A:{g:{at:[.17,.0865,-.045],pole:[.3,0,1],fo:14},hd:-8,a:{f:174,o:8,e:6,w:0,fist:0}},B:{y:.52,z:-.24,t:-50,hd:-24,g:{at:[.17,.0865,-.045],pole:[.42,0,1],fo:14},a:{f:100,o:3,e:8,w:0,fist:0}}},seq:['A','B']},
zancada:{m:['thighs','glutes'],c:[62,8],cyc:1,mv:.75,per:7.6,k:{N:{a:{...guard,f:18}},B:{y:.56,z:-.4,t:-88,a:{...guard,f:18},gl:{at:[.115,.0865,-.045],pole:[.08,0,1]},gr:{at:[.115,.18,-.84],ft:62,pole:[.05,-1,.6],arc:.07}}},seq:['N','B','N','~B']},
wallsit:{m:['thighs'],c:[58,8],p:{wall:[-.185]},k:{A:{y:.525,z:-.02,t:-90,g:{at:[.13,.0865,.4],pole:[.05,1,.6]},a:{f:4,o:12,e:14,w:0,fist:.2}},B:{y:.525,z:-.02,t:-90,hd:-3,g:{at:[.13,.0865,.4],pole:[.05,1,.6]},a:{f:4,o:14,e:16,w:0,fist:.2}}},seq:['A','B']},
puente:{m:['glutes','hams'],c:[62,12],k:{A:{...sup,g:{at:[.14,.0865,.4],pole:[0,1,.2]},a:rest},B:{y:.33,z:-.04,t:155,tc:158,hd:18,g:{at:[.14,.0865,.4],pole:[0,1,.2]},a:rest}},seq:['A','B']},
talones:{m:['calves'],c:[128,8],k:{A:{a:side},B:{y:1.0,z:.03,g:{at:[.115,.15,-.012],ft:32,pole:[.12,0,1]},a:side}},seq:['A','B']},
plancha:{m:['abs','_shoulders'],c:[62,14],k:(p=>({A:{...p,hd:-8,a:{u:91,s:2,o:2,os:-14,fist:.8}},B:{...p,y:p.y+.008,hd:-9,a:{u:91,s:2,o:2,os:-14,fist:.8}}}))(plank(-5.3)),seq:['A','B']},
crunch:{m:['abs'],c:[62,12],k:{A:{...sup,hd:4,g:knees,a:{D:[.95,.1,-.38],E:[-.62,.25,-.42],fist:.1}},B:{...sup,tc:212,hd:12,g:knees,a:{D:[.92,.3,.1],E:[-.62,.35,-.42],fist:.1}}},seq:['A','B']},
elev_piernas:{m:['abs'],c:[64,10],k:{A:{...sup,a:rest,g:{u:-7,s:1,ft:-55,o:2}},B:{...sup,a:rest,g:{u:-86,s:-79,ft:-120,o:2}}},seq:['A','B']},
press_suelo:{m:['chest','_triceps'],c:[56,16],p:{pack:{rx:-90,o:[0,.04,0]}},k:{A:{...sup,g:knees,a:{at:[.16,.30,-.33],pole:[1,-.7,.25],fist:.3}},B:{...sup,g:knees,a:{at:[.155,.60,-.46],pole:[1,0,.3],fist:.3}}},seq:['A','B']},
deadbug:{m:['abs'],c:[62,12],cyc:1,mv:.65,per:7.2,k:{N:{...sup,a:{u:-90,s:-90,o:0,fist:.1},g:{u:-90,s:-2,ft:-60}},B:{...sup,ar:{u:-90,s:-90,o:0,fist:.1},al:{u:-170,s:-170,o:4,fist:.1},gl:{u:-90,s:-2,ft:-60},gr:{u:-9,s:-4,ft:-62}}},seq:['N','B','N','~B']},
angel:{m:['back','_shoulders'],c:[22,6],p:{wall:[-.2]},k:{A:{a:{D:[.78,-.62,-.02],E:[.3,.95,-.03],fist:.1}},B:{a:{D:[.5,.86,-.02],E:[.36,.93,-.02],fist:.1}}},seq:['A','B']},
jacks:{m:['shoulders','calves','_thighs'],c:[16,6],per:1.1,k:{A:{y:.94,g:{at:[.1,.0865,-.045],pole:[.12,0,1]},a:{f:3,o:9,e:12,w:0,fist:.2}},B:{y:.875,g:{at:[.4,.0865,-.045],pole:[.5,0,1],fo:18},a:{f:4,o:160,e:14,w:80,fist:.2}}},seq:['A','B']},
bicicleta:{m:['abs'],c:[58,16],cyc:1,mv:.8,per:3.4,k:{B:{...sup,y:.12,tc:208,tw:26,hd:10,gl:{u:-118,s:-12,ft:-62},gr:{u:-14,s:-9,ft:-60},ar:{D:[.35,.62,.62],E:[-.3,.5,-.8],fist:.1},al:{D:[.98,.1,-.2],E:[-.55,.35,-.5],fist:.1}}},seq:['B','~B']},
crunch_inv:{m:['abs'],c:[62,12],k:{A:{...sup,a:rest,g:{u:-88,s:-3,ft:-62}},B:{y:.19,z:-.05,t:166,tc:176,hd:4,a:rest,g:{u:-128,s:-32,ft:-90}}},seq:['A','B']},
plancha_toque:{m:['abs','shoulders'],c:[50,14],cyc:1,mv:.6,per:4.4,k:(p=>{const h={...flat(.19,hz),pole:[.2,0,-1]},g={...p.g,at:[.2,.18,-.9]};return{N:{...p,g,hd:-8,a:h},B:{...p,g,hd:-8,x:-.03,ar:h,al:{at:[-.1,.47,hz+.09],pole:[.6,-1,.1],fist:.2}}}})(P1),seq:['N','B','N','~B']},
rueda:{m:['abs','_shoulders'],c:[66,12],p:{wheel:1},k:{A:{y:.515,z:.03,t:-15,hd:-6,g:{u:97,s:181,ft:160},a:{at:[.12,.13,.52],pole:[1,.2,-.4],fist:.9}},B:{y:.305,z:.34,t:-15,tc:-12,hd:-2,g:{u:150,s:181,ft:160},a:{at:[.12,.13,1.27],pole:[1,.2,0],fist:.9}}},seq:['A','B']},
escalador:{m:['abs','thighs','_shoulders'],c:[64,12],cyc:1,mv:1,per:1.5,k:(p=>{const q={...p,y:p.y+.07,t:-9,hd:-10,a:{...flat(.19,hz-.02),pole:[.2,0,-1]}},st={at:[.09,.18,-.9],ft:62,pole:[.1,-.4,1],arc:.05};return{N:{...q,g:st},B:{...q,gl:{u:18,s:150,ft:118,arc:.05},gr:st}}})(P1),seq:['N','B','N','~B']},
marcha:{m:['thighs','_abs'],c:[50,8],cyc:1,mv:1,per:1.3,k:{N:{a:{f:5,o:10,e:80,w:-6,fist:.8}},B:{al:{f:-34,o:9,e:82,w:0,fist:.8},ar:{f:48,o:8,e:88,w:-8,fist:.8},gl:{u:2,s:96,ft:30},gr:ft,x:-.02}},seq:['N','B','N','~B']},
rodilla_codo:{m:['abs','_thighs'],c:[25,6],cyc:1,mv:1,per:2.2,k:{N:{tc:-87,a:guard},B:{x:-.05,y:.945,t:-96,tc:-59,tw:42,sd:8,ptw:-10,hd:-15,hy:-26,ar:{f:66,o:-10,e:125,w:-18,fist:.9},al:{f:-28,o:20,e:75,w:-5,fist:.9},gl:{u:-29,s:79,o:-12,ft:36},gr:ft}},seq:['N','B','N','~B']},
// mancuernas y bandas (dbv = una mancuerna vertical; band: h manos, f manos y pies, k piernas)
goblet:{m:['thighs','glutes'],c:[44,8],p:{dbv:1},k:(g=>({A:{g:{...g,pole:[.3,0,1]},a:{at:[.05,1.27,.2],pole:[.5,-1,.1],fist:.5}},B:{y:.50,z:-.23,t:-58,hd:-18,g:{...g,pole:[.42,0,1]},a:{at:[.05,.83,.25],pole:[.5,-1,.1],fist:.5}}}))({at:[.17,.0865,-.045],fo:14}),seq:['A','B']},
elev_lat:{m:['shoulders'],c:[20,8],p:{bottle:1},k:{A:{a:{f:5,o:9,e:10,w:0,fist:.85}},B:{a:{f:9,o:84,e:10,w:0,fist:.85}}},seq:['A','B']},
tri_sobre:{m:['triceps'],c:[62,8],p:{dbv:1},k:{A:{a:{at:[.05,1.52,-.19],pole:[.35,1,.5],fist:.5}},B:{hd:-3,a:{at:[.05,1.98,-.03],pole:[.6,.2,1],fist:.5}}},seq:['A','B']},
apertura_banda:{m:['back','_shoulders'],c:[30,10],p:{band:'h'},k:{A:{a:{D:[.06,-.04,1],E:[.02,-.02,1],fist:.9}},B:{tc:-93,a:{D:[1,-.04,.2],E:[1,-.02,.16],fist:.9}}},seq:['A','B']},
jalon_banda:{m:['back','_biceps'],c:[26,8],p:{band:'h'},k:{A:{hd:-4,a:{D:[.32,1,.12],E:[.22,1,.1],fist:.9}},B:{tc:-94,a:{D:[.78,-.5,.2],E:[.55,.38,.76],fist:.9}}},seq:['A','B']},
remo_banda:{m:['back','_biceps'],c:[58,12],p:{band:'f'},k:(g=>({A:{y:.05,z:0,t:-86,g,a:{at:[.12,.42,.47],pole:[.4,-.2,-1],fist:.9}},B:{y:.05,z:0,t:-92,g,a:{at:[.2,.34,.12],pole:[.4,.1,-1],fist:.9}}}))({u:-7,s:4,ft:-72,o:4}),seq:['A','B']},
paso_lateral:{m:['glutes','_thighs'],c:[14,8],cyc:1,mv:.8,per:3.6,p:{band:'k'},k:{N:{y:.87,z:-.07,t:-76,hd:-10,a:guard,g:{at:[.15,.0865,-.045],pole:[.12,0,1]}},B:{x:.09,y:.84,z:-.08,t:-75,hd:-10,a:guard,gl:{at:[.42,.0865,-.045],pole:[.5,0,1],arc:.05},gr:{at:[.15,.0865,-.045],pole:[.2,0,1]}}},seq:['N','B','N','~B']},
// movilidad y estiramientos
circ_brazos:{m:['_shoulders'],c:[28,8],cyc:1,mv:1,per:2.8,k:{A:{a:{D:[1,.28,.1],E:[1,.28,.1],fist:.1}},B:{a:{D:[1,0,-.28],E:[1,0,-.28],fist:.1}},C:{a:{D:[1,-.28,0],E:[1,-.28,0],fist:.1}},D:{a:{D:[1,0,.3],E:[1,0,.3],fist:.1}}},seq:['A','B','C','D']},
gato:{m:['_back','_abs'],c:[76,8],per:4.6,k:{A:{...quad,y:.5,t:4,tc:-20,hd:12},B:{...quad,y:.5,t:-34,tc:15,hd:-44}},seq:['A','B']},
est_pecho:{m:['_chest','_shoulders'],c:[52,8],per:5,k:{A:{hd:2,a:{D:[.32,-.8,-.5],E:[-.28,-.78,-.55],fist:.5}},B:{tc:-94,hd:-4,a:{D:[.36,-.68,-.64],E:[-.3,-.62,-.72],fist:.5}}},seq:['A','B']},
est_isquios:{m:['hams','_lower'],c:[70,8],per:5,ext:[[0,1.3,.3],[0,1.1,-.6]],k:{A:{y:.885,z:-.22,t:-12,tc:4,hd:-6,g:{at:[.115,.0865,-.045],pole:[.1,0,1]},a:{at:[.15,.42,.1],pole:[1,.2,-.3],fist:0}},B:{y:.88,z:-.23,t:-6,tc:14,hd:0,g:{at:[.115,.0865,-.045],pole:[.1,0,1]},a:{at:[.15,.34,.1],pole:[1,.2,-.3],fist:0}}},seq:['A','B']},
est_cuad:{m:['thighs'],c:[118,8],per:5,p:{wall:[.36]},k:(p=>({A:p,B:{...p,gr:{...p.gr,s:-117}}}))({gl:ft,gr:{u:100,s:-112,ft:-150,o:0},al:{at:[.2,1.32,.285],fl:1,fp:-90,fy:0,fist:0,pole:[.6,-1,0]},ar:{at:[.14,.84,-.23],pole:[.7,.2,-1],fist:.7}}),seq:['A','B']},
est_gemelo:{m:['calves'],c:[84,8],per:5,p:{wall:[.86]},k:(p=>({A:{...p,z:.12},B:{...p,z:.16}}))({y:.83,t:-74,hd:0,gl:{at:[.1,.0865,.3],pole:[.1,0,1]},gr:{at:[.1,.0865,-.52],pole:[.05,0,1]},a:{at:[.2,1.28,.785],fl:1,fp:-90,fy:0,fist:0,pole:[.8,-.8,0]}}),seq:['A','B']},
nino:{m:['_back','_lower'],c:[64,14],per:5.4,k:(p=>({A:p,B:{...p,tc:14,y:.262}}))({y:.27,z:-.3,t:-8,tc:12,hd:14,g:{u:14,s:181,ft:165,o:9},a:{at:[.2,.05,.86],fl:1,fy:0,fist:0,pole:[1,.4,-.2]}}),seq:['A','B']}
};
// con mancuernas: zancada con una en cada mano, puente con una sobre la cadera
const hipW=(y,z)=>({at:[.13,y,z],pole:[1,.1,-.2],fist:.7}),down={f:2,o:9,e:6,w:0,fist:.85};
export const W3={zancada:{...E3.zancada,p:{db:1},k:Object.fromEntries(Object.entries(E3.zancada.k).map(([n,v])=>[n,{...v,a:down}]))},
puente:{...E3.puente,c:[92,16],p:{dbv:2},k:{A:{...E3.puente.k.A,a:hipW(.31,-.04)},B:{...E3.puente.k.B,a:hipW(.54,-.02)}}}};
