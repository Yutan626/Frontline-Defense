const VERSION='2.3.0';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ST=Object.assign({kills:0,wave:1,score:0,minutes:0,seconds:0,games:0,wins:0,deaths:0,shots:0,hits:0,coins:0,owned:['m0','s6','t0']},load('fieldStats',{}));
if(!Array.isArray(ST.owned))ST.owned=['m0','s6','t0'];
for(const d of['m0','s6','t0'])if(!ST.owned.includes(d))ST.owned.push(d);


let board=load('fieldBoard',[]),lastKills=0,shotHits=0,wasDown=false;

// achievements
const own={};
const tier=(stat,label,zh,list)=>list.forEach(n=>{const k=stat+n;own[k]=[stat,n];ACH.push([k,`${label} ${n.toLocaleString()}`,`${zh} ${n.toLocaleString()}`])});
tier('kills','Team kills','全队击杀',[1,50,100,500,1000,2500,5000,10000,25000]);
tier('wave','Reach wave','到达波数',[5,15,20,30,40,50,75,100,150,200,222]);
tier('minutes','Minutes played','游玩分钟',[10,30,60,180,300,600]);
tier('games','Battles','战斗场次',[1,5,10,25,50]);
tier('deaths','Times fallen','阵亡次数',[1,10,50]);
tier('score','Score','积分',[500,2000,10000,25000,50000]);
tier('shots','Shots fired','开火次数',[100,1000,10000]);
tier('hits','Your hits','命中次数',[100,1000,5000]);
tier('wins','Victories','胜利场次',[1,5,10,25]);
ACH.push(
 ['pierce5','Insane luck 鸿运','Pierce 5 enemies with one sniper shot'],
 ['pierce10','IMPOSSIBLE 不可能','Pierce 10 enemies with one sniper shot'],
 ['falseaim','False aim 误伤','Kill a teammate with your own mortar'],
 ['traitor','Traitor 叛徒','Kill 6 of your own teammates with the mortar'],
 ['tankbuster','Iron Breaker 猎坦者','Destroy 5 enemy tanks'],
 ['gunnerpick','Cupola Shot 精准拔点','Eliminate 10 tank-top machine gunners'],
 ['pyro','Scorched Earth 烈焰焚敌','Ignite 25 enemies with the mounted MG'],
 ['closerange','Bayonet Spirit 刺刀见红','Defeat 15 enemies in melee combat'],
 ['grenadier','Trench Sweeper 战壕清道夫','Defeat 25 enemies with hand grenades'],
 ['survivor','Unbroken 屹立不倒','Reach wave 15 without falling once'],
 ['medicbuddy','Field Patient 战地常客','Recover 500 HP from medics or rest'],
 ['cannonace','Direct Hit 炮火覆盖','Defeat 30 enemies with field cannons'],
 ['minefield','Sapper Trap 雷区奇兵','Destroy 3 enemy vehicles with landmines'],
 ['blindshot','Blind Luck 盲射奇迹','Defeat an enemy while flashbanged'],
 ['comeback','Last Breath 绝地反击','Clear a wave with under 15 HP left'],
 ['pacifistwave','Hold Fire 静默防线','Clear a wave without firing a shot']
);
const nuanced={tankbuster:['tanks',5],gunnerpick:['tankGunners',10],pyro:['burns',25],closerange:['melee',15],grenadier:['nadeKills',25],medicbuddy:['healed',500],cannonace:['cannonKills',30],minefield:['mineVeh',3]};
Object.assign(own,nuanced);
const oldProgress=achProgress;
achProgress=k=>own[k]?[ST[own[k][0]]||0,own[k][1]]:oldProgress(k);
let achToast=null;
const oldAward=award;award=function(k){if(!S||!S.test){const had=AP.got.includes(k);oldAward(k);if(!had&&AP.got.includes(k)){ST.coins=Math.max(0,(ST.coins||0)+100);save('fieldStats',ST);if(typeof mark==='function')mark();const item=ACH.find(a=>a[0]===k);if(item)achToast={title:item[1]+' (+100 🪙)',desc:item[2],t:4}}}};
function checkAch(){for(const k in own)if((ST[own[k][0]]||0)>=own[k][1])award(k)}

const EX={hit(e,mg){ST.hits++;shotHits++;if(mg&&Math.random()<.06){if(!e.burn)ST.burns=(ST.burns||0)+1;e.burn=S?.weather=='hot'?5.5:3}}};

let waveShots=0,everDownRun=false;
const oldShoot=shoot;
shoot=function(){const before=S.cd;shotHits=0;oldShoot();if(S.cd>before){ST.shots++;waveShots++;if(S.use=='tower'&&S.towerFloor===2){if(shotHits>=6)award('pierce5');if(shotHits>=11)award('pierce10')}}};

// remember when a blast comes from a landmine (the only one with a vehicle bonus)
let mineBlast=false;
const oldBlast=blast;
blast=function(X,r,d,list,f,vehMult){const was=mineBlast;mineBlast=vehMult>1;oldBlast(X,r,d,list,f,vehMult);mineBlast=was};

const oldHurt=hurt;
hurt=function(e,d,explosive){
 const wasAlive=e.hp>0,wasGunner=e.type=='tank'&&e.gunnerHp>0;
 if(mineBlast&&e.type=='tank')e.treadSlow=6;
 oldHurt(e,d,explosive);
 if(wasGunner&&e.gunnerHp<=0)ST.tankGunners=(ST.tankGunners||0)+1;
 if(wasAlive&&e.hp<=0&&S.en.includes(e)){
  const reward=e.type=='tank'?60:e.type=='openTruck'?35:(e.type=='car'||e.type=='truck')?30:5;
  ST.coins=Math.max(0,(ST.coins||0)+reward);
  if(typeof syncWeaponLabels==='function')syncWeaponLabels();
  if(e.type=='tank')ST.tanks=(ST.tanks||0)+1;
  if(S.blind>0)award('blindshot');
  if(!explosive&&S.mcd>.85)ST.melee=(ST.melee||0)+1;
  if(explosive&&isC(S.use))ST.cannonKills=(ST.cannonKills||0)+1;
  if(explosive&&!isC(S.use)&&S.pow==null&&S.nades.length)ST.nadeKills=(ST.nadeKills||0)+1;
  if(mineBlast&&(e.type=='tank'||e.type=='car'||e.type=='truck'))ST.mineVeh=(ST.mineVeh||0)+1;
 }

};

const oldPop=pop;
pop=function(n){const mortar=n.big&&n.me&&!n.rk,alive=mortar?S.al.filter(a=>a.hp>0):[];oldPop(n);const lost=alive.filter(a=>a.hp<=0).length;if(lost&&!S.test){ST.traitor=(ST.traitor||0)+lost;award('falseaim');if(ST.traitor>5)award('traitor')}};

// burning from the mounted machine gun + nuanced wave checks
const oldStep=step;
step=function(dt){
 const prevHp=S?.p?.hp||0,prevWave=S?.w||0;
 if(achToast&&(achToast.t-=dt)<=0)achToast=null;
 for(const e of S.en)if(e.burn>0){e.burn-=dt;e.hp-=5*dt;if(Math.random()<dt*14)S.bits.push({x:e.x+(Math.random()-.5)*14,y:gy(e.x)-20-Math.random()*30,vx:0,vy:-90,t:.35,c:Math.random()<.5?'#ff7a1a':'#ffd23d'});if(e.hp<=0&&!e.counted){e.counted=1;S.kills++}}
 oldStep(dt);
 if(S){
  if(S.down>0)everDownRun=true;
  if(S.p.hp>prevHp&&S.down<=0)ST.healed=(ST.healed||0)+(S.p.hp-prevHp);
  if(S.w>=15&&!everDownRun&&!S.test)award('survivor');
  if(S.w>prevWave&&!S.test){
   if(S.p.hp>0&&S.p.hp<15)award('comeback');
   if(waveShots===0&&prevWave>S.startWave)award('pacifistwave');
   waveShots=0;
  }
 }
};

// body types
const BODIES=[{sc:1.12,wx:1.2,hp:1.35,spd:1},{sc:1,wx:1.45,hp:1.6,spd:.65},{sc:1.03,wx:.87,hp:.7,spd:1.4}];
const oldWave=wave;
wave=function(){oldWave();for(const e of S.en){if(e.shaped||e.type=='car'||e.type=='bomb'||e.type=='tank')continue;e.shaped=1;const r=Math.random();if(r>=.36)continue;const b=BODIES[r<.12?0:r<.22?1:2];e.sc=b.sc;e.wx=b.wx;e.hp=e.max=Math.round(e.hp*b.hp);e.spd=(e.spd||1)*b.spd}};

// wave difficulty and what comes next
const stars=w=>w<20?'★☆☆':w<30?'★★☆':w<40?'★★★':w<50?'★★<b>★</b>':w<100?'★<b>★★</b>':'<b>★★★</b>';
const nextTypes=w=>['步枪 Rifle','手枪 Pistol',w>=20&&'机枪 MG',w>=30&&'手榴弹 Grenades',w>=40&&'火箭兵 Rocket',w>=40&&'医疗兵 Medic',w>=40&&'敢死兵 Charger',w>=50&&'自杀车 Car'].filter(Boolean);

// saved stats and leaderboard
setInterval(()=>{if(!on||paused||S.test)return;
 ST.seconds++;ST.minutes=Math.floor(ST.seconds/60);ST.kills+=Math.max(0,S.kills-lastKills);lastKills=S.kills;
 ST.wave=Math.min(222,Math.max(ST.wave,S.w));ST.score=Math.max(ST.score,S.score);if(S.down>0&&!wasDown)ST.deaths++;wasDown=S.down>0;
 checkAch();save('fieldStats',ST)},1000);
const oldStart=start;
start=function(){oldStart.apply(this,arguments);if(on){lastKills=0;wasDown=false;waveShots=0;everDownRun=false;ST.games++;save('fieldStats',ST)}};
const oldFinish=finish;
finish=function(how){if(!on)return;oldFinish(how);if(S.test)return;if(how=='held'||how=='early')ST.wins++;
 board.push({name:S.name,wave:S.w,score:S.score,mode:S.difficulty});board.sort((a,b)=>b.wave-a.wave||b.score-a.score);board=board.slice(0,10);
 save('fieldBoard',board);checkAch();save('fieldStats',ST)};

// gore setting is remembered
if($('gore')){$('gore').value=load('fieldGore','1');$('gore').addEventListener('change',()=>save('fieldGore',$('gore').value))}

// menu: stats, leaderboard, credits
const info=document.createElement('div');info.id='info';
const make=(parent,text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;parent.append(b);return b};
const show=lines=>{info.textContent=lines.join('\n')};
const menuRow=document.createElement("div");$("start").append(menuRow,info);
make(menuRow,'统计 Stats',()=>show([`战斗 Battles ${ST.games} · 胜利 Wins ${ST.wins}`,`全队击杀 Team kills ${ST.kills} · 阵亡 Deaths ${ST.deaths}`,`最高波数 Best wave ${ST.wave} · 最高分 Best score ${ST.score}`,`游玩 Playtime ${ST.minutes} min`,`命中率 Accuracy ${ST.shots?Math.min(100,Math.round(ST.hits/ST.shots*100)):0}%`]));
make(menuRow,'排行榜 Leaderboard',()=>show(board.length?board.map((r,i)=>`${i+1}. ${r.name} · wave ${r.wave} · ${r.score} · ${r.mode}`):['还没有记录 No battles finished yet']));
make(menuRow,'制作 Credits',()=>show(['守卫前线 v'+VERSION,'Game design: Yutan626 (Alex)','Playtesters: dum=me & Dread','Built with help from Claude (AI) & Gemini (AI)']));

// pause menu: restart or leave, with a confirm step
const pm=document.createElement('div');$('settings').append(pm);
{const rw=document.createElement('div');rw.style.cssText='margin-top:12px;padding-top:10px;border-top:1px solid #5a4633';
 const rb=document.createElement('button');rb.type='button';rb.style.cssText='position:relative;overflow:hidden;width:100%;margin:0;padding:9px 12px;background:#2a1412;border:1px solid #9e352b;color:#ffb4a8;font-weight:700;user-select:none;touch-action:none';
 const fill=document.createElement('div');fill.style.cssText='position:absolute;inset:0 auto 0 0;width:0%;background:linear-gradient(90deg,#8c1d1d,#d93829);opacity:.75;pointer-events:none';
 const lbl=document.createElement('span');lbl.style.cssText='position:relative;z-index:1';lbl.textContent='长按 10 秒重置全部账号数据 · Hold 10s to Reset Account';
 rb.append(fill,lbl);rw.append(rb);$('settings').append(rw);
 let holdT=0,raf=0,lastT=0;
 const stop=()=>{cancelAnimationFrame(raf);holdT=0;fill.style.width='0%';lbl.textContent='长按 10 秒重置全部账号数据 · Hold 10s to Reset Account'};
 const tick=t=>{const dt=Math.min(.1,(t-lastT)/1000);lastT=t;holdT+=dt;const pct=Math.min(100,holdT/10*100);fill.style.width=pct+'%';lbl.textContent=`正在重置 Resetting... ${holdT.toFixed(1)}s / 10.0s`;if(holdT>=10){['fieldStats','fieldAch','fieldBoard'].forEach(k=>localStorage.removeItem(k));location.reload();return}raf=requestAnimationFrame(tick)};
 rb.addEventListener('pointerdown',e=>{e.preventDefault();rb.setPointerCapture(e.pointerId);lastT=performance.now();raf=requestAnimationFrame(tick)});
 for(const ev of['pointerup','pointercancel','pointerleave'])rb.addEventListener(ev,stop)}
function quit(){on=false;paused=false;keys={};mouse.d=false;$('arm').hidden=true;$('res').hidden=true;$('end').hidden=true;$('start').hidden=false;$('m').hidden=false;pm.hidden=true;switchMusic('ending')}
const confirmed=(label,fn)=>{let armed=0;const b=make(pm,label,()=>{if(!armed){armed=1;b.textContent='再点一次确认 Click again';setTimeout(()=>{armed=0;b.textContent=label},3000);return}armed=0;b.textContent=label;b.blur();fn()})};
confirmed('重新开始 Restart',()=>{on=false;paused=false;start()});
confirmed('主菜单 Main menu',quit);
pm.hidden=true;
const oldPause=pause;
pause=function(v){oldPause(v);if(on)pm.hidden=!v};
$('res').addEventListener('click',()=>pm.hidden=true);

// touch controls
if(matchMedia('(pointer:coarse)').matches){
 const pad=document.createElement('div');pad.id='pad';$('w').append(pad);
 const ev=code=>({code,key:code=='Space'?' ':code=='Escape'?'escape':code.slice(-1).toLowerCase(),target:document.body,preventDefault(){},repeat:false});
 for(const[t,c]of[['◀','KeyA'],['▶','KeyD'],['▲','KeyW'],['▼','KeyS'],['E','KeyE'],['装填','KeyR'],['投掷','KeyF'],['瞄准',''],['开炮','Space'],['1','Digit1'],['2','Digit2'],['Ⅱ','Escape']]){
  const b=make(pad,t,null);b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(c)onkeydown(ev(c));else if(on&&!paused)toggleAim()});
  for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>c&&onkeyup(ev(c)))}
 const aim=e=>{e.preventDefault();cv.onmousemove(e.changedTouches[0])};
 cv.addEventListener('touchstart',e=>{aim(e);mouse.d=true},{passive:false});cv.addEventListener('touchmove',aim,{passive:false});
 for(const n of['touchend','touchcancel'])cv.addEventListener(n,e=>{e.preventDefault();mouse.d=false},{passive:false})}

refreshAch();
