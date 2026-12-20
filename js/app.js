/* ============================================================
   AI-200 Quiz Trainer — application logic
   Data contract (js/data/*.js):
   window.QUIZ_DATA.push({
     group: "aas" | "acr" | "aks" | "ca",
     module: "ACR · Unit 2",
     source: "flashcard" | "quiz",
     type: "single" | "multi",
     question: "…",
     code: "optional code block" | null,
     options: [{ text, correct, explanation }, …]
   });
   ============================================================ */

(() => {
  "use strict";

  /* ============================================================
     Certifications registry — this is the single place to extend
     the app. Add a certification with its own topic groups here;
     every group key must stay unique across all certifications
     because the data files tag each question with its `group`.
     ============================================================ */
  const CERTIFICATIONS = {
    "AI-200": {
      label: "AI-200",
      title: "Containers, hosting & data on Azure",
      icon: "🤖",
      updatedOn: "2026-07-06",
      groups: {
        aas:  { name: "App Service", icon: "🌐" },
        acr:  { name: "Container Registry", icon: "📦" },
        aks:  { name: "Kubernetes Service", icon: "⎈" },
        ca:   { name: "Container Apps", icon: "🚀" },
        cdbn: { name: "Cosmos DB", icon: "🪐" },
        pg:   { name: "PostgreSQL", icon: "🐘" },
      },
    },
    "GH-200": {
      label: "GH-200",
      title: "GitHub Actions & administration",
      icon: "🐙",
      updatedOn: "2026-07-10",
      groups: {
        ghact: { name: "Actions & Workflows", icon: "⚙️" },
        ghpkg: { name: "Packages & Custom Actions", icon: "🎁" },
        ghent: { name: "Enterprise Management", icon: "🏢" },
      },
    },
    "GH-500": {
      label: "GH-500",
      title: "GitHub Advanced Security",
      icon: "🛡️",
      updatedOn: "2026-07-16",
      groups: {
        ghas:   { name: "GHAS Fundamentals", icon: "🧭" },
        ghsup:  { name: "Dependabot & Supply Chain", icon: "🔗" },
        ghsec:  { name: "Secret Scanning", icon: "🔑" },
        ghscan: { name: "Code Scanning", icon: "🔍" },
        ghcql:  { name: "CodeQL", icon: "🧬" },
        ghadm:  { name: "Administration & Policies", icon: "🏛️" },
      },
    },
    "AI-103": {
      label: "AI-103",
      title: "AI apps & agents on Microsoft Foundry",
      icon: "✨",
      updatedOn: "2026-12-20",
      groups: {
        aigen:  { name: "Generative AI Apps", icon: "💬" },
        aiagt:  { name: "Agents & Tools", icon: "🛠️" },
        aiknow: { name: "Knowledge & Microsoft 365", icon: "📚" },
        aiorch: { name: "Workflows & Multi-agent", icon: "🕸️" },
        ainlp:  { name: "Language & Speech", icon: "🗣️" },
        aivis:  { name: "Vision & Content Extraction", icon: "👁️" },
      },
    },
    "AB-100": {
      label: "AB-100",
      title: "AI solutions for business productivity",
      icon: "💼",
      updatedOn: "2026-12-19",
      groups: {
        abfound: { name: "Foundations, Requirements & ROI", icon: "🧱" },
        abstrat: { name: "AI Strategy", icon: "♟️" },
        abagt:   { name: "Agent Design", icon: "🤝" },
        abext:   { name: "Extensibility & Prebuilt Agents", icon: "🧩" },
        abops:   { name: "Monitoring, Testing & ALM", icon: "📈" },
        abgov:   { name: "Security & Governance", icon: "⚖️" },
      },
    },
  };

  /* Flat lookups derived from CERTIFICATIONS so existing
     `GROUPS[key]` access keeps working across the app. */
  const GROUPS = {};
  const GROUP_TO_CERT = {};
  for (const [certKey, cert] of Object.entries(CERTIFICATIONS)) {
    for (const [gKey, meta] of Object.entries(cert.groups)) {
      GROUPS[gKey] = { ...meta, cert: certKey };
      GROUP_TO_CERT[gKey] = certKey;
    }
  }

  const DATA = Array.isArray(window.QUIZ_DATA) ? window.QUIZ_DATA : [];

  /* preset session sizes offered on the start screen (+ "all") */
  const COUNT_PRESETS = [10, 20, 30, 50, 100];
  const DEFAULT_COUNT = 20;

  /* ---------- stable ids + persistence ---------- */
  const STORAGE_KEY = "ai200-session";

  function hashId(q) {
    const s = q.group + "|" + q.module + "|" + q.question;
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  const BY_ID = new Map();
  for (const q of DATA) {
    let id = hashId(q);
    while (BY_ID.has(id)) id += "x"; // collision guard (duplicate question text)
    q._id = id;
    BY_ID.set(id, q);
  }

  /* ---------- state ---------- */
  const state = {
    activeCert: null,        // selected certification key (null on the cert-select screen)
    activeGroups: new Set(), // groups within the active certification
    count: DEFAULT_COUNT, // chosen session size: a number or "all"
    excludeAssessments: true, // skip `source: "quiz"` (Microsoft Learn module assessments)
    pool: [],
    index: 0,
    roundAnswered: 0,  // questions answered in the current round (for progress bar)
    isReplay: false,   // current round replays previously-missed questions
    correct: 0,
    wrong: 0,
    answered: new Map(), // question id -> was answer correct (bool), kept across replays
    finished: false,
    revealed: false,
    selected: new Set(),
    options: [],       // shuffled options of current question
    required: 1,       // number of correct answers to pick
  };

  /* ---------- dom ---------- */
  const $ = (id) => document.getElementById(id);
  const el = {
    headerStats: $("header-stats"),
    statCorrect: $("stat-correct"),
    statWrong: $("stat-wrong"),
    statRate: $("stat-rate"),
    statProgress: $("stat-progress"),
    progressTrack: $("progress-track"),
    progressFill: $("progress-fill"),
    screenCerts: $("screen-certs"),
    screenStart: $("screen-start"),
    screenQuiz: $("screen-quiz"),
    screenEnd: $("screen-end"),
    brandLabel: $("brand-label"),
    startCertLabel: $("start-cert-label"),
    startCertUpdated: $("start-cert-updated"),
    btnBackCerts: $("btn-back-certs"),
    certGrid: $("cert-grid"),
    groupGrid: $("group-grid"),
    countGrid: $("count-grid"),
    excludeAssessments: $("exclude-assessments"),
    startTotal: $("start-total"),
    btnStart: $("btn-start"),
    card: $("question-card"),
    badgeSource: $("badge-source"),
    badgeModule: $("badge-module"),
    badgeMulti: $("badge-multi"),
    multiCount: $("multi-count"),
    questionText: $("question-text"),
    questionCode: $("question-code"),
    questionCodeInner: $("question-code-inner"),
    options: $("options"),
    multiTracker: $("multi-tracker"),
    btnSubmitExplain: $("btn-submit-explain"),
    btnSubmitNext: $("btn-submit-next"),
    btnNext: $("btn-next"),
    endTitle: $("end-title"),
    ringVal: $("ring-val"),
    ringLabel: $("ring-label"),
    endCorrect: $("end-correct"),
    endWrong: $("end-wrong"),
    endTotal: $("end-total"),
    endMessage: $("end-message"),
    btnRestart: $("btn-restart"),
    btnReplayErrors: $("btn-replay-errors"),
    replayCount: $("replay-count"),
    btnChangeModules: $("btn-change-modules"),
    themeToggle: $("theme-toggle"),
  };

  /* ---------- utils ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** escape + `inline code` + line breaks */
  function rich(s) {
    return escapeHtml(s)
      .replace(/`([^`]+)`/g, '<code class="inline">$1</code>')
      .replace(/\n/g, "<br>");
  }

  /* ---------- theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem("ai200-theme");
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = saved || system;
    el.themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("ai200-theme", next);
    });
  }

  /* ---------- certification select screen ---------- */
  /** Groups belonging to the active certification (falls back to all). */
  function certGroups() {
    const cert = CERTIFICATIONS[state.activeCert];
    return cert ? cert.groups : GROUPS;
  }

  /** Questions available per certification, honoring the assessment filter. */
  function certCounts() {
    const perGroup = groupCounts(eligibleQuestions());
    const out = {};
    for (const [certKey, cert] of Object.entries(CERTIFICATIONS)) {
      out[certKey] = Object.keys(cert.groups).reduce((sum, g) => sum + (perGroup[g] || 0), 0);
    }
    return out;
  }

  const certDateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

  function certUpdatedMarkup(updatedOn) {
    const date = certDateFormat.format(new Date(updatedOn));
    return `Last updated <time datetime="${escapeHtml(updatedOn)}">${escapeHtml(date)}</time>`;
  }

  /** Reflect the active certification in the header brand and start screen. */
  function applyCertChrome() {
    const cert = CERTIFICATIONS[state.activeCert];
    if (el.brandLabel) el.brandLabel.innerHTML = escapeHtml(cert ? cert.label : "Azure") + " <em>Quiz Trainer</em>";
    if (cert && el.startCertLabel) el.startCertLabel.textContent = cert.label;
    el.startCertUpdated.innerHTML = cert ? certUpdatedMarkup(cert.updatedOn) : "";
    el.startCertUpdated.hidden = !cert;
  }

  function buildCertScreen() {
    const counts = certCounts();
    el.certGrid.innerHTML = "";
    for (const [certKey, cert] of Object.entries(CERTIFICATIONS)) {
      const topics = Object.keys(cert.groups).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cert-tile";
      btn.dataset.cert = certKey;
      btn.innerHTML =
        `<span class="c-icon">${cert.icon}</span>` +
        `<span class="c-label">${escapeHtml(cert.label)}</span>` +
        `<span class="c-title">${escapeHtml(cert.title)}</span>` +
        `<span class="c-meta">${counts[certKey]} question${counts[certKey] === 1 ? "" : "s"} · ${topics} topic${topics === 1 ? "" : "s"}</span>` +
        `<span class="cert-updated">${certUpdatedMarkup(cert.updatedOn)}</span>`;
      btn.addEventListener("click", () => selectCert(certKey));
      el.certGrid.appendChild(btn);
    }
  }

  /** Enter a certification: seed its groups and open the topic picker. */
  function selectCert(certKey) {
    if (!CERTIFICATIONS[certKey]) return;
    state.activeCert = certKey;
    state.activeGroups = new Set(Object.keys(CERTIFICATIONS[certKey].groups));
    state.count = DEFAULT_COUNT;
    applyCertChrome();
    buildStartScreen();
    show("start");
    updateStartTotal();
  }

  /** Back to the certification tiles (clears any running session). */
  function goToCerts() {
    clearSession();
    state.activeCert = null;
    applyCertChrome();
    buildCertScreen();
    show("certs");
  }

  /* ---------- start screen ---------- */
  function groupCounts(questions = DATA) {
    const counts = {};
    for (const key of Object.keys(GROUPS)) counts[key] = 0;
    for (const q of questions) if (counts[q.group] !== undefined) counts[q.group]++;
    return counts;
  }

  /** Questions eligible for a new session given the start-screen filters. */
  function eligibleQuestions() {
    return state.excludeAssessments ? DATA.filter((q) => q.source !== "quiz") : DATA;
  }

  function syncGroupCounts() {
    const counts = groupCounts(eligibleQuestions());
    for (const btn of el.groupGrid.children) {
      btn.querySelector(".g-count").textContent = `${counts[btn.dataset.group]} questions`;
    }
  }

  function buildStartScreen() {
    const counts = groupCounts(eligibleQuestions());
    el.excludeAssessments.checked = state.excludeAssessments;
    el.groupGrid.innerHTML = "";
    for (const [key, meta] of Object.entries(certGroups())) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "group-chip" + (state.activeGroups.has(key) ? " on" : "");
      btn.dataset.group = key;
      btn.innerHTML =
        `<span class="g-check">✓</span>` +
        `<span class="g-icon">${meta.icon}</span>` +
        `<span class="g-name">${meta.name}</span>` +
        `<span class="g-count">${counts[key]} questions</span>`;
      btn.addEventListener("click", () => {
        if (state.activeGroups.has(key)) state.activeGroups.delete(key);
        else state.activeGroups.add(key);
        btn.classList.toggle("on");
        updateStartTotal();
      });
      el.groupGrid.appendChild(btn);
    }
    buildCountChips();
    updateStartTotal();
  }

  function buildCountChips() {
    el.countGrid.innerHTML = "";
    const addChip = (label, value) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "count-chip";
      btn.dataset.value = String(value);
      btn.textContent = label;
      btn.addEventListener("click", () => {
        state.count = value;
        updateStartTotal();
      });
      el.countGrid.appendChild(btn);
    };
    for (const p of COUNT_PRESETS) addChip(String(p), p);
    addChip("All", "all");
  }

  function syncCountChips() {
    const avail = selectedTotal();
    [...el.countGrid.children].forEach((btn) => {
      const raw = btn.dataset.value;
      const value = raw === "all" ? "all" : Number(raw);
      const disabled = value !== "all" && avail > 0 && value > avail;
      btn.disabled = disabled;
      if (raw === "all") btn.textContent = avail ? `All (${avail})` : "All";
      btn.classList.toggle("on", state.count === value && !disabled);
    });
  }

  function selectedTotal() {
    return eligibleQuestions().filter((q) => state.activeGroups.has(q.group)).length;
  }

  /** number of questions the session will actually contain */
  function effectiveCount() {
    const avail = selectedTotal();
    if (!avail) return 0;
    if (state.count === "all") return avail;
    return Math.min(state.count, avail);
  }

  function updateStartTotal() {
    const avail = selectedTotal();
    // a preset larger than what's available falls back to "All"
    if (typeof state.count === "number" && avail > 0 && state.count > avail) state.count = "all";
    const n = effectiveCount();
    el.startTotal.innerHTML = avail
      ? `<b>${n}</b> question${n > 1 ? "s" : ""} in this session <span class="start-avail">· ${avail} available</span>`
      : "Select at least one module";
    el.btnStart.disabled = avail === 0;
    syncCountChips();
  }

  /** Pick `limit` questions drawn as evenly as possible across the selected groups. */
  function buildBalancedPool(groupKeys, limit) {
    const eligible = eligibleQuestions();
    const buckets = shuffle(
      groupKeys
        .map((g) => shuffle(eligible.filter((q) => q.group === g)))
        .filter((b) => b.length)
    );
    const picked = [];
    let progressed = true;
    while (picked.length < limit && progressed) {
      progressed = false;
      for (const bucket of buckets) {
        if (picked.length >= limit) break;
        if (bucket.length) {
          picked.push(bucket.pop());
          progressed = true;
        }
      }
    }
    return picked;
  }

  /* ---------- session ---------- */
  /** Start a round. When `isReplay` is false the run scoreboard is reset. */
  function beginRound(questions, isReplay) {
    state.pool = shuffle(questions);
    state.index = 0;
    state.roundAnswered = 0;
    state.isReplay = isReplay;
    state.finished = false;
    if (!isReplay) {
      state.correct = 0;
      state.wrong = 0;
      state.answered = new Map();
    }
    saveSession();
    show("quiz");
    updateHeader();
    renderQuestion();
  }

  function startSession() {
    const groups = [...state.activeGroups].filter((g) => GROUPS[g]);
    const pool = buildBalancedPool(groups, effectiveCount());
    if (!pool.length) return;
    beginRound(pool, false);
  }

  /** Replay every question still marked wrong across the whole run. */
  function replayErrors() {
    const wrongQs = [...state.answered.entries()]
      .filter(([, ok]) => ok === false)
      .map(([id]) => BY_ID.get(id))
      .filter(Boolean);
    if (!wrongQs.length) return;
    beginRound(wrongQs, true);
  }

  /* ---------- localStorage persistence (single saved session) ---------- */
  function saveSession() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: 3,
        cert: state.activeCert,
        groups: [...state.activeGroups],
        count: state.count,
        pool: state.pool.map((q) => q._id),
        roundIndex: state.index,
        roundAnswered: state.roundAnswered,
        isReplay: state.isReplay,
        answered: [...state.answered.entries()],
        finished: state.finished,
      }));
    } catch { /* storage full or blocked — session just won't persist */ }
  }

  function clearSession() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  }

  /** Restores the saved session. Returns true when a session was resumed. */
  function tryResume() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return false; }
    if (!saved || saved.v !== 3 || !Array.isArray(saved.pool)) return false;

    const answered = new Map((saved.answered || []).filter(([id]) => BY_ID.has(id)));
    const pool = saved.pool.map((id) => BY_ID.get(id)).filter(Boolean);
    if (pool.length !== saved.pool.length || !pool.length) return false; // data changed — start fresh

    state.pool = pool;
    state.answered = answered;
    state.correct = [...answered.values()].filter(Boolean).length;
    state.wrong = answered.size - state.correct;
    state.index = Math.min(Math.max(0, Number(saved.roundIndex) || 0), pool.length);
    state.roundAnswered = Math.min(Math.max(0, Number(saved.roundAnswered) || 0), pool.length);
    state.isReplay = !!saved.isReplay;
    state.finished = !!saved.finished;
    if (Array.isArray(saved.groups) && saved.groups.length) {
      state.activeGroups = new Set(saved.groups.filter((g) => GROUPS[g]));
    }
    state.activeCert = (saved.cert && CERTIFICATIONS[saved.cert])
      ? saved.cert
      : (GROUP_TO_CERT[[...state.activeGroups][0]] || null);
    applyCertChrome();
    if (saved.count === "all" || typeof saved.count === "number") state.count = saved.count;

    if (saved.finished || state.index >= state.pool.length) {
      state.finished = true;
      showEnd();
    } else {
      show("quiz");
      updateHeader();
      renderQuestion();
    }
    return true;
  }

  function show(which) {
    el.screenCerts.hidden = which !== "certs";
    el.screenStart.hidden = which !== "start";
    el.screenQuiz.hidden = which !== "quiz";
    el.screenEnd.hidden = which !== "end";
    const lobby = which === "certs" || which === "start";
    el.headerStats.hidden = lobby;
    el.progressTrack.hidden = lobby;
  }

  /* ---------- header / progress ---------- */
  function updateHeader(bumped) {
    el.statCorrect.textContent = state.correct;
    el.statWrong.textContent = state.wrong;
    const rated = state.correct + state.wrong;
    el.statRate.textContent = rated ? Math.round((state.correct / rated) * 100) + "%" : "–";
    el.statProgress.textContent = `Question ${Math.min(state.index + 1, state.pool.length)} / ${state.pool.length}`;
    el.progressFill.style.width = state.pool.length ? (state.roundAnswered / state.pool.length) * 100 + "%" : "0%";
    if (bumped) {
      const target = bumped === "correct" ? el.statCorrect.parentElement : el.statWrong.parentElement;
      target.classList.remove("bump");
      void target.offsetWidth; // restart animation
      target.classList.add("bump");
    }
  }

  /* ---------- question rendering ---------- */
  function renderQuestion() {
    const q = state.pool[state.index];
    state.revealed = false;
    state.selected = new Set();
    state.options = shuffle(q.options);
    state.required = q.options.filter((o) => o.correct).length;

    // badges
    el.badgeSource.textContent = q.source === "quiz" ? "Quiz" : "Flashcard";
    el.badgeSource.className = "badge " + (q.source === "quiz" ? "badge-quiz" : "badge-flashcard");
    el.badgeModule.textContent = q.module;
    const isMulti = q.type === "multi";
    el.badgeMulti.hidden = !isMulti;
    el.multiCount.textContent = state.required;

    // question + optional code
    el.questionText.innerHTML = rich(q.question);
    if (q.code) {
      el.questionCode.hidden = false;
      el.questionCodeInner.textContent = q.code;
    } else {
      el.questionCode.hidden = true;
    }

    // options
    el.options.innerHTML = "";
    state.options.forEach((opt, i) => {
      const li = document.createElement("li");
      li.className = "option" + (isMulti ? " multi" : "");
      li.dataset.index = i;
      li.innerHTML =
        `<button type="button" class="option-main">` +
        `<span class="marker">${i + 1}</span>` +
        `<span class="opt-text">${rich(opt.text)}</span>` +
        `</button>` +
        `<div class="explanation"></div>`;
      li.querySelector(".option-main").addEventListener("click", () => toggleOption(i));
      el.options.appendChild(li);
    });

    // footer
    el.multiTracker.hidden = !isMulti;
    el.btnSubmitExplain.hidden = false;
    el.btnSubmitNext.hidden = false;
    el.btnNext.hidden = true;
    updateSelectionUi();
    updateHeader();

    // replay entry animation
    el.card.classList.remove("leaving");
    el.card.style.animation = "none";
    void el.card.offsetWidth;
    el.card.style.animation = "";
  }

  function toggleOption(i) {
    if (state.revealed) return;
    const q = state.pool[state.index];
    if (q.type === "multi") {
      if (state.selected.has(i)) state.selected.delete(i);
      else state.selected.add(i);
    } else {
      state.selected.clear();
      state.selected.add(i);
    }
    updateSelectionUi();
  }

  function updateSelectionUi() {
    const q = state.pool[state.index];
    const isMulti = q.type === "multi";
    [...el.options.children].forEach((li, i) => {
      li.classList.toggle("selected", state.selected.has(i));
    });
    const ready = isMulti ? state.selected.size === state.required : state.selected.size === 1;
    el.btnSubmitNext.disabled = !ready;
    el.btnSubmitExplain.disabled = !ready;
    if (isMulti) {
      el.multiTracker.textContent = `${state.selected.size} / ${state.required} selected`;
      el.multiTracker.classList.toggle("ok", state.selected.size === state.required);
    }
  }

  /* ---------- submit / reveal / next ---------- */
  function grade() {
    // all-or-nothing: selected set must equal the correct set
    return state.options.every((opt, i) => opt.correct === state.selected.has(i));
  }

  function submit(alwaysExplain) {
    if (state.revealed || el.btnSubmitNext.disabled) return;
    const id = state.pool[state.index]._id;
    const prev = state.answered.get(id); // undefined | true | false
    const isCorrect = grade();

    // transition-aware scoreboard: a corrected error moves +1 correct / -1 wrong
    if (prev === undefined) {
      if (isCorrect) state.correct++; else state.wrong++;
    } else if (prev !== isCorrect) {
      if (isCorrect) { state.correct++; state.wrong--; }
      else { state.wrong++; state.correct--; }
    }
    state.answered.set(id, isCorrect);
    state.roundAnswered = Math.min(state.roundAnswered + 1, state.pool.length);
    saveSession();
    updateHeader(isCorrect ? "correct" : "wrong");

    if (isCorrect && !alwaysExplain) {
      next();
      return;
    }
    reveal();
  }

  function reveal() {
    state.revealed = true;
    [...el.options.children].forEach((li, i) => {
      const opt = state.options[i];
      const chosen = state.selected.has(i);
      li.classList.add("locked", "explained");
      if (opt.correct && chosen) li.classList.add("reveal-correct");
      else if (opt.correct) li.classList.add("reveal-correct", "reveal-missed");
      else if (chosen) li.classList.add("reveal-wrong");
      const verdict = opt.correct
        ? '<span class="verdict good">✓ Correct answer.</span>'
        : '<span class="verdict bad">✗ Wrong answer.</span>';
      li.querySelector(".explanation").innerHTML = verdict + rich(opt.explanation);
    });
    el.btnSubmitExplain.hidden = true;
    el.btnSubmitNext.hidden = true;
    el.btnNext.hidden = false;
    el.btnNext.focus({ preventScroll: true });
  }

  function next() {
    if (state.index + 1 >= state.pool.length) {
      state.finished = true;
      saveSession();
      showEnd();
      return;
    }
    el.card.classList.add("leaving");
    setTimeout(() => {
      state.index++;
      saveSession();
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 190);
  }

  /* ---------- end screen ---------- */
  function showEnd() {
    show("end");
    const remainingWrong = state.wrong; // wrong questions still left across the whole run
    el.btnReplayErrors.hidden = remainingWrong === 0;
    el.replayCount.textContent = remainingWrong;
    const total = state.answered.size; // every question attempted in this run
    const pct = total ? Math.round((state.correct / total) * 100) : 0;
    el.endCorrect.textContent = state.correct;
    el.endWrong.textContent = remainingWrong;
    el.endTotal.textContent = total;
    el.ringLabel.textContent = pct + "%";
    const C = 2 * Math.PI * 52; // ring circumference
    el.ringVal.style.strokeDashoffset = C * (1 - pct / 100);
    el.ringVal.style.stroke = pct >= 70 ? "var(--good)" : pct >= 45 ? "var(--accent)" : "var(--bad)";
    el.endTitle.textContent =
      remainingWrong === 0 ? "Flawless — every question mastered! 🏆" :
      pct >= 90 ? "Outstanding! 🏆" :
      pct >= 70 ? "Session complete — well done!" :
      pct >= 45 ? "Session complete" : "Keep training!";
    el.endMessage.textContent =
      remainingWrong > 0
        ? (state.isReplay
            ? `Getting closer — ${remainingWrong} question${remainingWrong > 1 ? "s" : ""} left to master. Replay them until none remain.`
            : "Replay the questions you missed: answering one correctly updates your score (+1 correct, −1 wrong).")
        : "You corrected every miss. Start a new session or change modules to keep training.";
  }

  /* ---------- keyboard ---------- */
  function onKey(e) {
    if (!el.screenQuiz.hidden) {
      if (e.key >= "1" && e.key <= "9") {
        const i = Number(e.key) - 1;
        if (i < state.options.length) toggleOption(i);
      } else if (e.key === "Enter") {
        if (state.revealed) {
          e.preventDefault();
          next();
        } else if (!el.btnSubmitNext.disabled) {
          e.preventDefault();
          submit(false);
        }
      }
    } else if (!el.screenStart.hidden && e.key === "Enter" && !el.btnStart.disabled) {
      startSession();
    }
  }

  /* ---------- wire up ---------- */
  initTheme();
  el.btnStart.addEventListener("click", startSession);
  el.excludeAssessments.addEventListener("change", () => {
    state.excludeAssessments = el.excludeAssessments.checked;
    syncGroupCounts();
    updateStartTotal();
  });
  el.btnSubmitNext.addEventListener("click", () => submit(false));
  el.btnSubmitExplain.addEventListener("click", () => submit(true));
  el.btnNext.addEventListener("click", next);
  el.btnRestart.addEventListener("click", startSession);
  el.btnReplayErrors.addEventListener("click", replayErrors);
  el.btnChangeModules.addEventListener("click", () => {
    clearSession();
    show("start");
    updateStartTotal();
  });
  el.btnBackCerts.addEventListener("click", goToCerts);
  document.getElementById("brand").addEventListener("click", goToCerts);
  document.addEventListener("keydown", onKey);
  const resumed = tryResume();
  buildCertScreen();
  if (resumed) {
    buildStartScreen(); // chips reflect the restored module selection
  } else {
    goToCerts();
  }
})();
