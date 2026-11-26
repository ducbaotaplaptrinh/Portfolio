export function safeUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function formatPeriod(
  start: string | null | undefined,
  end: string | null | undefined,
  isCurrent = false,
): string {
  const format = (date: string) => date.slice(0, 7).split("-").reverse().join("/");
  return [start ? format(start) : null, isCurrent ? "Hiện tại" : end ? format(end) : null]
    .filter(Boolean)
    .join(" — ");
}

export function formatShortDate(value: Date | string | null | undefined): string {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function getInitials(name: string | null | undefined): string {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .slice(-2)
      .map(word => word.charAt(0).toLocaleUpperCase("vi"))
      .join("") || "P"
  );
}

