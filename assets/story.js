// story.js — Intro slideshow, historical epilogue scenes & victory/defeat endings
EP=null;
const EPLEN=4.6;

function epilogue(how){
 let lost=how=='dead'||how=='lost',name=(S.name=='Unknown soldier'||S.name=='无名战士')?'':S.name;
 let died=how=='dead'||how=='sacrifice'||lost&&S.down>0;
 if(lost){EP={i:0,t:0,name,years:'1937',slides:[['lost',['援军从未抵达。','没有人知道你的名字。','上海，沦陷。'],['The reinforcements never came.','No one will remember your name.','Shanghai has fallen.']]]};$('m').hidden=true;cv.style.cursor='pointer';return}
 EP={i:0,t:0,name,years:died?'1915 – 1937':'1915 – 1994',slides:[
  ['line',['1937年 · 上海',lost?'阵地失守了。但你们争取到的每一个小时，都没有白费。':'这道防线，你们守住了。多守一小时，就多一批人活下来。'],['Shanghai, 1937',lost?'The line fell. But every hour you bought mattered.':'You held this line. Every hour meant more lives saved.']],
  ['flee',['防线的身后，是无数的家庭。','他们需要时间离开。'],['Behind the line were families.','They needed time to get away.']],
  ['fallen',['许多守在这里的人，再也没有回家。'],['Many who stood here never went home.']],
  ['memorial',['1937年12月 · 南京','日军占领南京后，对平民和战俘进行了大屠杀。'],['Nanjing, December 1937','After taking the city, Japanese forces massacred civilians and prisoners.']],
  ['taierzhuang',['1938年 · 台儿庄','苦战之后，中国军队取得大捷。抗战远没有结束。'],['Taierzhuang, 1938','After bitter fighting, Chinese forces win a major victory. The war is far from over.']],
  ['railway',['1940年 · 百团大战','八路军在华北破袭铁路和据点。'],['The Hundred Regiments Offensive, 1940','Communist-led forces strike railways and strongholds across north China.']],
  ['hengyang',['1944年 · 衡阳保卫战','守军被围，苦守四十七天。','正是因为有像你这样的人，守护着这片土地，后人才得以在这里生活。'],['The Defence of Hengyang, 1944','Surrounded, the defenders hold out for 47 days.','People like you defended this land, so generations after you could live here in peace.']],
  ['surrender',['1945年9月9日 · 南京','日本代表在投降书上签字。八年全面抗战，终于结束。'],['Nanjing, 9 September 1945',"Japan's surrender in China is signed. Eight years of war are over."]],
  ['founding',['1949年10月1日','经历内战之后，中华人民共和国成立。'],['1 October 1949',"After a civil war, the People's Republic of China is founded."]],
  ['economy',['从废墟到世界第二大经济体','2010年经济总量超过日本。2021年宣布全面建成小康社会。','2025年，国内生产总值突破140万亿元。'],['From ruins to the second-largest economy','China passed Japan in 2010, and in 2021 declared a "moderately prosperous society".','In 2025, GDP passed 140 trillion yuan.']],
  ['grave',['2026年'],['2026']]]};
 $('m').hidden=true;cv.style.cursor='pointer'}

function epNext(){if(!EP||EP.t<.6)return;if(++EP.i>=EP.slides.length)return epEnd();EP.t=0}
function epEnd(){let done=EP.done,endScreen=EP.endScreen;EP=null;cv.style.cursor='';if(done){seen=true;done()}else if(endScreen){$('m').hidden=false;$('end').hidden=false}else $('m').hidden=false}

function person(X,Y,k,coat,legs,f,hair='#1c100b',long=0){x.save();x.translate(X,Y);x.scale(k*f,k);if(long)box(-10,-64,20,22,hair,8);limb([[-4,-24],[-6,-2]],6,legs);limb([[4,-24],[6,-2]],6,legs);box(-10,-48,20,27,coat,6);oval(0,-58,8,9,'#e0ac7c');x.beginPath();x.arc(0,-61,9,Math.PI,0);x.fillStyle=hair;x.fill();x.restore()}
function sky(a,b,ground){let g=x.createLinearGradient(0,0,0,450);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-400,-40,CW+800,530);x.fillStyle=ground;x.fillRect(-400,340,CW+800,150)}

function intro(){
 const art=['industry','unit731','bridge','ruins','flee_family','attack','hold'],zh=[['1930年：工业化后的日本，军国主义势力抬头，','企图夺取更多的土地和资源。'],['1931年起，日军侵占东北。1932年，平顶山村民遭到屠杀。','1936年起，731部队开始用活人做实验。'],['1937年7月，日本发动全面侵华战争。'],['7月底，日军轰炸天津。','你的家人，除了妻子和孩子，全部遇难。'],['妻子背着年幼的儿子，逃了出去。','为了不让他们再落入敌手，你必须守住。'],['8月，淞沪会战爆发。','中国军队奉命死守上海。'],['你的部队奉命坚守阵地。援军已经请求，但尚未抵达。','守住阵地。']],
 en=[['1930: Japan has industrialised, and its militarists are gaining power.','They want more land and resources.'],['From 1931 Japan seized Manchuria. In 1932 its troops massacred the villagers of Pingdingshan.','From 1936, Unit 731 experimented on living people.'],['July 1937: Japan launches a full-scale invasion of China.'],['Late July: Japan bombs Tianjin.','Everyone in your family is killed, except your wife and child.'],['Your wife escaped, carrying your little son on her back.','You must hold, so the enemy never reaches them.'],['August: the Battle of Shanghai begins.','Chinese soldiers are ordered to defend the city.'],['Your unit must hold its position. Reinforcements have been requested, but have not arrived.','HOLD THE LINE.']];
 EP={i:0,t:0,done:loadThenStart,slides:art.map((a,i)=>[a,zh[i],en[i]])};$('m').hidden=true;cv.style.cursor='pointer';switchMusic('ending')}

function plane(X,Y){oval(X,Y,34,6,'#1c100b');box(X-8,Y-3,14,24,'#1c100b');box(X+22,Y-16,8,16,'#1c100b')}
function troops(list,k=1.4){list.forEach(([X,Y,type,side,walk],i)=>{x.save();x.translate(X,Y);x.scale(k*(side||1),k);man(0,0,{type,v:i%3,walk},1);x.restore()})}
function star(X,Y,r){x.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,q=i%2?r*.42:r;x.lineTo(X+q*Math.cos(a),Y+q*Math.sin(a))}x.closePath();x.fillStyle='#ffde00';x.fill()}

function scene2(kind,t){
 const boomfx=(X,Y,n)=>{let k=(t*.7+n*.37)%1;x.globalAlpha=1-k;oval(X,Y-k*30,10+k*34,8+k*30,'#ff9a2a');oval(X,Y-k*42,6+k*16,5+k*14,'#ffd860');x.globalAlpha=1};
 if(kind=='lost'){sky('#260d09','#a9431f','#21130f');for(let i=0;i<9;i++){let X=i*125-25,h=105+(i*47)%120;box(X,350-h,82,h,'#32150f',0);box(X+12,350-h-9,38,10,'#1d0c09',0);for(let j=0;j<3;j++)box(X+12+j*22,350-h+24,9,15,'#160b08',0);}
  for(let i=0;i<16;i++)oval((i*73+t*8)%1000,90+(i*43)%220,22+i%4*7,12+i%3*6,'#1b100d66');
  for(let i=0;i<18;i++)oval(80+i*47,385+i%2*8,25,12,i%2?'#70533a':'#8a6946');
  x.save();x.translate(480,365);x.rotate(.28);limb([[0,0],[0,-175]],5,'#4a3020');box(2,-172,82,44,'#6e2017',0);x.restore();
  troops([[150,380,'rifle',1,false],[260,386,'mg',1,false],[370,380,'rifle',1,false],[590,385,'rifle',-1,false],[710,380,'rifle',-1,false],[820,386,'mg',-1,false]],1.35);
  for(let i=0;i<5;i++)boomfx(120+i*190,360-(i%2)*35,i);return}
 if(kind=='industry'){sky('#2b2630','#a8765a','#2a2220');for(let i=0;i<5;i++){let X=40+i*170;box(X,250,130,100,'#3a2c2a',0);box(X+20,150,24,100,'#2c201e',0);for(let n=0;n<5;n++)oval(X+32+n*14+t*6,140-n*24,14+n*6,11+n*4,'#4a4044aa');for(let j=0;j<4;j++)box(X+12+j*30,285,16,20,'#ffb347',0)}
  box(-40,350,1040,100,'#1d3040',0);for(let i=0;i<2;i++){let X=120+i*470+t*14;x.beginPath();x.moveTo(X,375);x.lineTo(X+250,375);x.lineTo(X+215,412);x.lineTo(X+30,412);x.closePath();x.fillStyle='#14181c';x.fill();x.stroke();box(X+80,348,80,28,'#232a30',2);box(X+105,322,18,28,'#14181c',0);limb([[X+165,365],[X+215,355]],6,'#14181c')}return}
 if(kind=='taierzhuang'){sky('#35140c','#d9702c','#2a1a10');for(let i=0;i<7;i++){let X=i*150-20,h=80+i*41%80;box(X,345-h,100,h,'#3c2218',0);box(X-8,345-h-12,60,16,'#24140e',2);box(X+40,305,24,40,'#140a08',0)}for(let i=0;i<4;i++)boomfx(150+i*230,300,i);
  troops([0,1,2,3,4,5,6].map(i=>[((i*140+t*60)%1040)-40,392+i%2*14,i%3?'rifle':'mg',1,true]));flag(((t*60+300)%1040)-40,392,120);return}
 if(kind=='railway'){sky('#080c1c','#2a3050','#161a14');oval(150,160,22,22,'#d8d4c0');x.beginPath();x.moveTo(-40,345);for(let i=0;i<=8;i++)x.lineTo(i*130-40,i%2?235:310);x.lineTo(1000,345);x.fillStyle='#141828';x.fill();
  for(let X=0;X<960;X+=34)if(X<430||X>560)box(X,378,22,10,'#3a2a1c',0);limb([[-40,376],[420,376],[470,340]],5,'#8a9098');limb([[1000,376],[570,376],[530,352]],5,'#8a9098');for(let i=0;i<3;i++)boomfx(465+i*35,372,i);troops([[150,392,'rifle'],[230,400,'rifle'],[320,390,'mg'],[720,396,'rifle',-1],[810,388,'rocket',-1]],1.3);return}
 if(kind=='hengyang'){sky('#1a0c10','#8a3a22','#20140e');box(-40,255,1040,100,'#4a3a32',0);for(let X=-20;X<960;X+=52)box(X,232,30,26,'#4a3a32',0);for(let X=0;X<960;X+=90)limb([[X,270],[X+30,300],[X+10,335]],3,'#1c100b');troops([[140,255,'rifle'],[300,255,'mg'],[520,255,'rifle'],[700,255,'medic'],[840,255,'rocket']],1.2);for(let i=0;i<5;i++)boomfx(90+i*200,390,i);
  x.fillStyle='#ffd27c';x.font='bold 54px serif';x.textAlign='center';x.fillText('47',480,335);x.font='bold 16px serif';x.fillText('天 DAYS',480,358);x.textAlign='left';return}
 if(kind=='founding'){sky('#5fa0dc','#f4d8a8','#8a8478');box(180,235,600,130,'#a8322a',0);for(let X of[280,480,680]){x.beginPath();x.arc(X,365,34,Math.PI,0);x.fillStyle='#3a1410';x.fill()}for(let X=260;X<720;X+=55)box(X,185,12,50,'#8a2018',0);x.beginPath();x.moveTo(190,190);x.lineTo(260,140);x.lineTo(700,140);x.lineTo(770,190);x.closePath();x.fillStyle='#d9a82c';x.fill();x.stroke();
  limb([[860,400],[860,120]],6,'#6a6a70');let w=4*Math.sin(t*3);box(864,122+w,93,62,'#de2910',0);star(882,140+w,12);for(let[a,b]of[[900,130],[908,139],[908,152],[900,161]])star(a,b+w,4);for(let i=0;i<34;i++){let X=i*29+8,Y=405+i%3*12-Math.abs(Math.sin(t*4+i))*5;box(X-9,Y,18,30,['#3a4a5a','#5a5048','#44543c'][i%3],6);oval(X,Y-7,7,8,'#e0ac7c');if(i%5==0){limb([[X+8,Y+8],[X+14,Y-28]],2,'#444');box(X+14,Y-30,20,13,'#de2910',0)}}return}
 if(kind=='economy'){sky('#0c1c3c','#4a78b0','#1c2430');for(let i=0;i<13;i++){let X=i*78-20,h=110+i*67%150;box(X,345-h,52,h,'#1c3050',3);for(let y=355-h;y<335;y+=16)for(let j=0;j<3;j++)if((i+j+y)%5)box(X+8+j*14,y,7,8,'#ffd97a',0)}
  box(-40,372,1040,10,'#8a929c',0);let X=((t*170)%1400)-420;box(X,342,330,30,'#eef2f6',14);for(let j=0;j<10;j++)box(X+18+j*29,349,18,9,'#2a4a70',2);box(X,362,330,5,'#c8281c',0);
  let k=Math.min(1,t/4),pts=[[60,330],[220,300],[360,305],[520,250],[680,205],[860,140]].slice(0,2+Math.round(k*4));limb(pts,6,'#ffd21f');for(let[a,b]of pts)oval(a,b,6,6,'#fff');return}
 const snow=()=>{for(let i=0;i<60;i++)oval((i*97+t*16)%980,(i*61+t*34)%400,2,2,'#e8e8f0')};
 if(kind=='unit731'){sky('#10141c','#4a5260','#b8bcc4');box(300,190,360,160,'#2a1f22',0);for(let i=0;i<6;i++)for(let j=0;j<2;j++)box(325+i*54,215+j*55,24,30,'#0b0d12',0);box(590,110,34,90,'#2a1f22',0);for(let i=0;i<5;i++)oval(610+i*26+t*5,100-i*18,16+i*5,12+i*3,'#1c1c2266');
  for(let X=-20;X<1000;X+=70){limb([[X,400],[X,300]],5,'#2b2420')}for(let Y of[312,340,368]){limb([[-40,Y],[1000,Y]],1.5,'#15100e');for(let X=0;X<960;X+=28)limb([[X,Y-5],[X+7,Y+5]],1,'#15100e')}snow();return}
 if(kind=='ruins'){sky('#1c0a0a','#b4431c','#1c120e');for(let i=0;i<8;i++){let X=i*130-20,h=70+i*53%110;x.beginPath();x.moveTo(X,345);x.lineTo(X,345-h);x.lineTo(X+30,345-h*.6);x.lineTo(X+55,345-h*.85);x.lineTo(X+90,345);x.closePath();x.fillStyle='#24100c';x.fill();x.stroke();for(let n=0;n<4;n++)oval(X+40+n*8,300-h-((t*18+n*40)%150),16+n*4,13+n*3,'#1c100b55')}
  for(let i=0;i<3;i++)plane(((i*330+t*80)%1100)-70,150+i*26);for(let i=0;i<9;i++){let X=80+i*105,f=Math.sin(t*8+i);oval(X+f*3,372+i%3*12,9,18+f*4,i%2?'#ff8a1f':'#ffcf4a')}return}
 if(kind=='flee_family'){sky('#141a30','#7a4a4a','#1a1410');for(let i=0;i<4;i++){let X=40+i*80;box(X,285-i%2*30,55,65+i%2*30,'#2a1210',0);oval(X+27,275-i%2*30+4*Math.sin(t*7+i),18,26,i%2?'#ff8a1f':'#ffcf4a')}
  let X=470+t*12;person(X,400,2.4,'#6a3f5a','#2a2430',1,'#1c100b',1);oval(X-30,285,13,14,'#e0ac7c');x.beginPath();x.arc(X-30,281,14,Math.PI,0);x.fillStyle='#1c100b';x.fill();box(X-50,296,30,40,'#c4492e',10);limb([[X-34,308],[X-6,318]],7,'#c4492e');limb([[X-44,336],[X-14,344]],6,'#6a3f5a');return}
 if(kind=='bridge'){sky('#0d1024','#5a2a30','#10141f');oval(790,165,30,30,'#e8dcc0');box(-40,290,1040,24,'#8a8274',0);box(-40,314,1040,70,'#6f685c',0);
  for(let X=20;X<960;X+=130){x.beginPath();x.arc(X+55,384,48,Math.PI,0);x.fillStyle='#10141f';x.fill();x.stroke()}
  for(let X=0;X<960;X+=44){box(X,262,9,28,'#9a9282');oval(X+4,258,7,6,'#aaa292')}
  for(let i=0;i<9;i++){x.save();x.translate(((i*75+t*28)%760)-60,290);man(0,0,{type:'rifle',side:-1,v:i%3,walk:true},1);x.restore()}
  for(let i=0;i<5;i++)oval(700+i*60,240-i%2*12+4*Math.sin(t*6+i),14,22,i%2?'#ff8a1f':'#ffcf4a')}
 else if(kind=='attack'){sky('#2a0d08','#c4511c','#22130d');for(let i=0;i<10;i++){let X=i*105-30,h=90+i*47%130;box(X,345-h,78,h,'#2f130f',0);for(let j=0;j<3;j++)box(X+12+j*22,360-h,10,14,(i+j)%3?'#ffb347':'#1c100b',0);
    if(i%3==1)for(let n=0;n<5;n++)oval(X+40+n*9,335-h-((t*20+n*34)%170),14+n*4,12+n*3,'#1c100b66')}
  for(let i=0;i<3;i++)plane(((i*330+t*70)%1100)-70,150+i*28);for(let i=0;i<8;i++){x.save();x.translate(((i*130+t*55)%1060)-50,390);x.scale(1.4,1.4);man(0,0,{type:'rifle',v:i%3,walk:true},1);x.restore()}}
 else if(kind=='memorial'){sky('#0b0d14','#3b3440','#141114');box(-40,230,1040,115,'#24202a',0);for(let X=-20;X<960;X+=56)box(X,212,32,20,'#24202a',0);
  x.beginPath();x.arc(480,345,56,Math.PI,0);x.fillStyle='#0b0d14';x.fill();
  for(let i=0;i<13;i++){let X=120+i*60,Y=382+i%3*16,f=Math.sin(t*7+i*2);let g=x.createRadialGradient(X,Y-30,2,X,Y-30,38);g.addColorStop(0,'#ffcf6a99');g.addColorStop(1,'#ffcf6a00');x.fillStyle=g;x.fillRect(X-40,Y-70,80,80);box(X-5,Y-22,10,24,'#e8e0cc');oval(X+f,Y-30,4,8+f,'#ffb020')}}
 else if(kind=='hold'){sky('#3a0f0a','#e8702c','#2a170f');for(let i=0;i<3;i++)plane(700+i*90-t*14,140+i%2*30);x.beginPath();x.moveTo(-40,450);x.quadraticCurveTo(480,210,1000,450);x.fillStyle='#4a2e1e';x.fill();x.stroke();flag(480,332,170);
  for(let[X,Y,w]of[[300,381,'mg'],[370,358,'rifle'],[435,344,'shield'],[545,345,'rifle'],[615,360,'medic'],[685,385,'rocket']]){x.save();x.translate(X,Y);x.scale(1.3,1.3);man(0,0,{type:w,v:X%3},1);x.restore()}
  for(let i=0;i<14;i++)oval(330+i*24,398+i%2*10,18,10,i%2?'#7d6040':'#94744c')}
 else if(kind=='line'){sky('#3a0f0a','#d9602c','#2a170f');for(let i=0;i<9;i++){let X=i*125-20;box(X,240-i*37%90,70,100+i*37%90,'#3d160f',0);oval(X+35+12*Math.sin(t+i),200-(t*18+i*40)%150,18+i%3*8,14,'#2a1a1455')}
  for(let i=0;i<22;i++)oval(120+i*34,352+i%2*9,24,13,i%2?'#7d6040':'#94744c');flag(480,345,170);for(let i=0;i<7;i++){x.save();x.translate(150+i*105,350);x.scale(1.5,1.5);man(0,0,{type:i%3?'rifle':'mg',v:i%3},1);x.restore()}}
 else if(kind=='flee'){sky('#241a2e','#b4643c','#20140f');box(-40,300,1040,14,'#5c4a3a',0);for(let X=60;X<960;X+=170)box(X,314,22,90,'#4a3a2e',0);
  for(let i=0;i<9;i++){let X=((i*125+t*22)%1100)-70,k=i%3==1?.8:1.25;person(X,300,k,['#5a5048','#6b4a3a','#3f4a55'][i%3],'#2a2420',1);if(i%3==0)box(X-26,240,17,20,'#8a6a4a',5);if(i%3==2){box(X+18,276,28,14,'#6a4526');oval(X+26,294,7,7,'#222')}}}
 else if(kind=='fallen'){sky('#1a2030','#8a7a78','#2b241f');for(let i=0;i<7;i++){let X=130+i*117,Y=350+i%2*24;oval(X,Y+8,40,9,'#4a3828');limb([[X,Y+4],[X,Y-70]],5,'#6e4423');limb([[X-9,Y-52],[X+9,Y-52]],3,'#333');x.beginPath();x.arc(X,Y-70,18,Math.PI,0);x.fillStyle='#2c4563';x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke();box(X-22,Y-71,44,5,'#2c4563')}
  for(let i=0;i<40;i++)oval((i*97+t*14)%980,(i*61+t*30)%400,3,2,'#d8cfc0')}
 else if(kind=='surrender'){sky('#4a3426','#a98a62','#3a271a');for(let X of[90,260,700,870]){box(X-30,40,60,250,'#6b4a30',0)}flag(455,200,150);
  person(300,300,2,'#4f5a4a','#2a2a24',1);person(390,296,1.9,'#4f5a4a','#2a2a24',1);x.save();x.translate(600,310);x.rotate(-.22);person(0,0,2,'#8a7a42','#4a4224',-1);x.restore();person(700,300,1.8,'#8a7a42','#4a4224',-1);box(235,286,490,22,'#7a4a28');box(260,308,440,70,'#5a341c',0);box(440,272,80,16,'#efe6d0');limb([[492,270],[512,248]],3,'#222')}
 else if(kind=='grave'){
  sky('#4b79a1','#f3d5a5','#496e38');
  x.fillStyle='#5c7658';x.beginPath();x.moveTo(-40,340);for(let i=-40;i<=1000;i+=50)x.lineTo(i,235+22*Math.sin(i/130)+10*Math.cos(i/55));x.lineTo(1000,340);x.fill();
  x.fillStyle='#4b6647';x.beginPath();x.moveTo(-40,340);for(let i=-40;i<=1000;i+=40)x.lineTo(i,268+16*Math.cos(i/110)+8*Math.sin(i/45));x.lineTo(1000,340);x.fill();
  for(let i=0;i<12;i++){let X=25+i*82,Y=302+(i%3)*18;box(X,Y-48,38,50,'#a8a89e',4);box(X-4,Y,46,8,'#777b76',2);star(X+19,Y-36,5);if(i%3===0){x.fillStyle='#2c2b26';x.font='bold 10px "Noto Sans SC",sans-serif';x.textAlign='center';ft(['王明','李国强','赵志远','周建华'][i/3|0],X+19,Y-14)}}
  box(182,174,158,206,'#d8d4c8',15);box(168,372,186,18,'#777c76',4);star(261,202,12);
  x.textAlign='center';x.fillStyle='#1f1d18';x.font='bold 20px "Noto Sans SC",sans-serif';ft(EP.name||'无名战士',261,248,142);x.font='bold 13px "Noto Sans SC",sans-serif';x.fillStyle='#4a3c28';ft(EP.name?'抗日将士 · HERO':'UNKNOWN SOLDIER',261,276,142);x.fillStyle='#1f1d18';x.font='bold 18px "Noto Sans SC",sans-serif';ft(EP.years,261,322,142);x.textAlign='left';
  box(365,224,108,152,'#cfccc0',12);box(354,370,130,16,'#777c76',4);star(419,248,9);x.textAlign='center';x.fillStyle='#1f1d18';x.font='bold 15px "Noto Sans SC",sans-serif';ft('陈燕',419,290);x.font='bold 11px "Noto Sans SC",sans-serif';x.fillStyle='#4a3c28';ft('CHEN YAN',419,312);x.fillStyle='#1f1d18';x.font='bold 14px "Noto Sans SC",sans-serif';ft('1916 – 1998',419,342);x.textAlign='left';
  for(let i=0;i<15;i++){let X=178+i*19,Y=391-(i%3)*4;limb([[X,Y+8],[X,Y-2]],2,'#356b35');oval(X,Y-3,4,4,i%2?'#fff5df':'#e9c94a')}
  person(570,405,2.05,'#2f4a6a','#23282e',1);person(635,405,1.45,'#c4492e','#2f3a55',1);
  limb([[583,332],[602,345]],5,'#e0ac7c');limb([[602,345],[612,348]],4,'#e0ac7c');
  person(720,405,2.0,'#7a5a8a','#3a2f40',1,'#1c100b',1);
  person(815,405,2.0,'#5a5a52','#33302c',1,'#d8d8d8');limb([[795,330],[784,390]],4,'#6e4423');
  person(885,405,1.85,'#8a4a52','#3a3034',1,'#cfcfcf',1);
  x.fillStyle='#fff3d1';x.font='bold 11px serif';x.textAlign='center';x.fillText(L('英烈长存','IN HONOUR OF THE FALLEN'),480,438);x.textAlign='left';
 }else{sky('#7fb8e8','#f6d9b0','#4f7a3a');} }

function bubble(a,zh,en,X,Y){if(a<=0)return;x.globalAlpha=Math.min(1,a);box(X-185,Y,370,42,'#1a120eee',10);x.textAlign='center';x.fillStyle='#fff';x.font='bold 16px serif';x.fillText(L(zh,en),X,Y+26,350);x.globalAlpha=1}

function wrapStory(raw){
 const out=[];
 raw.forEach((line,idx)=>{
  x.font='bold '+(idx?17:20)+'px serif';
  if(x.measureText(line).width<=860){out.push([line,idx===0]);return}
  let cur='';
  for(const w of line.split(' ')){
   const nxt=cur?cur+' '+w:w;
   if(x.measureText(nxt).width>860&&cur){out.push([cur,idx===0&&out.length===0]);cur=w}
   else cur=nxt;
  }
  if(cur)out.push([cur,false]);
 });
 return out;
}

function drawEpilogue(dt){
 EP.t+=dt;let last=EP.i==EP.slides.length-1;if(!last&&EP.t>EPLEN){EP.i++;EP.t=0;last=EP.i==EP.slides.length-1}
 let[kind,zh,en]=EP.slides[EP.i],t=EP.t,k=1+Math.min(t,9)*.008,lines=wrapStory(LANG==='zh'?zh:en),mid=CW/2;
 x.setTransform(1,0,0,1,0,0);x.save();x.translate(mid,225);x.scale(k,k);x.translate(-480,-225);scene2(kind,t);x.restore();
 let bannerH=kind=='grave'?54:Math.max(68,24+lines.length*24);
 x.fillStyle=kind=='grave'?'#0007':'#000b';x.fillRect(0,0,CW,bannerH);x.textAlign='center';x.fillStyle='#fff';
 lines.forEach(([l,first],i)=>{x.font='bold '+(first?20:17)+'px serif';x.fillText(l,mid,28+i*24)});
 if(kind=='grave'){bubble(t-1.2,'爸爸：“这是你的太爷爷。”','Dad: "This is your great-grandfather."',mid-220,86);bubble(t-3.0,'爷爷：“他是个英雄。”','Grandpa: "He was a hero."',mid+220,148)}
 x.font='12px serif';x.fillStyle='#fff';if(kind!='grave'||t>4.8)x.fillText(last?(EP.done?L('点击开始','Click to start'):L('点击结束','Click to finish')):L('点击继续 · Esc 跳过','Click to continue · Esc to skip'),mid,438);x.textAlign='left';
 let fade=Math.max(1-t/1.0,last?0:(t-(EPLEN-.9))/.9);if(fade>0){x.fillStyle=`rgba(0,0,0,${Math.min(1,fade)})`;x.fillRect(0,0,CW,450)}}

function finish(how){
 if(!on)return;on=false;switchMusic('ending');if((how=='held'||how=='early')){AP.won=true;if(S.difficulty=='normal')AP.normalWin=true;if(S.difficulty=='hard'){AP.hardWin=true;award('hardwin')}award('first');if(S.w>=10)award('defender')}saveAch();gateModes();$('arm').hidden=true;let s=S,e=$('end');e.hidden=true;$('m').hidden=true;$('res').hidden=true;e.textContent='';
 const add=(tag,t)=>{let n=document.createElement(tag);n.textContent=t;e.append(n)};
 if(how=='dead'||how=='lost'){add('h1',L('上海，沦陷','SHANGHAI HAS FALLEN'));add('p',L('援军从未抵达。','The reinforcements never came.'));add('p',L('没有人知道你的名字。','No one will remember your name.'))}
 else if(how=='sacrifice'){add('h1',L('援军终于抵达，但你已经牺牲。','THEY ARRIVED, BUT YOU DIED.'));add('p',L('你已尽全力守住防线。','You defended the line for as long as you could.'));add('p',L('当援军终于到来时，你的战斗已经结束。','When the reinforcements finally arrived, your battle was already over.'));add('p',L('你的牺牲不会被遗忘。','Your sacrifice will not be forgotten.'))}
 else{add('h1',L('主力部队终于抵达！','THE MAIN REINFORCEMENTS HAVE ARRIVED!'));add('p',L('你们守住了阵地。','YOU HELD THE LINE.'));add('p',L('援军接管了防线。','The reinforcements have taken over.'));add('p',L('1945年8月15日，日本宣布投降。','Japan announces its surrender.'))}
 add('p',s.name+' · '+({normal:L('普通','Normal'),hard:L('困难','Hard'),extreme:L('极限','Extreme')})[s.difficulty]+' · '+L('第 '+s.w+' 波','Wave '+s.w));
 let b=document.createElement('button');b.textContent=L('再玩一次','Play again');b.onclick=()=>{e.hidden=true;$('start').hidden=false;switchMusic('ending')};e.append(b);epilogue(how);if(EP)EP.endScreen=true}

// Two-second loading screen: the battle starts and draws underneath while it stays frozen
function loadThenStart(){
 const o=document.createElement('div');o.id='loading';
 o.innerHTML=`<div>★ ${L('正在进入战场','ENTERING THE BATTLEFIELD')} ★</div><div class="bar"><i></i></div>`;
 document.body.append(o);booting=true;
 setTimeout(start,100);
 setTimeout(()=>{o.remove();booting=false},2000);
}
