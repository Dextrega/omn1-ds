import { Icon, type IconName } from "@omn1/icons";
import { cva } from "class-variance-authority";
import { forwardRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ButtonIcon } from "../button-icon/button-icon";

/**
 * Figma: Card (component set 6:10456, 312 wide) — Appearance Outlined / Solid × Selection Off / On × Opened On / Off ×
 * State (Enabled · Pressed · Hovered · Disabled) × Read only Off / On (48 variants). Sample: 54880:10305.
 *
 * Verified against Figma (variable bindings of every variant read via MCP): anatomy Header (h 56, padX Spacement/Subtle,
 * padY VerySubtle, gap VerySubtle) → Slot (min 64, pad Subtle, gap Subtle) → Footer (border-top 1px, pad Subtle, gap
 * VerySubtle); radius Corner Radius/Subtle; Title Body SM, BottomLabel Overline; fills / strokes / title colours per
 * Appearance × Selection × State:
 *  - Outlined Off: fill Surface/Neutral/VerySubtle, 1px `Opacity/Inverse/Subtle` stroke (Pressed: fill Neutral/Subtle +
 *    2px); title `Opacity/Inverse/VeryStrong`. Outlined On: fill `Surface/Primary/VerySubtle`, 2px `Stroke/Primary/Medium`,
 *    title `Surface/OnPrimary/Medium`, footer rule `Opacity/Primary/Subtle`.
 *  - Solid Off: fill `Opacity/Inverse/VerySubtle` (Hovered Subtle, Pressed Medium). Solid On: fill `Surface/Primary/Medium`
 *    (Hovered Strong, Pressed VeryStrong + 4px `Stroke/Primary/Medium`), title `Surface/OnPrimary/VeryStrong`
 *    (VerySubtle on Hovered / Pressed); the inner content is drawn on the inverse (white) alphas.
 *  - Disabled: Outlined stroke `Stroke/Neutral/Subtle` (On: fill Neutral/Subtle, `Stroke/Neutral/Medium`), title
 *    `Surface/OnNeutral/Subtle`.
 * State mapping: Selection → `selected` (`aria-pressed`) · Hovered → hover: · Pressed → active: · Disabled → `disabled` ·
 * Read only → `readOnly` (Enabled look, no hover / press feedback, no pointer cursor) · Opened → `opened` (the Slot shows).
 *
 * v1.9.0 — Solid / Selected re-read from the sample 54880:10691: Title `Surface/OnPrimary/VeryStrong`, BottomLabel and Hint
 * `Opacity/Inverse/Strong` and the footer rule `Opacity/Inverse/Subtle`, all resolved on the white alphas
 * (`alpha-neutral-*`) because the card is drawn in the inverse mode; the header ButtonIcons use the `inverse` variant.
 * The ButtonLink / ButtonCTA (Inverse Solid) / ChipsSelect passed through the slots are the caller's to pick.
 * Provisional: the content API is slot-based (`headerActions`, `avatarFooter`, `footerActions`, `badge`) instead of one
 * boolean per Figma child; Figma Hovered Outlined has the same fill as Enabled (no visible hover) and is followed as
 * drawn; the Pressed 2px / 4px strokes are drawn as rings; the Disabled Solid Off fill follows Surface/Neutral/VerySubtle.
 */
export const cardVariants = cva(
  [
    "relative isolate flex w-full flex-col overflow-clip rounded-corner-subtle font-sans",
    "transition-colors duration-100 ease-out motion-reduce:transition-none",
  ],
  {
    variants: {
      appearance: { outlined: "", solid: "" },
      selected: { true: "", false: "" },
      state: { interactive: "cursor-pointer", readOnly: "", disabled: "cursor-not-allowed" },
    },
    compoundVariants: [
      {
        appearance: "outlined",
        selected: false,
        state: "interactive",
        class:
          "bg-surface-neutral-very-subtle ring-very-subtle ring-inset ring-alpha-inverse-subtle active:bg-surface-neutral-subtle active:ring-subtle",
      },
      {
        appearance: "outlined",
        selected: false,
        state: "readOnly",
        class:
          "bg-surface-neutral-very-subtle ring-very-subtle ring-inset ring-alpha-inverse-subtle",
      },
      {
        appearance: "outlined",
        selected: true,
        state: "interactive",
        class: "bg-surface-primary-very-subtle ring-subtle ring-inset ring-stroke-primary-medium",
      },
      {
        appearance: "outlined",
        selected: true,
        state: "readOnly",
        class: "bg-surface-primary-very-subtle ring-subtle ring-inset ring-stroke-primary-medium",
      },
      {
        appearance: "solid",
        selected: false,
        state: "interactive",
        class:
          "bg-alpha-inverse-very-subtle hover:bg-alpha-inverse-subtle active:bg-alpha-inverse-medium",
      },
      {
        appearance: "solid",
        selected: false,
        state: "readOnly",
        class: "bg-alpha-inverse-very-subtle",
      },
      {
        appearance: "solid",
        selected: true,
        state: "interactive",
        class:
          "bg-surface-primary-medium hover:bg-surface-primary-strong active:bg-surface-primary-very-strong active:ring-medium active:ring-stroke-primary-medium",
      },
      {
        appearance: "solid",
        selected: true,
        state: "readOnly",
        class: "bg-surface-primary-medium",
      },
      {
        appearance: "outlined",
        selected: false,
        state: "disabled",
        class:
          "bg-surface-neutral-very-subtle ring-very-subtle ring-inset ring-stroke-neutral-subtle",
      },
      {
        appearance: "outlined",
        selected: true,
        state: "disabled",
        class: "bg-surface-neutral-subtle ring-subtle ring-inset ring-stroke-neutral-medium",
      },
      {
        appearance: "solid",
        selected: false,
        state: "disabled",
        class: "bg-surface-neutral-very-subtle",
      },
      {
        appearance: "solid",
        selected: true,
        state: "disabled",
        class: "bg-surface-neutral-subtle",
      },
    ],
    defaultVariants: { appearance: "outlined", selected: false, state: "interactive" },
  },
);

type CardTone = { title: string; label: string; hint: string; rule: string; icon: string };

const cardTone = (
  appearance: "outlined" | "solid",
  selected: boolean,
  disabled: boolean,
): CardTone => {
  if (disabled)
    return {
      title: "text-surface-on-neutral-subtle",
      label: "text-surface-on-neutral-subtle",
      hint: "text-surface-on-neutral-subtle",
      rule: "border-alpha-inverse-subtle",
      icon: "text-surface-on-neutral-subtle",
    };
  if (selected && appearance === "solid")
    return {
      title: "text-surface-on-primary-very-strong",
      label: "text-alpha-neutral-strong",
      hint: "text-alpha-neutral-strong",
      rule: "border-alpha-neutral-subtle",
      icon: "text-surface-on-primary-very-strong",
    };
  if (selected)
    return {
      title: "text-surface-on-primary-medium",
      label: "text-alpha-inverse-strong",
      hint: "text-alpha-inverse-strong",
      rule: "border-alpha-primary-subtle",
      icon: "text-surface-on-primary-medium",
    };
  return {
    title: "text-alpha-inverse-very-strong",
    label: "text-alpha-inverse-strong",
    hint: "text-alpha-inverse-strong",
    rule: "border-alpha-inverse-subtle",
    icon: "text-alpha-inverse-very-strong",
  };
};

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> {
  /** Figma: Appearance. */
  appearance?: "outlined" | "solid";
  /** Figma: Selection. Sets `aria-pressed`. */
  selected?: boolean;
  /** Figma: Opened (controlled). The Slot shows when opened. */
  opened?: boolean;
  /** Initial Opened state when uncontrolled. */
  defaultOpened?: boolean;
  onOpenedChange?: (opened: boolean) => void;
  /** Figma: Read only — Enabled look, no hover / press feedback. */
  readOnly?: boolean;
  /** Figma: State=Disabled. */
  disabled?: boolean;
  /** Figma: Header (boolean). */
  header?: boolean;
  /** Figma: LeadingIcon. */
  /** Figma: LeadingIcon (select, default false: not rendered). */
  leadingIcon?: IconName | false;
  /** Figma: Title. */
  title?: ReactNode;
  /** Figma: BottomLabel. */
  /** Figma: BottomLabel (string, default false: not rendered). */
  bottomLabel?: ReactNode | false;
  /** Figma: Badge. */
  badge?: ReactNode;
  /** Figma: ButtonLinkTop / ButtonExtra / ButtonSelect / ChipsSelect — trailing header content. */
  headerActions?: ReactNode;
  /** Figma: ButtonExpandable — the chevron that toggles Opened (default true). */
  expandable?: boolean;
  /** Figma: ButtonClosable — shown when given. */
  onClose?: () => void;
  expandLabel?: string;
  collapseLabel?: string;
  closeLabel?: string;
  /** Figma: Footer (boolean, default false). */
  footer?: boolean;
  /** Figma: AvatarFooter. */
  avatarFooter?: ReactNode;
  /** Figma: Hint. */
  hint?: ReactNode;
  /** Figma: ButtonLinkFooter / ButtonFooter. */
  footerActions?: ReactNode;
  /** Figma: `<> Slot` — shown while opened. */
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    appearance = "outlined",
    selected = false,
    opened,
    defaultOpened = true,
    onOpenedChange,
    readOnly = false,
    disabled = false,
    header = true,
    leadingIcon = false,
    title,
    bottomLabel = false,
    badge,
    headerActions,
    expandable = true,
    onClose,
    expandLabel = "Expand",
    collapseLabel = "Collapse",
    closeLabel = "Close",
    footer = false,
    avatarFooter,
    hint,
    footerActions,
    className,
    children,
    ...rest
  },
  ref,
) {
  const [inner, setInner] = useState(defaultOpened);
  const isOpened = opened ?? inner;
  const toggle = () => {
    if (opened === undefined) setInner(!isOpened);
    onOpenedChange?.(!isOpened);
  };
  const tone = cardTone(appearance, selected, disabled);
  // Figma Solid / Selected draws the header buttons on the inverse (white) tones.
  const buttonVariant = appearance === "solid" && selected && !disabled ? "inverse" : "neutral";
  const state = disabled ? "disabled" : readOnly ? "readOnly" : "interactive";
  const hasFooter = footer || avatarFooter || hint || footerActions;

  return (
    <div
      ref={ref}
      data-slot="card"
      aria-pressed={selected || undefined}
      aria-disabled={disabled || undefined}
      aria-readonly={readOnly || undefined}
      className={cn(cardVariants({ appearance, selected, state }), className)}
      {...rest}
    >
      {header && (
        <div
          data-slot="card-header"
          className="z-[3] flex h-x7 shrink-0 items-center gap-very-subtle px-subtle py-very-subtle"
        >
          {leadingIcon && (
            <Icon name={leadingIcon} size={16} className={cn("shrink-0", tone.icon)} />
          )}
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-extra-subtle">
            {title && (
              <p className={cn("w-full truncate text-body-sm font-medium", tone.title)}>{title}</p>
            )}
            {bottomLabel && (
              <p className={cn("w-full truncate text-overline font-medium", tone.label)}>
                {bottomLabel}
              </p>
            )}
          </div>
          {badge}
          {headerActions}
          {expandable && (
            <ButtonIcon
              size="sm"
              variant={buttonVariant}
              appearance="ghost"
              icon={isOpened ? "chevron-up" : "chevron-down"}
              aria-label={isOpened ? collapseLabel : expandLabel}
              aria-expanded={isOpened}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                toggle();
              }}
            />
          )}
          {onClose && (
            <ButtonIcon
              size="sm"
              variant={buttonVariant}
              appearance="ghost"
              icon="x"
              aria-label={closeLabel}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
            />
          )}
        </div>
      )}
      {isOpened && children !== undefined && (
        <div
          data-slot="card-slot"
          className="z-[2] flex min-h-x8 flex-col items-start gap-subtle p-subtle"
        >
          {children}
        </div>
      )}
      {hasFooter && (
        <div
          data-slot="card-footer"
          className={cn(
            "z-[1] flex max-h-x8 min-h-x6 shrink-0 items-center justify-end gap-very-subtle border-t-very-subtle p-subtle",
            tone.rule,
          )}
        >
          <div className="flex min-w-0 flex-1 items-center gap-very-subtle">
            {avatarFooter}
            {hint && (
              <p className={cn("min-w-0 flex-1 truncate text-caption font-medium", tone.hint)}>
                {hint}
              </p>
            )}
          </div>
          {footerActions}
        </div>
      )}
    </div>
  );
});
