/* Общий код: пылинки, курсор, переходы между страницами. Менять не нужно. */
(function(){
const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a);
/* Золотая пыль на фоне */
const cv=document.createElement('canvas');cv.id='bg';document.body.prepend(cv);const x=cv.getContext('2d');let W,H,P=[];
const fit=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};fit();addEventListener('resize',fit);
const mk=(bx,by,b)=>({x:bx==null?R(0,W):bx,y:by==null?H+10:by,vx:b?R(-3,3):R(-.2,.2),vy:b?R(-4,-.5):R(-.7,-.2),r:R(.8,2.4),l:0,m:b?R(60,120):R(300,600),b});
for(let i=0;i<46;i++){const p=mk();p.y=R(0,H);P.push(p)}
(function loop(){requestAnimationFrame(loop);x.clearRect(0,0,W,H);if(P.length<46)P.push(mk());
P=P.filter(p=>{p.l++;const k=p.l/p.m;if(k>=1)return false;p.x+=p.vx;p.y+=p.vy;if(p.b){p.vy+=.04;p.vx*=.99}x.globalAlpha=Math.sin(Math.PI*k)*.8;x.fillStyle='#ecd88f';x.shadowColor='#d4af37';x.shadowBlur=8;x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill();return p.y>-20});x.globalAlpha=1})();
window.embers={burst:(n,bx,by)=>{for(let i=0;i<(n||60);i++)P.push(mk(bx==null?innerWidth/2:bx,by==null?innerHeight/2:by,true))}};
/* Подсказки */
window.toast=t=>{let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),3800)};
/* Курсор (только на компьютере) */
if(matchMedia('(pointer:fine)').matches){const c=document.createElement('div');c.id='cur';document.body.appendChild(c);let tx=0,ty=0,cx=0,cy=0;
addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;c.classList.toggle('big',!!e.target.closest('a,button,.ph'))});
(function f(){requestAnimationFrame(f);cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;c.style.transform='translate('+cx+'px,'+cy+'px)'})()}
/* Плавные переходы */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||a.dataset.go||/^(https?:|mailto:|#)/.test(a.getAttribute('href')))return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>{location.href=a.href},300)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
/* Появление карточек по очереди */
document.querySelectorAll('.card,.ph').forEach((c,i)=>c.style.animationDelay=(i*80)+'ms');
})();
