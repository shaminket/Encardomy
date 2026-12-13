(function () {
  'use strict';

  var tabs = document.querySelectorAll('[data-tool-tab]');
  var panels = document.querySelectorAll('[data-tool-panel]');
  var bridgeEl = document.getElementById('tool-bridge');
  var bridgeTitle = document.getElementById('tool-bridge-title');
  var bridgeDesc = document.getElementById('tool-bridge-desc');

  function activateTab(name) {
    tabs.forEach(function (btn) {
      var active = btn.getAttribute('data-tool-tab') === name;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-tool-panel') !== name;
    });
    if (bridgeEl) bridgeEl.hidden = true;
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.getAttribute('data-tool-tab'));
    });
  });

  function showBridge(title, desc) {
    if (!bridgeEl) return;
    if (bridgeTitle) bridgeTitle.textContent = title;
    if (bridgeDesc) bridgeDesc.textContent = desc;
    bridgeEl.hidden = false;
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function downloadBytes(bytes, filename) {
    var blob = new Blob([bytes], { type: 'application/pdf' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function setStatus(el, text, isOk) {
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-ok', Boolean(isOk));
  }

  function bindDropzone(zoneEl, inputEl, onFiles) {
    if (!zoneEl || !inputEl) return;
    inputEl.addEventListener('change', function () {
      if (inputEl.files && inputEl.files.length) {
        onFiles(Array.from(inputEl.files));
        inputEl.value = '';
      }
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      zoneEl.addEventListener(ev, function (e) {
        e.preventDefault();
        zoneEl.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      zoneEl.addEventListener(ev, function (e) {
        e.preventDefault();
        zoneEl.classList.remove('is-dragover');
      });
    });
    zoneEl.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        onFiles(Array.from(e.dataTransfer.files));
      }
    });
  }

  function parsePageRanges(rangeStr, totalPages) {
    var clean = (rangeStr || '').trim();
    if (!clean) return null;
    var parts = clean.split(',');
    var indices = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (!part) continue;
      if (part.indexOf('-') !== -1) {
        var bounds = part.split('-');
        if (bounds.length !== 2) return null;
        var start = parseInt(bounds[0].trim(), 10);
        var end = parseInt(bounds[1].trim(), 10);
        if (isNaN(start) || isNaN(end) || start < 1 || end > totalPages || start > end) return null;
        for (var p = start; p <= end; p++) indices.push(p - 1);
      } else {
        var single = parseInt(part, 10);
        if (isNaN(single) || single < 1 || single > totalPages) return null;
        indices.push(single - 1);
      }
    }
    return indices.length ? indices : null;
  }

  function getPdfLib() {
    if (!window.PDFLib) {
      throw new Error('La librería de PDF aún está cargando. Espera un segundo e intenta de nuevo.');
    }
    return window.PDFLib;
  }

  /* ===================== 1. UNIR PDFs ===================== */
  var mergeFiles = [];
  var mergeListEl = document.getElementById('merge-list');
  var mergeStatusEl = document.getElementById('merge-status');
  var mergeBtn = document.getElementById('merge-run');

  function renderMergeList() {
    if (!mergeListEl) return;
    mergeListEl.innerHTML = '';
    mergeFiles.forEach(function (file, idx) {
      var row = document.createElement('div');
      row.className = 'tool-file-item';
      row.innerHTML =
        '<div class="tool-file-meta"><strong>' + (idx + 1) + '. ' + file.name + '</strong><span>' + formatBytes(file.size) + '</span></div>' +
        '<div class="tool-file-actions">' +
          '<button type="button" class="tool-mini-btn" data-act="up" aria-label="Subir">↑</button>' +
          '<button type="button" class="tool-mini-btn" data-act="down" aria-label="Bajar">↓</button>' +
          '<button type="button" class="tool-mini-btn" data-act="del" aria-label="Quitar">×</button>' +
        '</div>';
      row.querySelector('[data-act="up"]').addEventListener('click', function () {
        if (idx === 0) return;
        var tmp = mergeFiles[idx - 1];
        mergeFiles[idx - 1] = mergeFiles[idx];
        mergeFiles[idx] = tmp;
        renderMergeList();
      });
      row.querySelector('[data-act="down"]').addEventListener('click', function () {
        if (idx === mergeFiles.length - 1) return;
        var tmp = mergeFiles[idx + 1];
        mergeFiles[idx + 1] = mergeFiles[idx];
        mergeFiles[idx] = tmp;
        renderMergeList();
      });
      row.querySelector('[data-act="del"]').addEventListener('click', function () {
        mergeFiles.splice(idx, 1);
        renderMergeList();
      });
      mergeListEl.appendChild(row);
    });
    if (mergeBtn) mergeBtn.disabled = mergeFiles.length < 2;
    setStatus(
      mergeStatusEl,
      mergeFiles.length < 2 ? 'Agrega al menos 2 archivos PDF para unirlos.' : mergeFiles.length + ' archivos listos para unir.',
      false
    );
  }

  bindDropzone(document.getElementById('merge-dropzone'), document.getElementById('merge-input'), function (files) {
    files.forEach(function (f) {
      if (f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')) {
        mergeFiles.push(f);
      }
    });
    renderMergeList();
  });

  if (mergeBtn) {
    mergeBtn.addEventListener('click', async function () {
      if (mergeFiles.length < 2) return;
      mergeBtn.disabled = true;
      setStatus(mergeStatusEl, 'Uniendo archivos en tu navegador...', false);
      try {
        var PDFLib = getPdfLib();
        var merged = await PDFLib.PDFDocument.create();
        for (var i = 0; i < mergeFiles.length; i++) {
          var buf = await mergeFiles[i].arrayBuffer();
          var doc = await PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
          var pages = await merged.copyPages(doc, doc.getPageIndices());
          pages.forEach(function (p) { merged.addPage(p); });
        }
        var out = await merged.save();
        downloadBytes(out, 'encardomy-unido.pdf');
        setStatus(mergeStatusEl, 'Listo: tu PDF unido ya se descargó (' + merged.getPageCount() + ' páginas).', true);
        showBridge(
          'Tu PDF unido ya se descargó.',
          '¿Esos archivos son para una exposición o un examen? Te ahorramos horas armando tus diapositivas 20 × 20 o tu guía de estudio personalizada.'
        );
      } catch (err) {
        setStatus(mergeStatusEl, 'No se pudo procesar uno de los PDFs (revisa que no tenga contraseña).', false);
      } finally {
        mergeBtn.disabled = mergeFiles.length < 2;
      }
    });
  }

  /* ===================== 2. DIVIDIR / EXTRAER PDF ===================== */
  var splitFile = null;
  var splitTotalPages = 0;
  var splitMetaEl = document.getElementById('split-meta');
  var splitRangeEl = document.getElementById('split-range');
  var splitStatusEl = document.getElementById('split-status');
  var splitBtn = document.getElementById('split-run');

  bindDropzone(document.getElementById('split-dropzone'), document.getElementById('split-input'), async function (files) {
    var f = files.find(function (x) { return x.type === 'application/pdf' || x.name.toLowerCase().endsWith('.pdf'); });
    if (!f) return;
    splitFile = f;
    setStatus(splitStatusEl, 'Leyendo páginas del PDF...', false);
    try {
      var PDFLib = getPdfLib();
      var doc = await PDFLib.PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
      splitTotalPages = doc.getPageCount();
      if (splitMetaEl) {
        splitMetaEl.innerHTML = '<div class="tool-file-item"><div class="tool-file-meta"><strong>' + f.name + '</strong><span>' + splitTotalPages + ' páginas · ' + formatBytes(f.size) + '</span></div></div>';
      }
      if (splitRangeEl && !splitRangeEl.value) {
        splitRangeEl.value = splitTotalPages > 1 ? '1-' + Math.min(3, splitTotalPages) : '1';
      }
      if (splitBtn) splitBtn.disabled = false;
      setStatus(splitStatusEl, 'Indica las páginas a extraer (del 1 al ' + splitTotalPages + ').', false);
    } catch (err) {
      splitFile = null;
      splitTotalPages = 0;
      if (splitBtn) splitBtn.disabled = true;
      setStatus(splitStatusEl, 'No se pudo abrir el PDF (verifica que no esté protegido con contraseña).', false);
    }
  });

  if (splitBtn) {
    splitBtn.addEventListener('click', async function () {
      if (!splitFile || !splitTotalPages) return;
      var indices = parsePageRanges(splitRangeEl ? splitRangeEl.value : '', splitTotalPages);
      if (!indices) {
        setStatus(splitStatusEl, 'Rango inválido. Usa ejemplos como 1-3, 5, 8-10 dentro de 1 a ' + splitTotalPages + '.', false);
        return;
      }
      splitBtn.disabled = true;
      setStatus(splitStatusEl, 'Extrayendo páginas...', false);
      try {
        var PDFLib = getPdfLib();
        var src = await PDFLib.PDFDocument.load(await splitFile.arrayBuffer(), { ignoreEncryption: true });
        var outDoc = await PDFLib.PDFDocument.create();
        var copied = await outDoc.copyPages(src, indices);
        copied.forEach(function (p) { outDoc.addPage(p); });
        downloadBytes(await outDoc.save(), 'encardomy-paginas.pdf');
        setStatus(splitStatusEl, 'Listo: se extrajeron ' + indices.length + ' páginas.', true);
        showBridge(
          'Páginas extraídas y descargadas.',
          '¿Son lecturas para estudiar o exponer? En Encardomy las convertimos en presentación 20 × 20 o en paquete de repaso para tu examen.'
        );
      } catch (err) {
        setStatus(splitStatusEl, 'Ocurrió un error al extraer las páginas.', false);
      } finally {
        splitBtn.disabled = false;
      }
    });
  }

  /* ===================== 3. FOTOS A PDF ===================== */
  var imgFiles = [];
  var imgListEl = document.getElementById('img-list');
  var imgOrientEl = document.getElementById('img-orientation');
  var imgStatusEl = document.getElementById('img-status');
  var imgBtn = document.getElementById('img-run');

  function renderImgList() {
    if (!imgListEl) return;
    imgListEl.innerHTML = '';
    imgFiles.forEach(function (file, idx) {
      var row = document.createElement('div');
      row.className = 'tool-file-item';
      row.innerHTML =
        '<div class="tool-file-meta"><strong>' + (idx + 1) + '. ' + file.name + '</strong><span>' + formatBytes(file.size) + '</span></div>' +
        '<div class="tool-file-actions">' +
          '<button type="button" class="tool-mini-btn" data-act="up" aria-label="Subir">↑</button>' +
          '<button type="button" class="tool-mini-btn" data-act="down" aria-label="Bajar">↓</button>' +
          '<button type="button" class="tool-mini-btn" data-act="del" aria-label="Quitar">×</button>' +
        '</div>';
      row.querySelector('[data-act="up"]').addEventListener('click', function () {
        if (idx === 0) return;
        var tmp = imgFiles[idx - 1];
        imgFiles[idx - 1] = imgFiles[idx];
        imgFiles[idx] = tmp;
        renderImgList();
      });
      row.querySelector('[data-act="down"]').addEventListener('click', function () {
        if (idx === imgFiles.length - 1) return;
        var tmp = imgFiles[idx + 1];
        imgFiles[idx + 1] = imgFiles[idx];
        imgFiles[idx] = tmp;
        renderImgList();
      });
      row.querySelector('[data-act="del"]').addEventListener('click', function () {
        imgFiles.splice(idx, 1);
        renderImgList();
      });
      imgListEl.appendChild(row);
    });
    if (imgBtn) imgBtn.disabled = imgFiles.length < 1;
    setStatus(
      imgStatusEl,
      imgFiles.length ? imgFiles.length + ' imagen(es) listas para convertir a PDF.' : 'Agrega tus fotos de cuaderno o pizarrón (JPG, PNG o WebP).',
      false
    );
  }

  function fileToJpegBytes(file) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        canvas.toBlob(function (blob) {
          if (!blob) return reject(new Error('No se pudo convertir la imagen.'));
          blob.arrayBuffer().then(resolve).catch(reject);
        }, 'image/jpeg', 0.9);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Formato de imagen no compatible.'));
      };
      img.src = url;
    });
  }

  bindDropzone(document.getElementById('img-dropzone'), document.getElementById('img-input'), function (files) {
    files.forEach(function (f) {
      if (f.type.startsWith('image/')) imgFiles.push(f);
    });
    renderImgList();
  });

  if (imgBtn) {
    imgBtn.addEventListener('click', async function () {
      if (!imgFiles.length) return;
      imgBtn.disabled = true;
      setStatus(imgStatusEl, 'Generando PDF con tus imágenes...', false);
      try {
        var PDFLib = getPdfLib();
        var pdf = await PDFLib.PDFDocument.create();
        var landscape = imgOrientEl && imgOrientEl.value === 'landscape';
        var pageW = landscape ? 792 : 612;
        var pageH = landscape ? 612 : 792;
        var margin = 28;
        for (var i = 0; i < imgFiles.length; i++) {
          var f = imgFiles[i];
          var embedded;
          if (f.type === 'image/png') {
            embedded = await pdf.embedPng(await f.arrayBuffer());
          } else if (f.type === 'image/jpeg' || f.type === 'image/jpg') {
            embedded = await pdf.embedJpg(await f.arrayBuffer());
          } else {
            embedded = await pdf.embedJpg(await fileToJpegBytes(f));
          }
          var page = pdf.addPage([pageW, pageH]);
          var maxW = pageW - margin * 2;
          var maxH = pageH - margin * 2;
          var scale = Math.min(maxW / embedded.width, maxH / embedded.height);
          var drawW = embedded.width * scale;
          var drawH = embedded.height * scale;
          page.drawImage(embedded, {
            x: (pageW - drawW) / 2,
            y: (pageH - drawH) / 2,
            width: drawW,
            height: drawH
          });
        }
        downloadBytes(await pdf.save(), 'encardomy-imagenes.pdf');
        setStatus(imgStatusEl, 'Listo: PDF descargado con ' + imgFiles.length + ' página(s).', true);
        showBridge(
          'Tus fotos ya quedaron en un solo PDF limpio.',
          '¿Esos son apuntes para un examen próximo? Podemos convertirlos en guía exprés, podcast de repaso y simulacro a tu medida.'
        );
      } catch (err) {
        setStatus(imgStatusEl, 'No se pudo convertir alguna imagen. Prueba con JPG o PNG.', false);
      } finally {
        imgBtn.disabled = false;
      }
    });
  }

  /* ===================== 4. ROTAR PDF ===================== */
  var rotFile = null;
  var rotTotalPages = 0;
  var rotMetaEl = document.getElementById('rot-meta');
  var rotAngleEl = document.getElementById('rot-angle');
  var rotRangeEl = document.getElementById('rot-range');
  var rotStatusEl = document.getElementById('rot-status');
  var rotBtn = document.getElementById('rot-run');

  bindDropzone(document.getElementById('rot-dropzone'), document.getElementById('rot-input'), async function (files) {
    var f = files.find(function (x) { return x.type === 'application/pdf' || x.name.toLowerCase().endsWith('.pdf'); });
    if (!f) return;
    rotFile = f;
    try {
      var PDFLib = getPdfLib();
      var doc = await PDFLib.PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
      rotTotalPages = doc.getPageCount();
      if (rotMetaEl) {
        rotMetaEl.innerHTML = '<div class="tool-file-item"><div class="tool-file-meta"><strong>' + f.name + '</strong><span>' + rotTotalPages + ' páginas · ' + formatBytes(f.size) + '</span></div></div>';
      }
      if (rotBtn) rotBtn.disabled = false;
      setStatus(rotStatusEl, 'Elige el giro y, si quieres, páginas específicas (déjalo vacío para girar todas).', false);
    } catch (err) {
      rotFile = null;
      rotTotalPages = 0;
      if (rotBtn) rotBtn.disabled = true;
      setStatus(rotStatusEl, 'No se pudo abrir el PDF.', false);
    }
  });

  if (rotBtn) {
    rotBtn.addEventListener('click', async function () {
      if (!rotFile || !rotTotalPages) return;
      var rangeTxt = rotRangeEl ? rotRangeEl.value.trim() : '';
      var targetIndices = null;
      if (rangeTxt) {
        targetIndices = parsePageRanges(rangeTxt, rotTotalPages);
        if (!targetIndices) {
          setStatus(rotStatusEl, 'Rango inválido. Ejemplo: 1, 3-5 (dentro de 1 a ' + rotTotalPages + ').', false);
          return;
        }
      }
      rotBtn.disabled = true;
      setStatus(rotStatusEl, 'Rotando páginas...', false);
      try {
        var PDFLib = getPdfLib();
        var doc = await PDFLib.PDFDocument.load(await rotFile.arrayBuffer(), { ignoreEncryption: true });
        var delta = parseInt(rotAngleEl ? rotAngleEl.value : '90', 10) || 90;
        var pages = doc.getPages();
        var list = targetIndices || doc.getPageIndices();
        list.forEach(function (i) {
          var current = pages[i].getRotation().angle;
          pages[i].setRotation(PDFLib.degrees((current + delta) % 360));
        });
        downloadBytes(await doc.save(), 'encardomy-rotado.pdf');
        setStatus(rotStatusEl, 'Listo: PDF rotado y descargado.', true);
        showBridge(
          'PDF enderezado y listo para entregar.',
          'Si además necesitas ayuda con una presentación o asesoría 1 a 1 para destrabar una entrega, aquí estamos.'
        );
      } catch (err) {
        setStatus(rotStatusEl, 'Ocurrió un error al rotar el PDF.', false);
      } finally {
        rotBtn.disabled = false;
      }
    });
  }

  /* ===================== 5. CALCULADORA DE EXPOSICIÓN ===================== */
  var speechTextEl = document.getElementById('speech-text');
  var speechPaceEl = document.getElementById('speech-pace');
  var statWords = document.getElementById('stat-words');
  var statTime = document.getElementById('stat-time');
  var statSlides = document.getElementById('stat-slides');
  var statTip = document.getElementById('stat-tip');

  function updateSpeechStats() {
    if (!speechTextEl) return;
    var text = speechTextEl.value.trim();
    var words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    var wpm = parseInt(speechPaceEl ? speechPaceEl.value : '135', 10) || 135;
    var totalSec = Math.round((words / wpm) * 60);
    var mins = Math.floor(totalSec / 60);
    var secs = totalSec % 60;
    var slides = words ? Math.max(1, Math.ceil(totalSec / 45)) : 0;

    if (statWords) statWords.textContent = String(words);
    if (statTime) statTime.textContent = mins + 'm ' + (secs < 10 ? '0' : '') + secs + 's';
    if (statSlides) statSlides.textContent = String(slides);
    if (statTip) {
      if (!words) statTip.textContent = 'Pega tu guion';
      else if (totalSec <= 300) statTip.textContent = 'Ideal 3–5 min';
      else if (totalSec <= 600) statTip.textContent = 'Ritmo 5–10 min';
      else statTip.textContent = 'Recorta relleno';
    }
    if (words >= 80) {
      showBridge(
        '¿Ya tienes el guion pero te faltan las diapositivas?',
        'En Encardomy diseñamos tu presentación 20 × 20 lista para exponer desde $143.84 MXN o ensayamos contigo en una asesoría 1 a 1.'
      );
    }
  }

  if (speechTextEl) speechTextEl.addEventListener('input', updateSpeechStats);
  if (speechPaceEl) speechPaceEl.addEventListener('change', updateSpeechStats);
})();
