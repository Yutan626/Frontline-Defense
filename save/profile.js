// Save data: migration, recovery, signature check, protected stats vault
const VERSION='2.6.0';
const PROFILE_KEY='fieldProfile';
const DEFAULT_STATS=()=>({
 kills:0,wave:0,score:0,minutes:0,seconds:0,games:0,wins:0,deaths:0,shots:0,hits:0,coins:0,
 owned:['m0','s6','t0'],up:{},
 tanks:0,tankGunners:0,burns:0,melee:0,nadeKills:0,healed:0,cannonKills:0,mineVeh:0,
 snipeKills:0,bedSec:0,rainKills:0,snowKills:0,hotKills:0,nightKills:0,airKills:0,
 lastGasp:0,bestStreak:0,spent:0,longest:0,cleanWaves:0,totalUpgrades:0,peakCoins:0,
 pacifistStreak:0,rocketKills:0,sprintSec:0,perfect30:0,traitor:0
});
const DEFAULT_ACH=()=>({kills:0,precision:0,mortars:0,reloads:0,got:[],won:false,normalWin:false,hardWin:false});

// Tamper-evident signature for localStorage saves
function signPayload(obj){
 const str='FD26_GUARD#'+JSON.stringify(obj);
 let h1=0x811c9dc5,h2=0x1b873593;
 for(let i=0;i<str.length;i++){
  const c=str.charCodeAt(i);
  h1^=c;h1=Math.imul(h1,0x01000193);
  h2^=(c+i);h2=Math.imul(h2,0x85ebca6b);
 }
 return (h1>>>0).toString(16).padStart(8,'0')+(h2>>>0).toString(16).padStart(8,'0');
}

const load=(k,d)=>{try{const raw=localStorage.getItem(k);if(raw==null)return d;const parsed=JSON.parse(raw);return parsed!==null&&typeof parsed==='object'?parsed:d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));if(k==='fieldStats'||k==='fieldAch'||k==='fieldBoard'||k==='fieldLast')saveProfile()}catch(e){}};

function sanitizeStats(raw){
 const s=Object.assign(DEFAULT_STATS(),raw&&typeof raw==='object'?raw:{});
 for(const k of Object.keys(DEFAULT_STATS())){
  if(k==='owned'||k==='up')continue;
  const n=Number(s[k]);
  s[k]=Number.isFinite(n)&&n>=0?n:0;
 }
 s.wave=Math.min(222,Math.max(0,Math.floor(s.wave)));
 s.coins=Math.max(0,Math.floor(s.coins));
 if(!Array.isArray(s.owned))s.owned=['m0','s6','t0'];
 s.owned=[...new Set(s.owned.filter(x=>typeof x==='string'))];
 for(const d of['m0','s6','t0'])if(!s.owned.includes(d))s.owned.push(d);
 if(!s.up||typeof s.up!=='object'||Array.isArray(s.up))s.up={};
 for(const k of Object.keys(s.up))s.up[k]=Math.max(0,Math.min(5,Number(s.up[k])|0));
 return s;
}

function sanitizeAch(raw){
 const a=Object.assign(DEFAULT_ACH(),raw&&typeof raw==='object'?raw:{});
 for(const k of['kills','precision','mortars','reloads']){
  const n=Number(a[k]);
  a[k]=Number.isFinite(n)&&n>=0?Math.floor(n):0;
 }
 for(const k of['won','normalWin','hardWin'])a[k]=Boolean(a[k]);
 a.got=Array.isArray(a.got)?[...new Set(a.got.filter(x=>typeof x==='string'))]:[];
 return a;
}

function sanitizeBoard(raw){
 if(!Array.isArray(raw))return[];
 return raw.filter(r=>r&&typeof r==='object'&&Number.isFinite(Number(r.wave)))
  .map(r=>({name:String(r.name||'Unknown soldier').slice(0,24),wave:Math.min(222,Math.max(0,Number(r.wave)|0)),score:Math.max(0,Number(r.score)|0),mode:String(r.mode||'normal')}))
  .slice(0,10);
}

function loadProfile(){
 let existing=load(PROFILE_KEY,null);
 if(existing&&existing.sig){
  const check=Object.assign({},existing);
  const sig=check.sig;
  delete check.sig;
  if(signPayload(check)!==sig){
   // Bad signature: keep a copy, then recover from the backup keys instead of wiping progress
   try{localStorage.setItem('fieldProfile_bad',JSON.stringify(existing))}catch(e){}
   existing=null;
  }
 }
 const legacyStats=load('fieldStats',null);
 const legacyAch=load('fieldAch',null);
 const legacyBoard=load('fieldBoard',null);
 const legacyLast=load('fieldLast',null);
 const src=existing||{};
 return{
  schema:2,
  version:VERSION,
  name:typeof src.name==='string'?src.name.slice(0,24):'',
  updatedAt:Number(src.updatedAt)||Date.now(),
  stats:sanitizeStats(src.stats||legacyStats),
  achievements:sanitizeAch(src.achievements||legacyAch),
  board:sanitizeBoard(src.board||legacyBoard),
  lastRun:(src.lastRun&&typeof src.lastRun==='object')?src.lastRun:legacyLast
 };
}

const PROFILE=loadProfile();

// Private vault: blocks direct DevTools console edits like ST.coins = 999999
const _vault=sanitizeStats(PROFILE.stats);
let _allowWrite=0;
function _mut(fn){_allowWrite++;try{return fn(_vault)}finally{_allowWrite--}}

const ST={};
for(const k of Object.keys(DEFAULT_STATS())){
 Object.defineProperty(ST,k,{
  enumerable:true,
  configurable:false,
  get(){
   if(k==='owned')return _vault.owned.slice();
   if(k==='up')return Object.assign({},_vault.up);
   return _vault[k];
  },
  set(v){
   // Block direct console tampering on economy/unlock/upgrade fields unless inside internal game logic
   if((k==='coins'||k==='owned'||k==='up'||k==='wave'||k==='peakCoins')&&!_allowWrite){
    // Only the direct caller matters: "<anonymous>" also appears in normal stacks (e.g. Array.forEach)
    const caller=(new Error().stack||'').split('\n').filter(l=>/:\d+:\d+\)?$/.test(l))[1]||'';
    if(/^\s*at (<anonymous>:|eval )|debugger eval/.test(caller))return;
   }
   if(k==='owned'&&Array.isArray(v))_vault.owned=[...new Set(v)];
   else if(k==='up'&&v&&typeof v==='object')_vault.up=Object.assign({},v);
   else if(typeof _vault[k]==='number'){
    const n=Number(v);
    if(Number.isFinite(n)&&n>=0)_vault[k]=k==='coins'||k==='wave'?Math.floor(n):n;
   }
  }
 });
}
Object.seal(ST);

if(typeof AP!=='undefined'){
 Object.assign(AP,sanitizeAch(Object.assign({},AP,PROFILE.achievements)));
}
let board=PROFILE.board,lastKills=0,shotHits=0,wasDown=false;

let resetting=false;
function saveProfile(){
 if(resetting)return;
 try{
  if($('nm')&&$('nm').value.trim())PROFILE.name=$('nm').value.trim().slice(0,24);
  PROFILE.version=VERSION;
  PROFILE.updatedAt=Date.now();
  PROFILE.stats=sanitizeStats(_vault);
  if(typeof AP!=='undefined')PROFILE.achievements=sanitizeAch(AP);
  PROFILE.board=sanitizeBoard(board);
  const unsigned=Object.assign({},PROFILE);
  delete unsigned.sig;
  PROFILE.sig=signPayload(unsigned);
  localStorage.setItem(PROFILE_KEY,JSON.stringify(PROFILE));
  localStorage.setItem('fieldStats',JSON.stringify(PROFILE.stats));
  if(typeof AP!=='undefined')localStorage.setItem('fieldAch',JSON.stringify(PROFILE.achievements));
  localStorage.setItem('fieldBoard',JSON.stringify(PROFILE.board));
  if(typeof updateProfileBadge==='function')updateProfileBadge();
 }catch(e){}
}
saveProfile();
