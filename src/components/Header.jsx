import { LINKS } from "../data/links.js";
import { scrollToId } from "../utils/navigation.js";
import { Moon, Sun } from "./icons.jsx";

export default function Header({ t, lang, setLang, theme, setTheme, page, setPage }) {
  const isDark = theme === "dark";
  const nav = [
    ["about", t.navAbout],
    ["tools", t.navTools],
    ["dashboard", t.navDashboard],
    ["faq", t.navFaq],
  ];

  function goTo(id) {
    if (id === "dashboard") {
      setPage("dashboard");
      return;
    }
    if (id === "tools") {
      setPage("tools");
      return;
    }
    setPage("home");
    window.setTimeout(() => scrollToId(id), 40);
  }

  function toggleLanguage() {
    const y = typeof window !== "undefined" ? window.scrollY : 0;
    setLang(lang === "id" ? "en" : "id");
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: y, left: 0, behavior: "auto" });
      });
    }
  }

  return (
    <header className="site-header sticky top-0 z-50 bg-white/80 backdrop-blur-2xl dark:bg-[#07111f]/95">
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <nav className="nav-pill hidden items-center gap-1 rounded-full border border-cyan-200/60 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 p-1.5 lg:flex dark:border-cyan-300/20 dark:from-slate-950 dark:via-blue-900 dark:to-cyan-800">
          {nav.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              className={`nav-button rounded-full px-4 py-2 text-sm font-bold transition ${
                page === id || (page === "home" && id === "about")
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-white/90 hover:bg-white/15 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className={`lang-toggle ${lang === "en" ? "lang-toggle-en" : "lang-toggle-id"}`}
            aria-label="Toggle language"
            title="Toggle language"
          >
            <span className="lang-thumb" />
            <span className="lang-label lang-id">ID</span>
            <span className="lang-label lang-en">EN</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="theme-toggle-ui group relative flex h-10 w-[74px] items-center rounded-full border border-blue-200/70 bg-white/70 p-1 transition hover:-translate-y-0.5 dark:border-cyan-300/20 dark:bg-white/10"
            aria-label="Toggle theme"
          >
            <span
              className={`absolute inset-y-1 flex w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg transition-transform duration-300 ${
                isDark ? "translate-x-8" : "translate-x-0"
              }`}
            >
              {isDark ? <Moon className="icon-motion-moon h-4 w-4" /> : <Sun className="icon-motion-sun h-4 w-4" />}
            </span>
            <span className="ml-auto mr-1 text-[10px] font-black text-slate-500 dark:text-slate-200">
              {isDark ? "ON" : "OFF"}
            </span>
          </button>

          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="telegram-header-cta hidden rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-black text-white transition hover:-translate-y-0.5 sm:inline-flex"
          >
            {t.join}
          </a>
        </div>
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:hidden">
        {nav.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => goTo(id)}
            className="mobile-nav-button min-h-10 shrink-0 rounded-full border border-blue-200/70 bg-white/70 px-4 text-sm font-bold text-slate-700 backdrop-blur-xl dark:border-cyan-300/15 dark:bg-white/10 dark:text-slate-100"
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}
