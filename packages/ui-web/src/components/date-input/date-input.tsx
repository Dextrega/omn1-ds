import { forwardRef, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { fieldStates, type FieldState } from "../../lib/field-states";
import { formatDate, parseDate, type DateFormat } from "../../lib/date";
import { ButtonIcon } from "../button-icon";
import { DatePicker, type DatePickerProps } from "../date-picker";
import { PopOver } from "../popover";
import { Spinner } from "../spinner";

/**
 * Figma: DateInput (component set 2471:8982) — a TextInput (Full) whose trailing ButtonIcon SM (`calendar`) opens a
 * DatePicker in a PopOver. State Enabled · Required · Hovered · Pressed · Active · Filled · Loading · AutoCompleted ·
 * Error · Disabled × Align Bottom | Top (popover position).
 *
 * Verified: field geometry and the fill / stroke / text matrix (shared with TextInput through `fieldStates`), Label,
 * Hint / error colours, Loading Spinner, the trailing button.
 * Provisional: typing is free text parsed with `format` on blur / Enter (invalid text keeps the typed value and sets
 * `aria-invalid`); the popover closes on pick, outside mousedown and Escape (as ComboBox); the picker inside is a Single
 * DatePicker.
 */
export interface DateInputProps {
  label?: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  autoCompleted?: boolean;
  /** Figma: Align. */
  align?: "bottom" | "top";
  format?: DateFormat;
  placeholder?: string;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date | null) => void;
  /** ButtonLink inside the helper. */
  link?: ReactNode;
  calendarLabel?: string;
  pickerProps?: Omit<DatePickerProps, "appearance" | "value" | "defaultValue" | "onValueChange">;
  id?: string;
  name?: string;
  className?: string;
}

export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(function DateInput(
  {
    label,
    hint,
    error,
    required,
    disabled,
    loading,
    autoCompleted,
    align = "bottom",
    format = "dd/mm/yyyy",
    placeholder,
    value: valueProp,
    defaultValue = null,
    onValueChange,
    link,
    calendarLabel = "Open calendar",
    pickerProps,
    id,
    name,
    className,
  },
  ref,
) {
  const uid = useId();
  const inputId = id ?? `omn1-date-${uid}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const value = valueProp !== undefined ? valueProp : inner;
  const [draft, setDraft] = useState<string | null>(null);
  const [badText, setBadText] = useState(false);
  const [open, setOpen] = useState(false);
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

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const invalid = Boolean(error) || badText;
  const filled = text !== "";
  const state: FieldState = disabled
    ? "disabled"
    : loading
      ? "loading"
      : invalid
        ? "error"
        : autoCompleted
          ? "autoCompleted"
          : filled
            ? "filled"
            : required
              ? "required"
              : "enabled";
  const message = error ?? hint;
  const dangerHint = invalid || (required && !filled && !disabled);

  return (
    <div
      ref={rootRef}
      data-slot="date-input"
      className={cn("relative flex w-full flex-col gap-extra-subtle font-sans", className)}
    >
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "text-caption font-medium",
            disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong",
          )}
        >
          {label}
        </label>
      )}
      <div data-slot="field-anchor" className="relative">
        <div
          data-slot="field"
          data-state={state}
          className={cn(
            "flex h-x6 items-center gap-very-subtle rounded-very-subtle px-subtle text-body-sm font-medium transition-colors duration-100 ease-out",
            fieldStates[state],
            open && !disabled && "ring-medium ring-stroke-primary-medium",
          )}
        >
          <input
            ref={ref}
            id={inputId}
            name={name}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            disabled={disabled}
            required={required}
            aria-invalid={invalid || undefined}
            placeholder={placeholder ?? format}
            value={text}
            onChange={(e) => {
              setBadText(false);
              setDraft(e.target.value);
            }}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
            className="min-w-0 flex-1 bg-transparent font-sans text-inherit outline-none placeholder:text-surface-on-neutral-medium disabled:cursor-not-allowed"
          />
          {loading ? (
            <Spinner variant="neutral" size={24} className="shrink-0" />
          ) : (
            <ButtonIcon
              icon="calendar"
              aria-label={calendarLabel}
              aria-expanded={open}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onClick={() => setOpen((o) => !o)}
            />
          )}
        </div>
        {open && !disabled && (
          <PopOver
            align={align === "top" ? "top-left" : "bottom-left"}
            className={align === "top" ? "mb-very-subtle w-auto" : "mt-very-subtle w-auto"}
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
        )}
      </div>
      <div data-slot="helper" className="flex min-h-x2 items-center gap-very-subtle text-caption">
        <p
          role={invalid ? "alert" : undefined}
          className={cn(
            "flex-1",
            dangerHint ? "text-surface-on-danger-medium" : "text-surface-on-neutral-medium",
          )}
        >
          {badText && !error ? `Use ${format}` : message}
        </p>
        {link}
      </div>
    </div>
  );
});
