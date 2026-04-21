import { clsx, type ClassValue } from 'clsx';
import { formatInTimeZone } from 'date-fns-tz';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const IST = 'Asia/Kolkata';

export function fmtDate(date: string | Date, pattern = 'MMM d, yyyy') {
  return formatInTimeZone(date, IST, pattern);
}

export function fmtTime(date: string | Date) {
  return formatInTimeZone(date, IST, 'h:mm a');
}

export function fmtDateTime(date: string | Date) {
  return formatInTimeZone(date, IST, "MMM d, yyyy · h:mm a 'IST'");
}

export function fmtRelative(date: string | Date) {
  const now = Date.now();
  const then = new Date(date).getTime();
  const diff = now - then;
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) return 'just now';
  if (diff < hour) return `${Math.floor(diff / minute)}m ago`;
  if (diff < day) return `${Math.floor(diff / hour)}h ago`;
  if (diff < 7 * day) return `${Math.floor(diff / day)}d ago`;
  return fmtDate(date);
}

export function fmtNumber(n: number | null | undefined): string {
  if (n == null) return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString('en-IN');
}

export function fmtBytes(bytes: number): string {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function monthKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function monthLabel(key: string): string {
  const [y, m] = key.split('-');
  return formatInTimeZone(new Date(`${y}-${m}-01T00:00:00Z`), IST, 'MMM yyyy');
}

export function getContrastText(hex: string): string {
  try {
    const c = hex.replace('#', '');
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.6 ? '#0a0a0a' : '#ffffff';
  } catch {
    return '#ffffff';
  }
}

export function getMonthDays(year: number, month: number) {
  // month is 0-indexed
  const first = new Date(Date.UTC(year, month, 1));
  const last = new Date(Date.UTC(year, month + 1, 0));
  const days: Date[] = [];
  for (let d = 1; d <= last.getUTCDate(); d++) {
    days.push(new Date(Date.UTC(year, month, d)));
  }
  // Monday-indexed leading blanks
  const firstDow = (first.getUTCDay() + 6) % 7; // 0 = Monday
  const blanks: (Date | null)[] = Array(firstDow).fill(null);
  return { days: [...blanks, ...days] as (Date | null)[], firstDow };
}

export function ymd(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
