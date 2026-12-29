
(function () {
  "use strict";

  window.SpectrolinePDFV2 = {
    preparar: function (plantilla) {

      let html = plantilla;

      function cambiar(original, nuevo) {
        if (!html.includes(original)) {
          console.warn("Ficha V2: referencia no encontrada", original);
          return;
        }
        html = html.replace(original, () => nuevo);
      }

      cambiar(
        "const swatch=mode===0,reference=",
        `const swatch=mode===0;
        const sampled=swatch && window.slPhotoFicha?.points?.length && window.slPhotoFicha.visual===$('visual') &&
          window.slPhotoFicha.hex.toUpperCase()===hex.toUpperCase()
          ? window.slPhotoFicha : null;

        let sampledImage=null;

        if(sampled){
          try{
            sampledImage=new Image();
            sampledImage.src=sampled.original||sampled.image;
            await sampledImage.decode();
          }catch{
            sampledImage=null;
          }
        }

        const reference=`
      );

      cambiar(
        "if(!auto)data.datos.Producto=",
        `data.origenColor=sampledImage
          ? 'Fotografía'
          : swatch
            ? (official?'Carta SpectroLine':'Selección manual')
            : reference;

        if(!auto)data.datos.Producto=`
      );

      cambiar(
        "text((official?'SpectroLine · ':'')+tone,555,498,37,true,navy,600);",
        `text(
          sampledImage
            ? 'Color de foto · Ver página 2'
            : (official?'SpectroLine · ':'')+tone,
          555,498,37,true,navy,600
        );`
      );

      cambiar(
        "lines(data.observaciones||'Sin observaciones.',70,1305,photo||swatch?690:1095);\n if(!photo&&swatch&&source.naturalWidth){ctx.drawImage($('visual'),865,1218,297,218);text('Simulación orientativa',866,1460,18,false,slate)}\n if(photo){const ratio=Math.min(350/photo.width,222/photo.height);ctx.drawImage(photo,820,1220,photo.width*ratio,photo.height*ratio)}",

        `const hasPreview=swatch&&source.naturalWidth;
        const hasRef=!!(sampledImage||photo);

        ctx.save();
        ctx.beginPath();
        ctx.rect(
          70,1280,
          hasRef&&hasPreview?390:hasRef||hasPreview?620:1090,
          175
        );
        ctx.clip();

        lines(
          data.observaciones||'Sin observaciones.',
          70,1305,
          hasRef&&hasPreview?390:hasRef||hasPreview?620:1090
        );

        ctx.restore();

        function thumb(im,x,w,label){
          const iw=im.naturalWidth||im.width;
          const ih=im.naturalHeight||im.height;

          if(!iw||!ih)return;

          const r=Math.min(w/iw,205/ih);

          ctx.fillStyle='#edf4f7';
          ctx.fillRect(x,1225,w,205);

          ctx.drawImage(
            im,
            x+(w-iw*r)/2,
            1225+(205-ih*r)/2,
            iw*r,
            ih*r
          );

          text(label,x,1460,18,false,slate,w);
        }

        if(hasRef){
          thumb(
            photo||sampledImage,
            hasPreview?480:740,
            hasPreview?325:425,
            sampledImage && !photo
              ? 'Puntos de color · Ver página 2'
              : 'Foto de referencia'
          );
        }

        if(hasPreview){
          thumb(
            $('visual'),
            hasRef?835:740,
            hasRef?325:425,
            'Simulación orientativa'
          );
        }`
      );

      cambiar(
        "text('Envío no incluido. Al comprar, elegí Andreani o retiro en el local según disponibilidad.',70,1710,22,true,white);",

        `text(
          auto
            ? 'Envío no incluido. Retiro en local o transporte a coordinar según producto.'
            : 'Envío no incluido. Consultá las opciones disponibles al comprar.',
          70,1710,22,true,white
        );`
      );

      cambiar(
        "text('SpectroLine Refinish   /   +54 9 3547 340733',715,1650,21,true,white,455);",

        "text('Suipacha 1452 · Alta Gracia · 3547 340733',620,1650,21,true,white,550);"
      );

      cambiar("function pdf(jpeg,data){\n const enc=new TextEncoder(),parts=[],off=[0];let n=0;\n function add(s){let b=typeof s==='string'?enc.encode(s):s;parts.push(b);n+=b.length}\n function obj(i,s){off.push(n);add(i+' 0 obj\\n'+s+'\\nendobj\\n')}\n add('%PDF-1.4\\n');obj(1,'<< /Type /Catalog /Pages 2 0 R /Names << /EmbeddedFiles << /Names [(Solicitud.json) 6 0 R] >> >> >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');\n obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> >> /XObject << /Im 5 0 R >> >> /Contents 4 0 R >>');\n let stream='q 595 0 0 842 0 0 cm /Im Do Q\\n';\n stream+='BT /F1 13 Tf 3 Tr 449 802 Td ('+data.ref+') Tj ET\\n';\n obj(4,'<< /Length '+stream.length+' >>\\nstream\\n'+stream+'endstream');\n off.push(n);add('5 0 obj\\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\\nstream\\n');add(jpeg);add('\\nendstream\\nendobj\\n');\n obj(6,'<< /Type /Filespec /F (Solicitud.json) /EF << /F 7 0 R >> >>');\n const raw=enc.encode(JSON.stringify(data));\n off.push(n);add('7 0 obj\\n<< /Type /EmbeddedFile /Subtype /application#2Fjson /Length '+raw.length+' >>\\nstream\\n');add(raw);add('\\nendstream\\nendobj\\n');\n const start=n;add('xref\\n0 8\\n0000000000 65535 f \\n');off.slice(1).forEach(x=>add(String(x).padStart(10,'0')+' 00000 n \\n'));add('trailer\\n<< /Size 8 /Root 1 0 R >>\\nstartxref\\n'+start+'\\n%%EOF\\n');\n return new Blob(parts,{type:'application/pdf'})\n}\n","function photoPage(im,points,data){\n const c=document.createElement('canvas');c.width=1240;c.height=1754;\n const g=c.getContext('2d'),navy='#0a354e',gold='#ffce31',ice='#eef4f6',white='#fff';\n function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}\n function label(s,x,y,size,color=navy,bold=true){g.fillStyle=color;g.font=(bold?'bold ':'')+size+'px Arial, sans-serif';g.fillText(s,x,y)}\n box(0,0,1240,1754,white);box(0,0,1240,198,navy);\n label('SpectroLine Refinish',70,64,30,white);label('SOLICITUD   /   '+data.ref,785,64,24,gold);\n label('Color de la fotografía',68,150,58,white);label(data.rubro,785,148,29,white);\n const r=Math.min(1100/im.naturalWidth,908/im.naturalHeight),w=im.naturalWidth*r,h=im.naturalHeight*r,x=(1240-w)/2,y=696-h/2;\n box(70,242,1100,908,ice);g.drawImage(im,x,y,w,h);\n const used=[];\n for(const [i,p] of points.entries()){\n  const a=x+w*p.x,b=y+h*p.y;\n  let X=a,Y=b;\n  outer:for(let d=0;d<=140;d+=14)for(let j=0;j<16;j++){\n   const u=Math.max(70,Math.min(1170,a+d*Math.cos(j*Math.PI/8))),v=Math.max(242,Math.min(1150,b+d*Math.sin(j*Math.PI/8)));\n   if(used.every(([m,n])=>Math.hypot(m-u,n-v)>50)){X=u;Y=v;break outer}\n  }\n  used.push([X,Y]);g.strokeStyle=navy;g.lineWidth=4;g.beginPath();g.moveTo(a,b);g.lineTo(X,Y);g.stroke();\n  g.beginPath();g.arc(a,b,5,0,Math.PI*2);g.fillStyle=gold;g.fill();g.stroke();\n  g.beginPath();g.arc(X,Y,22,0,Math.PI*2);g.fillStyle=gold;g.fill();g.stroke();g.textAlign='center';label(i+1,X,Y+10,28);g.textAlign='left'\n }\n label('Puntos seleccionados',70,1215,34);\n points.forEach((p,i)=>{const x=70+i*224;box(x,1244,204,84,p.hex);g.strokeStyle='#b9cbd2';g.lineWidth=1;g.strokeRect(x,1244,204,84);label((i+1)+'   '+p.hex,x,1369,26)});\n box(70,1418,1100,158,ice);box(90,1438,175,118,data.hex);\n label(points.length>1?'Color promedio':'Color seleccionado',298,1480,28);\n label(data.hex.toUpperCase(),298,1538,42);\n label('RGB   '+[1,3,5].map(i=>parseInt(data.hex.slice(i,i+2),16)).join('  ·  '),745,1520,28);\n box(0,1620,1240,134,navy);label('Referencia orientativa      ·      WhatsApp  +54 9 3547 340733',70,1674,27,gold);\n label('La iluminación y la cámara pueden alterar el tono. Confirmalo con una muestra física.',70,1718,25,white,false);\n return Uint8Array.from(atob(c.toDataURL('image/jpeg',.94).split(',')[1]),s=>s.charCodeAt(0))\n}\nfunction pdf(jpeg,data,extra){\n const enc=new TextEncoder(),parts=[],off=[0];let n=0;\n function add(s){let b=typeof s==='string'?enc.encode(s):s;parts.push(b);n+=b.length}\n function obj(i,s){off.push(n);add(i+' 0 obj\\n'+s+'\\nendobj\\n')}\n add('%PDF-1.4\\n');obj(1,'<< /Type /Catalog /Pages 2 0 R /Names << /EmbeddedFiles << /Names [(Solicitud.json) 6 0 R] >> >> >>');obj(2,extra?'<< /Type /Pages /Kids [3 0 R 8 0 R] /Count 2 >>':'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');\n obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> >> /XObject << /Im 5 0 R >> >> /Contents 4 0 R >>');\n let stream='q 595 0 0 842 0 0 cm /Im Do Q\\n';\n stream+='BT /F1 13 Tf 3 Tr 449 802 Td ('+data.ref+') Tj ET\\n';\n obj(4,'<< /Length '+stream.length+' >>\\nstream\\n'+stream+'endstream');\n off.push(n);add('5 0 obj\\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\\nstream\\n');add(jpeg);add('\\nendstream\\nendobj\\n');\n obj(6,'<< /Type /Filespec /F (Solicitud.json) /EF << /F 7 0 R >> >>');\n const raw=enc.encode(JSON.stringify(data));\n off.push(n);add('7 0 obj\\n<< /Type /EmbeddedFile /Subtype /application#2Fjson /Length '+raw.length+' >>\\nstream\\n');add(raw);add('\\nendstream\\nendobj\\n');\n if(extra){\n obj(8,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im 10 0 R >> >> /Contents 9 0 R >>');\n const cmd='q 595 0 0 842 0 0 cm /Im Do Q\\n';\n obj(9,'<< /Length '+cmd.length+' >>\\nstream\\n'+cmd+'endstream');\n off.push(n);add('10 0 obj\\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+extra.length+' >>\\nstream\\n');add(extra);add('\\nendstream\\nendobj\\n');\n }\n const start=n;add('xref\\n0 ' +off.length+'\\n0000000000 65535 f \\n');off.slice(1).forEach(x=>add(String(x).padStart(10,'0')+' 00000 n \\n'));add('trailer\\n<< /Size '+off.length+' /Root 1 0 R >>\\nstartxref\\n'+start+'\\n%%EOF\\n');\n return new Blob(parts,{type:'application/pdf'})\n}\n");
      cambiar("doc=pdf(Uint8Array.from(atob(c.toDataURL('image/jpeg',.94).split(',')[1]),s=>s.charCodeAt(0)),data);",
      "const extra=sampledImage?photoPage(sampledImage,sampled.points,data):null;doc=pdf(Uint8Array.from(atob(c.toDataURL('image/jpeg',.94).split(',')[1]),s=>s.charCodeAt(0)),data,extra);");
      cambiar("tone=name;hex=value;", "if(window.slPhotoFicha && window.slPhotoFicha.hex.toUpperCase()!==value.toUpperCase())window.slPhotoFicha=null;tone=name;hex=value;");
      const captura='<script>('+capture.toString()+')();</script>';
      return html.replace(/<\/html>\s*$/i,'')+captura+'</html>';
    }
  };
  function capture(){
    let stored=null;
    Object.defineProperty(window,'slPhotoFicha',{configurable:true,get(){return stored},set(v){
      stored=v;
      if(!v)return;
      v.visual=document.getElementById('visual');
      const canvas=document.getElementById('sp-c');
      if(canvas?.width>1)v.original=canvas.toDataURL('image/jpeg',.95);
    }});
    document.addEventListener('click',e=>{
      if(e.target.closest('#sp-back,#sp-clear'))stored=null;
    },true);
    document.addEventListener('change',e=>{
      if(e.target.matches('#sp-upload input')&&e.target.files?.length)stored=null;
    },true);
    function contact(place,where){
      const a=document.createElement('a');
      a.target='_blank';a.rel='noopener noreferrer';
      const sector=document.getElementById('surface')?'Hogar y obra':'Automotor';
      const msg='¡Hola, SpectroLine! Estoy en Color Studio ('+sector+'). '+(where==='foto'?'¿Me ayudan a elegir los puntos de mi foto para obtener el color?':'Quisiera asesoramiento sobre el color y la pintura antes de generar mi ficha.');
      a.href='https://wa.me/5493547340733?text='+encodeURIComponent(msg);
      a.style.cssText='display:block;box-sizing:border-box;padding:12px 10px;text-align:center;background:#087856;color:white;border-radius:10px;text-decoration:none;font-size:14px;font-weight:700;line-height:1.45;margin:10px 0';
      a.textContent='¿Tenés dudas? Consultanos por WhatsApp ↗';
      if(where==='foto')place.append(a);
      else{
        const note=document.createElement('div');
        note.style.cssText='font-size:14px;line-height:1.45;color:#123c51;margin:16px 0';
        note.textContent=where==='final'?'Antes de generar la ficha, podemos ayudarte a revisar tu elección.':'Te ayudamos a elegir la pintura, el acabado y la cantidad.';
        note.append(a);place.before(note)
      }
    }
    function notice(){
      for(const [id,place] of [['generate','final'],['warn','proyecto'],['sp-guide','foto']]){
        const el=document.getElementById(id);
        if(!el||el.dataset.pdf)continue;
        el.dataset.pdf='1';
        if(place==='foto'){
          const line=document.createElement('b');
          line.style.display='block';line.style.marginTop='6px';
          line.textContent='Si usás este tono, la ficha PDF incluirá tu foto y los puntos marcados.';
          el.append(line);
        }
        contact(el,place)
      }
    }
    notice();new MutationObserver(notice).observe(document.body,{childList:true,subtree:true});
  }
})();