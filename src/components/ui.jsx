import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink } from "./icons.jsx";

export function GradientButton({
  children,
  onClick,
  icon: Icon = ArrowRight,
  iconMotion = "arrow",
  className = "",
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-3 text-sm font-extrabold text-white shadow-glow transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      <span>{children}</span>
      <Icon className={`button-action-icon icon-motion-${iconMotion} h-4 w-4 transition group-hover:translate-x-0.5`} />
    </button>
  );
}

export function SoftButton({
  children,
  onClick,
  icon: Icon = ExternalLink,
  iconMotion = "orbit",
  className = "",
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-white/70 bg-white/70 px-5 py-3 text-sm font-bold text-slate-800 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15 ${className}`}
    >
      <span>{children}</span>
      <Icon className={`button-action-icon soft-button-icon icon-motion-${iconMotion} h-4 w-4`} />
    </button>
  );
}

export function StatCard({ icon: Icon, value, label, motion = "stack" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const animate = (time) => {
      const progress = Math.min((time - start) / 1000, 1);
      setCount(Math.floor(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="social-proof-card premium-card group relative overflow-hidden p-6 transition duration-300">
      <div className={`stat-icon-shell icon-shell icon-motion-${motion} mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-blue-600 dark:text-cyan-100`}>
        <span className="stat-icon-aura" />
        <Icon className="relative z-10 h-5 w-5" />
      </div>
      <div className="stat-number bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
        {count.toLocaleString()}+
      </div>
      <p className="stat-label mt-2 min-h-10 text-sm font-bold text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}
