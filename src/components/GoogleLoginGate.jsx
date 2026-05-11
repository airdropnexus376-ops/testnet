import { useEffect } from "react";
import { Database, ShieldCheck, Wallet, X } from "./icons.jsx";

function GoogleIcon({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  );
}

export default function GoogleLoginGate({ auth, children, onClose, t }) {
  useEffect(() => {
    if (!auth.authUser) auth.initializeGoogle();
  }, [auth.authUser, auth.initializeGoogle]);

  if (auth.authUser) return children;

  return (
    <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-label="Private Dashboard Access">
      <div className="auth-modal-card p-5 sm:p-8 lg:p-10">
        {onClose && (
          <button type="button" onClick={onClose} className="auth-close-btn" aria-label="Close login modal">
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_.86fr]">
          <div className="text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50/80 px-4 py-2 text-xs font-black text-blue-700 shadow-sm backdrop-blur-xl dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
              <ShieldCheck className="h-4 w-4" /> Private Dashboard Access
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{t.loginTitle}</h1>
            <p className="mt-5 max-w-2xl text-base font-semibold leading-8 text-slate-600 dark:text-slate-300">{t.loginDesc}</p>
            <div className="mt-6 grid gap-3 text-sm font-bold text-slate-600 dark:text-slate-300 sm:grid-cols-3">
              <div className="login-feature-tile rounded-2xl border border-blue-100/70 bg-white/60 p-4 dark:border-cyan-400/15 dark:bg-white/5">
                <ShieldCheck className="login-feature-icon icon-motion-shield mb-2 h-5 w-5 text-cyan-500" />Private notes
              </div>
              <div className="login-feature-tile rounded-2xl border border-blue-100/70 bg-white/60 p-4 dark:border-cyan-400/15 dark:bg-white/5">
                <Database className="login-feature-icon icon-motion-database mb-2 h-5 w-5 text-blue-500" />Local storage
              </div>
              <div className="login-feature-tile rounded-2xl border border-blue-100/70 bg-white/60 p-4 dark:border-cyan-400/15 dark:bg-white/5">
                <Wallet className="login-feature-icon icon-motion-wallet mb-2 h-5 w-5 text-violet-500" />Per akun
              </div>
            </div>
          </div>

          <div className="auth-google-shell p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-4">
              <span className="google-brand-dot"><GoogleIcon className="h-6 w-6" /></span>
              <div>
                <div className="text-lg font-black tracking-tight text-slate-950 dark:text-white">Secure Google Login</div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Airdrop Nexgen private mode</div>
              </div>
            </div>

            {auth.googleConfigured ? (
              <button
                type="button"
                onClick={auth.loginWithGoogle}
                disabled={auth.authLoading}
                className="google-fallback-btn flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-3 text-sm font-black transition hover:-translate-y-0.5 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <GoogleIcon className="h-5 w-5" />
                {auth.authLoading ? "Membuka Firebase..." : "Login Google via Firebase"}
              </button>
            ) : (
              <div className="rounded-3xl border border-amber-300/40 bg-amber-50/85 p-4 text-left dark:border-amber-400/20 dark:bg-amber-400/10">
                <div className="text-sm font-black text-amber-800 dark:text-amber-100">{t.googleMissingTitle}</div>
                <p className="mt-2 text-xs font-bold leading-6 text-amber-700 dark:text-amber-100">{t.googleMissingDesc}</p>
                <button type="button" onClick={auth.loginDemoLocal} className="google-fallback-btn mt-4 w-full rounded-2xl px-5 py-3 text-sm font-black transition hover:-translate-y-0.5 active:scale-[.98]">
                  {t.demoLogin}
                </button>
              </div>
            )}

            {auth.authError && (
              <p className="mt-4 rounded-2xl border border-amber-200/70 bg-amber-50/80 px-4 py-3 text-left text-xs font-bold leading-6 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
                {auth.authError}
              </p>
            )}

            <p className="mt-4 text-center text-[11px] font-bold leading-5 text-slate-500 dark:text-slate-400">{t.authNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
