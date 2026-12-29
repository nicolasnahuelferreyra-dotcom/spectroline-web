(function(){
'use strict';
function studio(){
'use strict';
const $=id=>document.getElementById(id),style=document.createElement('style');
style.id='sl-preview-six';
style.textContent=`
.six{padding:15px 16px;border:1px solid #d7e4e9;border-radius:15px;background:#f2f7f9;margin:12px 0;color:#10394b;font-size:14px;line-height:1.45;min-width:0}
.six .head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:16px}
.six button{color:#0a354e;background:white;border:1px solid #d1dfe5;font-size:13px;padding:9px;border-radius:10px;min-height:38px}
.six button[aria-pressed=true]{color:white;background:#103d55;border-color:#103d55}
.six button:hover{border-color:#0c7665}
.six .presets{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:10px 0}
.six .presets button{padding:8px 3px;line-height:1.3}
.six .ranges{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.six small,#codebox small{display:block;font-size:13px;line-height:1.45;color:#456173;margin-top:6px}
.six output{float:right;font-variant-numeric:tabular-nums;color:#086e62}
#editor .six input[type=range]{appearance:auto;accent-color:#0d7669;display:block;width:100%;min-width:0;height:24px;margin:4px 0 0;padding:0;cursor:pointer}
#editor .six label{display:block;font-size:14px;margin:0}
#editor .six a{color:#006c5d;font-size:13px;text-decoration:underline;font-weight:700;display:inline-block;margin-top:6px}
#editor .six strong{display:block;font-size:16px;margin:3px 0}
.six .eyebrow{font-size:11px;font-weight:800;letter-spacing:1.2px;color:#086e62}
#editor .six.rec{margin:0;border-left:4px solid #ffce31}
#editor .six.rec button{margin:8px 0 0;width:100%}
#editor #codebox label{display:block;margin:12px 0}
#editor #calc [hidden],#editor .six [hidden]{display:none!important}
#editor #rate6{font-size:13px;line-height:1.45;margin:10px 0}
#editor #sr-amount-help{display:none}
#editor #calc select{background:white;width:100%;margin-top:6px}
@media(max-width:620px){.six{padding:12px}.six .presets{grid-template-columns:repeat(3,1fr)}.six .ranges{gap:10px}.six .head{font-size:15px}}
`;document.head.append(style);
function card(parent,txt){const el=document.createElement('div');el.className='six';el.innerHTML=txt;parent.after(el);return el}
function street(cv){
 const shots=[
 ['Al sol','Salida del garaje','La luz directa marca el capó y el lateral queda parcialmente en sombra.',0],
 ['En sombra','Bajo los árboles','La luz se filtra entre las hojas. Compará las zonas claras y oscuras de la misma pieza.',1],
 ['De noche','Calle iluminada','Las luces de la calle generan reflejos cálidos sobre la pintura.',2]
 ];
 const css=document.createElement('style');
 css.textContent=`
 #road7{display:flex;align-items:center;gap:12px;justify-content:space-between;text-align:left;border:0;border-radius:14px;background:#0c3a53;color:white;padding:13px 17px;margin:12px 0 0;width:100%;font-size:16px;line-height:1.3}
 #road7 small{display:block;font-size:13px;margin-top:4px;color:#d3e6ed;font-weight:400}
 #road7 i{font:normal 25px system-ui;color:#ffd034}
 #road7:hover{background:#10516c}
 #trip7{position:fixed;inset:0;margin:auto;width:min(94vw,1000px);max-width:96vw;max-height:95dvh;overflow:auto;overscroll-behavior:contain;padding:0;border:0;border-radius:22px;background:white;color:#10384e;box-shadow:0 18px 90px #00283c55}
 #trip7::backdrop{background:rgba(4,24,37,.78);backdrop-filter:blur(4px)}
 #trip7 .top7,#trip7 .foot7{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:16px 22px}
 #trip7 h2{margin:0;font-size:clamp(20px,3vw,28px);line-height:1.2;color:#0b364c}
 #trip7 .sw7{display:flex;align-items:center;gap:8px;font-size:14px;margin-top:7px;line-height:1.3}
 #trip7 .sw7 i{display:block;border:1px solid #10384e33;border-radius:50%;width:22px;height:22px;flex:none}
 #trip7 button{background:#edf3f5;border:0;border-radius:11px;color:#0b384f;font-size:14px;font-weight:700;line-height:1.2;min-height:42px;padding:9px 12px;cursor:pointer}
 #trip7 button:focus-visible,#road7:focus-visible{outline:3px solid #db9d00;outline-offset:2px}
 #trip7 button.close7{border-radius:50%;font:25px/1 system-ui;min-width:42px;padding:0}
 #trip7 .tabs7{display:flex;gap:7px;padding:0 22px 14px}
 #trip7 .tabs7 button{flex:1;font-size:14px;line-height:1.2;font-weight:700}
 #trip7 .tabs7 button[aria-pressed=true]{background:#ffcf33;color:#0a334a}
 #trip7 .stage7{position:relative;background:#102832;min-height:120px;display:grid;place-items:center;touch-action:pan-y}
 #trip7 canvas{display:block;max-width:100%;width:auto;height:auto;max-height:calc(95dvh - 276px);min-height:0;object-fit:contain;border-radius:0}
 #trip7 .stage7 button{position:absolute;top:50%;transform:translateY(-50%);border-radius:50%;width:42px;padding:0;background:#ffffffed;font-size:27px;line-height:1;box-shadow:0 2px 15px #0003}
 #trip7 .stage7 span{position:absolute;color:white;background:#073952;padding:10px;border-radius:10px}
 #trip7 .foot7 b{font-size:17px}
 #trip7 .foot7 p{margin:4px 0;color:#36566a;font-size:14px;line-height:1.4}
 #trip7 .foot7 small{color:#536977;font-size:12px;line-height:1.35}
 #trip7 .foot7 button{background:#0b3951;color:white;flex:none;font-size:14px}
 @media(max-width:660px){#trip7 .top7,#trip7 .foot7{padding:14px}#trip7 .tabs7{padding:0 12px 12px;gap:4px}#trip7 .tabs7 button{font-size:13px;padding:8px 2px}#trip7 .foot7{display:block}#trip7 .foot7 button{margin-top:12px;width:100%}#trip7 .stage7 button{display:none}#trip7 canvas{max-height:54dvh}}
 @media(max-height:520px){#trip7 canvas{max-height:72dvh}}
 `;
 const btn=document.createElement('button');btn.id='road7';btn.type='button';btn.setAttribute('aria-haspopup','dialog');
 btn.innerHTML='<span>¿Cómo se ve este color en la calle?<small>Probalo al sol, en sombra y de noche</small></span><i aria-hidden="true">↗</i>';
 cv.closest('.art').after(btn);
 const dialog=document.createElement('dialog');dialog.id='trip7';dialog.setAttribute('aria-labelledby','title7');
 dialog.innerHTML=`<div class="top7"><div><h2 id="title7">Tu color en la calle</h2><div class="sw7"><i></i><b></b></div></div><button class="close7" type="button" aria-label="Cerrar">×</button></div>
 <div class="tabs7">${shots.map(([name])=>'<button type="button">'+name+'</button>').join('')}</div>
 <div class="stage7"><canvas role="img"></canvas><span role="status">Cargando vista…</span><button type="button" style="left:2%" aria-label="Vista anterior">‹</button><button type="button" style="right:2%" aria-label="Vista siguiente">›</button></div>
 <div class="foot7"><div aria-live="polite"><b></b><p></p><small>Simulación orientativa. Confirmá el tono con una muestra física.</small></div><button type="button">Volver a mi color</button></div>`;
 $('editor').append(css,dialog);
 const find=s=>dialog.querySelector(s),tabs=[...dialog.querySelectorAll('.tabs7 button')],out=find('canvas'),ctx=out.getContext('2d',{willReadFrequently:true}),status=find('.stage7 span');
 let num=0,token=0,rgb,initial;
 const cache=[];
 let pending;
 function load(){
 if(window.slEscenasV7)return Promise.resolve(window.slEscenasV7);
 if(!pending)pending=new Promise((resolve,reject)=>{
 const file=document.createElement('script');
 file.src='https://cdn.jsdelivr.net/gh/nicolasnahuelferreyra-dotcom/spectroline-web@b999b799aec67ba0bccea394c763861fc128bb76/spectroline-escenas-v7.js';
 file.onload=()=>window.slEscenasV7?resolve(window.slEscenasV7):reject();
 file.onerror=reject;document.head.append(file)
 }).catch(e=>{pending=null;throw e});
 return pending
 }
 async function show(i){
  num=(i+shots.length)%shots.length;const idx=num,t=++token;
  const [name,title,description,uri]=shots[idx];
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',idx===j));
  find('.foot7 b').textContent=title;find('.foot7 p').textContent=description;
  out.setAttribute('aria-label','Auto · '+name+' · '+find('.sw7 b').textContent);
  status.hidden=false;status.textContent='Cargando vista…';out.style.visibility='hidden';
  try{
   const img=cache[idx]||(cache[idx]=new Image());
   if(!img.src)img.src=(await load())[uri];
   await img.decode();if(t!==token||!dialog.open)return;
   out.width=img.naturalWidth;out.height=img.naturalHeight;ctx.drawImage(img,0,0);
   const frame=ctx.getImageData(0,0,out.width,out.height);
   roadTint(frame.data,out.width,out.height,rgb,idx);ctx.putImageData(frame,0,0);
   out.style.visibility='visible';status.hidden=true
  }catch(e){if(t===token)status.textContent='No se pudo abrir la imagen. Probá otra vista.'}
 }
 btn.onclick=()=>{
 const color=getComputedStyle($('sample')).backgroundColor;
 rgb=color.match(/\d+/g)?.slice(0,3).map(Number);
 if(!rgb||rgb.length!==3)return;
 const hex='#'+rgb.map(c=>c.toString(16).padStart(2,'0')).join('').toUpperCase();
 find('.sw7 b').textContent=$('tone').textContent+' · '+hex;
 find('.sw7 i').style.background=color;dialog.showModal();dialog.scrollTop=0;show(num);tabs[num].focus({preventScroll:true})
 };
 tabs.forEach((b,j)=>b.onclick=()=>show(j));
 const [prev,next]=dialog.querySelectorAll('.stage7 button');
 prev.onclick=()=>show(num-1);next.onclick=()=>show(num+1);
 find('.close7').onclick=find('.foot7 button').onclick=()=>dialog.close();
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(num+(e.key==='ArrowRight'?1:-1));tabs[num].focus({preventScroll:true})}};
 dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
 out.ontouchstart=e=>{initial=e.touches[0].clientX};
 out.ontouchend=e=>{const dx=e.changedTouches[0].clientX-initial;if(Math.abs(dx)>50)show(num+(dx<0?1:-1))};
}
function roadTint(data,w,h,rgb,idx){
 const cast=[[1,.975,.94],[.92,.98,1],[.89,.86,.82]][idx];
 const source=[.025,.12,1];
 for(let y=Math.floor(.12*h);y<h*.89;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4,r=data[i],g=data[i+1],b=data[i+2];
  const d=Math.min(b-r,(b-g)*1.17);
  if(d<=4||b<12)continue;
  let mask=Math.min(1,(d-4)/20,Math.max(0,(d/b-.06)*4.7));
  mask*=mask*(3-2*mask);
  const base=Math.max(0,Math.min(r-.02*d,g-.06*d)),body=b-base;
  const k=body/240;
  for(let j=0;j<3;j++){
    const shine=Math.max(0,data[i+j]-source[j]*body);
    const chan=rgb[j]*cast[j]*k+shine;
    data[i+j]+=mask*(chan-data[i+j]);
  }
 }
}

function light(cv){
 const presets={'Original':[1,1,1,0],'Día':[1.09,1.08,1.05,.07],'Nublado':[.94,.98,1.03,.12],'Luz cálida':[1.08,.92,.70,-.04],'Luz fría':[.91,1,1.11,.01],'Noche':[.48,.56,.72,-.18]};
 const panel=card($('sp-upload')||cv.closest('.art'),`<div class="head"><b>Probá distintas luces</b><button type="button" id="reset6">Restablecer</button></div>
 <div class="presets" >${Object.keys(presets).map(k=>'<button type="button">'+k+'</button>').join('')}</div>
 <div class="ranges">${['Brillo','Sombras'].map((k,i)=>'<label>'+k+'<output id="out6'+i+'">0</output><input aria-label="'+k+'" type="range" min="-50" max="50" value="0"></label>').join('')}</div>
 <small id="tip6"></small><small>Simulación orientativa. El código del color elegido se mantiene.</small>
 <svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs><filter id="luz6" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="table"/><feFuncG type="table"/><feFuncB type="table"/></feComponentTransfer></filter></defs></svg>`);
 const buttons=[...panel.querySelectorAll('.presets button')],ranges=[...panel.querySelectorAll('input')],rgb=panel.querySelector('feComponentTransfer').children;
 const notes=['Compará el tono con la imagen original.','Luz natural de día, con sombras suaves.','Luz natural difusa, algo más fría.','Luz artificial cálida. Los tonos crema pueden verse más amarillos.','Luz artificial fría. Los tonos azules pueden destacarse.','Escena nocturna con poca luz y sombras profundas.'];
 let n=0;
 function render(){
 const [br,sh]=ranges.map((el,i)=>{const v=+el.value;$('out6'+i).textContent=(v>0?'+':'')+v;return v/100});
 const p=Object.values(presets)[n];
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));$('tip6').textContent=notes[n];
 for(let i=0;i<3;i++)rgb[i].setAttribute('tableValues',Array.from({length:65},(_,j)=>{const x=j/64;return Math.min(1,Math.pow(x,Math.exp(sh*1.5-p[3]))*p[i]*(1+br)).toFixed(4)}).join(' '));
 for(const c of [cv,$('sl-scene')])if(c)c.style.filter=(br||sh||n)?'url(#luz6)':'none'
 }
 buttons.forEach((b,i)=>b.onclick=()=>{n=i;render()});ranges.forEach(el=>el.oninput=render);
 $('reset6').onclick=()=>{n=0;ranges.forEach(el=>el.value=0);render()};render()
}
const base='https://spectrolinerefinish.mitiendanube.com/';
const catalog={
 int:['Látex interior','Recuplast Interior',12,14,'recuplast-interior-blanco'],
 both:['Látex interior y exterior','Cremar Interior y Exterior',10,12,'cremar-latex-interior-exterior-colores-1l'],
 ceil:['Pintura para cielorrasos','Sinteplast Cielorrasos',8,10,'sinteplast-latex-cielorrasos-blanco'],
 front:['Impermeabilizante de frentes','Recuplast Frentes',3,3,'recuplast-frentes-blanco','total'],
 roof:['Membrana líquida','Recuplast Techos',1,1,'recuplast-techos-blanco','kg'],
 enamel:['Esmalte sintético','Cremar 3 en 1',10,15,'cremar-esmalte-3-en-1-gris-espacial-900cc'],
 ext:['Látex exterior','Según envase'],water:['Esmalte al agua','Según envase'],manual:['Otra pintura','Según envase']
};
const fmt=n=>n.toLocaleString('es-AR',{maximumFractionDigits:2});
function hogar(){
 const place=$('sl-place'),kind=$('sl-kind'),area=$('sqm'),hands=$('coats'),rate=$('yield'),amt=$('amount'),calc=$('calc'),use=$('use'),code=$('code');
 code.parentElement.firstChild.textContent='Código o nombre del color *';code.placeholder='Tal como figura en la carta';
 $('codebox').insertAdjacentHTML('beforeend','<label>Marca de la carta de colores<input id="marca6" maxlength="36" list="marcas6" placeholder="Ej. Sinteplast o Sherwin-Williams"></label><datalist id="marcas6"><option>Sinteplast</option><option>Sherwin-Williams</option><option>Cremar</option><option>Alba</option></datalist><label>Línea o colección<input id="linea6" maxlength="40" placeholder="Nombre de la línea, si lo conocés"></label><small>Podés copiar estos datos del muestrario. La marca de la carta puede ser distinta de la pintura que vas a usar.</small>');
 window.slCarta6=()=>[code.value.trim(),$('marca6').value.trim(),$('linea6').value.trim()].filter(Boolean).join(' · ');
 place.add(new Option('Rejas o puertas de metal','Metal'));place.add(new Option('Puertas o muebles de madera','Madera'));
 const original=place.onchange;place.onchange=function(){if(!['Metal','Madera'].includes(this.value))return original.call(this);$('surface').selectedIndex=this.value==='Metal'?6:5;$('surface').dispatchEvent(new Event('change',{bubbles:true}));$('area').value='A confirmar'};
 const front=catalog.front[0];kind.add(new Option(front,front),4);
 const rec=card(place.parentElement,'');rec.classList.add('rec');rec.setAttribute('aria-live','polite');
 const unit=document.createElement('div');unit.innerHTML='<label>El rendimiento de mi envase está en<select id="units6"><option value="L">m² por litro y por mano</option><option value="total">m² por litro a trabajo terminado</option><option value="kg">kg por m² a trabajo terminado</option></select></label>';calc.querySelector('summary').after(unit);
 unit.insertAdjacentHTML('afterend','<div id="rate6"></div>');
 const units=$('units6');let key='',mode='L',lastAuto='',suggestion='',oldArea='',oldHands='2';
 const selected=()=>Object.keys(catalog).find(k=>catalog[k][0]===kind.value)||'manual';
 function advise(){
 const v=place.value;
 suggestion=({'Pared interior':'int','Dormitorio · pared interior':'int','Cielorraso':'ceil','Fachada · pared exterior':'front','Patio · pared exterior':'both','Techo exterior':'roof','Interior y exterior':'both','Metal':'enamel','Madera':'enamel','Pared y cielorraso':'int'})[v]||'';
 rec.hidden=!v;if(!v)return;
 if(!suggestion){rec.textContent='Contanos qué material vas a pintar en Observaciones para que podamos recomendarte la pintura adecuada.';return}
 const [name,ref,lo,hi,slug]=catalog[suggestion];
 const mixed=v==='Pared y cielorraso';
 rec.innerHTML='<span class="eyebrow">SUGERENCIA PARA TU PROYECTO</span><strong>'+name+(mixed?' + pintura para cielorrasos':'')+'</strong><small>'+({int:'Para paredes interiores de mampostería.',front:'Para proteger un frente de mampostería del agua. Para pintura convencional, elegí látex exterior.',roof:'Para impermeabilizar techos y terrazas compatibles.',ceil:'Para cielorrasos interiores.',enamel:'Para proteger y dar terminación. Confirmá la preparación del material.',both:'Para paredes de mampostería.'}[suggestion])+'</small><a target="_blank" rel="noopener noreferrer" href="'+base+'productos/'+slug+'/">Ver referencia del catálogo ↗</a><small>Confirmamos disponibilidad y compatibilidad del tono antes de preparar.</small>'+(mixed?'<small>Calculá y solicitá cada superficie por separado. Ingresá solo los m² del producto elegido.</small>':'')+'<button type="button">Usar '+name.toLowerCase()+'</button>';
 rec.querySelector('button').onclick=()=>{kind.value=name;kind.dispatchEvent(new Event('change',{bubbles:true}))};
 if(mixed){let second=document.createElement('button');second.type='button';second.textContent='Usar pintura para cielorrasos';second.onclick=()=>{kind.value=catalog.ceil[0];kind.dispatchEvent(new Event('change',{bubbles:true}))};rec.append(second)}
 }
 function compute(){
  const valid=[area,rate,...(mode==='L'?[hands]:[])].every(el=>+el.value>0&&el.validity.valid);
  const q=mode==='kg'?+area.value*+rate.value:+area.value*(mode==='total'?1:+hands.value)/+rate.value;
  return valid&&Number.isFinite(q)&&q>0?Math.ceil(100*q-1e-9)/100:0
 }
 function update(){
 const n=compute(),suffix=mode==='kg'?' kg':' L';
 $('liters').textContent=n?fmt(n)+suffix+' estimados · sin margen por pérdidas.':'Completá la superficie y el rendimiento para estimar la cantidad.';
 use.hidden=!n;use.textContent='Usar '+fmt(n)+suffix;
 if(lastAuto){amt.value='';lastAuto=''}
 }
 function configure(reset=true){
 if(place.value==='Pared y cielorraso'&&key!==selected()){oldArea='';area.value=''}
 area.parentElement.firstChild.textContent=place.value==='Pared y cielorraso'?(selected()==='ceil'?'Solo cielorraso (m²)':'Solo paredes (m²)'):'Superficie en m²';
 key=selected();const [,ref,lo,hi,slug,type='L']=catalog[key];
 if(reset){units.value=type}
 mode=units.value;
 const kg=mode==='kg',per=mode==='L',u=kg?'kg':'L';
 amt.value='';lastAuto='';amt.dataset.unit=amt.dataset.six=u;
 amt.parentElement.firstChild.textContent=kg?'Cantidad (kg) *':'Cantidad (litros) *';amt.placeholder=kg?'Ej. 20':'Ej. 4';
 calc.hidden=false;area.disabled=rate.disabled=false;hands.disabled=!per;hands.parentElement.hidden=!per;
 if(per)hands.value=oldHands||'2';else hands.value='';
 area.value=oldArea;
 rate.parentElement.firstChild.textContent=kg?'kg/m² · total':per?'m²/L por mano':'m²/L · total';
 const known=lo&&mode===type&&!$('sl-propia')?.checked;
 rate.value=known?String(lo):'';rate.placeholder='Según envase';
 $('rate6').textContent=known?ref+' · '+(hi===lo?lo:lo+' a '+hi)+(kg?' kg/m² para todo el trabajo.':per?' m²/L por mano. Se usa el menor rendimiento del rango.':' m²/L a trabajo terminado.')+' '+(per?'':'Las manos ya están incluidas. ' )+'Ajustá el valor según tu envase.':'Ingresá el rendimiento del envase. '+(per?'':'Usá el consumo total, sin multiplicar por manos.');
 if(known){const a=document.createElement('a');a.href=base+'productos/'+slug+'/';a.target='_blank';a.rel='noopener noreferrer';a.textContent=' Ver ficha ↗';$('rate6').append(a)}
 update()
 }
 place.addEventListener('change',()=>{
 if(place.value==='Pared y cielorraso'){oldArea='';area.value=''}advise();if(!$('sl-propia')?.checked){kind.value=suggestion?catalog[suggestion][0]:'';kind.dispatchEvent(new Event('change',{bubbles:true}))}else configure()
 });
 kind.addEventListener('change',()=>configure());units.onchange=()=>configure(false);
 $('sl-propia')?.addEventListener('change',()=>configure());
 $('sl-nueva')?.addEventListener('change',()=>{if(suggestion&&!kind.value){kind.value=catalog[suggestion][0];kind.dispatchEvent(new Event('change',{bubbles:true}))}else configure()});
 for(const el of [area,hands,rate])el.oninput=()=>{if(el===area)oldArea=area.value;if(el===hands)oldHands=hands.value;update()};
 amt.addEventListener('input',()=>lastAuto='');
 function apply(){const n=compute();if(n){amt.value=lastAuto=String(n);amt.dispatchEvent(new Event('change',{bubbles:true}));use.textContent='✓ Cantidad aplicada'}}
 use.onclick=apply;
 window.slCheck6=()=>{
 if(!amt.value)apply();
 if(!amt.value){$('warn').textContent='Ingresá la cantidad o completá la calculadora.';calc.open=true;area.focus();return false}
 return true
 };
 window.slFields6=(fields,m)=>{
 fields[1]=['Superficie',place.value==='Pared y cielorraso'?(selected()==='ceil'?'Cielorraso':'Pared interior'):place.value];fields[4]=[mode==='L'?'Manos':'Cálculo',mode==='L'?(hands.value||'A confirmar'):'Trabajo terminado'];
 fields[5]=[mode==='kg'?'Consumo total (kg/m²)':mode==='L'?'Rendimiento (m²/L por mano)':'Rendimiento total (m²/L)',rate.value||'A confirmar'];
 if(!lastAuto){fields[3]=['Cantidad','Ingreso manual'];fields[4]=['Tipo de pintura',kind.value];fields[5]=['Unidad',mode==='kg'?'Kilogramos':'Litros']}
 if(m===1)fields[6]=['Código informado',window.slCarta6()]
 };
 advise();configure()
}
let last;
function init(){
 const cv=$('visual');if(!cv||cv===last||!$('sl-scene')||!$('second')||(! $('sl-angle')&&!$('sl-place')))return;
 last=cv;if($('sl-angle'))street(cv);else light(cv);
 if($('sl-place'))hogar();
 else{
 const hint=card($('sl-angle').parentElement,'<span class="eyebrow">PINTURA AUTOMOTOR</span><strong>Base solvente</strong><small>La cantidad se solicita en gramos. Confirmamos el sistema y la terminación según el trabajo.</small><a href="'+base+'automotor-8z9qn/pinturas-base-solvente-1mf1s/" target="_blank" rel="noopener noreferrer">Ver categoría ↗</a>');
 $('area').addEventListener('change',()=>{hint.querySelector('small').textContent=(['','Para retoques, indicá la zona y el tamaño. ','Detallá qué piezas vas a pintar. ','Para el vehículo completo, confirmá el sistema y la cantidad con el taller. ','Consultanos con los datos del vehículo. '][$('area').selectedIndex]||'')+'Usamos gramos para la pintura automotor.'});
 }
}
init();new MutationObserver(init).observe($('editor'),{childList:true,subtree:true})
}
window.slColorV7=function(page){
try{
function patch(a,b){if(!page.includes(a))throw Error('La versión del configurador cambió. No se aplicó la prueba: '+a.slice(0,38));page=page.replace(a,()=>b)}
patch("const kg=()=>!auto&&$('surface').value==='Techo exterior';","const kg=()=>!auto&&$('amount')?.dataset.six==='kg';");
patch("function advance(){","function advance(){if(!auto&&window.slCheck6&&!window.slCheck6())return;");
patch("mode===1?'Código '+$('code').value","mode===1?(auto?'Código '+$('code').value:window.slCarta6())");
patch("const data={formato:'SL-COLOR-1'", "if(!auto&&window.slFields6)window.slFields6(fields,mode);const data={formato:'SL-COLOR-1'");
patch("if(!auto)data.datos.Producto='A acordar por '+via20(data);","if(!auto){data.datos.Producto=$('sl-kind').value;if(mode===1){data.datos.MarcaCarta=$('marca6').value.trim();data.datos.LineaCarta=$('linea6').value.trim()}}");
patch("mode===1?v('code'):'Tono a definir", "mode===1?v('code'):'Tono a definir".replace("v('code')","(auto?v('code'):window.slCarta6())")) 
patch("auto?['brand','model','year'].map(k=>$(k).value).join(' '):$('surface').value","auto?['brand','model','year'].map(k=>$(k).value).join(' '):$('sl-place').value");
return page.replace(/<\/html>\s*$/i,'')+'<script>('+studio.toString()+')();</script></html>';
}catch(e){console.warn('Color Studio V7',e);return page}
};
})();