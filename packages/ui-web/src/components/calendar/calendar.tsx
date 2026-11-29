import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import {
  addDays,
  addMonths,
  clampDate,
  isAfter,
  isBefore,
  isBetween,
  monthGrid,
  monthLabels,
  sameDay,
  startOfDay,
  weekdayLabels,
  type DateRange,
} from "../../lib/date";
import { ButtonCTA } from "../button-cta";
import { ButtonIcon } from "../button-icon";
import { DateCell, type DateCellPosition } from "../date-cell";

export type CalendarVariant = "days" | "months" | "years" | "month-years" | "carousel";
export type { DateRange };

/**
 * Figma: Calendar (component set 2480:7884) — Variant Days | Months | Years | Month+Years | Carroussel, 312 wide, padding
 * Spacement/VerySubtle, gap ExtraSubtle, 1px OUTSIDE stroke Opacity/Inverse/Subtle, radius Border Radius/VerySubtle.
 * Navigation (ButtonIcon SM Neutral Ghost previous / next + Period = ButtonCTA XS Neutral Ghost with chevron-down),
 * weekday Labels, 7-column Dates grid of `_DateCell`s, Helper (Hint + Counter).
 *
 * v1.6.1: no border (Figma's 1px stroke is dropped — a border exists only on the DatePicker QuickSelect panel),
 * `max-width` 312 and `max-height` 284, and when the content scrolls the scrollbar is hidden (`scrollbar-hidden`).
 * Verified: structure and geometry of every variant (Days 312×248; Months 3×4 ButtonCTA MD Ghost with the current month
 * Actived; Years 12 ButtonCTA SM rows; Month+Years two columns; Carroussel 15 day cards = weekday Caption
 * Opacity/Inverse/Strong + ButtonCTA LG Ghost, current Actived), Helper tokens.
 * Provisional: the 312 / 284 limits are inline pixel constants (no token); `variant` is the starting view and the Period button drills Days → Months → Years (Figma only draws
 * static variants); Figma's weekday labels are pt-BR placeholders — labels come from `Intl` (`locale`, default `en-US`);
 * `weekStart`, `minDate` / `maxDate`, single and range selection, month / year paging (12 years per page) are code-side;
 * keyboard navigation inside the grid is Tab / Enter only.
 */
export interface CalendarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue"
> {
  /** Figma: Variant — the view the calendar starts in. */
  variant?: CalendarVariant;
  /** Selection mode. `single` uses `value`; `range` uses `rangeValue`. */
  mode?: "single" | "range";
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  rangeValue?: DateRange;
  defaultRangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  /** First visible month (any day of it). */
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  locale?: string;
  weekStart?: 0 | 1;
  /** Today's date (default: now). */
  today?: Date;
  /** Figma: Navigation (boolean, default true). */
  navigation?: boolean;
  /** Figma: Labels (boolean, default true) — the weekday row. */
  labels?: boolean;
  /** Figma: Helper (boolean, default false). */
  helper?: boolean;
  hint?: ReactNode;
  counter?: ReactNode;
  previousLabel?: string;
  nextLabel?: string;
}

const YEARS_PER_PAGE = 12;

/**
 * Figma: Calendar min width 312 / max height 284 (raw numbers, not bound to variables, so there is no spacing token;
 * the preset has no 312 / 284 utility). Applied as inline sizes until design binds them to variables.
 */
export const CALENDAR_MAX_WIDTH_PX = 312;
export const CALENDAR_MAX_HEIGHT_PX = 284;

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  {
    variant = "days",
    mode = "single",
    value,
    defaultValue = null,
    onValueChange,
    rangeValue,
    defaultRangeValue = { start: null, end: null },
    onRangeChange,
    month,
    defaultMonth,
    onMonthChange,
    minDate,
    maxDate,
    locale = "en-US",
    weekStart = 0,
    today: todayProp,
    navigation = true,
    labels = true,
    helper = false,
    hint,
    counter,
    previousLabel = "Previous",
    nextLabel = "Next",
    className,
    style,
    ...rest
  },
  ref,
) {
  const today = startOfDay(todayProp ?? new Date());
  const [view, setView] = useState<CalendarVariant>(variant);
  useEffect(() => setView(variant), [variant]);
  const [innerMonth, setInnerMonth] = useState(() => addMonths(defaultMonth ?? value ?? today, 0));
  const shown = month ?? innerMonth;
  const setShown = (d: Date) => {
    if (month === undefined) setInnerMonth(d);
    onMonthChange?.(d);
  };
  const [innerValue, setInnerValue] = useState<Date | null>(defaultValue);
  const selected = value !== undefined ? value : innerValue;
  const [innerRange, setInnerRange] = useState<DateRange>(defaultRangeValue);
  const range = rangeValue ?? innerRange;
  const [yearPage, setYearPage] = useState(() => Math.floor(shown.getFullYear() / YEARS_PER_PAGE));
  const [anchor, setAnchor] = useState<Date>(() => selected ?? today);

  const months = useMemo(() => monthLabels(locale), [locale]);
  const weekdays = useMemo(() => weekdayLabels(locale, weekStart), [locale, weekStart]);
  const period = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(shown);
  const disabledDay = (d: Date) =>
    (!!minDate && isBefore(d, minDate)) || (!!maxDate && isAfter(d, maxDate));

  const pick = (d: Date) => {
    if (disabledDay(d)) return;
    if (mode === "range") {
      const next: DateRange =
        !range.start || range.end
          ? { start: d, end: null }
          : isBefore(d, range.start)
            ? { start: d, end: range.start }
            : { start: range.start, end: d };
      if (rangeValue === undefined) setInnerRange(next);
      onRangeChange?.(next);
    } else {
      if (value === undefined) setInnerValue(d);
      onValueChange?.(d);
    }
    if (d.getMonth() !== shown.getMonth()) setShown(new Date(d.getFullYear(), d.getMonth(), 1));
  };

  const cell = (d: Date, inMonth = true) => {
    let position: DateCellPosition = "single";
    let on = false;
    if (mode === "range") {
      const { start, end } = range;
      if (start && sameDay(d, start)) ((on = true), (position = end ? "start" : "single"));
      else if (end && sameDay(d, end)) ((on = true), (position = "end"));
      else if (start && end && isBetween(d, start, end)) ((on = true), (position = "middle"));
    } else on = sameDay(d, selected);
    return (
      <DateCell
        key={d.toISOString()}
        selected={on && inMonth}
        position={position}
        today={sameDay(d, today)}
        disabled={!inMonth || disabledDay(d)}
        aria-label={new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(d)}
        className="w-full"
        onClick={() => pick(d)}
      >
        {d.getDate()}
      </DateCell>
    );
  };

  const step = (dir: -1 | 1) => {
    if (view === "days") setShown(addMonths(shown, dir));
    else if (view === "months") setShown(addMonths(shown, dir * 12));
    else if (view === "carousel") setAnchor(addDays(anchor, dir * 7));
    else setYearPage((p) => p + dir);
  };

  const periodText =
    view === "days"
      ? period
      : view === "months"
        ? String(shown.getFullYear())
        : String(shown.getFullYear());
  const drill = () => setView(view === "days" ? "months" : view === "months" ? "years" : view);

  const pressedBtn = (
    key: string,
    text: string,
    size: "sm" | "md",
    on: boolean,
    onClick: () => void,
    wide = false,
  ) => (
    <ButtonCTA
      key={key}
      size={size}
      variant="neutral"
      appearance="ghost"
      aria-pressed={on}
      className={cn(wide && "w-full")}
      onClick={onClick}
    >
      {text}
    </ButtonCTA>
  );

  const years = Array.from({ length: YEARS_PER_PAGE }, (_, i) => yearPage * YEARS_PER_PAGE + i);
  const showPeriod = view === "days" || view === "months" || view === "carousel";

  const body =
    view === "days" ? (
      <div data-slot="calendar" className="flex flex-col gap-extra-subtle">
        {labels && (
          <div data-slot="labels" className="grid grid-cols-7">
            {weekdays.map((w, i) => (
              <span
                key={i}
                className="flex items-center justify-center py-very-subtle text-caption font-medium text-alpha-inverse-strong"
              >
                {w}
              </span>
            ))}
          </div>
        )}
        <div data-slot="dates" className="grid grid-cols-7">
          {monthGrid(shown.getFullYear(), shown.getMonth(), weekStart).map((d) =>
            cell(d, d.getMonth() === shown.getMonth()),
          )}
        </div>
      </div>
    ) : view === "months" ? (
      <div data-slot="calendar" className="grid grid-cols-3 gap-very-subtle">
        {months.map((m, i) =>
          pressedBtn(
            m,
            m,
            "md",
            i === shown.getMonth(),
            () => {
              setShown(new Date(shown.getFullYear(), i, 1));
              setView("days");
            },
            true,
          ),
        )}
      </div>
    ) : view === "years" ? (
      <div data-slot="calendar" className="flex flex-col gap-very-subtle">
        {years.map((y) =>
          pressedBtn(
            String(y),
            String(y),
            "sm",
            y === shown.getFullYear(),
            () => {
              setShown(new Date(y, shown.getMonth(), 1));
              setView("months");
            },
            true,
          ),
        )}
      </div>
    ) : view === "month-years" ? (
      <div data-slot="calendar" className="flex gap-very-subtle">
        <div
          data-slot="months"
          className="flex max-h-x30 flex-1 flex-col gap-very-subtle overflow-y-auto scrollbar-hidden"
        >
          {months.map((m, i) =>
            pressedBtn(
              m,
              m,
              "sm",
              i === shown.getMonth(),
              () => setShown(new Date(shown.getFullYear(), i, 1)),
              true,
            ),
          )}
        </div>
        <div
          data-slot="years"
          className="flex max-h-x30 flex-1 flex-col gap-very-subtle overflow-y-auto scrollbar-hidden"
        >
          {Array.from({ length: 12 }, (_, i) => shown.getFullYear() - 5 + i).map((y) =>
            pressedBtn(
              String(y),
              String(y),
              "sm",
              y === shown.getFullYear(),
              () => setShown(new Date(y, shown.getMonth(), 1)),
              true,
            ),
          )}
        </div>
      </div>
    ) : (
      <div data-slot="calendar" className="flex overflow-x-auto scrollbar-hidden">
        {Array.from({ length: 15 }, (_, i) => addDays(anchor, i - 3)).map((d) => (
          <div key={d.toISOString()} className="flex min-w-x8 flex-col gap-very-subtle">
            <span className="flex text-caption font-medium text-alpha-inverse-strong">
              {new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d)}
            </span>
            <ButtonCTA
              size="lg"
              variant="neutral"
              appearance="ghost"
              aria-pressed={sameDay(d, selected)}
              disabled={disabledDay(d)}
              onClick={() => pick(d)}
            >
              {d.getDate()}
            </ButtonCTA>
          </div>
        ))}
      </div>
    );

  void clampDate;
  return (
    <div
      ref={ref}
      data-slot="calendar-root"
      data-view={view}
      className={cn(
        "flex w-full flex-col gap-extra-subtle overflow-y-auto rounded-very-subtle p-very-subtle font-sans scrollbar-hidden",
        className,
      )}
      style={{ maxWidth: CALENDAR_MAX_WIDTH_PX, maxHeight: CALENDAR_MAX_HEIGHT_PX, ...style }}
      {...rest}
    >
      {navigation && (
        <div data-slot="navigation" className="flex items-center gap-extra-subtle">
          <ButtonIcon
            icon="chevron-left"
            aria-label={previousLabel}
            size="sm"
            variant="neutral"
            appearance="ghost"
            onClick={() => step(-1)}
          />
          <div className="flex flex-1 justify-center">
            {showPeriod && (
              <ButtonCTA
                size="xs"
                variant="neutral"
                appearance="ghost"
                trailingIcon={view === "carousel" ? undefined : "chevron-down"}
                onClick={drill}
                disabled={view === "carousel"}
              >
                {view === "carousel" ? String(anchor.getFullYear()) : periodText}
              </ButtonCTA>
            )}
          </div>
          <ButtonIcon
            icon="chevron-right"
            aria-label={nextLabel}
            size="sm"
            variant="neutral"
            appearance="ghost"
            onClick={() => step(1)}
          />
        </div>
      )}
      {body}
      {helper && (
        <div
          data-slot="helper"
          className="flex items-center gap-very-subtle py-very-subtle text-caption font-medium"
        >
          <p className="m-0 flex-1 text-surface-on-neutral-medium">{hint}</p>
          {counter != null && (
            <span className="text-surface-on-neutral-very-strong">{counter}</span>
          )}
        </div>
      )}
    </div>
  );
});
