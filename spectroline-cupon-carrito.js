
(() => {
  'use strict';

  if (/\/(checkout|admin)(\/|$)/i.test(location.pathname)) return;

  const COUPON = 'BIENVENIDA10';
  const DISCOUNT = 0.10;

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
    );

    const container = findVisible(
      '.js-cart-total-container'
    );

    let panel = document.querySelector(
      '.sr-coupon-preview'
    );

    if (!subtotalEl || !totalEl || !container) {
      panel?.remove();
      return;
    }

    const subtotal = parseMoney(subtotalEl.innerText);
    const total = parseMoney(totalEl.innerText);

    if (!Number.isFinite(subtotal) ||
        !Number.isFinite(total) ||
        subtotal <= 0) {

      panel?.remove();
      return;
    }

    const coupon = findVisible(
      '.js-coupon-discount-row[data-coupon-row="non-shipping"]'
    );

    if (coupon &&
        Math.abs(parseMoney(coupon.innerText)) > 0) {

      panel?.remove();
      return;
    }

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

    const hasKit =
      /kit.*impermeabilizante.*luce/i.test(cartText);

    const promotion = findVisible(
      '.js-total-promotions'
    );

    const hasPromotion = promotion &&
      parseMoney(promotion.innerText) > 0;

    const discount =
      Math.round(subtotal * DISCOUNT * 100) / 100;

    const estimated =
      Math.max(0, total - discount);

    const state = [
      subtotal,
      total,
      hasKit,
      identified,
      !!hasPromotion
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

    if (hasKit || hasPromotion || !identified) {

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

    } else {

      panel.innerHTML += `
        <div class="sr-cp-row">
          <span>Descuento estimado del 10%</span>
          <strong>− ${money(discount)}</strong>
        </div>

        <div class="sr-cp-row sr-cp-total">
          <span>
            Total estimado<br>con cupón:
          </span>

          <strong class="sr-cp-price">
            ${money(estimated)}
          </strong>
        </div>
      `;
    }

    panel.innerHTML += `
      <div class="sr-cp-code">
        <strong>${COUPON}</strong>

        <button type="button" class="sr-cp-copy">
          COPIAR
        </button>
      </div>

      <div class="sr-cp-note">
        Ingresá el cupón en
        <strong>Código de descuento</strong>
        después de tocar Iniciar compra.

        <br><br>

        Exclusivo para primeras compras elegibles.
        No acumulable con otras promociones.
        No incluye descuento en el envío.
      </div>
    `;

    container.insertAdjacentElement(
      'afterend',panel
    );

    const btn = panel.querySelector('.sr-cp-copy');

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

  function start() {
    clearInterval(window.srCouponPreviewTimer);

    window.srCouponPreviewTimer = setInterval(
      update,500
    );

    update();

    console.log(
      'Spectroline: simulador de cupón instalado.'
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
