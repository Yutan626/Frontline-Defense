// armory.js — Weapon shop, wave unlock milestones, pricing & armory card UI
const UNLOCK_WAVES=[1,20,35,50,75,100];
const ARM_ORDER={
 m:['m0','m2','m1','m8','m7','m10'],
 s:['s6','s3','s5','s4','s9','s11'],
 t:['t0','t2','t1','t3','t4','t5']
};
const FORT_WAVES={f_tower_mg:20,f_back_can:25,f_tower_sn:50,f_mortar:75};
const ITEM_PRICES={
 m0:0,m2:1450,m1:2600,m8:4000,m7:6500,m10:9500,
 s6:0,s3:1350,s5:2400,s4:3600,s9:5800,s11:7500,
 t0:0,t2:1300,t1:2200,t3:3400,t4:5500,t5:10000,
 f_tower_mg:1400,f_back_can:1800,f_tower_sn:3800,f_mortar:6200
};

const fmtK=v=>v>=1000?(v/1000).toFixed(2).replace(/\.?0+$/,'')+'k':String(v);
function reqWave(code){
 if(FORT_WAVES[code]!=null)return FORT_WAVES[code];
 const row=ARM_ORDER[code?.[0]];
 const idx=row?row.indexOf(code):-1;
 return idx>=0?UNLOCK_WAVES[idx]:1;
}
function itemPrice(code){return ITEM_PRICES[code]??0}
function isOwned(code){
 if(!code||code==='r'||itemPrice(code)===0)return true;
 return typeof ST!=='undefined'&&Array.isArray(ST.owned)&&ST.owned.includes(code);
}
function getCoins(){return typeof ST!=='undefined'?Math.max(0,ST.coins||0):0}
function bestWave(){return Math.max(S?.w||0,typeof ST!=='undefined'?ST.wave||0:0)}

function buyUnlock(code,label){
 const req=reqWave(code),price=itemPrice(code),coins=getCoins();
 if(bestWave()<req){beep(140,.12);say(L(`需要到达第 ${req} 波解锁`,`Unlocks at Wave ${req}`));return false}
 if(coins<price){beep(140,.12);say(L(`金币不足 · 需要 ${fmtK(price)} 🪙 (当前 ${fmtK(coins)})`,`Need ${fmtK(price)} 🪙 (You have ${fmtK(coins)})`));return false}
 ST.coins=Math.max(0,coins-price);
 const curOwned=Array.isArray(ST.owned)?ST.owned:['m0','s6','t0'];
 if(!curOwned.includes(code))ST.owned=[...curOwned,code];
 if(typeof save==='function')save('fieldStats',ST);
 tone(660,.08,.12,'triangle',880);setTimeout(()=>tone(880,.14,.12,'triangle',1175),75);
 say(L(`已解锁 ${label} (-${fmtK(price)} 🪙)`,`Unlocked ${label} (-${fmtK(price)} 🪙)`));
 mark();
 return true;
}

function reorderArmory(){
 const order=[ARM_ORDER.m,ARM_ORDER.s,ARM_ORDER.t];
 document.querySelectorAll('#arm .grp').forEach((grp,rowIdx)=>{
  if(!order[rowIdx])return;
  const btns={};
  grp.querySelectorAll('button[data-g]').forEach(b=>{btns[b.dataset.g]=b});
  for(const code of order[rowIdx]){
   if(!btns[code]){
    const nb=document.createElement('button');
    nb.type='button';
    nb.dataset.g=code;
    bindArmBtn(nb);
    btns[code]=nb;
   }
   grp.append(btns[code]);
  }
 });
}

const ITEM_META={
 m0:['<svg viewBox="0 0 72 24"><path fill="#8c5828" d="M2 16l13-5h21v4H27l-5 4h-9l2-5H2z"/><path fill="#5b636b" d="M36 11h13v2h20v2.5H49v1.5H36z"/><rect fill="#cfd6dc" x="33" y="9" width="4" height="2"/></svg>','精准栓动，稳定输出','Accurate bolt-action rifle'],
 m2:['<svg viewBox="0 0 72 24"><path fill="#8c5828" d="M2 16l13-5h20v4H27l-5 4h-9l2-5H2z"/><path fill="#4d5a35" d="M35 11h7V7h16v10H42v-2h-7z"/><rect fill="#d99a32" x="59" y="9" width="5" height="6" rx="1"/></svg>','双发枪榴弹轰炸掩体','Fires dual explosive grenades'],
 m1:['<svg viewBox="0 0 72 24"><path fill="#8c5828" d="M2 16l13-5h9v4l-5 4h-7l2-5H2z"/><path fill="#485058" d="M24 11h29v2h15v2.5H53v1.5H24z"/><rect fill="#b8923a" x="26" y="4" width="5" height="7"/><path fill="#2a2d30" d="M36 17v5h-3v-5z"/></svg>','高射速压制，概率点燃','Rapid fire with burn chance'],
 m8:['<svg viewBox="0 0 72 24"><path fill="#4d5a35" d="M4 8h52l11-4v16l-11-4H4z"/><path fill="#2d332f" d="M24 16h7v6h-7zm16 0h6v5h-6z"/><rect fill="#b84a27" x="62" y="7" width="5" height="10" rx="1"/></svg>','重型反坦克直击炮','Heavy anti-tank rocket'],
 m7:['<svg viewBox="0 0 72 24"><path fill="#7a4b22" d="M4 15l12-4h8v4l-5 4H9l2-6H4z"/><path fill="#3f464d" d="M24 11h26v2h14v2.5H50v1.5H24z"/><circle fill="#262a2e" cx="30" cy="17" r="6"/><circle fill="#8a929a" cx="30" cy="17" r="2"/></svg>','百发弹鼓近战倾泻','100-round rapid suppression'],
 m10:['<svg viewBox="0 0 72 24"><path fill="#6e4423" d="M2 16l13-5h19v4H27l-5 4h-9l2-5H2z"/><path fill="#3c434a" d="M34 11h20v2h15v2.5H54v1.5H34z"/><rect fill="#22272c" x="24" y="6" width="22" height="4" rx="1"/><rect fill="#6fd4ff" x="45" y="7" width="2" height="2"/></svg>','高倍狙击，穿透多名敌人','High-power piercing sniper'],
 s6:['<svg viewBox="0 0 48 24"><path fill="#4a5158" d="M10 6h26v5H22l-1 4h-6l1-4h-6z"/><path fill="#7a4b22" d="M15 11h6l-2 9h-6z"/></svg>','轻便可靠，快速拔枪','Light and quick to draw'],
 s3:['<svg viewBox="0 0 48 24"><path fill="#8e969e" d="M7 5h32v6H21l-1 4h-7l1-4H7z"/><path fill="#2d3136" d="M14 11h7l-3 9h-7z"/></svg>','重型手枪，单发高伤','Heavy-caliber high damage'],
 s5:['<svg viewBox="0 0 48 24"><path fill="#3f464d" d="M9 6h28v5H23l-1 4h-6l1-4H9z"/><path fill="#26292e" d="M17 11h6l-1 10h-6z"/></svg>','三连发点射，火力密集','Rapid 3-round burst fire'],
 s4:['<svg viewBox="0 0 48 24"><path fill="#7a828a" d="M8 7h30v4H23v3h-8v-3H8z"/><circle fill="#4b5259" cx="19" cy="11" r="4.5"/><path fill="#8c5828" d="M13 13h5l-3 8H9z"/></svg>','高威力左轮，爆头致命','High-power lethal revolver'],
 s9:['<svg viewBox="0 0 48 24"><path fill="none" stroke="#c8922a" stroke-width="2.4" stroke-linecap="round" d="M8 12h13c4 0 6-5 1-5s-6 10 1 10h6"/><path fill="#d4a038" d="M4 10.5h4v3H4z"/><path fill="#e3b247" d="M26 10c5-1 10-4 15-7v18c-5-3-10-6-15-7z"/><ellipse fill="#ffdf7d" cx="41" cy="12" rx="2.5" ry="9"/><path fill="#c43425" d="M18 16l-2 5h4l-2-5z"/></svg>','吹响冲锋号，增益全队','Buffs nearby allies +10%'],
 s11:['<svg viewBox="0 0 48 24"><path fill="#8c5828" d="M5 14l7-5h8v5l-4 4H5z"/><path fill="#454c54" d="M20 9h15v3h10v2.5H35v1.5H20z"/><rect fill="#262a2e" x="21" y="15" width="5" height="6"/></svg>','15发弹匣连射驳壳枪','15-round rapid-fire pistol'],
 t0:['<svg viewBox="0 0 32 24"><rect fill="#8c5828" x="14" y="10" width="4" height="12" rx="1"/><rect fill="#4b5832" x="11" y="2" width="10" height="9" rx="2"/><rect fill="#b8923a" x="11" y="5" width="10" height="2"/></svg>','破片杀伤范围敌人','High-explosive frag blast'],
 t2:['<svg viewBox="0 0 32 24"><rect fill="#689e56" x="10" y="5" width="12" height="16" rx="2"/><rect fill="#cfd6dc" x="12" y="2" width="8" height="3" rx="1"/><rect fill="#e8e8e0" x="10" y="11" width="12" height="3"/></svg>','制造烟幕掩护并减速','Creates smoke cover & slows'],
 t1:['<svg viewBox="0 0 32 24"><rect fill="#7f868d" x="10" y="3" width="12" height="18" rx="2"/><rect fill="#ffd21f" x="9" y="9" width="14" height="5" rx="1"/></svg>','强光致盲并眩晕敌军','Blinds and stuns enemies'],
 t3:['<svg viewBox="0 0 32 24"><path fill="#9fe0c0" d="M13 6h6v3l3 2v10H10V11l3-2z"/><path fill="#e8862a" d="M11 13h10v7H11z"/><path fill="#ff5a1f" d="M16 1c2 2 3 3 1 5-2-1-3-3-1-5z"/></svg>','留下火海持续灼烧','Leaves burning fire pool'],
 t4:['<svg viewBox="0 0 32 24"><ellipse fill="#4b5832" cx="16" cy="15" rx="12" ry="6"/><rect fill="#3a4526" x="11" y="9" width="10" height="4" rx="1"/><circle fill="#ff3b2a" cx="16" cy="10" r="2.5"/></svg>','埋设地雷，重创装甲车','Anti-vehicle ground mine'],
 t5:['<svg viewBox="0 0 32 24"><rect fill="#8f3622" x="7" y="7" width="18" height="14" rx="3"/><path fill="none" stroke="#d9a441" stroke-width="2" d="M11 7V4h10v3"/><rect fill="#ffd24c" x="14" y="2" width="4" height="5" rx="1"/><rect fill="#542216" x="7" y="13" width="18" height="2.5"/></svg>','近敌引爆炸药包并散射投掷物','Heavy close-range satchel + cluster']
};

function syncWeaponLabels(){
 reorderArmory();
 const arm=$('arm');
 const bw=bestWave(),coins=getCoins();
 if(arm){
  let bar=arm.querySelector('.arm-coins');
  if(!bar){bar=document.createElement('div');bar.className='arm-coins';arm.prepend(bar)}
  bar.innerHTML=`<span>${L('军械库商店 · 到达波数后用金币购买','ARMORY SHOP · REACH WAVE & BUY')}</span><strong>🪙 ${coins.toLocaleString()}</strong>`;
 }
 document.querySelectorAll('#arm button[data-g]').forEach(b=>{
  const g=b.dataset.g||'',n=+g.slice(1);
  if(g==='r'){
   b.innerHTML=`<span class="w-name">${L('补给弹药','Resupply')}</span>`;
   return;
  }
  const req=reqWave(g),waveLocked=g&&bw<req,owned=isOwned(g),price=itemPrice(g);
  const canAfford=!waveLocked&&!owned&&coins>=price;
  const equipped=!waveLocked&&owned&&typeof S!=='undefined'&&S&&((g[0]==='m'&&n===S.prim)||(g[0]==='s'&&n===S.side)||(g[0]==='t'&&n===S.thr));
  let name='';
  if((g[0]==='m'||g[0]==='s')&&GUNS[n])name=GUNS[n].n;
  else if(g[0]==='t'&&THR_DATA[n])name=L(THR_DATA[n][0],THR_DATA[n][1]);
  const meta=ITEM_META[g]||['','',''];
  const badge=waveLocked?`🔒 W${req} · 🪙${fmtK(price)}`:(!owned?`🪙 ${fmtK(price)}`:(equipped?L('已装备','EQUIPPED'):''));
  b.disabled=waveLocked;
  b.classList.toggle('locked',waveLocked);
  b.classList.toggle('buyable',canAfford);
  b.classList.toggle('unowned',!waveLocked&&!owned&&!canAfford);
  b.classList.toggle('on',equipped);
  b.innerHTML=`<div class="w-ico">${meta[0]}</div><div class="w-top"><span class="w-name">${name}</span>${badge?`<span class="w-badge">${badge}</span>`:''}</div><small class="w-desc">${L(meta[1],meta[2])}</small>`;
 });
 document.querySelectorAll('#arm .grp b').forEach((b,i)=>{
  b.textContent=[L('主武器','Main'),L('副武器','Sidearm'),L('投掷物','Throwable')][i]||b.textContent;
 });
}

window._armMark=function mark(){
 const bw=bestWave(),coins=getCoins();
 for(let b of document.querySelectorAll('#arm button')){
  let g=b.dataset.g||'',n=+g.slice(1),req=reqWave(g),owned=isOwned(g),waveLocked=g&&g!=='r'&&bw<req,price=itemPrice(g);
  b.disabled=waveLocked;
  if(waveLocked)b.className='locked';
  else if(!owned)b.className=coins>=price?'buyable':'unowned';
  else b.className=S&&((g[0]=='m'&&n==S.prim)||(g[0]=='s'&&n==S.side)||(g[0]=='t'&&n==S.thr))?'on':'';
 }
 syncWeaponLabels();
}

function bindArmBtn(b){
 b.onclick=()=>{b.blur();if(!on)return;let g=b.dataset.g,n=+g.slice(1),req=reqWave(g);
  if(g&&g!=='r'&&bestWave()<req)return say(L('需要到达第 '+req+' 波解锁','Unlocks at Wave '+req));
  if(g&&g!=='r'&&!isOwned(g)){
   const wName=(g[0]==='m'||g[0]==='s')?GUNS[n].n:THR[n];
   if(!buyUnlock(g,wName))return;
  }
  if(g=='r'){S.rs=0;say(L('在此停留 2 秒自动补给弹药','Stay here 2 s to restock'))}else if(g[0]=='t'){S.thr=n;say(L('切换投掷物：','Throwable: ')+THR[n])}else{if(g[0]=='m')S.prim=n;else S.side=n;equip(n);say(L('切换武器：','Weapon: ')+GUNS[n].n)}S.rl=0;S.pow=null;S.burst=0;mark()};
}
for(let b of document.querySelectorAll('#arm button'))bindArmBtn(b);
mark();

