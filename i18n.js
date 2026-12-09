/* Bilingual EN / 中文 switcher for swiftiejerry.github.io */
(function () {
  "use strict";

  const STORAGE_KEY = "dz-lang";
  const EN_CACHE = new WeakMap();

  const ZH_MAP = {
    // Nav & Header
    "Research": "研究论文",
    "Systems": "系统工程",
    "Experience": "实习与学业",
    "Archive": "更多项目",
    "CV (PDF)": "简历 (PDF)",

    // Hero
    "B.Eng. Candidate · Electronics & Computer Engineering · SMBU (2023–2027)":
      "电子与计算机工程本科在读 · 深圳北理莫斯科大学 (2023–2027)",
    "Diandian (Dean) Zuo": "左典典 (Dean Zuo)",
    "Curriculum Vitae (PDF)": "下载简历 (PDF)",
    "Copy Email": "复制邮箱",

    // Research Section
    "Research & Working Papers": "研究与工作论文",
    "Every working paper is backed by a public GitHub repository, reproducible scripts, and a registered Zenodo archive.":
      "每篇工作论文均配有公开 GitHub 仓库、可复现脚本及 Zenodo 存档。",
    "All (5)": "全部 (5)",
    "Sequential Agents (2)": "序贯决策智能体 (2)",
    "Spatial Biology & Graphs (2)": "空间组学与图神经网络 (2)",
    "Online Decision-Making (1)": "在线决策与赌博机 (1)",
    "Software DOI": "软件 DOI",
    "Copy BibTeX": "复制 BibTeX",
    "Published Paper DOI": "已发表论文 DOI",

    // Systems Section
    "Selected Systems & Engineering": "核心系统与工程项目",
    "Interactive walkthroughs of verified engineering systems built with strict boundary contracts, concurrency gates, and zero-skip verification.":
      "面向真实生产与教学场景构建的工程系统，具备严格的权限边界、并发闸门与零跳过自动化验证。",
    "Lattice — Global Assistant & Cross-Module Integration Layer":
      "Lattice — 全局智能助手与跨模块集成层",
    "SMBU-Schedule-Sync — Trilingual Campus Timetable Sync Service":
      "SMBU-Schedule-Sync — 三语校园课表同步服务",

    // Experience Section
    "Experience & Academic Foundation": "实习经历与学业基础",
    "Industry & Teaching Timeline": "实习与教学时间线",
    "SMBU Academic Record": "深圳北理莫斯科大学学业成绩",

    // Archive Section
    "Additional Projects & Open-Source Contributions": "更多项目与开源贡献",
    "Supporting engineering artifacts, course platforms, and collaborative tools beyond the two-page CV.":
      "两页简历之外的工程工具、课程平台与开源协作项目。",
    "IELTS Seat Watchdog": "IELTS Seat Watchdog（雅思考位监控）",
    "GNN Benchmark Study (IETP)": "图神经网络 (GNN) 基准复现研究",
    "GitHub ↗": "GitHub 仓库 ↗",

    // Lightbox
    "← Prev": "← 上一张",
    "Next →": "下一张 →",
    "Open Full Size ↗": "查看原图 ↗",
    "Close (Esc)": "关闭 (Esc)"
  };

  const SELECTOR = [
    "nav a",
    ".nav-actions a",
    "h1",
    "h2",
    "h3",
    ".eyebrow",
    ".hero-actions a",
    ".hero-actions button",
    ".section-sub",
    ".filter-btn",
    ".paper-actions a",
    ".paper-actions button",
    ".mini-card a",
    ".lightbox-controls button",
    ".lightbox-controls a"
  ].join(", ");

  function norm(s) {
    return s.replace(/\s+/g, " ").trim();
  }

  function applyLang(lang) {
    const isZh = lang === "zh";
    document.documentElement.lang = isZh ? "zh-CN" : "en";

    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (!EN_CACHE.has(el)) {
        EN_CACHE.set(el, el.innerHTML);
      }
      const origHtml = EN_CACHE.get(el);
      if (!isZh) {
        el.innerHTML = origHtml;
        return;
      }
      const key = norm(el.textContent || "");
      if (ZH_MAP[key]) {
        el.textContent = ZH_MAP[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function initI18n() {
    let initial = "en";
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      if (qLang === "zh" || qLang === "en") {
        initial = qLang;
      } else {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "zh" || saved === "en") {
          initial = saved;
        }
      }
    } catch (_) {}

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-lang") || "en");
      });
    });

    if (initial === "zh") {
      applyLang("zh");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n);
  } else {
    initI18n();
  }
})();
