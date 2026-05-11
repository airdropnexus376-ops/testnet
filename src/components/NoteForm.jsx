import { CATEGORIES, PROJECT_TYPES } from "../data/categories.js";
import { PRIORITIES, STATUSES } from "../data/statuses.js";
import { CheckCircle2, X } from "./icons.jsx";
import { GradientButton, SoftButton } from "./ui.jsx";

function TextInput({ label, value, onChange, placeholder = "", type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{label}</span>
      <input
        type={type}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="input-control w-full rounded-2xl px-4 py-3 font-semibold outline-none"
      />
    </label>
  );
}

function SelectInput({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{label}</span>
      <select
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        className="input-control w-full rounded-2xl px-4 py-3 font-semibold outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export default function NoteForm({ t, form, setForm, editing, onSubmit, onCancel, networkOptions }) {
  const update = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));

  return (
    <form onSubmit={onSubmit} className="note-form-card premium-card p-5 lg:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">{editing ? t.formTitleEdit : t.formTitleNew}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.draftActive}</p>
        </div>
        <button type="button" onClick={onCancel} className="rounded-full bg-slate-100 p-2 transition hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15" aria-label="Close form">
          <X className="icon-motion-close h-5 w-5" />
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextInput label={t.projectName} value={form.name} onChange={(value) => update("name", value)} placeholder="LayerZero, Monad, Berachain..." />
        <TextInput label={t.website} value={form.website} onChange={(value) => update("website", value)} placeholder="https://project.com" />
        <SelectInput label={t.category} value={form.category} onChange={(value) => update("category", value)} options={CATEGORIES} />
        <SelectInput label={t.type} value={form.type} onChange={(value) => update("type", value)} options={PROJECT_TYPES} />
        <SelectInput label={t.network} value={form.network} onChange={(value) => update("network", value)} options={networkOptions} />
        <SelectInput label={t.status} value={form.status} onChange={(value) => update("status", value)} options={STATUSES} />
        <TextInput label={t.wallet} value={form.wallet} onChange={(value) => update("wallet", value)} placeholder="0x..., SOL..., TON..." />
        <TextInput label={t.email} value={form.email} onChange={(value) => update("email", value)} placeholder="email@domain.com" />
        <TextInput label={t.username} value={form.username} onChange={(value) => update("username", value)} placeholder="@username" />
        <TextInput label={t.uid} value={form.uid} onChange={(value) => update("uid", value)} placeholder="UID, referral, invite code" />
        <TextInput label={t.linkTask} value={form.taskLink} onChange={(value) => update("taskLink", value)} placeholder="https://galxe.com/..." />
        <TextInput label={t.fee} value={form.fee} onChange={(value) => update("fee", value)} placeholder="0.01 ETH / 2 SOL" />
        <TextInput label={t.reward} value={form.reward} onChange={(value) => update("reward", value)} placeholder="TBA / Points / Token" />
        <TextInput label={t.startDate} value={form.startDate} onChange={(value) => update("startDate", value)} type="date" />
        <TextInput label={t.deadline} value={form.deadline} onChange={(value) => update("deadline", value)} type="date" />
        <SelectInput label={t.priority} value={form.priority} onChange={(value) => update("priority", value)} options={PRIORITIES} />
        <TextInput label={t.tag} value={form.tag} onChange={(value) => update("tag", value)} placeholder="Alpha, Early, Partner, Hot" />

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{t.task}</span>
          <textarea
            value={form.tasks || ""}
            onChange={(event) => update("tasks", event.target.value)}
            placeholder={t.taskPlaceholder}
            rows={3}
            className="input-control w-full rounded-2xl px-4 py-3 font-semibold outline-none"
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{t.notes}</span>
          <textarea
            value={form.notes || ""}
            onChange={(event) => update("notes", event.target.value)}
            placeholder="Step, reminder, TX hash, masalah, atau ringkasan project..."
            rows={4}
            className="input-control w-full rounded-2xl px-4 py-3 font-semibold outline-none"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <GradientButton type="submit" icon={CheckCircle2} iconMotion="check">{editing ? t.update : t.save}</GradientButton>
        <SoftButton onClick={onCancel} icon={X} iconMotion="close">{t.cancel}</SoftButton>
      </div>
    </form>
  );
}
