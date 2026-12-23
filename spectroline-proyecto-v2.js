
(function () {
  "use strict";

  window.SpectrolineProyectoV2 = {
    preparar(html) {

      const cambios = [
        [
          "select('finish','Acabado','No sé|Liso|Metalizado|Perlado')",
          "select('colorType','Tipo de color *','Elegí una opción|Liso|Metalizado|Perlado')+select('finish','Acabado final *','Elegí una opción|Mate|Satinado|Brillante')"
        ],
        [
          "select('finish','Acabado','No sé|Mate|Satinado|Brillante')",
          "select('finish','Acabado *','Elegí una opción|Mate|Satinado|Brillante')"
        ],
        [
          "auto?'Gramos (opcional)':'Litros (opcional)'",
          "auto?'Gramos necesarios *':'Litros necesarios'"
        ],
        [
          '<details id="calc"><summary>Calcular litros necesarios</summary>',
          '<details id="calc" open><summary>¿Cuánta pintura necesitás?</summary>'
        ],
        [
          "function advance(){",
          `function advance(){

            const cantidad = $('amount');

            if (!$('finish').selectedIndex) {
              $('warn').textContent =
                'Seleccioná el acabado de la pintura.';
              return $('finish').focus();
            }

            if (auto && !$('colorType').selectedIndex) {
              $('warn').textContent =
                'Seleccioná el tipo de color.';
              return $('colorType').focus();
            }

            if (!cantidad.value && !auto && !kg()) {

              const campos = ['sqm','coats','yield'];

              for (const id of campos) {
                const campo = $(id);

                if (!(Number(campo.value)>0) ||
                    !campo.checkValidity()) {

                  $('calc').open = true;

                  $('warn').textContent =
                    'Ingresá los litros o completá la calculadora.';

                  return campo.focus();
                }
              }

              cantidad.value = String(
                Math.ceil(
                  100 * Number($('sqm').value) *
                  Number($('coats').value) /
                  Number($('yield').value)
                ) / 100
              );
            }

            if (!(Number(cantidad.value)>0) ||
                !cantidad.checkValidity()) {

              $('warn').textContent = auto
                ? 'Ingresá la cantidad de gramos.'
                : 'Ingresá una cantidad válida de pintura.';

              return cantidad.focus();
            }
          `
        ],
        [
          "['Sistema','Base solvente']",
          "['Tipo de color',v('colorType')]"
        ],
        [
          "$('finish').value,mode===0",
          "(auto?$('colorType').value+' · ':'')+$('finish').value,mode===0"
        ]
      ];

      for (const [original,nuevo] of cambios) {
        if (html.includes(original)) {
          html = html.replace(original, () => nuevo);
        } else {
          console.warn(
            'Proyecto V2: referencia no encontrada',
            original
          );
        }
      }

      const estilos = `
        <style>
          #calc {
            background:#edf4f7 !important;
            border:2px solid #ffcf26 !important;
            border-radius:18px !important;
            padding:20px !important;
            margin:18px 0 !important;
          }

          #calc summary {
            color:#10394b;
            font-size:20px;
            font-weight:800;
            pointer-events:none;
            list-style:none;
            margin-bottom:15px;
          }

          #calc summary::-webkit-details-marker {
            display:none;
          }

          #calc input {
            background:white;
            border:1px solid #bacdd5;
            min-height:45px;
          }

          #liters {
            display:block;
            background:#10394b;
            color:#ffcf26 !important;
            font-size:17px;
            font-weight:800;
            padding:16px;
            border-radius:12px;
            margin-top:15px;
          }

          #use {
            margin-top:10px;
            background:#ffcf26;
            color:#10394b;
            font-weight:800;
            width:100%;
          }

          #warn:not(:empty) {
            background:#fff0ed;
            color:#a52b22;
            padding:12px;
            border-radius:10px;
            font-weight:700;
          }

          #sr-amount-help {
            display:block;
            color:#58717e;
            font-size:12px;
            line-height:1.4;
            margin-top:7px;
          }
        </style>
      `;

      const correccionCantidad = `
        <script>
        (function(){

          function corregirCantidad(){

            const campo =
              document.getElementById('amount');

            if(!campo) return;

            const automotor =
              !!document.getElementById('colorType');

            const kilos =
              !automotor &&
              typeof kg === 'function' &&
              kg();

            const placeholder = automotor
              ? 'Ej.: 500'
              : kilos
                ? 'Ej.: 20'
                : 'Ej.: 4';

            const mensaje = automotor
              ? 'Ingresá la cantidad de pintura en gramos.'
              : kilos
                ? 'Ingresá la cantidad necesaria en kilos.'
                : 'Ingresá los litros o utilizá la calculadora.';

            if(campo.placeholder !== placeholder){
              campo.placeholder = placeholder;
            }

            let ayuda =
              document.getElementById('sr-amount-help');

            if(!ayuda){
              ayuda = document.createElement('small');
              ayuda.id = 'sr-amount-help';
              campo.insertAdjacentElement('afterend',ayuda);
            }

            if(ayuda.textContent !== mensaje){
              ayuda.textContent = mensaje;
            }

          }

          corregirCantidad();

          document.addEventListener(
            'DOMContentLoaded',
            corregirCantidad
          );

          document.addEventListener(
            'change',
            corregirCantidad
          );

          const observer = new MutationObserver(
            corregirCantidad
          );

          observer.observe(document.body,{
            childList:true,
            subtree:true
          });

        })();
        <\/script>
      `;

      return html.replace(
        /<\/html>\s*$/i,
        ""
      ) + estilos + correccionCantidad + "</html>";
    }
  };

  console.log("Spectroline | Proyecto V2.1 cargado.");

})();
