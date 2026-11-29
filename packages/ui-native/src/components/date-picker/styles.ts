import { addDays, type DateRange } from "../../lib/date";

export interface QuickSelectItem {
  label: string;
  range: (today: Date) => DateRange;
}

export const defaultQuickSelectItems: QuickSelectItem[] = [
  { label: "Today", range: (t) => ({ start: t, end: t }) },
  { label: "Yesterday", range: (t) => ({ start: addDays(t, -1), end: addDays(t, -1) }) },
  { label: "Last 7 days", range: (t) => ({ start: addDays(t, -6), end: t }) },
  { label: "Last 30 days", range: (t) => ({ start: addDays(t, -29), end: t }) },
  { label: "Last 90 days", range: (t) => ({ start: addDays(t, -89), end: t }) },
  { label: "Last year", range: (t) => ({ start: addDays(t, -364), end: t }) },
  { label: "Custom", range: () => ({ start: null, end: null }) },
];

/** Figma: DatePicker QuickSelect panel (200 wide, padding VerySubtle, 1px inside stroke Opacity/Inverse/Subtle). */
export const datePickerQuickSelect =
  "w-x25 gap-very-subtle rounded-very-subtle border border-very-subtle border-alpha-inverse-subtle p-very-subtle";
export const datePickerInputs = "flex-row items-center gap-very-subtle p-very-subtle";
