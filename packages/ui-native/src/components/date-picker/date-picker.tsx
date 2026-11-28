import { useState } from "react";
import { View, type ViewProps } from "react-native";
import { cn } from "../../lib/cn";
import { formatDate, parseDate, startOfDay, type DateFormat, type DateRange } from "../../lib/date";
import { ButtonIcon } from "../button-icon/button-icon";
import { Calendar, type CalendarProps } from "../calendar";
import { ItemSelect } from "../item-select/item-select";
import { TextInput } from "../text-input";
import {
  datePickerInputs,
  datePickerQuickSelect,
  defaultQuickSelectItems,
  type QuickSelectItem,
} from "./styles";

export * from "./styles";

/**
 * Figma: DatePicker (2509:11015). Same tokens and props as @omn1/ui-web (see its notes).
 * Provisional: Double stacks the two months vertically (Figma's 654px side-by-side layout does not fit a phone) and the
 * QuickSelect panel sits above the calendars instead of to their left.
 */
export interface DatePickerProps extends Omit<ViewProps, "children"> {
  appearance?: "single" | "double";
  inputs?: boolean;
  quickSelect?: boolean;
  quickSelectItems?: QuickSelectItem[];
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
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
  className?: string;
}

export function DatePicker({
  appearance = "single",
  inputs = false,
  quickSelect = false,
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
}: DatePickerProps) {
  const today = startOfDay(todayProp ?? new Date());
  const double = appearance === "double";
  const [innerRange, setInnerRange] = useState<DateRange>(defaultRangeValue);
  const range = rangeValue ?? innerRange;
  const [innerValue, setInnerValue] = useState<Date | null>(defaultValue);
  const single = value !== undefined ? value : innerValue;
  const [month, setMonth] = useState<Date>(() => range.start ?? single ?? today);
  const [quick, setQuick] = useState<number | null>(null);
  const [draft, setDraft] = useState<{ start?: string; end?: string }>({});

  const setRange = (r: DateRange) => {
    if (rangeValue === undefined) setInnerRange(r);
    onRangeChange?.(r);
  };
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const next = new Date(month.getFullYear(), month.getMonth() + 1, 1);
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
    <View className={cn("w-full gap-very-subtle", className)} {...rest}>
      {quickSelect && (
        <View className={datePickerQuickSelect}>
          {quickSelectItems.map((item, i) => (
            <ItemSelect
              key={item.label}
              size="sm"
              appearance="rounded"
              variant={quick === i ? "primary" : "neutral"}
              selected={quick === i}
              text={item.label}
              onPress={() => {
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
        </View>
      )}
      {double && inputs && (
        <View className={datePickerInputs}>
          <View className="min-w-0 flex-1">
            <TextInput
              appearance="compact"
              label={startLabel}
              placeholder={format}
              value={text("start")}
              onChangeText={(t) => setDraft((d) => ({ ...d, start: t }))}
              onBlur={() => commit("start")}
              onSubmitEditing={() => commit("start")}
            />
          </View>
          <ButtonIcon
            icon="arrow-left-right"
            accessibilityLabel={swapLabel}
            size="md"
            variant="neutral"
            appearance="ghost"
            onPress={() => setRange({ start: range.end, end: range.start })}
          />
          <View className="min-w-0 flex-1">
            <TextInput
              appearance="compact"
              label={endLabel}
              placeholder={format}
              value={text("end")}
              onChangeText={(t) => setDraft((d) => ({ ...d, end: t }))}
              onBlur={() => commit("end")}
              onSubmitEditing={() => commit("end")}
            />
          </View>
        </View>
      )}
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
    </View>
  );
}
