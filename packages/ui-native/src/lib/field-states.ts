import { cn } from "./cn";

export type FieldFrameState =
  "enabled" | "active" | "filled" | "required" | "error" | "autoCompleted" | "loading" | "disabled";

/**
 * Field-frame colours per Figma State, shared by CommentInput, MessageInput and DateInput (same matrix as TextInput; see
 * `textInputField`). Native: Hovered does not exist on touch, Pressed → `active:`, CENTER strokes → inside `border`.
 * Every state keeps a transparent 1px border so the content never shifts. `layout` is the per-component geometry.
 */
export const fieldFrame = (state: FieldFrameState, layout: string) =>
  cn(
    "relative flex-row gap-very-subtle rounded-very-subtle border border-very-subtle",
    layout,
    {
      enabled: "border-transparent bg-alpha-inverse-very-subtle active:bg-alpha-inverse-medium",
      active: "border-transparent bg-alpha-inverse-very-subtle",
      filled: "border-stroke-neutral-strong bg-alpha-inverse-very-subtle",
      required:
        "border-stroke-danger-medium bg-alpha-inverse-very-subtle active:bg-alpha-inverse-medium",
      error: "border-stroke-danger-medium bg-surface-danger-very-subtle",
      autoCompleted: "border-stroke-neutral-strong bg-surface-warning-very-subtle",
      loading: "border-transparent bg-alpha-inverse-very-subtle",
      disabled: "border-transparent bg-surface-neutral-subtle",
    }[state],
  );

/** Figma: Active stroke — Stroke/Primary/Medium 4px OUTSIDE, an overlay so it never shifts layout. */
export const fieldActiveRing =
  "pointer-events-none absolute -inset-x0-5 rounded-very-subtle border border-medium border-stroke-primary-medium";
