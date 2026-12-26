(()=>{
"use strict";
const demo=window.SL_DEMO, D=document;
if(!demo&&location.pathname!="/")return;

const section=D.getElementById("ns-section-product-list_1797563994013")||
[...D.querySelectorAll(".section-featured-home,section")]
.find(e=>e.querySelector(".products-list-slider")&&/ofertas? de la semana/i.test(e.textContent));

if(!section)return;

const $=(e,s)=>e.querySelector(s);
const all=(e,s)=>[...e.querySelectorAll(s)];

const heading=all(section,".heading-block,h1,h2,h3,h4")
.find(e=>/^ofertas? de la semana$/i.test(
e.textContent.trim().replace(/\s+/g," ")
));

const list=$(section,".products-list-slider");

if(!list||!heading)return;

window.SLofertasStop?.();

let retry,tries=0;

window.SLofertasStop=()=>clearTimeout(retry);

function read(){

 const items=[];
 const seen=new Set();

 for(const card of [
   ...all(list,".product-item"),
   ...all(D,".product-item")
 ]){

  const link=all(card,"a[href]")
  .find(a=>a.origin===location.origin&&a.pathname.startsWith("/productos/"));

  if(!link||seen.has(link.pathname))continue;

  const im=all(card,"img")
  .find(i=>!/logo/i.test(i.alt+" "+i.className));

  if(!im)continue;

  const photo=im.dataset.src||im.currentSrc||im.src;

  if(!photo||/placeholder|transparent|^data:|\{width\}/i.test(photo))continue;

  const name=(
    $(card,".product-item-name,.js-item-name")?.textContent||
    im.alt||
    link.title
  ).trim().replace(/\s+/g," ");

  if(!name)continue;

  let variants;

  try{
    variants=Object.values(JSON.parse(
      card.dataset.variants||
      $(
        card,
        "[data-variants]"
      )?.dataset.variants||
      "[]"
    ));
  }catch{
    continue;
  }

  if(variants.length>1)continue;

  const v=variants[0];

  if(
    v&&(
      [false,"false"].includes(v.available)||
      [0,"0"].includes(v.stock)
    )
  )continue;

  const price=s=>Number(
    ($(card,s)?.textContent||"")
    .replace(/[^0-9.,]/g,"")
    .replace(/\./g,"")
    .replace(",",".")
  );

  const now=
    Number(v?.price_number)||
    price(".sk-precio,.js-price-display,.js-item-price");

  const old=
    Number(v?.compare_at_price_number)||
    price(".sk-anterior,del,s,.js-compare-price-display");

  if(!(old>now&&now>0))continue;

  seen.add(link.pathname);

  items.push({
    name,
    photo,
    now,
    old,
    url:link.href,
    tag:name.split(" ").slice(0,3).join(" ")
  });

  if(items.length===3)break;
 }

 return items;
}

function init(){

 const kit={
  name:"Kit Renová tu Casa · 3 Látex Cremar + Accesorios",
  photo:"https://dcdn-us.mitiendanube.com/stores/008/569/152/products/kitlatex-ef7f91c3aaef204e7617983020194943-640-0.webp",
  old:40000,
  now:34000,
  url:"/productos/kit-renova-tu-casa-3-latex-cremar/",
  tag:"Renová tu casa",
  category:"Hogar y obra"
 };

 const encontrados=demo||read();

 const luce=encontrados.find(p=>/luce/i.test(p.name));

 const items=demo
  ? encontrados
    .filter(p=>!/cubitron|wanda/i.test(p.name))
    .slice(0,2)
  : [
      kit,
      ...(luce?[luce]:[])
    ];

 if(items.length<2){

  if(++tries<30){
    retry=setTimeout(init,500);
  }else{
    console.info(
      "Spectroline: falta la oferta Luce. Se conserva el bloque original."
    );
  }

  return;
 }

 const box=D.createElement("div");
 const root=box.attachShadow({mode:"open"});

 root.innerHTML=`

<style>

:host{
 display:block;
 width:100%;
 grid-column:1/-1;
 flex:0 0 100%;
 container-type:inline-size;
 color:#08334d;
 font:16px Arial,sans-serif
}

*{
 box-sizing:border-box
}

button,a{
 font:inherit;
 cursor:pointer
}

button{
 background:none;
 border:none;
 color:inherit
}

button:focus-visible,
a:focus-visible{
 outline:3px solid #00abbc;
 outline-offset:3px
}

main{
 max-width:1060px;
 margin:24px auto 36px;
 padding:0 12px
}

header,
nav,
.money,
a,
.stop{
 display:flex;
 align-items:center
}

header{
 justify-content:space-between;
 margin-bottom:19px
}

h2{
 margin:0;
 font-size:clamp(24px,3.4cqw,39px);
 letter-spacing:-.05em;
 font-weight:850
}

h2 span{
 position:relative;
 z-index:0
}

h2 span:after{
 content:"";
 position:absolute;
 bottom:3px;
 height:26%;
 background:#ffcb27;
 left:0;
 right:0;
 z-index:-1
}

.stop{
 gap:8px;
 font-size:13px;
 font-weight:bold;
 padding:10px
}

.stop svg{
 width:14px;
 height:14px;
 fill:currentColor
}

article{
 display:grid;
 grid-template-columns:46% 54%;
 background:linear-gradient(120deg,#105575,#062a44 90%);
 border-radius:25px;
 overflow:hidden;
 box-shadow:0 14px 32px #082d4915;
 color:white
}

figure{
 margin:0;
 background:white;
 position:relative;
 display:grid;
 place-items:center;
 min-height:400px
}

figure:after{
 content:"";
 position:absolute;
 right:-1px;
 top:0;
 height:100%;
 width:13%;
 background:linear-gradient(100deg,#ffc928 48%,#0c425f 49%);
 clip-path:polygon(90% 0,100% 0,100% 100%,0 100%)
}

img{
 width:84%;
 margin-right:9%;
 height:355px;
 object-fit:contain
}

section{
 padding:42px 8% 42px 6%;
 display:flex;
 flex-direction:column;
 justify-content:center
}

.label{
 color:#ffcf3d;
 font-size:12px;
 font-weight:800;
 letter-spacing:2px;
 text-transform:uppercase
}

h3{
 font-size:clamp(26px,3.1cqw,36px);
 letter-spacing:-.035em;
 line-height:1.1;
 margin:14px 0 24px;
 overflow-wrap:anywhere;
 text-wrap:balance
}

del{
 color:#c1d5df;
 font-size:18px
}

.money{
 gap:14px;
 flex-wrap:wrap;
 margin:4px 0 8px
}

strong{
 font-size:clamp(36px,4.8cqw,54px);
 letter-spacing:-.045em
}

b{
 font-size:14px;
 padding:6px 10px;
 border-radius:7px;
 color:#073f36;
 background:#8eeac7
}

small{
 font-size:16px;
 color:#abf0d7;
 font-weight:bold
}

a{
 justify-content:space-between;
 padding:16px 21px;
 background:#ffca29;
 color:#052d46;
 text-decoration:none;
 border-radius:12px;
 margin-top:26px;
 font-weight:800
}

a:hover{
 background:#ffdb63
}

a svg{
 width:22px
}

nav{
 margin-top:16px;
 gap:10px
}

nav button{
 flex:1;
 min-width:0;
 padding:14px 6px;
 border-bottom:3px solid #ced8de;
 color:#587181;
 font-size:15px;
 font-weight:700;
 overflow-wrap:anywhere
}

nav button[aria-pressed=true]{
 border-color:#f3b700;
 color:#093451
}

nav i{
 font:normal 12px monospace;
 margin-right:10px
}

@container(max-width:700px){

 main{
  margin:16px auto;
  padding:0 6px
 }

 article{
  display:block;
  border-radius:18px
 }

 figure{
  min-height:0;
  height:clamp(175px,55cqw,255px)
 }

 figure:after{
  width:100%;
  height:5px;
  top:auto;
  bottom:0;
  background:#ffca29;
  clip-path:none
 }

 img{
  height:100%;
  max-height:clamp(165px,52cqw,245px);
  width:95%;
  margin:0
 }

 section{
  padding:21px
 }

 h3{
  font-size:23px;
  margin:9px 0 15px
 }

 h2{
  font-size:clamp(19px,6cqw,28px)
 }

 header{
  margin-bottom:12px
 }

 .stop{
  font-size:11px;
  gap:4px;
  padding:6px 1px
 }

 nav{
  gap:5px;
  margin-top:6px
 }

 nav button{
  font-size:12px;
  padding:10px 2px
 }

 nav i{
  display:block;
  margin:0 0 4px
 }

 a{
  margin-top:17px;
  padding:13px 16px
 }

 del,
 small{
  font-size:14px
 }

 .label{
  font-size:10px
 }

}

</style>

<main aria-label="Ofertas de la semana">

<header>
<h2>Ofertas de la <span>semana</span></h2>
<button class="stop"></button>
</header>

<article>

<figure>
<img alt="">
</figure>

<section>
<div class="label"></div>
<h3></h3>
<del></del>

<div class="money">
<strong></strong>
<b></b>
</div>

<small></small>

<a>
Ver oferta

<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
<path d="M3 12h17m-7-7 7 7-7 7"/>
</svg>

</a>
</section>

</article>

<nav aria-label="Elegir oferta"></nav>

</main>
`;

 const q=s=>$(root,s);

 const money=n=>"$"+n.toLocaleString(
  "es-AR",
  {maximumFractionDigits:2}
 );

 let idx=0;
 let timer;
 let visible=false;
 let paused=matchMedia(
  "(prefers-reduced-motion: reduce)"
 ).matches;
 let over=false;

 const stop=q(".stop");
 const article=q("article");

 const buttons=items.map((p,i)=>{

  const button=D.createElement("button");

  button.innerHTML="<i>0"+(i+1)+"</i>";
  button.append(p.tag);
  button.title=p.name;

  button.onclick=()=>{
   show(i);
   schedule();
  };

  q("nav").append(button);

  return button;
 });

 function show(i){

  idx=i;

  const p=items[i];
  const save=p.old-p.now;

  q("img").src=p.photo;
  q("img").alt=p.name;
  q("h3").textContent=p.name;
  q(".label").textContent=p.category||"Oferta especial";
  q("del").textContent=money(p.old);
  q("strong").textContent=money(p.now);
  q("b").textContent=Math.round(save*100/p.old)+"% OFF";
  q("small").textContent="Ahorrás "+money(save);
  q("a").href=p.url;

  buttons.forEach((x,j)=>
   x.setAttribute(
    "aria-pressed",
    String(i===j)
   )
  );

  if(!matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches){

   article.animate?.(
    [{opacity:.55},{opacity:1}],
    {duration:350}
   );
  }
 }

 function schedule(){

  clearTimeout(timer);

  stop.innerHTML=
   '<svg viewBox="0 0 12 12"><path d="'+
   (
    paused
    ?"M2 0L12 6 2 12Z"
    :"M1 0h4v12H1zM7 0h4v12H1z"
   )+
   '"/></svg>'+
   (paused?"Reanudar":"Pausar");

  if(
   !paused&&
   visible&&
   !D.hidden&&
   !over&&
   !article.contains(root.activeElement)
  ){

   timer=setTimeout(()=>{
    show((idx+1)%items.length);
    schedule();
   },8000);
  }
 }

 stop.onclick=()=>{
  paused=!paused;
  schedule();
 };

 article.onpointerenter=e=>{
  if(e.pointerType==="mouse"){
   over=true;
   schedule();
  }
 };

 article.onpointerleave=()=>{
  over=false;
  schedule();
 };

 article.onfocusin=schedule;
 article.onfocusout=()=>queueMicrotask(schedule);

 const io=new IntersectionObserver(
  ([e])=>{
   visible=e.intersectionRatio>=.35;
   schedule();
  },
  {threshold:[0,.35]}
 );

 const original=[
  heading,
  list
 ].map(e=>e.style.cssText);

 function restore(){

  clearTimeout(timer);
  io.disconnect();
  D.removeEventListener("visibilitychange",schedule);
  box.remove();

  [heading,list].forEach((e,i)=>
   e.style.cssText=original[i]
  );
 }

 window.SLofertasStop=restore;

 q("img").onerror=restore;

 show(0);

 list.before(box);

 [heading,list].forEach(e=>
  e.style.setProperty(
   "display",
   "none",
   "important"
  )
 );

 D.addEventListener(
  "visibilitychange",
  schedule
 );

 io.observe(box);
 schedule();
}

init();

})();
