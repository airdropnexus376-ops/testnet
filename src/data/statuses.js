export const STATUSES = [
  "Belum Mulai",
  "Sedang Dikerjakan",
  "Menunggu Update",
  "Selesai",
  "Eligible",
  "Tidak Eligible",
  "Claimed",
  "Gagal",
  "Diarsipkan",
];

export const PRIORITIES = ["Low", "Medium", "High"];

export const statusClass = {
  "Belum Mulai": "bg-slate-100 text-slate-700 ring-slate-300/70 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-500/40",
  "Sedang Dikerjakan": "bg-blue-100 text-blue-700 ring-blue-300/70 dark:bg-blue-500/20 dark:text-blue-100 dark:ring-blue-300/30",
  "Menunggu Update": "bg-amber-100 text-amber-800 ring-amber-300/70 dark:bg-amber-500/20 dark:text-amber-100 dark:ring-amber-300/30",
  Selesai: "bg-emerald-100 text-emerald-700 ring-emerald-300/70 dark:bg-emerald-500/20 dark:text-emerald-100 dark:ring-emerald-300/30",
  Eligible: "bg-violet-100 text-violet-700 ring-violet-300/70 dark:bg-violet-500/20 dark:text-violet-100 dark:ring-violet-300/30",
  "Tidak Eligible": "bg-red-100 text-red-700 ring-red-300/70 dark:bg-red-500/20 dark:text-red-100 dark:ring-red-300/30",
  Claimed: "bg-green-100 text-green-700 ring-green-300/70 dark:bg-green-500/20 dark:text-green-100 dark:ring-green-300/30",
  Gagal: "bg-rose-100 text-rose-700 ring-rose-300/70 dark:bg-rose-500/20 dark:text-rose-100 dark:ring-rose-300/30",
  Diarsipkan: "bg-zinc-100 text-zinc-700 ring-zinc-300/70 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-500/40",
};

export const priorityClass = {
  Low: "bg-slate-100 text-slate-700 ring-slate-300/70 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-500/40",
  Medium: "bg-cyan-100 text-cyan-800 ring-cyan-300/70 dark:bg-cyan-500/20 dark:text-cyan-100 dark:ring-cyan-300/30",
  High: "bg-fuchsia-100 text-fuchsia-800 ring-fuchsia-300/70 dark:bg-fuchsia-500/20 dark:text-fuchsia-100 dark:ring-fuchsia-300/30",
};
