import { Icon, type IconName } from "@omn1/icons";
import { forwardRef, useId, useRef, useState, type ChangeEvent, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { fieldStates, type FieldState } from "../../lib/field-states";
import { ButtonIcon } from "../button-icon";
import { FileCard, formatFileMeta } from "../file-card";

/**
 * Figma: FileUploader (component set 2666:11913) — State Enabled · Required · Hovered · Pressed · Actived · Filled ·
 * Error · Disabled (Empty / Filled), 312 wide, Label + Input (48, ButtonIcon SM trailing) + Helper.
 *
 * Verified: field geometry / fills / strokes for Enabled · Required · Hovered · Pressed · Disabled (same matrix as
 * TextInput), Label Caption, Placeholder Body SM, Hint colours (OnNeutral/Medium, OnDanger/Medium on Required / Error).
 * Provisional: Actived / Filled / Error / Disabled (Filled) have no visible field in Figma — once a file is chosen the
 * field is replaced by `FileCard`s (Filled, or Error when `error` is set); the trailing button icon (`upload`) is not
 * mapped to Figma's swap id; `onChange` / `accept` / `multiple` are code-side.
 */
export interface FileUploaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  placeholder?: string;
  helper?: boolean;
  hint?: string;
  /** Error message shown as the Hint; the chosen files render as State=Error cards. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  /** Figma: LeadingIcon / TrailingIcon (default trailing `upload`, as a ButtonIcon). */
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** Controlled list. */
  files?: File[];
  onChange?: (files: File[]) => void;
  onRetry?: (file: File) => void;
  /** Accessible names. */
  browseLabel?: string;
  wrapperClassName?: string;
}

export const FileUploader = forwardRef<HTMLDivElement, FileUploaderProps>(function FileUploader(
  {
    label,
    placeholder = "Choose a file",
    helper = true,
    hint,
    error,
    required,
    disabled,
    accept,
    multiple,
    leadingIcon,
    trailingIcon = "upload",
    files,
    onChange,
    onRetry,
    browseLabel = "Choose a file",
    className,
    ...rest
  },
  ref,
) {
  const uid = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState<File[]>([]);
  const list = files ?? inner;
  const set = (next: File[]) => {
    if (files === undefined) setInner(next);
    onChange?.(next);
  };
  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    if (picked.length) set(multiple ? [...list, ...picked] : picked.slice(0, 1));
    e.target.value = "";
  };
  const invalid = Boolean(error);
  const state: FieldState = disabled
    ? "disabled"
    : invalid
      ? "error"
      : required
        ? "required"
        : "enabled";
  const message = error ?? hint;
  const open = () => !disabled && inputRef.current?.click();
  const card = (f: File, i: number) => (
    <FileCard
      key={`${f.name}-${i}`}
      state={invalid ? "error" : "filled"}
      disabled={disabled}
      title={f.name}
      label={formatFileMeta(f)}
      onCancel={() => set(list.filter((_, k) => k !== i))}
      onRetry={onRetry ? () => onRetry(f) : undefined}
    />
  );
  return (
    <div
      ref={ref}
      className={cn("flex w-full flex-col gap-extra-subtle font-sans", className)}
      {...rest}
    >
      {label && (
        <span
          id={`${uid}-label`}
          className={cn(
            "text-caption font-medium",
            disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong",
          )}
        >
          {label}
        </span>
      )}
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={pick}
        aria-labelledby={label ? `${uid}-label` : undefined}
      />
      {list.length === 0 ? (
        <div
          data-slot="input"
          data-state={state}
          className={cn(
            "flex h-x6 items-center gap-very-subtle rounded-very-subtle pl-subtle pr-very-subtle text-body-sm font-medium transition-colors duration-100 ease-out",
            fieldStates[state],
          )}
        >
          {leadingIcon && (
            <Icon name={leadingIcon} size={16} className="shrink-0 text-alpha-inverse-strong" />
          )}
          <button
            type="button"
            disabled={disabled}
            onClick={open}
            aria-label={label ? `${label}: ${browseLabel}` : browseLabel}
            className={cn(
              "min-w-0 flex-1 truncate bg-transparent text-left outline-none disabled:cursor-not-allowed",
              disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong",
            )}
          >
            {placeholder}
          </button>
          <ButtonIcon
            icon={trailingIcon}
            aria-label={browseLabel}
            size="sm"
            variant="neutral"
            appearance="ghost"
            disabled={disabled}
            onClick={open}
          />
        </div>
      ) : multiple && list.length > 1 ? (
        <FileCard
          variant="multiple"
          state={invalid ? "error" : "filled"}
          disabled={disabled}
          title={`${list.length} files`}
          defaultExpanded
          onCancel={() => set([])}
          cancelLabel="Remove all"
        >
          {list.map(card)}
        </FileCard>
      ) : (
        list.map(card)
      )}
      {helper && (
        <div data-slot="helper" className="flex min-h-x2 items-center gap-very-subtle text-caption">
          <p
            role={invalid ? "alert" : undefined}
            className={cn(
              "flex-1",
              disabled
                ? "text-surface-on-neutral-subtle"
                : invalid || (required && list.length === 0)
                  ? "text-surface-on-danger-medium"
                  : "text-surface-on-neutral-medium",
            )}
          >
            {message}
          </p>
        </div>
      )}
    </div>
  );
});
