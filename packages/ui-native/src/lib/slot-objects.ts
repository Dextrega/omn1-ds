import type { ReactNode } from "react";
import type { ButtonCTAProps } from "../components/button-cta/button-cta";

/** Figma `setObject` button (ButtonPrimary / ButtonSecondary): the props of a ButtonCTA, `label` is its Text. */
export type OverlayButton = Omit<ButtonCTAProps, "size" | "variant" | "appearance" | "children"> & {
  label?: ReactNode;
};

/** Separates the Text (`label`) from the ButtonCTA props of an {@link OverlayButton}. */
export const splitButton = ({
  label,
  ...rest
}: OverlayButton): { label: ReactNode; rest: Omit<OverlayButton, "label"> } => ({ label, rest });
