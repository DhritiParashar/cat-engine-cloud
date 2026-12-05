
  function _reclassifyCatItem(q) {
    const s = `${q.topic || ""} ${q.prompt || q.question || ""}`.toLowerCase();
    if (/\b(acute angle|hour hand|minute hand|company's revenue increases|marks his goods|cost price|net profit|automated pipelines|matrix|invertible|compound interest|probability|minimum value|salary|cloth|population|election|ratio|alloy|pasture|proportional|alcohol|trains|pipes|cistern|cyclist|workers)\b/i.test(s)) return "QUANT_CORE";
    if (/\b(idiom|burn the midnight oil|word pair|completes the sentence|reticent|apprise|syllogism|all laptops are devices|grammatically correct|passage:|summary prompt|reading comprehension|varc inference)\b/i.test(s)) return "VARC";
    if (/\b(dilr|caselet|round-robin|round robin|analysts.*from mumbai|revenue grows|market share falls|fractions is the largest|dilr scheduling)\b/i.test(s)) return "DILR";
    return String(q.section || "QUANT_CORE").toUpperCase();
  }

// ==============================================================================
// GOALisB UNIFIED 7-TAB STREAMLINED ARCHITECTURE (v3 - Persistent 7-Tab & Mode-Reactive Tab 4)
// - Tab 4: Mode-Reactive Proctored Mock (adapts Q count, timer & pool to active Top Mode Pill)
// - Tab 5: Sectional & Sprint Practice Mocks (always visible in header bar)
// - Tab 6: Trap Doctor & AI Doubts
// - Tab 7: Mode-Isolated Target Lock, Sync Mock & Achievement vs. Deficiency
// ==============================================================================
(function () {
  function _catStrictClassify(q) {
    const raw = `${q.section || ""} ${q.sec || ""} ${q.topic || ""} ${q.prompt || q.q || ""}`.toLowerCase();
    if (/\b(idiom|synonym|antonym|vocabulary|word pair|completes the sentence|grammatically correct|para[-\s]?jumble|odd one out|summary prompt|passage:|reading comprehension|critical reasoning|inference \(\d+\)|syllogism|all laptops are devices|conclusions:\s*i\.)\b/i.test(raw)) return "VARC";
    if (/\b(dilr|data interpretation|logical reasoning|caselet|round-robin|scheduling|box-plot|grid data|data table|arrangement|venn|set \d+\s*q\d+)\b/i.test(raw)) return "DILR";
    return "QA";
  }

  const HOST = (window.location.hostname || "").toLowerCase();
  const TITLE = (document.title || "").toUpperCase();
  const PORTAL = HOST.includes("gmat") || TITLE.includes("GMAT")
    ? "GMAT"
    : (HOST.includes("gre") || TITLE.includes("GRE") ? "GRE" : "CAT");

  function getActiveModeKey() {
    if (PORTAL === "CAT") {
      if (typeof window.detectActiveCatPortalMode === "function") return window.detectActiveCatPortalMode();
      return window._ACTIVE_CAT_MODE || "CAT";
    }
    const idx = Number(window._ACTIVE_MODE_IDX || 0);
    if (PORTAL === "GMAT") return idx === 1 ? "DI_CLINIC" : (idx === 2 ? "SPRINT_705" : "STANDARD");
    return idx === 1 ? "Q170" : (idx === 2 ? "V165" : "STANDARD");
  }

  function getSchema(modeKey) {
    if (PORTAL === "GRE") {
      const configs = {
        STANDARD: {
          key: "goalisb_gre_target_STANDARD_v1",
          badge: "GRE GENERAL STANDARD",
          kicker: "GRE GENERAL 260–340 DIAGNOSTIC ENGINE",
          title: "Section-Adaptive Score & Target Forecaster",
          unit: "GRE Pts",
          fullMinQs: 54,
          bpIndex: 0,
          fullBpTitle: "Full GRE General Section-Adaptive Simulation (54 Qs • 118 Mins)",
          fullBpDesc: "Quant Stage 1 + Hard Stage 2 (27 Qs • 47m) + Verbal Stage 1 + Hard Stage 2 (27 Qs • 41m) + AWA (30m) on the 260–340 scale.",
          fullMins: 118,
          sprints: [
            { id: "GRE_Q", bpIdx: 1, count: 27, mins: 47, sec: "QUANT", tag: "QUANT SECTIONAL • 47 MINS", title: "Quantitative Reasoning QC & PS Sectional (27 Qs • 47m)", desc: "Quantitative Comparison (Choices A–D), 5-Option Problem Solving (A–E) & Data Interpretation (130–170 Scale)." },
            { id: "GRE_V", bpIdx: 2, count: 27, mins: 41, sec: "VERBAL", tag: "VERBAL SECTIONAL • 41 MINS", title: "Verbal Reasoning TC, SE & RC Sectional (27 Qs • 41m)", desc: "1/2/3-Blank Text Completion, 6-Choice Sentence Equivalence pairs & Academic Reading Comp (130–170 Scale)." },
            { id: "GRE_Q170", bpIdx: 3, count: 20, mins: 30, sec: "QUANT", tag: "170 CEILING HARD POOL", title: "Quant 170 Perfection Hard-Stage Sprint (20 Qs • 30m)", desc: "Upper-quartile Hard Stage 2 items: FROZEN QC boundary traps, 3D geometry & normal distributions." },
            { id: "GRE_V165", bpIdx: 4, count: 20, mins: 30, sec: "VERBAL", tag: "165+ VERBAL HARD POOL", title: "Verbal 165+ Contrast & Inference Sprint (20 Qs • 30m)", desc: "Multi-clause logic hinges, subtle SE semantic pairs & dense humanities/science inference passages." }
          ],
          sections: [
            { id: "s1", label: "Quantitative Reasoning (27 Qs • 47m)", min: 130, max: 170, step: 1, def: 167 },
            { id: "s2", label: "Verbal Reasoning (27 Qs • 41m)", min: 130, max: 170, step: 1, def: 163 },
            { id: "s3", label: "Analytical Writing (AWA • 30m)", min: 0, max: 6, step: 0.5, def: 5.0 }
          ]
        },
        Q170: {
          key: "goalisb_gre_target_Q170_v1",
          badge: "QUANT 170 PERFECTION SPRINT",
          kicker: "GRE QUANT 170 CEILING ENGINE (130–170 Q)",
          title: "Quant 170 Perfection Target & Routing Forecaster",
          unit: "GRE Pts",
          fullMinQs: 27,
          bpIndex: 1,
          fullBpTitle: "Quant 170 Perfection Adaptive Simulation (27 Qs • 47 Mins)",
          fullBpDesc: "Stage 1 (12 Qs • 21m) + Hard Stage 2 (15 Qs • 26m) calibrated for 170 Quant ceiling with zero guessing penalty.",
          fullMins: 47,
          sprints: [
            { id: "GRE_Q170", bpIdx: 3, count: 20, mins: 30, sec: "QUANT", tag: "170 HARD POOL • 30 MINS", title: "Quant 170 Perfection Hard-Stage Sprint (20 Qs • 30m)", desc: "Upper-quartile Hard Stage 2 items: FROZEN QC boundary traps, 3D geometry & normal distributions." },
            { id: "GRE_Q", bpIdx: 1, count: 27, mins: 47, sec: "QUANT", tag: "QUANT SECTIONAL • 47 MINS", title: "Quantitative Reasoning QC & PS Sectional (27 Qs • 47m)", desc: "Full 27-question timed Quant simulation on the 130–170 scale." },
            { id: "GRE_V", bpIdx: 2, count: 27, mins: 41, sec: "VERBAL", tag: "VERBAL SECTIONAL • 41 MINS", title: "Verbal Reasoning TC, SE & RC Sectional (27 Qs • 41m)", desc: "Full 27-question timed Verbal simulation on the 130–170 scale." }
          ],
          sections: [
            { id: "s1", label: "Quantitative Reasoning (27 Qs • 47m)", min: 130, max: 170, step: 1, def: 170 },
            { id: "s2", label: "Verbal Reasoning (27 Qs • 41m)", min: 130, max: 170, step: 1, def: 161 },
            { id: "s3", label: "Analytical Writing (AWA • 30m)", min: 0, max: 6, step: 0.5, def: 4.5 }
          ]
        },
        V165: {
          key: "goalisb_gre_target_V165_v1",
          badge: "VERBAL 165+ & AWA 5.5 STUDIO",
          kicker: "GRE VERBAL 165+ & AWA 5.5 ENGINE (130–170 V)",
          title: "Verbal 165+ & AWA 5.5 Target Forecaster",
          unit: "GRE Pts",
          fullMinQs: 27,
          bpIndex: 2,
          fullBpTitle: "Verbal 165+ Adaptive Simulation (27 Qs • 41 Mins)",
          fullBpDesc: "Text Completion, Sentence Equivalence & Reading Comp Stage 1 + Hard Stage 2 calibrated for V165+.",
          fullMins: 41,
          sprints: [
            { id: "GRE_V165", bpIdx: 4, count: 20, mins: 30, sec: "VERBAL", tag: "165+ HARD POOL • 30 MINS", title: "Verbal 165+ Contrast & Inference Sprint (20 Qs • 30m)", desc: "Multi-clause logic hinges, subtle SE semantic pairs & dense humanities/science inference passages." },
            { id: "GRE_V", bpIdx: 2, count: 27, mins: 41, sec: "VERBAL", tag: "VERBAL SECTIONAL • 41 MINS", title: "Verbal Reasoning TC, SE & RC Sectional (27 Qs • 41m)", desc: "Full 27-question timed Verbal simulation on the 130–170 scale." },
            { id: "GRE_Q", bpIdx: 1, count: 27, mins: 47, sec: "QUANT", tag: "QUANT SECTIONAL • 47 MINS", title: "Quantitative Reasoning QC & PS Sectional (27 Qs • 47m)", desc: "Full 27-question timed Quant simulation on the 130–170 scale." }
          ],
          sections: [
            { id: "s1", label: "Quantitative Reasoning (27 Qs • 47m)", min: 130, max: 170, step: 1, def: 163 },
            { id: "s2", label: "Verbal Reasoning (27 Qs • 41m)", min: 130, max: 170, step: 1, def: 166 },
            { id: "s3", label: "Analytical Writing (AWA • 30m)", min: 0, max: 6, step: 0.5, def: 5.5 }
          ]
        }
      }[modeKey] || {};

      return {
        ...configs,
        diffLabel: "Stage-2 Adaptive Routing",
        diffs: [
          { val: "TOUGH", label: "Hard Stage-2 Unlocked (+4 Eq.)", adj: 4 },
          { val: "MODERATE", label: "Standard Adaptive Routing (0 Eq.)", adj: 0 },
          { val: "EASY", label: "Medium Stage-2 Cap (-4 Eq.)", adj: -4 }
        ],
        catLabel: "Target Degree Track",
        cats: [
          { val: "GEN", label: "MS / PhD STEM (CS / EE / DS)", bonus: 0 },
          { val: "EWS", label: "MBA / MiM / MPP Track", bonus: 3 },
          { val: "OBC", label: "Fellowship / Merit Aid Pool", bonus: -2 }
        ],
        computeComposite: (vals, diffAdj) => {
          const raw = Number(vals.s1 || 130) + Number(vals.s2 || 130);
          const eff = Math.min(340, Math.max(260, Math.round(raw + diffAdj)));
          const pct = eff >= 336 ? "99.5 %ile" : (eff >= 332 ? "98.0 %ile" : (eff >= 327 ? "94.5 %ile" : (eff >= 320 ? "85.0 %ile" : (eff >= 310 ? "66.0 %ile" : (eff <= 260 ? "0.0 %ile" : Math.round(((eff - 260) / 80) * 85) + ".0 %ile")))));
          const tier = eff >= 334 ? "MIT / Stanford / UC Berkeley / CMU Tier" : (eff >= 328 ? "Georgia Tech / UIUC / ETH Zurich / Oxford Tier" : (eff >= 320 ? "Top-25 US / European MS & Grad Programs" : "Foundation Rebuild — Target 325+"));
          return { rawDisplay: `${raw} / 340`, eff, effDisplay: `${eff}/340 (AWA ${Number(vals.s3 || 0).toFixed(1)})`, pct, subMeta: `Q${vals.s1} • V${vals.s2} • AWA ${Number(vals.s3 || 0).toFixed(1)}`, tier };
        },
        outcomes: [
          { name: "MIT / Stanford / UC Berkeley / CMU", sub: "Flagship MS / PhD • Target 334+", req: 334 },
          { name: "ETH Zurich / Oxford / Cambridge / UIUC", sub: "Research & Engineering • Target 329+", req: 329 },
          { name: "Georgia Tech / Purdue / Columbia / UCLA", sub: "Competitive Admit Zone • Target 324+", req: 324 },
          { name: "Top-40 Global MS Programs", sub: "Safe Admit Band • Target 316+", req: 316 }
        ],
        ladder: [
          ["334 – 340", "99th %ile", "MIT / Stanford / Berkeley / CMU"],
          ["329 – 333", "96th – 98th %ile", "ETH Zurich / Oxford / UIUC / Michigan"],
          ["323 – 328", "90th – 95th %ile", "Georgia Tech / Columbia / UCLA / UCSD"],
          ["315 – 322", "78th – 89th %ile", "Top-35 STEM & Analytics Programs"]
        ]
      };
    }

    if (PORTAL === "GMAT") {
      const configs = {
        STANDARD: {
          key: "goalisb_gmat_target_STANDARD_v1",
          badge: "GMAT FOCUS STANDARD",
          kicker: "GMAT FOCUS READINESS ENGINE (205–805 SCALE)",
          title: "Score, Percentile & Adaptive Forecaster",
          unit: "Focus Pts",
          fullMinQs: 64,
          bpIndex: 0,
          fullBpTitle: "Full GMAT Focus Official Simulation (64 Qs • 135 Mins)",
          fullBpDesc: "QR (21 Qs • 45m) + VR (23 Qs • 45m) + DI (20 Qs • 45m) on the 205–805 scale with 5 choices (A–E) & up to 3 Review Edits/section.",
          fullMins: 135,
          sprints: [
            { id: "GMAT_QR", bpIdx: 1, count: 21, mins: 45, sec: "QR", tag: "QUANT SECTIONAL • 45 MINS", title: "Quantitative Reasoning (Zero Geometry • 21 Qs • 45m)", desc: "Problem Solving (Choices A–E) across Algebra, Arithmetic, Number Properties & Word Problems (60–90 Scale)." },
            { id: "GMAT_VR", bpIdx: 2, count: 23, mins: 45, sec: "VR", tag: "VERBAL SECTIONAL • 45 MINS", title: "Verbal Reasoning CR & RC Clinic (23 Qs • 45m)", desc: "Zero-Sentence-Correction Critical Reasoning & Analytical Reading Comprehension simulation (60–90 Scale)." },
            { id: "GMAT_DI", bpIdx: 3, count: 20, mins: 45, sec: "DI", tag: "DATA INSIGHTS • 45 MINS", title: "Data Insights Deep Clinic (20 Qs • 45m)", desc: "Data Sufficiency (AD/BCE), Multi-Source Reasoning, Two-Part Analysis & Graphics Interpretation (60–90 Scale)." },
            { id: "GMAT_705", bpIdx: 4, count: 30, mins: 60, sec: "ALL", tag: "99TH %ILE HARD POOL", title: "Target 705+ Elite (99th %ile) Adaptive Sprint (30 Qs • 60m)", desc: "Upper-quartile 705–805 discriminator items engineered to protect early Q1–Q6 adaptive trajectory." }
          ],
          sections: [
            { id: "s1", label: "Quantitative Reasoning (21 Qs • 45m)", min: 60, max: 90, step: 1, def: 85 },
            { id: "s2", label: "Verbal Reasoning (23 Qs • 45m)", min: 60, max: 90, step: 1, def: 84 },
            { id: "s3", label: "Data Insights (20 Qs • 45m)", min: 60, max: 90, step: 1, def: 83 }
          ]
        },
        DI_CLINIC: {
          key: "goalisb_gmat_target_DI_CLINIC_v1",
          badge: "DATA INSIGHTS DEEP CLINIC",
          kicker: "GMAT DATA INSIGHTS (20 Qs • 45 MIN) ENGINE",
          title: "Data Insights & Composite Target Forecaster",
          unit: "Focus Pts",
          fullMinQs: 20,
          bpIndex: 3,
          fullBpTitle: "Data Insights Deep Clinic Simulation (20 Qs • 45 Mins)",
          fullBpDesc: "Data Sufficiency (8 Qs) • Multi-Source Reasoning (6 Qs) • Two-Part & Graphics (6 Qs) on the 60–90 DI scale with on-screen calculator.",
          fullMins: 45,
          sprints: [
            { id: "GMAT_DI", bpIdx: 3, count: 20, mins: 45, sec: "DI", tag: "DATA INSIGHTS • 45 MINS", title: "Data Insights Deep Clinic (20 Qs • 45m)", desc: "Data Sufficiency (AD/BCE), Multi-Source Reasoning, Two-Part Analysis & Graphics Interpretation (60–90 Scale)." },
            { id: "GMAT_QR", bpIdx: 1, count: 21, mins: 45, sec: "QR", tag: "QUANT SECTIONAL • 45 MINS", title: "Quantitative Reasoning (Zero Geometry • 21 Qs • 45m)", desc: "Problem Solving (Choices A–E) across Algebra, Arithmetic & Word Problems (60–90 Scale)." },
            { id: "GMAT_VR", bpIdx: 2, count: 23, mins: 45, sec: "VR", tag: "VERBAL SECTIONAL • 45 MINS", title: "Verbal Reasoning CR & RC Clinic (23 Qs • 45m)", desc: "Critical Reasoning & Analytical Reading Comprehension simulation (60–90 Scale)." }
          ],
          sections: [
            { id: "s1", label: "Quantitative Reasoning (21 Qs • 45m)", min: 60, max: 90, step: 1, def: 84 },
            { id: "s2", label: "Verbal Reasoning (23 Qs • 45m)", min: 60, max: 90, step: 1, def: 83 },
            { id: "s3", label: "Data Insights (20 Qs • 45m)", min: 60, max: 90, step: 1, def: 87 }
          ]
        },
        SPRINT_705: {
          key: "goalisb_gmat_target_SPRINT_705_v1",
          badge: "TARGET 705+ ELITE (99TH %ILE)",
          kicker: "GMAT 705+ M7 / WHARTON ELITE ENGINE (HARD POOL)",
          title: "705+ Elite (99th %ile) Target & Forecaster",
          unit: "Focus Pts",
          fullMinQs: 30,
          bpIndex: 4,
          fullBpTitle: "Target 705+ Elite (99th %ile) Hard-Pool Simulation (30 Qs • 60 Mins)",
          fullBpDesc: "Upper-quartile 705–805 adaptive items (QR 86+ / VR 85+ / DI 85+ band) with max 2.0 mins/Q pacing & zero unanswered blanks.",
          fullMins: 60,
          sprints: [
            { id: "GMAT_705", bpIdx: 4, count: 30, mins: 60, sec: "ALL", tag: "99TH %ILE HARD POOL • 60 MINS", title: "Target 705+ Elite (99th %ile) Adaptive Sprint (30 Qs • 60m)", desc: "Upper-quartile 705–805 discriminator items engineered to protect early Q1–Q6 adaptive trajectory." },
            { id: "GMAT_DI", bpIdx: 3, count: 20, mins: 45, sec: "DI", tag: "DATA INSIGHTS • 45 MINS", title: "Data Insights Deep Clinic (20 Qs • 45m)", desc: "Data Sufficiency (AD/BCE), Multi-Source Reasoning & Two-Part Analysis (60–90 Scale)." },
            { id: "GMAT_QR", bpIdx: 1, count: 21, mins: 45, sec: "QR", tag: "QUANT SECTIONAL • 45 MINS", title: "Quantitative Reasoning (Zero Geometry • 21 Qs • 45m)", desc: "Problem Solving (Choices A–E) across Algebra, Arithmetic & Word Problems (60–90 Scale)." }
          ],
          sections: [
            { id: "s1", label: "Quantitative Reasoning (21 Qs • 45m)", min: 60, max: 90, step: 1, def: 87 },
            { id: "s2", label: "Verbal Reasoning (23 Qs • 45m)", min: 60, max: 90, step: 1, def: 86 },
            { id: "s3", label: "Data Insights (20 Qs • 45m)", min: 60, max: 90, step: 1, def: 85 }
          ]
        }
      }[modeKey] || {};

      return {
        ...configs,
        diffLabel: "Adaptive Pool Calibration",
        diffs: [
          { val: "TOUGH", label: "705+ Hard Adaptive (+15 Eq.)", adj: 15 },
          { val: "MODERATE", label: "Standard GMAC Adaptive (0 Eq.)", adj: 0 },
          { val: "EASY", label: "High-Cutoff Pool (-10 Eq.)", adj: -10 }
        ],
        catLabel: "Applicant Pool",
        cats: [
          { val: "GEN", label: "Indian Male Engineer (Over-Rep)", bonus: 0 },
          { val: "EWS", label: "Indian Non-Eng / Diverse Pool", bonus: 15 },
          { val: "OBC", label: "International / Early Career", bonus: 20 }
        ],
        computeComposite: (vals, diffAdj) => {
          const sum = Number(vals.s1 || 60) + Number(vals.s2 || 60) + Number(vals.s3 || 60);
          const ratio = Math.max(0, Math.min(1, (sum - 180) / 90));
          const base205 = sum <= 180 ? 205 : Math.min(805, Math.max(205, Math.round((205 + ratio * 600 - 5) / 10) * 10 + 5));
          const eff = sum <= 180 ? 205 : Math.min(805, Math.max(205, Math.round((base205 + diffAdj - 5) / 10) * 10 + 5));
          const pct = eff <= 205 ? "0.0 %ile" : (eff >= 735 ? "99.6 %ile" : (eff >= 705 ? "98.8 %ile" : (eff >= 675 ? "95.4 %ile" : (eff >= 645 ? "88.5 %ile" : Math.round(Math.pow(ratio, 0.72) * 100) + ".0 %ile"))));
          const tier = eff >= 715 ? "Harvard / Stanford GSB / Wharton / Sloan Tier" : (eff >= 685 ? "INSEAD / LBS / Booth / Kellogg / ISB PGP Tier" : (eff >= 645 ? "Top-20 Global MBA / IIM EPGP Tier" : "Foundation Rebuild — Protect Q1–Q6 Accuracy"));
          return { rawDisplay: `${base205} / 805`, eff, effDisplay: `${eff}/805`, pct, subMeta: `QR ${vals.s1} • VR ${vals.s2} • DI ${vals.s3} (Sum ${sum}/270)`, tier };
        },
        outcomes: [
          { name: "Harvard / Stanford GSB / Wharton / MIT Sloan", sub: "M7 Flagship MBA • Target 715+", req: 715 },
          { name: "INSEAD / LBS / Chicago Booth / Kellogg", sub: "Global Top-10 MBA • Target 685+", req: 685 },
          { name: "ISB PGP / Duke Fuqua / Ross / Tuck", sub: "Premier Admit Zone • Target 665+", req: 665 },
          { name: "Top-25 US / European MBA Programs", sub: "Competitive Band • Target 645+", req: 645 }
        ],
        ladder: [
          ["715 – 805", "99th+ %ile", "HBS / Stanford GSB / Wharton / MIT Sloan"],
          ["685 – 705", "96th – 98th %ile", "INSEAD / LBS / Booth / Kellogg / Columbia"],
          ["655 – 675", "91st – 95th %ile", "ISB PGP / Tuck / Yale SOM / Ross"],
          ["615 – 645", "78th – 88th %ile", "Top-25 Global MBA & MiM Programs"]
        ]
      };
    }

    // CAT & OMETs (CAT | XAT | NMAT | SNAP)
    const catConfigs = {
      CAT: {
        key: "goalisb_cat_self_target_v1",
        badge: "CAT STANDARD (66 Qs)",
        kicker: "CAT EXAM READINESS ENGINE (198 MARKS SCALE)",
        title: "CAT Score, Percentile & IIM Call Forecaster",
        unit: "Marks",
        fullMinQs: 66,
        bpIndex: 0,
        fullBpTitle: "Full GOALisB CAT Simulation (66 Qs • 120 Mins)",
        fullBpDesc: "VARC (24 Qs • 40m) + DILR (20 Qs • 40m) + QA (22 Qs • 40m) on the 198-mark scale with +3/-1 MCQ & zero-penalty TITA.",
        fullMins: 120,
        sprints: [
          { id: "CAT_VARC", bpIdx: 1, count: 24, mins: 40, sec: "VARC", tag: "VARC SECTIONAL • 40 MINS", title: "CAT VARC Sectional Drill (24 Qs • 40m)", desc: "4 Reading Comprehension passages + 8 Verbal Ability TITA items (+3/-1 MCQ, +3/0 TITA)." },
          { id: "CAT_DILR", bpIdx: 2, count: 20, mins: 40, sec: "DILR", tag: "DILR SECTIONAL • 40 MINS", title: "CAT DILR 4-Caselet Sectional Drill (20 Qs • 40m)", desc: "4 multi-constraint Data Interpretation & Logical Reasoning sets under strict 40-minute timer." },
          { id: "CAT_QA", bpIdx: 3, count: 22, mins: 40, sec: "QUANT", tag: "QA SECTIONAL • 40 MINS", title: "CAT Quantitative Aptitude Sectional Drill (22 Qs • 40m)", desc: "Arithmetic, Algebra, Geometry & Number System (+3/-1 MCQ & TITA)." }
        ],
        sections: [
          { id: "s1", label: "VARC Raw (24 Qs • 40 Mins)", min: 0, max: 72, step: 1, def: 40 },
          { id: "s2", label: "DILR Raw (20 Qs • 40 Mins)", min: 0, max: 60, step: 1, def: 30 },
          { id: "s3", label: "QA Raw (22 Qs • 40 Mins)", min: 0, max: 66, step: 1, def: 33 }
        ],
        diffLabel: "CAT Slot Normalization",
        diffs: [
          { val: "TOUGH", label: "Tough Slot (+8 Scaled Eq.)", adj: 8 },
          { val: "MODERATE", label: "Standard CAT Slot (0 Eq.)", adj: 0 },
          { val: "EASY", label: "High-Cutoff Slot (-7 Scaled Eq.)", adj: -7 }
        ],
        catLabel: "Admission Category",
        cats: [
          { val: "GEN", label: "General (OPEN / GEM)", bonus: 0 },
          { val: "EWS", label: "GEN-EWS", bonus: 6 },
          { val: "OBC", label: "NC-OBC", bonus: 10 },
          { val: "SCST", label: "SC / ST", bonus: 22 }
        ],
        computeComposite: (vals, diffAdj) => {
          const raw = Number(vals.s1 || 0) + Number(vals.s2 || 0) + Number(vals.s3 || 0);
          const eff = Math.min(198, Math.max(0, raw + diffAdj));
          let pct = "0.00 %ile";
          if (eff > 0) {
            if (eff >= 112) pct = "99.85 %ile";
            else if (eff >= 103) pct = "0 / 198 (Pending Mock)";
            else if (eff >= 95) pct = "99.00 %ile";
            else if (eff >= 82) pct = "97.50 %ile";
            else if (eff >= 68) pct = "94.50 %ile";
            else if (eff >= 50) pct = "87.00 %ile";
            else pct = (eff * 1.65).toFixed(2) + " %ile";
          }
          const tier = eff >= 105 ? "Awaiting Synced Proctored Mock" : (eff >= 90 ? "IIM Lucknow / Kozhikode / Indore / FMS Delhi Tier" : (eff >= 72 ? "New & Baby IIMs / MDI Gurgaon / IIFT Tier" : "Foundation Rebuild — Target 95+ Raw"));
          return { rawDisplay: `${raw} / 198`, eff, effDisplay: `${eff}/198`, pct, subMeta: `VARC ${vals.s1}/72 • DILR ${vals.s2}/60 • QA ${vals.s3}/66`, tier };
        },
        outcomes: [
          { name: "IIM Ahmedabad / Bangalore / Calcutta", sub: "BLACKI Flagship • Target 105+ Scaled", req: 105 },
          { name: "IIM Lucknow / Kozhikode / Indore / FMS Delhi", sub: "Tier-1 Calls • Target 92+ Scaled", req: 92 },
          { name: "IIM Mumbai / Shillong / MDI / IIFT Delhi", sub: "Premier MBA • Target 82+ Scaled", req: 82 },
          { name: "CAP IIMs (Udaipur, Trichy, Ranchi, Raipur)", sub: "IIM Admission Zone • Target 70+ Scaled", req: 70 }
        ],
        ladder: [
          ["112+ / 198", "99.8+ %ile", "IIM A / B / C Elite Zone"],
          ["103 – 111", "99.5 %ile", "IIM A / B / C / FMS Delhi"],
          ["95 – 102", "99.0 %ile", "IIM L / K / I / Mumbai / MDI"],
          ["72 – 94", "95.0 – 98.9 %ile", "New IIMs / IIFT / SIBM"]
        ]
      },
      XAT: {
        key: "goalisb_xat_self_target_v1",
        badge: "XAT & DECISION MAKING",
        kicker: "XAT & DECISION MAKING ENGINE (75 MARKS SCALE)",
        title: "XAT Score, Percentile & XLRI Forecaster",
        unit: "Marks",
        fullMinQs: 75,
        bpIndex: 0,
        fullBpTitle: "Full XAT Official Simulation (75 Qs • 165 Mins)",
        fullBpDesc: "VALR (26 Qs) + Decision Making (21 Qs) + QADI (28 Qs) with 5 choices (A–E) & +1/-0.25 marking.",
        fullMins: 165,
        sprints: [
          { id: "XAT_DM", bpIdx: 1, count: 21, mins: 50, sec: "DILR", tag: "DECISION MAKING • 50 MINS", title: "XAT Decision Making Caselet Sprint (21 Qs • 50m)", desc: "Ethical dilemmas, business trade-offs & stakeholder prioritization (5 choices A–E)." },
          { id: "XAT_VALR", bpIdx: 2, count: 26, mins: 55, sec: "VARC", tag: "VALR SECTIONAL • 55 MINS", title: "XAT Verbal & Logical Reasoning Drill (26 Qs • 55m)", desc: "Abstract RC, Poem comprehension, Critical Reasoning & Grammar (+1/-0.25)." },
          { id: "XAT_QADI", bpIdx: 3, count: 28, mins: 60, sec: "QUANT", tag: "QADI SECTIONAL • 60 MINS", title: "XAT Quantitative & Data Interpretation Drill (28 Qs • 60m)", desc: "High-difficulty Geometry, Functions, Probability & Multi-chart DI (+1/-0.25)." }
        ],
        sections: [
          { id: "s1", label: "VALR (26 Qs • +1/-0.25)", min: 0, max: 26, step: 1, def: 14 },
          { id: "s2", label: "Decision Making (21 Qs • +1/-0.25)", min: 0, max: 21, step: 1, def: 12 },
          { id: "s3", label: "QADI (28 Qs • +1/-0.25)", min: 0, max: 28, step: 1, def: 14 }
        ],
        diffLabel: "Paper Difficulty Calibration",
        diffs: [
          { val: "TOUGH", label: "Tough XAT Paper (+4 Eq.)", adj: 4 },
          { val: "MODERATE", label: "Standard XAT Paper (0 Eq.)", adj: 0 },
          { val: "EASY", label: "High-Cutoff Paper (-3 Eq.)", adj: -3 }
        ],
        catLabel: "XLRI Program Track",
        cats: [
          { val: "GEN", label: "XLRI Jamshedpur BM (Male)", bonus: 0 },
          { val: "EWS", label: "XLRI Jamshedpur HRM / Female", bonus: 3 },
          { val: "OBC", label: "XIMB / IMT / TAPMI Pool", bonus: 6 }
        ],
        computeComposite: (vals, diffAdj) => {
          const raw = Number(vals.s1 || 0) + Number(vals.s2 || 0) + Number(vals.s3 || 0);
          const eff = Math.min(75, Math.max(0, raw + diffAdj));
          const pct = eff <= 0 ? "0.00 %ile" : (eff >= 42 ? "99.5+ %ile" : (eff >= 36 ? "98.2 %ile" : (eff >= 31 ? "95.0 %ile" : Math.round((eff / 75) * 140) + ".0 %ile")));
          const tier = eff >= 38 ? "XLRI Jamshedpur BM & HRM Direct Call" : (eff >= 33 ? "XLRI HRM / Delhi NCR & XIMB BM" : "IMT Ghaziabad / IMI / TAPMI Tier");
          return { rawDisplay: `${raw} / 75`, eff, effDisplay: `${eff}/75`, pct, subMeta: `VALR ${vals.s1} • DM ${vals.s2} • QADI ${vals.s3}`, tier };
        },
        outcomes: [
          { name: "XLRI Jamshedpur — Business Management (BM)", sub: "Flagship • Target 38+", req: 38 },
          { name: "XLRI Jamshedpur — Human Resource Mgmt (HRM)", sub: "Flagship • Target 35+", req: 35 },
          { name: "XLRI Delhi-NCR & XIMB Bhubaneswar", sub: "Tier-1 • Target 32+", req: 32 },
          { name: "IMT Ghaziabad / IMI New Delhi / GIM", sub: "Top PGDM • Target 28+", req: 28 }
        ],
        ladder: [
          ["40+ / 75", "99.2+ %ile", "XLRI Jamshedpur BM & HRM Elite"],
          ["35 – 39", "96.5 – 99.1 %ile", "XLRI HRM & XLRI Delhi BM"],
          ["30 – 34", "92.0 – 96.4 %ile", "XIMB / IMT Ghaziabad / IMI"],
          ["25 – 29", "85.0 – 91.9 %ile", "TAPMI / GIM / Great Lakes"]
        ]
      },
      NMAT: {
        key: "goalisb_nmat_self_target_v1",
        badge: "NMAT ADAPTIVE",
        kicker: "NMAT ADAPTIVE ENGINE (120–360 SCALE)",
        title: "NMAT Scaled Score & NMIMS Forecaster",
        unit: "Scaled Pts",
        fullMinQs: 108,
        bpIndex: 0,
        fullBpTitle: "Full GOALisB Adaptive Speed Simulator Simulation (108 Qs • 120 Mins)",
        fullBpDesc: "Language Skills (36 Qs • 28m) + Logical Reasoning (36 Qs • 40m) + Quant Skills (36 Qs • 52m) with zero negative marking.",
        fullMins: 120,
        sprints: [
          { id: "NMAT_LS", bpIdx: 1, count: 36, mins: 28, sec: "VARC", tag: "LANGUAGE SKILLS • 28 MINS", title: "NMAT Language Skills Speed Drill (36 Qs • 28m)", desc: "46 seconds/question vocabulary analogies, grammar & RC sprint (zero negative marking)." },
          { id: "NMAT_LR", bpIdx: 2, count: 36, mins: 40, sec: "DILR", tag: "LOGICAL REASONING • 40 MINS", title: "NMAT Logical Reasoning Sprint (36 Qs • 40m)", desc: "Critical reasoning, input-output, arrangements & syllogisms under strict 40m timer." },
          { id: "NMAT_QS", bpIdx: 3, count: 36, mins: 52, sec: "QUANT", tag: "QUANT SKILLS • 52 MINS", title: "NMAT Quantitative Skills Sprint (36 Qs • 52m)", desc: "Arithmetic, Modern Math & Data Sufficiency with 100% completion sweep." }
        ],
        sections: [
          { id: "s1", label: "Language Skills (36 Qs • 28m)", min: 0, max: 36, step: 1, def: 26 },
          { id: "s2", label: "Logical Reasoning (36 Qs • 40m)", min: 0, max: 36, step: 1, def: 25 },
          { id: "s3", label: "Quantitative Skills (36 Qs • 52m)", min: 0, max: 36, step: 1, def: 25 }
        ],
        diffLabel: "Adaptive Window Difficulty",
        diffs: [
          { val: "TOUGH", label: "Tough Adaptive Window (+12 Eq.)", adj: 12 },
          { val: "MODERATE", label: "Standard GMAC Window (0 Eq.)", adj: 0 },
          { val: "EASY", label: "High-Cutoff Window (-8 Eq.)", adj: -8 }
        ],
        catLabel: "Target Campus Track",
        cats: [
          { val: "GEN", label: "NMIMS Mumbai MBA Core", bonus: 0 },
          { val: "EWS", label: "NMIMS Mumbai HR / BA", bonus: 8 },
          { val: "OBC", label: "NMIMS Bangalore / Hyderabad", bonus: 16 }
        ],
        computeComposite: (vals, diffAdj) => {
          const sum = Number(vals.s1 || 0) + Number(vals.s2 || 0) + Number(vals.s3 || 0);
          const rawScaled = Math.round(120 + (sum / 108) * 240);
          const eff = Math.min(360, Math.max(120, rawScaled + diffAdj));
          const pct = eff <= 120 ? "0.0 %ile" : (eff >= 250 ? "99.2 %ile" : (eff >= 235 ? "96.5 %ile" : (eff >= 220 ? "91.0 %ile" : Math.round(((eff - 120) / 240) * 100) + ".0 %ile")));
          const tier = eff >= 242 ? "NMIMS Mumbai MBA Core Direct Call" : (eff >= 230 ? "NMIMS Mumbai HR / Digital Transformation" : "NMIMS Bangalore / Hyderabad / TAPMI Tier");
          return { rawDisplay: `${rawScaled} / 360`, eff, effDisplay: `${eff}/360`, pct, subMeta: `Raw ${sum}/108 (LS ${vals.s1} • LR ${vals.s2} • QS ${vals.s3})`, tier };
        },
        outcomes: [
          { name: "NMIMS Mumbai — MBA Core", sub: "Sectional Floors 76+ • Target 242+", req: 242 },
          { name: "NMIMS Mumbai — MBA HR & Business Analytics", sub: "Flagship • Target 232+", req: 232 },
          { name: "NMIMS Bangalore & Hyderabad", sub: "Tier-1 • Target 222+", req: 222 },
          { name: "TAPMI Manipal / KJ Somaiya / SDA Bocconi", sub: "Competitive • Target 210+", req: 210 }
        ],
        ladder: [
          ["248 – 360", "99.0+ %ile", "NMIMS Mumbai MBA Core + Merit"],
          ["235 – 247", "96.0 – 98.9 %ile", "NMIMS Mumbai Core / HR"],
          ["220 – 234", "90.0 – 95.9 %ile", "NMIMS Bangalore / Hyderabad"],
          ["205 – 219", "82.0 – 89.9 %ile", "KJ Somaiya / TAPMI / XIMB-HR"]
        ]
      },
      SNAP: {
        key: "goalisb_snap_self_target_v1",
        badge: "SNAP SPEED SPRINT",
        kicker: "SNAP SPEED SPRINT ENGINE (60 MARKS SCALE)",
        title: "SNAP Scaled Score & SIBM / SCMHRD Forecaster",
        unit: "Marks",
        fullMinQs: 60,
        bpIndex: 0,
        fullBpTitle: "Full SNAP Speed Simulation (60 Qs • 60 Mins)",
        fullBpDesc: "General English (15 Qs) + Analytical & LR (25 Qs) + QA, DI & DS (20 Qs) at 1.0 min/question (+1/-0.25).",
        fullMins: 60,
        sprints: [
          { id: "SNAP_LR", bpIdx: 1, count: 25, mins: 25, sec: "DILR", tag: "HIGH-WEIGHTAGE LR • 25 MINS", title: "SNAP Analytical & Logical Reasoning Sprint (25 Qs • 25m)", desc: "Clocks, Calendars, Coding-Decoding, Blood Relations & Series at 60s/Q." },
          { id: "SNAP_QA", bpIdx: 2, count: 20, mins: 22, sec: "QUANT", tag: "QA, DI & DS • 22 MINS", title: "SNAP Quant, DI & Data Sufficiency Sprint (20 Qs • 22m)", desc: "Fast ratio arithmetic, percentages & single-chart DI (+1/-0.25)." },
          { id: "SNAP_GE", bpIdx: 3, count: 15, mins: 13, sec: "VARC", tag: "GENERAL ENGLISH • 13 MINS", title: "SNAP General English & Grammar Sprint (15 Qs • 13m)", desc: "Idioms, prepositions, figures of speech & verbal analogies." }
        ],
        sections: [
          { id: "s1", label: "General English (15 Qs • +1/-0.25)", min: 0, max: 15, step: 1, def: 12 },
          { id: "s2", label: "Analytical & LR (25 Qs • +1/-0.25)", min: 0, max: 25, step: 1, def: 20 },
          { id: "s3", label: "QA, DI & DS (20 Qs • +1/-0.25)", min: 0, max: 20, step: 1, def: 14 }
        ],
        diffLabel: "SNAP Test Slot Difficulty",
        diffs: [
          { val: "TOUGH", label: "Tough SNAP Slot (+3 Eq.)", adj: 3 },
          { val: "MODERATE", label: "Standard SNAP Slot (0 Eq.)", adj: 0 },
          { val: "EASY", label: "High-Speed Slot (-2 Eq.)", adj: -2 }
        ],
        catLabel: "Symbiosis Category",
        cats: [
          { val: "GEN", label: "General (OPEN)", bonus: 0 },
          { val: "EWS", label: "Differently Abled / KM", bonus: 4 },
          { val: "OBC", label: "SC / ST Quota", bonus: 8 }
        ],
        computeComposite: (vals, diffAdj) => {
          const raw = Number(vals.s1 || 0) + Number(vals.s2 || 0) + Number(vals.s3 || 0);
          const eff = Math.min(60, Math.max(0, raw + diffAdj));
          const pct = eff <= 0 ? "0.00 %ile" : (eff >= 45 ? "99.3 %ile" : (eff >= 42 ? "98.5 %ile" : (eff >= 38 ? "95.0 %ile" : Math.round((eff / 60) * 125) + ".0 %ile")));
          const tier = eff >= 44 ? "SIBM Pune & SCMHRD Pune Direct Call" : (eff >= 39 ? "SIIB Pune & SIBM Bangalore Tier" : "SIOM Nashik / SITM Pune Tier");
          return { rawDisplay: `${raw} / 60`, eff, effDisplay: `${eff}/60`, pct, subMeta: `GE ${vals.s1}/15 • LR ${vals.s2}/25 • QA ${vals.s3}/20`, tier };
        },
        outcomes: [
          { name: "SIBM Pune — MBA Flagship", sub: "98.5+ %ile Cutoff • Target 44+", req: 44 },
          { name: "SCMHRD Pune — MBA Core & HR", sub: "97.5+ %ile Cutoff • Target 42+", req: 42 },
          { name: "SIIB Pune & SIBM Bangalore", sub: "93+ %ile Cutoff • Target 38+", req: 38 },
          { name: "SIOM Nashik / SIDTM Pune", sub: "88+ %ile Cutoff • Target 34+", req: 34 }
        ],
        ladder: [
          ["45.0 – 60.0", "99.2+ %ile", "SIBM Pune Elite Call"],
          ["42.0 – 44.5", "98.0 – 99.1 %ile", "SIBM Pune & SCMHRD Pune"],
          ["38.0 – 41.5", "94.0 – 97.9 %ile", "SIIB Pune & SIBM Bangalore"],
          ["34.0 – 37.5", "88.0 – 93.9 %ile", "SIOM Nashik / SIDTM Pune"]
        ]
      }
    };
    return catConfigs[modeKey] || catConfigs.CAT;
  }


  // ----------------------------------------------------------------------------
  // DETERMINISTIC, SELF-DOCUMENTING TEST SERIAL ID GENERATOR
  // Format: [EXAM]-[TRACK/SECTION]-[YYYYMMDD]-#[ATTEMPT]
  // ----------------------------------------------------------------------------
  window.buildSystematicSerialId = function (portal, modeKey, isPractice, practiceCode) {
    const now = new Date();
    const ymd = now.getFullYear().toString() +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0");

    let examPrefix = portal;
    let trackCode = "FULL";

    if (portal === "GRE") {
      examPrefix = "GRE";
      trackCode = isPractice ? `PRAC-${practiceCode}` : (modeKey === "Q170" ? "Q170-27Q" : (modeKey === "V165" ? "V165-27Q" : "FULL54"));
    } else if (portal === "GMAT") {
      examPrefix = "GMAT";
      trackCode = isPractice ? `PRAC-${practiceCode}` : (modeKey === "DI_CLINIC" ? "DI20" : (modeKey === "SPRINT_705" ? "705SPRINT-30Q" : "FULL64"));
    } else {
      examPrefix = modeKey; // CAT | XAT | NMAT | SNAP
      const fullMap = { CAT: "FULL66", XAT: "FULL75", NMAT: "FULL108", SNAP: "FULL60" };
      trackCode = isPractice ? `PRAC-${practiceCode}` : (fullMap[modeKey] || "FULL66");
    }

    const prefixBase = `${examPrefix}-${trackCode}-`;
    let priorCount = 0;
    try {
      const hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
      if (Array.isArray(hist)) {
        priorCount = hist.filter(h => {
          if (!h) return false;
          const sid = String(h.serialId || "");
          if (sid.startsWith(prefixBase)) return true;
          if (!isPractice && PORTAL === "CAT" && typeof window.classifyMockEntryMode === "function") {
            return window.classifyMockEntryMode(h) === modeKey && Number(h.score || 0) > 0;
          }
          if (!isPractice && PORTAL !== "CAT" && Number(h.score || 0) > 0) {
            return modeKey === "STANDARD";
          }
          return false;
        }).length;
      }
    } catch (_) {}

    const attemptNum = String(priorCount + 1).padStart(2, "0");
    return `${examPrefix}-${trackCode}-${ymd}-#${attemptNum}`;
  };

  // ----------------------------------------------------------------------------
  // TAB 4: MODE-REACTIVE PROCTORED MOCK LAUNCHER (ADAPTS TO TOP MODE PILL)
  // ----------------------------------------------------------------------------
  window.renderStreamlinedTab4 = function (el) {
    const target = el || document.getElementById("main-workspace") || document.getElementById("tab-content");
    if (!target) return;
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    const nextSerial = window.buildSystematicSerialId(PORTAL, modeKey, false, "");

    const rawHist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
    const modeLogs = rawHist.filter(h => {
      if (!h || h.isSectional === true || String(h.type || "").toLowerCase() === "sectional") return false;
      const hMode = String(h.mode || h.modeKey || h.examMode || "").toUpperCase();
      if (hMode === String(modeKey).toUpperCase() && (h.isProctored === true || Number(h.score || 0) > 0)) return true;
      if (PORTAL === "CAT" && typeof window.classifyMockEntryMode === "function") {
        return window.classifyMockEntryMode(h) === modeKey && Number(h.score || 0) > 0 && (Number(h.maxScore || 0) >= schema.fullMinQs || String(h.blueprint || "").toLowerCase().includes("full"));
      }
      return Number(h.score || 0) > 0 && (Number(h.maxScore || 0) >= schema.fullMinQs || String(h.blueprint || "").toLowerCase().includes("full"));
    });

    const bpIdx = Number(schema.bpIndex || 0);
    const launchFn = PORTAL === "GRE"
      ? `window.startGreProctoredMock(${bpIdx}, '${nextSerial}')`
      : (PORTAL === "GMAT"
        ? `window.startGmatProctoredMock(${bpIdx}, '${nextSerial}')`
        : `window._SELECTED_MOCK_BP=0; window.fetchNewRandomMock()`);

    target.innerHTML = `
      <div class="max-w-7xl mx-auto pt-4 pb-8 space-y-5">
        <div id="${PORTAL === "GRE" ? "gre-mock-stage" : (PORTAL === "GMAT" ? "gmat-mock-stage" : "cat-mock-stage")}" class="bg-white dark:bg-slate-900 border-2 border-indigo-500/30 rounded-2xl p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-extrabold uppercase">${schema.badge} &bull; MODE-CORRELATED PROCTORED SIMULATION</span>
                <span class="text-xs font-mono text-slate-500">Next Serial ID: <strong>${nextSerial}</strong></span>
              </div>
              <h2 class="text-2xl font-extrabold text-slate-900 dark:text-white">${schema.fullBpTitle}</h2>
              <p class="text-xs text-slate-500">${schema.fullBpDesc}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button type="button" onclick="window.selectUnifiedTab(5)"
                class="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold cursor-pointer">
                Sectional &amp; Sprint Mocks (Tab 5) &rarr;
              </button>
              <button type="button" onclick="${launchFn}"
                class="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-extrabold shadow-lg cursor-pointer">
                &#9654; Start Proctored Mock (${schema.fullMinQs} Qs &bull; ${schema.fullMins} Mins)
              </button>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">QUESTION COUNT</div>
              <div class="text-base font-extrabold text-slate-900 dark:text-white mt-1">${schema.fullMinQs} Questions</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">PROCTORED CLOCK</div>
              <div class="text-base font-extrabold text-amber-600 mt-1">${schema.fullMins}:00 Minutes (Paused)</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">ACTIVE MODE TRACK</div>
              <div class="text-base font-extrabold text-emerald-600 mt-1">${schema.badge}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">LOGGED MOCKS (${modeKey})</div>
              <div class="text-base font-extrabold text-indigo-600 mt-1">${modeLogs.length} Mock(s)</div>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${schema.badge} Official Mock Ledger (${modeLogs.length} Logged)</h3>
              <p class="text-[11px] text-slate-500">Synchronized with <strong>Tab 7 Target &amp; Deficiency Forecaster</strong> for ${schema.badge}.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="window.resetMbaOfficialMockLogs()" class="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-extrabold cursor-pointer">&#8634; Reset / Clear Logs</button>
              <button type="button" onclick="window.selectUnifiedTab(7)" class="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-extrabold cursor-pointer">Open Tab 7 Target Forecaster &rarr;</button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="text-[10px] font-extrabold uppercase text-slate-400 bg-slate-50 dark:bg-slate-950">
                  <th class="py-2 px-3">Serial Mock ID</th>
                  <th class="py-2 px-3">Date &amp; Time</th>
                  <th class="py-2 px-3">Simulation Blueprint</th>
                  <th class="py-2 px-3">Score</th>
                  <th class="py-2 px-3">Accuracy</th>
                  <th class="py-2 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${modeLogs.length ? modeLogs.map(h => `
                  <tr class="border-t border-slate-200 dark:border-slate-800 text-xs">
                    <td class="py-2.5 px-3 font-mono font-extrabold text-indigo-600">${h.serialId}</td>
                    <td class="py-2.5 px-3 text-slate-500">${h.date || ""} ${h.time || ""}</td>
                    <td class="py-2.5 px-3 font-bold">${h.blueprint}</td>
                    <td class="py-2.5 px-3 font-extrabold text-emerald-600">${(h.score ?? h.netScore ?? 0)} / ${(h.maxScore || h.totalMarks || h.maxMarks || ((Array.isArray(h.questions) ? h.questions.length : 66) * (String(h.blueprint || "").includes("CAT") ? 3 : 1)))}</td>
                    <td class="py-2.5 px-3 font-bold">${h.accuracy}%</td>
                    <td class="py-2.5 px-3 text-right whitespace-nowrap">
                      <div class="inline-flex items-center gap-1.5 justify-end">
                        <button type="button" onclick="window.downloadMbaMockMarksheetAndScript('${h.serialId}')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-[11px] font-bold cursor-pointer">&#11015; Marksheet &amp; Script</button>
                        <button type="button" onclick="window.syncSpecificMbaMockToTab7('${h.serialId}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-extrabold cursor-pointer">Sync Tab 7 &rarr;</button>
                      </div>
                    </td>
                  </tr>
                `).join("") : `<tr><td colspan="6" class="py-5 text-center text-xs text-slate-400">No ${schema.fullMinQs}-Question simulations logged yet for <strong>${schema.badge}</strong>. Click <strong>Start Proctored Mock</strong> above to launch.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  };

  // ----------------------------------------------------------------------------
  // TAB 5: SECTIONAL & SPRINT PRACTICE MOCKS (VISIBLE IN HEADER NAV)
  // ----------------------------------------------------------------------------
  window._PRACTICE_SPRINT_IDX = 0;
  window.renderPracticeMocksTab5 = function (el) {
    const target = el || document.getElementById("main-workspace") || document.getElementById("tab-content");
    if (!target) return;
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    const sprints = schema.sprints || [];
    const idx = Math.min(sprints.length - 1, Math.max(0, Number(window._PRACTICE_SPRINT_IDX || 0)));
    const sp = sprints[idx];
    const serialId = window.buildSystematicSerialId(PORTAL, modeKey, true, `${sp.sec}${sp.count}`);

    const startPracticeFn = PORTAL === "GRE"
      ? `window.startGreProctoredMock(${sp.bpIdx || 1}, '${serialId}')`
      : (PORTAL === "GMAT"
        ? `window.startGmatProctoredMock(${sp.bpIdx || 1}, '${serialId}')`
        : `window.MOCK_PAPER_TYPE='${sp.sec === "VARC" ? "VARC_SPRINT" : (sp.sec === "DILR" ? "DILR_SPRINT" : "QUANT_SPRINT")}'; window.fetchNewRandomMock()`);

    target.innerHTML = `
      <div class="max-w-7xl mx-auto pt-4 pb-8 space-y-5">
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">${schema.badge} &bull; SECTIONAL &amp; SPRINT PRACTICE LAB</span>
            <h2 class="text-xl font-extrabold text-slate-900 dark:text-white mt-1">Timed Sectional &amp; Speed Sprints (Excluded from Tab 7 Forecaster)</h2>
            <p class="text-xs text-slate-500">Drill individual sections or high-difficulty pools under real timers with instant scorecards &amp; PDF solutions without skewing your Tab 7 baseline.</p>
          </div>
          <button type="button" onclick="window.selectUnifiedTab(4)" class="px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-extrabold cursor-pointer">
            &larr; Go to Proctored Mock (Tab 4)
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(4, sprints.length)} gap-3">
          ${sprints.map((item, i) => `
            <button type="button" onclick="window._PRACTICE_SPRINT_IDX=${i}; window.renderPracticeMocksTab5();"
              class="text-left p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${i === idx
                ? "bg-indigo-50/90 dark:bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm"
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300"}">
              <div>
                <div class="text-[10px] font-extrabold uppercase text-indigo-600">${item.tag}</div>
                <div class="text-sm font-extrabold text-slate-900 dark:text-white mt-1">${item.title}</div>
                <p class="text-[11px] text-slate-500 mt-1.5">${item.desc}</p>
              </div>
              <div class="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold text-indigo-600">
                <span>${item.count} Qs &bull; ${item.mins}m</span>
                <span>${i === idx ? "Selected ✓" : "Select →"}</span>
              </div>
            </button>
          `).join("")}
        </div>

        <div id="${PORTAL === "GRE" ? "gre-mock-stage" : (PORTAL === "GMAT" ? "gmat-mock-stage" : "cat-practice-stage")}" class="bg-white dark:bg-slate-900 border-2 border-amber-500/30 rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="text-[10px] font-extrabold uppercase text-amber-600">${sp.tag} &bull; PRACTICE SESSION ID: ${serialId}</div>
            <h3 class="text-xl font-extrabold text-slate-900 dark:text-white">${sp.title}</h3>
            <p class="text-xs text-slate-500">${sp.desc}</p>
          </div>
          <button type="button" onclick="${startPracticeFn}"
            class="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-extrabold shadow-lg cursor-pointer">
            &#9654; Start Practice Sprint (${sp.count} Qs &bull; ${sp.mins} Mins)
          </button>
        </div>
      </div>
    `;
  };

  // ----------------------------------------------------------------------------
  // TAB 7: MODE-ISOLATED TARGET LOCK & ACHIEVEMENT VS. DEFICIENCY FORECASTER
  // ----------------------------------------------------------------------------
  function loadTarget(schema) {
    const def = { s1: schema.sections[0].def, s2: schema.sections[1].def, s3: schema.sections[2].def, diff: "MODERATE", cat: "GEN" };
    try {
      const raw = JSON.parse(localStorage.getItem(schema.key) || "null");
      if (raw && typeof raw === "object") return { ...def, ...raw };
    } catch (_) {}
    return def;
  }

  function saveTarget(schema, obj) {
    try { localStorage.setItem(schema.key, JSON.stringify(obj)); } catch (_) {}
  }

  function getFullMocksForMode(modeKey, schema) {
    let list = [];
    try {
      const raw = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
      if (Array.isArray(raw)) list = raw;
    } catch (_) { list = []; }

    const targetMode = String(modeKey || "").toUpperCase();
    return list.filter(m => {
      if (!m || typeof m !== "object") return false;
      if (m.isSectional === true || String(m.type || "").toLowerCase() === "sectional") return false;
      const mMode = String(m.mode || m.modeKey || m.examMode || m.track || "").toUpperCase();
      if (mMode === targetMode) return true;
      if ((targetMode === "CAT" || targetMode === "STANDARD") && (m.isProctored === true || m.type === "full" || /^CAT-FULL|^GRE-FULL/i.test(String(m.serialId || "")))) {
        return true;
      }
      return false;
    });
  }

  function extractMockSectionValues(rec, schema) {
    if (!rec) return null;
    if (PORTAL === "GRE") {
      const ratio = Math.max(0, Math.min(1, Number(rec.score || 0) / Math.max(1, Number(rec.maxScore || 54))));
      const savedAwa = JSON.parse(localStorage.getItem("gre_awa_latest_v1") || "null");
      return {
        s1: Math.min(170, Math.max(130, Number(rec.quant170 || Math.round(130 + ratio * 40)))),
        s2: Math.min(170, Math.max(130, Number(rec.verbal170 || Math.round(130 + ratio * 38)))),
        s3: savedAwa ? Number(savedAwa.score) : Number(rec.awaScore || 4.5)
      };
    }
    if (PORTAL === "GMAT") {
      const ratio = Math.max(0, Math.min(1, Number(rec.score || 0) / Math.max(1, Number(rec.maxScore || 64))));
      const sec = Math.min(90, Math.max(60, Math.round(60 + ratio * 30)));
      return { s1: sec, s2: sec, s3: Math.max(60, sec - 1) };
    }
    if (typeof rec.s1 === "number" || typeof rec.s2 === "number" || typeof rec.s3 === "number") {
      return {
        s1: Math.max(0, Number(rec.s1 || 0)),
        s2: Math.max(0, Number(rec.s2 || 0)),
        s3: Math.max(0, Number(rec.s3 || 0))
      };
    }
    const ratio = Math.max(0, Math.min(1, Number(rec.score || 0) / Math.max(1, Number(rec.maxScore || schema.fullMinQs))));
    return {
      s1: Math.round(schema.sections[0].max * ratio),
      s2: Math.round(schema.sections[1].max * ratio),
      s3: Math.round(schema.sections[2].max * ratio)
    };
  }

  window._MBA_T7_MODE = "TARGET";
  window._MBA_T7_STATE = {};
  window._MBA_T7_MSG = "";
  window._MBA_T7_SYNCED_ID = null;

  function getActiveState(modeKey, schema) {
    if (!window._MBA_T7_STATE[modeKey]) {
      window._MBA_T7_STATE[modeKey] = loadTarget(schema);
    }
    return window._MBA_T7_STATE[modeKey];
  }

  window.mbaCommitTarget = function () {
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    saveTarget(schema, { ...getActiveState(modeKey, schema) });
    window._MBA_T7_MODE = "TARGET";
    window._MBA_T7_MSG = "Target Locked for " + schema.badge + " (" + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + ")";
    window.renderStreamlinedTab7();
  };

  window.mbaResetTarget = function () {
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    window._MBA_T7_STATE[modeKey] = { ...loadTarget(schema) };
    window._MBA_T7_MODE = "TARGET";
    window._MBA_T7_MSG = "Restored Locked Target (" + schema.badge + ")";
    window.renderStreamlinedTab7();
  };

  window.mbaSyncMock = function () {
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    const mocks = getFullMocksForMode(modeKey, schema);
    if (!mocks.length) {
      alert(`No completed ${schema.badge} Mock found in Tab 4 yet. Complete a Tab 4 Mock first.`);
      return;
    }
    const vals = extractMockSectionValues(mocks[0], schema);
    const st = getActiveState(modeKey, schema);
    st.s1 = vals.s1; st.s2 = vals.s2; st.s3 = vals.s3;
    window._MBA_T7_SYNCED_ID = mocks[0].serialId || modeKey;
    window._MBA_T7_MODE = "VERIFIED";
    window._MBA_T7_MSG = "";
    window.renderStreamlinedTab7();
  };

  window.mbaSliderInput = function (secId, rawVal) {
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    const sec = schema.sections.find(x => x.id === secId);
    if (!sec) return;
    const v = Math.min(sec.max, Math.max(sec.min, Number(rawVal) || sec.min));
    const st = getActiveState(modeKey, schema);
    st[secId] = v;
    if (window._MBA_T7_MODE === "VERIFIED") {
      window._MBA_T7_MODE = "TARGET";
      const b = document.getElementById("mba-mode-badge");
      if (b) {
        b.textContent = "MODE: DESIRED SELF-TARGET (" + schema.badge + ")";
        b.style.background = "#e0e7ff";
        b.style.color = "#3730a3";
      }
    }
    const rEl = document.getElementById("mba-rng-" + secId);
    const nEl = document.getElementById("mba-num-" + secId);
    if (rEl && Number(rEl.value) !== v) rEl.value = v;
    if (nEl && Number(nEl.value) !== v) nEl.value = v;
    window.updateStreamlinedTab7Readout();
  };

  window.mbaSelectDiff = function (v) {
    const modeKey = getActiveModeKey();
    getActiveState(modeKey, getSchema(modeKey)).diff = v;
    window.updateStreamlinedTab7Readout();
  };

  window.mbaSelectCat = function (v) {
    const modeKey = getActiveModeKey();
    getActiveState(modeKey, getSchema(modeKey)).cat = v;
    window.updateStreamlinedTab7Readout();
  };

  window.updateStreamlinedTab7Readout = function () {
    const out = document.getElementById("mba-t7-results");
    if (!out) return;
    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    const st = getActiveState(modeKey, schema);
    const locked = loadTarget(schema);
    const mocks = getFullMocksForMode(modeKey, schema);
    const latestMock = mocks[0] || null;
    const actualVals = extractMockSectionValues(latestMock, schema);
    const isTargetMode = (window._MBA_T7_MODE !== "VERIFIED");

    const diffObj = schema.diffs.find(d => d.val === st.diff) || schema.diffs[1];
    const catObj = schema.cats.find(c => c.val === st.cat) || schema.cats[0];
    const curComp = schema.computeComposite(st, diffObj.adj);
    const lockedComp = schema.computeComposite(locked, 0);
    const actualComp = actualVals ? schema.computeComposite(actualVals, 0) : null;
    const quotaEff = curComp.eff + catObj.bonus;
    const totalDeficiency = actualComp ? (lockedComp.eff - actualComp.eff) : null;

    out.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div style="padding:16px;border-radius:16px;background:${isTargetMode ? "#eef2ff" : "#ecfdf5"};border:1px solid ${isTargetMode ? "#c7d2fe" : "#a7f3d0"};">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:${isTargetMode ? "#4338ca" : "#047857"};">${isTargetMode ? "Target Preview (" + schema.badge + ")" : "Actual Verified Score"}</div>
          <div style="font-size:22px;font-weight:900;color:#0f172a;margin-top:2px;">${curComp.rawDisplay}</div>
          <div style="font-size:11px;font-weight:700;color:${isTargetMode ? "#4338ca" : "#047857"};margin-top:2px;">Calibrated: ${curComp.effDisplay}</div>
        </div>
        <div style="padding:16px;border-radius:16px;background:#ecfdf5;border:1px solid #a7f3d0;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#047857;">${isTargetMode ? "Tentative Expected Percentile" : "Actual Projected Percentile"}</div>
          <div style="font-size:22px;font-weight:900;color:#064e3b;margin-top:2px;">${curComp.pct}</div>
          <div style="font-size:11px;font-weight:700;color:#047857;margin-top:2px;">${curComp.subMeta}</div>
        </div>
        <div style="padding:16px;border-radius:16px;background:#f8fafc;border:1px solid #cbd5e1;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#475569;">${isTargetMode ? "Expected Admit Tier" : "Actual Admit Tier"} (${catObj.val})</div>
          <div style="font-size:12px;font-weight:800;color:#0f172a;margin-top:4px;line-height:1.35;">${curComp.tier}</div>
        </div>
      </div>

      <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:16px;padding:16px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <div>
            <div style="font-size:11px;font-weight:800;color:#4338ca;text-transform:uppercase;">ACHIEVEMENT VS. DEFICIENCY REMAINING MATRIX (${schema.badge})</div>
            <div style="font-size:11px;color:#475569;">${latestMock
              ? `Locked Target (<strong>${lockedComp.rawDisplay}</strong>) vs. Verified Tab 4 Mock <strong>${latestMock.serialId || modeKey}</strong> (<strong>${actualComp.rawDisplay}</strong>)`
              : `Locked Target: <strong>${lockedComp.rawDisplay}</strong> &bull; Complete a Tab 4 Mock for ${schema.badge} to populate Actual Achievement`}</div>
          </div>
          ${totalDeficiency !== null ? `
            <span style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;background:${totalDeficiency <= 0 ? "#d1fae5" : "#fef3c7"};color:${totalDeficiency <= 0 ? "#065f46" : "#92400e"};">
              ${totalDeficiency <= 0 ? `Target Surpassed (+${Math.abs(totalDeficiency)} ${schema.unit})` : `Total Deficiency: ${totalDeficiency} ${schema.unit}`}
            </span>
          ` : `<span style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;background:#e2e8f0;color:#334155;">0 Mocks Logged</span>`}
        </div>

        <div style="overflow-x:auto;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;">
          <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">
            <thead>
              <tr style="background:#f1f5f9;border-bottom:1px solid #cbd5e1;font-size:10px;font-weight:800;color:#475569;text-transform:uppercase;">
                <th style="padding:8px 12px;">Section</th>
                <th style="padding:8px 12px;">Locked Target</th>
                <th style="padding:8px 12px;">Achieved (Tab 4 Mock)</th>
                <th style="padding:8px 12px;">Deficiency / Surplus</th>
                <th style="padding:8px 12px;width:110px;">Completion</th>
              </tr>
            </thead>
            <tbody>
              ${schema.sections.map(sec => {
                const tVal = Number(locked[sec.id] || sec.min);
                const aVal = actualVals ? Number(actualVals[sec.id] || sec.min) : null;
                const gap = aVal !== null ? Number((tVal - aVal).toFixed(1)) : null;
                const pctBar = aVal !== null && (tVal - sec.min) > 0 ? Math.min(100, Math.max(0, Math.round(((aVal - sec.min) / (tVal - sec.min)) * 100))) : (aVal !== null && tVal === sec.min ? 100 : 0);
                return `
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <td style="padding:9px 12px;font-weight:800;color:#0f172a;">${sec.label.split("(")[0].trim()}</td>
                    <td style="padding:9px 12px;font-weight:700;color:#4338ca;">${tVal} / ${sec.max}</td>
                    <td style="padding:9px 12px;font-weight:800;color:#0f172a;">${aVal !== null ? `${aVal} / ${sec.max}` : "&mdash;"}</td>
                    <td style="padding:9px 12px;font-weight:800;color:${gap === null ? "#94a3b8" : (gap <= 0 ? "#047857" : "#be123c")};">
                      ${gap === null ? "Pending Mock" : (gap <= 0 ? `+${Math.abs(gap)} Surplus` : `-${gap} Remaining`)}
                    </td>
                    <td style="padding:9px 12px;">
                      <div style="width:100%;height:7px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
                        <div style="height:100%;background:${gap !== null && gap <= 0 ? "#059669" : "#4f46e5"};width:${pctBar}%;"></div>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
              <tr style="background:#f8fafc;font-weight:900;color:#0f172a;">
                <td style="padding:9px 12px;">OVERALL COMPOSITE</td>
                <td style="padding:9px 12px;color:#4338ca;">${lockedComp.rawDisplay}</td>
                <td style="padding:9px 12px;">${actualComp ? actualComp.rawDisplay : "&mdash;"}</td>
                <td style="padding:9px 12px;color:${totalDeficiency === null ? "#94a3b8" : (totalDeficiency <= 0 ? "#047857" : "#b45309")};">
                  ${totalDeficiency === null ? "Pending Mock" : (totalDeficiency <= 0 ? `+${Math.abs(totalDeficiency)} Surplus` : `-${totalDeficiency} Remaining`)}
                </td>
                <td style="padding:9px 12px;font-size:11px;color:#475569;">${actualComp ? Math.min(100, Math.max(0, Math.round((actualComp.eff / Math.max(1, lockedComp.eff)) * 100))) + "%" : "0%"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="space-y-2 pt-1">
        <div class="text-xs font-extrabold uppercase tracking-wider text-slate-700">${isTargetMode ? "Tentative B-School / Program Outcome at Selected Target" : "Actual B-School / Program Readiness from Synced Mock"}</div>
        ${schema.outcomes.map(o => {
          const gap = o.req - quotaEff;
          return `
            <div style="padding:12px 14px;border-radius:12px;border:1px solid #cbd5e1;background:#f8fafc;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
              <div><div style="font-weight:800;color:#0f172a;">${o.name}</div><div style="color:#475569;font-size:11px;">${o.sub}</div></div>
              <span style="padding:4px 12px;border-radius:999px;background:#ffffff;border:1px solid #cbd5e1;font-weight:800;color:${gap <= 0 ? "#047857" : "#4338ca"};">
                ${gap <= 0 ? "Achievable at This Score ✓" : `Need +${gap} ${schema.unit}`}
              </span>
            </div>
          `;
        }).join("")}
      </div>
    `;
  };

  window.renderStreamlinedTab7 = function (el) {
    const target = el || document.getElementById("main-workspace") || document.getElementById("tab-content");
    if (!target) return;

    const modeKey = getActiveModeKey();
    const schema = getSchema(modeKey);
    const st = getActiveState(modeKey, schema);
    const isTargetMode = (window._MBA_T7_MODE !== "VERIFIED");
    const mocks = getFullMocksForMode(modeKey, schema);

    target.innerHTML = `
      <div class="max-w-7xl mx-auto pt-4 pb-10 space-y-5">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div class="space-y-1">
                <span id="mba-mode-badge" style="display:inline-block;padding:3px 10px;border-radius:999px;font-size:10px;font-weight:800;text-transform:uppercase;background:${isTargetMode ? "#e0e7ff" : "#d1fae5"};color:${isTargetMode ? "#3730a3" : "#065f46"};">
                  ${isTargetMode ? (window._MBA_T7_MSG ? "✓ " + window._MBA_T7_MSG : "MODE: DESIRED SELF-TARGET (" + schema.badge + ")") : "MODE: SYNCED ACTUAL STRENGTH"}
                </span>
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 pt-1">${schema.kicker}</div>
                <h2 class="text-xl font-extrabold text-slate-900 dark:text-white">${schema.title}</h2>
                <div class="text-[11px] text-slate-500">Targets are isolated per exam track (<strong>${schema.badge}</strong>). Adjust sliders &amp; click <strong>Set Target</strong> to lock, or <strong>Sync Mock</strong> for Tab 4 actuals.</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;min-width:116px;">
                <button type="button" onclick="window.mbaCommitTarget();"
                  style="background:#4f46e5;color:#ffffff;border:none;border-radius:10px;padding:8px 12px;font-size:12px;font-weight:800;cursor:pointer;">
                  &#127919; Set Target
                </button>
                <button type="button" onclick="window.mbaResetTarget();"
                  style="background:#f1f5f9;color:#1e293b;border:1px solid #cbd5e1;border-radius:10px;padding:8px 12px;font-size:12px;font-weight:800;cursor:pointer;">
                  Reset Target
                </button>
                <button type="button" onclick="window.mbaSyncMock();"
                  style="background:#059669;color:#ffffff;border:none;border-radius:10px;padding:8px 12px;font-size:12px;font-weight:800;cursor:pointer;">
                  &#8635; Sync Mock
                </button>
              </div>
            </div>

            ${schema.sections.map(sec => `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-extrabold">
                  <span>${sec.label}</span>
                  <div class="flex items-center gap-1">
                    <input id="mba-num-${sec.id}" type="number" min="${sec.min}" max="${sec.max}" step="${sec.step}" value="${st[sec.id]}"
                      oninput="window.mbaSliderInput('${sec.id}', this.value);"
                      class="w-16 rounded-lg border border-slate-300 px-2 py-1 text-right font-mono font-extrabold text-indigo-700" />
                    <span class="text-slate-500">/ ${sec.max}</span>
                  </div>
                </div>
                <input id="mba-rng-${sec.id}" type="range" min="${sec.min}" max="${sec.max}" step="${sec.step}" value="${st[sec.id]}"
                  oninput="window.mbaSliderInput('${sec.id}', this.value);"
                  class="w-full accent-indigo-600 cursor-pointer" />
              </div>
            `).join("")}

            <div class="grid grid-cols-2 gap-3 pt-1 text-xs">
              <div>
                <label class="block font-extrabold text-slate-600 mb-1">${schema.diffLabel}</label>
                <select onchange="window.mbaSelectDiff(this.value);" class="w-full rounded-xl border border-slate-300 px-3 py-2 font-bold">
                  ${schema.diffs.map(d => `<option value="${d.val}" ${st.diff === d.val ? "selected" : ""}>${d.label}</option>`).join("")}
                </select>
              </div>
              <div>
                <label class="block font-extrabold text-slate-600 mb-1">${schema.catLabel}</label>
                <select onchange="window.mbaSelectCat(this.value);" class="w-full rounded-xl border border-slate-300 px-3 py-2 font-bold">
                  ${schema.cats.map(c => `<option value="${c.val}" ${st.cat === c.val ? "selected" : ""}>${c.label}</option>`).join("")}
                </select>
              </div>
            </div>

            <div style="padding:12px 14px;border-radius:12px;background:${isTargetMode ? "#eef2ff" : "#ecfdf5"};border:1px solid ${isTargetMode ? "#c7d2fe" : "#6ee7b7"};font-size:11px;color:#0f172a;">
              ${isTargetMode
                ? `<strong>&#127919; Mode-Isolated Target (${schema.badge}):</strong> ${mocks.length ? `Verified ${schema.badge} Mocks Logged: <strong>${mocks.length}</strong>.` : `0 ${schema.fullMinQs}-Q ${schema.badge} Mocks submitted yet — complete one in Tab 4.`}`
                : `<strong>&#10003; Synced Actual Strength:</strong> Showing verified marks from <strong>${window._MBA_T7_SYNCED_ID}</strong>. Click <strong>Reset Target</strong> to return to your locked target.`}
            </div>
          </div>

          <div class="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
            <div id="mba-t7-results" class="space-y-4"></div>

            <div class="overflow-x-auto pt-2 border-t border-slate-200">
              <div class="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">${schema.badge} Score vs. Percentile &amp; Admit Calibration Ladder</div>
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b border-slate-200 text-slate-500">
                    <th class="py-2 pr-3">Score Band</th>
                    <th class="py-2 pr-3">Percentile</th>
                    <th class="py-2">Target Admit Tier</th>
                  </tr>
                </thead>
                <tbody>
                  ${schema.ladder.map(r => `
                    <tr class="border-b border-slate-100">
                      <td class="py-2 pr-3 font-extrabold text-slate-900">${r[0]}</td>
                      <td class="py-2 pr-3 font-bold text-emerald-700">${r[1]}</td>
                      <td class="py-2 text-slate-600">${r[2]}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
    window.updateStreamlinedTab7Readout();
  };

  // ----------------------------------------------------------------------------
  // PERSISTENT 7-TAB HEADER BAR (IMMUNE TO renderCleanHeader OVERWRITES)
  // ----------------------------------------------------------------------------
  const TAB7_LABELS = PORTAL === "GRE"
    ? ["1. Quantitative Reasoning (QC & PS)", "2. Data Interpretation & AWA Lab", "3. Verbal Studio (TC, SE & RC)", "4. Proctored GRE Mock", "5. Sectional & Sprint Mocks", "6. Trap Doctor & AI Doubts", "7. GRE Score & Target Forecaster"]
    : (PORTAL === "GMAT"
      ? ["1. Quantitative Reasoning (Zero Geo)", "2. Data Insights (DS & TPA)", "3. Verbal Studio (CR & RC)", "4. Proctored GMAT Mock", "5. Sectional & Sprint Mocks", "6. Trap Doctor & AI Doubts", "7. Score & Target Forecaster"]
      : ["1. Quantitative Aptitude (QA)", "2. DILR Caselet Lab", "3. VARC Studio (RC & TITA)", "4. Proctored Mock Simulator", "5. Sectional & Sprint Mocks", "6. Trap Doctor & AI Doubts", "7. Score & Target Forecaster"]);

  window.ensureSevenTabBar = function () {
    const curNum = Number(window._ACTIVE_TAB_NUM || 1);
    const navButtons = Array.from(document.querySelectorAll("header button")).filter(b => /^[1-7]\./.test((b.textContent || "").trim()));
    if (!navButtons.length) return;
    const container = navButtons[0].parentElement;
    if (!container) return;

    const desiredHtml = TAB7_LABELS.map((lbl, idx) => {
      const n = idx + 1;
      const active = n === curNum;
      return `<button type="button" onclick="window.selectUnifiedTab(${n})"
        class="px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer ${active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-indigo-500'}">
        ${lbl}
      </button>`;
    }).join("");

    if (container.dataset.sevenTabActive !== `${curNum}_${PORTAL}`) {
      container.innerHTML = desiredHtml;
      container.dataset.sevenTabActive = `${curNum}_${PORTAL}`;
    }
  };

  // Wrap renderCleanHeader so it ALWAYS preserves the 7-tab navigation bar
  const origRenderCleanHeader = window.renderCleanHeader;
  if (typeof origRenderCleanHeader === "function") {
    window.renderCleanHeader = function () {
      origRenderCleanHeader.apply(this, arguments);
      window.ensureSevenTabBar();
    };
  }

  window.selectUnifiedTab = function (tabNum) {
    const n = Number(tabNum);
    window._ACTIVE_TAB_NUM = n;
    window.ACTIVE_TAB = n;
    window.IPM_STATE = window.IPM_STATE || {};
    window.IPM_STATE.activeTab = n === 4 ? "tab8" : (n === 5 ? "tab5_prac" : (n === 6 ? "tab4" : (n === 7 ? "tab6" : "tab" + n)));
    window.scrollTo(0, 0);
    const oldPgMount = document.getElementById("pgStudioLiveMount");
    if (oldPgMount && n >= 3) oldPgMount.remove();

    if (typeof window.renderCleanHeader === "function") window.renderCleanHeader();
    window.ensureSevenTabBar();

    const el = document.getElementById("main-workspace") || document.querySelector("main") || document.getElementById("tab-content");
    if (!el) return;
    el.id = "main-workspace";

    if (n === 1) {
      if (typeof window.renderQuantTab === "function") { el.innerHTML = ""; window.renderQuantTab(el); }
      else if (typeof window.renderTab1 === "function") { el.innerHTML = ""; window.renderTab1(el); }
    } else if (n === 2) {
      el.innerHTML = ""; window.renderTab2(el);
    } else if (n === 3) {
      el.innerHTML = ""; window.renderVerbalStudio3(el);
    } else if (n === 4) {
      el.innerHTML = ""; window.renderStreamlinedTab4(el);
    } else if (n === 5) {
      el.innerHTML = ""; window.renderPracticeMocksTab5(el);
    } else if (n === 6) {
      el.innerHTML = ""; window.renderTrapClinic5(el);
    } else if (n === 7) {
      window._MBA_T7_MODE = "TARGET";
      el.innerHTML = ""; window.renderStreamlinedTab7(el);
    }
  };

  const origSelectMode = window.selectExamMode;
  window.selectExamMode = function (idx) {
    window._ACTIVE_MODE_IDX = Number(idx);
    const savedTab = Number(window._ACTIVE_TAB_NUM || 1);
    if (typeof origSelectMode === "function") {
      origSelectMode(idx);
    }
    window._ACTIVE_TAB_NUM = savedTab;
    window.ensureSevenTabBar();
    if (savedTab === 4) window.renderStreamlinedTab4();
    else if (savedTab === 5) { window._PRACTICE_SPRINT_IDX = 0; window.renderPracticeMocksTab5(); }
    else if (savedTab === 7) { window._MBA_T7_MODE = "TARGET"; window.renderStreamlinedTab7(); }
  };

  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    const id = btn.id || "";
    const txt = (btn.textContent || "").trim();
    if (id.startsWith("mode-pill-") || txt.includes("GOALisB 198 CAT Exam Simulator") || txt.includes("XAT & Decision") || txt.startsWith("GOALisB Adaptive Speed Simulator") || txt.startsWith("SNAP Speed")) {
      setTimeout(() => {
        window.ensureSevenTabBar();
        const cur = Number(window._ACTIVE_TAB_NUM || 1);
        if (cur === 4) window.renderStreamlinedTab4();
        else if (cur === 5) { window._PRACTICE_SPRINT_IDX = 0; window.renderPracticeMocksTab5(); }
        else if (cur === 7) { window._MBA_T7_MODE = "TARGET"; window.renderStreamlinedTab7(); }
      }, 60);
    }
  });

  window.renderTab6 = window.renderStreamlinedTab7;
  window.renderTab7 = window.renderStreamlinedTab7;
  window.addEventListener("DOMContentLoaded", () => setTimeout(window.ensureSevenTabBar, 100));
  setTimeout(window.ensureSevenTabBar, 250);
  setTimeout(window.ensureSevenTabBar, 900);

  // LOCK ALL TAB 4 & TAB 5 ENTRYPOINTS AGAINST LEGACY ASYNC OVERWRITES (v4)
  window.renderMockSimulator4 = function (el) {
    window.renderStreamlinedTab4(el);
    return Promise.resolve();
  };
  window.renderTab4 = window.renderMockSimulator4;
  window.renderGreMockSimulator4 = window.renderMockSimulator4;
  window.renderGmatMockSimulator4 = window.renderMockSimulator4;
})();


// ==============================================================================
// CLEAN PROCTORED EXAM RUNNER, LEDGER ACTIONS & TOP-SUMMARY PDF MARKSHEET
// ==============================================================================
(function () {
  function resolveActiveCatMode() {
    if (typeof window.detectActiveCatPortalMode === "function") return window.detectActiveCatPortalMode();
    return window._ACTIVE_CAT_MODE || "CAT";
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(Number(sec || 0)));
    return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
  }

  function harvestQuestions() {
    const pool = [];
    const seen = new Set();

    function classifyByContent(qText, secRaw) {
      const s = `${secRaw} ${qText}`.toLowerCase();
      // 1. Strict Quant check FIRST (prevents clocks, profit %, markup, pipelines, algebra, matrices from entering DILR/VARC)
      if (/\b(acute angle|hour hand|minute hand|company's revenue increases|marks his goods|cost price|net profit|automated pipelines|working together at constant rates|matrix|invertible|det\(|adj\(|compound interest|simple interest|probability|bag a|minimum value|salary|cloth|population|election|ratio|alloy|pasture|proportional|alcohol|trains|pipes|cistern|cyclist|workers|remainder|equation|integer|algebra|geometry|logarithm|permutation|combination)\b/i.test(s)) {
        return "QA";
      }
      // 2. Strict VARC check (prevents idioms, word pairs, syllogisms, RC, summaries from entering DILR/QA)
      if (/\b(idiom|burn the midnight oil|synonym|antonym|vocabulary|word pair|completes the sentence|reticent|apprise|grammatically correct|para[-\s]?jumble|odd one out|summary prompt|passage:|reading comprehension|critical reasoning|syllogism|all laptops are devices|conclusions:\s*i\.)\b/i.test(s)) {
        return "VARC";
      }
      // 3. Strict DILR check
      if (/\b(dilr|caselet|round-robin|round robin|analysts.*from mumbai|revenue grows|market share falls|fractions is the largest|set \d+\s*q\d+|bar graph|pie chart|line graph|data table|venn|arrangement|scheduling)\b/i.test(s)) {
        return "DILR";
      }
      if (/varc|verbal|rc|para|reading|summary|odd/i.test(secRaw)) return "VARC";
      if (/dilr|lr|di|caselet/i.test(secRaw)) return "DILR";
      return "QA";
    }

    function add(raw, fallbackSec) {
      if (!raw || typeof raw !== "object") return;
      const qText = String(raw.question || raw.prompt || raw.text || raw.stem || raw.q || "")
        .replace(/^\s*(?:\[[^\]]+\]\s*)+/g, "")
        .replace(/\[GOALisB\s*805\s*Pool[^\]]*\]\s*/gi, "")
        .trim();
      let opts = raw.options || raw.choices || raw.opts;
      if (!opts && (raw.option_a || raw.a)) {
        opts = [raw.option_a || raw.a, raw.option_b || raw.b, raw.option_c || raw.c, raw.option_d || raw.d].filter(Boolean);
      }
      if (!qText || !Array.isArray(opts) || opts.length < 2) return;
      const key = qText.slice(0, 100).toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);

      const cleanOpts = opts.slice(0, 4).map(String);
      // Fix DILR Set 3 Q3 answer key ("6" -> "52")
      if (/solve EXACTLY ONE section\?/i.test(qText)) {
        const idx52 = cleanOpts.findIndex(o => o.trim() === "52");
        if (idx52 >= 0) raw = { ...raw, ans: idx52, answer: "52" };
        else { cleanOpts[0] = "52"; raw = { ...raw, ans: 0, answer: "52" }; }
      }

      let ansIdx = 0;
      if (typeof raw.ans === "number") ansIdx = raw.ans;
      else if (typeof raw.correct_index === "number") ansIdx = raw.correct_index;
      else if (typeof raw.answer === "number") ansIdx = raw.answer;
      else if (typeof raw.answer === "string") {
        const up = raw.answer.trim().toUpperCase();
        if (["A", "B", "C", "D", "E"].includes(up)) ansIdx = up.charCodeAt(0) - 65;
        else {
          const idx = cleanOpts.findIndex(o => o.trim().toLowerCase() === raw.answer.trim().toLowerCase());
          if (idx >= 0) ansIdx = idx;
        }
      }

      const secRaw = String(raw.section || raw.subject || raw.category || fallbackSec || "");
      const bucket = classifyByContent(qText, secRaw);
      const isTita = Boolean(raw.isTita || /tita/i.test(secRaw) || /tita/i.test(String(raw.type || "")));
      pool.push({
        bucket,
        q: qText,
        opts: cleanOpts,
        ans: Math.max(0, Math.min(3, ansIdx)),
        isTita,
        rationale: String(raw.explanation || raw.solution || raw.rationale || "Verify constraints and apply standard elimination.")
      });
    }

    // Curated unique VARC & DILR reserve items so full 66-Q CAT mocks NEVER repeat numbered clones
    const CURATED_VARC = [
      { section: "VARC", q: "Inference: When an author contrasts short-term algorithmic efficiency with institutional resilience, which conclusion follows?", opts: ["Optimizing solely for efficiency can heighten systemic fragility", "Institutions should abandon automated tools", "Resilience lowers quarterly productivity", "Algorithms cannot be tested"], ans: 0, rationale: "Contrast highlights systemic fragility when efficiency is pursued in isolation." },
      { section: "VARC", q: "Odd Sentence Out: Identify the sentence that does not belong to the coherent paragraph on behavioral economics: (A) Default enrollment dramatically boosts retirement savings participation. (B) Choice architecture nudges behavior without restricting freedom. (C) Central bank repo auctions manage overnight interbank liquidity. (D) Framing effects alter risk choices despite identical expected payouts.", opts: ["Sentence (A)", "Sentence (B)", "Sentence (C)", "Sentence (D)"], ans: 2, rationale: "Sentence (C) addresses monetary liquidity operations, whereas A, B, and D address behavioral choice architecture." },
      { section: "VARC", q: "Para-Jumble: Order sentences 1–4 into a coherent paragraph: (1) Yet surviving tax ledgers disproportionately capture elite urban commerce. (2) Cliometricians use digitized parish registers to estimate historical living standards. (3) Combining archival data with skeletal height records corrects this urban bias. (4) Without biological cross-checks, wage series overstate rural prosperity.", opts: ["2-1-4-3", "1-2-3-4", "2-4-1-3", "3-2-1-4"], ans: 0, rationale: "2 introduces digitized records; 1 notes urban bias; 4 states the distortion; 3 gives the methodological fix." },
      { section: "VARC", q: "Critical Reasoning (Weaken): Patients prescribed Drug K show 28% lower hospital readmission rates than untreated patients. Which finding most weakens the claim that Drug K reduces readmissions?", opts: ["Drug K is prescribed almost exclusively alongside intensive post-discharge home nursing.", "Drug K causes mild nausea in 4% of patients.", "Hospital readmissions peak during winter months.", "Generic equivalents of Drug K await regulatory approval."], ans: 0, rationale: "Post-discharge home nursing is a confounder that independently reduces readmissions." },
      { section: "VARC", q: "Para-Summary: While algorithmic news feeds curate relevant articles at near-zero marginal cost, filter-bubble dynamics can erode shared civic baselines when citizens inhabit disjoint information ecosystems.", opts: ["Algorithmic curation lowers distribution costs but risks fragmenting shared public discourse.", "Personalized feeds eliminate editorial bias across digital media.", "Marginal distribution costs prevent newsrooms from reaching online readers.", "Civic consensus depends solely on broadcast licensing."], ans: 0, rationale: "Synthesizes both low-cost curation and civic fragmentation risk." },
      { section: "VARC", q: "Vocabulary in Context: 'Although the committee's initial communiqué was deliberately ______, subsequent regulatory filings clarified every compliance deadline.'", opts: ["ambiguous", "lucid", "exhaustive", "redundant"], ans: 0, rationale: "'Although... clarified' requires an adjective meaning unclear ('ambiguous')." },
      { section: "VARC", q: "Inference: 'Randomized controlled trials balance both observed and unobserved confounders across treatment arms, whereas observational regressions rely on conditional ignorability.' What does this imply?", opts: ["Observational studies remain vulnerable to unmeasured omitted-variable bias.", "RCTs require larger sample sizes than observational datasets.", "Conditional ignorability guarantees causal identification without assumptions.", "Observational regressions outperform RCTs when confounders are hidden."], ans: 0, rationale: "Unlike randomization, conditional ignorability only controls for observed covariates." },
      { section: "VARC", q: "Para-Completion: 'Early industrial policy debates pitted state-led capital allocation against laissez-faire market discipline; modern industrial strategy instead focuses on ______.'", opts: ["targeted public-private co-investment in high-spillover R&D bottlenecks", "eliminating all intellectual property protections across manufacturing", "replacing commercial banks with centralized five-year production quotas", "abandoning export competitiveness in favor of autarky"], ans: 0, rationale: "Modern industrial policy bridges the binary dichotomy via targeted R&D co-investment." },
      { section: "VARC", q: "Grammar & Usage: Select the sentence free of dangling modifier or agreement errors.", opts: ["Having audited the subsidiary's ledgers, the CFO revised the annual guidance.", "Having audited the subsidiary's ledgers, the annual guidance was revised by the CFO.", "Neither the auditors nor the controller were aware of the off-balance-sheet liability.", "The board of directors have announced their decision to split the stock."], ans: 0, rationale: "The participial phrase 'Having audited...' properly modifies 'the CFO'." },
      { section: "VARC", q: "Argument Role: 'Carbon tariffs equalize compliance costs across borders. However, without technology-transfer subsidies, developing exporters face steep transitional losses.' What role does the second sentence play?", opts: ["It introduces an equity and transition caveat to the policy mechanism.", "It refutes the claim that carbon tariffs equalize compliance costs.", "It proves that developing exporters emit less carbon per unit of output.", "It concludes that all cross-border trade tariffs should be repealed."], ans: 0, rationale: "'However...' qualifies the tariff mechanism with a distributional/transition caveat." },
      { section: "VARC", q: "Critical Reasoning (Strengthen): 'Protected cycle lanes reduced cyclist injuries by 22% in adopting districts, proving physical barriers prevent collisions.' Which evidence best strengthens this?", opts: ["Unprotected parallel avenues in the same cities saw zero change in cyclist injury rates.", "Bicycle sales rose 15% nationwide during the study period.", "Helmet usage is mandatory for riders under age 18.", "Protected lanes cost 30% more per kilometer than painted lanes."], ans: 0, rationale: "A matched local control group with zero change rules out city-wide traffic confounders." },
      { section: "VARC", q: "Reading Comprehension (Tone): 'While techno-utopians hail generative models as imminent polymaths, empirical benchmarks reveal brittle failure modes whenever surface correlations shift.' The author's tone is best described as:", opts: ["Measured skepticism", "Unbridled enthusiasm", "Nostalgic resignation", "Polemical hostility"], ans: 0, rationale: "Contrasting utopian hype with empirical brittleness reflects measured skepticism." },
      { section: "VARC", q: "Para-Jumble: Order sentences 1–4: (1) Consequently, central banks now monitor non-bank leverage alongside traditional deposit ratios. (2) Shadow banking intermediaries perform maturity transformation without explicit deposit insurance. (3) During liquidity freezes, runnable wholesale funding can trigger rapid fire-sale spirals. (4) This structural vulnerability remained underappreciated until the 2008 financial crisis.", opts: ["2-3-4-1", "1-2-3-4", "2-4-1-3", "3-2-1-4"], ans: 0, rationale: "2 defines shadow banking; 3 explains fire-sale risk; 4 notes historical recognition; 1 states the policy response." },
      { section: "VARC", q: "Odd Sentence Out: Identify the sentence that disrupts paragraph coherence: (A) Deep-ocean hydrothermal vents sustain chemosynthetic ecosystems independent of solar photosynthesis. (B) Tube worms rely on symbiotic bacteria to oxidize hydrogen sulfide into organic carbon. (C) Stratospheric ozone depletion increases ultraviolet-B radiation reaching polar surface waters. (D) Studying vent extremophiles informs astrobiological models of icy ocean moons.", opts: ["Sentence (A)", "Sentence (B)", "Sentence (C)", "Sentence (D)"], ans: 2, rationale: "Sentence (C) discusses stratospheric ozone and surface UV, whereas A, B, and D focus on deep-sea hydrothermal ecosystems." }
    ];

    const CURATED_DILR = [
      { section: "DILR", q: "Scheduling Logic: Four analysts (P, Q, R, S) audit 4 portfolios in distinct slots 1–4. If P precedes Q and R is not in slot 4, how many valid schedules exist?", opts: ["6", "8", "9", "12"], ans: 2, rationale: "12 permutations have P before Q; subtracting the 3 with R in slot 4 yields 9." },
      { section: "DILR", q: "Data Table: A SaaS firm's ARR grew from $40M to $52M while customers rose from 800 to 1,000. By what percentage did Average Revenue Per Account (ARPA) increase?", opts: ["4%", "5%", "8%", "10%"], ans: 0, rationale: "Initial ARPA = $50,000; New ARPA = $52,000 => +$2,000/$50,000 = +4%." },
      { section: "DILR", q: "Logical Venn: Among 150 MBA applicants, 90 target Finance, 75 target Consulting, and 20 target neither. How many target ONLY Consulting?", opts: ["35", "40", "45", "55"], ans: 1, rationale: "Union = 130; Both = 90 + 75 - 130 = 35; Consulting only = 75 - 35 = 40." },
      { section: "DILR", q: "Knockout Tournament: In a single-elimination tournament with 16 teams, how many total matches are required to crown a champion?", opts: ["15", "16", "14", "8"], ans: 0, rationale: "Each match eliminates 1 team; eliminating 15 of 16 teams requires exactly 15 matches." },
      { section: "DILR", q: "Linear Arrangement: Six directors (A, B, C, D, E, F) sit in a row facing North. B is second to the left of D; E sits at the extreme right; A sits between B and D. Who sits immediately left of D?", opts: ["A", "B", "C", "F"], ans: 0, rationale: "B second left of D with A between them forms the contiguous block B-A-D." },
      { section: "DILR", q: "Data Sufficiency: What is the two-digit integer N? (1) Sum of its digits is 11. (2) Reversing its digits increases N by 27.", opts: ["BOTH statements TOGETHER are sufficient", "Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "NEITHER statement is sufficient"], ans: 0, rationale: "x + y = 11 and (10y + x) - (10x + y) = 27 => y - x = 3 => x = 4, y = 7 (N = 47)." },
      { section: "DILR", q: "Caselet Matrix: Three consultants (X, Y, Z) cover three cities (Mumbai, Delhi, Pune) on Mon, Wed, Fri (one per day). X is in Mumbai on Mon; Y works on Fri and is not in Delhi. Which city does Z cover on Wed?", opts: ["Delhi", "Mumbai", "Pune", "Cannot be determined"], ans: 0, rationale: "X=Mon(Mumbai), Y=Fri(Pune, since not Delhi), leaving Z=Wed(Delhi)." },
      { section: "DILR", q: "Network Flow: Source S sends units to Hub A (cap 10) and Hub B (cap 8). Hub A sends to Sink T (cap 6) and Hub B (cap 4). Hub B sends to Sink T (cap 11). What is the maximum flow from S to T?", opts: ["14", "16", "17", "18"], ans: 2, rationale: "S->A carries 10 (6 to T, 4 to B); S->B carries 7; B receives 11 and sends 11 to T => 6 + 11 = 17." },
      { section: "DILR", q: "Truth-Tellers & Liars: Four finalists (A, B, C, D) make one statement each: A: 'B won.' B: 'D won.' C: 'I did not win.' D: 'B is lying.' Exactly ONE tells the truth. Who won?", opts: ["A", "B", "C", "D"], ans: 2, rationale: "B and D contradict each other, so one of them is the sole truth-teller; hence C ('I did not win') is false, so C won." },
      { section: "DILR", q: "3-Set Venn Maxima-Minima: In a cohort of 120 students, 90 take Finance, 85 take Strategy, and 80 take Analytics. What is the MINIMUM number taking all three electives?", opts: ["10", "15", "20", "25"], ans: 1, rationale: "min(all 3) = max(0, 90 + 85 + 80 - 2*120) = 255 - 240 = 15." },
      { section: "DILR", q: "Round-Robin Points: In a 6-team single round-robin league (2 pts win, 1 pt draw, 0 loss), 4 matches end in a draw. What is the sum of points across all 6 teams?", opts: ["26", "28", "30", "34"], ans: 2, rationale: "Total matches = 6C2 = 15; every match awards 2 points total regardless of draw => 15 * 2 = 30." },
      { section: "DILR", q: "Bar Chart Logic: Division X revenue fell 10% from $200M while operating margin rose from 15% to 20%. Division Y revenue rose 25% from $160M while operating margin fell from 20% to 15%. What is the net change in combined operating profit?", opts: ["+$4.0M", "+$2.0M", "-$2.0M", "$0.0M"], ans: 0, rationale: "Div X: $36M vs $30M (+$6M). Div Y: $30M vs $32M (-$2M). Net change = +$4.0M." },
      { section: "DILR", q: "Grid Path Counting: How many shortest paths exist from bottom-left (0,0) to top-right (4,3) on a rectangular street grid moving only Right or Up?", opts: ["21", "28", "35", "42"], ans: 2, rationale: "(4 + 3)! / (4! * 3!) = 7! / (24 * 6) = 35 shortest paths." },
      { section: "DILR", q: "Circular Table Logic: Six executives (P, Q, R, S, T, U) sit around a circular table facing the center. P is opposite S; Q is second to the left of P; R sits between P and T. Who sits immediately to the left of P?", opts: ["U", "Q", "R", "T"], ans: 0, rationale: "Facing center, 1st left of 6 o'clock (P) is 8 o'clock (U), between P and Q (10 o'clock)." },
      { section: "DILR", q: "Alternator Logic: A Truth-teller (both true), a Liar (both false), and an Alternator (one true, one false) each make 2 statements. What is the exact total number of FALSE statements made across all three speakers?", opts: ["2", "3", "4", "5"], ans: 1, rationale: "False statement counts: Truth-teller = 0, Liar = 2, Alternator = 1 => 0 + 2 + 1 = 3 false statements." }
    ];

    Object.keys(window).forEach(k => {
      if (!/bank|question|core|varc|dilr|quant|pyq|drill|module|archive|official/i.test(k)) return;
      const v = window[k];
      if (Array.isArray(v)) v.forEach(it => add(it, k));
      else if (v && typeof v === "object" && !v.nodeType) {
        Object.entries(v).forEach(([sk, sv]) => { if (Array.isArray(sv)) sv.forEach(it => add(it, sk)); });
      }
    });

    CURATED_VARC.forEach(it => add(it, "VARC"));
    CURATED_DILR.forEach(it => add(it, "DILR"));
    return pool;
  }

  function buildPaper(totalQs, pool) {
    const plan = totalQs === 75
      ? [
          { bucket: "VARC", label: "VALR • Section 1 (55 Mins)", count: 26, scheme: "MCQ (+1 / -0.25)" },
          { bucket: "DILR", label: "Decision Making • Section 2 (50 Mins)", count: 21, scheme: "MCQ (+1 / -0.25)" },
          { bucket: "QA", label: "QADI • Section 3 (60 Mins)", count: 28, scheme: "MCQ (+1 / -0.25)" }
        ]
      : [
          { bucket: "VARC", label: "VARC • Section 1 (40 Mins)", count: Math.round(totalQs * (24 / 66)), scheme: "MCQ (+3 / -1)" },
          { bucket: "DILR", label: "DILR • Section 2 (40 Mins)", count: Math.round(totalQs * (20 / 66)), scheme: "MCQ (+3 / -1)" },
          { bucket: "QA", label: "Quantitative Aptitude • Section 3 (40 Mins)", count: totalQs - Math.round(totalQs * (24 / 66)) - Math.round(totalQs * (20 / 66)), scheme: "MCQ (+3 / -1)" }
        ];

    const buckets = { VARC: [], DILR: [], QA: [] };
    pool.forEach(it => { if (buckets[it.bucket]) buckets[it.bucket].push(it); });
    const cursors = { VARC: 0, DILR: 0, QA: 0 };
    const paper = [];

    plan.forEach(sec => {
      const list = buckets[sec.bucket] || [];
      for (let i = 0; i < sec.count; i++) {
        if (cursors[sec.bucket] < list.length) {
          const item = list[cursors[sec.bucket]++];
          paper.push({ ...item, sec: sec.label, scheme: item.isTita ? "TITA (+3 / 0)" : sec.scheme });
        } else {
          const n = paper.length + 1;
          const k = 2 + (n % 5);
          paper.push({ bucket: "QA", sec: sec.label, scheme: sec.scheme, isTita: false, q: `Quantitative Aptitude (${n}): If $\\log_2(x - ${k}) + \\log_2(x + ${k}) = 3$, find the positive value of $x$.`, opts: [`$${Math.round(Math.sqrt(8 + k * k))}$`, `$${k + 1}$`, `$${k + 3}$`, `$${k + 4}$`], ans: 0, rationale: `$x^2 - ${k}^2 = 8 \\implies x = \\sqrt{${8 + k * k}}$.` });
        }
      }
    });
    return paper.slice(0, totalQs);
  }

  window.resetMbaOfficialMockLogs = function () {
    const modeKey = resolveActiveCatMode();
    if (!confirm(`Clear all logged ${modeKey} mocks from the Official Mock Ledger? Next attempt will restart from #01.`)) return;
    try {
      const hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
      const kept = Array.isArray(hist) ? hist.filter(m => String(m.mode || m.modeKey || "").toUpperCase() !== String(modeKey).toUpperCase()) : [];
      localStorage.setItem("ipm_mock_history_v1", JSON.stringify(kept));
    } catch (_) {}
    localStorage.removeItem("cat_proctored_ledger");
    window._MBA_T7_SYNCED_ID = null;
    window._MBA_T7_MODE = "TARGET";
    if (typeof window.renderCleanHeader === "function") window.renderCleanHeader();
    if (typeof window.renderStreamlinedTab4 === "function") window.renderStreamlinedTab4();
  };

  window.syncSpecificMbaMockToTab7 = function (serialId) {
    window.selectUnifiedTab(7);
    setTimeout(() => {
      const hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
      const rec = hist.find(m => m.serialId === serialId);
      if (rec) {
        const modeKey = resolveActiveCatMode();
        window._MBA_T7_STATE[modeKey] = {
          ...(window._MBA_T7_STATE[modeKey] || {}),
          s1: Number(rec.s1 || 0),
          s2: Number(rec.s2 || 0),
          s3: Number(rec.s3 || 0)
        };
        window._MBA_T7_SYNCED_ID = rec.serialId;
        window._MBA_T7_MODE = "VERIFIED";
        window._MBA_T7_MSG = "";
        window.renderStreamlinedTab7();
      } else if (typeof window.mbaSyncMock === "function") {
        window.mbaSyncMock();
      }
    }, 80);
  };

  window.downloadMbaMockMarksheetAndScript = function (serialId) {
    const hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
    const rec = hist.find(m => m.serialId === serialId);
    if (!rec) { alert("Mock record not found in ledger."); return; }

    const candidate = (function () {
      const titleCase = s => String(s || "").trim().replace(/\b\w/g, c => c.toUpperCase());
      const badges = Array.from(document.querySelectorAll("header button, header span, header div"));
      for (const el of badges) {
        if (el.children.length > 2) continue;
        const m = (el.textContent || "").trim().match(/^[^\w]*([a-zA-Z][a-zA-Z0-9_ .-]{1,30}?)\s*\|\s*(?:Target|Mocks|Readiness)/i);
        if (m && m[1] && !/guest/i.test(m[1])) return titleCase(m[1]);
      }
      for (const k of ["ipm_user_profile", "goalisb_exam_prep_profile_v1", "goalisb_auth_user", "goalisb_user"]) {
        try {
          const u = JSON.parse(localStorage.getItem(k) || "{}");
          const nm = u.full_name || u.name || u.username;
          if (nm && !/guest/i.test(nm)) return titleCase(nm);
        } catch (_) {}
      }
      return "Candidate";
    })();

    const win = window.open("", "_blank", "width=980,height=880");
    if (!win) { alert("Please allow popups to download the Diagnostic Marksheet & Answer Script PDF."); return; }

    const totalQs = rec.totalQs || 66;
    const cCnt = Number(rec.correct || 0);
    const wCnt = Number(rec.wrong || 0);
    const uCnt = typeof rec.unattempted === "number" ? rec.unattempted : Math.max(0, totalQs - cCnt - wCnt);
    const secRows = Array.isArray(rec.sectionSummary) && rec.sectionSummary.length
      ? rec.sectionSummary
      : [
          { section: "VARC (Section 1)", qs: 24, correct: 0, wrong: 0, unattempted: 24, marks: rec.s1 || 0, maxMarks: 72 },
          { section: "DILR (Section 2)", qs: 20, correct: 0, wrong: 0, unattempted: 20, marks: rec.s2 || 0, maxMarks: 60 },
          { section: "Quantitative Aptitude (Section 3)", qs: 22, correct: 0, wrong: 0, unattempted: 22, marks: rec.s3 || 0, maxMarks: 66 }
        ];

    const items = Array.isArray(rec.breakdown) ? rec.breakdown : [];
    const questionsHtml = items.length ? items.map((q, idx) => {
      const unatt = q.isUnattempted || !String(q.userChoice || "").trim();
      const cls = unatt ? "q-unatt" : (q.isCorrect ? "q-ok" : "q-bad");
      const status = unatt ? "Unattempted (0 Marks)" : (q.isCorrect ? `✓ Correct (+${q.marksDelta ?? 3} Marks)` : `✕ Incorrect (${q.marksDelta ?? -1} Marks)`);
      return `
        <div class="q-card ${cls}">
          <div class="q-head">
            <div><strong>Question ${q.qNo || (idx + 1)} of ${totalQs} &bull; ${q.sec || "Section"}</strong> <span class="scheme">(${q.scheme || "MCQ +3 / -1"})</span></div>
            <div class="st">${status}</div>
          </div>
          <div class="q-prompt">${String(q.q || q.prompt || "").replace(/\[(?:IPMAT|JIPMAT|GRE|GMAT|IIM\s+Bangalore)[^\]]*\]\s*/gi, "")}</div>
          <div class="resp">
            <div><strong>Your Submitted Response:</strong> ${q.userChoice || "(No response submitted)"}</div>
            <div style="margin-top:4px;"><strong style="color:#065f46;">Correct Answer:</strong> ${q.correctChoice}</div>
            ${q.rationale ? `<div style="margin-top:4px;color:#334155;"><strong>Solution:</strong> ${q.rationale}</div>` : ""}
          </div>
        </div>
      `;
    }).join("") : `<div class="q-card"><p>Sectional Score Summary: S1 = ${rec.s1 || 0} &bull; S2 = ${rec.s2 || 0} &bull; S3 = ${rec.s3 || 0}.</p></div>`;

    const ts = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
    win.document.open();
    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>GOALisB_CAT_Score_Report_${rec.serialId.replace(/#/g, "")}_${candidate.replace(/\s+/g, "_")}_${ts}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"><\/script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js"><\/script>
  <style>
    @page { size: A4 portrait; margin: 11mm 13mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; margin: 0; padding: 12px; font-size: 12px; line-height: 1.48; }
    .top { display: flex; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 12px; gap: 12px; }
    .eng { font-size: 10px; font-weight: 800; color: #4f46e5; text-transform: uppercase; letter-spacing: 0.6px; }
    .ttl { font-size: 19px; font-weight: 900; margin: 2px 0 4px; }
    .meta { font-size: 11px; color: #334155; }
    .right { text-align: right; min-width: 220px; }
    .big { font-size: 20px; font-weight: 900; }
    .sub { font-size: 10.5px; color: #475569; margin-top: 2px; }
    .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
    .box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 7px 10px; background: #f8fafc; }
    .lbl { font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase; display: block; }
    .val { font-size: 12px; font-weight: 800; margin-top: 2px; display: block; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 11px; }
    th { background: #f1f5f9; text-align: left; padding: 6px 9px; border: 1px solid #cbd5e1; font-size: 10px; text-transform: uppercase; }
    td { padding: 6px 9px; border: 1px solid #cbd5e1; }
    .q-card { border: 1px solid #cbd5e1; border-radius: 9px; padding: 10px 12px; margin-bottom: 9px; page-break-inside: avoid; }
    .q-ok { border-left: 4px solid #059669; }
    .q-bad { border-left: 4px solid #e11d48; }
    .q-unatt { border-left: 4px solid #94a3b8; }
    .q-head { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; padding-bottom: 5px; border-bottom: 1px solid #e2e8f0; }
    .scheme { color: #4f46e5; font-weight: 700; }
    .st { font-weight: 800; }
    .q-prompt { font-weight: 600; margin-bottom: 7px; }
    .resp { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 7px; padding: 7px 10px; font-size: 11px; }
    .katex-mathml { display: none !important; }
  </style>
</head>
<body>
  <div class="top">
    <div>
      <div class="eng">GOALisB CAT EVALUATION ENGINE</div>
      <div class="ttl">CAT Format DIAGNOSTIC SCORE REPORT</div>
      <div class="meta"><strong>Candidate:</strong> ${candidate} &nbsp;|&nbsp; <strong>Assessment Serial ID:</strong> ${rec.serialId} &nbsp;|&nbsp; <strong>Date:</strong> ${rec.date}</div>
    </div>
    <div class="right">
      <div class="big">SCORE AWARDED: ${(rec.score ?? rec.netScore ?? 0)} / ${(rec.maxScore || rec.totalMarks || rec.maxMarks || ((Array.isArray(rec.questions) ? rec.questions.length : 66) * (String(rec.blueprint || "").includes("CAT") ? 3 : 1)))}</div>
      <div class="sub"><strong>ACCURACY:</strong> ${rec.accuracy}% (${cCnt}C / ${wCnt}W / ${uCnt}U)</div>
      <div class="sub"><strong>PACE PER Q:</strong> ${rec.pacePerQ || "0.1"}s/Q &nbsp;|&nbsp; <strong>VERDICT:</strong> ${rec.pacingVerdict || "Rushed (High Risk of Operational Slips)"}</div>
    </div>
  </div>
  <div class="grid4">
    <div class="box"><span class="lbl">Time Allocated</span><span class="val">${rec.timeAllocatedStr || "120m 00s"}</span></div>
    <div class="box"><span class="lbl">Time Taken</span><span class="val">${rec.timeTakenStr || "0m 05s"}</span></div>
    <div class="box"><span class="lbl">Blueprint / Scale</span><span class="val">${rec.blueprint}</span></div>
    <div class="box"><span class="lbl">Attempt Distribution</span><span class="val">${cCnt} Correct &bull; ${wCnt} Wrong &bull; ${uCnt} Unattempted</span></div>
  </div>
  <table>
    <thead><tr><th>Section</th><th>Questions</th><th>Correct / Wrong / Unattempted</th><th>Marks Awarded</th></tr></thead>
    <tbody>${secRows.map(s => `<tr><td><strong>${s.section}</strong></td><td>${s.qs} Qs</td><td>${s.correct}C / ${s.wrong}W / ${s.unattempted}U</td><td><strong>${s.marks} / ${s.maxMarks}</strong></td></tr>`).join("")}</tbody>
  </table>
  <div style="font-size:11px;font-weight:900;text-transform:uppercase;margin-bottom:8px;">EVALUATED ANSWER SCRIPT & VERIFIED SOLUTIONS (${totalQs} Questions)</div>
  ${questionsHtml}
  <script>
    window.onload = function () {
      if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false });
      setTimeout(function () { window.print(); }, 400);
    };
  <\/script>
<footer style="margin-top:20px;padding-top:10px;border-top:1px solid #cbd5e1;font-size:10px;color:#64748b;text-align:center;">CAT (Common Admission Test) is conducted by the Indian Institutes of Management (IIMs). GOALisB is an independent test-preparation platform and is not affiliated with, endorsed, or approved by any IIM. All practice items and simulators are original GOALisB creations.</footer></body>
</html>`);
    win.document.close();
  };

  function launchCatProctoredRunner(triggerBtn) {
const modeKey = resolveActiveCatMode();
let totalQs = 66, totalMins = 120;
const txt = triggerBtn ? triggerBtn.textContent : "";
const qm = txt.match(/(\d+)\s*Qs/i);
const mm = txt.match(/(\d+)\s*Mins/i);
if (qm) totalQs = Number(qm[1]);
if (mm) totalMins = Number(mm[1]);

const paper = buildPaper(totalQs, harvestQuestions());
const timeAllocatedSec = totalMins * 60;
const startedAt = Date.now();
const answers = new Array(paper.length).fill(-1);
const qLatencySec = new Array(paper.length).fill(0);
let currIdx = 0;
let secsLeft = timeAllocatedSec;
let currQStart = Date.now();

const headerEl = document.querySelector("header");
if (headerEl) headerEl.style.display = "none";

let overlay = document.getElementById("universalProctoredExamRunner");
if (!overlay) {
  overlay = document.createElement("div");
  overlay.id = "universalProctoredExamRunner";
  document.body.appendChild(overlay);
}

if (window._univProctoredTimer) clearInterval(window._univProctoredTimer);

const fmtClock = (s) => {
  const sec = Math.max(0, Math.floor(s));
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
};

const recordCurrentLatency = () => {
  const delta = Math.max(0, Math.round((Date.now() - currQStart) / 1000));
  qLatencySec[currIdx] += delta;
  currQStart = Date.now();
};

const cleanupOverlay = () => {
  clearInterval(window._univProctoredTimer);
  if (headerEl) headerEl.style.display = "";
  overlay.remove();
};

const handleSubmit = () => {
  recordCurrentLatency();
  cleanupOverlay();
  const timeTakenSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
  const pacePerQ = (timeTakenSec / paper.length).toFixed(1);
  const pacingVerdict = Number(pacePerQ) < 15 ? "Rushed (High Risk of Operational Slips)" : "Balanced Exam Pacing";

  let correct = 0, wrong = 0, unattempted = 0;
  const secStats = {};
  const breakdown = paper.map((it, idx) => {
    const uIdx = answers[idx];
    const isUnatt = uIdx < 0;
    const isRight = uIdx === it.ans;
    let delta = 0;
    if (isUnatt) unattempted++;
    else if (isRight) { correct++; delta = 3; }
    else { wrong++; delta = it.isTita ? 0 : -1; }

    if (!secStats[it.sec]) secStats[it.sec] = { section: it.sec, qs: 0, correct: 0, wrong: 0, unattempted: 0, marks: 0, maxMarks: 0 };
    secStats[it.sec].qs++;
    secStats[it.sec].maxMarks += 3;
    secStats[it.sec].marks += delta;
    if (isUnatt) secStats[it.sec].unattempted++;
    else if (isRight) secStats[it.sec].correct++;
    else secStats[it.sec].wrong++;

    return {
      qNo: idx + 1,
      sec: it.sec,
      scheme: it.scheme,
      q: String(it.q).slice(0, 260),
      userChoice: uIdx >= 0 ? String(it.opts[uIdx]).slice(0, 140) : "",
      correctChoice: String(it.opts[it.ans]).slice(0, 140),
      isCorrect: isRight,
      isUnattempted: isUnatt,
      marksDelta: delta,
      latencySec: qLatencySec[idx],
      rationale: String(it.rationale || "").slice(0, 220)
    };
  });

  const sList = Object.values(secStats);
  const scaled = Math.max(0, Math.max(0, sList[0] ? sList[0].marks : 0) + Math.max(0, sList[1] ? sList[1].marks : 0) + Math.max(0, sList[2] ? sList[2].marks : 0));
  const maxScale = totalQs === 75 ? 75 : 198;
  const accuracy = Math.round((correct / paper.length) * 100);
  const serialId = window.buildSystematicSerialId("CAT", modeKey, false, "");

  let hist = [];
  try { hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]"); } catch (_) { hist = []; }
  if (!Array.isArray(hist)) hist = [];

  const entry = {
    serialId,
    mode: modeKey,
    modeKey: modeKey,
    isProctored: true,
    isSectional: false,
    blueprint: `Full GOALisB ${modeKey} Simulation (${paper.length} Qs)`,
    score: scaled,
    maxScore: maxScale,
    accuracy,
    s1: Math.max(0, sList[0] ? sList[0].marks : 0),
    s2: Math.max(0, sList[1] ? sList[1].marks : 0),
    s3: Math.max(0, sList[2] ? sList[2].marks : 0),
    totalQs: paper.length,
    correct,
    wrong,
    unattempted,
    timeAllocatedStr: formatDuration(timeAllocatedSec),
    timeTakenStr: formatDuration(timeTakenSec),
    pacePerQ,
    pacingVerdict,
    sectionSummary: sList,
    breakdown,
    date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  hist.unshift(entry);
  try {
    localStorage.setItem("ipm_mock_history_v1", JSON.stringify(hist));
  } catch (_) {
    localStorage.setItem("ipm_mock_history_v1", JSON.stringify(hist.map((it, i) => i === 0 ? it : { ...it, breakdown: [] })));
  }

  if (typeof window.renderCleanHeader === "function") window.renderCleanHeader();
  if (typeof window.renderStreamlinedTab4 === "function") window.renderStreamlinedTab4();

  const newStage = document.getElementById("cat-mock-stage");
  if (newStage) {
    const banner = document.createElement("div");
    banner.className = "mt-4 p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-500 flex flex-wrap items-center justify-between gap-3 text-xs";
    banner.innerHTML = `
      <div>
        <div class="font-extrabold uppercase text-emerald-700">Proctored Mock Saved &bull; ${serialId}</div>
        <div class="text-xl font-black text-slate-900 mt-0.5">Score Awarded: ${scaled} / ${maxScale} (${accuracy}% Accuracy &bull; ${correct}C / ${wrong}W / ${unattempted}U)</div>
        <div class="text-slate-600 mt-0.5">Time Allocated: <strong>${entry.timeAllocatedStr}</strong> &bull; Time Taken: <strong>${entry.timeTakenStr}</strong> &bull; Pace: <strong>${pacePerQ}s/Q</strong></div>
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" onclick="window.downloadMbaMockMarksheetAndScript('${serialId}')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold cursor-pointer">&#11015; Marksheet &amp; Script</button>
        <button type="button" onclick="window.syncSpecificMbaMockToTab7('${serialId}')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold cursor-pointer">Sync Tab 7 &rarr;</button>
      </div>
    `;
    newStage.insertAdjacentElement("afterend", banner);
  }
};

const renderSingleQuestion = () => {
  const item = paper[currIdx];
  const answeredCount = answers.filter(a => a >= 0).length;
  const curLat = qLatencySec[currIdx] + Math.max(0, Math.round((Date.now() - currQStart) / 1000));
  const letters = ["A", "B", "C", "D", "E"];

  overlay.className = "fixed inset-0 z-50 bg-slate-100/95 overflow-y-auto flex items-center justify-center p-4 sm:p-6";
  overlay.innerHTML = `
    <div class="w-full max-w-5xl bg-white border border-slate-200 rounded-3xl shadow-xl p-6 sm:p-8 space-y-5">
      <div class="space-y-1">
        <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
          ${modeKey} STANDARD (${paper.length} QS) &bull; PROCTORED ${modeKey} EXAM ACTIVE
        </div>
        <div class="text-sm sm:text-base text-slate-800">
          <strong class="font-black text-slate-950">Question ${currIdx + 1} of ${paper.length}</strong>
          <span class="text-slate-500"> (${item.sec} &bull; ${item.scheme} &bull; ${answeredCount}/${paper.length} Answered)</span>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <span id="greStyleQLatency" class="px-3.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-mono font-extrabold text-xs">
          Q Latency: ${fmtClock(curLat)}
        </span>
        <span id="greStyleTotalClock" class="px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 font-mono font-extrabold text-xs">
          Total Left: ${fmtClock(secsLeft)}
        </span>
        <button type="button" id="greStylePrevBtn" ${currIdx === 0 ? "disabled" : ""}
          class="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 font-bold text-xs cursor-pointer">
          &larr; Prev
        </button>
        <button type="button" id="greStyleNextBtn" ${currIdx >= paper.length - 1 ? "disabled" : ""}
          class="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-extrabold text-xs shadow-sm cursor-pointer">
          Next &rarr;
        </button>
        <button type="button" id="greStyleExitBtn"
          class="px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-800 font-bold text-xs cursor-pointer">
          Exit Without Submission
        </button>
        <button type="button" id="greStyleSubmitBtn"
          class="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-sm cursor-pointer">
          Submit Mock
        </button>
      </div>

      <div class="text-sm sm:text-base font-medium text-slate-900 leading-relaxed pt-1">
        ${String(item.q || item.prompt || "").replace(/\[(?:IPMAT|JIPMAT|GRE|GMAT|IIM\s+Bangalore)[^\]]*\]\s*/gi, "")}
      </div>

      <div class="space-y-2.5 pt-1">
        ${item.opts.map((opt, oIdx) => {
          const isPicked = answers[currIdx] === oIdx;
          return `
            <button type="button" data-opt="${oIdx}"
              class="gre-style-opt w-full text-left px-4 py-3.5 rounded-xl border transition flex items-center gap-3.5 cursor-pointer ${
                isPicked
                  ? "bg-indigo-50/90 border-indigo-600 ring-2 ring-indigo-500/20 text-indigo-950"
                  : "bg-slate-50/70 hover:bg-white border-slate-300 hover:border-indigo-400 text-slate-900"
              }">
              <span class="font-extrabold text-xs sm:text-sm ${isPicked ? "text-indigo-700" : "text-slate-800"}">${letters[oIdx] || oIdx + 1}.</span>
              <span class="text-xs sm:text-sm font-medium">${opt}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;

  if (typeof window.renderMathInElement === "function") {
    try {
      window.renderMathInElement(overlay, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false
      });
    } catch (_) {}
  }

  overlay.querySelectorAll(".gre-style-opt").forEach(btn => {
    btn.onclick = () => {
      answers[currIdx] = Number(btn.dataset.opt);
      renderSingleQuestion();
    };
  });

  document.getElementById("greStylePrevBtn").onclick = () => {
    if (currIdx > 0) {
      recordCurrentLatency();
      currIdx--;
      renderSingleQuestion();
    }
  };

  document.getElementById("greStyleNextBtn").onclick = () => {
    if (currIdx < paper.length - 1) {
      recordCurrentLatency();
      currIdx++;
      renderSingleQuestion();
    }
  };

  document.getElementById("greStyleExitBtn").onclick = () => {
    cleanupOverlay();
  };

  document.getElementById("greStyleSubmitBtn").onclick = handleSubmit;
};

window._univProctoredTimer = setInterval(() => {
  secsLeft = Math.max(0, secsLeft - 1);
  const totEl = document.getElementById("greStyleTotalClock");
  if (totEl) totEl.textContent = `Total Left: ${fmtClock(secsLeft)}`;
  const latEl = document.getElementById("greStyleQLatency");
  if (latEl) {
    const curLat = qLatencySec[currIdx] + Math.max(0, Math.round((Date.now() - currQStart) / 1000));
    latEl.textContent = `Q Latency: ${fmtClock(curLat)}`;
  }
  if (secsLeft === 0) handleSubmit();
}, 1000);

renderSingleQuestion();
}

  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest("button");
    if (btn && /Start Proctored Mock/i.test(btn.textContent || "")) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      launchCatProctoredRunner(btn);
    }
  }, true);
})();
