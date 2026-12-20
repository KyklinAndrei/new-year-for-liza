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
})();
