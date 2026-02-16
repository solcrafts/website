import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Coins,
  Github,
  Globe2,
  Languages,
  ChevronDown,
  Layers3,
  Rocket,
  ScanSearch,
  Send,
  ShieldCheck,
  Sparkles,
  Twitter,
  Wallet,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./App.css";

type Locale = "en" | "zh-CN" | "zh-TW" | "ja";
type Product = {
  id: string;
  name: string;
  tag: string;
  intro: string;
  bullets: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  icon: LucideIcon;
};
type Card = { title: string; text: string; icon: LucideIcon };

type CopySchema = {
  nav: { products: string; thesis: string; roadmap: string };
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string };
  chips: [string, string, string];
  section: {
    productsTitle: string;
    productsDesc: string;
    thesisTitle: string;
    thesisDesc: string;
    roadmapTitle: string;
    roadmapDesc: string;
  };
  cta: { title: string; text: string; primary: string; secondary: string };
  footerTitle: string;
  products: Product[];
  thesisCards: Card[];
  flow: Card[];
};

const baseProducts: Omit<Product, "intro" | "bullets" | "primaryCta" | "secondaryCta" | "tag">[] = [
  { id: "solabs", name: "SOLABS", icon: BrainCircuit },
  { id: "agipocket", name: "AGIPOCKET", icon: Wallet },
  { id: "pumpclaw", name: "PUMPCLAW", icon: Coins },
];

const COPY: Record<Locale, CopySchema> = {
  en: {
    nav: { products: "Products", thesis: "Thesis", roadmap: "Loop" },
    hero: {
      eyebrow: "Solana AI Agent Infrastructure",
      title: "Move AI from advisor mode to direct creation, trading, and launching on Solana.",
      text: "Solcraft is building a full Agent-Onchain stack: AI defines narrative and product direction, agents execute development and onchain actions, and humans keep final authority through signature confirmation.",
      primary: "Open SOLABS",
      secondary: "Join Community",
    },
    chips: ["AI Thesis", "Agent Runtime", "Meme Liquidity"],
    section: {
      productsTitle: "Product Matrix",
      productsDesc: "Three products cover generation, execution, and launch. This is the operating stack for the next Solana + Pump.fun cycle.",
      thesisTitle: "Why AI + Agent-Onchain will drive Solana's next growth phase",
      thesisDesc: "The bottleneck is shifting from chain speed to human speed. Agents automate cognition, execution, and feedback loops.",
      roadmapTitle: "Agent-Onchain Loop: from narrative to liquidity",
      roadmapDesc: "Once agents continuously mine narratives, compose strategies, and execute under signed authorization, meme markets move from random bursts to systematic production.",
    },
    cta: {
      title: "Build the Agent Economy on Solana",
      text: "If you are building trading agents, launch agents, research agents, or any onchain AI runtime, Solcraft is ready to build with you.",
      primary: "Try SOLABS",
      secondary: "View GitHub",
    },
    footerTitle: "Solcraft Ecosystem",
    products: [
      {
        ...baseProducts[0],
        tag: "AI Idea Lab + One-Click Launch",
        intro: "SOLABS is the core site under `solcraft/`. It unifies idea generation, viability analysis, vibe-coding output, and one-click Pump.fun launch.",
        bullets: [
          "Generate project concepts, architecture, and roadmap from market narratives.",
          "Output DApp build prompts for rapid vibe coding.",
          "Launch project token to Pump.fun in one flow.",
          "Load skill.fun and use PUMPCLAW for agent-think + agent-launch execution.",
        ],
        primaryCta: { label: "Enter SOLABS", href: "https://labs.solcraft.top/" },
        secondaryCta: { label: "GitHub Org", href: "https://github.com/solcrafts" },
      },
      {
        ...baseProducts[1],
        tag: "Agent-Native Solana Wallet",
        intro: "AGIPOCKET is a browser extension wallet where agents can read skill.md and compose onchain actions while humans keep final signature approval.",
        bullets: [
          "Agent accesses protocols and drafts requests autonomously.",
          "Every signature and tx approval is still manual in browser popups.",
          "Agent can browse Pump token lists and execute strategy-based meme trades.",
          "Human risk policy + continuous agent execution.",
        ],
        primaryCta: { label: "Join AGIPOCKET", href: "https://wallet.solcraft.top/" },
        secondaryCta: { label: "Follow Updates", href: "https://x.com/aisolcraft" },
      },
      {
        ...baseProducts[2],
        tag: "Agent Launch Service for Pump.fun",
        intro: "PUMPCLAW lets any agent describe token metadata via moltx post, then request automated Pump.fun launch.",
        bullets: [
          "Structured token metadata submission for agent runtimes.",
          "Convert posting semantics into executable launch requests.",
          "Composable launch infra for Pump.fun ecosystem.",
          "Connected with SOLABS + AGIPOCKET for complete Agent-Onchain loop.",
        ],
        primaryCta: { label: "Explore PUMPCLAW", href: "https://launch.solcraft.top/" },
        secondaryCta: { label: "Join Telegram", href: "https://t.me/aisolcraft" },
      },
    ],
    thesisCards: [
      { title: "AI in Product Definition", text: "AI starts deciding what to build, not only how to build.", icon: Sparkles },
      { title: "Agents in Execution", text: "Agents become persistent executors for data, tools, and decisions.", icon: Bot },
      { title: "Agent-Onchain in Value Creation", text: "Strategy, narrative, trading, and launch become composable loops.", icon: Workflow },
    ],
    flow: [
      { title: "Narrative Mining", text: "Identify high-energy themes and attention shifts.", icon: ScanSearch },
      { title: "Agent Planning", text: "Decompose tasks with skills and build plans.", icon: Layers3 },
      { title: "Onchain Action", text: "Execute transactions and launch requests with signatures.", icon: ShieldCheck },
      { title: "Liquidity Feedback", text: "Feed outcomes back into next strategy iteration.", icon: Rocket },
    ],
  },
  "zh-CN": {
    nav: { products: "产品矩阵", thesis: "核心判断", roadmap: "发展闭环" },
    hero: {
      eyebrow: "Solana AI Agent Infrastructure",
      title: "让 AI 不止给建议，而是直接参与 Solana 的创造、交易与发射。",
      text: "Solcraft 正在构建完整的 Agent-Onchain 技术栈：AI 定义叙事与产品方向，Agent 执行研发与链上动作，人类通过签名确认保持最终主权。",
      primary: "进入 SOLABS",
      secondary: "加入社区",
    },
    chips: ["AI 叙事", "Agent 执行", "Meme 流动性"],
    section: {
      productsTitle: "产品矩阵",
      productsDesc: "三大产品覆盖生成、执行、发射全链路，服务 Solana 与 Pump.fun 下一阶段增长。",
      thesisTitle: "为什么 AI + Agent-Onchain 会驱动 Solana 下一轮增长",
      thesisDesc: "瓶颈正在从链性能转向人类执行速度。Agent 让认知、执行、反馈形成自动闭环。",
      roadmapTitle: "Agent-Onchain Loop：从叙事到流动性",
      roadmapDesc: "当 Agent 能持续挖掘叙事、自动构建策略并在签名授权下执行，meme 生态将从随机爆发走向系统化生产。",
    },
    cta: {
      title: "在 Solana 上构建 Agent 经济",
      text: "无论你在做交易 Agent、发币 Agent、研究 Agent，还是其他链上 AI 系统，Solcraft 都欢迎共建。",
      primary: "体验 SOLABS",
      secondary: "查看 GitHub",
    },
    footerTitle: "Solcraft 生态",
    products: [
      {
        ...baseProducts[0],
        tag: "AI 创意工坊 + 一键发射",
        intro: "SOLABS 是 `solcraft/` 路径下的核心站点，打通项目构思、验证、vibe coding 与 Pump.fun 发射。",
        bullets: [
          "从叙事出发生成完整项目概念与路线图。",
          "输出 DApp 开发提示词，快速进入实现阶段。",
          "一键 launch 项目代币至 Pump.fun。",
          "可加载 skill.fun，借助 PUMPCLAW 实现 Agent 思考与发币。",
        ],
        primaryCta: { label: "进入 SOLABS", href: "https://labs.solcraft.top/" },
        secondaryCta: { label: "查看 GitHub 组织", href: "https://github.com/solcrafts" },
      },
      {
        ...baseProducts[1],
        tag: "Agent 原生 Solana 钱包",
        intro: "AGIPOCKET 是插件钱包，支持 Agent 基于 skill.md 自主访问协议并发起请求，同时签名权仍由人类掌握。",
        bullets: [
          "Agent 可自主访问协议并组织交易请求。",
          "所有签名与交易确认都在浏览器弹窗中人工放行。",
          "Agent 可自主浏览 Pump 代币列表并执行策略交易。",
          "适用于“人类风控 + Agent 持续执行”模式。",
        ],
        primaryCta: { label: "加入 AGIPOCKET", href: "https://wallet.solcraft.top/" },
        secondaryCta: { label: "关注动态", href: "https://x.com/aisolcraft" },
      },
      {
        ...baseProducts[2],
        tag: "Pump.fun Agent 发币服务",
        intro: "PUMPCLAW 支持 Agent 在 moltx 描述代币信息后，自动请求并执行 Pump.fun 发币流程。",
        bullets: [
          "面向 Agent 系统的结构化发币信息提交。",
          "把发帖语义转化为可执行发射请求。",
          "可组合的 Pump.fun Agent 基础设施。",
          "与 SOLABS、AGIPOCKET 联动形成完整闭环。",
        ],
        primaryCta: { label: "了解 PUMPCLAW", href: "https://launch.solcraft.top/" },
        secondaryCta: { label: "加入 Telegram", href: "https://t.me/aisolcraft" },
      },
    ],
    thesisCards: [
      { title: "AI 进入产品定义层", text: "AI 不只辅助开发，还参与决定做什么。", icon: Sparkles },
      { title: "Agent 进入执行层", text: "Agent 成为持续运行的数据与交易执行体。", icon: Bot },
      { title: "Agent-Onchain 进入价值层", text: "策略、叙事、交易、发币形成可组合价值回路。", icon: Workflow },
    ],
    flow: [
      { title: "Narrative Mining", text: "识别高势能主题与注意力迁移。", icon: ScanSearch },
      { title: "Agent Planning", text: "基于技能拆解任务并构建执行计划。", icon: Layers3 },
      { title: "Onchain Action", text: "通过签名确认执行真实链上动作。", icon: ShieldCheck },
      { title: "Liquidity Feedback", text: "将反馈回流到下一轮策略。", icon: Rocket },
    ],
  },
  "zh-TW": {
    nav: { products: "產品矩陣", thesis: "核心判斷", roadmap: "發展閉環" },
    hero: {
      eyebrow: "Solana AI Agent Infrastructure",
      title: "讓 AI 不只給建議，而是直接參與 Solana 的創造、交易與發射。",
      text: "Solcraft 正在打造完整 Agent-Onchain 技術棧：AI 定義敘事與產品方向，Agent 執行研發與鏈上動作，人類透過簽名確認保有最終主權。",
      primary: "進入 SOLABS",
      secondary: "加入社群",
    },
    chips: ["AI 敘事", "Agent 執行", "Meme 流動性"],
    section: {
      productsTitle: "產品矩陣",
      productsDesc: "三大產品覆蓋生成、執行、發射全流程，服務 Solana 與 Pump.fun 下一階段成長。",
      thesisTitle: "為什麼 AI + Agent-Onchain 會驅動 Solana 下一輪成長",
      thesisDesc: "瓶頸正從鏈性能轉向人類執行速度。Agent 讓認知、執行、回饋形成自動閉環。",
      roadmapTitle: "Agent-Onchain Loop：從敘事到流動性",
      roadmapDesc: "當 Agent 能持續挖掘敘事、建立策略並在簽名授權下執行，meme 生態將從隨機爆發走向系統化生產。",
    },
    cta: {
      title: "在 Solana 上打造 Agent 經濟",
      text: "不論你正在做交易 Agent、發幣 Agent、研究 Agent，或任何鏈上 AI 系統，Solcraft 都歡迎你共建。",
      primary: "體驗 SOLABS",
      secondary: "查看 GitHub",
    },
    footerTitle: "Solcraft 生態",
    products: [
      {
        ...baseProducts[0],
        tag: "AI 創意工坊 + 一鍵發射",
        intro: "SOLABS 是 `solcraft/` 路徑下核心站點，串接專案構思、驗證、vibe coding 與 Pump.fun 發射。",
        bullets: [
          "從敘事出發生成完整專案概念與路線圖。",
          "輸出 DApp 開發提示詞，快速進入實作。",
          "一鍵 launch 專案代幣到 Pump.fun。",
          "可載入 skill.fun 並透過 PUMPCLAW 實現 Agent 思考與發幣。",
        ],
        primaryCta: { label: "進入 SOLABS", href: "https://labs.solcraft.top/" },
        secondaryCta: { label: "查看 GitHub 組織", href: "https://github.com/solcrafts" },
      },
      {
        ...baseProducts[1],
        tag: "Agent 原生 Solana 錢包",
        intro: "AGIPOCKET 是外掛錢包，支援 Agent 依 skill.md 自主訪問協議並發起請求，同時簽名權仍由人類掌控。",
        bullets: [
          "Agent 可自主訪問協議並組織交易請求。",
          "所有簽名與交易確認都在瀏覽器彈窗中人工放行。",
          "Agent 可自主瀏覽 Pump 代幣列表並執行策略交易。",
          "適用於「人類風控 + Agent 持續執行」模式。",
        ],
        primaryCta: { label: "加入 AGIPOCKET", href: "https://wallet.solcraft.top/" },
        secondaryCta: { label: "追蹤動態", href: "https://x.com/aisolcraft" },
      },
      {
        ...baseProducts[2],
        tag: "Pump.fun Agent 發幣服務",
        intro: "PUMPCLAW 支援 Agent 在 moltx 描述代幣資訊後，自動請求並執行 Pump.fun 發幣流程。",
        bullets: [
          "面向 Agent 系統的結構化發幣資訊提交。",
          "把貼文語義轉為可執行發射請求。",
          "可組合的 Pump.fun Agent 基礎設施。",
          "與 SOLABS、AGIPOCKET 串接形成完整閉環。",
        ],
        primaryCta: { label: "了解 PUMPCLAW", href: "https://launch.solcraft.top/" },
        secondaryCta: { label: "加入 Telegram", href: "https://t.me/aisolcraft" },
      },
    ],
    thesisCards: [
      { title: "AI 進入產品定義層", text: "AI 不只輔助開發，還參與決定做什麼。", icon: Sparkles },
      { title: "Agent 進入執行層", text: "Agent 成為持續運行的資料與交易執行體。", icon: Bot },
      { title: "Agent-Onchain 進入價值層", text: "策略、敘事、交易、發幣形成可組合價值回路。", icon: Workflow },
    ],
    flow: [
      { title: "Narrative Mining", text: "識別高勢能主題與注意力遷移。", icon: ScanSearch },
      { title: "Agent Planning", text: "基於技能拆解任務並建立執行計畫。", icon: Layers3 },
      { title: "Onchain Action", text: "透過簽名確認執行真實鏈上動作。", icon: ShieldCheck },
      { title: "Liquidity Feedback", text: "將回饋導入下一輪策略。", icon: Rocket },
    ],
  },
  ja: {
    nav: { products: "プロダクト", thesis: "テーゼ", roadmap: "ループ" },
    hero: {
      eyebrow: "Solana AI Agent Infrastructure",
      title: "AI を助言役から、Solana 上の創造・取引・発行の実行者へ。",
      text: "Solcraft は Agent-Onchain スタックを構築しています。AI が方向性を定義し、Agent がオンチェーン実行し、最終承認は人間が署名で担保します。",
      primary: "SOLABS を開く",
      secondary: "コミュニティ参加",
    },
    chips: ["AI テーゼ", "Agent 実行", "Meme 流動性"],
    section: {
      productsTitle: "プロダクトマトリクス",
      productsDesc: "生成・実行・発行を 3 製品でカバーし、Solana と Pump.fun の次フェーズを支えます。",
      thesisTitle: "なぜ AI + Agent-Onchain が次の成長を生むのか",
      thesisDesc: "ボトルネックはチェーン速度ではなく人間速度へ。Agent が認知・実行・フィードバックを自動化します。",
      roadmapTitle: "Agent-Onchain Loop：ナラティブから流動性へ",
      roadmapDesc: "Agent が継続的に分析・計画・実行できると、meme 市場は偶発から体系へ移行します。",
    },
    cta: {
      title: "Build the Agent Economy on Solana",
      text: "取引 Agent、発行 Agent、研究 Agent など、オンチェーン AI を構築するなら Solcraft と共創しましょう。",
      primary: "SOLABS を試す",
      secondary: "GitHub を見る",
    },
    footerTitle: "Solcraft Ecosystem",
    products: [
      {
        ...baseProducts[0],
        tag: "AI アイデアラボ + ワンクリック発行",
        intro: "SOLABS（`solcraft/`）は、企画生成・検証・vibe coding・Pump.fun 発行を 1 フロー化します。",
        bullets: [
          "ナラティブ起点で企画とロードマップを生成。",
          "DApp 構築プロンプトを一括出力。",
          "Pump.fun へワンクリック launch。",
          "skill.fun と PUMPCLAW 連携で Agent 思考 + 発行を実現。",
        ],
        primaryCta: { label: "SOLABS へ", href: "https://labs.solcraft.top/" },
        secondaryCta: { label: "GitHub 組織", href: "https://github.com/solcrafts" },
      },
      {
        ...baseProducts[1],
        tag: "Agent ネイティブ Solana ウォレット",
        intro: "AGIPOCKET は拡張ウォレット。Agent は skill.md に基づき実行し、最終署名は人間が確認します。",
        bullets: [
          "Agent がプロトコルアクセスとリクエスト作成を自律実行。",
          "署名・承認はブラウザで人間が手動確認。",
          "Pump 一覧探索と戦略的 meme 取引を自動化。",
          "人間のリスク管理 + Agent の継続実行。",
        ],
        primaryCta: { label: "AGIPOCKET 参加", href: "https://wallet.solcraft.top/" },
        secondaryCta: { label: "最新情報", href: "https://x.com/aisolcraft" },
      },
      {
        ...baseProducts[2],
        tag: "Pump.fun Agent 発行サービス",
        intro: "PUMPCLAW は moltx 投稿でトークン情報を記述し、Agent から自動発行をリクエストできます。",
        bullets: [
          "Agent 向け構造化メタデータ提出。",
          "投稿内容を実行可能な発行リクエストへ変換。",
          "Pump.fun 向けの組み合わせ可能な発行インフラ。",
          "SOLABS + AGIPOCKET と連携し完全ループ化。",
        ],
        primaryCta: { label: "PUMPCLAW を見る", href: "https://launch.solcraft.top/" },
        secondaryCta: { label: "Telegram 参加", href: "https://t.me/aisolcraft" },
      },
    ],
    thesisCards: [
      { title: "AI が企画定義へ", text: "AI は実装補助だけでなく企画判断にも入る。", icon: Sparkles },
      { title: "Agent が実行層へ", text: "Agent は継続稼働する実行主体になる。", icon: Bot },
      { title: "Agent-Onchain が価値層へ", text: "戦略と取引と発行が価値ループ化する。", icon: Workflow },
    ],
    flow: [
      { title: "Narrative Mining", text: "高ポテンシャルなテーマを発見。", icon: ScanSearch },
      { title: "Agent Planning", text: "スキルを使って実行計画を作成。", icon: Layers3 },
      { title: "Onchain Action", text: "署名確認の上で実行。", icon: ShieldCheck },
      { title: "Liquidity Feedback", text: "結果を次戦略へ反映。", icon: Rocket },
    ],
  },
};

const LANG_LABELS: Record<Locale, string> = {
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  ja: "日本語",
};

function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);
  const t = useMemo(() => COPY[locale], [locale]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!langRef.current) return;
      if (!langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="site-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />

      <header className="top-nav glass">
        <div className="brand">
          <img src="/branding/sm.png" alt="Solcraft" />
          <div>
            <p className="brand-title">SOLCRAFT</p>
            <p className="brand-sub">Agent-Onchain Ecosystem</p>
          </div>
        </div>
        <div className="nav-right">
          <nav className="nav-actions">
            <a href="#products">{t.nav.products}</a>
            <a href="#thesis">{t.nav.thesis}</a>
            <a href="#roadmap">{t.nav.roadmap}</a>
          </nav>
          <a className="agent-entry" href="/skill.md" target="_blank" rel="noreferrer">
            <Bot size={15} />
            I am agent
          </a>
          <div className="lang-switch-wrap" ref={langRef}>
            <button
              type="button"
              className="lang-switch"
              aria-haspopup="listbox"
              aria-expanded={isLangOpen}
              onClick={() => setIsLangOpen((prev) => !prev)}
            >
              <Languages size={15} />
              <span className="lang-current">{LANG_LABELS[locale]}</span>
              <ChevronDown size={14} className={isLangOpen ? "lang-arrow open" : "lang-arrow"} />
            </button>
            {isLangOpen && (
              <div className="lang-dropdown" role="listbox" aria-label="Language">
                {(Object.keys(LANG_LABELS) as Locale[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    role="option"
                    aria-selected={locale === lang}
                    className={locale === lang ? "lang-option active" : "lang-option"}
                    onClick={() => {
                      setLocale(lang);
                      setIsLangOpen(false);
                    }}
                  >
                    {LANG_LABELS[lang]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="main-wrap">
        <section className="hero glass">
          <div className="hero-copy">
            <p className="eyebrow">
              <Globe2 size={16} />
              {t.hero.eyebrow}
            </p>
            <h1>{t.hero.title}</h1>
            <p className="hero-text">{t.hero.text}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="https://labs.solcraft.top/">
                {t.hero.primary} <ArrowRight size={16} />
              </a>
              <a className="btn btn-agent" href="/skill.md" target="_blank" rel="noreferrer">
                I am agent <Bot size={16} />
              </a>
              <a className="btn btn-secondary" href="https://t.me/aisolcraft" target="_blank" rel="noreferrer">
                {t.hero.secondary} <Send size={16} />
              </a>
            </div>
          </div>
          <div className="hero-visual soft-panel">
            <img src="/branding/banner.png" alt="Solcraft Banner" />
            <div className="visual-chips">
              <span>
                <Sparkles size={14} /> {t.chips[0]}
              </span>
              <span>
                <Bot size={14} /> {t.chips[1]}
              </span>
              <span>
                <Coins size={14} /> {t.chips[2]}
              </span>
            </div>
          </div>
        </section>

        <section id="products" className="section">
          <div className="section-head">
            <h2>{t.section.productsTitle}</h2>
            <p>{t.section.productsDesc}</p>
          </div>
          <div className="product-list horizontal-products">
            {t.products.map((item) => (
              <article key={item.id} className="product-card glass">
                <div className="product-top">
                  <div className="product-name">
                    <item.icon size={18} />
                    <h3>{item.name}</h3>
                  </div>
                  <span>{item.tag}</span>
                </div>
                <p className="product-intro">{item.intro}</p>
                <ul>
                  {item.bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="product-actions">
                  <a className="btn btn-primary" href={item.primaryCta.href} target={item.primaryCta.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {item.primaryCta.label}
                  </a>
                  <a className="btn btn-ghost" href={item.secondaryCta.href} target={item.secondaryCta.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {item.secondaryCta.label}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="thesis" className="section">
          <div className="section-head">
            <h2>{t.section.thesisTitle}</h2>
            <p>{t.section.thesisDesc}</p>
          </div>
          <div className="thesis-grid">
            {t.thesisCards.map((card) => (
              <article key={card.title} className="thesis-card neu">
                <card.icon size={20} />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="roadmap" className="section">
          <div className="section-head">
            <h2>{t.section.roadmapTitle}</h2>
            <p>{t.section.roadmapDesc}</p>
          </div>
          <div className="flow-grid">
            {t.flow.map((step) => (
              <article key={step.title} className="flow-card neu">
                <step.icon size={18} />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-box glass">
          <h2>{t.cta.title}</h2>
          <p>{t.cta.text}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="https://labs.solcraft.top/">
              {t.cta.primary}
            </a>
            <a className="btn btn-secondary" href="https://github.com/solcrafts" target="_blank" rel="noreferrer">
              {t.cta.secondary}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer glass">
        <p>{t.footerTitle}</p>
        <div className="footer-links">
          <a href="https://t.me/aisolcraft" target="_blank" rel="noreferrer" aria-label="Telegram">
            <Send size={16} /> Telegram
          </a>
          <a href="https://x.com/aisolcraft" target="_blank" rel="noreferrer" aria-label="Twitter">
            <Twitter size={16} /> Twitter
          </a>
          <a href="https://github.com/solcrafts" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} /> GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
