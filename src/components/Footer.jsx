import { LINKS } from "../data/links.js";
import { openExternal } from "../utils/navigation.js";
import FooterTrexGame from "./FooterTrexGame.jsx";
import Logo from "./Logo.jsx";

export default function Footer({ t, setPage }) {
  const columns = [
    ["Product", ["Landing Page", "Dashboard", "Airdrop Notes", "Networks"]],
    ["Resources", ["Alpha", "Tools", "FAQ", "Community"]],
    ["Official", ["Telegram", "Discussion", "Linktree", "WhatsApp"]],
  ];

  function handleFooterItem(item) {
    if (item === "Dashboard" || item === "Airdrop Notes") setPage("dashboard");
    else if (item === "Tools") setPage("tools");
    else if (item === "Discussion") openExternal(LINKS.discussion);
    else if (item === "Linktree") openExternal(LINKS.linktree);
    else if (item === "WhatsApp") openExternal(LINKS.whatsapp);
    else setPage("home");
  }

  return (
    <footer className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8">
      <div className="footer-game-card p-6 text-white lg:p-10">
        <FooterTrexGame />
        <div className="footer-game-content">
          <div className="footer-content-grid grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
            <div className="footer-brand-panel">
              <Logo />
              <p className="footer-brand-copy mt-5 max-w-sm text-sm font-medium leading-7">{t.footerDesc}</p>
              <p className="footer-disclaimer-card mt-4 max-w-sm rounded-2xl p-4 text-xs font-semibold leading-6">
                {t.disclaimer}
              </p>
            </div>
            {columns.map(([title, items]) => (
              <div className="footer-column" key={title}>
                <h4 className="footer-column-title mb-4 text-sm font-black uppercase tracking-[0.18em]">{title}</h4>
                <div className="footer-link-list space-y-3 text-sm font-semibold">
                  {items.map((item) => {
                    const telegramItem = item === "Telegram" || item === "Community";
                    if (telegramItem) {
                      return (
                        <a key={item} href={LINKS.telegram} target="_blank" rel="noopener noreferrer" className="footer-link-item inline-flex items-center gap-2 transition hover:translate-x-1">
                          <span className="footer-link-dot" />
                          <span>{item}</span>
                        </a>
                      );
                    }
                    return (
                      <button key={item} type="button" onClick={() => handleFooterItem(item)} className="footer-link-item inline-flex items-center gap-2 text-left transition hover:translate-x-1">
                        <span className="footer-link-dot" />
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="footer-bottom mt-10 border-t pt-5 text-xs font-semibold">
            (c) 2026 Airdrop Nexgen. Built for Web3 community.
          </div>
        </div>
      </div>
    </footer>
  );
}
