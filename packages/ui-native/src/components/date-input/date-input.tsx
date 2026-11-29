import { useRef, useState, type ElementRef, type ReactNode } from "react";
import { Text, TextInput as RNTextInput, View } from "react-native";
import { cn } from "../../lib/cn";
import { formatDate, parseDate, type DateFormat } from "../../lib/date";
import { fieldActiveRing, fieldFrame, type FieldFrameState } from "../../lib/field-states";
import { ButtonIcon } from "../button-icon/button-icon";
import { DatePicker, type DatePickerProps } from "../date-picker";
import { PopOver } from "../popover/popover";
import { Spinner } from "../spinner";

/**
 * Figma: DateInput (2471:8982). Same tokens and props as @omn1/ui-web (see its notes). The DatePicker opens in a PopOver
 * (a transparent `Modal` anchored to the field). Provisional: the PopOver is the default 280 wide, so the Calendar inside
 * is narrower than Figma's 312; typed text is parsed with `format` on blur / submit.
 */
export interface DateInputProps {
  label?: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  autoCompleted?: boolean;
  align?: "bottom" | "top";
  format?: DateFormat;
  placeholder?: string;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  link?: ReactNode;
  calendarLabel?: string;
  pickerProps?: Omit<DatePickerProps, "appearance" | "value" | "defaultValue" | "onValueChange">;
  className?: string;
}

export function DateInput({
  label,
  hint,
  error,
  required = false,
  disabled = false,
  loading = false,
  autoCompleted = false,
  align = "bottom",
  format = "dd/mm/yyyy",
  placeholder,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  link,
  calendarLabel = "Open calendar",
  pickerProps,
  className,
}: DateInputProps) {
  const anchorRef = useRef<ElementRef<typeof View>>(null);
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const value = valueProp !== undefined ? valueProp : inner;
  const [draft, setDraft] = useState<string | null>(null);
  const [badText, setBadText] = useState(false);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const text = draft ?? (value ? formatDate(value, format) : "");

  const set = (d: Date | null) => {
    if (valueProp === undefined) setInner(d);
    onValueChange?.(d);
  };
  const commit = () => {
    if (draft === null) return;
    const parsed = draft === "" ? null : parseDate(draft, format);
    if (draft !== "" && !parsed) {
      setBadText(true);
      return;
    }
    setBadText(false);
    setDraft(null);
    set(parsed);
  };

  const invalid = Boolean(error) || badText;
  const filled = text !== "";
  const state: FieldFrameState = disabled
    ? "disabled"
    : loading
      ? "loading"
      : invalid
        ? "error"
        : autoCompleted
          ? "autoCompleted"
          : focused || open
            ? "active"
            : filled
              ? "filled"
              : required
                ? "required"
                : "enabled";
  const dangerHint = invalid || (required && !filled && !disabled);
  const tone = disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong";

  return (
    <View className={cn("w-full gap-extra-subtle", className)}>
      {label && <Text className={cn("font-sans text-caption font-medium", tone)}>{label}</Text>}
      <View
        ref={anchorRef}
        collapsable={false}
        className={fieldFrame(state, "h-x6 items-center px-subtle")}
      >
        {state === "active" && <View className={fieldActiveRing} />}
        <RNTextInput
          editable={!disabled}
          keyboardType="numbers-and-punctuation"
          accessibilityLabel={label}
          accessibilityState={{ disabled, busy: loading }}
          placeholder={placeholder ?? format}
          value={text}
          onChangeText={(t) => {
            setBadText(false);
            setDraft(t);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            commit();
          }}
          onSubmitEditing={commit}
          className={cn(
            "min-w-0 flex-1 font-sans text-body-sm font-medium",
            disabled
              ? "text-surface-on-neutral-subtle placeholder:text-surface-on-neutral-subtle"
              : filled && !loading
                ? "text-surface-on-neutral-very-strong placeholder:text-alpha-inverse-strong"
                : "text-surface-on-neutral-very-strong placeholder:text-alpha-inverse-strong",
          )}
        />
        {loading ? (
          <Spinner variant="neutral" size={24} />
        ) : (
          <ButtonIcon
            icon="calendar"
            accessibilityLabel={calendarLabel}
            accessibilityState={{ expanded: open, disabled }}
            size="sm"
            variant="neutral"
            appearance="ghost"
            disabled={disabled}
            onPress={() => setOpen((o) => !o)}
          />
        )}
      </View>
      <PopOver
        open={open && !disabled}
        onClose={() => setOpen(false)}
        anchorRef={anchorRef}
        align={align === "top" ? "top-left" : "bottom-left"}
      >
        <DatePicker
          quickSelect={false}
          {...pickerProps}
          appearance="single"
          format={format}
          value={value}
          onValueChange={(d) => {
            setDraft(null);
            setBadText(false);
            set(d);
            setOpen(false);
          }}
        />
      </PopOver>
      <View className="min-h-x2 flex-row items-center gap-very-subtle">
        <Text
          accessibilityRole={invalid ? "alert" : undefined}
          className={cn(
            "flex-1 font-sans text-caption",
            dangerHint ? "text-surface-on-danger-medium" : "text-surface-on-neutral-medium",
          )}
        >
          {badText && !error ? `Use ${format}` : (error ?? hint)}
        </Text>
        {link}
      </View>
    </View>
  );
}
