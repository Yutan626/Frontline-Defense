// Menu pages, field guide and persistent enemy roster.
const PER_PAGE=8;
let view='main',achPage=0;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const page=el('div');page.id='page';$('m').append(page);
const back=el('button','back','← 返回 Back');back.onclick=()=>open_('main');$('m').prepend(back);

$('start').append(el('div','ver','v1.1.2'));
const nav=el('nav');$('start').append(nav);
for(const[v,t]of[['ach','🏅 成就 Achievements'],['stats','📊 统计 Stats'],['board','🏆 排行榜 Leaderboard'],['settings','⚙ 设置 Settings'],['howto','📖 游戏说明 How to play'],['credits','★ 制作 Credits']]){const b=el('button','',t);b.onclick=()=>open_(v);nav.append(b)}
const test=el('label','testrow');const box_=el('input');box_.type='checkbox';box_.id='test';test.append(box_,' 测试 Test: start at wave 199 (nothing is saved)');$('start').append(test);

function open_(v){view=v;if(v=='ach')achPage=0;render();$('m').scrollTop=0}
function cards(list){const g=el('div','grid');for(const[a,b]of list){const c=el('div','card');c.append(el('small','',a),el('strong','',b));g.append(c)}return g}
function turn(d){achPage=Math.max(0,Math.min(Math.ceil(ACH.length/PER_PAGE)-1,achPage+d));render()}
function render(){
 page.textContent='';const title=t=>page.append(el('h2','',t));
 if(view=='ach'){
  title(`成就 Achievements · ${AP.got.length} / ${ACH.length}`);const g=el('div','grid');
  for(const[k,n,d]of ACH.slice(achPage*PER_PAGE,(achPage+1)*PER_PAGE)){const ok=AP.got.includes(k),[v,max]=achProgress(k),c=el('div','card'+(ok?' got':''));
   const meter=el('progress');meter.max=max;meter.value=ok?max:Math.min(v,max);c.append(el('strong','',(ok?'🏅 ':'🔒 ')+n),el('small','',d),meter);g.append(c)}
  const nav_=el('div','pager'),prev=el('button','','‹ 上一页'),next=el('button','','下一页 ›'),pages=Math.ceil(ACH.length/PER_PAGE);
  prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);prev.disabled=!achPage;next.disabled=achPage==pages-1;nav_.append(prev,el('span','',`${achPage+1} / ${pages}`),next);page.append(g,nav_)}
 if(view=='stats'){title('统计 Stats');page.append(cards([['战斗 Battles',ST.games],['胜利 Wins',ST.wins],['全队击杀 Team kills',ST.kills],['阵亡 Deaths',ST.deaths],['最高波数 Best wave',ST.wave],['最高分 Best score',ST.score],['游玩 Minutes',ST.minutes],['命中率 Accuracy',(ST.shots?Math.min(100,Math.round(ST.hits/ST.shots*100)):0)+'%']]))}
 if(view=='board'){title('排行榜 Leaderboard');if(!board.length)page.append(el('p','','还没有记录 No battles finished yet'));else page.append(cards(board.map((r,i)=>[`#${i+1} · ${r.mode}`,`${r.name} · 第${r.wave}波 · ${r.score}`])))}
 if(view=='credits'){title('制作 Credits');page.append(cards([['版本 Version',VERSION],['游戏设计 Game design','Yutan626'],['协助开发 Built with help from','Claude (AI)']]))}
 if(view=='howto'){
  title('战场手册 · FIELD GUIDE');
  page.append(el('p','guide-intro','A quick field guide. Learn the basics, then get back to holding the line.'));
  const groups=[
   ['01 · MOVE','Get into position',[['A / D','MOVE','走 / Move left and right'],['W','JUMP','跳跃 / Jump'],['SHIFT','RUN','短暂加速 / Short speed boost']], 'movement'],
   ['02 · FIGHT','Aim, fire, and stay supplied',[['MOUSE','AIM + FIRE','鼠标瞄准并开火 / Aim and shoot'],['Z','STEADY AIM','稳定瞄准 / Steady your aim'],['R','RELOAD','装填弹药 / Reload'],['F','THROW','投掷手雷 / Throw your selected throwable']], 'combat'],
   ['03 · WEAPONS','Choose the right tool',[['1','MAIN','主武器 / Main weapon'],['2','SIDEARM','副武器 / Sidearm'],['Q','SWAP','切换主副武器 / Swap weapons']], 'weapons'],
   ['04 · THE FORT','Use the battlefield',[['E','INTERACT','使用或离开火炮、迫击炮、机枪、瞭望塔 / Use or leave emplacements'],['W / S','RANGE','调整火炮射程或瞭望塔楼层 / Adjust range or tower floor'],['SPACE','FIRE','操作火炮时开火 / Fire an emplacement'],['G','RALLY ALL','集结全军，再按一次恢复阵型 / Rally the entire army; press again to reform'],['ESC','PAUSE','暂停 / Pause the battle']],'fort']
  ];
  for(const[g,sub,keys]of groups){const card=el('section','guide-card');card.append(el('div','guide-kicker',g),el('h3','',sub));const rows=el('div','guide-rows');for(const[k,label,desc]of keys){const row=el('div','guide-row'),cap=el('kbd','',k),info=el('div','guide-info');info.append(el('strong','',label),el('small','',desc));row.append(cap,info);rows.append(row)}card.append(rows);page.append(card)}
  page.append(el('p','guide-foot','TIP · Stand near the fort to change your main weapon, sidearm, and throwable.'));
 }
}
$('m').addEventListener('wheel',e=>{if(view=='ach'&&!on){e.preventDefault();turn(Math.sign(e.deltaY))}},{passive:false});
addEventListener('keydown',e=>{if(on)return;if(e.key=='Escape'&&view!='main')open_('main');if(view=='ach'&&e.key=='ArrowRight')turn(1);if(view=='ach'&&e.key=='ArrowLeft')turn(-1)});

// which screen is showing
function syncView(){const v=on?'pause':!$('end').hidden?'end':view;if($('m').dataset.v!==v)$('m').dataset.v=v;if(on||!$('end').hidden)view='main'}

// Keep the original quiet title screen. No animated shooting background.
requestAnimationFrame(function tick(){syncView();updateRoster();requestAnimationFrame(tick)});

// Persistent, optional enemy roster shown during active waves.
const roster=el('aside','wave-roster');roster.id='waveRoster';
try{$('showRoster').checked=localStorage.getItem('showRoster')!=='0'}catch(e){}
$('showRoster').addEventListener('change',()=>{try{localStorage.setItem('showRoster',$('showRoster').checked?'1':'0')}catch(e){}});
roster.append(el('div','roster-kicker','FIELD INTEL · 战场情报'),el('strong','roster-title','ENEMY ROSTER'),el('div','roster-wave','WAVE 1'),el('ul','roster-list'));
$('w').append(roster);
function updateRoster(){
 const toggle=$('showRoster');if(!toggle||!toggle.checked){roster.hidden=true;return}
 if(!on||paused||!S||S.arr||S.age>2){roster.hidden=true;return}
 roster.hidden=false;const w=S.w,units=[
  [1,'步枪兵','Rifleman'],[1,'手枪兵','Pistol soldier'],[20,'机枪手','Machine gunner'],[30,'掷弹兵','Grenadier'],[40,'火箭兵','Rocketeer'],[40,'医疗兵','Medic'],[40,'敢死兵','Charger'],[50,'自杀车','Suicide car'],[151,'坦克','Tank']
 ].filter(u=>w>=u[0]);
 roster.querySelector('.roster-wave').textContent='WAVE '+w;
 const list=roster.querySelector('.roster-list');list.textContent='';for(const[,zh,en]of units){const li=el('li');li.append(el('span','roster-dot','•'),el('span','',zh+'  '+en));list.append(li)}
}



// a test run skips the story and goes straight into the battle
const oldGo=$('go').onclick;
$('go').onclick=()=>{if($('test').checked)seen=true;oldGo()};

render();updateRoster();
