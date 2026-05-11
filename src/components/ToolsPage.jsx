import { LINKS } from "../data/links.js";
import { BarChart3, Bell, BookOpen, Database, Globe2, Grid3X3, Layers3, ShieldCheck, Wallet } from "./icons.jsx";
import { GradientButton, SoftButton } from "./ui.jsx";

const toolCards = [
  [Wallet, "Wallet Tracker", "Label wallet, UID, email, dan akun project.", "wallet"],
  [BookOpen, "Airdrop Checklist", "Simpan task harian dan deadline campaign.", "book"],
  [Globe2, "Explorer Shortcut", "Buka explorer, faucet, bridge, dan quest.", "orbit"],
  [ShieldCheck, "Safe Notes", "Validasi input dan penyimpanan lokal.", "shield"],
  [Database, "Local Backup", "Export dan import JSON untuk cadangan data.", "database"],
  [BarChart3, "Progress Analytics", "Lihat jumlah project aktif, selesai, dan prioritas.", "chart"],
  [Bell, "Deadline Reminder", "Ruang pengembangan untuk reminder campaign.", "bell"],
  [Layers3, "Network Library", "Daftar mainnet dan testnet untuk tracking airdrop.", "stack"],
];

export default function ToolsPage({ t, setPage }) {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
      <section className="premium-panel rounded-[2.2rem] p-6 lg:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-violet-600 text-white shadow-glow">
            <Grid3X3 className="h-7 w-7" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{t.toolkit}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">{t.toolkitDesc}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <GradientButton onClick={() => setPage("dashboard")} icon={Grid3X3} iconMotion="grid">{t.openDashboard}</GradientButton>
            <SoftButton onClick={() => setPage("home")}>Kembali ke Home</SoftButton>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {toolCards.map(([Icon, title, desc, motion]) => (
            <article key={title} className="tool-page-card premium-card group relative overflow-hidden p-6">
              <div className={`tool-page-icon icon-shell icon-motion-${motion} mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white`}>
                <span className="tool-page-icon-aura" />
                <Icon className="relative z-10 h-6 w-6" />
              </div>
              <h3 className="tool-page-title text-xl font-black tracking-tight text-slate-950 dark:text-white">{title}</h3>
              <p className="tool-page-copy mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-cyan-200/70 bg-cyan-50/75 p-5 text-sm font-semibold leading-7 text-cyan-900 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-100">
          Semua tools berbasis browser/local-first. Untuk sinkronisasi lintas device dan private dashboard production, hubungkan ke Supabase atau Firebase.
          <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" className="ml-2 font-black underline">Join Telegram</a>
        </div>
      </section>
    </main>
  );
}
