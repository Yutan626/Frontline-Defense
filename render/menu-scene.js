// Animated main menu background
function poster(now=performance.now()){
 fitCanvas();
 const ox=CW-960,t=now/1000;
 // Rich warfront dusk sky gradient
 let g=x.createLinearGradient(0,0,0,450);
 g.addColorStop(0,'#160605');g.addColorStop(.38,'#4f160d');g.addColorStop(.72,'#b84319');g.addColorStop(1,'#210e08');
 x.fillStyle=g;x.fillRect(0,0,CW,450);

 // Pulsing horizon sun glow + atmospheric sunbeams
 const pulse=1+Math.sin(t*1.5)*.045;
 let r=x.createRadialGradient(640+ox,190,16,640+ox,190,310*pulse);
 r.addColorStop(0,'#fff0bd');r.addColorStop(.35,'#ff9d4266');r.addColorStop(.7,'#d9481422');r.addColorStop(1,'#ffb04000');
 x.fillStyle=r;x.fillRect(280+ox,0,700,450);

 // Twinkling five-point stars in the dusk sky
 for(let i=0;i<28;i++){
  const X=(i*211+70)%CW,Y=14+(i*83)%170,R=(i%6==0?5:2.6)*(.8+.25*Math.sin(t*2+i*1.7));
  x.beginPath();
  for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,q=k%2?R*.42:R;x.lineTo(X+q*Math.cos(a),Y+q*Math.sin(a))}
  x.fillStyle=`rgba(255,222,140,${(.35+.35*Math.sin(t*2.6+i)).toFixed(2)})`;x.fill();
 }

 // Sweeping anti-aircraft searchlight beams in the sky
 for(let[bx,ang0,spd,w]of[[430+ox,-.32,.45,38],[770+ox,.28,-.38,44]]){
  const ang=ang0+Math.sin(t*spd)*.24;
  x.save();x.translate(bx,310);x.rotate(ang);
  const sg=x.createLinearGradient(0,0,0,-340);
  sg.addColorStop(0,'rgba(255,226,155,.16)');sg.addColorStop(1,'rgba(255,226,155,0)');
  x.fillStyle=sg;x.beginPath();x.moveTo(-6,0);x.lineTo(-w,-340);x.lineTo(w,-340);x.lineTo(6,0);x.closePath();x.fill();
  x.restore();
 }

 // Live sky dogfights (1/2 chance target gets shot down & leaves a 10s burning crash crater)
 if(!window._posterAir)window._posterAir={nextSpawn:t+0.8,duels:[],craters:[]};
 const air=window._posterAir;
 if(t>=air.nextSpawn){
  air.nextSpawn=t+5.5+Math.random()*3.5;
  const dir=Math.random()<.5?1:-1;
  const startX=dir===1?-60:CW+60;
  const startY=58+Math.random()*65;
  const willCrash=Math.random()<.5; // 1/2 chance plane is shot down
  const hitAge=(CW*.4+60)/95+Math.random(),hitAt=t+hitAge;
  const crashX=startX+dir*(hitAge*95+130+Math.random()*120);
  const crashY=294+34*Math.sin(crashX/90)+12*Math.sin(crashX/27);
  air.duels.push({t0:t,dir,startX,startY,willCrash,hitAt,crashX,crashY,crashed:false});
 }

 // Side-view fighter plane matching your exact sketch: long nose, cockpit hump, tail fin, single lower wing
 const drawPlane=(px,py,dir,tilt,sc,onFire)=>{
  x.save();x.translate(px,py);x.scale(dir*sc,sc);x.rotate(tilt);
  x.fillStyle='#1f0c08';x.strokeStyle='#3d1911';x.lineWidth=1.1;
  x.beginPath();
  // Long pointed nose -> cockpit canopy hump -> rear fuselage -> tall tail fin -> flat belly -> single swept lower wing
  x.moveTo(36,0);
  x.lineTo(10,-2.5);
  x.lineTo(3,-8.5);
  x.lineTo(-4,-8.5);
  x.lineTo(-10,-2.5);
  x.lineTo(-27,-2.5);
  x.lineTo(-32,-13);
  x.lineTo(-36,-13);
  x.lineTo(-34,3);
  x.lineTo(-2,3);
  x.lineTo(-7,15);
  x.lineTo(-2,15);
  x.lineTo(8,3);
  x.lineTo(36,1.5);
  x.closePath();
  x.fill();x.stroke();
  // Spinning front propeller line
  x.strokeStyle='rgba(255,220,165,.45)';x.lineWidth=1.6;
  x.beginPath();x.moveTo(37,-9);x.lineTo(37,9);x.stroke();
  if(onFire){
   const fl=.75+Math.sin(t*42)*.25;
   oval(-12,0,12*fl,5.5*fl,'rgba(255,120,25,.92)');
   oval(-9,0,6.5*fl,3.2*fl,'rgba(255,235,130,.96)');
  }
  x.restore();
 };

 // Update & render active dogfights
 air.duels=air.duels.filter(d=>{
  const age=t-d.t0;
  const spd=95,tb=d.hitAt-d.t0;
  const lead=!d.willCrash&&age>tb?65*(age-tb)**2:0;
  // Attacker plane always flies across the sky chasing the target
  const ax=d.startX+d.dir*(age*spd-68);
  const ay=d.startY+Math.sin(age*2.1)*12+(d.dir===1?4:-4);
  const aAng=d.dir===1?Math.cos(age*2.1)*.12:Math.PI-Math.cos(age*2.1)*.12;
  drawPlane(ax,ay,aAng,.72,false);

  // Tracer fire from attacker toward target during engagement
  if(age>.5&&age<tb+.3&&Math.sin(t*36)>0){
   const tx1=ax+d.dir*18,ty1=ay;
   const tx2=tx1+d.dir*42,ty2=ty1+Math.sin(age*3)*5;
   x.strokeStyle='rgba(255,225,130,.85)';x.lineWidth=1.8;
   x.beginPath();x.moveTo(tx1,ty1);x.lineTo(tx2,ty2);x.stroke();
  }

  // Target plane behavior: either escapes (1/2) or gets hit & spirals down (1/2)
  if(!d.willCrash||t<d.hitAt){
   const px=d.startX+d.dir*(age*spd+lead);
   const py=d.startY+Math.sin(age*2.4+1)*14;
   const pAng=d.dir===1?Math.cos(age*2.4+1)*.14:Math.PI-Math.cos(age*2.4+1)*.14;
   drawPlane(px,py,pAng,.76,false);
  }else{
   const hitX=d.startX+d.dir*((d.hitAt-d.t0)*spd);
   const hitY=d.startY+Math.sin((d.hitAt-d.t0)*2.4+1)*14;
   const fallDur=1.65;
   const u=Math.min(1,(t-d.hitAt)/fallDur);
   const px=hitX+(d.crashX-hitX)*u+Math.sin(u*9)*10*(1-u);
   const py=hitY+(d.crashY-hitY)*(u*u);
   if(u<1){
    const diveAng=Math.atan2(d.crashY-hitY,d.crashX-hitX);
    drawPlane(px,py,diveAng,.76,true);
    // Trailing smoke & fire ribbon behind falling plane
    for(let s=1;s<=5;s++){
     const su=Math.max(0,u-s*.045);
     const sx=hitX+(d.crashX-hitX)*su+Math.sin(su*9)*10*(1-su);
     const sy=hitY+(d.crashY-hitY)*(su*su);
     x.fillStyle=`rgba(28,12,9,${(.55-s*.08).toFixed(2)})`;
     x.beginPath();x.arc(sx,sy,4+s*2.2,0,Math.PI*2);x.fill();
    }
   }else if(!d.crashed){
    d.crashed=true;
    air.craters.push({x:d.crashX,y:d.crashY,t0:t});
   }
  }
  return d.dir===1?ax<CW+70:ax>-70;
 });

 // Periodic sky flak explosions
 for(let i=0;i<2;i++){
  const cycle=(t*.6+i*.45)%1;
  if(cycle<.22){
   const fx=490+ox+i*185,fy=72+i*26,rad=(cycle/.22)*20;
   const a=(1-cycle/.22)*.5;
   x.fillStyle=`rgba(255,195,110,${a.toFixed(2)})`;
   x.beginPath();x.arc(fx,fy,rad*.45,0,Math.PI*2);x.fill();
   x.fillStyle=`rgba(35,14,10,${(a*.9).toFixed(2)})`;
   x.beginPath();x.arc(fx+4,fy-2,rad,0,Math.PI*2);x.fill();
  }
 }

 // Distant drifting smoke plumes
 for(let i=0;i<7;i++){
  const sx=390+ox+i*92+Math.sin(t*.42+i)*20;
  const sy=260-((t*18+i*36)%180);
  const alpha=Math.max(0,.26*(1-(260-sy)/180));
  x.fillStyle=`rgba(30,11,8,${alpha.toFixed(3)})`;
  x.beginPath();x.arc(sx,sy,18+(260-sy)*.14,0,Math.PI*2);x.fill();
 }

 // Far & near mountain ridges + distant bunker silhouette
 x.fillStyle='#33110b';x.beginPath();x.moveTo(0,450);
 for(let i=0;i<=CW+40;i+=40)x.lineTo(i,262+34*Math.sin(i/115+1)+12*Math.cos(i/39));
 x.lineTo(CW+40,450);x.fill();

 // Burning crash craters on the ridge (burn & fade out over 10 seconds)
 if(window._posterAir&&window._posterAir.craters.length){
  window._posterAir.craters=window._posterAir.craters.filter(c=>{
   const age=t-c.t0;
   if(age>=10)return false;
   const fade=1-age/10; // Smoothly fades from 1.0 down to 0 over 10s
   // Initial impact fireball during first 0.7s
   if(age<.7){
    const blast=1-age/.7;
    oval(c.x,c.y-6,28*blast+10,20*blast+8,`rgba(255,165,45,${(blast*.85).toFixed(2)})`);
    oval(c.x,c.y-4,16*blast+5,11*blast+4,`rgba(255,245,175,${(blast*.95).toFixed(2)})`);
   }
   // Scorched crater hole on the hill
   oval(c.x,c.y+2,20,7,`rgba(18,7,5,${(fade*.92).toFixed(2)})`);
   oval(c.x,c.y+1,13,4.5,`rgba(255,95,20,${(fade*.65).toFixed(2)})`);
   // Flickering fire tongues inside the crater
   for(let f=-1;f<=1;f++){
    const fh=(10+Math.sin(t*22+f*2)*4)*fade;
    const fw=(5.5+Math.cos(t*18+f)*1.5)*fade;
    oval(c.x+f*6,c.y-fh*.45,fw,fh,`rgba(255,110,20,${(fade*.85).toFixed(2)})`);
    oval(c.x+f*6,c.y-fh*.3,fw*.5,fh*.55,`rgba(255,230,120,${(fade*.9).toFixed(2)})`);
   }
   // Rising dark smoke column fading with the fire
   for(let s=0;s<4;s++){
    const prog=((t*.9+s*.25)%1);
    const sx=c.x+Math.sin(t*2+s)*6+prog*12;
    const sy=c.y-8-prog*58;
    const sa=fade*(1-prog)*.48;
    x.fillStyle=`rgba(26,10,8,${sa.toFixed(2)})`;
    x.beginPath();x.arc(sx,sy,5+prog*11,0,Math.PI*2);x.fill();
   }
   return true;
  });
 }

 // Wooden stakes & barbed wire along the ridge crest
 x.strokeStyle='#1f0c08';x.lineWidth=2;
 for(let i=0;i<11;i++){
  const wx=365+ox+i*54,wy=318+Math.sin(wx/90)*16;
  x.beginPath();x.moveTo(wx-6,wy+18);x.lineTo(wx+6,wy-12);x.moveTo(wx+6,wy+18);x.lineTo(wx-6,wy-12);x.stroke();
 }
 x.strokeStyle='rgba(28,12,9,.85)';x.lineWidth=1.5;
 x.beginPath();
 for(let wx=360+ox;wx<=910+ox;wx+=18){
  const wy=318+Math.sin(wx/90)*16+Math.sin(wx*.25)*3;
  wx===360+ox?x.moveTo(wx,wy):x.lineTo(wx,wy);
 }
 x.stroke();

 // Tattered, bullet-riddled crimson battle flag (battle-worn 1930s banner)
 {
  const fx=520+ox,fy=326,poleH=192,fw=118,fh=66;
  box(fx-3,fy-poleH,6,poleH+14,'#593820',2);
  oval(fx,fy-poleH-4,6,6,'#ffd866');
  const wv=i=>Math.sin(t*4.4-i*.055)*(i/fw)*12;
  x.beginPath();
  for(let i=0;i<=fw;i+=6){
   const notch=(i>88&&i<102)?5:0;
   i===0?x.moveTo(fx+3,fy-poleH+6):x.lineTo(fx+3+i,fy-poleH+6+wv(i)+notch);
  }
  const rips=[[118,6],[104,16],[121,24],[98,35],[116,45],[101,55],[114,66]];
  for(const[rx,ry]of rips)x.lineTo(fx+3+rx,fy-poleH+ry+wv(rx));
  for(let i=112;i>=0;i-=6){
   const fray=(i>66&&i<82)?-6:(i>34&&i<44)?-4:0;
   x.lineTo(fx+3+i,fy-poleH+6+fh+wv(i)+fray);
  }
  x.closePath();
  for(const[bx,by,br]of[[36,24,6],[68,40,8],[88,19,5],[52,52,4.5]]){
   const cx=fx+3+bx,cy=fy-poleH+by+wv(bx);
   x.moveTo(cx+br,cy);x.arc(cx,cy,br,0,Math.PI*2);
  }
  const fg=x.createLinearGradient(fx,fy-poleH,fx+fw,fy-poleH+fh);
  fg.addColorStop(0,'#d9261a');fg.addColorStop(.6,'#9e170e');fg.addColorStop(1,'#540c07');
  x.fillStyle=fg;x.fill('evenodd');x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke();
 }

 // Distant Horn Bugler: blows every 20s for 5s (visual only, no audio)
 {
  const bx=486+ox,hx=bx,hy=262+34*Math.sin(bx/115+1)+12*Math.cos(bx/39);
  const hornPhase=t%20,blowing=hornPhase<5;
  x.save();x.translate(hx,hy);x.scale(.62,.62);x.globalAlpha=.85;
  man(0,0,{type:'horn',hornT:blowing?(15-hornPhase):0},1);
  x.restore();
 }

 // Wooden watchtower perch on the left-center ridge with PRONE sniper (clear head & helmet!)
 {
  const tx=418+ox,ty=332;
  // Wooden support legs & crossbeams
  x.strokeStyle='#241009';x.lineWidth=4;
  x.beginPath();x.moveTo(tx-20,ty+16);x.lineTo(tx-12,ty-86);x.moveTo(tx+20,ty+16);x.lineTo(tx+12,ty-86);
  x.moveTo(tx-15,ty-24);x.lineTo(tx+13,ty-56);x.moveTo(tx+15,ty-24);x.lineTo(tx-13,ty-56);x.stroke();
  // Watchtower wooden deck
  box(tx-26,ty-92,52,7,'#3d2314',2);
  // Prone sniper body + clearly visible head & steel helmet peeking over low sandbags
  box(tx-22,ty-100,22,8,'#2c3c52',1.8);
  box(tx-25,ty-99,7,6,'#1d2633',1.5);
  // Sniper head (face) + helmet clearly above the sandbag line
  oval(tx+4,ty-104,5.5,5.5,'#e0b48a');
  x.fillStyle='#2f3b47';x.strokeStyle='#140b08';x.lineWidth=1.8;
  x.beginPath();x.arc(tx+4,ty-106,7,Math.PI,0);x.lineTo(tx+13,ty-104);x.lineTo(tx-5,ty-104);x.closePath();x.fill();x.stroke();
  // Low sandbag cover in front of chest (below head level)
  oval(tx+15,ty-95,10,5.5,'#6e5336');
  // Long scoped sniper barrel + scope glint
  box(tx+9,ty-103,38,3,'#140e0b',1);
  box(tx+15,ty-107,15,3,'#2a221d',1);
  const glint=Math.max(0,Math.sin(t*3.1));
  if(glint>.6){
   const ga=(glint-.6)*2.5;
   x.fillStyle=`rgba(255,245,190,${ga.toFixed(2)})`;
   x.beginPath();x.arc(tx+30,ty-106,4.5*ga,0,Math.PI*2);x.fill();
  }
  // Periodic sniper shot + long vapor trail
  const snipeCycle=(t+1.1)%4.6;
  if(snipeCycle<.28){
   const sa=1-snipeCycle/.28;
   oval(tx+50,ty-102,11*sa,6*sa,'#ffe98a');
   const vg=x.createLinearGradient(tx+49,ty-102,tx+340,ty-130);
   vg.addColorStop(0,`rgba(255,250,235,${(sa*.85).toFixed(2)})`);
   vg.addColorStop(1,'rgba(255,250,235,0)');
   x.strokeStyle=vg;x.lineWidth=2.5;x.beginPath();x.moveTo(tx+49,ty-102);x.lineTo(tx+340,ty-130);x.stroke();
  }
 }

 // Fallen soldier graves: dirt mounds, wooden crosses, helmet & bayonet rifle
 {
  const graves=[
   {gx:356+ox,gy:374,tilt:-.08,helmet:true,rifle:false},
   {gx:458+ox,gy:382,tilt:.06,helmet:false,rifle:true},
   {gx:588+ox,gy:388,tilt:-.05,helmet:true,rifle:false}
  ];
  for(const gr of graves){
   x.save();x.translate(gr.gx,gr.gy);
   // Dirt grave mound
   oval(0,6,22,8,'#2b110a');oval(-3,4,15,5,'#3b180e');
   // Weathered wooden cross
   x.save();x.rotate(gr.tilt);
   box(-2.5,-28,5,32,'#4a2c18',1.5);
   box(-11,-20,22,4.5,'#59361f',1.5);
   // Steel helmet resting on top of the cross
   if(gr.helmet){
    x.fillStyle='#2f3b47';x.strokeStyle='#140b08';x.lineWidth=1.6;
    x.beginPath();x.arc(0,-28,8,Math.PI,0);x.lineTo(10,-26);x.lineTo(-10,-26);x.closePath();x.fill();x.stroke();
   }
   x.restore();
   // Rifle stuck bayonet-first into the ground beside the grave
   if(gr.rifle){
    x.save();x.translate(14,2);x.rotate(.18);
    box(-1.5,-26,3,26,'#3d2414',1);
    box(-1,-32,2,8,'#8a949e',1);
    x.restore();
   }
   x.restore();
  }
 }

 // Defenders with subtle breathing & glowing tracer rounds firing right
 const mgBurst=(t%2.2)<.42&&Math.sin(t*58)>0?1:0;
 for(let[X,Y,k,tp,fl,phase]of[[840,400,3.6,'rifle',0,0],[500,450,3,'launcher',0,1.7],[650,475,5,'mg',mgBurst,0.8]]){
  const bob=Math.sin(t*2.1+phase)*1.6;
  x.save();x.translate(X+ox,Y+bob);x.scale(k,k);
  man(0,0,{type:tp,flash:fl},1);
  x.restore();
 }

 // Glowing MG tracer bullets streaking straight out of the MG barrel tip (830+ox, 300)
 if((t%2.2)<.55){
  for(let i=0;i<3;i++){
   const prog=((t%2.2)*3.2+i*.28)%1;
   const tx=830+ox+prog*220,ty=300+(i-1)*2;
   const tg=x.createLinearGradient(tx-36,ty,tx,ty);
   tg.addColorStop(0,'rgba(255,190,70,0)');tg.addColorStop(1,'rgba(255,235,150,.95)');
   x.strokeStyle=tg;x.lineWidth=3;x.beginPath();x.moveTo(tx-36,ty);x.lineTo(tx,ty);x.stroke();
  }
 }

 // Floating golden embers & sparks across the whole screen
 for(let i=0;i<34;i++){
  const ex=((i*173+t*(24+(i%5)*8))%(CW+40))-20;
  const ey=450-((i*89+t*(30+(i%4)*10))%460);
  const a=.4+.4*Math.sin(t*3.2+i);
  x.fillStyle=i%4===0?`rgba(255,140,60,${a.toFixed(2)})`:`rgba(255,215,120,${a.toFixed(2)})`;
  x.fillRect(ex,ey,i%3===0?3.5:2,i%3===0?3.5:2);
 }
 $('m').style.backgroundImage='none';
}
