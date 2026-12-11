/* ============================================================
   Language switch — English / Italiano
   The HTML is written in English. Elements marked with data-i18n get their
   Italian text from IT below, looked up by their English text (exact match,
   spaces trimmed). Attributes: data-i18n-attr="alt" or "alt,aria-label".
   If you change an English text in the HTML, change its key here too.

   Language on arrival: the visitor's saved choice, else ?lang=en|it,
   else Italian, the main version (English only for browsers set to English).
   Buttons with data-lang-set="en|it" switch it.
   ============================================================ */
(function () {
  var IT = {
    /* Navigation */
    'Home': 'Home',
    'Manifesto': 'Manifesto',
    'Works': 'Progetti',
    'Contact': 'Contatti',
    'Next section': 'Sezione successiva',
    'Back to top': 'Torna su',
    'Open menu': 'Apri menu',
    'Close menu': 'Chiudi menu',
    'Language': 'Lingua',

    /* Hero */
    'A brief is a&nbsp;starting point,<span class="sr-only"> not an answer.</span>': 'Un brief è dove si comincia,<span class="sr-only"> non dove si arriva.</span>',
    'not an answer.': 'non dove si arriva.',
    'Graphic designer — Rome': 'Graphic designer — Roma',
    '8+ years in editorial, branding, advertising and&nbsp;UX/UI.': 'Da più di 8 anni tra editoria, branding, pubblicità e&nbsp;UX/UI.',

    /* Manifesto */
    'Just behind the obvious.': 'Niente idee scontate, se posso.',
    'How I work': 'Come lavoro',
    'Give me a brief for a pastry shop and I probably won\'t start with the croissant. I\'ll go looking for what\'s standing behind it — the ingredient, the ritual, a Sunday morning — and build from there. The obvious answer is easy to find; I\'m more interested in what\'s just behind it.<br>That same instinct is what pulls me toward UX/UI right now — where structure has to work for how something feels, not just how it\'s organized. Making something intuitive without going sterile is the kind of puzzle I can\'t leave alone.':
      'Se mi dai il brief di una pasticceria, difficilmente parto dal cornetto. Vado a cercare cosa c’è dietro — l’ingrediente, il rito, la colazione della domenica — e costruisco da lì. La risposta ovvia si trova subito; a me interessa quella che viene appena dopo.<br>È lo stesso istinto che oggi mi avvicina alla UX/UI, dove la struttura deve funzionare per come le cose si vivono, non solo per come sono ordinate. Cerco interfacce intuitive che non perdano calore.',
    'Day to day: Figma, InDesign, Illustrator, Photoshop, Affinity, HTML and CSS — solo or as part of a team, either works.':
      'Day to day: Figma, InDesign, Illustrator, Photoshop, Affinity, HTML e CSS. Lavoro bene da sola e in team.',
    'Background': 'Percorso',
    'I started in Industrial Design at La Sapienza in Rome — but somewhere between typography and grid systems, I found the thing I couldn\'t put down.<br>Since then I\'ve moved between editorial, advertising, and digital, always chasing that moment where clarity turns into a double take. For nearly eight years I led the creative team at the Accademia di Belle Arti d\'Egitto a Roma, including the redesign of its magazine.':
      'Ho studiato Disegno Industriale alla Sapienza, ma è tra caratteri e griglie che ho capito cosa volevo fare.<br>Da allora mi muovo tra editoria, pubblicità e digitale, sempre in cerca del punto in cui la chiarezza diventa sorpresa. Per quasi otto anni ho guidato il team creativo dell’Accademia di Belle Arti d’Egitto a Roma, dove ho anche ridisegnato la rivista.',
    'Stefania Lo Bianco — signature': 'Stefania Lo Bianco — firma',
    'Based': 'Base',
    'Rome, Italy': 'Roma',
    'Experience': 'Esperienza',
    '8+ years — editorial, branding, advertising, UX/UI': 'Più di 8 anni — editoria, branding, pubblicità, UX/UI',
    'Looking for': 'Cerco',
    'A full-time role, in-house or studio': 'Un ruolo a tempo pieno, in azienda o in studio',
    'Résumé': 'Curriculum',
    'Download PDF ↓': 'Scarica il PDF ↓',

    /* What I do */
    'What I do': 'Cosa faccio',
    'Editorial': 'Editoria',
    'Identity': 'Identità',
    'Promotional': 'Comunicazione',
    'Layouts are invisible when they work — you just read. I design for rhythm and hierarchy, so the content always leads.':
      'Un buon impaginato non si nota: si legge e basta. Lavoro su ritmo e gerarchia, perché sia il contenuto a guidare.',
    'A logo should work in one colour, at any size, and still mean something. I keep marks simple enough to survive every use.':
      'Un logo deve reggere a un colore, a ogni dimensione, e dire ancora qualcosa. Tengo i marchi essenziali, perché funzionino ovunque.',
    'Communication that earns attention instead of demanding it. One clear idea, executed well.':
      'Comunicazione che conquista l’attenzione senza pretenderla. Un’idea chiara, fatta bene.',
    'Where structure meets feeling. Interfaces that guide you so quietly you don\'t notice them.':
      'Dove la struttura incontra l’esperienza. Interfacce che ti accompagnano senza farsi notare.',

    /* Works index */
    'Selected works': 'Progetti selezionati',
    '07 projects · 2017–2026': '07 progetti · 2017–2026',
    'Project · outcome': 'Progetto · risultato',
    'Discipline · client': 'Disciplina · cliente',
    'Year': 'Anno',
    'Approved by the client — launch pending.': 'Approvato dal cliente, in attesa di lancio.',
    'Redesign used across at least four published issues.': 'Nuova grafica adottata per almeno quattro numeri.',
    'Identity in use since 2023.': 'Identità in uso dal 2023.',
    'Case study with an interactive Figma prototype.': 'Caso studio con prototipo interattivo in Figma.',
    'Contest entry.': 'Progetto per un concorso.',
    'Printed and used at the event.': 'Stampato e affisso all’evento.',
    'In use across the agency\'s branch network.': 'In uso in tutte le agenzie della rete.',
    'Editorial · 2021': 'Editoria · 2021',
    'Blindex S.p.A. · Commission': 'Blindex S.p.A. · Su commissione',
    'Egyptian Academy in Rome': 'Accademia d’Egitto a Roma',
    'Equipe Studio Architettura · Commission': 'Equipe Studio Architettura · Su commissione',
    'Self-initiated · Google UX Design Certificate': 'Progetto personale · Google UX Design Certificate',
    'Self-initiated · with Leandro Marin': 'Progetto personale · con Leandro Marin',
    'ICCROM × Egyptian Academy in Rome': 'ICCROM × Accademia d’Egitto a Roma',
    'FRIMM · via Walk In Advertising': 'FRIMM · tramite Walk In Advertising',
    'View project →': 'Vedi il progetto →',

    /* Contact */
    'Get in touch': 'Scrivimi',
    'In a studio or an in-house team.<br>Email is the quickest way to reach me.': 'In studio o in azienda.<br>Per contattarmi, l’email è la via più veloce.',
    'Copy email': 'Copia l’email',
    'Copied ✓': 'Copiata ✓',
    'Résumé (PDF) ↓': 'Curriculum (PDF) ↓',
    /* Résumé file: Italian CV in Italian, English résumé in English */
    'assets/Stefania_Lo_Bianco_Resume.pdf': 'assets/Stefania_Lo_Bianco_CV.pdf',

    /* ---------- Project pages: shared ---------- */
    'Projects': 'Progetti',
    'Client': 'Cliente',
    'Scope': 'Incarico',
    'Titles': 'Titoli',
    'Text': 'Testo',
    '01 — Idea': '01 — Idea',
    '02 — Execution': '02 — Realizzazione',
    '03 — Outcome': '03 — Risultato',

    /* ---------- Blindex ---------- */
    'How do you make a technical product feel like a design choice?': 'Come trasformare un prodotto tecnico in una scelta di design?',
    'Blindex S.p.A. — commission': 'Blindex S.p.A. — su commissione',
    'Concept, logo, brand guidelines': 'Concept, logo, linee guida del marchio',
    'Blindex makes custom roller blinds for offices, hotels, and commercial spaces — moving smoothly, quietly, always controlled. That gesture became the foundation for the logo, the tone, the palette: Dynamic Flow. The “e” carries the concept, its shape echoing the scrolling motion of a blind.':
      'Blindex produce tende a rullo su misura per uffici, hotel e spazi commerciali: si muovono in modo fluido, silenzioso, sempre controllato. Da quel gesto nascono il logo, il tono e la palette: Dynamic Flow. La “e” porta il concetto, con una forma che richiama il movimento di una tenda che si avvolge.',
    'Blindex makes custom roller blinds for offices, hotels, and commercial spaces — moving smoothly, quietly, always controlled. That gesture became the foundation for the logo, the tone, the palette: Dynamic Flow. The l and i join into a window with its blind; the “e” echoes the scrolling motion.':
      'Blindex produce tende a rullo su misura per uffici, hotel e spazi commerciali: si muovono in modo fluido, silenzioso, sempre controllato. Da quel gesto nascono il logo, il tono e la palette: Dynamic Flow. La l e la i formano una finestra con la sua tenda; la “e” richiama il movimento che si avvolge.',
    'Deep Black and Ardesia Red anchor the palette; Comfortaa sets the tone for titles, Source Sans Pro keeps the rest clean and unobtrusive.':
      'Nero Profondo e Rosso Ardesia reggono la palette; Comfortaa dà il tono ai titoli, Source Sans Pro tiene il resto pulito e discreto.',
    'One letter does all the work.': 'Tutto il lavoro lo fa una lettera.',
    'The window hides in the l and i. The movement, in the e.': 'Nella l e nella i si nasconde la finestra. Nella e, il movimento.',
    'Mark, compact variation, negative.': 'Marchio, variante compatta, negativo.',
    'Warm enough to feel human.': 'Calda quanto basta per sembrare umana.',
    'From the brand guidelines: clear space.': 'Dalle linee guida: l’area di rispetto.',
    'Brand in use: business cards.': 'Il marchio in uso: biglietti da visita.',
    'Blindex wordmark': 'Logotipo Blindex',
    'Blindex wordmark detail': 'Dettaglio del logotipo Blindex',
    'Blindex wordmark detail — the red e': 'Dettaglio del logotipo Blindex — la e rossa',
    'Blindex mark': 'Marchio Blindex',
    'Blindex compact variation': 'Variante compatta del logo Blindex',
    'Blindex logo, negative': 'Logo Blindex in negativo',
    'Blindex clear space': 'Area di rispetto del logo Blindex',
    'Blindex business card mockup': 'Mockup del biglietto da visita Blindex',
    'Blindex business card on concrete': 'Biglietto da visita Blindex su cemento',
    'How do you make a technical product feel like a design choice? Approved by the client — launch pending. Brand identity · 2026. Stefania Lo Bianco, graphic designer.':
      'Come trasformare un prodotto tecnico in una scelta di design? Approvato dal cliente, in attesa di lancio. Brand identity · 2026. Stefania Lo Bianco, graphic designer.',

    /* Page head */
    'Graphic designer in Rome. 8+ years in editorial, branding, advertising and UX/UI. Open to full-time roles, in-house or in a studio.':
      'Graphic designer a Roma. Da più di 8 anni tra editoria, branding, pubblicità e UX/UI. Disponibile per un ruolo a tempo pieno, in azienda o in studio.'
  };

  var KEY = 'lang';
  function initial() {
    try { var saved = localStorage.getItem(KEY); if (saved === 'en' || saved === 'it') return saved; } catch (e) {}
    var q = /[?&]lang=(en|it)\b/.exec(location.search);
    if (q) return q[1];
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^en\b/i.test(nav) ? 'en' : 'it';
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
