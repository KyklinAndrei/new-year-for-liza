/* Эффекты и помощь с сердечками. Всё обёрнуто в try/catch: если что-то пойдёт не так,
   основной сайт (script.js) продолжит работать. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const root=document.documentElement;
const safe=fn=>{try{fn()}catch(e){console.warn("effects:",e)}};

/* 1. Каскадное появление элементов внутри разделов */
safe(()=>{
 const groups=[".section-heading>*",".letter-stack>*",".gift-grid>*",".promise-list>*",".answers>*",".hunt-hints>*",".date-options>*",".postcard-effects>*"];
 groups.forEach(sel=>$$(sel).forEach((el,i)=>{el.classList.add("stg");el.style.setProperty("--i",i)}));
});

/* 2. Подсказки для поиска сердечек */
safe(()=>{
 const fab=$("#heartFab"),fabCount=$("#fabCount"),help=$("#huntHelp");
 const gotoBehavior=reduce?"auto":"smooth";
 const nextHeart=()=>{for(let n=0;n<5;n++)if(!found.has(n))return n;return -1};
 function ping(n){
  const el=$('[data-heart="'+n+'"]');if(!el)return;
  el.scrollIntoView({block:"center",behavior:gotoBehavior});
  el.classList.remove("hint-ping");void el.offsetWidth;el.classList.add("hint-ping");
  setTimeout(()=>el.classList.remove("hint-ping"),4200);
 }
 function render(){
  const c=found.size;
  $$(".hint-ping").forEach(e=>{if(found.has(Number(e.dataset.heart)))e.classList.remove("hint-ping")});
  fabCount.textContent=c+"/5";
  fab.setAttribute("aria-label","Найдено сердечек: "+c+" из 5. Нажми, чтобы я подсказал, где искать следующее");
  fab.classList.toggle("is-done",c>=5);
  $$("#huntHints li").forEach(li=>{
   const n=Number(li.dataset.hint),d=found.has(n),b=$("button",li);
   li.classList.toggle("done",d);b.disabled=d;b.textContent=d?"Найдено ♥":"Показать";
  });
  help.disabled=c>=5;help.textContent=c>=5?"Все сердечки собраны ♥":"Подскажи следующее сердечко ✨";
  const progress=$("#heartMessage");if(progress&&c>0&&c<5&&!progress.dataset.touched)progress.dataset.touched="1";
 }
 $$("[data-heart]").forEach(b=>b.addEventListener("click",()=>setTimeout(render,0)));
 $$("[data-goto]").forEach(b=>b.addEventListener("click",()=>ping(Number(b.dataset.goto))));
 help.addEventListener("click",()=>{const n=nextHeart();if(n>=0)ping(n)});
 fab.addEventListener("click",()=>{const n=nextHeart();if(n>=0)ping(n)});
 let fabOn=false;const toggleFab=()=>{const on=window.scrollY>520;if(on!==fabOn){fabOn=on;fab.classList.toggle("is-on",on)}};
 addEventListener("scroll",toggleFab,{passive:true});toggleFab();
 render();
});

/* 3. Индикатор прокрутки (только transform — дёшево для телефона) */
safe(()=>{
 const bar=$("#scrollProgress");let ticking=false;
 function update(){
  ticking=false;
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),y=window.scrollY;
  bar.style.transform="scaleX("+Math.min(1,y/max).toFixed(3)+")";
 }
 addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 addEventListener("resize",update,{passive:true});update();
});

/* 6. Мягкая смена текста в динамических блоках и «тик» секунд */
safe(()=>{
 if(reduce)return;
 const restart=(el,cls)=>{el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)};
 ["#dateResult","#gameResult","#heartMessage","#postcardStatus","#giftHint","#cardEnvelope"].forEach(sel=>{
  const el=$(sel);if(!el)return;
  new MutationObserver(()=>restart(el,"fx-swap")).observe(el,{childList:true,characterData:true,subtree:true});
 });
 const sec=$("#seconds");
 if(sec)new MutationObserver(()=>restart(sec,"tick")).observe(sec,{childList:true,characterData:true,subtree:true});
});

/* 5. Частицы вокруг касания: один холст, не больше 48 частиц, цикл работает только пока они есть */
safe(()=>{
 if(reduce)return;
 const cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
 cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
 document.body.appendChild(cv);const cx=cv.getContext("2d");if(!cx)return;
 let w=0,h=0,dpr=1;const fit=()=>{dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};
 fit();addEventListener("resize",fit,{passive:true});
 const P=[],MAX=48,cols=["#ff8db8","#ffd58b","#fff5ed","#ff5e91","#8fe3b8"];let raf=0,last=0,lastMove=0;
 const star=(x,y,r)=>{cx.beginPath();cx.moveTo(x,y-r);cx.lineTo(x+r*.32,y-r*.32);cx.lineTo(x+r,y);cx.lineTo(x+r*.32,y+r*.32);cx.lineTo(x,y+r);cx.lineTo(x-r*.32,y+r*.32);cx.lineTo(x-r,y);cx.lineTo(x-r*.32,y-r*.32);cx.closePath();cx.fill()};
 const spawn=(x,y,n,spd)=>{for(let i=0;i<n&&P.length<MAX;i++){const a=Math.random()*6.283,v=(.4+Math.random())*spd;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,life:1,dec:.016+Math.random()*.014,r:2+Math.random()*3.2,c:cols[i%cols.length],k:Math.random()<.4?1:0})}if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
 const tick=t=>{const dt=Math.min(2.2,(t-last)/16.7||1);last=t;cx.clearRect(0,0,w,h);
  for(let i=P.length-1;i>=0;i--){const q=P[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.045*dt;q.vx*=.985;q.life-=q.dec*dt;if(q.life<=0){P.splice(i,1);continue}
   cx.globalAlpha=Math.max(0,q.life);cx.fillStyle=q.c;if(q.k)star(q.x,q.y,q.r*1.7);else{cx.beginPath();cx.arc(q.x,q.y,q.r*(.5+q.life*.5),0,6.283);cx.fill()}}
  cx.globalAlpha=1;raf=P.length?requestAnimationFrame(tick):0;if(!raf)cx.clearRect(0,0,w,h)};
 addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button!==0)return;spawn(e.clientX,e.clientY,14,2.6)},{passive:true});
 addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&!e.buttons)return;const n=performance.now();if(n-lastMove<70)return;lastMove=n;spawn(e.clientX,e.clientY,2,1.4)},{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden){P.length=0;cancelAnimationFrame(raf);raf=0;cx.clearRect(0,0,w,h)}});
});

/* 6. Записки на каждый месяц */
safe(()=>{
 const N=[["Январь", "Начнём год с тёплого утра: я напишу тебе первым, просто чтобы ты улыбнулась раньше всех дел."], ["Февраль", "Будем греться друг о друга. Чай, плед и разговоры ни о чём — самые уютные на свете."], ["Март", "Найду для тебя первый весенний цветок. Любой, но такой, который скажет: «я о тебе думал»."], ["Апрель", "Пойдём гулять без цели. Мне нравится идти рядом с тобой, куда бы ни привела дорога."], ["Май", "Хочу, чтобы ты хоть раз выспалась вдоволь, а я принёс тебе завтрак и ничего не просил взамен."], ["Июнь", "Сделаем одну смешную, совсем не идеальную фотографию, которую будем хранить всегда."], ["Июль", "Поймаем закат вдвоём. Пусть он тянется дольше, чем обычно."], ["Август", "Съедим что-нибудь очень вкусное и потом долго будем спорить, кто был прав."], ["Сентябрь", "Новая осень, новая привычка. Моя любимая: слушать, как ты рассказываешь про свой день."], ["Октябрь", "В самый холодный вечер укрою тебя и скажу: не бойся, я рядом."], ["Ноябрь", "Буду гордиться тобой вслух. За большое и за самое маленькое."], ["Декабрь", "Встретим следующий Новый год тоже вместе. А это письмо ты откроешь ещё раз."]];
 const g=document.querySelector(".months-grid");if(!g)return;
 const name=document.getElementById("monthName"),text=document.getElementById("monthText"),box=document.getElementById("monthNote");
 g.addEventListener("click",ev=>{const b=ev.target.closest("[data-month]");if(!b)return;const i=+b.dataset.month,n=N[i];if(!n)return;
  g.querySelectorAll(".stamp").forEach(x=>x.classList.toggle("is-on",x===b));b.classList.add("is-seen");
  name.textContent=n[0];text.textContent=n[1];box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap")});
});
})();
