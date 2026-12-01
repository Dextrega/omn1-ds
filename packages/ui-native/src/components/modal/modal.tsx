import { Icon, type IconName } from "@omn1/icons/native";
import type { ReactNode } from "react";
import { Modal as RNModal, Pressable, Text, View } from "react-native";
import { cn } from "../../lib/cn";
import { ButtonCTA } from "../button-cta/button-cta";
import { splitButton, type OverlayButton } from "../../lib/slot-objects";
import { ButtonIcon } from "../button-icon/button-icon";
import {
  modalFooter,
  modalHeader,
  modalOverlay,
  modalPanel,
  modalShadow,
  modalSlot,
  modalWidth,
  type ModalSize,
} from "./styles";

export * from "./styles";

/**
 * Figma: Modal (2068:10076). Same props and tokens as @omn1/ui-web, rendered in a React Native `Modal`
 * (Overlay `Opacity/Inverse/Medium`, panel centred, SM 280 / MD 480 / LG 640).
 * v1.9.0: `type` (select) replaces `size` (kept as a deprecated alias); `header` / `footer` default false; `leadingIcon`,
 * `title`, `description` default false; footer buttons are `buttonPrimary` / `buttonSecondary` objects.
 * Provisional: native shadow is single-layer (platform limit); the panel is capped to the screen width.
 */
export interface ModalProps {
  open: boolean;
  onClose: () => void;
  type?: ModalSize;
  /** @deprecated Use `type`. */
  size?: ModalSize;
  header?: boolean;
  leadingIcon?: IconName | false;
  title?: string | false;
  description?: string | false;
  closable?: boolean;
  closeLabel?: string;
  footer?: boolean;
  buttonSecondary?: OverlayButton | false;
  buttonPrimary?: OverlayButton | false;
  closeOnOverlayPress?: boolean;
  className?: string;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  type,
  size,
  header = false,
  leadingIcon = false,
  title = false,
  description = false,
  closable = true,
  closeLabel = "Close",
  footer = false,
  buttonSecondary = false,
  buttonPrimary = false,
  closeOnOverlayPress = true,
  className,
  children,
}: ModalProps) {
  const secondary = buttonSecondary ? splitButton(buttonSecondary) : null;
  const primary = buttonPrimary ? splitButton(buttonPrimary) : null;
  return (
    <RNModal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="none"
        className={modalOverlay}
        onPress={closeOnOverlayPress ? onClose : undefined}
      >
        <Pressable
          accessibilityViewIsModal
          onPress={() => {}}
          style={modalShadow}
          className={cn(modalPanel, modalWidth[type ?? size ?? "sm"], className)}
        >
          {header && (
            <View className={modalHeader}>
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
                    className="font-sans text-body-md font-medium text-surface-on-neutral-very-strong"
                  >
                    {title}
                  </Text>
                )}
                {description && (
                  <Text
                    numberOfLines={1}
                    className="font-sans text-overline font-medium text-alpha-inverse-very-strong"
                  >
                    {description}
                  </Text>
                )}
              </View>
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
          <View className={modalSlot}>{children}</View>
          {footer && (
            <View className={modalFooter}>
              {secondary && (
                <ButtonCTA
                  size="md"
                  variant="primary"
                  appearance="ghost"
                  {...secondary.rest}
                  className={cn("flex-1", secondary.rest.className)}
                  onPress={secondary.rest.onPress ?? onClose}
                >
                  {secondary.label}
                </ButtonCTA>
              )}
              {primary && (
                <ButtonCTA
                  size="md"
                  variant="primary"
                  appearance="solid"
                  {...primary.rest}
                  className={cn("flex-1", primary.rest.className)}
                >
                  {primary.label}
                </ButtonCTA>
              )}
            </View>
          )}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
