(()=>{window.SLNoelStop?.(); const D=document; let active=null,interval,retry,stage=null; const motion=matchMedia('(prefers-reduced-motion: reduce)');
let logo=new Image
logo.src="data:image/webp;base64,UklGRpwFAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSHACAAABkERr2xlJX3ps27Zt29jZMyvbNle2bdu2bdtTVd31fe8iqOTLnFlHxATQP92ImyhpkoRx/BGVsnSbsUv3nDh39tj2+UNbFEysy0jbfO7lzzFwGHp7bHyVxGqi8g6/GgCEHQvw/WCHNDqyjXvCYDcFoXMdk3mXqNMNBruO4L5qsTzKvTIA9hQfRiT3wqh7DcIeS8zm3O7F7vQWrBDny7oVp+93sErcq+5O7H6/hJXiQRU3jK4/hNXiZjEX6r0DK8aRTBHlvQZWLXPjR5BwFVjZ7/YRdAqIMsadPI6y3wCrx+xYTkYL65f3ZR3kfgQfMObFshsk7G3YrdeFbVKeg0euY5hN3V/ik9PJraaA/SnfKlkkPq5KnDAGWuR/o4pFnKyPZWocYN0msbqaytQHesTkVN4VNE3XJc5+VyciY7kidiLCzNEtiSjWZl0ORZi5IxHF2eUXZpaepp0+MUsPIoq1yUfh9kREi3wUbGqa6KPvFU09xDfyPJep5m/xC84mNWV/At8sMUzxdvuGu5PlIL/Ih+JWZT6JsrAV9iW0SrALusI24Z5k2zakyxb3stmlPgtfjCGHHYI+wMO8TpLthb6YAeS4+ntow9E0zoxhMcrwviZFmHwzdIUGGpFQngvQJEsSU+Tl70MPdmcgN2s/hRYcyUXu1n0ML8JhOzmYh9yuch0e2EvMuizkfsGdMeIVvk9MQV6mHP0Rnohcbx2HvI1VfXcArgk+zMxB3idtcyIAcQP4uLxCbFKZotXG12FAHAiAwM1pZeKS2ngFuq258TlaYMl/Xh2f0TS9QbpjpSnVqteEOXPnzhzZrU7exAb9twJWUDggBgMAAJAQAJ0BKkAAQAA+dS6SRiSioaEz9N6okA6JbACxHyX85ITpr9T/Cfqz4xI8Fc/1D+YB+mHSO8w37Q+tH6Lf8x6gHSD+gB5cn7d/Ct+33pKZrAX8ZAbCm10Zm+9o8YaOL2J/qeEty//9v5zx3x4SJNv8UFR7mlyCE6VHrKlgMXb0Zxzl8JqovC1ok+JtAAD++0n/7T/x3//ly58EEQ1CEoLPrl6hkhDKxT7LDLDv9Vd0lV6qw7JLgYJYCO/0PjD54+O1RHPm9Cy195V/8NoydZxVBY1jmvDdX4kTUXR9Y0ENO3HzF/2NRBIpxfIjQhv1Q78TWn5N1eaf/8uN/+a5//8eSNSQHFkXcAZrsZEuVU/sc6h40uZ2D8/4vpBuRBfuSYSm8nVlBPJS/4HRaClG/Eubo9DJQjl6fWA++omUexX06jWM1wtWrkXLt0k4rtDsGIjea9iJ2u/dFe6AgK98p60T3a6m8eaRlS1fZYXM12l7xXxf5lSbCJ2Hq8+dfV+RBiKold/T4xfsuC3E6bPC4Kk8mdX33rIXcqFyBizbO3z3z5IsnRYJ15QXqavaNJgv+kKmYUlRWFbTzmx8KOL48n8OCs9eflz7R3hqb3TMuWMAjsIzOR4gvUyVPEIhMWlq77H6nyAI3WmcfE1ZuuftpqAgiVFUGHW4sJE+b5oDGEGurVNooUOvOX2rgADx10UBBUj04avLQb7H2S4kd3+P+lEsK/99UPZPn/N0/+a/aorBbLaUeeNkBMI/GL2gyiqqVIi3acLQU8G1n9xxEiXlfffOmxhFtrNd0MbhOsYR5e54s/LQj79CoR+7U+utOYNVHWg5+FaKeH9A1xWFyi3KYwIck5vM9mNDCQfxMIC7+5ItfOmY67LiAFD2Cuj/Cn6C/+Tls/gHRqbNCgQfn/QhiOeTpv1FfmOG6k9Bhe73wNMdyBNYApiBvVN3p/i/VckJ3Ak/ZzHP7bF/7Fp8k5biA7Ek/IytLNu5Q5i5F2/+mLM+teSrr+TKIu7Jq2bOGVvW1FPo3/AAAA=="
function findOffer(){return [...D.querySelectorAll("div, section")].find(e=>e.shadowRoot?.textContent.includes("Comprá el combo"));}
function play(){active?.remove();stage?.remove();stage=null;
if(location.pathname!=="/" || motion.matches || Date.now()>=Date.UTC(2026,11,26,3))return;
let oferta=findOffer(); if(!oferta)return;
let canvas=D.createElement("canvas"),c=canvas.getContext("2d"),start=performance.now()
canvas.width=480
canvas.height=440
canvas.setAttribute("aria-hidden","true")
canvas.style.cssText="position:fixed!important;display:block!important;visibility:visible!important;opacity:1!important;z-index:2147483647!important;pointer-events:none!important;left:0;bottom:auto!important;width:clamp(110px,16vw,170px);height:auto!important;background:transparent!important"
D.body.append(canvas);active=canvas;
const mobile=innerWidth<=768, fixedWidth=innerWidth, fixedHeight=innerHeight;
if(mobile){
 stage=D.createElement('div');
 stage.style.cssText='position:relative!important;display:block!important;width:100%!important;height:0!important;margin:0!important;padding:0!important;pointer-events:none!important;z-index:20!important;overflow:visible!important';
 oferta.after(stage);
 stage.append(canvas);
 canvas.style.setProperty('width','110px','important');
 canvas.style.setProperty('position','absolute','important');
 canvas.style.setProperty('top','4px','important');
 canvas.style.setProperty('bottom','auto','important');
}
const trackWidth=mobile?stage.clientWidth:fixedWidth;
function finish(){canvas.remove();if(mobile&&stage&&!stage.querySelector('canvas')){stage.remove();stage=null;}}
let {sin,cos,PI}=Math,red=["#ff6752","#db1424","#73091f"],white=["#fff","#fff6e9","#c9acaa"],dark=["#53505b","#292331","#100e19"],gold=["#fff7b2","#ffb02a","#ad4e03"],skin=["#ffe3b0","#ffad7a","#cb5246"],green=["#45c5a0","#08765c","#023731"]
function ball(x,y,w,h,color,a=0){
c.save()
c.translate(x,y)
c.rotate(a)
c.scale(w,h)
let g=c.createRadialGradient(-.32,-.46,.02,-.22,-.29,1.31)
g.addColorStop(0,color[0])
g.addColorStop(.62,color[1])
g.addColorStop(1,color[2])
c.fillStyle=g
c.beginPath()
c.arc(0,0,1,0,7)
c.fill()
c.restore()
}
function frame(now){
let t=(now-start)/1000
if(t>=15||!canvas.isConnected)return finish()
if(!oferta.isConnected)return finish();
if(D.hidden || location.pathname!=='/' || motion.matches || Date.now()>=Date.UTC(2026,11,26,3))return finish();
if(!mobile){
 const rect=oferta.getBoundingClientRect();
 canvas.style.setProperty('top',`${rect.bottom-75}px`,'important');
 canvas.style.setProperty('visibility',rect.bottom<0||rect.top>innerHeight?'hidden':'visible','important');
}
let w=canvas.offsetWidth,W=mobile?trackWidth:innerWidth, x,y=0, squash=1;
let clamp=v=>Math.max(0,Math.min(1,v));
let landing=W-w*.95, middle=W*.48-w*.5;
if(t<1.1){let p=t/1.1;x=W+(landing-W)*p;y=-(mobile?fixedHeight:innerHeight)*(1-p*p);}
else if(t<2){x=landing;squash=1-.38*Math.sin(Math.PI*(t-1.1)/.9);}
else if(t<5){x=landing+(middle-landing)*clamp((t-2)/3);}
else if(t<10){x=middle;}
else{x=middle+(-w-middle)*clamp((t-10)/5);}
canvas.style.transform=`translate3d(${x}px,${y}px,0) scaleY(${squash})`;
canvas.style.transformOrigin='center bottom';
c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,240,220);
let running=t>=2&&t<5, dancing=t>=7&&t<10, moon=t>=10;
let phase=PI*(moon?3:running?5:4)*t, step=(running||dancing||moon)?sin(phase):0;
let wave=t>=5&&t<7?Math.min(1,(t-5)*4,(7-t)*4):0;
let lift=running?7*step*step:dancing?10*step*step:0;
ball(115,207,57-lift,6,["#39233855","#49273c33","#39233800"])
c.translate(110,195-lift); if(dancing)c.rotate(.12*step); if(moon)c.scale(-1,1)
function leg(k){
let z=step*k,b=(running||dancing||moon)?Math.max(0,k*cos(phase)):0,dx=(moon?22:31)*z+6,dy=-10-(moon?6:19)*b+lift
ball(dx*.52,-27,12,23,red,-z*.68)
ball(dx-5,dy,18,10,dark,z*.36)
ball(dx,dy-7,12,11,dark)
ball(dx,dy-14,13,5,white,z*.3)
}
leg(-1)
leg(1)
c.save()
c.translate(51,-84+3*cos(phase))
c.rotate(.11+.06*step)
for(let i of [-1,1]){
c.save()
c.translate(i*14,-36)
c.rotate(i*.34)
c.fillStyle=i==1?"#d4312b":"#fca81e"
c.fillRect(-13,-16,26,28)
c.fillStyle="#fff1a0"
c.fillRect(-3,-16,6,28)
c.fillRect(-15,-17,30,5)
ball(-5,-20,7,4,gold,.5)
ball(5,-20,7,4,gold,-.5)
c.restore()
}
ball(0,4,43,43,green,-.3)
ball(0,-30,32,9,green)
ball(6,5,26,26,gold)
ball(6,5,24,24,white)
if(logo.naturalWidth)c.drawImage(logo,-16,-17,44,44)
c.restore()
function arm(ax,ay,bx,by){
let a=Math.atan2(ay-by,ax-bx)
ball((ax+bx)/2,(ay+by)/2,Math.hypot(ax-bx,ay-by)/2+5,12,red,a)
ball(bx+10*cos(a),by+10*sin(a),6,14,white,a)
ball(bx,by,12,14,green,a-1.57)
ball(bx+9,by+3,5,7,green,-.6)
}

ball(-3,-60,42,43,red,-.18)
ball(-1,-35,39,10,white)
ball(-2,-52,42,11,dark)
ball(-18,-51,11,10,gold)
ball(-18,-51,6,5,dark)
ball(-24,-70,4,4,gold)
ball(21,-85,17,13,red)
c.save()
c.translate(-14,-128+2*cos(phase))
c.rotate(-.09+wave*.15)
ball(15,-30,39,23,red,.38)
ball(42,-18,13,27,red,-.44)
ball(52,2,14,14,white)
ball(0,-22,43,35,red)
ball(0,12,47,37,white)
ball(0,0,40,34,skin)
ball(37,6,8,11,skin)
ball(0,-22,47,12,white)
for(let i=-4;i<=4;i++)ball(i*9,-22+i*i*.17,10,11,white)
let angle=-.74*(1-wave),f=sin(angle),r=cos(angle)
ball(5*f,36,39,30,white)
for(let i=-3;i<=3;i++)ball(i*11+f*5,50-i*i*2.6,12,18,white,i*.22)
for(let i of [-1,1]){
let a=30*f+i*16*r
ball(a+i*5,13,10,6,["#ffb491","#ff876d","#ef795b"])
ball(a,-6,10,4,white,i*.18)
let h=Math.abs(t-3.21)<.065?1:7
ball(a,4,5,h,dark)
if(h>2)ball(a-1,1,1.9,2,white)
}
ball(f*34,30,11,10,dark)
ball(f*34,35,7,4,red)
for(let i of [-1,1])ball(f*33+i*13*r,23,18,9,white,i*.25)
ball(f*37,14,11,9,skin)
c.restore()
arm(26,-77,dancing?65:13,dancing?-100+22*step:-72+3*step)
let bx=-46+19*step*(1-wave)-wave*(22+14*sin(14*t)),by=-57-10*step*(1-wave)-wave*53
arm(-36,-73,dancing?-65:bx,dancing?-100-22*step:by)
for(let i=0;i<10;i++){
let j=(t*1.35+i*.31)%1
c.globalAlpha=sin(j*PI)
let x=75+j*47,y=-60-80*Math.abs(sin(i*19))-25*j
ball(x,y,1,5,gold)
ball(x,y,4,1,gold)
}
c.globalAlpha=1
requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

 }
let attempts=0, ofertaActual=null, lastPlay=-Infinity;
function comprobarOferta(){
 if(!ofertaActual?.isConnected) ofertaActual=findOffer();
 if(D.hidden || motion.matches || Date.now()>=Date.UTC(2026,11,26,3) || location.pathname!=='/') {active?.remove();stage?.remove();stage=null;return;}
 if(!ofertaActual)return;
 if(innerWidth<=768 && active?.isConnected)return;
 const r=ofertaActual.getBoundingClientRect();
 const visible=innerWidth<=768 ? r.bottom>=0 && r.bottom+110<=innerHeight : Math.min(r.bottom,innerHeight)-Math.max(r.top,0)>20;
 if(!visible){if(innerWidth>768)active?.remove();stage?.remove();stage=null;return;}
 if(performance.now()-lastPlay>=75000){lastPlay=performance.now();play();}
}
window.SLNoelPlay=comprobarOferta;
window.SLNoelStop=()=>{clearInterval(interval);clearTimeout(retry);window.removeEventListener('scroll',comprobarOferta);window.removeEventListener('resize',comprobarOferta);active?.remove();stage?.remove();stage=null;};
function init(){
 if(location.pathname!=="/" || motion.matches || Date.now()>=Date.UTC(2026,11,26,3))return;
 ofertaActual=findOffer();
 if(!ofertaActual){if(++attempts<120)retry=setTimeout(init,250);return;}
 window.addEventListener('scroll',comprobarOferta,{passive:true});
 window.addEventListener('resize',comprobarOferta,{passive:true});
 interval=setInterval(comprobarOferta,1000);
 comprobarOferta();
}
init();})();
