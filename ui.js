/* ui.js — تعديلات الشكل: ألقاب، بانر عريض، قلم فخم، أيقونات بدل الإيموجي، زر مساعدة، زر VIP
   الإضافة: <script type="module" src="ui.js?v=1"></script> قبل </body> في index.html */

/* ========== الأيقونات (sprite واحد) ========== */
const SPRITE=`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc928"/><stop offset="1" stop-color="#c98a00"/></linearGradient>
<linearGradient id="g-vio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a99bff"/><stop offset="1" stop-color="#5b4bdb"/></linearGradient>
<linearGradient id="g-tea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee7d8"/><stop offset="1" stop-color="#2b7cff"/></linearGradient>
<linearGradient id="g-ros" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a6b"/><stop offset="1" stop-color="#e0475b"/></linearGradient>
<linearGradient id="g-pen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd84a"/><stop offset="1" stop-color="#b87800"/></linearGradient>
</defs>
<symbol id="i-badge" viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z" fill="url(#g-gold)"/><path d="M12 4.2l6 2.2v4.6c0 3.9-2.5 7-6 8.8-3.5-1.8-6-4.9-6-8.8V6.4z" fill="#0000001f"/><path d="M12 7.2l1.5 3.1 3.4.5-2.5 2.4.6 3.4L12 14.9 9 16.6l.6-3.4-2.5-2.4 3.4-.5z" fill="#fff8d6"/></symbol>
<symbol id="i-title" viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 4.5 16.5 12 21 8l-1.8 10.5H4.8z" fill="url(#g-gold)"/><path d="M5 19.4h14v2H5z" fill="url(#g-gold)"/><circle cx="3" cy="8" r="1.5" fill="#fff3b0"/><circle cx="21" cy="8" r="1.5" fill="#fff3b0"/><circle cx="12" cy="4.5" r="1.5" fill="#fff3b0"/><circle cx="12" cy="14.5" r="1.7" fill="#e0475b"/></symbol>
<symbol id="i-moment" viewBox="0 0 24 24"><path d="M8.3 6.5l1.2-2h5l1.2 2z" fill="url(#g-vio)"/><rect x="2.5" y="6.5" width="19" height="14" rx="4" fill="url(#g-vio)"/><circle cx="12" cy="13.6" r="4.6" fill="#fff"/><circle cx="12" cy="13.6" r="2.8" fill="url(#g-tea)"/><circle cx="18" cy="9.8" r="1" fill="#fff"/></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M1.8 12S5.4 5.5 12 5.5 22.2 12 22.2 12 18.6 18.5 12 18.5 1.8 12 1.8 12z" fill="url(#g-tea)"/><circle cx="12" cy="12" r="4.2" fill="#fff"/><circle cx="12" cy="12" r="2.2" fill="#1d1a2b"/><circle cx="11.1" cy="11.1" r=".8" fill="#fff"/></symbol>
<symbol id="s-friends" viewBox="0 0 24 24"><circle cx="9" cy="8.3" r="3.5" fill="currentColor"/><path d="M2.5 19.5c.4-3.6 3-5.8 6.5-5.8s6.1 2.2 6.5 5.8z" fill="currentColor"/><circle cx="17" cy="9.2" r="2.8" fill="currentColor" opacity=".75"/><path d="M16.6 13.8c2.8.1 4.7 1.9 5 4.6h-4.4c-.1-1.8-.3-3.3-.6-4.6z" fill="currentColor" opacity=".75"/></symbol>
<symbol id="s-plus" viewBox="0 0 24 24"><path d="M12 4.5v15M4.5 12h15" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" fill="none"/></symbol>
<symbol id="s-pen" viewBox="0 0 24 24"><path d="M15.2 3.6l5.2 5.2-10.7 10.7-6 1 1-6z" fill="url(#g-pen)"/><path d="M15.2 3.6l5.2 5.2-1.7 1.7-5.2-5.2z" fill="#ff7a59"/><path d="M3.7 15.5l4.8 4.8-5.2 1z" fill="#f6dcaa"/><path d="M3.1 21.4l1-3.5 2.5 2.5z" fill="#3a2a10"/><path d="M13 7.6l3.6 3.6" stroke="#fff" stroke-opacity=".6" stroke-width="1" stroke-linecap="round"/></symbol>
<symbol id="s-help" viewBox="0 0 24 24"><path d="M8.6 9.2a3.5 3.5 0 1 1 5.5 2.9c-1.1.8-2.1 1.5-2.1 3" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/></symbol>
<symbol id="s-addf" viewBox="0 0 24 24"><circle cx="9.5" cy="8.3" r="3.6" fill="currentColor"/><path d="M2.5 19.6c.4-3.7 3.2-5.9 7-5.9 1.3 0 2.4.2 3.4.7v5.2z" fill="currentColor"/><path d="M18 11v7M14.5 14.5h7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
<symbol id="s-group" viewBox="0 0 24 24"><circle cx="12" cy="7.8" r="3.3" fill="currentColor"/><path d="M6.5 19c.3-3.3 2.6-5.2 5.5-5.2s5.2 1.9 5.5 5.2z" fill="currentColor"/><circle cx="4.9" cy="10" r="2.3" fill="currentColor" opacity=".7"/><circle cx="19.1" cy="10" r="2.3" fill="currentColor" opacity=".7"/><path d="M1.5 18c.2-2.2 1.5-3.6 3.4-3.6.5 0 1 .1 1.4.3-.8.9-1.3 1.9-1.5 3.3zM22.5 18c-.2-2.2-1.5-3.6-3.4-3.6-.5 0-1 .1-1.4.3.8.9 1.3 1.9 1.5 3.3z" fill="currentColor" opacity=".7"/></symbol>
<symbol id="s-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" stroke="currentColor" stroke-width="2.6" fill="none"/><path d="M15.2 15.2L21 21" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></symbol>
<symbol id="s-crown" viewBox="0 0 24 24"><path d="M2.5 7.5l5 4.5L12 4l4.5 8 5-4.5-2 11.5h-15z" fill="currentColor"/><rect x="5" y="19.6" width="14" height="2.2" rx="1.1" fill="currentColor"/></symbol>
</svg>`;
const use=(id,cls)=>'<svg class="'+(cls||'uk')+'" viewBox="0 0 24 24" aria-hidden="true"><use href="#'+id+'"/></svg>';

/* ========== التنسيق ========== */
const CSS=`
.uk{width:26px;height:26px;flex:none;display:inline-block;vertical-align:middle;pointer-events:none}
.ir .k{display:flex;align-items:center;gap:12px}
.ir .k .uk{width:30px;height:30px;filter:drop-shadow(0 2px 3px #0003)}
.menu div{display:flex;align-items:center;gap:12px}
.menu div *{pointer-events:none}
.menu .mic{width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center;color:#fff;flex:none}
.menu .mic .uk{width:20px;height:20px}
.mic.a{background:linear-gradient(145deg,#ff9a6b,#e0475b)}.mic.b{background:linear-gradient(145deg,#a99bff,#5b4bdb)}.mic.c{background:linear-gradient(145deg,#6ee7d8,#2b7cff)}

/* أزرار الرسائل */
.ib.fbtn{width:46px;height:46px;border-radius:16px;border:0;color:#fff;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;transition:transform .15s,box-shadow .15s;box-shadow:inset 0 1px 0 #fff7,inset 0 -3px 6px #0003}
.ib.fbtn::before{content:"";position:absolute;left:-30%;top:-60%;width:160%;height:100%;background:linear-gradient(180deg,#ffffff55,transparent);transform:rotate(-8deg);pointer-events:none}
.ib.fbtn:active{transform:scale(.92)}
.ib.fbtn .uk{width:24px;height:24px;filter:drop-shadow(0 1px 2px #0005)}
.ib.fbtn.v{background:linear-gradient(145deg,#a99bff,#5b4bdb);box-shadow:0 6px 16px #5b4bdb66,inset 0 1px 0 #fff7,inset 0 -3px 6px #0003}
.ib.fbtn.r{background:linear-gradient(145deg,#ff9a6b,#e0475b);box-shadow:0 6px 16px #e0475b66,inset 0 1px 0 #fff7,inset 0 -3px 6px #0003}
.ib.fbtn.r.open .uk{transform:rotate(45deg)}
.ib.fbtn .uk{transition:transform .2s}

/* قلم البانر */
.meh .bnp{width:46px;height:46px;border-radius:50%;padding:0;border:0;background:conic-gradient(from 210deg,#fff3b0,#ffc928,#b87800,#ffe27a,#fff3b0);box-shadow:0 6px 18px #0007,0 0 14px #ffc92866;display:flex;align-items:center;justify-content:center;position:absolute;overflow:visible;transition:transform .15s}
.meh .bnp::before{content:"";position:absolute;inset:3px;border-radius:50%;background:radial-gradient(circle at 35% 25%,#4a3a6e,#1b1230 70%);box-shadow:inset 0 2px 5px #000a}
.meh .bnp .uk{position:relative;width:24px;height:24px;filter:drop-shadow(0 1px 2px #000a)}
.meh .bnp::after{content:"";position:absolute;right:3px;top:3px;width:9px;height:9px;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:uiTw 2.4s ease-in-out infinite}
.meh .bnp:active{transform:scale(.9)}
@keyframes uiTw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1) rotate(45deg)}}

/* بانر عريض (3:1) مثل تيك توك */
html .meh.hasb{padding-top:calc(33.333% + 14px)}
html .meh.hasb .mebg{top:0;left:0;width:100%;height:auto;aspect-ratio:3/1;filter:none;opacity:1;object-position:center;-webkit-mask-image:none;mask-image:none}
html .meh.hasb.nob .mebg{filter:blur(14px) saturate(1.3);opacity:.75;transform:scale(1.1)}
html .meh.hasb .mer{align-items:flex-start}
html .meh.hasb .mepic{margin-top:-46px;border:4px solid #fff;border-radius:28px;box-shadow:0 6px 20px #0004}
html .meh.hasb .men{padding-top:6px}
html .meh.hasb::after{display:none}

/* زر المساعدة */
.ib.helpb{width:44px;height:44px;border-radius:50%;border:0;color:#3a2600;background:linear-gradient(145deg,#fff3b0,#ffc928 55%,#c98a00);box-shadow:0 4px 12px #c98a0066,inset 0 1px 0 #fff9,inset 0 -3px 5px #7a4a0055;display:flex;align-items:center;justify-content:center;font-size:0}
.ib.helpb .uk{width:24px;height:24px}
.helpq{margin:8px 0;border:1px solid var(--bd);border-radius:14px;background:var(--bg);overflow:hidden}
.helpq summary{padding:14px 16px;font-weight:800;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center}
.helpq summary::-webkit-details-marker{display:none}
.helpq summary::after{content:"+";font-size:20px;color:#c98a00;transition:transform .2s}
.helpq[open] summary::after{transform:rotate(45deg)}
.helpq p{margin:0;padding:0 16px 14px;font-size:14px;line-height:1.8}

/* زر VIP ثلاثي الأبعاد */
.vipb{position:relative;width:100%;margin:14px 0 6px;padding:16px 0 18px;border:0;border-radius:20px;cursor:pointer;overflow:hidden;color:#4a2c00;font-size:26px;font-weight:900;letter-spacing:5px;display:flex;align-items:center;justify-content:center;gap:12px;
  background:linear-gradient(180deg,#fff6bf 0%,#ffd84a 38%,#f0a90a 62%,#ffcf3f 100%);
  box-shadow:inset 0 2px 0 #fffbe0,inset 0 -5px 8px #a5650055,inset 3px 0 6px #fff6,inset -3px 0 6px #a5650044,0 7px 0 #946000,0 9px 0 #5a3a00,0 16px 22px #000a,0 0 24px #ffc92855;
  text-shadow:0 1px 0 #fff9,0 -1px 0 #a5650077;transition:transform .12s,box-shadow .12s}
.vipb .uk{width:30px;height:30px;color:#6b3f00;filter:drop-shadow(0 1px 0 #fff9)}
.vipb::before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#fffbe6cc 50%,transparent 65%) 160% 0/260% 100%;mix-blend-mode:soft-light;animation:uiSh 3.4s ease-in-out infinite;pointer-events:none}
.vipb::after{content:"";position:absolute;left:8px;right:8px;top:4px;height:42%;border-radius:16px 16px 40px 40px;background:linear-gradient(180deg,#fffffd88,transparent);pointer-events:none}
@keyframes uiSh{0%{background-position:160% 0}55%,100%{background-position:-60% 0}}
.vipb:active{transform:translateY(5px);box-shadow:inset 0 2px 0 #fffbe0,inset 0 -5px 8px #a5650055,0 2px 0 #946000,0 3px 0 #5a3a00,0 6px 10px #000a,0 0 16px #ffc92844}
`;

/* ========== أدوات ========== */
const $=s=>document.querySelector(s);
const toast=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)};
const sheet=(title,html)=>{
  const o=document.createElement('div');o.className='ov';
  o.innerHTML='<div class="sh"><div class="shh"><b>'+title+'</b><button class="mini" id="uix">✕</button></div>'+html+'</div>';
  document.body.appendChild(o);
  o.onclick=e=>{if(e.target===o||e.target.id==='uix')o.remove()};
};
const HELP=[
  ['كيف أبدأ لعبة؟','من الصفحة الرئيسية اختر كلاسيكي أو جنون المافيا للدخول لغرفة عشوائية، أو مخصص لتسوي غرفتك. اجلس على مقعد (زر +) لين يكتمل العدد وتبدأ اللعبة.'],
  ['وش هو Rush؟','وضع سريع تبدأ فيه اللعبة تلقائيًا أول ما يكتمل 6 لاعبين.'],
  ['كيف أضيف صديق؟','من تبويب الرسائل اضغط زر + ثم "إضافة صديق" وأدخل رقم الـ ID حقه.'],
  ['كيف أغيّر اسمي أو صورتي؟','الإعدادات ← إدارة الحساب، أو اضغط على بطاقتك في تبويب "أنا".'],
  ['كيف أغيّر البانر؟','في تبويب "أنا" اضغط القلم الذهبي أعلى البانر.'],
  ['شرح الأدوار','من الصفحة الرئيسية اضغط "التعليمات" وتلقى شرح كل دور.']
];
const helpSheet=()=>sheet('المساعدة',HELP.map(q=>'<details class="helpq"><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>').join(''));

/* ========== الباتشات (تتكرر مع تغيّر الصفحة) ========== */
function rows(){
  const rep=(id,ic,label)=>{
    const k=document.querySelector('#'+id+' .k');if(!k||k.dataset.ui)return;
    k.dataset.ui='1';k.innerHTML=use(ic)+'<span>'+label+'</span>';
  };
  rep('m-bd','i-badge','الشارات');rep('m-mo','i-moment','لحظاتي');rep('m-vi','i-eye','الزوار');
  /* زر الألقاب تحت الشارات */
  const bd=document.getElementById('m-bd');
  if(bd&&!document.getElementById('m-tt')){
    const r=document.createElement('div');r.className='ir';r.id='m-tt';
    r.innerHTML='<span class="k" data-ui="1">'+use('i-title')+'<span>الألقاب</span></span><span class="v"></span>';
    r.onclick=()=>toast('الألقاب قريبًا');
    bd.after(r);
  }
}
function pen(){
  document.querySelectorAll('.bnp:not([data-ui])').forEach(b=>{b.dataset.ui='1';b.innerHTML=use('s-pen')});
}
function msgs(){
  const fr=document.getElementById('fr'),pl=document.getElementById('pl');
  if(fr&&!fr.dataset.ui){fr.dataset.ui='1';fr.classList.add('fbtn','v');fr.innerHTML=use('s-friends')}
  if(pl&&!pl.dataset.ui){pl.dataset.ui='1';pl.classList.add('fbtn','r');pl.innerHTML=use('s-plus')}
  const mn=document.getElementById('mn');
  if(pl)pl.classList.toggle('open',!!mn);
  if(mn&&!mn.dataset.ui){
    mn.dataset.ui='1';
    const m={f:['s-addf','a','إضافة صديق'],c:['s-group','b','إنشاء مجموعة'],s:['s-search','c','البحث عن مجموعة']};
    mn.querySelectorAll('[data-a]').forEach(d=>{const x=m[d.dataset.a];if(x)d.innerHTML='<span class="mic '+x[1]+'">'+use(x[0])+'</span><span>'+x[2]+'</span>'});
  }
}
function help(){
  if(!document.getElementById('s-ac'))return;
  const sp=document.querySelector('.mh>span[style*="44px"]');
  if(!sp||sp.dataset.ui)return;
  const b=document.createElement('button');b.className='ib helpb';b.dataset.ui='1';b.setAttribute('aria-label','المساعدة');
  b.innerHTML=use('s-help');b.onclick=helpSheet;sp.replaceWith(b);
}
function vip(){
  const off=document.getElementById('off');
  if(!off||document.getElementById('vip'))return;
  const b=document.createElement('button');b.id='vip';b.className='vipb';
  b.innerHTML=use('s-crown')+'<span>VIP</span>';
  b.onclick=()=>{window.dispatchEvent(new Event('mj-vip'));toast('VIP قريبًا')};
  off.after(b);
}
function run(){rows();pen();msgs();help();vip()}

function boot(){
  if(document.getElementById('uic'))return;
  const s=document.createElement('style');s.id='uic';s.textContent=CSS;document.head.appendChild(s);
  document.body.insertAdjacentHTML('afterbegin',SPRITE);
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
  run();
}
if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot);
