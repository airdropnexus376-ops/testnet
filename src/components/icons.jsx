function IconBase({ className = "", children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`nex-icon ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function NexgenMark({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 48 48" className={`brand-mark-svg ${className}`.trim()} aria-hidden="true">
      <defs>
        <linearGradient id="nexgenMarkGradient" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset=".48" stopColor="#06B6D4" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <path className="brand-mark-plate" fill="url(#nexgenMarkGradient)" d="M24 4 40.9 13.7v20.6L24 44 7.1 34.3V13.7L24 4Z" />
      <path className="brand-mark-orbit" d="M11 29.6c7.4 7.1 18.5 7 25.9-.3M37 18.4c-7.4-7.1-18.5-7-25.9.3" />
      <path className="brand-mark-n" d="M15 32V16l18 16V16" />
      <circle className="brand-mark-node brand-mark-node-a" cx="15" cy="16" r="2.4" />
      <circle className="brand-mark-node brand-mark-node-b" cx="33" cy="32" r="2.4" />
    </svg>
  );
}

export function ArrowRight(props) {
  return <IconBase {...props}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></IconBase>;
}

export function ActivityPulse(props) {
  return <IconBase {...props}><path d="M4 13h3l2-6 4 12 2-6h5" /><path d="M5 19h14" /></IconBase>;
}

export function BarChart3(props) {
  return <IconBase {...props}><path d="M3 3v18h18" /><path d="M7 16V9" /><path d="M12 16V5" /><path d="M17 16v-3" /></IconBase>;
}

export function Bell(props) {
  return <IconBase {...props}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></IconBase>;
}

export function BookOpen(props) {
  return <IconBase {...props}><path d="M2 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H2z" /><path d="M22 4h-7a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h7z" /></IconBase>;
}

export function CheckCircle2(props) {
  return <IconBase {...props}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-5" /></IconBase>;
}

export function ChevronDown(props) {
  return <IconBase {...props}><path d="m6 9 6 6 6-6" /></IconBase>;
}

export function Cloud(props) {
  return <IconBase {...props}><path d="M17.5 19H7a5 5 0 1 1 1.2-9.85A7 7 0 0 1 21 12.5 4.5 4.5 0 0 1 17.5 19Z" /></IconBase>;
}

export function CommandDeck(props) {
  return (
    <IconBase {...props}>
      <rect x="4.5" y="5.5" width="15" height="11" rx="3" />
      <path d="M8 12h2.1l1.4-2.8 2.3 5.2 1.4-2.4H18" />
      <path d="M10 19h4" />
      <path d="M12 16.5V19" />
      <circle cx="17" cy="8.5" r="1" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function Copy(props) {
  return <IconBase {...props}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></IconBase>;
}

export function Database(props) {
  return <IconBase {...props}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></IconBase>;
}

export function Download(props) {
  return <IconBase {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></IconBase>;
}

export function Edit3(props) {
  return <IconBase {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></IconBase>;
}

export function ExternalLink(props) {
  return <IconBase {...props}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></IconBase>;
}

export function FilePlus2(props) {
  return <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M12 18v-6" /><path d="M9 15h6" /></IconBase>;
}

export function Filter(props) {
  return <IconBase {...props}><path d="M22 3H2l8 9v7l4 2v-9z" /></IconBase>;
}

export function Globe2(props) {
  return <IconBase {...props}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 0 20" /><path d="M12 2a15 15 0 0 0 0 20" /></IconBase>;
}

export function Grid3X3(props) {
  return <IconBase {...props}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></IconBase>;
}

export function Layers3(props) {
  return <IconBase {...props}><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></IconBase>;
}

export function LinkIcon(props) {
  return <IconBase {...props}><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.2 1.2" /><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.2-1.2" /></IconBase>;
}

export function LogOut(props) {
  return <IconBase {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></IconBase>;
}

export function MessageCircle(props) {
  return <IconBase {...props}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.7 8.7 0 0 1-3.9-.9L3 20l1.3-4.5A8.3 8.3 0 0 1 3.5 12 8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.5 12h.01" /><path d="M12 12h.01" /><path d="M15.5 12h.01" /></IconBase>;
}

export function Moon(props) {
  return <IconBase {...props}><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" /></IconBase>;
}

export function NotesStack(props) {
  return <IconBase {...props}><path d="M7 5.5h9.5a2 2 0 0 1 2 2V17" /><path d="M5.5 8.5H15a2 2 0 0 1 2 2V20" /><rect x="3.5" y="11.5" width="11.5" height="8" rx="2" /><path d="M6.5 15h5.5" /><path d="M6.5 17.5h3.5" /></IconBase>;
}

export function Plus(props) {
  return <IconBase {...props}><path d="M12 5v14" /><path d="M5 12h14" /></IconBase>;
}

export function PrioritySignal(props) {
  return <IconBase {...props}><path d="M12 3v4" /><path d="M12 17v4" /><path d="M4.2 7.5l3.4 2" /><path d="m16.4 14.5 3.4 2" /><path d="m19.8 7.5-3.4 2" /><path d="m7.6 14.5-3.4 2" /><circle cx="12" cy="12" r="4" /><path d="M12 10v2.3" /><path d="M12 14h.01" /></IconBase>;
}

export function Rocket(props) {
  return <IconBase {...props}><path d="M4.5 16.5c-1.5 1.3-2 3.5-2 5 1.5 0 3.7-.5 5-2" /><path d="M9 15 4 10l4-2 6 6-2 4-3-3Z" /><path d="M14 4c3-2 6-2 6-2s0 3-2 6l-6 6-4-4 6-6Z" /><circle cx="15" cy="9" r="1" /></IconBase>;
}

export function Reply2(props) {
  return <IconBase {...props}><path d="m9 17-5-5 5-5" /><path d="M4 12h10a6 6 0 0 1 6 6v1" /></IconBase>;
}

export function Search(props) {
  return <IconBase {...props}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></IconBase>;
}

export function Send(props) {
  return <IconBase {...props}><path d="M22 2 11 13" /><path d="m22 2-7 20-4-9-9-4 20-7Z" /></IconBase>;
}

export function ShieldCheck(props) {
  return <IconBase {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></IconBase>;
}

export function TaskCheck(props) {
  return <IconBase {...props}><rect x="4" y="4" width="16" height="16" rx="4" /><path d="m8.5 12 2.3 2.3 4.8-5" /><path d="M8 17h8" /></IconBase>;
}

export function Sparkles(props) {
  return <IconBase {...props}><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="M5 3v4" /><path d="M3 5h4" /><path d="M19 17v4" /><path d="M17 19h4" /></IconBase>;
}

export function Web3Signal(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <path d="M5 13.8c2.7 4.8 11.2 4.8 14 0" />
      <path d="M5 10.2c2.7-4.8 11.2-4.8 14 0" />
      <path d="M12 4.5c3.2 1.8 5.2 4.2 5.2 7.5s-2 5.7-5.2 7.5" />
      <path d="M12 4.5C8.8 6.3 6.8 8.7 6.8 12s2 5.7 5.2 7.5" />
      <circle cx="6.8" cy="10.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="17.2" cy="13.8" r="1" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function Sun(props) {
  return <IconBase {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></IconBase>;
}

export function Trash2(props) {
  return <IconBase {...props}><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></IconBase>;
}

export function Upload(props) {
  return <IconBase {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M17 8l-5-5-5 5" /><path d="M12 3v12" /></IconBase>;
}

export function Wallet(props) {
  return <IconBase {...props}><path d="M3 7h18v13H3a2 2 0 0 1-2-2V5a2 2 0 0 0 2 2Z" /><path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z" /></IconBase>;
}

export function X(props) {
  return <IconBase {...props}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></IconBase>;
}

export function Zap(props) {
  return <IconBase {...props}><path d="M13 2 3 14h8l-1 8 11-14h-8l1-6Z" /></IconBase>;
}

export function EthLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 256 417" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><path fill="#343434" d="M127.9 0 124.7 10.9v268.2l3.2 3.2 127.9-71.6z" /><path fill="#8C8C8C" d="M127.9 0 0 210.7l127.9 71.6V150.1z" /><path fill="#3C3C3B" d="m127.9 306.5-1.8 2.2v107.5l1.8.7 128-182z" /><path fill="#8C8C8C" d="M127.9 416.9V306.5L0 234.9z" /><path fill="#141414" d="m127.9 282.3 127.9-71.6-127.9-60.6z" /><path fill="#393939" d="m0 210.7 127.9 71.6V150.1z" /></svg>;
}

export function BnbLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 24 24" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#F3BA2F" /><path fill="#fff" d="m12 5 2.2 2.2L12 9.4 9.8 7.2 12 5Zm4.8 4.8L19 12l-2.2 2.2-2.2-2.2 2.2-2.2Zm-9.6 0L9.4 12l-2.2 2.2L5 12l2.2-2.2ZM12 14.6l2.2 2.2L12 19l-2.2-2.2 2.2-2.2Zm0-4.2 1.6 1.6-1.6 1.6-1.6-1.6 1.6-1.6Z" /></svg>;
}

export function BitcoinLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#F7931A" /><path fill="#fff" d="M18.7 7.3c2 .5 3.2 1.8 3 3.8-.1 1.5-.9 2.4-2.1 2.9 1.7.6 2.6 1.8 2.3 3.8-.4 2.5-2.4 3.6-5.4 3.7l-.4 2.5-1.5-.2.4-2.4-1.2-.2-.4 2.4-1.5-.2.4-2.5-3.1-.6.7-1.8c.5.1.9.2 1.2.2.5.1.8-.1.9-.6l1.4-8.2c.1-.5-.1-.8-.7-.9l-1.1-.2.3-1.7 3.1.6.4-2.3 1.5.2-.4 2.2 1.2.2.4-2.3 1.5.2-.5 2.4Zm-3.4 7.5-.6 3.6 1.6.3c1.5.3 2.6-.1 2.8-1.3.2-1.3-.6-2-2.1-2.2l-1.7-.4Zm.8-4.9-.5 3.2 1.4.3c1.3.2 2.3-.1 2.5-1.3.2-1.1-.5-1.7-1.8-2l-1.6-.2Z" /></svg>;
}

export function PolygonLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 38 33" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><path fill="#8247E5" d="M29.3 10.6c-.7-.4-1.6-.4-2.3 0l-5.4 3.2-3.7 2.1-5.4 3.2c-.7.4-1.6.4-2.3 0L6 16.6c-.7-.4-1.2-1.2-1.2-2V9.8c0-.8.4-1.6 1.2-2l4.2-2.5c.7-.4 1.6-.4 2.3 0l4.2 2.5 2.8-1.7-6-3.6c-1.7-1-3.8-1-5.5 0L2.8 5.7C1.1 6.7 0 8.5 0 10.5v4.9c0 2 1.1 3.8 2.8 4.8L7 22.7c1.7 1 3.8 1 5.5 0l5.4-3.2 3.7-2.1 5.4-3.2c.7-.4 1.6-.4 2.3 0l4.2 2.5c.7.4 1.2 1.2 1.2 2v4.9c0 .8-.4 1.6-1.2 2L29.3 28c-.7.4-1.6.4-2.3 0l-4.2-2.5-2.8 1.7 6 3.6c1.7 1 3.8 1 5.5 0l4.2-2.5c1.7-1 2.8-2.8 2.8-4.8v-4.9c0-2-1.1-3.8-2.8-4.8l-4.2-2.5z" /></svg>;
}

export function AvalancheLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#E84142" /><path fill="#fff" d="M17.7 7.2c-.5-.9-1.9-.9-2.4 0L9.1 18c-.5.9.2 2 1.2 2h2.1c.5 0 1-.3 1.2-.7l3.3-5.8 2 3.5c.2.4.7.7 1.2.7h1.6c1 0 1.7-1.1 1.2-2l-5.2-8.5ZM22.1 19.4c-.5-.9-1.9-.9-2.4 0l-1.2 2.1c-.5.9.2 2 1.2 2h2.4c1 0 1.7-1.1 1.2-2l-1.2-2.1Z" /></svg>;
}

export function FantomLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 40 40" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><rect width="40" height="40" rx="20" fill="#1969FF" /><path fill="#fff" d="m13 10 7-4 7 4v20l-7 4-7-4V10Zm2.5 1.5v4.2l4.5 2.6 4.5-2.6v-4.2L20 9l-4.5 2.5Zm9 6.4L20 20.5l-4.5-2.6v4.2l4.5 2.6 4.5-2.6v-4.2Zm-9 7.2v3.4L20 31l4.5-2.5v-3.4L20 27.7l-4.5-2.6Z" /></svg>;
}

export function GnosisLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><rect width="32" height="32" rx="16" fill="#04795B" /><path fill="#fff" d="M16 6a10 10 0 0 0-7.3 16.8l3.8-3.8a5 5 0 0 1 7 0l3.8 3.8A10 10 0 0 0 16 6Zm-4.2 8.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Zm8.4 0a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z" /></svg>;
}

export function CeloLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#FCFF52" /><path fill="#111" d="M16 7a9 9 0 1 0 6.4 15.4h-4.1A5.5 5.5 0 1 1 16 10.5V7Zm0 18a9 9 0 1 0-6.4-15.4h4.1A5.5 5.5 0 1 1 16 21.5V25Z" /></svg>;
}

export function ArbitrumLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><path fill="#213147" d="M16 1 28 8v16l-12 7L4 24V8L16 1Z" /><path fill="#12AAFF" d="m16 5.2 8.4 4.8v9.9L16 24.8l-8.4-4.9V10L16 5.2Z" /><path fill="#fff" d="M18.2 9.4h3.1l-5.8 13.1h-3.1l5.8-13.1Zm-6.2 3.5h3.1l-4.2 9.6-2.4-1.4 3.5-8.2Zm8.2 0h3.1l2.1 5-2.4 1.4-2.8-6.4Z" /></svg>;
}

export function OptimismLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#FF0420" /><text x="16" y="20" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff" fontFamily="Arial, sans-serif">OP</text></svg>;
}

export function BaseLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#0052FF" /><circle cx="16" cy="16" r="7" fill="#fff" /></svg>;
}

export function LineaLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><rect width="32" height="32" rx="16" fill="#121212" /><path fill="#fff" d="M10 9h3v11h9v3H10V9Z" /><circle cx="23" cy="9" r="2" fill="#61DFFF" /></svg>;
}

export function ScrollLogo({ className = "h-6 w-6" }) {
  return <svg viewBox="0 0 32 32" className={`crypto-brand-logo ${className}`.trim()} aria-hidden="true"><rect width="32" height="32" rx="16" fill="#FFF5E6" /><path fill="#D9A441" d="M10.5 10.5h11v2h-11a2 2 0 1 0 0 4h8a4 4 0 1 1 0 8H10v-2h8.5a2 2 0 1 0 0-4h-8a4 4 0 1 1 0-8Z" /></svg>;
}
