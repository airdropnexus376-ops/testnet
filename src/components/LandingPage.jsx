import { ChevronDown } from "./icons.jsx";
import Footer from "./Footer.jsx";
import HeroSection from "./HeroSection.jsx";
import NetworkSection from "./NetworkSection.jsx";
import SocialProof from "./SocialProof.jsx";
import ToolsSection from "./ToolsSection.jsx";

function FaqSection({ t }) {
  const faqs = [
    [
      "Apa itu Airdrop Nexgen?",
      "Komunitas Web3 Indonesia yang membagikan informasi airdrop, tools gratis, project early, dan alpha crypto.",
    ],
    ["Apakah website ini gratis?", "Ya. Landing page dan dashboard catatan dasar dapat digunakan gratis."],
    [
      "Apakah catatan hilang saat refresh?",
      "Tidak untuk refresh normal. Data disimpan di browser menggunakan local-first storage.",
    ],
    [
      "Apakah ini financial advice?",
      "Tidak. Semua informasi untuk edukasi dan riset pribadi. User tetap wajib melakukan riset sendiri.",
    ],
  ];

  return (
    <section id="faq" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 className="mb-8 text-center text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{t.faqTitle}</h2>
      <div className="space-y-3">
        {faqs.map(([question, answer]) => (
          <details key={question} className="faq-card group rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
            <summary className="faq-question flex cursor-pointer list-none items-center justify-between gap-4 font-black text-slate-950 dark:text-white">
              <span>{question}</span>
              <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="faq-answer mt-3 leading-7 text-slate-600 dark:text-slate-300">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function LandingPage({ t, setPage, setDashboardQuickFilter }) {
  return (
    <main className="pb-20">
      <HeroSection t={t} setPage={setPage} setDashboardQuickFilter={setDashboardQuickFilter} />
      <SocialProof t={t} />
      <ToolsSection t={t} setPage={setPage} setDashboardQuickFilter={setDashboardQuickFilter} />
      <NetworkSection t={t} />
      <FaqSection t={t} />
      <Footer t={t} setPage={setPage} />
    </main>
  );
}
