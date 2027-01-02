// Achievement rewards, stat tracking, body types, pause and reset controls

if($('nm')){
 if(PROFILE.name)$('nm').value=PROFILE.name;
 $('nm').addEventListener('input',()=>{PROFILE.name=$('nm').value.trim().slice(0,24);saveProfile()});
 $('nm').addEventListener('change',()=>{PROFILE.name=$('nm').value.trim().slice(0,24);saveProfile()});
}

// achievements (100% localized plain strings: English-only in EN mode, Chinese-only in ZH mode)
const own={},achLocalized=[];
const achText=(en,zh)=>typeof L==='function'?L(zh,en):en;
const regAch=(k,enT,zhT,enD,zhD)=>{
 const row=[k,achText(enT,zhT),achText(enD,zhD)];
 ACH.push(row);
 achLocalized.push([row,enT,zhT,enD,zhD]);
};
function syncAchLang(){
 for(const[row,enT,zhT,enD,zhD]of achLocalized){
  row[1]=achText(enT,zhT);
  row[2]=achText(enD,zhD);
 }
}

const tier=(stat,enLabel,zhLabel,list)=>list.forEach(n=>{
 const k=stat+n,num=n.toLocaleString();
 own[k]=[stat,n];
 regAch(k,`${enLabel} ${num}`,`${zhLabel} ${num}`,`Reach ${num} ${enLabel.toLowerCase()}`,`累计${zhLabel}达到 ${num}`);
});
tier('kills','Team kills','全队击杀',[1,50,100,500,1000,2500,5000,10000,25000]);
tier('wave','Reach wave','到达波数',[5,15,20,30,40,50,75,100,150,200,222]);
tier('minutes','Minutes played','游玩分钟',[10,30,60,180,300,600]);
tier('games','Battles','战斗场次',[1,5,10,25,50]);
tier('deaths','Times fallen','阵亡次数',[1,10,50]);
tier('score','Score','积分',[500,2000,10000,25000,50000]);
tier('shots','Shots fired','开火次数',[100,1000,10000]);
tier('hits','Your hits','命中次数',[100,1000,5000]);
tier('wins','Victories','胜利场次',[1,5,10,25]);

[
 ['pierce5','Insane Luck','鸿运当头','Pierce 5 enemies with one sniper shot','一发狙击子弹穿透 5 名敌人'],
 ['pierce10','IMPOSSIBLE','不可能的奇迹','Pierce 10 enemies with one sniper shot','一发狙击子弹穿透 10 名敌人'],
 ['falseaim','False Aim','误伤友军','Kill a teammate with your own mortar','用迫击炮误杀一名友军'],
 ['traitor','Traitor','阵地叛徒','Kill 6 of your own teammates with the mortar','用迫击炮累计误杀 6 名友军'],
 ['tankbuster','Iron Breaker','猎坦者','Destroy 5 enemy tanks','摧毁 5 辆敌军坦克'],
 ['gunnerpick','Cupola Shot','精准拔点','Eliminate 10 tank-top machine gunners','击毙 10 名坦克车顶机枪手'],
 ['pyro','Scorched Earth','烈焰焚敌','Ignite 25 enemies with the mounted MG','用阵地机枪点燃 25 名敌人'],
 ['closerange','Bayonet Spirit','刺刀见红','Defeat 15 enemies in melee combat','用近战击杀 15 名敌人'],
 ['grenadier','Trench Sweeper','战壕清道夫','Defeat 25 enemies with hand grenades','用手榴弹击杀 25 名敌人'],
 ['survivor','Unbroken','屹立不倒','Reach wave 15 without falling once','不倒地一次坚持到第 15 波'],
 ['medicbuddy','Field Patient','战地常客','Recover 500 HP from medics or rest','通过医疗兵或休息累计恢复 500 生命'],
 ['cannonace','Direct Hit','炮火覆盖','Defeat 30 enemies with field cannons','使用野战炮击杀 30 名敌人'],
 ['minefield','Sapper Trap','雷区奇兵','Destroy 3 enemy vehicles with landmines','用地雷摧毁 3 辆敌军载具'],
 ['blindshot','Blind Luck','盲射奇迹','Defeat an enemy while flashbanged','在闪光弹致盲期间击杀敌人'],
 ['comeback','Last Breath','绝地反击','Clear a wave with under 15 HP left','在生命值低于 15 时守住一整波'],
 ['pacifistwave','Hold Fire','静默防线','Clear a wave without firing a shot','不射一枪守住一整波'],
 ['eagle','Eagle Eye','高塔鹰眼','Kill 25 enemies from the tower sniper floor','在瞭望塔顶层狙击位击杀 25 名敌人'],
 ['nap','Beauty Sleep','忙里偷闲','Rest in the bunker bed for 60 seconds in total','在掩体床铺累计休息 60 秒'],
 ['fell_asleep','Fell Asleep','睡着了','Sleep in the bunker bed for 5 minutes total','在掩体床铺累计睡觉 5 分钟'],
 ['where_is_he','Where Is He?','人去哪了？','Sleep in the bunker bed for 10 minutes total','在掩体床铺累计睡觉 10 分钟'],
 ['rainman',"Singin' in the Rain",'雨中鏖战','Defeat 30 enemies in the rain','在雨天击杀 30 名敌人'],
 ['frost','Cold Front','风雪阵地','Defeat 30 enemies in the snow','在雪天击杀 30 名敌人'],
 ['heat','Heatstroke','酷暑血战','Defeat 30 enemies on hot days','在酷暑天气击杀 30 名敌人'],
 ['owl','Night Owl','夜战能手','Defeat 100 enemies at night','在黑夜中击杀 100 名敌人'],
 ['airborne','Air Mail','空中射击','Defeat 10 enemies while jumping','在跳跃腾空时击杀 10 名敌人'],
 ['decent_armory','Decent Armory','像模像样','Upgrade 1/2 of your arsenal & defenses (25/50)','升级一半武器与工事（25/50 级）'],
 ['heavy_hardware','Heavy Hardware','军火大亨','Upgrade 3/4 of your arsenal & defenses (38/50)','升级四分之三武器与工事（38/50 级）'],
 ['breath','Dying Breath','垂死一击','Defeat an enemy with under 10 HP','在生命值低于 10 时击杀敌人'],
 ['chain','Chain Reaction','连锁反应','Reach a 10-kill streak','达成 10 连杀'],
 ['spender','War Bonds','倾囊相助','Spend 10,000 coins','累计花费 10,000 金币'],
 ['marathon','Long Watch','漫长值守','Stay in one battle for 10 minutes','单局战斗坚持 10 分钟'],
 ['ghost','Untouchable','毫发无伤','Clear 3 waves in a row without being hit','连续 3 波不受任何伤害'],
 ['pacifist_boss','Field Observer','战地观察员','Clear 5 waves in one run without dealing damage','单局连续 5 波不造成任何伤害'],
 ['wrong_number','Wrong Number','打错电话了','Blow the War Horn with zero enemies on the field','战场上没有敌人时吹响军号'],
 ['tire_slayer','Tire Inspector','查轮胎的','Shoot out all 4 wheels on a truck before killing it','摧毁运兵车前先打爆全部 4 个轮胎'],
 ['friendly_fire_king','Danger Close','炮火洗地','Get knocked down by your own explosive','被自己的爆炸物炸倒'],
 // 4 compact achievements on Page 8
 ['rocket_man','Rocket Man','火箭专家','Defeat 1,000 enemies with a rocket launcher','用火箭筒击杀 1,000 名敌人'],
 ['sprint_king','Marathon Runner','战地飞毛腿','Sprint for 10 minutes in total','累计冲刺满 10 分钟'],
 ['rich_rookie','War Chest','军费充足','Hold 10,000 coins at once','同时持有 10,000 金币'],
 ['deadeye_god','100% Accuracy','神枪手之神','Maintain 100% accuracy after 30 minutes of play','游玩满 30 分钟且保持 100% 命中率'],
 // 4 tall-title achievements cleanly on Page 9 (100 achievements total!)
 ['hibernation','Tactical Hibernation','战地冬眠王','Sleep in the bunker bed for 30 minutes total','在掩体床铺累计睡觉 30 分钟'],
 ['strongest_fort','Strongest Fort on Earth','地球最强堡垒','Fully upgrade every weapon & defense (50/50)','将所有武器与工事升至满级（50/50 级）'],
 ['hoarder','Quartermaster Nightmare','守财奴','Hold 25,000 coins at once without spending them','同时持有 25,000 金币'],
 ['sky_balls','What Are Those Balls Off the Sky?','天上掉的是什么球？','One-shot an enemy vehicle from full HP with a mortar','用迫击炮一发满血秒杀敌军载具'],
 ['another_one','ANOTHER ONE?','再来一个？！','Trigger a 1% bonus Explosive Bag from a satchel blast','炸药包引爆时触发 1% 概率额外炸药包'],
 ['holy_two_bags','HOLY FUCK 2 EXPLOSIVE BAGS','卧槽双倍炸药包？！','Trigger TWO bonus Explosive Bags from one satchel (1 in 10,000!)','单次炸药包引爆同时触发两个额外炸药包（万分之一概率！）']
].forEach(a=>regAch(...a));

const SECRET_ACH={
 pierce10:['Something impossible with a sniper...','狙击枪的奇迹……'],
 traitor:['Betrayal on the mortar crew...','迫击炮的背叛……'],
 blindshot:['Fighting without sight...','盲目中的奇迹……'],
 pacifistwave:['Win without pulling the trigger...','不开一枪的胜利……'],
 hibernation:['Sleep the entire war away...','睡穿整场战争……'],
 strongest_fort:['Reach the absolute peak of firepower...','触及火力的绝对巅峰……'],
 wrong_number:['Blow the horn to an empty field...','对着空无一人的战场吹号……'],
 tire_slayer:['Target the rubber before the steel...','先打橡胶再打钢铁……'],
 friendly_fire_king:['Watch where you aim your own explosives...','小心你自己的爆炸物……'],
 sky_balls:['Rain death directly onto enemy armor...','从天而降的钢铁重击……'],
 deadeye_god:['Never miss a single shot for half an hour...','半小时内弹无虚发……'],
 another_one:['1% explosive miracle from a satchel...','炸药包里藏着 1% 的惊喜……'],
 holy_two_bags:['1 in 10,000 double satchel jackpot...','万分之一的超级炸药包奇迹……']
};

const nuanced={
 tankbuster:['tanks',5],gunnerpick:['tankGunners',10],pyro:['burns',25],closerange:['melee',15],
 grenadier:['nadeKills',25],medicbuddy:['healed',500],cannonace:['cannonKills',30],minefield:['mineVeh',3],
 eagle:['snipeKills',25],nap:['bedSec',60],rainman:['rainKills',30],frost:['snowKills',30],
 heat:['hotKills',30],owl:['nightKills',100],airborne:['airKills',10],breath:['lastGasp',1],
 chain:['bestStreak',10],spender:['spent',10000],marathon:['longest',600],ghost:['cleanWaves',3],
 fell_asleep:['bedSec',300],where_is_he:['bedSec',600],hibernation:['bedSec',1800],
 decent_armory:['totalUpgrades',25],heavy_hardware:['totalUpgrades',38],strongest_fort:['totalUpgrades',50],
 hoarder:['peakCoins',25000],pacifist_boss:['pacifistStreak',5],
 rocket_man:['rocketKills',1000],sprint_king:['sprintSec',600],rich_rookie:['peakCoins',10000],
 deadeye_god:['perfect30',1]
};
Object.assign(own,nuanced);
const ACH_REWARDS={
 // 100 coins (4 — Only the absolute simplest starter actions)
 kills1:100,games1:100,deaths1:100,wrong_number:100,

 // 200 coins (9 — First-session basics)
 first:200,kills50:200,wave5:200,minutes10:200,score500:200,
 shots100:200,hits100:200,wins1:200,friendly_fire_king:200,

 // 300 coins (11 — Early progression)
 kills100:300,wave15:300,minutes30:300,games5:300,deaths10:300,
 score2000:300,nap:300,breath:300,airborne:300,closerange:300,medicbuddy:300,

 // 400 coins (13 — Solid early-mid milestones)
 wave20:400,marksman:400,defender:400,artillery:400,arsenal:400,
 grenadier:400,blindshot:400,chain:400,comeback:400,tire_slayer:400,
 kills500:400,minutes60:400,games10:400,

 // 500 coins (25 — Generous mid-game core)
 veteran:500,kills1000:500,wave30:500,wave40:500,wave50:500,
 minutes180:500,games25:500,deaths50:500,score10000:500,score25000:500,
 shots1000:500,hits1000:500,wins5:500,wins10:500,
 tankbuster:500,gunnerpick:500,pyro:500,survivor:500,cannonace:500,
 minefield:500,eagle:500,rainman:500,frost:500,heat:500,fell_asleep:500,

 // 600 coins (15 — Upper-mid & economy milestones)
 kills2500:600,wave75:600,minutes300:600,games50:600,score50000:600,
 shots10000:600,hits5000:600,wins25:600,owl:600,where_is_he:600,
 spender:600,marathon:600,rich_rookie:600,decent_armory:600,ghost:600,

 // 700 coins (10 — Tough challenges)
 hardwin:700,kills5000:700,wave100:700,minutes600:700,
 pacifistwave:700,pacifist_boss:700,heavy_hardware:700,
 sprint_king:700,hoarder:700,sky_balls:700,

 // 800 coins (7 — Late-game & heavy grind)
 kills10000:800,wave150:800,pierce5:800,rocket_man:800,
 hibernation:800,strongest_fort:800,another_one:800,

 // 900 coins (5 — Near-impossible / Endgame mastery)
 kills25000:900,wave200:900,wave222:900,deadeye_god:900,falseaim:900,

 // 1,000 coins (3 — The 3 rarest achievements in the game)
 pierce10:1000,traitor:1000,holy_two_bags:1000
};

const oldProgress=achProgress;
achProgress=k=>own[k]?[Math.floor(ST[own[k][0]]||0),own[k][1]]:oldProgress(k);
let achToast=null;
const oldAward=award;award=function(k){if(!S||!S.test){const had=AP.got.includes(k);oldAward(k);if(!had&&AP.got.includes(k)){const rew=achReward(k);ST.coins=Math.max(0,(ST.coins||0)+rew);save('fieldStats',ST);if(typeof mark==='function')mark();const item=ACH.find(a=>a[0]===k);if(item)achToast={title:`${item[1]} (+${rew.toLocaleString()} 🪙)`,desc:item[2],t:4}}}};
function syncUpgradeTotal(){
 const sum=Object.values(ST.up||{}).reduce((a,b)=>a+(b|0),0);
 ST.totalUpgrades=Math.max(ST.totalUpgrades||0,sum);
 ST.peakCoins=Math.max(ST.peakCoins||0,ST.coins||0);
 if((ST.minutes||0)>=30&&(ST.shots||0)>0&&(ST.hits||0)>=(ST.shots||0))ST.perfect30=1;
}
function checkAch(){syncUpgradeTotal();for(const k in own)if((ST[own[k][0]]||0)>=own[k][1])award(k)}

// Track coins spent & upgrades purchased
addEventListener('DOMContentLoaded',()=>{for(const fnName of['buyUnlock','buyUpgrade']){
 const prevFn=window[fnName];
 if(typeof prevFn==='function'){
  window[fnName]=function(...args){
   const had=ST.coins||0,ok=prevFn.apply(this,args);
   if(ok){
    if(had>ST.coins)ST.spent=(ST.spent||0)+(had-ST.coins);
    checkAch();
    save('fieldStats',ST);
   }
   return ok;
  };
 }
}});

const EX={hit(e,mg){ST.hits++;shotHits++;if(mg&&Math.random()<.06){if(!e.burn)ST.burns=(ST.burns||0)+1;e.burn=S?.weather=='hot'?5.5:3}}};

let waveShots=0,everDownRun=false,dealtDamageWave=false,pacifistStreak=0;
const oldShoot=shoot;
shoot=function(){
 const before=S.cd,beforeHorn=S.pHornT||0;
 shotHits=0;
 oldShoot();
 if(!S.use&&S.gun==9&&(S.pHornT||0)>beforeHorn&&S.en.length===0)award('wrong_number');
 if(S.cd>before){ST.shots++;waveShots++;if(S.use=='tower'&&S.towerFloor===2){if(shotHits>=6)award('pierce5');if(shotHits>=11)award('pierce10')}}
};

let mineBlast=false,mortarBlast=false,selfBlast=false;
const oldBlast=blast;
blast=function(X,r,d,list,f,vehMult){
 const wasMine=mineBlast;
 mineBlast=vehMult>1;
 oldBlast(X,r,d,list,f,vehMult);
 mineBlast=wasMine;
};

const oldOuch=ouch;
ouch=function(d,explosive){
 const wasUp=!(S.down>0)&&S.p.hp>0;
 oldOuch(d,explosive);
 if(wasUp&&S.p.hp<=0&&explosive&&selfBlast)award('friendly_fire_king');
};

const oldHurt=hurt;
hurt=function(e,d,explosive){
 const wasAlive=e.hp>0,wasFull=e.hp>=e.max,wasGunner=e.type=='tank'&&e.gunnerHp>0;
 if(mineBlast&&e.type=='tank')e.treadSlow=6;
 oldHurt(e,d,explosive);
 if(S.en.includes(e)&&d>0)dealtDamageWave=true;
 if(wasGunner&&e.gunnerHp<=0)ST.tankGunners=(ST.tankGunners||0)+1;
 if(wasAlive&&e.hp<=0&&S.en.includes(e)){
  const baseReward=e.type=='tank'?60:e.type=='openTruck'?35:(e.type=='car'||e.type=='truck')?30:5;
  const streakMult=1+Math.max(0,(S.combo||1)-1)*0.01;
  const upIncome=1+(typeof upLv==='function'?upLv('income'):0)*0.01;
  const reward=Math.max(1,Math.round(baseReward*streakMult*upIncome));
  ST.coins=Math.max(0,(ST.coins||0)+reward);
  ST.peakCoins=Math.max(ST.peakCoins||0,ST.coins);
  if(typeof syncWeaponLabels==='function')syncWeaponLabels();
  if(e.type=='tank')ST.tanks=(ST.tanks||0)+1;
  if(e.type=='truck'&&(e.wheels??4)===0)award('tire_slayer');
  if(mortarBlast&&wasFull&&isVeh(e))award('sky_balls');
  if(S.blind>0)award('blindshot');
  if(!explosive&&S.mcd>.85)ST.melee=(ST.melee||0)+1;
  if(explosive&&!S.use&&S.gun===3)ST.rocketKills=(ST.rocketKills||0)+1;
  if(explosive&&isC(S.use))ST.cannonKills=(ST.cannonKills||0)+1;
  if(explosive&&!isC(S.use)&&S.pow==null&&S.nades.length)ST.nadeKills=(ST.nadeKills||0)+1;
  if(mineBlast&&(e.type=='tank'||e.type=='car'||e.type=='truck'))ST.mineVeh=(ST.mineVeh||0)+1;
  if(S.use=='tower'&&S.towerFloor===2)ST.snipeKills=(ST.snipeKills||0)+1;
  if(S.weather=='rain')ST.rainKills=(ST.rainKills||0)+1;
  if(S.weather=='snow')ST.snowKills=(ST.snowKills||0)+1;
  if(S.weather=='hot')ST.hotKills=(ST.hotKills||0)+1;
  if(S.night)ST.nightKills=(ST.nightKills||0)+1;
  if(!S.use&&S.p.h>0)ST.airKills=(ST.airKills||0)+1;
  if(S.p.hp>0&&S.p.hp<10)ST.lastGasp=(ST.lastGasp||0)+1;
  ST.bestStreak=Math.max(ST.bestStreak||0,S.combo||0);
 }
};

const oldPop=pop;
pop=function(n){
 const mortar=n.big&&n.me&&!n.rk,alive=mortar?S.al.filter(a=>a.hp>0):[];
 const wasMort=mortarBlast,wasSelf=selfBlast;
 mortarBlast=mortar;
 selfBlast=!!n.me;
 oldPop(n);
 mortarBlast=wasMort;
 selfBlast=wasSelf;
 const lost=alive.filter(a=>a.hp<=0).length;
 if(lost&&!S.test){ST.traitor=(ST.traitor||0)+lost;award('falseaim');if(ST.traitor>5)award('traitor')}
};

let battleSec=0,waveHit=false,cleanStreak=0;
const oldStep=step;
step=function(dt){
 const prevHp=S?.p?.hp||0,prevWave=S?.w||0;
 if(achToast&&(achToast.t-=dt)<=0)achToast=null;
 for(const e of S.en)if(e.burn>0){e.burn-=dt;e.hp-=5*dt;if(Math.random()<dt*14)S.bits.push({x:e.x+(Math.random()-.5)*14,y:gy(e.x)-20-Math.random()*30,vx:0,vy:-90,t:.35,c:Math.random()<.5?'#ff7a1a':'#ffd23d'});if(e.hp<=0&&!e.counted){e.counted=1;S.kills++}}
 oldStep(dt);
 if(S&&!S.test){
  battleSec+=dt;
  ST.longest=Math.max(ST.longest||0,Math.floor(battleSec));
  if(S.use=='bed')ST.bedSec=(ST.bedSec||0)+dt;
  if(keys.shift&&(keys.a||keys.d)&&!S.use&&!(S.down>0))ST.sprintSec=(ST.sprintSec||0)+dt;
  if(S.p.hp<prevHp-.5)waveHit=true;
  if(S.down>0)everDownRun=true;
  if(S.p.hp>prevHp&&S.down<=0)ST.healed=(ST.healed||0)+(S.p.hp-prevHp);
  if(S.w>=15&&!everDownRun)award('survivor');
  if(S.w>prevWave){
   cleanStreak=waveHit?0:cleanStreak+1;
   ST.cleanWaves=Math.max(ST.cleanWaves||0,cleanStreak);
   waveHit=false;
   if(!dealtDamageWave&&prevWave>=S.startWave){
    pacifistStreak++;
    ST.pacifistStreak=Math.max(ST.pacifistStreak||0,pacifistStreak);
   }else pacifistStreak=0;
   dealtDamageWave=false;
   if(S.p.hp>0&&S.p.hp<15)award('comeback');
   if(waveShots===0&&prevWave>S.startWave)award('pacifistwave');
   waveShots=0;
  }
 }
};

const BODIES=[{sc:1.12,wx:1.2,hp:1.35,spd:1},{sc:1,wx:1.45,hp:1.6,spd:.65},{sc:1.03,wx:.87,hp:.7,spd:1.4}];
const oldWave=wave;
wave=function(){oldWave();for(const e of S.en){if(e.shaped||e.type=='car'||e.type=='bomb'||e.type=='tank')continue;e.shaped=1;const r=Math.random();if(r>=.36)continue;const b=BODIES[r<.12?0:r<.22?1:2];e.sc=b.sc;e.wx=b.wx;e.hp=e.max=Math.round(e.hp*b.hp);e.spd=(e.spd||1)*b.spd}};

const stars=w=>w<20?'★☆☆':w<30?'★★☆':w<40?'★★★':w<50?'★★<b>★</b>':w<100?'★<b>★★</b>':'<b>★★★</b>';
const nextTypes=w=>['步枪 Rifle','手枪 Pistol',w>=20&&'机枪 MG',w>=30&&'手榴弹 Grenades',w>=40&&'火箭兵 Rocket',w>=40&&'医疗兵 Medic',w>=40&&'敢死兵 Charger',w>=50&&'自杀车 Car'].filter(Boolean);

// Remember latest run even if the tab is closed
function rememberRun(){
 if(resetting||!on||!S||S.test)return;
 const run={name:S.name,wave:Math.min(222,S.w),score:Math.max(0,Number(S.score)||0),mode:S.difficulty,at:Date.now()};
 PROFILE.lastRun=run;
 save('fieldLast',run);
 save('fieldStats',ST);
}
addEventListener('pagehide',rememberRun);addEventListener('beforeunload',rememberRun);

setInterval(()=>{if(!on||paused||S.test)return;
 ST.seconds++;ST.minutes=Math.floor(ST.seconds/60);ST.kills+=Math.max(0,S.kills-lastKills);lastKills=S.kills;
 ST.wave=Math.min(222,Math.max(ST.wave,S.w));ST.score=Math.max(ST.score,S.score);if(S.down>0&&!wasDown)ST.deaths++;wasDown=S.down>0;
 checkAch();rememberRun()},1000);
const oldStart=start;
start=function(){oldStart.apply(this,arguments);if(on){lastKills=0;wasDown=false;waveShots=0;everDownRun=false;battleSec=0;waveHit=false;cleanStreak=0;dealtDamageWave=false;pacifistStreak=0;ST.games++;save('fieldStats',ST)}};
const oldFinish=finish;
finish=function(how){if(!on)return;oldFinish(how);if(S.test)return;if(how=='held'||how=='early')ST.wins++;
 board.push({name:S.name,wave:S.w,score:S.score,mode:S.difficulty});board.sort((a,b)=>b.wave-a.wave||b.score-a.score);board=board.slice(0,10);
 save('fieldBoard',board);checkAch();save('fieldStats',ST)};

if($('gore')){$('gore').value=load('fieldGore','1');$('gore').addEventListener('change',()=>save('fieldGore',$('gore').value))}

const info=document.createElement('div');info.id='info';
const make=(parent,text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;parent.append(b);return b};
const show=lines=>{info.textContent=lines.join('\n')};
const menuRow=document.createElement("div");$("start").append(menuRow,info);
make(menuRow,'统计 Stats',()=>show([`战斗 Battles ${ST.games} · 胜利 Wins ${ST.wins}`,`全队击杀 Team kills ${ST.kills} · 阵亡 Deaths ${ST.deaths}`,`最高波数 Best wave ${ST.wave} · 最高分 Best score ${ST.score}`,`游玩 Playtime ${ST.minutes} min`,`命中率 Accuracy ${ST.shots?Math.min(100,Math.round(ST.hits/ST.shots*100)):0}%`]));
make(menuRow,'排行榜 Leaderboard',()=>show(board.length?board.map((r,i)=>`${i+1}. ${r.name} · wave ${r.wave} · ${r.score} · ${r.mode}`):['还没有记录 No battles finished yet']));
make(menuRow,'制作 Credits',()=>show(['守卫前线 v'+VERSION,'Game design: Yutan626 (Alex)','Playtesters: dum=me & Dread','Built with help from Claude (AI), Gemini (AI) & ChatGPT (AI)']));

const pm=document.createElement('div');$('settings').append(pm);
{const rw=document.createElement('div');rw.style.cssText='margin-top:12px;padding-top:10px;border-top:1px solid #5a4633';
 const rb=document.createElement('button');rb.type='button';rb.style.cssText='position:relative;overflow:hidden;width:100%;margin:0;padding:9px 12px;background:#2a1412;border:1px solid #9e352b;color:#ffb4a8;font-weight:700;user-select:none;touch-action:none';
 const fill=document.createElement('div');fill.style.cssText='position:absolute;inset:0 auto 0 0;width:0%;background:linear-gradient(90deg,#8c1d1d,#d93829);opacity:.75;pointer-events:none';
 const resetIdle=()=>L('长按 10 秒重置全部账号数据','Hold 10s to Reset Account');
 const lbl=document.createElement('span');lbl.id='btnResetLbl';lbl.style.cssText='position:relative;z-index:1';lbl.textContent=resetIdle();
 rb.append(fill,lbl);rw.append(rb);$('settings').append(rw);
 let holdT=0,raf=0,lastT=0;
 const stop=()=>{cancelAnimationFrame(raf);holdT=0;fill.style.width='0%';lbl.textContent=resetIdle()};
 const tick=t=>{const dt=Math.min(.1,(t-lastT)/1000);lastT=t;holdT+=dt;const pct=Math.min(100,holdT/10*100);fill.style.width=pct+'%';lbl.textContent=L(`正在重置... ${holdT.toFixed(1)}秒 / 10.0秒`,`Resetting... ${holdT.toFixed(1)}s / 10.0s`);if(holdT>=10){['fieldProfile','fieldUsers','fieldSession','fieldStats','fieldAch','fieldBoard','fieldLast','fieldProfile_bad'].forEach(k=>localStorage.removeItem(k));resetting=true;location.reload();return}raf=requestAnimationFrame(tick)};
 rb.addEventListener('pointerdown',e=>{e.preventDefault();rb.setPointerCapture(e.pointerId);lastT=performance.now();raf=requestAnimationFrame(tick)});
 for(const ev of['pointerup','pointercancel','pointerleave'])rb.addEventListener(ev,stop)}
function quit(){try{hornAudio.pause();hornAudio.currentTime=0}catch(e){}on=false;paused=false;S=null;keys={};mouse.d=false;$('arm').hidden=true;$('res').hidden=true;$('end').hidden=true;$('start').hidden=false;$('m').hidden=false;pm.hidden=true;if(typeof poster==='function')poster();if(typeof updateProfileBadge==='function')updateProfileBadge();switchMusic('ending')}
const confirmed=(id,zh,en,fn)=>{let armed=0;const b=make(pm,L(zh,en),()=>{if(!armed){armed=1;b.textContent=L('再点一次确认','Click again to confirm');setTimeout(()=>{armed=0;b.textContent=L(zh,en)},3000);return}armed=0;b.textContent=L(zh,en);b.blur();fn()});b.id=id};
confirmed('btnRestart','重新开始','Restart',()=>{try{hornAudio.pause();hornAudio.currentTime=0}catch(e){}on=false;paused=false;start()});
confirmed('btnMainMenu','主菜单','Main Menu',quit);
pm.hidden=true;
const oldPause=pause;
pause=function(v){oldPause(v);if(on)pm.hidden=!v;if(v&&typeof syncSettingsLang==='function')syncSettingsLang()};
$('res').addEventListener('click',()=>pm.hidden=true);

if(matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<=920){
 document.body.classList.add('touch');
 const add=(parent,id,cls,html)=>{const n=document.createElement(cls?'button':'div');n.id=id;if(cls){n.type='button';n.className=cls}n.innerHTML=html||'';parent.append(n);return n};
 const rot=add(document.body,'rotateNotice','','<div class="rot-icon">📱</div><h2></h2><p></p>');
 let rotDismissed=false;
 const syncRot=()=>{
  const portrait=innerHeight>innerWidth;
  rot.querySelector('h2').textContent=L('建议横屏游玩','Best played sideways');
  rot.querySelector('p').textContent=L('旋转手机获得更宽视野 · 点击任意处忽略','Rotate for a wider view · Tap anywhere to dismiss');
  rot.style.display=(portrait&&!rotDismissed)?'flex':'none';
 };
 rot.addEventListener('pointerdown',()=>{rotDismissed=true;rot.style.display='none'});
 const onViewportResize=()=>{if(typeof fitCanvas==='function')fitCanvas();syncRot()};
 addEventListener('resize',onViewportResize);
 window.visualViewport?.addEventListener('resize',onViewportResize);
 addEventListener('orientationchange',()=>setTimeout(onViewportResize,180));
 syncRot();

 const pad=add($('w'),'pad','');pad.hidden=true;
 const stick=(id,icon)=>add(pad,id,'',`<div class="joy-base"><div class="joy-knob">${icon}</div></div>`).className='joy-zone';
 stick('joyMove','✥');stick('joyAim','⌖');
 const btn=(id,html,parent=pad)=>add(parent,id,'mob-btn',html);
 btn('btnThrow','💣<small id="thrN"></small>');
 btn('btnUse','');
 btn('btnShop','🛒');
 btn('btnSleep','🛏');
 btn('btnReload','↻');
 btn('btnAim','◎');
 btn('btnFocus','🎯');
 btn('btnGather','⚑');
 btn('btnPauseMob','Ⅱ');
 btn('btnWeapon','<b></b><small></small>');
 const shopClose=btn('btnShopClose','✕',$('w'));shopClose.hidden=true;

 const ev=c=>({code:c,key:c=='Space'?' ':c.slice(-1).toLowerCase(),target:document.body,preventDefault(){},repeat:false});
 const press=c=>{onkeydown(ev(c));onkeyup(ev(c))};
 const tap=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()});
 let shop=false;
 const setShop=v=>{
  if(v)sticks.forEach(f=>f());
  shop=v;
  if(S)S.shopOpen=v;
  $('w').classList.toggle('shop',v);
  shopClose.hidden=!v;
  if(v&&typeof mark==='function')mark();
 };
 const nearShop=()=>!S.use&&Math.abs(S.p.x-BASE)<100;
 const nearSpot=()=>[TOWER,CAN,MORT,FRONT,MG,BASE].some(X=>Math.abs(S.p.x-X)<45);
 tap('btnUse',()=>{if(nearShop()&&!nearSpot())setShop(true);else press('KeyE')});
 tap('btnShop',()=>setShop(true));
 tap('btnSleep',()=>press('KeyS'));
 tap('btnShopClose',()=>setShop(false));
 tap('btnReload',()=>press('KeyR'));
 tap('btnAim',()=>press('KeyZ'));
 tap('btnFocus',()=>press('KeyV'));
 tap('btnGather',()=>press('KeyG'));
 tap('btnPauseMob',()=>pause(true));
 tap('btnWeapon',()=>press('KeyQ'));
 const thr=$('btnThrow');
 thr.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();thr.setPointerCapture(e.pointerId);onkeydown(ev('KeyF'))});
 for(const n of['pointerup','pointercancel'])thr.addEventListener(n,()=>onkeyup(ev('KeyF')));

 const sticks=[];
 const bindJoy=(id,onMove,onEnd)=>{
  const z=$(id),knob=z.querySelector('.joy-knob');let pid=null;
  const move=e=>{
   if(e.pointerId!==pid)return;
   const r=z.getBoundingClientRect(),maxR=r.width*.34;
   const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
   const rawDist=Math.hypot(dx,dy),d=Math.min(maxR,rawDist),a=Math.atan2(dy,dx);
   knob.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`;
   const norm=rawDist/maxR;
   if(norm<0.15){onMove(0,0,0);return}
   const scaled=Math.min(1,(norm-0.15)/0.85);
   onMove(Math.cos(a)*scaled,Math.sin(a)*scaled,scaled);
  };
  const release=()=>{pid=null;knob.style.transform='';onEnd()};
  z.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pid=e.pointerId;z.setPointerCapture(pid);move(e)});
  z.addEventListener('pointermove',move);
  for(const n of['pointerup','pointercancel'])z.addEventListener(n,e=>{if(e.pointerId===pid)release()});
  sticks.push(release);
 };
 let aiming=false,moveAimT=0;
 const aimAt=(cos,sin,ease=.32)=>{
  const px=(S.p.x-S.cam)*S.z,py=(gy(S.p.x)-S.p.h-32)*S.z+(S.yOff||0);
  const reach=Math.min(CW*.42,260);
  const tx=Math.max(10,Math.min(CW-10,px+cos*reach)),ty=Math.max(10,Math.min(440,py+sin*reach));
  msx+=(tx-msx)*ease;
  msy+=(ty-msy)*ease;
 };
 bindJoy('joyMove',(nx,ny)=>{
  if(!S)return;
  keys.a=nx<-.22;keys.d=nx>.22;
  if(!aiming&&!S.use&&(keys.a||keys.d)){
   const now=performance.now();
   if(now-moveAimT>140){moveAimT=now;aimAt(keys.d?1:-1,0,.25)}
  }
  if(ny<-.62){if(!keys.w)onkeydown(ev('KeyW'))}else keys.w=false;
  if(ny>.62){if(!keys.s)onkeydown(ev('KeyS'))}else keys.s=false;
 },()=>{keys.a=keys.d=keys.w=keys.s=false});

 bindJoy('joyAim',(nx,ny,mag)=>{
  if(!S)return;
  if(mag<=0){aiming=false;mouse.d=false;return}
  aiming=true;
  const a=Math.atan2(ny,nx);
  aimAt(Math.cos(a),Math.sin(a),.38);
  const pulling=mag>.28;
  if(isC(S.use)){
   if(pulling&&S.cd<=0){press('Space');S.cd=.25}
  }else{
   mouse.d=pulling;
  }
 },()=>{aiming=false;mouse.d=false});

 $('go').addEventListener('click',()=>{try{const r=document.documentElement.requestFullscreen?.();r?.then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})}catch(e){}});
 for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());

 let wasActive=false;
 setInterval(()=>{
  syncRot();
  for(const[id,zh,en]of[
   ['joyMove','移动','MOVE'],
   ['joyAim','瞄准 · 射击','AIM · FIRE'],
   ['btnThrow','投掷','Throw'],
   ['btnReload','装填','Reload'],
   ['btnAim','瞄准','Aim'],
   ['btnFocus','集火','Focus'],
   ['btnSleep','休息','Sleep'],
   ['btnGather','集结','Rally'],
   ['btnPauseMob','暂停','Pause']
  ])$(id).dataset.label=L(zh,en);

  const active=!!(on&&!paused&&S&&!S.arr&&!(S.down>0));
  if(wasActive&&!active){sticks.forEach(f=>f());onkeyup(ev('KeyF'));setShop(false)}
  wasActive=active;pad.hidden=!active;
  if(!active)return;
  if(shop&&!nearShop())setShop(false);
  const s=S,g=GUNS[s.gun],spot=nearSpot(),near=nearShop();
  if(s.use=='mortar'&&s.mort>0)s.load.mortar=true;
  if((s.use=='base'||s.use=='front')&&s.sh[s.use]>0)s.load[s.use]=true;
  if(!s.use&&s.gun!=9&&!s.ammo[s.gun]&&s.res[s.gun])reload();

  const use=$('btnUse');
  use.hidden=!(s.use||spot||near);
  use.textContent=s.use==='bed'?L('起身','Wake'):s.use?L('离开','Leave'):spot?L('使用','Use'):L('商店','Shop');
  $('btnShop').hidden=!(near&&spot)||shop||!!s.use;
  $('btnSleep').hidden=!near||shop||!!s.use;
  $('btnReload').hidden=!(!s.use&&!s.rl&&s.res[s.gun]&&s.ammo[s.gun]<g.mag);
  $('btnAim').hidden=!(s.use=='tower'&&s.towerFloor===2||!s.use&&s.gun==10);
  $('btnAim').classList.toggle('active',s.aim);
  const fBtn=$('btnFocus');
  fBtn.hidden=s.use==='bed';
  fBtn.classList.toggle('active',s.focusT>0);
  fBtn.style.opacity=s.focusCd>0&&s.focusT<=0?'0.55':'1';

  thr.hidden=!!s.use;$('thrN').textContent=s.tn[s.thr];
  $('btnGather').classList.toggle('active',s.follow);
  const w=$('btnWeapon');w.hidden=!!s.use||shop;
  w.querySelector('b').textContent=g.n;
  w.querySelector('small').textContent=(s.rl?L('装填中','Reloading'):`${s.ammo[s.gun]} / ${s.res[s.gun]}`)+' ⇄';
 },60);
}

document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(on&&!paused)pause(true);
  if(typeof battleTrack!=='undefined')battleTrack.pause();
  if(typeof endingTrack!=='undefined')endingTrack.pause();
  if(typeof hornAudio!=='undefined')hornAudio.pause();
 }else if(typeof musicModeNow!=='undefined'&&musicModeNow){
  const t=musicModeNow==='battle'?battleTrack:endingTrack;
  t.play().catch(()=>{});
 }
});
