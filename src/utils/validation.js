import { CATEGORIES, PROJECT_TYPES } from "../data/categories.js";
import { initialNoteForm } from "../data/defaults.js";
import { NETWORKS } from "../data/networks.js";
import { PRIORITIES, STATUSES } from "../data/statuses.js";
import { getId } from "./id.js";

export function isHttpUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateNoteForm(form) {
  if (!String(form.name || "").trim()) return "Nama project wajib diisi.";
  if (!isHttpUrl(form.website)) return "Website project harus diawali http:// atau https://.";
  if (!isHttpUrl(form.taskLink)) return "Link task harus diawali http:// atau https://.";
  return "";
}

function pickAllowed(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

function asString(value) {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

export function normalizeImportedNote(item) {
  if (!item || typeof item !== "object") return null;
  const name = asString(item.name || item.projectName).trim();
  if (!name) return null;

  return {
    ...initialNoteForm,
    id: asString(item.id) || getId(),
    createdAt: asString(item.createdAt) || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name,
    website: asString(item.website),
    category: pickAllowed(asString(item.category), CATEGORIES, initialNoteForm.category),
    type: pickAllowed(asString(item.type), PROJECT_TYPES, initialNoteForm.type),
    network: NETWORKS.includes(asString(item.network)) ? asString(item.network) : asString(item.network || initialNoteForm.network),
    status: pickAllowed(asString(item.status), STATUSES, initialNoteForm.status),
    wallet: asString(item.wallet),
    email: asString(item.email),
    username: asString(item.username),
    uid: asString(item.uid),
    tasks: asString(item.tasks),
    taskLink: asString(item.taskLink),
    fee: asString(item.fee),
    reward: asString(item.reward),
    startDate: asString(item.startDate),
    deadline: asString(item.deadline),
    priority: pickAllowed(asString(item.priority), PRIORITIES, initialNoteForm.priority),
    tag: asString(item.tag),
    notes: asString(item.notes),
  };
}

export function createNoteFromForm(form, existing = {}) {
  return {
    ...initialNoteForm,
    ...existing,
    ...form,
    name: String(form.name || "").trim(),
    website: String(form.website || "").trim(),
    taskLink: String(form.taskLink || "").trim(),
    updatedAt: new Date().toISOString(),
  };
}
