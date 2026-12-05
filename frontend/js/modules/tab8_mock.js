window.buildLocalCatFallbackMock = function () {
  const pool = (window.IPM_TAGGED_MOCK_QUESTIONS || []).map(q => ({
    ...q,
    q_type: q.q_type || ((!q.options || q.options.length === 0) ? "SA_NUMERIC" : "MCQ")
  }));
  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
  const pt = window.MOCK_PAPER_TYPE || "FULL_DIAGNOSTIC";
  const allowTita = window.MOCK_INCLUDE_NCERT !== false;
  
  function _trueCatSection(q) {
    const raw = `${q.topic || ""} ${q.subtopic || ""} ${q.prompt || q.question || q.q || ""}`.toLowerCase();
    // 1. Strict Quant check FIRST (catches pipelines, clocks, profit/discount, algebra, geometry, matrices)
    if (/\b(automated pipelines|working together at constant rates|acute angle.*clock|hour hand and the minute hand|marks his goods|cost price|net profit percentage|matrix|invertible|det\(|adj\(|compound interest|simple interest|probability|bag a|minimum value|salary|cloth|population|election|ratio|alloy|pasture|proportional|alcohol|trains|pipes|cistern|cyclist|workers|remainder|equation|integer|algebra|geometry|logarithm|permutation|combination)\b/i.test(raw)) return "QUANT_CORE";
    // 2. Strict VARC check (catches idioms, word pairs, syllogisms, passages, RC, summaries)
    if (/\b(idiom|burn the midnight oil|synonym|antonym|vocabulary|word pair|completes the sentence|grammatically correct|para[-\s]?jumble|odd one out|summary prompt|passage:|reading comprehension|critical reasoning|inference \(\d+\)|syllogism|all laptops are devices|conclusions:\s*i\.)\b/i.test(raw)) return "VARC";
    // 3. Strict DILR check
    if (/\b(dilr|data interpretation|logical reasoning|caselet|round-robin|scheduling|box-plot|grid data|data table|arrangement|venn|set \d+\s*q\d+|bar graph|pie chart|line graph|analysts.*from mumbai|market share|revenue grows|fractions is the largest|is integer x\s*>\s*0|senior debt)\b/i.test(raw)) return "DILR";
    return String(q.section || "QUANT_CORE").toUpperCase();
  }

  const filtered = allowTita ? pool : pool.filter(q => q.q_type === "MCQ");
  if (pt === "QUANT_SPRINT") return shuffle(filtered.filter(q => _trueCatSection(q) === "QUANT_CORE")).slice(0, 22);
  if (pt === "DILR_SPRINT") return shuffle(filtered.filter(q => _trueCatSection(q) === "DILR")).slice(0, 20);
  if (pt === "VARC_SPRINT") return shuffle(filtered.filter(q => _trueCatSection(q) === "VARC")).slice(0, 24);
  if (pt === "NCERT_HIGHER_MATH_SPRINT") return shuffle(filtered).slice(0, 25);
  return [
    ...shuffle(filtered.filter(q => _trueCatSection(q) === "VARC")).slice(0, 24),
    ...shuffle(filtered.filter(q => _trueCatSection(q) === "DILR")).slice(0, 20),
    ...shuffle(filtered.filter(q => _trueCatSection(q) === "QUANT_CORE")).slice(0, 22)
  ];
};
window.MOCK_ANSWERS = {};
window.MOCK_SUBMITTED = false;
window.MOCK_PAPER_TYPE = "FULL_DIAGNOSTIC";
window.MOCK_INCLUDE_NCERT = true;
window.MOCK_QUESTIONS_CACHE = [];
window.MOCK_HISTORY_CODES = JSON.parse(localStorage.getItem("ipm_attempted_q_codes") || "[]");
window.MOCK_DB_INFO = null;
window.MOCK_LOADING = false;
window.MOCK_ACTIVE_SESSION = false;
window.MOCK_ERROR_MSG = "";
window.MOCK_TIMER_SECONDS = null;
window.MOCK_TIMER_INTERVAL = null;

window.fetchNewRandomMock = async function () {
  if (window.MOCK_LOADING) return;
  window.MOCK_LOADING = true;
  window.MOCK_ERROR_MSG = "";
  window.renderActiveTab();

  try {
    const res = await fetch("/api/mock/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        exam_mode: window.IPM_STATE.activeModeId,
        paper_type: window.MOCK_PAPER_TYPE,
        include_ncert: window.MOCK_INCLUDE_NCERT,
        exclude_codes: window.MOCK_HISTORY_CODES.slice(-180)
      })
    });
    const data = await res.json();
    if (data.error) window.MOCK_ERROR_MSG = data.error;
    if (Array.isArray(data.questions) && data.questions.length > 0) {
      window.MOCK_QUESTIONS_CACHE = data.questions;
      window.MOCK_DB_INFO = data.db || null;
    } else {
      window.MOCK_QUESTIONS_CACHE = window.buildLocalCatFallbackMock();
    }
  } catch (e) {
    window.MOCK_ERROR_MSG = e.message;
    window.MOCK_QUESTIONS_CACHE = window.buildLocalCatFallbackMock();
  } finally {
    window.MOCK_LOADING = false;
    window.MOCK_ACTIVE_SESSION = true;
    window.MOCK_ANSWERS = {};
    window.MOCK_SUBMITTED = false;
    const mins = window.MOCK_PAPER_TYPE === "FULL_DIAGNOSTIC" ? 120 : 40;
    window.startMockTimer(mins);
    window.renderActiveTab();
  }
};

window.startMockTimer = function (minutes) {
  if (window.MOCK_TIMER_INTERVAL) clearInterval(window.MOCK_TIMER_INTERVAL);
  window.MOCK_TIMER_SECONDS = minutes * 60;
  window.MOCK_TIMER_INTERVAL = setInterval(() => {
    if (window.MOCK_SUBMITTED || !window.MOCK_ACTIVE_SESSION) {
      clearInterval(window.MOCK_TIMER_INTERVAL);
      return;
    }
    window.MOCK_TIMER_SECONDS--;
    const disp = document.getElementById("mock-countdown-clock");
    if (disp) {
      const m = Math.floor(window.MOCK_TIMER_SECONDS / 60);
      const s = window.MOCK_TIMER_SECONDS % 60;
      disp.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    if (window.MOCK_TIMER_SECONDS <= 0) {
      clearInterval(window.MOCK_TIMER_INTERVAL);
      window.scoreMock();
    }
  }, 1000);
};

window.exitMockWithoutSubmission = function () {
  if (window.MOCK_TIMER_INTERVAL) {
    clearInterval(window.MOCK_TIMER_INTERVAL);
    window.MOCK_TIMER_INTERVAL = null;
  }
  window.MOCK_ACTIVE_SESSION = false;
  window.MOCK_ANSWERS = {};
  window.MOCK_SUBMITTED = false;
  window.MOCK_QUESTIONS_CACHE = [];
  window.MOCK_TIMER_SECONDS = null;
  window.renderActiveTab();
};

window.selectMockPaper = function (pid) {
  window.MOCK_PAPER_TYPE = pid;
  if (window.MOCK_ACTIVE_SESSION) {
    window.fetchNewRandomMock();
  } else {
    window.renderActiveTab();
  }
};

window.toggleMockNcert = function (flag) {
  window.MOCK_INCLUDE_NCERT = flag;
  if (window.MOCK_ACTIVE_SESSION) {
    window.fetchNewRandomMock();
  } else {
    window.renderActiveTab();
  }
};

window.renderTab8 = function (el) {
  const mode = window.getActiveMode();
  const papers = [
    { id: "FULL_DIAGNOSTIC", label: "Full 66-Q GOALisB 198 CAT Exam Simulator Mock (120m)", mins: 120, qs: 66 },
    { id: "QUANT_SPRINT", label: "CAT QA 22-Q Sectional Sprint (40m)", mins: 40, qs: 22 },
    { id: "NCERT_HIGHER_MATH_SPRINT", label: "XAT Decision Making + Quant 25-Q Sprint (40m)", mins: 40, qs: 25 },
    { id: "DILR_SPRINT", label: "CAT DILR 20-Q Caselet Sprint (40m)", mins: 40, qs: 20 },
    { id: "VARC_SPRINT", label: "CAT VARC 24-Q RC & TITA Sprint (40m)", mins: 40, qs: 24 }
  ];
  const selectedPaper = papers.find(p => p.id === window.MOCK_PAPER_TYPE) || papers[0];

  // STATE 1: MOCK LOBBY (Nothing starts until user explicitly clicks Start Full CAT Mock)
  if (!window.MOCK_ACTIVE_SESSION && !window.MOCK_LOADING) {
    el.innerHTML = `
      <div class="max-w-4xl mx-auto my-4 bg-slate-900/95 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold uppercase">
              PostgreSQL Non-Repeating Mock Lobby
            </span>
            <h2 class="text-xl font-bold text-white mt-1.5">Configure Timed Mock — ${mode.label}</h2>
            <p class="text-xs text-slate-400 mt-0.5">
              Timer & question generation will <strong>not</strong> start until you click <strong>Start Full CAT Mock</strong> below.
            </p>
          </div>
          <div class="text-right text-xs text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5">
            <div>260+ DB Pool • Unseen Tracked: <strong class="text-emerald-300">${window.MOCK_HISTORY_CODES.length} Qs</strong></div>
            <div>Marking: <strong>MCQ +${mode.marking.mcqCorrect}/${mode.marking.mcqWrong}</strong> | <strong>TITA +${mode.marking.saCorrect}/${mode.marking.saWrong}</strong></div>
          </div>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-bold text-slate-300 uppercase tracking-wide">1. Choose Paper Format</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${papers.map(p => `
              <button type="button" onclick="window.selectMockPaper('${p.id}')"
                class="text-left p-3.5 rounded-xl border text-xs transition ${
                  window.MOCK_PAPER_TYPE === p.id
                    ? "bg-indigo-600/25 border-indigo-400 text-white font-bold shadow"
                    : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                }">
                <div class="flex items-center justify-between">
                  <span>${p.label}</span>
                  <span class="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-mono">${p.mins}m</span>
                </div>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-800">
          <label class="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
            <input type="checkbox" ${window.MOCK_INCLUDE_NCERT ? "checked" : ""} onchange="window.toggleMockNcert(this.checked)">
            <span>Include TITA Non-MCQ Integer & Parajumble Questions (+3 / 0)</span>
          </label>

          <button type="button" onclick="window.fetchNewRandomMock()"
            class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs md:text-sm font-extrabold text-white shadow-lg cursor-pointer">
            &#9654; Start Full CAT Mock (${selectedPaper.qs} Qs &bull; ${selectedPaper.mins} Mins)
          </button>
        </div>
      </div>
    `;
    return;
  }

  // STATE 2: ACTIVE TIMED MOCK SESSION
  const questions = window.MOCK_QUESTIONS_CACHE;
  const minsLeft = Math.floor(Math.max(0, window.MOCK_TIMER_SECONDS || 0) / 60);
  const secsLeft = Math.max(0, window.MOCK_TIMER_SECONDS || 0) % 60;
  const answeredCount = questions.filter(q => window.MOCK_ANSWERS[q.id] !== undefined && String(window.MOCK_ANSWERS[q.id]).trim() !== "").length;

  el.innerHTML = `
    <div class="space-y-4">
      <div class="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 space-y-3 sticky top-28 z-20 shadow-lg">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-base font-bold text-white">Randomized DB Mock Engine — ${mode.label} (${questions.length} Qs)</h2>
              ${window.MOCK_DB_INFO ? `<span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">${window.MOCK_DB_INFO.engine} &bull; ${window.MOCK_DB_INFO.total_questions} Qs Pool</span>` : ""}
            </div>
            <p class="text-[11px] text-slate-400">
              Answered: <strong>${answeredCount}/${questions.length}</strong> &bull;
              260+ DB Pool • Unseen Tracked: <strong>${window.MOCK_HISTORY_CODES.length} Qs</strong> &bull;
              MCQ: <strong>+${mode.marking.mcqCorrect}/${mode.marking.mcqWrong}</strong> | SA: <strong>+${mode.marking.saCorrect}/${mode.marking.saWrong}</strong>
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/40 font-mono text-sm font-bold text-amber-300">
              &#9201; <span id="mock-countdown-clock">${String(minsLeft).padStart(2, "0")}:${String(secsLeft).padStart(2, "0")}</span>
            </div>
            <button type="button" onclick="window.fetchNewRandomMock()" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow cursor-pointer">
              ${window.MOCK_LOADING ? "Generating..." : "&#127922; New Random Set"}
            </button>
            <button type="button" onclick="window.scoreMock()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer">
              Submit & Grade
            </button>
            <button type="button" onclick="window.exitMockWithoutSubmission()" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer">
              Exit without Submission
            </button>
          </div>
        </div>

        ${window.MOCK_ERROR_MSG ? `<div class="p-2 rounded-lg bg-rose-950/60 border border-rose-500/40 text-[11px] text-rose-200">DB Notice: ${window.MOCK_ERROR_MSG}</div>` : ""}
      </div>

      <div id="mock-score-banner" class="hidden bg-indigo-950/80 border border-indigo-500 rounded-2xl p-4 text-sm text-white"></div>

      <div class="space-y-4">
        ${questions.map((q, idx) => `
          <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-indigo-400">Question ${idx + 1} of ${questions.length} &bull; ${q.section || "QUANT"} (${q.topic || ""})</span>
              <div class="flex gap-1.5">
                ${q.source_tag === "CLASS_10_11_12_IMPORT" ? `<span class="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold">Class 10/11/12 Bank</span>` : ""}
                <span class="text-[11px] px-2.5 py-0.5 rounded font-semibold ${
                  q.type === "SA_NUMERIC" ? "bg-amber-500/20 text-amber-300" : "bg-sky-500/20 text-sky-300"
                }">${q.type === "SA_NUMERIC" ? "Short Answer (Zero Negative)" : "MCQ (+3 / -1)"}</span>
              </div>
            </div>
            <p class="text-xs md:text-sm text-slate-100 whitespace-pre-line leading-relaxed">${String(q.prompt || q.q || "").replace(/\[(?:IPMAT|JIPMAT|GRE|GMAT|IIM\s+Bangalore)[^\]]*\]\s*/gi, "")}</p>

            ${
              q.type === "SA_NUMERIC"
                ? `<div class="max-w-xs space-y-2">
                     <input id="sa-input-${q.id}" type="text" placeholder="Type exact numerical answer..." value="${window.MOCK_ANSWERS[q.id] || ""}"
                       oninput="window.MOCK_ANSWERS['${q.id}'] = this.value"
                       class="w-full rounded-xl bg-slate-950 border border-amber-500/50 p-2.5 text-sm font-mono text-amber-300">
                     <div class="grid grid-cols-5 gap-1">
                       ${["1","2","3","4","5","6","7","8","9","0","-",".","CLR"].map(k => `
                         <button type="button" onclick="window.pressSaKey('${q.id}', '${k}')"
                           class="py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-200 border border-slate-700">${k}</button>
                       `).join("")}
                     </div>
                   </div>`
                : `<div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                    ${(q.options || []).map((opt, oi) => {
                      const picked = window.MOCK_ANSWERS[q.id] === oi;
                      return `<button type="button" onclick="window.pickMcq('${q.id}', ${oi})"
                        class="text-left p-3 rounded-xl border text-xs transition ${
                          picked
                            ? "bg-indigo-600/30 border-indigo-400 text-white font-semibold"
                            : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                        }">
                        <span class="font-bold mr-2">${String.fromCharCode(65 + oi)}.</span> ${opt}
                      </button>`;
                    }).join("")}
                   </div>`
            }

            <div id="exp-${q.id}" class="${window.MOCK_SUBMITTED ? "" : "hidden"} p-3 rounded-xl bg-slate-950 border border-emerald-700/40 text-xs text-emerald-200">
              <strong>Solution:</strong> ${q.explanation}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
};

window.pressSaKey = function (qid, key) {
  const cur = String(window.MOCK_ANSWERS[qid] || "");
  window.MOCK_ANSWERS[qid] = key === "CLR" ? "" : cur + key;
  const inp = document.getElementById("sa-input-" + qid);
  if (inp) inp.value = window.MOCK_ANSWERS[qid];
};
window.pickMcq = function (qid, optIdx) { window.MOCK_ANSWERS[qid] = optIdx; window.renderActiveTab(); };

window.scoreMock = async function () {
  if (window.MOCK_TIMER_INTERVAL) clearInterval(window.MOCK_TIMER_INTERVAL);
  const mode = window.getActiveMode();
  const questions = window.MOCK_QUESTIONS_CACHE;
  let total = 0, maxScore = 0, correct = 0, wrong = 0, unattempted = 0;

  questions.forEach(q => {
    const ans = window.MOCK_ANSWERS[q.id];
    if (q.type === "SA_NUMERIC") {
      maxScore += mode.marking.saCorrect;
      if (ans === undefined || String(ans).trim() === "") unattempted++;
      else if (String(ans).trim() === String(q.answer).trim()) { total += mode.marking.saCorrect; correct++; }
      else { total += mode.marking.saWrong; wrong++; }
    } else {
      maxScore += mode.marking.mcqCorrect;
      if (ans === undefined) unattempted++;
      else if (ans === q.answer) { total += mode.marking.mcqCorrect; correct++; }
      else { total += mode.marking.mcqWrong; wrong++; }
    }
  });

  const usedCodes = questions.map(q => q.id);
  window.MOCK_HISTORY_CODES = Array.from(new Set([...window.MOCK_HISTORY_CODES, ...usedCodes]));
  localStorage.setItem("ipm_attempted_q_codes", JSON.stringify(window.MOCK_HISTORY_CODES));

  const acc = (correct + wrong) ? Math.round((correct / (correct + wrong)) * 100) : 0;
  try {
    await fetch("/api/mock/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: localStorage.getItem("ipm_auth_token") || null,
        exam_track: mode.label,
        paper_type: window.MOCK_PAPER_TYPE,
        score: total,
        max_score: maxScore,
        accuracy_pct: acc,
        attempted_q_codes: usedCodes
      })
    });
  } catch (e) {}

  window.MOCK_SUBMITTED = true;
  window.renderActiveTab();
  const banner = document.getElementById("mock-score-banner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <strong>Final Mock Score: ${total} / ${maxScore}</strong> &nbsp;|&nbsp;
      Accuracy: <span class="text-amber-300 font-bold">${acc}%</span> &nbsp;|&nbsp;
      Correct: <span class="text-emerald-300 font-bold">${correct}</span> &nbsp;|&nbsp;
      Wrong: <span class="text-rose-300 font-bold">${wrong}</span> &nbsp;|&nbsp;
      Skipped: <span class="text-slate-300">${unattempted}</span>
    `;
  }
};

// ==============================================================================
// DOWNLOAD & EXPORT ENGINE (CSV HISTORY LEDGER + SCORECARD & SOLUTIONS EXPORT)
// ==============================================================================
window.downloadMockHistoryCsv = function () {
  const attempts = (typeof window.getLocalMockHistory === "function") ? window.getLocalMockHistory() : [];
  if (!attempts.length) {
    alert("No mock attempts logged yet. Submit a mock first to export your ledger.");
    return;
  }
  const headers = ["Attempt_No", "Date_Time", "Exam_Track", "Paper_Format", "Net_Score", "Max_Score", "Accuracy_Pct", "Correct", "Wrong", "Unattempted"];
  const rows = attempts.map((a, i) => [
    attempts.length - i,
    `"${String(a.timestamp || "").replace(/"/g, '""')}"`,
    `"${String(a.examTrack || "").replace(/"/g, '""')}"`,
    `"${String(a.paperType || "").replace(/"/g, '""')}"`,
    a.score,
    a.maxScore,
    a.accuracyPct,
    a.correct,
    a.wrong,
    a.unattempted
  ].join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `GOALisB_Mock_History_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

window.downloadActiveMockSolutionsCsv = function () {
  const qs = window.MOCK_QUESTIONS_CACHE || window.IPM_TAGGED_MOCK_QUESTIONS || [];
  if (!qs.length) {
    alert("Start or complete a mock session first to export questions and solutions.");
    return;
  }
  const headers = ["Q_No", "Question_ID", "Section", "Topic", "Prompt", "Options", "Correct_Answer", "Step_By_Step_Explanation"];
  const rows = qs.map((q, idx) => {
    const opts = Array.isArray(q.options) ? q.options : [];
    const ansText = (typeof q.answer === "number" && opts[q.answer] !== undefined)
      ? `(${String.fromCharCode(65 + q.answer)}) ${opts[q.answer]}`
      : String(q.answer ?? "");
    return [
      idx + 1,
      `"${String(q.id || "").replace(/"/g, '""')}"`,
      `"${String(q.section || "").replace(/"/g, '""')}"`,
      `"${String(q.topic || "").replace(/"/g, '""')}"`,
      `"${String(q.prompt || q.stem || "").replace(/\r?\n/g, " ").replace(/"/g, '""')}"`,
      `"${opts.map((o, oi) => `${String.fromCharCode(65 + oi)}. ${o}`).join(" | ").replace(/"/g, '""')}"`,
      `"${ansText.replace(/"/g, '""')}"`,
      `"${String(q.explanation || "").replace(/\r?\n/g, " ").replace(/"/g, '""')}"`
    ].join(",");
  });
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `GOALisB_Mock_Solutions_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Inject Export CSV & Print PDF buttons into Mock History Card and Graded Result Banner
(function attachExportButtonsObserver() {
  setInterval(() => {
    const histCard = document.getElementById("mock-history-log-card");
    if (histCard && !histCard.querySelector("#btn-export-history-csv")) {
      const resetBtn = histCard.querySelector("button[onclick*='resetAllMockLogsAndSeenPool']");
      if (resetBtn && resetBtn.parentElement) {
        const csvBtn = document.createElement("button");
        csvBtn.id = "btn-export-history-csv";
        csvBtn.type = "button";
        csvBtn.onclick = window.downloadMockHistoryCsv;
        csvBtn.className = "px-3.5 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition cursor-pointer";
        csvBtn.innerHTML = "&#8681; Export Ledger CSV";
        resetBtn.parentElement.insertBefore(csvBtn, resetBtn);
      }
    }

    const tabEl = document.getElementById("tab-content");
    if (tabEl && (window.IPM_STATE && window.IPM_STATE.activeTab === "tab8")) {
      const txt = tabEl.innerText || "";
      if (/Net Score|Submitted|Exit without Submission/i.test(txt) && !document.getElementById("btn-export-mock-sheet")) {
        const bar = document.createElement("div");
        bar.id = "btn-export-mock-sheet";
        bar.className = "mt-4 p-3.5 rounded-xl bg-slate-950 border border-indigo-500/30 flex flex-wrap items-center justify-between gap-2";
        bar.innerHTML = `
          <span class="text-xs font-semibold text-indigo-300">Offline Review &amp; Error-Log Export:</span>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="window.downloadActiveMockSolutionsCsv()" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer">
              &#8681; Download Questions &amp; Solutions (CSV)
            </button>
            <button type="button" onclick="window.print()" class="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold cursor-pointer">
              &#128424; Print / Save PDF Scorecard
            </button>
          </div>
        `;
        tabEl.insertBefore(bar, tabEl.firstChild);
      }
    }
  }, 500);
})();

// ==============================================================================
// GOALISB CAT MASTER OFFICIAL DIAGNOSTIC SCORE REPORT PDF + LATENCY TRACKING (V3)
// ==============================================================================
window.MOCK_QUESTION_LATENCIES = {};
window.MOCK_ACTIVE_QID = null;

(function trackCatPerQuestionLatency() {
  document.addEventListener("click", (e) => {
    const card = e.target && e.target.closest ? e.target.closest("[data-cat-qid]") : null;
    if (card) window.MOCK_ACTIVE_QID = card.getAttribute("data-cat-qid");
  }, true);

  setInterval(() => {
    if (!window.MOCK_ACTIVE_SESSION || window.MOCK_SUBMITTED) return;
    const qs = window.MOCK_QUESTIONS_CACHE || [];
    if (!qs.length) return;
    const qid = window.MOCK_ACTIVE_QID || qs[0].id;
    window.MOCK_QUESTION_LATENCIES[qid] = (window.MOCK_QUESTION_LATENCIES[qid] || 0) + 1;
  }, 1000);
})();

window.generateAssessmentSerialId = function (prefix) {
  const d = new Date();
  const mmddyyyy = String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + d.getFullYear();
  const num = String((JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]").length || 0) + 1).padStart(2, "0");
  const tag = (prefix || "CAT").replace(/[^A-Z0-9]/gi, "").toUpperCase() || "CAT";
  return `${tag}-STANDARD-${mmddyyyy}-#${num}`;
};

window.cleanMathText = function (str) {
  return String(str ?? "")
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/~/g, " ")
    .replace(/\\_/g, "_")
    .replace(/E_1/g, "E₁").replace(/E_2/g, "E₂").replace(/E_3/g, "E₃")
    .replace(/D_4/g, "D₄")
    .replace(/v_A/g, "vₐ").replace(/v_B/g, "vᵦ")
    .replace(/log_2/g, "log₂").replace(/log_4/g, "log₄").replace(/log_8/g, "log₈")
    .replace(/\\times/g, "×").replace(/\*/g, "×")
    .replace(/\\equiv/g, "≡").replace(/\\ge/g, "≥").replace(/\\le/g, "≤")
    .replace(/\\alpha/g, "α").replace(/\\beta/g, "β")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\^\{2\}/g, "²").replace(/\^2/g, "²")
    .replace(/\^\{3\}/g, "³").replace(/\^3/g, "³")
    .replace(/^([A-E][\.\)])\s*\1\s*/i, "$1 ")
    .replace(/\s+/g, " ")
    .trim();
};

window.resolveCandidateName = function () {
  if (window.IPM_USER && window.IPM_USER.name) return String(window.IPM_USER.name).trim();
  try {
    const u = JSON.parse(localStorage.getItem("ipm_user") || localStorage.getItem("goalisb_user") || "{}");
    if (u && u.name) return String(u.name).trim();
  } catch (e) {}
  const hdrTxt = (document.querySelector("header")?.innerText || "").replace(/Master Engine|GOALisB CAT Master/gi, "");
  const m = hdrTxt.match(/([A-Z][a-z]{1,15}\s+[A-Z][a-z]{1,15})/);
  if (m && !/Target Campuses|Dark Mode|Free Demo|Standard|Speed Track|Timed Mock/i.test(m[1])) return m[1];
  return "Student";
};

window.estimateCatPercentile = function (rawScore, maxScore) {
  const pctRatio = maxScore > 0 ? rawScore / maxScore : 0;
  if (pctRatio >= 0.52) return "99.5%ile";
  if (pctRatio >= 0.44) return "98.5%ile";
  if (pctRatio >= 0.36) return "95.0%ile";
  if (pctRatio >= 0.28) return "88.0%ile";
  if (pctRatio >= 0.20) return "75.0%ile";
  if (pctRatio >= 0.12) return "55.0%ile";
  if (pctRatio > 0) return "32.0%ile";
  return "5.0%ile";
};

window.printOfficialDiagnosticMarksheet = function () {
  const qs = window.MOCK_QUESTIONS_CACHE || [];
  if (!qs.length) {
    alert("Start and submit a mock first to generate your CAT Format Score Report.");
    return;
  }
  const serialId = window.ACTIVE_MOCK_SERIAL_ID || window.generateAssessmentSerialId("CAT");
  window.ACTIVE_MOCK_SERIAL_ID = serialId;

  const candidateName = window.resolveCandidateName();
  const dateStr = new Date().toLocaleDateString("en-GB");
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmtSec = sec => {
    const s = Math.max(0, Math.round(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}m ${String(s % 60).padStart(2, "0")}s`;
  };

  const answers = window.MOCK_ANSWERS || {};
  let correct = 0, wrong = 0, skipped = 0, netScore = 0;
  const posMark = 3, negMark = -1;

  const secMap = {
    VARC: { label: "Verbal Ability & Reading Comprehension (VARC)", scale: "-24 to 72", pattern: "24 Qs • 40 Mins (MCQ +3/-1, TITA +3/0)", score: 0, max: 0, c: 0, w: 0, u: 0 },
    DILR: { label: "Data Interpretation & Logical Reasoning (DILR)", scale: "-20 to 60", pattern: "20 Qs • 40 Mins (MCQ +3/-1, TITA +3/0)", score: 0, max: 0, c: 0, w: 0, u: 0 },
    QUANT_CORE: { label: "Quantitative Aptitude (QA)", scale: "-22 to 66", pattern: "22 Qs • 40 Mins (MCQ +3/-1, TITA +3/0)", score: 0, max: 0, c: 0, w: 0, u: 0 }
  };

  const auditRowsHtml = qs.map((q, idx) => {
    const rawSec = String(q.section || "QUANT_CORE").toUpperCase();
    const secKey = rawSec.includes("VARC") ? "VARC" : (rawSec.includes("DILR") ? "DILR" : "QUANT_CORE");
    const bucket = secMap[secKey];
    bucket.max += posMark;

    const isTita = !q.options || q.options.length === 0 || q.q_type === "SA_NUMERIC" || q.type === "SA_NUMERIC";
    const typeBadge = isTita ? "TITA (+3/0)" : "MCQ (+3/-1)";
    const userAns = answers[q.id];
    const hasAns = userAns !== undefined && String(userAns).trim() !== "";

    let statusTxt = "Unanswered";
    let isRight = false;
    let isUnans = !hasAns;
    let userDisplay = "Unanswered";

    if (hasAns) {
      if (isTita) {
        userDisplay = String(userAns).trim();
        isRight = userDisplay.toLowerCase() === String(q.answer).trim().toLowerCase();
        if (isRight) {
          correct++; netScore += posMark; bucket.score += posMark; bucket.c++;
          statusTxt = "Correct";
        } else {
          wrong++; bucket.w++;
          statusTxt = "Incorrect";
        }
      } else {
        const uIdx = Number(userAns);
        const cleanOpt = window.cleanMathText(q.options[uIdx] ?? userAns).replace(/^[A-E][\.\)]\s*/i, "");
        userDisplay = `${String.fromCharCode(65 + uIdx)}. ${cleanOpt}`;
        isRight = (uIdx === Number(q.answer));
        if (isRight) {
          correct++; netScore += posMark; bucket.score += posMark; bucket.c++;
          statusTxt = "Correct";
        } else {
          wrong++; netScore += negMark; bucket.score += negMark; bucket.w++;
          statusTxt = "Incorrect";
        }
      }
    } else {
      skipped++; bucket.u++;
    }

    const officialAns = isTita
      ? `${window.cleanMathText(q.answer)} (TITA)`
      : `${String.fromCharCode(65 + Number(q.answer))}. ${window.cleanMathText(q.options[Number(q.answer)] ?? q.answer).replace(/^[A-E][\.\)]\s*/i, "")}`;

    const badgeBg = isRight ? "#dcfce7" : (isUnans ? "#f1f5f9" : "#ffe4e6");
    const badgeCol = isRight ? "#166534" : (isUnans ? "#475569" : "#be123c");
    const badgeBorder = isRight ? "#86efac" : (isUnans ? "#cbd5e1" : "#fda4af");

    const yourBg = isRight ? "#ecfdf5" : (isUnans ? "#f8fafc" : "#fff1f2");
    const yourCol = isRight ? "#065f46" : (isUnans ? "#64748b" : "#9f1239");
    const yourBorder = isRight ? "#a7f3d0" : (isUnans ? "#e2e8f0" : "#fecdd3");

    const latSec = window.MOCK_QUESTION_LATENCIES[q.id] || 0;
    const topicLabel = `${secKey === "QUANT_CORE" ? "Quantitative Aptitude (QA)" : (secKey === "DILR" ? "DILR" : "VARC")} • ${window.cleanMathText(q.topic || typeBadge)}`;

    return `<tr>
      <td style="font-weight:800;text-align:center;color:#1e1b4b;">${idx + 1}</td>
      <td style="color:#334155;font-weight:600;">${esc(topicLabel)}<div style="font-size:7.6px;color:#6366f1;margin-top:2px;">${esc(typeBadge)}</div></td>
      <td style="line-height:1.35;">
        <div style="color:#0f172a;margin-bottom:5px;">${esc(window.cleanMathText(q.prompt || q.stem || ""))}</div>
        <div style="display:flex;flex-direction:column;gap:3px;">
          <div style="padding:3px 7px;border-radius:5px;background:${yourBg};border:1px solid ${yourBorder};color:${yourCol};font-size:8.6px;">
            <strong style="text-transform:uppercase;font-size:7.6px;letter-spacing:0.3px;">Your Answer:</strong>
            <span style="font-weight:700;margin-left:4px;">${esc(userDisplay)}</span>
          </div>
          <div style="padding:3px 7px;border-radius:5px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:8.6px;">
            <strong style="text-transform:uppercase;font-size:7.6px;letter-spacing:0.3px;">Correct Answer:</strong>
            <span style="font-weight:800;margin-left:4px;color:#047857;">${esc(officialAns)}</span>
          </div>
        </div>
      </td>
      <td style="font-weight:700;color:#312e81;text-align:center;white-space:nowrap;">${fmtSec(latSec)}</td>
      <td style="text-align:center;white-space:nowrap;">
        <span style="display:inline-block;padding:2px 7px;border-radius:999px;background:${badgeBg};border:1px solid ${badgeBorder};color:${badgeCol};font-weight:800;font-size:8.2px;">${statusTxt}</span>
      </td>
    </tr>`;
  }).join("");

  const maxScore = qs.length * posMark;
  const targetScore = window.MOCK_PAPER_TYPE === "FULL_DIAGNOSTIC" ? 102 : Math.round(maxScore * 0.55);
  const deltaTarget = netScore - targetScore;
  const attempted = correct + wrong;
  const accPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
  const totalMins = window.MOCK_PAPER_TYPE === "FULL_DIAGNOSTIC" ? 120 : 40;
  const elapsedSecs = Math.max(1, (totalMins * 60) - (window.MOCK_TIMER_SECONDS || 0));
  const avgPace = Math.max(1, Math.round(elapsedSecs / Math.max(1, attempted || qs.length)));
  const estPct = window.estimateCatPercentile(netScore, maxScore);

  const sectionRowsHtml = Object.values(secMap)
    .filter(s => s.max > 0)
    .map(s => `
      <tr>
        <td style="font-weight:700;color:#0f172a;">${esc(s.label)}</td>
        <td style="text-align:center;color:#475569;">${esc(s.scale)}</td>
        <td style="text-align:center;font-weight:800;color:#1e1b4b;">${s.score} / ${s.max}</td>
        <td style="text-align:center;font-weight:700;color:#4338ca;">${window.estimateCatPercentile(s.score, s.max)}</td>
        <td style="color:#475569;">${esc(s.pattern)} (${s.c}C / ${s.w}W / ${s.u}U)</td>
      </tr>
    `).join("");

  let printRoot = document.getElementById("official-print-marksheet");
  if (!printRoot) {
    printRoot = document.createElement("div");
    printRoot.id = "official-print-marksheet";
    document.body.appendChild(printRoot);
  }

  printRoot.innerHTML = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;color:#0f172a;padding:10px;">
      <div style="background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 60%,#312e81 100%);color:#ffffff;padding:14px 18px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div>
          <div style="font-size:16px;font-weight:800;letter-spacing:0.3px;">GOALisB CAT Master Official Diagnostic Score Report</div>
          <div style="font-size:10px;color:#c7d2fe;margin-top:2px;">IIM CAT Section-Timed Pattern &bull; MCQ (+3/-1) &bull; TITA Non-MCQ (+3/0 Zero Negative)</div>
        </div>
        <div style="text-align:right;font-size:10px;">
          <div style="font-family:monospace;font-weight:800;background:rgba(255,255,255,0.14);padding:3px 8px;border-radius:5px;">REPORT ID: ${esc(serialId)}</div>
          <div style="color:#e0e7ff;margin-top:3px;">ISSUED: ${esc(dateStr)}</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:9px 12px;margin-bottom:10px;font-size:10px;">
        <div><div style="font-size:8px;color:#64748b;font-weight:700;text-transform:uppercase;">Candidate Name</div><div style="font-weight:800;color:#0f172a;margin-top:1px;">${esc(candidateName)}</div></div>
        <div><div style="font-size:8px;color:#64748b;font-weight:700;text-transform:uppercase;">Time Taken / Allocated</div><div style="font-weight:800;color:#0f172a;margin-top:1px;">${fmtSec(elapsedSecs)} / ${totalMins}m 00s</div></div>
        <div><div style="font-size:8px;color:#64748b;font-weight:700;text-transform:uppercase;">Examination Track / Mode</div><div style="font-weight:800;color:#0f172a;margin-top:1px;">CAT ${window.MOCK_PAPER_TYPE === "FULL_DIAGNOSTIC" ? "Full Standard (66 Qs)" : window.MOCK_PAPER_TYPE}</div></div>
        <div><div style="font-size:8px;color:#64748b;font-weight:700;text-transform:uppercase;">Average Pacing</div><div style="font-weight:800;color:#0f172a;margin-top:1px;">${avgPace} sec / Q</div></div>
        <div><div style="font-size:8px;color:#64748b;font-weight:700;text-transform:uppercase;">Attempt Reference</div><div style="font-weight:800;color:#0f172a;margin-top:1px;">${esc(serialId.split("-").pop())}</div></div>
        <div><div style="font-size:8px;color:#64748b;font-weight:700;text-transform:uppercase;">Section Order</div><div style="font-weight:800;color:#0f172a;margin-top:1px;">1. VARC &rarr; 2. DILR &rarr; 3. QA</div></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px;">
        <div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:8px;padding:9px 11px;">
          <div style="font-size:8px;font-weight:800;color:#4338ca;text-transform:uppercase;">Total Scaled Score</div>
          <div style="font-size:17px;font-weight:900;color:#1e1b4b;margin:2px 0;">${netScore} / ${maxScore}</div>
          <div style="font-size:9px;font-weight:700;color:#4338ca;">Est. Rank: ${estPct}</div>
        </div>
        <div style="background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;padding:9px 11px;">
          <div style="font-size:8px;font-weight:800;color:#be123c;text-transform:uppercase;">Target vs. Achieved</div>
          <div style="font-size:14px;font-weight:900;color:#9f1239;margin:3px 0;">${deltaTarget >= 0 ? "+" + deltaTarget + " pts Above Target" : deltaTarget + " pts Below Target"}</div>
          <div style="font-size:9px;color:#881337;">IIM A/B/C Target: ${targetScore} / ${maxScore} pts</div>
        </div>
        <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:9px 11px;">
          <div style="font-size:8px;font-weight:800;color:#334155;text-transform:uppercase;">Question Attempt Summary</div>
          <div style="font-size:15px;font-weight:900;color:#0f172a;margin:2px 0;">${attempted} / ${qs.length} Attempted</div>
          <div style="font-size:9px;color:#475569;">Unanswered: ${skipped} Qs</div>
        </div>
        <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;padding:9px 11px;">
          <div style="font-size:8px;font-weight:800;color:#047857;text-transform:uppercase;">Accuracy Breakdown</div>
          <div style="font-size:14px;font-weight:900;color:#065f46;margin:3px 0;">${correct} Correct &bull; ${wrong} Wrong</div>
          <div style="font-size:9px;font-weight:700;color:#047857;">Attempt Accuracy: ${accPct}%</div>
        </div>
      </div>

      <div style="font-size:10px;font-weight:800;color:#1e1b4b;text-transform:uppercase;letter-spacing:0.4px;margin-bottom:4px;">IIM CAT Section-Wise Scaled Score &amp; Percentile Summary</div>
      <table style="width:100%;border-collapse:collapse;font-size:9px;margin-bottom:12px;">
        <thead>
          <tr style="background:#1e1b4b;color:#ffffff;">
            <th style="padding:5px 7px;text-align:left;border:1px solid #1e1b4b;">Exam Section</th>
            <th style="padding:5px 7px;text-align:center;border:1px solid #1e1b4b;">Raw Scale</th>
            <th style="padding:5px 7px;text-align:center;border:1px solid #1e1b4b;">Net Score</th>
            <th style="padding:5px 7px;text-align:center;border:1px solid #1e1b4b;">Est. Percentile</th>
            <th style="padding:5px 7px;text-align:left;border:1px solid #1e1b4b;">Pattern &amp; Timing</th>
          </tr>
        </thead>
        <tbody>${sectionRowsHtml}</tbody>
      </table>

      <div style="font-size:10px;font-weight:800;color:#1e1b4b;text-transform:uppercase;letter-spacing:0.4px;margin-bottom:4px;">Item-by-Item Response &amp; Latency Audit (${qs.length} Questions)</div>
      <table class="cat-audit">
        <colgroup>
          <col style="width:4%;"/>
          <col style="width:18%;"/>
          <col style="width:60%;"/>
          <col style="width:8%;"/>
          <col style="width:10%;"/>
        </colgroup>
        <thead>
          <tr>
            <th style="text-align:center;">#</th>
            <th>Topic</th>
            <th>Question Prompt &amp; Answer Breakdown</th>
            <th style="text-align:center;">Latency</th>
            <th style="text-align:center;">Status</th>
          </tr>
        </thead>
        <tbody>${auditRowsHtml}</tbody>
      </table>
    </div>
  `;

  const origTitle = document.title;
  document.title = `GOALisB GOALisB CAT Score Report - ${serialId}`;
  window.print();
  setTimeout(() => { document.title = origTitle; }, 1000);
};

(function injectCleanPrintCss() {
  const prev = document.getElementById("clean-marksheet-print-css");
  if (prev) prev.remove();
  const st = document.createElement("style");
  st.id = "clean-marksheet-print-css";
  st.textContent = `
    @page { size: A4 portrait; margin: 10mm; }
    #official-print-marksheet { display: none; }
    table.cat-audit { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 9px; }
    table.cat-audit th { background: #eef2ff !important; color: #1e1b4b !important; font-weight: 800; text-align: left; padding: 5px 6px; border: 1px solid #cbd5e1; }
    table.cat-audit td { padding: 5px 6px; border: 1px solid #e2e8f0; vertical-align: top; word-wrap: break-word; overflow-wrap: break-word; }
    table.cat-audit tr { break-inside: avoid; page-break-inside: avoid; }
    table.cat-audit tr:nth-child(even) td { background: #fcfcfd; }
    @media print {
      * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      body > *:not(#official-print-marksheet) { display: none !important; }
      #official-print-marksheet { display: block !important; background: #ffffff !important; color: #000000 !important; }
    }
  `;
  document.head.appendChild(st);
})();

(function patchLiveMockUiAndSerialId() {
  setInterval(() => {
    const printBtn = document.querySelector("#btn-export-mock-sheet button[onclick*='print']");
    if (printBtn) {
      printBtn.setAttribute("onclick", "window.printOfficialDiagnosticMarksheet()");
      printBtn.innerHTML = "&#128424; Download GOALisB CAT Score Report PDF";
    }
    document.querySelectorAll("#tab-content > div > div").forEach((card, idx) => {
      const qs = window.MOCK_QUESTIONS_CACHE || [];
      if (qs[idx] && !card.getAttribute("data-cat-qid")) {
        card.setAttribute("data-cat-qid", qs[idx].id);
      }
      const txt = card.innerText || "";
      if (/\[TITA|TITA Parajumble|TITA Odd-One-Out|TITA Para-Completion|TITA Tournament|TITA Caselet|Short Answer/i.test(txt)) {
        card.querySelectorAll("span").forEach(sp => {
          if (sp.textContent.trim() === "MCQ (+3 / -1)") {
            sp.textContent = "TITA (+3 / 0)";
            sp.className = "px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold";
          }
        });
      }
    });
  }, 400);

  const origSave = window.saveMockAttemptRecord;
  if (typeof origSave === "function") {
    window.saveMockAttemptRecord = function (rec) {
      const serialId = window.ACTIVE_MOCK_SERIAL_ID || window.generateAssessmentSerialId("CAT");
      window.ACTIVE_MOCK_SERIAL_ID = serialId;
      rec.serialId = serialId;
      rec.paperType = `[${serialId}] ${rec.paperType}`;
      return origSave.call(this, rec);
    };
  }
})();
