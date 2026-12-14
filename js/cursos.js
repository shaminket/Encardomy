/**
 * ENCARDOMY CURSOS — CATÁLOGO CON CLIP (30 DÍAS + $53.28 C/10 DÍAS), ACCESO POST-PAGO Y AULA PRIVADA
 */
(function () {
  var SUPABASE_URL = 'https://gaabgjjgzqnnsgbtltfx.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_xcLAw24iNMj4S1te8P181Q_-X3hv9w1';
  var WA_URL = 'https://wa.me/525571985641';
  var BASE_DAYS = 30;
  var EXTRA_STEP_DAYS = 10;
  var EXTRA_STEP_PRICE = 53.28;
  var MAX_EXTRA_BLOCKS = 12;

  if (!window.supabase || !window.supabase.createClient) {
    console.error('Supabase JS no cargó correctamente.');
    return;
  }

  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function round2(n) {
    return Math.round(Number(n || 0) * 100) / 100;
  }

  function fmtMXN(n) {
    var num = round2(n);
    return num > 0 ? '$' + num.toFixed(2) + ' MXN' : 'Próximamente';
  }

  function daysLeft(isoDate) {
    var diff = new Date(isoDate).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  function fmtDate(isoDate) {
    try {
      return new Date(isoDate).toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (e) {
      return isoDate;
    }
  }

  var PRESALE_BASE_DAYS = 60;
  var PRESALE_FALLBACK_COURSES = [
    {
      id: 'presale-ia-aplicada-al-estudio',
      slug: 'ia-aplicada-al-estudio',
      title: 'IA aplicada al estudio (sin copy-paste)',
      subtitle: 'Usa IA como tutor real para investigar, resumir, practicar exámenes y mejorar tus entregas sin sonar robótico ni arriesgar plagio.',
      description: 'Curso práctico en línea con ejemplos reales de bachillerato y universidad.',
      price_mxn: 284.18,
      validity_days: 60,
      cover_url: 'assets/images/marca/cursos-birrete.png',
      status: 'presale',
      launch_at: '2027-02-12T12:00:00-06:00'
    },
    {
      id: 'presale-expon-sin-nervios',
      slug: 'expon-sin-nervios',
      title: 'Expón sin nervios en 5 a 10 minutos',
      subtitle: 'Prepara tu guion, controla los tiempos, domina el tono de voz y responde preguntas difíciles sin trabarte frente al salón.',
      description: 'Método paso a paso para pasar de leer diapositivas a exponer con seguridad.',
      price_mxn: 226.34,
      validity_days: 60,
      cover_url: 'assets/images/marca/cursos-birrete.png',
      status: 'presale',
      launch_at: '2027-04-12T12:00:00-06:00'
    },
    {
      id: 'presale-semestre-sin-atrasos',
      slug: 'semestre-sin-atrasos',
      title: 'Semestre sin atrasos: sistema de entregas',
      subtitle: 'Organiza tareas, proyectos y parciales en 15 minutos a la semana para dejar de desvelarte un día antes de entregar.',
      description: 'Sistema ligero y realista pensado para el ritmo escolar de preparatoria y universidad.',
      price_mxn: 213.42,
      validity_days: 60,
      cover_url: 'assets/images/marca/cursos-birrete.png',
      status: 'presale',
      launch_at: '2027-06-12T12:00:00-06:00'
    }
  ];

  function fmtLongDate(isoDate) {
    try {
      return new Date(isoDate).toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      return isoDate;
    }
  }

  function isCoursePresale(course) {
    if (!course) return false;
    var launchMs = course.launch_at ? new Date(course.launch_at).getTime() : 0;
    return course.status === 'presale' || (launchMs > Date.now());
  }

  function getCourseBaseDays(course) {
    if (isCoursePresale(course)) {
      return Number(course.validity_days) >= PRESALE_BASE_DAYS ? Number(course.validity_days) : PRESALE_BASE_DAYS;
    }
    return Number(course && course.validity_days) > 0 ? Number(course.validity_days) : BASE_DAYS;
  }

  function toCalendarUtcStamp(dateObj) {
    function pad(v) { return v < 10 ? "0" + v : String(v); }
    return (
      dateObj.getUTCFullYear() +
      pad(dateObj.getUTCMonth() + 1) +
      pad(dateObj.getUTCDate()) + "T" +
      pad(dateObj.getUTCHours()) +
      pad(dateObj.getUTCMinutes()) +
      pad(dateObj.getUTCSeconds()) + "Z"
    );
  }

  function buildGoogleCalendarUrl(course) {
    var start = new Date(course.launch_at || Date.now());
    var end = new Date(start.getTime() + 60 * 60 * 1000);
    var title = "Estreno curso Encardomy: " + (course.title || "Curso");
    var details = "Hoy se estrena el curso \"" + (course.title || "") + "\" en Encardomy. Entra a tu aula en https://encardomy.shaminket.com/aula para comenzar tus 60 días de acceso.";
    return (
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(title) +
      "&dates=" + toCalendarUtcStamp(start) + "/" + toCalendarUtcStamp(end) +
      "&details=" + encodeURIComponent(details) +
      "&location=" + encodeURIComponent("https://encardomy.shaminket.com/aula")
    );
  }

  function downloadCourseIcs(course) {
    var start = new Date(course.launch_at || Date.now());
    var end = new Date(start.getTime() + 60 * 60 * 1000);
    var now = new Date();
    var slug = String(course.slug || "curso").replace(/[^a-z0-9-]/gi, "-").toLowerCase();
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Encardomy//Cursos Preventa//ES",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:" + slug + "-estreno@encardomy.shaminket.com",
      "DTSTAMP:" + toCalendarUtcStamp(now),
      "DTSTART:" + toCalendarUtcStamp(start),
      "DTEND:" + toCalendarUtcStamp(end),
      "SUMMARY:Estreno curso Encardomy: " + String(course.title || "Curso").replace(/[\r\n]+/g, " "),
      "DESCRIPTION:Hoy se estrena tu curso en Encardomy. Entra en https://encardomy.shaminket.com/aula para iniciar tus 60 dias de acceso.",
      "URL:https://encardomy.shaminket.com/aula",
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    var blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "estreno-" + slug + ".ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function buildEmbedUrl(provider, ref) {
    var clean = String(ref || '').trim();
    if (!clean) return '';
    if (provider === 'bunny') {
      if (/^https?:\/\//i.test(clean)) return clean;
      return 'https://iframe.mediadelivery.net/embed/' + clean;
    }
    if (provider === 'youtube') {
      if (/^https?:\/\//i.test(clean)) return clean;
      return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(clean) + '?rel=0';
    }
    return '';
  }

  /* ========================================================================
     0. ACTUALIZAR CTA DE SESIÓN SI YA ESTÁ LOGUEADO (cursos.html / catalogo-cursos.html)
     ======================================================================== */
  var authCtas = document.querySelectorAll('[data-cursos-auth-cta]');
  if (authCtas.length) {
    sb.auth.getSession().then(function (res) {
      var session = res && res.data && res.data.session;
      if (session) {
        authCtas.forEach(function (el) {
          el.textContent = 'Entrar a mi aula →';
          el.setAttribute('href', 'aula');
        });
      }
    });
  }

  /* ========================================================================
     1. CATÁLOGO DE CURSOS + PREVENTA (60 DÍAS DESDE ESTRENO) + CLIP (catalogo-cursos.html)
     ======================================================================== */
  var catalogRoot = document.querySelector('[data-cursos-catalog]');
  if (catalogRoot) {
    var COURSE_SESSION_KEY = 'encardomy_cfg_curso_v1';
    var gridEl = catalogRoot.querySelector('[data-cursos-grid]');
    var payAlert = document.querySelector('[data-cat-pay-alert]');
    var chkSection = document.querySelector('[data-course-checkout]');
    var paramsCat = new URLSearchParams(window.location.search);
    var pagoParam = (paramsCat.get('pago') || '').toLowerCase();
    var motivoParam = (paramsCat.get('motivo') || '').toLowerCase();
    var hasClipReturnIssue =
      pagoParam === 'error' ||
      pagoParam === 'cancelado' ||
      motivoParam === 'cancelado' ||
      motivoParam === 'pendiente' ||
      motivoParam === 'error';

    function saveCourseSession() {
      if (!selectedCourse) return;
      try {
        window.sessionStorage.setItem(COURSE_SESSION_KEY, JSON.stringify({
          slug: selectedCourse.slug || '',
          extraBlocks: extraBlocks
        }));
      } catch (e) {}
    }

    function loadCourseSession() {
      try {
        var raw = window.sessionStorage.getItem(COURSE_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    var selectedCourse = null;
    var extraBlocks = 0;

    var chkTitle = chkSection && chkSection.querySelector('[data-chk-title]');
    var chkDesc = chkSection && chkSection.querySelector('[data-chk-desc]');
    var chkDurationDesc = chkSection && chkSection.querySelector('[data-chk-duration-desc]');
    var chkFlowText = chkSection && chkSection.querySelector('[data-chk-flow-text]');
    var chkBaseLabel = chkSection && chkSection.querySelector('[data-chk-base-label]');
    var chkStartRow = chkSection && chkSection.querySelector('[data-chk-start-row]');
    var chkSumStart = chkSection && chkSection.querySelector('[data-chk-sum-start]');
    var chkDays = chkSection && chkSection.querySelector('[data-chk-days]');
    var chkBlocks = chkSection && chkSection.querySelector('[data-chk-blocks]');
    var chkExtraLabel = chkSection && chkSection.querySelector('[data-chk-extra-label]');
    var chkTotal = chkSection && chkSection.querySelector('[data-chk-total]');
    var chkSumTitle = chkSection && chkSection.querySelector('[data-chk-sum-title]');
    var chkSumBase = chkSection && chkSection.querySelector('[data-chk-sum-base]');
    var chkSumExtra = chkSection && chkSection.querySelector('[data-chk-sum-extra]');
    var chkSumDays = chkSection && chkSection.querySelector('[data-chk-sum-days]');
    var chkMinus = chkSection && chkSection.querySelector('[data-chk-minus]');
    var chkPlus = chkSection && chkSection.querySelector('[data-chk-plus]');
    var chkLegal = chkSection && chkSection.querySelector('[data-legal-accept]');
    var chkMsg = chkSection && chkSection.querySelector('[data-chk-msg]');
    var chkPayBtn = chkSection && chkSection.querySelector('[data-chk-pay-btn]');

    if (payAlert && hasClipReturnIssue) {
      payAlert.hidden = false;
      payAlert.innerHTML =
        '<strong>Pago cancelado o no completado en Clip.</strong> ' +
        'No se realizó ningún cargo y conservamos tu curso seleccionado. ' +
        '<button type="button" class="cfg-return-retry" data-cat-retry-btn>Reintentar pago con Clip</button>';
      var catRetryBtn = payAlert.querySelector('[data-cat-retry-btn]');
      if (catRetryBtn) {
        catRetryBtn.addEventListener('click', function () {
          if (chkSection) {
            chkSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          if (chkLegal && !chkLegal.checked) {
            chkLegal.focus();
          } else if (chkPayBtn) {
            chkPayBtn.focus();
          }
        });
      }
    }

    function updateCheckoutUI() {
      if (!selectedCourse || !chkSection) return;
      var presale = isCoursePresale(selectedCourse);
      var baseDays = getCourseBaseDays(selectedCourse);
      var basePrice = round2(selectedCourse.price_mxn);
      var extraDays = extraBlocks * EXTRA_STEP_DAYS;
      var totalDays = baseDays + extraDays;
      var extraCost = round2(extraBlocks * EXTRA_STEP_PRICE);
      var total = round2(basePrice + extraCost);
      var launchLabel = selectedCourse.launch_at ? fmtLongDate(selectedCourse.launch_at) : '';

      if (chkTitle) chkTitle.textContent = selectedCourse.title;
      if (chkDesc) chkDesc.textContent = selectedCourse.subtitle || selectedCourse.description || 'Acceso en línea con tu cuenta personal y avance guardado.';
      if (chkDurationDesc) {
        chkDurationDesc.textContent = presale
          ? 'Beneficio de preventa: incluye ' + baseDays + ' días naturales base que empiezan a contar hasta el ' + launchLabel + '. También puedes sumar bloques de 10 días extra.'
          : 'Cada curso dura ' + baseDays + ' días naturales base. Agrega bloques de 10 días adicionales si quieres estudiar con más margen.';
      }
      if (chkFlowText) {
        chkFlowText.innerHTML = presale
          ? '<strong>Lugar apartado en preventa:</strong> al pagar en Clip activas tu cuenta y ves tu curso en «Próximos estrenos». Tus ' + totalDays + ' días empiezan a correr hasta el ' + esc(launchLabel) + '.'
          : '<strong>Acceso inmediato tras el pago:</strong> en cuanto Clip confirme tu pago, te redirigimos automáticamente a la pantalla de acceso para crear tu cuenta o iniciar sesión y entrar a tu aula privada.';
      }
      if (chkBaseLabel) {
        chkBaseLabel.textContent = presale
          ? 'Preventa (' + baseDays + ' días desde estreno)'
          : 'Precio base (' + baseDays + ' días)';
      }
      if (chkStartRow) chkStartRow.hidden = !(presale && launchLabel);
      if (chkSumStart && launchLabel) chkSumStart.textContent = launchLabel;
      if (chkDays) chkDays.textContent = totalDays + ' días';
      if (chkBlocks) chkBlocks.textContent = String(extraBlocks);
      if (chkExtraLabel) {
        chkExtraLabel.textContent = extraBlocks > 0
          ? '+' + extraDays + ' días adicionales (+$' + extraCost.toFixed(2) + ' MXN)'
          : 'Sin días adicionales ($0.00 MXN)';
      }
      if (chkTotal) chkTotal.textContent = '$' + total.toFixed(2) + ' MXN';
      if (chkSumTitle) chkSumTitle.textContent = selectedCourse.title;
      if (chkSumBase) chkSumBase.textContent = '$' + basePrice.toFixed(2) + ' MXN';
      if (chkSumExtra) chkSumExtra.textContent = '+' + extraDays + ' días ($' + extraCost.toFixed(2) + ' MXN)';
      if (chkSumDays) {
        chkSumDays.textContent = presale && launchLabel
          ? totalDays + ' días (desde ' + fmtDate(selectedCourse.launch_at) + ')'
          : totalDays + ' días naturales';
      }
      if (chkMinus) chkMinus.disabled = extraBlocks <= 0;
      if (chkPlus) chkPlus.disabled = extraBlocks >= MAX_EXTRA_BLOCKS;
      if (chkPayBtn) {
        chkPayBtn.textContent = presale
          ? 'Apartar en preventa · $' + total.toFixed(2) + ' MXN'
          : 'Pagar $' + total.toFixed(2) + ' MXN con Clip';
      }
    }

    function selectCourse(course, shouldScroll, initialExtraBlocks) {
      selectedCourse = course;
      var parsedExtra = parseInt(initialExtraBlocks, 10);
      extraBlocks = isFinite(parsedExtra) && parsedExtra >= 0 && parsedExtra <= MAX_EXTRA_BLOCKS ? parsedExtra : 0;
      if (chkMsg) chkMsg.textContent = '';
      if (chkSection) {
        chkSection.hidden = false;
        updateCheckoutUI();
        saveCourseSession();
        if (shouldScroll !== false) {
          chkSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    if (chkMinus) {
      chkMinus.addEventListener('click', function () {
        if (extraBlocks > 0) {
          extraBlocks -= 1;
          updateCheckoutUI();
          saveCourseSession();
        }
      });
    }

    if (chkPlus) {
      chkPlus.addEventListener('click', function () {
        if (extraBlocks < MAX_EXTRA_BLOCKS) {
          extraBlocks += 1;
          updateCheckoutUI();
          saveCourseSession();
        }
      });
    }

    if (chkLegal) {
      chkLegal.addEventListener('change', function () {
        var wrap = chkLegal.closest('.cfg-legal-check');
        if (wrap && chkLegal.checked) wrap.classList.remove('is-error');
        if (chkMsg && chkLegal.checked) chkMsg.textContent = '';
      });
    }

    if (chkPayBtn) {
      chkPayBtn.addEventListener('click', function () {
        if (!selectedCourse) return;
        if (!chkLegal || !chkLegal.checked) {
          var wrap = chkLegal && chkLegal.closest('.cfg-legal-check');
          if (wrap) wrap.classList.add('is-error');
          if (chkMsg) chkMsg.textContent = 'Marca la casilla para aceptar los Términos y Condiciones, la Política de Reembolsos y el Aviso de Privacidad.';
          if (chkLegal) chkLegal.focus();
          return;
        }

        var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
        if (!apiUrl) {
          if (chkMsg) chkMsg.textContent = 'El enlace de pago con Clip no está disponible en este momento. Escríbenos por WhatsApp para ayudarte.';
          return;
        }

        chkPayBtn.disabled = true;
        chkPayBtn.textContent = 'Generando enlace seguro de Clip...';
        if (chkMsg) chkMsg.textContent = '';

        var presale = isCoursePresale(selectedCourse);
        var totalCoursePrice = '$' + round2(round2(selectedCourse.price_mxn) + round2(extraBlocks * EXTRA_STEP_PRICE)).toFixed(2) + ' MXN';
        saveCourseSession();
        if (window.EncardomyClipSession) {
          window.EncardomyClipSession.save({
            route: 'catalogo-cursos',
            label: selectedCourse.title,
            total: totalCoursePrice
          });
        }
        if (window.EncardomyCheckoutOverlay) {
          window.EncardomyCheckoutOverlay.show({
            price: totalCoursePrice,
            step1: presale ? 'Apartando tu lugar en preventa' : 'Preparando acceso a tu curso',
            onReset: function () {
              chkPayBtn.disabled = false;
              updateCheckoutUI();
            }
          });
        }

        var payload = {
          product: 'curso',
          courseId: selectedCourse.id,
          courseSlug: selectedCourse.slug,
          courseTitle: selectedCourse.title,
          basePrice: round2(selectedCourse.price_mxn),
          extraBlocks: extraBlocks,
          isPresale: presale,
          launchAt: presale ? (selectedCourse.launch_at || '') : '',
          launchDateLabel: presale && selectedCourse.launch_at ? fmtDate(selectedCourse.launch_at) : ''
        };

        fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (!data || !data.ok || !data.payment_request_url) {
              throw new Error((data && data.error) || 'No se pudo generar el enlace de pago con Clip.');
            }
            if (window.EncardomyCheckoutOverlay) {
              window.EncardomyCheckoutOverlay.redirect(data.payment_request_url, data.folio);
            } else {
              window.location.assign(data.payment_request_url);
            }
          })
          .catch(function (err) {
            if (window.EncardomyCheckoutOverlay) window.EncardomyCheckoutOverlay.hide();
            chkPayBtn.disabled = false;
            updateCheckoutUI();
            if (chkMsg) chkMsg.textContent = 'No pudimos conectar con Clip: ' + (err && err.message ? err.message : 'intenta de nuevo en unos segundos.');
          });
      });
    }

    function renderCatalogRows(rows) {
      if (!gridEl) return;
      gridEl.innerHTML = rows.map(function (c, idx) {
        var presale = isCoursePresale(c);
        var baseDays = getCourseBaseDays(c);
        var isSoon = c.status === 'coming_soon' || !(Number(c.price_mxn) > 0);
        var launchShort = c.launch_at ? fmtDate(c.launch_at) : '';
        var launchLong = c.launch_at ? fmtLongDate(c.launch_at) : '';
        var daysToLaunch = c.launch_at ? daysLeft(c.launch_at) : 0;

        var cta = isSoon
          ? '<a href="' + WA_URL + '?text=' + encodeURIComponent('Hola, avísenme cuando esté disponible el curso: ' + c.title) + '" target="_blank" rel="noopener" class="btn btn-secondary">Avisarme al abrir</a>'
          : '<button type="button" class="btn btn-primary" data-pick-course="' + idx + '">' + (presale ? ('Apartar · acceso desde ' + esc(launchShort)) : 'Elegir y pagar con Clip') + '</button>';

        var badgesHtml = presale
          ? '<div class="cat-presale-badges">' +
            '  <span class="cat-badge-presale">Preventa · Estrena ' + esc(launchShort) + '</span>' +
            '  <span class="cat-badge-benefit">' + baseDays + ' días de acceso</span>' +
            '</div>'
          : '';

        var metaHtml = presale
          ? '<div class="cat-card-meta cat-card-meta-presale">' +
            '  <span>Estreno: <strong>' + esc(launchLong) + '</strong> (faltan ' + daysToLaunch + (daysToLaunch === 1 ? ' día' : ' días') + ')</span>' +
            '  <span>Tus <strong>' + baseDays + ' días</strong> empiezan a contar hasta el estreno.</span>' +
            '</div>'
          : '<div class="cat-card-meta">' +
            '  <span>Vigencia base: <strong>' + baseDays + ' días</strong> (+10 días por $53.28 MXN)</span>' +
            '</div>';

        var waNotifyText = 'Hola, quiero que me avisen el ' + launchLong + ' cuando se estrene el curso "' + c.title + '" de Encardomy.';
        var calBarHtml = presale && c.launch_at
          ? '<div class="cat-cal-bar">' +
            '  <span class="cat-cal-label">Agendar estreno o activar aviso:</span>' +
            '  <div class="cat-cal-actions">' +
            '    <a href="' + esc(buildGoogleCalendarUrl(c)) + '" target="_blank" rel="noopener" class="cat-cal-btn">Google Calendar</a>' +
            '    <button type="button" class="cat-cal-btn" data-course-ics="' + idx + '">Apple / iCal (.ics)</button>' +
            '    <a href="' + WA_URL + '?text=' + encodeURIComponent(waNotifyText) + '" target="_blank" rel="noopener" class="cat-cal-btn cat-cal-btn-wa">Avisarme</a>' +
            '  </div>' +
            '</div>'
          : '';

        return (
          '<article class="cat-card' + (presale ? ' cat-card-presale' : '') + '">' +
          '  <div class="cat-card-media">' +
          '    <img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '" loading="lazy">' +
          '    ' + badgesHtml +
          '  </div>' +
          '  <div class="cat-card-body">' +
          '    <h3>' + esc(c.title) + '</h3>' +
          '    <p>' + esc(c.subtitle || c.description) + '</p>' +
          '    ' + metaHtml +
          '    ' + calBarHtml +
          '    <div class="cat-card-foot">' +
          '      <strong class="cat-price">' + fmtMXN(c.price_mxn) + '</strong>' +
          '      ' + cta +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      }).join('');

      gridEl.querySelectorAll('[data-pick-course]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var i = parseInt(btn.getAttribute('data-pick-course'), 10);
          if (rows[i]) selectCourse(rows[i]);
        });
      });

      gridEl.querySelectorAll('[data-course-ics]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var i = parseInt(btn.getAttribute('data-course-ics'), 10);
          if (rows[i] && rows[i].launch_at) downloadCourseIcs(rows[i]);
        });
      });

      var preSlug = paramsCat.get('curso');
      if (preSlug) {
        var match = rows.find(function (r) { return r.slug === preSlug && r.status !== 'coming_soon' && Number(r.price_mxn) > 0; });
        if (match) selectCourse(match, true);
      } else {
        var savedCourse = loadCourseSession();
        var savedMatch = savedCourse && savedCourse.slug
          ? rows.find(function (r) { return r.slug === savedCourse.slug && r.status !== 'coming_soon' && Number(r.price_mxn) > 0; })
          : null;
        if (savedMatch) {
          selectCourse(savedMatch, hasClipReturnIssue, savedCourse.extraBlocks);
        } else {
          var firstPick = rows.find(function (r) { return r.status !== 'coming_soon' && Number(r.price_mxn) > 0; });
          if (firstPick) selectCourse(firstPick, false);
        }
      }
    }

    sb.from('courses')
      .select('id, slug, title, subtitle, description, price_mxn, validity_days, cover_url, status, launch_at')
      .order('sort_order', { ascending: true })
      .then(function (res) {
        if (!res.error && res.data && res.data.length) {
          renderCatalogRows(res.data);
          return;
        }
        if (res.error) {
          return sb.from('courses')
            .select('id, slug, title, subtitle, description, price_mxn, validity_days, cover_url, status')
            .order('sort_order', { ascending: true })
            .then(function (fallbackRes) {
              var rows = (!fallbackRes.error && fallbackRes.data && fallbackRes.data.length)
                ? fallbackRes.data
                : PRESALE_FALLBACK_COURSES;
              renderCatalogRows(rows);
            });
        }
        renderCatalogRows(PRESALE_FALLBACK_COURSES);
      })
      .catch(function () {
        renderCatalogRows(PRESALE_FALLBACK_COURSES);
      });
  }

  /* ========================================================================
     2. PANTALLA DE ACCESO PROGRESIVO POST-PAGO (acceso.html)
     Paso 1: Correo -> Si existe: Contraseña | Si no existe: Registro sin repetir correo
     ======================================================================== */
  var authRoot = document.querySelector('[data-cursos-auth]');
  if (authRoot) {
    var titleEl = authRoot.querySelector('[data-auth-title]');
    var subEl = authRoot.querySelector('[data-auth-sub]');
    var emailChip = authRoot.querySelector('[data-auth-email-chip]');
    var emailDisplay = authRoot.querySelector('[data-auth-email-display]');
    var changeBtns = Array.prototype.slice.call(authRoot.querySelectorAll('[data-auth-change-email]'));
    var msgEl = authRoot.querySelector('[data-auth-msg]');

    var emailForm = authRoot.querySelector('[data-auth-form="email"]');
    var loginForm = authRoot.querySelector('[data-auth-form="login"]');
    var regForm = authRoot.querySelector('[data-auth-form="registro"]');
    var verifyPanel = authRoot.querySelector('[data-auth-panel="verify"]');
    var verifyEmailEl = authRoot.querySelector('[data-auth-verify-email]');
    var gotoLoginBtn = authRoot.querySelector('[data-auth-goto-login]');
    var resetForm = authRoot.querySelector('[data-auth-form="recovery"]');
    var forgotBtn = authRoot.querySelector('[data-auth-forgot]');

    var activeEmail = '';
    var params = new URLSearchParams(window.location.search);
    var paidFolio = (params.get('folio') || '').trim();
    if (paidFolio) {
      try { window.localStorage.setItem('encardomy_pending_folio', paidFolio); } catch (e) {}
    }
    var isRecovery = params.get('mode') === 'recovery' || window.location.hash.indexOf('type=recovery') !== -1;

    var STEP_COPY = {
      email: {
        title: paidFolio ? 'Pago recibido · Activa tu acceso' : 'Iniciar sesión',
        sub: paidFolio
          ? 'Escribe tu correo para crear tu cuenta o iniciar sesión y entrar a tu aula.'
          : 'Escribe tu correo para entrar a tu aula.',
        showChip: false
      },
      login: {
        title: 'Iniciar sesión',
        sub: 'Escribe tu contraseña para entrar a tu aula.',
        showChip: true
      },
      registro: {
        title: 'Crea tu cuenta',
        sub: 'No encontramos este correo. Completa tus datos para registrarte.',
        showChip: true
      },
      verify: {
        title: 'Revisa tu correo',
        sub: 'Solo falta un clic para activar tu cuenta.',
        showChip: false
      },
      recovery: {
        title: 'Nueva contraseña',
        sub: 'Elige una contraseña nueva para tu cuenta.',
        showChip: false
      }
    };

    function setMsg(text, isOk) {
      if (!msgEl) return;
      msgEl.textContent = text || '';
      msgEl.classList.toggle('is-ok', !!isOk);
    }

    function showStep(step) {
      if (!paidFolio) setMsg('');
      var cfg = STEP_COPY[step] || STEP_COPY.email;
      if (titleEl) titleEl.textContent = cfg.title;
      if (subEl) subEl.textContent = cfg.sub;
      if (emailChip) emailChip.hidden = !cfg.showChip;
      if (emailDisplay && activeEmail) emailDisplay.textContent = activeEmail;

      if (emailForm) emailForm.hidden = step !== 'email';
      if (loginForm) loginForm.hidden = step !== 'login';
      if (regForm) regForm.hidden = step !== 'registro';
      if (verifyPanel) verifyPanel.hidden = step !== 'verify';
      if (resetForm) resetForm.hidden = step !== 'recovery';

      if (step === 'email' && emailForm) {
        var em = emailForm.querySelector('[name="email"]');
        if (em) {
          if (activeEmail) em.value = activeEmail;
          em.focus();
        }
      } else if (step === 'login' && loginForm) {
        var lp = loginForm.querySelector('[name="password"]');
        if (lp) {
          lp.value = '';
          lp.focus();
        }
      } else if (step === 'registro' && regForm) {
        var rn = regForm.querySelector('[name="full_name"]');
        if (rn) rn.focus();
      } else if (step === 'verify' && verifyEmailEl) {
        verifyEmailEl.textContent = activeEmail;
      } else if (step === 'recovery' && resetForm) {
        var rp = resetForm.querySelector('[name="new_password"]');
        if (rp) rp.focus();
      }
    }

    // Verificar folio pagado en Clip si viene de catalogo-cursos.html -> Clip -> acceso.html?folio=CRS-...
    if (paidFolio && !isRecovery) {
      var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
      if (apiUrl) {
        setMsg('Verificando tu pago en Clip (' + paidFolio + ')...', true);
        fetch(apiUrl + '?action=confirm&folio=' + encodeURIComponent(paidFolio))
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.ok && data.paid) {
              setMsg('Pago confirmado · Folio ' + data.folio + ' · ' + (data.estilo || 'Curso Encardomy') + ' (' + (data.tiempo || '30 días') + '). Escribe tu correo abajo para crear tu cuenta o iniciar sesión.', true);
            } else {
              setMsg('Folio ' + paidFolio + ' registrado. Si acabas de pagar en Clip, escribe tu correo para continuar con tu cuenta.', true);
            }
          })
          .catch(function () {
            setMsg('Folio ' + paidFolio + ' recibido. Escribe tu correo para crear tu cuenta o iniciar sesión.', true);
          });
      }
    }

    // Mostrar / ocultar contraseña
    authRoot.querySelectorAll('[data-toggle-pass]').forEach(function (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var wrap = toggleBtn.closest('.auth-pass-wrap');
        var input = wrap && wrap.querySelector('input');
        if (!input) return;
        var isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        toggleBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
        toggleBtn.classList.toggle('is-visible', isHidden);
      });
    });

    changeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        showStep('email');
      });
    });

    if (gotoLoginBtn) {
      gotoLoginBtn.addEventListener('click', function () {
        showStep('login');
      });
    }

    var aulaTarget = paidFolio ? 'aula?folio=' + encodeURIComponent(paidFolio) : 'aula';

    if (isRecovery) {
      showStep('recovery');
    } else {
      showStep('email');
      sb.auth.getSession().then(function (res) {
        if (res && res.data && res.data.session) {
          window.location.replace(aulaTarget);
        }
      });
    }

    // Paso 1: Verificar si el correo existe en Supabase
    if (emailForm) {
      emailForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = emailForm.querySelector('[name="email"]');
        var email = input ? input.value.trim().toLowerCase() : '';
        var btn = emailForm.querySelector('button[type="submit"]');

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setMsg('Escribe un correo electrónico válido.');
          if (input) input.focus();
          return;
        }

        activeEmail = email;
        btn.disabled = true;
        btn.textContent = 'Verificando...';

        sb.rpc('check_email_exists', { p_email: email }).then(function (res) {
          btn.disabled = false;
          btn.textContent = 'Continuar';

          if (res.error) {
            setMsg('No pudimos verificar tu correo en este momento. Intenta de nuevo en unos segundos.');
            return;
          }

          if (res.data === true) {
            showStep('login');
          } else {
            showStep('registro');
          }
        });
      });
    }

    // Paso 2A: Iniciar sesión con contraseña
    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var passInput = loginForm.querySelector('[name="password"]');
        var password = passInput ? passInput.value : '';
        var btn = loginForm.querySelector('button[type="submit"]');

        if (!password) {
          setMsg('Escribe tu contraseña para continuar.');
          if (passInput) passInput.focus();
          return;
        }

        btn.disabled = true;
        btn.textContent = 'Entrando...';

        sb.auth.signInWithPassword({ email: activeEmail, password: password }).then(function (res) {
          btn.disabled = false;
          btn.textContent = 'Iniciar sesión';
          if (res.error) {
            var msg = String(res.error.message || '').toLowerCase();
            if (msg.indexOf('email not confirmed') !== -1) {
              setMsg('Tu cuenta todavía no está confirmada. Revisa tu correo y abre el enlace de activación.');
            } else {
              setMsg('Contraseña incorrecta. Intenta de nuevo o usa «¿Olvidaste tu contraseña?».');
            }
            if (passInput) passInput.focus();
            return;
          }
          window.location.replace(aulaTarget);
        });
      });
    }

    // Paso 2B: Registro (ya tenemos el correo)
    if (regForm) {
      var legalBoxEl = regForm.querySelector('[data-auth-legal-accept]');
      if (legalBoxEl) {
        legalBoxEl.addEventListener('change', function () {
          var wrap = legalBoxEl.closest('.cfg-legal-check');
          if (wrap && legalBoxEl.checked) wrap.classList.remove('is-error');
        });
      }

      regForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = regForm.querySelector('[name="full_name"]');
        var schoolInput = regForm.querySelector('[name="school"]');
        var passInput = regForm.querySelector('[name="password"]');
        var fullName = nameInput ? nameInput.value.trim() : '';
        var school = schoolInput ? schoolInput.value : '';
        var password = passInput ? passInput.value : '';
        var legalBox = regForm.querySelector('[data-auth-legal-accept]');
        var btn = regForm.querySelector('button[type="submit"]');

        if (!fullName) {
          setMsg('Escribe tu nombre completo.');
          if (nameInput) nameInput.focus();
          return;
        }
        if (!school) {
          setMsg('Selecciona tu escuela o nivel.');
          if (schoolInput) schoolInput.focus();
          return;
        }
        if (password.length < 6) {
          setMsg('Tu contraseña debe tener al menos 6 caracteres.');
          if (passInput) passInput.focus();
          return;
        }
        if (!legalBox || !legalBox.checked) {
          var wrap = legalBox && legalBox.closest('.cfg-legal-check');
          if (wrap) wrap.classList.add('is-error');
          setMsg('Marca la casilla para aceptar los Términos y Condiciones, la Política de Reembolsos y el Aviso de Privacidad.');
          if (legalBox) legalBox.focus();
          return;
        }

        btn.disabled = true;
        btn.textContent = 'Creando cuenta...';

        sb.auth.signUp({
          email: activeEmail,
          password: password,
          options: {
            emailRedirectTo: 'https://encardomy.shaminket.com/' + aulaTarget,
            data: {
              full_name: fullName,
              school: school,
              accepted_terms_at: new Date().toISOString(),
              last_clip_folio: paidFolio || null
            }
          }
        }).then(function (res) {
          btn.disabled = false;
          btn.textContent = 'Crear cuenta';
          if (res.error) {
            setMsg('No pudimos crear tu cuenta: ' + res.error.message);
            return;
          }
          if (res.data && res.data.session) {
            window.location.replace(aulaTarget);
          } else {
            regForm.reset();
            showStep('verify');
          }
        });
      });
    }

    // Recuperar contraseña (usa el correo ya escrito)
    if (forgotBtn) {
      forgotBtn.addEventListener('click', function () {
        if (!activeEmail) {
          showStep('email');
          return;
        }
        setMsg('Enviando enlace de recuperación...');
        sb.auth.resetPasswordForEmail(activeEmail, {
          redirectTo: 'https://encardomy.shaminket.com/acceso.html?mode=recovery'
        }).then(function (res) {
          if (res.error) {
            setMsg('No pudimos enviar el correo: ' + res.error.message);
            return;
          }
          setMsg('Te enviamos un enlace a ' + activeEmail + ' para crear tu nueva contraseña.', true);
        });
      });
    }

    // Paso 2D: Guardar nueva contraseña
    if (resetForm) {
      resetForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var passInput = resetForm.querySelector('[name="new_password"]');
        var pwd = passInput ? passInput.value : '';
        var btn = resetForm.querySelector('button[type="submit"]');
        if (pwd.length < 6) {
          setMsg('La nueva contraseña debe tener al menos 6 caracteres.');
          if (passInput) passInput.focus();
          return;
        }
        btn.disabled = true;
        btn.textContent = 'Guardando...';
        sb.auth.updateUser({ password: pwd }).then(function (res) {
          btn.disabled = false;
          btn.textContent = 'Guardar contraseña';
          if (res.error) {
            setMsg('No pudimos actualizar tu contraseña: ' + res.error.message);
            return;
          }
          setMsg('Contraseña actualizada. Entrando a tu aula...', true);
          setTimeout(function () { window.location.replace('aula'); }, 1100);
        });
      });
    }
  }

  /* ========================================================================
     3. AULA PRIVADA DEL ALUMNO (aula.html)
     ======================================================================== */
  var aulaRoot = document.querySelector('[data-cursos-aula]');
  if (aulaRoot) {
    var nameEl = document.querySelector('[data-aula-user-name]');
    var metaEl = document.querySelector('[data-aula-user-meta]');
    var logoutBtn = document.querySelector('[data-aula-logout]');
    var listView = aulaRoot.querySelector('[data-aula-list]');
    var playerView = aulaRoot.querySelector('[data-aula-player]');
    var backBtn = aulaRoot.querySelector('[data-aula-back]');

    var activeUser = null;
    var activeCourse = null;
    var activeLessons = [];
    var completedSet = {};
    var currentLessonIdx = 0;

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        try { window.localStorage.removeItem('encardomy_user_profile'); } catch (e) {}
        sb.auth.signOut().then(function () {
          window.location.replace('acceso');
        });
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        if (playerView) playerView.hidden = true;
        if (listView) listView.hidden = false;
      });
    }

    function renderLesson(idx) {
      var lesson = activeLessons[idx];
      if (!lesson) return;
      currentLessonIdx = idx;

      var videoBox = aulaRoot.querySelector('[data-aula-video-box]');
      var titleEl = aulaRoot.querySelector('[data-aula-lesson-title]');
      var descEl = aulaRoot.querySelector('[data-aula-lesson-desc]');
      var doneBtn = aulaRoot.querySelector('[data-aula-toggle-done]');
      var resLink = aulaRoot.querySelector('[data-aula-resource]');
      var listUl = aulaRoot.querySelector('[data-aula-lesson-list]');
      var progFill = aulaRoot.querySelector('[data-aula-prog-fill]');
      var progText = aulaRoot.querySelector('[data-aula-prog-text]');

      var embedUrl = buildEmbedUrl(lesson.video_provider, lesson.video_ref);
      if (videoBox) {
        if (embedUrl) {
          videoBox.innerHTML =
            '<iframe src="' + esc(embedUrl) + '" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>' +
            '<span class="aula-watermark">' + esc(activeUser.email) + '</span>';
        } else {
          videoBox.innerHTML =
            '<div style="padding:24px;text-align:center;">' +
            '  <strong style="display:block;font-size:1.05rem;margin-bottom:6px;">Video de lección en preparación</strong>' +
            '  <span style="font-size:0.88rem;opacity:0.85;">Consulta el resumen y el material descargable aquí abajo.</span>' +
            '</div>';
        }
      }

      if (titleEl) titleEl.textContent = (idx + 1) + '. ' + lesson.title;
      if (descEl) descEl.textContent = lesson.description || 'Revisa la lección completa y márcala como terminada para registrar tu avance.';

      if (resLink) {
        if (lesson.resource_url) {
          resLink.hidden = false;
          resLink.setAttribute('href', lesson.resource_url);
        } else {
          resLink.hidden = true;
        }
      }

      var isDone = !!completedSet[lesson.id];
      if (doneBtn) {
        doneBtn.textContent = isDone ? '✓ Lección completada' : 'Marcar como completada';
        doneBtn.onclick = function () {
          var nextState = !completedSet[lesson.id];
          completedSet[lesson.id] = nextState;
          sb.from('lesson_progress').upsert({
            user_id: activeUser.id,
            lesson_id: lesson.id,
            completed: nextState,
            updated_at: new Date().toISOString()
          }).then(function () {
            renderLesson(currentLessonIdx);
          });
        };
      }

      var doneCount = activeLessons.filter(function (l) { return !!completedSet[l.id]; }).length;
      var pct = activeLessons.length ? Math.round((doneCount / activeLessons.length) * 100) : 0;
      if (progFill) progFill.style.width = pct + '%';
      if (progText) progText.textContent = doneCount + ' de ' + activeLessons.length + ' lecciones (' + pct + '%)';

      if (listUl) {
        listUl.innerHTML = activeLessons.map(function (l, i) {
          var done = !!completedSet[l.id];
          var cls = 'aula-lesson-btn' + (i === idx ? ' is-active' : '') + (done ? ' is-done' : '');
          return (
            '<li><button type="button" class="' + cls + '" data-pick-lesson="' + i + '">' +
            '  <span>' + (i + 1) + '. ' + esc(l.title) + '</span>' +
            '  <span class="aula-lesson-check">' + (done ? '✓' : '') + '</span>' +
            '</button></li>'
          );
        }).join('');

        listUl.querySelectorAll('[data-pick-lesson]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            renderLesson(parseInt(btn.getAttribute('data-pick-lesson'), 10) || 0);
          });
        });
      }
    }

    function openCourse(enrollment) {
      activeCourse = enrollment.courses;
      var cTitle = aulaRoot.querySelector('[data-aula-course-title]');
      var cVig = aulaRoot.querySelector('[data-aula-course-vigencia]');
      if (cTitle) cTitle.textContent = activeCourse.title;
      if (cVig) {
        cVig.textContent = enrollment.isAdminPreview
          ? 'Modo Administrador · Acceso completo sin vencimiento'
          : ('Quedan ' + daysLeft(enrollment.expires_at) + ' días · Vence el ' + fmtDate(enrollment.expires_at));
      }

      Promise.all([
        sb.from('lessons').select('*').eq('course_id', activeCourse.id).order('sort_order', { ascending: true }),
        sb.from('lesson_progress').select('lesson_id, completed').eq('user_id', activeUser.id)
      ]).then(function (results) {
        activeLessons = (results[0] && results[0].data) || [];
        completedSet = {};
        ((results[1] && results[1].data) || []).forEach(function (p) {
          if (p.completed) completedSet[p.lesson_id] = true;
        });

        if (listView) listView.hidden = true;
        if (playerView) playerView.hidden = false;

        if (!activeLessons.length) {
          var videoBox = aulaRoot.querySelector('[data-aula-video-box]');
          var titleEl = aulaRoot.querySelector('[data-aula-lesson-title]');
          if (videoBox) videoBox.innerHTML = '<div style="padding:24px;text-align:center;">Este curso aún no tiene lecciones cargadas.</div>';
          if (titleEl) titleEl.textContent = activeCourse.title;
          return;
        }
        renderLesson(0);
      });
    }

    sb.auth.getSession().then(function (res) {
      var session = res && res.data && res.data.session;
      if (!session || !session.user) {
        window.location.replace('acceso');
        return;
      }
      activeUser = session.user;
      var aulaParams = new URLSearchParams(window.location.search);
      var storedFolio = '';
      try { storedFolio = (window.localStorage.getItem('encardomy_pending_folio') || '').trim(); } catch (e) {}
      var recentFolio = (aulaParams.get('folio') || storedFolio || '').trim();
      var renovadoFolio = (aulaParams.get('renovado') || '').trim();
      var renovadoEnrollId = (aulaParams.get('enroll') || '').trim();
      var renovadoDias = Math.max(10, Math.min(120, parseInt(aulaParams.get('dias'), 10) || EXTRA_STEP_DAYS));
      var payError = aulaParams.get('pago') === 'error';

      function fetchUserEnrollments() {
        return sb.from('enrollments')
          .select('id, starts_at, expires_at, status, folio_clip, courses(id, slug, title, subtitle, cover_url, launch_at)')
          .eq('user_id', activeUser.id)
          .order('created_at', { ascending: false })
          .then(function (res) {
            if (!res.error) return res;
            return sb.from('enrollments')
              .select('id, expires_at, status, folio_clip, courses(id, slug, title, subtitle, cover_url)')
              .eq('user_id', activeUser.id)
              .order('created_at', { ascending: false });
          });
      }

      function loadAndRenderAula(bannerHtml) {
        var adminEmails = ['encardomy@gmail.com', 'shamynket@gmail.com', 'shaminket@gmail.com'];
        var isAdminUser = adminEmails.indexOf(String(activeUser.email || '').toLowerCase()) !== -1;

        Promise.all([
          sb.from('profiles').select('full_name, school, email').eq('id', activeUser.id).maybeSingle(),
          fetchUserEnrollments(),
          isAdminUser ? sb.from('courses').select('*').order('sort_order', { ascending: true }) : Promise.resolve({ data: [] })
        ]).then(function (results) {
          var prof = results[0] && results[0].data;
          var enrolls = (results[1] && results[1].data) || [];
          var adminCourses = (results[2] && results[2].data) || [];

          if (prof && prof.full_name) {
            try {
              window.localStorage.setItem('encardomy_user_profile', JSON.stringify({
                id: activeUser.id,
                full_name: prof.full_name,
                school: prof.school || ''
              }));
            } catch (e) {}
          }

          if (nameEl) nameEl.textContent = 'Hola, ' + ((prof && prof.full_name) || activeUser.email);
          if (metaEl) metaEl.textContent = (isAdminUser ? 'Administrador · ' : '') + ((prof && prof.school) ? prof.school + ' · ' : '') + activeUser.email;

          var topActions = document.querySelector('.aula-top-actions');
          if (topActions && isAdminUser && !topActions.querySelector('[data-aula-admin-link]')) {
            var admLink = document.createElement('a');
            admLink.href = 'admin';
            admLink.className = 'aula-btn-outline';
            admLink.setAttribute('data-aula-admin-link', '1');
            admLink.textContent = 'Panel Admin';
            topActions.insertBefore(admLink, topActions.firstChild);
          }

          if (!listView) return;

          var adminSectionHtml = '';
          if (isAdminUser && adminCourses.length) {
            var adminCardsHtml = adminCourses.map(function (c, idx) {
              var statusLabel = c.status === 'published'
                ? 'Publicado'
                : (c.status === 'presale' ? ('Preventa · Estrena ' + fmtDate(c.launch_at)) : 'Próximamente');
              return (
                '<article class="cat-card">' +
                '  <div class="cat-card-media"><img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '"></div>' +
                '  <div class="cat-card-body">' +
                '    <h3>' + esc(c.title || 'Curso Encardomy') + '</h3>' +
                '    <p>' + esc(c.subtitle || c.description || '') + '</p>' +
                '    <div class="cat-card-meta"><span>Modo Admin · ' + esc(statusLabel) + ' · ' + fmtMXN(c.price_mxn) + '</span></div>' +
                '    <div class="cat-card-foot">' +
                '      <button type="button" class="btn btn-primary" data-open-admin-course="' + idx + '">Entrar al curso (Admin)</button>' +
                '    </div>' +
                '  </div>' +
                '</article>'
              );
            }).join('');

            adminSectionHtml =
              '<section class="aula-section" aria-label="Acceso total de administrador">' +
              '  <div class="aula-section-head">' +
              '    <div>' +
              '      <h2>Todos los cursos (Modo Administrador)</h2>' +
              '      <p>Tienes acceso automático a todo tu catálogo sin pagar para revisar videos, lecciones y material antes del estreno.</p>' +
              '    </div>' +
              '    <span class="aula-count-pill aula-count-active">' + adminCourses.length + (adminCourses.length === 1 ? ' curso' : ' cursos') + '</span>' +
              '  </div>' +
              '  <div class="cat-grid">' + adminCardsHtml + '</div>' +
              '</section>';
          }

          if (!enrolls.length && !adminSectionHtml) {
            var folioHint = recentFolio
              ? '<p>Estamos terminando de confirmar tu folio <strong>' + esc(recentFolio) + '</strong> con Clip. Si acabas de pagar en efectivo/OXXO, tu curso aparecerá aquí automáticamente en cuanto se refleje.</p>'
              : '<p>Aún no tienes cursos inscritos en esta cuenta. Explora el catálogo para apartar en preventa o elegir tu curso.</p>';

            listView.innerHTML =
              (bannerHtml || '') +
              '<div class="crs-empty">' +
              '  <h3>Tu cuenta ya está activa y lista</h3>' +
              folioHint +
              '  <div class="crs-hero-actions">' +
              '    <a href="catalogo-cursos" class="btn btn-primary">Ver catálogo de cursos</a>' +
              (recentFolio ? '    <button type="button" class="btn btn-secondary" onclick="window.location.reload()">Volver a verificar pago</button>' : '') +
              '  </div>' +
              '</div>';
            return;
          }

          var presaleEnrolls = [];
          var activeEnrolls = [];
          var expiredEnrolls = [];
          var nowMs = Date.now();
          enrolls.forEach(function (en, idx) {
            var c = en.courses || {};
            var startIso = en.starts_at || c.launch_at || '';
            var isUpcoming = startIso && new Date(startIso).getTime() > nowMs;
            if (isUpcoming && en.status === 'active') {
              presaleEnrolls.push({ en: en, idx: idx, startIso: startIso });
              return;
            }
            var left = daysLeft(en.expires_at);
            var isValid = en.status === 'active' && left > 0;
            if (isValid) {
              activeEnrolls.push({ en: en, idx: idx, left: left });
            } else {
              expiredEnrolls.push({ en: en, idx: idx });
            }
          });

          var html = (bannerHtml || '') + adminSectionHtml;

          if (presaleEnrolls.length) {
            var presaleCardsHtml = presaleEnrolls.map(function (item) {
              var en = item.en;
              var c = en.courses || {};
              var fakeCourse = { title: c.title, slug: c.slug, launch_at: item.startIso };
              var daysToOpen = daysLeft(item.startIso);
              return (
                '<article class="cat-card cat-card-presale">' +
                '  <div class="cat-card-media">' +
                '    <img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '">' +
                '    <div class="cat-presale-badges">' +
                '      <span class="cat-badge-presale">Estrena ' + esc(fmtDate(item.startIso)) + '</span>' +
                '      <span class="cat-badge-benefit">60 días desde el estreno</span>' +
                '    </div>' +
                '  </div>' +
                '  <div class="cat-card-body">' +
                '    <h3>' + esc(c.title || 'Curso Encardomy') + '</h3>' +
                '    <p>' + esc(c.subtitle || '') + '</p>' +
                '    <div class="cat-card-meta cat-card-meta-presale">' +
                '      <span>Faltan <strong>' + daysToOpen + (daysToOpen === 1 ? ' día' : ' días') + '</strong> para el estreno (' + esc(fmtLongDate(item.startIso)) + ').</span>' +
                '      <span>Tus días de acceso empiezan a contar hasta ese día (vence el <strong>' + esc(fmtDate(en.expires_at)) + '</strong>).</span>' +
                '    </div>' +
                '    <div class="cat-cal-bar">' +
                '      <span class="cat-cal-label">Agendar recordatorio:</span>' +
                '      <div class="cat-cal-actions">' +
                '        <a href="' + esc(buildGoogleCalendarUrl(fakeCourse)) + '" target="_blank" rel="noopener" class="cat-cal-btn">Google Calendar</a>' +
                '        <button type="button" class="cat-cal-btn" data-aula-ics="' + item.idx + '">Apple / iCal (.ics)</button>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</article>'
              );
            }).join('');

            html +=
              '<section class="aula-section aula-presale-section" aria-label="Próximos estrenos en preventa">' +
              '  <div class="aula-section-head">' +
              '    <div>' +
              '      <h2>Próximos estrenos (Preventa)</h2>' +
              '      <p>Tu lugar ya está apartado. Tus 60 días de acceso comienzan automáticamente en la fecha de estreno.</p>' +
              '    </div>' +
              '    <span class="aula-count-pill aula-count-presale">' + presaleEnrolls.length + (presaleEnrolls.length === 1 ? ' apartado' : ' apartados') + '</span>' +
              '  </div>' +
              '  <div class="cat-grid">' + presaleCardsHtml + '</div>' +
              '</section>';
          }

          if (activeEnrolls.length) {
            var activeCardsHtml = activeEnrolls.map(function (item) {
              var en = item.en;
              var c = en.courses || {};
              var statusText = 'Activo · ' + item.left + (item.left === 1 ? ' día restante' : ' días restantes') + ' · Vence el ' + fmtDate(en.expires_at);
              return (
                '<article class="cat-card">' +
                '  <div class="cat-card-media"><img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '"></div>' +
                '  <div class="cat-card-body">' +
                '    <h3>' + esc(c.title || 'Curso Encardomy') + '</h3>' +
                '    <p>' + esc(c.subtitle || '') + '</p>' +
                '    <div class="cat-card-meta"><span>' + esc(statusText) + '</span></div>' +
                '    <div class="cat-card-foot">' +
                '      <button type="button" class="btn btn-primary" data-open-enroll="' + item.idx + '">Entrar al curso</button>' +
                '    </div>' +
                '  </div>' +
                '</article>'
              );
            }).join('');

            html +=
              '<section class="aula-section" aria-label="Cursos activos">' +
              '  <div class="aula-section-head">' +
              '    <div>' +
              '      <h2>Cursos activos</h2>' +
              '      <p>Entra a continuar tus lecciones y avanzar a tu ritmo.</p>' +
              '    </div>' +
              '    <span class="aula-count-pill aula-count-active">' + activeEnrolls.length + (activeEnrolls.length === 1 ? ' activo' : ' activos') + '</span>' +
              '  </div>' +
              '  <div class="cat-grid">' + activeCardsHtml + '</div>' +
              '</section>';
          } else if (!presaleEnrolls.length && !adminSectionHtml) {
            html +=
              '<div class="aula-empty-active">' +
              '  <div>' +
              '    <h3>No tienes cursos activos en este momento</h3>' +
              '    <p>Tus cursos vencidos siguen guardados aquí abajo para reactivarlos por 10 días adicionales cuando quieras volver a verlos.</p>' +
              '  </div>' +
              '  <a href="catalogo-cursos" class="btn btn-primary">Explorar catálogo</a>' +
              '</div>';
          }

          if (expiredEnrolls.length) {
            var expiredCardsHtml = expiredEnrolls.map(function (item) {
              var en = item.en;
              var c = en.courses || {};
              return (
                '<article class="cat-card cat-card-expired" data-expired-card="' + item.idx + '" data-renew-blocks="1">' +
                '  <div class="cat-card-media">' +
                '    <img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '">' +
                '    <span class="aula-expired-badge">Vigencia vencida</span>' +
                '  </div>' +
                '  <div class="cat-card-body">' +
                '    <h3>' + esc(c.title || 'Curso Encardomy') + '</h3>' +
                '    <p>' + esc(c.subtitle || '') + '</p>' +
                '    <div class="cat-card-meta"><span>Tu acceso terminó el <strong>' + esc(fmtDate(en.expires_at)) + '</strong> · Tu avance sigue guardado.</span></div>' +
                '    <div class="aula-renew-controls">' +
                '      <div class="aula-renew-stepper" role="group" aria-label="Bloques de 10 días adicionales">' +
                '        <button type="button" class="aula-renew-step-btn" data-renew-minus="' + item.idx + '" aria-label="Quitar 10 días" disabled>−</button>' +
                '        <span class="aula-renew-days" data-renew-days-label="' + item.idx + '">10 días</span>' +
                '        <button type="button" class="aula-renew-step-btn" data-renew-plus="' + item.idx + '" aria-label="Sumar 10 días">+</button>' +
                '      </div>' +
                '      <button type="button" class="btn btn-primary aula-renew-pay-btn" data-renew-pay="' + item.idx + '">Reactivar 10 días · $53.28 MXN</button>' +
                '      <p class="aula-renew-msg" data-renew-msg="' + item.idx + '" aria-live="polite"></p>' +
                '    </div>' +
                '  </div>' +
                '</article>'
              );
            }).join('');

            html +=
              '<section class="aula-section aula-expired-section" aria-label="Cursos vencidos">' +
              '  <div class="aula-section-head">' +
              '    <div>' +
              '      <h2>Cursos vencidos</h2>' +
              '      <p>Ningún curso desaparece de tu cuenta. Reactiva el que necesites por bloques de 10 días adicionales ($53.28 MXN) con Clip.</p>' +
              '    </div>' +
              '    <span class="aula-count-pill">' + expiredEnrolls.length + (expiredEnrolls.length === 1 ? ' vencido' : ' vencidos') + '</span>' +
              '  </div>' +
              '  <div class="cat-grid">' + expiredCardsHtml + '</div>' +
              '</section>';
          }

          listView.innerHTML = html;

          listView.querySelectorAll('[data-aula-ics]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var i = parseInt(btn.getAttribute('data-aula-ics'), 10);
              var en = enrolls[i];
              if (!en) return;
              var c = en.courses || {};
              var startIso = en.starts_at || c.launch_at;
              if (startIso) {
                downloadCourseIcs({ title: c.title || 'Curso Encardomy', slug: c.slug || 'curso', launch_at: startIso });
              }
            });
          });

          listView.querySelectorAll('[data-open-admin-course]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var i = parseInt(btn.getAttribute('data-open-admin-course'), 10);
              if (adminCourses[i]) openCourse({ courses: adminCourses[i], isAdminPreview: true });
            });
          });

          listView.querySelectorAll('[data-open-enroll]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var i = parseInt(btn.getAttribute('data-open-enroll'), 10);
              if (enrolls[i]) openCourse(enrolls[i]);
            });
          });

          function updateRenewCardUI(card, idx, blocks) {
            var days = blocks * EXTRA_STEP_DAYS;
            var price = round2(blocks * EXTRA_STEP_PRICE).toFixed(2);
            card.setAttribute('data-renew-blocks', String(blocks));
            var minusBtn = card.querySelector('[data-renew-minus="' + idx + '"]');
            var plusBtn = card.querySelector('[data-renew-plus="' + idx + '"]');
            var daysLabel = card.querySelector('[data-renew-days-label="' + idx + '"]');
            var payBtn = card.querySelector('[data-renew-pay="' + idx + '"]');
            if (minusBtn) minusBtn.disabled = blocks <= 1;
            if (plusBtn) plusBtn.disabled = blocks >= MAX_EXTRA_BLOCKS;
            if (daysLabel) daysLabel.textContent = days + ' días';
            if (payBtn) payBtn.textContent = 'Reactivar ' + days + ' días · $' + price + ' MXN';
          }

          listView.querySelectorAll('[data-renew-minus]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var idx = parseInt(btn.getAttribute('data-renew-minus'), 10);
              var card = listView.querySelector('[data-expired-card="' + idx + '"]');
              if (!card) return;
              var cur = parseInt(card.getAttribute('data-renew-blocks'), 10) || 1;
              if (cur > 1) updateRenewCardUI(card, idx, cur - 1);
            });
          });

          listView.querySelectorAll('[data-renew-plus]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var idx = parseInt(btn.getAttribute('data-renew-plus'), 10);
              var card = listView.querySelector('[data-expired-card="' + idx + '"]');
              if (!card) return;
              var cur = parseInt(card.getAttribute('data-renew-blocks'), 10) || 1;
              if (cur < MAX_EXTRA_BLOCKS) updateRenewCardUI(card, idx, cur + 1);
            });
          });

          listView.querySelectorAll('[data-renew-pay]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var idx = parseInt(btn.getAttribute('data-renew-pay'), 10);
              var en = enrolls[idx];
              var card = listView.querySelector('[data-expired-card="' + idx + '"]');
              var msgEl = card && card.querySelector('[data-renew-msg="' + idx + '"]');
              if (!en || !card) return;

              var blocks = parseInt(card.getAttribute('data-renew-blocks'), 10) || 1;
              var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
              if (!apiUrl) {
                if (msgEl) msgEl.textContent = 'El enlace de pago con Clip no está disponible en este momento. Escríbenos por WhatsApp para reactivarlo.';
                return;
              }

              var c = en.courses || {};
              btn.disabled = true;
              btn.textContent = 'Conectando con Clip...';
              if (msgEl) msgEl.textContent = '';

              var renewPrice = '$' + round2(blocks * EXTRA_STEP_PRICE).toFixed(2) + ' MXN';
              if (window.EncardomyCheckoutOverlay) {
                window.EncardomyCheckoutOverlay.show({
                  price: renewPrice,
                  step1: 'Preparando reactivación de +' + (blocks * EXTRA_STEP_DAYS) + ' días',
                  onReset: function () {
                    btn.disabled = false;
                    updateRenewCardUI(card, idx, blocks);
                  }
                });
              }

              fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                  product: 'curso_renovacion',
                  enrollmentId: en.id,
                  courseId: c.id || '',
                  courseSlug: c.slug || '',
                  courseTitle: c.title || 'Curso Encardomy',
                  extraBlocks: blocks,
                  userEmail: activeUser.email || ''
                })
              })
                .then(function (r) { return r.json(); })
                .then(function (data) {
                  if (!data || !data.ok || !data.payment_request_url) {
                    throw new Error((data && data.error) || 'No se pudo crear el enlace de pago en Clip.');
                  }
                  if (window.EncardomyCheckoutOverlay) {
                    window.EncardomyCheckoutOverlay.redirect(data.payment_request_url, data.folio);
                  } else {
                    window.location.assign(data.payment_request_url);
                  }
                })
                .catch(function (err) {
                  if (window.EncardomyCheckoutOverlay) window.EncardomyCheckoutOverlay.hide();
                  btn.disabled = false;
                  updateRenewCardUI(card, idx, blocks);
                  if (msgEl) msgEl.textContent = 'No pudimos conectar con Clip: ' + (err && err.message ? err.message : 'intenta de nuevo en unos segundos.');
                });
            });
          });
        });
      }

      if (payError) {
        var errBanner =
          '<div class="aula-banner aula-banner-warn" role="alert">' +
          '  <strong>El pago de reactivación no se completó</strong>' +
          '  <p>No se realizó ningún cargo. Puedes intentar reactivar tu curso de nuevo aquí abajo cuando gustes.</p>' +
          '</div>';
        loadAndRenderAula(errBanner);
        return;
      }

      if (renovadoFolio) {
        var apiUrlRenew = window.ENCARDOMY_CHECKOUT_API_URL || '';
        if (!apiUrlRenew || !session.access_token) {
          loadAndRenderAula('');
          return;
        }
        if (listView) {
          listView.innerHTML = '<div class="crs-empty"><h3>Confirmando tu reactivación con Clip...</h3><p>Estamos sumando tus días adicionales en automático. Un segundo...</p></div>';
        }
        fetch(apiUrlRenew, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'claim_renewal',
            folio: renovadoFolio,
            enrollmentId: renovadoEnrollId,
            accessToken: session.access_token
          })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.ok && data.renewed) {
              try { window.history.replaceState({}, document.title, 'aula'); } catch (e) {}
              var addedDays = data.totalDays || renovadoDias;
              var okBanner =
                '<div class="aula-banner aula-banner-ok" role="status">' +
                '  <strong>¡Curso reactivado automáticamente! · Folio ' + esc(renovadoFolio) + '</strong>' +
                '  <p>Sumamos ' + addedDays + ' días adicionales de acceso. Tu curso ya está de vuelta arriba en Cursos activos.</p>' +
                '</div>';
              loadAndRenderAula(okBanner);
              return;
            }
            if (data && data.ok && !data.paid) {
              var pendingBanner =
                '<div class="aula-banner aula-banner-warn" role="status">' +
                '  <strong>Folio ' + esc(renovadoFolio) + ' en verificación</strong>' +
                '  <p>Si pagaste en efectivo/OXXO o acabas de concluir en Clip, recarga esta página en un momento para que se reactive automáticamente.</p>' +
                '</div>';
              loadAndRenderAula(pendingBanner);
              return;
            }
            var errRenewBanner =
              '<div class="aula-banner aula-banner-warn" role="alert">' +
              '  <strong>No pudimos completar la reactivación automática (' + esc(renovadoFolio) + ')</strong>' +
              '  <p>' + esc((data && data.error) || 'Recarga esta página en unos segundos para reintentar.') + '</p>' +
              '</div>';
            loadAndRenderAula(errRenewBanner);
          })
          .catch(function () {
            loadAndRenderAula(
              '<div class="aula-banner aula-banner-warn" role="alert">' +
              '  <strong>Conexión interrumpida al verificar ' + esc(renovadoFolio) + '</strong>' +
              '  <p>Recarga esta página para terminar de activar tus días adicionales.</p>' +
              '</div>'
            );
          });
        return;
      }

      if (recentFolio && recentFolio.toUpperCase().indexOf('CRS-') === 0) {
        var apiUrlCourse = window.ENCARDOMY_CHECKOUT_API_URL || '';
        if (!apiUrlCourse || !session.access_token) {
          loadAndRenderAula('');
          return;
        }
        if (listView) {
          listView.innerHTML = '<div class="crs-empty"><h3>Confirmando tu pago en Clip...</h3><p>Estamos activando tu curso automáticamente en tu cuenta. Un segundo...</p></div>';
        }
        fetch(apiUrlCourse, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'claim_course',
            folio: recentFolio,
            accessToken: session.access_token
          })
        })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.ok && data.activated) {
              try { window.localStorage.removeItem('encardomy_pending_folio'); } catch (e) {}
              try { window.history.replaceState({}, document.title, 'aula'); } catch (e) {}
              var okCourseBanner = data.isPresale
                ? '<div class="aula-banner aula-banner-ok" role="status">' +
                  '  <strong>¡Lugar apartado automáticamente en preventa! · Folio ' + esc(recentFolio) + '</strong>' +
                  '  <p>Tu curso <strong>' + esc(data.courseTitle || '') + '</strong> ya quedó registrado con ' + (data.totalDays || 60) + ' días que comienzan en la fecha de estreno.</p>' +
                  '</div>'
                : '<div class="aula-banner aula-banner-ok" role="status">' +
                  '  <strong>¡Curso activado automáticamente! · Folio ' + esc(recentFolio) + '</strong>' +
                  '  <p>Ya tienes acceso inmediato a <strong>' + esc(data.courseTitle || 'tu curso') + '</strong> por ' + (data.totalDays || 30) + ' días. Puedes entrar aquí abajo.</p>' +
                  '</div>';
              loadAndRenderAula(okCourseBanner);
              return;
            }
            if (data && data.ok && !data.paid) {
              var pendingCourseBanner =
                '<div class="aula-banner aula-banner-warn" role="status">' +
                '  <strong>Pago en verificación · Folio ' + esc(recentFolio) + '</strong>' +
                '  <p>Si pagaste en efectivo/OXXO o acabas de completar el cobro en Clip, recarga esta página en un par de minutos y tu curso se activará solo.</p>' +
                '</div>';
              loadAndRenderAula(pendingCourseBanner);
              return;
            }
            if (data && data.error && String(data.error).indexOf('otra cuenta') !== -1) {
              try { window.localStorage.removeItem('encardomy_pending_folio'); } catch (e) {}
            }
            var errCourseBanner =
              '<div class="aula-banner aula-banner-warn" role="alert">' +
              '  <strong>No pudimos activar el folio ' + esc(recentFolio) + ' automáticamente</strong>' +
              '  <p>' + esc((data && data.error) || 'Recarga esta página en unos segundos para reintentar.') + '</p>' +
              '</div>';
            loadAndRenderAula(errCourseBanner);
          })
          .catch(function () {
            loadAndRenderAula(
              '<div class="aula-banner aula-banner-warn" role="alert">' +
              '  <strong>Conexión interrumpida al verificar ' + esc(recentFolio) + '</strong>' +
              '  <p>Recarga esta página para terminar de activar tu curso automáticamente.</p>' +
              '</div>'
            );
          });
        return;
      }

      loadAndRenderAula('');
    });
  }
})();
