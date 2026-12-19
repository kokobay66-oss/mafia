/* ui.js — تعديلات الشكل: ألقاب، بانر عريض، قلم فخم، أيقونات بدل الإيموجي، زر مساعدة، زر VIP
   الإضافة: <script type="module" src="ui.js?v=1"></script> قبل </body> في index.html */

/* ========== الأيقونات (sprite واحد) ========== */
const SPRITE=`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc928"/><stop offset="1" stop-color="#c98a00"/></linearGradient>
<linearGradient id="g-vio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a99bff"/><stop offset="1" stop-color="#5b4bdb"/></linearGradient>
<linearGradient id="g-tea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee7d8"/><stop offset="1" stop-color="#2b7cff"/></linearGradient>
<linearGradient id="g-ros" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a6b"/><stop offset="1" stop-color="#e0475b"/></linearGradient>
<linearGradient id="g-grn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9af5b4"/><stop offset="1" stop-color="#1fa35c"/></linearGradient>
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
<symbol id="i-game" viewBox="0 0 24 24"><path d="M6.5 7.5h11c3 0 4.7 2.7 5 6l.4 3.2c.2 2-1.2 3.3-2.7 3.3-1.2 0-2-.6-2.8-1.7l-1-1.4c-.4-.5-.9-.7-1.5-.7H9.1c-.6 0-1.1.2-1.5.7l-1 1.4c-.8 1.1-1.6 1.7-2.8 1.7-1.5 0-2.9-1.3-2.7-3.3l.4-3.2c.3-3.3 2-6 5-6z" fill="url(#g-ros)"/><path d="M7.2 11v4M5.2 13h4" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><circle cx="16.8" cy="11.8" r="1.2" fill="#fff"/><circle cx="19.2" cy="14.2" r="1.2" fill="#fff3b0"/></symbol>
<symbol id="i-shop" viewBox="0 0 24 24"><path d="M9 8V7a3 3 0 0 1 6 0v1" stroke="#ffe27a" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M4.8 8h14.4l-1 12.2c-.1.9-.8 1.6-1.7 1.6H7.5c-.9 0-1.6-.7-1.7-1.6z" fill="url(#g-gold)"/><path d="M12 11.6l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" fill="#fff8d6"/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M12 3c5 0 9 3.4 9 7.7s-4 7.7-9 7.7c-.9 0-1.7-.1-2.5-.3L5 20.8l1-3.6C4 15.8 3 13.4 3 10.7 3 6.4 7 3 12 3z" fill="url(#g-tea)"/><circle cx="8" cy="10.8" r="1.3" fill="#fff"/><circle cx="12" cy="10.8" r="1.3" fill="#fff"/><circle cx="16" cy="10.8" r="1.3" fill="#fff"/></symbol>
<symbol id="i-spark" viewBox="0 0 24 24"><path d="M10 3l1.9 5.6 5.6 1.9-5.6 1.9L10 18l-1.9-5.6-5.6-1.9 5.6-1.9z" fill="url(#g-vio)"/><path d="M18.5 12.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="url(#g-gold)"/><path d="M19 2.6l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" fill="#fff3b0"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="7.8" r="4.3" fill="url(#g-grn)"/><path d="M3.8 21c.4-4.6 3.6-7.2 8.2-7.2s7.8 2.6 8.2 7.2z" fill="url(#g-grn)"/><path d="M8.4 7.2a3.6 3.6 0 0 1 3.4-2.8" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round" fill="none"/></symbol>
<symbol id="s-mail" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="3.4" fill="currentColor"/><path d="M4 7.6l8 6 8-6" stroke="rgba(0,0,0,.32)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></symbol>
<symbol id="s-gear" viewBox="0 0 24 24"><g fill="currentColor"><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(45 12 12)"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(90 12 12)"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(135 12 12)"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(180 12 12)"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(225 12 12)"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(270 12 12)"/><rect x="10.3" y="1.8" width="3.4" height="4.6" rx="1.2" transform="rotate(315 12 12)"/><circle cx="12" cy="12" r="7.4"/></g><circle cx="12" cy="12" r="3" fill="rgba(0,0,0,.35)"/></symbol>
<symbol id="s-bell" viewBox="0 0 24 24"><path d="M12 2.6c-3.4 0-6 2.5-6 6v3.6l-1.8 3.2c-.4.7.1 1.6.9 1.6h13.8c.8 0 1.3-.9.9-1.6L18 12.2V8.6c0-3.5-2.6-6-6-6z" fill="currentColor"/><path d="M9.4 19h5.2a2.6 2.6 0 0 1-5.2 0z" fill="currentColor"/><circle cx="12" cy="2.6" r="1.2" fill="currentColor"/></symbol>
<symbol id="s-cam" viewBox="0 0 24 24"><path d="M8.2 6l1.1-2.2h5.4L15.8 6z" fill="currentColor"/><rect x="2.5" y="6" width="19" height="14" rx="4.2" fill="currentColor"/><circle cx="12" cy="13" r="4.6" fill="rgba(0,0,0,.3)"/><circle cx="12" cy="13" r="2.9" fill="currentColor"/><circle cx="11" cy="12" r=".9" fill="rgba(0,0,0,.35)"/><circle cx="18.4" cy="9.2" r="1" fill="rgba(0,0,0,.3)"/></symbol>
<symbol id="s-compose" viewBox="0 0 24 24"><path d="M16.6 3l4.4 4.4-9.6 9.6-5 .6.6-5z" fill="currentColor"/><path d="M4 21h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
<symbol id="s-back" viewBox="0 0 24 24"><path d="M9 4.5l7.5 7.5L9 19.5" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></symbol>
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
.ib.fbtn{width:46px;height:46px;border-radius:16px;border:0;color:#fff;display:flex;align-items:center;justify-content:center;position:relative;transition:transform .15s;
  background:linear-gradient(180deg,#ffffff3d,#ffffff00 52%),linear-gradient(145deg,var(--a),var(--b));
  box-shadow:0 6px 16px var(--s),inset 0 1px 0 #fff7,inset 0 -3px 6px #0003}
.ib.fbtn:active{transform:scale(.92)}
.ib.fbtn .uk{width:24px;height:24px;filter:drop-shadow(0 1px 2px #0005);transition:transform .2s}
.ib.fbtn.v{--a:#a99bff;--b:#5b4bdb;--s:#5b4bdb66}
.ib.fbtn.r{--a:#ff9a6b;--b:#e0475b;--s:#e0475b66}
.ib.fbtn.t{--a:#6ee7d8;--b:#2b7cff;--s:#2b7cff66}
.ib.fbtn.o{--a:#ffd36b;--b:#ee8408;--s:#ee840866}
.ib.fbtn.g{--a:#98a0c4;--b:#454b72;--s:#00000055}
.ib.fbtn.r.open .uk{transform:rotate(45deg)}
.mh>.ib.fbtn#bk,.mh>#bk.ib{width:44px;height:44px}
nav button span[data-ui]{display:flex;justify-content:center;margin-bottom:3px}
nav button .uk{width:29px;height:29px;opacity:.55;filter:saturate(.45);transition:transform .2s,opacity .2s,filter .2s}
nav button.on .uk{opacity:1;filter:drop-shadow(0 0 7px #ffc92899) saturate(1.1);transform:translateY(-2px) scale(1.1)}
/* العدادات */
html .coin{background:linear-gradient(180deg,#ffffff2e,#ffffff0a);border:1.5px solid #ffd84a99;box-shadow:0 3px 10px #0006,inset 0 1px 0 #fff4,0 0 10px #ffc92822;padding:5px 11px 5px 8px;border-radius:22px;font-weight:800;font-size:14px;text-shadow:0 1px 2px #0008;gap:7px}
html .coin .ic{width:22px;height:22px;filter:drop-shadow(0 1px 2px #0007)}
html .plus{background:linear-gradient(145deg,#9af5b4,#1fa35c);color:#fff;width:21px;height:21px;line-height:21px;font-size:16px;font-weight:900;box-shadow:0 0 9px #2fbf7199,inset 0 1px 0 #fff9,inset 0 -2px 3px #0003;text-shadow:0 1px 1px #0005}

/* قلم البانر */
.meh .bnp{width:46px;height:46px;border-radius:50%;padding:0;border:0;background:conic-gradient(from 210deg,#fff3b0,#ffc928,#b87800,#ffe27a,#fff3b0);box-shadow:0 6px 18px #0007,0 0 14px #ffc92866;display:flex;align-items:center;justify-content:center;position:absolute;overflow:visible;transition:transform .15s}
.meh .bnp::before{content:"";position:absolute;inset:3px;border-radius:50%;background:radial-gradient(circle at 35% 25%,#4a3a6e,#1b1230 70%);box-shadow:inset 0 2px 5px #000a}
.meh .bnp .uk{position:relative;width:24px;height:24px;filter:drop-shadow(0 1px 2px #000a)}
.meh .bnp::after{content:"";position:absolute;right:3px;top:3px;width:9px;height:9px;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:uiTw 2.4s ease-in-out infinite}
.meh .bnp:active{transform:scale(.9)}
@keyframes uiTw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1) rotate(45deg)}}

/* بانر عريض (3:1) مثل تيك توك */
html .meh.hasb{padding-top:calc(33.333% + 14px)}
html .meh.hasb .mebg{top:0;left:0;width:100%;height:auto;aspect-ratio:3/1;filter:none;opacity:1;object-position:center;-webkit-mask-image:linear-gradient(#000 55%,transparent 100%);mask-image:linear-gradient(#000 55%,transparent 100%)}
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

/* ===== حلقة الكلام: وهج + غبار أخضر يلف حول الصورة ===== */
html .seat.vspk{box-shadow:0 0 0 2px #4ade80cc,0 0 16px #4ade80!important;animation:vGlow 1.6s ease-in-out infinite}
html .seat.vspk::after,html .seat.vspk::before{content:"";position:absolute;inset:-10px;border-radius:50%;pointer-events:none;z-index:4;background:none;color:inherit;font-size:0}
html .seat.vspk::after{background:
 radial-gradient(circle at 50% 3%,#d6ffe4 0 2px,transparent 3px),radial-gradient(circle at 88% 22%,#7dffa8 0 1.5px,transparent 2.6px),
 radial-gradient(circle at 98% 56%,#d6ffe4 0 2px,transparent 3px),radial-gradient(circle at 80% 92%,#7dffa8 0 1.6px,transparent 2.6px),
 radial-gradient(circle at 32% 97%,#d6ffe4 0 2px,transparent 3px),radial-gradient(circle at 3% 70%,#7dffa8 0 1.5px,transparent 2.6px),
 radial-gradient(circle at 5% 28%,#d6ffe4 0 2px,transparent 3px),radial-gradient(circle at 24% 7%,#7dffa8 0 1.2px,transparent 2.2px);
 animation:vDust 3s linear infinite,vTwk 1.2s ease-in-out infinite alternate}
html .seat.vspk::before{inset:-16px;background:
 radial-gradient(circle at 68% 4%,#9fffc0 0 1.4px,transparent 2.4px),radial-gradient(circle at 96% 38%,#d6ffe4 0 1.2px,transparent 2.2px),
 radial-gradient(circle at 90% 82%,#9fffc0 0 1.6px,transparent 2.6px),radial-gradient(circle at 46% 99%,#d6ffe4 0 1.2px,transparent 2.2px),
 radial-gradient(circle at 10% 86%,#9fffc0 0 1.4px,transparent 2.4px),radial-gradient(circle at 2% 44%,#d6ffe4 0 1.2px,transparent 2.2px),
 radial-gradient(circle at 14% 14%,#9fffc0 0 1.6px,transparent 2.6px);
 animation:vDust 4.6s linear infinite reverse,vTwk 1.7s ease-in-out infinite alternate-reverse}
@keyframes vDust{to{transform:rotate(360deg)}}
@keyframes vTwk{from{opacity:.25}to{opacity:1;filter:drop-shadow(0 0 3px #4ade80)}}
@keyframes vGlow{0%,100%{box-shadow:0 0 0 2px #4ade80cc,0 0 10px #4ade8099}50%{box-shadow:0 0 0 3px #86efac,0 0 22px #4ade80}}
/* زر السماعة: بدون أي حركة */
html #vsp,html #vsp svg,html #vsp.pop svg{animation:none!important;transition:none!important}

/* ===== قائمة نتيجة اللعبة ===== */
html .rso{background:linear-gradient(180deg,rgba(42,26,74,.97),rgba(14,10,32,.97));border:1px solid #ffd84a55;box-shadow:0 12px 44px #000a,0 0 30px #ffc92822}
html .rsh{position:relative;font-size:40px;letter-spacing:1px}
html .rsh.win{background:linear-gradient(180deg,#fff6bf,#ffc928 55%,#d38a00);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 3px 10px #ffb30099)}
html .rsh.lose{color:#b9bff2}
html .rss{position:absolute;width:13px;height:13px;background:#fff7c2;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);opacity:0;animation:uiTw 2.2s ease-in-out infinite;filter:drop-shadow(0 0 3px #ffd54a)}
html .rsh.lose .rss{display:none}
html .rss.a{left:24%;top:2px}html .rss.b{right:22%;top:12px;animation-delay:.7s}html .rss.c{left:42%;bottom:0;animation-delay:1.3s}
html .rsl{background:transparent;margin:10px 12px;display:flex;flex-direction:column;gap:6px;overflow:visible;border-radius:0!important}
html .rsr,html .rsr.b{border-radius:16px;background:linear-gradient(90deg,#ffffff16,#ffffff08);border:1px solid #ffffff1c;color:#fff;padding:6px 10px}
html .rsr.wn{background:linear-gradient(90deg,#ffd84a33,#ffd84a10);border-color:#ffd84aaa;box-shadow:0 0 14px #ffc92833}
html .rsr.d{opacity:.62}
html .rsr img,html .rsr .ph{border-color:#ffffff55}
html .rsr.wn img{border-color:#ffd84a;box-shadow:0 0 9px #ffd84a99}
html .rsn{background:#ffffff1f;color:#fff}html .rsn.f{background:#ffd84a38;color:#ffe9a0}
html .rsx{color:#ffd84a}
html .rsr.wn .rsi{box-shadow:0 0 10px #ffd84a}
html .rsf{background:linear-gradient(145deg,#a99bff,#5b4bdb);box-shadow:0 3px 8px #5b4bdb66}
html .rsb{background:linear-gradient(180deg,#fff3b0,#ffc928 55%,#d38a00);color:#4a2c00;font-weight:900;box-shadow:0 5px 0 #946000,0 8px 16px #0008}

/* ===== صندوق المتجر ===== */
.chestw{position:absolute;left:6px;top:50%;transform:translateY(-50%);width:92px;height:82px;pointer-events:none;z-index:2}
.chestw svg{width:100%;height:100%;overflow:visible}
.chestw .ch-rays{transform-origin:80px 70px;animation:chR 6s linear infinite}
.chestw .ch-glow{animation:chP 2.2s ease-in-out infinite}
.chestw .ch-shine{animation:chS 3.2s ease-in-out infinite}
.chestw .ch-sp{transform-box:fill-box;transform-origin:center;opacity:0;animation:uiTw 2.4s ease-in-out infinite}
.chestw .ch-bob{animation:chB 2.8s ease-in-out infinite}
@keyframes chR{to{transform:rotate(360deg)}}
@keyframes chP{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes chS{0%{transform:translateX(-90px)}55%,100%{transform:translateX(120px)}}
@keyframes chB{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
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
function btns(){
  [['#ml2','s-mail','t'],['#st','s-gear','g'],['#mb,#fb','s-bell','o'],['#mc,#fc','s-cam','r'],['#ms1','s-compose','t']].forEach(([sel,ic,c])=>{
    document.querySelectorAll(sel).forEach(b=>{if(b.dataset.ui)return;b.dataset.ui='1';b.classList.add('fbtn',c);b.innerHTML=use(ic)});
  });
  document.querySelectorAll('#bk,#pvx,#fx').forEach(b=>{
    if(b.dataset.ui)return;b.dataset.ui='1';b.innerHTML=use('s-back');
    if(b.parentElement&&b.parentElement.classList.contains('mh'))b.classList.add('fbtn','g');
  });
}
function nav(){
  const m={play:'i-game',store:'i-shop',msg:'i-chat',mom:'i-spark',me:'i-user'};
  document.querySelectorAll('nav button[data-t]').forEach(b=>{
    const sp=b.querySelector('span');if(!sp||sp.dataset.ui||!m[b.dataset.t])return;
    sp.dataset.ui='1';sp.innerHTML=use(m[b.dataset.t]);
  });
}
const CHEST=`<svg viewBox="0 0 160 140" aria-hidden="true"><defs>
<linearGradient id="chW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5530"/><stop offset=".55" stop-color="#5d3519"/><stop offset="1" stop-color="#3a200d"/></linearGradient>
<linearGradient id="chL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6538"/><stop offset="1" stop-color="#5d3519"/></linearGradient>
<linearGradient id="chG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc928"/><stop offset="1" stop-color="#b87800"/></linearGradient>
<radialGradient id="chGl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc928" stop-opacity=".5"/><stop offset="1" stop-color="#ffc928" stop-opacity="0"/></radialGradient>
<linearGradient id="chRy" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3b0" stop-opacity=".85"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></linearGradient>
<linearGradient id="chSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="chLc"><path d="M24 70Q24 30 80 30Q136 30 136 70Z"/></clipPath>
<clipPath id="chBc"><rect x="22" y="76" width="116" height="52" rx="9"/></clipPath>
</defs>
<g class="ch-rays"><g fill="url(#chRy)">
<path d="M80 70L66 -6L94 -6Z" transform="rotate(0 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(45 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(90 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(135 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(180 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(225 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(270 80 70)"/><path d="M80 70L66 -6L94 -6Z" transform="rotate(315 80 70)"/></g></g>
<ellipse class="ch-glow" cx="80" cy="66" rx="62" ry="34" fill="url(#chGl)"/>
<g class="ch-bob">
<ellipse cx="80" cy="132" rx="58" ry="6" fill="#000" opacity=".35"/>
<rect x="22" y="76" width="116" height="52" rx="9" fill="url(#chW)"/>
<g clip-path="url(#chBc)"><path d="M22 92H138M22 108H138" stroke="#00000040" stroke-width="1.4"/><rect x="18" y="76" width="16" height="56" fill="url(#chG)"/><rect x="126" y="76" width="16" height="56" fill="url(#chG)"/><rect x="22" y="120" width="116" height="8" fill="url(#chG)"/><rect x="22" y="76" width="116" height="5" fill="url(#chG)"/></g>
<g><path d="M30 78Q80 72 130 78V74Q80 66 30 74Z" fill="#ffe27a"/><ellipse cx="62" cy="72" rx="9" ry="3.5" fill="url(#chG)"/><ellipse cx="86" cy="71" rx="10" ry="3.8" fill="url(#chG)"/><ellipse cx="108" cy="73" rx="8" ry="3.2" fill="url(#chG)"/><ellipse cx="46" cy="74" rx="7" ry="3" fill="url(#chG)"/></g>
<rect x="69" y="82" width="22" height="26" rx="5" fill="url(#chG)"/><circle cx="80" cy="93" r="4.4" fill="#5d3519"/><rect x="78.4" y="93" width="3.2" height="8" rx="1.4" fill="#5d3519"/>
<g transform="translate(0,-13) rotate(-5 80 70)">
<path d="M24 70Q24 30 80 30Q136 30 136 70Z" fill="url(#chL)"/>
<g clip-path="url(#chLc)"><path d="M24 54Q80 36 136 54M24 42Q80 28 136 42" stroke="#00000035" stroke-width="1.3" fill="none"/><rect x="24" y="26" width="16" height="48" fill="url(#chG)"/><rect x="120" y="26" width="16" height="48" fill="url(#chG)"/><rect x="24" y="62" width="112" height="8" fill="url(#chG)"/>
<rect class="ch-shine" x="0" y="20" width="26" height="60" fill="url(#chSh)" transform="skewX(-18)"/></g>
<path d="M24 70Q24 30 80 30Q136 30 136 70" stroke="#ffe27a" stroke-width="2" fill="none" opacity=".8"/>
<circle cx="80" cy="50" r="6.5" fill="#e0475b"/><circle cx="78" cy="48" r="2" fill="#fff" opacity=".8"/>
</g></g>
<g fill="#fff7c2" filter="drop-shadow(0 0 3px #ffd54a)">
<path class="ch-sp" d="M26 22l2.4 6.6 6.6 2.4-6.6 2.4L26 40l-2.4-6.6L17 31l6.6-2.4z"/>
<path class="ch-sp" style="animation-delay:.8s" d="M132 16l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z"/>
<path class="ch-sp" style="animation-delay:1.5s" d="M96 4l1.6 4.4 4.4 1.6-4.4 1.6L96 16l-1.6-4.4L90 10l4.4-1.6z"/>
<path class="ch-sp" style="animation-delay:2s" d="M52 8l1.4 3.8 3.8 1.4-3.8 1.4L52 18.4l-1.4-3.8L46.8 13l3.8-1.4z"/>
</g></svg>`;
function store(){
  if(document.getElementById('uichest'))return;
  const h=[...document.querySelectorAll('h1,h2,h3,.mh>*,.sth,.ttl')].find(e=>e.children.length===0&&e.textContent.trim()==='المتجر'&&!e.closest('nav,button'));
  if(!h)return;
  const host=h.closest('.mh')||h.parentElement;
  if(!host)return;
  if(getComputedStyle(host).position==='static')host.style.position='relative';
  host.style.minHeight='88px';
  const w=document.createElement('div');w.id='uichest';w.className='chestw';w.innerHTML=CHEST;
  host.appendChild(w);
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
function run(){rows();pen();msgs();btns();nav();help();vip();store()}

function boot(){
  if(document.getElementById('uic'))return;
  const s=document.createElement('style');s.id='uic';s.textContent=CSS;document.head.appendChild(s);
  document.body.insertAdjacentHTML('afterbegin',SPRITE);
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
  run();
}
if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot);
