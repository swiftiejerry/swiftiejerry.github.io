// Motion Prompt Kit Utilities · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/
(function () {
  "use strict";

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Shared Motion Prompt kit math helpers
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const eOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const eIO = (x) => {
    const t = clamp(x);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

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

  // Motion Prompt #056 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#056
  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toast-msg");
  const toastBarEl = document.getElementById("toast-timer-bar");
  let toastHideTimer = null;
  let toastBodyTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastMsgEl) return;
    clearTimeout(toastHideTimer);
    clearTimeout(toastBodyTimer);
    toastMsgEl.textContent = msg;
    document.body.classList.add("has-toast");
    toastEl.classList.add("show");

    if (toastBarEl) {
      toastBarEl.classList.remove("running");
      void toastBarEl.offsetWidth;
      toastBarEl.classList.add("running");
    }

    toastHideTimer = setTimeout(() => {
      toastEl.classList.remove("show");
      if (toastBarEl) toastBarEl.classList.remove("running");
      toastBodyTimer = setTimeout(() => {
        document.body.classList.remove("has-toast");
      }, 360);
    }, 2150);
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

  // Motion Prompt #060 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#060
  const segmentedControllers = [];
  function initSegmentedControl(container, itemSelector) {
    if (!container) return null;
    const indicator = container.querySelector(".seg-indicator");
    const items = Array.from(container.querySelectorAll(itemSelector));
    if (!indicator || !items.length) return null;

    function sync(target) {
      const active = target || items.find((el) => el.classList.contains("active")) || items[0];
      if (!active) return;
      items.forEach((el) => {
        const isCurrent = el === active;
        el.classList.toggle("active", isCurrent);
        if (el.getAttribute("role") === "tab") {
          el.setAttribute("aria-selected", isCurrent ? "true" : "false");
        }
      });
      const x = active.offsetLeft;
      const y = active.offsetTop;
      const w = active.offsetWidth;
      const h = active.offsetHeight;
      if (w > 0 && h > 0) {
        indicator.style.width = `${w}px`;
        indicator.style.height = `${h}px`;
        indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        indicator.classList.add("ready");
        container.classList.add("seg-ready");
      }
    }

    sync();
    segmentedControllers.push(sync);
    return sync;
  }

  const filterBar = document.querySelector(".filter-bar");
  const syncFilterIndicator = initSegmentedControl(filterBar, ".filter-btn");
  const figureTabSyncs = [];
  document.querySelectorAll(".figure-tab-group").forEach((group) => {
    const fn = initSegmentedControl(group, ".fig-tab");
    if (fn) figureTabSyncs.push(fn);
  });

  window.addEventListener("resize", () => {
    segmentedControllers.forEach((sync) => sync());
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      segmentedControllers.forEach((sync) => sync());
    });
  }

  // Motion Prompt #256 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#256
  const filterBtns = document.querySelectorAll(".filter-btn");
  const paperCards = Array.from(document.querySelectorAll(".paper-card"));
  let filterToken = 0;
  let filterTimer = null;
  let filterCleanupTimer = null;

  function resetPaperCardAnimState() {
    paperCards.forEach((c) => {
      c.classList.remove("flip-exiting", "flip-entering");
      c.style.transition = "";
      c.style.transform = "";
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      if (syncFilterIndicator) syncFilterIndicator(btn);
      else filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

      const myToken = ++filterToken;
      clearTimeout(filterTimer);
      clearTimeout(filterCleanupTimer);
      resetPaperCardAnimState();

      if (prefersReducedMotion) {
        paperCards.forEach((card) => {
          const match = cat === "all" || card.dataset.category === cat;
          card.classList.toggle("hidden", !match);
          if (match) card.classList.add("mp-revealed");
        });
        refreshScrollEffects();
        return;
      }

      const exiting = [];
      const staying = [];
      const entering = [];

      paperCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        const wasHidden = card.classList.contains("hidden");
        if (match && wasHidden) entering.push(card);
        else if (match && !wasHidden) staying.push(card);
        else if (!match && !wasHidden) exiting.push(card);
      });

      const applyLayoutStep = () => {
        if (myToken !== filterToken) return;
        const firstRects = new Map();
        staying.forEach((c) => firstRects.set(c, c.getBoundingClientRect()));

        exiting.forEach((c) => {
          c.classList.remove("flip-exiting");
          c.classList.add("hidden");
        });
        entering.forEach((c) => {
          c.classList.remove("hidden", "mp-reveal-init");
          c.classList.add("mp-revealed", "flip-entering");
        });

        staying.forEach((c) => {
          c.classList.remove("mp-reveal-init");
          c.classList.add("mp-revealed");
          const first = firstRects.get(c);
          const last = c.getBoundingClientRect();
          const dx = first ? first.left - last.left : 0;
          const dy = first ? first.top - last.top : 0;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            c.style.transition = "none";
            c.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          }
        });

        if (staying.length) {
          void paperCards[0].offsetHeight;
          staying.forEach((c) => {
            if (c.style.transform) {
              c.style.transition = "transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1)";
              c.style.transform = "translate3d(0, 0, 0)";
            }
          });
        }

        requestAnimationFrame(() => figureTabSyncs.forEach((fn) => fn()));

        filterCleanupTimer = setTimeout(() => {
          if (myToken !== filterToken) return;
          resetPaperCardAnimState();
          refreshScrollEffects();
        }, 640);
      };

      if (exiting.length) {
        exiting.forEach((c) => c.classList.add("flip-exiting"));
        filterTimer = setTimeout(applyLayoutStep, 140);
      } else {
        applyLayoutStep();
      }
    });
  });

  // Per-card Figure 1 / Figure 2 switcher
  document.querySelectorAll(".figure-panel").forEach((panel) => {
    const group = panel.querySelector(".figure-tab-group");
    const tabs = Array.from(panel.querySelectorAll(".fig-tab"));
    const img = panel.querySelector(".figure-frame img");
    const captionEl = panel.querySelector(".figure-caption");
    const frame = panel.querySelector(".figure-frame");
    const expandBtn = panel.querySelector(".zoom-hint-btn");
    const syncGroup = initSegmentedControl(group, ".fig-tab");

    function activateTab(tab) {
      if (syncGroup) syncGroup(tab);
      else tabs.forEach((t) => t.classList.toggle("active", t === tab));
      if (img && tab.dataset.src) img.src = tab.dataset.src;
      if (captionEl && tab.dataset.caption) captionEl.textContent = tab.dataset.caption;
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activateTab(tab));
    });

    function openPanelLightbox() {
      const items = tabs.map((t) => ({
        src: t.dataset.src,
        caption: t.dataset.caption,
        title: t.textContent.trim()
      }));
      const activeIdx = Math.max(0, tabs.findIndex((t) => t.classList.contains("active")));
      openLightbox(items, activeIdx, frame || expandBtn);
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
    }], 0, latticeFrame || latticeZoomBtn);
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
    ], document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0, scheduleFrame || scheduleZoomBtn);
  }
  if (scheduleFrame) scheduleFrame.addEventListener("click", openScheduleLb);
  if (scheduleZoomBtn) scheduleZoomBtn.addEventListener("click", openScheduleLb);

  // Motion Prompt #162 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#162
  const lb = document.getElementById("lightbox");
  const lbDialog = lb ? lb.querySelector(".lightbox-dialog") : null;
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbRaw = document.getElementById("lb-open-raw");
  const lbClose = document.getElementById("lb-close");
  let lbItems = [];
  let lbIndex = 0;
  let lastTriggerEl = null;
  let lbCloseTimer = null;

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
    if (lbCounter) {
      lbCounter.style.display = multi ? "inline-block" : "none";
      lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
    }
    if (lbPrev) lbPrev.style.display = multi ? "inline-flex" : "none";
    if (lbNext) lbNext.style.display = multi ? "inline-flex" : "none";
  }

  function computeRectDelta(fromEl) {
    if (!fromEl || !lbDialog) return null;
    const fromRect = fromEl.getBoundingClientRect();
    const toRect = lbDialog.getBoundingClientRect();
    if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) return null;
    const dx = (fromRect.left + fromRect.width / 2) - (toRect.left + toRect.width / 2);
    const dy = (fromRect.top + fromRect.height / 2) - (toRect.top + toRect.height / 2);
    const sx = clamp(fromRect.width / toRect.width, 0.25, 0.92);
    const sy = clamp(fromRect.height / toRect.height, 0.25, 0.92);
    const s = Math.min(sx, sy);
    return `translate3d(${dx}px, ${dy}px, 0) scale(${s})`;
  }

  function openLightbox(items, startIdx, triggerEl) {
    if (!lb || !lbDialog) return;
    clearTimeout(lbCloseTimer);
    lbItems = items;
    lbIndex = startIdx || 0;
    lastTriggerEl = triggerEl || document.activeElement;
    renderLightbox();

    lb.classList.remove("closing", "active");
    lb.classList.add("open");
    document.body.style.overflow = "hidden";

    if (prefersReducedMotion) {
      lbDialog.style.transition = "";
      lbDialog.style.transform = "";
      lbDialog.style.opacity = "";
      lb.classList.add("active");
      return;
    }

    const startTransform = computeRectDelta(lastTriggerEl) || "scale(0.92)";
    lbDialog.style.transition = "none";
    lbDialog.style.transform = startTransform;
    lbDialog.style.opacity = "0.2";
    void lbDialog.offsetWidth;

    requestAnimationFrame(() => {
      lb.classList.add("active");
      lbDialog.style.transition = "transform 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.32s cubic-bezier(0.215, 0.61, 0.355, 1)";
      lbDialog.style.transform = "translate3d(0, 0, 0) scale(1)";
      lbDialog.style.opacity = "1";
    });
  }

  function closeLightbox() {
    if (!lb || !lb.classList.contains("open") || lb.classList.contains("closing")) return;
    clearTimeout(lbCloseTimer);

    if (prefersReducedMotion || !lbDialog) {
      lb.classList.remove("open", "active", "closing");
      document.body.style.overflow = "";
      return;
    }

    lb.classList.add("closing");
    lb.classList.remove("active");
    const endTransform = computeRectDelta(lastTriggerEl) || "scale(0.92)";
    lbDialog.style.transition = "transform 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), opacity 0.35s cubic-bezier(0.645, 0.045, 0.355, 1)";
    lbDialog.style.transform = endTransform;
    lbDialog.style.opacity = "0";

    lbCloseTimer = setTimeout(() => {
      lb.classList.remove("open", "closing", "active");
      lbDialog.style.transition = "";
      lbDialog.style.transform = "";
      lbDialog.style.opacity = "";
      document.body.style.overflow = "";
    }, 360);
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

  // Keyboard shortcuts: T for theme, Esc / Arrows for lightbox
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (e.key === "Escape") {
      closeLightbox();
      return;
    }
    if (lb && lb.classList.contains("open") && lbItems.length > 1) {
      if (e.key === "ArrowLeft") {
        lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
        renderLightbox();
        return;
      }
      if (e.key === "ArrowRight") {
        lbIndex = (lbIndex + 1) % lbItems.length;
        renderLightbox();
        return;
      }
    }
    if ((e.key === "t" || e.key === "T") && !e.ctrlKey && !e.metaKey && !e.altKey && tag !== "input" && tag !== "textarea") {
      toggleTheme();
    }
  });

  // Motion Prompt #154 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#154
  function bindSpotlightGroup(containerSelector, cardSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const cards = () => Array.from(container.querySelectorAll(cardSelector));

    container.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion) return;
      cards().forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const nearX = e.clientX >= rect.left - 140 && e.clientX <= rect.right + 140;
        const nearY = e.clientY >= rect.top - 140 && e.clientY <= rect.bottom + 140;
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        card.style.setProperty("--spot-on", nearX && nearY ? "1" : "0");
      });
    });

    container.addEventListener("pointerleave", () => {
      cards().forEach((card) => card.style.setProperty("--spot-on", "0"));
    });
  }

  bindSpotlightGroup(".archive-grid", ".archive-card");
  bindSpotlightGroup(".arch-nodes", ".arch-node");
  bindSpotlightGroup(".hero-grid", ".index-card");

  // Motion Prompt #074 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#074
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  function checkPassedReveals() {
    const triggerY = window.innerHeight * 0.96;
    revealNodes.forEach((el) => {
      if (!el.classList.contains("mp-reveal-init") || el.classList.contains("mp-revealed")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY) {
        el.classList.add("mp-revealed");
      }
    });
  }

  if (!prefersReducedMotion && revealNodes.length) {
    const initCutoff = window.innerHeight * 0.85;
    revealNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > initCutoff) {
        el.classList.add("mp-reveal-init");
      }
    });

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("mp-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -15% 0px", threshold: 0.01 });
      revealNodes.forEach((el) => {
        if (el.classList.contains("mp-reveal-init")) revealObserver.observe(el);
      });
    } else {
      revealNodes.forEach((el) => el.classList.add("mp-revealed"));
    }
  }

  // Motion Prompt #079 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#079
  // Motion Prompt #145 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#145
  // Motion Prompt #151 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#151
  const scrollProgressFill = document.getElementById("scroll-progress-fill");
  const timelineEl = document.getElementById("exp-timeline");
  const timelineItems = timelineEl ? Array.from(timelineEl.querySelectorAll(".timeline-item")) : [];
  const backToTopBtn = document.getElementById("back-to-top");

  function updateScrollDrivenFX() {
    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // #079 Scroll progress bar
    if (scrollProgressFill) {
      const frac = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;
      scrollProgressFill.style.transform = `scaleX(${frac.toFixed(4)})`;
    }

    // #074 Safety pass for jump scrolling
    checkPassedReveals();

    // #151 Back-to-top visibility (shows after 160px scroll)
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 160);
    }

    // #145 Timeline on scroll
    if (timelineEl && timelineItems.length) {
      if (prefersReducedMotion) {
        timelineEl.style.setProperty("--tl-progress", "1");
        timelineItems.forEach((item) => {
          item.style.setProperty("--q", "1");
          item.classList.add("dot-active");
        });
      } else {
        const tlRect = timelineEl.getBoundingClientRect();
        const triggerLine = window.innerHeight * 0.78;
        const atBottom = maxScroll > 0 && scrollY >= maxScroll - 24;
        const tipPx = atBottom ? tlRect.height : (triggerLine - tlRect.top);
        const trackProgress = tlRect.height > 0 ? clamp(tipPx / tlRect.height, 0, 1) : 1;
        timelineEl.style.setProperty("--tl-progress", trackProgress.toFixed(4));

        timelineItems.forEach((item) => {
          const itemTopRel = item.offsetTop;
          const q = atBottom ? 1 : eOut(clamp((tipPx - itemTopRel) / 48, 0, 1));
          item.style.setProperty("--q", q.toFixed(3));
          item.classList.toggle("dot-active", q > 0.05);
        });
      }
    }
  }

  let scrollRafId = 0;
  function refreshScrollEffects() {
    if (scrollRafId) return;
    scrollRafId = requestAnimationFrame(() => {
      scrollRafId = 0;
      updateScrollDrivenFX();
    });
  }

  window.addEventListener("scroll", refreshScrollEffects, { passive: true });
  window.addEventListener("resize", refreshScrollEffects, { passive: true });
  updateScrollDrivenFX();

  // #151 Smooth 0.6s easeInOutCubic return to top on click
  let topAnimRaf = 0;
  function cancelTopAnim() {
    if (topAnimRaf) {
      cancelAnimationFrame(topAnimRaf);
      topAnimRaf = 0;
    }
  }
  window.addEventListener("wheel", cancelTopAnim, { passive: true });
  window.addEventListener("touchstart", cancelTopAnim, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      const startY = window.scrollY || window.pageYOffset || 0;
      if (startY <= 0) return;
      if (prefersReducedMotion) {
        window.scrollTo(0, 0);
        return;
      }
      cancelTopAnim();
      const duration = 600;
      const startTime = performance.now();
      function step(now) {
        const progress = clamp((now - startTime) / duration, 0, 1);
        const eased = eIO(progress);
        window.scrollTo({ top: startY * (1 - eased), left: 0, behavior: "instant" });
        if (progress < 1) {
          topAnimRaf = requestAnimationFrame(step);
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          topAnimRaf = 0;
        }
      }
      topAnimRaf = requestAnimationFrame(step);
    });
  }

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
