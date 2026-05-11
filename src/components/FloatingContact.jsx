import { useState } from "react";
import { LINKS } from "../data/links.js";
import { Sparkles, X } from "./icons.jsx";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.4 19.1 3 20l.9-3.3A8.7 8.7 0 1 1 6.4 19.1Z" fill="currentColor" opacity=".22" />
      <path d="M7.4 7.8c.2-.5.4-.6.8-.6h.6c.2 0 .5.1.6.5l.7 1.6c.1.3.1.5-.1.7l-.4.5c-.2.2-.2.4 0 .7.5.9 1.3 1.6 2.2 2.1.3.2.5.2.7 0l.6-.6c.2-.2.4-.2.7-.1l1.7.8c.3.1.5.4.4.7-.1.7-.4 1.3-.9 1.6-.6.4-2 .3-3.7-.6-2.7-1.4-4.5-3.7-5-5.5-.3-1.1.2-2 .6-2.4Z" fill="currentColor" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.8 4.6 17.7 19c-.2 1-.8 1.2-1.6.8l-4.3-3.2-2.1 2c-.2.2-.4.4-.9.4l.3-4.5 8.2-7.4c.4-.3-.1-.5-.5-.2L6.6 13.3 2.2 12c-1-.3-1-1 .2-1.4L19.5 4c.8-.3 1.5.2 1.3.6Z" fill="currentColor" />
    </svg>
  );
}

function LinktreeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M7 7.2h10M5.6 11.4h12.8M8 15.6h8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const socials = [
    { key: "whatsapp", label: "WhatsApp", href: LINKS.whatsapp, className: "social-wa", Icon: WhatsAppIcon },
    { key: "telegram", label: "Telegram", href: LINKS.telegram, className: "social-tg", Icon: TelegramIcon },
    { key: "linktree", label: "Linktree", href: LINKS.linktree, className: "social-lt", Icon: LinktreeIcon },
  ];

  return (
    <div className="floating-contact-wrap">
      {open && (
        <div className="floating-social-list">
          {socials.map(({ key, label, href, className, Icon }) => (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={`social-fab ${className}`} aria-label={`Open ${label}`} title={label}>
              <Icon />
            </a>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="contact-main-fab"
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        title="Contact"
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>
    </div>
  );
}
