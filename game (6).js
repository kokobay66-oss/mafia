import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,doc,setDoc,addDoc,updateDoc,collection,getDocs,onSnapshot,query,orderBy,limit,increment,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import * as V from "./voice.js?v=12";
import * as Rules from "./rules.js?v=2";

const db=getFirestore(getApp());
const R={mafia:['مافيا','🔪'],doctor:['الطبيب','💉'],detective:['المحقق','🕵️'],sorcerer:['الساحر','🧙'],sniper:['القناص','🎯'],joker:['الجوكر','🃏'],citizen:['مواطن','🙂'],avenger:['المنتقم','🗡️'],godfather:['العرّاب','🎩'],bomber:['المفجّر','💣'],silencer:['الكاتم','🤐'],soldier:['الجندي','🪖'],mayor:['العمدة','🎖️'],killer:['السفّاح','🪓'],survivor:['الناجي','🍀']};
const WT={mafia:['🔪','فازت المافيا'],citizens:['🎉','فاز المواطنون'],joker:['🃏','فاز الجوكر'],killer:['🪓','فاز السفّاح']};
const CARDS=['mafia','doctor','detective','citizen','sorcerer','mayor','soldier','avenger','joker','godfather','survivor','silencer','bomber','killer'];
const T={pre:10,reveal:5,night:15,dawn:5,talk:40,disc:30,vote:15,vres:6,end:25};
const PH={pre:'اختيار البطاقة',reveal:'كشف الأدوار',night:'الليل',dawn:'الفجر',talk:'وقت الكلام',disc:'النقاش المفتوح',vote:'التصويت',vres:'نتيجة التصويت',end:'النهاية'};
const PR={mafia:'🔪 اضغط على اللاعب اللي تبون تقتلونه',doctor:'💉 اضغط على اللاعب اللي تبي تحميه',detective:'🕵️ اضغط على اللاعب اللي تشك فيه',killer:'🪓 اضغط على اللاعب اللي تبي تقتله، أنت ضد الكل',sniper:'🎯 رصاصة وحدة بس. اضغط على اللاعب اللي تبي تطلق عليه، أو لا تضغط وتحتفظ بها'};
let X,C=null,room=null,players=[],me='',un=[],timer=null,iv=null,endAt=0,lastPt=-1,leaveFn=null,ren=null,dis=null;
let myRole=null,acts=[],votes=[],sx='',sdone='',picked=null,pickedM=null,H=null;
let rec=null;const fnd=new Set(),svd=new Set(),hit=new Set();
let myClaim=null,pending=null,lastCk='',gchat=[],frs={},frLoad=false;const used=new Set();
const $=i=>document.getElementById(i);
const esc=s=>X.esc(s);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickTop=a=>{const c={};a.forEach(t=>c[t]=(c[t]||0)+1);const m=Math.max(...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===m);return top[Math.floor(Math.random()*top.length)]};
export function init(c){X=c;CARDS.forEach(r=>{new Image().src='card-'+r+'.jpg?v=2'})}
export const closed=rm=>!!rm&&rm.ph==='end'&&dis===rm.g;
export function stop(){un.forEach(f=>f());un=[];clearTimeout(timer);clearInterval(iv);timer=iv=null;C=null;room=null;H=null;myRole=null;acts=[];votes=[];sx='';sdone='';picked=null;pickedM=null;lastPt=-1;myClaim=null;pending=null;lastCk='';gchat=[];frs={};frLoad=false;const f=document.getElementById('fl');if(f)f.remove()}

/* ===== شات المشاهدين (الميتين): رسائل تطير فوق 7 ثواني ===== */
function fly(m){
  if(!$('flcss')){
    const s=document.createElement('style');s.id='flcss';
    s.textContent='#fl{position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden}.fm{position:absolute;bottom:250px;background:#000;color:#fff;padding:6px 12px;border-radius:14px;font-size:14px;max-width:70%;animation:fup 5s linear forwards}@keyframes fup{0%{transform:translateY(0);opacity:1}85%{opacity:1}100%{transform:translateY(-60vh);opacity:0}}';
    document.head.appendChild(s);
  }
  let b=$('fl');if(!b){b=document.createElement('div');b.id='fl';document.body.appendChild(b)}
  const d=document.createElement('div');d.className='fm';d.style.left=(5+Math.random()*40)+'%';
  d.innerHTML='<b>'+esc(m.name)+'</b> '+esc(m.text);
  b.appendChild(d);setTimeout(()=>d.remove(),5000);
}
async function gsend(){
  const el=$('gi'),t=el?el.value.trim():'';
  if(!t||!room)return;
  el.value='';
  const d=!al(me);
  try{await addDoc(collection(db,'rooms',C,'chat'),{from:me,name:X.prof.name,text:t,at:serverTimestamp(),...(d?{dead:true,g:room.g}:{})})}catch(e){X.toast('مشكلة: '+e.code)}
}
const gmsgs=()=>{const l=gchat.filter(m=>!m.dead).slice(-30);return l.length?l.map(m=>'<div class="rmsg'+(m.from===me?' mine':'')+'"><b>'+esc(m.name)+'</b> '+esc(m.text)+'</div>').join(''):'<div class="rmsg" style="opacity:.6">دردشة اللعبة...</div>'};
const paintChat=()=>{const el=$('grm');if(!el)return;el.innerHTML=gmsgs();el.scrollTop=el.scrollHeight};

/* بطاقات: تُستخدم في أول 5 ثواني وتضمن الدور */
function consume(){
  if(!room||!myRole||!myClaim||myClaim.g!==room.g||myRole.g!==room.g||myRole.role!==myClaim.role||used.has(room.g))return;
  used.add(room.g);
  const p=X.prof,cards={...(p.cards||{})};
  if((cards[myClaim.role]||0)>0){cards[myClaim.role]--;p.cards=cards;updateDoc(doc(db,'users',me),{cards}).catch(()=>{})}
}
function cardUse(r){
  if(!room||room.ph!=='pre'||(myClaim&&myClaim.g===room.g)||pending)return;
  if(((room.cnt||{})[r]||0)>=((room.slots||{})[r]||0)){X.toast('خلصت '+R[r][0]+'، اختر كرت ثاني');return}
  pending=r;
  put('acts',{k:'c',ro:r,t:''});
  X.toast('⏳ جاري تأكيد البطاقة...');
}
/* رد المضيف على طلب البطاقة (يوصل لك أنت بس) */
function claimReply(){
  const c=myRole&&myRole.claim;
  if(!c||!room||myRole.g!==room.g)return;
  const k=c.role+'|'+c.ok;
  if(k===lastCk)return;
  lastCk=k;
  if(c.ok){myClaim={g:room.g,role:c.role};pending=null;X.toast('✅ ضمنت دور '+R[c.role][0])}
  else if(pending===c.role){pending=null;X.toast('❌ خلصت '+R[c.role][0]+'، دورك كرت ثاني')}
}
function cardSheet(){
  const have=X.prof.cards||{},pool=room.pool||[],done=!!(myClaim&&myClaim.g===room.g);
  const can=room.ph==='pre'&&!done&&!pending;
  const list=Object.keys(have).filter(r=>have[r]>0&&R[r]&&r!=='citizen');
  const o=document.createElement('div');o.className='ov';
  const full=r=>((room.cnt||{})[r]||0)>=((room.slots||{})[r]||0);
  o.innerHTML='<div class="sh"><div class="shh"><b>🃏 بطاقاتك</b><button class="mini" id="cx">✕</button></div><p class="c" style="font-size:12px">البطاقة تُستخدم في أول 10 ثواني من اللعبة وتضمن لك الدور. اللي يسبق يحجز، وإذا خلص الدور تختار كرت ثاني</p>'+(room.ph!=='pre'?'<p class="c" style="font-size:12px;color:#e0475b">انتهى وقت استخدام البطاقات في هذي اللعبة</p>':'')+
    (list.length?list.map(r=>{const inPool=pool.includes(r),fl=inPool&&full(r);return '<div class="fr"><div class="fi">'+R[r][1]+' '+R[r][0]+' × '+have[r]+(inPool?(fl?' <small style="color:#e0475b">(خلصت)</small>':''):' <small>(مو موجود في هذي الغرفة)</small>')+'</div><button class="mini ok" data-r="'+r+'"'+(can&&inPool&&!fl?'':' disabled')+'>استخدام</button></div>'}).join(''):'<p class="c">ما عندك بطاقات. اشتر من المتجر 🛒</p>')+'</div>';
  document.body.appendChild(o);
  o.onclick=e=>{if(e.target===o||e.target.id==='cx')o.remove()};
  o.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{cardUse(b.dataset.r);o.remove();draw()});
}

/* شكل المقاعد: رقم كبير + اسم + جنس */
function gcss(){
  if($('gcss'))return;
  const s=document.createElement('style');s.id='gcss';
  s.textContent='.mini:disabled{opacity:.4;pointer-events:none}.gs .col{width:76px}.gs .seat{width:60px;height:60px;border:3px solid #35e0b0;box-shadow:0 0 12px #35e0b099}.gs .seat.me{border-color:#ffd24c;box-shadow:0 0 12px #ffd24c99}.gs .seat.dead{border-color:#777;box-shadow:none}.gs .seat.sel{border-color:#e0475b}'+
  '.gs .seat.sel::before{content:"✓";position:absolute;inset:0;border-radius:50%;background:rgba(224,71,91,.6);color:#fff;font-size:32px;display:flex;align-items:center;justify-content:center;z-index:3}'+
  '.gs .pl{display:flex;align-items:center;gap:3px;margin-top:6px;width:76px;background:rgba(0,0,0,.5);border-radius:12px;padding:1px 5px}'+
  '.gs .pl .nv{flex:1;min-width:0;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}'+
  '.gs .gd{flex:none;width:14px;height:14px;line-height:14px;border-radius:50%;font-size:10px;text-align:center;font-style:normal;color:#fff}.gs .gd.m{background:#4f9bff}.gs .gd.f{background:#ff6fb5}'+
  '.gs .nn{font-size:24px;font-weight:900;font-style:italic;color:#fff;text-shadow:0 2px 4px #000;line-height:1}'+
  '.gs .bdg{position:absolute;top:-6px;left:-6px;width:22px;height:22px;border-radius:50%;background:#d6283d;font-size:12px;line-height:22px;text-align:center;z-index:4}'+
  '.gs .kl{position:absolute;bottom:-5px;left:-5px;font-size:20px;z-index:4}.gs .seat.selm::before{content:"🤐";position:absolute;inset:0;border-radius:50%;background:rgba(80,30,120,.6);font-size:26px;display:flex;align-items:center;justify-content:center;z-index:3}';
  s.textContent+='.gdock{position:fixed;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;z-index:30}.gdock .rm{height:84px}'+
  '.rso{position:fixed;left:14px;right:14px;top:50%;transform:translateY(-50%);max-width:420px;margin:0 auto;z-index:60;max-height:54vh;overflow-y:auto;text-align:center;color:#fff;padding:12px 0 14px;background:rgba(14,12,30,.95);border-radius:24px;box-shadow:0 10px 40px rgba(0,0,0,.65)}'+
  '.rsh{font-size:34px;font-weight:900;margin:0 0 2px;text-shadow:0 4px 14px #0008}.rsh.win{color:#ffd24c}.rsh.lose{color:#c9ccff}'+
  '.rsl{margin:8px 10px 10px;border-radius:16px!important;background:rgba(214,218,255,.95);color:#1d1a2b;border-radius:18px 18px 0 0;overflow:hidden}'+
  '.rsr{display:flex;align-items:center;gap:6px;padding:5px 10px;direction:ltr;background:rgba(228,231,255,.97)}.rsr.b{background:rgba(206,210,250,.97)}.rsr.d{opacity:.8}'+
  '.rsr img,.rsr .ph{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #8f95d8;flex:none;background:#99a}'+
  '.rsn{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;background:#f3d9a6;border-radius:14px;padding:3px 8px;font-size:12px;font-weight:700;unicode-bidi:plaintext}'+
  '.rsn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:78px}.rsn.f{background:#cfd2f7}'+
  '.rsx{font-size:20px;font-weight:900;font-style:italic;color:#4a52b8;min-width:26px;text-align:center}'+
  '.rsi{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none;box-shadow:0 0 8px rgba(0,0,0,.25)}'+
  '.rsf{width:32px;height:32px;border-radius:50%;border:0;background:#7f86e0;color:#fff;font-size:15px;padding:0;margin:0;flex:none;cursor:pointer}.rsf:disabled{opacity:.55}'+
  '.rsb{display:block;width:58%;margin:0 auto;background:linear-gradient(#ffc93c,#ff9d00);color:#fff;font-size:16px;padding:10px;border-radius:30px;box-shadow:0 0 16px #ffb30088}';
  document.head.appendChild(s);
}

/* شاشة النتيجة بعد اللعبة */
const RI={mafia:['🔪','#e0334c'],doctor:['💉','#2fbf71'],detective:['🔍','#f5a623'],citizen:['👤','#2a8cf0'],sorcerer:['🧙','#8e5cf0'],sniper:['🎯','#c0392b'],joker:['🃏','#e0a800'],godfather:['🎩','#7a1020'],bomber:['💣','#d4411e'],silencer:['🤐','#9b2335'],soldier:['🪖','#4b7a3a'],mayor:['🎖️','#2a6fb0'],killer:['🪓','#5b2a86'],survivor:['🍀','#2c8c5a']};
async function loadFr(){
  if(frLoad)return;frLoad=true;
  try{const s=await getDocs(collection(db,'users',me,'friends'));s.docs.forEach(d=>{frs[d.id]=d.data().status})}catch(e){}
  if(room&&room.ph==='end')draw();
}
async function fadd(u){
  const st=frs[u];
  try{
    if(st==='received'){
      await setDoc(doc(db,'users',me,'friends',u),{status:'friends',at:serverTimestamp()});
      await setDoc(doc(db,'users',u,'friends',me),{status:'friends',at:serverTimestamp()});
      frs[u]='friends';
    }else if(!st){
      await setDoc(doc(db,'users',me,'friends',u),{status:'sent',at:serverTimestamp()});
      await setDoc(doc(db,'users',u,'friends',me),{status:'received',at:serverTimestamp()});
      frs[u]='sent';X.toast('انرسل طلب الصداقة ✅');
    }
  }catch(e){X.toast('مشكلة: '+e.code)}
  draw();
}
function endPanel(){
  const f=room.fin||{},w=room.win,r=myRole&&myRole.role;
  const won=!!r&&Rules.didWin(r,w,al(me));
  const sub=(WT[w]||WT.citizens)[1];
  const ids=Object.keys(f).sort((a,b)=>room.sm[a]-room.sm[b]);
  const rows=ids.map((u,i)=>{
    const p=players.find(x=>x.id===u),g=(room.gd||{})[u],ri=RI[f[u]]||RI.citizen,st=frs[u];
    const gdi=g?'<i class="gd '+g+'">'+(g==='m'?'♂':'♀')+'</i>':'';
    const btn=u===me?'':'<button class="rsf" data-f="'+u+'"'+(st==='friends'||st==='sent'?' disabled':'')+'>'+(st==='friends'?'✔':st==='sent'?'⏳':'➕')+'</button>';
    return '<div class="rsr'+(i%2?' b':'')+(al(u)?'':' d')+'">'+(p?'<img src="'+esc(p.photo)+'" alt="">':'<span class="ph"></span>')+'<div class="rsn'+(u===me?' f':'')+'"><span>'+nm(u)+'</span>'+gdi+'</div><b class="rsx">'+no(u)+'</b><span class="rsi" style="background:'+ri[1]+'">'+ri[0]+'</span>'+btn+'</div>';
  }).join('');
  return '<div class="rso"><div class="rsh '+(won?'win':'lose')+'">'+(won?'فوز':'خسارة')+'</div><p style="color:#dde;margin:0 0 6px">'+sub+'</p><div class="rsl">'+rows+'</div><button class="btn rsb" id="xe">مواصلة اللعب</button></div>';
}

/* ===== المضيف: يدير اللعبة ===== */
export async function start(code,pl,rm){
  try{
    const sorted=pl.slice().sort((a,b)=>a.seat-b.seat),ids=sorted.map(p=>p.id),n=ids.length,G=Date.now();
    const rs=Rules.compose(n,rm);
    const sm={},nm={},gd={};sorted.forEach(p=>{sm[p.id]=p.seat;nm[p.id]=p.name;gd[p.id]=p.gender||''});
    H={C:code,G,ids,rs,roles:{},mafia:[],steps:[],sm,alive:ids.slice(),rd:1,st:0,slots:{},cl:{},cnt:{},rej:{},pot:{kill:true,revive:true},snp:true,sUsed:{},order:[],spi:0,pt:0,ph:'pre',skipPt:-1};
    rs.forEach(r=>{H.slots[r]=(H.slots[r]||0)+1});
    await Promise.all(ids.map(u=>setDoc(doc(db,'rooms',code,'roles',u),{role:null,team:[],pot:null,g:G})));
    await go({status:'playing',ph:'pre',g:G,sm,nm,gd,pool:[...new Set(rs)],slots:H.slots,cnt:{},steps:[],alive:ids,rd:1,st:0,msg:null,vout:null,win:null,fin:null,spk:null},T.pre);
  }catch(e){X.toast('مشكلة: '+(e.code||e.message))}
}
async function assign(){
  const ids=H.ids,left=H.rs.slice(),roles={};
  Object.keys(H.cl).forEach(u=>{
    const r=H.cl[u],i=left.indexOf(r);
    if(i>=0&&ids.includes(u)){roles[u]=r;left.splice(i,1)}
  });
  shuffle(left);
  ids.filter(u=>!roles[u]).forEach((u,i)=>{roles[u]=left[i]});
  const mafia=ids.filter(u=>Rules.isMaf(roles[u])),steps=Rules.STEPS.filter(gp=>H.rs.some(r=>Rules.grp(r)===gp));
  H.roles=roles;H.mafia=mafia;H.steps=steps;
  await Promise.all(ids.map(u=>setDoc(doc(db,'rooms',H.C,'roles',u),{role:roles[u],team:Rules.isMaf(roles[u])?mafia:[],pot:roles[u]==='sorcerer'?{kill:true,revive:true}:null,g:H.G})));
  await go({ph:'reveal',steps},T.reveal);
}
/* حالة المضيف تنحفظ بجهازه: لو طلع ورجع يكمل اللعبة من حيث وقفت */
function saveH(secs){try{localStorage.setItem('mj_H',JSON.stringify({H,endAt:Date.now()+secs*1000+600}))}catch(e){}}
function restoreH(code,rm){
  try{
    const sv=JSON.parse(localStorage.getItem('mj_H')||'null');
    if(!sv||!sv.H||sv.H.C!==code||sv.H.G!==rm.g||sv.H.pt!==rm.pt)return false;
    H=sv.H;clearTimeout(timer);
    timer=setTimeout(()=>next().catch(e=>X.toast('مشكلة: '+(e.code||e.message))),Math.max(600,sv.endAt-Date.now()));
    X.toast('رجعت تدير اللعبة ✅');
    return true;
  }catch(e){return false}
}
async function go(p,secs){
  H.pt++;H.ph=p.ph;clearTimeout(timer);
  await updateDoc(doc(db,'rooms',H.C),{...p,pt:H.pt,dur:secs});
  saveH(secs);
  timer=setTimeout(()=>next().catch(e=>X.toast('مشكلة: '+(e.code||e.message))),secs*1000+600);
}
async function next(){
  const p=H.ph;
  if(p==='pre')return assign();
  if(p==='reveal')return newNight();
  if(p==='night')return endStep();
  if(p==='dawn')return startTalk();
  if(p==='talk')return nextSpeaker();
  if(p==='disc')return go({ph:'vote',spk:null,mute:null},T.vote);
  if(p==='vote')return tally();
  if(p==='vres'){H.rd++;return newNight()}
  if(p==='end'){try{localStorage.removeItem('mj_H')}catch(e){}return updateDoc(doc(db,'rooms',H.C),{status:'lobby',ph:null,dur:0})}
}
const finish=(w,x)=>go({ph:'end',win:w,fin:H.roles,alive:H.alive,spk:null,mute:null,...x},T.end);
const nightStep=st=>{H.st=st;return go({ph:'night',st,rd:H.rd,mute:null,spk:null},T.night)};
const newNight=()=>nightStep(0);
async function endStep(){
  const rd=H.rd,rr=u=>doc(db,'rooms',H.C,'roles',u);
  const as={};
  H.steps.forEach(gp=>{
    as[gp]=acts.filter(a=>a.g===H.G&&a.k==='n'&&a.r===rd&&Rules.grp(a.ro)===gp&&H.alive.includes(a.id)&&Rules.grp(H.roles[a.id])===gp);
  });
  const o=Rules.nightResolve({alive:H.alive,roles:H.roles,pot:H.pot,snp:H.snp,sUsed:H.sUsed},as);
  H.pot=o.pot;H.snp=o.snpLeft;H.sUsed=o.sUsed;
  if(o.det)await updateDoc(rr(o.det.id),{res:{r:rd,t:o.det.t,m:o.det.m}});
  if(o.sorc)await updateDoc(rr(o.sorc.id),{pot:o.sorc.pot});
  if(o.snp)await updateDoc(rr(o.snp.id),o.snp.ok?{bul:false,hit:{r:rd}}:{bul:false});
  if(o.sv)await updateDoc(rr(o.sv.id),{sv:{r:rd,v:o.sv.v}});
  H.alive=H.alive.filter(u=>!o.dead.includes(u));
  const w=Rules.winner(H.alive,H.roles);
  if(w)return finish(w,{msg:o.msg});
  return go({ph:'dawn',alive:H.alive,msg:o.msg,mute:o.mute||null,spk:null},T.dawn);
}
function startTalk(){H.order=H.alive.slice().sort((a,b)=>H.sm[a]-H.sm[b]);H.spi=-1;return nextSpeaker()}
function nextSpeaker(){
  H.spi++;
  if(H.spi<H.order.length)return go({ph:'talk',spk:H.order[H.spi]},T.talk);
  return go({ph:'disc',spk:null},T.disc);
}
function hostClaims(){
  if(!H||H.ph!=='pre')return;
  const tm=a=>a.at&&a.at.toMillis?a.at.toMillis():Date.now();
  const cs=acts.filter(a=>a.g===H.G&&a.k==='c'&&a.ro&&a.ro!=='citizen'&&H.ids.includes(a.id)).sort((a,b)=>tm(a)-tm(b));
  let ch=false;
  cs.forEach(a=>{
    if(H.cl[a.id]!==undefined||H.rej[a.id+'|'+a.ro])return;
    const sl=H.slots[a.ro]||0,rr=doc(db,'rooms',H.C,'roles',a.id);
    if(sl>0&&(H.cnt[a.ro]||0)<sl){H.cl[a.id]=a.ro;H.cnt[a.ro]=(H.cnt[a.ro]||0)+1;ch=true;updateDoc(rr,{claim:{role:a.ro,ok:true}}).catch(()=>{})}
    else{H.rej[a.id+'|'+a.ro]=1;updateDoc(rr,{claim:{role:a.ro,ok:false}}).catch(()=>{})}
  });
  if(ch)updateDoc(doc(db,'rooms',H.C),{cnt:{...H.cnt}}).catch(()=>{});
}
function hostSkip(){
  if(!H||H.ph!=='talk'||H.skipPt===H.pt)return;
  const u=H.order[H.spi];
  if(acts.some(a=>a.id===u&&a.k==='s'&&a.g===H.G&&a.r===H.rd)){H.skipPt=H.pt;clearTimeout(timer);nextSpeaker().catch(()=>{})}
}
async function tally(){
  const t=Rules.tallyVotes(H.alive,H.roles,votes.filter(v=>v.g===H.G&&v.r===H.rd));
  const out=t.out,bomb=t.bomb;
  if(out)H.alive=H.alive.filter(u=>u!==out);
  if(bomb)H.alive=H.alive.filter(u=>u!==bomb);
  const vout=out?{u:out,role:H.roles[out],bomb:bomb?{u:bomb,role:H.roles[bomb]}:null}:null,w=Rules.winner(H.alive,H.roles);
  if(out&&H.roles[out]==='joker')return finish('joker',{vout});
  if(w)return finish(w,{vout});
  return go({ph:'vres',alive:H.alive,vout,spk:null},T.vres);
}

/* ===== كل اللاعبين: العرض والأفعال ===== */
let rcv=-1;
function watch(){
  if(!room||!C||room.status!=='playing'||!room.dur)return;
  if(Date.now()<endAt+30000||rcv===room.pt)return;
  const ids=Object.keys(room.sm||{}).filter(u=>u!==room.host).sort((a,b)=>room.sm[a]-room.sm[b]);
  if(!((room.host===me&&!H)||ids[0]===me))return;
  rcv=room.pt;
  updateDoc(doc(db,'rooms',C),{status:'lobby',ph:null,dur:0,host:me}).then(()=>X.toast('انتهت اللعبة لأن المضيف غاب')).catch(()=>{});
}
export function show(code,rm,pl,leave,rerender){
  gcss();
  room=rm;players=pl;leaveFn=leave;ren=rerender;
  if(C!==code){
    C=code;me=X.me.uid;
    if(rm.host===me&&!H&&rm.status==='playing')restoreH(code,rm);
    const r=(...p)=>doc(db,'rooms',code,...p),c=n=>collection(db,'rooms',code,n);
    un.push(onSnapshot(r('roles',me),s=>{
      myRole=s.exists()?s.data():null;
      if(myRole&&myRole.g&&myRole.res&&myRole.res.m)fnd.add(myRole.g+'_'+myRole.res.r);
      if(myRole&&myRole.g&&myRole.sv)svd.add(myRole.g+'_'+myRole.sv.r);
      if(myRole&&myRole.g&&myRole.hit)hit.add(myRole.g+'_'+myRole.hit.r);
      claimReply();
      consume();
      draw();
    }));
    un.push(onSnapshot(c('votes'),s=>{votes=s.docs.map(d=>({id:d.id,...d.data()}));draw()}));
    un.push(onSnapshot(query(c('chat'),orderBy('at','desc'),limit(30)),s=>{
      gchat=s.docs.map(d=>d.data()).reverse();paintChat();
      s.docChanges().forEach(ch=>{
        if(ch.type!=='added'||!room)return;
        const m=ch.doc.data();
        if(!m.dead||m.g!==room.g||al(me))return;
        if(m.at&&Date.now()-m.at.toMillis()>8000)return;
        fly(m);
      });
    }));
    if(room.host===me)un.push(onSnapshot(c('acts'),s=>{acts=s.docs.map(d=>({id:d.id,...d.data()}));hostSkip();hostClaims()}));
  }
  if(room.pt!==lastPt){lastPt=room.pt;endAt=Date.now()+(room.dur||0)*1000;sx='';sdone='';picked=null;pickedM=null}
  draw();
  if(!iv)iv=setInterval(()=>{const e=$('cd');if(e)e.textContent=left();watch()},250);
}
const left=()=>Math.max(0,Math.ceil((endAt-Date.now())/1000));
const no=u=>room.sm[u]+1;
const al=u=>!!room&&!!room.alive&&room.alive.includes(u);
const nm=u=>esc(room.nm[u]||'لاعب');
function canPick(u){
  if(!myRole||!al(u)||!al(me))return false;
  const r=myRole.role;
  const gp=Rules.grp(r);
  if(room.ph==='night'&&(room.steps||[]).includes(gp)){
    if(gp==='mafia')return !myRole.team.includes(u);
    if(gp==='killer')return u!==me;
    if(r==='doctor')return true;
    if(r==='detective')return u!==me;
    if(r==='sorcerer')return sx==='kill'&&u!==me;
    if(r==='sniper')return u!==me&&myRole.bul!==false;
  }
  return room.ph==='vote'&&u!==me;
}
async function put(col,d){
  try{await setDoc(doc(db,'rooms',C,col,me),{g:room.g,r:room.rd,...d,at:serverTimestamp()});draw()}catch(e){X.toast('مشكلة: '+e.code)}
}
function sure(msg,yes){
  const o=document.createElement('div');o.className='ov dlg';
  o.innerHTML='<div class="dg"><p>'+esc(msg)+'</p><div class="two"><button class="btn alt" id="dn">إلغاء</button><button class="btn" id="dy">تأكيد</button></div></div>';
  document.body.appendChild(o);
  o.querySelector('#dn').onclick=()=>o.remove();
  o.querySelector('#dy').onclick=()=>{o.remove();yes()};
  o.onclick=e=>{if(e.target===o)o.remove()};
}
function pick(u){
  if(!canPick(u))return;
  if(room.ph==='night'&&myRole.role==='detective'){
    sure('تتحقق من اللاعب رقم '+no(u)+' '+(room.nm[u]||'')+'؟ النتيجة تظهر لك أنت بس',()=>{picked=u;put('acts',{k:'n',ro:'detective',t:u,x:''})});
    return;
  }
  if(room.ph==='night'&&myRole.role==='silencer'){
    if(sx==='mute')pickedM=u;else picked=u;
    put('acts',{k:'n',ro:'silencer',t:picked||'',m:pickedM||'',x:''});
    return;
  }
  picked=u;
  if(room.ph==='vote')put('votes',{t:u});
  else put('acts',{k:'n',ro:myRole.role,t:u,x:myRole.role==='sorcerer'?'kill':''});
}
function seatG(i,by,vs){
  const u=by[i];
  if(!u)return '<div class="seatw"><div class="seat" style="visibility:hidden"></div><div class="sn"></div></div>';
  const p=players.find(x=>x.id===u),mine=vs.find(v=>v.id===me);
  const cls='seat full'+(u===me?' me':'')+(al(u)?'':' dead')+(room.spk===u&&room.ph==='talk'?' spk':'')+(canPick(u)?' tgt':'')+(picked===u||(mine&&mine.t===u&&room.ph==='vote')?' sel':'')+(pickedM===u?' selm':'');
  const chips=vs.filter(v=>v.t===u).map(v=>'<i>'+no(v.id)+'</i>').join('');
  const g=(room.gd||{})[u],gdi=g?'<i class="gd '+g+'">'+(g==='m'?'♂':'♀')+'</i>':'';
  const bd=myRole&&Rules.isMaf(myRole.role)&&u!==me&&(myRole.team||[]).includes(u)?'<span class="bdg">🔪</span>':'';
  return '<div class="seatw"><div class="'+cls+'" data-u="'+u+'">'+bd+(al(u)?'':'<span class="kl">💀</span>')+(p?'<img src="'+esc(p.photo)+'" alt="">':'<b>'+nm(u)[0]+'</b>')+'</div><div class="pl"><span class="nv">'+nm(u)+'</span>'+gdi+'<b class="nn">'+(i+1)+'</b></div>'+(chips?'<div class="vc">'+chips+'</div>':'')+'</div>';
}
function middle(){
  const ph=room.ph,r=myRole&&myRole.role,rl=R[r]||['...','⏳'],iAlive=al(me);
  const ghost='<div class="gcard"><div class="em">👻</div><p>أنت مشاهد، تابع بصمت</p></div>';
  if(ph==='pre'){
    const cl=myClaim&&myClaim.g===room.g?myClaim.role:null;
    return '<div class="gcard"><div class="em">🃏</div><h2>جاري توزيع الأدوار</h2><p>'+(cl?'✅ ضمنت دور '+R[cl][0]:pending?'⏳ جاري تأكيد البطاقة...':'تقدر تستخدم بطاقة من زر 🃏 تحت لتضمن دورك')+'</p></div>';
  }
  if(ph==='reveal'){
    const mates=Rules.isMaf(r)?myRole.team.filter(u=>u!==me).map(u=>'رقم '+no(u)+' '+nm(u)).join('، '):'';
    const mt=mates?'<p>شريكك: '+mates+'</p>':'';
    const HN={sniper:'عندك رصاصة وحدة بالليل. تصيب مافيا تموته، وتخطئ تموت أنت',joker:'هدفك تنطرد بالتصويت. إذا انطردت تفوز لحالك',godfather:'من المافيا. المحقق لو فحصك يشوفك مواطن',bomber:'من المافيا. لو انطردت بالتصويت، تأخذ معك واحد ممن صوّتوا ضدك',silencer:'من المافيا. كل ليلة تقدر تكتم لاعب، وما يتكلم بمايكه وقت الكلام والنقاش بكرة',soldier:'تنجو من أول ضربة ليل (مافيا أو سفّاح)، وما ينفعك ضد السم والقناص والتصويت',mayor:'صوتك يحسب بصوتين في التصويت، وما أحد يعرف',avenger:'لو انطردت بالتصويت، تأخذ معك واحد ممن صوّتوا ضدك',killer:'أنت ضد الكل. تقتل ضحية كل ليلة، وتفوز لو بقيت وحدك أو مع لاعب واحد',survivor:'تفوز لو كنت حي لما تنتهي اللعبة مع أي فريق'};
    if(CARDS.includes(r))return '<div class="gcard" style="padding:0;background:none;border:0"><img src="card-'+r+'.jpg?v=2" alt="'+rl[0]+'" style="display:block;width:100%;max-width:170px;aspect-ratio:520/743;object-fit:cover;margin:0 auto;border-radius:12px;box-shadow:0 0 18px rgba(0,0,0,.7)">'+(HN[r]?'<p style="font-size:12px;margin:6px 4px 0">'+HN[r]+'</p>':'')+mt+'</div>';
    return '<div class="gcard"><p>دورك</p><div class="em">'+rl[1]+'</div><h2>'+rl[0]+'</h2>'+(HN[r]?'<p>'+HN[r]+'</p>':'')+mt+'</div>';
  }
  if(ph==='night'){
    if(!iAlive)return ghost;
    const gp=Rules.grp(r);
    if(!['mafia','killer','doctor','detective','sorcerer','sniper'].includes(gp)||!(room.steps||[]).includes(gp))return '<div class="gcard"><div class="em">🌙</div><p>الليل... الكل يغمض عينه</p></div>';
    if(r==='sniper'&&myRole.bul===false)return '<div class="gcard"><p>🎯 استخدمت رصاصتك</p></div>';
    if(r==='silencer')return '<div class="gcard"><p>🤐 الكاتم</p><p>'+(sx==='mute'?'اضغط على اللاعب اللي تبي تكتمه':PR.mafia)+'</p>'+(picked?'<p>الضحية: رقم '+no(picked)+'</p>':'')+(pickedM?'<p>المكتوم: رقم '+no(pickedM)+'</p>':'')+'<button class="btn'+(sx==='mute'?' alt':'')+'" id="m1">🔪 الاغتيال</button><button class="btn'+(sx==='mute'?'':' alt')+'" id="m2">🤐 الكتم</button></div>';
    if(r!=='sorcerer')return '<div class="gcard"><p>'+(PR[gp]||PR.mafia)+'</p>'+(picked?'<p>اخترت: رقم '+no(picked)+'</p>':'')+'</div>';
    const pot=myRole.pot||{};
    return '<div class="gcard"><p>🧙 جرعاتك</p><p>جرعة الإحياء تنقذ ضحية المافيا الليلة (إن وجدت)</p>'+
      '<button class="btn alt" id="sk"'+(pot.kill?'':' disabled')+'>💀 جرعة القتل</button><button class="btn alt" id="sr"'+(pot.revive?'':' disabled')+'>💚 جرعة الإحياء</button><button class="btn ghost" id="ss">إبقاء الجرعتين</button>'+
      (sx==='kill'?'<p>اضغط على اللاعب اللي تبي تسممه</p>':'')+(sdone?'<p>'+sdone+'</p>':'')+'</div>';
  }
  if(ph==='dawn'){
    const m=room.msg||{};
    return '<div class="gcard"><div class="em">'+(m.ok?'💀':'🛡️')+'</div><h2>'+(m.ok?'عملية اغتيال ناجحة':'مهمة اغتيال فاشلة')+'</h2><p>'+(m.ok?'اللاعب رقم '+no(m.v):'ما مات أحد بالاغتيال')+'</p>'+(m.p?'<p>☠️ ووُجد اللاعب رقم '+no(m.p)+' ميتًا</p>':'')+(m.sn?'<p>🎯 رصاصة صامتة أصابت اللاعب رقم '+no(m.sn)+'</p>':'')+(m.sb?'<p>💥 رصاصة طائشة، مات اللاعب رقم '+no(m.sb)+'</p>':'')+(m.k?'<p>🪓 ووُجد اللاعب رقم '+no(m.k)+' مقتولًا</p>':'')+(room.mute?'<p>🤐 اللاعب رقم '+no(room.mute)+' مكتوم اليوم</p>':'')+'</div>'+res();
  }
  if(ph==='talk')return '<div class="gcard"><p>🎙️ دور</p><h2>رقم '+no(room.spk)+' '+nm(room.spk)+'</h2>'+(room.mute===room.spk?'<p>🤐 مكتوم</p>':'')+(room.spk===me?(room.mute===me?'<p>🤐 أنت مكتوم اليوم، ما تتكلم</p>':'')+'<button class="btn alt" id="sp">انتهى دوري</button>':'')+'</div>'+res();
  if(ph==='disc')return '<div class="gcard"><div class="em">💬</div><p>نقاش مفتوح للجميع</p></div>'+res();
  if(ph==='vote'){
    const vk=votes.filter(v=>v.g===room.g&&v.r===room.rd),mine=vk.find(v=>v.id===me),sk=vk.filter(v=>v.t==='skip').length;
    return '<div class="gcard"><p>🗳️ صوّتوا على اللي تشكون فيه</p>'+(iAlive?'<p>اضغط على اللاعب أو تخطي. اللي ما يصوّت يُحسب تخطي</p><button class="btn'+(mine&&mine.t==='skip'?'':' alt')+'" id="vk">⏭️ تخطي ('+sk+')</button>':'<p>👻 المشاهد ما يصوّت</p>')+'</div>'+res();
  }
  if(ph==='vres'){
    const o=room.vout;
    return '<div class="gcard"><div class="em">'+(o?R[o.role][1]:'⚖️')+'</div><h2>'+(o?'تم إقصاء رقم '+no(o.u):'ما انطرد أحد')+'</h2><p>'+(o?nm(o.u)+' · كان '+R[o.role][0]:'')+'</p>'+(o&&o.bomb?'<p>'+(o.role==='avenger'?'🗡️ وانتقم من رقم ':'💣 وأخذ معه رقم ')+no(o.bomb.u)+' ('+nm(o.bomb.u)+')</p>':'')+'</div>';
  }
  const f=room.fin||{},wt=WT[room.win]||WT.citizens;
  return '<div class="gcard"><div class="em">'+wt[0]+'</div><h2>'+wt[1]+'</h2></div><div class="gcard">'+Object.keys(f).map(u=>'<p style="color:#fff;margin:2px 0">'+R[f[u]][1]+' رقم '+no(u)+' '+nm(u)+' · '+R[f[u]][0]+(al(u)?'':' 💀')+'</p>').join('')+'</div>';
}
const res=()=>{const x=myRole&&myRole.res;return x&&x.r===room.rd?'<div class="gcard"><p>🕵️ نتيجة التحقيق: رقم '+no(x.t)+(x.m?' مافيا 🔪':' بريء 🙂')+'</p></div>':''};
async function record(){
  if(!room||!myRole||room.ph!=='end'||rec===room.g)return;
  rec=room.g;
  const r=myRole.role,g=room.g;
  const won=Rules.didWin(r,room.win,al(me));
  const cnt=S=>[...S].filter(k=>k.startsWith(g+'_')).length;
  const up={games:increment(1)};
  if(won){up.wins=increment(1);if(Rules.isMaf(r))up.wMaf=increment(1);else if(r==='joker')up.jok=increment(1);else if(r==='killer')up.wKil=increment(1);else if(r==='survivor')up.wSur=increment(1);else up.wCit=increment(1)}
  if(r==='detective'&&cnt(fnd))up.found=increment(Math.min(6,cnt(fnd)));
  if(r==='doctor'&&cnt(svd))up.saves=increment(Math.min(6,cnt(svd)));
  if(r==='sniper'&&cnt(hit))up.snipes=increment(1);
  try{await setDoc(doc(db,'stats',me),up,{merge:true})}catch(e){console.error(e)}
}
function policy(){
  const ph=room.ph;
  const f=ph==='end'?null:!al(me)?'off':(ph==='pre'||ph==='reveal'||ph==='night'||ph==='vote')?'off':(room.mute===me&&(ph==='talk'||ph==='disc'))?'off':ph==='talk'?(room.spk===me?'on':'off'):null;
  V.force(f,X.toast);
}
function draw(){
  if(!room||!C||!room.sm)return;
  record();
  if(dis&&dis===room.g&&room.ph==='end')return;
  policy();
  if(room.ph==='end')loadFr();
  const oi=$('gi'),keep=oi?oi.value:'',foc=!!oi&&document.activeElement===oi;
  const ph=room.ph,mx=room.max||10,half=Math.ceil(mx/2),by={};
  Object.keys(room.sm).forEach(u=>by[room.sm[u]]=u);
  const vs=(ph==='vote'||ph==='vres')?votes.filter(v=>v.g===room.g&&v.r===room.rd):[];
  const R0=n=>[...Array(n)].map((_,i)=>i),col=a=>'<div class="col">'+a.map(i=>seatG(i,by,vs)).join('')+'</div>';
  const rl=R[myRole&&myRole.role]||['...','⏳'];
  X.A.innerHTML='<div class="top"><span></span><button class="lv" id="gl">خروج ✕</button></div><div class="gh"><span>الجولة '+room.rd+'</span><span>'+PH[ph]+'</span>'+(room.dur?'<span>⏱ <b id="cd">'+left()+'</b></span>':'')+''+'</div>'+
    '<main style="justify-content:flex-start;padding-top:4px;padding-bottom:170px"><div class="rolechip">دورك: '+rl[1]+' '+rl[0]+(al(me)?'':' · 👻 مشاهد')+'</div><div class="seats gs" style="min-height:'+(half*94)+'px">'+col(R0(half))+'<div class="mid">'+middle()+'</div>'+col(R0(mx-half).map(i=>i+half))+'</div></main>'+
    '<div class="rc dock gdock"><div class="rm" id="grm">'+gmsgs()+'</div><div class="rb">'+V.html()+'<button id="gc">🃏</button><input id="gi" maxlength="100" placeholder="'+(al(me)?'رسالة للجميع...':'دردشة الأموات (تطير للأموات فقط)...')+'"><button id="gs">➤</button></div></div>'+(ph==='end'?endPanel():'');
  document.querySelectorAll('.seat[data-u]').forEach(s=>s.onclick=()=>pick(s.dataset.u));
  const b=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  b('sk',()=>{sx='kill';sdone='';draw()});
  b('sr',()=>{sx='';sdone='💚 استخدمت جرعة الإحياء';put('acts',{k:'n',ro:'sorcerer',t:'',x:'revive'})});
  b('ss',()=>{sx='';sdone='✅ أبقيت الجرعتين';put('acts',{k:'n',ro:'sorcerer',t:'',x:'skip'})});
  b('m1',()=>{sx='';draw()});b('m2',()=>{sx='mute';draw()});
  b('sp',()=>put('acts',{k:'s'}));
  b('vk',()=>{picked=null;put('votes',{t:'skip'})});
  const closeEnd=()=>{dis=room.g;V.force(null);if(ren)ren()};
  b('xe',closeEnd);
  document.querySelectorAll('.rsf[data-f]').forEach(x=>x.onclick=()=>fadd(x.dataset.f));
  b('gl',()=>leaveFn&&leaveFn());
  b('gs',gsend);
  b('gc',cardSheet);
  paintChat();
  const gi=$('gi');if(gi){gi.value=keep;if(foc)gi.focus();gi.onkeydown=e=>{if(e.key==='Enter')gsend()}}
  V.bind(X.toast);
}
