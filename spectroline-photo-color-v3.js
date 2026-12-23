
/*
 * SPECTROLINE REFINISH
 * Photo Color V3.0
 * Detector de color por fotografía
 * Módulo independiente de Color Studio
 */

(() => {
  "use strict";

  function install() {

    if (window.SpectrolinePhotoColorV3) return true;

    const $ = id => document.getElementById(id);

    const visual = $("visual");
    const manual = $("manualhex");
    const custom = $("custom");
    const free = $("free16");

    if (!visual || !manual || !custom || !free) {
      return false;
    }

    window.SpectrolinePhotoColorV3 = true;

    const oldDisplay = visual.style.display;

    const style = document.createElement("style");

    style.id = "srp3-style";

    style.textContent = `
      #srp3-panel {
        background:#edf3f5;
        border:1px solid #dce6e9;
        border-radius:16px;
        padding:16px;
        margin-bottom:14px;
        color:#173747;
        font-family:inherit;
      }

      #srp3-panel * {
        box-sizing:border-box;
      }

      #srp3-panel button {
        appearance:none;
        border:1px solid #d5e1e6;
        border-radius:9px;
        padding:11px 14px;
        background:white;
        color:#173747 !important;
        font:inherit;
        font-size:12px;
        font-weight:800;
        cursor:pointer;
        min-height:42px;
        line-height:1.3;
        transition:filter .15s,background .15s;
      }

      #srp3-panel button:hover {
        filter:brightness(.96);
      }

      #srp3-panel button:disabled {
        opacity:.4;
        cursor:default;
      }

      #srp3-panel .srp3-yellow {
        background:#FFD442;
        border-color:#FFD442;
      }

      #srp3-panel .srp3-active {
        background:#173747;
        border-color:#173747;
        color:white !important;
      }

      #srp3-panel .srp3-row {
        display:flex;
        flex-wrap:wrap;
        gap:8px;
        margin-top:10px;
      }

      #srp3-panel .srp3-mode {
        flex:1;
        min-width:120px;
      }

      #srp3-panel .srp3-description {
        font-size:12px;
        line-height:1.5;
        color:#536b76;
        margin:6px 0;
      }

      #srp3-tools {
        border-top:1px solid #d5e1e6;
        padding-top:12px;
        margin-top:14px;
      }

      #srp3-stage {
        position:relative;
        width:100%;
        background:#e6edef;
        border-radius:16px;
        overflow:hidden;
        text-align:center;
        line-height:0;
      }

      #srp3-image {
        position:relative;
        display:inline-block;
        max-width:100%;
        vertical-align:top;
      }

      #srp3-canvas {
        display:block;
        width:auto;
        height:auto;
        max-width:100%;
        max-height:520px;
        cursor:crosshair;
        touch-action:manipulation;
      }

      #srp3-result {
        background:white;
        border-radius:10px;
        padding:12px;
        margin-top:12px;
        display:flex;
        align-items:center;
        gap:10px;
      }

      #srp3-samples {
        display:flex;
        flex-wrap:wrap;
        gap:6px;
        margin-top:10px;
      }

      .srp3-sample {
        background:white;
        padding:6px 8px;
        border-radius:8px;
        display:flex;
        align-items:center;
        gap:5px;
        font-size:10px;
        font-weight:700;
      }

      .srp3-marker {
        position:absolute;
        width:30px;
        height:30px;
        border:3px solid white;
        border-radius:50%;
        transform:translate(-50%,-50%);
        box-shadow:0 0 0 2px #173747;
        display:grid;
        place-items:center;
        color:white;
        font-size:12px;
        font-weight:900;
        text-shadow:0 1px 4px black;
        pointer-events:none;
        z-index:20;
        line-height:1;
      }

      @media(max-width:600px) {

        #srp3-panel {
          padding:12px;
        }

        #srp3-canvas {
          max-height:420px;
        }

        #srp3-panel button {
          min-height:44px;
        }

        #srp3-panel .srp3-mode {
          min-width:105px;
        }
      }
    `;

    document.head.appendChild(style);

    const panel = document.createElement("div");

    panel.id = "srp3-panel";

    panel.innerHTML = `
      <div style="font-size:16px;font-weight:900">
        ¿Tenés una foto del color que buscás?
      </div>

      <div class="srp3-description">
        Encontrá tu color a partir de una fotografía.
      </div>

      <div class="srp3-row">

        <button type="button" id="srp3-upload"
          class="srp3-yellow">
          📷 Extraer color de mi foto
        </button>

        <button type="button" id="srp3-reset"
          style="display:none">
          Volver al ambiente
        </button>

      </div>

      <input type="file" id="srp3-file"
        accept="image/*" style="display:none">

      <div id="srp3-tools" style="display:none">

        <strong style="font-size:13px">
          Método de selección
        </strong>

        <div class="srp3-row">

          <button type="button" id="srp3-single"
            class="srp3-mode">
            Punto individual
          </button>

          <button type="button" id="srp3-multi"
            class="srp3-mode srp3-active">
            Promedio de puntos
          </button>

        </div>

        <div id="srp3-info"
          class="srp3-description">
        </div>

        <div id="srp3-samples"></div>

        <div id="srp3-result" style="display:none">

          <div id="srp3-swatch" style="
            width:44px;height:44px;
            border-radius:50%;
            border:1px solid #d5e1e6;
            flex-shrink:0">
          </div>

          <div style="flex:1">

            <div id="srp3-label" style="
              font-size:10px;
              font-weight:800;
              letter-spacing:1px">
              COLOR PROMEDIO
            </div>

            <strong id="srp3-hex"
              style="font-size:19px">
            </strong>

          </div>

          <span id="srp3-count"
            style="font-size:11px;font-weight:800">
          </span>

        </div>

        <div class="srp3-row" id="srp3-actions">

          <button type="button" id="srp3-undo">
            ↶ Deshacer
          </button>

          <button type="button" id="srp3-clear">
            Limpiar puntos
          </button>

        </div>

        <div class="srp3-description"
          style="margin-top:12px;font-size:11px">

          El resultado es orientativo y puede variar
          según la cámara y la iluminación.
          Confirmá el tono con una muestra física.

        </div>

      </div>
    `;

    visual.before(panel);

    const stage = document.createElement("div");

    stage.id = "srp3-stage";
    stage.style.display = "none";

    stage.innerHTML = `
      <div id="srp3-image">
        <canvas id="srp3-canvas"></canvas>
      </div>
    `;

    visual.after(stage);

    const canvas = $("srp3-canvas");
    const imageBox = $("srp3-image");

    const ctx = canvas.getContext("2d", {
      willReadFrequently:true
    });

    let points = [];
    let mode = "multi";
    let loaded = false;
    let active = true;
    let loadId = 0;

    const toHex = rgb => "#" + rgb.map(v =>
      Math.max(0,Math.min(255,Math.round(v)))
        .toString(16)
        .padStart(2,"0")
    ).join("").toUpperCase();

    function applyColor(hex) {

      custom.value = hex;

      custom.dispatchEvent(
        new Event("input",{bubbles:true})
      );

      custom.dispatchEvent(
        new Event("change",{bubbles:true})
      );

      manual.value = hex;

      manual.dispatchEvent(
        new Event("input",{bubbles:true})
      );

      manual.dispatchEvent(
        new Event("change",{bubbles:true})
      );

      manual.dispatchEvent(
        new FocusEvent("blur")
      );

      manual.dispatchEvent(
        new KeyboardEvent("keydown",{
          key:"Enter",
          code:"Enter",
          bubbles:true
        })
      );
    }

    function render() {

      imageBox.querySelectorAll(".srp3-marker")
        .forEach(e=>e.remove());

      $("srp3-samples").innerHTML = "";

      $("srp3-single").classList.toggle(
        "srp3-active",mode==="single"
      );

      $("srp3-multi").classList.toggle(
        "srp3-active",mode==="multi"
      );

      $("srp3-single").setAttribute(
        "aria-pressed",String(mode==="single")
      );

      $("srp3-multi").setAttribute(
        "aria-pressed",String(mode==="multi")
      );

      $("srp3-info").textContent = mode==="multi"
        ? "Seleccioná entre 1 y 5 puntos de la misma superficie. Evitá sombras intensas y reflejos."
        : "Tocá el color que querés detectar en la foto.";

      $("srp3-undo").disabled = !points.length;
      $("srp3-clear").disabled = !points.length;

      $("srp3-result").style.display =
        points.length ? "flex" : "none";

      points.forEach((p,i)=>{

        const color = toHex(p.rgb);

        const marker = document.createElement("div");

        marker.className = "srp3-marker";

        marker.style.left = `${p.x*100}%`;
        marker.style.top = `${p.y*100}%`;
        marker.style.background = color;

        marker.textContent =
          mode==="multi" ? i+1 : "";

        imageBox.appendChild(marker);

        if(mode==="multi"){

          const sample = document.createElement("div");

          sample.className = "srp3-sample";

          sample.innerHTML = `
            <span style="
              width:20px;height:20px;
              border-radius:50%;
              border:1px solid #ddd;
              background:${color}">
            </span>

            ${i+1} · ${color}
          `;

          $("srp3-samples").appendChild(sample);
        }
      });

      if(!points.length) return;

      const average = [0,1,2].map(c =>
        points.reduce((s,p)=>s+p.rgb[c],0)
        /points.length
      );

      const color = toHex(average);

      $("srp3-swatch").style.background = color;
      $("srp3-hex").textContent = color;

      $("srp3-label").textContent =
        mode==="multi"
        ? "COLOR PROMEDIO"
        : "COLOR DETECTADO";

      $("srp3-count").textContent =
        mode==="multi" ? `${points.length}/5` : "";

      applyColor(color);
    }

    function clear() {
      points = [];
      render();
    }

    function resetPhoto() {

      loadId++;
      loaded = false;

      stage.style.display = "none";
      visual.style.display = oldDisplay;

      $("srp3-tools").style.display = "none";
      $("srp3-reset").style.display = "none";

      $("srp3-upload").textContent =
        "📷 Extraer color de mi foto";

      $("srp3-file").value = "";

      canvas.width = 1;
      canvas.height = 1;

      clear();
    }

    $("srp3-upload").onclick = () => {
      $("srp3-file").click();
    };

    $("srp3-file").onchange = e => {

      const file = e.target.files[0];

      if(!file) return;

      if(file.type && !file.type.startsWith("image/")){
        alert("Seleccioná un archivo de imagen.");
        e.target.value = "";
        return;
      }

      const currentLoad = ++loadId;
      const url = URL.createObjectURL(file);
      const img = new Image();

      img.onload = () => {

        URL.revokeObjectURL(url);

        if(!active || currentLoad!==loadId) return;

        const scale = Math.min(
          1,2000/Math.max(img.width,img.height)
        );

        canvas.width = Math.max(
          1,Math.round(img.width*scale)
        );

        canvas.height = Math.max(
          1,Math.round(img.height*scale)
        );

        ctx.drawImage(
          img,0,0,canvas.width,canvas.height
        );

        loaded = true;

        visual.style.display = "none";
        stage.style.display = "block";

        $("srp3-tools").style.display = "block";
        $("srp3-reset").style.display = "inline-block";

        $("srp3-upload").textContent =
          "📷 Cambiar foto";

        clear();
      };

      img.onerror = () => {

        URL.revokeObjectURL(url);

        if(active && currentLoad===loadId){
          alert("No se pudo abrir la imagen. Probá con JPG, PNG o WebP.");
        }
      };

      img.src = url;

      e.target.value = "";
    };

    canvas.addEventListener("click",e=>{

      if(!loaded) return;

      if(mode==="single") points = [];

      if(points.length>=5){

        $("srp3-info").textContent =
          "Ya seleccionaste 5 puntos. Podés deshacer uno o limpiar las muestras.";

        return;
      }

      const rect = canvas.getBoundingClientRect();

      if(!rect.width || !rect.height) return;

      const x = Math.max(0,Math.min(1,
        (e.clientX-rect.left)/rect.width
      ));

      const y = Math.max(0,Math.min(1,
        (e.clientY-rect.top)/rect.height
      ));

      const px = Math.min(
        canvas.width-1,
        Math.floor(x*canvas.width)
      );

      const py = Math.min(
        canvas.height-1,
        Math.floor(y*canvas.height)
      );

      const sx = Math.max(0,px-5);
      const sy = Math.max(0,py-5);

      const data = ctx.getImageData(
        sx,sy,
        Math.min(canvas.width-1,px+5)-sx+1,
        Math.min(canvas.height-1,py+5)-sy+1
      ).data;

      let rgb = [0,0,0];
      let n = 0;

      for(let i=0;i<data.length;i+=4){

        if(!data[i+3]) continue;

        rgb[0]+=data[i];
        rgb[1]+=data[i+1];
        rgb[2]+=data[i+2];

        n++;
      }

      if(!n) return;

      points.push({
        x,y,
        rgb:rgb.map(v=>v/n)
      });

      render();
    });

    $("srp3-single").onclick = () => {
      mode = "single";
      clear();
    };

    $("srp3-multi").onclick = () => {
      mode = "multi";
      clear();
    };

    $("srp3-undo").onclick = () => {
      points.pop();
      render();
    };

    $("srp3-clear").onclick = clear;

    $("srp3-reset").onclick = resetPhoto;

    /*
     * Mostrar el módulo solamente dentro
     * de la sección Personalizá tu color.
     */

    function syncVisibility(){

      const visible =
        free.getClientRects().length > 0 &&
        getComputedStyle(free).visibility !== "hidden";

      panel.style.display = visible ? "block" : "none";

      if(!visible && loaded){
        resetPhoto();
      }
    }

    const visibilityTimer = setInterval(
      syncVisibility,300
    );

    syncVisibility();

    window.srPhotoV3Cleanup = () => {

      active = false;
      loadId++;

      clearInterval(visibilityTimer);

      visual.style.display = oldDisplay;

      panel.remove();
      stage.remove();
      style.remove();

      delete window.SpectrolinePhotoColorV3;
      delete window.srPhotoV3Cleanup;
    };

    console.log(
      "Spectroline | Photo Color V3.0 activo."
    );

    return true;
  }

  /*
   * Esperar a que Color Studio esté disponible.
   * Evita problemas por el orden de carga.
   */

  function start(){

    if(install()) return;

    let attempts = 0;

    const timer = setInterval(()=>{

      attempts++;

      if(install() || attempts>=120){
        clearInterval(timer);
      }

    },250);
  }

  if(document.readyState==="loading"){

    document.addEventListener(
      "DOMContentLoaded",start,{once:true}
    );

  }else{

    start();
  }

})();
