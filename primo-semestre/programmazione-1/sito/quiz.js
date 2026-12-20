(function () {
  "use strict";

  const STORAGE_KEY_SEEN = "prog1_quiz_seen_v1";
  const STORAGE_KEY_SEEN_BOOK = "prog1_quiz_seen_book_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const DIFF_LABELS = { easy: "Base", medium: "Intermedia", hard: "Difficile" };

  const KW_SET = new Set([
    "auto", "break", "case", "const", "continue", "default", "do", "else",
    "enum", "extern", "for", "goto", "if", "inline", "register", "restrict",
    "return", "sizeof", "static", "struct", "switch", "typedef", "union",
    "volatile", "while", "_Alignas", "_Alignof", "_Atomic", "_Bool",
    "_Complex", "_Generic", "_Imaginary", "_Noreturn", "_Static_assert",
    "_Thread_local", "NULL", "EOF", "true", "false", "SEEK_SET", "SEEK_CUR",
    "SEEK_END", "EXIT_SUCCESS", "EXIT_FAILURE", "INT_MAX", "INT_MIN"
  ]);

  const TYPE_SET = new Set([
    "void", "char", "short", "int", "long", "float", "double", "signed",
    "unsigned", "size_t", "ptrdiff_t", "FILE", "bool", "int8_t", "uint8_t",
    "int16_t", "uint16_t", "int32_t", "uint32_t", "int64_t", "uint64_t"
  ]);

  function getBook() {
    return window.BOOK_DATA || { chapters: [] };
  }

  function getTheoryPool() {
    return Array.isArray(window.QUIZ_THEORY) ? window.QUIZ_THEORY : [];
  }

  function getParamPool() {
    return Array.isArray(window.QUIZ_PARAMETRIC) ? window.QUIZ_PARAMETRIC : [];
  }

  function getBookPool() {
    return Array.isArray(window.QUIZ_BOOK) ? window.QUIZ_BOOK : [];
  }

  function getChapterMap() {
    const map = Object.create(null);
    const chaps = getBook().chapters || [];
    for (let i = 0; i < chaps.length; i++) {
      map[chaps[i].id] = chaps[i];
    }
    return map;
  }

  function getSectionMap() {
    const map = Object.create(null);
    const secs = getBook().sections || [];
    for (let i = 0; i < secs.length; i++) {
      map[secs[i].id] = secs[i];
    }
    return map;
  }

  function resolveTheorySection(q) {
    if (!q) return null;
    const secMap = getSectionMap();
    if (q.sectionId && secMap[q.sectionId]) {
      return secMap[q.sectionId];
    }
    const secs = getBook().sections || [];
    for (let i = 0; i < secs.length; i++) {
      if (secs[i].chapterId === q.chapterId) {
        return secs[i];
      }
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineText(str) {
    const raw = String(str == null ? "" : str);
    const parts = raw.split(/(`[^`]+`)/g);
    let out = "";
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p.length >= 2 && p[0] === "`" && p[p.length - 1] === "`") {
        out += "<code>" + escapeHtml(p.slice(1, -1)) + "</code>";
      } else {
        out += escapeHtml(p);
      }
    }
    return out;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function shuffleQuestionOptions(q) {
    const opts = Array.isArray(q.options) ? q.options : [];
    const pairs = opts.map((text, origIdx) => ({ text: String(text), origIdx }));
    const mixed = shuffle(pairs);
    let newCorrect = 0;
    for (let i = 0; i < mixed.length; i++) {
      if (mixed[i].origIdx === q.correct) {
        newCorrect = i;
        break;
      }
    }
    return Object.assign({}, q, {
      options: mixed.map((p) => p.text),
      correct: newCorrect,
    });
  }

  function highlightC(code) {
    const src = String(code == null ? "" : code);
    const masterRe =
      /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(^[ \t]*#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([A-Za-z_][A-Za-z0-9_]*)|(->|<<=|>>=|&&|\|\||==|!=|<=|>=|\+\+|--|<<|>>|[+\-*/%&|^~!<>?=]=?)/gm;
    let out = "";
    let last = 0;
    let m;
    while ((m = masterRe.exec(src)) !== null) {
      if (m.index > last) {
        out += escapeHtml(src.slice(last, m.index));
      }
      const tok = m[0];
      if (m[1]) {
        out += '<span class="tok-cm">' + escapeHtml(tok) + "</span>";
      } else if (m[2]) {
        out += '<span class="tok-pp">' + escapeHtml(tok) + "</span>";
      } else if (m[3]) {
        out += '<span class="tok-str">' + escapeHtml(tok) + "</span>";
      } else if (m[4]) {
        if (KW_SET.has(tok)) {
          out += '<span class="tok-kw">' + escapeHtml(tok) + "</span>";
        } else if (TYPE_SET.has(tok)) {
          out += '<span class="tok-type">' + escapeHtml(tok) + "</span>";
        } else {
          const rest = src.slice(masterRe.lastIndex);
          if (/^[ \t]*\(/.test(rest)) {
            out += '<span class="tok-fn">' + escapeHtml(tok) + "</span>";
          } else {
            out += escapeHtml(tok);
          }
        }
      } else if (m[5]) {
        out += '<span class="tok-op">' + escapeHtml(tok) + "</span>";
      } else {
        out += escapeHtml(tok);
      }
      last = masterRe.lastIndex;
    }
    if (last < src.length) {
      out += escapeHtml(src.slice(last));
    }
    return (
      '<div class="code-wrap">' +
      '<div class="code-toolbar">' +
      '<span class="code-lang">C11</span>' +
      '<button class="copy-btn" type="button">Copia</button>' +
      "</div>" +
      '<pre class="code-block"><code>' +
      out +
      "</code></pre>" +
      "</div>"
    );
  }

  function copyTextWithFeedback(text, btn, successLabel) {
    if (!btn) return;
    if (!btn.dataset.origLabel) {
      btn.dataset.origLabel = btn.textContent;
    }
    const origLabel = btn.dataset.origLabel;
    const okLabel = successLabel || "Copiato!";
    const done = () => {
      if (btn._copyTimer) clearTimeout(btn._copyTimer);
      btn.textContent = okLabel;
      btn.classList.add("copied");
      btn._copyTimer = setTimeout(() => {
        btn.textContent = origLabel;
        btn.classList.remove("copied");
        btn._copyTimer = null;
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

  function bindCopyButtons(container) {
    if (!container) return;
    container.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".code-wrap");
        const pre = wrap ? wrap.querySelector("pre") : null;
        copyTextWithFeedback(pre ? pre.textContent : "", btn);
      });
    });
  }

  function formatWrongQuestionsText(wrongEntries) {
    if (!Array.isArray(wrongEntries) || !wrongEntries.length) return "";
    const chapMap = getChapterMap();
    const n = wrongEntries.length;
    const header = `Domande sbagliate — Quiz Programmazione I (${n} ${n === 1 ? "errore" : "errori"})`;
    const blocks = wrongEntries.map((entry, idx) => {
      const q = entry.q || {};
      const ans = entry.ans;
      const chap = chapMap[q.chapterId];
      const chapLabel = chap ? chap.num : (q.chapterId || "");
      const topic = q.topic || q.title || "";
      const meta = [chapLabel, q.bookRef || "", topic].filter(Boolean).join(" · ");
      const titleLine = meta ? `${idx + 1}. [${meta}]` : `${idx + 1}.`;
      const correctText =
        Array.isArray(q.options) && q.correct >= 0 && q.correct < q.options.length
          ? String(q.options[q.correct])
          : "";
      const chosenText =
        ans && Array.isArray(q.options) && ans.chosenIdx >= 0 && ans.chosenIdx < q.options.length
          ? String(q.options[ans.chosenIdx])
          : "Nessuna risposta (tempo scaduto)";
      const lines = [titleLine, `Domanda: ${q.question || ""}`];
      if (q.code) {
        lines.push("```c", String(q.code), "```");
      }
      lines.push(`Risposta corretta: ${correctText}`);
      lines.push(`Mia risposta (sbagliata): ${chosenText}`);
      return lines.join("\n");
    });
    return `${header}\n\n${blocks.join("\n\n")}`;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  // Persistence helpers
  function loadSeenSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveSeenSet(key, set) {
    try {
      window.localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  function resetSeenIds() {
    seenIds = new Set();
    try {
      window.localStorage.removeItem(STORAGE_KEY_SEEN);
    } catch (_) {}
  }

  function resetSeenBookIds() {
    seenBookIds = new Set();
    try {
      window.localStorage.removeItem(STORAGE_KEY_SEEN_BOOK);
    } catch (_) {}
  }

  // App state
  let seenIds = loadSeenSet(STORAGE_KEY_SEEN);
  let seenBookIds = loadSeenSet(STORAGE_KEY_SEEN_BOOK);
  let config = {
    selectedChapters: null, // lazily initialized to all chapter IDs
    count: 10,
    timerSec: 0,
    mode: "mixed",
  };
  let session = null;
  let timerHandle = null;
  let keyListenerRegistered = false;

  function ensureDefaultChapters() {
    const chaps = getBook().chapters || [];
    if (!config.selectedChapters) {
      config.selectedChapters = new Set(chaps.map((c) => c.id));
    }
  }

  function clearTimer() {
    if (timerHandle !== null) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function markSeenTheory(qId) {
    if (!qId || seenIds.has(qId)) return;
    seenIds.add(qId);
    saveSeenSet(STORAGE_KEY_SEEN, seenIds);
  }

  function markSeenBook(qId) {
    if (!qId || seenBookIds.has(qId)) return;
    seenBookIds.add(qId);
    saveSeenSet(STORAGE_KEY_SEEN_BOOK, seenBookIds);
  }

  function buildCountsByChapter() {
    const counts = Object.create(null);
    const chaps = getBook().chapters || [];
    for (let i = 0; i < chaps.length; i++) {
      counts[chaps[i].id] = { theory: 0, param: 0, book: 0 };
    }
    const theory = getTheoryPool();
    for (let i = 0; i < theory.length; i++) {
      const cid = theory[i].chapterId;
      if (counts[cid]) counts[cid].theory++;
    }
    const param = getParamPool();
    for (let i = 0; i < param.length; i++) {
      const cid = param[i].chapterId;
      if (counts[cid]) counts[cid].param++;
    }
    const book = getBookPool();
    for (let i = 0; i < book.length; i++) {
      const cid = book[i].chapterId;
      if (counts[cid]) counts[cid].book++;
    }
    return counts;
  }

  function avoidAdjacentVariantGroups(list) {
    if (list.length < 3) return list;
    const arr = list.slice();
    for (let i = 1; i < arr.length; i++) {
      if (arr[i].variantGroup && arr[i].variantGroup === arr[i - 1].variantGroup) {
        for (let j = i + 1; j < arr.length; j++) {
          if (arr[j].variantGroup !== arr[i - 1].variantGroup) {
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
            break;
          }
        }
      }
    }
    return arr;
  }

  function sortBookQuestionsProgressively(list) {
    if (!Array.isArray(list) || !list.length) return [];
    const chaps = getBook().chapters || [];
    const byChap = Object.create(null);
    const known = new Set();
    for (let i = 0; i < chaps.length; i++) {
      known.add(chaps[i].id);
    }
    const unknownOrder = [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const cid = item.chapterId || "";
      if (!byChap[cid]) {
        byChap[cid] = [];
        if (!known.has(cid)) unknownOrder.push(cid);
      }
      byChap[cid].push(item);
    }
    const out = [];
    for (let i = 0; i < chaps.length; i++) {
      const cid = chaps[i].id;
      if (byChap[cid] && byChap[cid].length) {
        const grouped = avoidAdjacentVariantGroups(shuffle(byChap[cid]));
        for (let k = 0; k < grouped.length; k++) out.push(grouped[k]);
      }
    }
    for (let i = 0; i < unknownOrder.length; i++) {
      const grouped = avoidAdjacentVariantGroups(shuffle(byChap[unknownOrder[i]]));
      for (let k = 0; k < grouped.length; k++) out.push(grouped[k]);
    }
    return out;
  }

  function pickBookQuestions(pool, needed) {
    if (needed <= 0 || !pool.length) return [];
    const byChap = Object.create(null);
    for (let i = 0; i < pool.length; i++) {
      const q = pool[i];
      const cid = q.chapterId || "";
      if (!byChap[cid]) byChap[cid] = { unseen: [], seen: [] };
      if (seenBookIds.has(q.id)) byChap[cid].seen.push(q);
      else byChap[cid].unseen.push(q);
    }
    const queues = Object.create(null);
    const activeChaps = [];
    Object.keys(byChap).forEach((cid) => {
      const qList = shuffle(byChap[cid].unseen).concat(shuffle(byChap[cid].seen));
      if (qList.length) {
        queues[cid] = qList;
        activeChaps.push(cid);
      }
    });

    const picked = [];
    const usedIds = new Set();
    const usedGroups = new Set();

    // Pass 1: stratified round-robin across chapters avoiding duplicate variantGroup
    while (picked.length < needed) {
      let progress = false;
      const roundChaps = shuffle(activeChaps);
      for (let i = 0; i < roundChaps.length && picked.length < needed; i++) {
        const queue = queues[roundChaps[i]];
        let pickIdx = -1;
        for (let j = 0; j < queue.length; j++) {
          const cand = queue[j];
          if (usedIds.has(cand.id)) continue;
          if (cand.variantGroup && usedGroups.has(cand.variantGroup)) continue;
          pickIdx = j;
          break;
        }
        if (pickIdx >= 0) {
          const cand = queue.splice(pickIdx, 1)[0];
          usedIds.add(cand.id);
          if (cand.variantGroup) usedGroups.add(cand.variantGroup);
          picked.push(Object.assign({}, cand, { isParametric: false, isBook: true }));
          progress = true;
        }
      }
      if (!progress) break;
    }

    // Pass 2: fallback round-robin ignoring variantGroup if more questions still needed
    while (picked.length < needed) {
      let progress = false;
      const roundChaps = shuffle(activeChaps);
      for (let i = 0; i < roundChaps.length && picked.length < needed; i++) {
        const queue = queues[roundChaps[i]];
        let pickIdx = -1;
        for (let j = 0; j < queue.length; j++) {
          if (!usedIds.has(queue[j].id)) {
            pickIdx = j;
            break;
          }
        }
        if (pickIdx >= 0) {
          const cand = queue.splice(pickIdx, 1)[0];
          usedIds.add(cand.id);
          picked.push(Object.assign({}, cand, { isParametric: false, isBook: true }));
          progress = true;
        }
      }
      if (!progress) break;
    }

    return sortBookQuestionsProgressively(picked);
  }

  function pickTheoryQuestions(pool, needed) {
    if (needed <= 0 || !pool.length) return [];
    const unseen = [];
    const seen = [];
    for (let i = 0; i < pool.length; i++) {
      const q = pool[i];
      if (seenIds.has(q.id)) seen.push(q);
      else unseen.push(q);
    }
    const ordered = shuffle(unseen).concat(shuffle(seen));
    const picked = [];
    const usedIds = new Set();
    const usedGroups = new Set();

    for (let i = 0; i < ordered.length && picked.length < needed; i++) {
      const q = ordered[i];
      const vg = q.variantGroup;
      if (vg && usedGroups.has(vg)) continue;
      usedIds.add(q.id);
      if (vg) usedGroups.add(vg);
      picked.push(Object.assign({}, q, { isParametric: false }));
    }

    for (let i = 0; i < ordered.length && picked.length < needed; i++) {
      const q = ordered[i];
      if (usedIds.has(q.id)) continue;
      usedIds.add(q.id);
      picked.push(Object.assign({}, q, { isParametric: false }));
    }

    return shuffle(picked);
  }

  function generateParametricInstances(gens, needed) {
    if (needed <= 0 || !gens.length) return [];
    const picked = [];
    const seenKeys = new Set();
    let pool = shuffle(gens);
    let cursor = 0;

    for (let slot = 0; slot < needed; slot++) {
      let chosen = null;
      for (let attempt = 0; attempt < 8; attempt++) {
        if (cursor >= pool.length) {
          pool = shuffle(gens);
          cursor = 0;
        }
        const gen = pool[cursor++];
        const inst = gen.generate();
        const sig = `${gen.id}::${inst.code || inst.question}`;
        if (!seenKeys.has(sig) || attempt === 7) {
          seenKeys.add(sig);
          chosen = Object.assign({}, inst, {
            id: gen.id,
            sectionId: gen.sectionId || inst.sectionId,
            title: gen.title,
            isParametric: true,
          });
          break;
        }
      }
      if (chosen) picked.push(chosen);
    }

    return picked;
  }

  function buildSessionQuestions(chapSet, targetCount, mode) {
    if (mode === "book") {
      const bookPool = getBookPool().filter((q) => chapSet.has(q.chapterId));
      const bookItems = pickBookQuestions(bookPool, targetCount);
      return bookItems.map(shuffleQuestionOptions);
    }

    const theoryPool = getTheoryPool().filter((q) => chapSet.has(q.chapterId));
    const paramPool = getParamPool().filter((g) => chapSet.has(g.chapterId));
    let items = [];

    if (mode === "theory") {
      items = pickTheoryQuestions(theoryPool, targetCount);
    } else if (mode === "parametric") {
      items = generateParametricInstances(paramPool, targetCount);
    } else {
      if (paramPool.length > 0) {
        let pCount = Math.min(Math.round(targetCount * 0.35), Math.max(2, paramPool.length * 2));
        if (targetCount >= 2 && pCount < 1) pCount = 1;
        pCount = Math.min(pCount, targetCount);
        const theoryItems = pickTheoryQuestions(theoryPool, targetCount - pCount);
        const remainingNeeded = targetCount - theoryItems.length;
        const paramItems = generateParametricInstances(paramPool, remainingNeeded);
        items = shuffle(theoryItems.concat(paramItems));
      } else {
        items = pickTheoryQuestions(theoryPool, targetCount);
      }
    }

    return items.map(shuffleQuestionOptions);
  }

  function getHeaderHtml(showReset) {
    const theoryTotal = getTheoryPool().length;
    const paramTotal = getParamPool().length;
    const bookTotal = getBookPool().length;
    const seenValid = Math.min(seenIds.size, theoryTotal);
    const seenBookValid = Math.min(seenBookIds.size, bookTotal);
    const isBookContext = session
      ? session.questions.length > 0 && session.questions.every((q) => q.isBook)
      : config.mode === "book";
    const seenLabel = isBookContext
      ? `Viste Libro: ${seenBookValid} / ${bookTotal}`
      : `Viste: ${seenValid} / ${theoryTotal}`;
    const resetLabel = isBookContext ? "Azzera cronologia libro" : "Azzera cronologia";
    return (
      '<header class="quiz-header">' +
      "<div>" +
      '<p class="quiz-eyebrow">SIMULAZIONE ESAME &amp; ESERCIZI C11</p>' +
      '<h1 class="quiz-title">Quiz Esame Programmazione I</h1>' +
      '<p class="quiz-subtitle">Allenati per capitolo, con domande di autovalutazione dal libro Deitel o in modalità esame completo con codice C dinamico.</p>' +
      "</div>" +
      '<div class="quiz-stats-bar">' +
      `<span class="quiz-stat-pill">Teoria: ${theoryTotal}</span>` +
      `<span class="quiz-stat-pill">Generatori: ${paramTotal}</span>` +
      `<span class="quiz-stat-pill">Libro: ${bookTotal}</span>` +
      `<span id="quiz-seen-pill" class="quiz-stat-pill">${seenLabel}</span>` +
      (showReset ? `<button type="button" id="quiz-reset-seen-btn" class="quiz-btn-ghost">${resetLabel}</button>` : "") +
      "</div>" +
      "</header>"
    );
  }

  function computeStartState() {
    const sel = config.selectedChapters;
    const selCount = sel.size;
    const theoryAvail = getTheoryPool().filter((q) => sel.has(q.chapterId)).length;
    const paramAvail = getParamPool().filter((g) => sel.has(g.chapterId)).length;
    const bookAvail = getBookPool().filter((q) => sel.has(q.chapterId)).length;

    if (selCount === 0) {
      return {
        canStart: false,
        warn: true,
        hint: "Seleziona almeno un capitolo per avviare il quiz.",
      };
    }
    if (config.mode === "book") {
      if (bookAvail === 0) {
        return {
          canStart: false,
          warn: true,
          hint: "Nessuna domanda libro disponibile nei capitoli selezionati.",
        };
      }
      const effectiveBook = Math.min(config.count, bookAvail);
      const bookExtra =
        effectiveBook < config.count
          ? ` Estratte tutte le ${effectiveBook} domande disponibili in ordine progressivo.`
          : " Estrazione sparsa in ordine progressivo di capitolo.";
      return {
        canStart: true,
        warn: false,
        hint: `${selCount} capitol${selCount === 1 ? "o" : "i"} selezionat${selCount === 1 ? "o" : "i"} · Pool libro: ${bookAvail} domande Deitel.${bookExtra}`,
      };
    }
    if (config.mode === "parametric" && paramAvail === 0) {
      return {
        canStart: false,
        warn: true,
        hint: "I capitoli selezionati (Cap. 1–3) non hanno generatori parametrici: scegli Misto, Solo Teoria o includi Cap. 4–15.",
      };
    }

    const effectiveCount =
      config.mode === "theory" ? Math.min(config.count, theoryAvail) :
      config.mode === "parametric" ? config.count :
      Math.min(config.count, paramAvail > 0 ? config.count : theoryAvail);

    const extra =
      config.mode === "mixed" && paramAvail === 0
        ? " Nessun generatore parametrico nei capitoli scelti: verranno usate solo domande teoriche."
        : effectiveCount < config.count && config.mode === "theory"
          ? ` Estratte tutte le ${effectiveCount} domande teoriche disponibili nei capitoli scelti.`
          : "";

    return {
      canStart: true,
      warn: false,
      hint: `${selCount} capitol${selCount === 1 ? "o" : "i"} selezionat${selCount === 1 ? "o" : "i"} · Pool: ${theoryAvail} teoria, ${paramAvail} generatori.${extra}`,
    };
  }

  function renderConfigurator() {
    clearTimer();
    session = null;
    ensureDefaultChapters();
    const view = document.getElementById("quiz-view");
    if (!view) return;

    const chaps = getBook().chapters || [];
    const counts = buildCountsByChapter();
    const sel = config.selectedChapters;

    const chapCards = chaps
      .map((c) => {
        const cnt = counts[c.id] || { theory: 0, param: 0, book: 0 };
        const checked = sel.has(c.id);
        const parts = [`${cnt.theory} teoria`];
        if (cnt.param > 0) parts.push(`${cnt.param} param.`);
        if (cnt.book > 0) parts.push(`${cnt.book} libro`);
        const metaTxt = parts.join(" · ");
        return (
          `<label class="quiz-chap-item${checked ? " selected" : ""}" data-chap="${c.id}">` +
          `<input class="quiz-chap-check" type="checkbox" value="${c.id}"${checked ? " checked" : ""}>` +
          `<span class="quiz-chap-info">` +
          `<span class="quiz-chap-num">${escapeHtml(c.num)}</span>` +
          `<span class="quiz-chap-title">${escapeHtml(c.title)}</span>` +
          `<span class="quiz-chap-meta">${escapeHtml(metaTxt)}</span>` +
          `</span>` +
          `</label>`
        );
      })
      .join("");

    const countOpts = [10, 15, 20]
      .map(
        (n) =>
          `<button type="button" class="quiz-seg-btn${config.count === n ? " active" : ""}" data-count="${n}">${n}</button>`
      )
      .join("");

    const timerOpts = [
      { v: 0, label: "Senza limiti" },
      { v: 1200, label: "20 min" },
      { v: 1800, label: "30 min" },
    ]
      .map(
        (t) =>
          `<button type="button" class="quiz-seg-btn${config.timerSec === t.v ? " active" : ""}" data-timer="${t.v}">${t.label}</button>`
      )
      .join("");

    const modeOpts = [
      { v: "mixed", label: "Misto" },
      { v: "theory", label: "Solo Teoria" },
      { v: "parametric", label: "Solo Codice Parametrico" },
      { v: "book", label: "Domande Libro" },
    ]
      .map(
        (m) =>
          `<button type="button" class="quiz-seg-btn${config.mode === m.v ? " active" : ""}" data-mode="${m.v}">${m.label}</button>`
      )
      .join("");

    const startState = computeStartState();

    view.innerHTML =
      getHeaderHtml(true) +
      '<div class="quiz-config-card">' +
      '<div class="quiz-section-head">' +
      '<span class="quiz-section-label">1. Capitoli da includere</span>' +
      '<div class="quiz-quick-actions">' +
      '<button type="button" id="quiz-sel-all" class="quiz-btn-ghost">Tutti i capitoli</button>' +
      '<button type="button" id="quiz-sel-none" class="quiz-btn-ghost">Deseleziona tutto</button>' +
      "</div>" +
      "</div>" +
      `<div class="quiz-chap-grid">${chapCards}</div>` +
      '<div class="quiz-controls-grid">' +
      `<div class="quiz-ctrl-group"><span class="quiz-ctrl-title">Numero domande</span><div class="quiz-seg-group">${countOpts}</div></div>` +
      `<div class="quiz-ctrl-group"><span class="quiz-ctrl-title">Timer esame</span><div class="quiz-seg-group">${timerOpts}</div></div>` +
      `<div class="quiz-ctrl-group"><span class="quiz-ctrl-title">Modalità</span><div class="quiz-seg-group">${modeOpts}</div></div>` +
      "</div>" +
      '<div class="quiz-start-row">' +
      `<span id="quiz-start-hint" class="quiz-start-hint${startState.warn ? " warn" : ""}">${escapeHtml(startState.hint)}</span>` +
      `<button type="button" id="quiz-start-btn" class="quiz-btn-primary"${startState.canStart ? "" : " disabled"}>Avvia Quiz →</button>` +
      "</div>" +
      "</div>";

    const updateConfigControls = () => {
      const st = computeStartState();
      const hintEl = document.getElementById("quiz-start-hint");
      const startBtn = document.getElementById("quiz-start-btn");
      if (hintEl) {
        hintEl.textContent = st.hint;
        hintEl.className = "quiz-start-hint" + (st.warn ? " warn" : "");
      }
      if (startBtn) {
        startBtn.disabled = !st.canStart;
      }
      const isBookMode = config.mode === "book";
      const seenPill = document.getElementById("quiz-seen-pill");
      if (seenPill) {
        const theoryTotal = getTheoryPool().length;
        const bookTotal = getBookPool().length;
        seenPill.textContent = isBookMode
          ? `Viste Libro: ${Math.min(seenBookIds.size, bookTotal)} / ${bookTotal}`
          : `Viste: ${Math.min(seenIds.size, theoryTotal)} / ${theoryTotal}`;
      }
      const resetBtnEl = document.getElementById("quiz-reset-seen-btn");
      if (resetBtnEl) {
        resetBtnEl.textContent = isBookMode ? "Azzera cronologia libro" : "Azzera cronologia";
      }
    };

    const resetBtn = document.getElementById("quiz-reset-seen-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (config.mode === "book") resetSeenBookIds();
        else resetSeenIds();
        renderConfigurator();
      });
    }

    view.querySelectorAll(".quiz-chap-check").forEach((chk) => {
      chk.addEventListener("change", () => {
        const cid = chk.value;
        const item = chk.closest(".quiz-chap-item");
        if (chk.checked) {
          config.selectedChapters.add(cid);
          if (item) item.classList.add("selected");
        } else {
          config.selectedChapters.delete(cid);
          if (item) item.classList.remove("selected");
        }
        updateConfigControls();
      });
    });

    const selAllBtn = document.getElementById("quiz-sel-all");
    const selNoneBtn = document.getElementById("quiz-sel-none");
    if (selAllBtn) {
      selAllBtn.addEventListener("click", () => {
        chaps.forEach((c) => config.selectedChapters.add(c.id));
        view.querySelectorAll(".quiz-chap-check").forEach((chk) => {
          chk.checked = true;
          const item = chk.closest(".quiz-chap-item");
          if (item) item.classList.add("selected");
        });
        updateConfigControls();
      });
    }
    if (selNoneBtn) {
      selNoneBtn.addEventListener("click", () => {
        config.selectedChapters.clear();
        view.querySelectorAll(".quiz-chap-check").forEach((chk) => {
          chk.checked = false;
          const item = chk.closest(".quiz-chap-item");
          if (item) item.classList.remove("selected");
        });
        updateConfigControls();
      });
    }

    view.querySelectorAll("[data-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.count = Number(btn.dataset.count) || 10;
        view.querySelectorAll("[data-count]").forEach((b) => b.classList.toggle("active", b === btn));
        updateConfigControls();
      });
    });

    view.querySelectorAll("[data-timer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.timerSec = Number(btn.dataset.timer) || 0;
        view.querySelectorAll("[data-timer]").forEach((b) => b.classList.toggle("active", b === btn));
        updateConfigControls();
      });
    });

    view.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.mode = btn.dataset.mode || "mixed";
        view.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        updateConfigControls();
      });
    });

    const startBtn = document.getElementById("quiz-start-btn");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        startConfiguredSession();
      });
    }
  }

  function startConfiguredSession() {
    ensureDefaultChapters();
    const questions = buildSessionQuestions(config.selectedChapters, config.count, config.mode);
    if (!questions.length) {
      renderConfigurator();
      return;
    }
    session = {
      isRetry: false,
      isSingleQid: false,
      sourceGen: null,
      questions,
      answers: new Array(questions.length).fill(null),
      idx: 0,
      startedAt: Date.now(),
      timerTotalSec: config.timerSec,
      remainingSec: config.timerSec,
      timedOut: false,
      finished: false,
      elapsedSec: 0,
    };
    startTimerIfNeeded();
    renderStage();
  }

  function startRetryErrorsSession(wrongQuestions) {
    clearTimer();
    const isBookRetry = wrongQuestions.length > 0 && wrongQuestions.every((q) => q.isBook);
    const ordered = isBookRetry ? sortBookQuestionsProgressively(wrongQuestions) : shuffle(wrongQuestions);
    const deck = ordered.map(shuffleQuestionOptions);
    session = {
      isRetry: true,
      isSingleQid: false,
      sourceGen: null,
      questions: deck,
      answers: new Array(deck.length).fill(null),
      idx: 0,
      startedAt: Date.now(),
      timerTotalSec: 0,
      remainingSec: 0,
      timedOut: false,
      finished: false,
      elapsedSec: 0,
    };
    renderStage();
  }

  function startSingleQuestionSession(qObj, sourceGen) {
    clearTimer();
    const qPrepared = shuffleQuestionOptions(qObj);
    session = {
      isRetry: false,
      isSingleQid: true,
      sourceGen: sourceGen || null,
      questions: [qPrepared],
      answers: [null],
      idx: 0,
      startedAt: Date.now(),
      timerTotalSec: 0,
      remainingSec: 0,
      timedOut: false,
      finished: false,
      elapsedSec: 0,
    };
    renderStage();
  }

  function startTimerIfNeeded() {
    clearTimer();
    if (!session || session.timerTotalSec <= 0) return;
    timerHandle = setInterval(() => {
      if (!session || session.finished) {
        clearTimer();
        return;
      }
      session.remainingSec = Math.max(0, session.remainingSec - 1);
      const tEl = document.getElementById("quiz-timer");
      if (tEl) {
        tEl.textContent = formatDuration(session.remainingSec);
        tEl.classList.toggle("urgent", session.remainingSec < 180);
      }
      if (session.remainingSec <= 0) {
        session.timedOut = true;
        finishSession();
      }
    }, 1000);
  }

  function buildExplanationHtml(q, ansObj) {
    const cls = ansObj.isCorrect ? "ok" : "ko";
    const head = ansObj.isCorrect
      ? "Risposta corretta!"
      : `Risposta errata · La risposta corretta è ${LETTERS[q.correct]}`;
    const sec = resolveTheorySection(q);
    const theoryHtml = sec
      ? `<div class="quiz-exp-theory"><a class="quiz-theory-link" href="#${escapeHtml(sec.id)}" target="_blank" rel="noopener">📖 Approfondisci nella teoria: ${escapeHtml(sec.num)} — ${escapeHtml(sec.title)} →</a></div>`
      : "";
    return (
      `<div class="quiz-explanation ${cls}">` +
      `<div class="quiz-exp-head">${escapeHtml(head)}</div>` +
      `<div class="quiz-exp-body">${formatInlineText(q.explanation || "")}</div>` +
      theoryHtml +
      `</div>`
    );
  }

  function buildSingleQidFooterActions(q, ansObj) {
    const copySingleHtml =
      ansObj && !ansObj.isCorrect
        ? '<button type="button" id="quiz-copy-single-error-btn" class="quiz-btn-secondary quiz-copy-errors-btn">📋 Copia errore</button>'
        : "";
    return (
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
      copySingleHtml +
      (session && session.sourceGen
        ? '<button type="button" id="quiz-regen-btn" class="quiz-btn-secondary">Rigenera nuovi valori</button>'
        : "") +
      '<a href="#quiz" class="quiz-btn-primary">Configura Quiz completo →</a>' +
      "</div>"
    );
  }

  function bindSingleCopyErrorButton(q, ansObj) {
    const copySingleBtn = document.getElementById("quiz-copy-single-error-btn");
    if (copySingleBtn && q && ansObj && !ansObj.isCorrect) {
      copySingleBtn.addEventListener("click", () => {
        copyTextWithFeedback(
          formatWrongQuestionsText([{ q, ans: ansObj }]),
          copySingleBtn,
          "✓ Errore copiato!"
        );
      });
    }
  }

  function renderStage() {
    if (!session) {
      renderConfigurator();
      return;
    }
    const view = document.getElementById("quiz-view");
    if (!view) return;

    const q = session.questions[session.idx];
    const total = session.questions.length;
    const answered = session.answers[session.idx];
    const chapMap = getChapterMap();
    const chap = chapMap[q.chapterId];
    const chapLabel = chap ? `${chap.num} — ${chap.title}` : (q.chapterId || "");
    const diffLabel = DIFF_LABELS[q.difficulty] || "Media";
    const sec = resolveTheorySection(q);
    const theoryBtnHtml = sec
      ? `<a class="quiz-theory-btn" href="#${escapeHtml(sec.id)}" target="_blank" rel="noopener" title="Apri la sezione di teoria in una nuova scheda">📖 Ripassa teoria (${escapeHtml(sec.num)}) →</a>`
      : "";
    const pctDone = Math.round(((session.idx + (answered ? 1 : 0)) / total) * 100);

    const timerHtml =
      session.timerTotalSec > 0
        ? `<span id="quiz-timer" class="quiz-timer${session.remainingSec < 180 ? " urgent" : ""}">${formatDuration(session.remainingSec)}</span>`
        : "";

    const modeBadge = session.isSingleQid
      ? '<span class="quiz-badge-type">Anteprima da Ricerca</span>'
      : session.isRetry
        ? '<span class="quiz-badge-type">Ripasso Errori</span>'
        : "";

    const typeBadge = q.isParametric
      ? '<span class="quiz-badge-type param">Codice Parametrico</span>'
      : q.isBook
        ? '<span class="quiz-badge-type book">Domande Libro</span>'
        : '<span class="quiz-badge-type">Teoria</span>';

    const codeHtml = q.code ? highlightC(q.code) : "";

    const optsHtml = q.options
      .map((optText, optIdx) => {
        let cls = "quiz-option";
        if (answered) {
          if (optIdx === q.correct) cls += " correct";
          else if (optIdx === answered.chosenIdx && !answered.isCorrect) cls += " wrong";
        }
        return (
          `<button type="button" class="${cls}" data-opt="${optIdx}"${answered ? " disabled" : ""}>` +
          `<span class="quiz-opt-letter">${LETTERS[optIdx]}</span>` +
          `<span class="quiz-opt-body">${formatInlineText(optText)}</span>` +
          `</button>`
        );
      })
      .join("");

    const expHtml = answered ? buildExplanationHtml(q, answered) : "";

    let footerRight = '<span class="quiz-start-hint">Scegli una risposta (tasti 1–4 o A–D)</span>';
    if (answered) {
      if (session.isSingleQid) {
        footerRight = buildSingleQidFooterActions(q, answered);
      } else {
        const nextLabel = session.idx + 1 < total ? "Prossima domanda →" : "Vedi risultati →";
        footerRight = `<button type="button" id="quiz-next-btn" class="quiz-btn-primary">${nextLabel}</button>`;
      }
    }

    const leftAction = session.isSingleQid
      ? '<a href="#quiz" class="quiz-btn-ghost" style="text-decoration:none;">← Configura Quiz completo</a>'
      : '<button type="button" id="quiz-exit-btn" class="quiz-btn-ghost">Esci dal quiz</button>';

    view.innerHTML =
      getHeaderHtml(false) +
      '<div class="quiz-stage-bar">' +
      '<div class="quiz-progress-wrap">' +
      `<span class="quiz-progress-txt">${session.isSingleQid ? "Singola domanda" : `Domanda ${session.idx + 1} / ${total}`}</span>` +
      typeBadge +
      modeBadge +
      `<span class="quiz-stat-pill">${escapeHtml(chapLabel)}</span>` +
      "</div>" +
      '<div style="display:flex;align-items:center;gap:10px;">' +
      timerHtml +
      leftAction +
      "</div>" +
      "</div>" +
      `<div class="quiz-progress-track"><div id="quiz-progress-fill" class="quiz-progress-fill" style="width:${pctDone}%"></div></div>` +
      '<div class="quiz-question-card">' +
      '<div class="quiz-q-meta">' +
      `<span>Argomento: <strong>${escapeHtml(q.topic || q.title || "Generale")}</strong></span>` +
      (q.bookRef ? `<span>·</span><span>Fonte: <strong>${escapeHtml(q.bookRef)}</strong></span>` : "") +
      "<span>·</span>" +
      `<span>Difficoltà: ${escapeHtml(diffLabel)}</span>` +
      theoryBtnHtml +
      "</div>" +
      `<p class="quiz-q-text">${formatInlineText(q.question)}</p>` +
      codeHtml +
      `<div id="quiz-options" class="quiz-options">${optsHtml}</div>` +
      `<div id="quiz-exp-slot">${expHtml}</div>` +
      '<div class="quiz-stage-footer">' +
      `<span id="quiz-footer-hint" class="quiz-start-hint">${answered && !session.isSingleQid ? "Premi Invio o → per continuare" : ""}</span>` +
      `<div id="quiz-footer-action">${footerRight}</div>` +
      "</div>" +
      "</div>";

    bindCopyButtons(view);
    attachStageListeners();
  }

  function attachStageListeners() {
    const exitBtn = document.getElementById("quiz-exit-btn");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        if (window.location.hash !== "#quiz") {
          window.location.hash = "#quiz";
        } else {
          renderConfigurator();
        }
      });
    }

    const optsBox = document.getElementById("quiz-options");
    if (optsBox) {
      optsBox.querySelectorAll(".quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.opt);
          handleAnswer(idx);
        });
      });
    }

    const nextBtn = document.getElementById("quiz-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", goNext);
    }

    const regenBtn = document.getElementById("quiz-regen-btn");
    if (regenBtn && session && session.sourceGen) {
      regenBtn.addEventListener("click", () => {
        const fresh = Object.assign({}, session.sourceGen.generate(), {
          id: session.sourceGen.id,
          sectionId: session.sourceGen.sectionId,
          title: session.sourceGen.title,
          isParametric: true,
        });
        startSingleQuestionSession(fresh, session.sourceGen);
      });
    }

    if (session && session.isSingleQid) {
      bindSingleCopyErrorButton(
        session.questions[session.idx],
        session.answers[session.idx]
      );
    }
  }

  function handleAnswer(chosenIdx) {
    if (!session || session.finished) return;
    if (session.answers[session.idx] !== null) return;
    const q = session.questions[session.idx];
    if (chosenIdx < 0 || chosenIdx >= q.options.length) return;

    const isCorrect = chosenIdx === q.correct;
    session.answers[session.idx] = { chosenIdx, isCorrect };
    if (!q.isParametric && q.id) {
      if (q.isBook) markSeenBook(q.id);
      else markSeenTheory(q.id);
    }

    // Update option buttons in place without rebuilding code highlighting
    const optsBox = document.getElementById("quiz-options");
    if (optsBox) {
      optsBox.querySelectorAll(".quiz-option").forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correct) btn.classList.add("correct");
        else if (idx === chosenIdx && !isCorrect) btn.classList.add("wrong");
      });
    }

    const expSlot = document.getElementById("quiz-exp-slot");
    if (expSlot) {
      expSlot.innerHTML = buildExplanationHtml(q, session.answers[session.idx]);
    }

    const fill = document.getElementById("quiz-progress-fill");
    if (fill) {
      const pctDone = Math.round(((session.idx + 1) / session.questions.length) * 100);
      fill.style.width = `${pctDone}%`;
    }

    const hintEl = document.getElementById("quiz-footer-hint");
    const actionEl = document.getElementById("quiz-footer-action");
    if (session.isSingleQid) {
      if (hintEl) hintEl.textContent = "";
      if (actionEl) {
        actionEl.innerHTML = buildSingleQidFooterActions(q, session.answers[session.idx]);
        const regenBtn = document.getElementById("quiz-regen-btn");
        if (regenBtn && session.sourceGen) {
          regenBtn.addEventListener("click", () => {
            const fresh = Object.assign({}, session.sourceGen.generate(), {
              id: session.sourceGen.id,
              sectionId: session.sourceGen.sectionId,
              title: session.sourceGen.title,
              isParametric: true,
            });
            startSingleQuestionSession(fresh, session.sourceGen);
          });
        }
        bindSingleCopyErrorButton(q, session.answers[session.idx]);
      }
    } else {
      if (hintEl) hintEl.textContent = "Premi Invio o → per continuare";
      if (actionEl) {
        const nextLabel =
          session.idx + 1 < session.questions.length ? "Prossima domanda →" : "Vedi risultati →";
        actionEl.innerHTML = `<button type="button" id="quiz-next-btn" class="quiz-btn-primary">${nextLabel}</button>`;
        const nextBtn = document.getElementById("quiz-next-btn");
        if (nextBtn) {
          nextBtn.addEventListener("click", goNext);
          nextBtn.focus();
        }
      }
    }
  }

  function goNext() {
    if (!session || session.finished || session.isSingleQid) return;
    if (session.answers[session.idx] === null) return;
    if (session.idx + 1 < session.questions.length) {
      session.idx++;
      renderStage();
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      finishSession();
    }
  }

  function finishSession() {
    if (!session) return;
    clearTimer();
    session.finished = true;
    session.elapsedSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    renderSummary();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderSummary() {
    const view = document.getElementById("quiz-view");
    if (!view || !session) return;

    const total = session.questions.length;
    let correctCount = 0;
    const wrongQuestions = [];
    const wrongEntries = [];
    const byChap = Object.create(null);

    for (let i = 0; i < total; i++) {
      const q = session.questions[i];
      const ans = session.answers[i];
      const ok = !!(ans && ans.isCorrect);
      if (ok) correctCount++;
      else {
        wrongQuestions.push(q);
        wrongEntries.push({ q, ans });
      }

      if (!byChap[q.chapterId]) {
        byChap[q.chapterId] = { ok: 0, tot: 0 };
      }
      byChap[q.chapterId].tot++;
      if (ok) byChap[q.chapterId].ok++;
    }

    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    const passCls = pct >= 60 ? "pass" : "fail";
    const chaps = getBook().chapters || [];
    const chapMap = getChapterMap();
    const secs = getBook().sections || [];
    const secOrder = Object.create(null);
    for (let i = 0; i < secs.length; i++) {
      secOrder[secs[i].id] = i;
    }

    const recapMap = Object.create(null);
    for (let i = 0; i < wrongQuestions.length; i++) {
      const wq = wrongQuestions[i];
      const sec = resolveTheorySection(wq);
      if (!sec) continue;
      if (!recapMap[sec.id]) {
        recapMap[sec.id] = { sec, count: 0, topics: [], topicSet: new Set() };
      }
      const entry = recapMap[sec.id];
      entry.count++;
      const tp = wq.topic || wq.title || "";
      if (tp && !entry.topicSet.has(tp)) {
        entry.topicSet.add(tp);
        entry.topics.push(tp);
      }
    }

    const recapEntries = Object.keys(recapMap)
      .map((id) => recapMap[id])
      .sort((a, b) => b.count - a.count || (secOrder[a.sec.id] || 0) - (secOrder[b.sec.id] || 0));

    let recapHtml = "";
    if (wrongQuestions.length === 0) {
      recapHtml =
        '<div class="quiz-study-recap is-perfect">' +
        "<h3>Cosa ripassare in base agli errori</h3>" +
        '<p class="quiz-recap-ok">Nessun errore registrato: tutti gli argomenti di questa sessione risultano acquisiti!</p>' +
        "</div>";
    } else {
      const recapRows = recapEntries
        .map((entry) => {
          const sec = entry.sec;
          const errLabel = entry.count === 1 ? "1 errore" : `${entry.count} errori`;
          const topicsTxt = entry.topics.join(" · ");
          return (
            '<div class="quiz-recap-row">' +
            '<div class="quiz-recap-info">' +
            '<div class="quiz-recap-title">' +
            `<span class="quiz-recap-count">${escapeHtml(errLabel)}</span>` +
            `<strong>${escapeHtml(sec.num)} — ${escapeHtml(sec.title)}</strong>` +
            "</div>" +
            (topicsTxt ? `<div class="quiz-recap-topics">Argomenti: ${escapeHtml(topicsTxt)}</div>` : "") +
            "</div>" +
            `<a class="quiz-theory-btn" href="#${escapeHtml(sec.id)}" target="_blank" rel="noopener">Apri teoria →</a>` +
            "</div>"
          );
        })
        .join("");
      recapHtml =
        '<div class="quiz-study-recap">' +
        "<h3>Cosa ripassare in base agli errori</h3>" +
        '<p class="quiz-recap-sub">Sezioni ordinate per numero di errori commessi in questa sessione (si aprono in una nuova scheda):</p>' +
        recapRows +
        "</div>";
    }

    const breakdownRows = chaps
      .filter((c) => byChap[c.id])
      .map((c) => {
        const b = byChap[c.id];
        const chPct = Math.round((b.ok / b.tot) * 100);
        const badgeColor = chPct >= 60 ? "#8adba6" : "#f3a1a8";
        return (
          '<div class="quiz-bd-row">' +
          `<span><strong>${escapeHtml(c.num)}</strong> — ${escapeHtml(c.title)}</span>` +
          `<span style="font-family:var(--font-mono);color:${badgeColor};font-weight:700;">${b.ok} / ${b.tot} (${chPct}%)</span>` +
          "</div>"
        );
      })
      .join("");

    const reviewHtml = session.questions
      .map((q, i) => {
        const ans = session.answers[i];
        const ok = !!(ans && ans.isCorrect);
        const chap = chapMap[q.chapterId];
        const chapLabel = chap ? chap.num : q.chapterId;
        const sec = resolveTheorySection(q);
        const revTheoryHtml = sec
          ? `<div class="quiz-review-theory"><a class="quiz-theory-link" href="#${escapeHtml(sec.id)}" target="_blank" rel="noopener">📖 Ripassa ${escapeHtml(sec.num)} — ${escapeHtml(sec.title)} →</a></div>`
          : "";
        const chosenText =
          ans && ans.chosenIdx >= 0 && ans.chosenIdx < q.options.length
            ? `${LETTERS[ans.chosenIdx]}) ${formatInlineText(q.options[ans.chosenIdx])}`
            : "<em>Nessuna risposta (tempo scaduto)</em>";
        const correctText = `${LETTERS[q.correct]}) ${formatInlineText(q.options[q.correct])}`;
        return (
          `<div class="quiz-review-item ${ok ? "ok" : "ko"}">` +
          '<div class="quiz-q-meta">' +
          `<strong>#${i + 1}</strong>` +
          `<span>${escapeHtml(chapLabel)} · ${escapeHtml(q.topic || "")}</span>` +
          `<span>${q.isParametric ? "Parametrico" : q.isBook ? escapeHtml(q.bookRef || "Domande Libro") : "Teoria"}</span>` +
          `<span style="margin-left:auto;font-weight:700;color:${ok ? "#8adba6" : "#f3a1a8"};">${ok ? "Corretta" : "Errata"}</span>` +
          "</div>" +
          `<p class="quiz-q-text" style="font-size:0.98rem;margin-bottom:10px;">${formatInlineText(q.question)}</p>` +
          (q.code ? highlightC(q.code) : "") +
          `<p style="margin:8px 0 4px;font-size:0.88rem;color:var(--on-surface-variant);"><strong>Tua risposta:</strong> ${chosenText}</p>` +
          (!ok
            ? `<p style="margin:0 0 8px;font-size:0.88rem;color:#8adba6;"><strong>Risposta corretta:</strong> ${correctText}</p>`
            : "") +
          `<div class="quiz-exp-body" style="padding-top:6px;border-top:1px solid #282c36;">${formatInlineText(q.explanation || "")}</div>` +
          revTheoryHtml +
          "</div>"
        );
      })
      .join("");

    view.innerHTML =
      getHeaderHtml(false) +
      '<div class="quiz-score-hero">' +
      "<div>" +
      `<div class="quiz-score-num ${passCls}">${correctCount} / ${total} (${pct}%)</div>` +
      `<div class="quiz-score-sub">Tempo impiegato: ${formatDuration(session.elapsedSec)}` +
      (session.timedOut ? " · ⏱ Tempo scaduto" : "") +
      (session.isRetry ? " · Sessione di ripasso errori" : "") +
      "</div>" +
      "</div>" +
      '<div class="quiz-summary-actions">' +
      (wrongQuestions.length > 0
        ? `<button type="button" id="quiz-retry-errors-btn" class="quiz-btn-primary">Rifai solo gli errori (${wrongQuestions.length})</button>` +
          `<button type="button" id="quiz-copy-errors-btn" class="quiz-btn-secondary quiz-copy-errors-btn">📋 Copia errori (${wrongEntries.length})</button>`
        : "") +
      '<button type="button" id="quiz-new-btn" class="quiz-btn-secondary">Nuovo quiz</button>' +
      '<button type="button" id="quiz-back-cfg-btn" class="quiz-btn-ghost">Cambia impostazioni</button>' +
      "</div>" +
      "</div>" +
      recapHtml +
      `<div class="quiz-breakdown"><h3>Riepilogo per capitolo</h3>${breakdownRows}</div>` +
      `<div class="quiz-review-list">${reviewHtml}</div>`;

    bindCopyButtons(view);

    const retryBtn = document.getElementById("quiz-retry-errors-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        startRetryErrorsSession(wrongQuestions);
      });
    }

    const copyErrorsBtn = document.getElementById("quiz-copy-errors-btn");
    if (copyErrorsBtn) {
      copyErrorsBtn.addEventListener("click", () => {
        copyTextWithFeedback(
          formatWrongQuestionsText(wrongEntries),
          copyErrorsBtn,
          "✓ Errori copiati!"
        );
      });
    }

    const newBtn = document.getElementById("quiz-new-btn");
    if (newBtn) {
      newBtn.addEventListener("click", () => {
        startConfiguredSession();
      });
    }

    const backBtn = document.getElementById("quiz-back-cfg-btn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (window.location.hash !== "#quiz") {
          window.location.hash = "#quiz";
        } else {
          renderConfigurator();
        }
      });
    }
  }

  function ensureKeyListener() {
    if (keyListenerRegistered) return;
    keyListenerRegistered = true;
    document.addEventListener("keydown", (e) => {
      const quizView = document.getElementById("quiz-view");
      const searchModal = document.getElementById("search-modal");
      if (!quizView || quizView.hidden) return;
      if (searchModal && !searchModal.hidden) return;
      if (!session || session.finished) return;

      const active = document.activeElement;
      const tag = active ? active.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const answered = session.answers[session.idx] !== null;
      const key = e.key.toLowerCase();

      if (!answered) {
        let optIdx = -1;
        if (key === "1" || key === "a") optIdx = 0;
        else if (key === "2" || key === "b") optIdx = 1;
        else if (key === "3" || key === "c") optIdx = 2;
        else if (key === "4" || key === "d") optIdx = 3;
        if (optIdx >= 0) {
          e.preventDefault();
          handleAnswer(optIdx);
        }
      } else if (!session.isSingleQid && (e.key === "Enter" || e.key === "ArrowRight")) {
        const activeBtn = active ? active.closest("button, a") : null;
        if (e.key === "Enter" && activeBtn && activeBtn.id !== "quiz-next-btn") return;
        e.preventDefault();
        goNext();
      }
    });
  }

  window.QuizApp = {
    render(params) {
      ensureDefaultChapters();
      ensureKeyListener();
      const qid = params && typeof params.get === "function" ? params.get("qid") : "";
      const chapParam = params && typeof params.get === "function" ? params.get("chapter") : "";
      const modeParam = params && typeof params.get === "function" ? params.get("mode") : "";

      if (qid) {
        const tItem = getTheoryPool().find((q) => q.id === qid);
        if (tItem) {
          startSingleQuestionSession(Object.assign({}, tItem, { isParametric: false }), null);
          return;
        }
        const bItem = getBookPool().find((q) => q.id === qid);
        if (bItem) {
          startSingleQuestionSession(Object.assign({}, bItem, { isParametric: false, isBook: true }), null);
          return;
        }
        const gItem = getParamPool().find((g) => g.id === qid);
        if (gItem) {
          const inst = Object.assign({}, gItem.generate(), {
            id: gItem.id,
            sectionId: gItem.sectionId,
            title: gItem.title,
            isParametric: true,
          });
          startSingleQuestionSession(inst, gItem);
          return;
        }
      }

      if (["mixed", "theory", "parametric", "book"].includes(modeParam)) {
        config.mode = modeParam;
      }

      if (chapParam) {
        const chapMap = getChapterMap();
        if (chapMap[chapParam]) {
          config.selectedChapters = new Set([chapParam]);
        }
      }

      renderConfigurator();
    },

    onLeave() {
      clearTimer();
    },
  };
})();
