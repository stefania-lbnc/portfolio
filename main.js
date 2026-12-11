/* Home: hero wipe, frame markers, footer colour, works preview, contact copy */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp01 = function (t) { return Math.min(Math.max(t, 0), 1); };
  var DARK = '#110E03', LIGHT = '#FCF9EE';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var heroPin = $('heroPin'), bgSplit = $('bgSplit'), frame = $('frameFixed');
  var trackLeft = $('trackLeft'), fillLeft = $('fillLeft'), fillRight = $('fillRight');
  var markerLeft = $('markerLeft'), markerRight = $('markerRight'), sweep = $('sweepLine');
  var s1 = $('heroSlide1'), s2 = $('heroSlide2'), card = $('contact'), tail = $('worksTail');
  var footerEls = document.querySelectorAll('#siteFooter [data-fe]');
  var footerBox = document.getElementById('siteFooter');
  // Text set from script follows the language switch (i18n.js)
  var tr = function (en) { return window.I18N ? window.I18N.t(en) : en; };

  function geo() {
    var top = trackLeft.offsetTop, h = trackLeft.getBoundingClientRect().height;
    return { top: top, h: h, bottom: top + h };
  }
  function introRange() { return Math.max(heroPin.offsetHeight - window.innerHeight, 1); }

  function markers() {
    var g = geo();
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? clamp01(window.scrollY / max) : 0;
    var ly = lerp(g.bottom, g.top, p), ry = lerp(g.top, g.bottom, p);
    markerLeft.style.top = ly + 'px';
    markerRight.style.top = ry + 'px';
    fillLeft.style.top = ly + 'px';
    fillLeft.style.height = Math.max(g.bottom - ly, 0) + 'px';
    fillRight.style.top = g.top + 'px';
    fillRight.style.height = Math.max(ry - g.top, 0) + 'px';
  }

  function hero(pct) {
    var ih = window.innerHeight, iw = window.innerWidth, g = geo();
    var c = lerp(0.95, 0.05, pct) * ih;
    // Diagonal slope stays as designed (half the screen height), independent of the frame lines' length
    var half = (ih * 0.5 / 4) * (1 - 2 * pct);
    var tl = ((c - half) / ih) * 100, tr = ((c + half) / ih) * 100;
    var edgeY = function (x) { return (tl + (tr - tl) * x / iw) / 100 * ih; };
    var lx = markerLeft.getBoundingClientRect().left + 3.5;
    var rx = markerRight.getBoundingClientRect().left + 3.5;
    sweep.setAttribute('x1', lx); sweep.setAttribute('y1', edgeY(lx));
    sweep.setAttribute('x2', rx); sweep.setAttribute('y2', edgeY(rx));
    sweep.style.opacity = pct > 0.001 && pct < 0.999 ? '0.6' : '0';
    sweep.style.stroke = pct > 0.5 ? LIGHT : DARK;
    var below = 'polygon(0% ' + tl + '%, 100% ' + tr + '%, 100% 100%, 0% 100%)';
    s1.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% ' + tr + '%, 0% ' + tl + '%)';
    s2.style.clipPath = below;
    bgSplit.style.clipPath = below;
    s1.style.transform = 'scale(' + (1 - 0.18 * pct) + ')';
    s2.style.transform = 'scale(' + (0.82 + 0.18 * pct) + ')';
    footerEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      el.style.color = r.top + r.height / 2 > edgeY(r.left + r.width / 2) ? LIGHT : DARK;
    });
    frame.style.color = pct > 0.5 ? LIGHT : DARK;
    footerBox.classList.remove('is-banded', 'is-banded-light');
  }

  function afterHero() {
    var ih = window.innerHeight, iw = window.innerWidth, g = geo();
    var past = Math.max(-heroPin.getBoundingClientRect().bottom, 0);
    var p = clamp01(past / (ih * 0.4));
    if (p >= 1) bgSplit.style.clipPath = 'none';
    else {
      var c = 0.05 * ih, h = -(ih * 0.5 / 4);
      var el = ((c - h) / ih) * 100, er = ((c + h) / ih) * 100;
      bgSplit.style.clipPath = 'polygon(0% ' + lerp(el, -15, p) + '%, 100% ' + lerp(er, -15, p) + '%, 100% 100%, 0% 100%)';
    }
    sweep.style.opacity = '0';
    var ct = card.getBoundingClientRect().top;
    var cardEdge = function (x) { return ct + 0.12 * ih * (x / iw); };
    footerEls.forEach(function (e) {
      var r = e.getBoundingClientRect();
      e.style.color = r.top + r.height / 2 > cardEdge(r.left + r.width / 2) ? DARK : LIGHT;
    });
    frame.style.color = g.top + g.h / 2 > cardEdge(iw / 2) ? DARK : LIGHT;
    // Dark band behind the footer while it sits over the dark sections, so text never runs under the links
    // Band behind the footer: ink over the dark sections, vanilla once the contact card fully covers it,
    // none while the card's diagonal edge crosses the footer
    var ft = footerBox.getBoundingClientRect().top;
    footerBox.classList.toggle('is-banded', ct >= ft);
    footerBox.classList.toggle('is-banded-light', cardEdge(iw) <= ft);
  }

  function onScroll() {
    var y = window.scrollY, range = introRange();
    hero(clamp01(y / range));
    if (y > range) afterHero();
    markers();
  }
  function measure() { tail.style.top = Math.min(0, window.innerHeight - tail.offsetHeight) + 'px'; }

  // Intro: hold, then sweep once. Any input hands control back to the visitor.
  var HOLD = 1200, SWEEP = 1100, start = null;
  // A reload always starts from the top, so the intro plays again (links with a #section still jump there)
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash && !window.__ptArrived && window.name !== 'pt-frame') window.scrollTo(0, 0);
  var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  var embedded = window.name === 'pt-frame';
  var took = reduced || window.scrollY > 0 || !!location.hash || !!window.__ptArrived || embedded;
  function takeOver() { took = true; }
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, takeOver, { passive: true }); });
  function auto(now) {
    if (took) return;
    if (start === null) start = now;
    var t = now - start;
    var pct = t < HOLD ? 0 : t < HOLD + SWEEP ? ease((t - HOLD) / SWEEP) : 1;
    window.scrollTo({ top: pct * introRange(), behavior: 'instant' });
    if (t < HOLD + SWEEP) requestAnimationFrame(auto);
  }

  // Coming back from a project: restore where the visitor left the index
  if (window.__ptArrived === 'back' || embedded) {
    var y = 0;
    try { y = Number(sessionStorage.getItem('pt-home-y')) || 0; } catch (e) {}
    var restore = function () { window.scrollTo({ top: y, behavior: 'instant' }); };
    restore(); setTimeout(restore, 100);
  }

  // Works index: hover dims the others and swaps the preview
  var list = document.querySelector('.works-list');
  var imgs = document.querySelectorAll('.preview-frame img');
  var label = $('previewLabel');
  var preview = $('worksPreview');
  var current = document.querySelector('.work-row[href]');
  function openProject(e, href) {
    if (!window.PageTransition || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    try { sessionStorage.setItem('pt-home-y', String(window.scrollY)); } catch (err) {}
    window.PageTransition.go(href, 'fwd');
  }
  preview.addEventListener('mouseleave', function () {
    list.classList.remove('is-hovering');
    if (current) current.classList.remove('is-hover');
  });
  preview.addEventListener('click', function (e) { openProject(e, preview.getAttribute('href')); });
  document.querySelectorAll('.work-row[href]').forEach(function (row) {
    var i = Number(row.getAttribute('data-i'));
    var enter = function () {
      list.classList.add('is-hovering');
      row.classList.add('is-hover');
      imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === i); });
      label.textContent = row.querySelector('.areas').textContent;
      preview.setAttribute('href', row.getAttribute('href'));
      current = row;
      if (window.PageTransition) window.PageTransition.prefetch(row.getAttribute('href'));
    };
    var leave = function (e) {
      if (e && e.relatedTarget && preview.contains(e.relatedTarget)) return;
      list.classList.remove('is-hovering'); row.classList.remove('is-hover');
    };
    row.addEventListener('mouseenter', enter);
    row.addEventListener('focus', enter);
    row.addEventListener('touchstart', enter, { passive: true });
    row.addEventListener('mouseleave', leave);
    row.addEventListener('blur', leave);
    row.addEventListener('click', function (e) { openProject(e, row.getAttribute('href')); });
  });

  // Contact: copy email
  var copyBtn = $('copyEmail'), t;
  copyBtn.addEventListener('click', function () {
    var done = function () { copyBtn.textContent = tr('Copied ✓'); clearTimeout(t); t = setTimeout(function () { copyBtn.textContent = tr('Copy email'); }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText('lobiancostefania@gmail.com').then(done, done); else done();
  });

  // Footer: glide to each section so the hero and the frame move along with it
  var afterHeroEl = document.querySelector('.after-hero'), wrapEl = document.querySelector('.after-hero > .wrap');
  // Manifesto: stop where its label sits fully below the trailing wedge of the hero,
  // at any screen size (the wedge is taller on wide screens)
  function aboutY() {
    var ih = window.innerHeight, iw = window.innerWidth, g = geo();
    var label = document.querySelector('#about h2');
    var aboutTop = $('about').getBoundingClientRect().top + window.scrollY;
    var lx = label.getBoundingClientRect().left;
    var pinEnd = heroPin.offsetTop + heroPin.offsetHeight;
    var c = 0.05 * ih, h = -(ih * 0.5 / 4);
    var el = ((c - h) / ih) * 100, er = ((c + h) / ih) * 100;
    for (var off = 64; off <= ih * 0.5; off += 4) {
      var y = aboutTop - off, p = clamp01((y - pinEnd) / (ih * 0.4));
      var l = lerp(el, -15, p), r = lerp(er, -15, p);
      var edge = (l + (r - l) * lx / iw) / 100 * ih;
      if (off >= edge + 24) return y;
    }
    return aboutTop - 64;
  }
  function targetY(hash) {
    if (hash === '#top') return 0;
    if (hash === '#about') return aboutY();
    if (hash === '#skills') return $('skills').getBoundingClientRect().top + window.scrollY - 64;
    if (hash === '#projects') return afterHeroEl.offsetTop + wrapEl.offsetTop + wrapEl.offsetHeight;
    if (hash === '#contact') return afterHeroEl.offsetTop + card.offsetTop + window.innerHeight * 0.12;
    return null;
  }
  var glide = null;
  function cancelGlide() { if (glide) { cancelAnimationFrame(glide); glide = null; } }
  ['wheel', 'touchstart', 'keydown'].forEach(function (e) { window.addEventListener(e, cancelGlide, { passive: true }); });
  function glideTo(hash) {
      var to = targetY(hash);
      if (to === null) return false;
      took = true;
      cancelGlide();
      var max = document.documentElement.scrollHeight - window.innerHeight;
      to = Math.min(Math.max(to, 0), max);
      if (reduced) { window.scrollTo({ top: to, behavior: 'instant' }); return; }
      var from = window.scrollY, dist = Math.abs(to - from);
      var dur = Math.min(Math.max(dist * 0.35, 600), 1400), t0 = null;
      var easeIO = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
      var step = function (now) {
        if (t0 === null) t0 = now;
        var t = Math.min((now - t0) / dur, 1);
        window.scrollTo({ top: from + (to - from) * easeIO(t), behavior: 'instant' });
        glide = t < 1 ? requestAnimationFrame(step) : null;
      };
      glide = requestAnimationFrame(step);
      return true;
  }
  // Footer arrow: glide to the next section; past the last one it turns up and goes back to the top
  var nextBtn = $('footerNext'), ORDER = ['#about', '#skills', '#projects', '#contact'];
  function nextHash() {
    var y = window.scrollY + 8, max = document.documentElement.scrollHeight - window.innerHeight;
    for (var i = 0; i < ORDER.length; i++) if (Math.min(targetY(ORDER[i]), max) > y) return ORDER[i];
    return '#top';
  }
  // Below 720px the same button opens the menu panel instead
  var menu = $('mobileMenu'), small = window.matchMedia('(max-width: 720px)');
  function menuOpen() { return menu.classList.contains('is-open'); }
  function setMenu(open) {
    // Panel takes the opposite tone of the page behind it, like the rest of the site
    if (open) {
      var dark = frame.style.color === DARK || frame.style.color === 'rgb(17, 14, 3)';
      menu.classList.toggle('is-dark', dark);
      footerBox.classList.toggle('menu-dark', dark);
    }
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    footerBox.classList.toggle('menu-open', open);
    nextBtn.classList.toggle('is-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    syncArrow();
    if (open) menu.querySelector('a').focus();
  }
  function syncArrow() {
    if (small.matches) {
      nextBtn.classList.remove('is-up');
      nextBtn.setAttribute('aria-expanded', menuOpen() ? 'true' : 'false');
      nextBtn.setAttribute('aria-label', tr(menuOpen() ? 'Close menu' : 'Open menu'));
      return;
    }
    nextBtn.removeAttribute('aria-expanded');
    var up = nextHash() === '#top';
    nextBtn.classList.toggle('is-up', up);
    nextBtn.setAttribute('aria-label', tr(up ? 'Back to top' : 'Next section'));
  }
  nextBtn.addEventListener('click', function () {
    if (small.matches) setMenu(!menuOpen());
    else glideTo(nextHash());
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      setMenu(false);
      glideTo(a.getAttribute('href'));
    });
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen()) { setMenu(false); nextBtn.focus(); }
  });
  var onSmallChange = function () { if (!small.matches && menuOpen()) setMenu(false); syncArrow(); };
  if (small.addEventListener) small.addEventListener('change', onSmallChange); else small.addListener(onSmallChange);
  window.addEventListener('scroll', syncArrow, { passive: true });
  window.addEventListener('langchange', syncArrow);
  syncArrow();

  document.querySelectorAll('#siteFooter a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (glideTo(a.getAttribute('href'))) e.preventDefault();
    });
  });

  // Contact card rising from a project: inside the sheet and on arrival, sit exactly on the card
  function jumpTo(hash) {
    var go = function () { measure(); var y = targetY(hash); if (y !== null) window.scrollTo({ top: y, behavior: 'instant' }); onScroll(); };
    go(); setTimeout(go, 100); window.addEventListener('load', go, { once: true });
  }
  if (embedded && new URLSearchParams(location.search).get('pt') === 'contact') jumpTo('#contact');
  if (window.__ptArrived === 'fwd' && location.hash) jumpTo(location.hash);

  // Arriving from a project page via Manifesto / Works: start where the index was left, then glide
  if (window.__ptArrived === 'back' && !embedded) {
    var pendingHash = null;
    try { pendingHash = sessionStorage.getItem('pt-home-hash'); sessionStorage.removeItem('pt-home-hash'); } catch (e) {}
    if (pendingHash) setTimeout(function () { measure(); glideTo(pendingHash); }, 260);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); });
  window.addEventListener('load', function () { measure(); onScroll(); });
  measure(); onScroll();
  requestAnimationFrame(auto);
})();
