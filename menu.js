// Menu pages, the moving title background and the wave preview.
const PER_PAGE=8;
let view='main',achPage=0;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const page=el('div');page.id='page';$('m').append(page);
const back=el('button','back','← 返回 Back');back.onclick=()=>open_('main');$('m').prepend(back);

$('start').append(el('div','ver','v1.0.2'));
const nav=el('nav');$('start').append(nav);
for(const[v,t]of[['ach','🏅 成就 Achievements'],['stats','📊 统计 Stats'],['board','🏆 排行榜 Leaderboard'],['settings','⚙ 设置 Settings'],['howto','📖 游戏说明 How to play'],['credits','★ 制作 Credits']]){const b=el('button','',t);b.onclick=()=>open_(v);nav.append(b)}
const test=el('label','testrow');const box_=el('input');box_.type='checkbox';box_.id='test';test.append(box_,' 测试 Test: start at wave 199 (nothing is saved)');$('start').append(test);

function open_(v){view=v;if(v=='ach')achPage=0;if(v=='howto')document.querySelector('#m details').open=true;render();$('m').scrollTop=0}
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
}
$('m').addEventListener('wheel',e=>{if(view=='ach'&&!on){e.preventDefault();turn(Math.sign(e.deltaY))}},{passive:false});
addEventListener('keydown',e=>{if(on)return;if(e.key=='Escape'&&view!='main')open_('main');if(view=='ach'&&e.key=='ArrowRight')turn(1);if(view=='ach'&&e.key=='ArrowLeft')turn(-1)});

// which screen is showing
function syncView(){const v=on?'pause':!$('end').hidden?'end':view;if($('m').dataset.v!==v)$('m').dataset.v=v;if(on||!$('end').hidden)view='main'}

// living title screen: two sides trade fire behind the menu
function menuScene(t){
 const g=x.createLinearGradient(0,0,0,450);g.addColorStop(0,'#3a100a');g.addColorStop(.65,'#d4561f');g.addColorStop(1,'#2a140c');x.fillStyle=g;x.fillRect(0,0,960,450);
 oval(640,150,44,44,'#ffe39a');
 for(let l=0;l<2;l++){x.fillStyle=['#8a3219','#4a1c12'][l];x.beginPath();x.moveTo(0,450);for(let i=0;i<=960;i+=30)x.lineTo(i,250+l*60+30*Math.sin((i+t*6*(l+1))/80));x.lineTo(960,450);x.fill()}
 x.fillStyle='#2a170f';x.fillRect(0,390,960,60);
 [[420,'rifle',1,0],[480,'mg',1,.3],[545,'rifle',1,.8],[790,'rifle',-1,.5],[850,'mg',-1,1.1],[915,'pistol',-1,.2]].forEach(([X,type,side,off],i)=>{
  const beat=(t+off)%(type=='mg'?.35:1.4),shooting=beat<.14;
  x.save();x.translate(X,392);x.scale(1.5,1.5);man(0,0,{type,side,flash:shooting?1:0,v:i%3},side);x.restore();
  if(shooting){x.fillStyle='#ffb020';x.beginPath();x.arc(X+side*68,339,9,0,7);x.fill();x.strokeStyle='#fff2a8';x.lineWidth=3;x.beginPath();x.moveTo(X+side*70,340);x.lineTo(X+side*(150+i*17%60),338+i%3*4);x.stroke()}});
 for(let i=0;i<16;i++)oval(400+i*38,400+i%3*5,24,12,i%2?'#7d6040':'#94744c');
}
requestAnimationFrame(function tick(ms){syncView();if(!on&&!EP&&!$('m').hidden)menuScene(ms/1000);requestAnimationFrame(tick)});

// difficulty stars and which soldiers come next, on their own panel
const oldDraw=draw;
draw=function(){oldDraw();const w=S.w,n=w+1,red=w<40?0:w<50?1:w<100?2:3,total=w<20?1:w<30?2:3;
 const units=[[0,'步枪兵 Rifleman'],[0,'手枪兵 Pistol soldier'],[20,'机枪手 Machine gunner'],[30,'掷弹兵 Grenadier'],[40,'火箭兵 Rocketeer'],[40,'医疗兵 Medic'],[40,'敢死兵 Suicide charger'],[50,'自杀车 Suicide car']].filter(u=>n>=u[0]);
 const top=92,h=52+units.length*19;x.save();x.fillStyle='rgba(22,13,9,.82)';x.beginPath();x.roundRect(746,top,204,h,10);x.fill();x.textAlign='left';
 x.font='20px sans-serif';for(let i=0;i<3;i++){x.fillStyle=i>=3-red?'#ff4636':i<total?'#ffd36a':'#6b4a3a';ft('★',758+i*22,top+23)}
 x.font='700 13px "Noto Sans SC",sans-serif';x.fillStyle='#ffd27c';ft('下一波敌人 Next wave',758,top+42);
 x.font='600 13px "Noto Sans SC",sans-serif';units.forEach(([from,name],i)=>{x.fillStyle=from==n?'#ff8a70':'#f6eee0';ft((from==n?'新 ':'')+name,758,top+62+i*19)});x.restore()};
syncView();

// a test run skips the story and goes straight into the battle
const oldGo=$('go').onclick;
$('go').onclick=()=>{if($('test').checked)seen=true;oldGo()};
