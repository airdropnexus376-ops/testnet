import { useEffect, useState } from "react";
import DashboardPage from "./components/DashboardPage.jsx";
import FloatingContact from "./components/FloatingContact.jsx";
import GoogleLoginGate from "./components/GoogleLoginGate.jsx";
import Header from "./components/Header.jsx";
import LandingPage from "./components/LandingPage.jsx";
import Shell from "./components/Shell.jsx";
import ToolsPage from "./components/ToolsPage.jsx";
import { TRANSLATIONS } from "./data/translations.js";
import { useGoogleAuth } from "./hooks/useGoogleAuth.js";
import { useLocalState } from "./hooks/useLocalState.js";

function PageTransition({ children }) {
  return <div className="page-transition">{children}</div>;
}

function getInitialPage() {
  if (typeof window === "undefined") return "home";
  if (window.location.hash === "#dashboard") return "dashboard";
  if (window.location.hash === "#tools") return "tools";
  return "home";
}

export default function App() {
  const [theme, setTheme] = useLocalState("anx_theme", "light");
  const [lang, setLang] = useLocalState("anx_lang", "id");
  const auth = useGoogleAuth();
  const [page, setPage] = useState(getInitialPage);
  const [dashboardQuickFilter, setDashboardQuickFilter] = useState("");
  const t = TRANSLATIONS[lang] || TRANSLATIONS.id;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.lang = lang === "en" ? "en" : "id";
    root.style.colorScheme = theme === "dark" ? "dark" : "light";
  }, [lang, theme]);

  useEffect(() => {
    window.location.hash = page === "home" ? "home" : page;
  }, [page]);

  return (
    <Shell theme={theme}>
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} page={page} setPage={setPage} />
      <PageTransition key={`${page}-${auth.authUser?.email || "guest"}`}>
        {page === "dashboard" ? (
          <GoogleLoginGate auth={auth} onClose={() => setPage("home")} t={t}>
            <DashboardPage
              t={t}
              quickFilter={dashboardQuickFilter}
              setQuickFilter={setDashboardQuickFilter}
              authUser={auth.authUser}
              onLogout={auth.logout}
            />
          </GoogleLoginGate>
        ) : page === "tools" ? (
          <ToolsPage t={t} setPage={setPage} />
        ) : (
          <LandingPage t={t} setPage={setPage} setDashboardQuickFilter={setDashboardQuickFilter} />
        )}
      </PageTransition>
      <FloatingContact />
    </Shell>
  );
}
