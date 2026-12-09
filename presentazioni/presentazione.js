/* ============================================================
   Presentazioni ai clienti — comportamento condiviso.
   Ogni pagina cliente definisce prima di questo file:

   window.PRESENTAZIONE = {
     cliente: "blindex",                 // nome usato nei file scaricati e nell'oggetto email
     email: "lobiancostefania@gmail.com",
     timeline: [ { label: "Brief", status: "done" }, ... ],   // done | current | upcoming
     qui: "we are here",                 // etichetta della fase in corso
     tipografia: [ "Primary: ...", "Secondary: ..." ],         // righe del file .txt
     varianti: [ { key: "light", label: "Light" }, ... ]       // sfondi del logo
   };

   I colori per il file .css si leggono dai campioni nella pagina
   (data-hex e data-name sui pulsanti .bg-swatch-color).
   ============================================================ */
(function () {
  var P = window.PRESENTAZIONE || {};
  var $ = function (id) { return document.getElementById(id); };
  var slug = function (s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };

  /* ---------- Sidebar: apertura su mobile + sezione attiva ---------- */
  var sidebar = $('bgSidebar'), scrim = $('bgScrim'), toggle = $('bgToggle');
  function open() { sidebar.classList.add('open'); scrim.classList.add('visible'); toggle.setAttribute('aria-expanded', 'true'); }
  function close() { sidebar.classList.remove('open'); scrim.classList.remove('visible'); toggle.setAttribute('aria-expanded', 'false'); }
  if (toggle) toggle.addEventListener('click', function () { sidebar.classList.contains('open') ? close() : open(); });
  if (scrim) scrim.addEventListener('click', close);
  var links = document.querySelectorAll('.bg-nav a');
  links.forEach(function (a) { a.addEventListener('click', close); });
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
        var match = document.querySelector('.bg-nav a[href="#' + entry.target.id + '"]');
        if (match) { match.classList.add('active'); match.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Timeline ---------- */
  var tl = $('bgTimeline');
  if (tl && P.timeline) {
    P.timeline.forEach(function (stage) {
      var el = document.createElement('li');
      el.className = 'bg-tl-stage ' + stage.status;
      el.innerHTML = '<div class="bg-tl-dot" aria-hidden="true"></div><div class="bg-tl-label"></div>' +
        (stage.status === 'current' ? '<div class="bg-tl-current-tag"></div>' : '');
      el.querySelector('.bg-tl-label').textContent = stage.label;
      if (stage.status === 'current') {
        el.setAttribute('aria-current', 'step');
        el.querySelector('.bg-tl-current-tag').textContent = P.qui || 'we are here';
      }
      tl.appendChild(el);
    });
  }

  /* ---------- Logo su sfondi diversi ---------- */
  var stage = $('bgMarkStage'), row = $('bgVariantRow');
  if (stage && row) {
    (P.varianti || [{ key: 'light', label: 'Light' }, { key: 'dark', label: 'Dark' }]).forEach(function (v, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bg-variant-btn' + (i === 0 ? ' active' : '');
      btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      btn.textContent = v.label;
      btn.addEventListener('click', function () {
        stage.setAttribute('data-variant', v.key);
        row.querySelectorAll('.bg-variant-btn').forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
      });
      row.appendChild(btn);
    });
  }

  /* ---------- Campioni: clic copia il codice esadecimale ---------- */
  var swatches = document.querySelectorAll('.bg-swatch-color');
  swatches.forEach(function (el) {
    el.style.background = el.dataset.hex;
    el.addEventListener('click', function () {
      var done = function () {
        el.classList.add('bg-copied');
        setTimeout(function () { el.classList.remove('bg-copied'); }, 1200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.dataset.hex).then(done, done);
      else done();
    });
  });

  /* ---------- Download generati dalla pagina ---------- */
  function download(filename, content, mime) {
    var url = URL.createObjectURL(new Blob([content], { type: mime }));
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  var name = slug(P.cliente || 'brand');
  var dlPalette = $('dlPalette');
  if (dlPalette) dlPalette.addEventListener('click', function (e) {
    e.preventDefault();
    var lines = [':root {'];
    swatches.forEach(function (el) { lines.push('  --' + slug(el.dataset.name) + ': ' + el.dataset.hex + ';'); });
    lines.push('}');
    download(name + '-palette.css', lines.join('\n'), 'text/css');
  });
  var dlType = $('dlType');
  if (dlType) dlType.addEventListener('click', function (e) {
    e.preventDefault();
    download(name + '-typography.txt', [(P.cliente || '') + ' — Typography'].concat('', P.tipografia || []).join('\n'), 'text/plain');
  });
  function print(e) { if (e) e.preventDefault(); window.print(); }
  ['dlPdf', 'bgPdfBtn'].forEach(function (id) { var el = $(id); if (el) el.addEventListener('click', print); });

  /* ---------- Feedback: apre una email già compilata ---------- */
  var send = $('fbSend');
  if (send) send.addEventListener('click', function () {
    var who = ($('fbName').value || '').trim() || 'Anonymous';
    var comment = $('fbComment');
    var text = (comment.value || '').trim();
    if (!text) { comment.focus(); return; }
    var subject = encodeURIComponent((P.cliente || '') + ' — feedback from ' + who);
    var body = encodeURIComponent(text + '\n\n— ' + who);
    window.location.href = 'mailto:' + (P.email || '') + '?subject=' + subject + '&body=' + body;
  });
})();
