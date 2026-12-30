(() => {
  'use strict';

  if (/\/(checkout|admin)(\/|$)/i.test(location.pathname)) return;

  const COUPON = 'BIENVENIDA10';
  const DISCOUNT = 0.10;
  const MIN_PURCHASE = 30000;
  const MAX_DISCOUNT = 15000;

  clearInterval(window.srCouponPreviewTimer);
  window.srCouponPreviewObserver?.disconnect();

  document.querySelectorAll('.sr-coupon-preview')
    .forEach(e => e.remove());

  document.getElementById('sr-coupon-preview-css')?.remove();

  const style = document.createElement('style');
  style.id = 'sr-coupon-preview-css';

  style.textContent = `
    .sr-coupon-preview {
      background: #edf8f0;
      border: 1px solid #b9dfc7;
      border-radius: 10px;
      padding: 15px;
      margin: 12px 0;
      color: #166534;
      font-size: 13px;
      line-height: 1.5;
      box-sizing: border-box;
    }

    .sr-coupon-preview * {
      box-sizing: border-box;
    }

    .sr-cp-title {
      font-size: 12px;
      font-weight: 800;
      letter-spacing: .5px;
      margin-bottom: 12px;
    }

    .sr-cp-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin: 8px 0;
    }

    .sr-cp-total {
      border-top: 1px solid #c9e5d3;
      padding-top: 12px;
      font-weight: 700;
    }

    .sr-cp-price {
      font-size: clamp(18px,5vw,23px);
      font-weight: 800;
      white-space: nowrap;
    }

    .sr-cp-code {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #fff;
      border: 1px dashed #85bd99;
      border-radius: 7px;
      padding: 10px;
      margin-top: 12px;
      gap: 8px;
    }

    .sr-cp-code strong {
      font-size: 14px;
      letter-spacing: .5px;
      user-select: all;
    }

    .sr-cp-copy {
      background: #166534;
      color: #fff;
      border: 0;
      border-radius: 6px;
      padding: 8px 12px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: background .2s;
    }

    .sr-cp-copy:hover {
      background: #198754;
    }

    .sr-cp-note {
      font-size: 11px;
      margin-top: 12px;
      line-height: 1.5;
    }

    .sr-cp-progress {
      width: 100%;
      height: 8px;
      background: #c9e5d3;
      border-radius: 20px;
      overflow: hidden;
      margin: 12px 0 5px;
    }

    .sr-cp-progress-fill {
      height: 100%;
      background: linear-gradient(90deg,#198754,#42b883);
      border-radius: 20px;
      transition: width .35s ease;
    }

    .sr-cp-progress-label {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      font-weight: 600;
    }

    .sr-cp-max {
      background: #d9f0df;
      border-radius: 6px;
      padding: 8px;
      font-size: 11px;
      font-weight: 700;
      margin: 10px 0;
    }

    .sr-cp-warning {
      background: #fff7e5;
      border: 1px solid #ead6a6;
      color: #856404;
      border-radius: 7px;
      padding: 10px;
      font-size: 12px;
      line-height: 1.5;
      margin: 8px 0;
    }

    @media(max-width:380px) {
      .sr-coupon-preview {
        padding: 12px;
      }

      .sr-cp-price {
        font-size: 18px;
      }
    }
  `;

  document.head.appendChild(style);

  const money = n => n.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS'
  });

  function parseMoney(text) {
    const match = String(text || '').match(
      /\$\s*([\d.]+(?:,\d{1,2})?)/
    );

    if (!match) return NaN;

    return Number(
      match[1].replace(/\./g,'').replace(',','.')
    );
  }

  function visible(el) {
    return el &&
      el.getClientRects().length > 0 &&
      getComputedStyle(el).visibility !== 'hidden';
  }

  function findVisible(selector) {
    return [...document.querySelectorAll(selector)]
      .find(visible);
  }

  function update() {

    const subtotalEl = findVisible(
      '.js-cart-subtotal'
    );

    const totalEl = findVisible(
      '.js-cart-total.js-cart-saved-shipping'
    ) || findVisible('.js-cart-total');

    const container = findVisible(
      '.js-cart-total-container'
    );

    let panel = document.querySelector(
      '.sr-coupon-preview'
    );

    if (!subtotalEl || !container) {
      panel?.remove();
      return;
    }

    const subtotal = parseMoney(subtotalEl.innerText);
    const totalLeido = parseMoney(totalEl?.innerText);
    const totalDisponible =
      Number.isFinite(totalLeido) && totalLeido >= subtotal;

    const total = totalDisponible
      ? totalLeido
      : subtotal;

    if (!Number.isFinite(subtotal) ||
        !Number.isFinite(total) ||
        subtotal <= 0) {

      panel?.remove();
      return;
    }

    // Evitar mostrar el simulador si ya existe
    // un descuento real aplicado.

    const coupon = findVisible(
      '.js-coupon-discount-row[data-coupon-row="non-shipping"]'
    );

    if (coupon &&
        Math.abs(parseMoney(coupon.innerText)) > 0) {

      panel?.remove();
      return;
    }

    // Identificar productos del carrito.

    const items = [...document.querySelectorAll(
      '.js-cart-item-subtotal'
    )].filter(visible);

    const itemContainers = items.map(el =>
      el.closest(
        '.js-cart-item, .cart-item, [data-item-id]'
      )
    );

    const identified = items.length > 0 &&
      itemContainers.every(Boolean);

    const cartText = itemContainers.map(el =>
      el?.innerText || ''
    ).join(' ');

    // Detectar el kit en oferta.

    const hasKit =
      /kit[\s\S]*?impermeabilizante[\s\S]*?luce/i
        .test(cartText);

    // Detectar otras promociones visibles.

    const promotion = findVisible(
      '.js-total-promotions'
    );

    const hasPromotion = !!(
      promotion &&
      parseMoney(promotion.innerText) > 0
    );

    // Condiciones económicas del cupón.

    const meetsMinimum = subtotal > MIN_PURCHASE;

    const missing = Math.max(
      0,
      Math.round(
        (MIN_PURCHASE - subtotal + 0.01) * 100
      ) / 100
    );

    const progress = Math.min(
      100,
      subtotal / MIN_PURCHASE * 100
    );

    const rawDiscount =
      Math.round(subtotal * DISCOUNT * 100) / 100;

    const discount = meetsMinimum
      ? Math.min(MAX_DISCOUNT, rawDiscount)
      : 0;

    // El descuento se calcula únicamente sobre
    // los productos, nunca sobre el envío.

    const estimated = Math.max(
      0,
      Math.round((total - discount) * 100) / 100
    );

    const reachedMaximum =
      meetsMinimum && discount >= MAX_DISCOUNT;

    const state = [
      subtotal,
      total,
      totalDisponible,
      hasKit,
      identified,
      hasPromotion,
      meetsMinimum
    ].join('|');

    if (panel?.dataset.state === state &&
        panel.previousElementSibling === container) {
      return;
    }

    panel?.remove();

    panel = document.createElement('div');
    panel.className = 'sr-coupon-preview';
    panel.dataset.state = state;

    panel.innerHTML = `
      <div class="sr-cp-title">
        🎁 TU BENEFICIO DE BIENVENIDA
      </div>
    `;

    // CASO 1: Productos en promoción.

    if (hasKit || hasPromotion) {

      panel.innerHTML += `
        <div class="sr-cp-warning">
          <strong>Tu carrito contiene promociones.</strong>
          <br>
          El cupón de bienvenida no es acumulable
          con otras ofertas.
          <br>
          La disponibilidad del descuento se
          confirmará al finalizar la compra.
        </div>
      `;

    // CASO 2: No alcanza la compra mínima.

    } else if (!meetsMinimum) {

      panel.innerHTML += `
        <div>
          <strong>
            ¡Estás cerca de obtener tu 10% OFF!
          </strong>
        </div>

        <div class="sr-cp-row">
          <span>Agregá al menos:</span>

          <strong class="sr-cp-price">
            ${money(missing)}
          </strong>
        </div>

        <div class="sr-cp-progress">
          <div
            class="sr-cp-progress-fill"
            style="width:${progress}%">
          </div>
        </div>

        <div class="sr-cp-progress-label">
          <span>${money(subtotal)}</span>
          <span>Más de $30.000</span>
        </div>

        <div class="sr-cp-note">
          Superá los $30.000 en productos
          para acceder a tu descuento de bienvenida.
        </div>
      `;

    // CASO 3: No se pudieron identificar los productos.

    } else if (!identified) {

      panel.innerHTML += `
        <div>
          Obtené un 10% de descuento en productos
          elegibles de tu primera compra.
        </div>

        <div class="sr-cp-note">
          El importe del descuento se confirma
          al finalizar la compra.
        </div>
      `;

    // CASO 4: Compra potencialmente elegible.

    } else {

      panel.innerHTML += `
        <div class="sr-cp-row">
          <span>Descuento estimado del 10%</span>

          <strong>
            − ${money(discount)}
          </strong>
        </div>

        <div class="sr-cp-row sr-cp-total">
          <span>
            ${totalDisponible
              ? 'Total estimado<br>con cupón:'
              : 'Productos con cupón<br>(sin envío):'}
          </span>

          <strong class="sr-cp-price">
            ${money(estimated)}
          </strong>
        </div>
      `;

      if (reachedMaximum) {

        panel.innerHTML += `
          <div class="sr-cp-max">
            ✓ Alcanzaste el descuento máximo
            de $15.000.
          </div>
        `;
      }
    }

    // Mostrar el código cuando se supera el mínimo
    // y no se detectan promociones incompatibles.

    if (meetsMinimum && !hasKit && !hasPromotion) {

      panel.innerHTML += `
        <div class="sr-cp-code">
          <strong>${COUPON}</strong>

          <button
            type="button"
            class="sr-cp-copy">
            COPIAR
          </button>
        </div>

        <div class="sr-cp-note">
          Ingresá el cupón en
          <strong>Código de descuento</strong>
          después de tocar Iniciar compra.
        </div>
      `;
    }

    // Condiciones visibles en todos los casos.

    panel.innerHTML += `
      <div class="sr-cp-note">
        Exclusivo para primeras compras elegibles.
        Compras superiores a $30.000.
        Tope de descuento: $15.000.
        No acumulable con otras promociones.
        No incluye descuento en el envío.
        Sujeto a validación al finalizar la compra.
      </div>
    `;

    container.insertAdjacentElement(
      'afterend',panel
    );

    const btn = panel.querySelector('.sr-cp-copy');

    if (btn) {

      btn.onclick = async () => {

        try {

          await navigator.clipboard.writeText(COUPON);

          btn.textContent = '✓ COPIADO';

        } catch {

          btn.textContent = 'COPIÁ EL CÓDIGO';

          const range = document.createRange();

          range.selectNodeContents(
            panel.querySelector('.sr-cp-code strong')
          );

          const selection = window.getSelection();

          selection.removeAllRanges();
          selection.addRange(range);
        }
      };
    }
  }

  function start() {

    clearInterval(window.srCouponPreviewTimer);

    window.srCouponPreviewTimer = setInterval(
      update,500
    );

    update();

    console.log(
      'Spectroline: simulador de cupón V4 instalado.'
    );
  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',start,{once:true}
    );

  } else {

    start();
  }

})();
