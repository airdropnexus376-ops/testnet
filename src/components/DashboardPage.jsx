import { useEffect, useMemo, useRef, useState } from "react";
import { initialNoteForm } from "../data/defaults.js";
import { NETWORKS } from "../data/networks.js";
import { useDashboardNotes } from "../hooks/useDashboardNotes.js";
import { useLocalState } from "../hooks/useLocalState.js";
import { ActivityPulse, Database, Download, FilePlus2, Filter, Grid3X3, LogOut, NotesStack, PrioritySignal, Rocket, Search, TaskCheck, Upload, X } from "./icons.jsx";
import DashboardChatRoom from "./DashboardChatRoom.jsx";
import NoteCard from "./NoteCard.jsx";
import NoteForm from "./NoteForm.jsx";
import { GradientButton, SoftButton } from "./ui.jsx";

export default function DashboardPage({ t, quickFilter, setQuickFilter, authUser, onLogout }) {
  const {
    dashboardOptions,
    draft,
    filteredNotes,
    filters,
    importNotes,
    notes,
    overview,
    setDraft,
    setFilter,
    saveNote,
    deleteNote,
    duplicateNote,
    exportNotes,
  } = useDashboardNotes(authUser, quickFilter);

  const [customNetworks] = useLocalState("anx_custom_networks_v1", []);
  const [form, setForm] = useState(draft || initialNoteForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [feedback, setFeedback] = useState("");
  const fileInputRef = useRef(null);

  const networkOptions = useMemo(() => {
    const customNames = customNetworks.map((item) => item.name).filter(Boolean);
    return Array.from(new Set([...NETWORKS, ...customNames]));
  }, [customNetworks]);

  useEffect(() => {
    if (showForm) setDraft(form);
  }, [form, setDraft, showForm]);

  function openNewForm() {
    setEditingId(null);
    setForm(draft && Object.values(draft).some(Boolean) ? draft : initialNoteForm);
    setShowForm(true);
  }

  function editNote(note) {
    setEditingId(note.id);
    setForm({ ...initialNoteForm, ...note });
    setShowForm(true);
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = saveNote(form, editingId);
    if (!result.ok) {
      setFeedback(result.error);
      return;
    }
    setFeedback("");
    setForm(initialNoteForm);
    setEditingId(null);
    setShowForm(false);
  }

  function handleDelete(id) {
    if (window.confirm("Hapus catatan ini dari localStorage?")) {
      deleteNote(id);
      if (editingId === id) {
        setEditingId(null);
        setShowForm(false);
        setForm(initialNoteForm);
      }
    }
  }

  async function handleImport(file) {
    if (!file) return;
    try {
      if (notes.length > 0) {
        const ok = window.confirm("Data lama ditemukan. Pilih OK untuk merge import. Cancel untuk membatalkan import.");
        if (!ok) return;
      }
      const count = await importNotes(file);
      setFeedback(`${t.importMerged} (${count})`);
    } catch {
      setFeedback(t.importInvalid);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  const overviewCards = [
    [NotesStack, overview.total, "Total Notes", "notes"],
    [ActivityPulse, overview.active, "Active Progress", "pulse"],
    [TaskCheck, overview.done, "Done / Eligible", "task"],
    [PrioritySignal, overview.high, "High Priority", "priority"],
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
      <section className="mb-8 grid items-start gap-6 lg:grid-cols-[minmax(320px,.66fr)_minmax(0,1.34fr)]">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-extrabold text-blue-700 shadow-sm backdrop-blur-xl dark:border-cyan-300/15 dark:bg-white/10 dark:text-cyan-100">
            <Database className="icon-motion-database h-4 w-4" /> {t.localSaved}
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{t.dashboardTitle}</h1>
          <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">{t.dashboardDesc}</p>
          <p className="mt-3 max-w-3xl text-sm font-semibold text-slate-500 dark:text-slate-400">{t.dataSafe}</p>

          {quickFilter && (
            <div className="mt-5 inline-flex max-w-full items-center gap-3 rounded-full border border-blue-200/70 bg-blue-50/75 px-4 py-2 text-sm font-black text-blue-700 shadow-sm backdrop-blur-xl dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-100">
              <Filter className="icon-motion-filter h-4 w-4 shrink-0" />
              <span className="truncate">Filter: {quickFilter}</span>
              <button type="button" onClick={() => setQuickFilter("")} className="rounded-full bg-white/70 p-1 text-blue-700 transition hover:scale-105 dark:bg-white/10 dark:text-cyan-100" aria-label="Clear quick filter">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="dashboard-top-workspace">
          <div className="dashboard-actions-row">
            <div className="auth-user-pill flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3">
              <img
                src={authUser?.picture || "https://www.gstatic.com/images/branding/product/1x/avatar_circle_blue_512dp.png"}
                alt="User"
                className="h-9 w-9 shrink-0 rounded-full border border-white/50 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-black text-slate-900 dark:text-white">{authUser?.name || "Local User"}</div>
                <div className="truncate text-[11px] font-bold text-slate-500 dark:text-slate-400">{authUser?.email}</div>
              </div>
              <button type="button" onClick={onLogout} className="ml-auto inline-flex items-center gap-1 rounded-xl border border-red-200/70 bg-red-50/80 px-3 py-2 text-xs font-black text-red-700 transition hover:-translate-y-0.5 dark:border-red-400/20 dark:bg-red-500/10 dark:text-red-100">
                <LogOut className="icon-motion-arrow h-3.5 w-3.5" /> Logout
              </button>
            </div>

            <GradientButton onClick={openNewForm} icon={FilePlus2} iconMotion="file">{t.addNote}</GradientButton>
            <SoftButton onClick={exportNotes} icon={Download} iconMotion="download">{t.export}</SoftButton>
            <SoftButton onClick={() => fileInputRef.current?.click()} icon={Upload} iconMotion="upload">{t.import}</SoftButton>
            <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={(event) => handleImport(event.target.files?.[0])} />
          </div>

          <DashboardChatRoom authUser={authUser} />
        </div>
      </section>

      {feedback && (
        <div className="mb-6 rounded-2xl border border-amber-200/70 bg-amber-50/80 px-4 py-3 text-sm font-bold text-amber-800 dark:border-amber-300/20 dark:bg-amber-400/10 dark:text-amber-100">
          {feedback}
        </div>
      )}

      <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map(([Icon, value, label, motion]) => (
          <div key={label} className="dashboard-stat-card premium-card group relative overflow-hidden p-5">
            <div className={`dashboard-stat-icon icon-shell icon-motion-${motion} mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-white`}>
              <Icon className="relative z-10 h-5 w-5" />
            </div>
            <div className="dashboard-stat-number text-3xl font-black tracking-tight text-slate-950 dark:text-white">{value}</div>
            <div className="dashboard-stat-label mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</div>
          </div>
        ))}
      </section>

      {showForm && (
        <section className="mb-8">
          <NoteForm
            t={t}
            form={form}
            setForm={setForm}
            editing={Boolean(editingId)}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingId(null);
            }}
            networkOptions={networkOptions}
          />
        </section>
      )}

      <section className="dashboard-filter-card premium-card mb-6 p-4">
        <div className="grid gap-3 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={filters.query}
              onChange={(event) => setFilter("query", event.target.value)}
              placeholder={t.search}
              className="input-control w-full rounded-2xl py-3 pl-11 pr-4 font-semibold outline-none"
            />
          </label>
          <select value={filters.status} onChange={(event) => setFilter("status", event.target.value)} className="input-control rounded-2xl px-4 py-3 font-semibold outline-none">
            <option value="">{t.allStatus}</option>
            {dashboardOptions.statuses.map((status) => <option key={status}>{status}</option>)}
          </select>
          <select value={filters.network} onChange={(event) => setFilter("network", event.target.value)} className="input-control rounded-2xl px-4 py-3 font-semibold outline-none">
            <option value="">{t.allNetwork}</option>
            {networkOptions.map((network) => <option key={network}>{network}</option>)}
          </select>
          <select
            value={filters.category}
            onChange={(event) => {
              setFilter("category", event.target.value);
              setQuickFilter("");
            }}
            className="input-control rounded-2xl px-4 py-3 font-semibold outline-none"
          >
            <option value="">{t.allCategory}</option>
            {dashboardOptions.categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <select value={filters.sort} onChange={(event) => setFilter("sort", event.target.value)} className="input-control rounded-2xl px-4 py-3 font-semibold outline-none">
            <option value="newest">{t.sortNewest}</option>
            <option value="oldest">{t.sortOldest}</option>
            <option value="deadline">{t.sortDeadline}</option>
            <option value="priority">{t.sortPriority}</option>
            <option value="name">{t.sortName}</option>
            <option value="status">{t.sortStatus}</option>
          </select>
        </div>
      </section>

      <section>
        {filteredNotes.length === 0 ? (
          <div className="empty-state-card premium-card border-dashed border-blue-300 p-10 text-center">
            <div className="empty-state-icon mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
              {notes.length === 0 ? <Rocket className="h-8 w-8" /> : <Grid3X3 className="h-8 w-8" />}
            </div>
            <h3 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{t.empty}</h3>
            <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-300">{t.emptyDesc}</p>
            <GradientButton onClick={openNewForm} icon={FilePlus2} iconMotion="file" className="mt-6">{t.firstNote}</GradientButton>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} onEdit={editNote} onDelete={handleDelete} onDuplicate={duplicateNote} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
