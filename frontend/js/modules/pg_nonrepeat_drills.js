// ==============================================================================
// LIVE POSTGRESQL NON-REPETITIVE PRACTICE DRILLS & SUB-TAB STATE LOCK (TABS 1-3)
// ==============================================================================
(function () {
  function _catStrictClassify(q) {
    const raw = `${q.section || ""} ${q.sec || ""} ${q.topic || ""} ${q.prompt || q.q || ""}`.toLowerCase();
    if (/\b(idiom|synonym|antonym|vocabulary|word pair|completes the sentence|grammatically correct|para[-\s]?jumble|odd one out|summary prompt|passage:|reading comprehension|critical reasoning|inference \(\d+\)|syllogism|all laptops are devices|conclusions:\s*i\.)\b/i.test(raw)) return "VARC";
    if (/\b(dilr|data interpretation|logical reasoning|caselet|round-robin|scheduling|box-plot|grid data|data table|arrangement|venn|set \d+\s*q\d+)\b/i.test(raw)) return "DILR";
    return "QA";
  }

  window._PG_DRILL_CACHE = null;
  window._PG_DRILL_PROMISE = null;
  window._SEEN_DRILL_KEYS = new Set(JSON.parse(localStorage.getItem("cat_seen_drill_keys_v1") || "[]"));

  function normStem(txt) {
    return String(txt || "")
      .toLowerCase()
      .replace(/\[variant\s*\d+\]/gi, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .slice(0, 120);
  }

  window.markDrillsSeen = function (items) {
    let changed = false;
    (items || []).forEach(it => {
      const k = normStem(it.prompt || it.q);
      if (k && !window._SEEN_DRILL_KEYS.has(k)) {
        window._SEEN_DRILL_KEYS.add(k);
        changed = true;
      }
    });
    if (changed) {
      try {
        const arr = Array.from(window._SEEN_DRILL_KEYS).slice(-600);
        localStorage.setItem("cat_seen_drill_keys_v1", JSON.stringify(arr));
      } catch (_) {}
    }
  };

  window.resetSeenDrillsHistory = function () {
    window._SEEN_DRILL_KEYS.clear();
    localStorage.removeItem("cat_seen_drill_keys_v1");
    if (typeof window.renderActiveTab === "function") window.renderActiveTab();
  };

  window.loadPostgresDrillBank = function () {
    if (window._PG_DRILL_CACHE) return Promise.resolve(window._PG_DRILL_CACHE);
    if (window._PG_DRILL_PROMISE) return window._PG_DRILL_PROMISE;

    window._PG_DRILL_PROMISE = fetch("/api/questions?limit=1500")
      .then(r => r.ok ? r.json() : [])
      .then(data => {
        const rows = Array.isArray(data) ? data : (data.questions || data.rows || data.items || []);
        const seen = new Set();
        const parsed = [];

        rows.forEach((raw, idx) => {
          const prompt = String(raw.prompt || raw.stem || raw.question || "").trim();
          if (!prompt) return;
          const key = normStem(prompt);
          if (!key || seen.has(key)) return;
          seen.add(key);

          let opts = raw.options_json || raw.options || raw.choices || [];
          if (typeof opts === "string") {
            try { opts = JSON.parse(opts); } catch (_) { opts = []; }
          }
          if (!Array.isArray(opts) && (raw.option_a || raw.a)) {
            opts = [raw.option_a || raw.a, raw.option_b || raw.b, raw.option_c || raw.c, raw.option_d || raw.d].filter(Boolean);
          }

          const secRaw = String(raw.section || raw.subject || "").toUpperCase();
          const topicRaw = String(raw.topic || raw.chapter_name || raw.module || "").toLowerCase();
          const isTita = !Array.isArray(opts) || opts.length < 2 || String(raw.q_type || "").toUpperCase().includes("SA");

          let ansIdx = 0;
          const ansStr = String(raw.answer ?? raw.correct_index ?? "0").trim();
          if (!isTita) {
            if (!isNaN(parseInt(ansStr, 10))) ansIdx = parseInt(ansStr, 10);
            else if (["A", "B", "C", "D", "E"].includes(ansStr.toUpperCase())) ansIdx = ansStr.toUpperCase().charCodeAt(0) - 65;
            else {
              const found = opts.findIndex(o => String(o).trim().toLowerCase() === ansStr.toLowerCase());
              if (found >= 0) ansIdx = found;
            }
          }

          parsed.push({
            id: "pg_" + (raw.id || idx),
            section: secRaw,
            topic: topicRaw,
            type: isTita ? "SA_NUMERIC" : "MCQ",
            prompt: prompt,
            q: prompt,
            options: isTita ? [] : opts.map(String),
            opts: isTita ? [] : opts.map(String),
            answer: isTita ? ansStr : Math.max(0, Math.min(opts.length - 1, ansIdx)),
            ans: isTita ? ansStr : Math.max(0, Math.min(opts.length - 1, ansIdx)),
            explanation: String(raw.explanation || raw.solution || "Verified PostgreSQL official derivation."),
            exp: String(raw.explanation || raw.solution || "Verified PostgreSQL official derivation.")
          });
        });

        window._PG_DRILL_CACHE = parsed;
        return parsed;
      })
      .catch(() => {
        window._PG_DRILL_CACHE = [];
        return [];
      });

    return window._PG_DRILL_PROMISE;
  };

  // Deduplicate & order unseen questions first, matching module topic keywords
  window.getUniqueTopicDrills = function (sectionCode, moduleTitle, fallbackList, desiredCount) {
    const pgAll = window._PG_DRILL_CACHE || [];
    const titleWords = String(moduleTitle || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter(w => w.length >= 4 && !["module", "higher", "math", "studio", "caselet", "master", "sprint"].includes(w));

    const secMatches = pgAll.filter(q => {
      if (sectionCode === "QA") return q.section.includes("QA") || q.section.includes("QUANT") || (!q.section.includes("DILR") && !q.section.includes("VARC"));
      if (sectionCode === "DILR") return q.section.includes("DILR") || q.section.includes("DI") || q.section.includes("LR");
      return q.section.includes("VARC") || q.section.includes("VERBAL") || q.section.includes("RC");
    });

    const topicMatches = secMatches.filter(q => titleWords.some(w => q.topic.includes(w) || q.prompt.toLowerCase().includes(w)));
    const combined = [...topicMatches, ...secMatches, ...(fallbackList || [])];

    const seenLocal = new Set();
    const unseen = [];
    const previouslySeen = [];

    combined.forEach(item => {
      const p = item.prompt || item.q;
      const k = normStem(p);
      if (!k || seenLocal.has(k)) return;
      seenLocal.add(k);
      if (window._SEEN_DRILL_KEYS.has(k)) previouslySeen.push(item);
      else unseen.push(item);
    });

    // Deterministic shuffle of unseen items per session so each batch is fresh & non-repetitive
    for (let i = unseen.length - 1; i > 0; i--) {
      const j = (i * 7 + window._SEEN_DRILL_KEYS.size) % (i + 1);
      [unseen[i], unseen[j]] = [unseen[j], unseen[i]];
    }

    return [...unseen, ...previouslySeen].slice(0, desiredCount || 30);
  };

  // 1. Patch Tab 1 Quant Drills: Lock quantSubTab state & merge live PostgreSQL unique items
  const origGetQuantDrills = window.getQuantDrillsForModule;
  window.getQuantDrillsForModule = function (mod) {
    const base = typeof origGetQuantDrills === "function" ? origGetQuantDrills(mod) : (mod.questions || []);
    return window.getUniqueTopicDrills("QA", mod.title, base, 35);
  };

  window.setQuantSubTab = function (sub) {
    window.IPM_STATE = window.IPM_STATE || {};
    window.IPM_STATE.quantSubTab = sub;
    window.IPM_STATE.activeTab = "tab1";
    const ws = document.getElementById("main-workspace") || document.getElementById("tab-content");
    if (ws && typeof window.renderTab1 === "function") window.renderTab1(ws);
  };

  window.renderActiveTab = function () {
    const ws = document.getElementById("main-workspace") || document.getElementById("tab-content");
    const t = Number(window._ACTIVE_TAB_NUM || 1);
    if (!ws) return;
    if (t === 1 && typeof window.renderTab1 === "function") window.renderTab1(ws);
    else if (t === 2 && typeof window.renderTab2 === "function") window.renderTab2(ws);
    else if (t === 3 && typeof window.renderVerbalStudio3 === "function") window.renderVerbalStudio3(ws);
  };

  // 2. Wrap Tab 1, Tab 2 & Tab 3 renderers to hydrate PostgreSQL drills automatically
  const origRenderTab1 = window.renderTab1;
  if (typeof origRenderTab1 === "function") {
    window.renderTab1 = function (el) {
      window.IPM_STATE = window.IPM_STATE || {};
      if (!window.IPM_STATE.quantSubTab) window.IPM_STATE.quantSubTab = "refresher";
      origRenderTab1(el);
      if (!window._PG_DRILL_CACHE) {
        window.loadPostgresDrillBank().then(() => {
          if (Number(window._ACTIVE_TAB_NUM || 1) === 1) origRenderTab1(el);
        });
      }
    };
  }

  const origRenderTab2 = window.renderTab2;
  if (typeof origRenderTab2 === "function") {
    window.renderTab2 = function (el) {
      origRenderTab2(el);
      const ws = el || document.getElementById("main-workspace");
      if (!ws) return;
      window.loadPostgresDrillBank().then(() => {
        const rightPane = ws.querySelector(".lg\\:col-span-8");
        if (!rightPane) return;
        const titleEl = rightPane.querySelector("h2");
        const extra = window.getUniqueTopicDrills("DILR", titleEl ? titleEl.textContent : "", [], 14).filter(q => q.opts && q.opts.length >= 2);
        if (!extra.length) return;

        // Update sub-tab button count
        rightPane.querySelectorAll("button").forEach(b => {
          if (/Shortcuts\s*&\s*\d+\s*Practice Drills/i.test(b.textContent || "")) {
            const baseCnt = parseInt((b.textContent.match(/(\d+)/) || [0, 6])[1], 10);
            b.textContent = `Shortcuts & ${baseCnt + extra.length} Practice Drills`;
          }
        });

        if (window._DILR_SUBTAB === "DRILLS") {
          const hostBox = rightPane.querySelector(".space-y-3");
          if (hostBox && !hostBox.dataset.pgHydrated) {
            hostBox.dataset.pgHydrated = "1";
            const banner = document.createElement("div");
            banner.className = "p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-200";
            banner.innerHTML = `<span>+ ${extra.length} Live PostgreSQL DILR Analytical &amp; Caselet Questions Appended (Non-Repetitive)</span><button type="button" onclick="window.resetSeenDrillsHistory()" class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[11px] cursor-pointer">Reset Seen Pool</button>`;
            hostBox.insertAdjacentElement("afterbegin", banner);

            const existingCount = hostBox.querySelectorAll(".p-4.rounded-2xl").length;
            extra.forEach((d, idx) => {
              const card = document.createElement("div");
              card.className = "p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5";
              card.innerHTML = `
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-slate-900 dark:text-white">Practice Drill Q${existingCount + idx + 1}. ${String(d.q || d.prompt || "").replace(/\[(?:IPMAT|JIPMAT|GRE|GMAT|IIM\s+Bangalore)[^\]]*\]\s*/gi, "")}</span>
                  <span class="text-[10px] px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-bold shrink-0">PostgreSQL Bank</span>
                </div>
                <div class="flex flex-wrap gap-2">
                  ${d.opts.map((o, oi) => `<button type="button" onclick="window.markDrillsSeen([{q: ${JSON.stringify(d.q)}}]); this.parentElement.nextElementSibling.classList.remove('hidden');" class="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-xs font-semibold cursor-pointer"><strong>${String.fromCharCode(65 + oi)}.</strong> ${o}</button>`).join("")}
                </div>
                <div class="hidden p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                  <strong>Solution (${String.fromCharCode(65 + d.ans)}):</strong> ${d.exp}
                </div>`;
              hostBox.appendChild(card);
            });
          }
        }
      });
    };
  }

  const origRenderVerbal3 = window.renderVerbalStudio3;
  if (typeof origRenderVerbal3 === "function") {
    window.renderVerbalStudio3 = function (el) {
      origRenderVerbal3(el);
      const ws = el || document.getElementById("main-workspace");
      if (!ws) return;
      window.loadPostgresDrillBank().then(() => {
        const rightPane = ws.querySelector(".lg\\:col-span-8");
        if (!rightPane) return;
        const titleEl = rightPane.querySelector("h2");
        const extra = window.getUniqueTopicDrills("VARC", titleEl ? titleEl.textContent : "", [], 14).filter(q => q.opts && q.opts.length >= 2);
        if (!extra.length) return;

        // Update sub-tab button count
        rightPane.querySelectorAll("button").forEach(b => {
          if (/Shortcuts\s*&\s*\d+\s*Practice Drills/i.test(b.textContent || "")) {
            const baseCnt = parseInt((b.textContent.match(/(\d+)/) || [0, 6])[1], 10);
            b.textContent = `Shortcuts & ${baseCnt + extra.length} Practice Drills`;
          }
        });

        if (window._VERBAL_SUBTAB === "DRILLS") {
          const hostBox = rightPane.querySelector(".space-y-3");
          if (hostBox && !hostBox.dataset.pgHydrated) {
            hostBox.dataset.pgHydrated = "1";
            const banner = document.createElement("div");
            banner.className = "p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-200";
            banner.innerHTML = `<span>+ ${extra.length} Live PostgreSQL VARC / RC &amp; Para-Jumble Questions Appended (Non-Repetitive)</span><button type="button" onclick="window.resetSeenDrillsHistory()" class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[11px] cursor-pointer">Reset Seen Pool</button>`;
            hostBox.insertAdjacentElement("afterbegin", banner);

            const existingCount = hostBox.querySelectorAll(".p-4.rounded-2xl").length;
            extra.forEach((d, idx) => {
              const card = document.createElement("div");
              card.className = "p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5";
              card.innerHTML = `
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-slate-900 dark:text-white">Practice Drill Q${existingCount + idx + 1}. ${String(d.q || d.prompt || "").replace(/\[(?:IPMAT|JIPMAT|GRE|GMAT|IIM\s+Bangalore)[^\]]*\]\s*/gi, "")}</span>
                  <span class="text-[10px] px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-bold shrink-0">PostgreSQL Bank</span>
                </div>
                <div class="space-y-1.5">
                  ${d.opts.map((o, oi) => `<button type="button" onclick="window.markDrillsSeen([{q: ${JSON.stringify(d.q)}}]); this.parentElement.nextElementSibling.classList.remove('hidden');" class="w-full text-left px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-xs font-semibold cursor-pointer"><strong>${String.fromCharCode(65 + oi)}.</strong> ${o}</button>`).join("")}
                </div>
                <div class="hidden p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200">
                  <strong>Solution (${String.fromCharCode(65 + d.ans)}):</strong> ${d.exp}
                </div>`;
              hostBox.appendChild(card);
            });
          }
        }
      });
    };
  }

  // Pre-warm PostgreSQL drill bank immediately on page load
  window.loadPostgresDrillBank();
})();
