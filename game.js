var EP=null;
const $=id=>document.getElementById(id),cv=$('c'),x=cv.getContext('2d'),R=Math.random;
let CW=960;
function fitCanvas(){
 const r=cv.getBoundingClientRect();
 if(!r.width||!r.height)return;
 CW=Math.max(720,Math.min(1400,Math.round(450*(r.width/r.height))));
 if(cv.width!==CW)cv.width=CW;
 if(cv.height!==450)cv.height=450;
}
window.addEventListener('resize',()=>{fitCanvas();setTimeout(fitCanvas,150)});
window.addEventListener('orientationchange',()=>setTimeout(fitCanvas,200));
fitCanvas();
const ft=x.fillText.bind(x);x.fillText=(t,X,Y)=>{x.save();x.font=x.font.replace(/serif$/,'"Noto Sans SC",sans-serif');x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#2a0f08';x.strokeText(t,X,Y);if(x.fillStyle=='#ffffff')x.fillStyle='#ffe2a0';ft(t,X,Y);x.restore()};
try{$('gx').value=localStorage.gx??(matchMedia('(pointer:coarse)').matches?1:2);$('vol').value=localStorage.vol??4;$('mus').value=localStorage.mus??3}catch(e){}
function labels(){$('gxVal').textContent=['低','中','高'][+$('gx').value];$('volVal').textContent=$('vol').value+'/10';$('musVal').textContent=$('mus').value+'/10'}
labels();$('gx').onchange=$('vol').onchange=$('mus').onchange=()=>{labels();try{localStorage.gx=$('gx').value;localStorage.vol=$('vol').value;localStorage.mus=$('mus').value}catch(e){};if(typeof updateMusicVolume==='function')updateMusicVolume()};
 let A,NB,voices=0;function noise(type,f,v,d){if(voices>14)return;if(!NB){NB=A.createBuffer(1,A.sampleRate,A.sampleRate);let c=NB.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=R()*2-1}
 voices++;setTimeout(()=>voices=Math.max(0,voices-1),(d+.05)*1000);
 let t=A.currentTime,n=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();n.buffer=NB;l.type=type;l.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(l).connect(g).connect(A.destination);n.start(t,R()*.4,d+.02)}
function beep(f,d=.08){let v=$('vol').value/10*.12;if(!A||!v)return;
 noise('highpass',1800+f*4,v*1.6,.025);noise('lowpass',350+f*9,v*3,d*2+.05);noise('bandpass',500,v*.5,d*4+.12);tone(f+60,d+.05,v*1.4,'sine',35)}
function tone(f,d,v,type,end){if(voices>14)return;voices++;setTimeout(()=>voices=Math.max(0,voices-1),(d+.05)*1000);let t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(A.destination);o.start(t);o.stop(t+d)}
let last2={};function once(k,gap){if(!A||A.currentTime-(last2[k]||0)<gap)return false;return last2[k]=A.currentTime,true}
function hitSound(){let v=$('vol').value/10*.12;if(!v||!once('hit',.07))return;tone(900,.06,v*.5,'triangle',140);if(once('pain',.45))tone(190+R()*90,.28,v*.35,'sawtooth',90)}

const endingTrack=new Audio('music/ending.mp3');
const battleTrack=new Audio('music/battle.mp3');
const hornAudio=new Audio('music/horn.mp3');
hornAudio.preload='auto';
endingTrack.loop=true;battleTrack.loop=true;
const unlockAudio=()=>{
 if(A&&A.state==='suspended')A.resume().catch(()=>{});
 if(musicModeNow){const t=musicModeNow==='battle'?battleTrack:endingTrack;if(t.paused)t.play().catch(()=>{})}
};
document.addEventListener('pointerdown',unlockAudio,{passive:true});
document.addEventListener('keydown',unlockAudio,{passive:true});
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
const COVER=[1030,1400,1675,1890,1215,1510,MG+60,1990,2180,2320,2620];
const covered=X=>COVER.some(c=>Math.abs(X-c)<45);
const GUNPOS=[['base',CAN],['front',FRONT]];
let LANG=(()=>{try{return localStorage.getItem('fieldLang')||'en'}catch(e){return 'en'}})();
const L=(zh,en)=>LANG==='zh'?zh:en;
const isC=u=>u=='base'||u=='mortar'||u=='front';
const isVeh=o=>o.type=='tank'||o.type=='car'||o.type=='truck'||o.type=='openTruck';
const GUNS=[
 {zh:'中正式步枪',en:'Type 24 Rifle',get n(){return L(this.zh,this.en)},mag:5,cd:.8,dmg:60,head:100},
 {zh:'捷克式轻机枪',en:'ZB-26 LMG',get n(){return L(this.zh,this.en)},mag:50,cd:.15,dmg:22.5,head:45},
 {zh:'榴弹步枪',en:'Grenade Rifle',get n(){return L(this.zh,this.en)},mag:6,cd:1,dmg:60},
 {zh:'沙鹰',en:'Deagle',get n(){return L(this.zh,this.en)},mag:7,cd:.7,dmg:49,head:98},
 {zh:'左轮',en:'Revolver',get n(){return L(this.zh,this.en)},mag:6,cd:.8,dmg:104,head:208},
 {zh:'连发手枪',en:'Burst Pistol',get n(){return L(this.zh,this.en)},mag:24,cd:.46,dmg:20,head:40},
 {zh:'1912',en:'1912',get n(){return L(this.zh,this.en)},mag:8,cd:.4,dmg:16,head:32},
 {zh:'冲锋枪',en:'Submachine Gun',get n(){return L(this.zh,this.en)},mag:100,cd:.1,dmg:25,head:50},
 {zh:'反坦克火箭筒',en:'AT Launcher',get n(){return L(this.zh,this.en)},mag:6,cd:1.5,dmg:300},
 {zh:'号角',en:'Horn',get n(){return L(this.zh,this.en)},mag:10,cd:6,dmg:25,head:25},
 {zh:'轻型狙击枪',en:'Light Sniper',get n(){return L(this.zh,this.en)},mag:5,cd:.9,dmg:250,head:500},
 {zh:'驳壳枪',en:'Mauser C96',get n(){return L(this.zh,this.en)},mag:15,cd:.2,dmg:32,head:64}
];

const THR_DATA=[['木柄手榴弹','Stick Grenade'],['闪光弹','Flash'],['烟雾弹','Smoke'],['火焰瓶','Flame bottle'],['地雷','Landmine'],['炸药包','Explosive Bag']];
const THR=new Proxy(THR_DATA,{get:(t,p)=>typeof p==='string'&&!isNaN(p)?L(t[p][0],t[p][1]):t[p]});
var EP=null;
let S,on=false,paused=false,keys={},mouse={x:0,y:0,d:false},msx=700,msy=300,tutorialTimer=0;
function showTutorial(message){const el=$('tutorial');if(!el)return;el.textContent=message;el.hidden=false;clearTimeout(tutorialTimer);tutorialTimer=setTimeout(()=>{el.hidden=true},5200)}
function tutorialGun(){if(!S?.tutorial||S.tutorial.gun>=5)return;S.tutorial.gun++;showTutorial(L('战场提示 · Z 稳定瞄准  |  F 投掷手雷  |  G 集结全军  |  1 / 2 或 Q 切换武器','FIELD TIP · Z aim steadily  |  F throw a grenade  |  G gather the entire army  |  1 / 2 or Q switch weapons'));}
const ACH=[['first','First Victory','Win a wave'],['marksman','Marksman','Score 25 precision hits'],['defender','Defender','Reach wave 10'],['artillery','Thunder Crew','Fire 10 mortar salvos'],['veteran','Veteran','Defeat 250 enemies'],['arsenal','Full Arsenal','Reload 50 times'],['hardwin','Hard Won','Win on Hard difficulty']];
const progress=()=>{try{return JSON.parse(localStorage.fieldAch||'{}')}catch(e){return {}}};
let AP=Object.assign({kills:0,precision:0,mortars:0,reloads:0,got:[],won:false,normalWin:false,hardWin:false},progress());
let achDirty=0;const saveAch=()=>{achDirty=1};setInterval(()=>{if(achDirty){achDirty=0;try{localStorage.fieldAch=JSON.stringify(AP);if(typeof saveProfile==='function')saveProfile()}catch(e){}}},2000);
function award(k){if(!AP.got.includes(k)){AP.got.push(k);saveAch();if(S)say('ACHIEVEMENT UNLOCKED · '+ACH.find(a=>a[0]===k)[1])}}
function achProgress(k){return ({first:[AP.won?1:0,1],marksman:[AP.precision,25],defender:[Math.min(10,S?.w||0),10],artillery:[AP.mortars,10],veteran:[AP.kills,250],arsenal:[AP.reloads,50],hardwin:[AP.hardWin?1:0,1]})[k]||[0,1]}
function refreshAch(){let el=$('achList');if(!el)return;el.innerHTML='';let icons=['⚑','✦','🛡','✹','★','⚙','♜'];ACH.forEach(([k,n,d],i)=>{let ok=AP.got.includes(k),[v,max]=achProgress(k),card=document.createElement('article');card.className='ach-card'+(ok?' unlocked':'');let medal=document.createElement('div');medal.className='ach-medal';medal.textContent=ok?(icons[i]||"★"):'🔒';let info=document.createElement('div'),name=document.createElement('div'),desc=document.createElement('div'),state=document.createElement('div');name.className='ach-name';name.textContent=n;desc.className='ach-desc';desc.textContent=d;state.className='ach-state';state.textContent=ok?'MEDAL EARNED':'PROGRESS  '+Math.min(v,max)+' / '+max;info.append(name,desc,state);card.append(medal,info);el.append(card)});let pct=AP.got.length/ACH.length*100;let total=document.querySelector('#achPanel .ach-total');if(total){total.querySelector('strong').textContent=AP.got.length+' / '+ACH.length;total.querySelector('.ach-track i').style.width=pct+'%'}$('achHint').textContent=AP.got.length===ACH.length?'ALL MEDALS SECURED':'Field medals: '+(ACH.length-AP.got.length)+' remaining.'}
function gateModes(){let df=$('df');for(let o of df.options)o.disabled=(o.value==='extreme'&&!AP.hardWin);if(df.selectedOptions[0]?.disabled)df.value='normal'}
$('achBtn').onclick=()=>{$('achPanel').hidden=!$('achPanel').hidden;refreshAch()};

function start(){
 gateModes();if($('df').selectedOptions[0]?.disabled)return;
 A=A||new AudioContext();A.resume();switchMusic('battle');
 const rawName=($('nm').value.trim()||(typeof PROFILE!=='undefined'&&PROFILE.name)||'').slice(0,24);
 if(typeof PROFILE!=='undefined'){PROFILE.name=rawName;if(typeof saveProfile==='function')saveProfile()}
 const D={normal:[3.75,1,2,5],hard:[1.25,25,3,10],extreme:[1.5,50,4,15]}[$('df').value];
 const maxHp=Math.round(200*(1+up('health')*.01));
 const isWaveZero=D[1]===1;
 S={
  difficulty:$('df').value,
  reloadAnim:0,
  combo:0,
  comboT:0,
  kills:0,
  score:0,
  mortars:0,
  reloads:0,
  name:rawName||L('无名战士','Unknown soldier'),
  int:D[0],
  w:isWaveZero?0:D[1]-1,
  startWave:D[1],
  hpStep:D[2],
  respawnTime:D[3],
  towerFloor:1,
  shopOpen:false,
  yOff:0,
  mort:0,
  aim:false,
  focusT:0,
  focusCd:0,
  focusTarget:null,
  p:{x:350,h:0,vy:0,hp:maxHp,max:maxHp,face:1},
  prim:0,side:6,thr:0,tn:[8,6,6,5,4,1],nades:[],
  al:[mk('rifle',470),mk('rifle',505),mk('mg',535)],
  bits:[],smoke:[],holes:[],corpses:[],
  rcd:0,steady:1,weather:'',zones:[],stains:[],mines:[],laid:0,clock:0,night:false,rain:false,wt:50,blind:0,packs:[],heat:0,hot:false,follow:false,
  en:[],shots:[],fx:[],gun:0,
  ammo:GUNS.map(g=>g.mag),
  res:[45,250,36,56,54,144,64,600,30,0,35,120],
  nade:3,cd:0,rl:0,
  sh:{base:0,front:0},
  load:{base:false,front:false,mortar:false},
  flies:[],gcd:{},g:4,use:null,cap:100,
  t:isWaveZero?D[0]:0,
  age:0,
  rest:isWaveZero,
  wind:0,cam:420,z:1,roll:{},msg:'',mt:0,
  tutorial:{gun:0,cannon:0,nearCannon:false}
 };
 if(typeof ARM_ORDER!=='undefined'&&typeof isOwned==='function'){
  const bestOf=list=>{for(let i=list.length-1;i>=0;i--)if(isOwned(list[i]))return +list[i].slice(1);return +list[0].slice(1)};
  S.prim=bestOf(ARM_ORDER.m);
  S.side=bestOf(ARM_ORDER.s);
  S.thr=bestOf(ARM_ORDER.t);
  S.gun=S.prim;
 }
 S.ec=1;S.dm=1;on=true;paused=false;$('m').hidden=true;$('start').hidden=true;$('end').hidden=true;
 if(isWaveZero){
  say(L('第 0 波 · 准备迎战！第 1 波即将来袭','Wave 0 · Prepare defenses! Wave 1 incoming'));
 }else{
  wave();
 }
 tutorialGun();mark()
}
const ZH=[
 [/^Wave (\d+): the last stand begins$/,'第 $1 波：背水一战开始'],
 [/^Wave (\d+) defeated$/,'第 $1 波已击退'],
 [/^Wave (\d+)$/,'第 $1 波'],
 [/^Ammo pack dropped$/,'弹药箱已空投'],
 [/^Ammo restocked$/,'弹药已补充'],
 [/^Base resupply · all weapons reloaded$/,'基地补给 · 全部武器已装填'],
 [/^Machine gun overheated$/,'机枪枪管过热'],
 [/^Mortar salvo!$/,'迫击炮齐射！'],
 [/^CANNON CRITICAL!$/,'火炮暴击！'],
 [/^GRENADE CRITICAL!$/,'手榴弹暴击！'],
 [/^CRITICAL HEADSHOT!$/,'暴击爆头！'],
 [/^CRITICAL HIT!$/,'暴击命中！'],
 [/^Headshot$/,'爆头'],
 [/^Aiming: steady$/,'进入稳定瞄准'],
 [/^Aim released$/,'解除稳定瞄准'],
 [/^Arms tired: aim released$/,'手臂疲劳：解除瞄准'],
 [/^Catch your breath first$/,'请先喘口气恢复体力'],
 [/^Entire army: follow me$/,'全军集结：跟随我'],
 [/^Entire army: return to formation$/,'全军解散：返回阵型'],
 [/^Back in the fight$/,'重返战场'],
 [/^War horn: \+10% DMG & DEF!$/,'冲锋号角：全队攻防 +10%！'],
 [/^War horn broke! Restock at base$/,'号角已损坏！请回基地补给'],
 [/^Enemy transport unloaded 5 troops!$/,'敌军运兵车卸下 5 名士兵！'],
 [/^Transport destroyed! (\d+)\/(\d+) passengers killed$/,'运兵车被摧毁！击毙 $1/$2 名乘员'],
 [/^Weapon: (.+)$/,'切换武器：$1'],
 [/^Throwable: (.+)$/,'切换投掷物：$1'],
 [/^ACHIEVEMENT UNLOCKED · (.+)$/,'解锁成就 · $1']
];
function say(t){
 if(!S)return;
 let msg=t;
 if(LANG==='zh'&&!/[\u4e00-\u9fa5]/.test(t)){
  for(const[re,rep]of ZH)if(re.test(t)){msg=t.replace(re,rep);break}
 }
 S.msg=msg;S.mt=3;
}
function horn(){let v=$('vol').value/10*.12;if(!A||!v)return;for(let[f,d]of[[196,0],[262,450],[392,900]])setTimeout(()=>{tone(f,1.4,v*1.6,'sawtooth');tone(f*1.5,1.4,v*.7,'square')},d)}
function playBugle(friend){
 const vol=+$('vol').value/10;
 if(!vol)return;
 if(friend){
  try{
   hornAudio.pause();
   hornAudio.volume=Math.min(1,vol);
   if(hornAudio.readyState>=1)hornAudio.currentTime=1.5;
   hornAudio.play().catch(()=>{});
  }catch(e){}
  return;
 }
 if(!A)return;
 let v=vol*.11;
 const notes=[[392,0,.18],[494,190,.18],[587,380,.22],[494,610,.16],[392,780,.36]];
 for(let[f,d,len]of notes)setTimeout(()=>{tone(f,len,v*1.35,'sawtooth');tone(f*2,len,v*.35,'triangle')},d);
}
const vary=d=>d+(R()*5|0)-2;
const enemyDamage=d=>d*S.dm+Math.max(0,(S.w-S.startWave)*S.hpStep*.75);
const up=k=>typeof upLv==='function'?upLv(k):0;
const power=()=>(1+(S.w-S.startWave)*S.hpStep*.00058)*(1+up('damage')*.01);
const hornBuff=(u,list)=>list.some(h=>h.type=='horn'&&h.hornT>0&&Math.abs(h.x-u.x)<195)||(list===S.al&&S.pHornT>0&&Math.abs(S.p.x-u.x)<235);
function hurt(e,d,explosive=false){const ally=S.al.includes(e);d=vary(d);if(e.type!='tank'&&e.type!='truck'&&covered(e.x))d*=.7+R()*.1;if(e.type=='tank')d*=explosive?2.1:.55;if(e.type=='truck')d*=explosive?1.8:(e.frontHit?.55:1);if(e.type=='shield'&&!e.walk)d*=.9;if(e.charge)d*=.5;if(explosive&&ally)d*=1-up('blastDef')*.01;if(hornBuff(e,S.en.includes(e)?S.en:S.al))d*=.9;if(e.type=='shield'&&R()<Math.min(.85,.35+d/300)){d*=.3;e.block=.25;tone(1400,.08,(+$('vol').value/10)*.08+.001,'square',700)}let before=e.hp;e.hp-=d;e.hit=.18;hitSound();for(let i=0;i<7;i++)S.bits.push({x:e.x,y:gy(e.x)-32,vx:(R()-.5)*180,vy:-R()*150,t:.42,c:e.type=='tank'?'#888':i%2?'#b51f2a':'#e14b3f'});if(before>0&&e.hp<=0&&S.en.includes(e)){S.kills++;AP.kills++;S.comboT=1.0;S.combo++;if(S.combo>=2)S.comboPop=L(S.combo+' 连杀 · INSTANT KILL','INSTANT KILL ×'+S.combo);
if(AP.kills>=250)award('veteran');saveAch()}}
function bleed(X,n){for(let i=0;i<n;i++)S.bits.push({x:X,y:gy(X)-20-R()*24,vx:(R()-.5)*190,vy:-R()*170,t:.45,c:R()<.5?'#ffd36a':'#c17a38'});}
function ouch(d,explosive=false){if(S.down>0)return;bleed(S.p.x,7);S.p.hp-=d*(covered(S.p.x)&&!(S.blowingHorn>0)?.7+R()*.1:1)*(hornBuff(S.p,S.al)?.9:1)*(explosive?1-up('blastDef')*.01:1);hitSound()}
function blast(X,r,d,list,f=.8,vehMult=1){S.fx.push({x:X,y:gy(X),t:.4,r:90});
 for(let i=0;i<22;i++)S.bits.push({x:X,y:gy(X)-4,vx:(R()-.5)*260,vy:-80-R()*300,t:.9});
 for(let i=0;i<9;i++)S.smoke.push({x:X+(R()-.5)*r,y:gy(X)-R()*30,t:3+R(),r:10+R()*14});S.holes.push({x:X,r:r*.4});if(S.holes.length>30)S.holes.shift();for(let e of list){let q=Math.abs(e.x-X),veh=isVeh(e);
if(q<r*1.6&&!veh){let k=(1-q/(r*1.6))*f*(covered(e.x)?.5:1)*(e.stun>0?1.4:1)*(e.choke?1.25:1),dir=e.x<X?-1:1;e.vk=dir*k*300;e.bt=.15;e.fvx=dir*k*430;e.fvy=k*420}if(q<r)hurt(e,d*(veh?vehMult:1),true)}if(list===S.al&&Math.abs(S.p.x-X)<r*1.6){S.pdir=S.p.x<X?-1:1;S.pbt=.15}beep(60,.3)}
const boost=u=>S.al.some(v=>v!==u&&v.type=='ammo'&&Math.abs(v.x-u.x)<170)?1.05:1;
const ff=()=>.2+R()*.2;
const slow=(X,f)=>{let z=S.zones.find(z=>Math.abs(z.x-X)<(z.radius||120));return (z?(z.slow??1-(1-f)*1.15):1)*(S.weather?.95:1)};
const boom=X=>{let crit=R()<.1;if(crit)say('CANNON CRITICAL!');blast(X,110,300*(crit?1.05+R()*.05:1)*power()*boost(S.p),S.en,1);for(let a of S.al)if(Math.abs(a.x-X)<110)hurt(a,200*ff());if(Math.abs(S.p.x-X)<110)ouch(200*ff())};

const G=900,rnd=()=>{let r=R();return r<.5?0:r<.6667?1:r<.8333?2:3};
function lob(x0,y0,X,list,d,fuse=2,T=.8){S.nades.push({x:x0,y:y0,vx:(X-x0)/T,vy:(gy(X)-5-y0-.5*G*T*T)/T,list,d,fuse,kind:0,t:0})}
function rocket(x0,X,list){let y0=gy(x0)-46,T=Math.abs(X-x0)/480+.15;S.nades.push({x:x0,y:y0,vx:(X-x0)/T,vy:(gy(X)-25-y0-210*T*T)/T,g:420,list,d:150,fuse:4,kind:0,t:0,rk:1,big:1});beep(80,.5)}
function satchelBoom(X,dir=1,depth=0){
 blast(X,165,360*power(),S.en,1.15,2.0);beep(45,.85);
 const count=5+(R()*6|0);
 let extraBags=0;
 for(let i=0;i<count;i++){
  const r=R();
  // 50% Frag, ~16% Flash, ~16% Smoke, ~16% Flame, 1% Landmine, 1% Extra Explosive Bag!
  const kind=r<.50?0:r<.66?1:r<.82?2:r<.98?3:r<.99?4:5;
  if(kind===5)extraBags++;
  const tx=Math.min(END-60,X+dir*(85+i*48+R()*85));
  lob(X,gy(X)-28,tx,'en',105*power(),2.5,.38+i*.06);
  Object.assign(S.nades[S.nades.length-1],{kind,me:1,impact:1,bagDir:dir,bagDepth:depth});
 }
 if(depth===0&&extraBags>=1&&typeof award==='function')award('another_one');
 if(depth===0&&extraBags>=2&&typeof award==='function')award('holy_two_bags');
}

function fly(n,dt){if((n.t+=dt)<0)return false;n.vy+=(n.g||(n.rk?60:G))*dt;n.x+=n.vx*dt;n.y+=n.vy*dt;
 if(n.rk)S.smoke.push({x:n.x-n.vx*.03,y:n.y,t:1.2,r:4});
 if(n.y>=gy(n.x)-4){if(n.rk||n.big||n.impact)return true;n.y=gy(n.x)-4;let m=(gy(n.x+4)-gy(n.x-4))/8;
  if(n.vy>140){n.vy*=-.3;n.vx*=.65}else n.vy=0;n.vx+=G*m/(1+m*m)*dt;n.vx*=1-1.2*dt}
 if((n.rk||n.impact)&&(n.list=='en'?S.en:S.al.concat(S.p)).some(u=>Math.abs(u.x-n.x)<18&&n.y>gy(u.x)-65))return true;
 return n.t>=n.fuse}
function pop(n){let s=S,p=s.p;
 if(n.kind==4){s.mines.push({x:n.x});beep(400,.06);return}
 if(n.kind==5){if((n.bagDepth||0)<2)satchelBoom(n.x,n.bagDir||1,(n.bagDepth||0)+1);else blast(n.x,145,280*power(),s.en,1,1.8);return}
 if(n.kind==2){s.zones.push({x:n.x,t:s.night?13:10,kind:'smoke',radius:130});return}
 if(n.kind==3){s.zones.push({x:n.x,t:7,kind:'flame',radius:120,slow:.8,tick:0});return}
 if(n.kind==1){let dur=(s.night?5.0:3.5),near=u=>Math.abs(u.x-n.x)<145,own=.2+R()*.2;
  for(let u of s.en)if(near(u))u.stun=n.list=='en'?dur:dur*own;
  for(let u of s.al)if(near(u))u.stun=n.list=='al'?dur:dur*own;
  if(near(p)&&!(s.down>0))s.blind=n.list=='al'?dur*.8:dur*own;s.fx.push({x:n.x,y:n.y,t:.25,r:8});beep(250,.3);return}
 let crit=(!n.big||n.me)&&R()<.1,d=n.d*(crit?1.05+R()*.05:1)*(n.me?power()*boost(s.p):1);if(crit&&n.me)say('GRENADE CRITICAL!');
 blast(n.x,(n.big?75:65)*(1+(n.mLv||0)*.02),d,n.list=='en'?s.en:s.al,n.rk?.65:n.big?.8:.45,n.me?1.4:1);let f=d*ff();
 if(n.list=='en'){if(n.me||n.rk)for(let a of s.al)if(Math.abs(a.x-n.x)<55)hurt(a,f,true);if(n.me&&Math.abs(p.x-n.x)<55)ouch(f,true)}
 else if(Math.abs(p.x-n.x)<60)ouch(d,true)}
function casing(X,Y,f){S.bits.push({x:X,y:Y,vx:-f*(65+R()*95),vy:-125-R()*115,t:1.8,c:'#d99a32',k:1,case:1})}
const nadeAt=n=>{let k=Math.max(0,Math.min(1,n.t/.8));return[n.x0+(n.X-n.x0)*k,n.y0+(gy(n.X)-5-n.y0)*k-(n.h||520)*k*(1-k)]};
const EQUIP=[.25,.4,.8,.1,.1,.1,.1,.25,1,.15,.45,.12];
function equip(i){let s=S;if(i==s.gun)return;s.gcd[s.gun]=s.cd;s.gun=i;s.cd=Math.max(EQUIP[i],s.gcd[i]||0);s.burst=0;s.rl=0;s.reloadAnim=0;tutorialGun()}
function reload(){
 if(S.use==='mortar'){if(S.mort>0&&!S.load.mortar){S.load.mortar=true;beep(300,.08);say(L('正在装填迫击炮...','Loading mortar...'))}return}
 if(S.use==='base'||S.use==='front'){if(S.sh[S.use]>0&&!S.load[S.use]){S.load[S.use]=true;beep(300,.08);say(L('正在装填火炮...','Loading cannon...'))}return}
 let i=S.gun;if(S.use||S.rl)return;if(!S.res[i])return say(L('没有备用弹药了，回基地补给！','No reserve ammo — restock at base!'));if(S.ammo[i]>=GUNS[i].mag)return;const rt=(i===11?1.8:1.2)*(1-up('reload')*.01);S.rl=rt;S.reloadAnim=rt;AP.reloads++;if(AP.reloads>=50)award('arsenal');saveAch();beep(200)
}
function trace(x0,y0,dx,dy,len){let segs=[],X=x0,Y=y0,sx=x0,sy=y0,done=0,b=0;
 for(;done<len;done+=8){X+=dx*8;Y+=dy*8;if(Y>gy(X)){X-=dx*8;Y=gy(X)-1;segs.push([sx,sy,X,Y]);if(b++)return segs;
   let m=(gy(X+4)-gy(X-4))/8,q=Math.hypot(m,1),nx=-m/q,ny=1/q,k=2*(dx*nx+dy*ny);dx-=k*nx;dy=-Math.abs(dy-k*ny);sx=X;sy=Y;len=Math.min(len,done+220);S.fx.push({x:X,y:Y,t:.15,r:4})}}
 segs.push([sx,sy,X,Y]);return segs}
const sway=()=>{const m=S.use=='tower'&&S.towerFloor===2?Math.max(.35,1-up('sniper')*.12):1;return S.aim?0:(Math.sin(performance.now()/420)*.018+Math.sin(performance.now()/270)*.009)*m};
function shoot(){
 if(S.down>0)return;
 let s=S,p=s.p,mg=s.use=='mg'||s.use=='tower'&&p.h<150,sn=s.use=='tower'&&!mg,lsn=!s.use&&s.gun==10,g=GUNS[s.gun],auto=mg||!s.use&&(s.gun==1||s.gun==7);
 if(s.cd>0||mg&&s.hot||s.use&&!mg&&!sn||!s.use&&s.rl)return;
 if(!s.use&&s.gun==9){if(!s.ammo[9])return say('War horn broken! Restock at base');s.ammo[9]--;const hDur=(isFinite(hornAudio.duration)&&hornAudio.duration>1.5)?(hornAudio.duration-1.5):13.5;s.cd=hDur;s.pHornT=hDur;s.blowingHorn=hDur;playBugle(true);if(!s.ammo[9]){s.fx.push({x:p.x+p.face*22,y:gy(p.x)-p.h-50,t:.25,r:10});for(let i=0;i<10;i++)s.bits.push({x:p.x+p.face*22,y:gy(p.x)-p.h-50,vx:(R()-.5)*180,vy:-80-R()*140,t:.6,c:'#f0c050',k:1});beep(160,.2);say('War horn broke! Restock at base')}else say('War horn: +10% DMG & DEF!');return}
 if(!s.use&&s.gun==8){if(!s.ammo[8])return reload();s.ammo[8]--;s.cd=g.cd;s.flash=.14;
   p.face=s.use=='tower'?1:(mouse.x<p.x?-1:1);let ox=p.x+p.face*26,oy=gy(p.x)-p.h-46,aimX=s.use=='tower'?Math.max(mouse.x,ox+1):mouse.x,a=Math.atan2(mouse.y-oy,aimX-ox)+sway(),v=Math.max(350,Math.min(800,Math.hypot(aimX-ox,mouse.y-oy)*1.2));if(s.use=='tower')a=Math.max(-Math.PI/2,Math.min(Math.PI/2,a));
   s.nades.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,list:'en',d:g.dmg,fuse:4,kind:0,t:0,rk:1,big:1,g:420,me:1});beep(80,.5);return}
 if(!s.use&&s.gun==2){if(!s.ammo[2])return reload();s.ammo[2]-=2;s.cd=g.cd;s.flash=.1;beep(55,.35);
  p.face=s.use=='tower'?1:(mouse.x<p.x?-1:1);let dist=Math.max(100,Math.min(600,Math.abs(mouse.x-p.x)+sway()+(s.rain?(R()-.5)*.025:0)*900)),X=p.x+p.face*dist;for(let o of[-30,30]){lob(p.x+p.face*30,gy(p.x)-p.h-36,X+p.face*o,'en',g.dmg,1.8);S.nades[S.nades.length-1].me=1}return}
 if(!s.use){if(!s.ammo[s.gun])return reload();s.ammo[s.gun]--}
const mgLv=up('mg'),snLv=up('sniper'),rateMult=1-up('rate')*.01,heatScale=s.use=='tower'?1.25:.72;
if(mg&&(s.heat+=(s.weather=='hot'?4.9:s.weather=='snow'?2.1:3.5)*heatScale*(1-mgLv*.02))>=100){s.hot=true;say('Machine gun overheated')}
 s.cd=(mg?.13*(1-mgLv*.02):sn?1.4*(1-snLv*.03):g.cd)*rateMult;if(!s.use&&s.gun==5){s.burst=(s.burst||3)-1;if(s.burst)s.cd=.07}if(sn||lsn){beep(45,.9);tone(140,1.3,$('vol').value/60+.001,'sawtooth',30);setTimeout(()=>beep(30,.8),260)}else if(!mg&&s.gun==6){beep(60,.2);tone(180,.18,(+$('vol').value/10)*.1+.001,'square',60)}else if(!mg&&s.gun==7)beep(330,.03);else beep(auto?130:s.gun>=3?220:90);
 let mount=s.use=='tower'||s.use=='mg';p.face=mount?1:(mouse.x<p.x?-1:1);let ox=p.x+p.face*(s.use=='tower'?(sn?56:60):s.use=='mg'?66:34),oy=gy(p.x)-p.h-(s.use=='tower'?14:s.use=='mg'?24:35);s.flash=.07;casing(ox-p.face*(mount?22:6),oy-4,p.face);
 let wSpread=(s.weather=='rain'||s.weather=='snow')?(R()-.5)*.035:0;
 let aimX=mount?Math.max(mouse.x,ox+1):mouse.x,a=Math.atan2(mouse.y-oy,aimX-ox)+(auto&&!s.aim?(R()-.5)*.04:0)+sway()+wSpread;if(mount)a=Math.max(-Math.PI/2,Math.min(Math.PI/2,a));let used=new Set(),mult=1;
 for(let[x0,y0,X,Y]of trace(ox,oy,Math.cos(a),Math.sin(a),(sn||lsn)?2000:900)){
  let seg=Math.hypot(X-x0,Y-y0)||1,dx=(X-x0)/seg,dy=(Y-y0)/seg,hits=[];
  for(let e of s.en)if(!used.has(e)){
   let gx=-(e.face||-1)*4,f=e.face||-1,boxes=
    e.type=='tank'?(e.gunnerHp>0?[[99,9,1,1,-f*8],[83,10,0,1,-f*8],[26,26,0,0,0]]:[[26,26,0,0,0]]):
    e.type=='truck'?[[12,13,0,2,0],[42,26,0,0,0]]:
    e.type=='car'?[...(e.driverHp>0?[[42,11,1,'driver',f*14]]:[]),...(e.gunnerHp>0?[[46,11,1,1,-f*12]]:[]),[22,26,0,0,0]]:
    e.type=='openTruck'?[...(e.driverHp>0?[[52,11,1,'driver',f*42]]:[]),...(e.m1Hp>0?[[54,11,1,'m1',-f*44]]:[]),...(e.m2Hp>0?[[54,11,1,'m2',-f*24]]:[]),...(e.m3Hp>0?[[54,11,1,'m3',-f*4]]:[]),...(e.m4Hp>0?[[54,11,1,'m4',f*16]]:[]),[26,44,0,0,0]]:
    (e.cover&&!e.walk?[[42,9,1,0,0],[18,18,0,0,0]]:[[54,10,1,0,0],[23,22,0,0,0]]).map(([a,b,c,g,o])=>[a*(e.sc||1),b,c,g,o]);
   for(let[h,tol,head,isGunner,ox]of boxes){let ex=e.x+(ox||0),ey=gy(e.x)-h,d=(ex-x0)*dx+(ey-y0)*dy;if(d>0&&d<seg&&Math.abs((ex-x0)*dy-(ey-y0)*dx)<tol){hits.push({e,d,head,isGunner});break}}}
hits.sort((a,b)=>a.d-b.d);let stop=0;
  for(let h of hits){used.add(h.e);EX.hit(h.e,mg);h.e.snipe=sn||lsn;if(h.head&&!s.use&&!h.isGunner){AP.precision++;if(AP.precision>=25)award('marksman');saveAch()}if(!mg&&s.gun==7&&!s.use)bleed(h.e.x,12);let raw=sn?(h.head?1000:500):mg?(h.head?(s.use=='mg'?48:72):(s.use=='mg'?24:36))*(1.01+s.heat/100*.09):(h.head?(g.head||g.dmg):g.dmg),crit=R()<.1,dmg=mult*raw*(crit?1.05+R()*.05:1)*power()*boost(p)*(hornBuff(p,s.al)?1.1:1);
   if(h.isGunner===2){if(h.e.wheels>0){h.e.wheelHp-=dmg;S.bits.push({x:h.e.x+(R()-.5)*60,y:gy(h.e.x)-8,vx:(R()-.5)*140,vy:-120,t:.4,c:'#222'});if(h.e.wheelHp<=0){h.e.wheels--;h.e.wheelHp=45;beep(110,.15);say(h.e.wheels>0?L(`卡车轮胎被击毁！(${h.e.wheels}/4 剩余)`,`Truck wheel destroyed! (${h.e.wheels}/4 left)`):L('全部轮胎击毁！车辆瘫痪！','All truck wheels destroyed! Immobilized!'))}}else hurt(h.e,dmg*.5,false)}
   else if(h.isGunner==='driver'){h.e.driverHp-=dmg;bleed(h.e.x,8);if(h.e.driverHp<=0){h.e.driverHp=0;say(L('敌军驾驶员已被击毙！车辆停止！','Enemy driver killed! Vehicle stopped!'))}}
   else if(h.isGunner==='m1'||h.isGunner==='m2'||h.isGunner==='m3'||h.isGunner==='m4'){const k=h.isGunner+'Hp';h.e[k]-=dmg;bleed(h.e.x,8);if(h.e[k]<=0){h.e[k]=0;say(L('车载乘员被击毙！','Truck crew member killed!'))}}
   else if(h.isGunner){h.e.gunnerHp-=dmg;bleed(h.e.x,8);if(h.e.gunnerHp<=0){h.e.gunnerHp=0;say(h.e.type=='tank'?L('坦克机枪手已被击毙！','Tank gunner eliminated!'):L('车载火箭手已被击毙！','Vehicle gunner eliminated!'))}else if(h.head)say('Headshot')}
   else{h.e.frontHit=(h.e.type=='truck'&&dx>0);hurt(h.e,dmg,false);h.e.frontHit=false;if(crit)say(h.head?'CRITICAL HEADSHOT!':'CRITICAL HIT!');else if(h.head)say('Headshot')}
   if(!(sn&&R()<.5)&&!(lsn&&R()<.45)){X=x0+dx*h.d;Y=y0+dy*h.d;stop=1;break}}
  s.shots.push({x:x0,y:y0,X,Y,t:.07,player:true});if(stop)break;mult=.5}}
function toggleAim(){let s=S;if(!s.aim&&s.steady<.3)return say('Catch your breath first');s.aim=!s.aim;say(s.aim?'Aiming: steady':'Aim released')}
function use(){let s=S,p=s.p;if(s.use){s.use=null;return}
 if(Math.abs(p.x-BASE)<100){s.shopOpen=!s.shopOpen;$('arm').hidden=!s.shopOpen;return}
 const fortCodes={tower:'f_tower_mg',base:'f_back_can',mortar:'f_mortar'};
 const fortNames={tower:L('瞭望塔机枪','Tower MG'),base:L('后方野战炮','Back Cannon'),mortar:L('迫击炮阵地','Mortar')};
 for(let[n,X]of[['tower',TOWER],['base',CAN],['mortar',MORT],['front',FRONT],['mg',MG]])if(Math.abs(p.x-X)<45){
  const fc=fortCodes[n];
  if(fc&&!isOwned(fc)&&!buyUnlock(fc,fortNames[n]))return;
  s.use=n;p.x=X;s.towerFloor=1;s.aim=false;p.h=n=='tower'?135:0;p.vy=0;return}}
function triggerFocusFire(){
 if(!S||S.down>0||S.use=='bed'||S.arr)return;
 if(S.focusCd>0)return say(L(`集火冷却中 (${Math.ceil(S.focusCd)}s)`,`Focus Fire cooling down (${Math.ceil(S.focusCd)}s)`));
 if(!S.en.length)return say(L('视野内没有敌军目标','No enemy targets in range'));
 const aimX=mouse.x||S.p.x+220;
 const target=S.en.reduce((b,e)=>!b||Math.abs(e.x-aimX)<Math.abs(b.x-aimX)?e:b,null);
 if(!target)return;
 S.focusTarget=target;
 S.focusT=8;
 S.focusCd=22;
 tone(520,.09,.14,'triangle',780);
 setTimeout(()=>tone(780,.14,.14,'triangle',1040),80);
 say(L('🎯 全军集火指定目标！(+20% 射速与命中)','🎯 FOCUS FIRE! Allies concentrating fire (+20% rate & accuracy)'));
}
function step(dt){
 if(S.arr)return march(dt);
 let s=S,p=s.p,cannon=isC(s.use);
 const nearCannon=!s.use&&(Math.abs(p.x-CAN)<105||Math.abs(p.x-FRONT)<105);
 if(nearCannon&&!s.tutorial.nearCannon&&s.tutorial.cannon<5){s.tutorial.cannon++;showTutorial(L('战场提示 · 你正在火炮旁，按 E 键操控火炮。','FIELD TIP · You are beside a cannon. Press E to enter or operate it.'));}
 s.tutorial.nearCannon=nearCannon;
 if(s.use!='tower')p.h=Math.max(0,p.h+p.vy*dt);
 p.vy=p.h?p.vy-900*dt:Math.max(0,p.vy);
 if(!s.use&&!(s.down>0)&&!(s.mineT>0)){let d=(keys.d?1:0)-(keys.a?1:0),bagSlow=(s.thr===5&&(s.tn[5]||0)>0)?.85:1,hornSlow=(s.blowingHorn>0)?.5:1,v=(d==(mouse.x<p.x?-1:1)?200:115)*(keys.shift?1.05:1)*bagSlow*hornSlow*slow(p.x,.85)*(.6+.4*Math.max(0,p.hp)/p.max);p.x=Math.max(30,Math.min(END-200,p.x+d*v*dt))}
 s.cd-=dt;s.ncd-=dt;s.pHornT=Math.max(0,(s.pHornT||0)-dt);s.blowingHorn=Math.max(0,(s.blowingHorn||0)-dt);s.pStab=Math.max(0,(s.pStab||0)-dt);
 s.focusT=Math.max(0,(s.focusT||0)-dt);s.focusCd=Math.max(0,(s.focusCd||0)-dt);
 if(s.focusT<=0||!s.focusTarget||s.focusTarget.hp<=0||!s.en.includes(s.focusTarget)){
  if(s.focusT>0&&s.en.length)s.focusTarget=s.en.reduce((b,e)=>!b||e.x<b.x?e:b,null);
  else{s.focusT=0;s.focusTarget=null}
 }
 for(let i in s.gcd) s.gcd[i]-=dt;const eng=X=>s.al.some(a=>a.type=='engineer'&&!a.charge&&Math.abs(a.x-X+34)<30);for(let[k,X]of GUNPOS){if(s.sh[k]<=0)continue;if(s.use!=k)s.load[k]=false;let rate=(eng(X)?1:0)+(s.load[k]?.5:0);if((s.sh[k]-=rate*dt)<=0){s.sh[k]=0;s.load[k]=false}}if(s.use!='mortar'||s.mort<=0)s.load.mortar=false;if(s.mort>0)s.mort=Math.max(0,s.mort-((eng(MORT)?1:0)+(s.load.mortar?2/3:0))*dt);s.clock+=dt;s.blind-=dt;s.night=dark(s.clock)>.5;
 const lim=s.use=='mg'||s.use=='tower'&&s.towerFloor===1||!s.use&&s.gun==1?3:s.use=='tower'||(!s.use&&s.gun==10)?5:4;
 const rec=((S.use=='tower'&&S.towerFloor===2)||(!S.use&&S.gun==10)?6*(1-up('sniper')*.08):6);
 if(s.aim){if((s.steady-=dt/lim)<=0){s.steady=0;s.aim=false;say('Arms tired: aim released')}}else s.steady=Math.min(1,s.steady+dt/rec);
 if(s.reloadAnim>0)s.reloadAnim=Math.max(0,s.reloadAnim-dt);if(s.rl&&(s.rl-=dt)<=0){s.rl=0;let i=s.gun,n=Math.min(GUNS[i].mag-s.ammo[i],s.res[i]);s.ammo[i]+=n;s.res[i]-=n}
 if(Math.abs(p.x-BASE)>=100||s.use)s.shopOpen=false;
 $('arm').hidden=!s.shopOpen;
 const full=[45,250,36,56,54,144,64,600,30,0,35,120];
 const fullTn=[8,6,6,5,4,1];
 if(p.x<620&&!(s.down>0)&&!s.use&&(GUNS.some((g,i)=>s.ammo[i]<g.mag||s.res[i]<full[i])||s.tn.some((n,i)=>n<fullTn[i]))){if((s.rs=(s.rs||0)+dt)>=2){s.rs=0;s.res=full;s.tn=fullTn;s.ammo=GUNS.map(g=>g.mag);s.rl=0;s.reloadAnim=0;beep(200);say('Base resupply · all weapons reloaded')}}else s.rs=0;
 if(mouse.d&&!cannon&&s.use!='bed')shoot();
 if(s.mineT>0){if(!(keys.f||keys.keyf)||s.use||s.down>0||s.thr!=4){s.mineT=0}else if((s.mineT-=dt)<=0){s.mineT=0;s.tn[4]=Math.max(0,(s.tn[4]??4)-1);s.mines.push({x:p.x+p.face*18});s.ncd=.4;beep(400,.06);say(L('地雷已埋设','Landmine placed'))}}
 if(s.pow!=null){if(s.src=='f'?keys.f:mouse.d)s.pow=Math.min(1,s.pow+dt/1.2);else{if(s.src=='f')s.tn[s.thr]=Math.max(0,s.tn[s.thr]-1);else{s.ammo[2]--;s.cd=.5}
  const isBag=s.src=='f'&&s.thr===5;
  let v=(isBag?180+s.pow*300:250+s.pow*520)*.707;
  s.nades.push({x:p.x+p.face*12,y:gy(p.x)-p.h-44,vx:p.face*v,vy:-v,list:'en',d:100,fuse:2,me:1,t:0,kind:s.src=='f'?s.thr:0,bagDir:p.face});
  s.pow=null;s.ncd=.25+R()*.25;beep(300,.05)}}
 for(let m of s.mines)if(s.en.some(e=>Math.abs(e.x-m.x)<22)){m.gone=1;blast(m.x,75,220*power(),s.en,1,1.5)}s.mines=s.mines.filter(m=>!m.gone);
 for(let z of s.zones){z.t-=dt;if(z.kind==='flame'){z.tick=(z.tick||0)+dt;if(z.tick>=1){z.tick-=1;for(let e of s.en)if(Math.abs(e.x-z.x)<z.radius)hurt(e,25*power())}}}
 s.zones=s.zones.filter(z=>z.t>0).slice(-8);
 for(let n of s.nades)if(fly(n,dt)){n.done=1;pop(n)}
 s.nades=s.nades.filter(n=>!n.done);s.flash-=dt;for(let u of s.en.concat(s.al))u.flash-=dt;
 for(let b of s.bits){b.t-=dt;b.vy+=800*dt;b.x+=b.vx*dt;b.y=Math.min(gy(b.x),b.y+b.vy*dt)}
 for(let m of s.smoke){m.t-=dt;m.y-=12*dt;m.x+=s.wind*.2*dt;m.r+=7*dt}
 s.bits=s.bits.filter(b=>b.t>0).slice(-180);s.smoke=s.smoke.filter(m=>m.t>0).slice(-90);
 if(s.cd<-.15)s.heat=Math.max(0,s.heat-(s.weather=='snow'?33:s.weather=='hot'?15:22)*dt);if(s.heat<30)s.hot=false;
 const me={x:p.x,me:1};
 const near=(u,list)=>list.reduce((b,v)=>!b||Math.abs(v.x-u.x)<Math.abs(b.x-u.x)?v:b,null);
 const clearShot=(x0,y0,x1,y1)=>{let n=Math.max(2,Math.ceil(Math.abs(x1-x0)/8));for(let j=1;j<n;j++){let k=j/n;if(y0+(y1-y0)*k>gy(x0+(x1-x0)*k)-3)return false}return true};
 const fire=(u,t,foes,friend)=>{
  if(!friend){let g=s.al.find(a=>a.type=='shield'&&(a.x-t.x)*(a.x-u.x)<0);if(g)t=g}let y=gy(u.x)-30;
  if(u.type=='shield'||u.type=='ammo'&&R()<.2){u.cd=5;lob(u.x,gy(u.x)-30,t.x+R()*60-30,'en',60);s.nades[s.nades.length-1].kind=u.k;return}
  if(u.type=='rocket'){u.cd=5;rocket(u.x,t.x,friend?'en':'al');return}
  if(u.type=='nade'){u.cd=4;lob(u.x,y,t.x+R()*60-30,friend?'en':'al',friend?75:enemyDamage(75));s.nades[s.nades.length-1].kind=u.k;return}
  const tY=gy(t.x)-(t.me?p.h:0)-30;
  if(!clearShot(u.x,gy(u.x)-30,t.x,tY))return;
  let[d,cd,acc]={ammo:[18,1,.35],rifle:[50,1.5,.3],mg:[25,.8,.3],pistol:[10,1.2,.4],medic:[10,1.5,.4],horn:[friend?45:22,.85,.38],sharpshooter:[110,1.6,.52]}[u.type];
  const rMult=1-up('reload')*.01,fMult=1-up('rate')*.01;
  const focused=friend&&s.focusT>0&&s.focusTarget&&t===s.focusTarget;
  if(u.type=='sharpshooter'){u.clip=(u.clip??4)-1;if(u.clip<=0){u.clip=4;u.cd=3.6*rMult;u.reload=1.2*rMult}else u.cd=cd*fMult*(focused?.8:1)*(.9+R()*.2)}else u.cd=cd*fMult*(focused?.8:1)*(.8+R()*.4);
    u.flash=.08;casing(u.x,y-6,friend?1:-1);if(!friend)d=enemyDamage(d);
  let ok=R()<(u.choke?.6:1)*((s.weather=='rain'||s.weather=='snow')?.82:1)*(t.me&&s.use?acc/2:acc)*(focused?1.25:1),head=ok&&R()<(u.type=='sharpshooter'?.15:.1);
  s.shots.push({x:u.x,y,X:t.x,Y:tY-(ok?0:45),t:.08});if(ok)t.me?ouch(vary(d)):hurt(t,d)};
const toss=(u,t,friend)=>{let d=Math.abs(t.x-u.x);if(!u.left||d<=100||d>=420)return;if(!friend&&!u.spotted){u.spotted=1;u.tcd=R()*5}if((u.tcd-=dt)<0){u.left--;u.tcd=14+R()*10;lob(u.x,gy(u.x)-44,t.x,friend?'en':'al',friend?75:enemyDamage(40));s.nades[s.nades.length-1].kind=u.k}}; const tickHorn=(u,friend)=>{if(u.type!='horn')return;u.hornT=Math.max(0,(u.hornT||0)-dt);let foes=friend?s.en:friends;if(!foes.some(o=>Math.abs(o.x-u.x)<650))return;let late=Math.min(1,Math.max(0,(s.w-15)/135)),baseCd=(32-22*late)*(friend?1:2);if(u.hcd==null)u.hcd=baseCd*(.5+R()*.5);if((u.hcd-=dt)<=0){u.hcd=baseCd*(.85+R()*.3);u.hornT=10;if(once('horn',1.1))playBugle(friend)}};
 const spot={shield:HILL+190,rocket:HILL-100,sharpshooter:HILL-120,ammo:HILL-190,mg:HILL-130,nade:HILL-70,rifle:HILL+120,horn:HILL+158};let rank={};
 for(let a of s.al){
  if((a.stun-=dt)>0){a.walk=false;continue}
  const snipeTarget=()=>s.en.filter(e=>Math.abs(e.x-a.x)<720).sort((u,v)=>{const pri=o=>(o.type=='tank'&&o.gunnerHp>0?0:o.type=='rocket'?1:o.type=='horn'?2:o.type=='nade'?3:o.type=='medic'?4:5);return pri(u)-pri(v)||u.hp-v.hp})[0]||near(a,s.en);
  const hasFocus=s.focusT>0&&s.focusTarget&&s.focusTarget.hp>0&&Math.abs(s.focusTarget.x-a.x)<760;
  let ln={shield:0,horn:0,rocket:2,sharpshooter:2,medic:3,ammo:3}[a.type]??1,i=rank[ln]=(rank[ln]||0)+1,goal=HILL+190-[0,50,270,330][ln]-(i-1)*(ln==1?28:26)-(a.type=='horn'?28:0),t=hasFocus?s.focusTarget:(a.type=='sharpshooter'?snipeTarget():near(a,s.en));
  if(a.type=='sharpshooter'&&s.en.length)goal=1675-(i-1)*24;
  for(let z of s.zones)if(z.kind==='flame'&&Math.abs(goal-z.x)<z.radius+18)goal=z.x-z.radius-24;
  a.cd-=dt;if(a.reload>0)a.reload=Math.max(0,a.reload-dt);tickHorn(a,true);
  if(a.type=='engineer'&&!a.charge&&s.cap<=25){a.charge=true;a.cd=.4;say(L('工兵发起炸药冲锋！','Engineer charges!'))}
  if(a.charge&&!s.follow){let f=near(a,s.en);a.walk=false;a.block-=dt;if(f){const hitDist=isVeh(f)?68:36;if(Math.abs(f.x-a.x)<hitDist){satchelBoom(a.x,1);a.hp=0;continue}a.walk=true;a.x+=Math.sign(f.x-a.x)*255*dt;if(a.cd<0&&f.x>a.x&&f.x-a.x<420){a.cd=.8;a.flash=.08;beep(60,.2);s.shots.push({x:a.x+20,y:gy(a.x)-35,X:f.x,Y:gy(f.x)-30,t:.08});hurt(f,(R()<.15?80:45)*power())}}continue}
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
  if(a.type=='medic'){
   const moving=!s.use&&(keys.a||keys.d),pMult=moving?.35:1,hRate=11*power(),pRate=15*power();
   for(let v of s.al)if(v!=a&&Math.abs(v.x-a.x)<85)v.hp=Math.min(v.max,v.hp+hRate*dt);
   if(!(s.down>0)&&p.hp<p.max&&Math.abs(p.x-a.x)<85){p.hp=Math.min(p.max,p.hp+pRate*pMult*dt);s.healing=.2}
   let h=(s.down>0?s.al:s.al.concat(me)).filter(v=>v!=a&&(v.me?p.hp<p.max:v.hp<v.max)).sort((m,n)=>(m.me?p.hp*100/p.max:m.hp)-(n.me?p.hp*100/p.max:n.hp))[0];if(h)goal=Math.max(HILL-220,Math.min(HILL+190,h.x-30));
   if(h&&Math.abs(a.x-h.x)<60){if(h.me)p.hp=Math.min(p.max,p.hp+hRate*pMult*dt);else h.hp=Math.min(h.max,h.hp+hRate*dt)}
  }
  a.block-=dt;if(a.type=='ammo'||a.type=='engineer'){a.pk=(a.pk??8)-dt;if(a.pk<=0&&(a.type=='engineer'||s.al.filter(v=>Math.abs(v.x-a.x)<160).length>=3)){a.pk=20;s.packs.push({x:a.x+20,t:8});say('Ammo pack dropped')}}
  
  if((a.type=='shield'||a.type=='horn')&&s.rest&&s.laid<3&&s.mines.length<6&&(a.load??2)>0){let spot=HILL+240;while(s.mines.some(m=>Math.abs(m.x-spot)<40))spot+=50;goal=spot;if(Math.abs(a.x-spot)<12){if((a.plant=(a.plant||0)+dt)>=1.5){a.plant=0;s.mines.push({x:spot});s.laid++;a.load=(a.load??2)-1;beep(400,.06);say(L('友军已埋设地雷','Allied mine placed'))}}else a.plant=0}else a.plant=0;
  if(s.follow){goal=p.x-34*s.al.indexOf(a);for(let z of s.zones)if(z.kind==='flame'&&Math.abs(goal-z.x)<z.radius+18)goal=z.x-z.radius-24}
  a.walk=Math.abs(goal-a.x)>6;if(a.walk)a.x+=Math.sign(goal-a.x)*(a.type=='engineer'?135:80)*slow(a.x,.85)*(.55+.45*a.hp/a.max)*dt;
  if(a.type!='engineer'&&a.cd<0&&t&&Math.abs(t.x-a.x)<(a.type=='medic'?250:a.type=='sharpshooter'?680:a.type=='nade'||a.type=='shield'?450:480))fire(a,t,s.en,true);if(t)toss(a,t,true)}
 for(let k of s.packs){k.t-=dt;for(let a of s.al)if(Math.abs(a.x-k.x)<150)a.cd-=dt*.3;if(Math.abs(p.x-k.x)<50&&!k.used){k.used=1;s.res=[45,250,36,56,54,144,64,600,30,0,35,120];s.ammo[9]=10;s.tn=[8,6,6,5,4,1];say('Ammo restocked')}}
 s.packs=s.packs.filter(k=>k.t>0);
 let friends=s.down>0?s.al:s.al.concat(me),sp=45*(1+Math.min(.6,s.w*.003));
 for(let e of s.en){
  if((e.stun-=dt)>0){e.walk=false;continue}
  e.x=Math.max(FRONT+40,e.x);tickHorn(e,false);
  if(e.type=='tank'){
   const frontFoes=friends.filter(f=>f.x<e.x-60);
   let t=near(e,frontFoes),dist=t?e.x-t.x:9999;
   if(e.treadSlow>0)e.treadSlow=Math.max(0,e.treadSlow-dt);
   let inSmoke=s.zones.some(z=>z.kind=='smoke'&&Math.abs(z.x-e.x)<(z.radius||120));
   let tSpd=35*(inSmoke?.25:1)*(e.treadSlow>0?.5:1)*(s.weather?.95:1);
   e.face=-1;e.walk=frontFoes.length?dist>260:e.x>FRONT+120;
   if(e.walk)e.x-=tSpd*dt;
   let targetAim=t&&dist<650?Math.min(-.15,-.65+(dist/650)*.4):-.2;
   e.aim=(e.aim??-.2)+((targetAim-(e.aim??-.2))*3*dt);
   if(t&&(e.cd-=dt)<=0&&dist<650){
    e.cd=6;e.flash=.15;beep(70,.25);
    let tx=Math.min(e.x-120,t.x+(R()*60-30)),mx=e.x-72,my=gy(e.x)-48;
    s.flies.push({x0:mx,y0:my,X:tx,H:Math.max(20,Math.abs(tx-mx)*.12),t:0,foe:1});
    for(let i=0;i<5;i++)s.smoke.push({x:mx-i*5,y:my-i*2,t:1.2,r:6+i*2});
   }
   if(t&&e.gunnerHp>0&&(e.mgCd-=dt)<=0&&dist<480){
    e.mgCd=.85;e.mgFlash=.08;
    let ok=R()<.3*(inSmoke?.5:1)*((s.weather=='rain'||s.weather=='snow')?.82:1)*(t.me&&s.use?.5:1);
    let d=enemyDamage(25)*(ok&&R()<.1?1.5:1);
    if(ok)t.me?ouch(vary(d)):hurt(t,d);
   }
   if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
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
  if(e.type=='car'){
   let t=near(e,friends)||{x:FRONT},close=Math.abs(t.x-e.x)<380,hasDriver=(e.driverHp??1)>0;
   if(hasDriver){
    if(!close&&(e.x>HILL+260||e.x<HILL-180))e.patrolDir=e.x>HILL?-1:1;
    let dir=close?Math.sign(t.x-e.x):e.patrolDir;e.face=dir;e.walk=true;e.vel=dir*(close?170:70)*slow(e.x,.5);e.x+=e.vel*dt;
    if(Math.abs(t.x-e.x)<35){e.hp=0;blast(e.x,90,0,s.al);for(let f of friends)if(Math.abs(f.x-e.x)<90)f.me?ouch(enemyDamage(200)):hurt(f,200)}
   }else{
    e.vel=(e.vel||0)*Math.exp(-1.4*dt);e.x+=e.vel*dt;e.walk=Math.abs(e.vel)>8;
    if(!e.walk&&e.gunnerHp>0&&!e.dismounted){e.dismounted=1;e.gunnerHp=0;let r=unit('rocket',e.x-10,150+(s.w-s.startWave)*s.hpStep);r.role='push';r.anchor=HILL;r.patrolDir=-1;s.spawnQ=(s.spawnQ||[]);s.spawnQ.push(r);say(L('摩托手下车继续作战！','Rider dismounted!'))}
   }
   if(hasDriver&&(e.gunnerHp??1)>0&&(e.cd-=dt)<0&&close){e.cd=6;rocket(e.x,t.x,'al')}
   if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
  if(e.type=='openTruck'){
   let t=near(e,friends),hasDriver=(e.driverHp??1)>0,activeMortars=((e.m1Hp??1)>0?1:0)+((e.m2Hp??1)>0?1:0)+((e.m3Hp??1)>0?1:0)+((e.m4Hp??1)>0?1:0);
   e.face=-1;e.vel=brake(e.vel,hasDriver&&e.x>HILL+185?26*slow(e.x,.5):0,9,dt);e.walk=e.vel>1;e.x-=e.vel*dt;
   if(activeMortars>0&&!e.unloaded&&e.x<END&&(e.cd-=dt)<=0&&friends.length){
    const minX=MORT+90,aimed=t&&t.x>=minX&&Math.abs(t.x-e.x)<950;
    e.cd=5+R()*5;e.flash=.35;
    const totalRounds=activeMortars*4,tubes=[-42,-24,-6,12];
    for(let m=0;m<totalRounds;m++){
     const rawTx=aimed?(t.x+(R()-.5)*300):(minX+R()*Math.max(120,e.x-160-minX));
     const tx=Math.max(minX,Math.min(e.x-120,rawTx));
     const mx=e.x+tubes[m%4],my=gy(e.x)-58;
     lob(mx,my,tx,'al',enemyDamage(22),1.7,1.7);
     Object.assign(s.nades[s.nades.length-1],{big:1,t:-m*.11});
     if(m%2===0)setTimeout(()=>beep(55,.22),m*110);
    }
    for(let i=0;i<8;i++)s.smoke.push({x:e.x-30+i*8,y:gy(e.x)-58-(i%3)*5,t:1.4,r:6+i%4*2});
   }
   if(!e.walk&&!e.unloaded){
    e.unloaded=1;
    const crew=[['driverHp','pistol'],['m1Hp','rifle'],['m2Hp','rifle'],['m3Hp','rifle'],['m4Hp','rifle']];
    let count=0;
    for(const[hpKey,ut]of crew)if((e[hpKey]??0)>0){
     e[hpKey]=0;
     let u=unit(ut,e.x-26+count*15,110+(s.w-s.startWave)*s.hpStep);
     u.spd=.85;u.role='push';u.anchor=HILL+(R()-.5)*160;u.patrolDir=-1;
     s.spawnQ=(s.spawnQ||[]);s.spawnQ.push(u);count++;
    }
    if(count>0)say(L(`敌军迫击炮卡车停靠，${count} 名乘员下车作战！`,`Mortar truck halted — ${count} crew dismounted!`));
   }
   if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}
  if(e.type=='truck'){
   let wMult=Math.max(0,(e.wheels??4)/4),tSpd=68*wMult*slow(e.x,.5);
   e.face=-1;e.vel=brake(e.vel,wMult>0&&e.x>HILL+260?tSpd:0,35,dt);e.walk=e.vel>1;e.x-=e.vel*dt;
   if(!e.walk&&e.cargo>0&&!e.unloading){e.unloading=1;const pool=[['rifle',34],['pistol',18],['mg',16],['nade',10],['medic',7],['horn',6],['rocket',5],['shield',4]];const pick=()=>{let sum=pool.reduce((a,b)=>a+b[1],0),v=R()*sum;for(let[ut,wt]of pool)if((v-=wt)<=0)return ut;return'rifle'};for(let i=0;i<e.cargo;i++){let ut=pick(),k=R(),u=unit(ut,e.x-15+i*26,(ut=='shield'?300:Math.round(120-40*k))+(s.w-s.startWave)*s.hpStep);u.spd=ut=='shield'?.72:.7+.7*k;u.role='push';u.anchor=HILL+(R()-.5)*200;u.patrolDir=-1;s.spawnQ=(s.spawnQ||[]);s.spawnQ.push(u)}e.cargo=0;say('Enemy transport unloaded 5 troops!')}
   if(Math.abs(e.x-HILL)<130)s.cap-=.8*dt;continue}

  if(e.type=='medic')for(let o of s.en)if(o!==e&&!isVeh(o)&&Math.abs(o.x-e.x)<70)o.hp=Math.min(o.max,o.hp+8*dt);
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
 for(let u of s.al.concat(s.en)){let veh=isVeh(u);u.stab-=dt;u.mcd-=dt;u.hit-=dt;u.bt-=dt;if(u.vk&&!veh){u.x+=u.vk*dt;u.vk*=Math.pow(.02,dt);if(Math.abs(u.vk)<5)u.vk=0}else u.vk=0;u.choke=!veh&&s.zones.some(z=>Math.abs(z.x-u.x)<120)}
 for(let e of s.en){if(isVeh(e)||e.type=='bomb')continue;
  for(let a of friends){if(e.x-a.x>=26||e.x-a.x<-20)continue;e.x=a.x+26;e.walk=false;
   if(!(e.mcd>0)){e.mcd=1.1;e.stab=.25;a.me?ouch(enemyDamage(20)):hurt(a,enemyDamage(20))}
   if(a.me){if(!(s.mcd>0)){s.mcd=1;s.pStab=.25;let hd=s.gun==9?20*(1+(1-Math.max(0,e.hp)/e.max)):35;hurt(e,hd*power());if(s.gun==9)beep(260,.08)}}
else{a.walk=false;if(!a.charge&&a.type!='engineer'&&!(a.mcd>0)){a.mcd=1;a.stab=.25;if(a.type=='shield'){hurt(e,20);e.vk=130;beep(90,.1)}else if(a.type=='horn'){let exec=1+(1-Math.max(0,e.hp)/e.max);hurt(e,20*exec*power()*boost(a));beep(260,.08)}else hurt(e,35*power()*boost(a))}}}}
 s.mcd-=dt;s.pbt-=dt;
 for(let u of s.al.concat(s.en,s.down>0?[]:[{x:p.x,hp:p.hp,max:200}]))if(u.hp<u.max*.4&&R()<dt*5){s.bits.push({x:u.x+(R()-.5)*8,y:gy(u.x)-26,vx:0,vy:20,t:.6,c:'#9a0d09'});if(R()<.08){s.stains.push({x:u.x,r:3+R()*4});if(s.stains.length>70)s.stains.shift()}}
for(let u of s.en.concat(s.al))if(u.hp<=0){let foe=s.en.includes(u),veh=u.type=='tank'||u.type=='car'||u.type=='truck'||u.type=='openTruck';
  if(veh){blast(u.x,u.type=='tank'?115:85,0,[]);for(let i=0;i<14;i++)s.bits.push({x:u.x+(R()-.5)*60,y:gy(u.x)-24-R()*26,vx:(R()-.5)*280,vy:-120-R()*240,t:.9,c:i%3?'#3b4036':'#ff8a1f',k:1});
   if(u.type=='truck'&&u.cargo>0){let dead=0;while(dead<u.cargo&&R()<.5)dead++;let alive=u.cargo-dead;const pool=[['rifle',34],['pistol',18],['mg',16],['nade',10],['medic',7],['horn',6],['rocket',5],['shield',4]];const pick=()=>{let sum=pool.reduce((a,b)=>a+b[1],0),v=R()*sum;for(let[ut,wt]of pool)if((v-=wt)<=0)return ut;return'rifle'};for(let i=0;i<alive;i++){let ut=pick(),k=R(),p2=unit(ut,u.x-15+i*26,(ut=='shield'?300:Math.round(120-40*k))+(s.w-s.startWave)*s.hpStep);p2.spd=ut=='shield'?.72:.7+.7*k;p2.role='push';p2.anchor=HILL+(R()-.5)*200;p2.patrolDir=-1;s.spawnQ=(s.spawnQ||[]);s.spawnQ.push(p2)}for(let i=0;i<dead;i++)s.corpses.push({x:u.x-10-i*14,side:-1,t:10,v:i%3,fall:1,dir:1,vx:90+R()*120,vy:180+R()*120,h:1});if(dead>0)say(`Transport destroyed! ${dead}/${u.cargo} passengers killed`);u.cargo=0}
   if(foe)s.score+=u.type=='tank'?100:50;continue}
  let lost=$('gore').value=='1'&&R()<(u.snipe?.4:.1)?(R()<.6?'head':'arm'):0;
  if(lost){s.bits.push({x:u.x,y:gy(u.x)-(lost=='head'?54:36),vx:(R()-.5)*220,vy:-220-R()*120,t:3,gib:lost,side:foe});for(let n=0;n<4;n++)bleed(u.x,8)}
  s.corpses.push({x:u.x,side:foe?-1:1,t:10,v:u.v,fall:u.fall,lost,...(u.bt>0&&{dir:Math.sign(u.fvx),vx:u.fvx,vy:u.fvy,h:1})});if(foe)s.score+=10}
 s.en=s.en.filter(e=>e.hp>0);s.al=s.al.filter(a=>a.hp>0);for(let c of s.corpses){c.t-=dt;if(c.h>0){c.vy-=900*dt;c.x+=c.vx*dt;c.h=Math.max(0,c.h+c.vy*dt)}}s.corpses=s.corpses.filter(c=>c.t>0).slice(-40);
 if(!s.en.some(e=>Math.abs(e.x-HILL)<130))s.cap=Math.min(100,s.cap+4*dt);
 // Line control warnings at 50%, 40%, 30%, 20%, 10%
 s.capWarn=s.capWarn||{};
 for(const pct of[50,40,30,20,10]){
  if(s.cap<=pct&&!s.capWarn[pct]){
   s.capWarn[pct]=1;
   beep(pct<=20?180:240,.18);
   if(pct===20)say(L('⚠ 防线即将失守！全员死守前线！','⚠ THE LINE IS OVERRUN! HOLD THE FRONT!'));
   else say(L(`⚠ 阵地控制仅剩 ${pct}%！`,`⚠ WARNING: LINE CONTROL AT ${pct}%!`));
  }else if(s.cap>pct+8)s.capWarn[pct]=0;
 }
 // At <= 20% flag control, a red light barrier forces the player onto the frontline to fight
 const frontLine=HILL-60;
 if(s.cap<=20&&!(s.down>0)){
  if(s.use){s.use=null;p.h=0;s.aim=false}
  if(p.x<frontLine){p.x=Math.min(frontLine,p.x+420*dt);p.face=1}
 }
 if(s.use=='bed')p.hp=Math.min(p.max,p.hp+9*dt);
 if(s.down>0){if((s.down-=dt)<=0){p.hp=p.max;p.x=s.cap<=20?frontLine:BASE;say('Back in the fight')}}
 else if(p.hp<=0){try{hornAudio.pause();hornAudio.currentTime=0}catch(e){}s.blowingHorn=0;s.pHornT=0;if(s.w<200&&s.w>150&&(s.difficulty=='extreme'||s.difficulty=='demon'))return finish('dead');let lost=$('gore').value=='1'&&R()<.1?(R()<.6?'head':'arm'):0;if(lost)s.bits.push({x:p.x,y:gy(p.x)-(lost=='head'?54:36),vx:(R()-.5)*220,vy:-260,t:3,gib:lost,side:false});bleed(p.x,20);
  s.corpses.push({x:p.x,side:1,t:10,v:0,lost,...(s.pbt>0&&{dir:s.pdir,vx:s.pdir*300,vy:260,h:1})});s.down=s.respawnTime;s.blind=0;p.hp=0;s.use=null;s.pow=null;p.h=0;if(s.w>=200){s.down=9999;arrive('sacrifice')}}
 if(s.cap<=0)return s.w>=200?arrive('sacrifice'):finish('lost');
 s.age+=dt;
 if(!s.en.length&&s.w>=222)return arrive('held');
 const extremeThreshold=s.difficulty==='extreme'?(R()*6|0):0;
 if(s.en.length<=extremeThreshold&&s.w<222){
  if(s.w>0&&s.age<10&&!s.rest){wave()}
  else if(s.difficulty==='extreme'&&s.en.length>0){wave()}
  else{
   if(!s.rest){
    s.rest=true;
    s.t=s.difficulty==='normal'?Math.round((2.5+R()*2.5)*10)/10:s.difficulty==='hard'?Math.round((R()*2.5)*10)/10:Math.round((R()*1.5)*10)/10;
    if(s.t>0&&s.w>0)say('Wave '+s.w+' defeated');
   }else s.t-=dt;
   if(s.t<=0)wave();
  }
 }
 for(let f of s.fx)f.t-=dt;for(let f of s.shots)f.t-=dt;
 s.fx=s.fx.filter(f=>f.t>0).slice(-40);s.shots=s.shots.filter(f=>f.t>0).slice(-60);
 for(let f of s.flies)if((f.t+=dt*(f.foe?2.4:1))>=1){f.done=1;if(f.foe){blast(f.X,110,300*power(),s.al,1);if(Math.abs(s.p.x-f.X)<110)ouch(300*power())}else boom(f.X)}s.flies=s.flies.filter(f=>!f.done)}
function mark(){if(typeof window._armMark==='function')window._armMark()}

function pause(v){if(!on)return;paused=v;switchMusic(v?'ending':'battle');$('m').hidden=!v;$('res').hidden=!v;keys={};mouse.d=false}
const code=e=>{const c=e.code||'';return c.startsWith('Key')?c[3].toLowerCase():c.startsWith('Digit')?c[5]:c=='Space'?' ':(e.key||'').toLowerCase()};
onkeydown=e=>{let k=code(e);if(EP){e.preventDefault();if(!e.repeat){if(k=='escape')epEnd();else if(k=='enter'||k==' ')epNext()}return}if(!on)return;if(k=='escape')return pause(!paused);if(S.arr){if(k=='enter'){e.preventDefault();S.en=[];finish(S.arr.how)}return}if(paused||S.down>0)return;if(k==' '||e.target!=document.body)e.preventDefault();
 keys[k]=true;if(e.code)keys[e.code.toLowerCase()]=true;if(S.blowingHorn>0)return;let s=S,p=s.p,c=isC(s.use);if(e.repeat)return;
 if(k=='e')use();if(k=='r')reload();
 if(k=='s'&&!s.use&&Math.abs(p.x-BASE)<100){s.shopOpen=false;$('arm').hidden=true;s.use='bed';p.x=BASE;s.aim=false;say(L('正在休息：按 E 或 S 起身','Resting: E or S to get up'));return}
 if(k=='s'&&s.use=='bed'){s.use=null;return}
 if(k=='g'){s.follow=!s.follow;say(s.follow?'Entire army: follow me':'Entire army: return to formation')}
 if(k=='1'||k=='2')equip(k=='1'?s.prim:s.side);
 if(k=='q'){equip(s.gun==s.prim?s.side:s.prim);say('Weapon: '+GUNS[s.gun].n)}
 if(s.use=='tower'&&(k=='w'||k=='s')){
  if(k=='w'&&!isOwned('f_tower_sn')&&!buyUnlock('f_tower_sn',L('瞭望塔狙击位','Tower Sniper')))return;
  s.towerFloor=k=='w'?2:1;s.p.h=k=='w'?200:135;s.p.vy=0;s.aim=false;
 }
 if(k=='z')toggleAim();
 if(k=='v')triggerFocusFire();
 if(s.use=='mortar'&&k==' '){if(s.mort<=0){const mLv=up('mortar'),spread=Math.max(90,260*(1-mLv*.02));for(let i=0;i<7;i++)s.smoke.push({x:MORT+Math.sin(.98-(s.g-4)*.12)*66+i*2,y:gy(MORT)-24-Math.cos(.98-(s.g-4)*.12)*66-i*3,t:1.6,r:6+i});AP.mortars++;if(AP.mortars>=10)award('artillery');saveAch();for(let i=0;i<8;i++){lob(MORT+Math.sin(.98-(s.g-4)*.12)*62,gy(MORT)-24-Math.cos(.98-(s.g-4)*.12)*62,MORT+450+s.g*220+(R()-.5)*spread+s.wind,'en',R()<.2?145:110,1.7,1.7);Object.assign(s.nades[s.nades.length-1],{me:1,big:1,t:-i*.15,mLv});setTimeout(()=>beep(55,.3),i*150)}s.mort=16;say('Mortar salvo!')}return}
 if(c){if(k=='w')s.g=Math.min(7,s.g+1);if(k=='s')s.g=Math.max(1,s.g-1);
  if(k==' '&&s.use!='mortar'&&s.sh[s.use]<=0){let x0=s.p.x;let a=-.28-(s.g-4)*.06,mx=x0+2+Math.cos(a)*76+Math.sin(a)*8.5,my=gy(x0+10)-37+Math.sin(a)*76-Math.cos(a)*8.5,X=x0+150+70+s.g*250+s.wind+(R()*60-30);
    s.flies.push({x0:mx,y0:my,X,H:gy(X)-my-Math.tan(a)*(X-mx),t:0});if(R()<up('cannon')*.03){const X2=X+(R()*70-35);setTimeout(()=>{if(on&&S)S.flies.push({x0:mx,y0:my,X:X2,H:gy(X2)-my-Math.tan(a)*(X2-mx),t:0});beep(70,.22)},180)}for(let i=0;i<5;i++)s.smoke.push({x:mx+i*5,y:my-i*2,t:1.2,r:6+i*2});s.fx.push({x:mx,y:my,t:.12,r:11});s.sh[s.use]=3;beep(70,.25)}}
 else if(k=='w'&&!s.use&&!s.p.h){s.p.vy=320;s.p.h=1}
 if(k=='f'&&!s.use&&s.pow==null&&!(s.mineT>0)&&!(s.ncd>0)){
  if(s.thr==4){
   if(s.tn[4]==null)s.tn[4]=4;
   if(p.x<=TOWER+20){say(L('不能在瞭望塔后方埋雷！','No mines behind tower!'));return}
   if(s.tn[4]<=0){say(L('没有地雷了！','No mines left!'));return}
   if(s.mines.length>=8){say(L('场上最多同时存在 8 颗地雷','Max 8 mines active'));return}
   s.mineT=2;say(L('正在埋设地雷 (2秒)...','Placing mine (2s)...'));return;
  }
  if(s.thr==5){
   if((s.tn[5]||0)<=0){say(L('没有炸药包了！','No explosive bag left!'));return}
   if(!s.en.some(e=>Math.abs(e.x-p.x)<240)){say(L('需靠近敌军才能使用炸药包！','Must be close to an enemy!'));return}
  }
  if(s.tn[s.thr]>0){s.pow=0;s.src='f'}
 }};
onkeyup=e=>{keys[code(e)]=false;if(e.code)keys[e.code.toLowerCase()]=false};
cv.onmousemove=e=>{if(!S)return;let r=cv.getBoundingClientRect(),X=(e.clientX-r.left)*CW/r.width,Y=(e.clientY-r.top)*450/r.height;msx=X;msy=Y;mouse.x=X/S.z+S.cam;mouse.y=(Y-(S.yOff??360*(1-S.z)))/S.z};
cv.onmousedown=e=>{if(EP){if(e.button==0)epNext();return}cv.onmousemove(e);if(e.button==0)mouse.d=true;else if(e.button==2&&on&&!paused&&!S.arr&&!(S.down>0))toggleAim()};onmouseup=e=>{if(e.button==0)mouse.d=false};cv.oncontextmenu=e=>e.preventDefault();
onblur=()=>pause(true);
let seen=false;
$('go').onclick=()=>{document.activeElement.blur();if(seen)return start();intro()};
$('res').onclick=()=>{document.activeElement.blur();pause(false)};
window.addEventListener('resize',()=>{if(!on&&!EP)poster()});
poster();gateModes();refreshAch();
let last=0,booting=false;requestAnimationFrame(function loop(t){let dt=Math.min(.05,(t-last)/1000);last=t;if(on&&!paused&&!booting)step(dt);if(EP)drawEpilogue(dt);else if(S)draw();else poster(t);requestAnimationFrame(loop)});
