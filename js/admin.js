/**
 * ENCARDOMY — PANEL ADMINISTRADOR PRIVADO (js/admin.js)
 * Autorizado exclusivamente para:
 *   encardomy@gmail.com | shamynket@gmail.com | shaminket@gmail.com
 */
(function () {
  var SUPABASE_URL = 'https://gaabgjjgzqnnsgbtltfx.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_xcLAw24iNMj4S1te8P181Q_-X3hv9w1';
  var WA_URL = 'https://wa.me/525571985641';
  var ADMIN_EMAILS = [
    'encardomy@gmail.com',
    'shamynket@gmail.com',
    'shaminket@gmail.com'
  ];

  if (!window.supabase || !window.supabase.createClient) {
    console.error('Supabase JS no cargó correctamente.');
    return;
  }

  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  var state = {
    user: null,
    profiles: [],
    courses: [],
    enrollments: [],
    lessons: [],
    orders: { pedidos: [], voyPorTi: [], sheetUrl: '', loaded: false },
    adminPin: ''
  };

  try {
    state.adminPin = sessionStorage.getItem('enc_adm_pin') || '';
  } catch (e) {}

  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtMXN(n) {
    var num = Math.round(Number(n || 0) * 100) / 100;
    return '$' + num.toFixed(2) + ' MXN';
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleDateString('es-MX', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (e) {
      return iso;
    }
  }

  function daysLeft(iso) {
    if (!iso) return 0;
    return Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  }

  function isAdminEmail(email) {
    return ADMIN_EMAILS.indexOf(String(email || '').trim().toLowerCase()) !== -1;
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $('adm-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-open');
    }, 3200);
  }

  function setGateMsg(text, ok) {
    var el = $('adm-gate-msg');
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('is-ok', !!ok);
  }

  function openModal(id) {
    var el = $(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    var el = $(id);
    if (el) el.hidden = true;
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('.adm-modal').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.hidden = true;
    });
  });

  /* ========================================================================
     TABS
     ======================================================================== */
  document.querySelectorAll('[data-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-tab');
      document.querySelectorAll('[data-tab]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      document.querySelectorAll('[data-tab-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-tab-panel') !== target;
      });
    });
  });

  /* ========================================================================
     AUTENTICACIÓN Y VERIFICACIÓN DE ADMINISTRADOR
     ======================================================================== */
  function showLoginGate() {
    $('adm-gate').hidden = false;
    $('adm-app').hidden = true;
    $('adm-login-form').hidden = false;
    $('adm-denied-box').hidden = true;
    $('adm-gate-title').textContent = 'Acceso de administrador';
    $('adm-gate-sub').textContent = 'Inicia sesión con uno de los 3 correos autorizados de Encardomy / ShaMynKet.';
  }

  function showDeniedGate(email) {
    $('adm-gate').hidden = false;
    $('adm-app').hidden = true;
    $('adm-login-form').hidden = true;
    $('adm-denied-box').hidden = false;
    $('adm-denied-email').textContent = email || '';
    $('adm-gate-title').textContent = 'Acceso restringido';
    $('adm-gate-sub').textContent = 'Esta sección es exclusiva para administración.';
  }

  function enterAdminApp(user) {
    state.user = user;
    $('adm-gate').hidden = true;
    $('adm-app').hidden = false;
    $('adm-user-badge').textContent = 'Conectado como ' + user.email;
    loadAllSupabaseData();
    if (state.adminPin) {
      $('adm-pin-input').value = state.adminPin;
      loadOrdersFromSheets(state.adminPin, true);
    }
  }

  $('adm-login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = $('adm-email').value.trim().toLowerCase();
    var password = $('adm-pass').value;
    var btn = $('adm-login-btn');

    if (!isAdminEmail(email)) {
      setGateMsg('Este correo no está en la lista de administradores autorizados.');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Verificando...';
    setGateMsg('');

    sb.auth.signInWithPassword({ email: email, password: password }).then(function (res) {
      btn.disabled = false;
      btn.textContent = 'Entrar al panel';
      if (res.error) {
        setGateMsg('No pudimos iniciar sesión: ' + res.error.message);
        return;
      }
      if (res.data && res.data.user) {
        enterAdminApp(res.data.user);
      }
    }).catch(function (err) {
      btn.disabled = false;
      btn.textContent = 'Entrar al panel';
      setGateMsg('Error de conexión: ' + ((err && err.message) || 'intenta de nuevo.'));
    });
  });

  function doLogout() {
    try { sessionStorage.removeItem('enc_adm_pin'); } catch (e) {}
    state.adminPin = '';
    sb.auth.signOut().then(function () {
      showLoginGate();
      setGateMsg('Sesión cerrada.', true);
    });
  }

  $('adm-logout-btn').addEventListener('click', doLogout);
  $('adm-denied-logout').addEventListener('click', doLogout);

  $('adm-refresh-all').addEventListener('click', function () {
    loadAllSupabaseData();
    if (state.adminPin) loadOrdersFromSheets(state.adminPin, true);
    toast('Actualizando datos...');
  });

  sb.auth.getSession().then(function (res) {
    var session = res && res.data && res.data.session;
    if (!session || !session.user) {
      showLoginGate();
      return;
    }
    if (!isAdminEmail(session.user.email)) {
      showDeniedGate(session.user.email);
      return;
    }
    enterAdminApp(session.user);
  });

  /* ========================================================================
     CARGA PRINCIPAL DE SUPABASE
     ======================================================================== */
  function loadAllSupabaseData() {
    Promise.all([
      sb.from('profiles').select('*').order('full_name', { ascending: true }),
      sb.from('courses').select('*').order('sort_order', { ascending: true }),
      sb.from('enrollments').select('*').order('created_at', { ascending: false })
    ]).then(function (results) {
      var profRes = results[0];
      var crsRes = results[1];
      var enrRes = results[2];

      if (profRes.error || enrRes.error) {
        toast('Falta ejecutar backend/supabase-admin.sql en Supabase para leer todos los usuarios.');
      }

      state.profiles = (profRes && profRes.data) || [];
      state.courses = (crsRes && crsRes.data) || [];
      state.enrollments = (enrRes && enrRes.data) || [];

      renderKPIs();
      renderUsersTable();
      renderCoursesGrid();
      populateCourseSelects();
      loadLessonsForSelectedCourse();
    }).catch(function (err) {
      var tbody = $('adm-users-tbody');
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="4" class="adm-empty">Error al cargar datos de Supabase: ' + esc((err && err.message) || 'revisa tu conexión') + '</td></tr>';
      }
      toast('Error al cargar datos de Supabase.');
    });
  }

  function classifyEnrollment(en, courseMap) {
    var c = courseMap[en.course_id] || {};
    var startIso = en.starts_at || c.launch_at || '';
    var nowMs = Date.now();
    if (en.status === 'active' && startIso && new Date(startIso).getTime() > nowMs) {
      return 'presale';
    }
    if (en.status === 'active' && daysLeft(en.expires_at) > 0) {
      return 'active';
    }
    return 'expired';
  }

  function renderKPIs() {
    var courseMap = {};
    state.courses.forEach(function (c) { courseMap[c.id] = c; });

    var activeCount = 0;
    var presaleCount = 0;
    var expiredCount = 0;

    state.enrollments.forEach(function (en) {
      var kind = classifyEnrollment(en, courseMap);
      if (kind === 'active') activeCount += 1;
      else if (kind === 'presale') presaleCount += 1;
      else expiredCount += 1;
    });

    $('kpi-users').textContent = String(state.profiles.length);
    $('kpi-active').textContent = String(activeCount);
    $('kpi-presale').textContent = String(presaleCount);
    $('kpi-expired').textContent = String(expiredCount);

    if (state.orders.loaded) {
      var all = state.orders.pedidos.concat(state.orders.voyPorTi);
      var paid = all.filter(function (o) {
        var st = String(o.estado || '').toUpperCase();
        return st === 'PAGADO' || st === 'ENTREGADO';
      });
      var sum = paid.reduce(function (acc, o) { return acc + Number(o.total || 0); }, 0);
      $('kpi-orders').textContent = String(paid.length);
      $('kpi-revenue').textContent = fmtMXN(sum) + ' acumulados';
    }
  }

  /* ========================================================================
     TAB 1: USUARIOS Y ACCESOS
     ======================================================================== */
  function renderUsersTable() {
    var tbody = $('adm-users-tbody');
    var q = ($('adm-user-search').value || '').trim().toLowerCase();
    var filter = $('adm-user-filter').value || 'all';

    var courseMap = {};
    state.courses.forEach(function (c) { courseMap[c.id] = c; });

    var enrollsByUser = {};
    state.enrollments.forEach(function (en) {
      if (!enrollsByUser[en.user_id]) enrollsByUser[en.user_id] = [];
      enrollsByUser[en.user_id].push(en);
    });

    var filtered = state.profiles.filter(function (u) {
      var uEnrolls = enrollsByUser[u.id] || [];
      var text = ((u.full_name || '') + ' ' + (u.email || '') + ' ' + (u.school || '')).toLowerCase();
      if (q && text.indexOf(q) === -1) return false;

      if (filter === 'none') return uEnrolls.length === 0;
      if (filter === 'active') return uEnrolls.some(function (en) { return classifyEnrollment(en, courseMap) === 'active'; });
      if (filter === 'presale') return uEnrolls.some(function (en) { return classifyEnrollment(en, courseMap) === 'presale'; });
      if (filter === 'expired') return uEnrolls.some(function (en) { return classifyEnrollment(en, courseMap) === 'expired'; });
      return true;
    });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="adm-empty">No hay usuarios que coincidan con este filtro.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (u) {
      var list = enrollsByUser[u.id] || [];
      var enrollHtml = list.length
        ? '<div class="adm-enroll-list">' + list.map(function (en) {
            var c = courseMap[en.course_id] || { title: 'Curso' };
            var kind = classifyEnrollment(en, courseMap);
            var pill = en.status !== 'active'
              ? '<span class="adm-pill adm-pill-warn">Pausado · Vence ' + esc(fmtDate(en.expires_at)) + '</span>'
              : (kind === 'presale'
                ? '<span class="adm-pill adm-pill-blue">Preventa · Estrena ' + esc(fmtDate(en.starts_at || c.launch_at)) + '</span>'
                : (kind === 'active'
                  ? '<span class="adm-pill adm-pill-ok">Activo · ' + daysLeft(en.expires_at) + ' d · Vence ' + esc(fmtDate(en.expires_at)) + '</span>'
                  : '<span class="adm-pill adm-pill-bad">Vencido · ' + esc(fmtDate(en.expires_at)) + '</span>'));

            var toggleLabel = en.status === 'active' ? 'Pausar' : 'Activar';
            return (
              '<div class="adm-enroll-item">' +
              '  <div>' +
              '    <strong style="display:block;font-size:0.84rem;color:#12386A;">' + esc(c.title) + '</strong>' +
              '    ' + pill +
              (en.folio_clip ? ' <span class="adm-user-meta" style="display:inline;margin-left:4px;">Folio: ' + esc(en.folio_clip) + '</span>' : '') +
              '  </div>' +
              '  <div class="adm-enroll-actions">' +
              '    <button type="button" class="adm-btn adm-btn-soft adm-btn-sm" data-add-days="' + esc(en.id) + '">+10 días</button>' +
              '    <button type="button" class="adm-btn adm-btn-soft adm-btn-sm" data-toggle-enroll="' + esc(en.id) + '" data-next-status="' + (en.status === 'active' ? 'pause' : 'active') + '">' + toggleLabel + '</button>' +
              '    <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" data-delete-enroll="' + esc(en.id) + '">Quitar</button>' +
              '  </div>' +
              '</div>'
            );
          }).join('') + '</div>'
        : '<span class="adm-user-meta">Sin cursos inscritos</span>';

      return (
        '<tr>' +
        '  <td><span class="adm-user-name">' + esc(u.full_name || 'Sin nombre') + '</span><span class="adm-user-meta">' + esc(u.email || '') + '</span></td>' +
        '  <td>' + esc(u.school || '—') + '</td>' +
        '  <td>' + enrollHtml + '</td>' +
        '  <td><button type="button" class="adm-btn adm-btn-accent adm-btn-sm" data-quick-assign="' + esc(u.id) + '">+ Curso</button></td>' +
        '</tr>'
      );
    }).join('');

    tbody.querySelectorAll('[data-quick-assign]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openAssignModal(btn.getAttribute('data-quick-assign'));
      });
    });

    tbody.querySelectorAll('[data-add-days]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-add-days');
        var en = state.enrollments.find(function (e) { return String(e.id) === String(id); });
        if (!en) return;
        var baseMs = Math.max(Date.now(), new Date(en.expires_at || Date.now()).getTime());
        var nextIso = new Date(baseMs + 10 * 24 * 60 * 60 * 1000).toISOString();
        btn.disabled = true;
        sb.from('enrollments').update({ expires_at: nextIso, status: 'active' }).eq('id', en.id).then(function (res) {
          btn.disabled = false;
          if (res.error) { toast('Error al sumar días: ' + res.error.message); return; }
          toast('+10 días agregados correctamente.');
          loadAllSupabaseData();
        });
      });
    });

    function tryUpdateEnrollStatus(id, candidates, idx, onDone) {
      var st = candidates[idx];
      sb.from('enrollments').update({ status: st }).eq('id', id).then(function (res) {
        if (!res.error) { onDone(null, st); return; }
        if (idx + 1 < candidates.length && String(res.error.message || '').indexOf('check constraint') !== -1) {
          tryUpdateEnrollStatus(id, candidates, idx + 1, onDone);
          return;
        }
        onDone(res.error, null);
      });
    }

    tbody.querySelectorAll('[data-toggle-enroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-toggle-enroll');
        var action = btn.getAttribute('data-next-status');
        var candidates = action === 'active' ? ['active'] : ['revoked', 'expired', 'cancelled', 'paused'];
        btn.disabled = true;
        tryUpdateEnrollStatus(id, candidates, 0, function (err) {
          btn.disabled = false;
          if (err) { toast('Error al actualizar estado: ' + err.message); return; }
          toast(action === 'active' ? 'Acceso activado.' : 'Acceso pausado.');
          loadAllSupabaseData();
        });
      });
    });

    tbody.querySelectorAll('[data-delete-enroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-delete-enroll');
        if (!window.confirm('¿Quitar este curso asignado al usuario?')) return;
        btn.disabled = true;
        sb.from('enrollments').delete().eq('id', id).then(function (res) {
          btn.disabled = false;
          if (res.error) { toast('Error al quitar acceso: ' + res.error.message); return; }
          toast('Acceso eliminado.');
          loadAllSupabaseData();
        });
      });
    });
  }

  $('adm-user-search').addEventListener('input', renderUsersTable);
  $('adm-user-filter').addEventListener('change', renderUsersTable);

  function openAssignModal(preUserId) {
    var userSel = $('assign-user');
    var courseSel = $('assign-course');
    userSel.innerHTML = state.profiles.map(function (u) {
      return '<option value="' + esc(u.id) + '">' + esc((u.full_name || 'Sin nombre') + ' (' + (u.email || '') + ')') + '</option>';
    }).join('');
    courseSel.innerHTML = state.courses.map(function (c) {
      return '<option value="' + esc(c.id) + '">' + esc(c.title) + '</option>';
    }).join('');
    if (preUserId) userSel.value = preUserId;
    $('assign-folio').value = '';
    openModal('modal-assign');
  }

  $('adm-open-assign').addEventListener('click', function () { openAssignModal(''); });

  $('form-assign').addEventListener('submit', function (e) {
    e.preventDefault();
    var userId = $('assign-user').value;
    var courseId = $('assign-course').value;
    var days = Math.max(1, parseInt($('assign-days').value, 10) || 30);
    var folio = $('assign-folio').value.trim() || 'ADMIN-MANUAL';
    var fromLaunch = $('assign-from-launch').checked;

    var course = state.courses.find(function (c) { return String(c.id) === String(courseId); });
    var startDate = new Date();
    if (fromLaunch && course && course.launch_at && new Date(course.launch_at).getTime() > Date.now()) {
      startDate = new Date(course.launch_at);
    }
    var endDate = new Date(startDate.getTime() + days * 24 * 60 * 60 * 1000);

    var row = {
      user_id: userId,
      course_id: courseId,
      status: 'active',
      starts_at: startDate.toISOString(),
      expires_at: endDate.toISOString(),
      folio_clip: folio
    };

    sb.from('enrollments').insert(row).then(function (res) {
      if (res.error) {
        toast('Error al asignar curso: ' + res.error.message);
        return;
      }
      closeModal('modal-assign');
      toast('Curso asignado con éxito.');
      loadAllSupabaseData();
    });
  });

  /* ========================================================================
     TAB 2: PEDIDOS CLIP (GOOGLE SHEETS)
     ======================================================================== */
  function loadOrdersFromSheets(pin, silent) {
    var apiUrl = window.ENCARDOMY_CHECKOUT_API_URL || '';
    var msgEl = $('adm-pin-msg');
    if (!apiUrl) {
      msgEl.textContent = 'No se encontró ENCARDOMY_CHECKOUT_API_URL.';
      return;
    }
    if (!pin) {
      msgEl.textContent = 'Escribe tu ADMIN_PIN o DEV_PIN.';
      return;
    }

    if (!silent) msgEl.textContent = 'Conectando con Google Sheets...';
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'admin_orders', adminPin: pin })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok) {
          throw new Error((data && data.error) || 'No se pudieron leer los pedidos.');
        }
        state.adminPin = pin;
        try { sessionStorage.setItem('enc_adm_pin', pin); } catch (e) {}
        state.orders = {
          pedidos: data.pedidos || [],
          voyPorTi: data.voyPorTi || [],
          sheetUrl: data.sheetUrl || '',
          loaded: true
        };
        $('adm-pin-box').hidden = true;
        $('adm-orders-controls').hidden = false;
        $('adm-orders-wrap').hidden = false;
        $('adm-orders-reload').hidden = false;
        if (data.sheetUrl) {
          $('adm-sheet-link').href = data.sheetUrl;
          $('adm-sheet-link').hidden = false;
        }
        renderKPIs();
        renderOrdersTable();
        if (!silent) toast('Google Sheets conectado.');
      })
      .catch(function (err) {
        msgEl.textContent = (err && err.message) ? err.message : 'Error al conectar.';
      });
  }

  $('adm-pin-connect').addEventListener('click', function () {
    loadOrdersFromSheets($('adm-pin-input').value.trim(), false);
  });

  $('adm-orders-reload').addEventListener('click', function () {
    loadOrdersFromSheets(state.adminPin, false);
  });

  function statusPill(estado) {
    var st = String(estado || '').toUpperCase();
    if (st === 'PAGADO') return '<span class="adm-pill adm-pill-ok">PAGADO</span>';
    if (st === 'ENTREGADO') return '<span class="adm-pill adm-pill-blue">ENTREGADO</span>';
    if (st.indexOf('CANCEL') !== -1 || st.indexOf('EXPIR') !== -1) return '<span class="adm-pill adm-pill-bad">' + esc(estado) + '</span>';
    return '<span class="adm-pill adm-pill-warn">' + esc(estado || 'Pendiente') + '</span>';
  }

  function renderOrdersTable() {
    var source = $('adm-orders-source').value;
    var statusFilter = $('adm-orders-status').value;
    var q = ($('adm-orders-search').value || '').trim().toLowerCase();
    var thead = $('adm-orders-thead');
    var tbody = $('adm-orders-tbody');

    var rows = source === 'voy' ? state.orders.voyPorTi : state.orders.pedidos;
    var filtered = rows.filter(function (r) {
      var st = String(r.estado || '');
      if (statusFilter !== 'all' && st.toUpperCase().indexOf(statusFilter.toUpperCase()) === -1) return false;
      if (q) {
        var blob = JSON.stringify(r).toLowerCase();
        if (blob.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (source === 'voy') {
      thead.innerHTML = '<tr><th>Folio / Fecha</th><th>Estado</th><th>Total</th><th>Visita (CDMX)</th><th>Cliente / Drive</th><th>Acción</th></tr>';
    } else {
      thead.innerHTML = '<tr><th>Folio / Fecha</th><th>Estado</th><th>Total</th><th>Servicio y detalle</th><th>Cliente / Material</th><th>Acción</th></tr>';
    }

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="adm-empty">No hay pedidos con este filtro.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (r) {
      var driveLink = /^https?:\/\//i.test(r.driveUrl || '')
        ? '<a href="' + esc(r.driveUrl) + '" target="_blank" rel="noopener" class="adm-btn adm-btn-soft adm-btn-sm">Drive ↗</a>'
        : '<span class="adm-user-meta">' + esc(r.driveUrl || 'Sin Drive aún') + '</span>';

      var waText = 'Hola, te escribimos de Encardomy sobre tu pedido con folio ' + r.folio + '.';
      var waBtn = '<a href="' + WA_URL + '?text=' + encodeURIComponent(waText) + '" target="_blank" rel="noopener" class="adm-btn adm-btn-soft adm-btn-sm">WhatsApp</a>';

      var doneBtn = String(r.estado || '').toUpperCase() === 'PAGADO'
        ? '<button type="button" class="adm-btn adm-btn-primary adm-btn-sm" data-mark-delivered="' + esc(r.folio) + '">Marcar entregado</button>'
        : '';

      if (source === 'voy') {
        return (
          '<tr>' +
          '  <td><span class="adm-user-name">' + esc(r.folio) + '</span><span class="adm-user-meta">' + esc(r.fecha) + '</span></td>' +
          '  <td>' + statusPill(r.estado) + '</td>' +
          '  <td><strong>' + fmtMXN(r.total) + '</strong><span class="adm-user-meta">Entrada: ' + fmtMXN(r.costoEntrada) + '</span></td>' +
          '  <td><span class="adm-user-name">' + esc(r.lugar) + ' (' + esc(r.tipoEvento) + ')</span><span class="adm-user-meta">' + esc(r.alcaldia) + ' · ' + esc(r.fechaEvento) + '</span><span class="adm-user-meta">' + esc(r.direccion) + '</span></td>' +
          '  <td><span class="adm-user-name">' + esc(r.cliente || '—') + '</span>' + driveLink + '</td>' +
          '  <td><div class="adm-enroll-actions">' + doneBtn + waBtn + '</div></td>' +
          '</tr>'
        );
      }

      return (
        '<tr>' +
        '  <td><span class="adm-user-name">' + esc(r.folio) + '</span><span class="adm-user-meta">' + esc(r.fecha) + '</span></td>' +
        '  <td>' + statusPill(r.estado) + '</td>' +
        '  <td><strong>' + fmtMXN(r.total) + '</strong><span class="adm-user-meta">' + esc(r.recibo ? 'Recibo ' + r.recibo : '') + '</span></td>' +
        '  <td><span class="adm-user-name">' + esc(r.producto) + '</span><span class="adm-user-meta">' + esc([r.extension, r.tiempo].filter(Boolean).join(' · ')) + '</span></td>' +
        '  <td><span class="adm-user-name">' + esc(r.cliente || '—') + '</span><span class="adm-user-meta">' + esc(r.tema || '') + '</span>' + driveLink + '</td>' +
        '  <td><div class="adm-enroll-actions">' + doneBtn + waBtn + '</div></td>' +
        '</tr>'
      );
    }).join('');

    tbody.querySelectorAll('[data-mark-delivered]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var folio = btn.getAttribute('data-mark-delivered');
        btn.disabled = true;
        fetch(window.ENCARDOMY_CHECKOUT_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'admin_update_order', adminPin: state.adminPin, folio: folio, estado: 'ENTREGADO' })
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (!res || !res.ok) throw new Error((res && res.error) || 'No se pudo actualizar.');
            toast('Pedido ' + folio + ' marcado como ENTREGADO.');
            loadOrdersFromSheets(state.adminPin, true);
          })
          .catch(function (err) {
            btn.disabled = false;
            toast('Error: ' + err.message);
          });
      });
    });
  }

  $('adm-orders-source').addEventListener('change', renderOrdersTable);
  $('adm-orders-status').addEventListener('change', renderOrdersTable);
  $('adm-orders-search').addEventListener('input', renderOrdersTable);

  /* ========================================================================
     TAB 3: CURSOS Y PREVENTA
     ======================================================================== */
  function renderCoursesGrid() {
    var grid = $('adm-courses-grid');
    if (!state.courses.length) {
      grid.innerHTML = '<div class="adm-empty">No hay cursos registrados en Supabase.</div>';
      return;
    }

    grid.innerHTML = state.courses.map(function (c) {
      var stPill = c.status === 'published'
        ? '<span class="adm-pill adm-pill-ok">Publicado</span>'
        : (c.status === 'presale'
          ? '<span class="adm-pill adm-pill-blue">Preventa · ' + esc(fmtDate(c.launch_at)) + '</span>'
          : '<span class="adm-pill adm-pill-warn">Próximamente</span>');

      return (
        '<article class="adm-course-card">' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
        '    ' + stPill +
        '    <span class="adm-user-meta">Orden #' + esc(c.sort_order || 0) + '</span>' +
        '  </div>' +
        '  <h3>' + esc(c.title) + '</h3>' +
        '  <p>' + esc(c.subtitle || c.description || '') + '</p>' +
        '  <div class="adm-course-foot">' +
        '    <strong style="color:#12386A;">' + fmtMXN(c.price_mxn) + ' · ' + esc(c.validity_days || 30) + ' días</strong>' +
        '    <button type="button" class="adm-btn adm-btn-soft adm-btn-sm" data-edit-course="' + esc(c.id) + '">Editar</button>' +
        '  </div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-edit-course]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = state.courses.find(function (x) { return String(x.id) === String(btn.getAttribute('data-edit-course')); });
        if (c) openCourseModal(c);
      });
    });
  }

  function toDatetimeLocalValue(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    function pad(v) { return v < 10 ? '0' + v : String(v); }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function openCourseModal(c) {
    $('modal-course-title').textContent = c ? 'Editar curso' : 'Nuevo curso';
    $('course-id').value = c ? c.id : '';
    $('course-title').value = c ? (c.title || '') : '';
    $('course-slug').value = c ? (c.slug || '') : '';
    $('course-price').value = c ? Number(c.price_mxn || 213.42) : 213.42;
    $('course-status').value = c ? (c.status || 'presale') : 'presale';
    $('course-days').value = c ? (c.validity_days || 60) : 60;
    $('course-launch').value = c ? toDatetimeLocalValue(c.launch_at) : '';
    $('course-order').value = c ? (c.sort_order || 1) : (state.courses.length + 1);
    $('course-subtitle').value = c ? (c.subtitle || '') : '';
    $('course-desc').value = c ? (c.description || '') : '';
    $('course-cover').value = c ? (c.cover_url || 'assets/images/marca/cursos-birrete.png') : 'assets/images/marca/cursos-birrete.png';
    openModal('modal-course');
  }

  $('adm-new-course-btn').addEventListener('click', function () { openCourseModal(null); });

  $('form-course').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = $('course-id').value.trim();
    var launchVal = $('course-launch').value;
    var payload = {
      title: $('course-title').value.trim(),
      slug: $('course-slug').value.trim().toLowerCase(),
      price_mxn: parseFloat($('course-price').value) || 213.42,
      status: $('course-status').value,
      validity_days: parseInt($('course-days').value, 10) || 30,
      launch_at: launchVal ? new Date(launchVal).toISOString() : null,
      sort_order: parseInt($('course-order').value, 10) || 1,
      subtitle: $('course-subtitle').value.trim(),
      description: $('course-desc').value.trim(),
      cover_url: $('course-cover').value.trim() || 'assets/images/marca/cursos-birrete.png'
    };

    var query = id
      ? sb.from('courses').update(payload).eq('id', id)
      : sb.from('courses').insert(payload);

    query.then(function (res) {
      if (res.error) { toast('Error al guardar curso: ' + res.error.message); return; }
      closeModal('modal-course');
      toast('Curso guardado.');
      loadAllSupabaseData();
    });
  });

  /* ========================================================================
     TAB 4: LECCIONES Y VIDEOS
     ======================================================================== */
  function populateCourseSelects() {
    var sel = $('adm-lesson-course');
    var prev = sel.value;
    sel.innerHTML = state.courses.map(function (c) {
      return '<option value="' + esc(c.id) + '">' + esc(c.title) + '</option>';
    }).join('');
    if (prev && state.courses.some(function (c) { return String(c.id) === String(prev); })) {
      sel.value = prev;
    }
  }

  function loadLessonsForSelectedCourse() {
    var courseId = $('adm-lesson-course').value;
    var tbody = $('adm-lessons-tbody');
    if (!courseId) {
      tbody.innerHTML = '<tr><td colspan="5" class="adm-empty">Crea o selecciona un curso primero.</td></tr>';
      return;
    }
    sb.from('lessons').select('*').eq('course_id', courseId).order('sort_order', { ascending: true }).then(function (res) {
      state.lessons = (res && res.data) || [];
      if (!state.lessons.length) {
        tbody.innerHTML = '<tr><td colspan="5" class="adm-empty">Este curso aún no tiene lecciones cargadas. Usa "+ Agregar lección".</td></tr>';
        return;
      }
      tbody.innerHTML = state.lessons.map(function (l) {
        return (
          '<tr>' +
          '  <td><strong>#' + esc(l.sort_order) + '</strong></td>' +
          '  <td><span class="adm-user-name">' + esc(l.title) + '</span><span class="adm-user-meta">' + esc(l.description || '') + '</span></td>' +
          '  <td><span class="adm-pill adm-pill-blue">' + esc(l.video_provider || 'bunny') + '</span><span class="adm-user-meta">' + esc(l.video_ref || 'Sin video') + '</span></td>' +
          '  <td>' + (l.resource_url ? '<a href="' + esc(l.resource_url) + '" target="_blank" rel="noopener" class="adm-btn adm-btn-soft adm-btn-sm">Ver ↗</a>' : '—') + '</td>' +
          '  <td><div class="adm-enroll-actions">' +
          '    <button type="button" class="adm-btn adm-btn-soft adm-btn-sm" data-edit-lesson="' + esc(l.id) + '">Editar</button>' +
          '    <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" data-del-lesson="' + esc(l.id) + '">Borrar</button>' +
          '  </div></td>' +
          '</tr>'
        );
      }).join('');

      tbody.querySelectorAll('[data-edit-lesson]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var l = state.lessons.find(function (x) { return String(x.id) === String(btn.getAttribute('data-edit-lesson')); });
          if (l) openLessonModal(l);
        });
      });

      tbody.querySelectorAll('[data-del-lesson]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-del-lesson');
          if (!window.confirm('¿Borrar esta lección de forma permanente?')) return;
          sb.from('lessons').delete().eq('id', id).then(function (r) {
            if (r.error) { toast('Error al borrar: ' + r.error.message); return; }
            toast('Lección eliminada.');
            loadLessonsForSelectedCourse();
          });
        });
      });
    });
  }

  $('adm-lesson-course').addEventListener('change', loadLessonsForSelectedCourse);

  function openLessonModal(l) {
    $('modal-lesson-title').textContent = l ? 'Editar lección' : 'Nueva lección';
    $('lesson-id').value = l ? l.id : '';
    $('lesson-title').value = l ? (l.title || '') : '';
    $('lesson-provider').value = l ? (l.video_provider || 'bunny') : 'bunny';
    $('lesson-order').value = l ? (l.sort_order || 1) : (state.lessons.length + 1);
    $('lesson-ref').value = l ? (l.video_ref || '') : '';
    $('lesson-resource').value = l ? (l.resource_url || '') : '';
    $('lesson-desc').value = l ? (l.description || '') : '';
    openModal('modal-lesson');
  }

  $('adm-new-lesson-btn').addEventListener('click', function () {
    if (!$('adm-lesson-course').value) { toast('Selecciona un curso primero.'); return; }
    openLessonModal(null);
  });

  $('form-lesson').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = $('lesson-id').value.trim();
    var courseId = $('adm-lesson-course').value;
    var payload = {
      course_id: courseId,
      title: $('lesson-title').value.trim(),
      video_provider: $('lesson-provider').value,
      sort_order: parseInt($('lesson-order').value, 10) || 1,
      video_ref: $('lesson-ref').value.trim(),
      resource_url: $('lesson-resource').value.trim() || null,
      description: $('lesson-desc').value.trim()
    };

    var query = id
      ? sb.from('lessons').update(payload).eq('id', id)
      : sb.from('lessons').insert(payload);

    query.then(function (res) {
      if (res.error) { toast('Error al guardar lección: ' + res.error.message); return; }
      closeModal('modal-lesson');
      toast('Lección guardada.');
      loadLessonsForSelectedCourse();
    });
  });
})();
