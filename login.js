/* طرق دخول إضافية: فيسبوك، X (تويتر)، وضيف */
import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,signInWithPopup,signInAnonymously,FacebookAuthProvider,TwitterAuthProvider} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const FB='<svg viewBox="0 0 24 24"><path fill="#fff" d="M13.5 22v-8h2.7l.5-3.2h-3.2V8.7c0-.9.4-1.7 1.8-1.7h1.5V4.2S15.1 4 13.9 4c-2.6 0-4.2 1.5-4.2 4.3v2.5H7v3.2h2.7v8z"/></svg>';
const XI='<svg viewBox="0 0 24 24"><path fill="#fff" d="M18.2 2h3.3l-7.2 8.3L22.8 22h-6.6l-5.2-6.8L5 22H1.7l7.7-8.8L1.2 2h6.8l4.7 6.2zm-1.2 18h1.8L7.1 3.9H5.2z"/></svg>';
const MSG={
  'auth/operation-not-allowed':'طريقة الدخول هذي ما انفعلت في Firebase بعد',
  'auth/account-exists-with-different-credential':'هذا الإيميل مسجّل بطريقة دخول ثانية، ادخل بنفس الطريقة القديمة',
  'auth/unauthorized-domain':'الدومين غير مصرّح في Firebase',
  'auth/popup-blocked':'المتصفح منع النافذة، اسمح بالنوافذ المنبثقة',
  'auth/popup-closed-by-user':'',
  'auth/cancelled-popup-request':''
};
const say=m=>{const e=document.getElementById('e');if(e)e.textContent=m};
const fail=e=>{const c=(e&&e.code)||'';say(c in MSG?MSG[c]:'ما انفتح الدخول: '+c)};
function run(){
  const g=document.getElementById('g');
  if(!g||document.getElementById('lgx'))return;
  const box=document.createElement('div');box.id='lgx';
  box.innerHTML='<button class="gbtn" id="lfb" style="background:#1877f2;color:#fff;border-color:#1877f2;margin-top:10px">'+FB+'<span>الدخول عن طريق فيسبوك</span></button>'+
    '<button class="gbtn" id="lxx" style="background:#000;color:#fff;border-color:#333;margin-top:10px">'+XI+'<span>الدخول عن طريق X (تويتر)</span></button>'+
    '<button class="btn ghost" id="lgs" style="margin-top:10px">👤 الدخول كضيف</button>'+
    '<p class="c" style="font-size:11px;margin:4px 0 0">حساب الضيف مؤقت: لو سجلت خروج أو مسحت بيانات المتصفح تضيع بياناتك</p>';
  g.after(box);
  const auth=()=>getAuth(getApp());
  document.getElementById('lfb').onclick=()=>signInWithPopup(auth(),new FacebookAuthProvider()).catch(fail);
  document.getElementById('lxx').onclick=()=>signInWithPopup(auth(),new TwitterAuthProvider()).catch(fail);
  document.getElementById('lgs').onclick=()=>signInAnonymously(auth()).catch(fail);
}
export function init(){
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
  run();
}
