window.switchTab = function (tabId) {
  window.IPM_STATE.activeTab = tabId;
  document.querySelectorAll("[data-tab-btn]").forEach(btn => {
    const active = btn.getAttribute("data-tab-btn") === tabId;
    btn.className = active
      ? "px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow"
      : "px-3.5 py-2 rounded-xl bg-slate-900 text-slate-300 hover:bg-slate-800 text-xs font-semibold border border-slate-800";
  });
  window.renderActiveTab();
};

window.renderActiveTab = function () {
  const el = document.getElementById("tab-content");
  if (!el) return;
  const tab = window.IPM_STATE.activeTab;
  if (tab === "tab1") window.renderTab1(el);
  else if (tab === "tab2") window.renderTab2(el);
  else if (tab === "tab3") window.renderTab3(el);
  else if (tab === "tab4") window.renderTab4(el);
  else if (tab === "tab5") window.renderTab5(el);
  else if (tab === "tab6") window.renderScoreForecaster6(el);
  else if (tab === "tab7") window.renderTab7(el);
  else if (tab === "tab8") window.renderTab8(el);
  else if (tab === "tab9") window.renderTab9(el);
};

document.addEventListener("DOMContentLoaded", () => {
  window.renderExamSwitcher();
  window.switchTab("tab1");
});
// RESILIENT_TAB_ROUTER: Guarantees Tabs 1..6 always switch & render cleanly
(function () {
  const origSwitch = window.switchTab;
  window.switchTab = function (tabId) {
    try {
      if (typeof origSwitch === "function") origSwitch(tabId);
    } catch (err) {
      console.error("Tab switch error recovered:", tabId, err);
      window.IPM_STATE = window.IPM_STATE || {};
      window.IPM_STATE.activeTab = tabId;
      document.querySelectorAll("[data-tab-btn]").forEach(btn => {
        const active = btn.getAttribute("data-tab-btn") === tabId;
        btn.className = active
          ? "px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow"
          : "px-3.5 py-2 rounded-xl bg-slate-950 text-slate-300 border border-slate-800 text-xs font-semibold hover:border-indigo-500";
      });
      const el = document.getElementById("tab-content");
      if (el && tabId === "tab3" && typeof window.renderTab3 === "function") window.renderTab3(el);
      if (el && tabId === "tab4" && typeof window.renderTab4 === "function") window.renderTab4(el);
      if (el && tabId === "tab6" && typeof window.renderTab6 === "function") window.renderTab6(el);
      if (el && tabId === "tab8" && typeof window.renderTab8 === "function") window.renderTab8(el);
    }
  };
})();

// UNIFIED_CAT_TAB_ROUTER: Ensures Tabs 1, 2, 3, 4 (tab8), 5 (tab4) & 6 (tab6) always switch cleanly
window.switchTab = function (tabId) {
  window.IPM_STATE = window.IPM_STATE || {};
  window.IPM_STATE.activeTab = tabId;

  document.querySelectorAll("[data-tab-btn]").forEach(btn => {
    const isActive = btn.getAttribute("data-tab-btn") === tabId;
    btn.className = isActive
      ? "px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow cursor-pointer"
      : "px-3.5 py-2 rounded-xl bg-slate-950 text-slate-300 border border-slate-800 text-xs font-semibold hover:border-indigo-500 cursor-pointer";
  });

  const el = document.getElementById("tab-content");
  if (!el) return;

  try {
    if (tabId === "tab1" && typeof window.renderTab1 === "function") return window.renderTab1(el);
    if (tabId === "tab2" && typeof window.renderTab2 === "function") return window.renderTab2(el);
    if (tabId === "tab3" && typeof window.renderTab3VarcVocab === "function") return window.renderTab3VarcVocab(el);
    if (tabId === "tab8" && typeof window.renderTab8 === "function") return window.renderTab8(el);
    if (tabId === "tab4" && typeof window.renderTab4 === "function") return window.renderTab4(el);
    if (tabId === "tab6" && typeof window.renderTab6 === "function") return window.renderTab6(el);
  } catch (err) {
    console.error("Error rendering tab " + tabId + ":", err);
    el.innerHTML = `<div class="p-6 rounded-2xl bg-slate-900 border border-rose-500/40 text-xs text-rose-200">Recovered tab view (${tabId}): ${err.message}</div>`;
  }
};
window.renderActiveTab = function () {
  const cur = (window.IPM_STATE && window.IPM_STATE.activeTab) || "tab1";
  window.switchTab(cur);
};

// _MODE_LOCKED_TAB6: Guarantee Tab 6 & top header readiness always track active CAT / XAT / NMAT mode
(function () {
  const origSelect = window.selectUnifiedTab;
  window.selectUnifiedTab = function (tab) {
    if (typeof origSelect === "function") origSelect(tab);
    const tNum = parseInt(String(tab).replace(/\D/g, ""), 10);
    const ws = document.getElementById("main-workspace");
    if (tNum === 6 && ws && typeof window.renderScoreForecaster6 === "function") {
      window.renderScoreForecaster6(ws);
    }
    if (typeof window.syncPreparationReadinessHeader === "function") {
      window.syncPreparationReadinessHeader();
    }
  };
})();

// Universal Independent Left & Right Scroll Enforcer across Tabs 1, 2 & 3
window.applySplitPaneScroll = function () {
  // Skip Tabs 4, 5, 6 (Mock Simulator, Trap Doctor, Forecaster)
  const activeTabBtn = Array.from(document.querySelectorAll("button")).find(b =>
    ((b.className || "").includes("bg-indigo-600") || b.classList.contains("active")) && /^[1-6]\./.test((b.textContent || "").trim())
  );
  const tabNum = activeTabBtn ? parseInt((activeTabBtn.textContent || "").trim()[0], 10) : 1;
  if (tabNum > 3) return;

  const roots = [document.getElementById("main-workspace"), document.getElementById("tab-content")].filter(Boolean);
  roots.forEach(root => {
    const candidates = root.querySelectorAll("div");
    candidates.forEach(container => {
      if (container.children.length !== 2) return;
      const cls = container.className || "";
      const isTwoColLayout =
        cls.includes("lg:grid-cols-") ||
        cls.includes("md:grid-cols-") ||
        cls.includes("lg:flex-row") ||
        cls.includes("md:flex-row");
      if (!isTwoColLayout) return;

      const left = container.children[0];
      const right = container.children[1];
      // Verify left looks like a chapter/module list and right is the study workspace
      const hasChapterHeading = (left.textContent || "").includes("MODULES") || (left.textContent || "").includes("CHAPTERS") || left.querySelectorAll("button, [onclick]").length >= 3;
      const hasStudyPanel = (right.textContent || "").includes("Refresher") || (right.textContent || "").includes("OVERVIEW") || (right.textContent || "").includes("Drills") || right.innerHTML.length > 600;
      if (hasChapterHeading && hasStudyPanel) {
        container.classList.add("split-pane-layout");
        left.classList.add("split-pane-left", "pane-scroll");
        right.classList.add("split-pane-right", "pane-scroll");
      }
    });
  });
};

document.addEventListener("click", (e) => {
  const leftCard = e.target.closest(".split-pane-left button, .split-pane-left [onclick]");
  if (leftCard) {
    setTimeout(() => {
      const rightPane = document.querySelector("#main-workspace .split-pane-right");
      if (rightPane) rightPane.scrollTop = 0;
    }, 30);
  }
});

const _splitObs = new MutationObserver(() => {
  if (typeof window.applySplitPaneScroll === "function") window.applySplitPaneScroll();
});
window.addEventListener("DOMContentLoaded", () => {
  const ws = document.getElementById("main-workspace");
  if (ws) _splitObs.observe(ws, { childList: true, subtree: true });
  setTimeout(() => window.applySplitPaneScroll(), 200);
});

// ==============================================================================
// UNIVERSAL WORKING SHUFFLE ENGINE v2 (CAT 8003, GRE 8007, JEE 8004, NEET 8005)
// ==============================================================================
(function () {
  function fisherYates(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  window.triggerWorkingDrillShuffle = async function (btnEl) {
    const origHtml = btnEl ? btnEl.innerHTML : "";
    if (btnEl) { btnEl.disabled = true; btnEl.innerHTML = "&#8635; Shuffling..."; }

    try {
      // 1. JEE / NEET Science Portals (8004 / 8005)
      if (Array.isArray(window._SCI_QUESTIONS) && window._SCI_QUESTIONS.length) {
        fisherYates(window._SCI_QUESTIONS);
        if (window._SCI_ATT) window._SCI_ATT[Number(window._SCI_MOD_IDX || 0)] = {};
        window._SCI_QIDX = 0;
        if (window._T2_ATT) window._T2_ATT[Number(window._T2_MOD_IDX || 0)] = {};
        window._T2_QIDX = 0;
        if (window._NT2_ATT) window._NT2_ATT[Number(window._NT2_MOD_IDX || 0)] = {};
        window._NT2_QIDX = 0;
        window._T3_ANS = {}; window._T3_RES = {};
        window._NT3_ANS = {}; window._NT3_RES = {};
        const t = Number(window._ACTIVE_SCI_TAB || 1);
        if (t === 1 && typeof window.renderScienceTab1 === "function") { window.renderScienceTab1(); return; }
        if (t === 2 && typeof window.renderScienceTab2 === "function") { window.renderScienceTab2(); return; }
        if (t === 3 && typeof window.renderScienceTab3 === "function") { window.renderScienceTab3(); return; }
      }

      // 2. Shuffle every global drill/question array in CAT / GRE (8003 / 8007)
      if (typeof window.QUANT_DRILL_STATE === "object") {
        window.QUANT_DRILL_STATE = {};
        window.QUANT_DRILL_IDX = 0;
      }
      Object.keys(window).forEach(k => {
        try {
          const val = window[k];
          if (Array.isArray(val) && val.length > 1 && val[0] && typeof val[0] === "object" && (val[0].prompt || val[0].q || val[0].stem || val[0].questions)) {
            fisherYates(val);
            if (Array.isArray(val[0].questions)) fisherYates(val[0].questions);
          } else if (val && typeof val === "object" && !Array.isArray(val) && /BANK|SHORTCUTS|MODULES|DRILLS/i.test(k)) {
            Object.keys(val).forEach(subK => {
              const subV = val[subK];
              if (Array.isArray(subV) && subV.length > 1) fisherYates(subV);
              else if (subV && typeof subV === "object") {
                if (Array.isArray(subV.extraDrills)) fisherYates(subV.extraDrills);
                if (Array.isArray(subV.questions)) fisherYates(subV.questions);
                if (Array.isArray(subV.drills)) fisherYates(subV.drills);
              }
            });
          }
        } catch (_) {}
      });

      // 3. If a "Reset Seen Pool" button exists (CAT Tab 2 & Tab 3), click it to fetch a fresh non-repetitive PostgreSQL batch
      const resetPoolBtn = Array.from(document.querySelectorAll("button")).find(
        b => /^Reset Seen Pool$/i.test((b.textContent || "").trim())
      );
      if (resetPoolBtn) {
        resetPoolBtn.click();
        return;
      }

      // 4. Re-render active CAT/GRE tab so shuffled Question 1 displays immediately
      const activeNav = Array.from(document.querySelectorAll("button")).find(b =>
        /^[1-3]\.\s+/.test((b.textContent || "").trim()) &&
        (b.className.includes("bg-indigo-600") || b.className.includes("bg-emerald-600"))
      );
      if (activeNav) {
        activeNav.click();
      } else if (typeof window.renderActiveTab === "function") {
        window.renderActiveTab();
      }
    } finally {
      setTimeout(() => {
        if (btnEl && document.body.contains(btnEl)) {
          btnEl.disabled = false;
          btnEl.innerHTML = origHtml || "&#128256; Shuffle Fresh Set";
        }
      }, 250);
    }
  };

  function injectShuffleControls() {
    // A. Next to "View All XX" (CAT & GRE Tab 1)
    document.querySelectorAll("button").forEach(btn => {
      if (btn.dataset.v2Shuffle) return;
      const txt = (btn.textContent || "").trim();

      if (/^View All\s+\d+/i.test(txt) && btn.parentElement) {
        btn.dataset.v2Shuffle = "1";
        // Remove any stale old shuffle button next to it
        Array.from(btn.parentElement.querySelectorAll("button")).forEach(oldB => {
          if (/Shuffle Fresh Set/i.test(oldB.textContent || "")) oldB.remove();
        });
        const s = document.createElement("button");
        s.type = "button";
        s.onclick = (e) => { e.stopPropagation(); window.triggerWorkingDrillShuffle(s); };
        s.className = "px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold cursor-pointer shadow-sm";
        s.innerHTML = "&#128256; Shuffle Fresh Set";
        btn.parentElement.appendChild(s);
      }

      // B. Right beside "Reset Seen Pool" (CAT Tab 2 & Tab 3)
      if (/^Reset Seen Pool$/i.test(txt) && btn.parentElement) {
        btn.dataset.v2Shuffle = "1";
        const s = document.createElement("button");
        s.type = "button";
        s.onclick = (e) => { e.stopPropagation(); window.triggerWorkingDrillShuffle(s); };
        s.className = "px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer shadow-sm mr-2";
        s.innerHTML = "&#128256; Shuffle Fresh Set";
        btn.parentElement.insertBefore(s, btn);
      }

      // C. Right beside "Reset Studio" (JEE & NEET Tab 3)
      if (/^Reset Studio$/i.test(txt) && btn.parentElement) {
        btn.dataset.v2Shuffle = "1";
        const s = document.createElement("button");
        s.type = "button";
        s.onclick = (e) => { e.stopPropagation(); window.triggerWorkingDrillShuffle(s); };
        s.className = "px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold cursor-pointer shadow-sm";
        s.innerHTML = "&#128256; Shuffle Fresh Set";
        btn.parentElement.insertBefore(s, btn);
      }
    });

    // D. Inside "Attempted: X/Y • Correct: Z" row (JEE & NEET Tab 1 & Tab 2)
    document.querySelectorAll("div").forEach(div => {
      if (div.dataset.v2Shuffle) return;
      const txt = (div.textContent || "").trim();
      if (div.children.length <= 2 && /^Attempted:\s*\d+\/\d+/.test(txt)) {
        div.dataset.v2Shuffle = "1";
        const s = document.createElement("button");
        s.type = "button";
        s.onclick = (e) => { e.stopPropagation(); window.triggerWorkingDrillShuffle(s); };
        s.className = "ml-2 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-extrabold cursor-pointer shadow-sm";
        s.innerHTML = "&#128256; Shuffle Fresh Set";
        div.appendChild(s);
      }
    });
  }

  setInterval(injectShuffleControls, 300);
})();


// ==============================================================================
// CAT TAB 1 LIVE DB BRIDGE + UNIVERSAL SHUFFLE ENGINE (v3)
// ==============================================================================
(function () {
  window._CAT_LIVE_QA = window._CAT_LIVE_QA || [];

  async function fetchLiveCatQa(forceShuffle) {
    try {
      const res = await fetch("/api/questions?section=QUANT_CORE&limit=60&ts=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const rows = Array.isArray(data.questions) ? data.questions : [];
        if (rows.length) {
          for (let i = rows.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [rows[i], rows[j]] = [rows[j], rows[i]];
          }
          window._CAT_LIVE_QA = rows.slice(0, 10).map((q, idx) => ({
            id: q.id || ("PG-QA-" + idx + "-" + Date.now()),
            type: (!Array.isArray(q.options) || q.options.length === 0) ? "SA_NUMERIC" : "MCQ",
            prompt: "[Live DB] " + q.prompt,
            options: q.options || [],
            answer: q.answer,
            explanation: q.explanation || "Verified database solution."
          }));
          if (forceShuffle && typeof window.renderActiveTab === "function") {
            window.QUANT_DRILL_STATE = {};
            window.QUANT_DRILL_IDX = 0;
            window.renderActiveTab();
          }
        }
      }
    } catch (_) {}
  }

  fetchLiveCatQa(false);

  // Wrap getQuantDrillsForModule so Tab 1 QA always appends live DB questions
  const origGetDrills = window.getQuantDrillsForModule;
  if (typeof origGetDrills === "function" && !origGetDrills._pgWrapped) {
    window.getQuantDrillsForModule = function (mod) {
      const base = origGetDrills.apply(this, arguments) || [];
      return base.concat(window._CAT_LIVE_QA || []);
    };
    window.getQuantDrillsForModule._pgWrapped = true;
  }

  window.shuffleCatAllTabs = async function (btn) {
    const oldTxt = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.innerHTML = "&#8635; Fetching Fresh DB Set..."; }
    try {
      const resetBtn = Array.from(document.querySelectorAll("button")).find(
        b => /^Reset Seen Pool$/i.test((b.textContent || "").trim())
      );
      if (resetBtn) {
        resetBtn.click();
      } else {
        await fetchLiveCatQa(true);
      }
    } finally {
      setTimeout(() => {
        if (btn && document.body.contains(btn)) {
          btn.disabled = false;
          btn.innerHTML = oldTxt || "&#128256; Shuffle Fresh Set";
        }
      }, 300);
    }
  };

  function mountCatShuffleButtons() {
    document.querySelectorAll("button").forEach(btn => {
      if (btn.dataset.catShuffleV3) return;
      const t = (btn.textContent || "").trim();
      if (/^View All\s+\d+/i.test(t) && btn.parentElement) {
        btn.dataset.catShuffleV3 = "1";
        const b = document.createElement("button");
        b.type = "button";
        b.onclick = (e) => { e.stopPropagation(); window.shuffleCatAllTabs(b); };
        b.className = "px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold cursor-pointer shadow-sm";
        b.innerHTML = "&#128256; Shuffle Fresh Set";
        btn.parentElement.appendChild(b);
      }
      if (/^Reset Seen Pool$/i.test(t) && btn.parentElement) {
        btn.dataset.catShuffleV3 = "1";
        const b = document.createElement("button");
        b.type = "button";
        b.onclick = (e) => { e.stopPropagation(); window.shuffleCatAllTabs(b); };
        b.className = "px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer shadow-sm mr-2";
        b.innerHTML = "&#128256; Shuffle Fresh Set";
        btn.parentElement.insertBefore(b, btn);
      }
    });
  }

  setInterval(mountCatShuffleButtons, 300);
})();
