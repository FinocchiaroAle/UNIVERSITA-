(function () {
  "use strict";

  const BOOK = window.BOOK_DATA;
  if (!BOOK || !Array.isArray(BOOK.sections) || !Array.isArray(BOOK.chapters)) {
    document.getElementById("main-content").innerHTML =
      '<div style="padding:24px;color:#f3a1a8;">Errore: impossibile caricare <code>data/book-data.js</code>.</div>';
    return;
  }

  // Backward-compatible map for legacy #sec-X-Y routes
  const LEGACY_ROUTE_MAP = {
    "sec-1-1": "cap-03-1", "sec-1-2": "cap-03-2", "sec-1-3": "cap-03-3", "sec-1-4": "cap-03-4",
    "sec-2-1": "cap-02-2", "sec-2-2": "cap-05-6", "sec-2-3": "cap-05-1", "sec-2-4": "cap-05-2",
    "sec-2-5": "cap-04-2", "sec-2-6": "cap-04-1",
    "sec-3-1": "cap-05-3", "sec-3-2": "cap-05-4", "sec-3-3": "cap-04-5", "sec-3-4": "cap-04-3",
    "sec-3-5": "cap-04-4", "sec-3-6": "cap-05-5",
    "sec-4-1": "cap-06-1", "sec-4-2": "cap-06-3", "sec-4-3": "cap-06-2", "sec-4-4": "cap-06-4",
    "sec-5-1": "cap-08-1", "sec-5-2": "cap-08-3", "sec-5-3": "cap-07-1", "sec-5-4": "cap-10-1",
    "sec-5-5": "cap-07-4", "sec-5-6": "cap-09-2", "sec-5-7": "cap-07-2",
    "sec-6-1": "cap-10-2", "sec-6-2": "cap-10-3", "sec-6-3": "cap-10-4", "sec-6-4": "cap-10-5",
    "sec-6-5": "cap-11-1", "sec-6-6": "cap-12-1",
  };

  const secById = Object.create(null);
  const chapById = Object.create(null);
  const secOrder = [];
  const secMeta = Object.create(null);

  BOOK.chapters.forEach((c) => {
    chapById[c.id] = c;
  });

  BOOK.sections.forEach((s, idx) => {
    secById[s.id] = s;
    secMeta[s.id] = {
      idx,
      normTitle: normalizeStr(`${s.num} ${s.title}`),
    };
    secOrder.push(s.id);
  });

  const appendices = BOOK.sections.filter((s) => s.kind === "appendix");
  const introSec = secById["intro"] || null;

  const CHAPTER_GROUPS = [
    { id: "all", label: "Tutti (15 Cap. + Appendici)" },
    { id: "grp-1-5", label: "Cap. 1–5 · Fondamenti & Flusso", range: [1, 5] },
    { id: "grp-6-9", label: "Cap. 6–9 · Funzioni, Array, Puntatori & Heap", range: [6, 9] },
    { id: "grp-10-12", label: "Cap. 10–12 · Stringhe, Struct & File", range: [10, 12] },
    { id: "grp-13-15", label: "Cap. 13–15 · Moduli, Strutture Dati & Sorting", range: [13, 15] },
    { id: "appendices", label: "Appendici" },
  ];

  // State
  let activeChapFilter = "all";
  let modalScope = "all";
  let modalResults = [];
  let modalSelectedIdx = -1;
  let homeResults = [];
  let homeSelectedIdx = -1;
  let scrollObserver = null;

  // DOM refs
  const bodyEl = document.body;
  const menuBtn = document.getElementById("menu-btn");
  const quizNavBtn = document.getElementById("quiz-nav-btn");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerFilter = document.getElementById("drawer-filter");
  const drawerNav = document.getElementById("drawer-nav");
  const homeView = document.getElementById("home-view");
  const readerView = document.getElementById("reader-view");
  const quizView = document.getElementById("quiz-view");
  const backToTopBtn = document.getElementById("back-to-top");

  const openSearchBtn = document.getElementById("open-search-btn");
  const searchModal = document.getElementById("search-modal");
  const searchBackdrop = document.getElementById("search-modal-backdrop");
  const modalSearchInput = document.getElementById("modal-search-input");
  const closeSearchBtn = document.getElementById("close-search-btn");
  const modalScopeBar = document.getElementById("modal-scope-bar");
  const modalSearchMeta = document.getElementById("modal-search-meta");
  const modalSearchResults = document.getElementById("modal-search-results");

  function normalizeStr(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function tokenizeQuery(q) {
    const n = normalizeStr(q);
    if (!n) return [];
    const raw = n.split(" ").filter(Boolean);
    return Array.from(new Set(raw));
  }

  // Build normalized quiz search index lazily or at startup
  let quizIndexCache = null;
  function getQuizSearchIndex() {
    if (quizIndexCache) return quizIndexCache;
    const list = [];
    const theory = Array.isArray(window.QUIZ_THEORY) ? window.QUIZ_THEORY : [];
    for (let i = 0; i < theory.length; i++) {
      const q = theory[i];
      const ch = chapById[q.chapterId];
      const chLabel = ch ? `${ch.num} — ${ch.title}` : (q.chapterId || "Quiz");
      const rawText = [q.question, q.topic, q.code || "", q.explanation || ""].join(" ");
      list.push({
        id: q.id,
        chapterId: q.chapterId,
        chLabel,
        topic: q.topic || "Domanda teorica",
        text: `${q.question}${q.code ? " [" + q.code.replace(/\s+/g, " ").trim() + "]" : ""}`,
        norm: normalizeStr(rawText + " " + chLabel),
        isParam: false,
      });
    }
    const params = Array.isArray(window.QUIZ_PARAMETRIC) ? window.QUIZ_PARAMETRIC : [];
    for (let i = 0; i < params.length; i++) {
      const g = params[i];
      const ch = chapById[g.chapterId];
      const chLabel = ch ? `${ch.num} — ${ch.title}` : (g.chapterId || "Quiz");
      const rawText = [g.title, g.topic, g.keywords || "", chLabel, "codice parametrico esercizio"].join(" ");
      list.push({
        id: g.id,
        chapterId: g.chapterId,
        chLabel,
        topic: `${g.topic || g.title} · Generatore Codice Parametrico`,
        text: `${g.title} — Esercizio di codice C11 generato con valori casuali`,
        norm: normalizeStr(rawText),
        isParam: true,
      });
    }
    const bookQs = Array.isArray(window.QUIZ_BOOK) ? window.QUIZ_BOOK : [];
    for (let i = 0; i < bookQs.length; i++) {
      const q = bookQs[i];
      const ch = chapById[q.chapterId];
      const chLabel = ch ? `${ch.num} — ${ch.title}` : (q.chapterId || "Quiz Libro");
      const rawText = [q.question, q.topic, q.bookRef || "", q.code || "", q.explanation || "", "domande libro autovalutazione deitel"].join(" ");
      list.push({
        id: q.id,
        chapterId: q.chapterId,
        chLabel,
        topic: `${q.topic || "Domanda libro"} · ${q.bookRef || "Domande Libro"}`,
        text: `${q.question}${q.code ? " [" + q.code.replace(/\s+/g, " ").trim() + "]" : ""}`,
        norm: normalizeStr(rawText + " " + chLabel),
        isParam: false,
      });
    }
    quizIndexCache = list;
    return quizIndexCache;
  }

  function highlightSnippet(plainText, rawQuery) {
    const tokens = tokenizeQuery(rawQuery);
    const maxLen = 195;
    const normPlain = normalizeStr(plainText);

    let firstIdx = -1;
    for (const tok of tokens) {
      const i = normPlain.indexOf(tok);
      if (i !== -1 && (firstIdx === -1 || i < firstIdx)) {
        firstIdx = i;
      }
    }

    let snippet = plainText;
    if (plainText.length > maxLen) {
      const start = Math.max(0, firstIdx > 45 ? firstIdx - 45 : 0);
      const end = Math.min(plainText.length, start + maxLen);
      snippet = (start > 0 ? "…" : "") + plainText.slice(start, end).trim() + (end < plainText.length ? "…" : "");
    }

    const escaped = escapeHtml(snippet);
    if (!tokens.length) return escaped;

    const accentMap = {
      a: "[aàá]",
      e: "[eèé]",
      i: "[iìí]",
      o: "[oòó]",
      u: "[uùú]",
    };
    const patterns = tokens
      .filter((t) => t.length >= 1)
      .sort((a, b) => b.length - a.length)
      .map((t) =>
        escapeRegExp(t)
          .split("")
          .map((ch) => accentMap[ch] || ch)
          .join("")
      );
    if (!patterns.length) return escaped;
    const re = new RegExp(`(${patterns.join("|")})`, "gi");
    return escaped.replace(re, "<mark>$1</mark>");
  }

  const KIND_LABEL = {
    section: "Argomento",
    glossary: "Glossario",
    syntax: "Sintassi / Rif.",
    heading: "Sottotitolo",
    trap: "Trabocchetto",
    remember: "Da ricordare",
    theory: "Teoria d'esame",
    table: "Tabella",
    code: "Codice C",
    list: "Punto chiave",
    text: "Testo",
    quiz: "Quiz",
  };

  function runSearch(rawQuery, scope) {
    const tokens = tokenizeQuery(rawQuery);
    const normQ = normalizeStr(rawQuery);
    if (!tokens.length) return { total: 0, items: [] };

    const results = [];

    // 1. Search section & chapter titles directly
    if (scope === "all" || scope === "heading") {
      for (const s of BOOK.sections) {
        const ch = chapById[s.chapterId];
        const titleNorm = normalizeStr(`${s.num} ${s.title} ${ch ? ch.title : ""}`);
        if (tokens.every((tok) => titleNorm.includes(tok))) {
          let score = 340;
          if (secMeta[s.id].normTitle.includes(normQ)) score += 130;
          if (s.num.toLowerCase() === normQ) score += 260;
          results.push({
            secId: s.id,
            bid: "",
            kind: "section",
            secLabel: s.kind === "section" ? `${s.num} ${s.title}` : s.title,
            ctx: s.kind === "appendix" ? "Appendici" : (ch ? `${ch.num} — ${ch.title}` : "Introduzione"),
            text: `${s.num ? s.num + " — " : ""}${s.title}${s.sourceRef ? " (" + s.sourceRef + ")" : ""}`,
            score,
          });
        }
      }
    }

    // 2. Search indexed manual blocks
    if (scope !== "quiz") {
      const blocks = BOOK.searchBlocks || [];
      for (let i = 0; i < blocks.length; i++) {
        const blk = blocks[i];
        if (scope === "ref") {
          const isRef = blk.k === "glossary" || blk.k === "syntax" || blk.s === "app-a" || blk.s === "app-b" || blk.s === "app-c";
          if (!isRef) continue;
        } else if (scope === "heading") {
          if (blk.k !== "heading") continue;
        } else if (scope === "code") {
          if (blk.k !== "code") continue;
        } else if (scope === "theory") {
          if (blk.k !== "trap" && blk.k !== "remember" && blk.k !== "theory") continue;
        }

        const sec = secById[blk.s];
        if (!sec) continue;

        const haystack = blk.n;
        let allMatch = true;
        for (let t = 0; t < tokens.length; t++) {
          if (!haystack.includes(tokens[t])) {
            allMatch = false;
            break;
          }
        }
        if (!allMatch) continue;

        let score = 70;
        if (blk.k === "glossary") score = 230;
        else if (blk.k === "trap") score = 210;
        else if (blk.k === "remember") score = 195;
        else if (blk.k === "theory") score = 185;
        else if (blk.k === "syntax") score = 175;
        else if (blk.k === "heading") score = 160;
        else if (blk.k === "table") score = 110;
        else if (blk.k === "list") score = 85;
        else if (blk.k === "code") score = 75;

        const firstPos = haystack.indexOf(tokens[0]);
        if (firstPos >= 0 && firstPos < 28) score += 75;
        if (haystack.includes(normQ)) score += 65;

        if (tokens.length === 1 && tokens[0].length <= 14) {
          const wb = new RegExp(`(?:^|[^a-z0-9_])${escapeRegExp(tokens[0])}(?:$|[^a-z0-9_])`);
          if (wb.test(haystack)) score += 55;
        }

        results.push({
          secId: blk.s,
          bid: blk.b,
          kind: blk.k,
          secLabel: sec.kind === "section" ? `${sec.num} ${sec.title}` : (sec.kind === "appendix" ? `${sec.num} — ${sec.title}` : sec.title),
          ctx: blk.h || sec.title,
          text: blk.t,
          score,
        });
      }
    }

    // 3. Search quiz questions & parametric generators
    if (scope === "all" || scope === "quiz") {
      const qIdx = getQuizSearchIndex();
      for (let i = 0; i < qIdx.length; i++) {
        const q = qIdx[i];
        let allMatch = true;
        for (let t = 0; t < tokens.length; t++) {
          if (!q.norm.includes(tokens[t])) {
            allMatch = false;
            break;
          }
        }
        if (!allMatch) continue;

        let score = scope === "quiz" ? 200 : 125;
        if (q.norm.includes(normQ)) score += 60;
        if (q.isParam) score += 20;

        results.push({
          secId: "quiz",
          qid: q.id,
          bid: "",
          kind: "quiz",
          secLabel: q.chLabel,
          ctx: q.topic,
          text: q.text,
          score,
        });
      }
    }

    results.sort((a, b) => b.score - a.score);

    const seen = new Set();
    const deduped = [];
    for (const r of results) {
      const key = r.qid ? `quiz:${r.qid}` : `${r.secId}:${r.bid}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(r);
    }

    return {
      total: deduped.length,
      items: deduped.slice(0, 45),
    };
  }

  function renderResultList(container, items, rawQuery, selectedIdx, onSelect) {
    if (!items.length) {
      container.innerHTML = '<div class="search-empty">Nessun risultato trovato. Prova con un termine diverso (es. <code>printf</code>, <code>puntatori</code>, <code>malloc</code>, <code>fopen</code>, <code>padding</code>).</div>';
      return;
    }

    container.innerHTML = items
      .map((it, idx) => {
        const href = buildResultHref(it, rawQuery);
        const cls = idx === selectedIdx ? "search-result-item selected" : "search-result-item";
        const kindLabel = KIND_LABEL[it.kind] || it.kind;
        const showCtx = it.ctx && it.ctx !== it.secLabel;
        return (
          `<a class="${cls}" href="${href}" data-ridx="${idx}" role="option" aria-selected="${idx === selectedIdx}">` +
          `<div class="sr-top">` +
          `<span class="sr-sec">${escapeHtml(it.secLabel)}</span>` +
          `<span class="sr-kind">${escapeHtml(kindLabel)}</span>` +
          `</div>` +
          (showCtx ? `<div class="sr-ctx">${escapeHtml(it.ctx)}</div>` : "") +
          `<div class="sr-snippet">${highlightSnippet(it.text, rawQuery)}</div>` +
          `</a>`
        );
      })
      .join("");

    container.querySelectorAll(".search-result-item").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (onSelect) onSelect(e, el);
      });
    });
  }

  function buildResultHref(item, rawQuery) {
    if (item.qid) {
      return `#quiz?qid=${encodeURIComponent(item.qid)}`;
    }
    const params = new URLSearchParams();
    if (item.bid) params.set("b", item.bid);
    if (rawQuery && rawQuery.trim()) params.set("q", rawQuery.trim());
    const qs = params.toString();
    return `#${item.secId}${qs ? "?" + qs : ""}`;
  }

  // ================= DRAWER =================
  function renderDrawer(activeRouteId, filterText) {
    const ft = normalizeStr(filterText);

    const makeSecLink = (sec) => {
      const active = sec.id === activeRouteId ? " active" : "";
      const numTxt = sec.kind === "section" ? sec.num : (sec.kind === "appendix" ? sec.num.replace("Appendice ", "App. ") : "Intro");
      return (
        `<a class="drawer-item${active}" href="#${sec.id}" data-sec-id="${sec.id}">` +
        `<span class="drawer-item-num">${escapeHtml(numTxt)}</span>` +
        `<span>${escapeHtml(sec.title)}</span>` +
        `</a>`
      );
    };

    const matchesFilter = (sec, chap) => {
      if (!ft) return true;
      if (secMeta[sec.id].normTitle.includes(ft)) return true;
      if (chap && normalizeStr(`${chap.num} ${chap.title}`).includes(ft)) return true;
      return false;
    };

    let html = "";
    if (!ft) {
      html += `<a class="drawer-item${activeRouteId === "home" ? " active" : ""}" href="#home"><span class="drawer-item-num">Home</span><span>Indice (15 Capitoli)</span></a>`;
      html += `<a class="drawer-item${activeRouteId === "quiz" ? " active" : ""}" href="#quiz"><span class="drawer-item-num">Quiz</span><span>Quiz Esame C11</span></a>`;
      if (introSec) {
        html += makeSecLink(introSec);
      }
    } else {
      if ("quiz esame test".includes(ft)) {
        html += `<a class="drawer-item${activeRouteId === "quiz" ? " active" : ""}" href="#quiz"><span class="drawer-item-num">Quiz</span><span>Quiz Esame C11</span></a>`;
      }
      if (introSec && matchesFilter(introSec, null)) {
        html += makeSecLink(introSec);
      }
    }

    // 15 Chapters
    for (const chap of BOOK.chapters) {
      const chapSecs = chap.sectionIds.map((id) => secById[id]).filter(Boolean);
      const filteredSecs = chapSecs.filter((s) => matchesFilter(s, chap));
      if (ft && !filteredSecs.length) continue;

      const containsActive = chap.sectionIds.includes(activeRouteId);
      const collapsedClass = !ft && activeRouteId !== "home" && !containsActive ? " collapsed" : "";
      html +=
        `<div class="drawer-group${collapsedClass}" data-group="${chap.id}">` +
        `<button class="drawer-group-btn" type="button">` +
        `<span>${escapeHtml(chap.num)} · ${escapeHtml(chap.title)}</span>` +
        `<svg class="drawer-group-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>` +
        `</button>` +
        `<div class="drawer-group-list">${filteredSecs.map(makeSecLink).join("")}</div>` +
        `</div>`;
    }

    // Appendices
    const filteredApp = appendices.filter((a) => matchesFilter(a, null));
    if (!ft || filteredApp.length) {
      const containsApp = appendices.some((a) => a.id === activeRouteId);
      const collapsedClass = !ft && activeRouteId !== "home" && !containsApp ? " collapsed" : "";
      html +=
        `<div class="drawer-group${collapsedClass}" data-group="appendices">` +
        `<button class="drawer-group-btn" type="button">` +
        `<span>Appendici (A–E)</span>` +
        `<svg class="drawer-group-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>` +
        `</button>` +
        `<div class="drawer-group-list">${filteredApp.map(makeSecLink).join("")}</div>` +
        `</div>`;
    }

    if (!html) {
      html = '<div class="search-empty">Nessun argomento trovato nell\'indice.</div>';
    }

    drawerNav.innerHTML = html;

    drawerNav.querySelectorAll(".drawer-group-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("collapsed");
      });
    });

    drawerNav.querySelectorAll(".drawer-item").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 1024) {
          closeMobileDrawer();
        }
      });
    });

    const activeLink = drawerNav.querySelector(".drawer-item.active");
    if (activeLink) {
      activeLink.scrollIntoView({ block: "nearest" });
    }
  }

  function isMobile() {
    return window.innerWidth <= 1024;
  }

  function closeMobileDrawer() {
    bodyEl.classList.remove("drawer-open-mobile");
    drawerBackdrop.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  function toggleDrawer() {
    if (isMobile()) {
      const opening = !bodyEl.classList.contains("drawer-open-mobile");
      bodyEl.classList.toggle("drawer-open-mobile", opening);
      drawerBackdrop.hidden = !opening;
      menuBtn.setAttribute("aria-expanded", String(opening));
    } else {
      const collapsed = bodyEl.classList.toggle("drawer-collapsed");
      menuBtn.setAttribute("aria-expanded", String(!collapsed));
    }
  }

  // ================= HOME VIEW =================
  function chapterInFilter(chapIdx, filterId) {
    if (filterId === "all") return true;
    const grp = CHAPTER_GROUPS.find((g) => g.id === filterId);
    if (!grp || !grp.range) return false;
    const num = chapIdx + 1;
    return num >= grp.range[0] && num <= grp.range[1];
  }

  function renderHome() {
    if (window.QuizApp && window.QuizApp.onLeave) window.QuizApp.onLeave();
    readerView.hidden = true;
    quizView.hidden = true;
    homeView.hidden = false;
    if (quizNavBtn) quizNavBtn.classList.remove("active");
    document.title = `${BOOK.meta.title} — Indice & Teoria d'Esame`;

    const filterButtons = CHAPTER_GROUPS.map(
      (g) => `<button class="filter-chip${activeChapFilter === g.id ? " active" : ""}" data-pfilter="${g.id}" type="button">${escapeHtml(g.label)}</button>`
    ).join("");

    const cardsHtml = [];

    BOOK.chapters.forEach((chap, chapIdx) => {
      if (!chapterInFilter(chapIdx, activeChapFilter)) return;
      const chapSecs = chap.sectionIds.map((id) => secById[id]).filter(Boolean);
      const rows = chapSecs
        .map(
          (s) =>
            `<a class="sec-row" href="#${s.id}">` +
            `<span class="sec-row-left">` +
            `<span class="sec-row-num">${escapeHtml(s.num)}</span>` +
            `<span class="sec-row-title">${escapeHtml(s.title)}</span>` +
            `</span>` +
            `<span class="sec-row-pages">Apri →</span>` +
            `</a>`
        )
        .join("");

      cardsHtml.push(
        `<section class="part-card">` +
        `<div class="part-card-head">` +
        `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">` +
        `<span class="part-badge">${escapeHtml(chap.num.toUpperCase())}</span>` +
        `<a class="sec-row-pages" href="#quiz?chapter=${chap.id}" style="color:var(--primary);font-weight:700;">Quiz Cap. ${chapIdx + 1} →</a>` +
        `</div>` +
        `<h2 class="part-card-title">${escapeHtml(chap.title)}</h2>` +
        (chap.refs ? `<p class="part-card-refs">${escapeHtml(chap.refs)}</p>` : "") +
        `</div>` +
        `<div class="sec-list">${rows}</div>` +
        `</section>`
      );
    });

    if (activeChapFilter === "all" || activeChapFilter === "appendices") {
      const appRows = appendices
        .map(
          (s) =>
            `<a class="sec-row" href="#${s.id}">` +
            `<span class="sec-row-left">` +
            `<span class="sec-row-num">${escapeHtml(s.num.replace("Appendice ", "App. "))}</span>` +
            `<span class="sec-row-title">${escapeHtml(s.title)}</span>` +
            `</span>` +
            `<span class="sec-row-pages">Apri →</span>` +
            `</a>`
        )
        .join("");

      cardsHtml.push(
        `<section class="part-card wide">` +
        `<div class="part-card-head">` +
        `<span class="part-badge">APPENDICI A–E</span>` +
        `<h2 class="part-card-title">Sintassi C11, Errori Comuni, Glossario, File di Esempio e Registro Revisioni</h2>` +
        `</div>` +
        `<div class="sec-list">${appRows}</div>` +
        `</section>`
      );
    }

    homeView.innerHTML =
      `<header class="home-header">` +
      `<p class="home-eyebrow">${escapeHtml(BOOK.meta.course)}</p>` +
      `<h1 class="home-title">${escapeHtml(BOOK.meta.title)}</h1>` +
      `<p class="home-subtitle">${escapeHtml(BOOK.meta.subtitle)}</p>` +
      `<p class="home-attrib">${BOOK.meta.attribution}</p>` +
      `</header>` +
      `<div class="home-search-box">` +
      `<div class="home-search-field">` +
      `<svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
      `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>` +
      `</svg>` +
      `<input id="home-search-input" class="home-search-input" type="search" placeholder="Cerca subito un argomento, trabocchetto, sintassi C o domanda quiz (es. fopen, malloc, padding, LIFO)…" autocomplete="off">` +
      `<button id="home-search-clear" class="home-search-clear" type="button" hidden>Pulisci</button>` +
      `</div>` +
      `<div id="home-inline-results" class="home-inline-results" hidden></div>` +
      `</div>` +
      `<div class="quick-strip" aria-label="Strumenti di consultazione rapida">` +
      `<a class="tonal-chip" href="#quiz"><span class="tonal-chip-code">QUIZ</span> Simulazione Esame &amp; Esercizi</a>` +
      `<a class="tonal-chip" href="#app-a"><span class="tonal-chip-code">App. A</span> Tabella Sintassi C11</a>` +
      `<a class="tonal-chip" href="#app-b"><span class="tonal-chip-code">App. B</span> Errori Comuni</a>` +
      `<a class="tonal-chip" href="#app-c"><span class="tonal-chip-code">App. C</span> Glossario</a>` +
      `<a class="tonal-chip" href="#app-d"><span class="tonal-chip-code">App. D</span> File del Corso</a>` +
      `<a class="tonal-chip" href="#app-e"><span class="tonal-chip-code">App. E</span> Revisioni e Refusi</a>` +
      `<a class="tonal-chip" href="#intro"><span class="tonal-chip-code">Intro</span> Guida allo studio</a>` +
      `</div>` +
      `<div class="part-filter-bar" role="tablist" aria-label="Filtra capitoli">${filterButtons}</div>` +
      `<div class="parts-grid">${cardsHtml.join("")}</div>`;

    homeView.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapFilter = btn.dataset.pfilter;
        renderHome();
      });
    });

    const homeInput = document.getElementById("home-search-input");
    const homeClear = document.getElementById("home-search-clear");
    const homeResBox = document.getElementById("home-inline-results");

    const updateHomeSearch = () => {
      const q = homeInput.value;
      const trimmed = q.trim();
      homeClear.hidden = !trimmed;
      if (!trimmed) {
        homeResBox.hidden = true;
        homeResBox.innerHTML = "";
        homeResults = [];
        homeSelectedIdx = -1;
        return;
      }
      const res = runSearch(trimmed, "all");
      homeResults = res.items;
      homeSelectedIdx = homeResults.length ? 0 : -1;
      homeResBox.hidden = false;
      const metaHtml = `<div class="search-meta">${res.total} risultat${res.total === 1 ? "o" : "i"}${res.total > res.items.length ? ` (mostrati i primi ${res.items.length})` : ""} · Usa ↑ ↓ e Invio</div><div id="home-res-list" class="search-results"></div>`;
      homeResBox.innerHTML = metaHtml;
      renderResultList(document.getElementById("home-res-list"), homeResults, trimmed, homeSelectedIdx);
    };

    homeInput.addEventListener("input", updateHomeSearch);
    homeClear.addEventListener("click", () => {
      homeInput.value = "";
      updateHomeSearch();
      homeInput.focus();
    });

    homeInput.addEventListener("keydown", (e) => {
      if (!homeResults.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        homeSelectedIdx = Math.min(homeResults.length - 1, homeSelectedIdx + 1);
        syncSelected(document.getElementById("home-res-list"), homeSelectedIdx);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        homeSelectedIdx = Math.max(0, homeSelectedIdx - 1);
        syncSelected(document.getElementById("home-res-list"), homeSelectedIdx);
      } else if (e.key === "Enter" && homeSelectedIdx >= 0) {
        e.preventDefault();
        const chosen = homeResults[homeSelectedIdx];
        window.location.hash = buildResultHref(chosen, homeInput.value);
      } else if (e.key === "Escape") {
        homeInput.value = "";
        updateHomeSearch();
      }
    });
  }

  function syncSelected(listEl, idx) {
    if (!listEl) return;
    listEl.querySelectorAll(".search-result-item").forEach((el, i) => {
      const sel = i === idx;
      el.classList.toggle("selected", sel);
      el.setAttribute("aria-selected", String(sel));
      if (sel) el.scrollIntoView({ block: "nearest" });
    });
  }

  // ================= READER VIEW =================
  function renderReader(secId, params) {
    if (window.QuizApp && window.QuizApp.onLeave) window.QuizApp.onLeave();
    const sec = secById[secId];
    if (!sec) {
      renderHome();
      return;
    }

    homeView.hidden = true;
    quizView.hidden = true;
    readerView.hidden = false;
    if (quizNavBtn) quizNavBtn.classList.remove("active");

    const fullTitle = sec.kind === "section"
      ? `${sec.num} ${sec.title}`
      : (sec.kind === "appendix" ? `${sec.num} — ${sec.title}` : sec.title);
    document.title = `${fullTitle} — Programmazione I`;

    const chap = chapById[sec.chapterId];
    const crumbMid = chap
      ? `<span>/</span><span>${escapeHtml(chap.num)}: ${escapeHtml(chap.title)}</span>`
      : (sec.kind === "appendix" ? `<span>/</span><span>Appendici</span>` : "");

    const chapBadge = chap
      ? chap.num.toUpperCase()
      : (sec.kind === "appendix" ? sec.num.toUpperCase() : "INTRODUZIONE");

    const tocHtml = sec.toc && sec.toc.length
      ? `<nav id="step-jump-bar" class="step-jump-bar" aria-label="Passi della sezione">` +
        sec.toc
          .map(
            (t, idx) =>
              `<a class="step-chip${idx === 0 ? " active" : ""}" href="#${sec.id}?step=${encodeURIComponent(t.id)}" data-step="${escapeHtml(t.id)}" title="${escapeHtml(t.title)}">${escapeHtml(t.short)}</a>`
          )
          .join("") +
        `</nav>`
      : "";

    const bid = params.get("b") || "";
    const query = params.get("q") || "";
    const stepTarget = params.get("step") || "";

    const hitBanner = query
      ? `<div class="hit-banner" id="hit-banner">` +
        `<span>Risultato ricerca per: <strong>${escapeHtml(query)}</strong></span>` +
        `<button class="hit-banner-btn" id="clear-hit-btn" type="button">Rimuovi evidenziazione</button>` +
        `</div>`
      : "";

    const chapterQuizCta = chap
      ? `<div class="reader-quiz-cta">` +
        `<div class="reader-quiz-cta-text"><strong>Metti alla prova il ${escapeHtml(chap.num)}</strong> — Esercitati con domande teoriche e di codice su <em>${escapeHtml(chap.title)}</em>.</div>` +
        `<a class="quiz-btn-secondary" href="#quiz?chapter=${chap.id}">Avvia Quiz su questo capitolo →</a>` +
        `</div>`
      : "";

    const curIdx = secOrder.indexOf(sec.id);
    const prevSec = curIdx > 0 ? secById[secOrder[curIdx - 1]] : null;
    const nextSec = curIdx >= 0 && curIdx < secOrder.length - 1 ? secById[secOrder[curIdx + 1]] : null;

    const prevCard = prevSec
      ? `<a class="pager-card prev" href="#${prevSec.id}">` +
        `<span class="pager-dir">← Precedente</span>` +
        `<span class="pager-title">${escapeHtml(prevSec.kind === "section" ? `${prevSec.num} ${prevSec.title}` : prevSec.title)}</span>` +
        `</a>`
      : `<div></div>`;

    const nextCard = nextSec
      ? `<a class="pager-card next" href="#${nextSec.id}">` +
        `<span class="pager-dir">Successivo →</span>` +
        `<span class="pager-title">${escapeHtml(nextSec.kind === "section" ? `${nextSec.num} ${nextSec.title}` : nextSec.title)}</span>` +
        `</a>`
      : `<div></div>`;

    const sourceBadge = sec.sourceRef
      ? `<span class="meta-pages">${escapeHtml(sec.sourceRef)}</span>`
      : "";

    readerView.innerHTML =
      `<div class="reader-breadcrumb">` +
      `<a href="#home">Home</a>` +
      crumbMid +
      `<span>/</span><span>${escapeHtml(sec.num || sec.title)}</span>` +
      `</div>` +
      `<header class="reader-header">` +
      `<div class="reader-meta-row">` +
      `<span class="meta-pill">${escapeHtml(chapBadge)}</span>` +
      sourceBadge +
      `</div>` +
      `<h1 class="reader-title">${escapeHtml(fullTitle)}</h1>` +
      `</header>` +
      tocHtml +
      hitBanner +
      `<div class="book-body" id="book-body">${sec.html}</div>` +
      chapterQuizCta +
      `<nav class="reader-pager" aria-label="Navigazione tra sezioni">${prevCard}${nextCard}</nav>`;

    const bookBody = document.getElementById("book-body");

    bookBody.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pre = btn.closest(".code-wrap").querySelector("pre");
        const codeText = pre ? pre.innerText : "";
        copyText(codeText, btn);
      });
    });

    readerView.querySelectorAll(".step-chip").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        e.preventDefault();
        const tid = chip.dataset.step;
        const targetEl = document.getElementById(tid);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          readerView.querySelectorAll(".step-chip").forEach((c) => c.classList.toggle("active", c === chip));
        }
      });
    });

    if (query) {
      const targetBlock = bid ? bookBody.querySelector(`[data-bid="${CSS.escape(bid)}"]`) : null;
      if (targetBlock) {
        targetBlock.classList.add("hit-focus");
        highlightInElement(targetBlock, query);
        requestAnimationFrame(() => {
          targetBlock.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      } else {
        highlightInElement(bookBody, query);
      }

      const clearBtn = document.getElementById("clear-hit-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          window.location.hash = `#${sec.id}`;
        });
      }
    } else if (stepTarget) {
      const targetEl = document.getElementById(stepTarget);
      if (targetEl) {
        requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: "auto", block: "start" }));
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    setupStepObserver(sec);
  }

  function highlightInElement(rootEl, rawQuery) {
    const tokens = tokenizeQuery(rawQuery);
    if (!tokens.length) return;
    const accentMap = { a: "[aàá]", e: "[eèé]", i: "[iìí]", o: "[oòó]", u: "[uùú]" };
    const patterns = tokens
      .sort((a, b) => b.length - a.length)
      .map((t) =>
        escapeRegExp(t)
          .split("")
          .map((ch) => accentMap[ch] || ch)
          .join("")
      );
    const re = new RegExp(`(${patterns.join("|")})`, "gi");

    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest("button, script, style, mark")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
      const txt = node.nodeValue;
      re.lastIndex = 0;
      if (!re.test(txt)) continue;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      let m;
      while ((m = re.exec(txt)) !== null) {
        if (m.index > last) {
          frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        }
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = m[0];
        frag.appendChild(mark);
        last = m.index + m[0].length;
      }
      if (last < txt.length) {
        frag.appendChild(document.createTextNode(txt.slice(last)));
      }
      node.parentNode.replaceChild(frag, node);
    }
  }

  function setupStepObserver(sec) {
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }
    if (!sec.toc || !sec.toc.length || !("IntersectionObserver" in window)) return;

    const chipsById = Object.create(null);
    readerView.querySelectorAll(".step-chip").forEach((c) => {
      chipsById[c.dataset.step] = c;
    });

    scrollObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (chipsById[id]) {
              Object.values(chipsById).forEach((c) => c.classList.remove("active"));
              chipsById[id].classList.add("active");
              chipsById[id].scrollIntoView({ block: "nearest", inline: "nearest" });
            }
          }
        }
      },
      { rootMargin: "-110px 0px -70% 0px", threshold: 0 }
    );

    sec.toc.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) scrollObserver.observe(el);
    });
  }

  function copyText(text, btn) {
    const done = () => {
      btn.textContent = "Copiato!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = "Copia";
        btn.classList.remove("copied");
      }, 1800);
    };

    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (_) {}
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  // ================= GLOBAL SEARCH MODAL =================
  function openSearchModal() {
    searchModal.hidden = false;
    modalSearchInput.focus();
    modalSearchInput.select();
    updateModalSearch();
  }

  function closeSearchModal() {
    searchModal.hidden = true;
  }

  function updateModalSearch() {
    const q = modalSearchInput.value.trim();
    if (!q) {
      const qCount =
        (window.QUIZ_THEORY ? window.QUIZ_THEORY.length : 0) +
        (window.QUIZ_PARAMETRIC ? window.QUIZ_PARAMETRIC.length : 0) +
        (window.QUIZ_BOOK ? window.QUIZ_BOOK.length : 0);
      modalSearchMeta.textContent = `Digita per cercare nei 15 capitoli, Teoria d'Esame, Appendici${qCount ? " e " + qCount + " Quiz/Generatori" : ""}.`;
      modalSearchResults.innerHTML =
        '<div class="search-empty">Suggerimenti: prova <code>fopen</code>, <code>malloc</code>, <code>padding</code>, <code>sizeof</code>, <code>Böhm-Jacopini</code> o <code>Insertion Sort</code>.</div>';
      modalResults = [];
      modalSelectedIdx = -1;
      return;
    }

    const res = runSearch(q, modalScope);
    modalResults = res.items;
    modalSelectedIdx = modalResults.length ? 0 : -1;
    modalSearchMeta.textContent = `${res.total} risultat${res.total === 1 ? "o" : "i"}${res.total > res.items.length ? ` (mostrati i primi ${res.items.length})` : ""} · ↑ ↓ Invio`;
    renderResultList(modalSearchResults, modalResults, q, modalSelectedIdx, () => {
      closeSearchModal();
    });
  }

  // ================= ROUTING =================
  function parseHash() {
    const raw = (window.location.hash || "#home").slice(1);
    const qMark = raw.indexOf("?");
    if (qMark === -1) {
      return { id: raw || "home", params: new URLSearchParams() };
    }
    return {
      id: raw.slice(0, qMark) || "home",
      params: new URLSearchParams(raw.slice(qMark + 1)),
    };
  }

  function handleRoute() {
    let { id, params } = parseHash();
    if (LEGACY_ROUTE_MAP[id]) {
      id = LEGACY_ROUTE_MAP[id];
    }

    if (id === "quiz") {
      if (scrollObserver) {
        scrollObserver.disconnect();
        scrollObserver = null;
      }
      renderDrawer("quiz", drawerFilter.value);
      homeView.hidden = true;
      readerView.hidden = true;
      quizView.hidden = false;
      if (quizNavBtn) quizNavBtn.classList.add("active");
      document.title = `Quiz Esame C11 — Programmazione I`;
      if (window.QuizApp && typeof window.QuizApp.render === "function") {
        window.QuizApp.render(params);
      }
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const targetId = secById[id] ? id : "home";
    renderDrawer(targetId, drawerFilter.value);
    if (targetId === "home") {
      renderHome();
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      renderReader(targetId, params);
    }
  }

  // ================= EVENT LISTENERS =================
  menuBtn.addEventListener("click", toggleDrawer);
  drawerBackdrop.addEventListener("click", closeMobileDrawer);
  drawerFilter.addEventListener("input", () => {
    const { id } = parseHash();
    const resolved = LEGACY_ROUTE_MAP[id] || id;
    renderDrawer(secById[resolved] || resolved === "quiz" ? resolved : "home", drawerFilter.value);
  });

  openSearchBtn.addEventListener("click", openSearchModal);
  closeSearchBtn.addEventListener("click", closeSearchModal);
  searchBackdrop.addEventListener("click", closeSearchModal);
  modalSearchInput.addEventListener("input", updateModalSearch);

  modalScopeBar.querySelectorAll(".scope-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      modalScope = chip.dataset.scope;
      modalScopeBar.querySelectorAll(".scope-chip").forEach((c) => c.classList.toggle("active", c === chip));
      updateModalSearch();
      modalSearchInput.focus();
    });
  });

  modalSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeSearchModal();
      return;
    }
    if (!modalResults.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      modalSelectedIdx = Math.min(modalResults.length - 1, modalSelectedIdx + 1);
      syncSelected(modalSearchResults, modalSelectedIdx);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      modalSelectedIdx = Math.max(0, modalSelectedIdx - 1);
      syncSelected(modalSearchResults, modalSelectedIdx);
    } else if (e.key === "Enter" && modalSelectedIdx >= 0) {
      e.preventDefault();
      const chosen = modalResults[modalSelectedIdx];
      closeSearchModal();
      window.location.hash = buildResultHref(chosen, modalSearchInput.value);
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === "/" && searchModal.hidden) {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        openSearchModal();
        return;
      }
    }
    if (e.key === "Escape") {
      if (!searchModal.hidden) {
        closeSearchModal();
      } else if (bodyEl.classList.contains("drawer-open-mobile")) {
        closeMobileDrawer();
      }
    }
  });

  window.addEventListener("scroll", () => {
    backToTopBtn.hidden = window.scrollY < 360;
  }, { passive: true });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", handleRoute);
  window.addEventListener("resize", () => {
    if (!isMobile()) {
      closeMobileDrawer();
    }
  });

  if (isMobile()) {
    menuBtn.setAttribute("aria-expanded", "false");
  }
  handleRoute();
})();
