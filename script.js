(()=>{
'use strict';
const main=document.querySelector('main'),pages=Array.from(document.querySelectorAll('article')),prev=document.getElementById('prev'),next=document.getElementById('next'),pic=document.querySelector('.artwork'),fx=document.getElementById('effects'),snow=document.getElementById('snow'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const actions=Array.from(next.querySelectorAll('span'));
let step=0,start=null;
function spark(x,y){
 if(motion.matches)return;
 for(let k=0;k<21;k++){
  const a=k*Math.PI*2/21,d=27+Math.random()*100,s=document.createElement('i');
  s.className='mote';
  s.style.cssText='left:'+x+'%;top:'+y+'%;--dx:'+Math.round(d*Math.cos(a))+'px;--dy:'+Math.round(d*Math.sin(a)-17)+'px;animation-delay:'+Math.random()*.22+'s';
  fx.appendChild(s);setTimeout(()=>s.remove(),1800);
 }
}
function fit(){
 main.classList.remove('compact');
 if(window.innerWidth>=880)return;
 const avail=window.innerHeight-(window.innerWidth>540?28:0);
 const nav=document.querySelector('nav');
 if(main.offsetHeight>avail+2){
  main.classList.add('compact');
  main.style.setProperty('--art-w','120px');
  const header=document.getElementById('year').offsetHeight+29;
  const copy=document.querySelector('.copy').offsetHeight;
  const natural=main.offsetWidth;
  const w=Math.floor((avail-header-copy-nav.offsetHeight-18)*480/358);
  main.style.setProperty('--art-w',Math.max(183,Math.min(w,natural-30))+'px');
 }
}
if(document.fonts)document.fonts.ready.then(fit);
window.addEventListener('resize',fit);
fit();
function go(n){
 if(n<0||n>3||n===step)return;
 let forward=n>step;step=n;
 main.dataset.step=String(n);
 pages.forEach((v,i)=>v.hidden=i!==n);actions.forEach((v,i)=>v.hidden=i!==n);
 prev.hidden=n===0;
 if(!n&&document.activeElement===prev)next.focus({preventScroll:true});
 if(forward){
  let xy=main.classList.contains('kids')?[[70,54],[72,16],[73,68]]:main.classList.contains('city')?[[50,23],[76,9],[23,20]]:[[50,56],[49,77],[52,36]];
  spark(...xy[n-1]);
 }
 fit();window.scrollTo(0,0);
}
prev.addEventListener('click',()=>go(step-1));
next.addEventListener('click',()=>go((step+1)%4));
pic.addEventListener('click',e=>{
 if(step!==3)go(step+1);
 else{const bounds=pic.getBoundingClientRect();spark(100*(e.clientX-bounds.left)/bounds.width,100*(e.clientY-bounds.top)/bounds.height)}
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowLeft')go(step-1);
 if(e.key==='ArrowRight')go(step+1);
});
main.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
main.addEventListener('touchend',e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 start=null;if(Math.abs(dx)>58&&Math.abs(dx)>1.6*Math.abs(dy)){if(e.cancelable)e.preventDefault();go(step+(dx>0?-1:1));}
},{passive:false});
main.addEventListener('touchcancel',()=>start=null);
for(let j=0;j<54;j++){
 const v=document.createElement('i'),d=1+Math.random()*3.8;
 v.style.cssText='left:'+Math.random()*99+'%;width:'+d+'px;height:'+d+'px;opacity:'+(Math.random()*.55+.16)+';animation-duration:'+(9+Math.random()*13)+'s;animation-delay:-'+Math.random()*21+'s';
 snow.appendChild(v);
}
})();
