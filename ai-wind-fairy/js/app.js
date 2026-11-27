const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a),now=()=>performance.now();
const SC={
breeze:{i:'🍃',mood:'idle',s:'둥실둥실',v:{vx:1.3,vy:-.1,sw:0,j:0},k:'float'},
whirl:{i:'🌪️',mood:'playful',s:'빙글빙글',v:{vx:2,vy:0,sw:3,j:0},k:'spin'},
gust:{i:'💨',mood:'surprised',s:'펄럭펄럭 점프',v:{vx:9,vy:-1,sw:0,j:1},k:'shake'},
calm:{i:'🌿',mood:'idle',s:'사르르',v:{vx:.1,vy:.8,sw:0,j:0},k:'fall'},
tangle:{i:'🌳',mood:'playful',s:'영차영차',v:{vx:.3,vy:0,sw:0,j:2},k:'stuck'},
birds:{i:'🐦',mood:'surprised',s:'',v:{vx:3,vy:0,sw:.5,j:0},k:'hide'}};
const NM={breeze:'산들바람',whirl:'회오리바람',gust:'거센 돌풍',calm:'바람 멈춤',tangle:'실 엉킴',birds:'새떼 등장'};const SAFE='친구와 부딪히지 않게 두 팔을 벌려 간격을 유지해요!';

/* ---------- audio (모두 합성: 인터넷 없이 즉시 재생) ---------- */
let AC,master,nb,windG,windSrc,lfo;
function initAudio(){if(AC){AC.resume();return}
AC=new(window.AudioContext||window.webkitAudioContext)();
const c=AC.createDynamicsCompressor();c.threshold.value=-24;c.ratio.value=12;c.attack.value=.003;c.release.value=.25;
master=AC.createGain();master.gain.value=.75;master.connect(c);c.connect(AC.destination);
nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const noise=()=>{const s=AC.createBufferSource();s.buffer=nb;s.loop=true;return s};
function startWind(){if(windSrc)return;const t=AC.currentTime,s=noise(),f=AC.createBiquadFilter();
f.type='bandpass';f.frequency.value=700;f.Q.value=.9;
windG=AC.createGain();windG.gain.setValueAtTime(0,t);windG.gain.linearRampToValueAtTime(.3,t+.5);
lfo=AC.createOscillator();lfo.frequency.value=.3;const lg=AC.createGain();lg.gain.value=300;lfo.connect(lg);lg.connect(f.frequency);
s.connect(f);f.connect(windG);windG.connect(master);s.start();lfo.start();windSrc=s}
function stopWind(fade){if(!windSrc)return;const t=AC.currentTime,g=windG,s=windSrc,l=lfo;windSrc=null;
g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+(fade?.5:.03));
setTimeout(()=>{try{s.stop();l.stop()}catch(e){}},fade?650:120)}
function burst(b,type,f0,f1,f2,Q,t,d,pk){const s=noise(),f=AC.createBiquadFilter(),g=AC.createGain(),T=AC.currentTime+t+OFF;
f.type=type;f.Q.value=Q;f.frequency.setValueAtTime(f0,T);f.frequency.exponentialRampToValueAtTime(f1,T+d*.5);f.frequency.exponentialRampToValueAtTime(f2,T+d);
g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(pk,T+d*.2);g.gain.linearRampToValueAtTime(0,T+d);
s.connect(f);f.connect(g);g.connect(b);s.start(T);s.stop(T+d+.05)}
function tone(b,type,f0,f1,t,d,pk){const o=AC.createOscillator(),g=AC.createGain(),T=AC.currentTime+t+OFF;
o.type=type;o.frequency.setValueAtTime(f0,T);o.frequency.exponentialRampToValueAtTime(f1,T+d);
g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(pk,T+d*.15);g.gain.linearRampToValueAtTime(0,T+d);
o.connect(g);g.connect(b);o.start(T);o.stop(T+d+.05)}
let OFF=0;
function fx(k,total){const b=S.bus=AC.createGain();b.connect(master);let off=0,d=0;do{OFF=off;d=fx1(k,b);off+=d*.85}while(total&&off<total);OFF=0;return total||d}
function endFx(){const b=S.bus;if(!b)return;S.bus=null;b.gain.cancelScheduledValues(AC.currentTime);b.gain.setTargetAtTime(0,AC.currentTime,.05);setTimeout(()=>{try{b.disconnect()}catch(e){}},400)}
function fx1(k,b){
if(SC[k]&&SC[k].layers){SC[k].layers.forEach(l=>l.k==='n'?burst(b,l.type,l.f0,l.f1,l.f2,l.q,l.t,l.d,l.pk):tone(b,l.wave,l.f0,l.f1,l.t,l.d,l.pk));return SC[k].dur}
if(k==='breeze'){burst(b,'bandpass',1500,2000,1600,10,0,4.2,.16);tone(b,'sine',1500,1800,.3,1.8,.05);tone(b,'sine',1700,1450,2.1,1.8,.05);return 4.4}
if(k==='whirl'){for(let i=0;i<3;i++)burst(b,'bandpass',400+i*200,2600+i*500,500,4,i*1.1,1.2,.35);return 3.6}
if(k==='gust'){burst(b,'lowpass',120,500,150,.7,0,.5,.5);burst(b,'lowpass',500,1600,300,1,.4,3,.75);for(let i=0;i<10;i++)burst(b,'bandpass',700,900,600,1.5,.6+i*.22,.16,.3);return 3.6}
if(k==='calm'){burst(b,'lowpass',900,250,100,1,0,1.4,.4);for(let i=0;i<8;i++)for(let j=0;j<3;j++)tone(b,'sine',4300,4400,1.6+i*.38+j*.07,.05,.05);return 4.8}
if(k==='tangle'){for(let i=0;i<3;i++){const t=i*.8;burst(b,'highpass',3000,5000,3500,.7,t,.25,.2);tone(b,'sawtooth',320,180,t+.05,.35,.07);tone(b,'sine',150,110,t+.35,.25,.2)}tone(b,'triangle',900,500,2.4,.9,.12);return 3.4}
if(k==='birds'){for(let i=0;i<22;i++){const f=R(2400,4200);tone(b,'sine',f,f*R(1.15,1.5),Math.random()*3.2,R(.06,.14),.06)}for(let i=0;i<30;i++)burst(b,'bandpass',R(1500,3000),R(3000,4500),R(1500,3000),1.2,.2+i*.11,.09,.1);burst(b,'bandpass',500,900,500,1,0,3.4,.12);return 3.8}
if(k==='old'){burst(b,'bandpass',1400,2300,1600,7,0,4,.22);return 4}
if(k==='whirl'){burst(b,'bandpass',300,3200,400,3,0,1.7,.4);burst(b,'bandpass',300,3200,400,3,1.5,1.7,.4);return 3.3}
if(k==='gust'){burst(b,'lowpass',300,1400,250,1,0,3.2,.7);return 3.2}
if(k==='calm'){for(let i=0;i<10;i++)for(let j=0;j<3;j++)tone(b,'sine',4300,4400,i*.38+j*.07,.05,.05);return 3.8}
for(let i=0;i<3;i++){tone(b,'sawtooth',200,120,i*.7,.3,.1);burst(b,'bandpass',900,900,900,2,i*.7,.1,.2)}return 2.4}

const fa=$('#fairy');

/* ---------- 화면: PNG 이미지 + 캔버스 ---------- */
const IMG={};
['leaf_green','leaf_yellow','leaf_coral','bird_1','bird_2','cloud_1','cloud_2','cloud_3'].forEach(n=>{const i=new Image();i.src='assets/'+n+'.png';IMG[n]=i});
['idle','surprised','playful','cheer'].forEach(m=>{new Image().src='assets/fairy_'+m+'.png'});
const ok=i=>i&&i.complete&&i.naturalWidth;
const cv=$('#cv'),cx=cv.getContext('2d');let w,h;
function rs(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',rs);rs();
const LV=['leaf_green','leaf_yellow','leaf_coral'];
const P=Array.from({length:55},()=>({x:R(0,1),y:R(0,1),a:R(0,6.28),s:R(.6,1.4),im:LV[Math.random()*3|0]}));
const CL=Array.from({length:6},(_,i)=>({x:R(0,1),y:.04+i*.14+R(0,.05),s:R(.5,1),im:'cloud_'+(i%3+1),sp:R(.5,1)}));
const NEU={vx:1.2,vy:0,sw:0,j:0};let W={...NEU},T=NEU,K='float',conf=false,tt=0,last=0;
function vis(key){if(key){T=SC[key].v;K=SC[key].k}else{T=NEU;K='float'}}
function frame(t){requestAnimationFrame(frame);const dt=S.paused?0:Math.min(.05,(t-last)/1000);last=t;tt+=dt;
tickPhase();for(const k in W)W[k]+=(T[k]-W[k])*Math.min(1,dt*3);
cx.clearRect(0,0,w,h);
for(const c of CL){c.x+=(.004+W.vx*.004)*c.sp*dt;if(c.x>1.3)c.x=-.3;const im=IMG[c.im];
if(ok(im)){const cw=Math.min(w*.55,380)*(.6+c.s*.7);cx.globalAlpha=.5+c.s*.35;cx.drawImage(im,c.x*w-cw/2,c.y*h,cw,cw/2)}}
cx.globalAlpha=1;
for(const p of P){p.x+=W.vx*.06*p.s*dt+W.sw*Math.sin(tt*4+p.a)*.05*dt;
p.y+=(W.vy*.05+Math.sin(tt*2+p.a)*.02+W.sw*Math.cos(tt*4+p.a)*.04)*dt*p.s+(Math.random()-.5)*W.j*.004*(dt?1:0);
if(conf)p.y+=.12*dt;
if(p.x>1.05)p.x=-.05;if(p.x<-.05)p.x=1.05;if(p.y>1.05)p.y=-.05;if(p.y<-.05)p.y=1.05;
if(W.vx>5){cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=3;cx.beginPath();cx.moveTo(p.x*w,p.y*h);cx.lineTo(p.x*w-90*p.s,p.y*h);cx.stroke()}
const im=IMG[p.im];if(!ok(im))continue;const lw=Math.min(w,h)*.06*p.s+14;
cx.save();cx.translate(p.x*w,p.y*h);cx.rotate(p.a+tt*(1+W.sw));cx.globalAlpha=.92;cx.drawImage(im,-lw/2,-lw/4,lw,lw/2);cx.restore()}
cx.globalAlpha=1;if(K==='hide')drawBirds()}
function drawBirds(){const bw=Math.min(w,h)*.24;
for(let i=0;i<9;i++){const sz=bw*(.75+.12*(i%4)),x=w*(1.15-((tt*.18+i*.115)%1.45)),y=h*(.1+(i%4)*.12+.03*Math.sin(tt*2+i));
const im=IMG['bird_'+(Math.sin(tt*14+i*1.7)>0?1:2)];if(!ok(im))continue;
cx.save();cx.translate(x,y);cx.rotate(.08*Math.sin(tt*3+i));cx.drawImage(im,-sz/2,-sz*.38,sz,sz*.767);cx.restore()}}
requestAnimationFrame(frame);

/* ---------- 놀이 진행 ---------- */
const S={round:0,total:4,mode:'mix',safety:true,phase:'',end:0,paused:false,pa:0,last:'',bus:null,t0:0};
const cap=(i,t)=>{$('#ci').textContent=i;$('#cap').textContent=t};
const fairy=(show,mood)=>{fa.classList.toggle('show',show);if(mood){fa.dataset.mood=mood;$('#fimg').src='assets/fairy_'+mood+'.png'}};
function setPhase(p,sec){S.phase=p;S.end=now()+sec*1000;S.t0=now()}
function tickPhase(){if(S.paused||!S.phase||now()<S.end)return;const p=S.phase;S.phase='';({intro:startRound,fly:trigger,sit:express,express:startRound})[p]()}
function dots(){$('#dots').innerHTML=Array.from({length:S.total},(_,i)=>`<i class="${i<S.round-1?'d':''}"></i>`).join('')}
function show(id){document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('on',e.id===id))}
function cleanup(){S.phase='';S.paused=false;document.body.classList.remove('paused');$('#bp').textContent='⏸ 일시정지';
if(S.bus){try{S.bus.disconnect()}catch(e){}S.bus=null}if(AC){stopWind();AC.resume()}}
function startGame(){cleanup();initAudio();
S.pm=document.querySelector('[name=pm]:checked').value;S.total=+$('#rd').value;if(S.pm==='p'){S.blocks=readBlocks();if(!S.blocks.length){addBlock();S.blocks=readBlocks()}S.total=S.blocks.length}S.pool=[...document.querySelectorAll('[name=wk]:checked')].map(e=>e.value);if(!S.pool.length)S.pool=Object.keys(SC);S.mode=document.querySelector('[name=md]:checked').value;S.safety=$('#sf').checked;
S.round=0;conf=false;$('#end').style.display='none';$('#hud').style.display='flex';$('#cap').style.display='';vis(null);show('play');
if(S.safety){fairy(true,'idle');cap('🤝',SAFE);setPhase('intro',6)}else startRound()}
function startRound(){endFx();S.round++;if(S.round>S.total)return finish();
dots();fairy(false);vis(null);cap('🪁','바람을 타고 날아요~');startWind();setPhase('fly',S.pm==='p'?S.blocks[S.round-1].fly:R(5,10))}
function trigger(fk){stopWind();let keys=S.pool.filter(k=>k!==S.last);if(!keys.length)keys=S.pool;const key=S.last=fk||(S.pm==='p'?S.blocks[S.round-1].k:keys[Math.random()*keys.length|0]),c=SC[key];
const type=S.mode==='mix'?(Math.random()<.5?'sound':'fairy'):S.mode;S.cur=key;S.type=type;
fairy(type==='fairy',c.mood);vis(key);cap(c.i,NM[key]);const sp=!fk&&S.pm==='p'?S.blocks[S.round-1]:null,tot=sp?sp.dur:3+R(8,12),sit=Math.min(3,tot);S.exD=tot-sit;fx(key,tot);setPhase('sit',sit)}
function express(){const c=SC[S.cur];fairy(false);
cap(c.i,NM[S.cur]);
if(S.exD<=.2)return startRound();setPhase('express',S.exD)}
function finish(){endFx();stopWind(true);vis(null);conf=true;fairy(S.mode!=='sound','cheer');cap('🎉','');
$('#hud').style.display='none';$('#end').style.display='flex';dots();$('#dots').innerHTML=Array.from({length:S.total},()=>'<i class="d"></i>').join('')}
function skip(){if(S.round>S.total)return;
if(S.bus){try{S.bus.disconnect()}catch(e){}}stopWind();S.phase='';startRound()}
document.querySelectorAll('[name=wk]').forEach(e=>e.onchange=()=>{if(!document.querySelector('[name=wk]:checked'))e.checked=true});
$('#rd').oninput=()=>{$('#rv').textContent=$('#rd').value};
$('#aig').onclick=genWind;
if(typeof claude==='undefined')$('#aifs').style.display='none';
function mkOpt(k){const o=document.createElement('option');o.value=k;o.textContent=SC[k].i+' '+NM[k];return o}
function numLbl(t,v,mn,mx){const l=document.createElement('label'),i=document.createElement('input');i.type='number';i.min=mn;i.max=mx;i.value=v;i.setAttribute('aria-label',t);l.append(t+' ',i,' 초');return l}
function renum(){[...$('#bl').children].forEach((r,i)=>r.firstChild.textContent=(i+1)+'.')}
function addBlock(k='breeze',fly=7,dur=8){const r=document.createElement('div');r.className='blk';
const n=document.createElement('b'),sel=document.createElement('select');Object.keys(SC).forEach(x=>sel.append(mkOpt(x)));sel.value=k;sel.setAttribute('aria-label','바람 종류');
const bt=(t,f,al)=>{const b=document.createElement('button');b.type='button';b.className='bb';b.textContent=t;b.setAttribute('aria-label',al);b.onclick=f;return b};
r.append(n,sel,numLbl('일반 바람',fly,1,60),numLbl('상황 소리',dur,2,60),
bt('▲',()=>{if(r.previousElementSibling)r.parentNode.insertBefore(r,r.previousElementSibling);renum()},'위로'),
bt('▼',()=>{if(r.nextElementSibling)r.parentNode.insertBefore(r.nextElementSibling,r);renum()},'아래로'),
bt('✕',()=>{r.remove();renum()},'삭제'));$('#bl').append(r);renum()}
function readBlocks(){return [...$('#bl').children].map(r=>{const[f,d]=r.querySelectorAll('input');return{k:r.querySelector('select').value,fly:clp(f.value,1,60,7),dur:clp(d.value,2,60,8)}})}
function setPm(){const p=document.querySelector('[name=pm]:checked').value;document.body.classList.toggle('mode-p',p==='p');document.body.classList.toggle('mode-r',p==='r');$('#pmh').textContent=p==='p'?'바람 순서와 시간을 블록으로 미리 정해요.':'고른 바람이 무작위 순서로 나와요.'}
document.querySelectorAll('[name=pm]').forEach(e=>e.onchange=setPm);
$('#ab').onclick=()=>addBlock();
['breeze','whirl','gust','calm'].forEach(k=>addBlock(k,7,8));
const clp=(v,a,b,d)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};
function hudGo(k){if(S.paused||!S.phase||S.phase==='intro')return;if(S.bus){try{S.bus.disconnect()}catch(e){}}S.phase='';trigger(k)}
function addWind(o){if(!o||typeof o!=='object')return null;
const mo=['float','spin','shake','fall','stuck','hide'],m=mo.includes(o.motion)?o.motion:'float';
const L=(Array.isArray(o.layers)?o.layers:[]).slice(0,12).map(l=>{if(!l)return null;const t=clp(l.t,0,4,0),d=clp(l.d,.05,3,.5),pk=clp(l.pk,.03,.3,.15),f0=clp(l.f0,80,6000,800),f1=clp(l.f1,80,6000,f0);
if(l.k==='n')return{k:'n',type:['lowpass','bandpass','highpass'].includes(l.type)?l.type:'bandpass',f0,f1,f2:clp(l.f2,80,6000,f1),q:clp(l.q,.5,10,1),t,d,pk};
if(l.k==='t')return{k:'t',wave:['sine','triangle','sawtooth','square'].includes(l.wave)?l.wave:'sine',f0,f1,t,d,pk};return null}).filter(Boolean);
const name=String(o.name||'').trim().slice(0,8);if(L.length<2||!name)return null;
const icon=[...String(o.icon||'🌬️')].slice(0,2).join(''),key='ai'+Date.now(),sr=clp(o.strength,0,7,3);
const dur=Math.min(5.5,Math.max(...L.map(l=>l.t+l.d))+.4);
NM[key]=name;SC[key]={i:icon,mood:m==='shake'?'surprised':(m==='spin'||m==='stuck')?'playful':'idle',s:'',v:{vx:1+sr,vy:m==='fall'?.8:0,sw:m==='spin'?3:0,j:m==='shake'?1:m==='stuck'?2:0},k:m,layers:L,dur};
const lb=document.createElement('label');lb.className='chip';const inp=document.createElement('input');inp.type='checkbox';inp.name='wk';inp.value=key;inp.checked=true;
inp.onchange=()=>{if(!document.querySelector('[name=wk]:checked'))inp.checked=true};
const sp=document.createElement('span');sp.textContent=icon+' '+name;lb.append(inp,sp);$('#wr').append(lb);
const hb=document.createElement('button');hb.textContent=icon;hb.title=name+' 불기';hb.setAttribute('aria-label',name+' 불기');hb.onclick=()=>hudGo(key);$('#hw').append(hb);document.querySelectorAll('.blk select').forEach(s=>s.append(mkOpt(key)));
return key}
async function genWind(){const btn=$('#aig'),st=$('#ais');let sm=null;
try{sm=await claude.use('sample')}catch(e){}
if(!sm){st.textContent='이 화면에서는 AI 바람을 만들 수 없어요.';return}
btn.disabled=true;st.textContent='AI가 새 바람을 만드는 중이에요…';
const theme=$('#aiq').value.trim(),have=Object.values(NM).join(', ');
const q=`유아(만 3~5세)가 연이 되어 몸으로 표현하는 놀이에 쓸 '새로운 바람 상황' 1개를 만들어 주세요. 이미 있는 바람: ${have}. 주제: ${theme||'자유(기존과 다른 것)'}.\n[5세 유아 수준 규칙] 5세 아이가 이름만 들어도 바로 이해하고 몸으로 따라 할 수 있는 쉽고 구체적인 바람이어야 해요. 이름은 2~6자의 쉬운 우리말(예: 살랑바람, 꽃잎바람, 눈송이바람). 무섭거나 위험한 것(태풍, 폭풍, 번개, 재난)과 어려운 개념(기압, 계절풍 등)은 절대 쓰지 마세요. 연의 움직임은 흔들기, 빙글빙글 돌기, 내려앉기, 숨기처럼 한 가지 동작으로 표현할 수 있어야 하고, 소리는 부드럽고 친근해야 해요.\nJSON 객체 한 개만 출력하세요: {"name":"2~8자 한글 이름","icon":"이모지 1개","motion":"float|spin|shake|fall|stuck|hide 중 하나(연의 움직임)","strength":0~9(바람 세기),"layers":[효과음 레이어 4~10개]}\n레이어는 소음 {"k":"n","type":"lowpass|bandpass|highpass","f0":Hz,"f1":Hz,"f2":Hz,"q":0.5~10,"t":시작초0~4,"d":길이초0.05~3,"pk":0.03~0.4} 또는 음 {"k":"t","wave":"sine|triangle|sawtooth|square","f0":Hz,"f1":Hz,"t":시작초,"d":길이초,"pk":세기}. 주파수는 80~6000Hz. 이 바람의 소리 특징이 귀로 구분되도록 구성하고, 아이가 놀라지 않게 너무 크지 않게 하세요.`;
try{const o=await sm.json(q,{modelTier:'quick',cache:false});const key=addWind(o);if(!key)throw 0;
st.textContent='새 바람이 추가됐어요! 소리를 미리 들려드려요.';initAudio();fx(key)}
catch(e){st.textContent=(e&&e.code==='not_granted')?'AI 사용이 허락되지 않았어요.':'새 바람을 만들지 못했어요. 다시 눌러 주세요.'}
btn.disabled=false}
document.querySelectorAll('#hw button').forEach(b=>b.onclick=()=>{if(S.paused||!S.phase||S.phase==='intro')return;if(S.bus){try{S.bus.disconnect()}catch(e){}}S.phase='';trigger(b.dataset.k)});
$('#go').onclick=startGame;$('#again').onclick=startGame;
$('#back').onclick=()=>{cleanup();conf=false;show('setup')};
$('#bx').onclick=$('#back').onclick;
$('#bs').onclick=()=>{if(S.phase==='fly'&&!S.paused)S.end=now()};
$('#bn').onclick=skip;
$('#bp').onclick=()=>{if(!S.paused){S.paused=true;S.pa=now();AC.suspend()}
else{S.end+=now()-S.pa;S.paused=false;AC.resume()}
document.body.classList.toggle('paused',S.paused);$('#bp').textContent=S.paused?'▶ 계속하기':'⏸ 일시정지'};
