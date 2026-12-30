// armory.js — Weapon shop, wave unlock milestones, pricing & armory card UI
const UNLOCK_WAVES=[1,20,35,50,75,100];
const ARM_ORDER={
 m:['m0','m2','m1','m8','m7','m10'],
 s:['s6','s3','s5','s4','s9','s11'],
 t:['t0','t2','t1','t3','t4']
};
const FORT_WAVES={f_tower_mg:20,f_back_can:25,f_tower_sn:50,f_mortar:75};
const ITEM_PRICES={
 m0:0,m2:1450,m1:2600,m8:4000,m7:6500,m10:9500,
 s6:0,s3:1350,s5:2400,s4:3600,s9:5800,s11:7500,
 t0:0,t2:1300,t1:2200,t3:3400,t4:5500,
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
 if(!Array.isArray(ST.owned))ST.owned=['m0','s6','t0'];
 if(!ST.owned.includes(code))ST.owned.push(code);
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

function syncWeaponLabels(){
 reorderArmory();
 const arm=$('arm');
 const bw=bestWave(),coins=getCoins();
 if(arm){
  let bar=arm.querySelector('.arm-coins');
  if(!bar){bar=document.createElement('div');bar.className='arm-coins';arm.prepend(bar)}
  bar.innerHTML=`<span>${L('军械库商店 · 到达波数后用金币购买','ARMORY SHOP · REACH WAVE & BUY')}</span><strong>🪙 ${coins.toLocaleString()}</strong>`;
 }
 document.querySelectorAll('#arm button').forEach(b=>{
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
  const badge=waveLocked?`🔒 W${req} · 🪙${fmtK(price)}`:(!owned?`🪙 ${fmtK(price)}`:(equipped?L('已装备','EQUIPPED'):''));
  b.disabled=waveLocked;
  b.classList.toggle('locked',waveLocked);
  b.classList.toggle('buyable',canAfford);
  b.classList.toggle('unowned',!waveLocked&&!owned&&!canAfford);
  b.classList.toggle('on',equipped);
  b.innerHTML=badge?`<div class="w-top"><span class="w-name">${name}</span><span class="w-badge">${badge}</span></div>`:`<span class="w-name">${name}</span>`;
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
  if(g=='r'){S.rs=0;say('Stay here 2 s to reload')}else if(g[0]=='t'){S.thr=n;say('Throwable: '+THR[n])}else{if(g[0]=='m')S.prim=n;else S.side=n;equip(n);say('Weapon: '+GUNS[n].n)}S.rl=0;S.pow=null;S.burst=0;mark()};
}
for(let b of document.querySelectorAll('#arm button'))bindArmBtn(b);
mark();

