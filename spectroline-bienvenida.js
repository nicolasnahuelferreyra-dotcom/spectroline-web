(() => {
  const COUPON = 'BIENVENIDA10';
  const STORAGE_KEY = 'spectroline_bienvenida_v2';

  window.srWelcomeClose?.();
  clearTimeout(window.srWelcomeTimer);

  document.getElementById('sr-welcome')?.remove();
  document.getElementById('sr-welcome-css')?.remove();
  document.getElementById('sr-brand-style')?.remove();

  if (/\/(checkout|cart|carrito|comprar|admin|account)(\/|$)/i.test(location.pathname)) return;

  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
  } catch {}

  const style = document.createElement('style');
  style.id = 'sr-welcome-css';

  style.textContent = `
    #sr-welcome {
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: rgba(15,23,42,.48);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      font-family: Arial,sans-serif;
      animation: srWelcomeFade .4s ease;
    }

    #sr-welcome * {
      box-sizing: border-box;
    }

    #sr-welcome .sr-welcome-box {
      position: relative;
      width: 100%;
      max-width: 440px;
      max-height: calc(100vh - 36px);
      max-height: calc(100dvh - 36px);
      overflow-y: auto;
      padding: 32px 26px 24px;
      background: #fff;
      color: #182333;
      border: none;
      border-radius: 22px;
      box-shadow: 0 25px 80px #0004;
      text-align: center;
      animation: srWelcomeEnter .5s ease;
    }

    #sr-welcome .sr-welcome-box::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 7px;
      background: linear-gradient(90deg,
        #e63946,#ff9f1c,#ffd60a,
        #2a9d55,#00a6d6,#3454d1,#913ccd);
    }

    #sr-welcome .sr-welcome-close {
      position: absolute;
      right: 12px;
      top: 12px;
      width: 32px;
      height: 32px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: #f1f5f9;
      color: #64748b;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
    }

    #sr-welcome .sr-welcome-brand {
      font-size: 13px;
      letter-spacing: 3px;
      font-weight: bold;
      color: #182333;
      margin: 6px 0 20px;
    }

    #sr-welcome .sr-welcome-brand img {
      width: 210px;
      max-width: 85%;
      height: auto;
      object-fit: contain;
    }

    #sr-welcome .sr-welcome-label {
      font-size: 11px;
      letter-spacing: 2px;
      font-weight: 600;
      color: #64748b;
    }

    #sr-welcome .sr-welcome-off {
      font-size: clamp(40px,12vw,72px);
      line-height: 1.1;
      white-space: nowrap;
      letter-spacing: -3px;
      font-weight: 900;
      color: #173d72;
      margin: 16px 0;
    }

    #sr-welcome .sr-welcome-title {
      font-size: 21px;
      font-weight: bold;
      line-height: 1.3;
    }

    #sr-welcome .sr-welcome-description {
      color: #64748b;
      font-size: 14px;
      line-height: 1.6;
      margin-top: 12px;
    }

    #sr-welcome .sr-welcome-code {
      background: #f1f6fc;
      border: 2px dashed #a3b9d4;
      border-radius: 10px;
      padding: 15px;
      font-size: 22px;
      font-weight: bold;
      letter-spacing: 2px;
      margin: 22px 0 12px;
      color: #173d72;
      user-select: all;
    }

    #sr-welcome .sr-welcome-copy {
      width: 100%;
      border: 0;
      border-radius: 10px;
      padding: 16px;
      background: #173d72;
      color: white;
      font-size: 14px;
      font-weight: bold;
      cursor: pointer;
      transition: .2s;
    }

    #sr-welcome .sr-welcome-copy:hover {
      background: #245ba3;
      transform: translateY(-2px);
    }

    #sr-welcome .sr-welcome-instructions {
      background: #f1f6fc;
      border-radius: 8px;
      padding: 12px;
      margin-top: 16px;
      color: #173d72;
      font-size: 12px;
      line-height: 1.6;
    }

    #sr-welcome .sr-welcome-terms {
      color: #64748b;
      font-size: 11px;
      line-height: 1.6;
      margin-top: 14px;
    }

    #sr-welcome .sr-welcome-terms strong {
      color: #334155;
      font-weight: 700;
    }

    #sr-welcome .sr-welcome-continue {
      background: none;
      border: 0;
      color: #64748b;
      font-size: 12px;
      margin-top: 18px;
      cursor: pointer;
      text-decoration: underline;
    }

    @keyframes srWelcomeFade {
      from {opacity:0}
      to {opacity:1}
    }

    @keyframes srWelcomeEnter {
      from {
        opacity:0;
        transform:translateY(25px) scale(.95);
      }

      to {
        opacity:1;
        transform:translateY(0) scale(1);
      }
    }

    @media(max-width:480px) {
      #sr-welcome .sr-welcome-box {
        padding: 30px 20px 20px;
      }

      #sr-welcome .sr-welcome-title {
        font-size: 19px;
      }

      #sr-welcome .sr-welcome-description {
        font-size: 13px;
      }

      #sr-welcome .sr-welcome-code {
        font-size: 19px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #sr-welcome,
      #sr-welcome .sr-welcome-box {
        animation:none;
      }
    }
  `;

  document.head.appendChild(style);

  function showWelcome() {

    if (document.getElementById('sr-welcome')) return;

    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {}

    const popup = document.createElement('div');
    popup.id = 'sr-welcome';

    popup.innerHTML = `
      <div class="sr-welcome-box"
           role="dialog"
           aria-modal="true"
           aria-label="Cupón de bienvenida">

        <button type="button"
                class="sr-welcome-close"
                aria-label="Cerrar">×</button>

        <div class="sr-welcome-brand">
          SPECTROLINE REFINISH
        </div>

        <div class="sr-welcome-label">
          BENEFICIO DE BIENVENIDA
        </div>

        <div class="sr-welcome-off">
          10% OFF
        </div>

        <div class="sr-welcome-title">
          Tu primera compra tiene premio.
        </div>

        <div class="sr-welcome-description">
          Descubrí nuestra tienda online y disfrutá
          de un descuento exclusivo en tu primera compra.
        </div>

        <div class="sr-welcome-code">
          ${COUPON}
        </div>

        <button type="button"
                class="sr-welcome-copy">
          COPIAR MI CUPÓN
        </button>

        <div class="sr-welcome-instructions">
          <strong>¿Cómo uso mi cupón?</strong><br>
          Ingresá el código al finalizar tu compra,
          en <strong>«Agregar cupón de descuento».</strong>
        </div>

        <div class="sr-welcome-terms">

          Exclusivo para primeras compras online.<br>

          Compras superiores a
          <strong>$30.000.</strong><br>

          Tope de descuento:
          <strong>$15.000.</strong><br>

          No acumulable con otras promociones.<br>

          No incluye descuento en el envío.<br>

          Sujeto a validación al finalizar la compra.

        </div>

        <button type="button"
                class="sr-welcome-continue">
          Continuar comprando
        </button>

      </div>
    `;

    const logo = document.querySelector(
      'header .logo-img, header img.logo, ' +
      'header a.logo img, #logo img, ' +
      '.js-logo-img, header img[alt*="Spectroline" i]'
    );

    if (logo) {

      const src = logo.currentSrc || logo.src;

      if (src) {

        const img = document.createElement('img');

        img.src = src;
        img.alt = 'Spectroline Refinish';

        img.onerror = () => {
          popup.querySelector('.sr-welcome-brand')
            .textContent = 'SPECTROLINE REFINISH';
        };

        popup.querySelector('.sr-welcome-brand')
          .replaceChildren(img);
      }
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.appendChild(popup);
    document.body.style.overflow = 'hidden';

    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {}

    let closed = false;

    function close() {

      if (closed) return;

      closed = true;

      popup.remove();

      document.body.style.overflow = previousOverflow;

      previousFocus?.focus?.();

      window.srWelcomeClose = null;
    }

    window.srWelcomeClose = close;

    popup.querySelector('.sr-welcome-close')
      .onclick = close;

    popup.querySelector('.sr-welcome-continue')
      .onclick = close;

    popup.addEventListener('click', e => {

      if (e.target === popup) close();

    });

    popup.addEventListener('keydown', e => {

      if (e.key === 'Escape') close();

      if (e.key === 'Tab') {

        const buttons = [
          ...popup.querySelectorAll(
            'button:not(:disabled)'
          )
        ];

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

        if (
          e.shiftKey &&
          document.activeElement === first
        ) {

          e.preventDefault();
          last.focus();

        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {

          e.preventDefault();
          first.focus();

        }
      }
    });

    const btn = popup.querySelector(
      '.sr-welcome-copy'
    );

    btn.onclick = async () => {

      try {

        await navigator.clipboard.writeText(COUPON);

        btn.textContent = '✓ CUPÓN COPIADO';

        btn.style.background = '#198754';

        popup.querySelector(
          '.sr-welcome-instructions'
        ).innerHTML = `
          <strong>¡Tu cupón está listo!</strong><br>
          Pegalo en «Agregar cupón de descuento»
          al finalizar tu compra.
        `;

        btn.disabled = true;

        popup.querySelector('.sr-welcome-continue')
          .focus();

      } catch {

        btn.textContent = 'SELECCIONÁ Y COPIÁ EL CÓDIGO';

        const range = document.createRange();

        range.selectNodeContents(
          popup.querySelector('.sr-welcome-code')
        );

        const selection = window.getSelection();

        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    };

    popup.querySelector('.sr-welcome-close').focus();
  }

  function start() {

    window.srWelcomeTimer = setTimeout(
      showWelcome,5000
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
