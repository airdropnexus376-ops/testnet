import { useMemo } from "react";
import { CATEGORIES } from "../data/categories.js";
import { initialNoteForm, starterNotes } from "../data/defaults.js";
import { NETWORKS } from "../data/networks.js";
import { PRIORITIES, STATUSES } from "../data/statuses.js";
import { getId } from "../utils/id.js";
import { safeStorageKey } from "../utils/storage.js";
import { createNoteFromForm, normalizeImportedNote, validateNoteForm } from "../utils/validation.js";
import { useLocalState } from "./useLocalState.js";

const defaultFilters = {
  query: "",
  status: "",
  network: "",
  category: "",
  sort: "newest",
};

function priorityRank(value) {
  return { High: 0, Medium: 1, Low: 2 }[value] ?? 9;
}

function statusRank(value) {
  const index = STATUSES.indexOf(value);
  return index === -1 ? 99 : index;
}

function getNoteHaystack(note) {
  return [
    note.name,
    note.network,
    note.category,
    note.type,
    note.status,
    note.uid,
    note.tag,
    note.username,
    note.website,
    note.tasks,
    note.notes,
  ]
    .join(" ")
    .toLowerCase();
}

function sortNotes(notes, sort) {
  return [...notes].sort((a, b) => {
    if (sort === "oldest") return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
    if (sort === "deadline") return String(a.deadline || "9999-99-99").localeCompare(String(b.deadline || "9999-99-99"));
    if (sort === "priority") return priorityRank(a.priority) - priorityRank(b.priority);
    if (sort === "name") return String(a.name || "").localeCompare(String(b.name || ""));
    if (sort === "status") return statusRank(a.status) - statusRank(b.status);
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });
}

export function useDashboardNotes(authUser, quickFilter = "") {
  const privateKey = useMemo(() => safeStorageKey(authUser?.email || authUser?.sub || "guest"), [authUser]);
  const [notes, setNotes] = useLocalState(`anx_airdrop_notes_v1_${privateKey}`, starterNotes);
  const [draft, setDraft] = useLocalState(`anx_airdrop_draft_v1_${privateKey}`, initialNoteForm);
  const [filters, setFilters] = useLocalState(`anx_airdrop_filters_v1_${privateKey}`, defaultFilters);

  const filteredNotes = useMemo(() => {
    const q = String(filters.query || "").trim().toLowerCase();
    const quick = String(quickFilter || "").trim().toLowerCase();
    const list = notes.filter((note) => {
      const haystack = getNoteHaystack(note);
      const quickHaystack = [note.category, note.type, note.status, note.network, note.tag].join(" ").toLowerCase();
      return (
        (!q || haystack.includes(q)) &&
        (!quick || quickHaystack.includes(quick)) &&
        (!filters.status || note.status === filters.status) &&
        (!filters.network || note.network === filters.network) &&
        (!filters.category || note.category === filters.category)
      );
    });
    return sortNotes(list, filters.sort);
  }, [filters, notes, quickFilter]);

  const overview = useMemo(
    () => ({
      total: notes.length,
      active: notes.filter((note) => ["Sedang Dikerjakan", "Menunggu Update"].includes(note.status)).length,
      done: notes.filter((note) => ["Selesai", "Eligible", "Claimed"].includes(note.status)).length,
      high: notes.filter((note) => note.priority === "High").length,
    }),
    [notes]
  );

  function setFilter(key, value) {
    setFilters((previous) => ({ ...defaultFilters, ...previous, [key]: value }));
  }

  function saveNote(form, editingId) {
    const error = validateNoteForm(form);
    if (error) return { ok: false, error };
    if (editingId) {
      setNotes((previous) =>
        previous.map((note) => (note.id === editingId ? createNoteFromForm(form, note) : note))
      );
    } else {
      setNotes((previous) => [
        createNoteFromForm(form, {
          id: getId(),
          createdAt: new Date().toISOString(),
        }),
        ...previous,
      ]);
    }
    setDraft(initialNoteForm);
    return { ok: true };
  }

  function deleteNote(id) {
    setNotes((previous) => previous.filter((note) => note.id !== id));
  }

  function duplicateNote(note) {
    setNotes((previous) => [
      {
        ...note,
        id: getId(),
        name: `${note.name} Copy`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      ...previous,
    ]);
  }

  function exportNotes() {
    const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `airdrop-nexgen-notes-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function importNotes(file) {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported)) throw new Error("Invalid JSON");
    const normalized = imported.map(normalizeImportedNote).filter(Boolean);
    if (normalized.length === 0) throw new Error("No valid notes");
    setNotes((previous) => {
      const existingIds = new Set(previous.map((note) => note.id));
      const safeIncoming = normalized.map((note) =>
        existingIds.has(note.id)
          ? { ...note, id: getId(), name: `${note.name} Import`, createdAt: new Date().toISOString() }
          : note
      );
      return [...safeIncoming, ...previous];
    });
    return normalized.length;
  }

  const dashboardOptions = {
    categories: CATEGORIES,
    networks: NETWORKS,
    priorities: PRIORITIES,
    statuses: STATUSES,
  };

  return {
    dashboardOptions,
    draft,
    filteredNotes,
    filters: { ...defaultFilters, ...filters },
    importNotes,
    notes,
    overview,
    privateKey,
    setDraft,
    setFilter,
    saveNote,
    deleteNote,
    duplicateNote,
    exportNotes,
  };
}
