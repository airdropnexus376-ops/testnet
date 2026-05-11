import { NexgenMark } from "./icons.jsx";

export default function Logo() {
  return (
    <div className="brand-logo-root group flex items-center gap-3">
      <div className="brand-logo-mark relative flex h-12 w-12 items-center justify-center rounded-2xl">
        <span className="brand-logo-aura" />
        <NexgenMark className="relative z-10 h-8 w-8" />
      </div>
      <div className="leading-none">
        <div className="brand-wordmark-title text-lg font-black tracking-tight text-slate-950 dark:text-white">Airdrop</div>
        <div className="brand-wordmark-accent -mt-0.5 bg-gradient-to-r from-blue-600 to-violet-500 bg-clip-text text-sm font-black tracking-tight text-transparent dark:from-cyan-300 dark:to-violet-300">
          Nexgen
        </div>
      </div>
    </div>
  );
}
