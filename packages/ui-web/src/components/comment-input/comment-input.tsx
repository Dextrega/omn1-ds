import { Icon, type IconName } from "@omn1/icons";
import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "../../lib/cn";
import { fieldStates, type FieldState } from "../../lib/field-states";

/**
 * Figma: CommentInput (component set 18:1033) — State Enabled · Required · Hovered · Pressed · Active · Filled · Error ·
 * Disabled (Empty / Filled), 312 wide, root gap Spacement/ExtraSubtle, Container min-height System/x11 on
 * Opacity/Inverse/VerySubtle, Border Radius/VerySubtle, padding VerySubtle × Subtle, text Body SM.
 *
 * Verified: fills / strokes / text colours of every state (same matrix as TextInput; Error uses
 * Background/Secondary/Subtle, bound here),
 * Label / Hint / Counter styles, 16px icons, the 12px resize Handler (Opacity/Inverse/Subtle).
 * v1.7.0: dragging the Handler resizes the field vertically (pointer events; the browser's own grip stays hidden via
 * `resize-none`).
 * Provisional: Figma's Required / Error Hint colour is `Surface/OnSecondary/Medium` (followed as drawn); the Handler
 * drag is mouse / touch only, with no keyboard equivalent.
 */
export interface CommentInputProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "children"
> {
  /** Figma: Label (boolean + text). */
  label?: string;
  /** Figma: Helper (boolean) — the row under the field that holds Hint and Counter. Default true. */
  helper?: boolean;
  /** Figma: Hint. */
  hint?: string;
  /** Error message shown as the Hint; switches to State=Error. */
  error?: string;
  /** Figma: Counter — shows `n/maxLength` (requires `maxLength`). */
  counter?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  wrapperClassName?: string;
  /** Extra content in the Helper row. */
  helperExtra?: ReactNode;
}

export const CommentInput = forwardRef<HTMLTextAreaElement, CommentInputProps>(
  function CommentInput(
    {
      label,
      helper = true,
      hint,
      error,
      counter,
      leadingIcon,
      trailingIcon,
      helperExtra,
      required,
      disabled,
      maxLength,
      value,
      defaultValue,
      onChange,
      className,
      wrapperClassName,
      id,
      rows = 2,
      ...rest
    },
    ref,
  ) {
    const uid = useId();
    const inputId = id ?? `omn1-comment-${uid}`;
    const hintId = `${inputId}-hint`;
    const [length, setLength] = useState(String(value ?? defaultValue ?? "").length);
    const filled = (value !== undefined ? String(value).length : length) > 0;
    const currentLength = value !== undefined ? String(value).length : length;
    const invalid = Boolean(error);
    const message = error ?? hint;
    const state: FieldState = disabled
      ? "disabled"
      : invalid
        ? "error"
        : filled
          ? "filled"
          : required
            ? "required"
            : "enabled";
    const dangerHint = invalid || (required && !filled);
    const handle = (e: ChangeEvent<HTMLTextAreaElement>) => {
      setLength(e.target.value.length);
      onChange?.(e);
    };
    // v1.7.0: dragging the Handler resizes the field vertically (the textarea keeps its `min-h-x4` floor).
    const drag = useRef<{ y: number; h: number; el: HTMLTextAreaElement } | null>(null);
    const startResize = (e: PointerEvent<SVGSVGElement>) => {
      const el = e.currentTarget.closest("[data-slot=container]")?.querySelector("textarea");
      if (!el) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { y: e.clientY, h: el.getBoundingClientRect().height, el };
    };
    const resize = (e: PointerEvent<SVGSVGElement>) => {
      if (!drag.current) return;
      const next = Math.max(0, drag.current.h + e.clientY - drag.current.y);
      drag.current.el.style.height = `${next}px`;
    };
    const endResize = (e: PointerEvent<SVGSVGElement>) => {
      if (drag.current) e.currentTarget.releasePointerCapture(e.pointerId);
      drag.current = null;
    };
    const iconTone = disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong";
    return (
      <div className={cn("flex w-full flex-col gap-extra-subtle font-sans", wrapperClassName)}>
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
        <div
          data-slot="container"
          data-state={state}
          className={cn(
            "relative flex min-h-x11 items-start gap-very-subtle rounded-very-subtle px-subtle py-very-subtle text-body-sm font-medium transition-colors duration-100 ease-out",
            fieldStates[state],
            state === "error" && "bg-background-secondary-subtle",
          )}
        >
          {leadingIcon && (
            <Icon
              name={leadingIcon}
              size={16}
              className={cn("mt-extra-subtle shrink-0", iconTone)}
            />
          )}
          <textarea
            ref={ref}
            id={inputId}
            rows={rows}
            required={required}
            disabled={disabled}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={handle}
            aria-invalid={invalid || undefined}
            aria-describedby={message ? hintId : undefined}
            className={cn(
              "min-h-x4 min-w-0 flex-1 resize-none bg-transparent py-extra-subtle text-inherit outline-none placeholder:text-alpha-inverse-strong disabled:cursor-not-allowed disabled:placeholder:text-surface-on-neutral-subtle",
              className,
            )}
            {...rest}
          />
          {trailingIcon && (
            <Icon
              name={trailingIcon}
              size={16}
              className={cn("mt-extra-subtle shrink-0", iconTone)}
            />
          )}
          <svg
            data-slot="handler"
            aria-hidden="true"
            onPointerDown={disabled ? undefined : startResize}
            onPointerMove={resize}
            onPointerUp={endResize}
            onPointerCancel={endResize}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className={cn(
              "absolute bottom-very-subtle right-very-subtle touch-none",
              disabled
                ? "pointer-events-none text-surface-on-neutral-subtle"
                : "cursor-ns-resize text-alpha-inverse-subtle",
            )}
          >
            <path
              d="M11 1 1 11M11 6l-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {helper && (
          <div
            data-slot="helper"
            className="flex min-h-x2 items-center gap-very-subtle text-caption"
          >
            <p
              id={hintId}
              role={invalid ? "alert" : undefined}
              className={cn(
                "flex-1",
                disabled
                  ? "text-surface-on-neutral-subtle"
                  : dangerHint
                    ? "text-surface-on-secondary-medium"
                    : "text-surface-on-neutral-medium",
              )}
            >
              {message}
            </p>
            {counter && maxLength ? (
              <span
                aria-hidden="true"
                className={cn(
                  "shrink-0",
                  disabled ? "text-surface-on-neutral-subtle" : "text-surface-on-neutral-medium",
                )}
              >
                {currentLength}/{maxLength}
              </span>
            ) : null}
            {helperExtra}
          </div>
        )}
      </div>
    );
  },
);
