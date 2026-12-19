import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,doc,getDoc,setDoc,addDoc,deleteDoc,updateDoc,collection,getDocs,onSnapshot,query,orderBy,where,limit,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import * as V from "./voice.js?v=13";
import {info} from "./roles.js?v=3";
import * as B from "./banner.js?v=3";
import * as Store from "./store.js?v=14";
import * as Daily from "./daily.js?v=6";
import * as Fx from "./fx.js?v=14";
import * as Snd from "./sound.js?v=4";
import * as Bd from "./badges.js?v=3";
import * as Friends from "./friends.js?v=2";
import * as Tw from "./tweaks.js?v=3";
import * as Bg from "./bg.js?v=1";
import * as Login from "./login.js?v=1";

const db=getFirestore(getApp());
let X,code=null,room=null,players=[],rchat=[],un=[],Game=null;
const GM=import('./game.js?'+Date.now()).catch(e=>{console.error(e);return null});
let cm={name:'',ex:{},mode:'classic',max:10,lock:false,rv:true,priv:false,sorc:false,maf:2,doc:true,det:true,snp:false};
const MINSTART=2; // للتجربة، لاحقًا 6
const MAD_OPEN=true; // false = يقفل وضع الدموي (قريبًا)
const $=i=>document.getElementById(i);
const esc=s=>X.esc(s);
const toast=m=>X.toast(m);
const tagName=m=>m==='rush'?'Rush':m==='mad'?'دموي':'كلاسيكي';
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const isBan=r=>{const b=r.bans&&r.bans[X.me.uid];return !!b&&b>Date.now()};
const DUR=[['30 ثانية',30e3],['5 دقايق',3e5],['30 دقيقة',18e5],['ساعة',36e5],['24 ساعة',864e5],['نهائيًا',0]];
const bar=(a,b)=>'<div class="top"><div style="display:flex;gap:8px;align-items:center">'+a+'</div><div style="display:flex;gap:8px;align-items:center">'+b+'</div></div>';
let ret=null,retShown=false;
async function dropRoom(c,r){
  const me=X.me.uid;
  try{
    if(r.host===me){
      const pl=await getDocs(collection(db,'rooms',c,'players'));
      const next=pl.docs.map(d=>({id:d.id,...d.data()})).find(p=>p.id!==me);
      if((r.public||r.status==='playing')&&next){
        await updateDoc(doc(db,'rooms',c),{host:next.id});
        await deleteDoc(doc(db,'rooms',c,'players',me));
      }else{await deleteDoc(doc(db,'rooms',c,'players',me));await deleteDoc(doc(db,'rooms',c))}
    }else await deleteDoc(doc(db,'rooms',c,'players',me));
  }catch(e){}
}
async function tryReturn(c){
  try{
    const [rs,ps]=await Promise.all([getDoc(doc(db,'rooms',c)),getDoc(doc(db,'rooms',c,'players',X.me.uid))]);
    if(!rs.exists()||!ps.exists()){clearMarker();return}
    const r=rs.data(),pen=r.status==='playing'&&!ps.data().spec;
    ask(pen?'لسا عندك لعبة شغالة. تبي ترجع لها؟ لو ما رجعت تنخصم منك 20 عملة محقق':'تبي ترجع للغرفة اللي كنت فيها؟',()=>enter(c),async()=>{if(pen)await penalty();await dropRoom(c,r);clearMarker()},true);
  }catch(e){}
}
function checkReturn(){
  if(!ret||retShown||!X||!X.prof||!document.getElementById('q1'))return;
  retShown=true;const m=ret;ret=null;
  if(m.uid!==X.me.uid){clearMarker();return}
  tryReturn(m.code);
}
export function init(c){X=c;Bg.init();Login.init();
  window.addEventListener('mj-rush',()=>quick('rush'));
  try{ret=JSON.parse(localStorage.getItem('mj_room')||'null')}catch(e){ret=null}
  new MutationObserver(checkReturn).observe(document.body,{childList:true,subtree:true});
Tw.init(c);Friends.init(c,joinFriendRoom);dockFix();Store.init(c);Daily.init(c);Fx.init(c);Snd.init();Bd.init(c);GM.then(g=>{Game=g;if(g)g.init(c)})}
export function stopRoom(){Friends.clearRoom();Snd.stopRoom();if(rsh){rsh.close();rsh=null}un.forEach(f=>f());un=[];if(Game)Game.stop();V.release();code=null;room=null;players=[];rchat=[]}

/* صفوف الأدوار (تنعاد في الإنشاء وفي إعدادات الغرفة) */
const RR=[['doc','doctor','الطبيب','card-doctor.jpg?v=2'],['det','detective','المحقق','card-detective.jpg?v=2'],['sorc','sorcerer','الساحر','card-sorcerer.jpg?v=2'],['snp','sniper','القناص','🎯']];
const bang=r=>' <button class="mini" data-i="'+r+'" style="padding:0 7px;border-radius:50%">!</button>';
const rcard=(img,emo,name,ctl,info)=>'<div class="rgc"><button class="mini rgi" data-i="'+info+'">!</button>'+(img?'<img src="'+img+'" alt="">':'<div class="rge">'+emo+'</div>')+'<div class="rgn">'+name+'</div>'+ctl+'</div>';
function rolesHTML(s,p){
  return '<div class="rg">'+
    rcard('card-mafia.jpg?v=2','','المافيا','<div class="rgs"><button id="'+p+'mmin">−</button><b id="'+p+'mval">'+s.maf+'</b><button id="'+p+'mpl">+</button></div>','mafia')+
    RR.map(([k,r,t,im])=>rcard(im.startsWith('card-')?im:'',im.startsWith('card-')?'':im,t,'<div class="chk'+(s[k]?' on':'')+'" id="'+p+k+'">✓</div>',r)).join('')+'</div>';
}
/* أدوار الدموي المخصص */
const EX=[['🕶️ جنون المافيا',[['godfather','العرّاب','🎩'],['bomber','المفجّر','💣'],['silencer','الكاتم','🤐']]],['🛡️ جنون المواطنين',[['soldier','الجندي','🪖'],['mayor','العمدة','🎖️'],['avenger','المنتقم','🗡️']]],['🐺 يلعب وحيد',[['killer','السفّاح','🪓'],['survivor','الناجي','🍀'],['joker','الجوكر','🃏']]]];
const EXALL=EX.flatMap(x=>x[1]);
function exHTML(ex,p){
  return EX.map(([t,l])=>'<p class="l" style="margin:12px 0 0;font-weight:700">'+t+'</p><div class="rg">'+l.map(([k,n,e])=>rcard('card-'+k+'.jpg?v=2',e,n,'<div class="chk'+(ex[k]?' on':'')+'" id="'+p+k+'">✓</div>',k)).join('')+'</div>').join('')+
    '<p class="c" style="font-size:11px;margin:6px 0 0">💡 مافيا خاصة وحدة (اثنتين من 10 لاعبين)، ووحيد واحد (اثنين من 9)، ولا تفعّل الكل مرة وحدة</p>';
}
function bindEx(root,ex,p){
  EXALL.forEach(([k])=>{const e=root.querySelector('#'+p+k);if(e)e.onclick=()=>{ex[k]=!ex[k];e.classList.toggle('on',!!ex[k])}});
}
function bindRoles(root,s,p,fix){
  const q=i=>root.querySelector('#'+i);
  RR.forEach(([k])=>{const e=q(p+k);e.onclick=()=>{s[k]=!s[k];e.classList.toggle('on',s[k])}});
  q(p+'mmin').onclick=()=>{s.maf--;fix()};
  q(p+'mpl').onclick=()=>{s.maf++;fix()};
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>info(b.dataset.i));
}

/* شاشة المخصص */
export function custom(msg,needPw,cv){
  X.th(false);
  const M=m=>'<button class="mode '+m+(cm.mode===m?' on':'')+'" data-m="'+m+'">'+tagName(m)+'</button>';
  X.A.innerHTML=bar('<button class="lv" id="bk">→</button>','')+'<main style="justify-content:flex-start">'+
  '<div class="card c"><input id="rn" maxlength="20" placeholder="اسم الغرفة" value="'+esc(cm.name||'')+'"><p>نوع الغرفة</p><div class="two">'+M('classic')+M('mad')+'</div>'+
  '<p>عدد اللاعبين</p><div class="step"><button id="smin">−</button><b id="sval">'+cm.max+'</b><button id="spl">+</button></div>'+
  '<div id="sw"><p>الأدوار</p>'+rolesHTML(cm,'c_')+'<div id="sx" style="display:'+(cm.mode==='mad'?'block':'none')+'">'+exHTML(cm.ex,'x_')+'</div></div>'+
  '<div class="lk"><label><input type="checkbox" id="rvk"'+(cm.rv!==false?' checked':'')+'> 🎭 كشف الأدوار عند الموت</label></div>'+
  '<div class="lk"><label><input type="checkbox" id="pvk"'+(cm.priv?' checked':'')+'> 🕶️ غرفة خاصة (بالرقم أو الدعوة فقط)</label></div>'+
  '<div class="lk"><label><input type="checkbox" id="lk"'+(cm.lock?' checked':'')+'> 🔒 كلمة سر للغرفة</label></div>'+
  '<input id="pw" maxlength="12" placeholder="اكتب كلمة السر" style="display:'+(cm.lock?'block':'none')+'">'+
  '<div class="err" id="ce"></div><button class="btn" id="c">إنشاء الغرفة</button></div>'+
  '<div class="err">'+esc(msg||'')+'</div></main>';
  document.querySelectorAll('.mode[data-m]').forEach(b=>b.onclick=()=>{cm.mode=b.dataset.m;$('sx').style.display=cm.mode==='mad'?'block':'none';document.querySelectorAll('.mode[data-m]').forEach(x=>x.classList.toggle('on',x===b))});
  const fixM=()=>{cm.maf=Math.max(1,Math.min(cm.max>10?3:2,cm.maf));$('c_mval').textContent=cm.maf};
  bindRoles(document,cm,'c_',fixM);bindEx(document,cm.ex,'x_');
  $('rn').oninput=e=>{cm.name=e.target.value};
  $('smin').onclick=()=>{cm.max=Math.max(6,cm.max-1);$('sval').textContent=cm.max;fixM()};
  $('spl').onclick=()=>{cm.max=Math.min(16,cm.max+1);$('sval').textContent=cm.max;fixM()};
  $('lk').onchange=e=>{cm.lock=e.target.checked;$('pw').style.display=cm.lock?'block':'none'};
  $('rvk').onchange=e=>{cm.rv=e.target.checked};
  $('pvk').onchange=e=>{cm.priv=e.target.checked};
  $('c').onclick=async()=>{
    const pw=cm.lock?$('pw').value.trim():'';
    if(cm.lock&&pw.length<3){$('ce').textContent='كلمة السر 3 أحرف على الأقل';return}
    try{await newRoom({pub:false,rv:cm.rv!==false,priv:!!cm.priv,name:cm.name.trim(),mode:cm.mode,max:cm.max,pass:pw,sorc:cm.sorc,snp:cm.snp,maf:cm.maf,doc:cm.doc,det:cm.det,ex:cm.mode==='mad'?{...cm.ex}:null})}catch(x){$('ce').textContent='مشكلة: '+x.code}
  };
  $('bk').onclick=()=>ask('تبي ترجع للرئيسية؟',()=>X.home());
}

/* تأكيد */
function ask(msg,yes,no,modal){
  const o=document.createElement('div');o.className='ov dlg';
  o.innerHTML='<div class="dg"><p>'+esc(msg)+'</p><div class="two"><button class="btn alt" id="dn">إلغاء</button><button class="btn" id="dy">تأكيد</button></div></div>';
  document.body.appendChild(o);
  $('dn').onclick=()=>{o.remove();if(no)no()};
  $('dy').onclick=()=>{o.remove();yes()};
  if(!modal)o.onclick=e=>{if(e.target===o)o.remove()};
}
/* خصم 20 عملة محقق لمن يطلع من لعبة شغالة */
async function penalty(){
  try{
    const p=X.prof,c=Math.max(0,(p.coins||0)-20);
    await updateDoc(doc(db,'users',X.me.uid),{coins:c});
    p.coins=c;toast('تم خصم 20 عملة محقق');
  }catch(e){}
}
const clearMarker=()=>{try{localStorage.removeItem('mj_room')}catch(e){}};
const askLeave=()=>{
  const me=players.find(p=>p.id===X.me.uid),pen=!!room&&room.status==='playing'&&!!me&&!me.spec;
  const base=room&&room.host===X.me.uid&&!room.public?'أنت المضيف، لو طلعت بتنقفل الغرفة للجميع. تبي تطلع؟':'تبي تطلع من الغرفة؟';
  ask(base+(pen?' ⚠️ لو طلعت من اللعبة تنخصم منك 20 عملة محقق':''),async()=>{if(pen)await penalty();leave()});
};

/* الغرف والمقاعد */
const addMe=(c,seat,spec)=>setDoc(doc(db,'rooms',c,'players',X.me.uid),{name:X.prof.name,photo:X.prof.photo,gender:X.prof.gender||'',seat,...(spec?{spec:true}:{}),joinedAt:serverTimestamp()});
async function seatInfo(c,mx){
  const s=await getDocs(collection(db,'rooms',c,'players'));
  const t=new Set(s.docs.map(d=>d.data().seat));
  let seat=-1;for(let i=0;i<mx;i++)if(!t.has(i)){seat=i;break}
  return {seat,n:s.size};
}
async function newRoom(o){
  let c;do{c=String(Math.floor(1000+Math.random()*9000))}while((await getDoc(doc(db,'rooms',c))).exists());
  const ph=o.pass?await hash(c+':'+o.pass):null;
  await setDoc(doc(db,'rooms',c),{host:X.me.uid,name:o.name||'',status:'lobby',public:o.pub,open:!!o.pub||(!ph&&!o.priv),rv:o.rv!==false,priv:!!o.priv,mode:o.mode,max:o.max,sorc:!!o.sorc,useSnp:!!o.snp,maf:o.maf||0,useDoc:o.doc!==false,useDet:o.det!==false,ex:o.ex||null,pwh:ph,createdAt:serverTimestamp()});
  await addMe(c,0);enter(c);
}
async function joinRoom(c,pw){
  if(c.length!==4){custom('الكود 4 أرقام');return}
  try{
    const s=await getDoc(doc(db,'rooms',c));
    if(!s.exists()){custom('ما لقيت الغرفة',false,c);return}
    const r=s.data();
    if(r.status!=='lobby'){custom('اللعبة بدأت',false,c);return}
    if(isBan(r)){custom('أنت محظور من هذي الغرفة',false,c);return}
    if(r.pwh){
      if(!pw){custom('الغرفة محمية بكلمة سر',true,c);return}
      if(await hash(c+':'+pw)!==r.pwh){custom('كلمة السر غلط',true,c);return}
    }
    const si=await seatInfo(c,r.max||10);
    if(si.seat<0){custom('الغرفة ممتلئة',false,c);return}
    await addMe(c,si.seat);enter(c);
  }catch(x){custom('مشكلة: '+x.code)}
}
/* بحث عن غرفة بالكود (بدون ما تدخل المخصص) */
export function search(){
  const s=sheet('🔍 بحث عن غرفة','<input id="sc" maxlength="4" inputmode="numeric" placeholder="كود الغرفة"><input id="sp" maxlength="12" placeholder="كلمة سر الغرفة" style="display:none"><div class="err" id="se"></div><button class="btn" id="sj">انضم</button>');
  const q=i=>s.o.querySelector('#'+i),err=t=>{q('se').textContent=t};
  q('sj').onclick=async()=>{
    const c=q('sc').value.trim(),pw=q('sp').value.trim();
    if(c.length!==4){err('الكود 4 أرقام');return}
    try{
      const g=await getDoc(doc(db,'rooms',c));
      if(!g.exists()){err('ما لقيت الغرفة');return}
      const r=g.data();
      if(r.status!=='lobby'){err('اللعبة بدأت');return}
      if(isBan(r)){err('أنت محظور من هذي الغرفة');return}
      if(r.pwh){
        q('sp').style.display='block';
        if(!pw){err('الغرفة محمية، اكتب كلمة السر');return}
        if(await hash(c+':'+pw)!==r.pwh){err('كلمة السر غلط');return}
      }
      const si=await seatInfo(c,r.max||10);
      if(si.seat<0){err('الغرفة ممتلئة');return}
      await addMe(c,si.seat);s.close();enter(c);
    }catch(x){err('مشكلة: '+x.code)}
  };
}
/* ثبات الشات تحت (حتى مع الكيبورد) */
function dockFix(){
  const mv=document.querySelector('meta[name=viewport]');
  if(mv&&!/interactive-widget/.test(mv.content))mv.content+=',interactive-widget=resizes-content';
  if(!document.getElementById('rcss')){
    const s=document.createElement('style');s.id='rcss';
    s.textContent='.gdock{position:fixed;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;z-index:30}.gdock .rm{height:84px}.tag.rush{background:#6d28d9}'+
      '.rg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0}.rgc{position:relative;background:rgba(255,255,255,.06);border:1px solid var(--bd);border-radius:12px;padding:8px 4px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px}'+
      '.rgc img{width:100%;max-width:56px;aspect-ratio:520/743;object-fit:cover;border-radius:6px}.rge{font-size:32px;height:54px;line-height:54px}.rgn{font-size:11px;white-space:nowrap}'+
      '.rgi{position:absolute;top:3px;right:3px;width:18px!important;height:18px;padding:0!important;font-size:11px!important;border-radius:50%!important;margin:0!important;line-height:18px}'+
      '.rgs{display:flex;align-items:center;gap:4px}.rgs button{width:22px!important;height:22px;padding:0!important;margin:0!important;border-radius:50%;font-size:14px;line-height:1}.rgs b{min-width:14px;font-size:14px}';
    document.head.appendChild(s);
  }
}
/* انضمام لغرفة صديق: مشاهد لو ممتلئة أو بدأت */
export async function joinFriendRoom(c,asSpec){
  try{
    const s=await getDoc(doc(db,'rooms',c));
    if(!s.exists()){toast('الغرفة ما عادت موجودة');return}
    const r=s.data();
    if(isBan(r)){toast('أنت محظور من هذي الغرفة');return}
    if(r.pwh){toast('الغرفة مقفلة بكلمة سر');return}
    const mine=await getDoc(doc(db,'rooms',c,'players',X.me.uid));
    if(mine.exists()){enter(c);return}
    let spec=!!asSpec||r.status!=='lobby',seat=-1;
    if(!spec){seat=(await seatInfo(c,r.max||10)).seat;if(seat<0)spec=true}
    await addMe(c,spec?-1:seat,spec);
    if(spec)toast('دخلت كمشاهد 👁');
    enter(c);
  }catch(x){toast('مشكلة: '+x.code)}
}
export async function joinByInvite(c,ph){
  try{
    const s=await getDoc(doc(db,'rooms',c));
    if(!s.exists()){toast('الغرفة ما عادت موجودة');return}
    const rm=s.data();
    const mine=await getDoc(doc(db,'rooms',c,'players',X.me.uid));
    if(mine.exists()&&rm.status==='lobby'){enter(c);return}
    if(rm.status!=='lobby'){toast('اللعبة بدأت');return}
    if(isBan(rm)){toast('أنت محظور من هذي الغرفة');return}
    if(rm.pwh&&rm.pwh!==ph){toast('الغرفة محمية بكلمة سر');return}
    const si=await seatInfo(c,rm.max||10);
    if(si.seat<0){toast('الغرفة ممتلئة');return}
    await addMe(c,si.seat);enter(c);
  }catch(x){toast('مشكلة: '+x.code)}
}
export async function quick(mode){
  const e=$('e2');if(e)e.textContent='ندوّر لك على غرفة...';
  try{
    const q=await getDocs(query(collection(db,'rooms'),where('open','==',true),where('status','==','lobby'),where('mode','==',mode),limit(10)));
    for(const d of q.docs){
      const r=d.data(),t=r.createdAt;
      if(t&&Date.now()-t.toMillis()>20*60000)continue;
      if(isBan(r))continue;
      const live=await Friends.sweepRoom(d.id,r);   /* يحذف الأشباح ويتخطى الغرف الميتة */
      if(!live||!live.length)continue;
      const si=await seatInfo(d.id,r.max||10);
      if(si.n>0&&si.seat>=0){await addMe(d.id,si.seat);enter(d.id);return}
    }
    await newRoom(mode==='rush'?{pub:true,mode,max:6,pass:'',maf:1,doc:true,det:true}:{pub:true,mode,max:10,pass:''});
  }catch(x){if(e)e.textContent='مشكلة: '+x.code}
}
function enter(c){
  stopRoom();code=c;X.th(false);
  un.push(onSnapshot(doc(db,'rooms',c),s=>{
    if(!s.exists()){clearMarker();X.home('المضيف سكّر الغرفة');return}
    room=s.data();
    if(isBan(room)){
      stopRoom();clearMarker();
      deleteDoc(doc(db,'rooms',c,'players',X.me.uid)).catch(()=>{});
      X.home('انطردت من الغرفة');return;
    }
    render();
  }));
  un.push(onSnapshot(query(collection(db,'rooms',c,'players'),orderBy('joinedAt')),s=>{
    players=s.docs.map(d=>({id:d.id,...d.data()}));render();
    if(rsh&&rsh.o.isConnected)rsh.paint();else rsh=null;
  }));
  un.push(onSnapshot(query(collection(db,'rooms',c,'chat'),orderBy('at','desc'),limit(50)),s=>{
    rchat=s.docs.map(d=>d.data()).reverse();renderChat();
  }));
  Snd.startRoom();
  Friends.setRoom(c);
  try{localStorage.setItem('mj_room',JSON.stringify({code:c,uid:X.me.uid}))}catch(e){}
  V.join(c,X.me.uid);
}
function seatHTML(i){
  const p=players.find(x=>x.id!==undefined&&x.seat===i);
  if(!p)return '<div class="seatw"><div class="seat" data-seat="'+i+'">+</div><div class="sn"></div></div>';
  return '<div class="seatw"><div class="seat full'+(p.id===X.me.uid?' me':'')+'" data-p="'+p.id+'">'+(p.id===room.host?'<span class="crown">👑</span>':'')+'<img src="'+esc(p.photo)+'" alt=""></div><div class="sn">'+esc(p.name)+'</div></div>';
}
const col=a=>'<div class="col">'+a.map(seatHTML).join('')+'</div>';
async function moveSeat(i){
  if(players.some(p=>!p.spec&&p.seat===i))return;
  try{await updateDoc(doc(db,'rooms',code,'players',X.me.uid),{seat:i,spec:false})}catch(e){toast('مشكلة: '+e.code)}
}
/* قائمة اللاعبين والمشاهدين (نص شاشة من تحت) */
let rsh=null,rtab='p';
function playersSheet(){
  const s=sheet('👥 الغرفة','<div id="rpb"></div>');
  rsh=s;
  const me=X.me.uid;
  s.paint=()=>{
    const seated=players.filter(p=>!p.spec),specs=players.filter(p=>p.spec),list=rtab==='p'?seated:specs;
    const tab=(k,t,n)=>'<button class="btn'+(rtab===k?'':' alt')+'" data-t="'+k+'" style="flex:1;font-size:15px;padding:10px;margin:0">'+t+' ('+n+')</button>';
    const el=s.o.querySelector('#rpb');if(!el)return;
    el.innerHTML='<div style="display:flex;gap:8px;margin-bottom:10px">'+tab('p','اللاعبون',seated.length)+tab('s','المشاهدون',specs.length)+'</div>'+
      (list.length?list.map(p=>'<div class="fr" data-u="'+p.id+'" style="cursor:pointer"><img class="av" src="'+esc(p.photo)+'" alt=""><div class="fi"><div class="pn">'+esc(p.name)+(p.id===room.host?' 👑':'')+(p.id===me?' <small>(أنت)</small>':'')+'</div></div>'+(p.id===me?(rtab==='p'?'<button class="mini" data-a="eye" title="مشاهد">👁</button>':'<button class="mini ok" data-a="sit">🪑 العب</button>'):'')+'</div>').join(''):'<p class="c">ما فيه أحد</p>');
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{rtab=b.dataset.t;s.paint()});
    el.querySelectorAll('.fr[data-u]').forEach(r=>r.onclick=e=>{if(e.target.closest('button'))return;profile(r.dataset.u)});
    const eye=el.querySelector('[data-a="eye"]');
    if(eye)eye.onclick=()=>ask('تبي تصير مشاهد؟ مقعدك يتحرر',async()=>{
      try{await updateDoc(doc(db,'rooms',code,'players',me),{spec:true,seat:-1});rtab='s'}catch(x){toast('مشكلة: '+x.code)}
    });
    const sit=el.querySelector('[data-a="sit"]');
    if(sit)sit.onclick=async()=>{
      const used=new Set(seated.map(p=>p.seat));let seat=-1;
      for(let i=0;i<(room.max||10);i++)if(!used.has(i)){seat=i;break}
      if(seat<0){toast('الغرفة ممتلئة');return}
      try{await updateDoc(doc(db,'rooms',code,'players',me),{seat,spec:false});rtab='p'}catch(x){toast('مشكلة: '+x.code)}
    };
  };
  s.paint();
}
const rmsgs=()=>{const l=rchat.filter(m=>!m.dead&&!m.ing);return l.length?l.map(m=>'<div class="rmsg'+(m.from===X.me.uid?' mine':'')+'"><b>'+esc(m.name)+'</b> '+esc(m.text)+'</div>').join(''):'<div class="rmsg" style="opacity:.6">ابدأ الدردشة مع اللاعبين...</div>'};
function renderChat(){const el=$('rm');if(!el)return;el.innerHTML=rmsgs();el.scrollTop=el.scrollHeight}
async function rsend(){
  const el=$('ri'),t=el.value.trim();
  if(!t)return;
  el.value='';
  try{await addDoc(collection(db,'rooms',code,'chat'),{from:X.me.uid,name:X.prof.name,text:t,at:serverTimestamp()})}catch(x){toast('مشكلة: '+x.code)}
}
function rolesRow(){
  if(room.mode==='rush')return '<div class="rol">'+[['🔪','مافيا ×1'],['💉','الطبيب'],['🕵️','المحقق'],['🙂','مواطن ×3']].map(x=>'<span class="rch">'+x[0]+' '+x[1]+'</span>').join('')+'</div>';
  const mad=(room.mode||'classic')==='mad',cust=mad&&!!room.ex;
  const mc=room.maf>0?room.maf:(players.filter(p=>!p.spec).length>=5?2:1);
  const it=[['🔪','مافيا ×'+mc,true],['💉','الطبيب',room.useDoc!==false],['🕵️','المحقق',room.useDet!==false],['🧙','الساحر',!!room.sorc],['🎯','القناص',cust?!!room.useSnp:(mad||!!room.useSnp)]];
  if(mad){
    if(cust)EXALL.forEach(([k,n,e])=>{if(room.ex[k])it.push([e,n,true])});
    else{it.push(['🃏','الجوكر',true]);it.push(['🎲','أدوار إضافية عشوائية',true])}
  }
  return '<div class="rol">'+it.map(x=>'<span class="rch'+(x[2]?'':' off')+'">'+x[0]+' '+x[1]+'</span>').join('')+'</div>';
}
function sheet(title,html){
  const o=document.createElement('div');o.className='ov';
  o.innerHTML='<div class="sh"><div class="shh"><b>'+title+'</b><button class="mini" id="shx">✕</button></div><div style="max-height:75vh;overflow:auto">'+html+'</div></div>';
  document.body.appendChild(o);
  const close=()=>o.remove();
  o.onclick=e=>{if(e.target===o||e.target.id==='shx')close()};
  return {o,close};
}

/* قائمة الثلاث نقاط: نفس خيارات الإنشاء */
function roomEdit(){
  const lo=Math.max(6,...players.map(p=>p.seat+1));
  const cls=(room.mode||'classic')==='classic',cust=(room.mode==='mad')&&!!room.ex,showR=cls||cust,pub=!!room.public;
  let mx=room.max||10;
  const st={rv:room.rv!==false,priv:!!room.priv,maf:room.maf>0?room.maf:2,doc:room.useDoc!==false,det:room.useDet!==false,sorc:!!room.sorc,snp:!!room.useSnp,lock:!!room.pwh,ex:{...(room.ex||{})}};
  const s=sheet('إعدادات الغرفة','<p>اسم الغرفة</p><input id="ern" maxlength="20" value="'+esc(room.name||'')+'"><p>عدد اللاعبين</p><div class="step"><button id="em1">−</button><b id="emv">'+mx+'</b><button id="em2">+</button></div>'+
    (showR?'<p>الأدوار</p>'+rolesHTML(st,'e_')+(cust?exHTML(st.ex,'ex_'):''):'')+
    (pub?'':'<div class="lk"><label><input type="checkbox" id="erv"'+(st.rv?' checked':'')+'> 🎭 كشف الأدوار عند الموت</label></div><div class="lk"><label><input type="checkbox" id="epv"'+(st.priv?' checked':'')+'> 🕶️ غرفة خاصة (بالرقم أو الدعوة فقط)</label></div><div class="lk"><label><input type="checkbox" id="elk"'+(st.lock?' checked':'')+'> 🔒 كلمة سر للغرفة</label></div><input id="epw" maxlength="12" placeholder="'+(room.pwh?'كلمة سر جديدة (فاضية = نفس القديمة)':'اكتب كلمة السر')+'" style="display:'+(st.lock?'block':'none')+'">')+
    '<div class="err" id="ee"></div><button class="btn" id="es">حفظ</button>');
  const q=i=>s.o.querySelector('#'+i);
  const fix=()=>{mx=Math.max(lo,Math.min(16,mx));st.maf=Math.max(1,Math.min(mx>10?3:2,st.maf));q('emv').textContent=mx;if(showR)q('e_mval').textContent=st.maf};
  q('em1').onclick=()=>{mx--;fix()};
  q('em2').onclick=()=>{mx++;fix()};
  if(showR)bindRoles(s.o,st,'e_',fix);
  if(cust)bindEx(s.o,st.ex,'ex_');
  if(!pub){q('erv').onchange=e=>{st.rv=e.target.checked};q('epv').onchange=e=>{st.priv=e.target.checked}}
  if(!pub)q('elk').onchange=e=>{st.lock=e.target.checked;q('epw').style.display=st.lock?'block':'none'};
  fix();
  q('es').onclick=async()=>{
    try{
      const up=showR?{max:mx,maf:st.maf,useDoc:st.doc,useDet:st.det,sorc:st.sorc,useSnp:st.snp,...(cust?{ex:st.ex}:{})}:{max:mx};
      up.name=q('ern').value.trim();
      if(!pub){
        let ph=room.pwh||null;
        if(!st.lock)ph=null;
        else{
          const pw=q('epw').value.trim();
          if(pw){if(pw.length<3){q('ee').textContent='كلمة السر 3 أحرف على الأقل';return}ph=await hash(code+':'+pw)}
          else if(!ph){q('ee').textContent='اكتب كلمة السر';return}
        }
        up.pwh=ph;up.open=!ph&&!st.priv;up.rv=st.rv;up.priv=st.priv;
      }
      await updateDoc(doc(db,'rooms',code),up);s.close();toast('انحفظت الإعدادات ✅');
    }catch(e){q('ee').textContent='مشكلة: '+(e.code||e.message)}
  };
}

/* الطرد والبلاغ والبروفيل */
async function kick(u,ms){
  const until=ms?Date.now()+ms:1e15;
  try{await updateDoc(doc(db,'rooms',code),{['bans.'+u]:until})}catch(e){toast('مشكلة: '+e.code);return}
  try{await deleteDoc(doc(db,'rooms',code,'players',u))}catch(e){}
  toast('تم الطرد');
}
const CN={DZ:'الجزائر',SA:'السعودية',AE:'الإمارات',KW:'الكويت',QA:'قطر',BH:'البحرين',OM:'عُمان',IQ:'العراق',SY:'سوريا',JO:'الأردن',LB:'لبنان',PS:'فلسطين',EG:'مصر',SD:'السودان',LY:'ليبيا',TN:'تونس',MA:'المغرب',MR:'موريتانيا',YE:'اليمن',SO:'الصومال',DJ:'جيبوتي',KM:'جزر القمر',TR:'تركيا'};
const flag=c=>String.fromCodePoint(...[...c].map(ch=>127397+ch.charCodeAt(0)));
const regionName=c=>CN[c]?flag(c)+' '+CN[c]:'غير محدد';
const genName=g=>g==='m'?'ذكر':g==='f'?'أنثى':'غير محدد';
const FADE='-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent);';
const GRAD='linear-gradient(135deg,#c7d2fe,#a5b4fc)';
const paintB=(el,img)=>{if(el&&B.ok(img))el.style.backgroundImage='url("'+img+'")'};
const statsOf=async u=>{
  try{const s=await getDoc(doc(db,'stats',u));const d=s.exists()?s.data():{},g=d.games||0,w=d.wins||0;return [g,(g?(w/g*100).toFixed(1):'0')+'%',d]}
  catch(e){return ['-','-',{}]}
};
const IB='position:absolute;top:10px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;font-size:17px;cursor:pointer;padding:0;margin:0;z-index:5;';

/* بروفيل كامل (يفتح لما تضغط على المربع المنبثق) */
async function full(u){
  const mine=u===X.me.uid,me=X.me.uid;
  const pl=players.find(x=>x.id===u)||{};
  let pr={name:pl.name||'لاعب',photo:pl.photo||'',pid:'',gender:'',region:''};
  try{const s=await getDoc(doc(db,'profiles',u));if(s.exists())pr={...pr,...s.data()}}catch(e){}
  const [g,wr,sd]=await statsOf(u);
  const bl=Bd.earned(sd),bs=bl.length?'<span style="display:inline-flex;gap:4px">'+bl.map(b=>Bd.chip(b,26)).join('')+'</span>':'لا يوجد';
  const o=document.createElement('div');
  o.style.cssText='position:fixed;inset:0;background:#fff;color:#222;color-scheme:light;z-index:9998;overflow-y:auto;direction:rtl';
  const row=(k,v)=>'<div style="display:flex;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #f0f0f4"><span>'+k+'</span><span style="color:#8a8aa0">'+v+'</span></div>';
  const stat=(n,t)=>'<div style="flex:1"><div style="font-size:24px;font-weight:700">'+n+'</div><div style="color:#888;font-size:13px">'+t+'</div></div>';
  o.innerHTML='<div style="height:230px;position:relative"><div id="fb" style="position:absolute;inset:0;background:'+GRAD+' center top/cover;'+FADE+'"></div></div>'+
    '<button id="fx" style="'+IB+'right:12px">➜</button>'+(mine?'<button id="fe" style="'+IB+'left:12px">✏️</button>':'')+
    '<div style="position:relative;z-index:2;padding:0 20px;margin-top:-46px;display:flex;align-items:flex-end;gap:14px"><img src="'+esc(pr.photo)+'" alt="" style="width:96px;height:96px;border-radius:50%;border:4px solid #fff;object-fit:cover;background:#ddd"><div style="font-weight:800;font-size:22px;padding-bottom:8px">'+esc(pr.name)+(room&&room.host===u?' 👑':'')+'</div></div>'+
    '<div style="display:flex;margin:18px 20px;text-align:center;background:#f4f3fa;border-radius:16px;padding:14px">'+stat(g,'إجمالي الألعاب')+'<div style="width:1px;background:#ddd"></div>'+stat(wr,'معدل الفوز')+'</div>'+
    '<div>'+row('ID',esc(pr.pid||'-'))+row('الجنس',genName(pr.gender))+row('المنطقة',regionName(pr.region))+(bl.length?row('الشارات',bs):'')+'</div><div id="ff" style="padding:20px"></div>';
  document.body.appendChild(o);
  const q=i=>o.querySelector('#'+i);
  q('fx').onclick=()=>o.remove();
  B.get(u).then(i=>{if(i)paintB(q('fb'),i)});
  if(mine)q('fe').onclick=()=>B.pick(me,(img,err)=>{if(img){paintB(q('fb'),img);toast('تم تحديث البانر ✅')}else toast('مشكلة: '+((err&&(err.code||err.message))||''))});
  else{
    let st=null;
    try{const s=await getDoc(doc(db,'users',me,'friends',u));if(s.exists())st=s.data().status}catch(e){}
    const ff=q('ff');
    const btn=(t,f)=>{ff.innerHTML='<button class="btn" id="fbtn"'+(f?'':' disabled')+'>'+t+'</button>';if(f)q('fbtn').onclick=f};
    const draw=()=>{
      if(st==='friends')btn('✔ أصدقاء',null);
      else if(st==='sent')btn('تم إرسال الطلب',null);
      else if(st==='received')btn('قبول طلب الصداقة',async()=>{
        try{
          await setDoc(doc(db,'users',me,'friends',u),{status:'friends',at:serverTimestamp()});
          await setDoc(doc(db,'users',u,'friends',me),{status:'friends',at:serverTimestamp()});
          st='friends';draw();
        }catch(e){toast('مشكلة: '+e.code)}
      });
      else btn('➕ إضافة صديق',async()=>{
        try{
          await setDoc(doc(db,'users',me,'friends',u),{status:'sent',at:serverTimestamp()});
          await setDoc(doc(db,'users',u,'friends',me),{status:'received',at:serverTimestamp()});
          st='sent';draw();
        }catch(e){toast('مشكلة: '+e.code)}
      });
    };
    draw();
  }
}

/* المربع المنبثق عند الضغط على لاعب */
async function profile(u){
  const p=players.find(x=>x.id===u);if(!p)return;
  const mine=u===X.me.uid,host=room.host===X.me.uid;
  const o=document.createElement('div');
  o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:9998;padding:16px';
  o.innerHTML='<div id="pc" style="width:100%;max-width:340px;background:#fff;color:#222;color-scheme:light;border-radius:18px;overflow:hidden;direction:rtl;position:relative;cursor:pointer">'+
    '<div style="height:150px;position:relative"><div id="pb" style="position:absolute;inset:0;background:'+GRAD+' center top/cover;'+FADE+'"></div></div>'+
    (mine?'<button id="pe" style="'+IB+'right:10px">✏️</button>':'<button id="prp" style="'+IB+'right:10px">⚠️</button>')+
    (host&&!mine?'<button id="pk" style="'+IB+'right:54px">🚫</button>':'')+
    '<div style="position:relative;z-index:2;padding:0 18px 18px"><div id="pbd" style="display:none;position:absolute;left:14px;top:6px;gap:4px;background:#f4f3fa;border-radius:16px;padding:4px 6px"></div><div style="display:flex;align-items:flex-end;gap:12px;margin-top:-34px"><img src="'+esc(p.photo)+'" alt="" style="width:72px;height:72px;border-radius:50%;border:3px solid #fff;object-fit:cover;background:#ddd"><div style="font-weight:700;font-size:18px;padding-bottom:6px">'+esc(p.name)+(room.host===u?' 👑':'')+'</div></div>'+
    '<div style="display:flex;margin-top:16px;text-align:center"><div style="flex:1"><div style="font-size:24px;font-weight:700" id="pg">…</div><div style="color:#888;font-size:13px">إجمالي الألعاب</div></div><div style="width:1px;background:#ddd"></div><div style="flex:1"><div style="font-size:24px;font-weight:700" id="pw2">…</div><div style="color:#888;font-size:13px">معدل الفوز</div></div></div></div></div>';
  document.body.appendChild(o);
  o.onclick=e=>{if(e.target===o)o.remove()};
  const q=i=>o.querySelector('#'+i);
  q('pc').onclick=e=>{if(e.target.closest('button'))return;o.remove();full(u)};
  statsOf(u).then(([g,w,d])=>{
    if(q('pg')){q('pg').textContent=g;q('pw2').textContent=w}
    const bl=Bd.earned(d),bx=q('pbd');
    if(bx&&bl.length){bx.innerHTML=bl.slice(0,5).map(b=>Bd.chip(b,24)).join('');bx.style.display='flex'}
  });
  B.get(u).then(i=>{if(i)paintB(q('pb'),i)});
  if(mine)q('pe').onclick=()=>B.pick(X.me.uid,(img,err)=>{if(img){paintB(q('pb'),img);toast('تم تحديث البانر ✅')}else toast('مشكلة: '+((err&&(err.code||err.message))||''))});
  else{
    q('prp').onclick=()=>{o.remove();ask('تبلّغ عن '+p.name+'؟',async()=>{
      try{await addDoc(collection(db,'reports'),{from:X.me.uid,target:u,room:code,at:serverTimestamp()});toast('وصل البلاغ ✅')}catch(e){toast('مشكلة: '+e.code)}
    })};
    if(host)q('pk').onclick=()=>{
      o.remove();
      const s=sheet('مدة الطرد',DUR.map((d,i)=>'<button class="btn alt" data-d="'+i+'" style="margin:4px 0">'+d[0]+'</button>').join(''));
      s.o.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=DUR[+b.dataset.d];s.close();ask('تطرد '+p.name+' ('+d[0]+')؟',()=>kick(u,d[1]))});
    };
  }
}

let rushAt=0;
function render(){
  if(!room||!code)return;
  const seated=players.filter(p=>!p.spec),specs=players.filter(p=>p.spec);
  const host=room.host===X.me.uid,mx=room.max||10,half=Math.ceil(mx/2),mode=room.mode||'classic',rush=mode==='rush';
  Bg.room(mode);
  if(room.status==='playing'&&!(Game&&Game.closed(room))){X.A.classList.remove('fix');if(Game)Game.show(code,room,players,askLeave,render);return}
  if(Game&&room.status!=='playing')Game.stop();
  const old=$('ri'),keep=old?old.value:'',foc=!!old&&document.activeElement===old;
  const R=n=>[...Array(n)].map((_,i)=>i),can=(mode==='classic'||MAD_OPEN)&&seated.length>=MINSTART&&room.status!=='playing';
  X.A.classList.remove('fix');
  X.A.innerHTML=(function(){
    const hp=players.find(p=>p.id===room.host)||{},nm0=room.name||('غرفة '+code);
    const sb='width:auto;margin:0;border:0;color:#fff;background:rgba(14,22,60,.72);border-radius:18px;cursor:pointer;font-size:13px;padding:7px 11px';
    const pill='<div style="flex:1;min-width:0;max-width:210px;display:flex;align-items:center;gap:8px;background:rgba(14,22,60,.75);border-radius:26px;padding:5px 14px 5px 6px"><img src="'+esc(hp.photo||'')+'" alt="" style="width:38px;height:38px;border-radius:50%;object-fit:cover;background:#445;flex:none"><div style="min-width:0;display:flex;flex-direction:column"><b style="color:#fff;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(nm0)+'</b><span style="color:#9aa6d0;font-size:11px;direction:ltr;text-align:right">ID: '+code+'</span></div></div>';
    const grp='<div style="display:flex;direction:ltr;align-items:center;gap:6px;flex:none"><button class="lv" id="l" style="padding:7px 12px">✕</button>'+(host&&!rush?'<button id="rdt" style="'+sb+';font-size:18px;padding:5px 10px;line-height:1" title="إعدادات الغرفة">⋮</button>':'')+'<span class="tag '+mode+'" style="white-space:nowrap">'+tagName(mode)+(room.pwh?' 🔒':'')+(room.sorc?' 🧙':'')+'</span><button id="rcn" style="'+sb+'">👥 '+seated.length+'/'+mx+(specs.length?' 👁'+specs.length:'')+'</button></div>';
    return '<div class="top" style="gap:8px;padding:12px">'+pill+grp+'</div>';
  })()+
  rolesRow()+'<div class="scr" style="padding-bottom:190px"><div class="seats" style="min-height:'+(half*68)+'px">'+col(R(half))+
  '<div class="mid"><p class="c" style="font-size:12px">اضغط + لتغيير مكانك</p>'+
  (rush?'<p class="c" style="font-size:14px">⚡ تبدأ لحالها لما يكتمل 6 لاعبين ('+seated.length+'/6)</p>':host?'<button class="btn" id="s" '+(can?'':'disabled')+'>'+(mode!=='classic'&&!MAD_OPEN?'الدموي قريبًا':'ابدأ اللعبة'+(seated.length<MINSTART?' (يحتاج '+MINSTART+')':''))+'</button>':'<p class="c">ننتظر المضيف يبدأ...</p>')+
  '<button class="btn alt" id="iv" style="font-size:15px;padding:12px">📨 دعوة</button></div>'+col(R(mx-half).map(i=>i+half))+'</div></div>'+
  '<div class="rc dock gdock"><div class="rm" id="rm">'+rmsgs()+'</div><div class="rb">'+V.html()+'<input id="ri" maxlength="200" placeholder="رسالة للجميع..."><button id="rs">➤</button></div></div>';
  document.querySelectorAll('[data-seat]').forEach(x=>x.onclick=()=>moveSeat(+x.dataset.seat));
  document.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>profile(x.dataset.p));
  if(rush&&room.status==='lobby'&&seated.length>=6&&Date.now()>=(room.hold||0)&&Date.now()-rushAt>3000){rushAt=Date.now();if(Game)Game.start(code)}
  if(host&&can&&!rush)$('s').onclick=()=>Game?Game.start(code,seated,room):toast('تعذر تحميل اللعبة');
  $('l').onclick=askLeave;
  const rd=$('rdt');if(rd)rd.onclick=roomEdit;
  $('rcn').onclick=playersSheet;
  $('iv').onclick=()=>X.invite(code,room,players.map(p=>p.id));
  $('rs').onclick=rsend;
  $('ri').onkeydown=e=>{if(e.key==='Enter')rsend()};
  $('ri').value=keep;if(foc)$('ri').focus();
  const m=$('rm');m.scrollTop=m.scrollHeight;
  V.force(null);V.bind(toast);
}
async function leave(){
  clearMarker();
  const c=code,me=X.me.uid,host=room&&room.host===me,pub=room&&room.public,st=room&&room.status;
  const next=players.find(p=>p.id!==me);
  stopRoom();
  try{
    if(host&&next&&(pub||st==='playing')){
      /* المضيف مثل أي لاعب: الإدارة تنتقل والعبة تكمل */
      await updateDoc(doc(db,'rooms',c),{host:next.id});
      await deleteDoc(doc(db,'rooms',c,'players',me));
    }else{
      await deleteDoc(doc(db,'rooms',c,'players',me));
      if(host)await deleteDoc(doc(db,'rooms',c));
    }
  }catch(e){}
  X.home();
}
