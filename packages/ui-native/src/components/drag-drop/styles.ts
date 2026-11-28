import { cn } from "../../lib/cn";

export type DragDropState = "enabled" | "required" | "error" | "disabled";

/** Figma: Drag&Drop box (min height System/x15) — 1px INSIDE strokes; Pressed → primary fill + stroke. */
export const dragDropBox = (state: DragDropState) =>
  cn(
    "min-h-x15 items-center justify-center gap-very-subtle rounded-very-subtle border border-very-subtle p-subtle",
    {
      enabled:
        "border-alpha-inverse-subtle active:border-alpha-primary-strong active:bg-alpha-primary-very-subtle",
      required:
        "border-stroke-danger-medium active:border-alpha-primary-strong active:bg-alpha-primary-very-subtle",
      error: "border-stroke-danger-medium bg-surface-danger-very-subtle",
      disabled: "border-alpha-inverse-subtle",
    }[state],
  );
