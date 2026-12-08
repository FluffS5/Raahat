export const STATUSES = ["submitted", "acknowledged", "in_progress", "resolved", "closed"] as const;

export const STATUS_LABEL: Record<string, string> = {
  submitted: "Submitted",
  acknowledged: "Acknowledged",
  in_progress: "In progress",
  resolved: "Resolved by authority",
  closed: "Closed",
};

export const SEVERITY = ["", "Low", "Medium", "High"];

// Colour-coded priority. Change the cut-offs here.
export function priorityLevel(p: number) {
  if (p >= 35) return { cls: "h", label: "Critical" };
  if (p >= 18) return { cls: "m", label: "High" };
  return { cls: "l", label: "Normal" };
}

export function daysBetween(a: string, b: string) {
  return Math.max(1, Math.ceil((new Date(b).getTime() - new Date(a).getTime()) / 86400000));
}

export function timeAgo(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} d ago`;
}
