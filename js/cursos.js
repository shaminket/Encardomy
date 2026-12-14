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
          el.setAttribute('href', 'aula.html');
        });
      }
    });
  }

  /* ========================================================================
     1. CATÁLOGO DE CURSOS + CALCULADORA 30 DÍAS (+10 DÍAS / $53.28) + CLIP (catalogo-cursos.html)
     ======================================================================== */
  var catalogRoot = document.querySelector('[data-cursos-catalog]');
  if (catalogRoot) {
    var gridEl = catalogRoot.querySelector('[data-cursos-grid]');
    var payAlert = document.querySelector('[data-cat-pay-alert]');
    var chkSection = document.querySelector('[data-course-checkout]');
    var paramsCat = new URLSearchParams(window.location.search);

    if (payAlert && paramsCat.get('pago') === 'error') {
      payAlert.hidden = false;
    }

    var selectedCourse = null;
    var extraBlocks = 0;

    var chkTitle = chkSection && chkSection.querySelector('[data-chk-title]');
    var chkDesc = chkSection && chkSection.querySelector('[data-chk-desc]');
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

    function updateCheckoutUI() {
      if (!selectedCourse || !chkSection) return;
      var basePrice = round2(selectedCourse.price_mxn);
      var extraDays = extraBlocks * EXTRA_STEP_DAYS;
      var totalDays = BASE_DAYS + extraDays;
      var extraCost = round2(extraBlocks * EXTRA_STEP_PRICE);
      var total = round2(basePrice + extraCost);

      if (chkTitle) chkTitle.textContent = selectedCourse.title;
      if (chkDesc) chkDesc.textContent = selectedCourse.subtitle || selectedCourse.description || 'Acceso en línea con tu cuenta personal y avance guardado.';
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
      if (chkSumDays) chkSumDays.textContent = totalDays + ' días naturales';
      if (chkMinus) chkMinus.disabled = extraBlocks <= 0;
      if (chkPlus) chkPlus.disabled = extraBlocks >= MAX_EXTRA_BLOCKS;
      if (chkPayBtn) chkPayBtn.textContent = 'Pagar $' + total.toFixed(2) + ' MXN con Clip';
    }

    function selectCourse(course) {
      selectedCourse = course;
      extraBlocks = 0;
      if (chkMsg) chkMsg.textContent = '';
      if (chkSection) {
        chkSection.hidden = false;
        updateCheckoutUI();
        chkSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    if (chkMinus) {
      chkMinus.addEventListener('click', function () {
        if (extraBlocks > 0) {
          extraBlocks -= 1;
          updateCheckoutUI();
        }
      });
    }

    if (chkPlus) {
      chkPlus.addEventListener('click', function () {
        if (extraBlocks < MAX_EXTRA_BLOCKS) {
          extraBlocks += 1;
          updateCheckoutUI();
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

        var payload = {
          product: 'curso',
          courseId: selectedCourse.id,
          courseSlug: selectedCourse.slug,
          courseTitle: selectedCourse.title,
          basePrice: round2(selectedCourse.price_mxn),
          extraBlocks: extraBlocks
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
            window.location.href = data.payment_request_url;
          })
          .catch(function (err) {
            chkPayBtn.disabled = false;
            updateCheckoutUI();
            if (chkMsg) chkMsg.textContent = 'No pudimos conectar con Clip: ' + (err && err.message ? err.message : 'intenta de nuevo en unos segundos.');
          });
      });
    }

    sb.from('courses')
      .select('id, slug, title, subtitle, description, price_mxn, validity_days, cover_url, status')
      .order('sort_order', { ascending: true })
      .then(function (res) {
        if (!gridEl) return;
        if (res.error) {
          gridEl.innerHTML =
            '<div class="crs-empty">' +
            '  <h3>Catálogo en sincronización</h3>' +
            '  <p>En este momento estamos actualizando los cursos disponibles. Escríbenos por WhatsApp si necesitas información inmediata.</p>' +
            '  <div class="crs-hero-actions">' +
            '    <a href="' + WA_URL + '?text=' + encodeURIComponent('Hola, quiero información sobre el catálogo de cursos de Encardomy.') + '" target="_blank" rel="noopener" class="btn btn-primary">Preguntar por WhatsApp</a>' +
            '  </div>' +
            '</div>';
          return;
        }

        var rows = res.data || [];
        if (!rows.length) {
          gridEl.innerHTML =
            '<div class="crs-empty">' +
            '  <h3>Muy pronto publicaremos nuestros primeros cursos</h3>' +
            '  <p>La plataforma de pago con Clip y el aula privada ya están listas. En cuanto activemos el primer curso aparecerá aquí para elegir tus días y pagar directo.</p>' +
            '  <div class="crs-hero-actions">' +
            '    <a href="' + WA_URL + '?text=' + encodeURIComponent('Hola, avísenme cuando salga el primer curso de Encardomy.') + '" target="_blank" rel="noopener" class="btn btn-primary">Avisarme por WhatsApp</a>' +
            '    <a href="cursos.html" class="btn btn-secondary">Volver a Cursos</a>' +
            '  </div>' +
            '</div>';
          return;
        }

        gridEl.innerHTML = rows.map(function (c, idx) {
          var isSoon = c.status === 'coming_soon' || !(Number(c.price_mxn) > 0);
          var cta = isSoon
            ? '<a href="' + WA_URL + '?text=' + encodeURIComponent('Hola, avísenme cuando esté disponible el curso: ' + c.title) + '" target="_blank" rel="noopener" class="btn btn-secondary">Avisarme al abrir</a>'
            : '<button type="button" class="btn btn-primary" data-pick-course="' + idx + '">Elegir y pagar con Clip</button>';

          return (
            '<article class="cat-card">' +
            '  <div class="cat-card-media"><img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '" loading="lazy"></div>' +
            '  <div class="cat-card-body">' +
            '    <h3>' + esc(c.title) + '</h3>' +
            '    <p>' + esc(c.subtitle || c.description) + '</p>' +
            '    <div class="cat-card-meta">' +
            '      <span>Vigencia base: <strong>30 días</strong> (+10 días por $53.28 MXN)</span>' +
            '    </div>' +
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

        var preSlug = paramsCat.get('curso');
        if (preSlug) {
          var match = rows.find(function (r) { return r.slug === preSlug && r.status !== 'coming_soon' && Number(r.price_mxn) > 0; });
          if (match) selectCourse(match);
        }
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

    var aulaTarget = paidFolio ? 'aula.html?folio=' + encodeURIComponent(paidFolio) : 'aula.html';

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
          setTimeout(function () { window.location.replace('aula.html'); }, 1100);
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
          window.location.replace('acceso.html');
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
      if (cVig) cVig.textContent = 'Quedan ' + daysLeft(enrollment.expires_at) + ' días · Vence el ' + fmtDate(enrollment.expires_at);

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
        window.location.replace('acceso.html');
        return;
      }
      activeUser = session.user;
      var aulaParams = new URLSearchParams(window.location.search);
      var recentFolio = (aulaParams.get('folio') || '').trim();

      Promise.all([
        sb.from('profiles').select('full_name, school, email').eq('id', activeUser.id).maybeSingle(),
        sb.from('enrollments').select('id, expires_at, status, folio_clip, courses(id, slug, title, subtitle, cover_url)').eq('user_id', activeUser.id).order('created_at', { ascending: false })
      ]).then(function (results) {
        var prof = results[0] && results[0].data;
        var enrolls = (results[1] && results[1].data) || [];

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
        if (metaEl) metaEl.textContent = ((prof && prof.school) ? prof.school + ' · ' : '') + activeUser.email;

        if (!listView) return;
        if (!enrolls.length) {
          var folioHint = recentFolio
            ? '<p>Recibimos tu folio <strong>' + esc(recentFolio) + '</strong>. Si acabas de pagar en Clip, envíanos tu folio por WhatsApp para activar tu curso de inmediato.</p>'
            : '<p>Aún no tienes cursos inscritos en esta cuenta. Explora el catálogo para elegir tu curso y tus días de acceso.</p>';

          listView.innerHTML =
            '<div class="crs-empty">' +
            '  <h3>Tu cuenta ya está activa y lista</h3>' +
            folioHint +
            '  <div class="crs-hero-actions">' +
            '    <a href="catalogo-cursos.html" class="btn btn-primary">Ver catálogo de cursos</a>' +
            '    <a href="' + WA_URL + (recentFolio ? '?text=' + encodeURIComponent('Hola, acabo de pagar mi curso en Clip con folio ' + recentFolio + ' y mi correo es ' + activeUser.email) : '') + '" target="_blank" rel="noopener" class="btn btn-secondary">Soporte por WhatsApp</a>' +
            '  </div>' +
            '</div>';
          return;
        }

        var cardsHtml = enrolls.map(function (en, idx) {
          var c = en.courses || {};
          var left = daysLeft(en.expires_at);
          var isValid = en.status === 'active' && left > 0;
          var statusText = isValid
            ? 'Activo · ' + left + ' días restantes · Vence el ' + fmtDate(en.expires_at)
            : 'Vigencia finalizada el ' + fmtDate(en.expires_at);
          var action = isValid
            ? '<button type="button" class="btn btn-primary" data-open-enroll="' + idx + '">Entrar al curso</button>'
            : '<a href="' + WA_URL + '?text=' + encodeURIComponent('Hola, quiero agregar 10 días adicionales ($53.28 MXN) a mi curso: ' + (c.title || '')) + '" target="_blank" rel="noopener" class="btn btn-secondary">Agregar 10 días ($53.28)</a>';

          return (
            '<article class="cat-card">' +
            '  <div class="cat-card-media"><img src="' + esc(c.cover_url || 'assets/images/marca/cursos-birrete.png') + '" alt="' + esc(c.title) + '"></div>' +
            '  <div class="cat-card-body">' +
            '    <h3>' + esc(c.title || 'Curso Encardomy') + '</h3>' +
            '    <p>' + esc(c.subtitle || '') + '</p>' +
            '    <div class="cat-card-meta"><span>' + esc(statusText) + '</span></div>' +
            '    <div class="cat-card-foot">' + action + '</div>' +
            '  </div>' +
            '</article>'
          );
        }).join('');

        listView.innerHTML = '<div class="cat-grid">' + cardsHtml + '</div>';
        listView.querySelectorAll('[data-open-enroll]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var i = parseInt(btn.getAttribute('data-open-enroll'), 10);
            if (enrolls[i]) openCourse(enrolls[i]);
          });
        });
      });
    });
  }
})();
