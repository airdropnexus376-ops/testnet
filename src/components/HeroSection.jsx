import { useEffect, useState } from "react";
import astronautRocket from "../assets/nexgen-astronaut-rocket-flag-web.png";
import astronautSit from "../assets/nexgen-astronaut-sit-web.png";
import rocketAsset from "../assets/nexgen-rocket-web.png";
import { LINKS } from "../data/links.js";
import { ArrowRight, BarChart3, CheckCircle2, CommandDeck, Database, Grid3X3, Layers3, Rocket, Search, ShieldCheck, Wallet, Web3Signal, Zap } from "./icons.jsx";
import { SoftButton } from "./ui.jsx";

function TypewriterText({ text, duration = 10000 }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    setVisibleCount(0);

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2.35);
      setVisibleCount(Math.min(text.length, Math.floor(text.length * eased)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [duration, text]);

  return (
    <span className="typewriter-text" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, visibleCount)}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}

function HeroVisual({ setPage, setDashboardQuickFilter }) {
  const rows = [
    { name: "Monad Testnet", task: "Daily swap", priority: "High", progress: 92, health: 74, bars: [86, 74, 68], signal: "Hot route", category: "Testnet" },
    { name: "Berachain", task: "Faucet + mint", priority: "Medium", progress: 67, health: 68, bars: [72, 78, 61], signal: "Fresh mint", category: "Testnet" },
    { name: "LayerZero", task: "Bridge route", priority: "High", progress: 84, health: 81, bars: [90, 82, 76], signal: "Bridge ready", category: "Bridge" },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const [boosted, setBoosted] = useState(false);
  const [scanTick, setScanTick] = useState(0);
  const [backupSynced, setBackupSynced] = useState(false);
  const [missionMessage, setMissionMessage] = useState("Click a card to open the right workspace.");
  const [rocketLaunched, setRocketLaunched] = useState(false);
  const active = rows[activeIndex];
  const health = Math.min(99, active.health + (boosted ? 5 : 0));
  const activeBars = active.bars.map((value) => Math.min(98, value + (boosted ? 6 : 0)));

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    let frame = 0;

    function syncRocketLaunch() {
      frame = 0;
      const shouldLaunch = window.scrollY > 90;
      setRocketLaunched((current) => (current === shouldLaunch ? current : shouldLaunch));
    }

    function handleScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(syncRocketLaunch);
    }

    syncRocketLaunch();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function openDashboard(filter = "", message = "Opening dashboard workspace.") {
    setMissionMessage(message);
    setDashboardQuickFilter?.(filter);
    setPage("dashboard");
  }

  function scanNextProject() {
    const nextIndex = (activeIndex + 1) % rows.length;
    setActiveIndex(nextIndex);
    setScanTick((value) => value + 1);
    setMissionMessage(`Scanning ${rows[nextIndex].name} in early alpha queue.`);
  }

  function toggleBoost() {
    setBoosted((value) => !value);
    setMissionMessage(boosted ? "Signal boost returned to calm tracking." : "Boost mode highlights high-priority signals.");
  }

  function jumpToNetworks() {
    setMissionMessage("Jumping to network list and RPC context.");
    window.setTimeout(() => document.getElementById("networks")?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
  }

  function openBackupTools() {
    setBackupSynced(true);
    openDashboard("", "Opening dashboard export and import JSON tools.");
  }

  const metrics = [
    [Layers3, "Active Notes", `${health}%`, "stack", () => openDashboard(active.category, `Opening ${active.category} notes in dashboard.`)],
    [ShieldCheck, "Wallet Safety", boosted ? "Boosted" : "Local", "shield", () => openDashboard("Wallet", "Opening wallet notes and local safety context.")],
    [Database, "Backup", backupSynced ? "Synced" : "JSON", "database", openBackupTools],
  ];
  const commandButtons = [
    { label: "Scan", Icon: Search, action: scanNextProject },
    { label: boosted ? "Calm" : "Boost", Icon: Rocket, action: toggleBoost },
    { label: "Sync", Icon: Database, action: openBackupTools },
  ];

  return (
    <div className="hero-visual-stage mx-auto w-full max-w-xl lg:max-w-none">
      <div className="hero-visual-orbit hero-visual-orbit-a" />
      <div className="hero-visual-orbit hero-visual-orbit-b" />
      <div className="hero-asset-card hero-asset-astronaut">
        <img src={astronautRocket} alt="" />
      </div>
      <div className={`rocket-launch-pad ${rocketLaunched ? "is-launching" : ""}`} aria-hidden="true">
        <span className="rocket-dust rocket-dust-a" />
        <span className="rocket-dust rocket-dust-b" />
        <span className="rocket-dust rocket-dust-c" />
        <span className="rocket-dust rocket-dust-d" />
      </div>
      <div className={`hero-asset-card hero-asset-rocket ${rocketLaunched ? "is-launching" : ""}`}>
        <span className="rocket-exhaust rocket-exhaust-main" aria-hidden="true" />
        <span className="rocket-exhaust rocket-exhaust-core" aria-hidden="true" />
        <span className="rocket-spark rocket-spark-a" aria-hidden="true" />
        <span className="rocket-spark rocket-spark-b" aria-hidden="true" />
        <span className="rocket-spark rocket-spark-c" aria-hidden="true" />
        <img src={rocketAsset} alt="" />
      </div>

      <div className={`hero-dashboard-showcase group ${boosted ? "is-boosted" : ""}`} key={scanTick}>
        <div className="hero-showcase-glow" />
        <div className="hero-dashboard-top">
          <div className="flex min-w-0 items-center gap-3">
            <span className="hero-dashboard-logo icon-shell icon-motion-command">
              <CommandDeck className="relative z-10 h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="hero-dashboard-kicker">Airdrop Intelligence</p>
              <h3 className="hero-dashboard-title">Mission Control</h3>
            </div>
          </div>
          <div className="hero-live-pill">
            <span />
            Live
          </div>
        </div>

        <div className="hero-command-strip" aria-label="Mission controls">
          {commandButtons.map(({ label, Icon, action }) => (
            <button key={label} type="button" className="hero-command-button" onClick={action} aria-label={`${label} mission control`}>
              <Icon className="relative z-10 h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="hero-main-grid">
          <button type="button" className="hero-control-card" onClick={() => openDashboard(active.category, `Opening ${active.name} tracking context.`)} aria-label={`Open ${active.name} notes in dashboard`}>
            <span className="hero-card-sheen" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Portfolio Health</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="hero-score-number">{health}</span>
                  <span className="pb-2 text-sm font-black text-cyan-600 dark:text-cyan-200">/100</span>
                </div>
                <p className="hero-active-signal">{active.signal}</p>
              </div>
              <div className="hero-score-ring" style={{ "--score": `${health}%` }} aria-hidden="true">
                <span>{health}%</span>
              </div>
            </div>
            <div className="hero-progress-list">
              {["Daily task", "RPC ready", "Wallet note"].map((item, index) => (
                <div key={item} className="hero-progress-row">
                  <span>{item}</span>
                  <div><i style={{ width: `${activeBars[index]}%` }} /></div>
                </div>
              ))}
            </div>
          </button>

          <button type="button" className="hero-mascot-panel" onClick={jumpToNetworks} aria-label="Open network list and RPC context">
            <span className="hero-radar-sweep" aria-hidden="true" />
            <span className="hero-radar-dot hero-radar-dot-a" aria-hidden="true" />
            <span className="hero-radar-dot hero-radar-dot-b" aria-hidden="true" />
            <img src={astronautSit} alt="" />
            <div>
              <p className="hero-mission-kicker">Personal Radar</p>
              <p className="mt-1 text-sm font-black text-slate-900 dark:text-white">Tracking {active.name} calmly.</p>
            </div>
          </button>
        </div>

        <div className="hero-metric-grid">
          {metrics.map(([Icon, label, value, motion, action]) => (
            <button key={label} type="button" className="hero-mini-metric" onClick={action} aria-label={`Open ${label} context`}>
              <div className={`hero-mini-icon icon-shell icon-motion-${motion}`}>
                <Icon className="relative z-10 h-4 w-4" />
              </div>
              <span>{label}</span>
              <strong>{value}</strong>
            </button>
          ))}
        </div>

        <div className="hero-alpha-panel">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 text-sm font-black text-slate-800 dark:text-slate-100">
              <Search className="hero-card-icon icon-motion-search h-4 w-4 text-cyan-500" />
              <span className="truncate">Early alpha queue</span>
            </div>
            <span className="hero-hot-pill">3 hot</span>
          </div>
          <div className="hero-alpha-list">
            {rows.map(({ name, task, priority, progress }, index) => (
              <button
                key={name}
                type="button"
                className={`hero-alpha-row ${activeIndex === index ? "is-active" : ""}`}
                onClick={() => {
                  setActiveIndex(index);
                  openDashboard(rows[index].category, `Opening ${name} category in dashboard.`);
                }}
                aria-label={`Open ${name} ${rows[index].category} notes in dashboard`}
                aria-pressed={activeIndex === index}
              >
                <div className="min-w-0">
                  <div className="truncate font-black text-slate-900 dark:text-white">{name}</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{task}</div>
                </div>
                <span>{progress}%</span>
                <strong>{priority}</strong>
              </button>
            ))}
          </div>
        </div>

        <div className="hero-dashboard-footer">
          <div className="flex items-center gap-2">
            <BarChart3 className="icon-motion-chart h-4 w-4 text-blue-500" />
            <span>{missionMessage}</span>
          </div>
          <div className="hero-footer-dots" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ t, setPage, setDashboardQuickFilter }) {
  const runningWords = ["Web3", "Crypto", "Blockchain", "Airdrop", "Testnet", "Claim", "Early", "Alpha", "Tools Free", "News", "Trade"];
  const heroIntro = `${t.heroDesc} ${t.slogan}`;
  const heroMainTitleLines = t.heroTitleA.endsWith(" Web3") ? [t.heroTitleA.slice(0, -5), "Web3"] : [t.heroTitleA];

  return (
    <section className="hero-section mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20">
      <div className="hero-layout-grid grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
        <div className="hero-content-lock">
          <div className="hero-eyebrow group mb-6 inline-flex max-w-full items-center gap-3 rounded-full border px-4 py-2.5 shadow-sm backdrop-blur-xl">
            <span className="hero-eyebrow-icon icon-shell icon-motion-orbit flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-cyan-500 to-violet-500 text-white shadow-lg shadow-blue-500/20">
              <Web3Signal className="relative z-10 h-[18px] w-[18px]" />
            </span>
            <div className="flex min-w-0 items-center text-sm font-bold">
              <span className="hero-word-ticker hero-word-ticker-wide" aria-label={runningWords.join(", ")}>
                <span className="hero-word-track" aria-hidden="true">
                  {[...runningWords, ...runningWords].map((word, index) => (
                    <span key={`${word}-${index}`} className="hero-word-item">{word}</span>
                  ))}
                </span>
              </span>
            </div>
          </div>

          <h1 className="hero-headline font-display text-[2.35rem] font-black leading-[1.08] tracking-normal sm:text-[3.8rem] lg:text-[4.4rem]">
            <span className="hero-headline-main block">
              {heroMainTitleLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </span>
            <span className="hero-headline-accent mt-2 block w-fit rounded-[0.28em]">
              <span>{t.heroTitleB}</span>
            </span>
          </h1>

          <p className="hero-copy-lock hero-copy-text mt-6 max-w-2xl text-lg leading-8">
            <TypewriterText text={heroIntro} duration={10000} />
          </p>

          <div className="hero-actions-lock mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 font-extrabold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              {t.join}
              <ArrowRight className="button-action-icon icon-motion-arrow h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <SoftButton onClick={() => setPage("dashboard")} icon={Grid3X3} iconMotion="grid">{t.openDashboard}</SoftButton>
          </div>

          <div className="hero-badges-lock mt-5 flex flex-wrap gap-3 text-sm font-semibold text-slate-500 dark:text-slate-300">
            <span className="hero-badge-item inline-flex items-center gap-2">
              <CheckCircle2 className="icon-motion-check h-4 w-4 text-emerald-500" />
              {t.heroBadge}
            </span>
            <span className="hero-badge-item inline-flex items-center gap-2">
              <Wallet className="icon-motion-wallet h-4 w-4 text-blue-500" />
              Local-first notes
            </span>
            <span className="hero-badge-item inline-flex items-center gap-2">
              <Zap className="icon-motion-bolt h-4 w-4 text-violet-500" />
              Early alpha tools
            </span>
          </div>
        </div>

        <HeroVisual setPage={setPage} setDashboardQuickFilter={setDashboardQuickFilter} />
      </div>
    </section>
  );
}
