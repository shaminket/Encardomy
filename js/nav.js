/**
 * ENCARDOMY — NAVEGACIÓN SUPERIOR Y BUSCADOR INTELIGENTE (js/nav.js)
 * - Isotipo: vuelve al inicio o sube suavemente si ya estás en la portada.
 * - Tienda: despliega el catálogo de lo que hacemos.
 * - Buscador: tolera errores de ortografía, interpreta palabras clave y filtra por categoría.
 */
(function () {
  /* URLs limpias sin .html en producción (GitHub Pages soporta rutas sin extensión) */
  var IS_FILE_PROTOCOL = window.location.protocol === 'file:';
  function toCleanHref(href) {
    if (IS_FILE_PROTOCOL || !href) return href;
    if (/^(?:https?:|mailto:|tel:|#|javascript:)/i.test(href)) return href;
    return href.replace(/(^|\/)index\.html(?=($|[?#]))/i, function (m, slash) {
      return slash ? '/' : './';
    }).replace(/\.html(?=($|[?#]))/i, '');
  }
  if (!IS_FILE_PROTOCOL && window.history && window.history.replaceState) {
    var curPath = window.location.pathname || '';
    if (/\/index\.html$/i.test(curPath)) {
      window.history.replaceState(window.history.state, '', curPath.replace(/\/index\.html$/i, '/') + window.location.search + window.location.hash);
    } else if (/\.html$/i.test(curPath)) {
      window.history.replaceState(window.history.state, '', curPath.replace(/\.html$/i, '') + window.location.search + window.location.hash);
    }
  }

  /* Arquitectura de dos números de WhatsApp:
     - ENCARDOMY_WA_DUDAS: dudas generales (atendido por IA)
     - ENCARDOMY_WA_PEDIDOS: pedidos pagados y entrega de Drive (atendido por humanos) */
  window.ENCARDOMY_WA_DUDAS = window.ENCARDOMY_WA_DUDAS || '525571985641';
  window.ENCARDOMY_WA_PEDIDOS = window.ENCARDOMY_WA_PEDIDOS || '525571985641';
  var WA_DUDAS_URL = 'https://wa.me/' + window.ENCARDOMY_WA_DUDAS;

  var CATALOG = [
    {
      title: 'Tienda completa Encardomy',
      category: 'Tienda',
      href: 'tienda',
      desc: 'Explora toda nuestra gama de productos y servicios educativos.',
      keywords: ['tienda', 'productos', 'catalogo', 'comprar', 'servicios', 'todo', 'precios', 'hacer tarea', 'tarea']
    },
    {
      title: 'Presentaciones 20 × 20',
      category: 'Presentaciones',
      href: 'presentaciones',
      desc: 'Diseño y estructura de presentaciones listas para exponer.',
      keywords: ['presentaciones', 'diapositivas', 'powerpoint', 'exposicion', 'exponer', 'slides', '20x20', 'hacer tarea', 'tarea']
    },
    {
      title: 'Preparación para exámenes',
      category: 'Exámenes',
      href: 'examenes',
      desc: 'Guías de estudio claras, repasos enfocados y material diseñado a la medida de tu examen.',
      keywords: ['examenes', 'examen', 'preparacion', 'guia', 'guias', 'estudio', 'repaso', 'parcial', 'final', 'extraordinario', 'estudiar', 'temario']
    },
    {
      title: 'Herramientas para PDF',
      category: 'Herramientas',
      href: 'herramientas',
      desc: 'Une, organiza y prepara tus archivos PDF en segundos directo en tu navegador.',
      keywords: ['herramientas', 'heramientas', 'pdf', 'unir pdf', 'juntar pdf', 'combinar pdf', 'dividir pdf', 'comprimir pdf', 'archivos']
    },
    {
      title: 'Voy a tu teatro, museo o cine por ti',
      category: 'Tienda',
      href: 'voy-por-ti',
      desc: 'Asisto a tus visitas escolares de teatro, museo o cine y te entrego evidencia y resumen.',
      keywords: ['teatro', 'museo', 'cine', 'boletos', 'visita', 'voy por ti', 'obra', 'pelicula', 'exposicion', 'puntos']
    },
    {
      title: 'Blog y videos educativos',
      category: 'Blog',
      href: 'blog',
      desc: 'Videos, guías rápidas y consejos prácticos para estudiar y entregar mejor.',
      keywords: ['blog', 'blok', 'videos', 'youtube', 'tutoriales', 'consejos', 'aprender', 'estudiar', 'hacer tarea']
    },
    {
      title: 'Asesorías 1 a 1 por videollamada',
      category: 'Tienda',
      href: 'asesoria',
      desc: 'Videollamada personalizada para revisar tu presentación, ensayar tu exposición o destrabar tu trabajo, con duración a tu medida.',
      keywords: ['asesoria', 'asesorias', 'videollamada', '1 a 1', 'uno a uno', 'mentoria', 'consultoria', 'exposicion', 'revisar', 'ayuda', 'zoom', 'meet', '30 minutos', 'ensayo', 'ensayar', 'dudas', 'sesion']
    },
    {
      title: 'Cursos de Encardomy',
      category: 'Cursos',
      href: 'cursos',
      desc: 'Cursos prácticos para dominar herramientas, exposiciones y estudio.',
      keywords: ['cursos', 'clases', 'aprender', 'educacion', 'taller', 'capacitacion', 'videos']
    },
    {
      title: 'Sobre Encardomy',
      category: 'Encardomy',
      href: 'encardomy',
      desc: 'Nuestra historia, filosofía y quién está detrás del proyecto.',
      keywords: ['encardomy', 'historia', 'creador', 'creadores', 'quienes somos', 'shamynket', 'contacto']
    },
    {
      title: 'Diego Periañez',
      category: 'Encardomy',
      href: 'diego-perianez',
      desc: 'Fundador de Encardomy y del ecosistema ShaMynKet.',
      keywords: ['diego', 'perianez', 'diego perianez', 'fundador', 'creador', 'autor', 'shamynket']
    },
    {
      title: 'Términos y Condiciones',
      category: 'Encardomy',
      href: 'terminos',
      desc: 'Reglas de contratación, pagos con Clip, alcance académico y propiedad intelectual.',
      keywords: ['terminos', 'condiciones', 'legal', 'contrato', 'reglas', 'facturas']
    },
    {
      title: 'Aviso de Privacidad',
      category: 'Encardomy',
      href: 'privacidad',
      desc: 'Cómo protegemos tus datos personales y cómo ejercer tus derechos ARCO.',
      keywords: ['privacidad', 'datos', 'arco', 'lfpdppp', 'cookies', 'aviso']
    },
    {
      title: 'Cancelaciones y Reembolsos',
      category: 'Encardomy',
      href: 'reembolsos',
      desc: 'Reglas de reagendamiento en Asesorías 1 a 1, Voy por ti y pagos duplicados.',
      keywords: ['reembolso', 'reembolsos', 'devolucion', 'cancelacion', 'cancelar', 'reagendar']
    }
  ];

  /* Normaliza acentos, mayúsculas y errores fonéticos frecuentes en español */
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function phoneticKey(str) {
    return normalizeText(str)
      .replace(/h/g, '')
      .replace(/v/g, 'b')
      .replace(/z/g, 's')
      .replace(/ce/g, 'se')
      .replace(/ci/g, 'si')
      .replace(/qu/g, 'k')
      .replace(/c([aou])/g, 'k$1')
      .replace(/k/g, 'c')
      .replace(/ll/g, 'y')
      .replace(/x/g, 's');
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var matrix = [];
    for (var i = 0; i <= b.length; i++) matrix[i] = [i];
    for (var j = 0; j <= a.length; j++) matrix[0][j] = j;
    for (var r = 1; r <= b.length; r++) {
      for (var c = 1; c <= a.length; c++) {
        var cost = b.charAt(r - 1) === a.charAt(c - 1) ? 0 : 1;
        matrix[r][c] = Math.min(
          matrix[r - 1][c] + 1,
          matrix[r][c - 1] + 1,
          matrix[r - 1][c - 1] + cost
        );
      }
    }
    return matrix[b.length][a.length];
  }

  function scoreItem(item, rawQuery) {
    var q = normalizeText(rawQuery);
    if (!q) return 1;

    var qTokens = q.split(' ').filter(Boolean);
    var haystack = [item.title, item.category, item.desc].concat(item.keywords);
    var normHay = haystack.map(normalizeText);
    var phonHay = haystack.map(phoneticKey);

    var score = 0;
    qTokens.forEach(function (token) {
      var pToken = phoneticKey(token);
      var bestTokenScore = 0;

      for (var i = 0; i < normHay.length; i++) {
        if (normHay[i].indexOf(token) !== -1) {
          bestTokenScore = Math.max(bestTokenScore, 10);
        } else if (pToken.length >= 2 && phonHay[i].indexOf(pToken) !== -1) {
          bestTokenScore = Math.max(bestTokenScore, 8);
        } else {
          var words = normHay[i].split(' ');
          for (var w = 0; w < words.length; w++) {
            var word = words[w];
            if (word.length < 3 || token.length < 3) continue;
            var dist = levenshtein(token, word);
            var pDist = levenshtein(pToken, phoneticKey(word));
            var maxAllowed = token.length <= 4 ? 1 : 2;
            if (dist <= maxAllowed || pDist <= maxAllowed) {
              bestTokenScore = Math.max(bestTokenScore, 6 - Math.min(dist, pDist));
            }
          }
        }
      }

      score += bestTokenScore;
    });

    return score;
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Reescribe enlaces internos .html a rutas limpias sin extensión en producción */
    if (!IS_FILE_PROTOCOL) {
      document.querySelectorAll('a[href]').forEach(function (a) {
        var rawHref = a.getAttribute('href');
        if (rawHref && /\.html(?:$|[?#])/i.test(rawHref)) {
          a.setAttribute('href', toCleanHref(rawHref));
        }
      });
    }

    /* Validación obligatoria de aceptación activa de Términos, Reembolsos y Privacidad */
    function requireLegalConsent(scope, msgEl) {
      var box = scope && scope.querySelector('[data-legal-accept]');
      if (!box) return true;
      var wrap = box.closest('.cfg-legal-check');
      if (box.checked) {
        if (wrap) wrap.classList.remove('is-error');
        return true;
      }
      if (wrap) {
        wrap.classList.add('is-error');
        wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (msgEl) {
        msgEl.textContent = 'Marca la casilla para aceptar los Términos y Condiciones, la Política de Reembolsos y el Aviso de Privacidad antes de pagar con Clip.';
      }
      box.focus();
      return false;
    }

    function syncLegalPayBtn(box) {
      if (!box) return;
      var scope = box.closest('.cfg-checkout-card, .ase-plan-card, .vpt-result-approved, [data-course-checkout], form, section');
      if (!scope) return;
      var btns = scope.querySelectorAll('[data-cfg-pay], [data-exm-pay], [data-ase-pay], [data-vpt-pay], [data-chk-pay-btn]');
      btns.forEach(function (btn) {
        var locked = !box.checked;
        btn.classList.toggle('is-legal-locked', locked);
        btn.setAttribute('aria-disabled', locked ? 'true' : 'false');
        var hint = btn.nextElementSibling && btn.nextElementSibling.classList && btn.nextElementSibling.classList.contains('cfg-legal-hint')
          ? btn.nextElementSibling
          : null;
        if (!hint && btn.parentNode) {
          hint = document.createElement('p');
          hint.className = 'cfg-legal-hint';
          hint.textContent = 'Marca la casilla de arriba para activar el pago con Clip.';
          btn.parentNode.insertBefore(hint, btn.nextSibling);
        }
        if (hint) {
          hint.hidden = !locked;
        }
        var trustAnchor = hint || btn;
        var hasTrust = scope.querySelector('.cfg-clip-trust[data-trust-for="' + (btn.id || btn.getAttribute('data-cfg-pay') || btn.className) + '"]') ||
          (trustAnchor.nextElementSibling && trustAnchor.nextElementSibling.classList && trustAnchor.nextElementSibling.classList.contains('cfg-clip-trust'));
        if (!hasTrust && trustAnchor.parentNode) {
          var trustEl = document.createElement('p');
          trustEl.className = 'cfg-clip-trust';
          trustEl.textContent = 'Cobro cifrado directo por Clip México · Encardomy nunca ve ni guarda los datos de tu tarjeta.';
          trustAnchor.parentNode.insertBefore(trustEl, trustAnchor.nextSibling);
        }
      });
    }

    function syncAllLegalPayBtns() {
      document.querySelectorAll('[data-legal-accept]').forEach(syncLegalPayBtn);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', syncAllLegalPayBtns);
    } else {
      syncAllLegalPayBtns();
    }

    document.addEventListener('change', function (e) {
      if (e.target && e.target.matches && e.target.matches('[data-legal-accept]')) {
        var wrap = e.target.closest('.cfg-legal-check');
        if (wrap && e.target.checked) {
          wrap.classList.remove('is-error');
        }
        syncLegalPayBtn(e.target);
      }
    });

    /* ======================================================================
       PERSISTENCIA DE PEDIDO Y AVISO DE RETORNO DE CLIP (CANCELADO / FALLIDO)
       ====================================================================== */
    window.EncardomyClipSession = (function () {
      var KEY = 'encardomy_last_clip_order_v1';

      function save(data) {
        if (!data || typeof data !== 'object') return;
        try {
          window.sessionStorage.setItem(KEY, JSON.stringify({
            route: data.route || '',
            label: data.label || 'tu pedido',
            total: data.total || '',
            url: toCleanHref(window.location.pathname || '/tienda'),
            ts: Date.now()
          }));
        } catch (e) {}
      }

      function load() {
        try {
          var raw = window.sessionStorage.getItem(KEY);
          return raw ? JSON.parse(raw) : null;
        } catch (e) {
          return null;
        }
      }

      function hasReturnIssue() {
        var params = new URLSearchParams(window.location.search);
        var pago = (params.get('pago') || '').toLowerCase();
        var motivo = (params.get('motivo') || '').toLowerCase();
        return (
          pago === 'cancelado' ||
          pago === 'error' ||
          motivo === 'cancelado' ||
          motivo === 'pendiente' ||
          motivo === 'error'
        );
      }

      function mountReturnBanner(container, payBtn) {
        if (!container || !hasReturnIssue()) return;
        if (container.querySelector('[data-clip-return-banner]')) return;
        var banner = document.createElement('div');
        banner.className = 'cfg-return-banner';
        banner.setAttribute('data-clip-return-banner', '1');
        banner.setAttribute('role', 'alert');
        banner.innerHTML =
          '<div class="cfg-return-banner-copy">' +
          '  <strong>Pago cancelado o no completado en Clip</strong>' +
          '  <p>No se realizó ningún cargo y conservamos tu selección lista para que reintentes sin volver a llenar nada.</p>' +
          '</div>' +
          '<div class="cfg-return-banner-actions">' +
          '  <button type="button" class="cfg-return-retry" data-clip-retry-btn>Reintentar pago con Clip</button>' +
          '  <button type="button" class="cfg-return-close" data-clip-dismiss-btn aria-label="Cerrar aviso">×</button>' +
          '</div>';

        container.insertBefore(banner, container.firstChild);

        var retryBtn = banner.querySelector('[data-clip-retry-btn]');
        var closeBtn = banner.querySelector('[data-clip-dismiss-btn]');
        if (retryBtn) {
          retryBtn.addEventListener('click', function () {
            if (payBtn) {
              var scope = payBtn.closest('.cfg-checkout-card, .ase-plan-card, .vpt-result-approved, [data-course-checkout], form, section');
              var legalBox = scope && scope.querySelector('[data-legal-accept]');
              if (legalBox && !legalBox.checked) {
                legalBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
                legalBox.focus();
              } else {
                payBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                payBtn.focus();
              }
            }
          });
        }
        if (closeBtn) {
          closeBtn.addEventListener('click', function () {
            banner.remove();
            try {
              var cleanUrl = new URL(window.location.href);
              cleanUrl.searchParams.delete('pago');
              cleanUrl.searchParams.delete('motivo');
              window.history.replaceState(window.history.state, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
            } catch (e) {}
          });
        }
      }

      return {
        KEY: KEY,
        save: save,
        load: load,
        mountReturnBanner: mountReturnBanner
      };
    })();

    /* ======================================================================
       TARJETA DINÁMICA DE PAGO EN LA MISMA PÁGINA (COMPATIBLE 100% CON APP DE GOOGLE,
       SAFARI, CHROME, INSTAGRAM Y WEBVIEW — SIN window.open BLOQUEABLE)
       ====================================================================== */
    window.EncardomyCheckoutOverlay = (function () {
      var overlayEl = null;
      var stepTimers = [];
      var fallbackTimer = null;
      var onResetCb = null;

      function clearAllTimers() {
        stepTimers.forEach(function (t) { clearTimeout(t); });
        stepTimers = [];
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
      }

      function ensureStyle() {
        if (document.getElementById('enc-pay-overlay-style')) return;
        var st = document.createElement('style');
        st.id = 'enc-pay-overlay-style';
        st.textContent =
          '.enc-pay-overlay{position:fixed;inset:0;z-index:99999;background:rgba(18,56,106,0.56);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;pointer-events:none;transition:opacity 180ms ease}' +
          '.enc-pay-overlay.is-open{opacity:1;pointer-events:auto}' +
          '.enc-pay-card{width:100%;max-width:420px;background:#FFFFFF;border-radius:24px;padding:30px 24px;box-shadow:0 24px 60px rgba(18,56,106,0.24);text-align:center;color:#12386A;font-family:var(--font-body,-apple-system,BlinkMacSystemFont,"Inter",sans-serif)}' +
          '.enc-pay-badge{display:inline-flex;align-items:center;gap:7px;background:#EEF2F7;color:#12386A;padding:6px 14px;border-radius:980px;font-size:12px;font-weight:700;margin-bottom:16px}' +
          '.enc-pay-dot{width:8px;height:8px;border-radius:50%;background:#21C98D;animation:encPayPulse 1.2s ease-in-out infinite}' +
          '.enc-pay-card h2{font-family:var(--font-display,"Sora",sans-serif);font-size:21px;font-weight:800;line-height:1.2;margin:0 0 6px;color:#12386A}' +
          '.enc-pay-price{font-size:15px;font-weight:700;color:#2D7FF9;margin-bottom:18px}' +
          '.enc-pay-bar-wrap{width:100%;height:8px;background:#EEF2F7;border-radius:980px;overflow:hidden;margin-bottom:20px}' +
          '.enc-pay-bar{height:100%;width:18%;background:#2D7FF9;border-radius:980px;transition:width 0.65s cubic-bezier(.22,1,.36,1)}' +
          '.enc-pay-steps{list-style:none;margin:0 0 18px;padding:0;text-align:left;display:flex;flex-direction:column;gap:11px}' +
          '.enc-pay-step{display:flex;align-items:center;gap:10px;font-size:14px;color:#40464F;opacity:0.45;transition:opacity 0.25s ease,color 0.25s ease}' +
          '.enc-pay-step.is-active{opacity:1;color:#12386A;font-weight:600}' +
          '.enc-pay-step.is-done{opacity:1;color:#12386A}' +
          '.enc-pay-ic{width:20px;height:20px;border-radius:50%;border:2px solid #D9E2EC;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:11px;font-weight:800;color:#FFFFFF;transition:all 0.2s ease}' +
          '.enc-pay-step.is-active .enc-pay-ic{border-color:#2D7FF9;border-top-color:transparent;animation:encPaySpin 0.8s linear infinite}' +
          '.enc-pay-step.is-done .enc-pay-ic{background:#21C98D;border-color:#21C98D;animation:none}' +
          '.enc-pay-step.is-done .enc-pay-ic::after{content:"✓"}' +
          '.enc-pay-fallback{margin:14px 0 12px}' +
          '.enc-pay-fallback-btn{display:inline-flex;align-items:center;justify-content:center;width:100%;padding:13px 20px;border-radius:980px;background:#2D7FF9;color:#FFFFFF;font-weight:700;font-size:15px;text-decoration:none;transition:background-color 180ms ease}' +
          '.enc-pay-fallback-btn:hover{background:#12386A;color:#FFFFFF}' +
          '.enc-pay-trust{font-size:12px;color:#40464F;margin:0;padding-top:14px;border-top:1px solid #EEF2F7;line-height:1.45}' +
          '@keyframes encPaySpin{to{transform:rotate(360deg)}}' +
          '@keyframes encPayPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:0.6}}';
        document.head.appendChild(st);
      }

      function ensureDom() {
        ensureStyle();
        if (overlayEl) return overlayEl;
        overlayEl = document.createElement('div');
        overlayEl.className = 'enc-pay-overlay';
        overlayEl.setAttribute('role', 'dialog');
        overlayEl.setAttribute('aria-modal', 'true');
        overlayEl.setAttribute('aria-label', 'Preparando tu pago seguro con Clip');
        overlayEl.innerHTML =
          '<div class="enc-pay-card">' +
          '  <div class="enc-pay-badge"><span class="enc-pay-dot"></span> Conexión cifrada · Encardomy × Clip</div>' +
          '  <h2 data-pay-ov-title>Preparando tu pago seguro</h2>' +
          '  <div class="enc-pay-price" data-pay-ov-price>Enlace de pago personalizado</div>' +
          '  <div class="enc-pay-bar-wrap"><div class="enc-pay-bar" data-pay-ov-bar></div></div>' +
          '  <ul class="enc-pay-steps">' +
          '    <li class="enc-pay-step is-active" data-pay-ov-step="1"><span class="enc-pay-ic"></span><span data-pay-ov-s1>Validando tu configuración y precio exacto</span></li>' +
          '    <li class="enc-pay-step" data-pay-ov-step="2"><span class="enc-pay-ic"></span><span>Reservando tu folio de pedido en Encardomy</span></li>' +
          '    <li class="enc-pay-step" data-pay-ov-step="3"><span class="enc-pay-ic"></span><span>Generando pasarela protegida con Clip</span></li>' +
          '    <li class="enc-pay-step" data-pay-ov-step="4"><span class="enc-pay-ic"></span><span>Abriendo checkout seguro</span></li>' +
          '  </ul>' +
          '  <div class="enc-pay-fallback" data-pay-ov-fallback hidden>' +
          '    <a href="#" class="enc-pay-fallback-btn" data-pay-ov-link>Continuar al pago en Clip →</a>' +
          '  </div>' +
          '  <p class="enc-pay-trust">Acepta tarjeta de débito, crédito y pago en efectivo en tiendas de conveniencia.</p>' +
          '</div>';
        document.body.appendChild(overlayEl);
        return overlayEl;
      }

      function setStep(n, widthPct) {
        if (!overlayEl) return;
        var bar = overlayEl.querySelector('[data-pay-ov-bar]');
        if (bar) bar.style.width = widthPct + '%';
        for (var i = 1; i <= 4; i++) {
          var el = overlayEl.querySelector('[data-pay-ov-step="' + i + '"]');
          if (!el) continue;
          el.className = 'enc-pay-step' + (i < n ? ' is-done' : (i === n ? ' is-active' : ''));
        }
      }

      function hide() {
        clearAllTimers();
        if (overlayEl) overlayEl.classList.remove('is-open');
        if (typeof onResetCb === 'function') {
          var cb = onResetCb;
          onResetCb = null;
          try { cb(); } catch (e) {}
        }
      }

      window.addEventListener('pageshow', function (ev) {
        if (ev && ev.persisted) hide();
      });

      return {
        show: function (opts) {
          opts = opts || {};
          clearAllTimers();
          onResetCb = typeof opts.onReset === 'function' ? opts.onReset : null;
          var el = ensureDom();
          var priceEl = el.querySelector('[data-pay-ov-price]');
          var s1El = el.querySelector('[data-pay-ov-s1]');
          var fbWrap = el.querySelector('[data-pay-ov-fallback]');
          if (priceEl) {
            priceEl.textContent = opts.price ? ('Total exacto: ' + String(opts.price).replace(/^Total\s+/i, '')) : 'Enlace de pago personalizado';
          }
          if (s1El) {
            s1El.textContent = opts.step1 || 'Validando tu configuración y precio exacto';
          }
          if (fbWrap) fbWrap.hidden = true;
          setStep(1, 20);
          el.classList.add('is-open');
          stepTimers.push(setTimeout(function () { setStep(2, 46); }, 650));
          stepTimers.push(setTimeout(function () { setStep(3, 74); }, 1500));
          stepTimers.push(setTimeout(function () { setStep(4, 92); }, 2600));
        },
        redirect: function (url, folio) {
          clearAllTimers();
          var el = ensureDom();
          setStep(5, 100);
          var fbWrap = el.querySelector('[data-pay-ov-fallback]');
          var fbLink = el.querySelector('[data-pay-ov-link]');
          if (fbLink) {
            fbLink.setAttribute('href', url);
            fbLink.textContent = folio ? ('Ir a pagar en Clip (Folio ' + folio + ') →') : 'Ir a pagar en Clip →';
          }
          fallbackTimer = setTimeout(function () {
            if (fbWrap) fbWrap.hidden = false;
          }, 1400);
          window.location.assign(url);
        },
        hide: hide
      };
    })();

    var isotipoLink = document.querySelector('[data-nav-home]');
    var tiendaTrigger = document.querySelector('[data-toggle-tienda]');
    var otrosTrigger = document.querySelector('[data-toggle-otros]');
    var searchTrigger = document.querySelector('[data-toggle-search]');
    var mobileTrigger = document.querySelector('[data-toggle-mobile]');

    var tiendaDrawer = document.getElementById('drawer-tienda');
    var otrosDrawer = document.getElementById('drawer-otros');
    var searchDrawer = document.getElementById('drawer-search');
    var mobileDrawer = document.getElementById('drawer-mobile');
    var backdrop = document.getElementById('nav-backdrop');

    var searchInput = document.getElementById('enc-search-input');
    var searchResults = document.getElementById('enc-search-results');
    var searchStatus = document.getElementById('enc-search-status');
    var filterPills = document.querySelectorAll('[data-search-filter]');

    var activeCategory = 'Todo';

    function closeAll() {
      [tiendaDrawer, otrosDrawer, searchDrawer, mobileDrawer].forEach(function (d) {
        if (d) d.classList.remove('is-open');
      });
      [tiendaTrigger, otrosTrigger, searchTrigger, mobileTrigger].forEach(function (b) {
        if (b) {
          var keepCurrent = b.getAttribute('data-nav-current') === 'true' || b.getAttribute('aria-current') === 'page';
          b.classList.toggle('is-open', keepCurrent);
          b.setAttribute('aria-expanded', 'false');
        }
      });
      if (backdrop) backdrop.classList.remove('is-visible');
    }

    function openDrawer(drawer, trigger) {
      var alreadyOpen = drawer && drawer.classList.contains('is-open');
      closeAll();
      if (!alreadyOpen && drawer) {
        drawer.classList.add('is-open');
        if (trigger) {
          trigger.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
        if (backdrop) backdrop.classList.add('is-visible');
      }
    }

    /* Isotipo: si ya estamos en la principal, sube al inicio */
    if (isotipoLink) {
      isotipoLink.addEventListener('click', function (e) {
        var path = window.location.pathname;
        var isHome = path === '/' || path.endsWith('/index.html') || path.endsWith('/Encardomy/');
        if (isHome) {
          e.preventDefault();
          closeAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    if (tiendaTrigger && tiendaDrawer) {
      var tiendaHoverTimer = null;

      function openTiendaHover() {
        if (tiendaHoverTimer) {
          clearTimeout(tiendaHoverTimer);
          tiendaHoverTimer = null;
        }
        if (!tiendaDrawer.classList.contains('is-open')) {
          openDrawer(tiendaDrawer, tiendaTrigger);
        }
      }

      function scheduleCloseTienda() {
        if (tiendaHoverTimer) clearTimeout(tiendaHoverTimer);
        tiendaHoverTimer = setTimeout(function () {
          if (tiendaDrawer.classList.contains('is-open')) {
            closeAll();
            if (tiendaTrigger.getAttribute('aria-current') === 'page') {
              tiendaTrigger.classList.add('is-open');
            }
          }
        }, 180);
      }

      tiendaTrigger.addEventListener('mouseenter', openTiendaHover);
      tiendaTrigger.addEventListener('mouseleave', scheduleCloseTienda);
      tiendaDrawer.addEventListener('mouseenter', openTiendaHover);
      tiendaDrawer.addEventListener('mouseleave', scheduleCloseTienda);
    }

    if (otrosTrigger && otrosDrawer) {
      var otrosHoverTimer = null;

      function openOtrosHover() {
        if (otrosHoverTimer) {
          clearTimeout(otrosHoverTimer);
          otrosHoverTimer = null;
        }
        if (!otrosDrawer.classList.contains('is-open')) {
          openDrawer(otrosDrawer, otrosTrigger);
        }
      }

      function scheduleCloseOtros() {
        if (otrosHoverTimer) clearTimeout(otrosHoverTimer);
        otrosHoverTimer = setTimeout(function () {
          if (otrosDrawer.classList.contains('is-open')) {
            closeAll();
          }
        }, 180);
      }

      otrosTrigger.addEventListener('mouseenter', openOtrosHover);
      otrosTrigger.addEventListener('mouseleave', scheduleCloseOtros);
      otrosDrawer.addEventListener('mouseenter', openOtrosHover);
      otrosDrawer.addEventListener('mouseleave', scheduleCloseOtros);
      otrosTrigger.addEventListener('click', function (e) {
        e.preventDefault();
        openDrawer(otrosDrawer, otrosTrigger);
      });
    }

    if (searchTrigger && searchDrawer) {
      searchTrigger.addEventListener('click', function () {
        openDrawer(searchDrawer, searchTrigger);
        if (searchDrawer.classList.contains('is-open') && searchInput) {
          setTimeout(function () { searchInput.focus(); }, 120);
          renderSearch();
        }
      });
    }

    if (mobileTrigger && mobileDrawer) {
      mobileTrigger.addEventListener('click', function () {
        openDrawer(mobileDrawer, mobileTrigger);
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeAll);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAll();
    });

    function renderSearch() {
      if (!searchResults || !searchInput) return;
      var query = searchInput.value.trim();

      var pool = activeCategory === 'Todo'
        ? CATALOG
        : CATALOG.filter(function (item) { return item.category === activeCategory; });

      var scored = pool
        .map(function (item) { return { item: item, score: scoreItem(item, query) }; })
        .filter(function (entry) { return !query || entry.score > 0; })
        .sort(function (a, b) { return b.score - a.score; });

      var fallbackUsed = false;
      if (query && !scored.length) {
        fallbackUsed = true;
        scored = pool.slice(0, 4).map(function (item) { return { item: item, score: 0 }; });
      }

      if (searchStatus) {
        if (!query) {
          searchStatus.textContent = activeCategory === 'Todo'
            ? 'Recomendados en todas las categorías'
            : 'Explorando ' + activeCategory;
        } else if (fallbackUsed) {
          searchStatus.textContent = 'No encontramos una coincidencia exacta para "' + query + '", pero te recomendamos:';
        } else {
          searchStatus.textContent = scored.length + ' resultado(s) para "' + query + '"';
        }
      }

      searchResults.innerHTML = scored.map(function (entry) {
        var it = entry.item;
        return (
          '<a href="' + it.href + '" class="search-result-card">' +
          '  <span class="search-result-cat">' + it.category + '</span>' +
          '  <span class="search-result-title">' + it.title + '</span>' +
          '  <span class="search-result-desc">' + it.desc + '</span>' +
          '</a>'
        );
      }).join('');
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderSearch);
    }

    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        filterPills.forEach(function (p) { p.classList.remove('is-active'); });
        pill.classList.add('is-active');
        activeCategory = pill.getAttribute('data-search-filter') || 'Todo';
        renderSearch();
      });
    });

    /* ======================================================================
       APERTURA DIRECTA DE WHATSAPP (sin bloqueo ni cuenta regresiva de 3s)
       ====================================================================== */
    var openWaModal = function (url) {
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    };

    /* Carga automática de miniaturas de YouTube */
    document.querySelectorAll('img[data-yt-id]').forEach(function (img) {
      var id = img.getAttribute('data-yt-id');
      if (id) {
        img.src = 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg';
      }
    });

    /* Conteo progresivo al deslizar hasta la Sección 7 (Franja de confianza) */
    var trustStrip = document.querySelector('.trust-strip');
    if (trustStrip) {
      var counters = trustStrip.querySelectorAll('[data-count-target]');
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function formatCount(val, el) {
        var prefix = el.getAttribute('data-count-prefix') || '';
        var suffix = el.getAttribute('data-count-suffix') || '';
        var useSep = el.getAttribute('data-count-sep') === 'true';
        var numStr = useSep ? Math.round(val).toLocaleString('en-US') : String(Math.round(val));
        return prefix + numStr + suffix;
      }

      function animateCounters() {
        trustStrip.classList.add('is-visible');
        var duration = 2600;
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var elapsed = timestamp - startTime;
          var progress = Math.min(elapsed / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);

          counters.forEach(function (el) {
            var target = parseInt(el.getAttribute('data-count-target'), 10) || 0;
            el.textContent = formatCount(target * eased, el);
          });

          if (progress < 1) {
            requestAnimationFrame(step);
          }
        }

        requestAnimationFrame(step);
      }

      if (!reduceMotion && 'IntersectionObserver' in window) {
        trustStrip.classList.add('is-visible');
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounters();
              observer.disconnect();
            }
          });
        }, { threshold: 0.1 });

        observer.observe(trustStrip);
      }
    }

    /* Newsletter Mynkard (abre Substack de Encardomy) */
    var mynkardInput = document.getElementById('mynkard-email');
    var mynkardBtn = document.getElementById('mynkard-submit');
    if (mynkardBtn) {
      function openMynkard() {
        if (mynkardInput && mynkardInput.value.trim() && !mynkardInput.checkValidity()) {
          mynkardInput.reportValidity();
          return;
        }
        var subWin = window.open('https://encardomy.substack.com/', '_blank', 'noopener,noreferrer');
        if (!subWin) window.location.href = 'https://encardomy.substack.com/';
      }

      mynkardBtn.addEventListener('click', openMynkard);
      if (mynkardInput) {
        mynkardInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            openMynkard();
          }
        });
      }
    }

    /* Contacto rápido por WhatsApp (Sección 11) */
    var waContactForm = document.getElementById('wa-contact-form');
    if (waContactForm) {
      var waServiceEl = document.getElementById('wa-contact-service');
      var waMsgEl = document.getElementById('wa-contact-message');

      waContactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = waMsgEl ? waMsgEl.value.trim() : '';
        if (!msg) {
          if (waMsgEl) {
            waMsgEl.focus();
            waMsgEl.reportValidity();
          }
          return;
        }

        var service = waServiceEl ? waServiceEl.value : 'Consulta general';
        var selectedOpt = waServiceEl && waServiceEl.options[waServiceEl.selectedIndex];
        var exploreHref = (selectedOpt && selectedOpt.getAttribute('data-explore')) || 'tienda.html';
        var draftText = 'Hola Diego, vengo de Encardomy.\nServicio: ' + service + '\nMensaje: ' + msg;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(draftText).catch(function () {});
        }

        openWaModal(WA_DUDAS_URL, exploreHref);
      });
    }

    /* Controles de carrusel horizontal en Tienda (tienda.html) */
    document.querySelectorAll('[data-shelf-prev], [data-shelf-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isNext = btn.hasAttribute('data-shelf-next');
        var shelfId = btn.getAttribute(isNext ? 'data-shelf-next' : 'data-shelf-prev');
        var shelf = document.getElementById(shelfId);
        if (!shelf) return;
        shelf.scrollBy({ left: isNext ? 390 : -390, behavior: 'smooth' });
      });
    });

    /* Comparador interactivo Antes y Después (Sección 3 en presentaciones.html) */
    document.querySelectorAll('[data-compare-slider]').forEach(function (stage) {
      var range = stage.querySelector('.compare-range');
      if (!range) return;

      function updatePos() {
        stage.style.setProperty('--compare-pos', range.value + '%');
      }

      range.addEventListener('input', updatePos);
      range.addEventListener('change', updatePos);
      updatePos();
    });

    /* Reproductor de muestra de canción (Regalo 2 en presentaciones.html) */
    document.querySelectorAll('[data-gift-audio]').forEach(function (player) {
      var audio = player.querySelector('[data-audio-el]');
      var btn = player.querySelector('[data-audio-toggle]');
      var seek = player.querySelector('[data-audio-seek]');
      var timeEl = player.querySelector('[data-audio-time]');
      if (!audio || !btn) return;

      function fmt(sec) {
        if (!isFinite(sec) || sec < 0) return '--:--';
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ':' + (s < 10 ? '0' : '') + s;
      }

      function syncTime() {
        if (timeEl) {
          timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
        }
        if (seek && isFinite(audio.duration) && audio.duration > 0) {
          seek.value = String((audio.currentTime / audio.duration) * 100);
        }
      }

      btn.addEventListener('click', function () {
        if (audio.paused) {
          audio.play().catch(function () {});
        } else {
          audio.pause();
        }
      });

      audio.addEventListener('play', function () {
        player.classList.add('is-playing');
        btn.setAttribute('aria-label', 'Pausar ejemplo real de canción');
      });

      audio.addEventListener('pause', function () {
        player.classList.remove('is-playing');
        btn.setAttribute('aria-label', 'Reproducir ejemplo real de canción');
      });

      audio.addEventListener('ended', function () {
        player.classList.remove('is-playing');
        btn.setAttribute('aria-label', 'Reproducir ejemplo real de canción');
      });

      audio.addEventListener('loadedmetadata', syncTime);
      audio.addEventListener('timeupdate', syncTime);

      if (seek) {
        seek.addEventListener('input', function () {
          if (isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (parseFloat(seek.value) / 100) * audio.duration;
          }
        });
      }
    });

    /* Apertura progresiva al scroll de la caja de regalo gigante (presentaciones.html) */
    document.querySelectorAll('[data-gift-scroll]').forEach(function (section) {
      var openBtn = section.querySelector('[data-gift-open-btn]');
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var ticking = false;

      function updateGiftProgress() {
        ticking = false;
        if (reduceMotion || window.innerWidth < 1024) {
          section.style.setProperty('--gift-open', '1');
          section.classList.add('is-revealed');
          return;
        }

        var rect = section.getBoundingClientRect();
        var navOffset = window.innerHeight * 0.08;
        var scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        var scrolled = Math.max(0, navOffset - rect.top);
        var progress = Math.min(1, Math.max(0, scrolled / (scrollable * 0.72)));

        section.style.setProperty('--gift-open', progress.toFixed(4));
        section.classList.toggle('is-revealed', progress >= 0.45);
      }

      function onScroll() {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateGiftProgress);
        }
      }

      if (openBtn) {
        openBtn.addEventListener('click', function () {
          var targetY = section.offsetTop + Math.max(0, (section.offsetHeight - window.innerHeight) * 0.78);
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        });
      }

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      updateGiftProgress();
    });

    /* Animación continua vinculada al scroll (Sección 12 ¿Es para ti? en presentaciones.html) */
    document.querySelectorAll('[data-audience-reveal]').forEach(function (timeline) {
      var pairs = timeline.querySelectorAll('[data-audience-pair]');
      if (!pairs.length) return;
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) return;

      var ticking = false;

      function updateAudienceScroll() {
        ticking = false;
        var vh = window.innerHeight || 800;

        var tRect = timeline.getBoundingClientRect();
        var startY = vh * 0.82;
        var endY = vh * 0.32;
        var lineProgress = (startY - tRect.top) / Math.max(1, tRect.height - (startY - endY) * 0.25);
        lineProgress = Math.min(1, Math.max(0, lineProgress));
        timeline.style.setProperty('--timeline-p', lineProgress.toFixed(4));

        pairs.forEach(function (pair) {
          var rect = pair.getBoundingClientRect();
          var center = rect.top + rect.height * 0.5;
          var p = (vh * 0.96 - center) / (vh * 0.42);
          p = Math.min(1, Math.max(0, p));
          var eased = 1 - Math.pow(1 - p, 2.2);
          pair.style.setProperty('--pair-p', eased.toFixed(4));
        });
      }

      function onAudienceScroll() {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateAudienceScroll);
        }
      }

      window.addEventListener('scroll', onAudienceScroll, { passive: true });
      window.addEventListener('resize', onAudienceScroll);
      updateAudienceScroll();
    });

    /* Prueba social sticky con scroll vertical (1 captura a la vez en presentaciones.html) */
    document.querySelectorAll('[data-social-scroll]').forEach(function (section) {
      var slides = section.querySelectorAll('[data-social-slide]');
      var dots = section.querySelectorAll('[data-social-jump]');
      if (!slides.length) return;
      var total = slides.length;
      var currentIdx = -1;
      var ticking = false;

      function setActiveSlide(idx) {
        if (idx === currentIdx) return;
        currentIdx = idx;
        slides.forEach(function (slide, i) {
          slide.classList.toggle('is-active', i === idx);
          slide.classList.toggle('is-past', i < idx);
        });
        dots.forEach(function (dot, i) {
          var active = i === idx;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      function updateSocialScroll() {
        ticking = false;
        if (window.innerWidth < 1024) {
          setActiveSlide(0);
          return;
        }
        var rect = section.getBoundingClientRect();
        var navOffset = window.innerHeight * 0.08;
        var scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        var scrolled = Math.max(0, navOffset - rect.top);
        var progress = Math.min(0.999, Math.max(0, scrolled / scrollable));
        var idx = Math.min(total - 1, Math.floor(progress * total));
        setActiveSlide(idx);
      }

      function onSocialScroll() {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateSocialScroll);
        }
      }

      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          var idx = parseInt(dot.getAttribute('data-social-jump'), 10) || 0;
          var scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
          var targetY = section.offsetTop + ((idx + 0.18) / total) * scrollable;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        });
      });

      window.addEventListener('scroll', onSocialScroll, { passive: true });
      window.addEventListener('resize', onSocialScroll);
      updateSocialScroll();
    });

    /* Sección 15: Preguntas frecuentes (acordeón + movimiento al scroll + buscador inteligente) */
    document.querySelectorAll('[data-faq-scroll]').forEach(function (grid) {
      var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-faq-card]'));
      if (!cards.length) return;

      cards.forEach(function (card) {
        var btn = card.querySelector('.faq-trigger');
        if (!btn) return;
        btn.addEventListener('click', function () {
          var willOpen = !card.classList.contains('is-open');
          card.classList.toggle('is-open', willOpen);
          btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
      });

      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduceMotion) {
        var faqTicking = false;

        function updateFaqScroll() {
          faqTicking = false;
          var vh = window.innerHeight || 800;
          cards.forEach(function (card) {
            var rect = card.getBoundingClientRect();
            var p = (vh * 0.98 - rect.top) / (vh * 0.34);
            p = Math.min(1, Math.max(0, p));
            var eased = 1 - Math.pow(1 - p, 2);
            card.style.setProperty('--faq-p', eased.toFixed(4));
          });
        }

        function onFaqScroll() {
          if (!faqTicking) {
            faqTicking = true;
            requestAnimationFrame(updateFaqScroll);
          }
        }

        window.addEventListener('scroll', onFaqScroll, { passive: true });
        window.addEventListener('resize', onFaqScroll);
        updateFaqScroll();
      }

      var finder = document.querySelector('[data-faq-finder]');
      if (!finder) return;
      var form = finder.querySelector('[data-faq-form]');
      var input = finder.querySelector('[data-faq-input]');
      var feedback = finder.querySelector('[data-faq-feedback]');
      if (!form || !input || !feedback) return;

      var stopWords = { que: 1, como: 1, para: 1, con: 1, por: 1, una: 1, uno: 1, los: 1, las: 1, del: 1, mis: 1, puedo: 1, tiene: 1, tienen: 1, si: 1, no: 1, es: 1, en: 1, de: 1, la: 1, el: 1, mi: 1 };

      function findBestFaq(raw) {
        var norm = normalizeText(raw);
        if (!norm) return null;
        var tokens = norm.split(' ').filter(function (t) { return t.length >= 2 && !stopWords[t]; });
        if (!tokens.length) tokens = norm.split(' ').filter(Boolean);

        var bestCard = null;
        var bestScore = 0;

        cards.forEach(function (card) {
          var qText = card.querySelector('.faq-trigger span') ? card.querySelector('.faq-trigger span').textContent : '';
          var aText = card.querySelector('.faq-body') ? card.querySelector('.faq-body').textContent : '';
          var kw = card.getAttribute('data-faq-keywords') || '';
          var hayNorm = normalizeText(qText + ' ' + kw + ' ' + aText);
          var hayPhon = phoneticKey(qText + ' ' + kw);
          var words = hayNorm.split(' ');

          var score = 0;
          tokens.forEach(function (tok) {
            var pTok = phoneticKey(tok);
            if (hayNorm.indexOf(tok) !== -1) {
              score += 10;
            } else if (pTok.length >= 3 && hayPhon.indexOf(pTok) !== -1) {
              score += 7;
            } else if (tok.length >= 4) {
              for (var i = 0; i < words.length; i++) {
                if (words[i].length >= 4 && levenshtein(tok, words[i]) <= 1) {
                  score += 5;
                  break;
                }
              }
            }
          });

          if (score > bestScore) {
            bestScore = score;
            bestCard = card;
          }
        });

        return bestScore >= 7 ? bestCard : null;
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var query = input.value.trim();
        cards.forEach(function (c) { c.classList.remove('is-found'); });

        if (!query) {
          feedback.innerHTML = '';
          input.focus();
          return;
        }

        var match = findBestFaq(query);
        if (match) {
          match.classList.add('is-open', 'is-found');
          var trigger = match.querySelector('.faq-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'true');
          var matchedTitle = trigger && trigger.querySelector('span') ? trigger.querySelector('span').textContent : 'Pregunta encontrada';
          feedback.innerHTML = '<span class="faq-feedback-found">Encontramos tu respuesta arriba: «' + matchedTitle + '»</span>';
          match.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText('Hola Diego, tengo esta duda sobre Presentaciones en Encardomy: ' + query).catch(function () {});
          }
          feedback.innerHTML =
            '<div class="faq-feedback-wa">' +
            '  <span>Esa duda no está en la lista. Ya copiamos tu pregunta para que solo la pegues en WhatsApp y te respondamos directo.</span>' +
            '  <a href="' + WA_DUDAS_URL + '" data-wa-explore="cotizar-presentacion.html" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Preguntar por WhatsApp</a>' +
            '</div>';
        }
      });
    });

    /* Configurador de presentación estilo Apple (cotizar-presentacion.html) */
    document.querySelectorAll('[data-cfg-root]').forEach(function (root) {
      var STORAGE_KEY = 'encardomy_cfg_presentacion_v1';
      var BASE_PRICE = 143.84;
      var PRECIO_EDITABLE_MXN = null; // TODO: confirmar precio final de editable en Clip y sincronizar en Código.gs

      var styleBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-style]'));
      var extBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-ext]'));
      var coverBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-cover]'));
      var coverCountBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-cover-count]'));
      var coverStyleBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-cover-style]'));
      var coverDetails = root.querySelector('[data-cfg-cover-details]');
      var teamBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-team]'));
      var teamDetails = root.querySelector('[data-cfg-team-details]');
      var teamInput = root.querySelector('[data-cfg-team-input]');
      var teamDecBtn = root.querySelector('[data-cfg-team-dec]');
      var teamIncBtn = root.querySelector('[data-cfg-team-inc]');
      var teamFormula = root.querySelector('[data-cfg-team-formula]');
      var deliveryBtns = Array.prototype.slice.call(root.querySelectorAll('[data-cfg-delivery]'));
      var deliveryDetails = root.querySelector('[data-cfg-delivery-details]');
      var deliveryDaysLabel = root.querySelector('[data-cfg-delivery-days-label]');
      var deliveryDaysDiff = root.querySelector('[data-cfg-delivery-days-diff]');
      var deliveryUrgentLabel = root.querySelector('[data-cfg-delivery-urgent-label]');
      var deliveryUrgentDiff = root.querySelector('[data-cfg-delivery-urgent-diff]');
      var deliveryFormula = root.querySelector('[data-cfg-delivery-formula]');
      var daysInput = root.querySelector('[data-cfg-days-input]');
      var daysDecBtn = root.querySelector('[data-cfg-days-dec]');
      var daysIncBtn = root.querySelector('[data-cfg-days-inc]');
      var daysSlider = root.querySelector('[data-cfg-days-slider]');
      var medias = root.querySelectorAll('[data-cfg-media]');
      var premiumVideo = root.querySelector('[data-cfg-premium-video]');
      var audioBar = root.querySelector('[data-cfg-audio-bar]');
      var audioToggleBtn = root.querySelector('[data-cfg-audio-toggle]');
      var audioLabel = root.querySelector('[data-cfg-audio-label]');
      var captionTitle = root.querySelector('[data-cfg-caption-title]');
      var captionText = root.querySelector('[data-cfg-caption-text]');
      var summaryStyle = root.querySelector('[data-cfg-summary-style]');
      var summaryExt = root.querySelector('[data-cfg-summary-ext]');
      var summaryCover = root.querySelector('[data-cfg-summary-cover]');
      var summaryTeam = root.querySelector('[data-cfg-summary-team]');
      var summaryDelivery = root.querySelector('[data-cfg-summary-delivery]');
      var summaryEditable = root.querySelector('[data-cfg-summary-editable]');
      var editableWrap = root.querySelector('[data-cfg-editable-wrap]');
      var editableCheck = root.querySelector('[data-cfg-editable-check]');
      var editablePriceEl = root.querySelector('[data-cfg-editable-price]');
      var exactWrap = root.querySelector('[data-cfg-exact-wrap]');
      var exactInput = root.querySelector('[data-cfg-exact-input]');
      var exactLabel = root.querySelector('[data-cfg-exact-label]');
      var exactHint = root.querySelector('[data-cfg-exact-hint]');
      var topbarPrice = document.querySelector('[data-cfg-price]');
      var totalEl = root.querySelector('[data-cfg-total]');
      var payBtn = root.querySelector('[data-cfg-pay]');
      var payMsg = root.querySelector('[data-cfg-pay-msg]');

      var TEAM_UNIT_PRICE = 9.87;
      var URGENT_PRICE = 96.74;
      var FULL_MONTH_DAYS = 30;
      var state = {
        style: 'metodologia',
        extension: '11-20',
        exactSlides: 'auto',
        cover: 'si',
        coverCount: 'si',
        coverStyle: 'clasica',
        team: 'individual',
        teamMembers: 2,
        deliveryMode: 'dias',
        deliveryDays: 30,
        editablePptx: false
      };
      var activeRange = { min: 11, max: 20 };
      var selectedStyleLabel = 'Metodología Encardomy';
      var selectedStyleDesc = 'Una idea clara por diapositiva, jerarquía limpia y texto mínimo para que la audiencia te escuche a ti.';
      var selectedExtLabel = '11 a 20 diapositivas';
      var defaultExactHint = 'Si tu rúbrica pide un número exacto, escríbelo aquí; si no, déjalo vacío y definimos la cantidad ideal.';

      function formatMXN(amount) {
        return '$' + amount.toFixed(2) + ' MXN';
      }

      function loadSavedState() {
        var saved = null;
        try {
          var sRaw = window.sessionStorage.getItem(STORAGE_KEY);
          if (sRaw) saved = JSON.parse(sRaw);
        } catch (err) {}
        if (!saved) {
          try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) saved = JSON.parse(raw);
          } catch (err) {}
        }
        if (!saved && window.location.hash && window.location.hash.indexOf('cfg=') !== -1) {
          try {
            var match = window.location.hash.match(/cfg=([^&]+)/);
            if (match && match[1]) saved = JSON.parse(decodeURIComponent(match[1]));
          } catch (err) {}
        }
        return saved && typeof saved === 'object' ? saved : null;
      }

      function saveState() {
        var serialized = JSON.stringify(state);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, serialized);
        } catch (err) {}
        try {
          window.localStorage.setItem(STORAGE_KEY, serialized);
        } catch (err) {}
        try {
          var encoded = encodeURIComponent(serialized);
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search + '#cfg=' + encoded);
          }
        } catch (err) {}
      }

      function syncAudioButtonUI() {
        if (!audioToggleBtn || !audioLabel || !premiumVideo) return;
        var isSoundOn = !premiumVideo.muted && !premiumVideo.paused;
        audioToggleBtn.classList.toggle('is-playing', isSoundOn);
        audioToggleBtn.setAttribute('aria-pressed', isSoundOn ? 'true' : 'false');
        audioLabel.textContent = isSoundOn
          ? 'Sonido activado · Silenciar'
          : 'Escuchar portada con audífonos';
      }

      function showStageMedia(mediaKey, title, desc, tryWithSound) {
        medias.forEach(function (media) {
          var isMatch = media.getAttribute('data-cfg-media') === mediaKey;
          media.classList.toggle('is-active', isMatch);
          var vid = media.querySelector('video');
          if (vid) {
            if (isMatch) {
              if (vid === premiumVideo) {
                vid.muted = !tryWithSound;
                var p = vid.play();
                if (p && typeof p.then === 'function') {
                  p.then(function () {
                    syncAudioButtonUI();
                  }).catch(function () {
                    vid.muted = true;
                    vid.play().catch(function () {});
                    syncAudioButtonUI();
                  });
                } else {
                  syncAudioButtonUI();
                }
              } else {
                vid.play().catch(function () {});
              }
            } else {
              vid.pause();
            }
          }
        });

        if (audioBar) {
          audioBar.hidden = mediaKey !== 'portada-premium';
        }
        if (captionTitle && title) captionTitle.textContent = title;
        if (captionText && desc) captionText.textContent = desc;
        syncAudioButtonUI();
      }

      function getActiveExtBtn() {
        return extBtns.filter(function (b) {
          return b.getAttribute('data-cfg-ext') === state.extension;
        })[0] || extBtns[2] || extBtns[0];
      }

      function getCoverExtra() {
        return (state.cover === 'si' && state.coverStyle === 'premium') ? 4.34 : 0;
      }

      function getTeamExtra() {
        if (state.team !== 'equipo') return 0;
        var count = Math.max(2, parseInt(state.teamMembers, 10) || 2);
        return count * TEAM_UNIT_PRICE;
      }

      function getDaysExtra(daysVal) {
        var d = parseInt(daysVal, 10);
        if (!isFinite(d) || d < 1) d = 1;
        if (d >= FULL_MONTH_DAYS) return 0;
        return Math.round(((URGENT_PRICE * (FULL_MONTH_DAYS - d)) / FULL_MONTH_DAYS) * 100) / 100;
      }

      function getDeliveryExtra() {
        if (state.deliveryMode === 'urgente') return URGENT_PRICE;
        return getDaysExtra(state.deliveryDays);
      }

      function setExactHint(msg, isWarn) {
        if (!exactHint) return;
        exactHint.textContent = msg;
        exactHint.classList.toggle('is-warn', !!isWarn);
      }

      function configureExactInput(btn, preserveValue) {
        if (!exactWrap || !exactInput || !btn) return;
        var allowExact = btn.getAttribute('data-cfg-ext-exact') !== 'false';
        var min = parseInt(btn.getAttribute('data-cfg-ext-min'), 10);
        var max = parseInt(btn.getAttribute('data-cfg-ext-max'), 10);

        if (!allowExact || !isFinite(min) || !isFinite(max)) {
          exactWrap.hidden = true;
          exactInput.value = '';
          state.exactSlides = 'auto';
          activeRange = { min: 0, max: 0 };
          return;
        }

        exactWrap.hidden = false;
        activeRange = { min: min, max: max };
        exactInput.setAttribute('maxlength', String(String(max).length));
        exactInput.setAttribute('placeholder', 'Déjalo vacío o escribe un número del ' + min + ' al ' + max);
        if (exactLabel) {
          exactLabel.textContent = 'Número exacto de diapositivas (opcional · entre ' + min + ' y ' + max + ')';
        }
        setExactHint(defaultExactHint, false);

        var targetVal = preserveValue ? String(state.exactSlides) : 'auto';
        var numTarget = parseInt(targetVal, 10);
        if (targetVal !== 'auto' && isFinite(numTarget) && numTarget >= min && numTarget <= max) {
          exactInput.value = String(numTarget);
          state.exactSlides = String(numTarget);
        } else {
          exactInput.value = '';
          state.exactSlides = 'auto';
        }
      }

      function updatePricingAndSummary() {
        var activeExtBtn = getActiveExtBtn();
        var currentExtExtra = activeExtBtn ? (parseFloat(activeExtBtn.getAttribute('data-cfg-ext-price')) || 0) : 0;
        var currentCoverExtra = getCoverExtra();
        var currentTeamExtra = getTeamExtra();
        var currentDeliveryExtra = getDeliveryExtra();
        var hasEditablePrice = typeof PRECIO_EDITABLE_MXN === 'number' && isFinite(PRECIO_EDITABLE_MXN) && PRECIO_EDITABLE_MXN > 0;
        var currentEditableExtra = (hasEditablePrice && state.editablePptx) ? PRECIO_EDITABLE_MXN : 0;
        var total = BASE_PRICE + currentExtExtra + currentCoverExtra + currentTeamExtra + currentDeliveryExtra + currentEditableExtra;

        if (editableWrap) {
          editableWrap.hidden = !hasEditablePrice;
        }
        if (editablePriceEl && hasEditablePrice) {
          editablePriceEl.textContent = '+ $' + PRECIO_EDITABLE_MXN.toFixed(2) + ' MXN';
        }
        if (editableCheck) {
          editableCheck.checked = !!(hasEditablePrice && state.editablePptx);
        }

        if (topbarPrice) topbarPrice.textContent = 'Total ' + formatMXN(total);
        if (totalEl) totalEl.textContent = formatMXN(total);

        /* Lógica estilo Apple en Extensión */
        extBtns.forEach(function (b) {
          var optExtra = parseFloat(b.getAttribute('data-cfg-ext-price')) || 0;
          var optTotal = BASE_PRICE + optExtra + currentCoverExtra + currentTeamExtra + currentDeliveryExtra + currentEditableExtra;
          var diff = optExtra - currentExtExtra;
          var totalSpan = b.querySelector('[data-cfg-opt-total]');
          var diffSpan = b.querySelector('[data-cfg-opt-diff]');

          if (totalSpan) totalSpan.textContent = '$' + optTotal.toFixed(2);
          if (diffSpan) {
            if (b === activeExtBtn) {
              diffSpan.textContent = 'Seleccionado';
            } else if (Math.abs(diff) < 0.005) {
              diffSpan.textContent = 'Mismo precio';
            } else if (diff > 0) {
              diffSpan.textContent = '+ $' + diff.toFixed(2) + ' MXN';
            } else {
              diffSpan.textContent = '- $' + Math.abs(diff).toFixed(2) + ' MXN';
            }
          }
        });

        /* Lógica estilo Apple en Estilo de Portada */
        coverStyleBtns.forEach(function (b) {
          var optPrice = parseFloat(b.getAttribute('data-cfg-cover-price')) || 0;
          var isSelected = b.getAttribute('data-cfg-cover-style') === state.coverStyle;
          var diff = optPrice - currentCoverExtra;
          var labelSpan = b.querySelector('[data-cfg-cover-opt-label]');
          var diffSpan = b.querySelector('[data-cfg-cover-opt-diff]');

          if (labelSpan) {
            labelSpan.textContent = optPrice > 0 ? '+ $' + optPrice.toFixed(2) + ' MXN' : 'Incluido';
          }
          if (diffSpan) {
            if (isSelected) {
              diffSpan.textContent = 'Seleccionado';
            } else if (diff > 0) {
              diffSpan.textContent = '+ $' + diff.toFixed(2) + ' MXN';
            } else if (diff < 0) {
              diffSpan.textContent = '- $' + Math.abs(diff).toFixed(2) + ' MXN';
            } else {
              diffSpan.textContent = 'Mismo precio';
            }
          }
        });

        if (teamFormula) {
          var members = Math.max(2, parseInt(state.teamMembers, 10) || 2);
          teamFormula.textContent = members + ' integrantes × $' + TEAM_UNIT_PRICE.toFixed(2) + ' = + $' + (members * TEAM_UNIT_PRICE).toFixed(2) + ' MXN';
        }

        /* Lógica estilo Apple en Tiempo de entrega */
        var daysCount = Math.max(1, parseInt(state.deliveryDays, 10) || 30);
        var daysExtra = getDaysExtra(daysCount);
        if (deliveryDaysLabel) {
          deliveryDaysLabel.textContent = daysExtra > 0 ? '+ $' + daysExtra.toFixed(2) + ' MXN' : 'Incluido';
        }
        if (deliveryDaysDiff) {
          if (state.deliveryMode === 'dias') {
            deliveryDaysDiff.textContent = 'Seleccionado';
          } else {
            var dDiff = daysExtra - URGENT_PRICE;
            deliveryDaysDiff.textContent = dDiff < 0 ? '- $' + Math.abs(dDiff).toFixed(2) + ' MXN' : 'Mismo precio';
          }
        }
        if (deliveryUrgentLabel) {
          deliveryUrgentLabel.textContent = '+ $' + URGENT_PRICE.toFixed(2) + ' MXN';
        }
        if (deliveryUrgentDiff) {
          if (state.deliveryMode === 'urgente') {
            deliveryUrgentDiff.textContent = 'Seleccionado';
          } else {
            var uDiff = URGENT_PRICE - daysExtra;
            deliveryUrgentDiff.textContent = uDiff > 0 ? '+ $' + uDiff.toFixed(2) + ' MXN' : 'Mismo precio';
          }
        }
        if (deliveryFormula) {
          if (daysCount >= FULL_MONTH_DAYS) {
            deliveryFormula.textContent = daysCount + ' días (1 mes o más) · Sin costo extra';
          } else {
            deliveryFormula.textContent = daysCount + (daysCount === 1 ? ' día' : ' días') + ' · + $' + daysExtra.toFixed(2) + ' MXN';
          }
        }

        if (summaryStyle) summaryStyle.textContent = selectedStyleLabel;
        if (summaryExt) {
          if (state.exactSlides && state.exactSlides !== 'auto' && state.extension !== '20x20') {
            summaryExt.textContent = selectedExtLabel + ' (' + state.exactSlides + ' exactas)';
          } else {
            summaryExt.textContent = selectedExtLabel;
          }
        }
        if (summaryCover) {
          if (state.cover === 'no') {
            summaryCover.textContent = 'Sin portada';
          } else {
            var cStyleText = state.coverStyle === 'premium' ? 'Premium (+$4.34)' : 'Clásica';
            var cCountText = state.coverCount === 'si' ? 'Cuenta como diapositiva' : 'Adicional a tus diapositivas';
            summaryCover.textContent = cStyleText + ' · ' + cCountText;
          }
        }
        if (summaryTeam) {
          if (state.team === 'equipo') {
            var mCount = Math.max(2, parseInt(state.teamMembers, 10) || 2);
            summaryTeam.textContent = 'En equipo · ' + mCount + ' integrantes (+$' + (mCount * TEAM_UNIT_PRICE).toFixed(2) + ')';
          } else {
            summaryTeam.textContent = 'Individual';
          }
        }
        if (summaryDelivery) {
          if (state.deliveryMode === 'urgente') {
            summaryDelivery.textContent = 'Urgente (< 24 h) (+$' + URGENT_PRICE.toFixed(2) + ')';
          } else if (daysCount >= FULL_MONTH_DAYS) {
            summaryDelivery.textContent = daysCount + ' días (sin costo extra)';
          } else {
            summaryDelivery.textContent = daysCount + (daysCount === 1 ? ' día' : ' días') + ' (+$' + daysExtra.toFixed(2) + ')';
          }
        }
        if (summaryEditable) {
          summaryEditable.textContent = (hasEditablePrice && state.editablePptx)
            ? 'Incluido (PPTX editable +$' + PRECIO_EDITABLE_MXN.toFixed(2) + ')'
            : 'Solo lectura (4 formatos)';
        }
      }

      function selectExtension(btn, shouldSave, preserveExact) {
        if (!btn || btn.hidden) return;
        state.extension = btn.getAttribute('data-cfg-ext') || '11-20';
        selectedExtLabel = btn.getAttribute('data-cfg-ext-label') || '';

        extBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });

        configureExactInput(btn, preserveExact);
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      function syncExtensionVisibility(shouldSave) {
        var needsFallback = false;
        extBtns.forEach(function (b) {
          var hideOn = b.getAttribute('data-cfg-hide-on-style');
          var shouldHide = hideOn === state.style;
          b.hidden = shouldHide;
          if (shouldHide && b.getAttribute('data-cfg-ext') === state.extension) {
            needsFallback = true;
          }
        });

        if (needsFallback) {
          var fallbackBtn = extBtns.filter(function (b) {
            return b.getAttribute('data-cfg-ext') === '11-20';
          })[0];
          if (fallbackBtn) selectExtension(fallbackBtn, shouldSave, false);
        }
      }

      function selectStyle(btn, shouldSave) {
        if (!btn) return;
        state.style = btn.getAttribute('data-cfg-style') || 'metodologia';
        selectedStyleLabel = btn.getAttribute('data-cfg-label') || '';
        selectedStyleDesc = btn.getAttribute('data-cfg-desc') || '';

        styleBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });

        showStageMedia(state.style, selectedStyleLabel, selectedStyleDesc, false);
        syncExtensionVisibility(false);
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      function selectCover(val, shouldSave, updatePreview) {
        state.cover = val === 'no' ? 'no' : 'si';
        coverBtns.forEach(function (b) {
          var active = b.getAttribute('data-cfg-cover') === state.cover;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });

        if (coverDetails) {
          coverDetails.hidden = state.cover === 'no';
        }

        if (updatePreview) {
          if (state.cover === 'si') {
            selectCoverStyle(state.coverStyle, false, true);
          } else {
            showStageMedia(state.style, selectedStyleLabel, selectedStyleDesc, false);
          }
        }

        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      function selectCoverCount(val, shouldSave) {
        state.coverCount = val === 'no' ? 'no' : 'si';
        coverCountBtns.forEach(function (b) {
          var active = b.getAttribute('data-cfg-cover-count') === state.coverCount;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      function selectCoverStyle(val, shouldSave, updatePreview) {
        state.coverStyle = val === 'premium' ? 'premium' : 'clasica';
        coverStyleBtns.forEach(function (b) {
          var active = b.getAttribute('data-cfg-cover-style') === state.coverStyle;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });

        if (updatePreview && state.cover === 'si') {
          if (state.coverStyle === 'premium') {
            showStageMedia(
              'portada-premium',
              'Portada Premium (+ $4.34 MXN)',
              'Portada animada con audio y mayor impacto visual. Usa audífonos o el botón de abajo para escucharla.',
              true
            );
          } else {
            showStageMedia(
              'portada-clasica',
              'Portada Clásica (Incluida)',
              'Portada limpia y directa con el título de tu tema. Los demás datos te los pedimos después para no agobiarte.',
              false
            );
          }
        }

        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      styleBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectStyle(btn, true);
        });
      });

      extBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectExtension(btn, true, false);
        });
      });

      coverBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectCover(btn.getAttribute('data-cfg-cover'), true, true);
        });
      });

      coverCountBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectCoverCount(btn.getAttribute('data-cfg-cover-count'), true);
        });
      });

      coverStyleBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectCoverStyle(btn.getAttribute('data-cfg-cover-style'), true, true);
        });
      });

      if (audioToggleBtn && premiumVideo) {
        audioToggleBtn.addEventListener('click', function () {
          if (premiumVideo.muted || premiumVideo.paused) {
            premiumVideo.muted = false;
            premiumVideo.play().catch(function () {});
          } else {
            premiumVideo.muted = true;
          }
          syncAudioButtonUI();
        });
      }

      if (exactInput) {
        exactInput.addEventListener('input', function () {
          var digits = exactInput.value.replace(/\D/g, '');
          var maxLen = String(activeRange.max).length;
          if (digits.length > maxLen) digits = digits.slice(0, maxLen);

          if (!digits) {
            exactInput.value = '';
            state.exactSlides = 'auto';
            setExactHint(defaultExactHint, false);
            updatePricingAndSummary();
            saveState();
            return;
          }

          var num = parseInt(digits, 10);
          if (num > activeRange.max) {
            digits = String(activeRange.max);
            num = activeRange.max;
            setExactHint('En este rango el máximo es ' + activeRange.max + ' diapositivas.', true);
          } else if (num < activeRange.min) {
            setExactHint('Escribe un número entre ' + activeRange.min + ' y ' + activeRange.max + '.', true);
          } else {
            setExactHint('Perfecto: trabajaremos exactamente con ' + num + ' diapositivas.', false);
          }

          exactInput.value = digits;
          if (num >= activeRange.min && num <= activeRange.max) {
            state.exactSlides = String(num);
            updatePricingAndSummary();
            saveState();
          }
        });

        exactInput.addEventListener('blur', function () {
          var digits = exactInput.value.replace(/\D/g, '');
          if (!digits) {
            state.exactSlides = 'auto';
            setExactHint(defaultExactHint, false);
            updatePricingAndSummary();
            saveState();
            return;
          }
          var num = parseInt(digits, 10);
          if (num < activeRange.min) num = activeRange.min;
          if (num > activeRange.max) num = activeRange.max;
          exactInput.value = String(num);
          state.exactSlides = String(num);
          setExactHint('Perfecto: trabajaremos exactamente con ' + num + ' diapositivas.', false);
          updatePricingAndSummary();
          saveState();
        });
      }

      function selectTeam(val, shouldSave) {
        state.team = val === 'equipo' ? 'equipo' : 'individual';
        teamBtns.forEach(function (b) {
          var active = b.getAttribute('data-cfg-team') === state.team;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        if (teamDetails) teamDetails.hidden = state.team !== 'equipo';
        if (teamInput) teamInput.value = String(Math.max(2, parseInt(state.teamMembers, 10) || 2));
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      function setTeamMembers(val, shouldSave) {
        var num = parseInt(val, 10);
        if (!isFinite(num) || num < 2) num = 2;
        if (num > 30) num = 30;
        state.teamMembers = num;
        if (teamInput) teamInput.value = String(num);
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      teamBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectTeam(btn.getAttribute('data-cfg-team'), true);
        });
      });

      if (teamDecBtn) {
        teamDecBtn.addEventListener('click', function () {
          setTeamMembers((parseInt(state.teamMembers, 10) || 2) - 1, true);
        });
      }

      if (teamIncBtn) {
        teamIncBtn.addEventListener('click', function () {
          setTeamMembers((parseInt(state.teamMembers, 10) || 2) + 1, true);
        });
      }

      if (teamInput) {
        teamInput.addEventListener('input', function () {
          var digits = teamInput.value.replace(/\D/g, '').slice(0, 2);
          teamInput.value = digits;
          var num = parseInt(digits, 10);
          if (isFinite(num) && num >= 2 && num <= 30) {
            state.teamMembers = num;
            updatePricingAndSummary();
            saveState();
          }
        });
        teamInput.addEventListener('blur', function () {
          setTeamMembers(teamInput.value, true);
        });
      }

      function selectDeliveryMode(val, shouldSave) {
        state.deliveryMode = val === 'urgente' ? 'urgente' : 'dias';
        deliveryBtns.forEach(function (b) {
          var active = b.getAttribute('data-cfg-delivery') === state.deliveryMode;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        if (deliveryDetails) deliveryDetails.hidden = state.deliveryMode !== 'dias';
        if (daysInput) daysInput.value = String(Math.max(1, parseInt(state.deliveryDays, 10) || 30));
        if (daysSlider) daysSlider.value = String(Math.min(FULL_MONTH_DAYS, Math.max(1, parseInt(state.deliveryDays, 10) || 30)));
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      function setDeliveryDays(val, shouldSave) {
        var num = parseInt(val, 10);
        if (!isFinite(num) || num < 1) num = 1;
        if (num > 90) num = 90;
        state.deliveryDays = num;
        if (daysInput) daysInput.value = String(num);
        if (daysSlider) daysSlider.value = String(Math.min(FULL_MONTH_DAYS, num));
        updatePricingAndSummary();
        if (shouldSave) saveState();
      }

      deliveryBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectDeliveryMode(btn.getAttribute('data-cfg-delivery'), true);
        });
      });

      if (daysDecBtn) {
        daysDecBtn.addEventListener('click', function () {
          setDeliveryDays((parseInt(state.deliveryDays, 10) || 30) - 1, true);
        });
      }

      if (daysIncBtn) {
        daysIncBtn.addEventListener('click', function () {
          setDeliveryDays((parseInt(state.deliveryDays, 10) || 30) + 1, true);
        });
      }

      if (daysSlider) {
        daysSlider.addEventListener('input', function () {
          setDeliveryDays(daysSlider.value, true);
        });
      }

      if (daysInput) {
        daysInput.addEventListener('input', function () {
          var digits = daysInput.value.replace(/\D/g, '').slice(0, 2);
          daysInput.value = digits;
          var num = parseInt(digits, 10);
          if (isFinite(num) && num >= 1 && num <= 90) {
            state.deliveryDays = num;
            if (daysSlider) daysSlider.value = String(Math.min(FULL_MONTH_DAYS, num));
            updatePricingAndSummary();
            saveState();
          }
        });
        daysInput.addEventListener('blur', function () {
          setDeliveryDays(daysInput.value, true);
        });
      }

      if (editableCheck) {
        editableCheck.addEventListener('change', function () {
          state.editablePptx = !!editableCheck.checked;
          updatePricingAndSummary();
          saveState();
        });
      }

      /* Restaurar estado guardado al cargar */
      var savedState = loadSavedState();
      if (savedState) {
        if (savedState.style) state.style = savedState.style;
        if (savedState.extension) state.extension = savedState.extension;
        if (savedState.exactSlides) state.exactSlides = savedState.exactSlides;
        if (savedState.cover) state.cover = savedState.cover;
        if (savedState.coverCount) state.coverCount = savedState.coverCount;
        if (savedState.coverStyle) state.coverStyle = savedState.coverStyle;
        if (savedState.team) state.team = savedState.team;
        if (savedState.teamMembers) state.teamMembers = savedState.teamMembers;
        if (savedState.deliveryMode) state.deliveryMode = savedState.deliveryMode;
        if (savedState.deliveryDays) state.deliveryDays = savedState.deliveryDays;
        if (typeof savedState.editablePptx === 'boolean') state.editablePptx = savedState.editablePptx;
      }

      var initialStyleBtn = styleBtns.filter(function (b) {
        return b.getAttribute('data-cfg-style') === state.style;
      })[0] || styleBtns[0];
      if (initialStyleBtn) selectStyle(initialStyleBtn, false);

      var initialExtBtn = getActiveExtBtn();
      if (initialExtBtn && !initialExtBtn.hidden) {
        selectExtension(initialExtBtn, false, true);
      } else {
        syncExtensionVisibility(false);
      }

      selectCoverCount(state.coverCount, false);
      selectCoverStyle(state.coverStyle, false, false);
      selectCover(state.cover, false, false);
      selectTeam(state.team, false);
      selectDeliveryMode(state.deliveryMode, false);

      if (window.EncardomyClipSession) {
        window.EncardomyClipSession.mountReturnBanner(root.querySelector('.cfg-checkout-card') || root, payBtn);
      }

      /* Precalentamiento silencioso del servidor de pagos mientras el cliente configura (ahorra 1.5–2.5s) */
      (function warmupCheckout() {
        var warmUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
        if (!warmUrl) return;
        setTimeout(function () {
          try {
            fetch(warmUrl, { method: 'GET', mode: 'no-cors', cache: 'no-store' }).catch(function () {});
          } catch (e) {}
        }, 600);
      })();

      if (payBtn && payMsg) {
        payBtn.addEventListener('click', function () {
          if (!requireLegalConsent(root, payMsg)) return;
          var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
          if (!apiUrl) {
            payMsg.textContent = 'Tu cotización está lista. Solo falta pegar la URL de tu Google Apps Script en ENCARDOMY_CHECKOUT_API_URL (js/nav.js) para abrir Clip automáticamente.';
            return;
          }

          var originalLabel = payBtn.textContent;
          var priceShown = totalEl ? totalEl.textContent : (topbarPrice ? topbarPrice.textContent : '');
          saveState();
          if (window.EncardomyClipSession) {
            window.EncardomyClipSession.save({
              route: 'cotizar-presentacion',
              label: 'Presentación Encardomy',
              total: priceShown
            });
          }
          payBtn.disabled = true;
          payBtn.textContent = 'Preparando pago seguro...';
          payMsg.textContent = 'Validando tu configuración y precio exacto...';

          window.EncardomyCheckoutOverlay.show({
            price: priceShown,
            step1: 'Validando tu configuración y precio exacto',
            onReset: function () {
              payBtn.disabled = false;
              payBtn.textContent = originalLabel;
            }
          });

          fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(Object.assign({}, state, { acceptedTerms: true, acceptedTermsAt: new Date().toISOString() }))
          })
            .then(function (r) { return r.json(); })
            .then(function (res) {
              if (res && res.ok && res.payment_request_url) {
                payMsg.textContent = 'Folio ' + (res.folio || '') + ' generado. Redirigiendo a Clip...';
                window.EncardomyCheckoutOverlay.redirect(res.payment_request_url, res.folio);
              } else {
                throw new Error((res && res.error) || 'No se pudo generar el enlace de Clip.');
              }
            })
            .catch(function (err) {
              window.EncardomyCheckoutOverlay.hide();
              payBtn.disabled = false;
              payBtn.textContent = originalLabel;
              payMsg.textContent = 'Hubo un problema al conectar con Clip: ' + err.message + '. Intenta de nuevo o escríbenos por WhatsApp.';
            });
        });
      }
    });

    /* Configurador interactivo de Preparación para exámenes (cotizar-examen.html + cel-cotizar-examen.html) */
    document.querySelectorAll('[data-cfg-exam-root]').forEach(function (root) {
      var EXAM_BASE = 128.00;
      var MEDIA_EXTRA = 52.31;
      var STD_EXTRA = 27.67;
      var MAX_QTY = 20;
      var STORAGE_KEY = 'encardomy_cfg_examen_v1';

      var MEDIA_KEYS = ['videoH', 'videoV', 'audio'];
      var STD_KEYS = ['quizFacil', 'quizDificil', 'tarjetas', 'simulacro', 'hojaExpres'];
      var ALL_KEYS = MEDIA_KEYS.concat(STD_KEYS);

      var state = {
        videoH: 1,
        videoV: 1,
        audio: 1,
        quizFacil: 1,
        quizDificil: 1,
        tarjetas: 1,
        simulacro: 1,
        hojaExpres: 1,
        tiempoEntrega: '24 a 48 horas',
        examDate: ''
      };

      try {
        var savedRaw = window.sessionStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(STORAGE_KEY);
        if (savedRaw) {
          var parsed = JSON.parse(savedRaw);
          ALL_KEYS.forEach(function (k) {
            var n = parseInt(parsed && parsed[k], 10);
            if (isFinite(n) && n >= 1 && n <= MAX_QTY) state[k] = n;
          });
          if (parsed && typeof parsed.tiempoEntrega === 'string' && parsed.tiempoEntrega.trim()) {
            state.tiempoEntrega = parsed.tiempoEntrega.trim();
          }
          if (parsed && typeof parsed.examDate === 'string') {
            state.examDate = parsed.examDate.trim();
          }
        }
      } catch (err) {}

      var topPriceEl = document.querySelector('[data-exm-price]');
      var totalEl = root.querySelector('[data-exm-total]');
      var sumMediaEl = root.querySelector('[data-exm-sum-media]');
      var sumQuizEl = root.querySelector('[data-exm-sum-quiz]');
      var sumStudyEl = root.querySelector('[data-exm-sum-study]');
      var sumTimeEl = root.querySelector('[data-exm-sum-time]');
      var timeBtns = root.querySelectorAll('[data-exm-time]');
      var dateInput = root.querySelector('[data-exm-date]');
      var timeNoteEl = root.querySelector('[data-exm-time-note]');
      var payBtn = root.querySelector('[data-exm-pay]');
      var payMsg = root.querySelector('[data-exm-pay-msg]');
      var mediaPanels = root.querySelectorAll('[data-exm-media]');
      var previewVideo = root.querySelector('[data-exm-video]');
      var previewAudio = root.querySelector('[data-exm-audio]');
      var modRows = root.querySelectorAll('[data-exm-row]');

      if (dateInput) {
        var nowDt = new Date();
        var minIso = nowDt.getFullYear() + '-' + String(nowDt.getMonth() + 1).padStart(2, '0') + '-' + String(nowDt.getDate()).padStart(2, '0');
        dateInput.setAttribute('min', minIso);
        if (state.examDate) dateInput.value = state.examDate;
        var syncDate = function () {
          state.examDate = dateInput.value ? dateInput.value.trim() : '';
          renderExam();
        };
        dateInput.addEventListener('input', syncDate);
        dateInput.addEventListener('change', syncDate);
      }

      timeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-exm-time');
          if (!val) return;
          state.tiempoEntrega = val;
          renderExam();
        });
      });

      function fmtMXN(amount) {
        return '$' + amount.toFixed(2) + ' MXN';
      }

      function calcTotal() {
        var extraMedia = 0;
        var extraStd = 0;
        MEDIA_KEYS.forEach(function (k) { extraMedia += Math.max(0, state[k] - 1); });
        STD_KEYS.forEach(function (k) { extraStd += Math.max(0, state[k] - 1); });
        return Math.round((EXAM_BASE + extraMedia * MEDIA_EXTRA + extraStd * STD_EXTRA) * 100) / 100;
      }

      function saveExamState() {
        var serialized = JSON.stringify(state);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, serialized);
        } catch (err) {}
        try {
          window.localStorage.setItem(STORAGE_KEY, serialized);
        } catch (err) {}
      }

      function showPreview(previewKey) {
        mediaPanels.forEach(function (panel) {
          var isMatch = panel.getAttribute('data-exm-media') === previewKey;
          panel.classList.toggle('is-active', isMatch);
        });
        if (previewVideo) {
          if (previewKey === 'video') {
            var p = previewVideo.play();
            if (p && p.catch) p.catch(function () {});
          } else {
            previewVideo.pause();
          }
        }
        if (previewAudio && previewKey !== 'audio') {
          previewAudio.pause();
        }
      }

      function renderExam() {
        var total = calcTotal();
        var formatted = fmtMXN(total);
        if (topPriceEl) topPriceEl.textContent = formatted;
        if (totalEl) totalEl.textContent = formatted;

        ALL_KEYS.forEach(function (k) {
          var qty = state[k];
          var unit = MEDIA_KEYS.indexOf(k) !== -1 ? MEDIA_EXTRA : STD_EXTRA;
          var qtyEl = root.querySelector('[data-exm-qty="' + k + '"]');
          var decBtn = root.querySelector('[data-exm-dec="' + k + '"]');
          var incBtn = root.querySelector('[data-exm-inc="' + k + '"]');
          var extraEl = root.querySelector('[data-exm-extra="' + k + '"]');
          if (qtyEl) qtyEl.textContent = String(qty);
          if (decBtn) decBtn.disabled = qty <= 1;
          if (incBtn) incBtn.disabled = qty >= MAX_QTY;
          if (extraEl) {
            if (qty > 1) {
              var extraCost = Math.round((qty - 1) * unit * 100) / 100;
              extraEl.textContent = '+' + (qty - 1) + ' extra (' + fmtMXN(extraCost) + ')';
            } else {
              extraEl.textContent = '';
            }
          }
        });

        if (sumMediaEl) {
          sumMediaEl.textContent = state.videoH + ' horizontal · ' + state.videoV + ' vertical · ' + state.audio + ' podcast';
        }
        if (sumQuizEl) {
          sumQuizEl.textContent = state.quizFacil + ' fácil · ' + state.quizDificil + ' difícil';
        }
        if (sumStudyEl) {
          sumStudyEl.textContent = state.tarjetas + ' tarjetas · ' + state.simulacro + ' simulacro · ' + state.hojaExpres + ' hoja exprés';
        }
        timeBtns.forEach(function (btn) {
          var active = btn.getAttribute('data-exm-time') === state.tiempoEntrega;
          btn.classList.toggle('is-selected', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (sumTimeEl) {
          sumTimeEl.textContent = state.tiempoEntrega + (state.examDate ? ' · ' + state.examDate : '');
        }
        if (timeNoteEl) {
          var isUrgent = state.tiempoEntrega.indexOf('Urgente') !== -1;
          timeNoteEl.classList.toggle('is-urgent', isUrgent);
          if (isUrgent) {
            timeNoteEl.innerHTML = 'Para entregas en menos de 24 horas, <a href="' + WA_DUDAS_URL + '" target="_blank" rel="noopener noreferrer">confirma disponibilidad por WhatsApp antes de pagar</a> para asegurarnos de llegar a tiempo a tu examen.';
          } else {
            timeNoteEl.innerHTML = 'Tu carpeta en Google Drive se prepara dentro del plazo elegido a partir de que compartes tus apuntes y temario tras el pago.';
          }
        }
        saveExamState();
      }

      modRows.forEach(function (row) {
        var key = row.getAttribute('data-exm-row');
        var previewKey = row.getAttribute('data-exm-preview') || 'drive';

        function selectRow() {
          modRows.forEach(function (r) { r.classList.toggle('is-selected', r === row); });
          showPreview(previewKey);
        }

        row.addEventListener('click', function (e) {
          if (e.target.closest('button')) return;
          selectRow();
        });

        var decBtn = row.querySelector('[data-exm-dec="' + key + '"]');
        var incBtn = row.querySelector('[data-exm-inc="' + key + '"]');

        if (decBtn) {
          decBtn.addEventListener('click', function () {
            if (state[key] > 1) {
              state[key] -= 1;
              selectRow();
              renderExam();
            }
          });
        }
        if (incBtn) {
          incBtn.addEventListener('click', function () {
            if (state[key] < MAX_QTY) {
              state[key] += 1;
              selectRow();
              renderExam();
            }
          });
        }
      });

      renderExam();

      if (window.EncardomyClipSession) {
        window.EncardomyClipSession.mountReturnBanner(root.querySelector('.cfg-checkout-card') || root, payBtn);
      }

      /* Pre-calentamiento silencioso del Apps Script para acelerar Clip */
      setTimeout(function () {
        var warmUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
        if (!warmUrl) return;
        try {
          fetch(warmUrl + '?action=ping', { method: 'GET', mode: 'no-cors', cache: 'no-store' }).catch(function () {});
        } catch (e) {}
      }, 600);

      if (payBtn && payMsg) {
        payBtn.addEventListener('click', function () {
          if (!requireLegalConsent(root, payMsg)) return;
          var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
          if (!apiUrl) {
            payMsg.textContent = 'Tu cotización está lista. Falta configurar ENCARDOMY_CHECKOUT_API_URL para abrir Clip.';
            return;
          }

          var originalLabel = payBtn.textContent;
          var priceShown = fmtMXN(calcTotal());
          saveExamState();
          if (window.EncardomyClipSession) {
            window.EncardomyClipSession.save({
              route: 'cotizar-examen',
              label: 'Preparación para exámenes',
              total: priceShown
            });
          }
          payBtn.disabled = true;
          payBtn.textContent = 'Preparando pago seguro...';
          payMsg.textContent = 'Validando tu paquete de examen y total exacto...';

          window.EncardomyCheckoutOverlay.show({
            price: priceShown,
            step1: 'Validando tu paquete de examen y total exacto',
            onReset: function () {
              payBtn.disabled = false;
              payBtn.textContent = originalLabel;
            }
          });

          var payload = {
            product: 'examenes',
            videoH: state.videoH,
            videoV: state.videoV,
            audio: state.audio,
            quizFacil: state.quizFacil,
            quizDificil: state.quizDificil,
            tarjetas: state.tarjetas,
            simulacro: state.simulacro,
            hojaExpres: state.hojaExpres,
            tiempoEntrega: state.tiempoEntrega,
            examDate: state.examDate,
            acceptedTerms: true,
            acceptedTermsAt: new Date().toISOString()
          };

          fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          })
            .then(function (res) { return res.json(); })
            .then(function (data) {
              if (!data || !data.ok || !data.payment_request_url) {
                throw new Error((data && data.error) || 'No se recibió el enlace de pago de Clip.');
              }
              payBtn.textContent = 'Redirigiendo a Clip...';
              payMsg.textContent = 'Folio ' + (data.folio || '') + ' generado. Completa tu pago en Clip para subir tus apuntes.';
              window.EncardomyCheckoutOverlay.redirect(data.payment_request_url, data.folio);
            })
            .catch(function (err) {
              window.EncardomyCheckoutOverlay.hide();
              payBtn.disabled = false;
              payBtn.textContent = originalLabel;
              payMsg.textContent = 'Hubo un problema al conectar con Clip: ' + err.message + '. Intenta de nuevo o escríbenos por WhatsApp.';
            });
        });
      }
    });

    /* URL única del Google Apps Script Web App (pegar aquí al publicar el script) */
    window.ENCARDOMY_CHECKOUT_API_URL = 'https://script.google.com/macros/s/AKfycbyTdVQaGMyhG0E31ImfT6PouqKtgCvAGVOiDNexZXu1KurHVtENP2OrhTdLtiu7gJVPAQ/exec';

    /* Página de confirmación post-pago universal en 2 pasos (gracias.html) */
    document.querySelectorAll('[data-thx-root]').forEach(function (root) {
      var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
      var WA_BASE = 'https://wa.me/' + (window.ENCARDOMY_WA_PEDIDOS || '525571985641');

      var badgeEl = root.querySelector('[data-thx-badge]');
      var titleEl = root.querySelector('[data-thx-title]');
      var leadEl = root.querySelector('[data-thx-lead]');
      var summaryWrap = root.querySelector('[data-thx-summary]');
      var folioEl = root.querySelector('[data-thx-folio]');
      var folioLockEl = root.querySelector('[data-thx-folio-lock]');
      var listEl = root.querySelector('[data-thx-list]');
      var formEl = root.querySelector('[data-thx-form]');
      var step1El = root.querySelector('[data-thx-step="1"]');
      var step2El = root.querySelector('[data-thx-step="2"]');
      var pill1El = root.querySelector('[data-thx-pill="1"]');
      var pill2El = root.querySelector('[data-thx-pill="2"]');
      var nameWrap = root.querySelector('[data-thx-name-wrap]');
      var nameInput = root.querySelector('[data-thx-name-input]');
      var topicInput = root.querySelector('[data-thx-topic-input]');
      var step1Err = root.querySelector('[data-thx-step1-err]');
      var nextBtn = root.querySelector('[data-thx-next]');
      var prevBtn = root.querySelector('[data-thx-prev]');
      var driveInput = root.querySelector('[data-thx-drive-input]');
      var driveLabel = root.querySelector('[data-thx-drive-label]');
      var driveHint = root.querySelector('[data-thx-drive-hint]');
      var calWrap = root.querySelector('[data-thx-cal-wrap]');
      var calFrameBox = root.querySelector('[data-thx-cal-frame-box]');
      var calFrame = root.querySelector('[data-thx-cal-frame]');
      var calFallback = root.querySelector('[data-thx-cal-fallback]');
      var calLimitEl = root.querySelector('[data-thx-cal-limit]');
      var calFolioEl = root.querySelector('[data-thx-cal-folio]');
      var calCheck = root.querySelector('[data-thx-cal-check]');
      var copyFolioBtns = root.querySelectorAll('[data-thx-copy-folio]');
      var submitBtn = root.querySelector('[data-thx-submit]');
      var feedbackEl = root.querySelector('[data-thx-feedback]');
      var waDirectEl = root.querySelector('[data-thx-wa-direct]');
      var backBtn = root.querySelector('[data-thx-back]');

      var params = new URLSearchParams(window.location.search);
      var folio = (params.get('folio') || '').trim();
      var currentOrder = null;
      var clipHasName = false;
      var isAsesoriaOrder = false;
      var isVoyPorTiOrder = false;

      function detectProductLabel(order) {
        if (!order) return 'Servicio Encardomy';
        if (order.producto && String(order.producto).trim()) return String(order.producto).trim();
        var est = String(order.estilo || '').toLowerCase();
        if (est.indexOf('exámenes') !== -1 || est.indexOf('examenes') !== -1 || est.indexOf('examen') !== -1) {
          return 'Preparación para exámenes';
        }
        if (est.indexOf('asesor') !== -1) return 'Asesoría 1 a 1';
        if (est.indexOf('voy por ti') !== -1) return 'Voy por ti';
        if (est.indexOf('curso') !== -1) return 'Curso Encardomy';
        return 'Presentación electrónica';
      }

      function getCustomerName() {
        if (clipHasName && currentOrder && currentOrder.clienteNombre) {
          return String(currentOrder.clienteNombre).trim();
        }
        return nameInput ? nameInput.value.trim() : '';
      }

      function getTopic() {
        return topicInput ? topicInput.value.trim() : '';
      }

      copyFolioBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var textToCopy = (currentOrder && currentOrder.folio) ? currentOrder.folio : folio;
          if (!textToCopy) return;
          var prevText = btn.textContent;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy).catch(function () {});
          }
          btn.textContent = '¡Folio copiado!';
          setTimeout(function () { btn.textContent = prevText; }, 1800);
        });
      });

      function buildWaUrl(driveUrl) {
        var prod = detectProductLabel(currentOrder);
        var nombre = getCustomerName();
        var tema = getTopic();
        var activeFolio = (currentOrder && currentOrder.folio) ? currentOrder.folio : folio;

        var lines = ['Hola, acabo de completar mi pago en Encardomy.'];
        if (nombre) lines.push('Nombre: ' + nombre);
        lines.push('Producto: ' + prod);
        if (isAsesoriaOrder && currentOrder) {
          var sesCount = parseInt(currentOrder.sesiones || currentOrder.integrantes, 10) || 1;
          var durMin = currentOrder.duracion || (String(currentOrder.estilo || '').indexOf('45') !== -1 ? 45 : 30);
          lines.push('Sesiones pagadas: ' + sesCount + (sesCount === 1 ? ' sesión' : ' sesiones') + ' de ' + durMin + ' min');
        }
        if (isVoyPorTiOrder && currentOrder) {
          if (currentOrder.lugar) lines.push('Lugar: ' + currentOrder.lugar + (currentOrder.alcaldia ? ' (' + currentOrder.alcaldia + ')' : ''));
          if (currentOrder.direccion) lines.push('Dirección: ' + currentOrder.direccion);
          if (currentOrder.fechaEvento) lines.push('Fecha y hora: ' + currentOrder.fechaEvento);
        }
        if (activeFolio) lines.push('Folio: ' + activeFolio);
        if (currentOrder && currentOrder.recibo) lines.push('Recibo Clip: ' + currentOrder.recibo);
        if (tema) lines.push('Tema / Materia: ' + tema);
        if (isAsesoriaOrder) {
          lines.push('Agenda: Ya aparté mi(s) horario(s) en el calendario privado.');
          if (driveUrl && /^https?:\/\//i.test(driveUrl)) {
            lines.push('Enlace de mi presentación (Drive): ' + driveUrl);
          }
        } else if (driveUrl) {
          lines.push('Enlace de Google Drive: ' + driveUrl);
        } else {
          lines.push('Material: Estoy subiendo mis archivos a Google Drive, en un momento te paso el enlace.');
        }
        return WA_BASE + '?text=' + encodeURIComponent(lines.join('\n'));
      }

      function goToStep(stepNum) {
        var isTwo = stepNum === 2;
        if (step1El) step1El.hidden = isTwo;
        if (step2El) step2El.hidden = !isTwo;
        if (pill1El) {
          pill1El.classList.toggle('is-active', !isTwo);
          pill1El.classList.toggle('is-done', isTwo);
        }
        if (pill2El) {
          pill2El.classList.toggle('is-active', isTwo);
        }
        if (isTwo && waDirectEl) {
          waDirectEl.setAttribute('href', buildWaUrl(''));
        }
      }

      function redirectPaymentNotFound(motivo) {
        var qs = motivo ? '?motivo=' + encodeURIComponent(motivo) : '';
        window.location.replace(toCleanHref('pago-no-encontrado.html') + qs);
      }

      function renderOrder(order) {
        currentOrder = order;
        var verifiedFolio = order.folio || folio;
        var prodLabel = detectProductLabel(order);
        isAsesoriaOrder = prodLabel === 'Asesoría 1 a 1';
        isVoyPorTiOrder = prodLabel === 'Voy por ti';

        if (!order.paid) {
          redirectPaymentNotFound('pendiente');
          return;
        }

        if (folioEl) folioEl.textContent = verifiedFolio;
        if (folioLockEl) folioLockEl.textContent = verifiedFolio;
        if (calFolioEl) calFolioEl.textContent = verifiedFolio;
        if (summaryWrap) summaryWrap.hidden = false;

        if (listEl) {
          var extraRows = '';
          if (isAsesoriaOrder) {
            var sesCount = parseInt(order.sesiones || order.integrantes, 10) || 1;
            var durMin = order.duracion || (String(order.estilo || '').indexOf('45') !== -1 ? 45 : 30);
            extraRows =
              '<li><span>Duración</span><strong>' + durMin + ' minutos por sesión</strong></li>' +
              '<li><span>Sesiones pagadas</span><strong>' + sesCount + (sesCount === 1 ? ' sesión' : ' sesiones') + '</strong></li>';
          } else if (isVoyPorTiOrder) {
            extraRows =
              (order.lugar ? '<li><span>Lugar</span><strong>' + order.lugar + '</strong></li>' : '') +
              (order.alcaldia ? '<li><span>Alcaldía</span><strong>' + order.alcaldia + '</strong></li>' : '') +
              (order.direccion ? '<li><span>Dirección</span><strong>' + order.direccion + '</strong></li>' : '') +
              (order.fechaEvento ? '<li><span>Fecha y hora</span><strong>' + order.fechaEvento + '</strong></li>' : '') +
              (order.costoEntrada !== undefined ? '<li><span>Entrada general</span><strong>$' + Number(order.costoEntrada || 0).toFixed(2) + ' MXN</strong></li>' : '') +
              '<li><span>Tarifa servicio Voy por ti</span><strong>$357.84 MXN</strong></li>';
          }
          listEl.innerHTML =
            '<li><span>Producto</span><strong>' + prodLabel + '</strong></li>' +
            extraRows +
            '<li><span>Estado</span><strong>' + (order.estado || 'PAGADO') + '</strong></li>' +
            (order.recibo ? '<li><span>Recibo Clip</span><strong>' + order.recibo + '</strong></li>' : '') +
            '<li><span>Total pagado</span><strong>$' + Number(order.total || 0).toFixed(2) + ' MXN</strong></li>';
        }

        if (badgeEl) {
          badgeEl.textContent = 'Pago confirmado en Clip';
          badgeEl.classList.add('is-paid');
        }

        /* Seguridad: bloqueo de un solo uso por folio */
        if (order.driveUrl && String(order.driveUrl).trim()) {
          if (formEl) formEl.hidden = true;
          if (backBtn) backBtn.hidden = false;
          if (titleEl) titleEl.textContent = isAsesoriaOrder ? 'Asesoría ya confirmada' : 'Pedido ya registrado';
          if (leadEl) {
            leadEl.textContent = isAsesoriaOrder
              ? 'Este folio ya desbloqueó el calendario y confirmó su cita anteriormente. Por seguridad, cada folio es de un solo uso. Si necesitas reagendar, escríbenos por WhatsApp con tu folio.'
              : 'Este folio ya envió sus datos y enlace de Google Drive anteriormente. Por seguridad, cada confirmación es de un solo uso. Si ya enviaste tu mensaje por WhatsApp, una persona real te responderá muy pronto.';
          }
          return;
        }

        /* Si Clip ya pasó el nombre del cliente, no se lo volvemos a preguntar */
        if (order.clienteNombre && String(order.clienteNombre).trim()) {
          clipHasName = true;
          if (nameInput) {
            nameInput.value = String(order.clienteNombre).trim();
            nameInput.required = false;
          }
          if (nameWrap) nameWrap.hidden = true;
        } else {
          clipHasName = false;
          if (nameWrap) nameWrap.hidden = false;
          if (nameInput) {
            nameInput.required = true;
            if (!nameInput.value.trim() && window.ENCARDOMY_USER && window.ENCARDOMY_USER.fullName) {
              nameInput.value = window.ENCARDOMY_USER.fullName;
            }
          }
        }

        if (isAsesoriaOrder) {
          var paidSes = parseInt(order.sesiones || order.integrantes, 10) || 1;
          if (pill2El) pill2El.textContent = '2. Agenda y WhatsApp';
          if (calWrap) calWrap.hidden = false;
          if (calLimitEl) calLimitEl.textContent = paidSes + (paidSes === 1 ? ' sesión' : ' sesiones');
          if (order.calendarUrl && /^https:\/\/calendar\.google\.com\//i.test(order.calendarUrl)) {
            if (calFrame) calFrame.setAttribute('src', order.calendarUrl);
            if (calFrameBox) calFrameBox.hidden = false;
            if (calFallback) calFallback.hidden = true;
          } else {
            if (calFrameBox) calFrameBox.hidden = true;
            if (calFallback) calFallback.hidden = false;
          }
          if (driveInput) driveInput.required = false;
          if (driveLabel) driveLabel.textContent = 'Enlace de Google Drive con tu presentación (opcional)';
          if (driveHint) driveHint.textContent = 'Si ya tienes tu archivo en Drive puedes pegarlo aquí para que Diego lo revise antes; si no, compártelo en pantalla durante la videollamada.';
          if (submitBtn) submitBtn.textContent = 'Confirmar cita y abrir WhatsApp';
          if (waDirectEl) waDirectEl.hidden = true;
        } else if (isVoyPorTiOrder) {
          if (calWrap) calWrap.hidden = true;
          if (pill2El) pill2El.textContent = '2. Indicaciones y WhatsApp';
          if (driveInput) driveInput.required = false;
          if (driveLabel) driveLabel.textContent = 'Enlace de Google Drive con rúbrica o guía de tu profe (opcional)';
          if (driveHint) driveHint.textContent = 'Tu visita ya quedó agendada en nuestro calendario. Si tu profesor pidió preguntas específicas o rúbrica, pega aquí tu enlace de Drive; si no, déjalo vacío y continúa a WhatsApp.';
          if (submitBtn) submitBtn.textContent = 'Confirmar visita y abrir WhatsApp';
          if (waDirectEl) waDirectEl.hidden = false;
        } else {
          if (calWrap) calWrap.hidden = true;
          if (driveInput) driveInput.required = true;
          if (waDirectEl) waDirectEl.hidden = false;
        }

        if (titleEl) titleEl.textContent = '¡Pago confirmado!';
        if (leadEl) {
          leadEl.textContent = isAsesoriaOrder
            ? 'Ya recibimos tu pago por Asesoría 1 a 1. Confirma tu tema, aparta tu horario en el calendario privado y avísanos por WhatsApp.'
            : 'Ya recibimos tu pago por ' + prodLabel + '. Completa estos 2 pasos rápidos para enviarnos tu material y conectarte con una persona real por WhatsApp.';
        }
        if (formEl) formEl.hidden = false;
        if (backBtn) backBtn.hidden = true;
        goToStep(1);
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (step1Err) step1Err.textContent = '';
          if (!clipHasName && !getCustomerName()) {
            if (step1Err) step1Err.textContent = 'Por favor escribe tu nombre para poder identificarte en WhatsApp.';
            if (nameInput) nameInput.focus();
            return;
          }
          if (!getTopic()) {
            if (step1Err) step1Err.textContent = 'Por favor escribe el tema o materia de tu pedido.';
            if (topicInput) topicInput.focus();
            return;
          }
          goToStep(2);
          if (driveInput) driveInput.focus();
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          goToStep(1);
        });
      }

      if (folio && apiUrl) {
        fetch(apiUrl + '?action=confirm&folio=' + encodeURIComponent(folio))
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res && res.ok) {
              renderOrder(res);
            } else {
              redirectPaymentNotFound('invalido');
            }
          })
          .catch(function () {
            redirectPaymentNotFound('error');
          });
      } else {
        redirectPaymentNotFound('sin-folio');
      }

      if (formEl && driveInput) {
        formEl.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!currentOrder || !currentOrder.paid) return;
          var url = driveInput.value.trim();
          var nombre = getCustomerName();
          var tema = getTopic();

          if (isAsesoriaOrder) {
            if (calCheck && !calCheck.checked) {
              if (feedbackEl) feedbackEl.textContent = 'Marca la casilla confirmando que ya apartaste tu(s) horario(s) en el calendario antes de continuar.';
              calCheck.focus();
              return;
            }
            if (url && !/^https?:\/\//i.test(url)) {
              if (feedbackEl) feedbackEl.textContent = 'Si pegas un enlace de Drive, debe empezar con https:// (o déjalo vacío).';
              driveInput.focus();
              return;
            }
          } else if (isVoyPorTiOrder) {
            if (url && !/^https?:\/\//i.test(url)) {
              if (feedbackEl) feedbackEl.textContent = 'Si pegas un enlace de Drive, debe empezar con https:// (o déjalo vacío).';
              driveInput.focus();
              return;
            }
          } else if (!url || !/^https?:\/\//i.test(url)) {
            if (feedbackEl) feedbackEl.textContent = 'Pega un enlace válido que empiece con https:// (por ejemplo de Google Drive).';
            driveInput.focus();
            return;
          }

          var defaultBtnText = isAsesoriaOrder ? 'Confirmar cita y abrir WhatsApp' : 'Guardar y enviar a WhatsApp';
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Guardando y abriendo WhatsApp...';
          }
          if (feedbackEl) {
            feedbackEl.textContent = isAsesoriaOrder
              ? 'Registrando tu confirmación con el folio ' + (currentOrder.folio || folio) + '...'
              : 'Registrando tu material con el folio ' + (currentOrder.folio || folio) + '...';
          }

          var finalDrivePayload = url || (isAsesoriaOrder ? 'Cita agendada en Google Calendar' : (isVoyPorTiOrder ? 'Sin enlace Drive (visita agendada)' : ''));

          fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'save_drive',
              folio: currentOrder.folio || folio,
              driveUrl: finalDrivePayload,
              clienteNombre: nombre,
              tema: tema
            })
          })
            .then(function (r) { return r.json(); })
            .then(function (res) {
              if (res && res.ok) {
                if (feedbackEl) feedbackEl.textContent = '¡Listo! Abriendo WhatsApp para que una persona real continúe con tu pedido...';
                if (formEl) formEl.hidden = true;
                window.location.href = buildWaUrl(url);
              } else {
                if (submitBtn) {
                  submitBtn.disabled = false;
                  submitBtn.textContent = defaultBtnText;
                }
                if (feedbackEl) {
                  feedbackEl.textContent = (res && res.error) || 'No se pudo guardar tu información.';
                }
              }
            })
            .catch(function () {
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = defaultBtnText;
              }
              if (feedbackEl) feedbackEl.textContent = 'Error de conexión. Intenta de nuevo o usa el enlace directo de WhatsApp.';
            });
        });
      }
    });

    /* Planes de Asesorías 1 a 1 con selector de sesiones y cobro directo en Clip (asesoria.html) */
    var aseCards = document.querySelectorAll('[data-ase-card]');
    if (aseCards.length) {
      var ASE_STORAGE_KEY = 'encardomy_cfg_asesoria_v1';
      var savedAseMap = {};
      try {
        var rawAse = window.sessionStorage.getItem(ASE_STORAGE_KEY);
        if (rawAse) savedAseMap = JSON.parse(rawAse) || {};
      } catch (e) {}

      function saveAseMap() {
        try {
          window.sessionStorage.setItem(ASE_STORAGE_KEY, JSON.stringify(savedAseMap));
        } catch (e) {}
      }

      if (window.EncardomyClipSession) {
        var aseContainer = document.querySelector('.ase-plans-inner') || aseCards[0].parentNode;
        var firstAsePay = aseCards[0].querySelector('[data-ase-pay]');
        window.EncardomyClipSession.mountReturnBanner(aseContainer, firstAsePay);
      }

      aseCards.forEach(function (card) {
        var duration = parseInt(card.getAttribute('data-ase-card'), 10) === 45 ? 45 : 30;
        var unitPrice = parseFloat(card.getAttribute('data-ase-unit')) || (duration === 45 ? 94.47 : 86.43);
        var MAX_SESSIONS = 10;
        var savedCount = parseInt(savedAseMap[String(duration)], 10);
        var sessions = (isFinite(savedCount) && savedCount >= 1 && savedCount <= MAX_SESSIONS) ? savedCount : 1;

        var decBtn = card.querySelector('[data-ase-dec]');
        var incBtn = card.querySelector('[data-ase-inc]');
        var qtyEl = card.querySelector('[data-ase-qty]');
        var unitNoteEl = card.querySelector('[data-ase-unit-note]');
        var totalEl = card.querySelector('[data-ase-total]');
        var payBtn = card.querySelector('[data-ase-pay]');
        var msgEl = card.querySelector('[data-ase-msg]');

        function fmtMXN(n) {
          return '$' + n.toFixed(2) + ' MXN';
        }

        function renderCard() {
          var total = Math.round(unitPrice * sessions * 100) / 100;
          if (qtyEl) qtyEl.textContent = String(sessions);
          if (decBtn) decBtn.disabled = sessions <= 1;
          if (incBtn) incBtn.disabled = sessions >= MAX_SESSIONS;
          if (unitNoteEl) {
            unitNoteEl.textContent = sessions + (sessions === 1 ? ' sesión' : ' sesiones') + ' × ' + fmtMXN(unitPrice);
          }
          if (totalEl) totalEl.textContent = fmtMXN(total);
          savedAseMap[String(duration)] = sessions;
          saveAseMap();
        }

        if (decBtn) {
          decBtn.addEventListener('click', function () {
            if (sessions > 1) {
              sessions -= 1;
              renderCard();
            }
          });
        }

        if (incBtn) {
          incBtn.addEventListener('click', function () {
            if (sessions < MAX_SESSIONS) {
              sessions += 1;
              renderCard();
            }
          });
        }

        renderCard();

        if (payBtn) {
          payBtn.addEventListener('click', function () {
            if (!requireLegalConsent(card, msgEl)) return;
            var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
            if (!apiUrl) {
              if (msgEl) msgEl.textContent = 'Falta configurar ENCARDOMY_CHECKOUT_API_URL para abrir Clip.';
              return;
            }

            var originalLabel = payBtn.textContent;
            var asePrice = fmtMXN(Math.round(unitPrice * sessions * 100) / 100);
            savedAseMap[String(duration)] = sessions;
            saveAseMap();
            if (window.EncardomyClipSession) {
              window.EncardomyClipSession.save({
                route: 'cotizar-asesoria',
                label: 'Asesoría 1 a 1 (' + duration + ' min)',
                total: asePrice
              });
            }
            payBtn.disabled = true;
            payBtn.textContent = 'Conectando con Clip...';
            if (msgEl) msgEl.textContent = 'Reservando folio para ' + sessions + (sessions === 1 ? ' sesión' : ' sesiones') + ' de ' + duration + ' min...';

            window.EncardomyCheckoutOverlay.show({
              price: asePrice,
              step1: 'Preparando tu reserva de Asesoría 1 a 1',
              onReset: function () {
                payBtn.disabled = false;
                payBtn.textContent = originalLabel;
              }
            });

            fetch(apiUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({
                product: 'asesoria',
                duration: duration,
                sessions: sessions,
                acceptedTerms: true,
                acceptedTermsAt: new Date().toISOString()
              })
            })
              .then(function (r) { return r.json(); })
              .then(function (data) {
                if (!data || !data.ok || !data.payment_request_url) {
                  throw new Error((data && data.error) || 'No se recibió el enlace de pago de Clip.');
                }
                payBtn.textContent = 'Redirigiendo a Clip...';
                if (msgEl) msgEl.textContent = 'Folio ' + (data.folio || '') + ' listo. Al completar tu pago se abrirá tu calendario privado.';
                window.EncardomyCheckoutOverlay.redirect(data.payment_request_url, data.folio);
              })
              .catch(function (err) {
                window.EncardomyCheckoutOverlay.hide();
                payBtn.disabled = false;
                payBtn.textContent = originalLabel;
                if (msgEl) msgEl.textContent = 'Hubo un problema al conectar con Clip: ' + err.message + '. Intenta de nuevo o escríbenos por WhatsApp.';
              });
          });
        }
      });
    }

    /* Botón flotante compacto y cerrable de dudas por WhatsApp */
    (function initWaFloat() {
      var pathLower = (window.location.pathname || '').toLowerCase();
      var isHiddenPage =
        /(?:^|\/)(?:admin|aula|cursos|catalogo-cursos|acceso)(?:\.html)?$/.test(pathLower) ||
        pathLower.indexOf('admin.html') !== -1 ||
        pathLower.indexOf('aula.html') !== -1 ||
        pathLower.indexOf('cursos.html') !== -1 ||
        pathLower.indexOf('catalogo-cursos.html') !== -1 ||
        pathLower.indexOf('acceso.html') !== -1;
      if (
        isHiddenPage ||
        document.getElementById('adm-app') ||
        document.querySelector('[data-cursos-aula]') ||
        document.querySelector('[data-cursos-catalog]') ||
        document.querySelector('[data-cursos-auth]') ||
        document.querySelector('[data-thx-root]') ||
        document.querySelector('[data-pay-err-root]') ||
        document.getElementById('dev-pay-form')
      ) return;
      try {
        if (window.sessionStorage.getItem('encardomy_wa_float_hidden') === '1') return;
      } catch (e) {}

      var wrap = document.createElement('div');
      wrap.className = 'wa-float';
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', 'Dudas por WhatsApp');
      wrap.innerHTML =
        '<a href="' + WA_DUDAS_URL + '" class="wa-float-btn" data-wa-direct="true" target="_blank" rel="noopener noreferrer" aria-label="Resolver dudas por WhatsApp">' +
        '  <svg class="wa-float-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>' +
        '  <span>¿Dudas?</span>' +
        '</a>' +
        '<button type="button" class="wa-float-close" aria-label="Ocultar botón de dudas" title="Ocultar">×</button>';

      var closeBtn = wrap.querySelector('.wa-float-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          wrap.remove();
          try {
            window.sessionStorage.setItem('encardomy_wa_float_hidden', '1');
          } catch (e) {}
        });
      }

      document.body.appendChild(wrap);
    })();

    /* Ajuste de rutas relativas del buscador superior cuando se navega dentro de /blog/ */
    var rootPrefix = (document.body && document.body.getAttribute('data-root-prefix')) || '';
    if (rootPrefix) {
      CATALOG.forEach(function (it) {
        if (it.href && it.href.indexOf('http') !== 0 && it.href.indexOf(rootPrefix) !== 0) {
          it.href = rootPrefix + it.href;
        }
      });
    }

    /* Buscador instantáneo y filtros por categoría del Blog (blog.html) */
    var blogRoot = document.querySelector('[data-blog-catalog]');
    if (blogRoot) {
      var blogInput = blogRoot.querySelector('#blog-search-input');
      var blogPills = Array.prototype.slice.call(blogRoot.querySelectorAll('[data-blog-filter]'));
      var blogCards = Array.prototype.slice.call(blogRoot.querySelectorAll('[data-blog-card]'));
      var blogCount = blogRoot.querySelector('[data-blog-count]');
      var blogEmpty = blogRoot.querySelector('[data-blog-empty]');
      var blogReset = blogRoot.querySelector('[data-blog-reset]');
      var currentBlogCat = 'Todos';

      function filterBlogCatalog() {
        var rawQuery = blogInput ? blogInput.value.trim() : '';
        var normQuery = normalizeText(rawQuery);
        var tokens = normQuery ? normQuery.split(' ').filter(Boolean) : [];
        var visible = 0;

        blogCards.forEach(function (card) {
          var cat = card.getAttribute('data-blog-cat') || '';
          var blob = normalizeText(card.getAttribute('data-blog-search') || '');
          var catOk = currentBlogCat === 'Todos' || cat === currentBlogCat;
          var searchOk = !tokens.length || tokens.every(function (t) { return blob.indexOf(t) !== -1; });
          var show = catOk && searchOk;
          card.hidden = !show;
          if (show) visible += 1;
        });

        if (blogCount) {
          var suffix = currentBlogCat === 'Todos' ? '' : ' en ' + currentBlogCat;
          blogCount.textContent = 'Mostrando ' + visible + ' de ' + blogCards.length + ' artículos' + suffix;
        }
        if (blogEmpty) {
          blogEmpty.hidden = visible > 0;
        }
      }

      blogPills.forEach(function (pill) {
        pill.addEventListener('click', function () {
          blogPills.forEach(function (p) { p.classList.remove('is-active'); });
          pill.classList.add('is-active');
          currentBlogCat = pill.getAttribute('data-blog-filter') || 'Todos';
          filterBlogCatalog();
        });
      });

      if (blogInput) {
        blogInput.addEventListener('input', filterBlogCatalog);
      }

      if (blogReset) {
        blogReset.addEventListener('click', function () {
          if (blogInput) blogInput.value = '';
          currentBlogCat = 'Todos';
          blogPills.forEach(function (p) {
            p.classList.toggle('is-active', p.getAttribute('data-blog-filter') === 'Todos');
          });
          filterBlogCatalog();
        });
      }
    }

    /* === VOY POR TI — COTIZADOR INTERACTIVO Y ZONA DE ESTUDIO === */
    document.querySelectorAll('[data-vpt-root]').forEach(function (root) {
      var VPT_STORAGE_KEY = 'encardomy_cfg_vpt_v1';
      var SERVICE_FEE = 357.84;
      var PRIMARY_ALCALDIAS = {
        'Cuauhtémoc': true,
        'Benito Juárez': true,
        'Miguel Hidalgo': true,
        'Venustiano Carranza': true
      };
      var EXCLUDED_SOUTH = {
        'Iztapalapa': true,
        'Xochimilco': true,
        'Tlalpan': true,
        'Coyoacán': true,
        'Milpa Alta': true,
        'Tláhuac': true,
        'La Magdalena Contreras': true,
        'Álvaro Obregón': true
      };
      /* Referencia interna de distancia en transporte público (CDMX centro) */
      var TRANSIT_REF = { lat: 19.4193, lng: -99.1553 };
      var MAX_DIRECT_KM = 12.5;

      var typeBtns = Array.prototype.slice.call(root.querySelectorAll('[data-vpt-type]'));
      var walkBtns = Array.prototype.slice.call(root.querySelectorAll('[data-vpt-walk]'));
      var venueInput = root.querySelector('[data-vpt-venue]');
      var alcaldiaSelect = root.querySelector('[data-vpt-alcaldia]');
      var addressInput = root.querySelector('[data-vpt-address]');
      var stationInput = root.querySelector('[data-vpt-station]');
      var dateInput = root.querySelector('[data-vpt-date]');
      var timeInput = root.querySelector('[data-vpt-time]');
      var checkBtn = root.querySelector('[data-vpt-check]');
      var checkMsg = root.querySelector('[data-vpt-check-msg]');
      var liveZoneEl = root.querySelector('[data-vpt-live-zone]');

      var approvedBox = root.querySelector('[data-vpt-approved]');
      var studyBox = root.querySelector('[data-vpt-study]');
      var studyReasonEl = root.querySelector('[data-vpt-study-reason]');
      var studyWaBtn = root.querySelector('[data-vpt-study-wa]');

      var ticketInput = root.querySelector('[data-vpt-ticket]');
      var payBtn = root.querySelector('[data-vpt-pay]');
      var payMsg = root.querySelector('[data-vpt-pay-msg]');

      var sumStatusEl = root.querySelector('[data-vpt-sum-status]');
      var sumTypeEl = root.querySelector('[data-vpt-sum-type]');
      var sumVenueEl = root.querySelector('[data-vpt-sum-venue]');
      var sumAlcaldiaEl = root.querySelector('[data-vpt-sum-alcaldia]');
      var sumDateEl = root.querySelector('[data-vpt-sum-date]');
      var sumTicketEl = root.querySelector('[data-vpt-sum-ticket]');
      var sumTotalEl = root.querySelector('[data-vpt-sum-total]');
      var topPriceEl = document.querySelector('[data-vpt-top-price]');

      var state = {
        eventType: 'Teatro',
        walkOk: true,
        zoneStatus: 'pending',
        studyReason: ''
      };

      function saveVptSession() {
        try {
          window.sessionStorage.setItem(VPT_STORAGE_KEY, JSON.stringify({
            eventType: state.eventType,
            walkOk: state.walkOk,
            venue: venueInput ? venueInput.value : '',
            alcaldia: alcaldiaSelect ? alcaldiaSelect.value : '',
            address: addressInput ? addressInput.value : '',
            station: stationInput ? stationInput.value : '',
            date: dateInput ? dateInput.value : '',
            time: timeInput ? timeInput.value : '',
            ticket: ticketInput ? ticketInput.value : ''
          }));
        } catch (e) {}
      }

      /* Fecha mínima = hoy */
      if (dateInput) {
        var today = new Date();
        var yyyy = today.getFullYear();
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var dd = String(today.getDate()).padStart(2, '0');
        dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
      }

      function fmtMXN(n) {
        return '$' + Number(n || 0).toFixed(2) + ' MXN';
      }

      function haversineKm(lat1, lng1, lat2, lng2) {
        var R = 6371;
        var dLat = (lat2 - lat1) * Math.PI / 180;
        var dLng = (lng2 - lng1) * Math.PI / 180;
        var a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      }

      function getTicketCost() {
        if (!ticketInput) return 0;
        var raw = String(ticketInput.value || '').trim();
        if (raw === '') return null;
        var n = parseFloat(raw);
        if (!isFinite(n) || n < 0) return null;
        return Math.round(n * 100) / 100;
      }

      function syncSummary() {
        var venue = venueInput ? venueInput.value.trim() : '';
        var alc = alcaldiaSelect ? alcaldiaSelect.value : '';
        var dt = dateInput ? dateInput.value : '';
        var tm = timeInput ? timeInput.value : '';
        var ticket = getTicketCost();

        if (sumTypeEl) sumTypeEl.textContent = state.eventType;
        if (sumVenueEl) sumVenueEl.textContent = venue || 'Por definir';
        if (sumAlcaldiaEl) sumAlcaldiaEl.textContent = alc || 'Por seleccionar';
        if (sumDateEl) sumDateEl.textContent = dt ? (dt + (tm ? ' · ' + tm : '')) : 'Por definir';

        if (state.zoneStatus === 'approved') {
          if (sumStatusEl) sumStatusEl.textContent = 'Cobertura directa aprobada';
          var validTicket = ticket !== null ? ticket : 0;
          var total = Math.round((SERVICE_FEE + validTicket) * 100) / 100;
          if (sumTicketEl) sumTicketEl.textContent = ticket !== null ? fmtMXN(validTicket) : 'Ingresa el costo';
          if (sumTotalEl) sumTotalEl.textContent = fmtMXN(total);
          if (topPriceEl) topPriceEl.textContent = fmtMXN(total);
          if (payBtn) payBtn.textContent = 'Pagar con Clip (' + fmtMXN(total) + ')';
        } else if (state.zoneStatus === 'study') {
          if (sumStatusEl) sumStatusEl.textContent = 'Zona de estudio (revisión por WhatsApp)';
          if (sumTicketEl) sumTicketEl.textContent = 'A cotizar con asesor';
          if (sumTotalEl) sumTotalEl.textContent = 'Pendiente de revisión';
          if (topPriceEl) topPriceEl.textContent = 'Zona de estudio';
        } else {
          if (sumStatusEl) sumStatusEl.textContent = 'Verifica tu zona para cotizar';
          if (sumTicketEl) sumTicketEl.textContent = 'Se pregunta al aprobar zona';
          if (sumTotalEl) sumTotalEl.textContent = 'Desde ' + fmtMXN(SERVICE_FEE) + ' + entrada';
          if (topPriceEl) topPriceEl.textContent = fmtMXN(SERVICE_FEE) + ' + entrada';
        }
      }

      function buildStudyWaUrl(reason) {
        var venue = venueInput ? venueInput.value.trim() : '';
        var alc = alcaldiaSelect ? alcaldiaSelect.value : '';
        var addr = addressInput ? addressInput.value.trim() : '';
        var st = stationInput ? stationInput.value.trim() : '';
        var dt = dateInput ? dateInput.value : '';
        var tm = timeInput ? timeInput.value : '';

        var lines = [
          'Hola, quiero cotizar *Voy por ti* en *ZONA DE ESTUDIO*:',
          '• Tipo de evento: ' + state.eventType,
          '• Lugar: ' + (venue || 'No especificado'),
          '• Alcaldía: ' + (alc || 'No especificada'),
          '• Dirección: ' + (addr || 'No especificada'),
          '• Estación cercana: ' + (st || 'No especificada'),
          '• Caminata desde estación: ' + (state.walkOk ? 'Menos de 10 minutos' : 'Más de 10 minutos'),
          '• Fecha y hora: ' + (dt || 'Por definir') + (tm ? ' a las ' + tm : ''),
          '• Motivo de revisión: ' + reason,
          '',
          '¿Me pueden confirmar si es viable para recibir el link de pago?'
        ];
        return WA_DUDAS_URL + '?text=' + encodeURIComponent(lines.join('\n'));
      }

      function showApproved() {
        state.zoneStatus = 'approved';
        state.studyReason = '';
        if (approvedBox) approvedBox.hidden = false;
        if (studyBox) studyBox.hidden = true;
        if (checkMsg) checkMsg.textContent = '';
        syncSummary();
        if (ticketInput) ticketInput.focus();
      }

      function showStudyZone(reason) {
        state.zoneStatus = 'study';
        state.studyReason = reason;
        if (approvedBox) approvedBox.hidden = true;
        if (studyBox) studyBox.hidden = false;
        if (studyReasonEl) studyReasonEl.textContent = reason;
        if (studyWaBtn) studyWaBtn.setAttribute('href', buildStudyWaUrl(reason));
        if (checkMsg) checkMsg.textContent = '';
        syncSummary();
      }

      function resetZoneResult() {
        if (state.zoneStatus === 'pending') return;
        state.zoneStatus = 'pending';
        if (approvedBox) approvedBox.hidden = true;
        if (studyBox) studyBox.hidden = true;
        syncSummary();
      }

      function evaluateQuickZone() {
        var alc = alcaldiaSelect ? alcaldiaSelect.value : '';
        var quickReason = '';

        if (alc && EXCLUDED_SOUTH[alc]) {
          quickReason = 'La alcaldía ' + alc + ' no cuenta con cobertura automática (Iztapalapa, Xochimilco y zona sur pasan a revisión manual en Zona de estudio).';
        } else if (alc && !PRIMARY_ALCALDIAS[alc]) {
          quickReason = 'La alcaldía ' + alc + ' está fuera de nuestras 4 alcaldías de cobertura directa (Cuauhtémoc, Benito Juárez, Miguel Hidalgo y Venustiano Carranza) y requiere análisis manual.';
        } else if (!state.walkOk) {
          quickReason = 'El lugar queda a más de 10 minutos caminando del transporte público (Metro, Metrobús o Cablebús), por lo que requiere análisis en Zona de estudio.';
        }

        if (quickReason) {
          if (liveZoneEl) {
            liveZoneEl.hidden = false;
            liveZoneEl.className = 'vpt-live-zone is-study';
            liveZoneEl.textContent = 'Zona de estudio detectada: no necesitas llenar todo el formulario para saberlo. Puedes enviarlo directo por WhatsApp abajo (o completar los datos si prefieres).';
          }
          showStudyZone(quickReason);
          return;
        }

        resetZoneResult();
        if (liveZoneEl) {
          if (alc && PRIMARY_ALCALDIAS[alc]) {
            liveZoneEl.hidden = false;
            liveZoneEl.className = 'vpt-live-zone is-direct';
            liveZoneEl.textContent = 'Cobertura directa disponible en ' + alc + ' (a menos de 10 min del transporte). Completa los datos del evento para calcular el total.';
          } else {
            liveZoneEl.hidden = true;
            liveZoneEl.textContent = '';
          }
        }
      }

      typeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.eventType = btn.getAttribute('data-vpt-type') || 'Teatro';
          typeBtns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-selected', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          if (state.zoneStatus === 'study' && studyWaBtn) {
            studyWaBtn.setAttribute('href', buildStudyWaUrl(state.studyReason));
          }
          syncSummary();
          saveVptSession();
        });
      });

      walkBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.walkOk = btn.getAttribute('data-vpt-walk') === 'ok';
          walkBtns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-selected', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          evaluateQuickZone();
          saveVptSession();
        });
      });

      if (alcaldiaSelect) {
        alcaldiaSelect.addEventListener('change', function () {
          evaluateQuickZone();
          syncSummary();
          saveVptSession();
        });
      }

      [venueInput, addressInput, stationInput, dateInput, timeInput].forEach(function (el) {
        if (!el) return;
        var handleDetailChange = function () {
          if (state.zoneStatus === 'study') {
            if (studyWaBtn) studyWaBtn.setAttribute('href', buildStudyWaUrl(state.studyReason));
          } else {
            resetZoneResult();
          }
          syncSummary();
          saveVptSession();
        };
        el.addEventListener('input', handleDetailChange);
        el.addEventListener('change', handleDetailChange);
      });

      if (ticketInput) {
        ticketInput.addEventListener('input', function () {
          syncSummary();
          saveVptSession();
        });
      }

      function geocodeAndVerify(address, alcaldia, onDone) {
        var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var timer = setTimeout(function () {
          if (controller) controller.abort();
        }, 3500);

        var q = encodeURIComponent(address + ', ' + alcaldia + ', Ciudad de México, México');
        var url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=mx&q=' + q;

        fetch(url, {
          headers: { 'Accept': 'application/json' },
          signal: controller ? controller.signal : undefined
        })
          .then(function (r) { return r.json(); })
          .then(function (rows) {
            clearTimeout(timer);
            if (Array.isArray(rows) && rows.length && rows[0].lat && rows[0].lon) {
              var km = haversineKm(TRANSIT_REF.lat, TRANSIT_REF.lng, parseFloat(rows[0].lat), parseFloat(rows[0].lon));
              onDone(km);
            } else {
              onDone(null);
            }
          })
          .catch(function () {
            clearTimeout(timer);
            onDone(null);
          });
      }

      if (checkBtn) {
        checkBtn.addEventListener('click', function () {
          var venue = venueInput ? venueInput.value.trim() : '';
          var alc = alcaldiaSelect ? alcaldiaSelect.value : '';
          var addr = addressInput ? addressInput.value.trim() : '';
          var st = stationInput ? stationInput.value.trim() : '';
          var dt = dateInput ? dateInput.value : '';
          var tm = timeInput ? timeInput.value : '';

          if (!venue) {
            if (checkMsg) checkMsg.textContent = 'Escribe el nombre del teatro, museo o cine.';
            if (venueInput) venueInput.focus();
            return;
          }
          if (!alc) {
            if (checkMsg) checkMsg.textContent = 'Selecciona la alcaldía del lugar.';
            if (alcaldiaSelect) alcaldiaSelect.focus();
            return;
          }
          if (!addr || addr.length < 6) {
            if (checkMsg) checkMsg.textContent = 'Escribe la dirección completa (calle, número y colonia).';
            if (addressInput) addressInput.focus();
            return;
          }
          if (!st) {
            if (checkMsg) checkMsg.textContent = 'Indica la estación de Metro, Metrobús o Cablebús más cercana.';
            if (stationInput) stationInput.focus();
            return;
          }
          if (!dt || !tm) {
            if (checkMsg) checkMsg.textContent = 'Selecciona la fecha y hora del evento.';
            if (!dt && dateInput) dateInput.focus();
            else if (timeInput) timeInput.focus();
            return;
          }

          /* Regla 1: Alcaldías excluidas (Iztapalapa, Xochimilco y sur) o fuera de las 4 principales */
          if (EXCLUDED_SOUTH[alc]) {
            showStudyZone('La alcaldía ' + alc + ' no cuenta con cobertura automática (Iztapalapa, Xochimilco y zona sur pasan a revisión manual en Zona de estudio).');
            return;
          }
          if (!PRIMARY_ALCALDIAS[alc]) {
            showStudyZone('La alcaldía ' + alc + ' está fuera de nuestras 4 alcaldías de cobertura directa (Cuauhtémoc, Benito Juárez, Miguel Hidalgo y Venustiano Carranza) y requiere análisis manual.');
            return;
          }

          /* Regla 2: Caminata <= 10 minutos desde Metro / Metrobús / Cablebús */
          if (!state.walkOk) {
            showStudyZone('El lugar queda a más de 10 minutos caminando del transporte público (Metro, Metrobús o Cablebús), por lo que requiere análisis en Zona de estudio.');
            return;
          }

          /* Regla 3: Verificación de tiempo estimado de traslado (<= 1 hora en transporte público) */
          checkBtn.disabled = true;
          var prevLabel = checkBtn.textContent;
          checkBtn.textContent = 'Verificando cobertura y traslado...';
          if (checkMsg) checkMsg.textContent = 'Revisando alcaldía y distancia estimada en transporte público...';

          geocodeAndVerify(addr, alc, function (km) {
            checkBtn.disabled = false;
            checkBtn.textContent = prevLabel;
            if (km !== null && km > MAX_DIRECT_KM) {
              showStudyZone('Por la ubicación exacta dentro de ' + alc + ', el traslado estimado en transporte público puede superar 1 hora. Un asesor revisará la ruta en Zona de estudio.');
              return;
            }
            showApproved();
          });
        });
      }

      if (payBtn && payMsg) {
        payBtn.addEventListener('click', function () {
          if (state.zoneStatus !== 'approved') return;
          if (!requireLegalConsent(approvedBox || root, payMsg)) return;
          var ticket = getTicketCost();
          if (ticket === null) {
            payMsg.textContent = 'Escribe el costo de la entrada general sin descuento (escribe 0 si es entrada gratuita).';
            if (ticketInput) ticketInput.focus();
            return;
          }
          if (ticket > 10000) {
            payMsg.textContent = 'Verifica el costo de la entrada general (debe ser menor a $10,000 MXN).';
            if (ticketInput) ticketInput.focus();
            return;
          }

          var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
          if (!apiUrl) {
            payMsg.textContent = 'Falta configurar ENCARDOMY_CHECKOUT_API_URL para abrir Clip.';
            return;
          }

          var total = Math.round((SERVICE_FEE + ticket) * 100) / 100;
          var originalLabel = payBtn.textContent;
          saveVptSession();
          if (window.EncardomyClipSession) {
            window.EncardomyClipSession.save({
              route: 'cotizar-voy-por-ti',
              label: 'Voy por ti',
              total: fmtMXN(total)
            });
          }
          payBtn.disabled = true;
          payBtn.textContent = 'Conectando con Clip...';
          payMsg.textContent = 'Reservando tu folio y generando enlace seguro por ' + fmtMXN(total) + '...';

          window.EncardomyCheckoutOverlay.show({
            price: fmtMXN(total),
            step1: 'Validando zona, fecha y entrada general',
            onReset: function () {
              payBtn.disabled = false;
              payBtn.textContent = originalLabel;
            }
          });

          var payload = {
            product: 'voy_por_ti',
            eventType: state.eventType,
            venueName: venueInput ? venueInput.value.trim() : '',
            alcaldia: alcaldiaSelect ? alcaldiaSelect.value : '',
            address: addressInput ? addressInput.value.trim() : '',
            station: stationInput ? stationInput.value.trim() : '',
            walkTime: 'Menos de 10 minutos caminando',
            eventDate: dateInput ? dateInput.value : '',
            eventTime: timeInput ? timeInput.value : '',
            ticketCost: ticket,
            acceptedTerms: true,
            acceptedTermsAt: new Date().toISOString()
          };

          fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          })
            .then(function (r) { return r.json(); })
            .then(function (data) {
              if (!data || !data.ok || !data.payment_request_url) {
                throw new Error((data && data.error) || 'No se recibió el enlace de pago de Clip.');
              }
              payBtn.textContent = 'Redirigiendo a Clip...';
              payMsg.textContent = 'Folio ' + (data.folio || '') + ' reservado. Al confirmar el pago se agendará automáticamente tu visita.';
              window.EncardomyCheckoutOverlay.redirect(data.payment_request_url, data.folio);
            })
            .catch(function (err) {
              window.EncardomyCheckoutOverlay.hide();
              payBtn.disabled = false;
              payBtn.textContent = originalLabel;
              payMsg.textContent = 'Hubo un problema al conectar con Clip: ' + err.message + '. Intenta de nuevo o escríbenos por WhatsApp.';
            });
        });
      }

      /* Restaurar selección de sesión en Voy por ti (si regresa de Clip o recarga) */
      try {
        var rawVpt = window.sessionStorage.getItem(VPT_STORAGE_KEY);
        if (rawVpt) {
          var savedVpt = JSON.parse(rawVpt);
          if (savedVpt && typeof savedVpt === 'object') {
            if (savedVpt.eventType) {
              state.eventType = savedVpt.eventType;
              typeBtns.forEach(function (b) {
                var active = b.getAttribute('data-vpt-type') === state.eventType;
                b.classList.toggle('is-selected', active);
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
              });
            }
            if (typeof savedVpt.walkOk === 'boolean') {
              state.walkOk = savedVpt.walkOk;
              walkBtns.forEach(function (b) {
                var active = (b.getAttribute('data-vpt-walk') === 'ok') === state.walkOk;
                b.classList.toggle('is-selected', active);
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
              });
            }
            if (venueInput && savedVpt.venue) venueInput.value = savedVpt.venue;
            if (alcaldiaSelect && savedVpt.alcaldia) alcaldiaSelect.value = savedVpt.alcaldia;
            if (addressInput && savedVpt.address) addressInput.value = savedVpt.address;
            if (stationInput && savedVpt.station) stationInput.value = savedVpt.station;
            if (dateInput && savedVpt.date) dateInput.value = savedVpt.date;
            if (timeInput && savedVpt.time) timeInput.value = savedVpt.time;
            if (ticketInput && savedVpt.ticket !== undefined && savedVpt.ticket !== '') ticketInput.value = savedVpt.ticket;
            evaluateQuickZone();
          }
        }
      } catch (e) {}

      if (window.EncardomyClipSession) {
        window.EncardomyClipSession.mountReturnBanner(root.querySelector('.vpt-summary-card') || root, payBtn || checkBtn);
      }

      syncSummary();
    });

    /* Etiqueta con picos "Gratis" automática en los 99 artículos del Blog y en Newsletter móvil */
    (function initFreeBursts() {
      var POLY = '90,4 103,25 123,11 127,35 151,29 145,53 169,57 155,77 176,90 155,103 169,123 145,127 151,151 127,145 123,169 103,155 90,176 77,155 57,169 53,145 29,151 35,127 11,123 25,103 4,90 25,77 11,57 35,53 29,29 53,35 57,11 77,25';
      var articleHead = document.querySelector('.blog-article-head');
      var newsSection = document.getElementById('newsletter');
      var celNewsInner = newsSection && !newsSection.querySelector('.crs-price-burst')
        ? newsSection.querySelector('.newsletter-copy-inner')
        : null;

      if (!articleHead && !celNewsInner) return;

      if (!document.getElementById('enc-burst-fallback')) {
        var style = document.createElement('style');
        style.id = 'enc-burst-fallback';
        style.textContent =
          '.crs-price-burst{position:absolute;display:flex;align-items:center;justify-content:center;transform:rotate(-7deg);filter:drop-shadow(0 12px 24px rgba(18,56,106,0.22));z-index:4;pointer-events:none}' +
          '.crs-price-burst-svg{position:absolute;inset:0;width:100%;height:100%}' +
          '.crs-price-burst-copy{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.05;color:#12386A}' +
          '.crs-price-burst-free .crs-price-burst-amount{font-family:var(--font-display,"Sora",sans-serif);font-size:1.22rem;font-weight:800;letter-spacing:-0.02em;color:#12386A;margin:0}' +
          '.crs-price-burst-article{top:-8px;right:-16px;width:112px;height:112px}' +
          '.crs-price-burst-cel-news{top:-14px;right:-6px;width:96px;height:96px}' +
          '.crs-price-burst-cel-news .crs-price-burst-amount{font-size:1.06rem}' +
          '@media (max-width:767px){.crs-price-burst-article{position:relative;top:auto;right:auto;margin-bottom:4px;width:96px;height:96px}.crs-price-burst-article .crs-price-burst-amount{font-size:1.06rem}}';
        document.head.appendChild(style);
      }

      function makeFreeBurst(extraClass, label) {
        var el = document.createElement('div');
        el.className = 'crs-price-burst crs-price-burst-free ' + extraClass;
        el.setAttribute('aria-label', label);
        el.innerHTML =
          '<svg class="crs-price-burst-svg" viewBox="0 0 180 180" aria-hidden="true">' +
          '<polygon points="' + POLY + '" fill="#21C98D"></polygon>' +
          '</svg>' +
          '<div class="crs-price-burst-copy"><strong class="crs-price-burst-amount">Gratis</strong></div>';
        return el;
      }

      if (articleHead && !articleHead.querySelector('.crs-price-burst')) {
        articleHead.style.position = 'relative';
        articleHead.insertBefore(makeFreeBurst('crs-price-burst-article', 'Artículo gratis'), articleHead.firstChild);
      }

      if (celNewsInner) {
        celNewsInner.style.position = 'relative';
        celNewsInner.insertBefore(makeFreeBurst('crs-price-burst-cel-news', 'Newsletter semanal gratis'), celNewsInner.firstChild);
      }
    })();

    /* Detección global de sesión Supabase + botón azul en barra superior con saludo dinámico */
    (function initNavLoginBtn() {
      var SB_STORAGE_KEY = 'sb-gaabgjjgzqnnsgbtltfx-auth-token';
      var PROFILE_CACHE_KEY = 'encardomy_user_profile';
      var GREET_IDX_KEY = 'encardomy_nav_greet_idx';

      function formatFirstName(rawName, email) {
        var clean = String(rawName || '').trim();
        var token = clean ? clean.split(/\s+/)[0] : '';
        if (!token && email) {
          token = String(email).split('@')[0].replace(/[._-]+/g, ' ').trim().split(/\s+/)[0] || '';
        }
        if (!token) return 'estudiante';
        var titled = token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
        return titled.length > 14 ? titled.slice(0, 13) + '…' : titled;
      }

      function readSessionUser() {
        try {
          var raw = window.localStorage.getItem(SB_STORAGE_KEY);
          if (!raw) {
            for (var i = 0; i < window.localStorage.length; i++) {
              var k = window.localStorage.key(i);
              if (k && /^sb-.*-auth-token$/.test(k)) {
                raw = window.localStorage.getItem(k);
                if (raw) break;
              }
            }
          }
          if (!raw) return null;
          var data = JSON.parse(raw);
          var session = (data && data.currentSession) ? data.currentSession : data;
          if (!session || !session.user || (!session.access_token && !session.refresh_token)) return null;

          var user = session.user;
          var meta = user.user_metadata || {};
          var fullName = String(meta.full_name || meta.name || '').trim();
          var school = String(meta.school || '').trim();

          try {
            var cachedRaw = window.localStorage.getItem(PROFILE_CACHE_KEY);
            if (cachedRaw) {
              var cached = JSON.parse(cachedRaw);
              if (cached && cached.id === user.id) {
                if (cached.full_name) fullName = String(cached.full_name).trim();
                if (cached.school) school = String(cached.school).trim();
              }
            }
          } catch (e) {}

          return {
            id: user.id,
            email: user.email || '',
            fullName: fullName,
            firstName: formatFirstName(fullName, user.email),
            school: school
          };
        } catch (err) {
          return null;
        }
      }

      function pickDynamicGreeting(firstName) {
        var hour = new Date().getHours();
        var pool;
        if (hour >= 5 && hour < 12) {
          pool = [
            'Hola, ' + firstName,
            'Buen día, ' + firstName,
            'Qué tal, ' + firstName,
            'A darle, ' + firstName
          ];
        } else if (hour >= 12 && hour < 19) {
          pool = [
            'Hola, ' + firstName,
            'Qué onda, ' + firstName,
            'Qué tal, ' + firstName,
            'A darle, ' + firstName
          ];
        } else {
          pool = [
            'Hola, ' + firstName,
            'Buenas, ' + firstName,
            'Qué tal, ' + firstName,
            'A darle, ' + firstName
          ];
        }

        var nextIdx = 0;
        try {
          var prevRaw = window.sessionStorage.getItem(GREET_IDX_KEY);
          if (prevRaw !== null && prevRaw !== '') {
            var prevIdx = parseInt(prevRaw, 10);
            var candidates = [];
            for (var i = 0; i < pool.length; i++) {
              if (i !== prevIdx) candidates.push(i);
            }
            nextIdx = candidates[Math.floor(Math.random() * candidates.length)] || 0;
          }
          window.sessionStorage.setItem(GREET_IDX_KEY, String(nextIdx));
        } catch (e) {
          nextIdx = Math.floor(Math.random() * pool.length);
        }
        return pool[nextIdx] || ('Hola, ' + firstName);
      }

      window.ENCARDOMY_USER = readSessionUser();

      var navInner = document.querySelector('.site-nav-inner');
      var rightActions = navInner && navInner.querySelector('.nav-right-actions');
      if (!navInner || !rightActions || navInner.querySelector('.nav-login-btn')) return;

      var pathLower = (window.location.pathname || '').toLowerCase();
      if (/(?:^|\/)(?:acceso|aula)(?:\.html)?$/.test(pathLower)) return;

      if (!document.getElementById('enc-nav-login-style')) {
        var loginStyle = document.createElement('style');
        loginStyle.id = 'enc-nav-login-style';
        loginStyle.textContent =
          '.nav-login-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 18px;border-radius:980px;background-color:#2D7FF9;color:#FFFFFF;font-family:var(--font-body,"Inter",sans-serif);font-size:0.94rem;font-weight:700;line-height:1;white-space:nowrap;flex-shrink:0;text-decoration:none;transition:background-color 180ms ease,transform 180ms ease}' +
          '.nav-login-btn:hover{background-color:#12386A;color:#FFFFFF}' +
          '.nav-login-btn:active{transform:scale(0.98)}' +
          '.nav-login-dot{width:8px;height:8px;border-radius:50%;background-color:#21C98D;flex-shrink:0}' +
          '.nav-login-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
          '@media (min-width:1024px) and (max-width:1280px){.site-nav-inner{gap:clamp(12px,1.8vw,24px);padding:0 clamp(18px,2.2vw,32px)}.nav-links{gap:clamp(4px,0.9vw,12px)}.nav-link{font-size:0.96rem;padding:8px 10px}.nav-login-btn{padding:8px 14px;font-size:0.88rem;max-width:185px}}' +
          '@media (max-width:1023px){.site-nav-inner{gap:10px}.nav-login-btn{margin:0 auto;padding:8px 15px;font-size:0.88rem;max-width:190px}}' +
          '@media (max-width:370px){.nav-login-btn{padding:7px 12px;font-size:0.82rem;max-width:155px}}';
        document.head.appendChild(loginStyle);
      }

      var loginBtn = document.createElement('a');
      loginBtn.className = 'nav-login-btn';

      function renderLoginBtn(userObj) {
        loginBtn.textContent = '';
        if (userObj) {
          var greeting = pickDynamicGreeting(userObj.firstName);
          loginBtn.classList.add('is-logged-in');
          loginBtn.href = toCleanHref((rootPrefix || '') + 'aula.html');
          loginBtn.setAttribute('title', 'Ir a tu aula de Encardomy');
          loginBtn.setAttribute('aria-label', greeting + ' — Ir a tu aula de Encardomy');
          var dot = document.createElement('span');
          dot.className = 'nav-login-dot';
          dot.setAttribute('aria-hidden', 'true');
          var label = document.createElement('span');
          label.className = 'nav-login-label';
          label.textContent = greeting;
          loginBtn.appendChild(dot);
          loginBtn.appendChild(label);
        } else {
          loginBtn.classList.remove('is-logged-in');
          loginBtn.href = toCleanHref((rootPrefix || '') + 'acceso.html');
          loginBtn.removeAttribute('title');
          loginBtn.setAttribute('aria-label', 'Iniciar sesión en Encardomy');
          loginBtn.textContent = 'Iniciar sesión';
        }
      }

      renderLoginBtn(window.ENCARDOMY_USER);
      navInner.insertBefore(loginBtn, rightActions);

      window.addEventListener('storage', function (e) {
        if (!e || !e.key || e.key === SB_STORAGE_KEY || e.key === PROFILE_CACHE_KEY || /^sb-.*-auth-token$/.test(e.key)) {
          window.ENCARDOMY_USER = readSessionUser();
          renderLoginBtn(window.ENCARDOMY_USER);
        }
      });
    })();

  });
})();
