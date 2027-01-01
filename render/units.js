// Soldiers, vehicles, weapons and props (drawing only)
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
