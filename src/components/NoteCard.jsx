import { priorityClass, statusClass } from "../data/statuses.js";
import { openExternal } from "../utils/navigation.js";
import { CheckCircle2, Edit3, ExternalLink, LinkIcon, Plus, Trash2 } from "./icons.jsx";

function Info({ label, value }) {
  return (
    <div className="note-info-card rounded-2xl bg-white/65 p-3 dark:bg-white/10">
      <div className="note-info-label text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</div>
      <div className="note-info-value mt-1 truncate font-bold text-slate-900 dark:text-white">{value || "-"}</div>
    </div>
  );
}

export default function NoteCard({ note, onEdit, onDelete, onDuplicate }) {
  return (
    <article className="dashboard-note-card premium-card group relative overflow-hidden p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusClass[note.status] || statusClass["Belum Mulai"]}`}>{note.status}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${priorityClass[note.priority] || priorityClass.Medium}`}>{note.priority}</span>
          </div>
          <h3 className="note-card-title break-words text-2xl font-black tracking-tight text-slate-950 dark:text-white">{note.name}</h3>
          <p className="note-card-meta mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{note.category} - {note.type} - {note.network}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => onDuplicate(note)} className="icon-button" title="Duplicate" aria-label={`Duplicate ${note.name}`}>
            <Plus className="icon-motion-plus h-4 w-4" />
          </button>
          <button type="button" onClick={() => onEdit(note)} className="icon-button text-blue-700 dark:text-cyan-100" title="Edit" aria-label={`Edit ${note.name}`}>
            <Edit3 className="icon-motion-edit h-4 w-4" />
          </button>
          <button type="button" onClick={() => onDelete(note.id)} className="icon-button text-red-700 dark:text-red-200" title="Delete" aria-label={`Delete ${note.name}`}>
            <Trash2 className="icon-motion-trash h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <Info label="Wallet" value={note.wallet} />
        <Info label="UID" value={note.uid} />
        <Info label="Email" value={note.email} />
        <Info label="Deadline" value={note.deadline} />
      </div>

      {note.tasks && (
        <div className="note-task-panel mt-4 rounded-2xl bg-white/65 p-4 dark:bg-white/10">
          <div className="mb-2 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Tasks</div>
          <ul className="space-y-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            {note.tasks
              .split("\n")
              .filter(Boolean)
              .slice(0, 5)
              .map((task, index) => (
                <li key={`${task}-${index}`} className="flex gap-2">
                  <CheckCircle2 className="icon-motion-check mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span className="break-words">{task}</span>
                </li>
              ))}
          </ul>
        </div>
      )}

      {(note.notes || note.tag || note.fee || note.reward) && (
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {note.tag && <p><span className="font-black text-blue-600 dark:text-cyan-200">#{note.tag}</span></p>}
          {(note.fee || note.reward) && <p><span className="font-black">Fee:</span> {note.fee || "-"} <span className="font-black">Reward:</span> {note.reward || "-"}</p>}
          {note.notes && <p className="break-words">{note.notes}</p>}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {note.website && (
          <button type="button" onClick={() => openExternal(note.website)} className="note-link-button inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-black text-white dark:bg-white dark:text-slate-950">
            Website <ExternalLink className="icon-motion-arrow h-3 w-3" />
          </button>
        )}
        {note.taskLink && (
          <button type="button" onClick={() => openExternal(note.taskLink)} className="note-task-button inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-black text-slate-800 dark:border-white/10 dark:bg-white/10 dark:text-white">
            Task <LinkIcon className="icon-motion-link h-3 w-3" />
          </button>
        )}
      </div>
    </article>
  );
}
