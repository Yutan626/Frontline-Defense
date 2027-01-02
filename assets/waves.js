// waves.js — Enemy & allied wave spawning, reinforcement march & wave pacing
const unit=(type,X,hp)=>({type,x:X,hp,max:hp,baseMax:hp,cd:1+R(),k:rnd(),tcd:1+R()*4,left:2,stun:0,sc:.9+R()*.2,v:R()*3|0,fall:R()*3|0});
function mk(t,X){const b=t=='shield'?300:t=='rocket'?150:t=='sharpshooter'?110:100,h=Math.round(b*(1+(typeof upLv==='function'?upLv('health'):0)*.01)),u=unit(t,X,h);u.baseMax=b;return u}

function wave(){
 if(S.w>=221){S.w=222;return arrive('held')}
 S.w++;S.laid=0;
 if(typeof ST!=='undefined'&&S.w>ST.wave){ST.wave=Math.min(222,S.w);if(typeof save==='function')save('fieldStats',ST)}
 mark();
 if(S.w%5==0)for(let a of S.al)a.load=2;
 S.age=0;S.t=0;S.rest=false;S.wind=Math.round(R()*80-40);
 let w=S.w;
 const pick=(pool)=>{let sum=pool.reduce((a,b)=>a+b[1],0),v=R()*sum;for(let[t,wt]of pool)if((v-=wt)<=0)return t;return pool[0][0]};
 const enPool=[['rifle',34],['pistol',18],w>=15&&['mg',16],w>=25&&['nade',12],w>=40&&['horn',7],w>=50&&['medic',8],w>=60&&['rocket',6],w>=70&&['bomb',7],w>=80&&['shield',6]].filter(Boolean);
 const tankCount=w>=201?(5+(R()*6|0)):w===200?4:w>=190?3:w>=180?2:w>=170?1:(w>=140&&w%6===0?1:0);
 const carCount=w>=170?Math.min(5,Math.round(1+(w-170)*0.1)):(w>=90&&w%3===0?1:0);
 const mortarTrkCount=w>=220?(18+(R()*4|0)):w>=210?(7+(R()*4|0)):w>=200?(4+(R()*3|0)):w>=190?3:w>=170?2:(w>=100&&w%4===0?1:0);
 const truckCount=w>=170?Math.min(3,Math.round(1+(w-170)*0.05)):(w>=120&&w%5===0?1:0);
 const vehTotal=tankCount+carCount+mortarTrkCount+truckCount;

 // Smooth climb from 1 → 40 units across Waves 1–199, then surging up to 55+ across Waves 200–222
 const totalWant=w<=199?Math.round(1+(w-1)*(39/198)):Math.max(vehTotal+6,Math.min(60,Math.round(40+(w-200)*(18/22))));
 const infCount=Math.max(4,totalWant-vehTotal);
 for(let i=0;i<infCount;i++){
  let ut=pick(enPool),k=R(),hp=(ut=='shield'?300:Math.round(120-40*k))+(w-S.startWave)*S.hpStep;
  let u=unit(ut,END+60+i*36+R()*20,hp);
  u.spd=ut=='shield'?.72:.7+.7*k;
  if(i%3===0){u.role='flag';u.anchor=HILL+(R()-.5)*180;u.patrolDir=R()<.5?-1:1}
  S.en.push(u);
 }
 for(let i=0;i<carCount;i++){let c=unit('car',END+140+i*130,300+(w-S.startWave)*S.hpStep);c.driverHp=90;c.gunnerHp=90;c.patrolDir=-1;S.en.push(c)}
 for(let i=0;i<mortarTrkCount;i++){let ot=unit('openTruck',END+280+i*180,280+(w-S.startWave)*S.hpStep);ot.driverHp=90;ot.m1Hp=90;ot.m2Hp=90;ot.m3Hp=90;ot.m4Hp=90;ot.cd=3;ot.patrolDir=-1;S.en.push(ot)}
 for(let i=0;i<truckCount;i++){let tr=unit('truck',END+440+i*180,240+(w-S.startWave)*S.hpStep);tr.wheels=4;tr.wheelHp=45;tr.cargo=5;tr.patrolDir=-1;S.en.push(tr)}
 for(let i=0;i<tankCount;i++){let tk=unit('tank',END+620+i*190,500+(w-S.startWave)*S.hpStep);tk.gunnerHp=100;tk.mgCd=1.2;tk.aim=-.25;tk.patrolDir=-1;S.en.push(tk)}

 // Balanced allied spawn progression (ammo soldier 2x rarer at Wave 25+, sharpshooter at Wave 75+)
 const alPool=[['rifle',24],w>=10&&['medic',13],w>=20&&['mg',14],w>=25&&['ammo',2.5],w>=35&&['shield',12],w>=50&&['horn',11],w>=65&&['rocket',6],w>=75&&['sharpshooter',15]].filter(Boolean);
 if(w%5==1||!S.al.length){let k=Math.min(4,2+(w/25|0));for(let i=0;i<k&&S.al.length<20;i++)S.al.push(mk(pick(alPool),[60,170,280][i%3]+R()*40))}
 if(!S.al.some(a=>a.type=='engineer')&&S.al.length<20)S.al.push(mk('engineer',BASE+40));

 say(w==200?'Wave 200: the last stand begins':'Wave '+w);
 if(S.wlen>0)S.wlen--;else{S.weather='';if(R()<.15){S.weather=['rain','snow','hot'][R()*3|0];S.wlen=1;say({rain:L('天气变化：下雨','Weather: Rain'),snow:L('天气变化：下雪','Weather: Snow'),hot:L('天气变化：酷暑','Weather: Hot day')}[S.weather])}}S.rain=S.weather=='rain';
 for(let[k,a,b,c]of[['a',150,174,.001],['b',175,199,.002]])if(w>=a&&w<=b&&!S.roll[k]){S.roll[k]=1;if(!['extreme','demon'].includes(S.difficulty)&&R()<c)arrive('early')}
}

function arrive(how){
 let s=S;if(s.arr)return;let left=Math.max(0,Math.min(END-960,HILL-520));
 s.arr={how,t:0,left,cmd:left-60,troops:[],horn:false};
 s.shots=[];s.nades=[];s.zones=[];s.flies=[];s.pow=null;s.use=null;s.aim=false;s.blind=0;s.rest=false;s.p.h=0;mouse.d=false;keys={};
 const elite=['mg','sharpshooter','rocket','horn','mg','sharpshooter'];
 for(let col=0;col<52;col++)for(let row=0;row<6;row++){
  const ut=col===0&&row%2===0?'horn':elite[(col+row)%elite.length];
  s.arr.troops.push({type:ut,v:(col+row)%3,sc:[.75,.85,.95,1,1.08,1.16][row],row,x:left-150-col*30-(row%2)*14-R()*8,walk:true,flash:0,cd:R()*.05,hornT:ut==='horn'?10:0});
 }
 switchMusic('ending');$('arm').hidden=true}

function march(dt){
 let s=S,a=s.arr;a.t+=dt;
 if(a.t>2.5){if(!a.horn){a.horn=true;horn();playBugle(true)}a.cmd+=115*dt}
 // Once the Commander's army crosses the hill crest (~6.8s), smoothly lower the enemy flag & raise our red flag!
 if(a.t>6.8&&s.cap<100)s.cap=Math.min(100,s.cap+28*dt);
 for(let u of a.troops){u.flash-=dt;if(u.type==='horn')u.hornT=a.t>2.5?9.5:0;if(a.t<4)continue;u.walk=true;u.x+=115*dt;u.cd-=dt;
  if(u.cd<0&&u.x>a.left-40&&u.x<a.left+CW+120&&s.en.length){let e=s.en[R()*s.en.length|0];if(e.x>u.x&&e.x<a.left+CW+220){u.cd=0.05;u.flash=.04;e.hp-=isVeh(e)?650:140;e.hit=.18;if(once('army',.09))beep(130,.05)}}}
 for(let e of s.en){e.walk=false;e.flash=0;e.hit-=dt;if(e.hp<=0){if(isVeh(e)){s.fx.push({x:e.x,y:gy(e.x),t:.4,r:85});for(let i=0;i<10;i++)s.smoke.push({x:e.x+(R()-.5)*60,y:gy(e.x)-15-R()*30,t:2.5,r:14+R()*12});beep(55,.25)}else s.corpses.push({x:e.x,side:-1,t:10,v:e.v,fall:e.fall})}}
 s.en=s.en.filter(e=>e.hp>0);for(let u of s.al){u.walk=false;u.flash=0;u.stun=0}
 for(let c of s.corpses){c.t-=dt;if(c.h>0){c.vy-=900*dt;c.x+=c.vx*dt;c.h=Math.max(0,c.h+c.vy*dt)}}
 s.corpses=s.corpses.filter(c=>c.t>0).slice(-60);
 for(let f of s.fx)f.t-=dt;for(let m of s.smoke){m.t-=dt;m.y-=14*dt;m.r+=8*dt}
 s.fx=s.fx.filter(f=>f.t>0).slice(-30);s.smoke=s.smoke.filter(m=>m.t>0).slice(-60);s.shots=[];s.bits=[];
 if(a.t>=16){s.en=[];finish(a.how)}}

function army(){
 let a=S.arr,visR=a.left+CW+120;for(let u of a.troops.slice().sort((m,n)=>m.row-n.row))if(u.x>a.left-60&&u.x<visR)man(u.x,gy(u.x)+[-30,-16,0,16,36,58][u.row],u,1);
 if(a.t>2.5&&a.cmd<visR){let X=a.cmd,y=gy(X)+10;flag(X-14,y,120);x.save();x.translate(X,y);x.scale(1.4,1.4);man(0,0,{type:'pistol',v:1,walk:true},1);box(-11,-66,24,6,'#8c1d1d',3);box(-9,-62,23,3,'#e5b44d');x.restore();x.fillStyle='#ffd27c';x.font='bold 15px serif';x.textAlign='center';x.fillText(L('指挥官','Commander'),X,y-128);x.textAlign='left'}}

function caption(){
 let a=S.arr,m=a.t<2.5?(a.how=='sacrifice'?['你倒下了……','You have fallen...']:['战场忽然安静了……','The battlefield falls quiet...']):a.t<5?['指挥官到了','The commander appears']:a.t<10?['主力部队！','THE MAIN FORCE IS HERE']:['全线推进！','Advance!'];
 x.textAlign='center';x.fillStyle='#fff';x.font='bold 28px serif';x.fillText(L(m[0],m[1]),CW/2,82);x.font='12px serif';x.fillText(L('Enter 跳过','Press Enter to skip'),CW/2,438);x.textAlign='left'}
