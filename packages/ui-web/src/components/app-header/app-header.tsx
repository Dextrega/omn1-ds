import type { IconName } from "@omn1/icons";
import { forwardRef, type HTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ButtonIcon } from "../button-icon";
import { Chip, type ChipProps } from "../chips";
import { Tabs, TabsBase, TabsList } from "../tabs";
import { Wizard, type WizardProps } from "../wizard";

/** One ButtonIcon slot of the header (Figma: ButtonLeft / ButtonRight01 / ButtonRight02, MD Neutral Ghost). */
export interface AppHeaderAction {
  icon: IconName;
  /** Required accessible name. */
  label: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Figma: DotStatus. */
  dot?: boolean;
}

export const appHeaderDefaults = {
  buttonLeft: { icon: "arrow-left", label: "Back" },
  buttonRight01: { icon: "ellipsis", label: "More" },
} as const satisfies Record<string, AppHeaderAction>;

/**
 * Figma: AppHeader (component 2154:5560) — 360 wide, stacked: AppSystemBar · Navigation · Wizard · Tabs · LoaderLine.
 *
 * Figma boolean properties map to boolean props: `systemBar`, `navigation`, `chips`, `wizard`, `tabs`, `loaderLine`; the
 * button slots accept `false` to hide them. Content of the optional rows is customised with `chipsProps`, `wizardProps`
 * and `tabsContent`.
 *
 * Verified: Navigation is a 64 px row (System/x8) on Background/Neutral/Subtle with Spacement/Subtle padding and
 * Spacement/VerySubtle gap; buttons are ButtonIcon MD Neutral Ghost; Title is Body MD / Medium on
 * Surface/OnNeutral/VeryStrong, Label is Caption / Medium on Opacity/Inverse/VeryStrong; Wizard row pads
 * Subtle / VerySubtle top; LoaderLine is 2 px (System/x0,5) on Opacity/Inverse/VerySubtle.
 * Provisional: default icons (arrow-left / ellipsis — Figma's swap id is not mapped), the empty system-bar strip
 * (Opacity/Neutral/Subtle, System/x5; the device clock/status glyphs are a mock and are not drawn), left alignment
 * of the Content block, and the LoaderLine fill (Figma draws a static bar; no animation).
 */
export interface AppHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "slot"> {
  /** Figma: SystemBar (device status strip placeholder). Default false in code (true in Figma). */
  systemBar?: boolean;
  /** Figma: Navigation row. Default true. */
  navigation?: boolean;
  buttonLeft?: AppHeaderAction | false;
  buttonRight01?: AppHeaderAction | false;
  buttonRight02?: AppHeaderAction | false;
  /** Figma: Title (boolean + text). */
  title?: ReactNode;
  /** Figma: Label (boolean + text). */
  label?: ReactNode;
  /** Figma: ChipSelect (boolean). Customise it with `chipsProps`. Default false. */
  chips?: boolean;
  /** Props of the Chip shown when `chips` is on (default: SM Filled, text "Label"). */
  chipsProps?: Omit<ChipProps, "children"> & { children?: ReactNode };
  /** Figma: Slot. */
  slot?: ReactNode;
  /** Figma: Wizard (boolean). Customise it with `wizardProps`. Default false. */
  wizard?: boolean;
  /** Wizard props (amount / current / label) used when `wizard` is on. */
  wizardProps?: WizardProps;
  /** Figma: Tabs (boolean). Default false. */
  tabs?: boolean;
  /** Replaces the default three placeholder tabs when `tabs` is on — pass `<TabsBase>` items. */
  tabsContent?: ReactNode;
  /** Figma: Loaderline. */
  loaderLine?: boolean;
}

function HeaderButton({ action }: { action: AppHeaderAction }) {
  return (
    <ButtonIcon
      icon={action.icon}
      aria-label={action.label}
      size="md"
      variant="neutral"
      appearance="ghost"
      dot={action.dot}
      onClick={action.onClick}
    />
  );
}

export const AppHeader = forwardRef<HTMLElement, AppHeaderProps>(function AppHeader(
  {
    systemBar = false,
    navigation = true,
    buttonLeft = appHeaderDefaults.buttonLeft,
    buttonRight01 = appHeaderDefaults.buttonRight01,
    buttonRight02 = false,
    title,
    label,
    chips = false,
    chipsProps,
    slot,
    wizard = false,
    wizardProps,
    tabs = false,
    tabsContent,
    loaderLine = false,
    className,
    ...rest
  },
  ref,
) {
  const hasContent = title != null || label != null || chips || slot != null;
  return (
    <header ref={ref} className={cn("flex w-full flex-col font-sans", className)} {...rest}>
      {systemBar && (
        <div data-slot="system-bar" aria-hidden className="h-x5 bg-alpha-neutral-subtle" />
      )}
      {navigation && (
        <div
          data-slot="navigation"
          className="flex h-x8 min-h-x8 items-center gap-very-subtle bg-background-neutral-subtle p-subtle"
        >
          {buttonLeft && <HeaderButton action={buttonLeft} />}
          <div data-slot="content" className="flex min-w-0 flex-1 flex-col gap-ultra-subtle">
            {hasContent && (
              <>
                {title != null && (
                  <p className="m-0 truncate text-body-md font-medium text-surface-on-neutral-very-strong">
                    {title}
                  </p>
                )}
                {label != null && (
                  <p className="m-0 truncate text-caption font-medium text-alpha-inverse-very-strong">
                    {label}
                  </p>
                )}
                {chips && (
                  <Chip size="sm" {...chipsProps}>
                    {chipsProps?.children ?? "Label"}
                  </Chip>
                )}
                {slot}
              </>
            )}
          </div>
          {(buttonRight02 || buttonRight01) && (
            <div data-slot="right-buttons" className="flex items-center">
              {buttonRight02 && <HeaderButton action={buttonRight02} />}
              {buttonRight01 && <HeaderButton action={buttonRight01} />}
            </div>
          )}
        </div>
      )}
      {wizard && (
        <div
          data-slot="wizard"
          className="flex items-center gap-very-subtle bg-background-neutral-subtle px-subtle pb-subtle pt-very-subtle"
        >
          <Wizard className="w-full" {...wizardProps} />
        </div>
      )}
      {tabs && (
        <div
          data-slot="tabs"
          className="flex items-center gap-very-subtle bg-background-neutral-subtle px-subtle"
        >
          <Tabs defaultValue="tab-1" className="w-full">
            <TabsList aria-label="Sections" appearance="flex">
              {tabsContent ?? (
                <>
                  <TabsBase value="tab-1">Tab 1</TabsBase>
                  <TabsBase value="tab-2">Tab 2</TabsBase>
                  <TabsBase value="tab-3">Tab 3</TabsBase>
                </>
              )}
            </TabsList>
          </Tabs>
        </div>
      )}
      {loaderLine && (
        <div
          role="progressbar"
          aria-label="Loading"
          data-slot="loader-line"
          className="h-x0-5 w-full overflow-hidden bg-alpha-inverse-very-subtle"
        >
          <div className="h-full w-1/3 bg-surface-primary-medium" />
        </div>
      )}
    </header>
  );
});
