/* Project page: footer, left scroll marker, page transitions */
(function () {
  // Footer — edit here once, every project page updates. Order = order of the works index.
  var PROJECTS = [
    ['blindex', 'Blindex'],
    ['magazine', 'A.D.E. Magazine'],
    ['equipe', 'Equipe'],
    ['lope', 'LØPE'],
    ['terraviva', 'Terraviva'],
    ['iccrom', 'ICCROM'],
    ['frimm', 'Frimm']
  ];
  var footer = document.querySelector('.project-footer[data-project]');
  if (footer) {
    var keys = PROJECTS.map(function (p) { return p[0]; });
    var i = keys.indexOf(footer.getAttribute('data-project'));
    var n = PROJECTS.length;
    var prev = PROJECTS[(i + n - 1) % n], next = PROJECTS[(i + 1) % n];
    footer.innerHTML =
      '<div class="footer-group">' +
        '<a href="index.html" data-pt="back" data-i18n>Home</a>' +
        '<a href="index.html#about" data-i18n>Manifesto</a>' +
      '</div>' +
      '<nav class="project-nav" aria-label="Projects" data-i18n-attr="aria-label">' +
        '<a class="pn-prev" href="' + prev[0] + '.html" data-pt="fwd">← ' + prev[1] + '</a>' +
        '<button type="button" class="footer-chevron pn-arrow" aria-label="Next section"><span class="fc-arrow material-symbols-outlined" aria-hidden="true" data-icon="keyboard_arrow_up"></span></button>' +
        '<a class="pn-next" href="' + next[0] + '.html" data-pt="fwd">' + next[1] + ' →</a>' +
      '</nav>' +
      '<div class="footer-group">' +
        '<a href="index.html#projects" data-i18n>Works</a>' +
        '<a href="index.html#contact" data-i18n>Contact</a>' +
        '<span class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label"><button type="button" data-lang-set="en" lang="en">EN</button><span aria-hidden="true"> / </span><button type="button" data-lang-set="it" lang="it">IT</button></span>' +
      '</div>' +
      '<button type="button" class="footer-chevron menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">' +
        '<span class="fc-burger" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '</button>';

    // Mobile menu: same panel as the home, plus previous / next project
    var menu = document.createElement('nav');
    menu.id = 'mobileMenu';
    menu.className = 'mobile-menu is-dark';
    menu.setAttribute('aria-label', 'Menu');
    menu.setAttribute('aria-hidden', 'true');
    menu.innerHTML =
      '<a class="menu" href="index.html" data-pt="back" data-i18n>Home</a>' +
      '<a class="menu" href="index.html#about" data-i18n>Manifesto</a>' +
      '<a class="menu" href="index.html#projects" data-i18n>Works</a>' +
      '<a class="menu" href="index.html#contact" data-i18n>Contact</a>' +
      '<span class="menu-sep" aria-hidden="true"></span>' +
      '<a class="menu" href="' + prev[0] + '.html" data-pt="fwd">← ' + prev[1] + '</a>' +
      '<a class="menu" href="' + next[0] + '.html" data-pt="fwd">' + next[1] + ' →</a>' +
      '<span class="menu-sep" aria-hidden="true"></span>' +
      '<p class="menu lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label"><button type="button" data-lang-set="en">English</button><span aria-hidden="true"> / </span><button type="button" data-lang-set="it">Italiano</button></p>';
    footer.parentNode.insertBefore(menu, footer.nextSibling);

    // Text set from script follows the language switch (i18n.js, loaded after this file)
    var tr = function (en) { return window.I18N ? window.I18N.t(en) : en; };
    var btn = footer.querySelector('.menu-btn');
    var isOpen = function () { return menu.classList.contains('is-open'); };
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      footer.classList.toggle('menu-open', open);
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', tr(open ? 'Close menu' : 'Open menu'));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) menu.querySelector('a').focus();
    };
    btn.addEventListener('click', function () { setMenu(!isOpen()); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { setMenu(false); btn.focus(); } });
    window.addEventListener('langchange', function () { btn.setAttribute('aria-label', tr(isOpen() ? 'Close menu' : 'Open menu')); syncArrow(); });

    // Phones: swipe left for the next project, right for the previous one
    var sx = 0, sy = 0, st = 0, swipeOk = false;
    document.addEventListener('touchstart', function (e) {
      var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now();
      swipeOk = e.touches.length === 1 && !isOpen() && !e.target.closest('input, textarea, [data-no-swipe]');
      var el = e.target;
      while (el && el !== document.body) { if (el.scrollWidth > el.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) { swipeOk = false; break; } el = el.parentElement; }
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (!swipeOk) return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st > 700 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      var link = footer.querySelector(dx < 0 ? '.pn-next' : '.pn-prev');
      if (link) link.click();
    }, { passive: true });

    // Footer arrow: the three phases in turn (Idea, Execution, Outcome), then back to the top
    var arrow = footer.querySelector('.pn-arrow');
    var phases = [].slice.call(document.querySelectorAll('.project-gallery .phase'));
    var nextY = function () {
      var y = window.scrollY + 8, max = document.documentElement.scrollHeight - window.innerHeight;
      for (var k = 0; k < phases.length; k++) {
        var top = Math.min(phases[k].getBoundingClientRect().top + window.scrollY - 64, max);
        if (top > y) return top;
      }
      return null;
    };
    function syncArrow() {
      var up = nextY() === null;
      arrow.classList.toggle('is-up', up);
      arrow.setAttribute('aria-label', tr(up ? 'Back to top' : 'Next section'));
    }
    arrow.addEventListener('click', function () {
      var y = nextY();
      var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: y === null ? 0 : y, behavior: smooth ? 'smooth' : 'auto' });
    });
    window.addEventListener('scroll', syncArrow, { passive: true });
    window.addEventListener('load', syncArrow);
    syncArrow();
    window.addEventListener('load', function () { btn.setAttribute('aria-label', tr('Open menu')); });
    var small = window.matchMedia('(max-width: 720px)');
    var onChange = function () { if (!small.matches && isOpen()) setMenu(false); };
    if (small.addEventListener) small.addEventListener('change', onChange); else small.addListener(onChange);
  }

  var fill = document.getElementById('scrollFillLeft');
  var marker = document.getElementById('markerLeft');
  var track = document.querySelector('.track-left');

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    var h = (track ? track.getBoundingClientRect().height : window.innerHeight * 0.5) * p;
    fill.style.height = h + 'px';
    marker.style.top = 'calc(6rem + ' + h + 'px)';
  }

  document.querySelectorAll('a[data-pt]').forEach(function (a) {
    var dir = a.getAttribute('data-pt');
    if (dir === 'fwd') {
      var pre = function () { if (window.PageTransition) window.PageTransition.prefetch(a.getAttribute('href')); };
      a.addEventListener('mouseenter', pre);
      a.addEventListener('focus', pre);
      a.addEventListener('touchstart', pre, { passive: true });
    }
    a.addEventListener('click', function (e) {
      if (!window.PageTransition || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      window.PageTransition.go(a.getAttribute('href'), dir);
    });
  });

  // Links to a home section (Manifesto, Works, Contact): same way back, then the home glides to the section
  // Contact: the home's contact card rises over the project, like it does over the works index
  var CONTACT = { frame: 'index.html?pt=contact', bg: '#EDDCA0' };
  document.querySelectorAll('a[href="index.html#contact"]').forEach(function (a) {
    var pre = function () { if (window.PageTransition) window.PageTransition.prefetch('index.html', 'fwd', CONTACT); };
    a.addEventListener('mouseenter', pre);
    a.addEventListener('focus', pre);
    a.addEventListener('touchstart', pre, { passive: true });
    a.addEventListener('click', function (e) {
      if (!window.PageTransition || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      window.PageTransition.go('index.html#contact', 'fwd', CONTACT);
    });
  });

  document.querySelectorAll('a[href^="index.html#"]:not([href="index.html#contact"])').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!window.PageTransition || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      try { sessionStorage.setItem('pt-home-hash', a.getAttribute('href').slice('index.html'.length)); } catch (err) {}
      window.PageTransition.go('index.html', 'back');
    });
  });

  // Warm up the home so the way back starts instantly
  window.addEventListener('load', function () {
    setTimeout(function () { if (window.PageTransition) window.PageTransition.prefetch('index.html', 'back'); }, 1200);
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
