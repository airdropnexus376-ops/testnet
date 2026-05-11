function selectTextFallback(text) {
  if (typeof document === "undefined") return false;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    const ok = document.execCommand && document.execCommand("copy");
    document.body.removeChild(textarea);
    return Boolean(ok);
  } catch {
    document.body.removeChild(textarea);
    return false;
  }
}

export async function copyTextSafely(text) {
  if (!text) return { ok: false, method: "empty" };
  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard?.writeText &&
      typeof window !== "undefined" &&
      window.isSecureContext
    ) {
      await navigator.clipboard.writeText(text);
      return { ok: true, method: "clipboard" };
    }
  } catch (error) {
    console.warn("Clipboard API blocked, using fallback.", error);
  }
  const fallbackOk = selectTextFallback(text);
  return { ok: fallbackOk, method: fallbackOk ? "execCommand" : "manual" };
}
