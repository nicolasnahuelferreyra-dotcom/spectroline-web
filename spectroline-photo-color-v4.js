
(() => {
  "use strict";

  if (window.SpectrolinePhotoColorV4) return;
  window.SpectrolinePhotoColorV4 = true;

  const ID = "srp4-photo";
  const MAX = 5;

  let points = [];
  let photo = null;
  let currentHex = null;
  let opened = false;

  const root = document.createElement("div");
  root.id = ID;

  const style = document.createElement("style");

  style.textContent = `
    #srp4-photo {
      font-family: inherit;
      color: #10394b;
      box-sizing: border-box;
      width: 100%;
    }

    #srp4-photo * {
      box-sizing: border-box;
    }

    #srp4-launch {
      position: absolute;
      top: 14px;
      right: 14px;
      z-index: 25;
      background: #ffcf26;
      color: #10394b;
      border: none;
      border-radius: 30px;
      padding: 12px 17px;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(0,0,0,.22);
      transition: all .2s ease;
      white-space: nowrap;
    }

    #srp4-launch:hover {
      background: #ffdf60;
      transform: translateY(-2px);
    }

    #srp4-box {
      background: #fff;
      border: 1px solid #e0e8eb;
      border-radius: 18px;
      padding: 16px;
      margin-bottom: 12px;
      box-shadow: 0 6px 24px rgba(16,57,75,.08);
    }

    #srp4-photo [hidden] {
      display: none !important;
    }

    .srp4-title {
      font-size: 19px;
      font-weight: 800;
      margin: 0;
    }

    .srp4-desc {
      font-size: 12px;
      line-height: 1.5;
      color: #617580;
      margin: 8px 0 14px;
    }

    .srp4-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin: 10px 0;
    }

    #srp4-photo .srp4-btn {
      border: 1px solid #dce6e9;
      background: #edf3f5;
      color: #10394b;
      border-radius: 10px;
      padding: 10px 13px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    #srp4-photo .srp4-primary {
      background: #ffcf26;
      color: #10394b;
      border-color: #ffcf26;
    }

    #srp4-photo button:disabled {
      opacity: .45;
      cursor: default;
    }

    #srp4-stage {
      position: relative;
      width: 100%;
      overflow: hidden;
      border-radius: 12px;
      background: #edf3f5;
    }

    #srp4-canvas {
      display: block;
      width: auto;
      height: auto;
      max-width: 100%;
      max-height: 440px;
      margin: auto;
      cursor: crosshair;
      touch-action: manipulation;
    }

    #srp4-result {
      display: flex;
      align-items: center;
      gap: 12px;
      background: #edf3f5;
      border-radius: 12px;
      padding: 12px;
      margin-top: 12px;
    }

    #srp4-swatch {
      width: 48px;
      height: 48px;
      flex-shrink: 0;
      border-radius: 12px;
      border: 1px solid rgba(0,0,0,.12);
    }

    #srp4-hex {
      font-size: 20px;
      font-weight: 800;
    }

    #srp4-rgb,
    #srp4-count,
    #srp4-status {
      font-size: 12px;
      color: #617580;
    }

    #srp4-points {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 10px;
    }

    .srp4-point {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 8px;
      background: #edf3f5;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 700;
    }

    .srp4-dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1px solid rgba(0,0,0,.15);
    }

    @media(max-width:600px) {
      #srp4-launch {
        top: 10px;
        right: 10px;
        font-size: 11px;
        padding: 10px 13px;
      }

      #srp4-box {
        padding: 12px;
      }

      #srp4-canvas {
        max-height: 340px;
      }
    }
  `;

  document.head.appendChild(style);

  root.innerHTML = `
    <button id="srp4-launch" type="button">
      📷 Extraer color de mi foto
    </button>

    <section id="srp4-box" hidden>

      <h3 class="srp4-title">
        Encontrá tu color
      </h3>

      <p class="srp4-desc">
        Subí una fotografía y seleccioná hasta
        cinco puntos para obtener el color promedio.
      </p>

      <input
        id="srp4-file"
        type="file"
        accept="image/*"
        hidden
      >

      <div class="srp4-actions">
        <button
          type="button"
          class="srp4-btn srp4-primary"
          id="srp4-upload">
          📷 Subir fotografía
        </button>

        <button
          type="button"
          class="srp4-btn"
          id="srp4-close">
          Volver
        </button>
      </div>

      <div id="srp4-workspace" hidden>

        <div id="srp4-stage">
          <canvas id="srp4-canvas"></canvas>
        </div>

        <div class="srp4-actions">
          <button
            type="button"
            class="srp4-btn"
            id="srp4-undo">
            Deshacer punto
          </button>

          <button
            type="button"
            class="srp4-btn"
            id="srp4-clear">
            Borrar puntos
          </button>
        </div>

        <div id="srp4-count">
          0 de 5 puntos seleccionados
        </div>

        <div id="srp4-points"></div>

        <div id="srp4-result" hidden>
          <div id="srp4-swatch"></div>

          <div>
            <strong>Color promedio</strong>
            <div id="srp4-hex"></div>
            <div id="srp4-rgb"></div>
          </div>
        </div>

        <div class="srp4-actions">
          <button
            type="button"
            class="srp4-btn srp4-primary"
            id="srp4-apply"
            disabled>
            Utilizar este color
          </button>
        </div>

        <div id="srp4-status" role="status"></div>

        <p class="srp4-desc">
          Resultado orientativo. La iluminación,
          los reflejos y la cámara pueden alterar
          el color real.
        </p>

      </div>
    </section>
  `;

  const $ = id => root.querySelector("#" + id);

  const canvas = $("srp4-canvas");
  const ctx = canvas.getContext("2d");

  const source = document.createElement("canvas");
  const sourceCtx = source.getContext("2d", {
    willReadFrequently: true
  });

  function toHex(r, g, b) {
    return "#" + [r, g, b]
      .map(n => Math.round(n)
      .toString(16).padStart(2, "0"))
      .join("").toUpperCase();
  }

  function getArt() {
    const visual = document.getElementById("visual");

    return visual?.closest(".art") ||
           visual?.parentElement ||
           null;
  }

  let hiddenArt = null;
  let previousDisplay = "";

  function restoreArt() {
    if (hiddenArt) {
      hiddenArt.style.display = previousDisplay;
      hiddenArt = null;
    }
  }

  function syncView() {
    const art = getArt();

    if (!art) return;

    if (hiddenArt && hiddenArt !== art) {
      restoreArt();
    }

    if (opened && photo) {
      if (hiddenArt !== art) {
        previousDisplay = art.style.display;
        hiddenArt = art;
      }

      art.style.display = "none";
    } else {
      restoreArt();
    }

    $("srp4-launch").hidden = opened;
    $("srp4-box").hidden = !opened;
  }

  function install() {
    const art = getArt();

    if (!art || !art.parentElement) return;

    const parent = art.parentElement;

    if (getComputedStyle(parent).position === "static") {
      parent.style.position = "relative";
    }

    if (
      root.parentElement !== parent ||
      root.nextElementSibling !== art
    ) {
      parent.insertBefore(root, art);
    }

    syncView();
  }

  function draw() {
    if (!photo) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0);

    const rect = canvas.getBoundingClientRect();

    const radius = 13 * (
      canvas.width / (rect.width || canvas.width)
    );

    points.forEach((point, index) => {
      ctx.beginPath();

      ctx.arc(
        point.x,
        point.y,
        radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = "#ffcf26";
      ctx.fill();

      ctx.lineWidth = radius * .18;
      ctx.strokeStyle = "#10394b";
      ctx.stroke();

      ctx.fillStyle = "#10394b";
      ctx.font = `bold ${radius * 1.1}px Arial`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillText(
        String(index + 1),
        point.x,
        point.y
      );
    });
  }

  function update() {
    $("srp4-count").textContent =
      `${points.length} de ${MAX} puntos seleccionados`;

    $("srp4-undo").disabled = !points.length;
    $("srp4-clear").disabled = !points.length;

    $("srp4-points").replaceChildren();

    points.forEach((p, index) => {
      const item = document.createElement("div");
      item.className = "srp4-point";

      const dot = document.createElement("span");
      dot.className = "srp4-dot";
      dot.style.background = toHex(p.r, p.g, p.b);

      const text = document.createElement("span");
      text.textContent = `Punto ${index + 1}`;

      item.append(dot, text);
      $("srp4-points").appendChild(item);
    });

    if (!points.length) {
      currentHex = null;
      $("srp4-result").hidden = true;
      $("srp4-apply").disabled = true;
      draw();
      return;
    }

    const avg = [ "r", "g", "b" ].map(key =>
      Math.round(
        points.reduce((sum, p) => sum + p[key], 0)
        / points.length
      )
    );

    currentHex = toHex(...avg);

    $("srp4-swatch").style.background = currentHex;
    $("srp4-hex").textContent = currentHex;
    $("srp4-rgb").textContent =
      "RGB " + avg.join(" · ");

    $("srp4-result").hidden = false;
    $("srp4-apply").disabled = false;
    $("srp4-status").textContent = "";

    draw();
  }

  function applyColor(hex) {
    const custom = document.getElementById("custom");
    const manual = document.getElementById("manualhex");

    if (!custom && !manual) {
      $("srp4-status").textContent =
        "No se encontró el selector de color.";
      return false;
    }

    [custom, manual].filter(Boolean).forEach(input => {
      input.value = hex;

      input.dispatchEvent(
        new Event("input", { bubbles: true })
      );

      input.dispatchEvent(
        new Event("change", { bubbles: true })
      );
    });

    if (manual) {
      manual.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Enter",
          code: "Enter",
          bubbles: true
        })
      );

      manual.dispatchEvent(
        new Event("blur")
      );
    }

    console.log("Photo Color V4 | Color enviado:", hex);

    return true;
  }

  $("srp4-launch").onclick = () => {
    opened = true;
    syncView();

    if (!photo) {
      $("srp4-file").click();
    }
  };

  $("srp4-upload").onclick = () => {
    $("srp4-file").click();
  };

  $("srp4-close").onclick = () => {
    opened = false;
    syncView();
  };

  $("srp4-file").onchange = event => {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      photo = img;

      const scale = Math.min(
        1,
        1600 / Math.max(img.width, img.height)
      );

      source.width = Math.max(
        1, Math.round(img.width * scale)
      );

      source.height = Math.max(
        1, Math.round(img.height * scale)
      );

      canvas.width = source.width;
      canvas.height = source.height;

      sourceCtx.drawImage(
        img,
        0,
        0,
        source.width,
        source.height
      );

      points = [];
      opened = true;

      $("srp4-workspace").hidden = false;

      syncView();
      update();

      URL.revokeObjectURL(url);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert("No se pudo abrir la fotografía.");
    };

    img.src = url;
    event.target.value = "";
  };

  canvas.addEventListener("click", event => {
    if (!photo) return;

    if (points.length >= MAX) {
      $("srp4-status").textContent =
        "Ya seleccionaste cinco puntos. " +
        "Podés deshacer o borrar la selección.";
      return;
    }

    const rect = canvas.getBoundingClientRect();

    const x = Math.max(0, Math.min(
      canvas.width - 1,
      Math.floor(
        (event.clientX - rect.left)
        * canvas.width / rect.width
      )
    ));

    const y = Math.max(0, Math.min(
      canvas.height - 1,
      Math.floor(
        (event.clientY - rect.top)
        * canvas.height / rect.height
      )
    ));

    const left = Math.max(0, x - 2);
    const top = Math.max(0, y - 2);

    const width = Math.min(
      5, source.width - left
    );

    const height = Math.min(
      5, source.height - top
    );

    const data = sourceCtx.getImageData(
      left, top, width, height
    ).data;

    let r = 0, g = 0, b = 0;
    let count = 0;

    for (let i = 0; i < data.length; i += 4) {
      if (!data[i + 3]) continue;

      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }

    if (!count) return;

    points.push({
      x,
      y,
      r: r / count,
      g: g / count,
      b: b / count
    });

    update();
  });

  $("srp4-undo").onclick = () => {
    points.pop();
    update();
  };

  $("srp4-clear").onclick = () => {
    points = [];
    update();
  };

  $("srp4-apply").onclick = () => {
    if (!currentHex) return;

    if (applyColor(currentHex)) {
      $("srp4-status").textContent =
        "Color enviado al tintométrico: " + currentHex;

      opened = false;
      syncView();
    }
  };

  install();

  const observer = new MutationObserver(install);

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  window.addEventListener("resize", draw);

  console.log("Spectroline | Photo Color V4 activo.");

})();
