// Main in-battle frame: mortar, bunker, wire, draw() and HUD
function mortar(X){let y=gy(X),active=S&&S.use==='mortar',load=active&&S.mort>0?1-S.mort/16:0,angle=active?.98-(S.g-4)*.12:.78;
 // broad steel base, split trail legs, pivot and elevation arc
 box(X-39,y-11,78,10,'#333a35',4);box(X-31,y-19,62,9,'#5c6348',3);for(let side of[-1,1]){limb([[X+side*17,y-15],[X+side*35,y+2],[X+side*48,y+2]],6,'#3f493d');oval(X+side*47,y+2,5,5,'#8c7953')}
 oval(X,y-21,13,13,'#272e2b');oval(X,y-21,8,8,'#9a8050');x.save();x.translate(X,y-24);x.rotate(angle);box(-10,-9,20,18,'#46513f',4);box(-7,-57,14,53,'#626b50',5);box(-5,-60,10,5,'#a38b5b',2);box(-3,-49,6,35,'#252d29');x.restore();
 // shell rack and ready round
 box(X-54,y-25,21,28,'#3c4134',3);for(let i=0;i<2;i++){oval(X-44,y-19+i*12,5,8,'#c2a06a');box(X-47,y-26+i*12,6,5,'#5c3025',2)}
 box(X+31,y-26,24,29,'#393e32',3);for(let i=0;i<2;i++){oval(X+43,y-19+i*12,5,8,'#c2a06a');box(X+40,y-26+i*12,6,5,'#5c3025',2)}
 if(active){x.save();x.globalAlpha=.4;x.strokeStyle='#d9bd83';x.setLineDash([4,5]);x.beginPath();x.arc(X,y-24,112,-2.35,-.35);x.stroke();x.setLineDash([]);x.restore();box(X-35,y-82,70,12,'#181d1b',4);box(X-32,y-79,64*load,6,'#b93632',2)}
 if(active&&S.mort<=0){oval(X,y-92,5,9,'#d9bb7d');limb([[X-12,y-53],[X-3,y-72],[X,y-85]],3,'#b89a68')}}
function bunker(X){let y=gy(X)+4;x.beginPath();x.ellipse(X,y-38,88,34,0,Math.PI,0);x.fillStyle='#66604c';x.fill();x.stroke();box(X-84,y-40,168,40,'#7a715a',3);box(X-50,y-32,62,10,'#17100c');box(X+34,y-30,26,30,'#3b2a1c');limb([[X-40,y-27],[X-70,y-28]],3,'#222');bags(X-96,5)}
function coil(X){x.strokeStyle='#1d110c';x.lineWidth=1.5;for(let i=0;i<8;i++){x.beginPath();x.ellipse(X+i*9,gy(X+i*9)-11,8,12,.3,0,7);x.stroke()}for(let i of[0,66])limb([[X+i,gy(X+i)+3],[X+i+3,gy(X+i)-30]],4,'#6a4526')}
function draw(){
 const isMob=matchMedia('(pointer:coarse)').matches;
 let s=S,p=s.p,q=+$('gx').value,now=performance.now();
 const dtCam=Math.min(.05,(now-(s._lastCamT||now))/1000);s._lastCamT=now;
 const smooth=(cur,target,rate)=>cur+(target-cur)*(1-Math.exp(-rate*dtCam));

 let z=s.use=='tower'?(s.towerFloor===2?(s.aim?.495:.54):.8):(!s.use&&s.gun==10&&s.aim?1.04:1.22);
 if(s.weather=='rain'||s.weather=='snow')z*=1.08;
 s.z=smooth(s.z,s.arr?1:z,2.8);

 if(isMob){
  s.look=1;
 }else{
  if(msx<CW*.28)s.look=-1;
  else if(msx>CW*.72)s.look=1;
 }

 const viewW=CW/s.z;
 const anchorRatio=isMob?0.42:(s.look<0?(s.aim&&s.towerFloor===2&&s.use=='tower'?0.74:0.66):(s.aim&&s.use=='tower'&&s.towerFloor===2?0.26:0.34));
 const rawCam=s.arr?s.arr.left:Math.max(0,Math.min(END-viewW,p.x-viewW*anchorRatio));
 const targetCam=Math.abs(rawCam-s.cam)<14?s.cam:rawCam;
 s.cam=smooth(s.cam,targetCam,isMob?2.2:3.2);

 const targetYOff=s.use=='tower'?300-s.z*(gy(p.x)-p.h):360*(1-s.z);
 if(s.yOff==null)s.yOff=targetYOff;
 s.yOff=smooth(s.yOff,targetYOff,3.0);
 const yOff=s.yOff;

 mouse.x=msx/s.z+s.cam;mouse.y=(msy-yOff)/s.z;p.face=s.use=='tower'?1:(mouse.x<p.x?-1:1);
let sky=x.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#c9321a');sky.addColorStop(.55,'#f4702a');sky.addColorStop(1,'#fbb45c');x.fillStyle=q?sky:'#ee7030';x.fillRect(0,0,CW,450);
 if(q){let h=(s.clock%240)/240,moon=h>=.5,k=moon?(h-.5)*2:h*2,X=80+k*800,Y=250-Math.sin(k*Math.PI)*200;
  let g=x.createRadialGradient(X,Y,8,X,Y,moon?70:120);g.addColorStop(0,moon?'#f4f7ff':'#fff3b0');g.addColorStop(.25,moon?'#c8d6ffaa':'#ffd96acc');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(X-120,Y-120,240,240);
  if(moon){oval(X,Y,20,20,'#e9eefc');x.fillStyle='#b9c2d8';for(let[a,b,r]of[[-6,-5,4],[7,3,5],[-2,9,3]]){x.beginPath();x.arc(X+a,Y+b,r,0,7);x.fill()}}
  x.fillStyle='#a8321f55';for(let i=0;i<7;i++){x.beginPath();x.ellipse((i*190+now/300-s.cam*.05)%1200-100,50+i*31%90,90,9,0,0,7);x.fill()}
for(let l=0;l<q+1;l++){
 x.fillStyle=['#d9602c','#a9462a','#743222'][l];x.beginPath();x.moveTo(0,450);for(let i=0;i<=CW+40;i+=35){let u=i+s.cam*(.08+l*.12);x.lineTo(i,215+l*38+32*Math.sin(u/97+l*2)+14*Math.sin(u/31))}x.lineTo(CW+40,450);x.fill();
 // Far mountain railway shelf & dark mountain tunnels tucked behind the second ridge
 if(l===0){
  // Continuous viaduct; tunnel hills sit at fixed spots and scroll smoothly with the ridge
  const ry=242,camPar=s.cam*.08,gap=560;
  x.fillStyle='#a8482a';x.fillRect(0,ry+2,CW,60);
  x.fillStyle='#782e1a';x.fillRect(0,ry,CW,2.5);
  const span=CW+900,tx=((now/46-camPar)%span+span)%span-120;
  x.fillStyle='#4f1b10';
  x.fillRect(tx+56,ry-5,15,5);x.fillRect(tx+66,ry-8,3,3);
  for(let c=0;c<4;c++)x.fillRect(tx+c*13.5,ry-4.5,11.5,4.5);
  for(let sm=0;sm<3;sm++){let st=(now/800+sm*.33)%1;x.fillStyle=`rgba(255,220,180,${.22*(1-st)})`;x.beginPath();x.arc(tx+67-st*18,ry-10-st*11,1.5+st*3,0,7);x.fill()}
  for(let i=Math.floor((camPar-300)/gap);;i++){
   const px=i*gap+150-camPar;
   if(px>CW+160)break;
   x.fillStyle='#b8512c';
   x.beginPath();x.moveTo(px-130,ry+62);x.bezierCurveTo(px-70,ry+30,px-55,ry-46,px,ry-48);x.bezierCurveTo(px+55,ry-46,px+70,ry+30,px+130,ry+62);x.fill();
   x.fillStyle='#3a140c';
   x.beginPath();x.arc(px,ry-4,11,Math.PI,0);x.lineTo(px+11,ry+2);x.lineTo(px-11,ry+2);x.fill();
  }
 }
}}


 if(q){war(s,q,now);scenery(s,q,now)}
 x.save();x.translate(0,yOff);x.scale(s.z,s.z);x.translate(-s.cam,0);
 let dirt=x.createLinearGradient(0,270,0,470);dirt.addColorStop(0,'#684532');dirt.addColorStop(1,'#24150f');x.fillStyle=dirt;x.beginPath();x.moveTo(0,800);for(let i=0;i<=END+900;i+=20)x.lineTo(i,gy(i));x.lineTo(END+900,800);x.fill();x.lineWidth=3;x.strokeStyle='#1c100b';x.stroke();
 let vL=Math.max(0,(s.cam-60)|0),vR=Math.min(END+700,(s.cam+CW/s.z+60)|0);
 if(q){let st=q>1?18:45;for(let i=vL-(vL%st);i<vR;i+=st)oval(i,gy(i)+10+i*37%65,4+i%5,3+i%3,i%2?'#59392a':'#452b20')}
 // Upgraded 1937 NRA Field Tents (camo canvas, ridge poles, guy-ropes, supply crates & medic cross)
 [60,170,280].forEach((X,idx)=>{
  let y=gy(X)+4;
  // Guy-ropes & ground stakes
  for(let s2 of[-1,1]){
   limb([[X+s2*38,y-50],[X+s2*62,y-2]],1.5,'#7a6244');
   limb([[X+s2*61,y-6],[X+s2*63,y+2]],3,'#3d2817');
  }
  // Main canvas body with shaded roof gradient
  const tg=x.createLinearGradient(X,y-74,X,y);
  tg.addColorStop(0,'#8e8458');tg.addColorStop(.32,'#766e46');tg.addColorStop(1,'#5e5736');
  x.beginPath();x.moveTo(X-52,y);x.lineTo(X-38,y-50);x.lineTo(X,y-74);x.lineTo(X+38,y-50);x.lineTo(X+52,y);x.closePath();
  x.fillStyle=tg;x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke();
  // Canvas seam ribs & camo netting drape
  x.strokeStyle='#4a4428';x.lineWidth=1.5;
  for(let rx of[-22,0,22]){x.beginPath();x.moveTo(X+rx*.6,y-54);x.lineTo(X+rx*1.4,y);x.stroke()}
  box(X-40,y-53,80,6,'#9b9162',2);
  // Dark tent entrance + rolled-up canvas flaps
  x.fillStyle='#1c120c';x.beginPath();x.moveTo(X-18,y);x.lineTo(X,y-42);x.lineTo(X+18,y);x.fill();
  x.fillStyle='#a89d6c';
  x.beginPath();x.moveTo(X-19,y);x.lineTo(X-12,y-20);x.lineTo(X-23,y);x.fill();
  x.beginPath();x.moveTo(X+19,y);x.lineTo(X+12,y-20);x.lineTo(X+23,y);x.fill();
  // Warm lantern glow inside entrance + tent role insignia (Medic tent on #2)
  oval(X,y-14,8,10,'rgba(255,195,95,.22)');
  if(idx===1){box(X-9,y-63,18,11,'#ebe4d2',2);x.fillStyle='#c4281c';x.fillRect(X-1.5,y-61.5,3,8);x.fillRect(X-4,y-59,8,3)}
  else{box(X+34,y-14,16,14,'#7a5430',2);box(X+37,y-24,12,10,'#8c6239',2)}
 });
 // Upgraded Reinforced Command Bunker & Armory Fort (BASE = 460)
 {
  const poly=(c,pts)=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(BASE+a,b):x.moveTo(BASE+a,b));x.closePath();x.fillStyle=c;x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke()};
  // Lower concrete & stone-clad bastion + upper command observation tier
  poly('#7f7868',[[-118,372],[-96,266],[62,266],[84,372]]);
  poly('#968e7c',[[-104,266],[-88,248],[54,248],[70,266]]);
  poly('#736c5d',[[-72,248],[-58,192],[28,192],[42,248]]);
  poly('#9e9684',[[-66,192],[-52,178],[22,178],[36,192]]);
  // Weathering cracks & concrete panel seams
  x.strokeStyle='#544f44';x.lineWidth=1.5;
  for(let sx of[-64,-18,28]){x.beginPath();x.moveTo(BASE+sx,266);x.lineTo(BASE+sx*1.12,372);x.stroke()}
  // Reinforced firing slits with subtle warm command lantern light
  for(let i of[-46,-8]){box(BASE+i,210,26,10,'#17100b',2);x.fillStyle='rgba(255,185,85,.28)';x.fillRect(BASE+i+3,213,20,4)}
  for(let i of[-84,28]){box(BASE+i,294,30,11,'#17100b',2);x.fillStyle='rgba(255,185,85,.25)';x.fillRect(BASE+i+3,297,24,5)}
  // Tactical Wall Map of the 1937 Japanese Invasion of Shanghai mounted on the HQ wall
  {
   const mx=BASE+22,my=312;
   box(mx-2,my-2,44,34,'#3d2514',2);
   box(mx,my,40,30,'#e6d6b3',1);
   // East China Sea / Yangtze estuary water on the right
   x.fillStyle='#89a8b8';x.fillRect(mx+25,my+1,14,28);
   // Huangpu River curve
   x.strokeStyle='#6f92a6';x.lineWidth=2;x.beginPath();x.moveTo(mx+26,my+7);x.quadraticCurveTo(mx+17,my+15,mx+19,my+29);x.stroke();
   // Blue Chinese defense line & Red Japanese landing arrows
   x.strokeStyle='#2b5b8c';x.lineWidth=1.8;x.beginPath();x.moveTo(mx+14,my+6);x.lineTo(mx+12,my+24);x.stroke();
   x.strokeStyle='#c8281c';x.lineWidth=1.6;
   for(let ay of[9,17,24]){x.beginPath();x.moveTo(mx+36,my+ay);x.lineTo(mx+21,my+ay+1);x.moveTo(mx+24,my+ay-1.5);x.lineTo(mx+21,my+ay+1);x.lineTo(mx+24,my+ay+3.5);x.stroke()}
  }
  // Heavy timber-framed barracks doorway (wide enough for the 2-tier bunk) + higher HQ ARMORY plaque
  box(BASE-78,302,86,70,'#4a2e19',4);
  box(BASE-72,308,74,62,'#190f08',5);
  oval(BASE-35,340,22,20,'rgba(255,190,90,.2)');
  box(BASE-66,272,62,14,'#3a2414',3);
  x.fillStyle='#ffd27c';x.font='bold 8.5px serif';x.textAlign='center';x.fillText(L('军械指挥所','HQ ARMORY'),BASE-35,282);x.textAlign='left';
  // Roof sandbag parapet & camo netting overhang
  for(let i=0;i<7;i++)oval(BASE-94+i*25,245,14,6,i%2?'#9c825c':'#856d4b');
  // Tall radio antenna mast + field dish on roof
  limb([[BASE-38,178],[BASE-38,128]],3,'#4a4f52');
  for(let ay of[136,148])limb([[BASE-48,ay],[BASE-28,ay]],2,'#6b7275');
  limb([[BASE+18,178],[BASE+24,156]],4,'#555');
  x.save();x.translate(BASE+26,149);x.rotate(.45);oval(0,0,22,10,'#8d9699');limb([[0,0],[0,-15]],2,'#2a2d30');x.restore();
  // Stacked supply crates flanking the left side of the bunker (map on right stays clear)
  box(BASE-112,346,26,24,'#7a5430',2);box(BASE-108,326,20,20,'#8f653b',2);
 }

 for(let X of[TOWER-30,TOWER+22])box(X,225,8,gy(X)-221,'#6a4526');x.strokeStyle='#4a2f1c';x.lineWidth=4;x.beginPath();for(let y=235;y<350;y+=30){x.moveTo(TOWER-26,y);x.lineTo(TOWER+26,y+30)}x.stroke();box(TOWER-40,223,80,10,'#8a5a30');box(TOWER-44,196,88,8,'#7d6a3c');box(TOWER-36,204,4,19,'#6a4526');box(TOWER+32,204,4,19,'#6a4526');
 mortar(MORT);
 for(let h of s.holes){x.fillStyle='#1b0f0acc';x.beginPath();x.ellipse(h.x,gy(h.x)+3,h.r,6,0,0,7);x.fill()}
 {let st=q?16:45;for(let i=vL-(vL%st);i<vR;i+=st){x.fillStyle=i%3?'#7a5238':'#2e1c13';x.fillRect(i,gy(i)-2+i%5,3+i%4,3)}}
 for(let X of[CAN,FRONT]){x.save();x.translate(0,gy(X+10)-358);cannon(X);x.restore()}if(s.load[s.use]){let X=s.use=='base'?CAN:FRONT,phase=1-s.sh[s.use]/3,yy=gy(X)-34+Math.sin(phase*Math.PI*4)*9;oval(X+8,yy,5,9,'#d8b36b');limb([[X-12,gy(X)-18],[X-2,gy(X)-38],[X+7,yy]],3,'#c7a477')}
 for(let X of[TOWER-30,TOWER+22])box(X,155,8,70,'#6a4526');box(TOWER-44,155,88,10,'#8a5a30');box(TOWER-44,115,88,9,'#7d6a3c');box(TOWER-36,124,4,32,'#6a4526');box(TOWER+32,124,4,32,'#6a4526');flag(TOWER,115,45);
 x.save();x.translate(TOWER,204);
 if(s.use=='tower'&&s.towerFloor===1){let turretA=Math.max(-Math.PI/2,Math.min(Math.PI/2,Math.atan2(mouse.y-(gy(p.x)-p.h-26),Math.max(TOWER+1,mouse.x)-TOWER)));x.rotate(turretA);box(-6,-5,44,10,'#333');box(36,-3,26,4,'#222');box(2,5,12,9,'#4d5a35');if(s.flash>0)spark(64,-1)}
 else{box(-6,-5,44,10,'#333');box(36,-3,26,4,'#222');box(2,5,12,9,'#4d5a35')}
 x.restore();limb([[TOWER+14,209],[TOWER+8,223]],3,'#333');limb([[TOWER+24,209],[TOWER+30,223]],3,'#333');
 if(s.use=='tower'&&s.towerFloor===2){
 x.save();
 x.translate(TOWER+14,141);
 let sniperA=Math.max(-Math.PI/2,Math.min(Math.PI/2,Math.atan2(mouse.y-(gy(p.x)-p.h-14),Math.max(TOWER+15,mouse.x)-(TOWER+14))));
 x.rotate(sniperA);
 limb([[-24,4],[-8,0]],5,'#6e4423');
 limb([[-8,0],[42,-2]],3,'#222');
 box(-8,-9,20,6,'#222');
 if(s.flash>0)spark(46,-2);
 x.restore();
 limb([[TOWER+22,141],[TOWER+16,155]],2,'#222');
 limb([[TOWER+22,141],[TOWER+30,155]],2,'#222');
}else{
 limb([[TOWER-20,146],[TOWER-4,142]],5,'#6e4423');
 limb([[TOWER-4,141],[TOWER+46,138]],3,'#222');
 box(TOWER-4,132,20,6,'#222');
 limb([[TOWER+22,141],[TOWER+16,155]],2,'#222');
 limb([[TOWER+22,141],[TOWER+30,155]],2,'#222');
}
flag(BASE+8,180,55);
 
 for(let X of[1940,2400,2750]){let y=gy(X);for(let[a,b]of[[-20,-32],[20,-32],[0,-38]])limb([[X-a,y],[X+a,y+b]],5,'#5b4a42')}
 for(let X of[300,2500]){let y=Math.max(gy(X),gy(X+26))+3;box(X,y-22,26,22,'#8a5f34');box(X+4,y-38,18,16,'#9a6d3e')}
 gun2(MG);
 for(let i=HILL-150;i<END-150;i+=95){let y=gy(i);x.save();x.translate(i,y);x.rotate(.15*Math.sin(i));box(-3,-30,6,34,'#5c3b22');x.restore();x.strokeStyle='#241712';x.lineWidth=1.5;x.beginPath();for(let j=0;j<=60;j+=6)x.lineTo(i+j,gy(i+j)-18+(j%12?7:-3));x.stroke()}
 holdFlag(HILL,gy(HILL),1-s.cap/100);
 if(s.cap<=20&&!s.arr){
  const bx=HILL-60,by=gy(bx),pulse=.45+.35*Math.sin(now/140);
  x.save();
  const bg=x.createLinearGradient(bx-28,0,bx+16,0);
  bg.addColorStop(0,'rgba(255,35,25,0)');
  bg.addColorStop(.65,`rgba(255,40,30,${pulse*.55})`);
  bg.addColorStop(1,`rgba(255,95,70,${pulse})`);
  x.fillStyle=bg;x.fillRect(bx-28,by-190,44,195);
  x.strokeStyle=`rgba(255,110,90,${Math.min(1,pulse+.25)})`;x.lineWidth=3;
  x.beginPath();x.moveTo(bx,by+4);x.lineTo(bx,by-190);x.stroke();
  x.restore();
 }
 for(let X of[1360,1780,2060,2250,2450,2850])coil(X);
 for(let c of s.corpses){let k=Math.min(1,(10-c.t)/.45),face=c.side<0?-1:1,m={side:c.side,type:'x',v:c.v,lost:c.lost},d=c.dir||(c.fall==1?1:-1)*face;x.save();x.globalAlpha=Math.min(1,c.t/3);
  x.translate(c.x+(c.dir?0:d*k*10),gy(c.x)-8*k-(c.h||0));x.rotate(c.h>0?d*(10-c.t)*7:d*1.5*k);man(0,0,m,face);x.restore()}
for(let a of s.al)a.cover=covered(a.x);
for(let a of s.al){
 if(hornBuff(a,s.al)){
  x.save();x.strokeStyle='rgba(255,215,100,.45)';x.lineWidth=1.8;
  x.beginPath();x.ellipse(a.x,gy(a.x)-30,16,32,0,0,Math.PI*2);x.stroke();x.restore();
 }
 man(a.x,gy(a.x),a,1);
}

for(let e of s.en){e.side=-1;e.cover=!isVeh(e)&&e.type!='shield'&&covered(e.x);if(e.type=='tank')tank(e);else if(e.type=='truck')truck(e);else if(e.type=='openTruck')openTruck(e);else if(e.type=='car')car(e);else man(e.x,gy(e.x),e,e.shown||e.face||-1)}
 if(s.focusT>0&&s.focusTarget&&s.focusTarget.hp>0){
  const ft=s.focusTarget,fy=gy(ft.x)-(isVeh(ft)?36:32),pulse=1+Math.sin(now/90)*.12;
  x.save();x.strokeStyle='#ffd25a';x.lineWidth=2.5;x.beginPath();x.arc(ft.x,fy,26*pulse,0,Math.PI*2);x.stroke();
  x.fillStyle='#ffd25a';x.font='bold 11px serif';x.textAlign='center';x.fillText(L('🎯 集火目标','🎯 FOCUS'),ft.x,fy-34*pulse);x.restore();
 }
 if(s.use=='bed'){
  // Recessed barracks interior inside the timber frame with back-wall & under-bunk shadows
  box(BASE-72,308,74,62,'#160d07',4);
  x.fillStyle='#0c0704';x.fillRect(BASE-70,362,70,7);
  x.fillStyle='rgba(0,0,0,.45)';x.fillRect(BASE-68,330,66,5);x.fillRect(BASE-68,358,66,5);
  box(BASE-68,310,4,58,'#5c3a21');box(BASE-6,310,4,58,'#5c3a21');
  // Top bunk (empty 2nd bed for co-op teammate)
  box(BASE-65,326,60,4.5,'#6a4526');box(BASE-63,319,56,7.5,'#cfc7b0',2);box(BASE-61,314,13,5.5,'#f5f2ea',2);box(BASE-46,316,38,5.5,'#4d6658',3);
  // Bottom bunk (player resting)
  box(BASE-65,353,60,5,'#6a4526');box(BASE-63,344,56,10,'#d9d2bd',3);box(BASE-61,338,14,8,'#fff',3);oval(BASE-53,336,5.5,5.5,'#e0ac7c');box(BASE-46,339,38,9,'#41658c',4);
  x.fillStyle='#57c84d';x.font='bold 15px serif';x.fillText('+',BASE-12,334-performance.now()/90%12);
 }
 if(s.arr)army();
 if(!(s.down>0)&&s.use!='bed')man(p.x,gy(p.x)-p.h,{cover:!s.use&&!p.h&&!(s.blowingHorn>0)&&covered(p.x),pose:s.use=='tower'?(s.towerFloor===2?'prone':'sit'):0,towerSniper:s.use=='tower'&&s.towerFloor===2,sway:s.aim?0:Math.sin(now/420)*.05,type:(isC(s.use)||s.use=='mg')?'x':s.use=='tower'?(p.h>150?'sniper':'mg'):['rifle','mg','launcher','pistol','pistol','pistol','pistol','p50','rocket','horn','sniper','pistol'][s.gun],aimA:s.gun==8?Math.atan2(mouse.y-(gy(p.x)-p.h-46),Math.abs(mouse.x-p.x)):0,reload:s.rl,stab:Math.max(s.mcd>.75?1:0,s.pStab||0),flash:(isC(s.use)||s.use=='mg'||s.use=='tower')?0:s.flash,walk:!s.use&&(keys.a||keys.d),hp:p.hp,max:p.max,hornT:s.pHornT},p.face);
 x.beginPath();for(let i=0;i<10;i++){let r=i%2?4:10,a=i*Math.PI/5-Math.PI/2;x.lineTo(p.x+r*Math.cos(a),gy(p.x)-p.h-90+r*Math.sin(a))}x.closePath();if(!(s.down>0)){x.fillStyle='#ffd21f';x.fill();x.lineWidth=2;x.stroke()}
 for(let[k,X]of GUNPOS)if(s.sh[k]>0){if(s.load[k]||s.al.some(a=>a.type=='engineer'&&!a.charge&&Math.abs(a.x-X+34)<30))loading(X,1-s.sh[k]/3,1);else{x.fillStyle='#fff';x.font='13px serif';x.fillText(L('空膛 (R)','Empty (R)'),X-40,gy(X)-84)}}
 if(s.mort>0){if(s.load.mortar||s.al.some(a=>a.type=='engineer'&&!a.charge&&Math.abs(a.x-MORT+34)<30))loading(MORT,1-s.mort/16,8);else{x.fillStyle='#fff';x.font='13px serif';x.fillText(L('空膛 (R)','Empty (R)'),MORT-40,gy(MORT)-84)}}
 for(let c of COVER)bags(c-32,3);
 for(let m of s.mines){let y=gy(m.x);oval(m.x,y-3,11,5,'#3d4630');x.fillStyle=performance.now()%900<450?'#ff3b2a':'#7a1a12';x.fillRect(m.x-2,y-10,4,4)}
 if(s.mineT>0){let mx=p.x+p.face*18,my=gy(mx);oval(mx,my-3,11,5,'#3d463088');box(mx-24,my-22,48,7,'#1c100b',2);x.fillStyle='#ff8a1f';x.fillRect(mx-22,my-20,44*(1-s.mineT/2),3)}
 for(let a of s.al)if(a.plant>0){let my=gy(a.x);box(a.x-20,my-20,40,6,'#1c100b',2);x.fillStyle='#ffd23d';x.fillRect(a.x-18,my-18,36*(a.plant/1.5),2)}
 for(let k of s.packs){box(k.x-12,gy(k.x)-16,24,16,'#5c6b36');x.fillStyle='#ffd21f';x.fillRect(k.x-7,gy(k.x)-11,14,4)}
 for(let z of s.zones){if(z.kind==='flame'){for(let i=0;i<13;i++){let xx=z.x+(i*29%220)-110,yy=gy(z.x)-8-(i*17%34);x.fillStyle=`rgba(255,${90+(i%3)*35},20,${Math.min(.72,z.t/4)})`;x.beginPath();x.ellipse(xx,yy,8+(i%4)*3,17+(i%5)*3,Math.sin(now/180+i)*.12,0,Math.PI*2);x.fill()}}else{x.fillStyle=`rgba(200,200,195,${Math.min(.55,z.t/5)})`;for(let i=0;i<14;i++){x.beginPath();x.arc(z.x+(i*37%220)-110,gy(z.x)-14-i*23%70+4*Math.sin(now/400+i),28,0,7);x.fill()}}}
 for(let f of s.shots){let a=Math.min(1,f.t/.08),mx=(f.x+f.X)*.5,my=(f.y+f.Y)*.5;x.lineWidth=f.player?2.4:1.8;x.strokeStyle=`rgba(255,225,140,${.32*a})`;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(mx,my);x.stroke();x.strokeStyle=`rgba(255,250,210,${.82*a})`;x.beginPath();x.moveTo(mx,my);x.lineTo(f.X,f.Y);x.stroke()}
 for(let f of s.fx){if(f.r>9){let n=q*3+1;for(let i=0;i<n;i++)oval(f.x+Math.cos(i*2.4)*i*9,f.y-Math.abs(Math.sin(i*2.4))*i*11,f.t*70,f.t*60,['#ffdc55','#ff8a1f','#6b4a3a'][i%3])}else oval(f.x,f.y,f.r,f.r,'#b01810')}
 for(let n of s.nades){if(n.t<0)continue;x.save();x.translate(n.x,n.y);if(n.rk){x.rotate(Math.atan2(n.vy,n.vx));box(-12,-4,22,8,'#4d5a35');box(8,-3,8,6,'#8a3a22');spark(-16,0)}else{x.rotate(n.x/14);
  if(n.kind==5){box(-9,-7,18,14,'#8f3622',3);x.fillStyle='#542216';x.fillRect(-9,-1,18,2.5);x.fillStyle=n.t%0.25<0.125?'#ff3b2a':'#ffd24c';x.fillRect(-2,-11,4,4)}else if(n.kind==3){box(-5,-5,10,15,'#9fe0c0aa',4);box(-2,-11,4,7,'#cfeee0',1);x.fillStyle='#e8862a';x.fillRect(-3,1,6,7);x.fillStyle='#ffffffaa';x.fillRect(-3,-3,2,8);for(let[r,c]of[[5,'#ff7a1a'],[2.5,'#ffe27a']]){x.fillStyle=c;x.beginPath();x.arc(Math.sin(n.t*30)*2,-14,r,0,7);x.fill()}}else if(n.kind==1){box(-4,-8,8,15,'#8b9096');x.fillStyle='#ffd21f';x.fillRect(-4,-2,8,3)}else if(n.kind==2){box(-6,-8,12,15,'#7fbf6a',3);box(-4,-11,8,3,'#ddd')}else{oval(0,0,6,7,'#3a4526');limb([[0,-7],[6,-9]],2,'#999')}}x.restore()}
 for(let b of s.bits){if(b.gib){x.save();x.translate(b.x,b.y-7);x.rotate(b.x/11);if(b.gib=='head'){oval(0,0,7,7,'#e0ac7c');oval(0,-5,9,5,b.side?'#85743a':'#2c4563')}else{limb([[-9,0],[7,2]],5,b.side?'#85743a':'#41658c');oval(10,2,3,3,'#e0ac7c')}oval(-5,3,3,2,'#8d0d08');x.restore();continue}x.fillStyle='#4a2e1e';x.fillStyle=b.c||'#4a2e1e';x.fillRect(b.x,b.y-4,b.k?6:b.c?3:5,b.c?3:5)}
 for(let m of s.smoke){x.fillStyle=`rgba(150,135,120,${Math.min(.5,m.t/6)})`;x.beginPath();x.arc(m.x,m.y,m.r,0,7);x.fill()}
 for(let{x0,y0,X,H,t}of s.flies)oval(x0+(X-x0)*t,y0+(gy(X)-y0)*t-H*t*(1-t),7,7,'#222');
 const lockTag=(fc,X,Y,prefix='')=>{
  if(isOwned(fc))return;
  const rq=reqWave(fc),pr=itemPrice(fc),ready=bestWave()>=rq,can=ready&&getCoins()>=pr;
  const txt=prefix+(ready?`🔒 🪙${fmtK(pr)}`:`🔒 W${rq} · 🪙${fmtK(pr)}`);
  const w=Math.max(76,txt.length*7.2+16);
  box(X-w/2,Y-16,w,18,can?'#3b2b12ee':'#1d1410dd',5);
  x.fillStyle=can?'#ffd25a':ready?'#e5b46c':'#b8a58a';
  x.textAlign='center';x.font='bold 10.5px serif';x.fillText(txt,X,Y-4);x.textAlign='left';
 };
 lockTag('f_mortar',MORT,gy(MORT)-66);
 lockTag('f_back_can',CAN,gy(CAN)-66);
 lockTag('f_tower_mg',TOWER,188);
 if(isOwned('f_tower_mg'))lockTag('f_tower_sn',TOWER,108,'2F ');
 for(let[n,X]of[['base',BASE],['tower',TOWER],['base',CAN],['mortar',MORT],['front',FRONT],['mg',MG]])if(!s.use&&Math.abs(p.x-X)<(X===BASE?100:45)&&!matchMedia('(pointer:coarse)').matches){
  const fc={tower:'f_tower_mg',base:X===CAN?'f_back_can':null,mortar:'f_mortar'}[n];
  if(fc&&!isOwned(fc)&&bestWave()<reqWave(fc))break;
  let txt=X===BASE?(s.shopOpen?L('按 E 关闭商店 · S 休息','E: Close Shop · S: Sleep'):L('按 E 商店 · S 休息','E: Shop · S: Sleep')):L('按 E 使用','Press E');
  if(fc&&!isOwned(fc)){const pr=fmtK(itemPrice(fc));txt=L(`按 E 购买 · 🪙${pr}`,`E: Buy · 🪙${pr}`)}
  const w=Math.max(96,txt.length*7.5+18);
  box(p.x-w/2,gy(p.x)-118,w,20,'#2a1a14ee',5);x.fillStyle=fc&&!isOwned(fc)?'#ffd27c':'#fff';x.textAlign='center';x.font='11.5px serif';x.fillText(txt,p.x,gy(p.x)-104);x.textAlign='left';break;
 }

 x.restore();
 const dk=dark(s.clock);x.fillStyle=`rgba(14,24,62,${dk*.46})`;x.fillRect(0,0,CW,450);
if(s.rain){x.strokeStyle='#bcd4ff88';x.lineWidth=1;x.beginPath();for(let i=0;i<(q?150:60);i++){let X=(i*97+now/6)%(CW+40)-20,Y=(i*53+now/1.4)%470-20;x.moveTo(X,Y);x.lineTo(X-4,Y+14)}x.stroke()}
if(s.weather=='snow'){x.fillStyle='#ffffffdd';for(let i=0;i<(q?140:50);i++){let X=(i*97+now/30+18*Math.sin(now/700+i))%(CW+20)-10,Y=(i*53+now/16)%460;x.fillRect(X,Y,2+i%2,2+i%2)}}
if(s.weather=='rain'||s.weather=='snow'){let f=x.createRadialGradient(CW/2,240,260,CW/2,240,CW*.62);f.addColorStop(0,'#0000');f.addColorStop(1,'rgba(30,38,52,.6)');x.fillStyle=f;x.fillRect(0,0,CW,450)}
if(s.weather=='hot'){x.fillStyle=`rgba(255,190,60,${.1+.03*Math.sin(now/300)})`;x.fillRect(0,0,CW,450)}
if(s.blind>0&&!(s.down>0)){x.fillStyle=`rgba(255,255,255,${Math.min(.96,s.blind)})`;x.fillRect(0,0,CW,450)}
if(s.use=='bed'){
 const totalHrs=6+s.clock/10;
 const h=Math.floor(totalHrs)%24;
 const daysPassed=Math.floor(totalHrs/24);
 const dayNum=13+daysPassed;
 const dateStr=dayNum<=31
  ?L(`1937年8月${dayNum}日 · 淞沪会战`,`August ${dayNum}, 1937 · Battle of Shanghai`)
  :L(`1937年9月${dayNum-31}日 · 淞沪会战`,`September ${dayNum-31}, 1937 · Battle of Shanghai`);
 const newsTable=[
  [13,L('战报：日军进攻八字桥与闸北，淞沪会战全面爆发。','DISPATCH: Japanese forces attack Bazi Bridge & Zhabei; Battle of Shanghai erupts.')],
  [14,L('战报：中国空军出击轰炸日军“出云号”旗舰及虹口阵地。','DISPATCH: Chinese Air Force bombs IJN flagship Izumo and Hongkou positions.')],
  [15,L('战报：日军第三舰队增援抵达，闸北与江湾展开逐屋争夺。','DISPATCH: Japanese 3rd Fleet reinforcements arrive; fierce street fighting in Zhabei.')],
  [16,L('战报：我军主力猛攻汇山码头，试图将敌军压迫至黄浦江边。','DISPATCH: Chinese troops assault Huishan Wharf to push enemy lines to the Huangpu.')],
  [17,L('战报：第八十八师与第八十七师反攻虹口，阵地炮火昼夜不停。','DISPATCH: 88th & 87th Divisions counterattack in Hongkou under relentless shelling.')],
  [18,L('战报：日机狂轰上海火车站与民居，守军在废墟中顽强阻击。','DISPATCH: Bombers strike Shanghai rail stations; defenders hold the burning ruins.')],
  [19,L('战报：第九十八师投入前线，双方在杨树浦一带展开白刃肉搏。','DISPATCH: 98th Division joins the front; brutal bayonet clashes rage in Yangshupu.')],
  [20,L('战报：黄浦江日舰重炮齐射，我军依托沙袋掩体死战不退。','DISPATCH: Warships unleash heavy naval salvos; defenders hold behind sandbags.')],
  [21,L('战报：第三十六师夜袭汇山码头，与敌军坦克展开近距离血战。','DISPATCH: 36th Division launches a night raid on Huishan Wharf against enemy armor.')],
  [22,L('战报：日军增派陆军师团赶赴吴淞口外海，大战即将进一步升级。','DISPATCH: Japanese Army divisions mass off Wusong as fighting escalates further.')],
  [23,L('战报：日军派遣军在吴淞、川沙口强行登陆，战线向北大幅延伸。','DISPATCH: Japanese Expeditionary Force lands at Wusong & Chuanshakou; front widens.')],
  [24,L('战报：我军急调援军驰援罗店与宝山，阻击登陆日军南下包抄。','DISPATCH: Reinforcements rush to Luodian & Baoshan to block the northern landings.')],
  [26,L('战报：罗店争夺战进入白热化，双方昼夜拉锯，寸土必争。','DISPATCH: Brutal seesaw combat rages around Luodian; every inch contested.')],
  [28,L('战报：前线弹药消耗剧增，后方军械所昼夜抢修并补给前线。','DISPATCH: Frontline ammo runs low; HQ armories work through the night to resupply.')],
  [30,L('战报：吴淞炮台守军在敌海空联合轰炸下孤军奋战。','DISPATCH: Wusong Fortress defenders hold out under combined air and naval bombardment.')],
  [32,L('战报：宝山县城陷入重围，守军誓与阵地共存亡。','DISPATCH: Baoshan walled town surrounded; garrison vows to fight to the last man.')],
  [35,L('战报：姚子青营在宝山殉国，全军将士悲愤誓死守卫上海门户。','DISPATCH: Major Yao Ziqing falls at Baoshan; defenders vow to hold Shanghai.')],
  [38,L('战报：我军退守蕴藻浜至大场一线，筑垒死守等待主力援军。','DISPATCH: Chinese forces fortify the Yunzaobin–Dachang line awaiting main relief.')]
 ];
 let headline=newsTable[0][1];
 for(const[d,txt]of newsTable)if(dayNum>=d)headline=txt;
 const cardW=Math.min(CW-40,620);
 x.save();
 x.fillStyle='rgba(16,11,8,.88)';x.strokeStyle='#8a6b45';x.lineWidth=1.5;
 x.beginPath();x.roundRect(CW/2-cardW/2,112,cardW,136,10);x.fill();x.stroke();
 x.fillStyle='#ffe2a0';x.textAlign='center';x.font='bold 21px serif';
 x.fillText(dateStr,CW/2,145,cardW-28);
 x.fillStyle='#e4d7c2';x.font='15px serif';
 x.fillText(L('坚守阵地 · ','Defending Shanghai · ')+String(h).padStart(2,'0')+':00 · '+(s.rain?L('下雨','Rain'):s.night?L('夜晚','Night'):L('晴朗','Clear')),CW/2,174,cardW-28);
 x.strokeStyle='#5a4633';x.beginPath();x.moveTo(CW/2-cardW/2+24,190);x.lineTo(CW/2+cardW/2-24,190);x.stroke();
 x.fillStyle='#ffd27c';x.font='bold 13.5px serif';
 x.fillText(headline,CW/2,218,cardW-32);
 x.restore();
}

if(q>1){x.fillStyle='#ffcf6a';for(let i=0;i<40;i++){let X=(i*137+now/(30+i%5*9))%CW,Y=430-(i*61+now/(18+i%7*4))%400;x.fillRect(X,Y,2,2)}
 let v=x.createRadialGradient(CW/2,220,230,CW/2,220,CW*.64);v.addColorStop(0,'#0000');v.addColorStop(1,'#1a0500aa');x.fillStyle=v;x.fillRect(0,0,CW,450)}
 if(s.cap<=20&&!s.arr){
  const p=.35+.3*Math.sin(now/160);
  x.save();
  x.strokeStyle=`rgba(255,42,32,${p+.25})`;x.lineWidth=10;x.strokeRect(5,5,CW-10,440);
  x.fillStyle=`rgba(180,18,14,${p*.35})`;x.fillRect(0,0,CW,450);
  x.fillStyle='rgba(35,6,5,.82)';x.fillRect(CW/2-210,74,420,30);
  x.strokeStyle='#ff5242';x.lineWidth=1.5;x.strokeRect(CW/2-210,74,420,30);
  x.textAlign='center';x.fillStyle='#ff8e82';x.font='bold 15px serif';
  x.fillText(L('⚠ 防线即将失守…… 死守前线！','⚠ THE LINE IS OVERRUN... HOLD THE FRONT!'),CW/2,94);
  x.restore();
 }
 if(s.arr)return caption();
 const fmt=n=>n>=1e9?(n/1e9).toFixed(1).replace(/\.0$/,'')+'b':n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'k':String(Math.floor(n));
 const hudCard=(X,Y,W,H)=>{x.save();x.fillStyle='rgba(20,14,11,.76)';x.strokeStyle='#8a6b45';x.lineWidth=1.5;x.beginPath();x.roundRect(X,Y,W,H,8);x.fill();x.stroke();x.restore()};
 // Subtle tactical aiming reticle (tightens when steady-aiming)
 if(!(s.down>0)&&s.use!='bed'&&!isC(s.use)){let r=s.aim?6:11;x.save();x.strokeStyle=s.aim?'rgba(255,210,106,.9)':'rgba(255,235,195,.75)';x.lineWidth=1.5;x.beginPath();x.arc(msx,msy,r,0,Math.PI*2);x.moveTo(msx-r-4,msy);x.lineTo(msx-r+2,msy);x.moveTo(msx+r-2,msy);x.lineTo(msx+r+4,msy);x.moveTo(msx,msy-r-4);x.lineTo(msx,msy-r+2);x.moveTo(msx,msy+r-2);x.lineTo(msx,msy+r+4);x.stroke();x.fillStyle='#ffd26a';x.fillRect(msx-1,msy-1,2,2);x.restore()}
if(s.down>0){x.fillStyle='#3a0000aa';x.fillRect(0,0,CW,450);x.fillStyle='#fff';x.textAlign='center';x.font='bold 34px serif';x.fillText(L('负伤 · ','Wounded · ')+Math.ceil(s.down)+' s',CW/2,220)}
// Compact top HUD cards (tightly sized to content, font -1px, no 222 spoiler)
if(!isMob){hudCard(10,8,134,42);x.textAlign='left';x.fillStyle='#ffd27c';x.font='bold 12px serif';x.fillText(s.name,18,25,118);x.fillStyle='#d8c7a8';x.font='10px serif';x.fillText(L('勋章 ','ACH ')+AP.got.length+'/'+ACH.length+L(' · 击杀 ',' · KILLS ')+fmt(AP.kills),18,41,118)}
hudCard(isMob?10:150,8,98,42);x.textAlign='left';x.fillStyle='#d8c7a8';x.font='bold 10px serif';x.fillText(L('军费金币','COINS'),isMob?19:159,23);x.fillStyle='#ffd25a';x.font='bold 13px serif';x.fillText('🪙 '+getCoins().toLocaleString(),isMob?19:159,40,82);
const mid=CW/2,wx=isMob?CW-145:CW-92;
hudCard(mid-110,8,220,42);x.textAlign='center';x.fillStyle='#f3eee3';x.font='bold 11px serif';x.fillText(L('阵地控制 · ','LINE CONTROL · ')+Math.ceil(s.cap)+'%',mid,22);bar(mid-98,28,196,s.cap,s.cap>75?'#f4f0e4':s.cap>50?'#ffd21f':s.cap>25?'#e0372b':'#7a0f0a','');if(s.cap<=5){x.fillStyle='#000';x.fillRect(mid-96,30,192,9)}
hudCard(wx,8,82,42);x.textAlign='right';x.fillStyle='#ffd27c';x.font='bold 14px serif';x.fillText(L('第 '+Math.min(222,s.w)+' 波','WAVE '+Math.min(222,s.w)),wx+74,25);x.fillStyle='#e4d7c2';x.font='11px serif';x.fillText(s.w===0?L('准备中 · ','PREP · ')+Math.ceil(Math.max(0,s.t))+'s':L('敌军 · ','Enemies · ')+s.en.length,wx+74,41);
if(covered(p.x)&&!s.use&&!(s.blowingHorn>0)){hudCard(wx,54,82,20);x.fillStyle='#8fd0ff';x.font='bold 10px serif';x.fillText(L('🛡 掩护中','🛡 IN COVER'),wx+74,68)}
// Center announcements & combo popups (positioned above the sleep date card)
if(s.comboT>0){s.comboT-=dtCam;x.textAlign='center';x.fillStyle='#ffd36a';x.font='bold 22px serif';x.fillText(s.comboPop||'INSTANT KILL',mid,74)}else s.combo=0;
if(s.mt>0){x.textAlign='center';x.fillStyle='#fff';x.font='bold 20px serif';x.fillText(s.msg,mid,100)}
 // Compact bottom HUD cards
 x.textAlign='left';let g=GUNS[s.gun];if(!isMob){hudCard(10,396,360,44);
 x.fillStyle='#ffe2a0';x.font='bold 11px serif';x.fillText(`${g.n} ${s.ammo[s.gun]}/${s.res[s.gun]}${s.rl?L(' · 装填',' · RELOAD'):''}`,20,413);
 x.textAlign='right';x.fillStyle='#d8c7a8';x.font='10px serif';x.fillText(`${THR[s.thr]} ×${s.tn[s.thr]}${isMob?'':' (F)'}`,360,413);
 x.textAlign='left';bar(20,420,340,p.hp/p.max*100,p.hp>80?'#d8201a':'#ff4d3d',L('生命 ','HP ')+Math.ceil(p.hp)+'/'+p.max+((s.healing-=.016)>0?L(' +治疗',' +HEAL'):''));
 }else{x.textAlign='left';bar(10,54,150,p.hp/p.max*100,p.hp>80?'#d8201a':'#ff4d3d',L('生命 ','HP ')+Math.ceil(p.hp))}
 if(s.mineT>0)bar(isMob?CW/2-100:380,isMob?88:376,200,(1-s.mineT/2)*100,'#ff6b35',L('正在埋设地雷...','Placing mine...'));
 if(typeof achToast!=='undefined'&&achToast){let a=Math.min(1,achToast.t*2,(4-achToast.t)*4+0.2);x.save();x.globalAlpha=Math.max(0,a);const ty=isMob?112:390;hudCard(CW-242,ty,232,44);x.textAlign='left';x.fillStyle='#ffd27c';x.font='bold 10px serif';x.fillText(L('🏅 解锁成就','🏅 ACHIEVEMENT UNLOCKED'),CW-232,ty+15);x.fillStyle='#fff3d1';x.font='bold 12px serif';x.fillText(achToast.title,CW-232,ty+33,212);x.restore()}
 x.textAlign='left';if(s.use=='mg'||s.use=='tower'&&p.h<150)bar(14,100,190,s.heat,s.hot?'#e0372b':'#f0a020',L('枪管热度','Heat'));if(s.use=='tower'&&p.h>150){hudCard(10,56,214,24);x.fillStyle='#ffd27c';x.font='bold 11px serif';x.fillText(L('狙击位 · 250 伤害 · 穿透','SNIPER · 250 DMG · PIERCING'),20,72)}
 if(isC(s.use)&&isMob){const left=s.use==='mortar'?s.mort:s.sh[s.use];hudCard(10,74,214,42);x.textAlign='left';x.fillStyle='#ffd27c';x.font='bold 12px serif';x.fillText(L('射程 ','RANGE ')+s.g+' / 7'+L('  ·  风速 ','  ·  WIND ')+s.wind,20,91);x.fillStyle='#d8c7a8';x.fillText(left>0?L('装填中','Reloading'):L('炮弹就绪','Ready'),20,108)}
 if(isC(s.use)&&!isMob){box(14,104,252,246,'#171d1bdd',8);box(20,110,54,230,'#30382f',6);x.fillStyle='#d9c49b';x.font='bold 12px serif';x.fillText(s.use==='mortar'?L('迫击炮瞄准镜','MORTAR SIGHT'):L('野战炮瞄准镜','FIELD GUN SIGHT'),88,126);for(let i=1;i<=7;i++){x.fillStyle=i===s.g?'#ffd27c':'#c2b69d';x.fillText(i,30,104+i*30);x.fillRect(44,99+i*30,22,2)}box(16,90+s.g*30,62,18,'#a83a30');x.fillStyle='#fff';x.fillText(L('射程 ','RANGE ')+s.g+L('  ·  风速 ','  ·  WIND ')+s.wind,88,149);bar(88,160,158,100*(1-(s.use==='mortar'?Math.max(0,s.mort)/16:s.sh[s.use]/3)),'#c84a36',(s.use==='mortar'?s.mort:s.sh[s.use])>0?(s.load[s.use]?L('装填中','RELOADING'):L('空膛 · 按 R 装填','EMPTY · PRESS R')):L('炮弹就绪','SYSTEM READY'));x.fillStyle='#d5c5a7';x.font='11px serif';x.fillText(isMob?L('左摇杆上下 调整射程','LEFT STICK UP/DOWN: RANGE'):L('W / S  调整射程','W / S  ADJUST RANGE'),88,192);x.fillText(isMob?L('右摇杆拖动 开炮','RIGHT STICK DRAG: FIRE'):L('空格键  开炮','SPACE  FIRE'),88,210);x.fillText(s.use==='mortar'?L('8发齐射','8-ROUND SALVO'):L('单发炮击','SINGLE ROUND'),88,228);
x.fillStyle='#8e9b83';x.fillText(L('野战炮兵  /  ','FIELD ARTILLERY  /  ')+(s.use==='mortar'?'M-02':'C-01'),88,330)}
 if(s.focusT>0)bar(isMob?10:14,isMob?74:356,140,s.focusT/8*100,'#ffd25a',L('🎯 集火中 ','🎯 FOCUS ')+s.focusT.toFixed(1)+'s');
 else if(s.focusCd>0&&!isMob)bar(14,356,140,(1-s.focusCd/22)*100,'#6e7a85',L('集火冷却 ','Focus CD ')+Math.ceil(s.focusCd)+'s');
 if(s.reloadAnim>0&&!isMob)bar(144,376,150,(1-s.reloadAnim/(s.gun===11?1.8:1.2))*100,'#f0bd55',L('装填中','RELOADING'));if(s.aim||s.steady<1)bar(14,isMob?122:376,120,s.steady*100,'#8fd0ff',L('稳定瞄准','Steady Aim'));
 if(s.rs>0)bar(isMob?CW/2-100:380,isMob?88:376,200,s.rs*50,'#8fd0ff',L('补给中','Restocking'));
 if(s.pow!=null)bar(isMob?CW/2-100:380,isMob?88:376,200,s.pow*100,'#f0a020',L('松开投掷','Release to throw'));
}
