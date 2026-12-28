// Small date helpers. All functions work in the phone's local time zone,
// while the API sends times in UTC (utcDate). new Date(utcDate) converts.

// Date -> "YYYY-MM-DD" (the format the API wants in dateFrom / dateTo)
export function toISODate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0"); // months start at 0
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Returns a NEW date n days later (or earlier if n is negative)
export function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

function startOfDay(d: Date): number {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy.getTime();
}

// "Today", "Yesterday", "Tomorrow" or e.g. "Sat 27 Dec"
export function dayLabel(d: Date, today: Date = new Date()): string {
  const diffDays = Math.round((startOfDay(d) - startOfDay(today)) / (24 * 60 * 60 * 1000));
  if (diffDays === 0) return "Today";
  if (diffDays === -1) return "Yesterday";
  if (diffDays === 1) return "Tomorrow";
  return d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
}

// "20:30" in local time
export function kickoffTime(utcDate: string): string {
  return new Date(utcDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// "Sat 27 Dec 2026, 20:30"
export function fullDateTime(utcDate: string): string {
  const d = new Date(utcDate);
  const date = d.toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return `${date}, ${kickoffTime(utcDate)}`;
}

// Is this UTC timestamp on the same local calendar day as `day`?
export function isSameLocalDay(utcDate: string, day: Date): boolean {
  return toISODate(new Date(utcDate)) === toISODate(day);
}
