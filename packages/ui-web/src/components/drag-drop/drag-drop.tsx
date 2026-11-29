import { Icon, type IconName } from "@omn1/icons";
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type HTMLAttributes,
} from "react";
import { cn } from "../../lib/cn";
import { ButtonLink } from "../button-link";
import { FileCard, formatFileMeta } from "../file-card";

/**
 * Figma: Drag&Drop (component set 2666:11915) — State Enabled · Required · Hovered · Pressed · Disabled · Error,
 * 312 wide: Label (inside the box), Title "Drag & Drop or [Browse] to upload", Icon (file-down 20), Helper, optional
 * Attachment (a `_FileCard`).
 *
 * v1.6.2: the box stroke is a 1px DASHED border (Figma `Input` frame: dashPattern 4/4, INSIDE). CSS `border-dashed` picks its
 * own dash length, so the 4/4 pattern is approximate (provisional).
 *
 * Verified: box min-height System/x15, padding / gap Spacement/Subtle / VerySubtle, radius Border Radius/VerySubtle,
 * 1px INSIDE strokes and fills per state (Enabled: Opacity/Inverse/Subtle stroke; Required: Stroke/Danger/Medium;
 * Hovered: fill Opacity/Inverse/VerySubtle; Pressed: fill Opacity/Primary/VerySubtle + stroke Opacity/Primary/Strong;
 * Error: fill Surface/Danger/VerySubtle + Stroke/Danger/Medium), title Body SM, Browse = ButtonLink MD Primary Outline.
 * Provisional: Pressed also applies while a file is dragged over the box; content is centred; chosen files render as
 * FileCards under the box when `attachment` is on; `onChange` / `accept` / `multiple` are code-side.
 */
export interface DragDropProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  /** Figma: Title-1 / Title-2 / the ButtonLink text. */
  title1?: string;
  title2?: string;
  browseLabel?: string;
  /** Figma: LeadingIcon (default `file-down`). */
  leadingIcon?: IconName | false;
  helper?: boolean;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  /** Figma: Attachment (boolean) — list the chosen files under the box. */
  attachment?: boolean;
  files?: File[];
  onChange?: (files: File[]) => void;
}

export const DragDrop = forwardRef<HTMLDivElement, DragDropProps>(function DragDrop(
  {
    label,
    title1 = "Drag & Drop or",
    title2 = "to upload",
    browseLabel = "Browse",
    leadingIcon = "file-down",
    helper = true,
    hint,
    error,
    required,
    disabled,
    accept,
    multiple,
    attachment = false,
    files,
    onChange,
    className,
    ...rest
  },
  ref,
) {
  const uid = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState<File[]>([]);
  const [over, setOver] = useState(false);
  const list = files ?? inner;
  const add = (picked: File[]) => {
    if (!picked.length) return;
    const next = multiple ? [...list, ...picked] : picked.slice(0, 1);
    if (files === undefined) setInner(next);
    onChange?.(next);
  };
  const invalid = Boolean(error);
  const box = disabled
    ? "cursor-not-allowed border border-dashed border-very-subtle border-alpha-inverse-subtle text-surface-on-neutral-subtle"
    : over
      ? "bg-alpha-primary-very-subtle border border-dashed border-very-subtle border-alpha-primary-strong"
      : invalid
        ? "bg-surface-danger-very-subtle border border-dashed border-very-subtle border-stroke-danger-medium"
        : required && list.length === 0
          ? "border border-dashed border-very-subtle border-stroke-danger-medium hover:bg-alpha-inverse-very-subtle active:bg-alpha-primary-very-subtle active:border-alpha-primary-strong"
          : "border border-dashed border-very-subtle border-alpha-inverse-subtle hover:bg-alpha-inverse-very-subtle active:bg-alpha-primary-very-subtle active:border-alpha-primary-strong";
  const drag = (e: DragEvent) => {
    if (disabled) return;
    e.preventDefault();
    setOver(e.type === "dragenter" || e.type === "dragover");
  };
  const drop = (e: DragEvent) => {
    if (disabled) return;
    e.preventDefault();
    setOver(false);
    add(Array.from(e.dataTransfer.files));
  };
  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    add(Array.from(e.target.files ?? []));
    e.target.value = "";
  };
  const text = disabled ? "text-surface-on-neutral-subtle" : "text-surface-on-neutral-very-strong";
  // Figma (v1.7.0): Title-1 / Title-2 fill is Opacity/Inverse/Strong (Disabled keeps OnNeutral/Subtle).
  const titleTone = disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong";
  return (
    <div
      ref={ref}
      className={cn("flex w-full flex-col gap-very-subtle font-sans", className)}
      {...rest}
    >
      <div className="flex flex-col gap-extra-subtle">
        <div
          data-slot="drop-zone"
          data-state={disabled ? "disabled" : over ? "pressed" : invalid ? "error" : "enabled"}
          aria-labelledby={label ? `${uid}-label` : undefined}
          onDragEnter={drag}
          onDragOver={drag}
          onDragLeave={drag}
          onDrop={drop}
          className={cn(
            "flex min-h-x15 flex-col items-center justify-center gap-very-subtle rounded-very-subtle p-subtle text-center transition-colors duration-100 ease-out",
            box,
          )}
        >
          {leadingIcon && <Icon name={leadingIcon} size={20} className={cn("shrink-0", text)} />}
          <div
            className={cn(
              "flex flex-wrap items-center justify-center gap-extra-subtle text-body-sm font-medium",
              titleTone,
            )}
          >
            <span>{title1}</span>
            <ButtonLink
              outline
              size="md"
              variant="primary"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
            >
              {browseLabel}
            </ButtonLink>
            <span>{title2}</span>
          </div>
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
          />
        </div>
        {helper && (
          <p
            role={invalid ? "alert" : undefined}
            className={cn(
              "m-0 min-h-x2 text-caption font-medium",
              disabled
                ? "text-surface-on-neutral-subtle"
                : invalid
                  ? "text-surface-on-danger-medium"
                  : required && list.length === 0
                    ? "text-surface-on-secondary-medium"
                    : "text-surface-on-neutral-medium",
            )}
          >
            {error ?? hint}
          </p>
        )}
      </div>
      {attachment &&
        list.map((f, i) => (
          <FileCard
            key={`${f.name}-${i}`}
            state={invalid ? "error" : "filled"}
            disabled={disabled}
            title={f.name}
            label={formatFileMeta(f)}
            onCancel={() => {
              const next = list.filter((_, k) => k !== i);
              if (files === undefined) setInner(next);
              onChange?.(next);
            }}
          />
        ))}
    </div>
  );
});
