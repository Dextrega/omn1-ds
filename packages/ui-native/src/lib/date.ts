/** Pure date helpers shared by Calendar, DatePicker and DateInput (local-time, no time zones involved). */
export type DateRange = { start: Date | null; end: Date | null };
export type DateFormat = "dd/mm/yyyy" | "mm/dd/yyyy" | "yyyy-mm-dd";

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const sameDay = (a: Date | null | undefined, b: Date | null | undefined) =>
  !!a &&
  !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
export const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
export const isBefore = (a: Date, b: Date) => startOfDay(a).getTime() < startOfDay(b).getTime();
export const isAfter = (a: Date, b: Date) => startOfDay(a).getTime() > startOfDay(b).getTime();
export const isBetween = (d: Date, a: Date, b: Date) => isAfter(d, a) && isBefore(d, b);

/** Dates of the month grid, padded with the neighbouring months to whole weeks (35 or 42 cells). */
export const monthGrid = (year: number, month: number, weekStart: 0 | 1 = 0): Date[] => {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() - weekStart + 7) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const total = Math.ceil((lead + days) / 7) * 7;
  return Array.from({ length: total }, (_, i) => new Date(year, month, 1 - lead + i));
};

export const clampDate = (d: Date, min?: Date, max?: Date) => {
  if (min && isBefore(d, min)) return startOfDay(min);
  if (max && isAfter(d, max)) return startOfDay(max);
  return d;
};

const pad = (n: number, w = 2) => String(n).padStart(w, "0");

export const formatDate = (d: Date, format: DateFormat = "dd/mm/yyyy") => {
  const [dd, mm, yyyy] = [pad(d.getDate()), pad(d.getMonth() + 1), pad(d.getFullYear(), 4)];
  return format === "dd/mm/yyyy"
    ? `${dd}/${mm}/${yyyy}`
    : format === "mm/dd/yyyy"
      ? `${mm}/${dd}/${yyyy}`
      : `${yyyy}-${mm}-${dd}`;
};

/** Human-readable pattern of `format` for placeholders and hints (pt-BR year token: `aaaa`). */
export const displayFormat = (format: DateFormat = "dd/mm/yyyy") =>
  format === "yyyy-mm-dd" ? "aaaa-mm-dd" : format.replace("yyyy", "aaaa");

/** Input mask: keeps the digits (max 8) and inserts the separators of `format` as the user types. */
export const maskDate = (text: string, format: DateFormat = "dd/mm/yyyy") => {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  const cuts = format === "yyyy-mm-dd" ? [4, 6] : [2, 4];
  const sep = format === "yyyy-mm-dd" ? "-" : "/";
  let out = "";
  for (let i = 0; i < digits.length; i += 1) {
    if (cuts.includes(i)) out += sep;
    out += digits[i];
  }
  return out;
};

/** Parses a complete, valid date in `format`; returns null for anything else (e.g. 31/02/2026). */
export const parseDate = (text: string, format: DateFormat = "dd/mm/yyyy"): Date | null => {
  const re = format === "yyyy-mm-dd" ? /^(\d{4})-(\d{2})-(\d{2})$/ : /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const m = re.exec(text.trim());
  if (!m) return null;
  const [a, b, c] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const [y, mo, d] =
    format === "dd/mm/yyyy" ? [c, b, a] : format === "mm/dd/yyyy" ? [c, a, b] : [a, b, c];
  const date = new Date(y, mo - 1, d);
  return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d
    ? date
    : null;
};

/** Weekday names starting at `weekStart`, short, in `locale`. */
export const weekdayLabels = (locale: string, weekStart: 0 | 1 = 0) => {
  const f = new Intl.DateTimeFormat(locale, { weekday: "short" });
  return Array.from({ length: 7 }, (_, i) =>
    f.format(new Date(2023, 0, 1 + ((i + weekStart) % 7))),
  );
};
export const monthLabels = (locale: string) => {
  const f = new Intl.DateTimeFormat(locale, { month: "short" });
  return Array.from({ length: 12 }, (_, i) => f.format(new Date(2023, i, 1)));
};
