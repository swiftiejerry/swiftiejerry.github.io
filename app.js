(function () {
  "use strict";

  const BIBTEX = {
    w1: `@unpublished{zuo2026babyai,
  author = {Zuo, Diandian},
  title  = {Disentangling Explicit Progress Ledgers from Recurrent Hidden-State Restoration under Controlled Faults: A Counterfactual Diagnostic in Sequential Decision Agents},
  year   = {2026},
  note   = {Working paper; archived software DOI: 10.5281/zenodo.24745588},
  url    = {https://github.com/swiftiejerry/babyai-ledger-vs-hidden}
}`,
    w2: `@unpublished{zuo2026ahm,
  author = {Zuo, Diandian},
  title  = {Disentangling Coupling, Dosage, and Evaluation Artifacts in Hierarchical Associative Memory for Spatial Navigation},
  year   = {2026},
  note   = {Working paper; archived software DOI: 10.5281/zenodo.24745586},
  url    = {https://github.com/swiftiejerry/AHM-CCF-2026-public}
}`,
    w3: `@unpublished{zuo2026spatialedit,
  author = {Zuo, Diandian},
  title  = {Controlled simulation exposes budget coupling, null-calibration fragility, and reference-consistency artifacts in selective spatial multi-omics editing},
  year   = {2026},
  note   = {Working paper; archived software DOI: 10.5281/zenodo.24389147},
  url    = {https://github.com/swiftiejerry/spatial-edit-audit}
}`,
    w4: `@unpublished{zuo2026spatialdomain,
  author = {Zuo, Diandian},
  title  = {Before Comparing Spatial Clustering Models: A Construct-Validity Audit for Rare-Domain Evaluation},
  year   = {2026},
  note   = {Working paper; archived software DOI: 10.5281/zenodo.24745584},
  url    = {https://github.com/swiftiejerry/spatial-domain-audit}
}`,
    c1: `@inproceedings{zuo2026mab,
  author    = {Zuo, Diandian},
  title     = {Optimizing Exploration-Exploitation Balance in Multi-Armed Bandit Algorithms for Enhanced Decision-Making},
  booktitle = {Proceedings of the 3rd International Conference on Computer Science and Mechatronics (ICCSM 2025)},
  year      = {2026},
  pages     = {592--599},
  publisher = {SCITEPRESS},
  isbn      = {978-989-758-786-3},
  doi       = {10.5220/0014354100004918}
}`
  };

  const LATTICE_STAGES = [
    {
      title: "1. Streaming Global Assistant & Context Isolation",
      file: "src/app/api/agent/stream/route.ts",
      desc: "Emits typed NDJSON events (step, tool-call, tool-result, text, done) while isolating chat history by profile + space and treating replayed turns as untrusted context bounded by budget trimming."
    },
    {
      title: "2. 26-Route Typed Navigation Map",
      file: "src/lib/agent/map.ts",
      desc: "Maps natural-language intents across 26 application views (courses, classrooms, assignments, lesson canvas, studio) with deterministic parameter schemas instead of brittle URL string guessing."
    },
    {
      title: "3. Deterministic Tiered Entity Resolver",
      file: "src/lib/agent/entities.ts",
      desc: "Decouples raw LLM parameters from database facts via 5 matching tiers: exact match, normalization, synonym expansion, structured join codes, and trigram fallback (rescuing Chinese abbreviations where trigram similarity fell to 0.18)."
    },
    {
      title: "4. Visibility-Filtered PostgreSQL & Drizzle Guard",
      file: "src/lib/agent/guard.ts",
      desc: "Enforces role-scoped course, classroom, and student visibility inside tool queries alongside per-profile token-bucket rate limiting and request payload bounds."
    },
    {
      title: "5. Read-Only Navigation, Confirm Gates & Zero-Skip Oracle",
      file: "scripts/verify.sh",
      desc: "Auto-navigates read-only pages while locking write pages behind explicit user confirmation gates, persisting drawer/canvas state via sessionStorage, and gating releases on 12 Vitest suites with zero skipped tests allowed."
    }
  ];

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("Copy unavailable in this context");
    }
    document.body.removeChild(ta);
  }

  // Theme management & theme-synced Schedule-Sync preview
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const scheduleImg = document.getElementById("schedule-preview-img");
  const scheduleLabel = document.getElementById("schedule-theme-label");

  function syncThemeUI() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
    if (scheduleImg) {
      scheduleImg.src = isDark
        ? "assets/figures/schedule_sync_dark.webp"
        : "assets/figures/schedule_sync_light.webp";
    }
    if (scheduleLabel) {
      scheduleLabel.textContent = isDark
        ? "Live UI Preview · Dark Theme"
        : "Live UI Preview · Light Theme";
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("dz-theme", next);
    } catch (e) {}
    syncThemeUI();
  }

  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  syncThemeUI();

  // Keyboard shortcuts: T for theme, Esc for lightbox
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (e.key === "Escape") {
      closeLightbox();
      return;
    }
    if ((e.key === "t" || e.key === "T") && !e.ctrlKey && !e.metaKey && !e.altKey && tag !== "input" && tag !== "textarea") {
      toggleTheme();
    }
  });

  // Copy Email & BibTeX
  const emailBtn = document.getElementById("copy-email-btn");
  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      copyText(emailBtn.dataset.email || "zdiandiansmbu@163.com", "Copied: zdiandiansmbu@163.com");
    });
  }

  document.querySelectorAll(".bibtex-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.bib;
      if (BIBTEX[key]) {
        copyText(BIBTEX[key], `Copied BibTeX (${key.toUpperCase()})`);
      }
    });
  });

  // Research Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const paperCards = document.querySelectorAll(".paper-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      paperCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Per-card Figure 1 / Figure 2 switcher
  document.querySelectorAll(".figure-panel").forEach((panel) => {
    const tabs = panel.querySelectorAll(".fig-tab");
    const img = panel.querySelector(".figure-frame img");
    const captionEl = panel.querySelector(".figure-caption");
    const frame = panel.querySelector(".figure-frame");
    const expandBtn = panel.querySelector(".zoom-hint-btn");

    function activateTab(tab) {
      tabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (img && tab.dataset.src) img.src = tab.dataset.src;
      if (captionEl && tab.dataset.caption) captionEl.textContent = tab.dataset.caption;
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activateTab(tab));
    });

    function openPanelLightbox() {
      const items = Array.from(tabs).map((t) => ({
        src: t.dataset.src,
        caption: t.dataset.caption,
        title: t.textContent.trim()
      }));
      const activeIdx = Math.max(0, Array.from(tabs).findIndex((t) => t.classList.contains("active")));
      openLightbox(items, activeIdx);
    }

    if (frame) {
      frame.addEventListener("click", openPanelLightbox);
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPanelLightbox();
        }
      });
    }
    if (expandBtn) expandBtn.addEventListener("click", openPanelLightbox);
  });

  // Lattice Interactive Architecture Inspector
  const archNodes = document.querySelectorAll(".arch-node");
  const archTitle = document.getElementById("arch-title");
  const archFile = document.getElementById("arch-file");
  const archDesc = document.getElementById("arch-desc");

  archNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const idx = Number(node.dataset.stage);
      const data = LATTICE_STAGES[idx];
      if (!data) return;
      archNodes.forEach((n) => n.classList.toggle("active", n === node));
      if (archTitle) archTitle.textContent = data.title;
      if (archFile) archFile.textContent = data.file;
      if (archDesc) archDesc.textContent = data.desc;
    });
  });

  // System screenshots Lightbox bindings
  const latticeFrame = document.getElementById("lattice-preview-frame");
  const latticeZoomBtn = document.getElementById("zoom-lattice-btn");
  function openLatticeLb() {
    openLightbox([{
      src: "assets/figures/lattice_canvas.webp",
      title: "Lattice — Interactive Lesson Canvas",
      caption: "Lattice interactive lesson canvas preserving session-persisted drawer state and single-instance rendering across shell-to-canvas transitions."
    }], 0);
  }
  if (latticeFrame) latticeFrame.addEventListener("click", openLatticeLb);
  if (latticeZoomBtn) latticeZoomBtn.addEventListener("click", openLatticeLb);

  const scheduleFrame = document.getElementById("schedule-preview-frame");
  const scheduleZoomBtn = document.getElementById("zoom-schedule-btn");
  function openScheduleLb() {
    openLightbox([
      {
        src: "assets/figures/schedule_sync_light.webp",
        title: "SMBU-Schedule-Sync — Light Theme",
        caption: "Trilingual (ZH/EN/RU) timetable preview and idempotent .ics calendar export with memory-only CAS authentication."
      },
      {
        src: "assets/figures/schedule_sync_dark.webp",
        title: "SMBU-Schedule-Sync — Dark Theme",
        caption: "Dark-mode timetable interface tested to 300/300 concurrent requests at 106.6 req/s with zero 5xx errors."
      }
    ], document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0);
  }
  if (scheduleFrame) scheduleFrame.addEventListener("click", openScheduleLb);
  if (scheduleZoomBtn) scheduleZoomBtn.addEventListener("click", openScheduleLb);

  // Global Lightbox Modal
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbRaw = document.getElementById("lb-open-raw");
  const lbClose = document.getElementById("lb-close");
  let lbItems = [];
  let lbIndex = 0;

  function renderLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.caption || item.title || "Figure preview";
    }
    if (lbTitle) lbTitle.textContent = item.title || "Figure Preview";
    if (lbCaption) lbCaption.textContent = item.caption || "";
    if (lbRaw) lbRaw.href = item.src;
    const multi = lbItems.length > 1;
    if (lbPrev) lbPrev.style.display = multi ? "inline-flex" : "none";
    if (lbNext) lbNext.style.display = multi ? "inline-flex" : "none";
  }

  function openLightbox(items, startIdx) {
    lbItems = items;
    lbIndex = startIdx || 0;
    renderLightbox();
    if (lb) lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (lbPrev) lbPrev.addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  if (lbNext) lbNext.addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    renderLightbox();
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  // Scroll-spy for top navigation
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navAnchors).map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((s) => observer.observe(s));
  }
})();
