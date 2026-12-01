import type { ReactNode } from "react";
import type { BadgeProps } from "../components/badge/badge";
import type { ButtonCTAProps } from "../components/button-cta/button-cta";
import type { ButtonIconProps } from "../components/button-icon/button-icon";
import type { ButtonSelectProps } from "../components/button-select/button-select";

/** Figma `setObject` button (ButtonPrimary / ButtonSecondary): the props of a ButtonCTA, `label` is its Text. */
export type OverlayButton = Omit<ButtonCTAProps, "size" | "variant" | "appearance" | "children"> & {
  label?: ReactNode;
};
/** Figma `setObject` icon button (ButtonExtra). */
export type OverlayIconButton = Omit<ButtonIconProps, "size" | "variant" | "appearance">;
/** Figma `setObject` Badge. */
export type OverlayBadge = Omit<BadgeProps, "size" | "children"> & { label?: ReactNode };
/** Figma `setObject` ButtonSelect. */
export type OverlaySelect = Omit<ButtonSelectProps, "size" | "variant" | "appearance">;

/** Separates the Text (`label`) from the ButtonCTA props of an {@link OverlayButton}. */
export const splitButton = ({ label, ...rest }: OverlayButton) => ({ label, rest });
