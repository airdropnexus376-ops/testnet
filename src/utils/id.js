export function getId(prefix = "note") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
