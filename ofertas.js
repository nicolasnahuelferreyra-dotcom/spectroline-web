(()=>{
"use strict";

const D=document;
if(location.pathname!=="/")return;

const section=D.querySelector("#ns-section-product-list_1797563994013");
if(!section)return;

const list=section.querySelector(".products-list-slider");
if(!list)return;

const heading=[...section.querySelectorAll("h1,h2,h3,h4,div")]
.find(e=>/ofertas? de la semana/i.test(e.textContent.trim()));

if(!heading)return;

const kit={
 name:"Kit Renová tu Casa · 3 Látex Cremar + Accesorios",
 photo:"https://dcdn-us.mitiendanube.com/stores/008/569/152/products/kitlatex-ef7f91c3aaef204e7617983020194943-640-0.webp",
 old:40000,
 now:34000,
 url:"/productos/kit-renova-tu-casa-3-latex-cremar/",
 category:"Hogar y obra"
};

const cards=[...list.querySelectorAll(".product-item")];

const luce=cards.map(card=>{

 const link=card.querySelector('a[href*="/productos/"]');
 const img=card.querySelector("img");
 const name=card.innerText||"";

 if(!link||!img||!/luce/i.test(name))return null;

 const numbers=[...card.innerText.matchAll(/\$ ?[\d.]+/g)]
 .map(x=>Number(x[0].replace(/\D/g,"")));

 if(numbers.length<2)return null;

 return{
  name:"Kit Impermeabilizante Luce 20 kg + Rodillo + Pincel",
  photo:img.currentSrc||img.src,
  old:numbers[0],
  now:numbers[1],
  url:link.href,
  category:"Impermeabilización"
 };

}).find(Boolean);

if(!luce)return;

const offers=[kit,luce];

const box=D.createElement("div");
box.id="spectroline-ofertas-rotativas";

box.innerHTML=`
<style>
#spectroline-ofertas-rotativas{
width:100%;
max-width:1060px;
margin:25px auto 40px;
font-family:Arial,sans-serif;
color:#fff
}

.sr-card{
display:grid;
grid-template-columns:46% 54%;
background:linear-gradient(120deg,#105575,#062a44);
border-radius:24px;
overflow:hidden;
box-shadow:0 14px 32px #082d4930;
min-height:390px
}

.sr-photo{
background:#fff;
display:flex;
align-items:center;
justify-content:center;
padding:25px
}

.sr-photo img{
width:100%;
height:340px;
object-fit:contain
}

.sr-info{
padding:40px 7%;
display:flex;
flex-direction:column;
justify-content:center
}

.sr-category{
color:#ffd044;
font-size:12px;
font-weight:bold;
letter-spacing:2px;
text-transform:uppercase
}

.sr-title{
font-size:clamp(25px,3vw,38px);
line-height:1.1;
margin:15px 0 22px
}

.sr-old{
color:#c4d5dc;
text-decoration:line-through;
font-size:18px
}

.sr-price{
font-size:clamp(38px,5vw,54px);
font-weight:800;
margin:4px 0
}

.sr-discount{
display:inline-block;
background:#8eeac7;
color:#073f36;
padding:7px 10px;
border-radius:7px;
font-size:14px;
font-weight:bold
}

.sr-save{
color:#abf0d7;
font-weight:bold;
margin-top:10px
}

.sr-buy{
display:block;
background:#ffca29;
color:#052d46;
text-decoration:none;
padding:16px 20px;
border-radius:10px;
font-weight:bold;
margin-top:25px;
text-align:center
}

.sr-dots{
display:flex;
gap:8px;
margin-top:15px
}

.sr-dot{
flex:1;
border:0;
border-bottom:3px solid #ced8de;
background:none;
padding:10px;
color:#587181;
font-weight:bold;
cursor:pointer
}

.sr-dot.active{
border-color:#f3b700;
color:#093451
}

@media(max-width:700px){

.sr-card{
display:block;
min-height:0
}

.sr-photo{
height:240px;
padding:12px
}

.sr-photo img{
height:220px
}

.sr-info{
padding:24px
}

.sr-title{
font-size:25px
}

.sr-price{
font-size:36px
}

}
</style>

<div class="sr-card">
<div class="sr-photo">
<img>
</div>

<div class="sr-info">
<div class="sr-category"></div>
<h2 class="sr-title"></h2>
<div class="sr-old"></div>
<div class="sr-price"></div>
<div class="sr-discount"></div>
<div class="sr-save"></div>
<a class="sr-buy">Ver oferta</a>
</div>
</div>

<div class="sr-dots"></div>
`;

list.style.display="none";
section.appendChild(box);

const img=box.querySelector(".sr-photo img");
const category=box.querySelector(".sr-category");
const title=box.querySelector(".sr-title");
const oldPrice=box.querySelector(".sr-old");
const price=box.querySelector(".sr-price");
const discount=box.querySelector(".sr-discount");
const save=box.querySelector(".sr-save");
const buy=box.querySelector(".sr-buy");
const dots=box.querySelector(".sr-dots");

let current=0;
let timer;

function money(value){
return "$"+value.toLocaleString("es-AR");
}

function show(index){
current=index;

const item=offers[index];
const ahorro=item.old-item.now;
const porcentaje=Math.round(ahorro*100/item.old);

img.src=item.photo;
img.alt=item.name;
category.textContent=item.category;
title.textContent=item.name;
oldPrice.textContent="Por separado "+money(item.old);
price.textContent=money(item.now);
discount.textContent=porcentaje+"% OFF";
save.textContent="Ahorrás "+money(ahorro);
buy.href=item.url;

[...dots.children].forEach((dot,i)=>{
dot.classList.toggle("active",i===index)
});
}

function rotate(){
clearTimeout(timer);
timer=setTimeout(()=>{
show((current+1)%offers.length);
rotate();
},8000);
}

offers.forEach((item,index)=>{
const dot=document.createElement("button");
dot.className="sr-dot";
dot.textContent="0"+(index+1)+"  "+
(index===0?"Renová tu casa":"Kit Luce");
dot.onclick=()=>{
show(index);
rotate();
};
dots.appendChild(dot);
});

show(0);
rotate();

})();
