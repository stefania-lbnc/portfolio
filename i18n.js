/* ============================================================
   Language switch — English / Italiano
   The HTML is written in English. Elements marked with data-i18n get their
   Italian text from IT below, looked up by their English text (exact match,
   spaces trimmed). Attributes: data-i18n-attr="alt" or "alt,aria-label".
   If you change an English text in the HTML, change its key here too.

   Language on arrival: the visitor's saved choice, else ?lang=en|it,
   else the browser language (Italian → it, anything else → en).
   Buttons with data-lang-set="en|it" switch it.
   ============================================================ */
(function () {
  var IT = {
    /* Navigation */
    'Home': 'Home',
    'Manifesto': 'Manifesto',
    'Works': 'Lavori',
    'Contact': 'Contatti',
    'Next section': 'Sezione successiva',
    'Back to top': 'Torna su',
    'Open menu': 'Apri menu',
    'Close menu': 'Chiudi menu',
    'Language': 'Lingua',

    /* Hero */
    'A brief is a&nbsp;starting point,<span class="sr-only"> not an answer.</span>': 'Un brief è un&nbsp;punto di&nbsp;partenza,<span class="sr-only"> non una risposta.</span>',
    'not an answer.': 'non una risposta.',
    'Graphic &amp; visual designer — Rome': 'Graphic &amp; visual designer — Roma',
    '8+ years in editorial, branding, advertising and UX/UI.': 'Oltre 8 anni tra editoria, branding, pubblicità e UX/UI.',

    /* Manifesto */
    'Just behind the obvious.': 'Appena dietro l’ovvio.',
    'How I work': 'Come lavoro',
    'Give me a brief for a pastry shop and I probably won\'t start with the croissant. I\'ll go looking for what\'s standing behind it — the ingredient, the ritual, a Sunday morning — and build from there. The obvious answer is easy to find; I\'m more interested in what\'s just behind it.<br>That same instinct is what pulls me toward UX/UI right now — where structure has to work for how something feels, not just how it\'s organized. Making something intuitive without going sterile is the kind of puzzle I can\'t leave alone.':
      'Dammi un brief per una pasticceria e probabilmente non partirò dal cornetto. Andrò a cercare cosa c’è dietro — l’ingrediente, il rito, una domenica mattina — e costruirò da lì. La risposta ovvia è facile da trovare; a me interessa quello che c’è appena dietro.<br>È lo stesso istinto che oggi mi porta verso la UX/UI, dove la struttura deve funzionare per come una cosa si vive, non solo per come è organizzata. Rendere qualcosa intuitivo senza renderlo freddo è il tipo di rompicapo che non riesco a lasciare.',
    'Day to day: Figma, InDesign, Illustrator, Photoshop, Affinity, HTML and CSS — solo or as part of a team, either works.':
      'Ogni giorno: Figma, InDesign, Illustrator, Photoshop, Affinity, HTML e CSS — da sola o in un team, mi trovo bene in entrambi i casi.',
    'Background': 'Percorso',
    'I started in Industrial Design at La Sapienza in Rome — but somewhere between typography and grid systems, I found the thing I couldn\'t put down.<br>Since then I\'ve moved between editorial, advertising, and digital, always chasing that moment where clarity turns into a double take. For nearly eight years I led the creative team at the Accademia di Belle Arti d\'Egitto a Roma, including the redesign of its magazine.':
      'Ho iniziato con Disegno Industriale alla Sapienza di Roma, ma tra tipografia e griglie ho trovato la cosa che non sono più riuscita a lasciare.<br>Da allora mi sono mossa tra editoria, pubblicità e digitale, sempre in cerca del momento in cui la chiarezza ti fa guardare due volte. Per quasi otto anni ho guidato il team creativo dell’Accademia di Belle Arti d’Egitto a Roma, compreso il redesign della sua rivista.',
    'Stefania Lo Bianco — signature': 'Stefania Lo Bianco — firma',
    'Based': 'Base',
    'Rome, Italy': 'Roma, Italia',
    'Experience': 'Esperienza',
    '8+ years — editorial, branding, advertising, UX/UI': 'Oltre 8 anni — editoria, branding, pubblicità, UX/UI',
    'Looking for': 'Cerco',
    'A full-time role, in-house or studio': 'Un ruolo a tempo pieno, in-house o in studio',
    'Résumé': 'Curriculum',
    'Download PDF ↓': 'Scarica PDF ↓',

    /* What I do */
    'What I do': 'Cosa faccio',
    'Editorial': 'Editoria',
    'Identity': 'Identità',
    'Promotional': 'Comunicazione',
    'Layouts are invisible when they work — you just read. I design for rhythm and hierarchy, so the content always leads.':
      'Un layout è invisibile quando funziona: leggi e basta. Progetto ritmo e gerarchia, perché a guidare sia sempre il contenuto.',
    'A logo should work in one colour, at any size, and still mean something. I keep marks simple enough to survive every use.':
      'Un logo deve funzionare a un colore, a qualsiasi misura, e significare ancora qualcosa. Tengo i marchi abbastanza semplici da reggere ogni uso.',
    'Communication that earns attention instead of demanding it. One clear idea, executed well.':
      'Comunicazione che si guadagna l’attenzione invece di pretenderla. Un’idea chiara, eseguita bene.',
    'Where structure meets feeling. Interfaces that guide you so quietly you don\'t notice them.':
      'Dove la struttura incontra l’esperienza. Interfacce che ti guidano così in silenzio che non te ne accorgi.',

    /* Works index */
    'Selected works': 'Lavori scelti',
    '07 projects · 2017–2026': '07 progetti · 2017–2026',
    'Project · outcome': 'Progetto · esito',
    'Discipline · client': 'Disciplina · cliente',
    'Year': 'Anno',
    'Approved by the client — launch pending.': 'Approvato dal cliente — lancio in attesa.',
    'Redesign used across at least four published issues.': 'Redesign usato in almeno quattro numeri pubblicati.',
    'Identity in use since 2023.': 'Identità in uso dal 2023.',
    'Case study with an interactive Figma prototype.': 'Caso studio con prototipo interattivo in Figma.',
    'Contest entry.': 'Proposta per un concorso.',
    'Printed and used at the event.': 'Stampato e usato all’evento.',
    'In use across the agency\'s branch network.': 'In uso in tutta la rete di agenzie.',
    'Editorial · 2021': 'Editoria · 2021',
    'Blindex S.p.A. · Commission': 'Blindex S.p.A. · Su commissione',
    'Egyptian Academy in Rome': 'Accademia d’Egitto a Roma',
    'Equipe Studio Architettura · Commission': 'Equipe Studio Architettura · Su commissione',
    'Self-initiated · Google UX Design Certificate': 'Progetto personale · Google UX Design Certificate',
    'Self-initiated · with Leandro Marin': 'Progetto personale · con Leandro Marin',
    'ICCROM × Egyptian Academy in Rome': 'ICCROM × Accademia d’Egitto a Roma',
    'FRIMM · via Walk In Advertising': 'FRIMM · tramite Walk In Advertising',
    'View project →': 'Vedi progetto →',

    /* Contact */
    'Get in touch': 'Scrivimi',
    'In a studio or an in-house team. Email is the quickest way to reach me.': 'In uno studio o in un team in-house. L’email è il modo più veloce per raggiungermi.',
    'Copy email': 'Copia email',
    'Copied ✓': 'Copiata ✓',
    'Résumé (PDF) ↓': 'Curriculum (PDF) ↓',

    /* Page head */
    'Graphic &amp; visual designer in Rome. 8+ years in editorial, branding, advertising and UX/UI. Open to full-time roles, in-house or in a studio.':
      'Graphic &amp; visual designer a Roma. Oltre 8 anni tra editoria, branding, pubblicità e UX/UI. Disponibile per ruoli a tempo pieno, in-house o in studio.'
  };

  var KEY = 'lang';
  function initial() {
    try { var saved = localStorage.getItem(KEY); if (saved === 'en' || saved === 'it') return saved; } catch (e) {}
    var q = /[?&]lang=(en|it)\b/.exec(location.search);
    if (q) return q[1];
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^it\b/i.test(nav) ? 'it' : 'en';
  }

  var lang = initial();
  var textEls = [], attrEls = [];

  function decode(s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; }
  function t(en) { return lang === 'it' && IT[en] !== undefined ? IT[en] : en; }
  // Attributes come back decoded (& not &amp;): look them up in either form
  function tAttr(en) {
    var enc = en.replace(/&/g, '&amp;');
    return decode(IT[en] === undefined && IT[enc] !== undefined ? t(enc) : t(en));
  }

  function collect() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      textEls.push({ el: el, en: el.innerHTML.trim() });
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (name) {
        name = name.trim();
        if (el.hasAttribute(name)) attrEls.push({ el: el, name: name, en: el.getAttribute(name) });
      });
    });
  }

  function apply() {
    document.documentElement.lang = lang;
    textEls.forEach(function (x) { x.el.innerHTML = t(x.en); });
    attrEls.forEach(function (x) { x.el.setAttribute(x.name, tAttr(x.en)); });
    document.querySelectorAll('[data-lang-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-set') === lang ? 'true' : 'false');
    });
  }

  function set(next) {
    if (next !== 'en' && next !== 'it' || next === lang) return;
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  window.I18N = { t: tAttr, get lang() { return lang; }, set: set };

  collect();
  apply();
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang-set]');
    if (b) { e.preventDefault(); set(b.getAttribute('data-lang-set')); }
  });
})();
