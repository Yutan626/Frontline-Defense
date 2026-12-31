// upgrades.js — Permanent coin upgrades & Base Shop tabs (v2.5.0)
const UP_MAX=5;
const TEAM_PRICES=[600,1200,2100,3300,5000],FORT_PRICES=[800,1500,2500,3800,5500];
const UPGRADES=[
 {id:'damage',team:1,ico:'⚔',zh:'全队火力',en:'Team Damage',zd:'全队武器伤害提升',ed:'Your whole team hits harder'},
 {id:'health',team:1,ico:'❤',zh:'全队生命',en:'Team Health',zd:'你与友军最大生命值提升',ed:'Increases you and your team’s max HP'},
 {id:'reload',team:1,ico:'↻',zh:'全队装填',en:'Team Reload',zd:'全队装填速度加快',ed:'Your whole team reloads faster'},
 {id:'rate',team:1,ico:'⚡',zh:'全队射速',en:'Team Fire Rate',zd:'全队射击速度加快',ed:'Your whole team fires faster'},
 {id:'blastDef',team:1,ico:'🛡',zh:'防爆护甲',en:'Blast Resistance',zd:'全队承受爆炸伤害降低',ed:'Reduces explosive damage taken by your team'},
 {id:'income',team:1,ico:'🪙',zh:'战地补给金',en:'Income Boost',zd:'击杀敌人获得更多金币',ed:'Increases coins earned from enemy kills'},
 {id:'cannon',ico:'💥',zh:'野战炮',en:'Field Cannons',zd:'开炮时有概率额外发射一发炮弹',ed:'Chance to fire an extra shell'},
 {id:'mortar',need:'f_mortar',ico:'🎯',zh:'迫击炮',en:'Mortar',zd:'落点更精准，爆炸范围更大',ed:'Tighter aim and bigger blasts'},
 {id:'mg',ico:'🔥',zh:'固定机枪',en:'Mounted MGs',zd:'射速更快，枪管过热更慢',ed:'Fires faster and overheats slower'},
 {id:'sniper',need:'f_tower_sn',ico:'🔭',zh:'瞭望塔狙击',en:'Tower Sniper',zd:'瞄准更稳，呼吸恢复更快',ed:'Steadier aim and quicker focus'}
];

function upLv(id){
 const n=typeof ST!=='undefined'&&ST.up?ST.up[id]|0:0;
 return Math.max(0,Math.min(UP_MAX,n));
}
function upPrice(u){
 const n=upLv(u.id);
 return n>=UP_MAX?null:(u.team?TEAM_PRICES:FORT_PRICES)[n];
}
function buyUpgrade(id){
 const u=UPGRADES.find(a=>a.id===id);if(!u)return false;
 const price=upPrice(u);
 if(price==null)return false;
 if(u.need&&!isOwned(u.need)){beep(140,.12);say(L('请先解锁该阵地','Unlock that position first'));return false}
 if(getCoins()<price){beep(140,.12);say(L(`金币不足 · 需要 ${fmtK(price)} 🪙`,`Need ${fmtK(price)} 🪙`));return false}
 ST.coins=Math.max(0,getCoins()-price);
 ST.up=Object.assign({},ST.up,{[id]:upLv(id)+1});
 if(id==='health'&&typeof S!=='undefined'&&S){
  const m=1+upLv('health')*.01;
  S.p.max=Math.round(200*m);S.p.hp=Math.min(S.p.max,Math.round(S.p.hp*1.01));
  for(const a of S.al){a.max=Math.round((a.baseMax||a.max)*m);a.hp=Math.min(a.max,Math.round(a.hp*1.01))}
 }
 if(typeof save==='function')save('fieldStats',ST);
 tone(660,.08,.12,'triangle',880);setTimeout(()=>tone(880,.14,.12,'triangle',1175),75);
 say(L(`已升级：${u.zh} (Lv.${upLv(id)})`,`Upgraded: ${u.en} (Lv.${upLv(id)})`));
 mark();return true;
}

let shopTab='weapons';
function renderUpgrades(){
 const arm=$('arm');if(!arm)return;
 let tabs=arm.querySelector('.shop-tabs');
 if(!tabs){
  tabs=document.createElement('div');
  tabs.className='shop-tabs';
  tabs.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;margin:4px 0 6px';
  const bW=document.createElement('button'),bU=document.createElement('button');
  bW.type='button';bU.type='button';bW.dataset.tab='weapons';bU.dataset.tab='upgrades';
  bW.style.cssText=bU.style.cssText='width:100%;min-height:36px;padding:6px 12px;font-weight:800;font-size:14px';
  bW.onclick=()=>{shopTab='weapons';syncShopTabs()};
  bU.onclick=()=>{shopTab='upgrades';syncShopTabs()};
  tabs.append(bW,bU);
  const bar=arm.querySelector('.arm-coins');
  if(bar)bar.after(tabs);else arm.prepend(tabs);
 }
 const [bW,bU]=tabs.querySelectorAll('button');
 bW.textContent=L('🔫 军械库 Weapons','🔫 Weapons');
 bU.textContent=L('⬆ 升级 Upgrades','⬆ Upgrades');
 bW.classList.toggle('on',shopTab==='weapons');
 bU.classList.toggle('on',shopTab==='upgrades');

 let box=arm.querySelector('#upGrid');
 if(!box){
  box=document.createElement('div');
  box.id='upGrid';
  box.style.cssText='display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;width:100%;margin-top:2px';  arm.append(box);
 }
 box.innerHTML='';
 const coins=getCoins();
 for(const u of UPGRADES){
  const lv=upLv(u.id),price=upPrice(u),locked=u.need&&!isOwned(u.need),maxed=price==null;
  const btn=document.createElement('button');
  btn.type='button';
  btn.dataset.up=u.id;
  btn.disabled=locked;
  btn.className=locked?'locked':maxed?'maxed':coins>=price?'buyable':'unowned';
  btn.style.cssText='display:flex;flex-direction:column;align-items:stretch;justify-content:space-between;gap:5px;min-height:78px;padding:8px 9px;text-align:left;overflow:hidden';
  const badge=locked?`🔒 ${L('未解锁','Locked')}`:maxed?L('★ 满级','★ MAX'):`🪙 ${fmtK(price)}`;
  const lvTxt=maxed?`Lv.${UP_MAX}`:`Lv.${lv}`;
  btn.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:3px 5px"><span class="w-name" style="white-space:normal;font-size:13.5px;line-height:1.2">${u.ico} ${L(u.zh,u.en)} <small style="opacity:.85">${lvTxt}</small></span><span class="w-badge" style="margin-left:auto">${badge}</span></div><small style="font-size:12px;line-height:1.3;opacity:.92;white-space:normal">${L(u.zd,u.ed)}</small>`;
  btn.onclick=()=>{btn.blur();if(!maxed)buyUpgrade(u.id)};
  box.append(btn);
 }
 syncShopTabs();
}

function syncShopTabs(){
 const arm=$('arm');if(!arm)return;
 arm.querySelectorAll('.grp').forEach(g=>g.style.display=shopTab==='weapons'?'':'none');
 const box=arm.querySelector('#upGrid');if(box)box.style.display=shopTab==='upgrades'?'grid':'none';
 arm.querySelectorAll('.shop-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===shopTab));
}

const _origSyncLabels=syncWeaponLabels;
syncWeaponLabels=function(){_origSyncLabels();renderUpgrades()};
renderUpgrades();
