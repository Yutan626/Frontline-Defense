// Menu pages, field guide and persistent enemy roster.
const PER_PAGE=12;
let view='main',achPage=0;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const page=el('div');page.id='page';$('m').append(page);
const back=el('button','back',L('← 返回','← Back'));back.onclick=()=>open_('main');$('m').prepend(back);

// Settings: move Enemy Roster to top & turn checkbox into a sleek sliding switch
let rosterStateSpan=null;
{
 const st=$('settings'),box=$('showRoster');
 if(st&&box){
  const row=box.closest('.setting-row'),h2=st.querySelector('h2');
  if(row&&h2)h2.after(row);
  if(row){
   row.classList.add('switch-row');
   const sw=row.querySelector('.switch-label');
   if(sw){
    const track=el('span','track');
    rosterStateSpan=el('span','state',box.checked?L('开','On'):L('关','Off'));
    sw.textContent='';
    sw.append(box,track,rosterStateSpan);
    box.addEventListener('change',()=>{if(rosterStateSpan)rosterStateSpan.textContent=box.checked?L('开','On'):L('关','Off')});
   }
  }
 }
}

function syncSettingsLang(){
 const st=$('settings');if(!st)return;
 const h2=st.querySelector('h2');if(h2)h2.textContent=L('设置 · SETTINGS','SETTINGS');
 const labelMap={
  showRoster:L('敌军名单','Enemy Roster'),
  gx:L('画质','Graphics'),
  gore:L('血腥','Gore'),
  vol:L('音效','Sound'),
  mus:L('音乐','Music')
 };
 for(const[id,txt]of Object.entries(labelMap)){
  const r=$(id)?.closest('.setting-row');
  if(r&&r.firstElementChild)r.firstElementChild.textContent=txt;
 }
 if($('lblLang'))$('lblLang').textContent=L('语言','Language');
 if(setLangBtn)setLangBtn.textContent=LANG==='en'?'🌐 Language: English → 切换中文':'🌐 语言：中文 → Switch to English';
 if(rosterStateSpan&&$('showRoster'))rosterStateSpan.textContent=$('showRoster').checked?L('开','On'):L('关','Off');
 if($('gxVal')&&$('gx'))$('gxVal').textContent=[L('低','Low'),L('中','Medium'),L('高','High')][+$('gx').value]||L('高','High');
 const gore=$('gore');
 if(gore&&gore.options&&gore.options.length>=2){gore.options[0].textContent=L('开','On');gore.options[1].textContent=L('关','Off')}
 if($('res'))$('res').textContent=L('继续游戏','Resume');
 if($('btnRestart'))$('btnRestart').textContent=L('重新开始','Restart');
 if($('btnMainMenu'))$('btnMainMenu').textContent=L('主菜单','Main Menu');
 if($('btnResetLbl'))$('btnResetLbl').textContent=L('长按 10 秒重置全部账号数据','Hold 10s to Reset Account');
}

function applyLang(){
 back.textContent=L('← 返回','← Back');
 if($('go'))$('go').textContent=L('开始游戏','Start Game');
 const h1=$('start')?.querySelector('h1'),p=$('start')?.querySelector('p');
 if(h1)h1.textContent=L('守卫前线','Frontline Defense');
 if(p)p.textContent=L('坚守高地，直到主力部队抵达。','Hold the hill until the main force arrives.');
 if($('nm'))$('nm').placeholder=L('输入你的名字','Your name');
 const df=$('df');
 if(df){
  const opts={normal:L('普通','Normal'),hard:L('困难 (多人推荐 · 敬请期待)','Hard (Co-op coming soon)'),extreme:L('极限 (多人推荐 · 敬请期待)','Extreme (Co-op coming soon)')};
  for(const o of df.options)if(opts[o.value])o.textContent=opts[o.value];
 }
 if(mpNote)mpNote.textContent=L('多人联机推荐 · 敬请期待','Multiplayer recommended · Coming soon');
 nav.querySelectorAll('button').forEach(b=>{
  const map={
   ach:['🏅',L('成就','Achievements')],
   stats:['📊',L('统计','Stats')],
   board:['🏆',L('排行榜','Leaderboard')],
   settings:['⚙',L('设置','Settings')],
   howto:['📖',L('游戏说明','How to Play')],
   credits:['★',L('制作','Credits')]
  };
  const item=map[b.dataset.v];
  if(item){
   b.textContent='';
   b.title=item[1];
   b.setAttribute('aria-label',item[1]);
   b.append(el('span','dock-ico',item[0]),el('span','dock-tip',item[1]));
  }
 });
 if(typeof S!=='undefined'&&S){
  if(S.name==='无名战士'||S.name==='Unknown soldier')S.name=L('无名战士','Unknown soldier');
  if(S.msg&&S.w===0)S.msg=L('第 0 波 · 准备迎战！第 1 波即将来袭','Wave 0 · Prepare defenses! Wave 1 incoming');
  else if(S.msg)S.msg='';
 }
 if(typeof syncWeaponLabels==='function')syncWeaponLabels();
 if(typeof syncAchLang==='function')syncAchLang();
 syncSettingsLang();
 if(typeof updateProfileBadge==='function')updateProfileBadge();
 if(typeof refreshAch==='function')refreshAch();
 render();
}

let setLangBtn=null;
if($('settings')){
const row=el('div','setting-row');
 const lblLang=el('span','',L('语言','Language'));lblLang.id='lblLang';
 row.append(lblLang);
 setLangBtn=el('button','',LANG==='en'?'🌐 Language: English → 切换中文':'🌐 语言：中文 → Switch to English');
 setLangBtn.type='button';
 setLangBtn.style.cssText='grid-column:2 / 4;min-height:34px;margin:0;padding:7px 12px;background:#241914;border:1px solid #8a6b45;color:#ffd27c;font-size:13px;font-weight:700;line-height:1.2;text-align:center';
 setLangBtn.onclick=()=>{
  LANG=LANG==='en'?'zh':'en';
  try{localStorage.setItem('fieldLang',LANG)}catch(e){}
  applyLang();
 };
 row.append(setLangBtn);
 $('settings').insertBefore(row,$('settings').children[2]||null);
}

function showLangPicker(){
 let saved=null;
 try{saved=localStorage.getItem('fieldLang')}catch(e){}
 if(saved)return;
 const ov=el('div');
 ov.style.cssText='position:fixed;inset:0;z-index:99;background:radial-gradient(circle at 50% 40%,#2b160df5,#0f0906fa);display:flex;align-items:center;justify-content:center;padding:20px';
 const card=el('div');
 card.style.cssText='max-width:420px;width:100%;padding:28px 24px;border:1px solid #a87f4d;border-radius:14px;background:linear-gradient(145deg,#241812,#140d0a);box-shadow:0 20px 50px #000d;text-align:center';
 const title=el('h2','','CHOOSE LANGUAGE · 选择语言');
 title.style.cssText='margin:0 0 8px;color:#ffd27c;font-size:20px;letter-spacing:.06em';
 const sub=el('p','','Select your preferred language (can be changed anytime in Settings)');
 sub.style.cssText='margin:0 0 20px;color:#c9b896;font-size:13px';
 const btnRow=el('div');
 btnRow.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:12px';
 const pick=(code,label,subLbl)=>{
  const b=el('button');
  b.style.cssText='padding:16px 12px;margin:0;border:1px solid #b58a53;border-radius:10px;background:linear-gradient(180deg,#3a2619,#22150e);color:#fff2d6;font-size:18px;font-weight:800;display:flex;flex-direction:column;align-items:center;gap:4px';
  b.innerHTML=`<span>${label}</span><small style="font-size:11px;font-weight:400;color:#d8c7a8">${subLbl}</small>`;
  b.onclick=()=>{
   LANG=code;
   try{localStorage.setItem('fieldLang',code)}catch(e){}
   ov.remove();
   applyLang();
  };
  return b;
 };
 btnRow.append(pick('en','English','Play in English'),pick('zh','中文','使用简体中文游玩'));
 card.append(title,sub,btnRow);
 ov.append(card);
 document.body.append(ov);
}

const mpNote=el('div','mp-note','');
{const df=$('df');mpNote.style.cssText='font-size:11px;color:#e5b44d;margin:4px 0 0 2px;display:none';df.after(mpNote);const syncMp=()=>mpNote.style.display=(df.value==='hard'||df.value==='extreme')?'block':'none';df.addEventListener('change',syncMp);syncMp()}
const nav=el('nav');
for(const[v,t]of[['ach','🏅 Achievements'],['stats','📊 Stats'],['board','🏆 Leaderboard'],['settings','⚙ Settings'],['howto','📖 How to Play'],['credits','★ Credits']]){const b=el('button','',t);b.dataset.v=v;b.onclick=()=>open_(v);nav.append(b)}

{
 const start_=$('start'),h1=start_.querySelector('h1'),p=start_.querySelector('p');
 const topWrap=el('section','menu-top'),hero=el('section','menu-card menu-hero'),deploy=el('section','menu-card menu-deploy'),dock=el('section','menu-dock');
 hero.append(h1,p);
 deploy.append($('nm'),$('df'),mpNote,$('go'));
 topWrap.append(hero,deploy);
 dock.append(nav,el('span','ver','v'+VERSION));
 start_.prepend(topWrap,dock);
}


function open_(v){view=v;if(v=='ach')achPage=0;render();$('m').scrollTop=0}
function cards(list){const g=el('div','grid');for(const[a,b]of list){const c=el('div','card');c.append(el('small','',a),el('strong','',b));g.append(c)}return g}
function turn(d){achPage=Math.max(0,Math.min(Math.ceil(ACH.length/PER_PAGE)-1,achPage+d));render()}
const statTile=([ico,zh,en,val])=>{const c=el('div','stat');c.append(el('span','stat-ico',ico));const t=el('div');t.append(el('small','',L(zh,en)),el('strong','',String(val)));c.append(t);return c};

function render(){
 page.textContent='';const title=t=>page.append(el('h2','',t));
 if(view=='ach'){
  title(`${L('成就','Achievements')} · ${AP.got.length} / ${ACH.length}`);const g=el('div','grid');
  for(const[k,n,d]of ACH.slice(achPage*PER_PAGE,(achPage+1)*PER_PAGE)){
   const ok=AP.got.includes(k),[v,max]=achProgress(k),sec=!ok&&typeof SECRET_ACH!=='undefined'&&SECRET_ACH[k];
   const c=el('div','card'+(ok?' got':sec?' secret':''));
   const meter=el('progress');meter.max=max;meter.value=ok?max:Math.min(v,max);
   const rew=typeof achReward==='function'?achReward(k):100;
   const titleEl=el('strong','',(ok?'🏅 ':'🔒 ')+n);
   if(sec)titleEl.className='blur-title';
   const descEl=el('small','',sec?L(sec[1],sec[0]):d);
   const rewEl=el('small','ach-rew',(ok?L('已领取 · ','Earned · '):L('奖励 · ','Reward · '))+`+${rew.toLocaleString()} 🪙`);
   c.append(titleEl,descEl,rewEl,meter);g.append(c);
  }
 const nav_=el('div','pager'),prev=el('button','',L('‹ 上一页','‹ Prev')),next=el('button','',L('下一页 ›','Next ›')),pages=Math.ceil(ACH.length/PER_PAGE);
  prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);prev.disabled=!achPage;next.disabled=achPage==pages-1;nav_.append(prev,el('span','',`${achPage+1} / ${pages}`),next);page.append(g,nav_)}
 const fmt=n=>n>=1e9?(n/1e9).toFixed(1).replace(/\.0$/,'')+'b':n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'k':String(Math.floor(n||0));
 if(view=='stats'){
  title(L('战绩统计','Service Record'));
  const last=load('fieldLast',null),acc=ST.shots?Math.min(100,Math.round(ST.hits/ST.shots*100)):0,up=Object.values(ST.up||{}).reduce((a,b)=>a+(b|0),0);
  for(const[secTitle,list]of[
   [L('01 · 征战','01 · CAMPAIGN'),[['⚔','战斗场次','Battles',fmt(ST.games)],['🏆','胜利','Wins',fmt(ST.wins)],['🌊','最高波数','Best Wave',Math.min(222,ST.wave||0)],['📍','上次到达','Last Wave',last?last.wave:'–'],['⭐','最高分','Best Score',fmt(ST.score)],['⏱','游玩分钟','Minutes',fmt(ST.minutes)],['🛡','最长一战（分）','Longest Battle (min)',Math.floor((ST.longest||0)/60)],['💀','阵亡','Deaths',fmt(ST.deaths)]]],
   [L('02 · 战斗','02 · COMBAT'),[['☠','全队击杀','Team Kills',fmt(ST.kills)],['🔫','开火次数','Shots Fired',fmt(ST.shots)],['🎯','命中次数','Hits',fmt(ST.hits)],['📈','命中率','Accuracy',acc+'%'],['🗡','近战击杀','Melee Kills',fmt(ST.melee)],['💣','手雷击杀','Grenade Kills',fmt(ST.nadeKills)],['💥','火炮击杀','Cannon Kills',fmt(ST.cannonKills)],['🚀','火箭击杀','Rocket Kills',fmt(ST.rocketKills)],['🚜','摧毁坦克','Tanks Destroyed',fmt(ST.tanks)],['🔥','最高连杀','Best Streak',fmt(ST.bestStreak)]]],
   [L('03 · 后勤','03 · SUPPLY'),[['🪙','金币','Coins',fmt(ST.coins)],['🛒','已花费','Coins Spent',fmt(ST.spent)],['🎒','已解锁装备','Items Owned',(ST.owned||[]).length],['⬆','升级等级','Upgrade Levels',up+'/50'],['❤','恢复生命','HP Healed',fmt(ST.healed)],['🏅','成就','Achievements',AP.got.length+' / '+ACH.length]]]
  ]){const g=el('div','stat-grid');list.forEach(i=>g.append(statTile(i)));page.append(el('div','guide-kicker',secTitle),g)}
 }
 if(view=='board'){
  title(L('排行榜','Leaderboard'));
  const last=load('fieldLast',null);
  if(last){
   const c=el('div','card got lastrun');
   c.append(el('small','',L('📍 最近一次战斗','📍 Latest run')),el('strong','',`${last.name} · ${L('第'+last.wave+'波','Wave '+last.wave)} · ${fmt(last.score)} · ${last.mode}`),el('small','',new Date(last.at).toLocaleString()));
   page.append(c);
  }
  if(!board.length)page.append(el('p','',L('还没有记录','No battles finished yet')));
  else page.append(cards(board.map((r,i)=>[`#${i+1} · ${r.mode}`,`${r.name} · ${L('第'+Math.min(222,r.wave)+'波','Wave '+Math.min(222,r.wave))} · ${fmt(r.score)}`])));
 }
 if(view=='credits'){
  title(L('制作','Credits'));
  page.append(cards([
   [L('版本','Version'),VERSION],
   [L('游戏设计','Game Design'),'Yutan626 (Alex)'],
   [L('测试人员','Playtesters'),'Andy Y, ?, Dxnut_, [OG] Dread755 & dum=me'],
   [L('协助开发','Built with help from'),'Claude (AI), Gemini (AI) & ChatGPT (AI)'],
   [L('项目开始','Where it all began'),'12/26/2026']
  ]));
  page.append(el('p','guide-intro',L('版本发布记录','Release history')));
  page.append(cards(RELEASES.map(([v,d,zh,en])=>['v'+v+' · '+(d||L('日期待补充','date to be added')),L(zh,en)])));
 }
 if(view=='howto'){
  title(L('战场手册','FIELD GUIDE'));
  page.append(el('p','guide-intro',L('快速操作指南：掌握基础战斗操作，坚守阵地。','A quick field guide. Learn the basics, then get back to holding the line.')));
const mob=matchMedia('(pointer:coarse)').matches;
const groups=mob?[
 ['01 · MOVE',L('移动','Move'),[['L-STICK',L('移动','MOVE'),L('左右拖动移动','Drag left or right to walk')],['STICK ↑',L('跳跃','JUMP'),L('向上推跳跃；在瞭望塔上切换楼层','Push up to jump, or go up a tower floor')]]],
 ['02 · FIGHT',L('战斗','Fight'),[['R-STICK',L('瞄准与开火','AIM + FIRE'),L('拖动即瞄准并射击','Drag to aim and fire')],['💣',L('投掷','THROW'),L('按住蓄力，松开投出','Hold to charge, release to throw')],['⇄',L('换枪','SWAP'),L('点击底部武器切换','Tap your weapon at the bottom')],['↻',L('装填','RELOAD'),L('打空自动装填；弹药不足时出现按钮','Automatic when empty; button appears when low')]]],
 ['03 · THE FORT',L('防御工事','The fort'),[['USE',L('交互','USE'),L('靠近火炮或瞭望塔时出现','Appears near guns and towers')],['SHOP',L('军械库','ARMORY'),L('在基地附近出现','Appears near your bunker')],['🎯',L('集火','FOCUS'),L('命令全军集中火力攻击目标','Order all allies to focus fire on a target')],['⚑',L('集结','RALLY'),L('集结或解散部队','Rally your army or send it back')]]]
]:[
 ['01 · MOVE',L('移动与走位','Get into position'),[['A / D',L('移动','MOVE'),L('左右移动','Move left and right')],['W',L('跳跃','JUMP'),L('跳跃','Jump')],['SHIFT',L('冲刺','RUN'),L('短暂加速','Short speed boost')]]],
 ['02 · FIGHT',L('瞄准、射击与补给','Aim, fire, and stay supplied'),[['MOUSE',L('瞄准与开火','AIM + FIRE'),L('鼠标瞄准并开火','Aim and shoot')],['Z',L('稳定瞄准','STEADY AIM'),L('稳定瞄准','Steady your aim')],['R',L('装填弹药','RELOAD'),L('装填弹药','Reload')],['F',L('投掷','THROW'),L('投掷当前投掷物','Throw your selected throwable')]]],
 ['03 · WEAPONS',L('切换合适武器','Choose the right tool'),[['1',L('主武器','MAIN'),L('切换主武器','Main weapon')],['2',L('副武器','SIDEARM'),L('切换副武器','Sidearm')],['Q',L('快速切换','SWAP'),L('切换主副武器','Swap weapons')]]],
 ['04 · THE FORT',L('利用防御工事','Use the battlefield'),[['E',L('交互','INTERACT'),L('使用或离开火炮、迫击炮、机枪、瞭望塔','Use or leave emplacements')],['W / S',L('调整射程/楼层','RANGE'),L('调整火炮射程或瞭望塔楼层','Adjust range or tower floor')],['SPACE',L('开炮','FIRE'),L('操作火炮或迫击炮时开火','Fire an emplacement')],['V',L('全军集火','FOCUS FIRE'),L('集中火力攻击准星附近目标','Concentrate allied fire on target near aim')],['G',L('集结全军','RALLY ALL'),L('集结全军，再按一次恢复阵型','Rally the entire army; press again to reform')],['ESC',L('暂停','PAUSE'),L('暂停战斗','Pause the battle')]]]
];
  for(const[g,sub,keys]of groups){const card=el('section','guide-card');card.append(el('div','guide-kicker',g),el('h3','',sub));const rows=el('div','guide-rows');for(const[k,label,desc]of keys){const row=el('div','guide-row'),cap=el('kbd','',k),info=el('div','guide-info');info.append(el('strong','',label),el('small','',desc));row.append(cap,info);rows.append(row)}card.append(rows);page.append(card)}
  page.append(el('p','guide-foot',L('提示 · 靠近基地可切换主武器、副武器和投掷物。','TIP · Stand near the fort to change your main weapon, sidearm, and throwable.')));
 }
}
$('m').addEventListener('wheel',e=>{if(view=='ach'&&!on){e.preventDefault();turn(Math.sign(e.deltaY))}},{passive:false});
addEventListener('keydown',e=>{if(on)return;if(e.key=='Escape'&&view!='main')open_('main');if(view=='ach'&&e.key=='ArrowRight')turn(1);if(view=='ach'&&e.key=='ArrowLeft')turn(-1)});

function syncView(){if(EP){$('m').hidden=true;return}const v=on?'pause':!$('end').hidden?'end':view;if($('m').dataset.v!==v)$('m').dataset.v=v;if(on||!$('end').hidden)view='main'}
requestAnimationFrame(function tick(){syncView();updateRoster();requestAnimationFrame(tick)});

const roster=el('aside','wave-roster');roster.id='waveRoster';
try{$('showRoster').checked=localStorage.getItem('showRoster')!=='0'}catch(e){}
$('showRoster').addEventListener('change',()=>{try{localStorage.setItem('showRoster',$('showRoster').checked?'1':'0')}catch(e){}});
roster.append(el('div','roster-kicker','FIELD INTEL'),el('strong','roster-title','ENEMY ROSTER'),el('div','roster-wave','WAVE 1'),el('ul','roster-list'));
$('w').append(roster);
function updateRoster(){
 const toggle=$('showRoster');if(!toggle||!toggle.checked){roster.hidden=true;return}
 if(!on||paused||!S||S.arr||!(S.w>=1)||S.age>3){roster.hidden=true;return}
 roster.hidden=false;const w=S.w,units=[
  [1,'步枪兵','Rifleman'],[1,'手枪兵','Pistol soldier'],[15,'机枪手','Machine gunner'],[25,'掷弹兵','Grenadier'],[40,'号角手','Horn soldier'],[50,'医疗兵','Medic'],[60,'火箭兵','Rocketeer'],[70,'敢死兵','Charger'],[80,'盾牌兵','Shield soldier'],[90,'自杀车','Suicide car'],[100,'迫击炮卡车','Mortar truck'],[120,'运兵车','Transport truck'],[140,'坦克','Tank']
 ].filter(u=>w>=u[0]);
 roster.querySelector('.roster-kicker').textContent=L('战场情报','FIELD INTEL');
 roster.querySelector('.roster-title').textContent=L('敌军名单','ENEMY ROSTER');
 roster.querySelector('.roster-wave').textContent=L('第 '+w+' 波','WAVE '+w);
 const list=roster.querySelector('.roster-list');list.textContent='';for(const[,zh,en]of units){const li=el('li');li.append(el('span','roster-dot','•'),el('span','',L(zh,en)));list.append(li)}
}

applyLang();
showLangPicker();
updateRoster();

// Version history for Credits. Fill in each date as 'MM/DD/YYYY'.
const RELEASES=[
 ['2.7.0','01/01/2027','移动端触控优化、军械库商店修复、集火技能与波次节奏调整','Mobile controls, Armory shop fix, Focus Fire & wave pacing'],
 ['2.6.0','12/31/2026','本地档案与账号登录、第 0 波准备','Local profiles, account login, Wave 0'],
 ['2.5.2','12/30/2026','手机横屏修复、号角、指挥部营房','Mobile rotation, war horn, HQ barracks'],
 ['2.5.1','12/30/2026','手机问题修复','Mobile bug fix'],
 ['2.5.0','12/30/2026','手机支持、金币升级、102 个成就','Mobile support, upgrades, 102 achievements'],
 ['2.4.0','12/29/2026','金币商店与工事解锁','Coin shop and emplacement unlocks'],
 ['2.3.0','12/29/2026','语言选择与二战武器库','Language picker and WWII arsenal'],
 ['2.2.0','12/28/2026','账号与云存档框架','Account and cloud-save groundwork'],
 ['2.1.0','12/28/2026','账号结构与陷阱修复','Account structure and trap fix'],
 ['2.0.0','12/27/2026','战斗走向与坦克平衡','Combat and tank balance']
];

// Name and difficulty each get a full row, whatever wrappers other scripts put around them
addEventListener('load',()=>setTimeout(()=>{
 const nm=$('nm'),df=$('df'),go=$('go'),card=document.querySelector('.menu-deploy');
 if(!nm||!df||!go||!card)return;
 const row=document.createElement('div');row.className='deploy-row';
 row.append(nm,df);card.insertBefore(row,card.firstChild);
 const note=[...card.children].find(n=>/Multiplayer|多人/.test(n.textContent)&&!n.contains(go));
 for(const n of[...card.children])if(n!==row&&n!==note&&n!==go&&!n.contains(go))n.style.display='none';
},300));
