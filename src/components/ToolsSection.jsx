import { CATEGORIES } from "../data/categories.js";
import { LINKS } from "../data/links.js";
import { openExternal } from "../utils/navigation.js";
import { BarChart3, BookOpen, Database, FilePlus2, Layers3, LinkIcon, ShieldCheck, Wallet, Zap } from "./icons.jsx";
import { GradientButton, SoftButton } from "./ui.jsx";

const toolCards = [
  [Database, "Dashboard catatan airdrop", "Tambah, edit, filter, sort, export, dan import catatan project.", "database"],
  [Layers3, "Network list", "Mainnet dan testnet populer untuk tracking garapan Web3.", "stack"],
  [Zap, "RPC manager", "Pilih RPC, copy endpoint, dan tambah custom network lokal.", "bolt"],
  [FilePlus2, "Backup JSON", "Export dan import file JSON untuk backup manual.", "file"],
  [BarChart3, "Progress tracking", "Lihat total, aktif, eligible, done, dan prioritas tinggi.", "chart"],
  [LinkIcon, "Link task manager", "Simpan link Galxe, Zealy, Layer3, QuestN, atau campaign page.", "link"],
  [Wallet, "Wallet notes", "Catat wallet, email login, username, UID, dan referral code.", "wallet"],
  [ShieldCheck, "Local-first privacy", "Data tetap di browser dan dipisahkan berdasarkan email login.", "shield"],
];

export default function ToolsSection({ t, setPage, setDashboardQuickFilter }) {
  return (
    <>
      <section id="about" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-blue-200/70 bg-blue-50/80 px-4 py-2 text-sm font-black text-blue-700 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-100">
              Airdrop Nexgen
            </p>
            <h2 className="text-4xl font-black tracking-normal text-slate-950 dark:text-white sm:text-6xl">{t.simplifyTitle}</h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">{t.simplifyDesc}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <GradientButton onClick={() => setPage("dashboard")}>{t.openDashboard}</GradientButton>
              <SoftButton onClick={() => openExternal(LINKS.linktree)} icon={BookOpen} iconMotion="book">Linktree</SoftButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {toolCards.slice(0, 4).map(([Icon, title, desc, motion]) => (
              <article key={title} className="feature-tool-card premium-card group relative overflow-hidden p-6">
                <div className={`feature-icon-shell icon-shell icon-motion-${motion} mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white`}>
                  <span className="feature-icon-aura" />
                  <Icon className="relative z-10 h-6 w-6" />
                </div>
                <h3 className="feature-card-title text-xl font-black tracking-tight text-slate-950 dark:text-white">{title}</h3>
                <p className="feature-card-copy mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-black tracking-normal text-slate-950 dark:text-white sm:text-6xl">{t.toolkit}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">{t.toolkitDesc}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {toolCards.map(([Icon, title, desc, motion]) => (
            <article key={title} className="feature-tool-card premium-card group relative overflow-hidden p-6">
              <div className={`feature-icon-shell icon-shell icon-motion-${motion} mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white`}>
                <span className="feature-icon-aura" />
                <Icon className="relative z-10 h-6 w-6" />
              </div>
              <h3 className="feature-card-title text-lg font-black tracking-tight text-slate-950 dark:text-white">{title}</h3>
              <p className="feature-card-copy mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-black tracking-normal text-slate-950 dark:text-white sm:text-6xl">{t.categories}</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{t.toolsDesc}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <GradientButton onClick={() => setPage("dashboard")}>{t.openDashboard}</GradientButton>
              <SoftButton onClick={() => openExternal(LINKS.discussion)}>Discussion</SoftButton>
            </div>
          </div>
          <div className="category-panel rounded-[2rem] border p-5 backdrop-blur-2xl">
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setDashboardQuickFilter(cat);
                    setPage("dashboard");
                  }}
                  className="category-chip rounded-2xl border border-blue-100/80 bg-white/80 px-4 py-2.5 text-sm font-black text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 dark:border-cyan-300/15 dark:bg-white/10 dark:text-slate-100"
                >
                  <span className="category-chip-dot mr-2 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500" />
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
