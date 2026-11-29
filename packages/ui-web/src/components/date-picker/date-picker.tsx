import { forwardRef, useState, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import {
  addDays,
  formatDate,
  parseDate,
  startOfDay,
  type DateFormat,
  type DateRange,
} from "../../lib/date";
import { ButtonIcon } from "../button-icon";
import { Calendar, type CalendarProps } from "../calendar";
import { ItemSelect } from "../item-select";

/**
 * Figma: DatePicker (component set 2509:11015) — Appearance Single (312×248) | Double (654, two Calendars side by side),
 * booleans Inputs (row of two compact TextInputs with a ButtonSwap ButtonIcon MD Neutral Ghost between, Double) and
 * QuickSelect (200-wide left panel: padding VerySubtle, 1px INSIDE stroke Opacity/Inverse/Subtle, ItemSelect SM Rounded
 * rows Today · Yesterday · Last 7 days · 30 · 90 · Last year · Custom).
 *
 * Verified: structure, geometry and tokens of both appearances and both booleans.
 * Provisional: the quick-select labels are English (Figma draws pt-BR) and override via `quickSelectItems`; Double is a
 * range picker (two months side by side, the second one is always the month after the first); Single selects a single
 * date; the text inputs are plain `<input>`s that accept the chosen `format` and commit on blur / Enter; ButtonSwap swaps
 * start and end.
 */
export interface QuickSelectItem {
  label: string;
  /** Returns the range this item selects. */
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

export interface DatePickerProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue"
> {
  /** Figma: Appearance. */
  appearance?: "single" | "double";
  /** Figma: Inputs (boolean) — the start / end text inputs row (Double). */
  inputs?: boolean;
  /** Figma: QuickSelect (boolean, default true) — the preset ranges panel. */
  quickSelect?: boolean;
  quickSelectItems?: QuickSelectItem[];
  /** Single: selected date. */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  /** Double: selected range. */
  rangeValue?: DateRange;
  defaultRangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  format?: DateFormat;
  locale?: string;
  weekStart?: 0 | 1;
  minDate?: Date;
  maxDate?: Date;
  today?: Date;
  swapLabel?: string;
  startLabel?: string;
  endLabel?: string;
  calendarProps?: Omit<
    CalendarProps,
    | "mode"
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "rangeValue"
    | "defaultRangeValue"
    | "onRangeChange"
    | "month"
    | "defaultMonth"
    | "onMonthChange"
  >;
}

const fieldClass =
  "h-x6 w-full min-w-0 rounded-very-subtle bg-alpha-inverse-very-subtle px-subtle font-sans text-body-sm font-medium text-surface-on-neutral-very-strong outline-none placeholder:text-surface-on-neutral-medium hover:bg-alpha-inverse-subtle focus:ring-medium focus:ring-stroke-primary-medium";

export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  {
    appearance = "single",
    inputs = false,
    quickSelect = true,
    quickSelectItems = defaultQuickSelectItems,
    value,
    defaultValue = null,
    onValueChange,
    rangeValue,
    defaultRangeValue = { start: null, end: null },
    onRangeChange,
    format = "dd/mm/yyyy",
    locale = "en-US",
    weekStart = 0,
    minDate,
    maxDate,
    today: todayProp,
    swapLabel = "Swap dates",
    startLabel = "Start date",
    endLabel = "End date",
    calendarProps,
    className,
    ...rest
  },
  ref,
) {
  const today = startOfDay(todayProp ?? new Date());
  const double = appearance === "double";
  const [innerRange, setInnerRange] = useState<DateRange>(defaultRangeValue);
  const range = rangeValue ?? innerRange;
  const [innerValue, setInnerValue] = useState<Date | null>(defaultValue);
  const single = value !== undefined ? value : innerValue;
  const [month, setMonth] = useState<Date>(() => range.start ?? single ?? today);
  const [quick, setQuick] = useState<number | null>(null);

  const setRange = (r: DateRange) => {
    if (rangeValue === undefined) setInnerRange(r);
    onRangeChange?.(r);
  };
  const next = new Date(month.getFullYear(), month.getMonth() + 1, 1);
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const [draft, setDraft] = useState<{ start?: string; end?: string }>({});
  const text = (which: "start" | "end") =>
    draft[which] ?? (range[which] ? formatDate(range[which] as Date, format) : "");
  const commit = (which: "start" | "end") => {
    const raw = draft[which];
    if (raw === undefined) return;
    const parsed = raw === "" ? null : parseDate(raw, format);
    setDraft((d) => ({ ...d, [which]: undefined }));
    if (raw !== "" && !parsed) return;
    setRange({ ...range, [which]: parsed });
    if (parsed) setMonth(parsed);
  };

  const common = { locale, weekStart, minDate, maxDate, today, ...calendarProps };

  return (
    <div
      ref={ref}
      data-slot="date-picker"
      data-appearance={appearance}
      className={cn("flex w-fit max-w-full font-sans", className)}
      {...rest}
    >
      {quickSelect && (
        <div
          data-slot="quick-select"
          role="menu"
          className="flex w-x25 shrink-0 flex-col gap-very-subtle rounded-very-subtle p-very-subtle ring-inset ring-very-subtle ring-alpha-inverse-subtle"
        >
          {quickSelectItems.map((item, i) => (
            <ItemSelect
              key={item.label}
              size="sm"
              appearance="rounded"
              variant={quick === i ? "primary" : "neutral"}
              selected={quick === i}
              text={item.label}
              onClick={() => {
                setQuick(i);
                const r = item.range(today);
                if (double) setRange(r);
                else if (r.start) {
                  if (value === undefined) setInnerValue(r.start);
                  onValueChange?.(r.start);
                }
                if (r.start) setMonth(r.start);
              }}
            />
          ))}
        </div>
      )}
      <div data-slot="body" className="flex min-w-0 flex-1 flex-col">
        {double && inputs && (
          <div data-slot="inputs" className="flex items-center gap-very-subtle p-very-subtle">
            <input
              aria-label={startLabel}
              placeholder={format}
              className={fieldClass}
              value={text("start")}
              onChange={(e) => setDraft((d) => ({ ...d, start: e.target.value }))}
              onBlur={() => commit("start")}
              onKeyDown={(e) => e.key === "Enter" && commit("start")}
            />
            <ButtonIcon
              icon="arrow-left-right"
              aria-label={swapLabel}
              size="md"
              variant="neutral"
              appearance="ghost"
              onClick={() => setRange({ start: range.end, end: range.start })}
            />
            <input
              aria-label={endLabel}
              placeholder={format}
              className={fieldClass}
              value={text("end")}
              onChange={(e) => setDraft((d) => ({ ...d, end: e.target.value }))}
              onBlur={() => commit("end")}
              onKeyDown={(e) => e.key === "Enter" && commit("end")}
            />
          </div>
        )}
        <div className="flex">
          {double ? (
            <>
              <Calendar
                {...common}
                mode="range"
                rangeValue={range}
                onRangeChange={setRange}
                month={first}
                onMonthChange={setMonth}
              />
              <Calendar
                {...common}
                mode="range"
                rangeValue={range}
                onRangeChange={setRange}
                month={next}
                onMonthChange={(m) => setMonth(new Date(m.getFullYear(), m.getMonth() - 1, 1))}
              />
            </>
          ) : (
            <Calendar
              {...common}
              mode="single"
              value={single}
              onValueChange={(d) => {
                if (value === undefined) setInnerValue(d);
                onValueChange?.(d);
              }}
              month={first}
              onMonthChange={setMonth}
            />
          )}
        </div>
      </div>
    </div>
  );
});
