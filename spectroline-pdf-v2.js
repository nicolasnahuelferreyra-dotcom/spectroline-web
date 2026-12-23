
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
        const sampled=swatch && window.slPhotoFicha &&
          window.slPhotoFicha.hex.toUpperCase()===hex.toUpperCase()
          ? window.slPhotoFicha : null;

        let sampledImage=null;

        if(sampled){
          try{
            sampledImage=new Image();
            sampledImage.src=sampled.image;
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
            ? 'Color obtenido por fotografía'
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
            sampledImage||photo,
            hasPreview?480:740,
            hasPreview?325:425,
            sampledImage
              ? 'Foto utilizada para el color'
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

      const captura = `
        <script>
        document.addEventListener('click',function(e){

          const button=e.target.closest('button');

          if(!button ||
             !button.closest('#srp4-photo') ||
             !/utilizar este color/i.test(button.textContent)){
            return;
          }

          const canvas=document.getElementById('srp4-canvas');

          if(!canvas || !canvas.width || !canvas.height)return;

          let image;

          try{
            image=canvas.toDataURL('image/jpeg',0.88);
          }catch{
            return;
          }

          setTimeout(function(){

            const value=
              document.getElementById('manualhex')?.value ||
              document.getElementById('custom')?.value ||
              '';

            const h=value.trim().replace(/^#/,'');

            if(/^[0-9a-f]{6}$/i.test(h)){
              window.slPhotoFicha={
                image:image,
                hex:'#'+h
              };
            }

          },0);

        },true);
        <\/script>
      `;

      html = html.replace(/<\/html>\s*$/i, "");

      return html + captura + "</html>";
    }
  };

  console.log("Spectroline | PDF V2 cargado.");

})();
