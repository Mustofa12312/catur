/**
 * Formatting helpers for dates, time, and chess data
 */

export function formatDate(isoDate) {
  if (!isoDate) return "-";
  try {
    const d = new Date(isoDate);
    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return isoDate;
  }
}

export function formatRelativeTime(isoDate) {
  if (!isoDate) return "-";
  try {
    const now = new Date();
    const d = new Date(isoDate);
    const diffSec = Math.floor((now - d) / 1000);

    if (diffSec < 60) return "Baru saja";
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} menit lalu`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} jam lalu`;
    return formatDate(isoDate);
  } catch {
    return isoDate;
  }
}

export function formatResultBadge(result) {
  switch (result) {
    case "1-0":
      return { text: "White Menang", bg: "bg-blue-500/20 text-blue-400 border-blue-500/30" };
    case "0-1":
      return { text: "Black Menang", bg: "bg-purple-500/20 text-purple-400 border-purple-500/30" };
    case "1/2-1/2":
      return { text: "Remis (Draw)", bg: "bg-amber-500/20 text-amber-400 border-amber-500/30" };
    default:
      return { text: "Berlangsung", bg: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" };
  }
}
