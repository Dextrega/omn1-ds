import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ScrollView, Text, View, type ScrollViewProps } from "react-native";
import { cn } from "../../lib/cn";
import {
  addDays,
  addMonths,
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
import { ButtonCTA } from "../button-cta/button-cta";
import { ButtonIcon } from "../button-icon/button-icon";
import { DateCell, type DateCellPosition } from "../date-cell";
import {
  CALENDAR_MAX_HEIGHT_PX,
  CALENDAR_MAX_WIDTH_PX,
  YEARS_PER_PAGE,
  calendarActived,
  calendarContent,
  calendarCounter,
  calendarGridGap,
  calendarHelper,
  calendarHint,
  calendarLabelsRow,
  calendarNavigation,
  calendarRoot,
  calendarRow,
  calendarWeekdayCell,
  calendarWeekdayText,
  chunk,
} from "./styles";

export * from "./styles";
export type { DateRange };
export type CalendarVariant = "days" | "months" | "years" | "month-years" | "carousel";

/**
 * Figma: Calendar (2480:7884). Same tokens and props as @omn1/ui-web (see its notes). Fills the width it is given
 * (Figma 312). Provisional: as on web, `variant` is the starting view and the Period button drills Days → Months → Years;
 * selected months / years / carousel days show the Actived fill only (no stroke); locale labels come from `Intl`
 * (Hermes needs `Intl` support — Android JSC builds without it fall back to English names).
 */
export interface CalendarProps extends Omit<ScrollViewProps, "children" | "horizontal"> {
  variant?: CalendarVariant;
  mode?: "single" | "range";
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  rangeValue?: DateRange;
  defaultRangeValue?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  locale?: string;
  weekStart?: 0 | 1;
  today?: Date;
  navigation?: boolean;
  labels?: boolean;
  helper?: boolean;
  hint?: ReactNode;
  counter?: ReactNode;
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
}

export function Calendar({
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
}: CalendarProps) {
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

  const cell = (d: Date, inMonth: boolean) => {
    let position: DateCellPosition = "single";
    let on = false;
    if (mode === "range") {
      const { start, end } = range;
      if (start && sameDay(d, start)) {
        on = true;
        position = end ? "start" : "single";
      } else if (end && sameDay(d, end)) {
        on = true;
        position = "end";
      } else if (start && end && isBetween(d, start, end)) {
        on = true;
        position = "middle";
      }
    } else on = sameDay(d, selected);
    return (
      <View key={d.toISOString()} className="flex-1 items-stretch">
        <DateCell
          selected={on && inMonth}
          position={position}
          today={sameDay(d, today)}
          disabled={!inMonth || disabledDay(d)}
          accessibilityLabel={new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(d)}
          onPress={() => pick(d)}
        >
          {d.getDate()}
        </DateCell>
      </View>
    );
  };

  const step = (dir: -1 | 1) => {
    if (view === "days") setShown(addMonths(shown, dir));
    else if (view === "months") setShown(addMonths(shown, dir * 12));
    else if (view === "carousel") setAnchor(addDays(anchor, dir * 7));
    else setYearPage((p) => p + dir);
  };
  const drill = () => setView(view === "days" ? "months" : view === "months" ? "years" : view);

  const choice = (
    key: string,
    text: string,
    size: "sm" | "md",
    on: boolean,
    onPress: () => void,
  ) => (
    <View key={key} className="flex-1">
      <ButtonCTA
        size={size}
        variant="neutral"
        appearance="ghost"
        accessibilityState={{ selected: on }}
        className={on ? calendarActived : undefined}
        onPress={onPress}
      >
        {text}
      </ButtonCTA>
    </View>
  );

  const years = Array.from({ length: YEARS_PER_PAGE }, (_, i) => yearPage * YEARS_PER_PAGE + i);
  const showPeriod = view === "days" || view === "months" || view === "carousel";

  const body =
    view === "days" ? (
      <View className="gap-extra-subtle">
        {labels && (
          <View className={calendarLabelsRow}>
            {weekdays.map((w, i) => (
              <View key={i} className={calendarWeekdayCell}>
                <Text className={calendarWeekdayText}>{w}</Text>
              </View>
            ))}
          </View>
        )}
        {chunk(monthGrid(shown.getFullYear(), shown.getMonth(), weekStart), 7).map((row, i) => (
          <View key={i} className={calendarRow}>
            {row.map((d) => cell(d, d.getMonth() === shown.getMonth()))}
          </View>
        ))}
      </View>
    ) : view === "months" ? (
      <View className={calendarGridGap}>
        {chunk(months, 3).map((row, r) => (
          <View key={r} className={cn(calendarRow, calendarGridGap)}>
            {row.map((m, c) =>
              choice(m, m, "md", r * 3 + c === shown.getMonth(), () => {
                setShown(new Date(shown.getFullYear(), r * 3 + c, 1));
                setView("days");
              }),
            )}
          </View>
        ))}
      </View>
    ) : view === "years" ? (
      <View className={calendarGridGap}>
        {years.map((y) => (
          <View key={y} className={calendarRow}>
            {choice(String(y), String(y), "sm", y === shown.getFullYear(), () => {
              setShown(new Date(y, shown.getMonth(), 1));
              setView("months");
            })}
          </View>
        ))}
      </View>
    ) : view === "month-years" ? (
      <View className={cn(calendarRow, calendarGridGap)}>
        <ScrollView
          className="max-h-x30 flex-1"
          contentContainerClassName={calendarGridGap}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
        >
          {months.map((m, i) => (
            <View key={m} className={calendarRow}>
              {choice(m, m, "sm", i === shown.getMonth(), () =>
                setShown(new Date(shown.getFullYear(), i, 1)),
              )}
            </View>
          ))}
        </ScrollView>
        <ScrollView
          className="max-h-x30 flex-1"
          contentContainerClassName={calendarGridGap}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
        >
          {Array.from({ length: 12 }, (_, i) => shown.getFullYear() - 5 + i).map((y) => (
            <View key={y} className={calendarRow}>
              {choice(String(y), String(y), "sm", y === shown.getFullYear(), () =>
                setShown(new Date(y, shown.getMonth(), 1)),
              )}
            </View>
          ))}
        </ScrollView>
      </View>
    ) : (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {Array.from({ length: 15 }, (_, i) => addDays(anchor, i - 3)).map((d) => (
          <View key={d.toISOString()} className="min-w-x8 gap-very-subtle">
            <Text className={calendarWeekdayText}>
              {new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d)}
            </Text>
            <ButtonCTA
              size="lg"
              variant="neutral"
              appearance="ghost"
              disabled={disabledDay(d)}
              accessibilityState={{ selected: sameDay(d, selected) }}
              className={sameDay(d, selected) ? calendarActived : undefined}
              onPress={() => pick(d)}
            >
              {d.getDate()}
            </ButtonCTA>
          </View>
        ))}
      </ScrollView>
    );

  return (
    <ScrollView
      className={cn(calendarRoot, className)}
      contentContainerClassName={calendarContent}
      style={[{ maxWidth: CALENDAR_MAX_WIDTH_PX, maxHeight: CALENDAR_MAX_HEIGHT_PX }, style]}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
      {...rest}
    >
      {navigation && (
        <View className={calendarNavigation}>
          <ButtonIcon
            icon="chevron-left"
            accessibilityLabel={previousLabel}
            size="sm"
            variant="neutral"
            appearance="ghost"
            onPress={() => step(-1)}
          />
          <View className="flex-1 items-center">
            {showPeriod && (
              <ButtonCTA
                size="xs"
                variant="neutral"
                appearance="ghost"
                trailingIcon={view === "carousel" ? undefined : "chevron-down"}
                disabled={view === "carousel"}
                onPress={drill}
              >
                {view === "days"
                  ? period
                  : view === "carousel"
                    ? String(anchor.getFullYear())
                    : String(shown.getFullYear())}
              </ButtonCTA>
            )}
          </View>
          <ButtonIcon
            icon="chevron-right"
            accessibilityLabel={nextLabel}
            size="sm"
            variant="neutral"
            appearance="ghost"
            onPress={() => step(1)}
          />
        </View>
      )}
      {body}
      {helper && (
        <View className={calendarHelper}>
          <Text className={calendarHint}>{hint}</Text>
          {counter != null && <Text className={calendarCounter}>{counter}</Text>}
        </View>
      )}
    </ScrollView>
  );
}
