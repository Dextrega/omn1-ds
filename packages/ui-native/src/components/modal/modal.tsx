import { Icon, type IconName } from "@omn1/icons/native";
import type { ReactNode } from "react";
import { Modal as RNModal, Pressable, Text, View } from "react-native";
import { cn } from "../../lib/cn";
import { ButtonCTA } from "../button-cta/button-cta";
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
 * Provisional: native shadow is single-layer (platform limit); the panel is capped to the screen width.
 */
export interface ModalProps {
  open: boolean;
  onClose: () => void;
  size?: ModalSize;
  header?: boolean;
  leadingIcon?: IconName;
  title?: string;
  description?: string;
  closable?: boolean;
  closeLabel?: string;
  footer?: boolean;
  secondaryLabel?: string;
  onSecondary?: () => void;
  primaryLabel?: string;
  onPrimary?: () => void;
  closeOnOverlayPress?: boolean;
  className?: string;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  size = "sm",
  header = true,
  leadingIcon,
  title,
  description,
  closable = true,
  closeLabel = "Close",
  footer = true,
  secondaryLabel = "Cancel",
  onSecondary,
  primaryLabel = "Confirm",
  onPrimary,
  closeOnOverlayPress = true,
  className,
  children,
}: ModalProps) {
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
          className={cn(modalPanel, modalWidth[size], className)}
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
              <ButtonCTA
                size="md"
                variant="primary"
                appearance="ghost"
                className="flex-1"
                onPress={onSecondary ?? onClose}
              >
                {secondaryLabel}
              </ButtonCTA>
              <ButtonCTA
                size="md"
                variant="primary"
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
