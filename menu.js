// Menu pages, field guide and persistent enemy roster.
const PER_PAGE=12;
let view='main',achPage=0;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const page=el('div');page.id='page';$('m').append(page);
const back=el('button','back',L('← 返回','← Back'));back.onclick=()=>open_('main');$('m').prepend(back);

function reorderArmory(){
 const order=[['m0','m2','m1','m8','m7','m10'],['s6','s3','s5','s4','s9'],['t0','t2','t1','t3','t4']];
 document.querySelectorAll('#arm .grp').forEach((grp,rowIdx)=>{
  if(!order[rowIdx])return;
  const btns={};
  grp.querySelectorAll('button[data-g]').forEach(b=>{btns[b.dataset.g]=b});
  if(rowIdx===0&&!btns.m10){
   const snBtn=document.createElement('button');
   snBtn.type='button';
   snBtn.dataset.g='m10';
   if(typeof bindArmBtn==='function')bindArmBtn(snBtn);
   btns.m10=snBtn;
  }
  order[rowIdx].forEach(code=>{if(btns[code])grp.append(btns[code])});
 });
}

function syncWeaponLabels(){
 reorderArmory();
 const bw=typeof bestWave==='function'?bestWave():0;
 document.querySelectorAll('#arm button').forEach(b=>{
  const g=b.dataset.g||'',n=+g.slice(1);
  if(g==='r'){
   b.innerHTML=`<span class="w-name">${L('补给弹药','Resupply')}</span>`;
   return;
  }
  const req=typeof reqWave==='function'?reqWave(g):1;
  const locked=g&&bw<req;
  const equipped=!locked&&typeof S!=='undefined'&&S&&((g[0]==='m'&&n===S.prim)||(g[0]==='s'&&n===S.side)||(g[0]==='t'&&n===S.thr));
  let name='';
  if((g[0]==='m'||g[0]==='s')&&GUNS[n])name=GUNS[n].n;
  else if(g[0]==='t'&&THR_DATA[n])name=L(THR_DATA[n][0],THR_DATA[n][1]);
  const badge=locked?`🔒 W${req}`:(equipped?L('已装备','EQUIPPED'):'');
  b.disabled=locked;
  b.classList.toggle('locked',locked);
  b.classList.toggle('on',equipped);
  b.innerHTML=badge?`<div class="w-top"><span class="w-name">${name}</span><span class="w-badge">${badge}</span></div>`:`<span class="w-name">${name}</span>`;
 });
 document.querySelectorAll('#arm .grp b').forEach((b,i)=>{
  b.textContent=[L('主武器','Main'),L('副武器','Sidearm'),L('投掷物','Throwable')][i]||b.textContent;
 });
}

function syncSettingsLang(){
 const st=$('settings');if(!st)return;
 const h2=st.querySelector('h2');if(h2)h2.textContent=L('设置 · SETTINGS','SETTINGS');
 const rowLabels=[L('画质','Graphics'),L('敌军名单','Enemy Roster'),L('血腥','Gore'),L('音效','Sound'),L('音乐','Music')];
 st.querySelectorAll('.setting-row').forEach((r,i)=>{
  const lbl=r.firstElementChild;if(lbl&&rowLabels[i])lbl.textContent=rowLabels[i];
 });
 const gx=$('gx');
 if(gx&&gx.options.length>=3){gx.options[0].textContent=L('低','Low');gx.options[1].textContent=L('中','Medium');gx.options[2].textContent=L('高','High')}
 const gore=$('gore');
 if(gore&&gore.options.length>=2){gore.options[0].textContent=L('开','On');gore.options[1].textContent=L('关','Off')}
 const sw=st.querySelector('.switch-label');
 if(sw&&sw.lastChild)sw.lastChild.textContent=' '+L('显示','Show');
 if($('res'))$('res').textContent=L('继续游戏','Resume');
 if(setLangBtn)setLangBtn.textContent=LANG==='en'?'🌐 Language: English → 切换中文':'🌐 语言: 中文 → Switch to English';
 st.querySelectorAll('button').forEach(b=>{
  if(b.textContent.includes('Restart')||b.textContent.includes('重新开始'))b.textContent=L('重新开始','Restart');
  else if(b.textContent.includes('Main menu')||b.textContent.includes('主菜单'))b.textContent=L('主菜单','Main Menu');
  else if(b.querySelector('span')?.textContent.includes('Reset Account'))b.querySelector('span').textContent=L('长按 10 秒重置全部账号数据','Hold 10s to Reset Account');
 });
}

function applyLang(){
 back.textContent=L('← 返回','← Back');
 if($('go'))$('go').textContent=L('开始游戏','Start Game');
 const h1=$('start')?.querySelector('h1'),p=$('start')?.querySelector('p');
 if(h1)h1.textContent=L('守卫前线','Hold the Line');
 if(p)p.textContent=L('坚守高地，直到主力部队抵达。','Hold the hill until the main force arrives.');
 const df=$('df');
 if(df){
  const opts={normal:L('普通','Normal'),hard:L('困难 (多人推荐 · 敬请期待)','Hard (Co-op coming soon)'),extreme:L('极限 (多人推荐 · 敬请期待)','Extreme (Co-op coming soon)')};
  for(const o of df.options)if(opts[o.value])o.textContent=opts[o.value];
 }
 if(mpNote)mpNote.textContent=L('多人联机推荐 · 敬请期待','Multiplayer recommended · Coming soon');
 nav.querySelectorAll('button').forEach(b=>{
  const map={ach:L('🏅 成就','🏅 Achievements'),stats:L('📊 统计','📊 Stats'),board:L('🏆 排行榜','🏆 Leaderboard'),settings:L('⚙ 设置','⚙ Settings'),howto:L('📖 游戏说明','📖 How to Play'),credits:L('★ 制作','★ Credits')};
  if(map[b.dataset.v])b.textContent=map[b.dataset.v];
 });
 syncWeaponLabels();
 syncSettingsLang();
 render();
}

// Language switcher inside Settings
let setLangBtn=null;
if($('settings')){
 const row=el('div','setting-row');
 row.append(el('span','',L('语言','Language')));
 setLangBtn=el('button','','');
 setLangBtn.style.cssText='grid-column:2 / 4;margin:0;padding:7px 10px;background:#241914;border:1px solid #8a6b45;color:#ffd27c;font-weight:700';
 setLangBtn.onclick=()=>{
  LANG=LANG==='en'?'zh':'en';
  try{localStorage.setItem('fieldLang',LANG)}catch(e){}
  applyLang();
 };
 row.append(setLangBtn);
 $('settings').insertBefore(row,$('settings').children[1]||null);
}

// First-launch full-screen Language Picker Modal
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

$('start').append(el('div','ver','v'+VERSION));
const mpNote=el('div','mp-note','');
{const df=$('df');mpNote.style.cssText='font-size:11px;color:#e5b44d;margin:-2px 0 4px 4px;display:none';df.after(mpNote);const syncMp=()=>mpNote.style.display=(df.value==='hard'||df.value==='extreme')?'block':'none';df.addEventListener('change',syncMp);syncMp()}
const nav=el('nav');$('start').append(nav);
for(const[v,t]of[['ach','🏅 Achievements'],['stats','📊 Stats'],['board','🏆 Leaderboard'],['settings','⚙ Settings'],['howto','📖 How to Play'],['credits','★ Credits']]){const b=el('button','',t);b.dataset.v=v;b.onclick=()=>open_(v);nav.append(b)}

function open_(v){view=v;if(v=='ach')achPage=0;render();$('m').scrollTop=0}
function cards(list){const g=el('div','grid');for(const[a,b]of list){const c=el('div','card');c.append(el('small','',a),el('strong','',b));g.append(c)}return g}
function turn(d){achPage=Math.max(0,Math.min(Math.ceil(ACH.length/PER_PAGE)-1,achPage+d));render()}
function render(){
 page.textContent='';const title=t=>page.append(el('h2','',t));
 if(view=='ach'){
  title(`${L('成就','Achievements')} · ${AP.got.length} / ${ACH.length}`);const g=el('div','grid');
  for(const[k,n,d]of ACH.slice(achPage*PER_PAGE,(achPage+1)*PER_PAGE)){const ok=AP.got.includes(k),[v,max]=achProgress(k),c=el('div','card'+(ok?' got':''));
   const meter=el('progress');meter.max=max;meter.value=ok?max:Math.min(v,max);c.append(el('strong','',(ok?'🏅 ':'🔒 ')+n),el('small','',d),meter);g.append(c)}
  const nav_=el('div','pager'),prev=el('button','',L('‹ 上一页','‹ Prev')),next=el('button','',L('下一页 ›','Next ›')),pages=Math.ceil(ACH.length/PER_PAGE);
  prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);prev.disabled=!achPage;next.disabled=achPage==pages-1;nav_.append(prev,el('span','',`${achPage+1} / ${pages}`),next);page.append(g,nav_)}
 const fmt=n=>n>=1e9?(n/1e9).toFixed(1).replace(/\.0$/,'')+'b':n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'m':n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,'')+'k':String(Math.floor(n));
 if(view=='stats'){title(L('统计','Stats'));page.append(cards([[L('战斗','Battles'),fmt(ST.games)],[L('胜利','Wins'),fmt(ST.wins)],[L('全队击杀','Team Kills'),fmt(ST.kills)],[L('阵亡','Deaths'),fmt(ST.deaths)],[L('最高波数','Best Wave'),Math.min(222,ST.wave)],[L('最高分','Best Score'),fmt(ST.score)],[L('游玩时长','Minutes'),fmt(ST.minutes)],[L('命中率','Accuracy'),(ST.shots?Math.min(100,Math.round(ST.hits/ST.shots*100)):0)+'%']]))}
 if(view=='board'){title(L('排行榜','Leaderboard'));if(!board.length)page.append(el('p','',L('还没有记录','No battles finished yet')));else page.append(cards(board.map((r,i)=>[`#${i+1} · ${r.mode}`,`${r.name} · ${L('第'+Math.min(222,r.wave)+'波','Wave '+Math.min(222,r.wave))} · ${fmt(r.score)}`])))}
 if(view=='credits'){title(L('制作','Credits'));page.append(cards([[L('版本','Version'),VERSION],[L('游戏设计','Game Design'),'Yutan626 (Alex)'],[L('测试人员','Playtesters'),'dum=me & Dread'],[L('协助开发','Built with help from'),'Claude (AI) & Gemini (AI)']]))}
 if(view=='howto'){
  title(L('战场手册','FIELD GUIDE'));
  page.append(el('p','guide-intro',L('快速操作指南：掌握基础战斗操作，坚守阵地。','A quick field guide. Learn the basics, then get back to holding the line.')));
  const groups=[
   ['01 · MOVE',L('移动与走位','Get into position'),[['A / D',L('移动','MOVE'),L('左右移动','Move left and right')],['W',L('跳跃','JUMP'),L('跳跃','Jump')],['SHIFT',L('冲刺','RUN'),L('短暂加速','Short speed boost')]]],
   ['02 · FIGHT',L('瞄准、射击与补给','Aim, fire, and stay supplied'),[['MOUSE',L('瞄准与开火','AIM + FIRE'),L('鼠标瞄准并开火','Aim and shoot')],['Z',L('稳定瞄准','STEADY AIM'),L('稳定瞄准','Steady your aim')],['R',L('装填弹药','RELOAD'),L('装填弹药','Reload')],['F',L('投掷','THROW'),L('投掷当前投掷物','Throw your selected throwable')]]],
   ['03 · WEAPONS',L('切换合适武器','Choose the right tool'),[['1',L('主武器','MAIN'),L('切换主武器','Main weapon')],['2',L('副武器','SIDEARM'),L('切换副武器','Sidearm')],['Q',L('快速切换','SWAP'),L('切换主副武器','Swap weapons')]]],
   ['04 · THE FORT',L('利用防御工事','Use the battlefield'),[['E',L('交互','INTERACT'),L('使用或离开火炮、迫击炮、机枪、瞭望塔','Use or leave emplacements')],['W / S',L('调整射程/楼层','RANGE'),L('调整火炮射程或瞭望塔楼层','Adjust range or tower floor')],['SPACE',L('开炮','FIRE'),L('操作火炮或迫击炮时开火','Fire an emplacement')],['G',L('集结全军','RALLY ALL'),L('集结全军，再按一次恢复阵型','Rally the entire army; press again to reform')],['ESC',L('暂停','PAUSE'),L('暂停战斗','Pause the battle')]]]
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
 if(!on||paused||!S||S.arr||S.age>3){roster.hidden=true;return}
 roster.hidden=false;const w=S.w,units=[
  [1,'步枪兵','Rifleman'],[1,'手枪兵','Pistol soldier'],[15,'机枪手','Machine gunner'],[25,'掷弹兵','Grenadier'],[40,'号角手','Horn soldier'],[50,'医疗兵','Medic'],[60,'火箭兵','Rocketeer'],[70,'敢死兵','Charger'],[80,'盾牌兵','Shield soldier'],[90,'自杀车','Suicide car'],[100,'运兵车','Transport truck'],[100,'坦克','Tank']
 ].filter(u=>w>=u[0]);
 roster.querySelector('.roster-kicker').textContent=L('战场情报','FIELD INTEL');
 roster.querySelector('.roster-title').textContent=L('敌军名单','ENEMY ROSTER');
 roster.querySelector('.roster-wave').textContent=L('第 '+w+' 波','WAVE '+w);
 const list=roster.querySelector('.roster-list');list.textContent='';for(const[,zh,en]of units){const li=el('li');li.append(el('span','roster-dot','•'),el('span','',L(zh,en)));list.append(li)}
}

applyLang();
showLangPicker();
updateRoster();
