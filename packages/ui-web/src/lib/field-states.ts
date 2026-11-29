/**
 * Field-frame colours per Figma State, shared by the input family (TextInput's Verified matrix; CommentInput,
 * MessageInput, DateInput, FileUploader reuse it — each bound to the same Semantic variables in Figma).
 * Hovered → hover · Pressed → active · Active → focus-within · Disabled → `disabled`.
 * Spelled out in full on purpose: Tailwind only generates classes it finds as literal strings.
 */
export const fieldStates = {
  enabled:
    "bg-alpha-inverse-very-subtle text-surface-on-neutral-very-strong hover:bg-alpha-inverse-subtle active:bg-alpha-inverse-medium focus-within:bg-alpha-inverse-very-subtle focus-within:ring-medium focus-within:ring-stroke-primary-medium",
  filled:
    "bg-alpha-inverse-very-subtle text-surface-on-neutral-very-strong outline outline-very-subtle -outline-offset-1 outline-stroke-neutral-strong focus-within:outline-transparent focus-within:ring-medium focus-within:ring-stroke-primary-medium",
  required:
    "bg-alpha-inverse-very-subtle text-surface-on-neutral-very-strong outline outline-very-subtle -outline-offset-1 outline-stroke-danger-medium hover:bg-alpha-inverse-subtle active:bg-alpha-inverse-medium focus-within:outline-transparent focus-within:ring-medium focus-within:ring-stroke-primary-medium",
  error:
    "bg-surface-danger-very-subtle text-surface-on-neutral-very-strong outline outline-very-subtle -outline-offset-1 outline-stroke-danger-medium",
  autoCompleted:
    "bg-surface-warning-very-subtle text-surface-on-neutral-very-strong outline outline-very-subtle -outline-offset-1 outline-stroke-neutral-strong",
  loading: "bg-alpha-inverse-very-subtle text-surface-on-neutral-subtle",
  disabled: "cursor-not-allowed bg-surface-neutral-subtle text-surface-on-neutral-subtle",
} as const;

export type FieldState = keyof typeof fieldStates;
