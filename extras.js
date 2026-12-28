// v1.1.3: saved stats, achievements, leaderboard, pause menu, touch controls, and test helpers.
const VERSION='1.1.3';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ST=Object.assign({kills:0,wave:0,score:0,minutes:0,seconds:0,games:0,wins:0,deaths:0,shots:0,hits:0},load('fieldStats',{}));
let board=load('fieldBoard',[]),lastKills=0,shotHits=0,wasDown=false;

// achievements
const own={};
const tier=(stat,label,zh,list)=>list.forEach(n=>{const k=stat+n;own[k]=[stat,n];ACH.push([k,`${label} ${n.toLocaleString()}`,`${zh} ${n.toLocaleString()}`])});
tier('kills','Team kills','全队击杀',[1,50,100,500,1000,2500,5000,10000]);
tier('wave','Reach wave','到达波数',[5,15,20,30,40,50,75,100,150,200,222]);
tier('minutes','Minutes played','游玩分钟',[10,30,60,180,300,600]);
tier('games','Battles','战斗场次',[1,5,10,25,50]);
tier('deaths','Times fallen','阵亡次数',[1,10,50]);
tier('score','Score','积分',[500,2000,10000,25000]);
tier('shots','Shots fired','开火次数',[100,1000,10000]);
tier('hits','Your hits','命中次数',[100,1000,5000]);
tier('wins','Victories','胜利场次',[1,5,10]);
ACH.push(['pierce5','Insane luck 鸿运','Pierce 5 enemies with one sniper shot'],['pierce10','IMPOSSIBLE 不可能','Pierce 10 enemies with one sniper shot'],['falseaim','False aim 误伤','Kill a teammate with your own mortar'],['traitor','Traitor 叛徒','Kill 6 of your own teammates with the mortar']);
const oldProgress=achProgress;
achProgress=k=>own[k]?[ST[own[k][0]],own[k][1]]:oldProgress(k);
const oldAward=award;award=function(k){if(!S||!S.test)oldAward(k)};
function checkAch(){for(const k in own)if(ST[own[k][0]]>=own[k][1])award(k)}

const EX={hit(e,mg){ST.hits++;shotHits++;if(mg&&Math.random()<.06)e.burn=3}};

const oldShoot=shoot;
shoot=function(){const before=S.cd;shotHits=0;oldShoot();if(S.cd>before){ST.shots++;if(S.use=='tower'&&S.towerFloor===2){if(shotHits>=6)award('pierce5');if(shotHits>=11)award('pierce10')}}};

const oldPop=pop;
pop=function(n){const mortar=n.big&&n.me&&!n.rk,alive=mortar?S.al.filter(a=>a.hp>0):[];oldPop(n);const lost=alive.filter(a=>a.hp<=0).length;if(lost&&!S.test){ST.traitor=(ST.traitor||0)+lost;award('falseaim');if(ST.traitor>5)award('traitor')}};

// burning from the mounted machine gun
const oldStep=step;
step=function(dt){
 for(const e of S.en)if(e.burn>0){e.burn-=dt;e.hp-=5*dt;if(Math.random()<dt*14)S.bits.push({x:e.x+(Math.random()-.5)*14,y:gy(e.x)-20-Math.random()*30,vx:0,vy:-90,t:.35,c:Math.random()<.5?'#ff7a1a':'#ffd23d'});if(e.hp<=0&&!e.counted){e.counted=1;S.kills++}}
 oldStep(dt)};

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
 ST.wave=Math.max(ST.wave,S.w);ST.score=Math.max(ST.score,S.score);if(S.down>0&&!wasDown)ST.deaths++;wasDown=S.down>0;
 checkAch();save('fieldStats',ST)},1000);
const oldStart=start;
start=function(){oldStart.apply(this,arguments);if(on){lastKills=0;wasDown=false;if($('test')&&$('test').checked){S.test=true;S.w=198;S.en=[];wave();say('TEST 测试: wave 199')}else{ST.games++;save('fieldStats',ST)}}};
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
make(menuRow,'制作 Credits',()=>show(['守卫前线 v'+VERSION,'Game design: Yutan626','Built with help from Claude (AI)']));

// pause menu: restart or leave, with a confirm step
const pm=document.createElement('div');$('settings').append(pm);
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
