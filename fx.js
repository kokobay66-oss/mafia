/* أنيميشن العملات (خفيف وفي مكانه): نبضة + عدّاد + شارة +الرقم + لمعات حول العداد.
   ما يشتغل عند تسجيل الدخول أو تبديل الحساب، بس لما تزيد عملاتك فعلًا (مهام، يومي، بريد...) */
let X=null,last=null,busy=Promise.resolve(),ac=null;
const fmt=n=>Number(n||0).toLocaleString('en');
const numNode=c=>c&&[...c.childNodes].find(n=>n.nodeType===3);
export function init(c){X=c;setInterval(tick,250)}
function tick(){
  const p=X&&X.prof;
  if(!p||!X.me){last=null;return}               /* تسجيل خروج: نصفّر المرجع */
  const u=X.me.uid,c=p.coins||0,g=p.gems||0,key=(p.pid||'')+'|'+(p.name||'');
  /* أول قراءة، أو تغيّر الحساب/البروفايل (دخول حساب ثاني): نثبّت الأرقام بدون أنميشن */
  if(!last||last.u!==u||last.key!==key){last={u,key,c,g};return}
  if(c>last.c){const a=[c-last.c,last.c,c];busy=busy.then(()=>play('coin',...a))}
  if(g>last.g){const a=[g-last.g,last.g,g];busy=busy.then(()=>play('gem',...a))}
  last.c=c;last.g=g;
}
const audio=()=>{
  try{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state==='suspended')ac.resume()}catch(e){}
  return ac;
};
const sv=()=>{try{const x=localStorage.getItem('mj_sfx');return x===null?1:Math.max(0,Math.min(1,(+x||0)/100))}catch(e){return 1}};
function ding(f,when,v){
  const a=audio();if(!a)return;
  v=(v||.07)*sv();if(v<=0)return;
  try{
    const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();
    o.type='triangle';o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.07,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);
    o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.22);
  }catch(e){}
}
function target(type){
  const cls=type==='gem'?'.ic-mafia':'.ic-det';
  const chip=[...document.querySelectorAll('.coin')].find(c=>c.querySelector(cls));
  if(chip){
    const r=(chip.querySelector(cls)||chip).getBoundingClientRect();
    if(r.width>0&&r.height>0)return {x:r.left+r.width/2,y:r.top+r.height/2,chip};
  }
  return {x:window.innerWidth-70,y:34,chip:null};
}
function play(type,amount,from,to){
  return new Promise(res=>{
    try{
      if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){res();return}
      run(type,amount,from,to,res);
    }catch(e){res()}
  });
}
function run(type,amount,from,to,done){
  const tg=target(type),chip=tg.chip;
  if(!chip){done();return}                       /* ما فيه عداد على الشاشة = ما فيه أنميشن */
  const ic=type==='gem'?'.ic-mafia':'.ic-det',icon=chip.querySelector(ic),gold=type==='gem'?'#ff5b6e':'#ffd24c',nn=numNode(chip);
  const r=chip.getBoundingClientRect();
  const ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;z-index:10050;pointer-events:none;overflow:hidden';
  document.body.appendChild(ov);
  const el=(css,html)=>{const d=document.createElement('div');d.style.cssText=css;if(html)d.innerHTML=html;ov.appendChild(d);return d};
  [523,659,784].forEach((f,i)=>ding(f,i*.09,.05));
  /* 1) العداد نفسه ينبض بتوهج ذهبي، بدون ما يتحرك من مكانه */
  chip.animate([{transform:'scale(1)',boxShadow:'0 0 0 0 '+gold+'00'},{transform:'scale(1.12)',boxShadow:'0 0 16px 3px '+gold+'aa',offset:.35},{transform:'scale(1)',boxShadow:'0 0 0 0 '+gold+'00'}],{duration:900,easing:'ease-out'});
  /* 2) الأيقونة تلف لفة وحدة */
  if(icon)icon.animate([{transform:'rotateY(0deg) scale(1)'},{transform:'rotateY(360deg) scale(1.25)',offset:.5},{transform:'rotateY(720deg) scale(1)'}],{duration:900,easing:'ease-in-out'});
  /* 3) الرقم يعدّ من القديم للجديد */
  if(nn){
    const t0=performance.now(),D=950;
    (function up(){const k=Math.min(1,(performance.now()-t0)/D);if(nn.isConnected)nn.nodeValue=fmt(Math.round(from+(to-from)*(1-Math.pow(1-k,3))));if(k<1&&nn.isConnected)requestAnimationFrame(up)})();
  }
  /* 4) شارة +الرقم تظهر تحت العداد في مكانها وتختفي */
  const bx=r.left+r.width/2,by=r.bottom+6;
  const b=el('position:absolute;left:'+bx+'px;top:'+by+'px;transform:translateX(-50%);padding:2px 10px;border-radius:12px;background:rgba(20,14,30,.88);border:1px solid '+gold+'99;color:'+gold+';font-weight:900;font-size:14px;direction:ltr;box-shadow:0 0 10px '+gold+'55;white-space:nowrap','+'+fmt(amount));
  b.animate([{opacity:0,transform:'translateX(-50%) scale(.6)'},{opacity:1,transform:'translateX(-50%) scale(1.12)',offset:.2},{opacity:1,transform:'translateX(-50%) scale(1)',offset:.35},{opacity:1,transform:'translateX(-50%) scale(1)',offset:.75},{opacity:0,transform:'translateX(-50%) scale(1)'}],{duration:1500,fill:'both'});
  /* 5) كم لمعة حول العداد */
  for(let i=0;i<7;i++){
    const a=i/7*6.283+Math.random()*.6,rx=r.width/2+8,ry=r.height/2+6;
    const s=el('position:absolute;left:'+(r.left+r.width/2+Math.cos(a)*rx)+'px;top:'+(r.top+r.height/2+Math.sin(a)*ry)+'px;margin:-6px 0 0 -6px;font-size:12px;color:'+(i%2?'#fff':gold)+';text-shadow:0 0 6px '+gold,'✦');
    s.animate([{transform:'scale(0) rotate(0deg)',opacity:0},{transform:'scale(1.2) rotate(90deg)',opacity:1,offset:.5},{transform:'scale(0) rotate(180deg)',opacity:0}],{duration:650,delay:100+i*70,fill:'both'});
  }
  setTimeout(()=>{if(nn&&nn.isConnected)nn.nodeValue=fmt(to);ov.remove();done()},1550);
}
