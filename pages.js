/* Логика отдельных страниц. Менять не нужно. */
const $=s=>document.querySelector(s),P=document.body.dataset.p;

/* Заставка: переход через золотую «радужку» */
if(P==='home'){$('#go').onclick=e=>{e.preventDefault();const i=$('.iris');i.classList.add('go');embers.burst(80);setTimeout(()=>location.href='menu.html',900)}}

/* Меню: пасхалка, 5 нажатий на заголовок */
if(P==='menu'){let n=0;$('#ttl').onclick=()=>{if(++n===5){n=0;embers.burst(90);toast('🕰 Ты нашёл тайный знак: у этого подарка есть хранитель времени. С днём рождения, пап!')}}}

/* Письмо: конверт открывается, абзацы появляются по очереди */
if(P==='letter'){const env=$('#env'),sh=$('#sheet');const open=()=>{env.classList.add('open');setTimeout(()=>{sh.classList.add('on');sh.querySelectorAll('p').forEach((p,i)=>p.style.animationDelay=(.6+i*.9)+'s')},700)};env.onclick=open;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')open()}}

/* Альбом и просмотр на весь экран */
if(P==='album'){const g=$('#grid'),lb=$('#lb'),box=$('#lbox'),cap=$('#lcap'),num=$('#lnum');let cur=0;
const media=(p,i,cls)=>{const im=new Image();im.alt=p.cap;im.onerror=()=>{const d=document.createElement('div');d.className=cls;d.textContent=i+1;im.replaceWith(d)};im.src=p.src;return im};
PHOTOS.forEach((p,i)=>{const b=document.createElement('button');b.className='ph';b.setAttribute('aria-label',p.cap);const w=document.createElement('div');w.className='im';w.appendChild(media(p,i,'ph-n'));b.appendChild(w);b.insertAdjacentHTML('beforeend','<span>'+p.cap+'</span>');b.onclick=()=>show(i,true);g.appendChild(b)});
function show(i,first){cur=(i+PHOTOS.length)%PHOTOS.length;const p=PHOTOS[cur];if(first){lb.classList.add('on');requestAnimationFrame(()=>lb.classList.add('show'))}
lb.classList.add('sw');setTimeout(()=>{box.innerHTML='';box.appendChild(media(p,cur,'big'));cap.textContent=p.cap;num.textContent=(cur+1)+' / '+PHOTOS.length;lb.classList.remove('sw')},first?0:200)}
const close=()=>{lb.classList.remove('show');setTimeout(()=>lb.classList.remove('on'),350)};
$('#lx').onclick=close;$('#lp').onclick=()=>show(cur-1);$('#ln').onclick=()=>show(cur+1);lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))})}

/* Торт: загадать желание → задуть кнопкой или голосом → конфетти */
if(P==='cake'){const cs=$('#candles'),scene=$('#scene'),wish=$('#wish'),act=$('#act');let blown=false,N=7;
for(let i=0;i<N;i++)cs.insertAdjacentHTML('beforeend','<div class="cd"><i class="fm"></i></div>');
let eg=0;$('#plate').onclick=()=>{if(++eg===5){eg=0;toast('Не торопись, сначала загадай желание 😉')}};
act.innerHTML='<button class="btn" id="b1">Загадать желание</button>';
$('#b1').onclick=()=>{wish.innerHTML='Закрой глаза и загадай желание… <span class="st">✦</span><span class="st">✦</span><span class="st">✦</span>';act.innerHTML='';embers.burst(40,innerWidth/2,innerHeight/2);
setTimeout(()=>{wish.textContent='Желание загадано. Теперь задуй свечи!';act.innerHTML='<button class="btn" id="b2">Задуть свечи</button><button class="btn ghost" id="b3">🎤 Задуть голосом</button>';$('#b2').onclick=blow;$('#b3').onclick=mic},3800)};
function blow(){if(blown)return;blown=true;act.innerHTML='';[...cs.children].forEach((c,i)=>setTimeout(()=>c.classList.add('out'),i*140));
setTimeout(()=>{scene.classList.add('dark');wish.innerHTML='<b style="font-size:30px;color:#fff3c4">С днём рождения, папа! 🎉</b>';confetti();act.innerHTML='<a class="btn ghost" href="menu.html">← В меню</a>'},N*140+600)}
async function mic(){try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),a=new(window.AudioContext||webkitAudioContext)(),an=a.createAnalyser();an.fftSize=512;a.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.fftSize);let hot=0;wish.textContent='Слушаю… дунь в микрофон!';
(function l(){if(blown)return;an.getByteTimeDomainData(d);let m=0;for(const v of d)m=Math.max(m,Math.abs(v-128));hot=m>60?hot+1:0;if(hot>5){s.getTracks().forEach(t=>t.stop());a.close();blow();return}requestAnimationFrame(l)})()}catch(e){wish.textContent='Микрофон недоступен, просто нажми «Задуть свечи» 🙂'}}
function confetti(){const c=$('#conf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=['#ecd88f','#d4af37','#fff3c4','#5b8cff','#ffffff'];let p=[];for(let i=0;i<160;i++)p.push({x:Math.random()*c.width,y:-Math.random()*c.height*.6,vy:2+Math.random()*3,vx:(Math.random()-.5)*2,r:Math.random()*6,s:3+Math.random()*5,c:cols[i%5]});
(function f(){x.clearRect(0,0,c.width,c.height);p=p.filter(q=>{q.y+=q.vy;q.x+=q.vx+Math.sin(q.y*.03);q.r+=.1;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.scale(1,Math.cos(q.r));x.fillStyle=q.c;x.fillRect(-q.s,-q.s/2,q.s*2,q.s);x.restore();return q.y<c.height+20});if(p.length)requestAnimationFrame(f)})()}}

/* Исторический архив: факты открываются по одному */
if(P==='history'){const F=FACTS,pg=$('#pg'),cov=$('#cov'),cnt=$('#cnt');const seen=[];let p=-1,eg=0;
const upd=()=>{cnt.textContent='Открыто '+seen.length+' из '+F.length;$('#nx').textContent=seen.length>=F.length&&p===seen.length-1?'Все факты открыты':'Открыть следующий факт'};
function render(){const f=F[seen[p]];pg.classList.remove('on');void pg.offsetWidth;pg.innerHTML='<div class="e">'+f.e+'</div><div class="t">'+f.t+'</div><div class="n">Факт № '+(seen[p]+1)+'</div>';pg.classList.add('on');upd()}
function openBook(){cov.classList.add('opened');setTimeout(()=>{pg.classList.add('on');next()},350)}
function next(){if(p<seen.length-1){p++;render();return}const i=F.findIndex((_,k)=>!seen.includes(k));if(i<0){toast('Ты открыл все факты 🏛');return}seen.push(i);p=seen.length-1;render()}
cov.onclick=()=>{if(++eg===5){eg=0;embers.burst(70);toast('📜 Секретный архив: папа, ты знаешь историю лучше всех!')}};
$('#op').onclick=openBook;
$('#nx').onclick=()=>{if(!cov.classList.contains('opened'))openBook();else next()};
$('#pv').onclick=()=>{if(p>0){p--;render()}};
$('#rd').onclick=()=>{if(!cov.classList.contains('opened')){cov.classList.add('opened');pg.classList.add('on')}const left=F.map((_,k)=>k).filter(k=>!seen.includes(k));if(!left.length){toast('Все факты уже открыты');return}seen.push(left[Math.floor(Math.random()*left.length)]);p=seen.length-1;render()};
upd()}

/* Шифр Цезаря: послание из прошлого */
if(P==='cipher'){
/* ✏️ Тайное послание: заглавные русские буквы, без знаков препинания */
const MESSAGE='ПАПА ТЫ МОЙ ГЕРОЙ И ЛУЧШИЙ ДРУГ С ДНЁМ РОЖДЕНИЯ';
/* ✏️ Что откроется после расшифровки (любой текст) */
const EXTRA='Ключ к шифру — число три. А ключ к моему сердцу у тебя был всегда.';
const A='АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',KEY=3,n=A.length;let s=0;
const sh=(t,k)=>[...t].map(c=>{const i=A.indexOf(c);return i<0?c:A[(i+k+n*10)%n]}).join('');
const CT=sh(MESSAGE,KEY);$('#ct').textContent=CT;
function upd(){$('#sv').textContent='Сдвиг: '+s;const d=sh(CT,-s);$('#dc').textContent=d;const ok=d===MESSAGE;$('#dc').classList.toggle('ok',ok);if(ok&&!$('#sec').classList.contains('on')){$('#sec').textContent=EXTRA;$('#sec').classList.add('on');embers.burst(120)}}
$('#mn').onclick=()=>{s=(s+n-1)%n;upd()};$('#pl').onclick=()=>{s=(s+1)%n;upd()};
$('#ht').onclick=()=>{toast('Подсказка: Светоний пишет, что Цезарь сдвигал буквы на три позиции.')};upd()}

/* Финал: строки появляются медленно, золотые частицы */
if(P==='final'){document.querySelectorAll('.fin .ln').forEach((l,i)=>l.style.animationDelay=(1+i*1.6)+'s');setTimeout(()=>embers.burst(80),1200);setInterval(()=>embers.burst(14,Math.random()*innerWidth,innerHeight*.9),2500)}
