function box(X,Y,w,h,c,r=2){x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=c;x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke()}
function oval(X,Y,a,b,c){x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fillStyle=c;x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke()}
function limb(pts,w,c){for(let[W,C]of[[w+3,'#1c100b'],[w,c]]){x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.lineWidth=W;x.strokeStyle=C;x.lineCap=x.lineJoin='round';x.stroke()}}
function spark(X,Y){for(let[r,col]of[[11,'#ffb020'],[6,'#fff27a']]){x.beginPath();for(let i=0;i<12;i++){let a=i*Math.PI/6,d=i%2?r*.4:r*(i%6==0?1.6:1);x.lineTo(X+d*Math.cos(a),Y+d*Math.sin(a))}x.fillStyle=col;x.fill()}}
function head(X,Y){oval(X,Y,6,7,'#e0ac7c');x.beginPath();x.arc(X-1,Y-3,9,Math.PI,0);x.fillStyle='#2c4563';x.fill();x.stroke();box(X-11,Y-4,23,3,'#2c4563');x.fillStyle='#1c100b';x.fillRect(X+3,Y,2,2)}
function posed(u){if(u.pose=='sit'){limb([[-6,-6],[8,-14],[16,-1]],7,'#2c4563');limb([[-4,-4],[13,-9],[24,-1]],7,'#41658c');limb([[22,-1],[28,-1]],5,'#241a12');
  limb([[-6,-8],[-3,-29]],14,'#41658c');box(-18,-30,8,17,'#6d5a30',3);limb([[-2,-26],[8,-20],[18,-25]],5,'#41658c');oval(19,-25,3,3,'#e0ac7c');head(1,-39);}
 else{limb([[-12,-6],[-30,-4],[-42,-3]],7,'#2c4563');limb([[-10,-3],[-28,-1],[-38,0]],7,'#41658c');limb([[-42,-3],[-46,-8]],5,'#241a12');
  limb([[-12,-8],[10,-12]],13,'#41658c');box(-10,-23,16,8,'#6d5a30',3);
  if(!u.towerSniper){x.save();x.translate(14,-14);x.rotate(u.sway||0);limb([[-6,1],[10,0]],5,'#6e4423');limb([[10,0],[38,-1]],2,'#222');box(0,-9,18,5,'#222');limb([[28,0],[32,11]],2,'#222');if(u.flash>0)spark(42,-1);x.restore();}
  limb([[6,-12],[12,-4],[24,-12]],5,'#41658c');oval(25,-13,3,3,'#e0ac7c');head(14,-22)}}
function loading(X,k,n){let y=gy(X),c=(k*n)%1,sx=X-52,shell=(a,b)=>{box(a-4,b-12,8,15,'#c9973a',3);box(a-3,b-17,6,6,'#8a3a22',3)};
 box(sx-20,y-18,30,18,'#6e4a2a');for(let i=0;i<3;i++)shell(sx-14+i*10,y-18);
 let e=Math.min(1,c/.7);shell(X-30+e*30,y-24-Math.sin(e*Math.PI)*14-(c>.7?(c-.7)*20:0));
 x.fillStyle='#fff';x.font='13px serif';x.fillText(L('装填 ','Loading ')+(n>1?Math.min(n,(k*n|0)+1)+'/'+n:Math.round(k*100)+'%'),X-40,y-84)}
function holdFlag(X,Y,k){box(X,Y-100,5,100,'#4a3020');const cloth=(top,col,disc)=>{let n=performance.now()/180;x.beginPath();for(let i=0;i<=40;i+=8)x.lineTo(X+5+i,top+3*Math.sin(n+i/9));for(let i=40;i>=0;i-=8)x.lineTo(X+5+i,top+24+3*Math.sin(n+i/9));x.closePath();x.fillStyle=col;x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke();if(disc){x.fillStyle='#b3261e';x.beginPath();x.arc(X+25,top+12+3*Math.sin(n+2),7,0,7);x.fill()}};
 cloth(Y-100+k*74,'#d32215');if(k>.5)cloth(Y-26-(k-.5)*148,'#ece5d3',1)}
function car(e){let X=e.x,y=gy(X),f=e.face||-1;x.save();x.translate(X,y);x.scale(f,1);
 if((e.gunnerHp??1)>0)man(-12,-12,{side:-1,type:'rocket'},1);
 if((e.driverHp??1)>0)man(14,-6,{side:-1,type:'x'},1);
 box(-38,-30,70,18,'#7a6a32',4);box(20,-40,4,12,'#333');box(30,-26,12,14,'#c43a1e');for(let i of[-24,24]){oval(i,-9,10,10,'#222');oval(i,-9,3,3,'#888')}x.restore();
 x.fillStyle='#e0372b';x.fillRect(X-22,y-84,44*Math.max(0,e.hp/e.max),4)}
const brake=(v,want,decel,dt)=>v==null||v<want?want:Math.max(want,v-decel*dt);
function openTruck(e){let X=e.x,y=gy(X),f=e.face||-1;x.save();x.translate(X,y);x.scale(f,1);
 if((e.m1Hp??1)>0)man(-44,-20,{side:-1,type:'rifle'},1);
 if((e.m2Hp??1)>0)man(-24,-20,{side:-1,type:'rifle'},1);
 if((e.m3Hp??1)>0)man(-4,-20,{side:-1,type:'rifle'},1);
 if((e.m4Hp??1)>0)man(16,-20,{side:-1,type:'rifle'},1);
 if((e.driverHp??1)>0)man(42,-18,{side:-1,type:'x'},1);
 box(-76,-36,146,22,'#5a6136',4);box(-74,-46,104,12,'#4b522c',2);
 box(32,-54,36,20,'#4d5430',4);box(50,-50,14,12,'#8fa8b8',2);
 for(const mx of[-44,-26,-8,10]){
  x.save();x.translate(mx,-36);x.rotate(.48);
  box(-4.5,-32,9,32,'#3a423c',2);box(-6.5,-35,13,5,'#1c211e',2);
  if(e.flash>0)spark(0,-40);
  x.restore();
  limb([[mx+5,-36],[mx+13,-54]],2.5,'#2d332f');
 }
 for(let i of[-54,-12,48]){oval(i,-11,11,11,'#222');oval(i,-11,4,4,'#888')}
 x.restore();
 x.fillStyle='#1c100b';x.fillRect(X-40,y-102,80,5);x.fillStyle='#e0372b';x.fillRect(X-39,y-101,78*Math.max(0,e.hp/e.max),3)}
function truck(e){let X=e.x,y=gy(X),f=e.face||-1,w=e.wheels??4;x.save();x.translate(X,y);x.scale(f,1);
 // Heavy armored troop transport truck
 box(-76,-42,98,28,'#5e6338',4);box(-72,-72,90,32,'#6e7348',6);for(let rx=-60;rx<=4;rx+=16)limb([[rx,-72],[rx,-42]],2.5,'#464a2a');
 box(22,-62,44,48,'#4d5430',5);box(45,-56,16,18,'#8fa8b8',2);box(64,-40,9,26,'#2f332c',2);
 // 4 large wheels (broken wheels show flattened hubs)
 const wx=[-56,-28,28,52];wx.forEach((px,idx)=>{if(idx<w){oval(px,-11,11,11,'#222');oval(px,-11,4,4,'#888')}else{oval(px,-6,8,3.5,'#444')}});
 x.restore();
 x.fillStyle='#1c100b';x.fillRect(X-44,y-92,88,6);x.fillStyle='#e0372b';x.fillRect(X-43,y-91,86*Math.max(0,e.hp/e.max),4);
 for(let i=0;i<4;i++){x.fillStyle=i<w?'#ffd23d':'#444';x.fillRect(X-22+i*12,y-99,9,3.5)}}
function tank(e){let X=e.x,y=gy(X),f=e.face||-1;x.save();x.translate(X,y);x.scale(f,1);
 box(-68,-26,136,24,'#252826',11);box(-62,-22,124,16,'#3c403c',7);
 for(let i=-50;i<=50;i+=25){oval(i,-14,9,9,'#585c54');oval(i,-14,3,3,'#1a1c1a')}
 box(-64,-50,128,26,'#5e6338',5);box(-54,-56,104,8,'#727846',3);
 if(e.gunnerHp>0)man(-8,-46,{side:-1,type:'mg',flash:e.mgFlash},1);
 box(-32,-74,64,20,'#4e532e',5);box(-20,-78,30,5,'#20241a',2);box(-32,-92,7,18,'#5e6338',2);
 x.save();x.translate(26,-64);x.rotate(e.aim||-.2);
 box(0,-5,54,10,'#3b4024',3);box(48,-6,10,12,'#262918',2);
 if(e.flash>0)spark(64,0);
 x.restore();
 x.restore();
 x.fillStyle='#1c100b';x.fillRect(X-40,y-108,80,6);
 x.fillStyle='#e0372b';x.fillRect(X-39,y-107,78*Math.max(0,e.hp/e.max),4);
 if(e.gunnerHp>0){x.fillStyle='#ffd23d';x.fillRect(X-20,y-124,40*Math.max(0,e.gunnerHp/100),3)}}
function kneel(u){let jp=u.side<0,c=jp?'#9a8542':'#41658c',dk=jp?'#6f602f':'#2c4563',t=u.type,mz=36;
 limb([[-3,-14],[-14,-3],[-25,-3]],7,dk);limb([[-1,-15],[12,-18],[13,-3]],7,c);limb([[13,-2],[19,-2]],5,'#241a12');
 limb([[-3,-15],[3,-33]],14,c);box(-15,-35,8,16,'#6d5a30',3);oval(8,-42,6,7,'#e0ac7c');x.beginPath();x.arc(7,-45,9,Math.PI,0);x.fillStyle=dk;x.fill();x.stroke();box(-4,-46,23,3,dk);x.fillStyle='#1c100b';x.fillRect(11,-42,2,2);
 if(t=='rifle'){limb([[-1,-30],[17,-31]],4.5,'#6e4423');limb([[16,-32],[36,-32]],2.2,'#25272a');box(13,-35,5,3,'#8c9298');limb([[31,-33],[37,-33]],1.5,'#cfd4da');mz=38}
 else if(t=='mg'){limb([[-1,-30],[17,-31]],4.5,'#6e4423');limb([[16,-32],[40,-32]],3.5,'#25272a');box(17,-35,15,4,'#4f555c');box(13,-41,5,8,'#2a2d30');box(12,-42,7,2,'#b8923a');limb([[30,-31],[34,-21]],2,'#222');mz=42}
 else if(t=='launcher'){limb([[-2,-31],[13,-30]],4,'#6e4423');box(10,-38,26,11,'#4d5a35',3);box(15,-36,14,3,'#6f804d');box(34,-40,5,14,'#222');oval(17,-24,6,6,'#2b2f33');oval(17,-24,2,2,'#888');mz=42}
 else if(t=='p50'){limb([[-2,-30],[11,-32]],5,'#6b4222');box(7,-36,25,7,'#2c3034',2);box(17,-37,14,3,'#586068');oval(18,-26,6,6,'#232629');oval(18,-26,2.5,2.5,'#6a7078');limb([[32,-33],[38,-33]],3,'#1a1d20');mz=40}
 else if(t=='sniper'||t=='sharpshooter'){box(-14,-44,9,24,'#2f422b',4);limb([[-2,-30],[18,-31]],5,'#5e381c');limb([[16,-32],[52,-33]],2.5,'#222');box(48,-35,5,4,'#1a1d20');box(16,-41,24,5,'#1d2226',2);box(14,-42,4,7,'#3b4248');box(37,-42,5,7,'#3b4248');x.fillStyle='#6fd4ff';x.fillRect(40,-40,2,3);mz=54}
 else if(t=='horn'){limb([[10,-32],[34,-32]],3.5,'#d4a038');oval(36,-32,4,5.5,'#f6cf65');mz=0}
 else if(t=='pistol'||t=='medic'||t=='ammo'){box(13,-35,13,4.5,'#2a2e33',1);box(15,-34,8,1.5,'#6f7780');limb([[14,-31],[13,-27]],3,'#5c381c');if(t=='pistol'&&S&&!jp&&S.gun==11){box(25,-34,6,2.5,'#1c1e21');box(16,-31,4,5,'#222');mz=33}else mz=28}
 else if(t!='shield'){limb([[0,-28],[14,-31]],3,'#6e4423');limb([[12,-32],[34,-33]],2.5,'#222');mz=36}
 limb([[1,-31],[6,-23],[15,-30]],5,c);oval(16,-31,3,3,'#e0ac7c');gear(u);if(u.flash>0&&mz>0)spark(mz,-32)}
function gear(u){if(u.type=='shield'){let X=(u.block>0?20:17)+(u.stab>0?14:0);box(X,-52,9,50,'#5d6a72',4);box(X+2,-42,5,6,'#1c2226');if(u.block>0)spark(X+10,-30)}
 if(u.type=='ammo'){box(-24,-44,13,22,'#7a5a2a',3);box(-22,-36,9,4,'#e5b44d')}
 if(u.type=='rocket'){x.save();x.translate(0,-46);x.rotate(u.aimA||0);box(-18,-4,48,9,'#4d5a35',3);box(28,-6,7,13,'#8a3a22');x.restore()}}
function blade(){limb([[-2,-34],[30,-33]],4,'#6e4423');x.beginPath();x.moveTo(29,-36);x.lineTo(50,-33);x.lineTo(29,-31);x.closePath();x.fillStyle='#eef2f5';x.fill();x.lineWidth=1.5;x.strokeStyle='#1c100b';x.stroke();x.strokeStyle='#fff9';x.lineWidth=3;x.beginPath();x.arc(30,-33,24,-1,.7);x.stroke()}
function face(jp,c){x.fillStyle='#1c100b';x.fillRect(3,-57,5,1.5);x.fillRect(5,-51,3,1);limb([[-3,-44],[2,-41],[6,-45]],1.5,jp?'#d8c58a':'#9fc0e0');x.fillStyle='#e5c268';for(let i=0;i<3;i++)x.fillRect(5,-39+i*4,2,2);
 x.strokeStyle='#ffffff55';x.lineWidth=2;x.beginPath();x.arc(1,-57,7,3.6,5);x.stroke();x.beginPath();x.moveTo(-8,-42);x.lineTo(-8,-25);x.stroke();limb([[-9,-13],[-7,-13]],2,c);limb([[8,-13],[10,-13]],2,c);x.fillStyle='#8a6a35';x.fillRect(-6,-27,5,4)}
function react(u){if(u.stun>0){limb([[0,-42],[11,-47],[5,-55]],5,'#c99064');x.fillStyle='#fff';x.fillRect(8,-60,3,3);x.fillRect(12,-52,2,2)}
 else if(u.choke){limb([[0,-40],[9,-41],[7,-49]],5,'#c99064');let k=performance.now()/300%1;x.fillStyle=`rgba(225,225,215,${1-k})`;x.beginPath();x.arc(10+k*16,-50-k*5,2+k*5,0,7);x.fill()}}
function man(X,Y,u,f){if(!u.pose&&!u.walk&&u.cover){x.save();x.translate(X,Y);x.scale(f,1);kneel(u);x.restore();if(u.max){x.fillStyle='#1c100b';x.fillRect(X-15,Y-62,30,5);x.fillStyle=u.side<0?'#e0372b':'#57c84d';x.fillRect(X-14,Y-61,28*Math.max(0,u.hp/u.max),3)}return}if(u.pose){x.save();x.translate(X,Y);x.scale(f,1);posed(u);x.restore();if(u.max){x.fillStyle='#57c84d';x.fillRect(X-14,Y-58,28*Math.max(0,u.hp/u.max),3)}return}let jp=u.side<0,c=(jp?['#9a8542','#85743a','#ab9754']:['#41658c','#365577','#50769c'])[u.v||0],dk=jp?'#6f602f':'#2c4563',t=u.type,k=u.walk?Math.sin(performance.now()/110+X/20):0;x.save();x.translate(X+(u.stab>0?f*9:0),Y);x.scale(f*(u.sc||1),u.sc||1);if(u.hit>0)x.rotate(-u.hit*1.6);else if(u.choke)x.rotate(.2+.05*Math.sin(performance.now()/90));
 for(let[o,col]of[[-1,dk],[1,c]]){let q=k*o*8,kx=o*4+q*.6,fx=o*5+q;limb([[o*2,-24],[kx,-13],[fx,-4]],6,col);limb([[kx+(fx-kx)*.4,-9],[fx,-5]],5,'#a8976c');limb([[fx,-2],[fx+5,-2]],5,'#241a12')}
 const belly=u.wx||1,bodyW=10*belly;
 box(-15,-43,7,18,'#6d5a30',3);
 x.beginPath();x.moveTo(-bodyW*.9,-45);x.quadraticCurveTo(-bodyW*1.18,-43,-bodyW*1.08,-32);x.quadraticCurveTo(-bodyW*1.02,-20,0,-21);x.quadraticCurveTo(bodyW*1.02,-20,bodyW*1.08,-32);x.quadraticCurveTo(bodyW*1.18,-43,bodyW*.9,-45);x.closePath();
 let G=x.createLinearGradient(-bodyW,0,bodyW,0);G.addColorStop(0,dk);G.addColorStop(.48,c);G.addColorStop(1,dk);x.fillStyle=G;x.fill();x.lineWidth=2;x.stroke();
 // Rounded field jacket belly and belt; head remains the same size.
 oval(0,-31,bodyW*.82,8,jp?'#a08a4a':'#476d8e');box(-bodyW*.92,-27,bodyW*1.84,4,'#4b2f18');box(bodyW*.32,-28,5,6,'#8a6a35');limb([[-6,-45],[7,-27]],2,'#4b2f18');if(jp)box(-5,-45,9,4,'#b3261e');
 if(u.lost=='head')oval(0,-47,5,4,'#8d0d08');else{box(-2,-49,6,6,'#c99064');oval(2,-53,6,7,'#e0ac7c');x.fillStyle='#1c100b';x.fillRect(5,-55,2,2);x.fillRect(4,-50,4,1);
 if(jp){box(-9,-57,6,11,'#b7a260');box(-6,-63,15,8,c,5);box(6,-57,8,3,'#4b3a1c');x.fillStyle='#ffd83a';x.fillRect(3,-61,3,3)}else{x.beginPath();x.arc(1,-56,9,Math.PI,0);x.fillStyle=dk;x.fill();x.stroke();box(-10,-57,23,3,dk)}}
 if(u.v==1){box(-17,-48,11,6,'#8c8466',3);box(-16,-30,9,9,'#5a5236')}if(u.v==2){box(-8,-27,6,8,'#6e5128');box(2,-27,6,8,'#6e5128');limb([[-7,-58],[8,-61]],2,'#2b2418')}
 if(t=='engineer'){x.beginPath();x.arc(1,-58,10,Math.PI,0);x.fillStyle='#e8b52a';x.fill();x.stroke();box(-10,-59,23,4,'#e8b52a');box(-18,-42,10,20,'#6b4a2a',3);limb([[12,-31],[22,-42]],3,'#aab2b8');oval(23,-44,4,4,'#aab2b8');x.fillStyle='#fff';x.font='11px serif';x.textAlign='center';x.fillText(L('工兵','Engineer'),0,-80);x.textAlign='left'}
 if(u.charge){box(-22,-46,14,24,'#c43a1e',3);x.fillStyle='#fd6';x.fillRect(-17,-52,3,7);limb([[13,-35],[27,-36]],4,'#222');limb([[14,-34],[13,-28]],3,'#6e4423')}
 if(t=='medic'){box(-9,-40,10,10,'#eee');x.fillStyle='#c22';x.fillRect(-5,-39,3,8);x.fillRect(-8,-36,8,3)}
 if((t=='sniper'||t=='sharpshooter')&&!u.towerSniper){box(-14,-48,10,25,'#2f422b',4);limb([[-6,-33],[16,-34]],5,'#5e381c');limb([[14,-35],[52,-36]],2.5,'#222');box(48,-38,5,4,'#1a1d20');box(14,-44,24,5,'#1d2226',2);box(12,-45,4,7,'#3b4248');box(35,-45,5,7,'#3b4248');x.fillStyle='#6fd4ff';x.fillRect(38,-43,2,3);limb([[30,-35],[34,-25]],2,'#222')}
 if(t=='p50'){limb([[-6,-33],[8,-35]],5,'#6b4222');box(4,-39,24,7,'#2c3034',2);box(14,-40,14,3,'#586068');oval(15,-29,6,6,'#232629');oval(15,-29,2.5,2.5,'#6a7078');limb([[28,-36],[34,-36]],3,'#1a1d20')}
 if(u.reload>0){let m=Math.sin(u.reload*5);box(8,-30+m*10,5,10,'#333')}
 if(t=='launcher'){limb([[-6,-34],[10,-33]],4,'#6e4423');box(7,-41,25,11,'#4d5a35',3);box(12,-39,14,3,'#6f804d');box(30,-43,5,14,'#222');box(3,-40,4,9,'#3a2a1d');oval(14,-27,6,6,'#2b2f33');oval(14,-27,2,2,'#888')}
 if(u.flash>0){let m={sniper:54,mg:38,launcher:38,p50:36,pistol:26,medic:26}[t]||34;for(let[r,col]of[[11,'#ffb020'],[6,'#fff27a']]){x.beginPath();for(let i=0;i<12;i++){let a=i*Math.PI/6,d=i%2?r*.4:r*(i%6==0?1.6:1);x.lineTo(m+r*.6+d*Math.cos(a),-35+d*Math.sin(a))}x.fillStyle=col;x.fill()}}
 if(t=='rifle'||t=='mg'){limb([[-5,-33],[15,-34]],4.5,'#6e4423');limb([[14,-35],[t=='mg'?36:32,-35]],t=='mg'?3.5:2,'#25272a');if(t=='rifle'){box(11,-38,5,3,'#8c9298');limb([[28,-36],[33,-36]],1.5,'#cfd4da')}if(t=='mg'){limb([[27,-34],[32,-23]],2,'#222');box(15,-38,14,4,'#4f555c');box(11,-44,5,8,'#2a2d30');box(10,-45,7,2,'#b8923a')}}
 if(t=='nade'){oval(17,-37,4,5,'#3a4526');limb([[17,-33],[15,-26]],3,'#8a5a30')}else if(t=='bomb'){box(-7,-38,18,12,'#c43a1e');x.fillStyle='#fd6';x.fillRect(1,-43,3,6)}else if(t=='pistol'||t=='medic'){box(11,-38,12,4.5,'#2a2e33',1);box(13,-37,8,1.5,'#6f7780');limb([[12,-34],[11,-30]],3,'#5c381c');if(t=='pistol'&&S&&!jp&&S.gun==11){box(22,-37,6,2.5,'#1c1e21');box(14,-34,4,5,'#222')}}
 if(t=='horn'){
  let blow=u.hornT>0,poke=u.stab>0;
  if(blow){limb([[7,-50],[24,-58]],4,'#d4a038');oval(26,-59,4,6,'#f6cf65');for(let r=1;r<=2;r++){let p=((15-u.hornT)*3+r*.5)%1;x.strokeStyle=jp?`rgba(255,90,70,${.75*(1-p)})`:`rgba(255,220,110,${.8*(1-p)})`;x.lineWidth=2;x.beginPath();x.arc(28,-60,8+p*22,-.7,.7);x.stroke()}}
  else if(poke){limb([[10,-35],[42,-35]],4,'#d4a038');oval(44,-35,4,6,'#f6cf65');x.strokeStyle='#fff7b8aa';x.lineWidth=2.5;x.beginPath();x.arc(42,-35,12,-.6,.6);x.stroke()}
  else{limb([[-8,-38],[5,-28]],3.5,'#d4a038');oval(6,-27,4,4.5,'#f0c050')}
  if(u.hornT>0){
   const rad=!jp?235:195,now=performance.now(),rgb=jp?'255,90,70':'255,215,100';
   x.save();
   for(let w=0;w<3;w++){
    const p=((now/1600)+w/3)%1;
    const r=18+p*(rad-18);
    const alpha=(1-p)*(1-p)*.52;
    x.strokeStyle=`rgba(${rgb},${alpha.toFixed(3)})`;
    x.lineWidth=2.6*(1-p)+.8;
    x.beginPath();x.arc(0,-34,r,0,Math.PI*2);x.stroke();
   }
   x.restore();
  }
 }

 if(u.lost=='arm')oval(-1,-40,4,4,'#8d0d08');else{let blow=t=='horn'&&u.hornT>0,poke=t=='horn'&&u.stab>0;limb(blow?[[-3,-41],[6,-46],[13,-52]]:poke?[[-3,-41],[8,-35],[22,-35]]:[[-3,-41],[2,-30],[13,-33]],5,c);oval(blow?14:poke?23:14,blow?-52:poke?-35:-33,3,3,'#e0ac7c')}if(t=='ammo')limb([[14,-35],[24,-36]],3,'#222');gear(u);if(u.lost!='head')face(jp,c);react(u);if(u.stab>0&&t!='shield'&&t!='horn')blade();x.restore();
 if(u.max){x.fillStyle='#1c100b';x.fillRect(X-15,Y-74,30,5);x.fillStyle=jp?'#e0372b':'#57c84d';x.fillRect(X-14,Y-73,28*Math.max(0,u.hp/u.max),3)}}
function flag(X,Y,h,d=0){box(X,Y-h,4,h,'#4a3020');let n=performance.now()/180;x.beginPath();x.moveTo(X+4,Y-h);
 for(let i=0;i<=36;i+=6)x.lineTo(X+4+i,Y-h+3*Math.sin(n+i/9));
 for(let i=4;i<22;i+=4)x.lineTo(X+40-(i%8?d*22:0),Y-h+i);
 for(let i=36;i>=0;i-=6)x.lineTo(X+4+i,Y-h+22+3*Math.sin(n+i/9));
 x.fillStyle=`rgb(${211-d*130},${34-d*22},${21-d*12})`;x.fill();x.lineWidth=2;x.stroke();
 x.fillStyle='#1c100b';for(let k=0;k<(d*6|0);k++){x.beginPath();x.arc(X+10+k*11%24,Y-h+6+k*7%13,2+d*2,0,7);x.fill()}}
function gun2(X){let y=gy(X),active=S&&S.use=='mg';x.save();x.translate(X+12,y-24);if(active){let a=Math.max(-Math.PI/2,Math.min(Math.PI/2,Math.atan2(mouse.y-(y-24),Math.max(X+13,mouse.x)-(X+12))));x.rotate(a)}box(-18,-3,50,7,'#333');box(28,-1,26,3,'#222');if(active&&S.flash>0)spark(58,0);x.restore();limb([[X+12,y-22],[X+12,y]],4,'#333');bags(X+32,3)}
function bags(X,n){for(let r=0;r<2;r++)for(let i=0;i<n-r;i++)oval(X+i*24+r*12,gy(X+i*24+r*12)-6-r*12,14,8,r?'#a98a60':'#8f714c')}
function cannon(X){let y=358,active=S&&(S.use==='base'||S.use==='front')&&Math.abs(S.p.x-X)<90,fire=S&&S.flash>0?S.flash:0,aim=active?(-.28-(S.g-4)*.06):-.28,sh=S?S.sh[X==CAN?'base':'front']:0,reload=sh>0?Math.max(0,1-sh/3):0;
 // reinforced carriage and spoked field wheels
 box(X-52,y-17,105,10,'#30352d',4);box(X-43,y-26,86,9,'#586044',3);box(X-34,y-34,68,8,'#7a7650',3);
 for(let side of[-1,1]){let wx=X+side*31,wy=y-8;oval(wx,wy,19,19,'#272c28');oval(wx,wy,14,14,'#766548');oval(wx,wy,4,4,'#c4a06a');x.strokeStyle='#b08d5b';x.lineWidth=2;for(let a=0;a<Math.PI*2;a+=Math.PI/4){x.beginPath();x.moveTo(wx,wy);x.lineTo(wx+12*Math.cos(a),wy+12*Math.sin(a));x.stroke()}}
 x.save();x.translate(X+2,y-37);x.rotate(aim);box(-13,-10,24,20,'#3c4938',4);box(-8,-17,70,17,'#59664c',5);box(5,-19,48,4,'#82906b');box(55,-16,15,15,'#30372f',3);box(66,-13,8,9,'#171c1a',2);box(18,-20,26,3,'#b2a176');x.restore();
 box(X-7,y-49,14,13,'#454d3a',3);box(X-17,y-53,34,5,'#9a8050',2);limb([[X-45,y-22],[X-58,y-2],[X-70,y+2]],4,'#51422f');limb([[X+43,y-22],[X+58,y-4],[X+70,y]],4,'#51422f');
 if(active){x.save();x.globalAlpha=.45;x.strokeStyle='#e6c078';x.setLineDash([5,5]);x.beginPath();x.arc(X+4,y-39,88,-.9,.35);x.stroke();x.setLineDash([]);x.restore()}
 if(reload>0){box(X-28,y-75,56,13,'#191c1b',4);box(X-25,y-72,50*reload,7,'#b93632',2)}if(active&&fire>0){x.save();x.globalAlpha=Math.min(1,fire*7);oval(X+76,y-55,19,8,'#ffcf78');oval(X+84,y-55,10,5,'#fff0c0');x.restore()}}
function bar(X,Y,w,v,c,t){box(X,Y,w,13,'#2a1a14');x.fillStyle=c;x.fillRect(X+2,Y+2,Math.max(0,(w-4)*v/100),9);x.fillStyle='#fff';x.font='10px serif';x.fillText(t,X+6,Y+10)}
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
 const drawPlane=(px,py,k,ang,col,smoke)=>{
  x.save();x.translate(px,py);x.scale(k,k);x.rotate(ang);x.fillStyle=col;
  x.beginPath();x.ellipse(0,0,30,5.5,0,0,7);x.fill();
  x.beginPath();x.moveTo(-4,0);x.lineTo(8,-3);x.lineTo(-2,-19);x.lineTo(-10,-17);x.fill();
  x.beginPath();x.moveTo(-3,0);x.lineTo(10,2);x.lineTo(0,17);x.lineTo(-9,15);x.fill();
  x.fillRect(-31,-11,8,11);x.fillRect(29,-10,2,20);
  if(smoke){x.fillStyle='rgba(40,18,14,.34)';for(let s2=1;s2<=3;s2++){x.beginPath();x.arc(-34-s2*13,Math.sin(now/140+s2)*2.5,2.5+s2*1.6,0,7);x.fill()}}
  x.restore();
 };
 // 1. Slow high-altitude patrol plane (long cycle so sky isn't crowded)
 let sx=(now/42)%3400-300;
 if(sx<CW+200)drawPlane(sx,54+Math.sin(now/1400)*5,.52,0,'#5c1d12',false);
 // 2. Fast recon fighter streaking across periodically
 let fx=(now/8.5+900)%4200-350;
 if(fx<CW+250)drawPlane(fx,88+Math.sin(now/500)*4,.68,-.03,'#48150c',false);
 // 3. Occasional distant dogfight (only appears once every ~28 seconds)
 if(q>1){
  let dx=(now/15)%5600-400;
  if(dx<CW+300){
   let dy=72+Math.sin(now/600)*10,k=.62;
   let lx=dx+85+Math.sin(now/420)*14,ly=dy-8+Math.cos(now/360)*9;
   let cx=dx,cy=dy+Math.sin(now/390)*8;
   drawPlane(lx,ly,k,Math.cos(now/360)*.14,'#6b2214',true);
   drawPlane(cx,cy,k,Math.cos(now/390)*.12,'#42130b',false);
   if((now/320)%1<.35){
    let p=(now/120)%1,tx1=cx+24*k+p*(lx-cx-24*k),ty1=cy+p*(ly-cy);
    x.strokeStyle='rgba(255,225,120,.65)';x.lineWidth=1.2;x.beginPath();x.moveTo(tx1,ty1);x.lineTo(tx1+12*k,ty1+(ly-cy)*.12);x.stroke();
   }
  }
 }}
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
  const ry=242,camPar=s.cam*.08;
  const drawMountTunnel=(px)=>{
   x.fillStyle='#8c3921';
   x.beginPath();x.moveTo(px-85,ry+24);x.lineTo(px-42,ry-44);x.lineTo(px+18,ry-52);x.lineTo(px+72,ry+24);x.fill();
   x.fillStyle='#2b0e08';
   x.beginPath();x.arc(px,ry-4,9,Math.PI,0);x.lineTo(px+9,ry+2);x.lineTo(px-9,ry+2);x.fill();
  };
  const leftT=210-(camPar%160),rightT=CW-210-(camPar%160);
  x.fillStyle='#782e1a';x.fillRect(leftT,ry,Math.max(0,rightT-leftT),2.5);
  x.save();
  x.beginPath();x.rect(leftT,ry-28,Math.max(0,rightT-leftT),32);x.clip();
  const span=Math.max(600,(rightT-leftT)+260);
  const tx=leftT-110+((now/46)%(span+950));
  if(tx<rightT+30){
   x.fillStyle='#4f1b10';
   x.fillRect(tx+56,ry-5,15,5);x.fillRect(tx+66,ry-8,3,3);
   for(let c=0;c<4;c++)x.fillRect(tx+c*13.5,ry-4.5,11.5,4.5);
   for(let sm=0;sm<3;sm++){let st=(now/800+sm*.33)%1;x.fillStyle=`rgba(255,220,180,${.22*(1-st)})`;x.beginPath();x.arc(tx+67-st*18,ry-10-st*11,1.5+st*3,0,7);x.fill()}
  }
  x.restore();
  drawMountTunnel(leftT);
  drawMountTunnel(rightT);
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
hudCard(wx,8,82,42);x.textAlign='right';x.fillStyle='#ffd27c';x.font='bold 14px serif';x.fillText(L('第 '+Math.min(222,s.w)+' 波','WAVE '+Math.min(222,s.w)),wx+74,25);x.fillStyle='#e4d7c2';x.font='11px serif';x.fillText(L('敌军 · ','Enemies · ')+s.en.length,wx+74,41);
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
 if(s.reloadAnim>0&&!isMob)bar(144,376,150,(1-s.reloadAnim/(s.gun===11?1.8:1.2))*100,'#f0bd55',L('装填中','RELOADING'));if(s.aim||s.steady<1)bar(14,isMob?122:376,120,s.steady*100,'#8fd0ff',L('稳定瞄准','Steady Aim'));
 if(s.rs>0)bar(isMob?CW/2-100:380,isMob?88:376,200,s.rs*50,'#8fd0ff',L('补给中','Restocking'));
 if(s.pow!=null)bar(isMob?CW/2-100:380,isMob?88:376,200,s.pow*100,'#f0a020',L('松开投掷','Release to throw'));
}