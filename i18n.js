// Motion Prompt #060 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#060
// Motion Prompt #033 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#033
// Motion Prompt #044 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#044
// Motion Prompt #057 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#057
/* Full Bilingual EN / 中文 Engine with Warm Editorial Breath Transition for swiftiejerry.github.io */
(function () {
  "use strict";

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const STORAGE_KEY = "dz-lang";
  const EN_HTML_CACHE = new WeakMap();
  const EN_ATTR_CACHE = new WeakMap();

  const TITLE_EN = "Diandian (Dean) Zuo — ML Systems, Diagnostic Auditing & Software Engineering";
  const TITLE_ZH = "左典典 (Dean Zuo) — 机器学习系统、诊断审计与软件工程";

  let initialLang = "en";
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "zh" || q === "en") {
      initialLang = q;
    } else {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") initialLang = saved;
    }
  } catch (_) {}
  document.documentElement.setAttribute("data-lang", initialLang);

  // Rich-HTML exact replacements (matched by browser-invariant normalized textContent)
  const ZH_HTML_MAP = {
    "Diandian (Dean) Zuo":
      "左典典 <span>(Dean Zuo)</span>",
    "I audit why machine learning benchmarks and autonomous agents fail silently, and build counterfactual diagnostics, calibration layers, and verified software systems that know when to abstain.":
      "专注于剖析机器学习基准测试与自主智能体出现「静默失效」的底层机制，并构建具备<em>反事实诊断、选择性校准与严格权限边界</em>的可靠软件与算法系统。",
    "Problem:When a multi-step agent recovers from a mid-episode state miswrite, joint recovery repairs both external symbolic ledgers and internal recurrent states, masking causal credit.":
      "<strong>研究问题：</strong>多步决策智能体在回合中途发生状态误写后，联合恢复会同时修复外部符号进度账本与内部循环隐状态，从而掩盖两者的真实因果贡献。",
    "Key Finding:Across 7,000 paired episodes per completed controller (21,000 total; 1,000 forced-Toggle opportunities each), explicit ledger repair restored +76.6 to +86.9 pp completion, whereas incremental single-step hidden-state restoration gave no replicated gain (-4.8 to -0.3 pp) and sustained post-fault zeroing (T*=0) outperformed joint recovery by +4.0 to +13.6 pp.":
      "<strong>核心发现：</strong>跨 3 个已完备控制器的 7,000 局配对回合（总计 21,000 局，每控制器 1,000 次强制 Toggle 干预）显示：显式账本修复恢复了 +76.6 至 +86.9 个百分点的任务完成率，而单步增量隐状态恢复无正向增益（-4.8 至 -0.3 pp），且故障后持续清零隐状态（T*=0）反超联合恢复 +4.0 至 +13.6 pp。",
    "Verification:Positive-control color-cue double dissociation (29.2%–40.4% single vs. 98.4%–99.0% joint), 4-door portability (+65.6 to +81.6 pp), 62 repository contract tests, and explicit exclusion of budget-halted C2 (428/1,000) and C0 (0).":
      "<strong>严谨验证：</strong>通过颜色线索双分离正对照（单路径 29.2%–40.4% vs. 联合 98.4%–99.0%）、4 门场景迁移验证（+65.6 至 +81.6 pp）、仓库内 62 项契约测试，并显式剔除受步数预算截断的 C2（428/1,000）与未学会的 C0（0）。",

    "Problem:Held-out validation across 31 unseen human donors (593 tiles) yielded 0 safe rescues and 11 harmful switches for our router, while GraphST, BANKSY, and SpatialPCA each returned 0 safe and 31 harmful switches.":
      "<strong>研究问题：</strong>跨 31 位未见人类供体样本（593 个切片瓦片）的留出验证暴露出：本路由器与 GraphST、BANKSY、SpatialPCA 均取得 0 次安全改善，同时分别引发 11 次及各 31 次有害切换。",
    "Key Finding:Across 4 public sections (11,888 spots; RNA+ADT and RNA+ATAC), conjunctive scoring dropped from 73.44% to 20.00% recall under asymmetric shifts, budget matching manufactured 81/320 zero-budget ties (44/81 latent hits), and static-label circularity drove 71/74 boundary rejections.":
      "<strong>核心发现：</strong>在 4 张公开组织切片（11,888 个空间点，涵盖 RNA+ADT 与 RNA+ATAC）上，非对称扰动导致合取评分召回率从 73.44% 跌至 20.00%；预算配对制造出 81/320 例零预算平局（其中 44/81 为潜在命中）；静态标签循环引用引发 71/74 次边界拒收。",
    "Verification:Within-section split-conformal calibration lowered pooled null acceptance from 27.08% (43.3% uncalibrated M0) to 7.92% (19/240), exposing 5%-target violations (10/60 on B4) from finite-sample variance and cross-modality correlation.":
      "<strong>严谨验证：</strong>片内划分共形校准将汇总原假设误接收率从 27.08%（未校准 M0 为 43.3%）压低至 7.92%（19/240），并精确定位 B4 层（10/60）违背 5% 目标线的有限样本方差与跨模态相关性成因。",

    "Problem:Rare-domain F1 remained zero both with and without spatial edges across 6 runs (2 arms × 3 seeds), even as predictions copied the frozen Leiden target at ARI 0.9948–1.0000 (0–7 spots moved).":
      "<strong>研究问题：</strong>在 Visium A1 人类淋巴结数据上，即使预测结果几乎原样复制冻结 Leiden 标签（ARI 高达 0.9948–1.0000，仅 0–7 个点位移），跨 2 组×3 随机种子的 6 次运行无论是否接入空间边，稀有域 F1 指标仍全部为零。",
    "Key Finding:No cluster in the frozen reference met the 5% rarity cutoff, locking rare-F1 to zero despite a 1.00 attainable ceiling across 42,525 five-group merges. Uniform mini-batching also severed over 99% of directed k=10 edges (0.78% retained vs. 69.4% median bisection).":
      "<strong>核心发现：</strong>冻结参考簇中无一满足 5% 稀有度阈值，在结构上将稀有域 F1 锁死为零（而在 42,525 种五组真实归并下理论上限可达 1.00）；此外，均匀小批量采样截断了 99% 以上的有向 k=10 空间连边（仅保留 0.78%，中位数二分法可保留 69.4%）。",
    "Verification:Adding a 1-hop halo restored 100% of directed edges, while retrained topology controls (ΔARI = -0.1177 observed; -0.1241 coordinate-permuted vs. -0.0192 degree-rewired) traced HGTConv's drop to local k-NN triangle clustering.":
      "<strong>严谨验证：</strong>加入 1-hop 空间光晕采样成功恢复 100% 有向空间连边；三组重训拓扑对照（观测 ΔARI=-0.1177；坐标置换 -0.1241 vs. 保持度重连 -0.0192）将 HGTConv 性能下滑精准溯因于局部 k-NN 三角聚簇破坏。",

    "Problem:Enabling hierarchical associative memory caused a 35.6 pp open-grid collapse (0.728 → 0.371; Wilcoxon p=0.0078, Holm p=0.031) while aggregate scores on other tasks appeared flat or neutral.":
      "<strong>研究问题：</strong>开启分层联想记忆后，开放网格导航成功率暴跌 35.6 个百分点（0.728 → 0.371；Wilcoxon p=0.0078，Holm 校正 p=0.031），而其他任务的平均汇总指标却呈现虚假的“中性持平”。",
    "Key Finding:Step-level tracing uncovered spatial cancellation hidden behind neutral averages: overrides caused net counterfactual harm near goals (+0.670 at 1–3 steps) yet helped far from goals (-0.309 at 16+ steps). Among six audited tabular and neural fixes, near-goal gating outperformed matched-exposure uniform and far controls at intermediate gates (Holm p=0.047).":
      "<strong>核心发现：</strong>步级因果追踪揭开了宏观均值掩盖下的「空间正负抵消」：记忆覆盖在距目标 1–3 步内造成 +0.670 净反事实伤害，而在 16 步以外则带来 -0.309 净收益；在 6 组表格型与神经改进方案中，中档门宽近目标门控显著优于等暴露均匀控制与远目标控制（Holm p=0.047）。",
    "Verification:Across 72 neural obstacle-maze runs, GRU-DRQN hard gating reduced 80-step success (Δ=-0.135; 20-step H20 stayed null), and closed-loop testing exposed a Manhattan-distance proxy failure triggering 13,462 wall-collision overrides.":
      "<strong>严谨验证：</strong>在 72 次神经障碍迷宫运行中，GRU-DRQN 硬门控反而拉低 80 步成功率（Δ=-0.135，20 步 H20 呈阴性零对照）；闭环测试进一步暴露出曼哈顿距离近似失败，共诱发 13,462 次撞墙覆盖。",

    "Scope & Benchmark:Quantified exploration-exploitation trade-offs across ETC, UCB, and Thompson Sampling (TS) on MovieLens reward matrices across horizons scaling from 500 to 500,000 rounds.":
      "<strong>评估范围与基准：</strong>在 MovieLens 真实用户评分奖励矩阵上，围绕 500 至 500,000 轮跨尺度时间视界，系统量化评估 ETC、UCB 与汤普森采样 (TS) 的探索—利用权衡特性。",
    "Key Finding:Thompson Sampling achieved the lowest cumulative regret and tightest cross-trial variance across every horizon; UCB incurred higher early exploration cost before stabilizing logarithmically; ETC degraded linearly when fixed exploration undersampled complex distributions, pointing to adaptive exploration as future work.":
      "<strong>核心发现：</strong>汤普森采样在全时间尺度上均取得最低累计遗憾与最小跨轮方差；UCB 在承担较高初期探索开销后呈对数级收敛；固定探索步长的 ETC 在复杂分布下呈线性退化，由此在结论中提出自适应探索方向。",

    "Privacy by Design:Credentials exist strictly inside single-request memory with zero server-side database persistence.":
      "<strong>隐私架构：</strong>教务学号与密码全程仅在单次异步请求内存态流转，服务端数据库零持久化落盘。",
    "Load & Rate Control:Engineered global upstream concurrency gating and per-IP/per-student sliding windows; Locust testing against a local mock upstream passed 300/300 concurrent requests at 106.6 req/s with zero 5xx errors and graceful HTTP 429 throttling.":
      "<strong>并发闸门与限流降级：</strong>自研全局上游 32 并发闸门与按 IP / 按学号 10 次/分钟滑动窗口限流；基于本地模拟上游完成 Locust 300 并发突发压测，达到 106.6 req/s、300/300 全部成功、零 5xx 错误并优雅触发 HTTP 429。",

    "Diandian (Dean) Zuo · Shenzhen, China · ORCID 0009-0008-7240-5791":
      '左典典 (Dean Zuo) · 中国深圳 · <a href="https://orcid.org/0009-0008-7240-5791">ORCID 0009-0008-7240-5791</a>',
    "Press T theme · L language · Verified public DOIs & repositories":
      '按 <kbd style="padding:1px 5px;border:1px solid var(--border);border-radius:3px;">T</kbd> 切换主题 · <kbd style="padding:1px 5px;border:1px solid var(--border);border-radius:3px;">L</kbd> 切换语言 · 页面所有 DOI 与开源仓库均已核验'
  };

  // Plain-text exact replacements (matched by normalized textContent)
  const ZH_TEXT_MAP = {
    // Header & Hero
    "Diandian Zuo": "左典典",
    "Research": "研究论文",
    "Systems": "系统工程",
    "Experience": "实习与学业",
    "Archive": "更多项目",
    "CV (PDF)": "简历 (PDF)",
    "B.Eng. Candidate · Electronics & Computer Engineering · SMBU (2023–2027)":
      "电子与计算机工程本科 · 深圳北理莫斯科大学 (2023–2027)",
    "Curriculum Vitae (PDF)": "下载个人简历 (PDF)",
    "Copy Email": "复制邮箱",

    // Proof strip
    "Peer-Reviewed Paper (ICCSM 2025 · SCITEPRESS)": "同行评审会议论文 (ICCSM 2025 · SCITEPRESS)",
    "Working Papers (Public Repos + Zenodo DOIs)": "工作论文（全部附开源仓与 Zenodo DOI）",
    "Verification Tests (Contract & Zero-Skip Gates)": "自动化验证测试集（契约测试 + 零跳过门控）",
    "Upper-Division CS/AI Core (NLP 98 · DM 97 · SE 94)": "高年级核心专业课成绩 (NLP 98 · 数据挖掘 97 · 软工 94)",

    // Verification Index Card
    "Verification Index": "核心成果验证索引",
    "Code & DOIs Live": "代码与 DOI 均已上线",
    "Sequential Decision Agents": "序贯决策智能体",
    "BabyAI Counterfactual Attribution": "BabyAI 反事实归因诊断",
    "7,000 eps · 62 tests": "7,000 局 · 62 项测试",
    "Associative Memory Audit": "分层联想记忆审计",
    "72 runs · Holm p=.047": "72 组实验 · Holm p=.047",
    "Spatial Biology & Bandits": "空间多组学与赌博机",
    "Selective Spatial Editing": "选择性空间多组学编辑",
    "31 donors · 11,888 spots": "31 供体 · 11,888 点",
    "Rare-Domain Spatial Audit": "稀有空间域构造效度",
    "42.5k merges · 100% edges": "4.25万归并 · 100% 连边",
    "MAB Horizon Benchmarks (CMU)": "多臂赌博机基准 (CMU)",
    "ICCSM 2025 · 500k": "ICCSM 2025 · 50万轮",
    "Verified Systems": "已验证工程系统",
    "Lattice Global Agent Layer": "Lattice 全局智能体层",
    "26 routes · 12 suites": "26 路由 · 12 测试套",
    "SMBU-Schedule-Sync": "SMBU-Schedule-Sync 课表服务",
    "300/300 OK · 106.6/s": "300/300 正常 · 106.6/s",

    // Section Headers & Filters
    "01 · Empirical Diagnostics & Publications": "01 · 实证诊断与学术发表",
    "Research & Working Papers": "研究工作与论文成果",
    "Every working paper is backed by a public GitHub repository, reproducible scripts, and a registered Zenodo software Concept DOI.":
      "每篇工作论文均配有公开 GitHub 仓库、完整可复现实验脚本及已注册的 Zenodo 软件 Concept DOI。",
    "All (5)": "全部 (5)",
    "Sequential Agents (2)": "序贯决策智能体 (2)",
    "Spatial Biology & Graphs (2)": "空间组学与图模型 (2)",
    "Online Decision-Making (1)": "在线决策与赌博机 (1)",

    // Badges
    "Working Paper · 2026": "工作论文 · 2026",
    "Published · ICCSM 2025 · SCITEPRESS": "正式发表 · ICCSM 2025 · SCITEPRESS",
    "Sequential Agents · Sole Author": "序贯智能体 · 独立作者",
    "Spatial Biology · Sole Author": "空间生物信息学 · 独立作者",
    "Spatial Clustering · Sole Author": "空间聚类审计 · 独立作者",
    "RL & Memory Agents · Sole Author": "强化学习与记忆 · 独立作者",
    "Online Decision-Making · Sole Author": "在线决策算法 · 独立作者",
    "Nov 2026 – Present": "2026年11月 – 至今",
    "Advisor: Prof. Ping Cai, SMBU · Private Repo": "指导：蔡平 教授 (SMBU) · 私有仓库",
    "Sep 2026 – Present · Open Source": "2026年9月 – 至今 · 开源项目",

    // Paper Titles & Subtitles
    "Disentangling Explicit Progress Ledgers from Recurrent Hidden-State Restoration under Controlled Faults":
      "可控故障下显式进度账本与循环隐状态恢复的因果解耦",
    "Counterfactual State Attribution in BabyAI ThreeStageOpenDoors":
      "BabyAI ThreeStageOpenDoors 多步任务反事实状态归因",
    "Controlled Simulation Exposes Budget Coupling, Null-Calibration Fragility, and Reference-Consistency Artifacts in Selective Spatial Multi-Omics Editing":
      "受控模拟揭示选择性空间多组学编辑中的预算耦合、零校准脆弱性与参考一致性伪影",
    "31-Donor Held-Out Validation & 4-Section Spatial Audit Suite":
      "31 位人类供体留出验证与 4 切片空间模拟审计套件",
    "Before Comparing Spatial Clustering Models: A Construct-Validity Audit for Rare-Domain Evaluation":
      "空间聚类模型对比前置审计：稀有空间域评估的构造效度诊断",
    "Human Lymph-Node Visium A1 (3,484 Spots, 18,085 Genes)":
      "人类淋巴结 Visium A1 数据集（3,484 空间点 · 18,085 基因）",
    "Disentangling Coupling, Dosage, and Evaluation Artifacts in Hierarchical Associative Memory for Spatial Navigation":
      "分层联想记忆空间导航中的耦合、剂量效应与评估伪影解耦审计",
    "Four-Stage Diagnostic Audit Across GridWorld, MiniHack & GRU-DRQN":
      "跨 GridWorld、MiniHack 与 GRU-DRQN 的四阶段诊断审计",
    "Optimizing Exploration-Exploitation Balance in Multi-Armed Bandit Algorithms for Enhanced Decision-Making":
      "多臂赌博机算法中探索—利用权衡的优化与决策增强",
    "Proceedings of the 3rd International Conference on Computer Science and Mechatronics (ICCSM 2025), pp. 592–599 · Remote Research Advised by Prof. Osman Yağan, Carnegie Mellon University":
      "第 3 届国际计算机科学与机电一体化会议论文集 (ICCSM 2025), 第 592–599 页 · 卡内基梅隆大学 Osman Yağan 教授远程指导",

    // Paper Actions & Figure Controls
    "Software DOI": "软件存档 DOI",
    "Copy BibTeX": "复制 BibTeX",
    "Published Paper DOI": "正式出版论文 DOI",
    "Manuscript via CV link / on request": "完整预印手稿见简历链接或来信获取",
    "Expand ↗": "放大查看 ↗",
    "Fig. 1 · Protocol": "图 1 · 隔离协议",
    "Fig. 2 · Contrasts": "图 2 · 成对检验",
    "Fig. 1 · Score Space": "图 1 · 评分空间",
    "Fig. 2 · Design": "图 2 · 实验设计",
    "Fig. 1 · Edge Retention": "图 1 · 连边保持",
    "Fig. 2 · Rare Domains": "图 2 · 稀有域分布",
    "Fig. 1 · Framework": "图 1 · 审计框架",
    "Fig. 2 · Controls": "图 2 · 因果对照",

    // Figure Initial Captions
    "Figure 1 — Controlled isolation carrier, dual-state forward anatomy, and 7-arm paired continuation protocol (n = 1,000 opportunities/controller).":
      "图 1 — 受控隔离载体、双状态前向解剖结构及 7 臂成对延续干预协议（每个控制器 n = 1,000 次干预机会）。",
    "Figure 2 — Asymmetric recall collapse, joint eP–eQ score space, and spatial tile selection contrasting Mean vs. Min rules.":
      "图 2 — 非对称分布下的召回率坍塌、联合 eP–eQ 评分空间，以及均值与最小值门控对空间瓦片选择的影响。",
    "Figure 5 — Uniform batching (0.78%) vs. spatial median bisection (69.4%) vs. 1-hop halo restoring 100% usable spatial edges.":
      "图 5 — 均匀采样 (0.78%)、空间中位数二分法 (69.4%) 与 1-hop 光晕扩展恢复 100% 可用有向空间连边对比。",
    "Figure 1 — Three-tier associative memory arbitration loop and four-stage diagnostic audit pipeline.":
      "图 1 — 三层联想记忆仲裁闭环及四阶段诊断审计实验流程。",

    // Metric Pills (Papers + Systems + Edu)
    "7,000 eps / ctrl": "7,000 局 / 控制器",
    "Ledger +76.6–86.9 pp": "账本修复 +76.6–86.9 pp",
    "Hidden -4.8 to -0.3 pp": "隐状态 -4.8 至 -0.3 pp",
    "62 Contract Tests": "62 项契约测试",
    "31 Donors (0 Safe)": "31 位供体（0 安全）",
    "11,888 Spots / 593 Tiles": "11,888 点 / 593 瓦片",
    "Null 27.08% → 7.92%": "原假设误受 27.08% → 7.92%",
    "71/74 Circular Rejects": "71/74 循环边界拒收",
    "ARI 0.9948–1.0000 / 0 F1": "ARI 0.9948–1.0000 / 0 F1",
    "42,525 Merges": "42,525 种归并检验",
    "0.78% → 100% Edges": "连边保留 0.78% → 100%",
    "-35.6 pp (p=0.0078)": "开放网格跌 35.6 pp (p=0.0078)",
    "72 Neural Runs · Holm p=0.047": "72 组神经运行 · Holm p=0.047",
    "Near +0.670 Harm / Far -0.309": "近目标伤害 +0.670 / 远收益 -0.309",
    "13,462 Wall Overrides": "13,462 次撞墙覆盖",
    "MovieLens up to 500,000 Rounds": "MovieLens 最高 50 万轮",
    "ETC vs. UCB vs. Thompson Sampling": "ETC vs. UCB vs. 汤普森采样",
    "26 Typed Routes": "26 个类型化路由",
    "0.18 Trigram Rescue": "0.18 三元组简称救回",
    "12 Vitest Suites": "12 套 Vitest 测试集",
    "Zero-Skip Oracle": "零跳过自动化门禁",
    "300/300 OK": "300/300 全部成功",
    "0 5xx Errors": "零 5xx 服务端异常",
    "Memory-Only Auth": "纯内存零落盘鉴权",
    "ZH / EN / RU": "中 / 英 / 俄三语切换",
    "GPA 3.67 / 4.00": "绩点 3.67 / 4.00",
    "Weighted Avg 82.92 / 100": "加权均分 82.92 / 100",
    "2nd-Class Scholarship (Top 10%)": "二等奖学金（专业前 10%）",

    // Systems Section
    "02 · Production & Architecture": "02 · 生产级系统与工程架构",
    "Selected Systems & Engineering": "核心工程系统项目",
    "Interactive walkthroughs of verified engineering systems built with strict boundary contracts, privacy invariants, and automated test gates.":
      "围绕严格权限边界、隐私不变量与自动化测试门禁构建的实战工程系统交互演示。",
    "Lattice — Global Assistant & Cross-Module Integration Layer":
      "Lattice — 全局智能助手与跨模块集成层",
    "Led the global agent architecture and cross-module integration for a 3-person Innovative Practice learning platform (Next.js, TypeScript, PostgreSQL, Drizzle, AI SDK), converting natural-language student and teacher requests into verified queries and typed navigation across an app shell and interactive lesson canvas.":
      "担任大四上《创新实践》3 人团队平台（Next.js、TypeScript、PostgreSQL、Drizzle、AI SDK）的全局智能体与跨模块集成负责人，将师生自然语言请求确定性转化为带权限过滤的数据库只读查询及应用外壳、互动课时画布间的类型化导航。",
    "Interactive Architecture Inspector · Click a Stage": "交互式架构检视器 · 点击阶段切换查看",
    "NDJSON Stream": "NDJSON 流式",
    "26-Route Map": "26 路由地图",
    "Tiered Resolver": "5 层实体解析",
    "DB Guard": "数据库权限门",
    "Gates & Oracle": "确认与验证门",
    "Interactive Lesson Canvas & Docked Assistant": "互动课时画布与停靠式助手界面",
    "Lattice interactive lesson canvas preserving session-persisted drawer state and single-instance rendering across shell-to-canvas navigation transitions.":
      "Lattice 互动课时画布：在从主外壳向课时画布跳转重挂载过程中，通过 sessionStorage 保留助手抽屉状态并确保单实例渲染。",
    "SMBU-Schedule-Sync — Trilingual Campus Timetable Sync Service":
      "SMBU-Schedule-Sync — 中英俄三语校园课表同步服务",
    "Built a Dockerized FastAPI + React calendar service integrating campus CAS encrypted authentication and academic REST APIs to export RFC 5545 .ics calendars across iOS, Android, and desktop with off-campus WebVPN access.":
      "基于 Docker + FastAPI + React 构建校园课表同步服务，集成校园 CAS 加密鉴权与教务 REST 接口，支持通过校外 WebVPN 导出兼容 iOS、Android 及桌面日历的 RFC 5545 标准 .ics 订阅文件。",
    "Preview auto-syncs with page theme": "界面预览图随网页深浅主题同步切换",
    "Live UI Preview · Light Theme": "界面实时预览 · 浅色主题",
    "Live UI Preview · Dark Theme": "界面实时预览 · 深色主题",
    "Trilingual timetable preview and idempotent .ics generator. Automatically switches between light and dark screenshots when toggling the site theme.":
      "支持中/英/俄三语课表预览与幂等 .ics 日历文件生成；切换本站明暗主题时，预览截图将同步切换。",

    // Experience & Education Section
    "03 · Industry, Teaching & Coursework": "03 · 实习经历、教学与课程基础",
    "Experience & Academic Foundation": "实习经历与学业基础",
    "Industry & Teaching Timeline": "实习与教学时间线",
    "SMBU Academic Record": "深圳北理莫斯科大学学业成绩",
    "Shenzhen Yanxu Technology": "深圳言栩科技有限公司",
    "Oct 2025 – Mar 2026": "2025年10月 – 2026年03月",
    "AI Engineering Intern · Shenzhen, China": "AI 工程实习生 · 中国深圳",
    "Built a Selenium pipeline automating heterogeneous data extraction, cleaning, and normalization into JSON and tabular data; re-implemented a deep model's forward pass and ran hyperparameter grid search for production deployment.":
      "搭建基于 Selenium 的自动化数据采集与清洗管道，将多源异构数据标准化为结构化 JSON 与表格数据集；协助复现深度模型前向传播链路并执行超参数网格搜索，支撑模型生产部署。",
    "Chengdu Huizhong Tianzhi Technology": "成都汇众天智科技有限公司",
    "Jul 2025 – Aug 2025": "2025年07月 – 2025年08月",
    "Multimodal Model Evaluation Intern · Chengdu, China": "多模态大模型评测实习生 · 中国成都",
    "Developed and applied a structured failure-mode rubric across 1,000+ text-to-image outputs to surface recurring generation defects hidden behind aggregate quality scores.":
      "构建并应用结构化失效模式评测细则，对 1,000+ 张文生图输出样本进行系统性归因，定位出被宏观评分掩盖的高频生成缺陷。",
    "New Channel International Education": "新航道国际教育",
    "Apr 2026 – Jun 2026": "2026年04月 – 2026年06月",
    "English Teaching Assistant (IELTS) · Shenzhen, China": "雅思英语助教 · 中国深圳",
    "Taught four-skill IELTS coursework, authored practice materials, graded assignments, and led 1-on-1 speaking clinics.":
      "负责听说读写四科教学辅导、编写备考讲义与练习题、批改作业并开展 1 对 1 口语模考纠音。",
    "Shenzhen MSU-BIT University (SMBU)": "深圳北理莫斯科大学 (SMBU)",
    "B.Eng. in Electronics & Computer Engineering · Sep 2023 – Jun 2027 (Expected)":
      "电子与计算机工程工学学士 · 2023年09月 – 2027年06月（预计毕业）",
    "NLP & Large Language Models": "自然语言处理与大语言模型",
    "Data Warehouse & Data Mining": "数据仓库与数据挖掘",
    "Software Engineering": "软件工程",
    "Parallel & Distributed Programming": "并行与分布式程序设计",
    "Machine Learning": "机器学习",

    // Archive Section
    "04 · Extended Engineering & Coursework Archive": "04 · 更多工程工具与课程项目存档",
    "Additional Projects & Open-Source Contributions": "更多项目与开源贡献",
    "Supporting engineering artifacts, course platforms, and collaborative tools beyond the two-page CV summary.":
      "除两页英文简历重点展示内容外，持续沉淀的生产力工具、全栈课程平台与开源协作项目。",
    "IELTS Seat Watchdog": "IELTS Seat Watchdog（雅思考位实时监控）",
    "Tampermonkey · Flask · Docker · 28 Offline Tests": "Tampermonkey · Flask · Docker · 28 项离线测试",
    "Browser-in-the-loop session monitor pairing a read-only Tampermonkey worker inside an authenticated Chrome session with a Dockerized Flask control plane, conservative randomized polling limits, 24h deduplication, and sub-second WeChat alerts.":
      "Browser-in-the-loop 考位监测工具：在已认证 Chrome 会话中以只读油猴脚本采集数据，配合 Dockerized Flask 控制面、热更新面板筛选与保守随机退避限频，实现 24h 单考位去重与微信秒级推送。",
    "AlgoVerifier": "AlgoVerifier（算法实验验证 IDE）",
    "Pyodide (WebAssembly) · Judge0 · React · Web Workers": "Pyodide (WebAssembly) · Judge0 · React · Web Workers",
    "Course-project algorithm verification IDE integrating in-browser Python execution via Pyodide WebAssembly, remote C++ compilation via Judge0, and asynchronous Web Worker runtime and memory profiling.":
      "面向课程实验的在线算法验证 IDE：集成浏览器端 Pyodide (WebAssembly) Python 沙盒执行、Judge0 远端 C++ 编译评测及基于 Web Worker 的异步耗时/内存剖析。",
    "GNN Benchmark Study (IETP)": "图神经网络 (GNN) 基准复现研究（大创项目）",
    "GCN · GAT · Advisor: Prof. Chun Li, SMBU": "GCN · GAT · 指导教师：李春 教授 (SMBU)",
    "National Undergraduate Innovation & Entrepreneurship Training Program project reproducing open-source GCN and GAT benchmarks while systematically validating paper assumptions on data splits, input dimensions, and controlled evaluation pipelines.":
      "国家级大学生创新创业训练计划（IETP）项目：在李春教授指导下系统复现开源 GCN 与 GAT 基准模型，围绕数据划分策略、特征维度及受控评测管线开展消融核验。",
    "Corroborated by Dr. Chun Li": "已获李春教授推荐信背书",
    "Network Valley": "Network Valley（计算机网络交互教学平台）",
    "Interactive Computer Networks learning SPA featuring a WebGL layer map across OSI and TCP/IP protocol stacks, randomized quizzes, mistake tracking, and Nginx caching.":
      "计算机网络交互式单页学习应用：内置基于 PixiJS (WebGL) 的 OSI / TCP/IP 五层协议栈交互地图、随机组卷测试、错题归档追踪及 Nginx 静态缓存部署。",
    "zyzReading": "zyzReading（雅思阅读/听力题库开源协作）",
    "JavaScript · Collaborative Open Source · 23 Files": "JavaScript · 开源多人协作 · 提交修改 23 个文件",
    "Interactive IELTS reading and listening assessment platform; contributed 1,028 lines across 23 files and cross-audited official question stems against keys to resolve 13 consistency discrepancies.":
      "开源交互式雅思听说刷题平台：累计跨 23 个文件贡献 1,028 行代码，并通过逐题交叉核对官方真题题干与答案解析，修正 13 处题库一致性错误。",
    "SMBU-ECE-GRADE1-material": "SMBU-ECE-GRADE1-material（大一开源课程资料库）",
    "Open Coursework Archive · Bilingual ECE Resources": "开源课程资料归档 · 中英俄多语 ECE 基础资源",
    "Compiled and publicly shared first-year Electronics & Computer Engineering foundation textbooks and reference materials on GitHub for incoming SMBU undergraduates across tracks.":
      "为深圳北理莫斯科大学电子与计算机工程大一新生整理并开源基础教材、参考笔记与课程资料合集，助力跨方向新生快速上手。",
    "GitHub ↗": "GitHub 仓库 ↗",

    // Lightbox
    "Figure Preview": "高清图表预览",
    "← Prev": "← 上一张",
    "Next →": "下一张 →",
    "Open Full Size ↗": "新窗口查看原图 ↗",
    "Close (Esc)": "关闭 (Esc)"
  };

  // Chinese captions matching fig-tabs data-caption
  const FIG_CAPTION_ZH = {
    "Figure 1 — Controlled isolation carrier, dual-state forward anatomy, and 7-arm paired continuation protocol (n = 1,000 opportunities/controller).":
      "图 1 — 受控隔离载体、双状态前向解剖结构及 7 臂成对延续干预协议（每个控制器 n = 1,000 次干预机会）。",
    "Figure 2 — Paired McNemar outcome composition and exact Clopper–Pearson bounds across controllers C1, C3, and C4.":
      "图 2 — 跨控制器 C1、C3、C4 的配对 McNemar 结果分布与精确 Clopper–Pearson 置信区间边界。",
    "Figure 2 — Asymmetric recall collapse, joint eP–eQ score space, and spatial tile selection contrasting Mean vs. Min rules.":
      "图 2 — 非对称分布下的召回率坍塌、联合 eP–eQ 评分空间，以及均值与最小值门控对空间瓦片选择的影响。",
    "Figure 1 — Simulation strata (B1–B4), 1,636 injection cases, three evaluator arms, and four-level statistical hierarchy.":
      "图 1 — B1–B4 模拟分层设计、1,636 例注入样本、三组评估基准及四级统计检验层级。",
    "Figure 5 — Uniform batching (0.78%) vs. spatial median bisection (69.4%) vs. 1-hop halo restoring 100% usable spatial edges.":
      "图 5 — 均匀采样 (0.78%)、空间中位数二分法 (69.4%) 与 1-hop 光晕扩展恢复 100% 可用有向空间连边对比。",
    "Figure 1 — Ground-truth Visium A1 tissue domains showing the 5 rare domains covering 280 of 3,484 spots (8.0%).":
      "图 1 — Visium A1 真实组织空间域分布，展示涵盖 3,484 点中 280 个点（占比 8.0%）的 5 个稀有域。",
    "Figure 1 — Three-tier associative memory arbitration loop and four-stage diagnostic audit pipeline.":
      "图 1 — 三层联想记忆仲裁闭环及四阶段诊断审计实验流程。",
    "Figure 3 — MGAR-matched vs. per-step override-rate-matched causal controls validating near-goal gating.":
      "图 3 — 严格匹配 MGAR 与单步覆盖率条件的因果对照实验，验证近目标门控的有效性。"
  };

  // Ordered from broad/specific containers to leaf text elements
  const HTML_SELECTOR = [
    ".hero-title",
    ".hero-thesis",
    ".fact-line",
    ".footer-inner > div"
  ].join(", ");

  const TEXT_SELECTOR = [
    ".brand span:last-child",
    "nav a",
    ".nav-actions a",
    ".eyebrow",
    ".cta-strip a",
    ".cta-strip button",
    ".proof-label",
    ".index-card-title",
    ".index-status-dot",
    ".index-group-label",
    ".index-name",
    ".index-meta",
    ".section-kicker",
    ".section-title",
    ".section-sub",
    ".filter-btn",
    ".badge",
    ".paper-title",
    ".paper-meta",
    ".metric-pill",
    ".paper-actions a",
    ".paper-actions button",
    ".paper-actions .muted-pill",
    ".fig-tab",
    ".zoom-hint-btn",
    ".figure-caption",
    ".system-title",
    ".system-top > div:first-child > p",
    ".arch-label",
    ".arch-node-title",
    ".panel-heading",
    ".panel-card > div:nth-child(2)",
    ".panel-card > div:nth-child(3)",
    ".tl-org",
    ".tl-date",
    ".tl-role",
    ".tl-desc",
    ".course-label-row span:first-child",
    ".archive-card h3",
    ".archive-stack",
    ".archive-card p",
    ".archive-card a",
    ".archive-card .muted-pill",
    "#lightbox-title",
    "#lb-prev",
    "#lb-next",
    "#lb-open-raw",
    "#lb-close"
  ].join(", ");

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function cacheOriginal(el) {
    if (!EN_HTML_CACHE.has(el)) {
      EN_HTML_CACHE.set(el, el.innerHTML);
    }
    return EN_HTML_CACHE.get(el);
  }

  function cacheAttr(el, attr) {
    let map = EN_ATTR_CACHE.get(el);
    if (!map) {
      map = {};
      EN_ATTR_CACHE.set(el, map);
    }
    if (!(attr in map)) {
      map[attr] = el.getAttribute(attr);
    }
    return map[attr];
  }

  const BREATH_SELECTOR = [
    ".brand",
    ".nav-links",
    ".hero-grid > div",
    ".index-card",
    ".section-header",
    ".paper-card",
    ".system-card",
    ".panel-card",
    ".archive-card",
    ".site-footer"
  ].join(", ");

  let currentLang = initialLang;
  let breathToken = 0;
  let exhaleTimer = null;
  let cleanupTimer = null;
  let activeBreathEls = [];

  function syncLangIndicator(targetLang, instant) {
    const group = document.querySelector(".lang-toggle");
    if (!group) return;
    const indicator = group.querySelector(".lang-indicator");
    const activeBtn = group.querySelector(`.lang-btn[data-lang="${targetLang}"]`);
    group.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn === activeBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (!indicator || !activeBtn) return;

    const x = activeBtn.offsetLeft;
    const w = activeBtn.offsetWidth;
    if (w <= 0) return;

    if (instant) {
      indicator.style.transition = "none";
    }
    indicator.style.width = `${w}px`;
    indicator.style.transform = `translate3d(${x}px, 0, 0)`;
    indicator.classList.add("ready");
    group.classList.add("lang-ready");

    if (instant) {
      void indicator.offsetWidth;
      indicator.style.transition = "";
    }
  }

  function triggerBreathWave(toLang) {
    const wave = document.getElementById("lang-breath-wave");
    if (!wave || prefersReducedMotion) return;
    wave.classList.remove("is-to-zh", "is-to-en");
    void wave.offsetWidth;
    wave.classList.add(toLang === "zh" ? "is-to-zh" : "is-to-en");
  }

  function clearBreathState() {
    activeBreathEls.forEach((el) => {
      el.classList.remove("lang-exhale", "lang-inhale-prep", "lang-inhale");
      el.style.removeProperty("--breath-delay");
    });
    activeBreathEls = [];
  }

  function getVisibleBreathTargets() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    const seen = new Set();
    const list = [];
    document.querySelectorAll(BREATH_SELECTOR).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.classList.contains("hidden")) return;
      if (el.classList.contains("mp-reveal-init") && !el.classList.contains("mp-revealed")) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      if (rect.bottom > -40 && rect.top < vh + 40) {
        list.push({ el, top: rect.top });
      }
    });
    list.sort((a, b) => a.top - b.top);
    return list.map((item) => item.el);
  }

  function pickScrollAnchor(candidates) {
    if ((window.scrollY || window.pageYOffset || 0) <= 40) return null;
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el.closest("main")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 80) {
        return { el, beforeTop: rect.top };
      }
    }
    return null;
  }

  function applyLangDOM(lang) {
    const isZh = lang === "zh";
    currentLang = lang;
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    document.documentElement.setAttribute("data-lang", lang);
    document.title = isZh ? TITLE_ZH : TITLE_EN;

    // 1. Tag figure tabs with Chinese captions once
    document.querySelectorAll(".fig-tab").forEach((tab) => {
      if (!tab.dataset.captionZh && tab.dataset.caption && FIG_CAPTION_ZH[tab.dataset.caption]) {
        tab.dataset.captionZh = FIG_CAPTION_ZH[tab.dataset.caption];
      }
    });

    // 2. Rich HTML nodes (keyed by normalized textContent so browser attribute formatting never breaks matching)
    document.querySelectorAll(HTML_SELECTOR).forEach((el) => {
      const origHtml = cacheOriginal(el);
      if (!isZh) {
        el.innerHTML = origHtml;
        return;
      }
      const key = norm(el.textContent);
      if (ZH_HTML_MAP[key]) {
        el.innerHTML = ZH_HTML_MAP[key];
      }
    });

    // 3. Plain-text nodes
    document.querySelectorAll(TEXT_SELECTOR).forEach((el) => {
      const origHtml = cacheOriginal(el);
      if (!isZh) {
        el.innerHTML = origHtml;
        return;
      }
      const key = norm(el.textContent);
      if (ZH_TEXT_MAP[key]) {
        el.textContent = ZH_TEXT_MAP[key];
      }
    });

    // 4. Key tooltips & aria labels
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      const origTitle = cacheAttr(themeToggle, "title");
      const origAria = cacheAttr(themeToggle, "aria-label");
      themeToggle.setAttribute("title", isZh ? "切换深浅主题 (快捷键 T)" : origTitle);
      themeToggle.setAttribute("aria-label", isZh ? "切换深浅主题" : origAria);
    }
    const backTop = document.getElementById("back-to-top");
    if (backTop) {
      const origTitle = cacheAttr(backTop, "title");
      const origAria = cacheAttr(backTop, "aria-label");
      backTop.setAttribute("title", isZh ? "返回顶部" : origTitle);
      backTop.setAttribute("aria-label", isZh ? "返回顶部" : origAria);
    }

    // 5. Update EN | 中文 toggle buttons + sliding pill
    syncLangIndicator(lang, false);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    // 6. Sync dynamic UI from app.js (Lattice inspector, Schedule-Sync preview label, active figure caption, seg-indicators)
    if (typeof window.__dzSyncDynamicLang === "function") {
      window.__dzSyncDynamicLang();
    }
  }

  function switchLanguageWithBreath(lang) {
    if (lang !== "en" && lang !== "zh") return;
    if (lang === currentLang && activeBreathEls.length === 0) {
      syncLangIndicator(lang, false);
      return;
    }

    const token = ++breathToken;
    clearTimeout(exhaleTimer);
    clearTimeout(cleanupTimer);
    clearBreathState();

    // Immediate tactile pill glide + hairline breath wave
    syncLangIndicator(lang, false);
    triggerBreathWave(lang);

    if (prefersReducedMotion) {
      applyLangDOM(lang);
      return;
    }

    const targets = getVisibleBreathTargets();
    if (!targets.length) {
      applyLangDOM(lang);
      return;
    }

    // Phase A: Soft optical exhale (165ms, opacity 0.14 + blur 2.2px + -3px lift)
    activeBreathEls = targets;
    targets.forEach((el) => el.classList.add("lang-exhale"));

    // Phase B & C: Atomic DOM swap with scroll-anchor lock -> staggered 8px inhale (340ms)
    exhaleTimer = setTimeout(() => {
      if (token !== breathToken) return;

      const anchor = pickScrollAnchor(targets);
      applyLangDOM(lang);

      if (anchor && anchor.el) {
        const afterTop = anchor.el.getBoundingClientRect().top;
        const delta = afterTop - anchor.beforeTop;
        if (Math.abs(delta) > 2) {
          window.scrollBy({ top: delta, left: 0, behavior: "instant" });
        }
      }

      targets.forEach((el) => {
        el.classList.remove("lang-exhale");
        el.classList.add("lang-inhale-prep");
      });

      void document.body.offsetWidth;

      targets.forEach((el, idx) => {
        el.style.setProperty("--breath-delay", `${Math.min(idx * 26, 130)}ms`);
        el.classList.remove("lang-inhale-prep");
        el.classList.add("lang-inhale");
      });

      cleanupTimer = setTimeout(() => {
        if (token !== breathToken) return;
        clearBreathState();
      }, 500);
    }, 165);
  }

  function initI18n() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchLanguageWithBreath(btn.getAttribute("data-lang") || "en");
      });
    });

    // Keyboard shortcut: L toggles EN <-> 中文 cleanly
    document.addEventListener("keydown", (e) => {
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      if (
        (e.key === "l" || e.key === "L") &&
        !e.ctrlKey && !e.metaKey && !e.altKey &&
        tag !== "input" && tag !== "textarea" && tag !== "select" &&
        !(target && target.isContentEditable)
      ) {
        switchLanguageWithBreath(currentLang === "zh" ? "en" : "zh");
      }
    });

    window.addEventListener("resize", () => syncLangIndicator(currentLang, true), { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncLangIndicator(currentLang, true));
    }

    if (initialLang === "zh") {
      applyLangDOM("zh");
    }
    syncLangIndicator(initialLang, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n);
  } else {
    initI18n();
  }
})();
