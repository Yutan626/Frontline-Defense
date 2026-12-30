
const $=id=>document.getElementById(id),cv=$('c'),x=cv.getContext('2d'),R=Math.random;
const ft=x.fillText.bind(x);x.fillText=(t,X,Y)=>{x.save();x.font=x.font.replace(/serif$/,'"Noto Sans SC",sans-serif');x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#2a0f08';x.strokeText(t,X,Y);if(x.fillStyle=='#ffffff')x.fillStyle='#ffe2a0';ft(t,X,Y);x.restore()};
try{$('gx').value=localStorage.gx??2;$('vol').value=localStorage.vol??4;$('mus').value=localStorage.mus??3}catch(e){}
function labels(){$('gxVal').textContent=['低','中','高'][+$('gx').value];$('volVal').textContent=$('vol').value+'/10';$('musVal').textContent=$('mus').value+'/10'}
labels();$('gx').onchange=$('vol').onchange=$('mus').onchange=()=>{labels();try{localStorage.gx=$('gx').value;localStorage.vol=$('vol').value;localStorage.mus=$('mus').value}catch(e){};if(typeof updateMusicVolume==='function')updateMusicVolume()};
let A,NB;function noise(type,f,v,d){if(!NB){NB=A.createBuffer(1,A.sampleRate,A.sampleRate);let c=NB.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=R()*2-1}
 let t=A.currentTime,n=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();n.buffer=NB;l.type=type;l.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(l).connect(g).connect(A.destination);n.start(t,R()*.4,d+.02)}
function beep(f,d=.08){let v=$('vol').value/10*.12;if(!A||!v)return;
 noise('highpass',1800+f*4,v*1.6,.025);noise('lowpass',350+f*9,v*3,d*2+.05);noise('bandpass',500,v*.5,d*4+.12);tone(f+60,d+.05,v*1.4,'sine',35)}
function tone(f,d,v,type,end){let t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(A.destination);o.start(t);o.stop(t+d)}
let last2={};function once(k,gap){if(!A||A.currentTime-(last2[k]||0)<gap)return false;return last2[k]=A.currentTime,true}
function hitSound(){let v=$('vol').value/10*.12;if(!v||!once('hit',.07))return;tone(900,.06,v*.5,'triangle',140);if(once('pain',.45))tone(190+R()*90,.28,v*.35,'sawtooth',90)}

const endingTrack=new Audio('ending.mp3');
const battleTrack=new Audio('battle.mp3');
endingTrack.loop=true;battleTrack.loop=true;
let musicFade=null,musicModeNow='';
function updateMusicVolume(){
 const v=Math.min(1,(+$('mus').value)/10*1.6);
 endingTrack.volume=musicModeNow==='ending'?v:0;
 battleTrack.volume=musicModeNow==='battle'?v:0;
}
function switchMusic(mode){
 if(musicModeNow===mode){updateMusicVolume();return}
 musicModeNow=mode;
 const target=mode==='battle'?battleTrack:endingTrack;
 const other=mode==='battle'?endingTrack:battleTrack;
 target.volume=0;target.play().catch(()=>{});
 if(musicFade)clearInterval(musicFade);
 const total=900,steps=18;let n=0,from=other.volume,to=(+$('mus').value)/10*.78;
 musicFade=setInterval(()=>{
   n++;other.volume=Math.max(0,from*(1-n/steps));
   target.volume=Math.min(to,to*n/steps);
   if(n>=steps){clearInterval(musicFade);musicFade=null;other.pause();other.currentTime=0;updateMusicVolume()}
 },total/steps);
}

const dark=t=>{let h=(t%240)/240;return h<.45?0:h<.55?(h-.45)*10:h<.9?1:(1-h)*10};
const BASE=460,MORT=630,FRONT=1110,TOWER=1320,HILL=1700,MG=HILL+70,CAN=870,END=3000;
const gy=X=>360-Math.max(0,90-Math.abs(X-HILL)*.4)+7*Math.sin(X/60);
const COVER=[530,1400,1675,1890,1215,1510,MG+60,1990,2180,2320,2620];
const covered=X=>COVER.some(c=>Math.abs(X-c)<45);
const GUNPOS=[['base',CAN],['front',FRONT]];
let LANG=(()=>{try{return localStorage.getItem('fieldLang')||'en'}catch(e){return 'en'}})();
const L=(zh,en)=>LANG==='zh'?zh:en;
const isC=u=>u=='base'||u=='mortar'||u=='front';
const GUNS=[
 {zh:'中正式步枪',en:'Type 24 Rifle',get n(){return L(this.zh,this.en)},mag:5,cd:.75,dmg:75,head:145},
 {zh:'捷克式轻机枪',en:'ZB-26 LMG',get n(){return L(this.zh,this.en)},mag:50,cd:.13,dmg:22,head:42},
 {zh:'榴弹步枪',en:'Grenade Rifle',get n(){return L(this.zh,this.en)},mag:6,cd:1.1,dmg:70},
 {zh:'沙鹰',en:'Deagle',get n(){return L(this.zh,this.en)},mag:7,cd:.75,dmg:58,head:110},
 {zh:'左轮',en:'Revolver',get n(){return L(this.zh,this.en)},mag:6,cd:.85,dmg:105,head:200},
 {zh:'连发手枪',en:'Burst Pistol',get n(){return L(this.zh,this.en)},mag:24,cd:.45,dmg:22,head:42},
 {zh:'1912',en:'1912',get n(){return L(this.zh,this.en)},mag:8,cd:.35,dmg:24,head:45},
 {zh:'冲锋枪',en:'Submachine Gun',get n(){return L(this.zh,this.en)},mag:100,cd:.08,dmg:17,head:32},
 {zh:'反坦克火箭筒',en:'AT Launcher',get n(){return L(this.zh,this.en)},mag:6,cd:2,dmg:430},
 {zh:'号角',en:'Horn',get n(){return L(this.zh,this.en)},mag:20,cd:6,dmg:20,head:20},
 {zh:'轻型狙击枪',en:'Light Sniper',get n(){return L(this.zh,this.en)},mag:5,cd:1.15,dmg:250,head:480}
];
const THR_DATA=[['木柄手榴弹','Stick Grenade'],['闪光弹','Flash'],['烟雾弹','Smoke'],['火焰瓶','Flame bottle'],['地雷','Landmine']];
const THR=new Proxy(THR_DATA,{get:(t,p)=>typeof p==='string'&&!isNaN(p)?L(t[p][0],t[p][1]):t[p]});
let S,on=false,paused=false,keys={},mouse={x:0,y:0,d:false},msx=700,msy=300,tutorialTimer=0;
function showTutorial(message){const el=$('tutorial');if(!el)return;el.textContent=message;el.hidden=false;clearTimeout(tutorialTimer);tutorialTimer=setTimeout(()=>{el.hidden=true},5200)}
function tutorialGun(){if(!S?.tutorial||S.tutorial.gun>=5)return;S.tutorial.gun++;showTutorial(L('战场提示 · Z 稳定瞄准  |  F 投掷手雷  |  G 集结全军  |  1 / 2 或 Q 切换武器','FIELD TIP · Z aim steadily  |  F throw a grenade  |  G gather the entire army  |  1 / 2 or Q switch weapons'));}
const ACH=[['first','First Victory','Win a wave'],['marksman','Marksman','Score 25 precision hits'],['defender','Defender','Reach wave 10'],['artillery','Thunder Crew','Fire 10 mortar salvos'],['veteran','Veteran','Defeat 250 enemies'],['arsenal','Full Arsenal','Reload 50 times'],['hardwin','Hard Won','Win on Hard difficulty']];
const progress=()=>{try{return JSON.parse(localStorage.fieldAch||'{}')}catch(e){return {}}};
let AP=Object.assign({kills:0,precision:0,mortars:0,reloads:0,got:[],won:false,normalWin:false,hardWin:false},progress());
let achDirty=0;const saveAch=()=>{achDirty=1};setInterval(()=>{if(achDirty){achDirty=0;try{localStorage.fieldAch=JSON.stringify(AP)}catch(e){}}},2000);
function award(k){if(!AP.got.includes(k)){AP.got.push(k);saveAch();if(S)say('ACHIEVEMENT UNLOCKED · '+ACH.find(a=>a[0]===k)[1])}}
function achProgress(k){return ({first:[AP.won?1:0,1],marksman:[AP.precision,25],defender:[Math.min(10,S?.w||0),10],artillery:[AP.mortars,10],veteran:[AP.kills,250],arsenal:[AP.reloads,50],hardwin:[AP.hardWin?1:0,1]})[k]||[0,1]}
function refreshAch(){let el=$('achList');if(!el)return;el.innerHTML='';let icons=['⚑','✦','🛡','✹','★','⚙','♜'];ACH.forEach(([k,n,d],i)=>{let ok=AP.got.includes(k),[v,max]=achProgress(k),card=document.createElement('article');card.className='ach-card'+(ok?' unlocked':'');let medal=document.createElement('div');medal.className='ach-medal';medal.textContent=ok?(icons[i]||"★"):'🔒';let info=document.createElement('div'),name=document.createElement('div'),desc=document.createElement('div'),state=document.createElement('div');name.className='ach-name';name.textContent=n;desc.className='ach-desc';desc.textContent=d;state.className='ach-state';state.textContent=ok?'MEDAL EARNED':'PROGRESS  '+Math.min(v,max)+' / '+max;info.append(name,desc,state);card.append(medal,info);el.append(card)});let pct=AP.got.length/ACH.length*100;let total=document.querySelector('#achPanel .ach-total');if(total){total.querySelector('strong').textContent=AP.got.length+' / '+ACH.length;total.querySelector('.ach-track i').style.width=pct+'%'}$('achHint').textContent=AP.got.length===ACH.length?'ALL MEDALS SECURED':'Field medals: '+(ACH.length-AP.got.length)+' remaining.'}
function gateModes(){let df=$('df');for(let o of df.options)o.disabled=(o.value==='extreme'&&!AP.hardWin);if(df.selectedOptions[0]?.disabled)df.value='normal'}
$('achBtn').onclick=()=>{$('achPanel').hidden=!$('achPanel').hidden;refreshAch()};

function start(){
 gateModes();if($('df').selectedOptions[0]?.disabled)return;
 A=A||new AudioContext();A.resume();switchMusic('battle');
 const D={normal:[10,1,2,5],hard:[5,25,3,10],extreme:[2.5,50,4,15]}[$('df').value];
 S={difficulty:$('df').value,reloadAnim:0,combo:0,comboT:0,kills:0,mortars:0,reloads:0,name:$('nm').value.trim()||L('无名战士','Unknown soldier'),int:D[0],w:D[1]-1,startWave:D[1],hpStep:D[2],respawnTime:D[3],towerFloor:1,yOff:0,mort:0,aim:false,p:{x:350,h:0,vy:0,hp:200,face:1},al:[],corpses:[],score:0,down:0,healing:0,nades:[],bits:[],smoke:[],holes:[],pow:null,look:1,prim:0,side:6,thr:0,tn:[8,8,8,8,4],mineT:0,burst:0,
rcd:0,steady:1,weather:'',zones:[],stains:[],mines:[],laid:0,clock:0,night:false,rain:false,wt:50,blind:0,packs:[],heat:0,hot:false,follow:false,en:[],shots:[],fx:[],gun:0,ammo:GUNS.map(g=>g.mag),res:[45,250,36,56,54,144,64,600,30,0,35],nade:3,cd:0,rl:0,sh:{base:0,front:0},load:{base:false,front:false,mortar:false},flies:[],gcd:{},g:4,use:null,cap:100,t:0,age:0,wind:0,cam:420,z:1,roll:{},msg:'',mt:0,tutorial:{gun:0,cannon:0,nearCannon:false}};
 S.ec=1;S.dm=1;on=true;paused=false;$('m').hidden=true;$('start').hidden=true;$('end').hidden=true;wave();tutorialGun();mark()}
const ZH=[[/^Wave 200/,'最后防线'],[/defeated/,'敌军已击退'],[/^Wave/,'敌军来袭'],[/Headshot|HEADSHOT/,'爆头'],[/CRIT/i,'暴击'],[/overheat/i,'机枪过热'],[/Rain/,'下雨'],[/Sky/,'天晴'],[/Rest/,'休息中'],[/^Weapon:/,'更换武器'],[/^Throwable/,'更换投掷物'],[/reloaded/,'全部装填完毕'],[/restock|pack/i,'弹药补给'],[/Wounded/,'负伤返回'],[/Back in/,'重返战场'],[/^Aim/,'瞄准'],[/Arms|breath/,'手臂疲劳'],[/follow/,'机枪手跟我来'],[/hold position/,'机枪手坚守'],[/Sniper pos/,'狙击位'],[/Machine-gun/,'机枪位'],[/Mortar/,'迫击炮齐射'],[/Swap/,'请回基地换枪'],[/Rocket/,'火箭装填中']];
function say(t){let z=ZH.find(a=>a[0].test(t));S.msg=LANG==='zh'?(z&&!/[一-龥]/.test(t)?z[1]:t):t.replace(/[\u4e00-\u9fa5]+\s*·?\s*/g,'').trim();S.mt=3}
const unit=(type,X,hp)=>({type,x:X,hp,max:hp,cd:1+R(),k:rnd(),tcd:6+R()*14,left:2,stun:0,sc:.9+R()*.2,v:R()*3|0,fall:R()*3|0});
function mk(t,X){return unit(t,X,t=='shield'?300:t=='rocket'?150:t=='sharpshooter'?110:100)}
function wave(){
 if(S.w>=221){S.w=222;return arrive('held')}
 S.w++;S.laid=0;if(S.w%5==0)for(let a of S.al)a.load=2;S.age=0;S.t=0;S.rest=false;S.wind=Math.round(R()*80-40);
 let w=S.w,n=w<200?Math.min(6+(w/7|0),33):(33+w-200);
 if(w>=90){let c=unit('car',END+200,300+(w-S.startWave)*S.hpStep);c.patrolDir=-1;S.en.push(c)}
 n=Math.round(n*S.ec);
 let tankChance=w>=200?1:w>=195?.50:w>=180?.33:w>=150?.20:w>=100?.05:0;
 if(tankChance&&R()<tankChance){let tk=unit('tank',END+160,500+(w-S.startWave)*S.hpStep);tk.gunnerHp=100;tk.mgCd=1.2;tk.aim=-.25;tk.patrolDir=-1;S.en.push(tk)}
 let truckChance=w>=180?.45:w>=140?.30:w>=100?.18:0;
 if(truckChance&&R()<truckChance){let tr=unit('truck',END+240,240+(w-S.startWave)*S.hpStep);tr.wheels=4;tr.wheelHp=45;tr.cargo=5;tr.patrolDir=-1;S.en.push(tr)}

 const pick=(pool)=>{let sum=pool.reduce((a,b)=>a+b[1],0),v=R()*sum;for(let[t,wt]of pool)if((v-=wt)<=0)return t;return pool[0][0]};
 const enPool=[['rifle',28],['pistol',12],w>=15&&['mg',16],w>=25&&['nade',11],w>=40&&['horn',7],w>=50&&['medic',7],w>=60&&['rocket',7],w>=70&&['bomb',7],w>=80&&['shield',8]].filter(Boolean);
 for(let i=0;i<n;i++){let t=pick(enPool),k=R();let e=unit(t,END+i*40,(t=='shield'?300:Math.round(120-40*k))+(w-S.startWave)*S.hpStep);e.spd=t=='shield'?.72:.7+.7*k;e.role=t=='shield'?'push':(R()<.25?'push':'flag');e.anchor=HILL+(R()-.5)*240;e.patrolDir=R()<.5?-1:1;S.en.push(e)}
 const alPool=[['rifle',24],['sharpshooter',15],['mg',14],['medic',13],['shield',12],['horn',11],['rocket',6],['ammo',5]];
 if(w%5==1||!S.al.length){let k=Math.min(4,2+(w/25|0));for(let i=0;i<k&&S.al.length<20;i++)S.al.push(mk(pick(alPool),[60,170,280][i%3]+R()*40))}
 if(!S.al.some(a=>a.type=='engineer')&&S.al.length<20)S.al.push(mk('engineer',BASE+40));
 say(w==200?'Wave 200: the last stand begins':'Wave '+w);
 if(S.wlen>0)S.wlen--;else{S.weather='';if(R()<.15){S.weather=['rain','snow','hot'][R()*3|0];S.wlen=1;say({rain:'Rain 下雨',snow:'Snow 下雪',hot:'Hot day 酷暑'}[S.weather])}}S.rain=S.weather=='rain';
 for(let[k,a,b,c]of[['a',150,174,.001],['b',175,199,.002]])if(w>=a&&w<=b&&!S.roll[k]){S.roll[k]=1;if(!['extreme','demon'].includes(S.difficulty)&&R()<c)arrive('early')}}
function arrive(how){
 let s=S;if(s.arr)return;let left=Math.max(0,Math.min(END-960,HILL-520));
 s.arr={how,t:0,left,cmd:left-60,troops:[],horn:false};
 s.shots=[];s.nades=[];s.zones=[];s.flies=[];s.pow=null;s.use=null;s.aim=false;s.blind=0;s.rest=false;s.p.h=0;mouse.d=false;keys={};
 for(let col=0;col<52;col++)for(let row=0;row<6;row++)s.arr.troops.push({type:'mg',v:(col+row)%3,sc:[.75,.85,.95,1,1.08,1.16][row],row,x:left-150-col*30-(row%2)*14-R()*8,walk:true,flash:0,cd:R()*.05});
 switchMusic('ending');$('arm').hidden=true}
function horn(){let v=$('vol').value/10*.12;if(!A||!v)return;for(let[f,d]of[[196,0],[262,450],[392,900]])setTimeout(()=>{tone(f,1.4,v*1.6,'sawtooth');tone(f*1.5,1.4,v*.7,'square')},d)}
function playBugle(friend){let v=$('vol').value/10*.11;if(!A||!v)return;const notes=friend?[[523,0,.16],[659,170,.16],[784,340,.18],[1047,530,.42]]:[[392,0,.18],[494,190,.18],[587,380,.22],[494,610,.16],[392,780,.36]];for(let[f,d,len]of notes)setTimeout(()=>{tone(f,len,v*1.35,'sawtooth');tone(f*2,len,v*.35,'triangle')},d)}
function march(dt){
 let s=S,a=s.arr;a.t+=dt;
 if(a.t>2.5){if(!a.horn){a.horn=true;horn()}a.cmd=Math.min(a.left+1000,a.cmd+100*dt)}
 for(let u of a.troops){u.flash-=dt;if(a.t<4)continue;u.walk=u.x<a.left+940;if(u.walk)u.x+=100*dt;u.cd-=dt;
  if(u.cd<0&&u.x>a.left-40&&u.x<a.left+1000&&s.en.length){let e=s.en[R()*s.en.length|0];if(e.x>u.x&&e.x<a.left+1100){u.cd=0.05;u.flash=.04;e.hp-=100;e.hit=.18;if(once('army',.09))beep(130,.05)}}}
 for(let e of s.en){e.walk=false;e.flash=0;e.hit-=dt;if(e.hp<=0)s.corpses.push({x:e.x,side:-1,t:10,v:e.v,fall:e.fall})}
 s.en=s.en.filter(e=>e.hp>0);for(let u of s.al){u.walk=false;u.flash=0;u.stun=0}
 for(let c of s.corpses){c.t-=dt;if(c.h>0){c.vy-=900*dt;c.x+=c.vx*dt;c.h=Math.max(0,c.h+c.vy*dt)}}
 s.corpses=s.corpses.filter(c=>c.t>0).slice(-60);
 s.shots=[];s.fx=[];s.bits=[];s.smoke=[];
 if(a.t>=16){s.en=[];finish(a.how)}}
function army(){
 let a=S.arr;for(let u of a.troops.slice().sort((m,n)=>m.row-n.row))if(u.x>a.left-60&&u.x<a.left+1020)man(u.x,gy(u.x)+[-30,-16,0,16,36,58][u.row],u,1);
 if(a.t>2.5){let X=a.cmd,y=gy(X)+10;flag(X-14,y,120);x.save();x.translate(X,y);x.scale(1.4,1.4);man(0,0,{type:'pistol',v:1,walk:X<a.left+1000},1);box(-11,-66,24,6,'#8c1d1d',3);box(-9,-62,23,3,'#e5b44d');x.restore();x.fillStyle='#ffd27c';x.font='bold 15px serif';x.textAlign='center';x.fillText(L('指挥官','Commander'),X,y-128);x.textAlign='left'}}
function caption(){
 let a=S.arr,m=a.t<2.5?(a.how=='sacrifice'?['你倒下了……','You have fallen...']:['战场忽然安静了……','The battlefield falls quiet...']):a.t<5?['指挥官到了','The commander appears']:a.t<10?['主力部队！','THE MAIN FORCE IS HERE']:['全线推进！','Advance!'];
 x.textAlign='center';x.fillStyle='#fff';x.font='bold 28px serif';x.fillText(L(m[0],m[1]),480,82);x.font='12px serif';x.fillText(L('Enter 跳过','Press Enter to skip'),480,438);x.textAlign='left'}
let EP=null;
const EPLEN=7;
function epilogue(how){
 let lost=how=='dead'||how=='lost',name=S.name=='Unknown soldier'?'':S.name;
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
function sky(a,b,ground){let g=x.createLinearGradient(0,0,0,450);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-40,-40,1040,530);x.fillStyle=ground;x.fillRect(-40,340,1040,150)}
function intro(){
 const art=['industry','unit731','bridge','ruins','flee_family','attack','hold'],zh=[['1930年：工业化后的日本，军国主义势力抬头，','企图夺取更多的土地和资源。'],['1931年起，日军侵占东北。1932年，平顶山村民遭到屠杀。','1936年起，731部队开始用活人做实验。'],['1937年7月，日本发动全面侵华战争。'],['7月底，日军轰炸天津。','你的家人，除了妻子和孩子，全部遇难。'],['妻子背着年幼的儿子，逃了出去。','为了不让他们再落入敌手，你必须守住。'],['8月，淞沪会战爆发。','中国军队奉命死守上海。'],['你的部队奉命坚守阵地。援军已经请求，但尚未抵达。','守住阵地。']],
 en=[['1930: Japan has industrialised, and its militarists are gaining power.','They want more land and resources.'],['From 1931 Japan seized Manchuria. In 1932 its troops massacred the villagers of Pingdingshan.','From 1936, Unit 731 experimented on living people.'],['July 1937: Japan launches a full-scale invasion of China.'],['Late July: Japan bombs Tianjin.','Everyone in your family is killed, except your wife and child.'],['Your wife escaped, carrying your little son on her back.','You must hold, so the enemy never reaches them.'],['August: the Battle of Shanghai begins.','Chinese soldiers are ordered to defend the city.'],['Your unit must hold its position. Reinforcements have been requested, but have not arrived.','HOLD THE LINE.']];
 EP={i:0,t:0,done:start,slides:art.map((a,i)=>[a,zh[i],en[i]])};$('m').hidden=true;cv.style.cursor='pointer';switchMusic('ending')}
function plane(X,Y){oval(X,Y,34,6,'#1c100b');box(X-8,Y-3,14,24,'#1c100b');box(X+22,Y-16,8,16,'#1c100b')}
function troops(list,k=1.4){list.forEach(([X,Y,type,side,walk],i)=>{x.save();x.translate(X,Y);x.scale(k*(side||1),k);man(0,0,{type,v:i%3,walk},1);x.restore()})}
function star(X,Y,r){x.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,q=i%2?r*.42:r;x.lineTo(X+q*Math.cos(a),Y+q*Math.sin(a))}x.closePath();x.fillStyle='#ffde00';x.fill()}
function scene2(kind,t){
 const boomfx=(X,Y,n)=>{let k=(t*.7+n*.37)%1;x.globalAlpha=1-k;oval(X,Y-k*30,10+k*34,8+k*30,'#ff9a2a');oval(X,Y-k*42,6+k*16,5+k*14,'#ffd860');x.globalAlpha=1};
 if(kind=='lost'){sky('#260d09','#a9431f','#21130f');for(let i=0;i<9;i++){let X=i*125-25,h=105+(i*47)%120;box(X,350-h,82,h,'#32150f',0);box(X+12,350-h-9,38,10,'#1d0c09',0);for(let j=0;j<3;j++)box(X+12+j*22,350-h+24,9,15,'#160b08',0);}
  for(let i=0;i<16;i++)oval((i*73+t*8)%1000,90+(i*43)%220,22+i%4*7,12+i%3*6,'#1b100d66');
  for(let i=0;i<18;i++)oval(80+i*47,385+i%2*8,25,12,i%2?'#70533a':'#8a6946');
  // The flag hangs low over an abandoned line; no reinforcements appear.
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
  // Peaceful dawn sky, distant hills, and a memorial cemetery.
  sky('#4b79a1','#f3d5a5','#496e38');
  x.fillStyle='#5c7658';x.beginPath();x.moveTo(-40,340);for(let i=-40;i<=1000;i+=50)x.lineTo(i,235+22*Math.sin(i/130)+10*Math.cos(i/55));x.lineTo(1000,340);x.fill();
  x.fillStyle='#4b6647';x.beginPath();x.moveTo(-40,340);for(let i=-40;i<=1000;i+=40)x.lineTo(i,268+16*Math.cos(i/110)+8*Math.sin(i/45));x.lineTo(1000,340);x.fill();
  for(let i=0;i<12;i++){let X=25+i*82,Y=302+(i%3)*18;box(X,Y-48,38,50,'#a8a89e',4);box(X-4,Y,46,8,'#777b76',2);star(X+19,Y-36,5);if(i%3===0){x.fillStyle='#2c2b26';x.font='bold 10px "Noto Sans SC",sans-serif';x.textAlign='center';ft(['王明','李国强','赵志远','周建华'][i/3|0],X+19,Y-14)}}
  // Main family grave: clean engraved lettering using un-stroked ft().
  box(182,174,158,206,'#d8d4c8',15);box(168,372,186,18,'#777c76',4);star(261,202,12);
  x.textAlign='center';x.fillStyle='#1f1d18';x.font='bold 20px "Noto Sans SC",sans-serif';ft(EP.name||'无名战士',261,248,142);x.font='bold 13px "Noto Sans SC",sans-serif';x.fillStyle='#4a3c28';ft(EP.name?'抗日将士 · HERO':'UNKNOWN SOLDIER',261,276,142);x.fillStyle='#1f1d18';x.font='bold 18px "Noto Sans SC",sans-serif';ft(EP.years,261,322,142);x.textAlign='left';
  // Wife's grave beside his.
  box(365,224,108,152,'#cfccc0',12);box(354,370,130,16,'#777c76',4);star(419,248,9);x.textAlign='center';x.fillStyle='#1f1d18';x.font='bold 15px "Noto Sans SC",sans-serif';ft('陈燕',419,290);x.font='bold 11px "Noto Sans SC",sans-serif';x.fillStyle='#4a3c28';ft('CHEN YAN',419,312);x.fillStyle='#1f1d18';x.font='bold 14px "Noto Sans SC",sans-serif';ft('1916 – 1998',419,342);x.textAlign='left';
  // Flowers at the base of both stones.
  for(let i=0;i<15;i++){let X=178+i*19,Y=391-(i%3)*4;limb([[X,Y+8],[X,Y-2]],2,'#356b35');oval(X,Y-3,4,4,i%2?'#fff5df':'#e9c94a')}
  // Descendants stand respectfully by the graves.
  person(570,405,2.05,'#2f4a6a','#23282e',1);person(635,405,1.45,'#c4492e','#2f3a55',1);
  limb([[583,332],[602,345]],5,'#e0ac7c');limb([[602,345],[612,348]],4,'#e0ac7c');
  person(720,405,2.0,'#7a5a8a','#3a2f40',1,'#1c100b',1);
  person(815,405,2.0,'#5a5a52','#33302c',1,'#d8d8d8');limb([[795,330],[784,390]],4,'#6e4423');
  person(885,405,1.85,'#8a4a52','#3a3034',1,'#cfcfcf',1);
  x.fillStyle='#fff3d1';x.font='bold 11px serif';x.textAlign='center';x.fillText(L('英烈长存','IN HONOUR OF THE FALLEN'),480,438);x.textAlign='left';
 }else{sky('#7fb8e8','#f6d9b0','#4f7a3a');} }
function bubble(a,zh,en,X,Y){if(a<=0)return;x.globalAlpha=Math.min(1,a);box(X-185,Y,370,42,'#1a120eee',10);x.textAlign='center';x.fillStyle='#fff';x.font='bold 16px serif';x.fillText(L(zh,en),X,Y+26,350);x.globalAlpha=1}
function drawEpilogue(dt){
 EP.t+=dt;let last=EP.i==EP.slides.length-1;if(!last&&EP.t>EPLEN){EP.i++;EP.t=0;last=EP.i==EP.slides.length-1}
 let[kind,zh,en]=EP.slides[EP.i],t=EP.t,k=1+Math.min(t,9)*.008,lines=LANG==='zh'?zh:en;
 x.setTransform(1,0,0,1,0,0);x.save();x.translate(480,225);x.scale(k,k);x.translate(-480,-225);scene2(kind,t);x.restore();
 let bannerH=kind=='grave'?58:Math.max(76,28+lines.length*26);
 x.fillStyle=kind=='grave'?'#0007':'#000b';x.fillRect(0,0,960,bannerH);x.textAlign='center';x.fillStyle='#fff';
 lines.forEach((l,i)=>{x.font='bold '+(i?18:22)+'px serif';x.fillText(l,480,32+i*26,920)});
 if(kind=='grave'){bubble(t-2,'爸爸：“这是你的太爷爷。”','Dad: "This is your great-grandfather."',260,86);bubble(t-5,'爷爷：“他是个英雄。”','Grandpa: "He was a hero."',700,148)}
 x.font='12px serif';x.fillStyle='#fff';if(kind!='grave'||t>8)x.fillText(last?(EP.done?L('点击开始','Click to start'):L('点击结束','Click to finish')):L('点击继续 · Esc 跳过','Click to continue · Esc to skip'),480,438);x.textAlign='left';
 let fade=Math.max(1-t/1.4,last?0:(t-(EPLEN-1.2))/1.2);if(fade>0){x.fillStyle=`rgba(0,0,0,${Math.min(1,fade)})`;x.fillRect(0,0,960,450)}}
function finish(how){
 if(!on)return;on=false;switchMusic('ending');if((how=='held'||how=='early')){AP.won=true;if(S.difficulty=='normal')AP.normalWin=true;if(S.difficulty=='hard'){AP.hardWin=true;award('hardwin')}award('first');if(S.w>=10)award('defender')}saveAch();gateModes();$('arm').hidden=true;let s=S,e=$('end');e.hidden=true;$('m').hidden=true;$('res').hidden=true;e.textContent='';
 const add=(tag,t)=>{let n=document.createElement(tag);n.textContent=t;e.append(n)};
 if(how=='dead'||how=='lost'){add('h1',L('上海，沦陷','SHANGHAI HAS FALLEN'));add('p',L('援军从未抵达。','The reinforcements never came.'));add('p',L('没有人知道你的名字。','No one will remember your name.'))}
 else if(how=='sacrifice'){add('h1',L('援军终于抵达，但你已经牺牲。','THEY ARRIVED, BUT YOU DIED.'));add('p',L('你已尽全力守住防线。','You defended the line for as long as you could.'));add('p',L('当援军终于到来时，你的战斗已经结束。','When the reinforcements finally arrived, your battle was already over.'));add('p',L('你的牺牲不会被遗忘。','Your sacrifice will not be forgotten.'))}
 else{add('h1',L('主力部队终于抵达！','THE MAIN REINFORCEMENTS HAVE ARRIVED!'));add('p',L('你们守住了阵地。','YOU HELD THE LINE.'));add('p',L('援军接管了防线。','The reinforcements have taken over.'));add('p',L('1945年8月15日，日本宣布投降。','Japan announces its surrender.'))}
 add('p',s.name+' · '+({normal:L('普通','Normal'),hard:L('困难','Hard'),extreme:L('极限','Extreme')})[s.difficulty]+' · '+L('第 '+s.w+' 波','Wave '+s.w));
 let b=document.createElement('button');b.textContent=L('再玩一次','Play again');b.onclick=()=>{e.hidden=true;$('start').hidden=false;switchMusic('ending')};e.append(b);epilogue(how);if(EP)EP.endScreen=true}
const vary=d=>d+(R()*5|0)-2;
const enemyDamage=d=>d*S.dm+Math.max(0,(S.w-S.startWave)*S.hpStep*.75);
const power=()=>1+(S.w-S.startWave)*S.hpStep*.00058;
const hornBuff=(u,list)=>list.some(h=>h.type=='horn'&&h.hornT>0&&Math.abs(h.x-u.x)<260)||(list===S.al&&S.pHornT>0&&Math.abs(S.p.x-u.x)<280);
function hurt(e,d,explosive=false){d=vary(d);if(e.type!='tank'&&e.type!='truck'&&covered(e.x))d*=.7+R()*.1;if(e.type=='tank')d*=explosive?1.75:.75;if(e.type=='truck')d*=explosive?1.8:(e.frontHit?.55:1);if(e.type=='shield'&&!e.walk)d*=.9;if(hornBuff(e,S.en.includes(e)?S.en:S.al))d*=.9;if(e.type=='shield'&&R()<Math.min(.85,.35+d/300)){d*=.3;e.block=.25;tone(1400,.08,(+$('vol').value/10)*.08+.001,'square',700)}let before=e.hp;e.hp-=d;e.hit=.18;hitSound();for(let i=0;i<7;i++)S.bits.push({x:e.x,y:gy(e.x)-32,vx:(R()-.5)*180,vy:-R()*150,t:.42,c:e.type=='tank'?'#888':i%2?'#b51f2a':'#e14b3f'});if(before>0&&e.hp<=0&&S.en.includes(e)){S.kills++;AP.kills++;S.comboT=2.1;S.combo++;if(S.combo>=2)S.comboPop='INSTANT KILL ×'+S.combo+' · '+S.combo+'连杀';if(AP.kills>=250)award('veteran');saveAch()}}
function bleed(X,n){for(let i=0;i<n;i++)S.bits.push({x:X,y:gy(X)-20-R()*24,vx:(R()-.5)*190,vy:-R()*170,t:.45,c:R()<.5?'#ffd36a':'#c17a38'});}
function ouch(d){if(S.down>0)return;bleed(S.p.x,7);S.p.hp-=d*(covered(S.p.x)?.7+R()*.1:1)*(hornBuff(S.p,S.al)?.9:1);hitSound()}
function blast(X,r,d,list,f=.8,vehMult=1){S.fx.push({x:X,y:gy(X),t:.4,r:90});
 for(let i=0;i<22;i++)S.bits.push({x:X,y:gy(X)-4,vx:(R()-.5)*260,vy:-80-R()*300,t:.9});
 for(let i=0;i<9;i++)S.smoke.push({x:X+(R()-.5)*r,y:gy(X)-R()*30,t:3+R(),r:10+R()*14});S.holes.push({x:X,r:r*.4});if(S.holes.length>30)S.holes.shift();for(let e of list){let q=Math.abs(e.x-X),veh=e.type=='car'||e.type=='tank'||e.type=='truck';
if(q<r*1.6&&!veh){let k=(1-q/(r*1.6))*f*(covered(e.x)?.5:1)*(e.stun>0?1.4:1)*(e.choke?1.25:1),dir=e.x<X?-1:1;e.vk=dir*k*300;e.bt=.15;e.fvx=dir*k*430;e.fvy=k*420}if(q<r)hurt(e,d*(veh?vehMult:1),true)}if(list===S.al&&Math.abs(S.p.x-X)<r*1.6){S.pdir=S.p.x<X?-1:1;S.pbt=.15}beep(60,.3)}
const boost=u=>S.al.some(v=>v!==u&&v.type=='ammo'&&Math.abs(v.x-u.x)<170)?1.05:1;
const ff=()=>.2+R()*.2;
const slow=(X,f)=>{let z=S.zones.find(z=>Math.abs(z.x-X)<(z.radius||120));return (z?(z.slow??1-(1-f)*1.15):1)*(S.weather?.95:1)};
const boom=X=>{let crit=R()<.1;if(crit)say('CANNON CRITICAL!');blast(X,110,300*(crit?1.05+R()*.05:1)*power()*boost(S.p),S.en,1);for(let a of S.al)if(Math.abs(a.x-X)<110)hurt(a,200*ff());if(Math.abs(S.p.x-X)<110)ouch(200*ff())};
const G=900,rnd=()=>{let r=R();return r<.5?0:r<.6667?1:r<.8333?2:3};
function lob(x0,y0,X,list,d,fuse=2,T=.8){S.nades.push({x:x0,y:y0,vx:(X-x0)/T,vy:(gy(X)-5-y0-.5*G*T*T)/T,list,d,fuse,kind:0,t:0})}
function rocket(x0,X,list){let y0=gy(x0)-46,T=Math.abs(X-x0)/480+.15;S.nades.push({x:x0,y:y0,vx:(X-x0)/T,vy:(gy(X)-25-y0-210*T*T)/T,g:420,list,d:150,fuse:4,kind:0,t:0,rk:1,big:1});beep(80,.5)}
function fly(n,dt){if((n.t+=dt)<0)return false;n.vy+=(n.g||(n.rk?60:G))*dt;n.x+=n.vx*dt;n.y+=n.vy*dt;
 if(n.rk)S.smoke.push({x:n.x-n.vx*.03,y:n.y,t:1.2,r:4});
 if(n.y>=gy(n.x)-4){if(n.rk||n.big)return true;n.y=gy(n.x)-4;let m=(gy(n.x+4)-gy(n.x-4))/8;
  if(n.vy>140){n.vy*=-.3;n.vx*=.65}else n.vy=0;n.vx+=G*m/(1+m*m)*dt;n.vx*=1-1.2*dt}
 if(n.rk&&(n.list=='en'?S.en:S.al.concat(S.p)).some(u=>Math.abs(u.x-n.x)<16&&n.y>gy(u.x)-60))return true;
 return n.t>=n.fuse}
function pop(n){let s=S,p=s.p;
 if(n.kind==2){s.zones.push({x:n.x,t:s.night?13:10,kind:'smoke',radius:130});return}
 if(n.kind==3){s.zones.push({x:n.x,t:7,kind:'flame',radius:120,slow:.8,tick:0});return}
 if(n.kind==1){let dur=(s.night?5.0:3.5),near=u=>Math.abs(u.x-n.x)<145,own=.2+R()*.2;
  for(let u of s.en)if(near(u))u.stun=n.list=='en'?dur:dur*own;
  for(let u of s.al)if(near(u))u.stun=n.list=='al'?dur:dur*own;
  if(near(p)&&!(s.down>0))s.blind=n.list=='al'?dur*.8:dur*own;s.fx.push({x:n.x,y:n.y,t:.25,r:8});beep(250,.3);return}
 let crit=(!n.big||n.me)&&R()<.1,d=n.d*(crit?1.05+R()*.05:1)*(n.me?power()*boost(s.p):1);if(crit&&n.me)say('GRENADE CRITICAL!');
 blast(n.x,n.big?75:65,d,n.list=='en'?s.en:s.al,n.rk?.65:n.big?.8:.45);let f=d*ff();
 if(n.list=='en'){if(n.me||n.rk)for(let a of s.al)if(Math.abs(a.x-n.x)<55)hurt(a,f);if(n.me&&Math.abs(p.x-n.x)<55)ouch(f)}
 else if(Math.abs(p.x-n.x)<60)ouch(d)}
function casing(X,Y,f){S.bits.push({x:X,y:Y,vx:-f*(65+R()*95),vy:-125-R()*115,t:1.8,c:'#d99a32',k:1,case:1})}
const nadeAt=n=>{let k=Math.max(0,Math.min(1,n.t/.8));return[n.x0+(n.X-n.x0)*k,n.y0+(gy(n.X)-5-n.y0)*k-(n.h||520)*k*(1-k)]};
const EQUIP=[.25,.4,.8,.1,.1,.1,.1,.25,1,.15,.45];
function equip(i){let s=S;if(i==s.gun)return;s.gcd[s.gun]=s.cd;s.gun=i;s.cd=Math.max(EQUIP[i],s.gcd[i]||0);s.burst=0;s.rl=0;s.reloadAnim=0;tutorialGun()}
function reload(){let i=S.gun;if(!S.use&&!S.rl&&S.res[i]&&S.ammo[i]<GUNS[i].mag){S.rl=1.2;S.reloadAnim=1.2;AP.reloads++;if(AP.reloads>=50)award('arsenal');saveAch();beep(200)}}
function trace(x0,y0,dx,dy,len){let segs=[],X=x0,Y=y0,sx=x0,sy=y0,done=0,b=0;
 for(;done<len;done+=8){X+=dx*8;Y+=dy*8;if(Y>gy(X)){X-=dx*8;Y-=dy*8;segs.push([sx,sy,X,Y]);if(b++)return segs;
   let m=(gy(X+4)-gy(X-4))/8,q=Math.hypot(m,1),nx=-m/q,ny=1/q,k=2*(dx*nx+dy*ny);dx-=k*nx;dy-=k*ny;sx=X;sy=Y;len=done+220;S.fx.push({x:X,y:Y,t:.15,r:4})}}
 segs.push([sx,sy,X,Y]);return segs}
const sway=()=>S.aim?0:Math.sin(performance.now()/420)*.018+Math.sin(performance.now()/270)*.009;
function shoot(){
 if(S.down>0)return;
 let s=S,p=s.p,mg=s.use=='mg'||s.use=='tower'&&p.h<150,sn=s.use=='tower'&&!mg,lsn=!s.use&&s.gun==10,g=GUNS[s.gun],auto=mg||!s.use&&(s.gun==1||s.gun==7);
 if(s.cd>0||mg&&s.hot||s.use&&!mg&&!sn||!s.use&&s.rl)return;
 if(!s.use&&s.gun==9){if(!s.ammo[9])return say('War horn broken! Restock at base');s.ammo[9]--;s.cd=6;s.pHornT=10;playBugle(true);if(!s.ammo[9]){s.fx.push({x:p.x+p.face*22,y:gy(p.x)-p.h-50,t:.25,r:10});for(let i=0;i<10;i++)s.bits.push({x:p.x+p.face*22,y:gy(p.x)-p.h-50,vx:(R()-.5)*180,vy:-80-R()*140,t:.6,c:'#f0c050',k:1});beep(160,.2);say('War horn broke! Restock at base')}else say('War horn: +10% DMG & DEF! ('+s.ammo[9]+' left)');return}
 if(!s.use&&s.gun==8){if(!s.ammo[8])return reload();s.ammo[8]--;s.cd=g.cd;s.flash=.14;
   p.face=s.use=='tower'?1:(mouse.x<p.x?-1:1);let ox=p.x+p.face*26,oy=gy(p.x)-p.h-46,aimX=s.use=='tower'?Math.max(mouse.x,ox+1):mouse.x,a=Math.atan2(mouse.y-oy,aimX-ox)+sway(),v=Math.max(350,Math.min(800,Math.hypot(aimX-ox,mouse.y-oy)*1.2));if(s.use=='tower')a=Math.max(-Math.PI/2,Math.min(Math.PI/2,a));
   s.nades.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,list:'en',d:g.dmg,fuse:4,kind:0,t:0,rk:1,big:1,g:420,me:1});beep(80,.5);return}
 if(!s.use&&s.gun==2){if(!s.ammo[2])return reload();s.ammo[2]-=2;s.cd=g.cd;s.flash=.1;beep(55,.35);
  p.face=s.use=='tower'?1:(mouse.x<p.x?-1:1);let dist=Math.max(100,Math.min(600,Math.abs(mouse.x-p.x)+sway()+(s.rain?(R()-.5)*.025:0)*900)),X=p.x+p.face*dist;for(let o of[-30,30]){lob(p.x+p.face*30,gy(p.x)-p.h-36,X+p.face*o,'en',g.dmg,1.8);S.nades[S.nades.length-1].me=1}return}
 if(!s.use){if(!s.ammo[s.gun])return reload();s.ammo[s.gun]--}
 if(mg&&(s.heat+=s.weather=='hot'?4.9:3.5)>=100){s.hot=true;say('Machine gun overheated')}
 s.cd=mg?.13:sn?3:g.cd;if(!s.use&&s.gun==5){s.burst=(s.burst||3)-1;if(s.burst)s.cd=.07}if(sn||lsn){beep(45,.9);tone(140,1.3,$('vol').value/60+.001,'sawtooth',30);setTimeout(()=>beep(30,.8),260)}else if(!mg&&s.gun==6){beep(60,.2);tone(180,.18,(+$('vol').value/10)*.1+.001,'square',60)}else if(!mg&&s.gun==7)beep(330,.03);else beep(auto?130:s.gun>=3?220:90);
 let mount=s.use=='tower'||s.use=='mg';p.face=mount?1:(mouse.x<p.x?-1:1);let ox=p.x+p.face*(s.use=='tower'?(sn?56:60):s.use=='mg'?66:34),oy=gy(p.x)-p.h-(s.use=='tower'?14:s.use=='mg'?24:35);s.flash=.07;casing(ox-p.face*(mount?22:6),oy-4,p.face);
 let wSpread=(s.weather=='rain'||s.weather=='snow')?(R()-.5)*.035:0;
 let aimX=mount?Math.max(mouse.x,ox+1):mouse.x,a=Math.atan2(mouse.y-oy,aimX-ox)+(auto&&!s.aim?(R()-.5)*.04:0)+sway()+wSpread;if(mount)a=Math.max(-Math.PI/2,Math.min(Math.PI/2,a));let used=new Set(),mult=1;
 for(let[x0,y0,X,Y]of trace(ox,oy,Math.cos(a),Math.sin(a),(sn||lsn)?2000:900)){
  let L=Math.hypot(X-x0,Y-y0)||1,dx=(X-x0)/L,dy=(Y-y0)/L,hits=[];
  for(let e of s.en)if(!used.has(e)){
   let gx=-(e.face||-1)*4,boxes=e.type=='tank'?(e.gunnerHp>0?[[86,9,1,1,gx],[68,12,0,1,gx],[26,26,0,0,0]]:[[26,26,0,0,0]]):e.type=='truck'?[[12,13,0,2,0],[42,26,0,0,0]]:e.type=='car'?[[28,30,0,0,0]]:(e.cover&&!e.walk?[[42,9,1,0,0],[18,18,0,0,0]]:[[54,10,1,0,0],[23,22,0,0,0]]).map(([a,b,c,g,o])=>[a*(e.sc||1),b,c,g,o]);
   for(let[h,tol,head,isGunner,ox]of boxes){let ex=e.x+(ox||0),ey=gy(e.x)-h,d=(ex-x0)*dx+(ey-y0)*dy;if(d>0&&d<L&&Math.abs((ex-x0)*dy-(ey-y0)*dx)<tol){hits.push({e,d,head,isGunner});break}}}
hits.sort((a,b)=>a.d-b.d);let stop=0;
  for(let h of hits){used.add(h.e);EX.hit(h.e,mg);h.e.snipe=sn||lsn;if(h.head&&!s.use&&!h.isGunner){AP.precision++;if(AP.precision>=25)award('marksman');saveAch()}if(!mg&&s.gun==7&&!s.use)bleed(h.e.x,12);let raw=sn?(h.head?500:250):mg?(h.head?(s.use=='mg'?50:60):(s.use=='mg'?25:30))*(1.01+s.heat/100*.09):(h.head?(g.head||g.dmg):g.dmg),crit=R()<.1,dmg=mult*raw*(crit?1.05+R()*.05:1)*power()*boost(p)*(hornBuff(p,s.al)?1.1:1);
   if(h.isGunner===2){if(h.e.wheels>0){h.e.wheelHp-=dmg;S.bits.push({x:h.e.x+(R()-.5)*60,y:gy(h.e.x)-8,vx:(R()-.5)*140,vy:-120,t:.4,c:'#222'});if(h.e.wheelHp<=0){h.e.wheels--;h.e.wheelHp=45;beep(110,.15);say(h.e.wheels>0?`Truck wheel destroyed! (${h.e.wheels}/4 left)`:'All 4 truck wheels destroyed! Immobilized!')}}else hurt(h.e,dmg*.5,false)}
   else if(h.isGunner){h.e.gunnerHp-=dmg;bleed(h.e.x,8);if(h.e.gunnerHp<=0){h.e.gunnerHp=0;say('Tank gunner eliminated!')}else if(h.head)say('Headshot')}
   else{h.e.frontHit=(h.e.type=='truck'&&dx>0);hurt(h.e,dmg,false);h.e.frontHit=false;if(crit)say(h.head?'CRITICAL HEADSHOT!':'CRITICAL HIT!');else if(h.head)say('Headshot')}
   if(!(sn&&R()<.3)&&!(lsn&&R()<.3)){X=x0+dx*h.d;Y=y0+dy*h.d;stop=1;break}}
  s.shots.push({x:x0,y:y0,X,Y,t:.07,player:true});if(stop)break;mult=.5}}
function toggleAim(){let s=S;if(!s.aim&&s.steady<.3)return say('Catch your breath first');s.aim=!s.aim;say(s.aim?'Aiming: steady':'Aim released')}
function use(){let s=S,p=s.p;if(s.use){s.use=null;return}
 if(Math.abs(p.x-BASE)<60){s.use='bed';p.x=BASE;s.aim=false;say('Resting: E to get up');return}
 for(let[n,X]of[['tower',TOWER],['base',CAN],['mortar',MORT],['front',FRONT],['mg',MG]])if(Math.abs(p.x-X)<45){s.use=n;p.x=X;s.towerFloor=1;s.aim=false;p.h=n=='tower'?135:0;p.vy=0;return}}
function step(dt){
 if(S.arr)return march(dt);
 let s=S,p=s.p,cannon=isC(s.use);
 const nearCannon=!s.use&&(Math.abs(p.x-CAN)<105||Math.abs(p.x-FRONT)<105);
 if(nearCannon&&!s.tutorial.nearCannon&&s.tutorial.cannon<5){s.tutorial.cannon++;showTutorial(L('战场提示 · 你正在火炮旁，按 E 键操控火炮。','FIELD TIP · You are beside a cannon. Press E to enter or operate it.'));}
 s.tutorial.nearCannon=nearCannon;
 if(s.use!='tower')p.h=Math.max(0,p.h+p.vy*dt);
 p.vy=p.h?p.vy-900*dt:Math.max(0,p.vy);
 if(!s.use&&!(s.down>0)&&!(s.mineT>0)){let d=(keys.d?1:0)-(keys.a?1:0),v=(d==(mouse.x<p.x?-1:1)?200:115)*(keys.shift?1.05:1)*slow(p.x,.85)*(.6+.4*Math.max(0,p.hp)/200);p.x=Math.max(30,Math.min(END-200,p.x+d*v*dt))}
s.cd-=dt;s.ncd-=dt;s.pHornT=Math.max(0,(s.pHornT||0)-dt);s.pStab=Math.max(0,(s.pStab||0)-dt);
for(let i in s.gcd) s.gcd[i]-=dt;const eng=X=>s.al.some(a=>a.type=='engineer'&&!a.charge&&Math.abs(a.x-X+34)<30);for(let[k,X]of GUNPOS){if(s.sh[k]<=0)continue;if(s.use!=k)s.load[k]=false;let rate=(eng(X)?1:0)+(s.load[k]?.5:0);if((s.sh[k]-=rate*dt)<=0){s.sh[k]=0;s.load[k]=false}}if(s.use!='mortar'||s.mort<=0)s.load.mortar=false;if(s.mort>0)s.mort=Math.max(0,s.mort-((eng(MORT)?1:0)+(s.load.mortar?2/3:0))*dt);s.clock+=dt;s.blind-=dt;s.night=dark(s.clock)>.5;
 const lim=s.use=='mg'||s.use=='tower'&&s.towerFloor===1||!s.use&&s.gun==1?3:s.use=='tower'?5:4;
 if(s.aim){if((s.steady-=dt/lim)<=0){s.steady=0;s.aim=false;say('Arms tired: aim released')}}else s.steady=Math.min(1,s.steady+dt/6);s.mt-=dt;
 if(s.reloadAnim>0)s.reloadAnim=Math.max(0,s.reloadAnim-dt);if(s.rl&&(s.rl-=dt)<=0){s.rl=0;let i=s.gun,n=Math.min(GUNS[i].mag-s.ammo[i],s.res[i]);s.ammo[i]+=n;s.res[i]-=n}
 $('arm').hidden=!(Math.abs(p.x-BASE)<100&&!s.use);
 const full=[45,250,36,56,54,144,64,600,30,0,35];
 const fullTn=[8,8,8,8,4];
 if(p.x<620&&!(s.down>0)&&(GUNS.some((g,i)=>s.ammo[i]<g.mag||s.res[i]<full[i])||s.tn.some((n,i)=>n<fullTn[i]))){if((s.rs=(s.rs||0)+dt)>=2){s.rs=0;s.res=full;s.tn=fullTn;s.ammo=GUNS.map(g=>g.mag);s.rl=0;s.reloadAnim=0;beep(200);say('Base resupply · all weapons reloaded')}}else s.rs=0;
 if(mouse.d&&!cannon)shoot();
 if(s.mineT>0){if(!(keys.f||keys.keyf)||s.use||s.down>0||s.thr!=4){s.mineT=0}else if((s.mineT-=dt)<=0){s.mineT=0;s.tn[4]=Math.max(0,(s.tn[4]??4)-1);s.mines.push({x:p.x+p.face*18});s.ncd=.4;beep(400,.06);say('地雷 Landmine placed ('+s.tn[4]+' left)')}}
 if(s.pow!=null){if(s.src=='f'?keys.f:mouse.d)s.pow=Math.min(1,s.pow+dt/1.2);else{if(s.src=='f')s.tn[s.thr]=Math.max(0,s.tn[s.thr]-1);else{s.ammo[2]--;s.cd=.5}
   let v=(250+s.pow*520)*.707;s.nades.push({x:p.x+p.face*12,y:gy(p.x)-p.h-44,vx:p.face*v,vy:-v,list:'en',d:110,fuse:2,me:1,t:0,kind:s.src=='f'?s.thr:0});s.pow=null;s.ncd=.25+R()*.25;beep(300,.05)}}
 for(let m of s.mines)if(s.en.some(e=>Math.abs(e.x-m.x)<22)){m.gone=1;blast(m.x,75,165*power(),s.en,1,1.5)}s.mines=s.mines.filter(m=>!m.gone);
 for(let z of s.zones){z.t-=dt;if(z.kind==='flame'){z.tick=(z.tick||0)+dt;if(z.tick>=1){z.tick-=1;for(let e of s.en)if(Math.abs(e.x-z.x)<z.radius)hurt(e,18)}}}
 s.zones=s.zones.filter(z=>z.t>0).slice(-8);
 for(let n of s.nades)if(fly(n,dt)){n.done=1;pop(n)}
 s.nades=s.nades.filter(n=>!n.done);s.flash-=dt;for(let u of s.en.concat(s.al))u.flash-=dt;
 for(let b of s.bits){b.t-=dt;b.vy+=800*dt;b.x+=b.vx*dt;b.y=Math.min(gy(b.x),b.y+b.vy*dt)}
 for(let m of s.smoke){m.t-=dt;m.y-=12*dt;m.x+=s.wind*.2*dt;m.r+=7*dt}
 s.bits=s.bits.filter(b=>b.t>0).slice(-180);s.smoke=s.smoke.filter(m=>m.t>0).slice(-90);
 if(s.cd<-.15)s.heat=Math.max(0,s.heat-22*dt);if(s.heat<30)s.hot=false;
 const me={x:p.x,me:1};
 const near=(u,list)=>list.reduce((b,v)=>!b||Math.abs(v.x-u.x)<Math.abs(b.x-u.x)?v:b,null);
 const clearShot=(x0,y0,x1,y1)=>{let n=Math.max(2,Math.ceil(Math.abs(x1-x0)/8));for(let j=1;j<n;j++){let k=j/n;if(y0+(y1-y0)*k>gy(x0+(x1-x0)*k)-3)return false}return true};
 const fire=(u,t,foes,friend)=>{
  if(!friend){let g=s.al.find(a=>a.type=='shield'&&(a.x-t.x)*(a.x-u.x)<0);if(g)t=g}let y=gy(u.x)-30;
  if(u.type=='shield'||u.type=='ammo'&&R()<.2){u.cd=5;lob(u.x,gy(u.x)-30,t.x+R()*60-30,'en',60);s.nades[s.nades.length-1].kind=u.k;return}
  if(u.type=='rocket'){u.cd=5;rocket(u.x,t.x,friend?'en':'al');return}
  if(u.type=='nade'){u.cd=4;lob(u.x,y,t.x+R()*60-30,friend?'en':'al',friend?75:enemyDamage(75));s.nades[s.nades.length-1].kind=u.k;return}
  if(!clearShot(u.x,gy(u.x)-30,t.x,gy(t.x)-30))return;
  let[d,cd,acc]={ammo:[18,1,.35],rifle:[50,1.5,.3],mg:[25,.8,.3],pistol:[10,1.2,.4],medic:[10,1.5,.4],horn:[friend?45:22,.85,.38],sharpshooter:[110,1.6,.52]}[u.type];
  if(u.type=='sharpshooter'){u.clip=(u.clip??4)-1;if(u.clip<=0){u.clip=4;u.cd=3.6;u.reload=1.2}else u.cd=cd*(.9+R()*.2)}else u.cd=cd*(.8+R()*.4);
  u.flash=.08;casing(u.x,y-6,friend?1:-1);if(!friend)d=enemyDamage(d);
  let ok=R()<(u.choke?.6:1)*((s.weather=='rain'||s.weather=='snow')?.82:1)*(t.me&&s.use?acc/2:acc),head=ok&&R()<(u.type=='sharpshooter'?.15:.1);if(head){d={rifle:100,mg:40,pistol:25,medic:25,ammo:30,horn:friend?80:40,sharpshooter:210}[u.type];if(!friend)d=enemyDamage(d)}if(ok&&R()<.1)d*=1.05+R()*.05;if(friend)d*=power()*boost(u);if(hornBuff(u,friend?s.al:s.en))d*=1.1;
  s.shots.push({x:u.x,y,X:t.x,Y:gy(t.x)-(ok?30:75),t:.08});if(ok)t.me?ouch(vary(d)):hurt(t,d)};
 const toss=(u,t,friend)=>{let d=Math.abs(t.x-u.x);if((u.tcd-=dt)<0&&u.left&&d>100&&d<420){u.left--;u.tcd=14+R()*10;lob(u.x,gy(u.x)-44,t.x,friend?'en':'al',friend?75:enemyDamage(40));s.nades[s.nades.length-1].kind=u.k}};
 const tickHorn=(u,friend)=>{if(u.type!='horn')return;u.hornT=Math.max(0,(u.hornT||0)-dt);let foes=friend?s.en:friends;if(!foes.some(o=>Math.abs(o.x-u.x)<650))return;let late=Math.min(1,Math.max(0,(s.w-15)/135)),baseCd=(32-22*late)*(friend?1:2);if(u.hcd==null)u.hcd=baseCd*(.5+R()*.5);if((u.hcd-=dt)<=0){u.hcd=baseCd*(.85+R()*.3);u.hornT=10;if(once('horn',1.1))playBugle(friend)}};
 const spot={shield:HILL+190,rocket:HILL-100,sharpshooter:HILL-120,ammo:HILL-190,mg:HILL-130,nade:HILL-70,rifle:HILL+120,horn:HILL+158};let rank={};
 for(let a of s.al){
  if((a.stun-=dt)>0){a.walk=false;continue}
  const snipeTarget=()=>s.en.filter(e=>Math.abs(e.x-a.x)<720).sort((u,v)=>{const pri=o=>(o.type=='tank'&&o.gunnerHp>0?0:o.type=='rocket'?1:o.type=='horn'?2:o.type=='nade'?3:o.type=='medic'?4:5);return pri(u)-pri(v)||u.hp-v.hp})[0]||near(a,s.en);
  let ln={shield:0,horn:0,rocket:2,sharpshooter:2,medic:3,ammo:3}[a.type]??1,i=rank[ln]=(rank[ln]||0)+1,goal=HILL+190-[0,50,270,330][ln]-(i-1)*(ln==1?28:26)-(a.type=='horn'?28:0),t=a.type=='sharpshooter'?snipeTarget():near(a,s.en);
  if(a.type=='sharpshooter'&&s.en.length)goal=1675-(i-1)*24;
  for(let z of s.zones)if(z.kind==='flame'&&Math.abs(goal-z.x)<z.radius+18)goal=z.x-z.radius-24;
  a.cd-=dt;if(a.reload>0)a.reload=Math.max(0,a.reload-dt);tickHorn(a,true);
  if(a.type=='engineer'&&!a.charge&&s.cap<=25){a.charge=true;a.cd=.4;say('工兵冲锋 Engineer charges!')}
  if(a.charge&&!s.follow){let f=near(a,s.en);a.walk=false;a.block-=dt;if(f){if(Math.abs(f.x-a.x)<32){blast(a.x,110,300,s.en,1);beep(45,.8);a.hp=0;continue}a.walk=true;a.x+=Math.sign(f.x-a.x)*170*dt;if(a.cd<0&&f.x>a.x&&f.x-a.x<420){a.cd=.8;a.flash=.08;beep(60,.2);s.shots.push({x:a.x+20,y:gy(a.x)-35,X:f.x,Y:gy(f.x)-30,t:.08});hurt(f,(R()<.15?80:45)*power())}}continue}
  if(a.charge&&s.follow)a.charge=false;
  if(a.type=='engineer'){
    if(a.job==='mortar'&&s.mort<=0)a.job=null;
    if((a.job==='base'||a.job==='front')&&s.sh[a.job]<=0)a.job=null;
    if(!a.job){
     if(s.load[s.use])a.job=s.use;
     else{let need=GUNPOS.filter(([k])=>s.sh[k]>0).sort((m,n)=>Math.abs(m[1]-a.x)-Math.abs(n[1]-a.x))[0];if(need)a.job=need[0];else if(s.mort>0)a.job='mortar'}
    }
    let targetX=a.job==='mortar'?MORT:a.job==='base'?CAN:a.job==='front'?FRONT:(isC(s.use)?p.x:CAN);
    goal=targetX-34}
  if(a.type=='medic'){for(let v of s.al)if(v!=a&&Math.abs(v.x-a.x)<70)v.hp=Math.min(v.max,v.hp+8*dt);
   if(!(s.down>0)&&p.hp<200&&Math.abs(p.x-a.x)<70){p.hp=Math.min(200,p.hp+12*dt);s.healing=.2}}
  if(a.type=='medic'){let h=(s.down>0?s.al:s.al.concat(me)).filter(v=>v!=a&&(v.me?p.hp<200:v.hp<v.max)).sort((m,n)=>(m.me?p.hp/2:m.hp)-(n.me?p.hp/2:n.hp))[0];if(h)goal=Math.max(HILL-220,Math.min(HILL+190,h.x-30));
   if(h&&Math.abs(a.x-h.x)<50){if(h.me)p.hp=Math.min(200,p.hp+8*dt);else h.hp=Math.min(h.max,h.hp+8*dt)}}
  a.block-=dt;if(a.type=='ammo'||a.type=='engineer'){a.pk=(a.pk??8)-dt;if(a.pk<=0&&(a.type=='engineer'||s.al.filter(v=>Math.abs(v.x-a.x)<160).length>=3)){a.pk=20;s.packs.push({x:a.x+20,t:8});say('Ammo pack dropped')}}
  
  if((a.type=='shield'||a.type=='horn')&&s.rest&&s.laid<3&&s.mines.length<6&&(a.load??2)>0){let spot=HILL+240;while(s.mines.some(m=>Math.abs(m.x-spot)<40))spot+=50;goal=spot;if(Math.abs(a.x-spot)<12){if((a.plant=(a.plant||0)+dt)>=1.5){a.plant=0;s.mines.push({x:spot});s.laid++;a.load=(a.load??2)-1;beep(400,.06);say('地雷 Mine placed')}}else a.plant=0}else a.plant=0;
  if(s.follow){goal=p.x-34*s.al.indexOf(a);for(let z of s.zones)if(z.kind==='flame'&&Math.abs(goal-z.x)<z.radius+18)goal=z.x-z.radius-24}
  a.walk=Math.abs(goal-a.x)>6;if(a.walk)a.x+=Math.sign(goal-a.x)*(a.type=='engineer'?135:80)*slow(a.x,.85)*(.55+.45*a.hp/a.max)*dt;
  if(a.type!='engineer'&&a.cd<0&&t&&Math.abs(t.x-a.x)<(a.type=='medic'?250:a.type=='sharpshooter'?680:a.type=='nade'||a.type=='shield'?450:480))fire(a,t,s.en,true);if(t)toss(a,t,true)}
 for(let k of s.packs){k.t-=dt;for(let a of s.al)if(Math.abs(a.x-k.x)<150)a.cd-=dt*.3;if(Math.abs(p.x-k.x)<50&&!k.used){k.used=1;s.res=[45,250,36,56,54,144,64,600,30,0,35];s.ammo[9]=20;s.tn=[8,8,8,8,4];say('Ammo restocked')}}
 s.packs=s.packs.filter(k=>k.t>0);
 let friends=s.down>0?s.al:s.al.concat(me),sp=45*(1+Math.min(.6,s.w*.003));
 for(let e of s.en){
  if((e.stun-=dt)>0){e.walk=false;continue}
  e.x=Math.max(FRONT+40,e.x);tickHorn(e,false);
  if(e.type=='tank'){
   let t=near(e,friends)||{x:FRONT},dist=Math.abs(t.x-e.x);
   let inSmoke=s.zones.some(z=>z.kind=='smoke'&&Math.abs(z.x-e.x)<(z.radius||120));
   let tSpd=22*(inSmoke?.25:1)*(s.weather?.95:1);
   e.face=-1;e.walk=dist>260;
   if(e.walk)e.x-=tSpd*dt;
   let targetAim=dist<650?Math.min(-.15,-.65+(dist/650)*.4):-.2;
   e.aim=(e.aim??-.2)+((targetAim-(e.aim??-.2))*3*dt);
   if((e.cd-=dt)<=0&&dist<650){
    e.cd=6;e.flash=.15;beep(70,.25);
    let tx=t.x+(R()*60-30),mx=e.x-72,my=gy(e.x)-48;
    s.flies.push({x0:mx,y0:my,X:tx,H:Math.max(40,Math.abs(tx-mx)*.28),t:0,foe:1});
    for(let i=0;i<5;i++)s.smoke.push({x:mx-i*5,y:my-i*2,t:1.2,r:6+i*2});
   }
   if(e.gunnerHp>0&&(e.mgCd-=dt)<=0&&dist<480){
    e.mgCd=.85;e.mgFlash=.08;
    let ok=R()<.3*(inSmoke?.5:1)*((s.weather=='rain'||s.weather=='snow')?.82:1)*(t.me&&s.use?.5:1);
    let d=enemyDamage(25)*(ok&&R()<.1?1.5:1);
    if(ok)t.me?ouch(vary(d)):hurt(t,d);
   }
   if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
  const isVeh=o=>o.type=='tank'||o.type=='car'||o.type=='truck';
  if(!isVeh(e)&&e.type!='bomb'&&e.type!='shield'&&e.x<END){
   let f=near(e,friends);
   if(['rifle','mg','pistol'].includes(e.type)&&e.cd<0&&(!f||Math.abs(f.x-e.x)>=360)){e.cd=e.type=='mg'?1.3:1.5;e.flash=.08;let y=gy(e.x)-30;
    let hit=f&&Math.abs(f.x-e.x)<900&&R()<.06&&clearShot(e.x,y,f.x,gy(f.x)-30),X=hit?f.x:e.x-300-R()*200,Y=hit?gy(f.x)-30:y+(R()-.5)*70;
    s.shots.push({x:e.x,y,X,Y,t:.08});if(hit){let d=enemyDamage({rifle:50,mg:20,pistol:10}[e.type])*.5;f.me?ouch(d):hurt(f,d)}}
   if(e.next==null&&(covered(e.x)||e.x<HILL+500)&&(e.wait=(e.wait||0)+dt)>=5){let ahead=COVER.filter(c=>c<e.x-40&&c>=FRONT+40);e.next=ahead.length?Math.max(...ahead):FRONT+40;e.anchor=e.next;e.wait=0}
   if(e.next!=null){if(Math.abs(e.x-e.next)<8||e.x<e.next)e.next=null;else{e.walk=true;e.face=-1;e.x-=sp*(e.spd||1)*slow(e.x,.5)*dt;e.cd-=dt;
     if(e.cd<0&&f&&Math.abs(f.x-e.x)<360&&friends.length)fire(e,f,friends,false);if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}}
  }
  if(e.hp<e.max*.3&&!isVeh(e)&&e.type!='bomb'&&e.type!='shield'&&e.x<END){let c=COVER.filter(c=>c>FRONT+40).reduce((a,b)=>Math.abs(b-e.x)<Math.abs(a-e.x)?b:a);e.walk=Math.abs(c-e.x)>8;if(e.walk){e.face=Math.sign(c-e.x);e.x+=e.face*sp*.9*dt}else e.face=-1;
   let t=near(e,friends);e.cd-=dt;if(!e.walk&&t&&e.cd<0&&Math.abs(t.x-e.x)<360)fire(e,t,friends,false);if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
  if(e.type=='car'){let t=near(e,friends)||{x:FRONT},close=Math.abs(t.x-e.x)<380;if(!close&&(e.x>HILL+260||e.x<HILL-180))e.patrolDir=e.x>HILL?-1:1;let dir=close?Math.sign(t.x-e.x):e.patrolDir;e.face=dir;e.walk=true;e.x+=dir*(close?170:70)*slow(e.x,.5)*dt;
   if((e.cd-=dt)<0&&close){e.cd=6;rocket(e.x,t.x,'al')}
   if(Math.abs(t.x-e.x)<35){e.hp=0;blast(e.x,90,0,s.al);for(let f of friends)if(Math.abs(f.x-e.x)<90)f.me?ouch(enemyDamage(200)):hurt(f,200)}if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
  if(e.type=='truck'){
   let wMult=Math.max(0,(e.wheels??4)/4),tSpd=68*wMult*slow(e.x,.5);
   e.face=-1;e.walk=wMult>0&&e.x>HILL+260;
   if(e.walk)e.x-=tSpd*dt;
   else if(e.cargo>0&&!e.unloading){e.unloading=1;const pool=[['rifle',34],['pistol',18],['mg',16],['nade',10],['medic',7],['horn',6],['rocket',5],['shield',4]];const pick=()=>{let sum=pool.reduce((a,b)=>a+b[1],0),v=R()*sum;for(let[ut,wt]of pool)if((v-=wt)<=0)return ut;return'rifle'};for(let i=0;i<e.cargo;i++){let ut=pick(),k=R(),u=unit(ut,e.x-15+i*26,(ut=='shield'?300:Math.round(120-40*k))+(s.w-s.startWave)*s.hpStep);u.spd=ut=='shield'?.72:.7+.7*k;u.role='push';u.anchor=HILL+(R()-.5)*200;u.patrolDir=-1;s.spawnQ=(s.spawnQ||[]);s.spawnQ.push(u)}e.cargo=0;say('Enemy transport unloaded 5 troops!')}
   if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
  if(e.type=='medic')for(let o of s.en)if(o!==e&&o.type!='car'&&Math.abs(o.x-e.x)<70)o.hp=Math.min(o.max,o.hp+8*dt);
  if(s.w>=30&&friends.length)toss(e,near(e,friends),false);
  let t=near(e,friends)||{x:BASE},dist=Math.abs(e.x-t.x),guard=e.role==='flag';e.cd-=dt;e.walk=false;
  let v=sp*(e.spd||1)*slow(e.x,.5)*(.55+.45*e.hp/e.max),pace=e.type=='bomb'?v*2:v;const go=(d,m)=>{e.walk=true;e.face=Math.sign(d)||e.face||-1;e.x+=e.face*m*dt};
  if(guard){if(Math.abs(e.x-e.anchor)>58)go(e.anchor-e.x,e.x>END?120:pace);else{if(Math.abs(e.x+e.patrolDir*4-e.anchor)>56)e.patrolDir*=-1;go(e.patrolDir,pace*.42)}}
  if(e.type=='bomb'){if(dist<30){e.hp=0;blast(e.x,60,0,s.al);for(let f of friends)if(Math.abs(f.x-e.x)<60)f.me?ouch(vary(enemyDamage(75))):hurt(f,enemyDamage(75))}else if(!guard)go(t.x-e.x,e.x>END?120:pace)}
  else if(dist<(e.type=='pistol'?220:e.type=='nade'?400:360)&&e.x<END){if(e.cd<0)fire(e,t,friends,false);if(!guard){let c=COVER.find(c=>Math.abs(c-e.x)<90&&Math.abs(t.x-c)<(e.type=='pistol'?200:330));if(c&&Math.abs(c-e.x)>20)go(c-e.x,v)}}
  else if(!guard)go(t.x-e.x,e.x>END?120:v);
  if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt}
 if(s.spawnQ&&s.spawnQ.length){s.en.push(...s.spawnQ);s.spawnQ.length=0}
 for(let e of s.en){e.turn-=dt;
if(e.shown==null||e.face!=e.shown&&!(e.turn>0)){e.shown=e.face||-1;e.turn=.6}}
 for(let u of s.al.concat(s.en)){let veh=u.type=='tank'||u.type=='car'||u.type=='truck';u.stab-=dt;u.mcd-=dt;u.hit-=dt;u.bt-=dt;if(u.vk&&!veh){u.x+=u.vk*dt;u.vk*=Math.pow(.02,dt);if(Math.abs(u.vk)<5)u.vk=0}else u.vk=0;u.choke=!veh&&s.zones.some(z=>Math.abs(z.x-u.x)<120)}
 for(let e of s.en){if(e.type=='car'||e.type=='bomb'||e.type=='tank'||e.type=='truck')continue;
  for(let a of friends){if(e.x-a.x>=26||e.x-a.x<-20)continue;e.x=a.x+26;e.walk=false;
   if(!(e.mcd>0)){e.mcd=1.1;e.stab=.25;a.me?ouch(enemyDamage(20)):hurt(a,enemyDamage(20))}
   if(a.me){if(!(s.mcd>0)){s.mcd=1;s.pStab=.25;let hd=s.gun==9?20*(1+(1-Math.max(0,e.hp)/e.max)):35;hurt(e,hd*power());if(s.gun==9)beep(260,.08)}}
else{a.walk=false;if(!a.charge&&a.type!='engineer'&&!(a.mcd>0)){a.mcd=1;a.stab=.25;if(a.type=='shield'){hurt(e,20);e.vk=130;beep(90,.1)}else if(a.type=='horn'){let exec=1+(1-Math.max(0,e.hp)/e.max);hurt(e,20*exec*power()*boost(a));beep(260,.08)}else hurt(e,35*power()*boost(a))}}}}
 s.mcd-=dt;s.pbt-=dt;
 for(let u of s.al.concat(s.en,s.down>0?[]:[{x:p.x,hp:p.hp,max:200}]))if(u.hp<u.max*.4&&R()<dt*5){s.bits.push({x:u.x+(R()-.5)*8,y:gy(u.x)-26,vx:0,vy:20,t:.6,c:'#9a0d09'});if(R()<.08){s.stains.push({x:u.x,r:3+R()*4});if(s.stains.length>70)s.stains.shift()}}
  for(let u of s.en.concat(s.al))if(u.hp<=0){let foe=s.en.includes(u),veh=u.type=='tank'||u.type=='car'||u.type=='truck';
  if(veh){blast(u.x,u.type=='tank'?115:85,0,[]);for(let i=0;i<14;i++)s.bits.push({x:u.x+(R()-.5)*60,y:gy(u.x)-24-R()*26,vx:(R()-.5)*280,vy:-120-R()*240,t:.9,c:i%3?'#3b4036':'#ff8a1f',k:1});
   if(u.type=='truck'&&u.cargo>0){let dead=0;while(dead<u.cargo&&R()<.5)dead++;let alive=u.cargo-dead;const pool=[['rifle',34],['pistol',18],['mg',16],['nade',10],['medic',7],['horn',6],['rocket',5],['shield',4]];const pick=()=>{let sum=pool.reduce((a,b)=>a+b[1],0),v=R()*sum;for(let[ut,wt]of pool)if((v-=wt)<=0)return ut;return'rifle'};for(let i=0;i<alive;i++){let ut=pick(),k=R(),p2=unit(ut,u.x-15+i*26,(ut=='shield'?300:Math.round(120-40*k))+(s.w-s.startWave)*s.hpStep);p2.spd=ut=='shield'?.72:.7+.7*k;p2.role='push';p2.anchor=HILL+(R()-.5)*200;p2.patrolDir=-1;s.spawnQ=(s.spawnQ||[]);s.spawnQ.push(p2)}for(let i=0;i<dead;i++)s.corpses.push({x:u.x-10-i*14,side:-1,t:10,v:i%3,fall:1,dir:1,vx:90+R()*120,vy:180+R()*120,h:1});if(dead>0)say(`Transport destroyed! ${dead}/${u.cargo} passengers killed`);u.cargo=0}
   if(foe)s.score+=u.type=='tank'?100:50;continue}
  let lost=$('gore').value=='1'&&R()<(u.snipe?.4:.1)?(R()<.6?'head':'arm'):0;
  if(lost){s.bits.push({x:u.x,y:gy(u.x)-(lost=='head'?54:36),vx:(R()-.5)*220,vy:-220-R()*120,t:3,gib:lost,side:foe});for(let n=0;n<4;n++)bleed(u.x,8)}
  s.corpses.push({x:u.x,side:foe?-1:1,t:10,v:u.v,fall:u.fall,lost,...(u.bt>0&&{dir:Math.sign(u.fvx),vx:u.fvx,vy:u.fvy,h:1})});if(foe)s.score+=10}
 s.en=s.en.filter(e=>e.hp>0);s.al=s.al.filter(a=>a.hp>0);for(let c of s.corpses){c.t-=dt;if(c.h>0){c.vy-=900*dt;c.x+=c.vx*dt;c.h=Math.max(0,c.h+c.vy*dt)}}s.corpses=s.corpses.filter(c=>c.t>0).slice(-40);
 if(!s.en.some(e=>Math.abs(e.x-HILL)<130))s.cap=Math.min(100,s.cap+4*dt);
 if(s.use=='bed')p.hp=Math.min(200,p.hp+9*dt);
 if(s.down>0){if((s.down-=dt)<=0){p.hp=200;p.x=BASE;say('Back in the fight')}}
 else if(p.hp<=0){if(s.w<200&&s.w>150&&(s.difficulty=='extreme'||s.difficulty=='demon'))return finish('dead');let lost=$('gore').value=='1'&&R()<.1?(R()<.6?'head':'arm'):0;if(lost)s.bits.push({x:p.x,y:gy(p.x)-(lost=='head'?54:36),vx:(R()-.5)*220,vy:-260,t:3,gib:lost,side:false});bleed(p.x,20);
  s.corpses.push({x:p.x,side:1,t:10,v:0,lost,...(s.pbt>0&&{dir:s.pdir,vx:s.pdir*300,vy:260,h:1})});s.down=s.respawnTime;s.blind=0;p.hp=0;s.use=null;s.pow=null;p.h=0;if(s.w>=200){s.down=9999;arrive('sacrifice')}}
 if(s.cap<=0)return finish('lost');
 s.age+=dt;
 if(!s.en.length&&s.w>=222)return arrive('held');
 if(!s.en.length&&s.w<222){
  if(!s.rest){s.rest=true;s.t=s.age<5?0:Math.round(s.int*(.67+R()*.66)*10)/10;if(s.t)say('Wave '+s.w+' defeated')}
  else s.t-=dt;
  if(s.t<=0)wave()}
 for(let f of s.fx)f.t-=dt;for(let f of s.shots)f.t-=dt;
 s.fx=s.fx.filter(f=>f.t>0).slice(-40);s.shots=s.shots.filter(f=>f.t>0).slice(-60);
 for(let f of s.flies)if((f.t+=dt)>=1){f.done=1;if(f.foe){blast(f.X,110,300*power(),s.al,1);if(Math.abs(s.p.x-f.X)<110)ouch(300*power())}else boom(f.X)}s.flies=s.flies.filter(f=>!f.done)}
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
 man(-12,-12,{side:-1,type:'rocket'},1);man(14,-6,{side:-1,type:'x'},1);box(-38,-30,70,18,'#7a6a32',4);box(20,-40,4,12,'#333');box(30,-26,12,14,'#c43a1e');for(let i of[-24,24]){oval(i,-9,10,10,'#222');oval(i,-9,3,3,'#888')}x.restore();
 x.fillStyle='#e0372b';x.fillRect(X-22,y-84,44*Math.max(0,e.hp/e.max),4)}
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
 box(-32,-74,64,20,'#4e532e',5);
 x.save();x.translate(26,-64);x.rotate(e.aim||-.2);
 box(0,-5,54,10,'#3b4024',3);box(48,-6,10,12,'#262918',2);
 if(e.flash>0)spark(64,0);
 x.restore();
 if(e.gunnerHp>0){man(-4,-54,{side:-1,type:'mg',flash:e.mgFlash},1);box(14,-78,24,4,'#222')}
 x.restore();
 x.fillStyle='#1c100b';x.fillRect(X-40,y-108,80,6);
 x.fillStyle='#e0372b';x.fillRect(X-39,y-107,78*Math.max(0,e.hp/e.max),4);
 if(e.gunnerHp>0){x.fillStyle='#ffd23d';x.fillRect(X-20,y-114,40*Math.max(0,e.gunnerHp/100),3)}}
function kneel(u){let jp=u.side<0,c=jp?'#9a8542':'#41658c',dk=jp?'#6f602f':'#2c4563',t=u.type;
 limb([[-3,-14],[-14,-3],[-25,-3]],7,dk);limb([[-1,-15],[12,-18],[13,-3]],7,c);limb([[13,-2],[19,-2]],5,'#241a12');
 limb([[-3,-15],[3,-33]],14,c);box(-15,-35,8,16,'#6d5a30',3);oval(8,-42,6,7,'#e0ac7c');x.beginPath();x.arc(7,-45,9,Math.PI,0);x.fillStyle=dk;x.fill();x.stroke();box(-4,-46,23,3,dk);x.fillStyle='#1c100b';x.fillRect(11,-42,2,2);
 if(t!='shield'){limb([[0,-28],[14,-31]],3,'#6e4423');limb([[12,-32],[t=='pistol'||t=='medic'||t=='ammo'||t=='horn'?22:t=='sharpshooter'?48:34,-33]],t=='mg'||t=='rocket'||t=='launcher'?6:2.5,'#222');if(t=='sharpshooter'){box(-14,-44,9,24,'#2f422b',4);box(14,-41,22,5,'#1d2226',2);box(12,-42,4,7,'#3b4248');box(33,-42,5,7,'#3b4248');x.fillStyle='#6fd4ff';x.fillRect(36,-40,2,3)}}
 limb([[1,-31],[6,-23],[15,-30]],5,c);oval(16,-31,3,3,'#e0ac7c');gear(u);if(u.flash>0)spark(40,-33)}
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
 if((t=='sniper'||t=='sharpshooter')&&!u.towerSniper){box(-14,-48,10,25,'#2f422b',4);limb([[-4,-35],[14,-34]],4,'#6e4423');limb([[14,-35],[52,-36]],2.5,'#222');box(14,-44,24,5,'#1d2226',2);box(12,-45,4,7,'#3b4248');box(35,-45,5,7,'#3b4248');x.fillStyle='#6fd4ff';x.fillRect(38,-43,2,3);limb([[30,-35],[34,-25]],2,'#222')}
 if(t=='p50'){box(-3,-38,28,9,'#2f3336',3);box(2,-42,18,4,'#4a5054');box(24,-36,7,3,'#222')}
 if(u.reload>0){let m=Math.sin(u.reload*5);box(8,-30+m*10,5,10,'#333')}
 if(t=='launcher'){limb([[-6,-34],[9,-33]],4,'#6e4423');box(7,-41,24,11,'#4d5a35',3);box(29,-42,5,13,'#222');oval(13,-27,6,6,'#333')}
 if(u.flash>0){let m={sniper:50,mg:36,launcher:36,pistol:24,medic:24}[t]||32;for(let[r,col]of[[11,'#ffb020'],[6,'#fff27a']]){x.beginPath();for(let i=0;i<12;i++){let a=i*Math.PI/6,d=i%2?r*.4:r*(i%6==0?1.6:1);x.lineTo(m+r*.6+d*Math.cos(a),-35+d*Math.sin(a))}x.fillStyle=col;x.fill()}}
 if(t=='rifle'||t=='mg'){limb([[-2,-35],[13,-33]],3,'#6e4423');limb([[11,-34],[t=='mg'?34:30,-35]],t=='mg'?4:2,'#2b2b2b');if(t=='mg'){limb([[27,-34],[31,-24]],2,'#222');box(5,-42,10,6,'#333')}}
 if(t=='nade'){oval(17,-37,4,5,'#3a4526');limb([[17,-33],[15,-26]],3,'#8a5a30')}else if(t=='bomb'){box(-7,-38,18,12,'#c43a1e');x.fillStyle='#fd6';x.fillRect(1,-43,3,6)}else if(t=='pistol'||t=='medic')limb([[14,-35],[22,-36]],3,'#222');
 if(t=='horn'){
  let blow=u.hornT>9,poke=u.stab>0;
  if(blow){limb([[7,-50],[24,-58]],4,'#d4a038');oval(26,-59,4,6,'#f6cf65');for(let r=1;r<=2;r++){let p=((10-u.hornT)*3+r*.5)%1;x.strokeStyle=jp?`rgba(255,90,70,${.75*(1-p)})`:`rgba(255,220,110,${.8*(1-p)})`;x.lineWidth=2;x.beginPath();x.arc(28,-60,8+p*22,-.7,.7);x.stroke()}}
  else if(poke){limb([[10,-35],[42,-35]],4,'#d4a038');oval(44,-35,4,6,'#f6cf65');x.strokeStyle='#fff7b8aa';x.lineWidth=2.5;x.beginPath();x.arc(42,-35,12,-.6,.6);x.stroke()}
  else{limb([[-8,-38],[5,-28]],3.5,'#d4a038');oval(6,-27,4,4.5,'#f0c050')}
  if(u.hornT>0){x.save();x.strokeStyle=jp?'rgba(255,90,70,.45)':'rgba(255,215,100,.5)';x.lineWidth=1.8;x.beginPath();x.arc(0,-34,26+5*Math.sin(performance.now()/120),0,Math.PI*2);x.stroke();x.restore()}
 }
 if(u.lost=='arm')oval(-1,-40,4,4,'#8d0d08');else{let blow=t=='horn'&&u.hornT>9,poke=t=='horn'&&u.stab>0;limb(blow?[[-3,-41],[6,-46],[13,-52]]:poke?[[-3,-41],[8,-35],[22,-35]]:[[-3,-41],[2,-30],[13,-33]],5,c);oval(blow?14:poke?23:14,blow?-52:poke?-35:-33,3,3,'#e0ac7c')}if(t=='ammo')limb([[14,-35],[24,-36]],3,'#222');gear(u);if(u.lost!='head')face(jp,c);react(u);if(u.stab>0&&t!='shield'&&t!='horn')blade();x.restore();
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
 for(let i=0;i<6;i++){let X=((i*310-s.cam*.22)%1900+1900)%1900-200,Y=318+i%3*8;x.fillStyle='#4a1f16';
  if(i%3==0){x.beginPath();for(let[a,b]of[[0,0],[0,-70],[14,-58],[22,-90],[34,-52],[48,-66],[48,-30],[74,-40],[74,0]])x.lineTo(X+a,Y+b);x.fill();x.fillStyle='#f08a3c';x.fillRect(X+12,Y-42,9,13);x.fillRect(X+52,Y-24,8,11)}
  else{limb([[X,Y],[X+4,Y-48],[X-12,Y-70]],6,'#3f1a12');limb([[X+4,Y-40],[X+22,Y-62],[X+20,Y-76]],3,'#3f1a12')}
  if(q>1&&i%2==0)for(let k=0;k<9;k++){let t=(now/2600+k/9+i*.3)%1;x.fillStyle=`rgba(70,35,30,${.3*(1-t)})`;x.beginPath();x.arc(X+40+t*60+8*Math.sin(t*9),Y-50-t*190,7+t*26,0,7);x.fill()}}
 x.strokeStyle='#3a150e';x.lineWidth=2;for(let i=0;i<5;i++){let X=(now/40+i*47)%1100-60,Y=80+i%3*14,w=4*Math.sin(now/160+i);x.beginPath();x.moveTo(X-8,Y-w);x.lineTo(X,Y);x.lineTo(X+8,Y-w);x.stroke()}}
function war(s,q,now){
 for(let i=0;i<9;i++){let X=((i*230+60-s.cam*.14)%2000+2000)%2000-150,Y=292+i%3*11,j=i%2;x.fillStyle='#3d160f';
  for(let k=0;k<3;k++){let u=X+k*13+4*Math.sin(now/700+i+k);x.fillRect(u,Y-13,5,13);x.beginPath();x.arc(u+2.5,Y-16,3.5,0,7);x.fill();x.fillRect(u+(j?-7:5),Y-11,8,2)}
  if((now/600+i*.7)%1<.12){x.fillStyle='#ffe27a';x.fillRect(X+(j?-12:42),Y-12,5,3)}
  x.fillStyle='#2a100a';x.fillRect(X+52,Y-44,2,44);x.fillStyle=j?'#e8e0cc':'#9c2418';x.fillRect(X+54,Y-44+2*Math.sin(now/250+i),24,15);if(j){x.fillStyle='#b3261e';x.beginPath();x.arc(X+66,Y-36+2*Math.sin(now/250+i),4.5,0,7);x.fill()}}
 const at=(X,f,w)=>((X-s.cam*f)%w+w)%w-150;
 for(let i=0;i<4;i++){let X=at(i*420+90,.12,1700),Y=262+i%2*20,t=(now/900+i*.37)%1;if(t<.25){x.fillStyle=`rgba(255,220,110,${1-t*4})`;x.beginPath();x.arc(X,Y,6+t*90,0,7);x.fill()}
  for(let k=0;k<5;k++){let a=(t+k/5)%1;x.fillStyle=`rgba(80,40,35,${.35*(1-a)})`;x.beginPath();x.arc(X+a*30,Y-a*90,5+a*18,0,7);x.fill()}}
 for(let i=0;i<5;i++){let X=at(i*370+200,.18,1850),Y=300+i%3*9;x.fillStyle='#5a2418';
  if(i%2){x.beginPath();x.ellipse(X,Y,46,26,0,Math.PI,0);x.fill();x.fillRect(X-52,Y,104,18);x.fillStyle='#1c0b07';x.fillRect(X-20,Y-10,40,6)}
  else{x.fillRect(X,Y-62,3,62);x.fillStyle=i%4?'#8e2016':'#6d5a48';x.beginPath();x.moveTo(X+3,Y-62);x.lineTo(X+30,Y-56+3*Math.sin(now/200+i));x.lineTo(X+3,Y-44);x.fill()}}
 for(let i=0;i<(q>1?3:1);i++){let X=(now/(18+i*7)+i*430)%1400-200,Y=58+i*34,k=1-i*.22;x.save();x.translate(X,Y);x.scale(k,k);x.fillStyle='#57190f';x.beginPath();x.ellipse(0,0,34,6,0,0,7);x.fill();x.beginPath();x.moveTo(-6,0);x.lineTo(8,-4);x.lineTo(-2,-22);x.lineTo(-12,-20);x.fill();x.beginPath();x.moveTo(-4,0);x.lineTo(12,2);x.lineTo(0,20);x.lineTo(-10,18);x.fill();x.fillRect(-36,-13,9,13);x.fillRect(33,-12,2,24);x.restore()}}
function mortar(X){let y=gy(X),active=S&&S.use==='mortar',load=active&&S.mort>0?1-S.mort/20:0,angle=active?.98-(S.g-4)*.12:.78;
 // broad steel base, split trail legs, pivot and elevation arc
 box(X-39,y-11,78,10,'#333a35',4);box(X-31,y-19,62,9,'#5c6348',3);for(let side of[-1,1]){limb([[X+side*17,y-15],[X+side*35,y+2],[X+side*48,y+2]],6,'#3f493d');oval(X+side*47,y+2,5,5,'#8c7953')}
 oval(X,y-21,13,13,'#272e2b');oval(X,y-21,8,8,'#9a8050');x.save();x.translate(X,y-24);x.rotate(angle);box(-10,-9,20,18,'#46513f',4);box(-7,-57,14,53,'#626b50',5);box(-5,-60,10,5,'#a38b5b',2);box(-3,-49,6,35,'#252d29');x.restore();
 // shell rack and ready rounds
 box(X-54,y-25,21,28,'#3c4134',3);for(let i=0;i<2;i++){oval(X-44,y-19+i*12,5,8,'#c2a06a');box(X-47,y-26+i*12,6,5,'#5c3025',2)}
 box(X+31,y-26,24,29,'#393e32',3);for(let i=0;i<2;i++){oval(X+43,y-19+i*12,5,8,'#c2a06a');box(X+40,y-26+i*12,6,5,'#5c3025',2)}
 if(active){x.save();x.globalAlpha=.4;x.strokeStyle='#d9bd83';x.setLineDash([4,5]);x.beginPath();x.arc(X,y-24,112,-2.35,-.35);x.stroke();x.setLineDash([]);x.restore();box(X-35,y-82,70,12,'#181d1b',4);box(X-32,y-79,64*load,6,'#b93632',2)}
 if(active&&S.mort<=0){oval(X,y-92,5,9,'#d9bb7d');limb([[X-12,y-53],[X-3,y-72],[X,y-85]],3,'#b89a68')}}
function bunker(X){let y=gy(X)+4;x.beginPath();x.ellipse(X,y-38,88,34,0,Math.PI,0);x.fillStyle='#66604c';x.fill();x.stroke();box(X-84,y-40,168,40,'#7a715a',3);box(X-50,y-32,62,10,'#17100c');box(X+34,y-30,26,30,'#3b2a1c');limb([[X-40,y-27],[X-70,y-28]],3,'#222');bags(X-96,5)}
function coil(X){x.strokeStyle='#1d110c';x.lineWidth=1.5;for(let i=0;i<8;i++){x.beginPath();x.ellipse(X+i*9,gy(X+i*9)-11,8,12,.3,0,7);x.stroke()}for(let i of[0,66])limb([[X+i,gy(X+i)+3],[X+i+3,gy(X+i)-30]],4,'#6a4526')}
function draw(){
 let s=S,p=s.p,q=+$('gx').value,z=s.use=='tower'?(s.towerFloor===2?(s.aim?.495:.54):.8):1.22,now=performance.now();if(s.weather=='rain'||s.weather=='snow')z*=1.08;
 s.z+=((s.arr?1:z)-s.z)*.1;if(msx<400)s.look=-1;else if(msx>560)s.look=1;
 if(!s.arr)s.cam+=(Math.max(0,Math.min(END-960/s.z,p.x-(s.look<0?(s.aim&&s.towerFloor===2&&s.use=='tower'?710:640):(s.aim&&s.use=='tower'&&s.towerFloor===2?250:320))/s.z))-s.cam)*.08;
 if(s.arr)s.cam+=(s.arr.left-s.cam)*.08;const yOff=s.use=='tower'?300-s.z*(gy(p.x)-p.h):360*(1-s.z);s.yOff=yOff;mouse.x=msx/s.z+s.cam;mouse.y=(msy-yOff)/s.z;p.face=s.use=='tower'?1:(mouse.x<p.x?-1:1);
 let sky=x.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#c9321a');sky.addColorStop(.55,'#f4702a');sky.addColorStop(1,'#fbb45c');x.fillStyle=q?sky:'#ee7030';x.fillRect(0,0,960,450);
 if(q){let h=(s.clock%240)/240,moon=h>=.5,k=moon?(h-.5)*2:h*2,X=80+k*800,Y=250-Math.sin(k*Math.PI)*200;
  let g=x.createRadialGradient(X,Y,8,X,Y,moon?70:120);g.addColorStop(0,moon?'#f4f7ff':'#fff3b0');g.addColorStop(.25,moon?'#c8d6ffaa':'#ffd96acc');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(X-120,Y-120,240,240);
  if(moon){oval(X,Y,20,20,'#e9eefc');x.fillStyle='#b9c2d8';for(let[a,b,r]of[[-6,-5,4],[7,3,5],[-2,9,3]]){x.beginPath();x.arc(X+a,Y+b,r,0,7);x.fill()}}
  x.fillStyle='#a8321f55';for(let i=0;i<7;i++){x.beginPath();x.ellipse((i*190+now/300-s.cam*.05)%1200-100,50+i*31%90,90,9,0,0,7);x.fill()}
  for(let l=0;l<q+1;l++){x.fillStyle=['#d9602c','#a9462a','#743222'][l];x.beginPath();x.moveTo(0,450);for(let i=0;i<=980;i+=35){let u=i+s.cam*(.08+l*.12);x.lineTo(i,215+l*38+32*Math.sin(u/97+l*2)+14*Math.sin(u/31))}x.lineTo(980,450);x.fill()}}
 if(q){war(s,q,now);scenery(s,q,now)}
 x.save();x.translate(0,yOff);x.scale(s.z,s.z);x.translate(-s.cam,0);
 let dirt=x.createLinearGradient(0,270,0,470);dirt.addColorStop(0,'#684532');dirt.addColorStop(1,'#24150f');x.fillStyle=dirt;x.beginPath();x.moveTo(0,800);for(let i=0;i<=END+900;i+=20)x.lineTo(i,gy(i));x.lineTo(END+900,800);x.fill();x.lineWidth=3;x.strokeStyle='#1c100b';x.stroke();
 let vL=Math.max(0,(s.cam-60)|0),vR=Math.min(END+700,(s.cam+960/s.z+60)|0);
 if(q){let st=q>1?18:45;for(let i=vL-(vL%st);i<vR;i+=st)oval(i,gy(i)+10+i*37%65,4+i%5,3+i%3,i%2?'#59392a':'#452b20')}
 for(let X of[60,170,280]){let y=gy(X)+4;x.beginPath();x.moveTo(X-50,y);x.lineTo(X-36,y-52);x.lineTo(X,y-72);x.lineTo(X+36,y-52);x.lineTo(X+50,y);x.closePath();x.fillStyle='#c79a58';x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke();
  box(X-36,y-54,72,7,'#e0b877');x.fillStyle='#2a180e';x.beginPath();x.moveTo(X-18,y);x.lineTo(X,y-40);x.lineTo(X+18,y);x.fill();for(let i of[-52,52])limb([[X+i*.7,y-52],[X+i+Math.sign(i)*8,y]],1,'#5c3b22')}
 {const poly=(c,pts)=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(BASE+a,b):x.moveTo(BASE+a,b));x.closePath();x.fillStyle=c;x.fill();x.lineWidth=2;x.strokeStyle='#1c100b';x.stroke()};
  poly('#b39466',[[-110,372],[-88,268],[52,268],[74,372]]);poly('#cdb083',[[-96,268],[-80,250],[44,250],[60,268]]);
  poly('#a5875c',[[-66,250],[-52,194],[22,194],[36,250]]);poly('#d8bd90',[[-60,194],[-46,180],[16,180],[30,194]]);
  for(let i of[-42,-10])box(BASE+i,212,24,9,'#1d120b');for(let i of[-78,26])box(BASE+i,296,26,10,'#1d120b');box(BASE-34,314,36,54,'#4a2d1a',10);
  limb([[BASE-24,180],[BASE-30,158]],4,'#555');x.save();x.translate(BASE-34,150);x.rotate(-.5);oval(0,0,24,12,'#9aa0a0');limb([[0,0],[0,-16]],2,'#333');x.restore();
  for(let i=0;i<6;i++)box(BASE-100+i*28,264,18,10,'#8f7652')}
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
 for(let X of[1360,1780,2060,2250,2450,2850])coil(X);
 for(let c of s.corpses){let k=Math.min(1,(10-c.t)/.45),face=c.side<0?-1:1,m={side:c.side,type:'x',v:c.v,lost:c.lost},d=c.dir||(c.fall==1?1:-1)*face;x.save();x.globalAlpha=Math.min(1,c.t/3);
  x.translate(c.x+(c.dir?0:d*k*10),gy(c.x)-8*k-(c.h||0));x.rotate(c.h>0?d*(10-c.t)*7:d*1.5*k);man(0,0,m,face);x.restore()}
 for(let a of s.al)a.cover=covered(a.x);
 for(let a of s.al)man(a.x,gy(a.x),a,1);
 for(let e of s.en){e.side=-1;e.cover=e.type!='tank'&&e.type!='shield'&&e.type!='truck'&&covered(e.x);if(e.type=='tank')tank(e);else if(e.type=='truck')truck(e);else if(e.type=='car')car(e);else man(e.x,gy(e.x),e,e.shown||e.face||-1)}
 if(s.use=='bed'){box(BASE-42,316,84,52,'#2a180e',6);box(BASE-36,350,72,7,'#6a4526');box(BASE-34,340,68,11,'#d9d2bd',3);box(BASE-32,333,16,9,'#fff',3);oval(BASE-23,331,6,6,'#e0ac7c');box(BASE-16,334,48,10,'#41658c',4);x.fillStyle='#57c84d';x.font='bold 16px serif';x.fillText('+',BASE+22,330-performance.now()/90%12)}
 if(s.arr)army();
 if(!(s.down>0)&&s.use!='bed')man(p.x,gy(p.x)-p.h,{cover:!s.use&&!p.h&&covered(p.x),pose:s.use=='tower'?(s.towerFloor===2?'prone':'sit'):0,towerSniper:s.use=='tower'&&s.towerFloor===2,sway:s.aim?0:Math.sin(now/420)*.05,type:(isC(s.use)||s.use=='mg')?'x':s.use=='tower'?(p.h>150?'sniper':'mg'):['rifle','mg','launcher','pistol','pistol','pistol','pistol','p50','rocket','horn','sniper'][s.gun],aimA:s.gun==8?Math.atan2(mouse.y-(gy(p.x)-p.h-46),Math.abs(mouse.x-p.x)):0,reload:s.rl,stab:Math.max(s.mcd>.75?1:0,s.pStab||0),flash:s.flash,walk:!s.use&&(keys.a||keys.d),hp:p.hp,max:200,hornT:s.pHornT},p.face);
 x.beginPath();for(let i=0;i<10;i++){let r=i%2?4:10,a=i*Math.PI/5-Math.PI/2;x.lineTo(p.x+r*Math.cos(a),gy(p.x)-p.h-90+r*Math.sin(a))}x.closePath();if(!(s.down>0)){x.fillStyle='#ffd21f';x.fill();x.lineWidth=2;x.stroke()}
 for(let[k,X]of GUNPOS)if(s.sh[k]>0){if(s.load[k]||s.al.some(a=>a.type=='engineer'&&!a.charge&&Math.abs(a.x-X+34)<30))loading(X,1-s.sh[k]/3,1);else{x.fillStyle='#fff';x.font='13px serif';x.fillText(L('空膛 (R)','Empty (R)'),X-40,gy(X)-84)}}
 if(s.mort>0){if(s.load.mortar||s.al.some(a=>a.type=='engineer'&&!a.charge&&Math.abs(a.x-MORT+34)<30))loading(MORT,1-s.mort/20,8);else{x.fillStyle='#fff';x.font='13px serif';x.fillText(L('空膛 (R)','Empty (R)'),MORT-40,gy(MORT)-84)}}
 for(let c of COVER)bags(c-32,3);
 for(let m of s.mines){let y=gy(m.x);oval(m.x,y-3,11,5,'#3d4630');x.fillStyle=performance.now()%900<450?'#ff3b2a':'#7a1a12';x.fillRect(m.x-2,y-10,4,4)}
 if(s.mineT>0){let mx=p.x+p.face*18,my=gy(mx);oval(mx,my-3,11,5,'#3d463088');box(mx-24,my-22,48,7,'#1c100b',2);x.fillStyle='#ff8a1f';x.fillRect(mx-22,my-20,44*(1-s.mineT/2),3)}
 for(let a of s.al)if(a.plant>0){let my=gy(a.x);box(a.x-20,my-20,40,6,'#1c100b',2);x.fillStyle='#ffd23d';x.fillRect(a.x-18,my-18,36*(a.plant/1.5),2)}
 for(let k of s.packs){box(k.x-12,gy(k.x)-16,24,16,'#5c6b36');x.fillStyle='#ffd21f';x.fillRect(k.x-7,gy(k.x)-11,14,4)}
 for(let z of s.zones){if(z.kind==='flame'){for(let i=0;i<13;i++){let xx=z.x+(i*29%220)-110,yy=gy(z.x)-8-(i*17%34);x.fillStyle=`rgba(255,${90+(i%3)*35},20,${Math.min(.72,z.t/4)})`;x.beginPath();x.ellipse(xx,yy,8+(i%4)*3,17+(i%5)*3,Math.sin(now/180+i)*.12,0,Math.PI*2);x.fill()}}else{x.fillStyle=`rgba(200,200,195,${Math.min(.55,z.t/5)})`;for(let i=0;i<14;i++){x.beginPath();x.arc(z.x+(i*37%220)-110,gy(z.x)-14-i*23%70+4*Math.sin(now/400+i),28,0,7);x.fill()}}}
 for(let f of s.shots){let a=Math.min(1,f.t/.08),mx=(f.x+f.X)*.5,my=(f.y+f.Y)*.5;x.lineWidth=f.player?2.4:1.8;x.strokeStyle=`rgba(255,225,140,${.32*a})`;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(mx,my);x.stroke();x.strokeStyle=`rgba(255,250,210,${.82*a})`;x.beginPath();x.moveTo(mx,my);x.lineTo(f.X,f.Y);x.stroke()}
 for(let f of s.fx){if(f.r>9){let n=q*3+1;for(let i=0;i<n;i++)oval(f.x+Math.cos(i*2.4)*i*9,f.y-Math.abs(Math.sin(i*2.4))*i*11,f.t*70,f.t*60,['#ffdc55','#ff8a1f','#6b4a3a'][i%3])}else oval(f.x,f.y,f.r,f.r,'#b01810')}
 for(let n of s.nades){if(n.t<0)continue;x.save();x.translate(n.x,n.y);if(n.rk){x.rotate(Math.atan2(n.vy,n.vx));box(-12,-4,22,8,'#4d5a35');box(8,-3,8,6,'#8a3a22');spark(-16,0)}else{x.rotate(n.x/14);
  if(n.kind==3){box(-5,-5,10,15,'#9fe0c0aa',4);box(-2,-11,4,7,'#cfeee0',1);x.fillStyle='#e8862a';x.fillRect(-3,1,6,7);x.fillStyle='#ffffffaa';x.fillRect(-3,-3,2,8);for(let[r,c]of[[5,'#ff7a1a'],[2.5,'#ffe27a']]){x.fillStyle=c;x.beginPath();x.arc(Math.sin(n.t*30)*2,-14,r,0,7);x.fill()}}else if(n.kind==1){box(-4,-8,8,15,'#8b9096');x.fillStyle='#ffd21f';x.fillRect(-4,-2,8,3)}else if(n.kind==2){box(-6,-8,12,15,'#7fbf6a',3);box(-4,-11,8,3,'#ddd')}else{oval(0,0,6,7,'#3a4526');limb([[0,-7],[6,-9]],2,'#999')}}x.restore()}
 for(let b of s.bits){if(b.gib){x.save();x.translate(b.x,b.y-7);x.rotate(b.x/11);if(b.gib=='head'){oval(0,0,7,7,'#e0ac7c');oval(0,-5,9,5,b.side?'#85743a':'#2c4563')}else{limb([[-9,0],[7,2]],5,b.side?'#85743a':'#41658c');oval(10,2,3,3,'#e0ac7c')}oval(-5,3,3,2,'#8d0d08');x.restore();continue}x.fillStyle='#4a2e1e';x.fillStyle=b.c||'#4a2e1e';x.fillRect(b.x,b.y-4,b.k?6:b.c?3:5,b.c?3:5)}
 for(let m of s.smoke){x.fillStyle=`rgba(150,135,120,${Math.min(.5,m.t/6)})`;x.beginPath();x.arc(m.x,m.y,m.r,0,7);x.fill()}
 for(let{x0,y0,X,H,t}of s.flies)oval(x0+(X-x0)*t,y0+(gy(X)-y0)*t-H*t*(1-t),7,7,'#222');
 if(!s.use&&[BASE,TOWER,CAN,MORT,FRONT,MG].some(X=>Math.abs(p.x-X)<45)){box(p.x-42,gy(p.x)-84,84,20,'#2a1a14');x.fillStyle='#fff';x.textAlign='center';x.font='12px serif';x.fillText(L('按 E 使用','Press E'),p.x,gy(p.x)-70);x.textAlign='left'}
 x.restore();
 const dk=dark(s.clock);x.fillStyle=`rgba(14,24,62,${dk*.46})`;x.fillRect(0,0,960,450);
 if(s.rain){x.strokeStyle='#bcd4ff88';x.lineWidth=1;x.beginPath();for(let i=0;i<(q?150:60);i++){let X=(i*97+now/6)%1000-20,Y=(i*53+now/1.4)%470-20;x.moveTo(X,Y);x.lineTo(X-4,Y+14)}x.stroke()}
 if(s.weather=='snow'){x.fillStyle='#ffffffdd';for(let i=0;i<(q?140:50);i++){let X=(i*97+now/30+18*Math.sin(now/700+i))%980-10,Y=(i*53+now/16)%460;x.fillRect(X,Y,2+i%2,2+i%2)}}
 if(s.weather=='rain'||s.weather=='snow'){let f=x.createRadialGradient(480,240,260,480,240,560);f.addColorStop(0,'#0000');f.addColorStop(1,'rgba(30,38,52,.6)');x.fillStyle=f;x.fillRect(0,0,960,450)}
 if(s.weather=='hot'){x.fillStyle=`rgba(255,190,60,${.1+.03*Math.sin(now/300)})`;x.fillRect(0,0,960,450)}
 if(s.blind>0&&!(s.down>0)){x.fillStyle=`rgba(255,255,255,${Math.min(.96,s.blind)})`;x.fillRect(0,0,960,450)}
 if(s.use=='bed'){let h=Math.floor(6+s.clock/10)%24;x.fillStyle='#000a';x.fillRect(250,120,460,86);x.fillStyle='#fff';x.textAlign='center';x.font='bold 22px serif';x.fillText(L('1937年8月'+(13+Math.floor((s.clock+60)/240))+'日 · 上海保卫战','August '+(13+Math.floor((s.clock+60)/240))+', 1937 · Battle of Shanghai'),480,155);x.font='16px serif';x.fillText(L('坚守阵地 · ','Defending Shanghai · ')+String(h).padStart(2,'0')+':00 · '+(s.rain?L('下雨','Rain'):s.night?L('夜晚','Night'):L('晴朗','Clear')),480,188);x.textAlign='left'}
 if(q>1){x.fillStyle='#ffcf6a';for(let i=0;i<40;i++){let X=(i*137+now/(30+i%5*9))%960,Y=430-(i*61+now/(18+i%7*4))%400;x.fillRect(X,Y,2,2)}
  let v=x.createRadialGradient(480,220,230,480,220,580);v.addColorStop(0,'#0000');v.addColorStop(1,'#1a0500aa');x.fillStyle=v;x.fillRect(0,0,960,450)}
 if(s.arr)return caption();
 const fmt=n=>n>=1e9?(n/1e9).toFixed(1).replace(/\.0$/,'')+'b':n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'k':String(Math.floor(n));
 const hudCard=(X,Y,W,H)=>{x.save();x.fillStyle='rgba(20,14,11,.76)';x.strokeStyle='#8a6b45';x.lineWidth=1.5;x.beginPath();x.roundRect(X,Y,W,H,8);x.fill();x.stroke();x.restore()};
 // Subtle tactical aiming reticle (tightens when steady-aiming)
 if(!(s.down>0)&&s.use!='bed'&&!isC(s.use)){let r=s.aim?6:11;x.save();x.strokeStyle=s.aim?'rgba(255,210,106,.9)':'rgba(255,235,195,.75)';x.lineWidth=1.5;x.beginPath();x.arc(msx,msy,r,0,Math.PI*2);x.moveTo(msx-r-4,msy);x.lineTo(msx-r+2,msy);x.moveTo(msx+r-2,msy);x.lineTo(msx+r+4,msy);x.moveTo(msx,msy-r-4);x.lineTo(msx,msy-r+2);x.moveTo(msx,msy+r-2);x.lineTo(msx,msy+r+4);x.stroke();x.fillStyle='#ffd26a';x.fillRect(msx-1,msy-1,2,2);x.restore()}
 if(s.down>0){x.fillStyle='#3a0000aa';x.fillRect(0,0,960,450);x.fillStyle='#fff';x.textAlign='center';x.font='bold 34px serif';x.fillText(L('负伤 · ','Wounded · ')+Math.ceil(s.down)+' s',480,220)}
 // Compact top HUD cards (tightly sized to content, font -1px, no 222 spoiler)
 hudCard(10,8,134,42);x.textAlign='left';x.fillStyle='#ffd27c';x.font='bold 12px serif';x.fillText(s.name,18,25,118);x.fillStyle='#d8c7a8';x.font='10px serif';x.fillText(L('勋章 ','ACH ')+AP.got.length+'/'+ACH.length+L(' · 击杀 ',' · KILLS ')+fmt(AP.kills),18,41,118);
 hudCard(370,8,220,42);x.textAlign='center';x.fillStyle='#f3eee3';x.font='bold 11px serif';x.fillText(L('阵地控制 · ','LINE CONTROL · ')+Math.ceil(s.cap)+'%',480,22);bar(382,28,196,s.cap,s.cap>75?'#f4f0e4':s.cap>50?'#ffd21f':s.cap>25?'#e0372b':'#7a0f0a','');if(s.cap<=5){x.fillStyle='#000';x.fillRect(384,30,192,9)}
 hudCard(868,8,82,42);x.textAlign='right';x.fillStyle='#ffd27c';x.font='bold 14px serif';x.fillText(L('第 '+Math.min(222,s.w)+' 波','WAVE '+Math.min(222,s.w)),942,25);x.fillStyle='#e4d7c2';x.font='11px serif';x.fillText(L('敌军 · ','Enemies · ')+s.en.length,942,41);
 if(covered(p.x)&&!s.use){hudCard(868,54,82,20);x.fillStyle='#8fd0ff';x.font='bold 10px serif';x.fillText(L('🛡 掩护中','🛡 IN COVER'),942,68)}
 if(s.rest){hudCard(404,56,152,24);x.textAlign='center';x.fillStyle='#ffd27c';x.font='bold 12px serif';x.fillText(L('下一波 · ','NEXT · ')+Math.ceil(s.t)+' s',480,72)}
 // Center announcements & combo popups
 if(s.mt>0){x.textAlign='center';x.fillStyle='#fff';x.font='bold 21px serif';x.fillText(s.msg,480,108)}if(s.comboT>0){s.comboT-=.016;x.textAlign='center';x.fillStyle='#ffd36a';x.font='bold 25px serif';x.fillText(s.comboPop||'INSTANT KILL',480,144)}else s.combo=0;
 // Compact bottom HUD cards
 x.textAlign='left';let g=GUNS[s.gun];hudCard(10,396,360,44);
 x.fillStyle='#ffe2a0';x.font='bold 11px serif';x.fillText(`${g.n} ${s.ammo[s.gun]}/${s.res[s.gun]}${s.rl?L(' · 装填',' · RELOAD'):''}`,20,413);
 x.textAlign='right';x.fillStyle='#d8c7a8';x.font='10px serif';x.fillText(`${THR[s.thr]} ×${s.tn[s.thr]} (F)`,360,413);
 x.textAlign='left';bar(20,420,340,p.hp/2,p.hp>80?'#d8201a':'#ff4d3d',L('生命 ','HP ')+Math.ceil(p.hp)+'/200'+((s.healing-=.016)>0?L(' +治疗',' +HEAL'):''));
 if(s.mineT>0)bar(380,376,200,(1-s.mineT/2)*100,'#ff6b35',L('正在埋设地雷...','Placing mine...'));
 if(typeof achToast!=='undefined'&&achToast){let a=Math.min(1,achToast.t*2,(4-achToast.t)*4+0.2);x.save();x.globalAlpha=Math.max(0,a);hudCard(718,56,232,44);x.textAlign='left';x.fillStyle='#ffd27c';x.font='bold 10px serif';x.fillText(L('🏅 解锁成就','🏅 ACHIEVEMENT UNLOCKED'),728,71);x.fillStyle='#fff3d1';x.font='bold 12px serif';x.fillText(achToast.title,728,89,212);x.restore()}
 x.textAlign='left';if(s.use=='mg'||s.use=='tower'&&p.h<150)bar(14,100,190,s.heat,s.hot?'#e0372b':'#f0a020',L('枪管热度','Heat'));if(s.use=='tower'&&p.h>150){hudCard(10,56,214,24);x.fillStyle='#ffd27c';x.font='bold 11px serif';x.fillText(L('狙击位 · 250 伤害 · 穿透','SNIPER · 250 DMG · PIERCING'),20,72)}
 if(isC(s.use)){box(14,104,252,246,'#171d1bdd',8);box(20,110,54,230,'#30382f',6);x.fillStyle='#d9c49b';x.font='bold 12px serif';x.fillText(s.use==='mortar'?L('迫击炮瞄准镜','MORTAR SIGHT'):L('野战炮瞄准镜','FIELD GUN SIGHT'),88,126);for(let i=1;i<=7;i++){x.fillStyle=i===s.g?'#ffd27c':'#c2b69d';x.fillText(i,30,104+i*30);x.fillRect(44,99+i*30,22,2)}box(16,90+s.g*30,62,18,'#a83a30');x.fillStyle='#fff';x.fillText(L('射程 ','RANGE ')+s.g+L('  ·  风速 ','  ·  WIND ')+s.wind,88,149);bar(88,160,158,100*(1-(s.use==='mortar'?Math.max(0,s.mort)/20:s.sh[s.use]/3)),'#c84a36',(s.use==='mortar'?s.mort:s.sh[s.use])>0?(s.load[s.use]?L('装填中','RELOADING'):L('空膛 · 按 R 装填','EMPTY · PRESS R')):L('炮弹就绪','SYSTEM READY'));x.fillStyle='#d5c5a7';x.font='11px serif';x.fillText(L('W / S  调整射程','W / S  ADJUST RANGE'),88,192);x.fillText(L('空格键  开炮','SPACE  FIRE'),88,210);x.fillText(s.use==='mortar'?L('8发齐射','8-ROUND SALVO'):L('单发炮击','SINGLE ROUND'),88,228);x.fillStyle='#8e9b83';x.fillText(L('野战炮兵  /  ','FIELD ARTILLERY  /  ')+(s.use==='mortar'?'M-02':'C-01'),88,330)}
 if(s.reloadAnim>0)bar(144,376,150,(1-s.reloadAnim/1.2)*100,'#f0bd55',L('装填中','RELOADING'));if(s.aim||s.steady<1)bar(14,376,120,s.steady*100,'#8fd0ff',L('稳定瞄准','Steady Aim'));
 if(s.rs>0)bar(380,376,200,s.rs*50,'#8fd0ff',L('补给中','Restocking'));
 if(s.pow!=null)bar(380,376,200,s.pow*100,'#f0a020',L('松开投掷','Release to throw'));
}
const UNLOCK_WAVES=[1,20,35,50,75,100];
const ARM_ORDER={m:['m0','m2','m1','m8','m7','m10'],s:['s6','s3','s5','s4','s9'],t:['t0','t2','t1','t3','t4']};
function reqWave(code){
 const row=ARM_ORDER[code?.[0]];
 const idx=row?row.indexOf(code):-1;
 return idx>=0?UNLOCK_WAVES[idx]:1;
}
function bestWave(){return Math.max(S?.w||0,typeof ST!=='undefined'?ST.wave||0:0)}
function mark(){
 const bw=bestWave();
 for(let b of document.querySelectorAll('#arm button')){
  let g=b.dataset.g||'',n=+g.slice(1),req=reqWave(g),locked=g&&g!=='r'&&bw<req;
  b.disabled=locked;
  b.className=(!locked&&((g[0]=='m'&&n==S.prim)||(g[0]=='s'&&n==S.side)||(g[0]=='t'&&n==S.thr)))?'on':(locked?'locked':'');
 }
 if(typeof syncWeaponLabels==='function')syncWeaponLabels();
}
function bindArmBtn(b){
 b.onclick=()=>{b.blur();if(!on)return;let g=b.dataset.g,n=+g.slice(1),req=reqWave(g);
  if(g&&g!=='r'&&bestWave()<req)return say(L('需要到达第 '+req+' 波解锁','Unlocks at Wave '+req));
  if(g=='r'){S.rs=0;say('Stay here 2 s to reload')}else if(g[0]=='t'){S.thr=n;say('Throwable: '+THR[n])}else{if(g[0]=='m')S.prim=n;else S.side=n;equip(n);say('Weapon: '+GUNS[n].n)}S.rl=0;S.pow=null;S.burst=0;mark()};
}
for(let b of document.querySelectorAll('#arm button'))bindArmBtn(b);
function pause(v){if(!on)return;paused=v;switchMusic(v?'ending':'battle');$('m').hidden=!v;$('res').hidden=!v;keys={};mouse.d=false}
const code=e=>e.code.startsWith('Key')?e.code[3].toLowerCase():e.code.startsWith('Digit')?e.code[5]:e.code=='Space'?' ':e.key.toLowerCase();
onkeydown=e=>{let k=code(e);if(EP){e.preventDefault();if(!e.repeat){if(k=='escape')epEnd();else if(k=='enter'||k==' ')epNext()}return}if(!on)return;if(k=='escape')return pause(!paused);if(S.arr){if(k=='enter'){e.preventDefault();S.en=[];finish(S.arr.how)}return}if(paused||S.down>0)return;if(k==' '||e.target!=document.body)e.preventDefault();
 keys[k]=true;if(e.code)keys[e.code.toLowerCase()]=true;let s=S,p=s.p,c=isC(s.use);if(e.repeat)return;
 if(k=='e')use();if(k=='g'){s.follow=!s.follow;say(s.follow?'Entire army: follow me':'Entire army: return to formation')}if(k=='r'){if(s.use=='mortar'){if(s.mort>0)s.load.mortar=true}else if(s.use=='base'||s.use=='front'){if(s.sh[s.use]>0)s.load[s.use]=true}else reload()}
 if(k=='1'||k=='2')equip(k=='1'?s.prim:s.side);
 if(k=='q'){equip(s.gun==s.prim?s.side:s.prim);say('Weapon: '+GUNS[s.gun].n)}
 if(s.use=='tower'&&(k=='w'||k=='s')){s.towerFloor=k=='w'?2:1;s.p.h=k=='w'?200:135;s.p.vy=0;s.aim=false}
 if(k=='z')toggleAim();
 if(s.use=='mortar'&&k==' '){if(s.mort<=0){for(let i=0;i<7;i++)s.smoke.push({x:MORT+Math.sin(.98-(s.g-4)*.12)*66+i*2,y:gy(MORT)-24-Math.cos(.98-(s.g-4)*.12)*66-i*3,t:1.6,r:6+i});AP.mortars++;if(AP.mortars>=10)award('artillery');saveAch();for(let i=0;i<8;i++){lob(MORT+Math.sin(.98-(s.g-4)*.12)*62,gy(MORT)-24-Math.cos(.98-(s.g-4)*.12)*62,MORT+450+s.g*220+(R()-.5)*260+s.wind,'en',R()<.2?100:75,1.7,1.7);Object.assign(s.nades[s.nades.length-1],{me:1,big:1,t:-i*.15});setTimeout(()=>beep(55,.3),i*150)}s.mort=20;say('Mortar salvo!')}return}
 if(c){if(k=='w')s.g=Math.min(7,s.g+1);if(k=='s')s.g=Math.max(1,s.g-1);
  if(k==' '&&s.use!='mortar'&&s.sh[s.use]<=0){let x0=s.p.x;let a=-.28-(s.g-4)*.06,mx=x0+2+Math.cos(a)*76+Math.sin(a)*8.5,my=gy(x0+10)-37+Math.sin(a)*76-Math.cos(a)*8.5,X=x0+150+70+s.g*250+s.wind+(R()*60-30);
   s.flies.push({x0:mx,y0:my,X,H:gy(X)-my-Math.tan(a)*(X-mx),t:0});for(let i=0;i<5;i++)s.smoke.push({x:mx+i*5,y:my-i*2,t:1.2,r:6+i*2});s.fx.push({x:mx,y:my,t:.12,r:11});s.sh[s.use]=3;beep(70,.25)}}
 else if(k=='w'&&!s.use&&!s.p.h){s.p.vy=320;s.p.h=1}
 if(k=='f'&&!s.use&&s.pow==null&&!(s.mineT>0)&&!(s.ncd>0)){
  if(s.thr==4){
   if(s.tn[4]==null)s.tn[4]=4;
   if(p.x<=TOWER+20){say('不能在瞭望塔后方埋雷 No mines behind tower!');return}
   if(s.tn[4]<=0){say('没有地雷了 No mines left!');return}
   if(s.mines.length>=8){say('Max 8 mines active');return}
   s.mineT=2;say('正在埋设地雷 Placing mine (2s)...');return;
  }
  if(s.tn[s.thr]>0){s.pow=0;s.src='f'}
 }};
onkeyup=e=>{keys[code(e)]=false;if(e.code)keys[e.code.toLowerCase()]=false};
cv.onmousemove=e=>{if(!S)return;let r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*960/r.width,Y=(e.clientY-r.top)*450/r.height;msx=X;msy=Y;mouse.x=X/S.z+S.cam;mouse.y=(Y-(S.yOff??360*(1-S.z)))/S.z};
cv.onmousedown=e=>{if(EP){if(e.button==0)epNext();return}cv.onmousemove(e);if(e.button==0)mouse.d=true;else if(e.button==2&&on&&!paused&&!S.arr&&!(S.down>0))toggleAim()};onmouseup=e=>{if(e.button==0)mouse.d=false};cv.oncontextmenu=e=>e.preventDefault();
onblur=()=>pause(true);
let seen=false;
$('go').onclick=()=>{document.activeElement.blur();if(seen)return start();intro()};
$('res').onclick=()=>{document.activeElement.blur();pause(false)};
function poster(){let g=x.createLinearGradient(0,0,0,450);g.addColorStop(0,'#2a0d08');g.addColorStop(.6,'#b8441c');g.addColorStop(1,'#2a140c');x.fillStyle=g;x.fillRect(0,0,960,450);
 let r=x.createRadialGradient(660,200,20,660,200,260);r.addColorStop(0,'#ffe39a');r.addColorStop(1,'#ffb04000');x.fillStyle=r;x.fillRect(400,0,560,450);
 x.fillStyle='#4a1c12';x.beginPath();x.moveTo(0,450);for(let i=0;i<=960;i+=40)x.lineTo(i,290+40*Math.sin(i/90)+15*Math.sin(i/27));x.lineTo(960,450);x.fill();
 for(let[X,Y,k,t,fl]of[[840,400,3.6,'rifle',0],[500,450,3,'launcher',0],[650,475,5,'mg',1]]){x.save();x.translate(X,Y);x.scale(k,k);man(0,0,{type:t,flash:fl},1);x.restore()}
 for(let i=0;i<22;i++)oval(390+i*30,440+i%3*7,26,14,i%2?'#7d6040':'#94744c');
 $('m').style.backgroundImage=`linear-gradient(90deg,#140a06f2 30%,#140a0699 45%,#0000 65%),url(${cv.toDataURL()})`}
poster();gateModes();refreshAch();
let last=0;requestAnimationFrame(function loop(t){let dt=Math.min(.05,(t-last)/1000);last=t;if(on&&!paused)step(dt);if(EP)drawEpilogue(dt);else if(S)draw();requestAnimationFrame(loop)});
