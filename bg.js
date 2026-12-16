/* خلفيات الشاشات: الدخول، الرئيسية، وكل نوع غرفة */
const IMG={login:'bg-login.jpg',home:'bg-home.jpg',classic:'bg-classic.jpg',mad:'bg-mad.jpg',rush:'bg-rush.jpg'};
let cur='';
export function set(k){
  const el=document.getElementById('bg');
  if(!el||cur===k||!IMG[k])return;
  cur=k;
  el.style.backgroundImage='url('+IMG[k]+'?v=1)';
}
/* نوع الغرفة → الخلفية */
export const room=m=>set(m==='rush'?'rush':m==='mad'?'mad':'classic');
function run(){
  if(document.getElementById('g')&&document.querySelector('.gbtn'))set('login');
  else if(document.getElementById('q1'))set('home');
}
export function init(){
  Object.values(IMG).forEach(u=>{const i=new Image();i.src=u+'?v=1'});
  new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
  run();
}
