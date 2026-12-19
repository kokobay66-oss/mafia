/* جلسة واحدة لكل حساب: أي دخول جديد بنفس الحساب يطلّع الجهاز القديم برسالة.
   الإضافة: <script type="module" src="session.js?v=1"></script> قبل </body> في index.html
   ولازم قاعدة sessions في Firestore (موجودة في firestore-votes-rule.txt) */
import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc,deleteDoc,onSnapshot,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const dev=(()=>{try{let d=localStorage.getItem('mj_dev');if(!d){d=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('mj_dev',d)}return d}catch(e){return 'x'+Math.random()}})();
let unsub=null,cur=null;

function dialog(msg,btn,fn){
  document.querySelectorAll('.sess-ov').forEach(x=>x.remove());
  const o=document.createElement('div');o.className='ov dlg sess-ov';o.style.zIndex=10060;
  o.innerHTML='<div class="dg"><p style="line-height:1.9;margin:0 0 14px">'+msg+'</p><button class="btn" id="sok">'+btn+'</button></div>';
  document.body.appendChild(o);
  o.querySelector('#sok').onclick=()=>{o.remove();if(fn)fn()};
}

function start(){
  let app;try{app=getApp()}catch(e){setTimeout(start,300);return}
  const auth=getAuth(app),db=getFirestore(app);

  /* شيل الأونلاين من غرفة الانتظار قبل الطلوع (لو مو مضيف) */
  async function cleanup(uid){
    try{
      const p=await getDoc(doc(db,'presence',uid));
      if(p.exists()){
        const code=p.data().room,r=await getDoc(doc(db,'rooms',code));
        if(r.exists()&&r.data().status==='lobby'&&r.data().host!==uid)await deleteDoc(doc(db,'rooms',code,'players',uid));
        await deleteDoc(doc(db,'presence',uid));
      }
    }catch(e){}
  }

  async function claim(u){
    if(unsub){unsub();unsub=null}
    const my=Math.random().toString(36).slice(2)+Date.now().toString(36);
    cur=my;
    const ref=doc(db,'sessions',u.uid);
    try{await setDoc(ref,{sid:my,dev,at:serverTimestamp()})}catch(e){return}
    let seen=false;
    unsub=onSnapshot(ref,async s=>{
      if(cur!==my)return;
      const d=s.data();if(!d)return;
      if(d.sid===my){seen=true;return}
      if(!seen||s.metadata.hasPendingWrites)return;
      if(unsub){unsub();unsub=null}
      cur=null;
      if(d.dev===dev){
        /* نافذة ثانية بنفس المتصفح: ما نسوي خروج عشان ما نطلّع النافذة الجديدة */
        dialog('حسابك مفتوح في نافذة ثانية، تقدر تلعب منها.','استخدام هذه النافذة بدلها',()=>claim(u));
      }else{
        await cleanup(u.uid);
        try{await signOut(auth)}catch(e){}
        dialog('تم إخراجك من الحساب لأنه فُتح من جهاز آخر.','حسنًا');
      }
    });
  }

  onAuthStateChanged(auth,u=>{
    if(unsub){unsub();unsub=null}
    cur=null;
    if(u)claim(u);
  });
}
start();
