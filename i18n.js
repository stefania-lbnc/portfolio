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
    'How do you make a technical product feel like a design choice?': "Un prodotto tecnico, una scelta di design.",
    'Blindex S.p.A. — commission': 'Blindex S.p.A. — su commissione',
    'Concept, logo, brand guidelines': 'Concept, logo, linee guida del marchio',
    'Blindex makes custom roller blinds for offices, hotels, and commercial spaces — moving smoothly, quietly, always controlled. That gesture became the foundation for the logo, the tone, the palette: Dynamic Flow. The “e” carries the concept, its shape echoing the scrolling motion of a blind.':
      'Blindex produce tende a rullo su misura per uffici, hotel e spazi commerciali: si muovono in modo fluido, silenzioso, sempre controllato. Da quel gesto nascono il logo, il tono e la palette: Dynamic Flow. La “e” porta il concetto, con una forma che richiama il movimento di una tenda che si avvolge.',
    'Deep Black and Ardesia Red anchor the palette; Comfortaa sets the tone for titles, Source Sans Pro keeps the rest clean and unobtrusive.':
      'Nero Profondo e Rosso Ardesia reggono la palette; Comfortaa dà il tono ai titoli, Source Sans Pro tiene il resto pulito e discreto.',
    'One letter does all the work.': 'Tutto il lavoro lo fa una lettera.',
    'The window hides in the l and i. The movement, in the e.': 'Nella l e nella i si nasconde la finestra. Nella e, il movimento.',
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
      'Un prodotto tecnico, una scelta di design. Approvato dal cliente, in attesa di lancio. Brand identity · 2026. Stefania Lo Bianco, graphic designer.',

    /* ---------- Other project pages ---------- */
    "How do you make an institution with decades of history look current?": "Una lunga storia, una nuova pagina.",
    "Magazine redesign, layout": "Redesign della rivista, impaginazione",
    "The magazine promotes tourism through Egypt's ancient sites and living culture, alongside a look back at the Academy's exhibitions and events from the year before.": "La rivista promuove il turismo attraverso i siti antichi e la cultura viva dell’Egitto, insieme a uno sguardo sulle mostre e sugli eventi dell’Accademia dell’anno precedente.",
    "The redesign moved toward something cleaner and more contemporary: a simplified grid, more breathing room on the page, and a typographic hierarchy built to guide the eye rather than crowd it. Issue after issue, it reads considered rather than assembled.": "Il redesign ha puntato su qualcosa di più pulito e contemporaneo: una griglia semplificata, più respiro nella pagina e una gerarchia tipografica pensata per guidare l’occhio, non per affollarlo. Numero dopo numero, ogni pagina è pensata, non riempita.",
    "A.D.E. Magazine cover": "Copertina di A.D.E. Magazine",
    "A.D.E. Magazine spread": "Doppia pagina di A.D.E. Magazine",
    "A.D.E. Magazine spread — Philae detail": "Doppia pagina di A.D.E. Magazine — dettaglio di Philae",
    "A.D.E. Magazine spread — Santa Caterina": "Doppia pagina di A.D.E. Magazine — Santa Caterina",
    "A.D.E. Magazine spread — Wadi Al Hitan": "Doppia pagina di A.D.E. Magazine — Wadi Al Hitan",
    "How do you make an institution with decades of history look current? Redesign used across at least four published issues. Editorial · 2021. Stefania Lo Bianco, graphic designer.": "Una lunga storia, una nuova pagina. Nuova grafica adottata per almeno quattro numeri. Editoria · 2021. Stefania Lo Bianco, graphic designer.",
    "How does an architecture studio's mark carry both strength and grace?": "Solido come un arco, leggero come un segno.",
    "Equipe Studio Architettura — commission": "Equipe Studio Architettura — su commissione",
    "Logo, visual identity": "Logo, identità visiva",
    "The logo takes its shape from the classical arch — structural by nature, built the same way Equipe designs its spaces: functional first, considered always.": "Il logo prende forma dall’arco classico: strutturale per natura, costruito come Equipe progetta i suoi spazi, prima di tutto funzionale, sempre pensato.",
    "The arch, reduced to a mark.": "L’arco, ridotto a segno.",
    "Adobe Caslon Pro and Montserrat — one classical, one contemporary. Two colours, nothing more. Made to last, the way the studio’s work is made to last.": "Adobe Caslon Pro e Montserrat: uno classico, uno contemporaneo. Due colori, niente di più. Fatto per durare, come i lavori dello studio.",
    "Logo, titles": "Logo, titoli",
    "Two colours, nothing more.": "Due colori, niente di più.",
    "Business cards.": "Biglietti da visita.",
    "Equipe business card detail": "Dettaglio del biglietto da visita Equipe",
    "Equipe business card mockup": "Mockup del biglietto da visita Equipe",
    "Equipe logo on a light ground": "Logo Equipe su fondo chiaro",
    "Equipe logo, yellow on navy": "Logo Equipe, giallo su blu notte",
    "How does an architecture studio's mark carry both strength and grace? Identity in use since 2023. Brand identity · 2023. Stefania Lo Bianco, graphic designer.": "Solido come un arco, leggero come un segno. Identità in uso dal 2023. Brand identity · 2023. Stefania Lo Bianco, graphic designer.",
    "How do you keep fans opening an app after the pre-order?": "Un’app da riaprire, non da dimenticare.",
    "Self-initiated — Google UX Design Certificate": "Progetto personale — Google UX Design Certificate",
    "App concept, user research, UI, prototype": "Concept dell’app, ricerca utenti, UI, prototipo",
    "Right now, an app like this gets used once — to pre-order the album — then forgotten. The goal: give fans a reason to keep opening it, with a space to talk about the band built into the app itself. Research was based on interviews: who the users are, and what would bring them back after the first purchase.": "Oggi un’app come questa si usa una volta sola, per preordinare l’album, e poi si dimentica. L’obiettivo: dare ai fan un motivo per riaprirla, con uno spazio per parlare della band dentro l’app stessa. La ricerca si è basata su interviste: chi sono gli utenti e cosa li farebbe tornare dopo il primo acquisto.",
    "Wireframes: the cover leads, the community is one tap away.": "Wireframe: la copertina guida, la community è a un tocco.",
    "Logo, typeface, palette.": "Logo, carattere, palette.",
    "The usability test changed the layout. Repeating the same button on every page annoyed most testers, so it moved into the app bar — breaking the symmetry to pull attention to the action. The rest stays minimal: very few elements, the album cover as a full background whenever possible.": "Il test di usabilità ha cambiato il layout. Lo stesso pulsante ripetuto in ogni pagina infastidiva quasi tutti i tester, così è passato nella barra dell’app: rompere la simmetria porta l’attenzione sull’azione. Il resto resta essenziale: pochissimi elementi e, quando possibile, la copertina dell’album a tutto schermo.",
    "Usability findings": "Risultati del test",
    "Most participants needed help finding the product — the page organisation got in the way.": "Quasi tutti i partecipanti hanno avuto bisogno di aiuto per trovare il prodotto: l’organizzazione della pagina era d’ostacolo.",
    "Most wanted to recheck their details before confirming the purchase.": "Quasi tutti volevano ricontrollare i propri dati prima di confermare l’acquisto.",
    "They wanted a full recap of their order at checkout.": "Al pagamento volevano un riepilogo completo dell’ordine.",
    "Final screens, after the test.": "Le schermate finali, dopo il test.",
    "Open the prototype ↗": "Apri il prototipo ↗",
    "The band, front and centre.": "La band, in primo piano.",
    "LØPE app screen 1": "Schermata dell’app LØPE 1",
    "LØPE app screen 2": "Schermata dell’app LØPE 2",
    "LØPE app screen 3": "Schermata dell’app LØPE 3",
    "LØPE app screen 4": "Schermata dell’app LØPE 4",
    "LØPE app screen 5": "Schermata dell’app LØPE 5",
    "LØPE iPhone 16 Pro mockup": "Mockup di iPhone 16 Pro con LØPE",
    "LØPE iPhone mockup on stones": "Mockup di iPhone con LØPE su pietre",
    "LØPE logo": "Logo LØPE",
    "LØPE vinyl record mockup": "Mockup del vinile LØPE",
    "LØPE wireframes": "Wireframe di LØPE",
    "How do you keep fans opening an app after the pre-order? Case study with an interactive Figma prototype. UX/UI · 2022. Stefania Lo Bianco, graphic designer.": "Un’app da riaprire, non da dimenticare. Caso studio con prototipo interattivo in Figma. UX/UI · 2022. Stefania Lo Bianco, graphic designer.",
    "No leaf, no obvious eco-icon. Then what?": "Natura e geometria, in equilibrio.",
    "Self-initiated — contest entry, with Leandro Marin": "Progetto personale — proposta per un concorso, con Leandro Marin",
    "The concept starts from TerraViva's own philosophy instead: innovative practices built around environmental and social sustainability. Crafted from golden triangles, the butterfly carries that idea directly — transformation, and the balance between nature and geometry. A modern, urban read on what sustainability can look like.": "Il concept parte invece dalla filosofia di TerraViva: pratiche innovative costruite intorno alla sostenibilità ambientale e sociale. Fatta di triangoli aurei, la farfalla porta quell’idea in modo diretto: trasformazione ed equilibrio tra natura e geometria. Una lettura moderna e urbana di come può apparire la sostenibilità.",
    "Typeface sets the tone before a single word is read. Comfortaa Bold gives it structure; Poppins keeps it grounded. Co-created with Leandro Marin.": "Il carattere dà il tono prima ancora che si legga una parola. Comfortaa Bold dà struttura; Poppins lo tiene concreto. Realizzato insieme a Leandro Marin.",
    "Primary and secondary.": "Principale e secondario.",
    "Lockup and palette.": "Lockup e palette.",
    "Applied: social and web.": "Applicato: social e web.",
    "Terraviva Instagram application": "Applicazione Instagram di Terraviva",
    "Terraviva logo lockup on brand texture": "Lockup del logo Terraviva sulla texture del marchio",
    "Terraviva primary logo": "Logo principale Terraviva",
    "Terraviva secondary logo": "Logo secondario Terraviva",
    "Terraviva social cards": "Card social di Terraviva",
    "Terraviva website application": "Applicazione web di Terraviva",
    "No leaf, no obvious eco-icon. Then what? Contest entry. Brand identity · 2024. Stefania Lo Bianco, graphic designer.": "Natura e geometria, in equilibrio. Progetto per un concorso. Brand identity · 2024. Stefania Lo Bianco, graphic designer.",
    "How can we involve African youth in heritage?": "Il patrimonio africano, nelle mani dei giovani.",
    "Event poster, workshop report layout": "Poster dell’evento, impaginazione del report del workshop",
    "Young professionals from across Africa, brought together to talk about who leads the next chapter of heritage conservation. Organized by ICCROM with the Egyptian Academy in Rome, the event made room for youth voices and reinforced something simple: Africa is already leading on protecting its own heritage.": "Giovani professionisti da tutta l’Africa, riuniti per parlare di chi guiderà il prossimo capitolo della conservazione del patrimonio. Organizzato da ICCROM con l’Accademia d’Egitto a Roma, l’evento ha dato spazio alla voce dei giovani e ha ribadito una cosa semplice: l’Africa è già in prima linea nella tutela del proprio patrimonio.",
    "The statement the event was built on.": "La frase da cui è nato l’evento.",
    "The poster carries that message through a collage of faces — young African heritage professionals, photographed with all the diversity and energy the event itself was built on. The workshop report follows the same language.": "Il poster porta questo messaggio con un collage di volti: giovani professionisti africani del patrimonio, fotografati con tutta la varietà e l’energia dell’evento. Il report del workshop segue lo stesso linguaggio.",
    "The poster.": "Il poster.",
    "Workshop report.": "Il report del workshop.",
    "At the event.": "All’evento.",
    "Event meeting": "Incontro durante l’evento",
    "Event space with poster displayed": "Lo spazio dell’evento con il poster esposto",
    "ICCROM event title statement": "La frase titolo dell’evento ICCROM",
    "ICCROM poster mockup — collage of faces": "Mockup del poster ICCROM — collage di volti",
    "Roundtable with poster stands": "Tavola rotonda con i supporti del poster",
    "Workshop ideation board": "Lavagna di ideazione del workshop",
    "Workshop report layout": "Impaginazione del report del workshop",
    "How can we involve African youth in heritage? Printed and used at the event. Poster · 2018. Stefania Lo Bianco, graphic designer.": "Il patrimonio africano, nelle mani dei giovani. Stampato e affisso all’evento. Poster · 2018. Stefania Lo Bianco, graphic designer.",
    "How do you give every branch its own logo and keep one group?": "Un gruppo, tante agenzie, una sola mano.",
    "FRIMM — via Walk In Advertising": "FRIMM — tramite Walk In Advertising",
    "Group and Real Estate logos, brochure cover, business cards": "Loghi Gruppo e Real Estate, copertina della brochure, biglietti da visita",
    "FRIMM is a real estate agency working across the group and its individual branches — each with its own logo, built from the same core identity.": "FRIMM è un’agenzia immobiliare che lavora come gruppo e attraverso le singole agenzie, ognuna con il proprio logo, costruito sulla stessa identità di base.",
    "Group and Real Estate.": "Gruppo e Real Estate.",
    "Each branch keeps the structure of the group mark and takes its own colour; Gill Sans carries everything. Same commitment, same hand, different scale.": "Ogni agenzia mantiene la struttura del marchio del gruppo e prende un colore proprio; Gill Sans regge tutto. Stesso impegno, stessa mano, scala diversa.",
    "Logo, titles, text": "Logo, titoli, testo",
    "Group<br>#8E8F94": "Gruppo<br>#8E8F94",
    "Brochure cover.": "Copertina della brochure.",
    "Frimm Gruppo logo": "Logo Frimm Gruppo",
    "Frimm Real Estate logo": "Logo Frimm Real Estate",
    "Frimm brochure mockup": "Mockup della brochure Frimm",
    "Frimm business card mockup": "Mockup del biglietto da visita Frimm",
    "Mark and compact variation, positive and negative.": "Marchio e variante compatta, in positivo e in negativo.",
    "The logo in negative.": "Il logo in negativo.",
    "Blindex compact variation, negative": "Variante compatta del logo Blindex in negativo",
    "Frimm Gruppo logo, negative": "Logo Frimm Gruppo in negativo",
    "The group logo, in negative.": "Il logo del gruppo, in negativo.",
    "How do you give every branch its own logo and keep one group? In use across the agency's branch network. Logo · 2017. Stefania Lo Bianco, graphic designer.": "Un gruppo, tante agenzie, una sola mano. In uso in tutte le agenzie della rete. Logo · 2017. Stefania Lo Bianco, graphic designer.",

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
