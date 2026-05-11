export function safeStorageKey(value) {
  try {
    return btoa(unescape(encodeURIComponent(String(value || "guest"))))
      .replace(/=+$/g, "")
      .replace(/[^a-zA-Z0-9_-]/g, "_");
  } catch {
    return String(value || "guest").replace(/[^a-zA-Z0-9_-]/g, "_");
  }
}

export function readLocalValue(key, defaultValue) {
  try {
    if (typeof window === "undefined") return defaultValue;
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function writeLocalValue(key, value) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    console.error("Failed to save local state", error);
  }
}
