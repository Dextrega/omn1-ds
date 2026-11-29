import { Icon, type IconName } from "@omn1/icons/native";
import type { ReactNode } from "react";
import { Modal as RNModal, Pressable, Text, View } from "react-native";
import { ButtonCTA } from "../button-cta/button-cta";
import { ButtonIcon } from "../button-icon/button-icon";
import {
  bottomSheetBar,
  bottomSheetContainer,
  bottomSheetFooter,
  bottomSheetHandler,
  bottomSheetHeader,
  bottomSheetOverlay,
  bottomSheetShadow,
  bottomSheetSlot,
  bottomSheetTertiary,
} from "./styles";

export * from "./styles";

/**
 * Figma: BottomSheet (component set 2090:2953, mobile only) — Expanded Off / On.
 *
 * Verified against Figma (variable bindings read via MCP): Overlay `Opacity/Inverse/Medium` (optional `Background`) with
 * Spacement/Strong on top; Container fill `Surface/Neutral/VerySubtle`, top radius Border Radius/Strong, effect
 * DropShadow/Level 4; Handler (padX Subtle, padY VerySubtle) with a 64×4 Bar `Opacity/Inverse/Subtle`; Header (min h 64,
 * padX Subtle, padY VerySubtle, gap VerySubtle) with optional ButtonBack, LeadingIcon, Title Body MD
 * `Surface/OnNeutral/VeryStrong`, Description Overline `Opacity/Inverse/VeryStrong`, ButtonExtra and a SM Neutral Ghost
 * ButtonIcon (`x`); Slot (pad Subtle, gap Subtle; 80 min when collapsed, fills when Expanded); Footer (1px top rule
 * `Opacity/Inverse/Subtle`, padX Subtle, top Subtle, bottom Medium, gap VerySubtle) with an optional 48×48 ButtonTertiary and
 * MD Neutral Outlined / Solid ButtonCTAs.
 * Provisional: Figma sets the Title in the Display font (IBM Plex Sans), which is not in the token pipeline, so
 * `font-sans` (Barlow) is used; the Handler Bar is not draggable (no gesture to expand / dismiss); the footer buttons share
 * the row equally; native shadow is single-layer (platform limit).
 */
export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  /** Figma: Expanded — the sheet fills the height under the top padding. */
  expanded?: boolean;
  /** Figma: Background (the Overlay), default true. */
  background?: boolean;
  /** Figma: Handler (default true). */
  handler?: boolean;
  header?: boolean;
  /** Figma: ButtonBack — shown when given. */
  onBack?: () => void;
  backLabel?: string;
  leadingIcon?: IconName;
  title?: string;
  description?: string;
  /** Figma: ButtonExtra — trailing header content. */
  headerActions?: ReactNode;
  closable?: boolean;
  closeLabel?: string;
  footer?: boolean;
  /** Figma: ButtonTertiary — an icon action before the buttons. */
  tertiaryIcon?: IconName;
  tertiaryLabel?: string;
  onTertiary?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  primaryLabel?: string;
  onPrimary?: () => void;
  children?: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  expanded = false,
  background = true,
  handler = true,
  header = true,
  onBack,
  backLabel = "Back",
  leadingIcon,
  title,
  description,
  headerActions,
  closable = true,
  closeLabel = "Close",
  footer = true,
  tertiaryIcon,
  tertiaryLabel,
  onTertiary,
  secondaryLabel = "Cancel",
  onSecondary,
  primaryLabel = "Confirm",
  onPrimary,
  children,
}: BottomSheetProps) {
  return (
    <RNModal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="none"
        className={bottomSheetOverlay(background)}
        onPress={onClose}
      >
        <Pressable
          accessibilityViewIsModal
          onPress={() => {}}
          style={bottomSheetShadow}
          className={bottomSheetContainer(expanded)}
        >
          {handler && (
            <View className={bottomSheetHandler}>
              <View className={bottomSheetBar} />
            </View>
          )}
          {header && (
            <View className={bottomSheetHeader}>
              {onBack && (
                <ButtonIcon
                  size="sm"
                  variant="neutral"
                  appearance="ghost"
                  icon="arrow-left"
                  accessibilityLabel={backLabel}
                  onPress={onBack}
                />
              )}
              {leadingIcon && (
                <Icon
                  name={leadingIcon}
                  size={16}
                  className="text-surface-on-neutral-very-strong"
                />
              )}
              <View className="h-full flex-1 justify-center gap-extra-subtle">
                {title && (
                  <Text
                    accessibilityRole="header"
                    numberOfLines={1}
                    className="font-sans text-body-md text-surface-on-neutral-very-strong"
                  >
                    {title}
                  </Text>
                )}
                {description && (
                  <Text
                    numberOfLines={1}
                    className="font-sans text-overline text-alpha-inverse-very-strong"
                  >
                    {description}
                  </Text>
                )}
              </View>
              {headerActions}
              {closable && (
                <ButtonIcon
                  size="sm"
                  variant="neutral"
                  appearance="ghost"
                  icon="x"
                  accessibilityLabel={closeLabel}
                  onPress={onClose}
                />
              )}
            </View>
          )}
          <View className={bottomSheetSlot(expanded)}>{children}</View>
          {footer && (
            <View className={bottomSheetFooter}>
              {tertiaryIcon && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={tertiaryLabel}
                  onPress={onTertiary}
                  className={bottomSheetTertiary}
                >
                  <Icon
                    name={tertiaryIcon}
                    size={20}
                    className="text-surface-on-neutral-very-strong"
                  />
                </Pressable>
              )}
              <ButtonCTA
                size="md"
                variant="neutral"
                appearance="outlined"
                className="flex-1"
                onPress={onSecondary ?? onClose}
              >
                {secondaryLabel}
              </ButtonCTA>
              <ButtonCTA
                size="md"
                variant="neutral"
                appearance="solid"
                className="flex-1"
                onPress={onPrimary}
              >
                {primaryLabel}
              </ButtonCTA>
            </View>
          )}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
