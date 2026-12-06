/* Pictogrammes animés des exercices (vue de profil simplifiée, bonhomme en traits). */
(function(){
const R=Math.PI/180,L={t:21,th:16,sn:16,ua:11,fa:11},HEAD=8;
const v=(a,l)=>[Math.cos(a*R)*l,Math.sin(a*R)*l];
const ad=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const q=(t,th,sn,ua,fa,an,x,y,o)=>Object.assign({t,th,sn,ua,fa,an,x,y},o||{});
const STAND=(x,y,o)=>q(-90,90,90,90,90,'ft',x,y,o);

/* ---------- vue de profil ---------- */
const A={
squat:{p:[q(-90,90,90,0,0,'ft',62,72),q(-62,12,100,0,0,'ft',62,72)],ld:'sh'},
lunge:{p:[q(-90,90,90,90,90,'ft',58,72,{th2:90,sn2:90}),q(-90,0,90,90,90,'ft',74,72,{th2:120,sn2:175})],ld:'hn'},
wgs:{p:[q(-40,0,90,70,80,'ft',74,72,{th2:120,sn2:175}),q(-88,0,90,-90,-90,'ft',74,72,{th2:120,sn2:175})]},
hinge:{p:[q(-90,90,90,90,90,'ft',60,72),q(-20,80,95,90,90,'ft',60,72)],ld:'hn'},
bridge:{p:[q(180,-60,70,0,0,'sh',30,68),q(160,-20,80,0,0,'sh',30,68)]},
slide:{p:[q(165,17,17,0,0,'sh',30,68),q(170,-55,75,0,0,'sh',30,68)]},
thrust:{p:[q(-149,-55,75,10,10,'sh',32,56),q(175,10,80,10,10,'sh',32,56)],pr:[['r',22,56,14,16]],ld:'hp'},
kick:{p:[q(0,90,150,90,90,'hn',74,72,{th2:90,sn2:180}),q(0,-165,-165,90,90,'hn',74,72,{th2:90,sn2:180})]},
donkey:{p:[q(0,90,150,90,90,'hn',74,72,{th2:90,sn2:180}),q(0,-170,-100,90,90,'hn',74,72,{th2:90,sn2:180})]},
hydrant:{p:[q(0,90,180,90,90,'hn',74,72,{th2:90,sn2:180}),q(0,-12,75,90,90,'hn',74,72,{th2:90,sn2:180})]},
sideleg:{p:[q(180,0,0,180,180,'hp',62,66,{th2:0,sn2:0}),q(180,-34,-34,180,180,'hp',62,66,{th2:0,sn2:0})]},
clam:{p:[q(180,-25,165,180,180,'hp',58,66,{th2:-25,sn2:165}),q(180,-62,135,180,180,'hp',58,66,{th2:-25,sn2:165})]},
stepup:{p:[q(-90,10,100,90,90,'ft',82,63,{th2:95,sn2:95}),q(-90,90,90,90,90,'ft',82,63,{th2:10,sn2:90})],pr:[['r',66,63,34,10]],ld:'hn'},
press_leg:{p:[q(-135,-50,20,60,40,'hp',46,58),q(-135,-25,-25,60,40,'hp',46,58)],ld:'ft'},
legext:{p:[q(-95,0,90,70,90,'hp',42,56),q(-95,0,0,70,90,'hp',42,56)],pr:[['r',30,58,24,4]]},
legcurl:{p:[q(-95,0,0,70,90,'hp',42,56),q(-95,0,118,70,90,'hp',42,56)],pr:[['r',30,58,24,4]]},
wallsit:{p:[q(-90,0,90,90,90,'hp',46,56),q(-90,0,90,90,90,'hp',46,56)],pr:[['l',40,-4,40,72]]},
jumpsquat:{p:[q(-62,12,100,0,0,'ft',62,72),q(-90,90,90,-90,-90,'ft',62,63)]},
boxjump:{p:[q(-62,12,100,170,170,'ft',46,72),q(-90,90,90,-80,-80,'ft',90,63)],pr:[['r',74,63,34,10]]},
sled:{p:[q(-40,130,130,-30,-30,'ft',40,72,{th2:40,sn2:105}),q(-40,40,105,-30,-30,'ft',66,72,{th2:130,sn2:130})],pr:[['r',92,24,12,48]]},
calf:{p:[q(-90,90,90,90,90,'ft',60,72),q(-90,90,90,90,90,'ft',60,64)],toe:1,ld:'hn'},
latpull:{p:[q(-95,0,90,-85,-85,'hp',54,56),q(-100,0,90,105,-75,'hp',54,56)],pr:[['r',44,58,20,4]],cb:[58,-8]},
row:{p:[q(-80,0,0,0,0,'hp',44,66),q(-100,0,0,150,-20,'hp',44,66)],cb:[104,66]},
hrow:{p:[q(-25,80,100,90,90,'ft',60,72),q(-25,80,100,170,90,'ft',60,72)],ld:'hn'},
walk:{p:[q(-90,60,80,90,90,'hp',55,42,{th2:110,sn2:100}),q(-90,110,100,90,90,'hp',55,42,{th2:60,sn2:80})],ld:'hn'},
run:{p:[q(-90,5,100,140,60,'hp',60,42,{th2:90,sn2:90,ua2:30,fa2:-60}),q(-90,90,90,30,-60,'hp',60,42,{th2:5,sn2:100,ua2:140,fa2:60})]},
swim:{p:[q(0,180,180,-15,-15,'hp',46,66,{th2:-172,sn2:-172,ua2:0,fa2:0}),q(0,-172,-172,0,0,'hp',46,66,{th2:180,sn2:180,ua2:-15,fa2:-15})]},
pushup:{p:[q(-20,160,160,90,90,'hn',84,70),q(-17,163,163,125,55,'hn',84,70)]},
bench:{p:[q(180,-30,80,30,-90,'hp',52,62),q(180,-30,80,-90,-90,'hp',52,62)],pr:[['r',18,64,52,5]],ld:'hn'},
press:{p:[STAND(60,72,{ua:70,fa:-80}),STAND(60,72,{ua:-85,fa:-90})],ld:'hn'},
curl:{p:[STAND(60,72),STAND(60,72,{fa:-60})],ld:'hn'},
tri:{p:[STAND(60,72,{ua:85,fa:-75}),STAND(60,72,{ua:85,fa:92})],cb:[70,-8]},
dips:{p:[q(-95,8,82,100,100,'hn',34,56),q(-90,-25,60,170,90,'hn',34,56)],pr:[['r',14,56,22,4]]},
plank:{p:[q(-8,172,172,90,0,'hn',80,70),q(-4,176,176,90,0,'hn',80,70)]},
sideplank:{p:[q(-14,166,166,90,90,'hn',80,70),q(-24,156,156,90,90,'hn',80,70)]},
deadbug:{p:[q(180,-90,0,-90,-90,'sh',28,68,{th2:-90,sn2:0,ua2:-90,fa2:-90}),q(180,-90,0,-170,-170,'sh',28,68,{th2:-8,sn2:-8,ua2:-90,fa2:-90})]},
birddog:{p:[q(0,90,180,90,90,'hp',52,50,{th2:90,sn2:180,ua2:90,fa2:90}),q(0,90,180,0,0,'hp',52,50,{th2:180,sn2:180,ua2:90,fa2:90})]},
catcow:{p:[q(8,90,180,90,90,'hp',53,50,{hd:45}),q(-8,90,180,90,90,'hp',53,50,{hd:-35})]},
crunch:{p:[q(180,-55,70,-80,-80,'hp',52,66),q(-150,-55,70,-15,-15,'hp',52,66)]},
toetouch:{p:[q(180,-90,-90,-85,-85,'hp',50,66),q(-155,-90,-90,-82,-82,'hp',50,66)]},
bicycle:{p:[q(-150,-20,-20,-120,-170,'hp',50,66,{th2:-100,sn2:5}),q(-150,-100,5,-120,-170,'hp',50,66,{th2:-20,sn2:-20})]},
legraise:{p:[q(180,-8,-8,0,0,'sh',26,68),q(180,-92,-92,0,0,'sh',26,68)]},
revcrunch:{p:[q(180,-90,-90,0,0,'sh',26,68),q(168,-100,-100,0,0,'sh',26,68)]},
tabext:{p:[q(180,-90,0,0,0,'sh',26,68,{th2:-90,sn2:0}),q(180,-30,-30,0,0,'sh',26,68,{th2:-30,sn2:-30})]},
hollow:{p:[q(-150,-18,-18,-5,-5,'hp',52,66),q(-150,-18,-18,15,15,'hp',52,66)]},
sls:{p:[q(-150,-100,10,-40,-40,'hp',50,66,{th2:-18,sn2:-18}),q(-150,-18,-18,-40,-40,'hp',50,66,{th2:-100,sn2:10})]},
twist:{p:[q(-115,-35,-35,10,10,'hp',52,64),q(-115,-35,-35,-22,-22,'hp',52,64)]},
hyper:{p:[q(40,140,140,90,90,'hp',52,40),q(-40,140,140,90,90,'hp',52,40)],pr:[['r',47,38,10,5],['r',18,60,12,4]]},
pallof:{p:[STAND(60,72,{ua:75,fa:-60}),STAND(60,72,{ua:0,fa:0})]},
mountain:{p:[q(-20,160,160,90,90,'hn',82,70,{th2:160,sn2:160}),q(-20,35,125,90,90,'hn',82,70,{th2:160,sn2:160})]},
burpee:{p:[STAND(58,72),q(-40,25,110,70,80,'ft',58,72),q(-20,160,160,90,90,'hn',84,70),q(-40,25,110,70,80,'ft',58,72)]},
hop:{p:[STAND(60,72,{ua:60,fa:20}),STAND(60,64,{ua:60,fa:20})]},
rope:{p:[q(-65,25,105,10,-35,'ft',58,72,{ua2:70,fa2:30}),q(-65,25,105,70,30,'ft',58,72,{ua2:10,fa2:-35})]},
slam:{p:[STAND(58,72,{ua:-90,fa:-90}),q(-45,45,100,60,60,'ft',58,72)],ld:'hn'},
bike:{p:[q(-65,70,90,-20,30,'hp',44,40,{th2:20,sn2:110}),q(-65,20,110,-20,30,'hp',44,40,{th2:70,sn2:90})]},
seat:{p:[q(-88,-5,80,70,90,'hp',50,66,{th2:170,sn2:100}),q(-65,-5,80,30,60,'hp',50,66,{th2:170,sn2:100})]}
};
/* ---------- vue de face (mouvements latéraux) ---------- */
const S8=(a1,a2,g1,g2,dy)=>[-a1,-a2,a1,a2,-g1,-g2,g1,g2,dy||0];
const F={
f_raise:{p:[S8(8,8,5,5),S8(88,88,5,5)],ld:1},
f_fly:{p:[S8(82,82,5,5),S8(25,10,5,5)]},
f_jack:{p:[S8(10,10,4,4),S8(165,165,24,24,-5)]},
f_abd:{p:[S8(10,10,4,4),S8(10,10,26,26)]},
f_add:{p:[S8(10,10,26,26),S8(10,10,4,4)]},
f_walk:{p:[S8(30,70,20,20),S8(30,70,6,6)]},
f_skate:{p:[[-50,-50,30,30,-35,-35,6,6,0],[-30,-30,50,50,-6,-6,35,35,0]]},
sumo:{p:[S8(12,12,6,0),S8(12,12,62,0)],ld:1}
};
const MAP={
hipthrust:['thrust','hp'],hipthrust_halt:['thrust','hp'],hipthrust_unilat:['thrust','hp'],hipthrust_band:['thrust'],b_thrust:['thrust','hp'],
pont_fessier:['bridge'],pont_unilat:['bridge'],pont_ballon:['bridge'],frog_pump:['bridge'],curl_gliss:['slide'],
kickback_cable:['kick'],kickback_4p:['kick'],kickback_straight:['kick'],donkey_pulse:['donkey'],hydrant:['hydrant'],
abduction_machine:['f_abd'],adduction_machine:['f_add'],marche_laterale:['f_walk'],glute_walk:['f_walk'],
clam:['clam'],side_leg_series:['sideleg'],lat_leg_raise:['sideleg'],adduction_sol:['sideleg'],
fente_bulgare:['lunge','hn'],fente_arriere:['lunge','hn'],fente_marchee:['lunge','hn'],curtsy_lunge:['lunge'],lunge_rot:['lunge','hn'],
sdt_roumain:['hinge','hn'],sdt_roumain_halt:['hinge','hn'],sdt_unilat:['hinge','hn'],good_morning:['hinge','sh'],landmine_deadlift:['hinge','hn'],pull_through:['hinge','hn'],hyperext:['hyper'],
sumo:['sumo'],sumo_surelev:['sumo'],plie_releve:['sumo'],
step_up:['stepup','hn'],squat_barre:['squat','sh'],squat_goblet:['squat','hn'],squat_talons:['squat','hn'],hack_squat:['squat'],presse:['press_leg','ft'],leg_ext:['legext'],chaise:['wallsit'],squat_saute:['jumpsquat'],sled_push:['sled'],box_jump:['boxjump'],
leg_curl:['legcurl'],mollets_machine:['calf'],mollets_marche:['calf','hn'],
tirage_vertical:['latpull'],tirage_horizontal:['row'],rowing_halt:['hrow','hn'],oiseau:['f_raise','hn'],farmer_carry:['walk','hn'],swimming:['swim'],
pompes:['pushup'],dev_couche:['bench','hn'],pec_machine:['f_fly'],dev_epaules_machine:['press'],dev_epaules_halt:['press','hn'],elev_lat:['f_raise','hn'],curl:['curl','hn'],triceps_poulie:['tri'],dips_chaise:['dips'],
planche:['plank'],planche_lat:['sideplank'],dead_bug:['deadbug'],crunch_inverse:['revcrunch'],crunch_reach:['crunch'],diag_crunch:['crunch'],tabletop_ext:['tabext'],hundred:['hollow'],single_leg_stretch:['sls'],bird_dog:['birddog'],pallof:['pallof'],
crunch:['crunch'],bicycle:['bicycle'],leg_raise:['legraise'],russian_twist:['twist'],hollow:['hollow'],toe_touch:['toetouch'],
mountain:['mountain'],patineur:['f_skate'],genoux_hauts:['run'],burpee:['burpee'],jacks:['f_jack'],battle_rope:['rope'],med_ball_slam:['slam','hn'],jump_rope:['hop'],assault_bike:['bike'],bear_crawl:['mountain'],
cat_cow:['catcow'],hip_9090:['seat'],worlds_greatest:['wgs']
};
function solve(P){
  const hp=[0,0],sh=ad(hp,v(P.t,L.t)),J={hp,sh,hd:ad(sh,v(P.hd!==undefined?P.hd:P.t,HEAD)),el:ad(sh,v(P.ua,L.ua))};
  J.hn=ad(J.el,v(P.fa,L.fa));J.kn=ad(hp,v(P.th,L.th));J.ft=ad(J.kn,v(P.sn,L.sn));
  if(P.th2!==undefined){J.kn2=ad(hp,v(P.th2,L.th));J.ft2=ad(J.kn2,v(P.sn2,L.sn));}
  if(P.ua2!==undefined){J.el2=ad(sh,v(P.ua2,L.ua));J.hn2=ad(J.el2,v(P.fa2,L.fa));}
  const a=J[P.an],dx=P.x-a[0],dy=P.y-a[1];
  Object.keys(J).forEach(k=>{J[k]=[J[k][0]+dx,J[k][1]+dy];});
  return J;
}
function solveF(a){
  const hy=72-Math.max(L.th*Math.cos(a[4]*R)+L.sn*Math.cos(a[5]*R),L.th*Math.cos(a[6]*R)+L.sn*Math.cos(a[7]*R))+(a[8]||0),shy=hy-22,J={hp:[60,hy],sh:[60,shy],hd:[60,shy-8]};
  const d=(o,ang,l)=>[o[0]+Math.sin(ang*R)*l,o[1]+Math.cos(ang*R)*l];
  J.elL=d(J.sh,a[0],11);J.hnL=d(J.elL,a[1],11);J.elR=d(J.sh,a[2],11);J.hnR=d(J.elR,a[3],11);
  J.knL=d(J.hp,a[4],16);J.ftL=d(J.knL,a[5],16);J.knR=d(J.hp,a[6],16);J.ftR=d(J.knR,a[7],16);
  return J;
}
const f1=n=>Math.round(n*10)/10,pt=p=>f1(p[0])+','+f1(p[1]);
function build(id,o){
  o=o||{};const m=MAP[id];if(!m)return '';
  const front=!!F[m[0]],arch=front?F[m[0]]:A[m[0]];if(!arch)return '';
  const poses=arch.p.slice();
  let Js;
  if(front)Js=poses.map(solveF);
  else{
    ['th2','sn2','ua2','fa2'].forEach(k=>{let last;poses.forEach((p,i)=>{if(p[k]!==undefined)last=p[k];});});
    const keep={};poses.forEach(p=>{['th2','sn2','ua2','fa2'].forEach(k=>{if(p[k]!==undefined&&keep[k]===undefined)keep[k]=p[k];});});
    const full=poses.map(p=>{const c=Object.assign({},p);Object.keys(keep).forEach(k=>{if(c[k]===undefined)c[k]=keep[k];});return c;});
    Js=full.map(solve);
  }
  const frameOnly=o.frame!==undefined,anim=!frameOnly&&!o.static&&poses.length>1&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const seq=frameOnly?[Js[o.frame]]:Js,n=seq.length;
  const vals=f=>{const a=seq.map(f);if(n>1&&anim)a.push(a[0]);return a;};
  const kt=()=>{const c=n+1,a=[];for(let i=0;i<c;i++)a.push(f1(i/(c-1)));return a.join(';');};
  const ks=()=>Array(n).fill('.45 0 .55 1').join(';');
  const dur=o.dur||2.4;
  const an=(attr,arr)=>anim?`<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="${kt()}" keySplines="${ks()}" values="${arr.join(';')}"/>`:'';
  const poly=(cls,names)=>{const pts=vals(J=>names.map(k=>pt(J[k])).join(' '));return `<polyline class="${cls}" points="${pts[0]}">${an('points',pts)}</polyline>`;};
  const circ=(cls,r,k,extra)=>{const xs=vals(J=>f1(J[k][0])),ys=vals(J=>f1(J[k][1]));return `<circle class="${cls}" r="${r}" cx="${xs[0]}" cy="${ys[0]}">${an('cx',xs)}${an('cy',ys)}</circle>`;};
  let s='';
  (arch.pr||[]).forEach(p=>{s+=p[0]==='r'?`<rect class="pr" x="${p[1]}" y="${p[2]}" width="${p[3]}" height="${p[4]}" rx="1.5"/>`:`<line class="pr" x1="${p[1]}" y1="${p[2]}" x2="${p[3]}" y2="${p[4]}"/>`;});
  if(arch.cb){const pts=vals(J=>pt(arch.cb)+' '+pt(J.hn));s+=`<polyline class="cb" points="${pts[0]}">${an('points',pts)}</polyline>`;}
  const loadAt=m[1]||null;
  if(front){
    s+=poly('fg','hp,knL,ftL'.split(','))+poly('fg','hp,knR,ftR'.split(','))+poly('fg',['hp','sh'])+poly('fg',['sh','elL','hnL'])+poly('fg',['sh','elR','hnR']);
    s+=circ('fg h',4.6,'hd');
    if(loadAt){s+=circ('ld',3.6,'hnL');s+=circ('ld',3.6,'hnR');}
  }else{
    const has2=Js[0].kn2,hasA2=Js[0].el2;
    if(has2)s+=poly('fg far',['hp','kn2','ft2']);
    if(hasA2)s+=poly('fg far',['sh','el2','hn2']);
    s+=poly('fg',['hp','kn','ft'])+poly('fg',['hp','sh'])+poly('fg',['sh','el','hn']);
    if(arch.toe){const pts=vals(J=>pt(J.ft)+' '+pt([J.ft[0]+6,72]));s+=`<polyline class="fg" points="${pts[0]}">${an('points',pts)}</polyline>`;}
    s+=circ('fg h',4.6,'hd');
    if(loadAt&&Js[0][loadAt])s+=circ('ld',3.6,loadAt);
  }
  const sw=o.sw||3.2;
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const add=p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);};
  Js.forEach(J=>Object.keys(J).forEach(k=>add(J[k])));
  (arch.pr||[]).forEach(p=>{if(p[0]==='r'){add([p[1],p[2]]);add([p[1]+p[3],p[2]+p[4]]);}else{add([p[1],Math.max(p[2],y0)]);add([p[3],p[4]]);}});
  if(arch.cb)add([arch.cb[0],Math.max(arch.cb[1],y0-14)]);
  y0=Math.max(y0-7,-12);y1=Math.max(y1+4,73+2);x0-=8;x1+=8;
  let w=x1-x0,h=y1-y0;const asp=1.5;if(w<h*asp){const nw=h*asp;x0-=(nw-w)/2;w=nw;}else{const nh=w/asp;y0-=(nh-h)/2;h=nh;}
  return `<svg class="fig ${o.cls||''}" viewBox="${f1(x0)} ${f1(y0)} ${f1(w)} ${f1(h)}" role="img" aria-label="${o.label?String(o.label).replace(/"/g,''):'Mouvement'}" style="--sw:${sw*w/120}"><line class="fl" x1="${f1(x0+3)}" y1="73" x2="${f1(x0+w-3)}" y2="73"/>${s}</svg>`;
}
window.figSVG=build;
window.figHas=id=>!!MAP[id];
window.figMap=MAP;
})();
