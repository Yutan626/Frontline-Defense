// Distant battlefield: scenery, marching troops, planes and craters
function scenery(s,q,now){
 // 1936-era low bombed brick buildings grounded firmly behind the ridge
 for(let i=0;i<11;i++){
  let X=((i*195-s.cam*.16)%2145+2145)%2145-160,Y=342,h=22+(i*17)%22,w=62+(i*23)%34;
  x.fillStyle=i%2?'#3b1812':'#2e130e';
  x.beginPath();x.moveTo(X,460);x.lineTo(X,Y-h);
  x.lineTo(X+w*.25,Y-h*.72);x.lineTo(X+w*.48,Y-h*.95);x.lineTo(X+w*.72,Y-h*.55);x.lineTo(X+w,Y-h*.82);
  x.lineTo(X+w,460);x.closePath();x.fill();
  x.fillStyle='#ff9a3c38';
  for(let wy=Y-h*.65;wy<Y-4;wy+=12)for(let wx=X+10;wx<X+w-12;wx+=15){
   if((i+Math.floor(wx)+Math.floor(wy))%4===0)x.fillRect(wx,wy,5,6);
  }
 }


 // Foreground ruined walls, charred trees & rising smoke plumes
 for(let i=0;i<6;i++){let X=((i*310-s.cam*.24)%1900+1900)%1900-200,Y=352+i%3*6;x.fillStyle='#4a1f16';
  if(i%3==0){x.beginPath();for(let[a,b]of[[0,0],[0,-74],[14,-60],[22,-94],[34,-54],[48,-68],[48,-32],[74,-42],[74,0]])x.lineTo(X+a,Y+b);x.fill();x.fillStyle='#f08a3c';x.fillRect(X+12,Y-44,9,13);x.fillRect(X+52,Y-26,8,11)}
  else{limb([[X,Y],[X+4,Y-48],[X-12,Y-70]],6,'#3f1a12');limb([[X+4,Y-40],[X+22,Y-62],[X+20,Y-76]],3,'#3f1a12')}
  if(q>1&&i%2==0)for(let k=0;k<9;k++){let t=(now/2600+k/9+i*.3)%1;x.fillStyle=`rgba(55,28,24,${.34*(1-t)})`;x.beginPath();x.arc(X+40+t*60+8*Math.sin(t*9),Y-50-t*190,7+t*26,0,7);x.fill()}}
 x.strokeStyle='#3a150e';x.lineWidth=2;for(let i=0;i<5;i++){let X=(now/40+i*47)%1100-60,Y=80+i%3*14,w=4*Math.sin(now/160+i);x.beginPath();x.moveTo(X-8,Y-w);x.lineTo(X,Y);x.lineTo(X+8,Y-w);x.stroke()}}
function war(s,q,now){
 for(let i=0;i<9;i++){let X=((i*230+60-s.cam*.14)%2000+2000)%2000-150,Y=296+i%3*10,j=i%2;x.fillStyle='#3d160f';
  for(let k=0;k<3;k++){let u=X+k*13+4*Math.sin(now/700+i+k);x.fillRect(u,Y-13,5,13);x.beginPath();x.arc(u+2.5,Y-16,3.5,0,7);x.fill();x.fillRect(u+(j?-7:5),Y-11,8,2)}
  if((now/600+i*.7)%1<.12){x.fillStyle='#ffe27a';x.fillRect(X+(j?-12:42),Y-12,5,3)}
  x.fillStyle='#2a100a';x.fillRect(X+52,Y-44,2,44);x.fillStyle=j?'#e8e0cc':'#9c2418';x.fillRect(X+54,Y-44+2*Math.sin(now/250+i),24,15);if(j){x.fillStyle='#b3261e';x.beginPath();x.arc(X+66,Y-36+2*Math.sin(now/250+i),4.5,0,7);x.fill()}}
 const at=(X,f,w)=>((X-s.cam*f)%w+w)%w-150;
 for(let i=0;i<4;i++){let X=at(i*420+90,.12,1700),Y=266+i%2*18,t=(now/900+i*.37)%1;if(t<.25){x.fillStyle=`rgba(255,220,110,${1-t*4})`;x.beginPath();x.arc(X,Y,6+t*90,0,7);x.fill()}
  for(let k=0;k<5;k++){let a=(t+k/5)%1;x.fillStyle=`rgba(80,40,35,${.35*(1-a)})`;x.beginPath();x.arc(X+a*30,Y-a*90,5+a*18,0,7);x.fill()}}
 for(let i=0;i<5;i++){let X=at(i*370+200,.18,1850),Y=304+i%3*8;x.fillStyle='#5a2418';
  if(i%2){x.beginPath();x.ellipse(X,Y,46,26,0,Math.PI,0);x.fill();x.fillRect(X-52,Y,104,18);x.fillStyle='#1c0b07';x.fillRect(X-20,Y-10,40,6)}
  else{x.fillRect(X,Y-62,3,62);x.fillStyle=i%4?'#8e2016':'#6d5a48';x.beginPath();x.moveTo(X+3,Y-62);x.lineTo(X+30,Y-56+3*Math.sin(now/200+i));x.lineTo(X+3,Y-44);x.fill()}}
 const drawPlane=(px,py,k,ang,col,onFire)=>{
  x.save();x.translate(px,py);
  const dir=Math.abs(ang)>Math.PI/2?-1:1;
  const tilt=dir===-1?(ang>0?Math.PI-ang:-Math.PI-ang):ang;
  x.scale(dir*k,k);x.rotate(tilt);x.fillStyle=col;
  // Side-view fighter silhouette: long nose, cockpit hump, tail fin, single lower wing
  x.beginPath();
  x.moveTo(34,0);x.lineTo(9,-2.5);x.lineTo(3,-8);x.lineTo(-4,-8);x.lineTo(-10,-2.5);
  x.lineTo(-26,-2.5);x.lineTo(-31,-12);x.lineTo(-35,-12);x.lineTo(-33,3);
  x.lineTo(-2,3);x.lineTo(-7,14);x.lineTo(-2,14);x.lineTo(7,3);x.lineTo(34,1.5);
  x.closePath();x.fill();
  x.strokeStyle='rgba(255,225,170,.32)';x.lineWidth=1.4;
  x.beginPath();x.moveTo(35,-8);x.lineTo(35,8);x.stroke();
  if(onFire){
   const fl=.75+Math.sin(now/24)*.25;
   oval(-11,0,10*fl,4.5*fl,'rgba(255,120,25,.9)');
   oval(-8,0,5.5*fl,2.8*fl,'rgba(255,235,130,.95)');
  }
  x.restore();
 };
 // 1. Slow high-altitude patrol plane
 let sx=(now/42)%3400-300;
 if(sx<CW+200)drawPlane(sx,54+Math.sin(now/1400)*5,.52,0,'#5c1d12',false);
 // 2. Fast recon fighter streaking across periodically
 let fx=(now/8.5+900)%4200-350;
 if(fx<CW+250)drawPlane(fx,88+Math.sin(now/500)*4,.68,-.03,'#48150c',false);

 // 3. Live dogfights in the real game background (1/2 chance target crashes & burns for 10s)
 const gt=now/1000;
 if(!window._gameAir)window._gameAir={nextSpawn:gt+3.5,duels:[],craters:[]};
 const air=window._gameAir;
 if(gt>=air.nextSpawn){
  air.nextSpawn=gt+9+Math.random()*6;
  const dir=Math.random()<.5?1:-1;
  const startX=dir===1?-60:CW+60;
  const startY=50+Math.random()*54;
  const willCrash=Math.random()<.5; // 1/2 chance plane is shot down
  const hitAge=(CW*.35+60)/105+Math.random()*1.4,hitAt=gt+hitAge;
  const crashX=startX+dir*(hitAge*105+150+Math.random()*150);
  const crashY=252+38*Math.sin(crashX/97+2)+14*Math.sin(crashX/31);
  air.duels.push({t0:gt,dir,startX,startY,cam0:s.cam,willCrash,hitAt,crashX,crashY,crashed:false});
 }
 air.duels=air.duels.filter(d=>{
  const age=gt-d.t0;
  const spd=105,par=(s.cam-d.cam0)*.2,tb=d.hitAt-d.t0;
  // Escaping plane hits the throttle and pulls away from the attacker
  const lead=!d.willCrash&&age>tb?70*(age-tb)**2:0;
  const asx=d.startX+d.dir*(age*spd-64)-par;
  const ay=d.startY+Math.sin(age*2.1)*10;
  const aAng=d.dir===1?Math.cos(age*2.1)*.12:Math.PI-Math.cos(age*2.1)*.12;
  drawPlane(asx,ay,.62,aAng,'#42130b',false);
  if(age>.5&&age<tb+.3&&Math.sin(gt*36)>0){
   x.strokeStyle='rgba(255,225,130,.8)';x.lineWidth=1.6;
   x.beginPath();x.moveTo(asx+d.dir*16,ay);x.lineTo(asx+d.dir*54,ay+Math.sin(age*3)*4);x.stroke();
  }
  if(!d.willCrash||gt<d.hitAt){
   const psx=d.startX+d.dir*(age*spd+lead)-par;
   const py=d.startY+Math.sin(age*2.4+1)*12;
   const pAng=d.dir===1?Math.cos(age*2.4+1)*.14:Math.PI-Math.cos(age*2.4+1)*.14;
   drawPlane(psx,py,.65,pAng,'#6b2214',false);
  }else{
   const hitX=d.startX+d.dir*(tb*spd);
   const hitY=d.startY+Math.sin(tb*2.4+1)*12;
   const u=Math.min(1,(gt-d.hitAt)/1.65);
   const pwx=hitX+(d.crashX-hitX)*u+Math.sin(u*9)*10*(1-u);
   const py=hitY+(d.crashY-hitY)*(u*u);
   const psx=pwx-par;
   if(u<1){
    const diveAng=Math.atan2(d.crashY-hitY,d.crashX-hitX);
    drawPlane(psx,py,.65,diveAng,'#6b2214',true);
    for(let k=1;k<=4;k++){
     const su=Math.max(0,u-k*.05);
     const sx2=hitX+(d.crashX-hitX)*su-par;
     const sy2=hitY+(d.crashY-hitY)*(su*su);
     x.fillStyle=`rgba(30,14,10,${(.45-k*.08).toFixed(2)})`;
     x.beginPath();x.arc(sx2,sy2,3.5+k*2,0,7);x.fill();
    }
   }else if(!d.crashed){
    d.crashed=true;
    air.craters.push({wx:d.crashX,cam0:d.cam0,y:d.crashY,t0:gt});
   }
  }
  // Keep the pair until the attacker has fully left the screen (the fleeing plane is ahead of it)
  return d.dir===1?asx<CW+70:asx>-70;
 });
 // 10-second burning crash craters on the distant background ridge
 air.craters=air.craters.filter(c=>{
  const age=gt-c.t0;
  if(age>=10)return false;
  const fade=1-age/10,sx2=c.wx-(s.cam-c.cam0)*.2;
  if(age<.7){
   const blast=1-age/.7;
   oval(sx2,c.y-5,24*blast+8,17*blast+6,`rgba(255,165,45,${(blast*.85).toFixed(2)})`);
   oval(sx2,c.y-3,13*blast+4,9*blast+3,`rgba(255,245,175,${(blast*.95).toFixed(2)})`);
  }
  oval(sx2,c.y+2,17,6,`rgba(20,9,6,${(fade*.9).toFixed(2)})`);
  for(let f=-1;f<=1;f++){
   const fh=(9+Math.sin(gt*22+f*2)*3.5)*fade;
   const fw=(4.5+Math.cos(gt*18+f)*1.3)*fade;
   oval(sx2+f*5,c.y-fh*.45,fw,fh,`rgba(255,110,20,${(fade*.85).toFixed(2)})`);
   oval(sx2+f*5,c.y-fh*.3,fw*.5,fh*.55,`rgba(255,230,120,${(fade*.9).toFixed(2)})`);
  }
  for(let k=0;k<3;k++){
   const prog=((gt*.9+k*.33)%1);
   const smx=sx2+Math.sin(gt*2+k)*5+prog*10;
   const smy=c.y-7-prog*50;
   x.fillStyle=`rgba(28,12,9,${(fade*(1-prog)*.45).toFixed(2)})`;
   x.beginPath();x.arc(smx,smy,4.5+prog*9,0,7);x.fill();
  }
  return true;
 });
}
