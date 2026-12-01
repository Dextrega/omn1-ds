import { Icon, type IconName } from "@omn1/icons/native";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { cn } from "../../lib/cn";
import { ButtonIcon } from "../button-icon/button-icon";
import {
  cardFooter,
  cardHeader,
  cardRoot,
  cardSlot,
  cardTone,
  type CardAppearance,
  type CardState,
} from "./styles";

export * from "./styles";

/**
 * Figma: Card (6:10456). Same props and tokens as @omn1/ui-web: Appearance × Selection × Opened × State × Read only.
 * Selection → `selected`; Pressed → `active:` (only when `onPress` is given); Disabled → `disabled`; Read only → `readOnly`.
 * Provisional: slot-based content API; Hovered has no native equivalent; the Pressed / Solid-On 4px strokes are inside
 * borders.
 */
export interface CardProps {
  appearance?: CardAppearance;
  selected?: boolean;
  opened?: boolean;
  defaultOpened?: boolean;
  onOpenedChange?: (opened: boolean) => void;
  readOnly?: boolean;
  disabled?: boolean;
  /** Makes the whole card pressable. */
  onPress?: () => void;
  header?: boolean;
  /** Figma: LeadingIcon (select, default false: not rendered). */
  leadingIcon?: IconName | false;
  title?: string;
  /** Figma: BottomLabel (string, default false: not rendered). */
  bottomLabel?: string | false;
  badge?: ReactNode;
  headerActions?: ReactNode;
  expandable?: boolean;
  onClose?: () => void;
  expandLabel?: string;
  collapseLabel?: string;
  closeLabel?: string;
  footer?: boolean;
  /** Figma: AvatarFooter. */
  avatarFooter?: ReactNode;
  hint?: string;
  footerActions?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Card({
  appearance = "outlined",
  selected = false,
  opened,
  defaultOpened = true,
  onOpenedChange,
  readOnly = false,
  disabled = false,
  onPress,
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
}: CardProps) {
  const [inner, setInner] = useState(defaultOpened);
  const isOpened = opened ?? inner;
  const toggle = () => {
    if (opened === undefined) setInner(!isOpened);
    onOpenedChange?.(!isOpened);
  };
  const tone = cardTone(appearance, selected, disabled);
  // Figma Solid / Selected draws the header buttons on the inverse (white) tones.
  const buttonVariant = appearance === "solid" && selected && !disabled ? "inverse" : "neutral";
  const state: CardState = disabled
    ? "disabled"
    : readOnly || !onPress
      ? "readOnly"
      : "interactive";
  const hasFooter = footer || avatarFooter || hint || footerActions;

  const body = (
    <>
      {header && (
        <View className={cardHeader}>
          {leadingIcon && <Icon name={leadingIcon} size={16} className={tone.icon} />}
          <View className="flex-1 justify-center gap-extra-subtle">
            {title && (
              <Text
                numberOfLines={1}
                className={cn("font-sans text-body-sm font-medium", tone.title)}
              >
                {title}
              </Text>
            )}
            {bottomLabel && (
              <Text
                numberOfLines={1}
                className={cn("font-sans text-overline font-medium", tone.label)}
              >
                {bottomLabel}
              </Text>
            )}
          </View>
          {badge}
          {headerActions}
          {expandable && (
            <ButtonIcon
              size="sm"
              variant={buttonVariant}
              appearance="ghost"
              icon={isOpened ? "chevron-up" : "chevron-down"}
              accessibilityLabel={isOpened ? collapseLabel : expandLabel}
              accessibilityState={{ expanded: isOpened }}
              disabled={disabled}
              onPress={toggle}
            />
          )}
          {onClose && (
            <ButtonIcon
              size="sm"
              variant={buttonVariant}
              appearance="ghost"
              icon="x"
              accessibilityLabel={closeLabel}
              disabled={disabled}
              onPress={onClose}
            />
          )}
        </View>
      )}
      {isOpened && children !== undefined && <View className={cardSlot}>{children}</View>}
      {hasFooter && (
        <View className={cn(cardFooter, tone.rule)}>
          <View className="flex-1 flex-row items-center gap-very-subtle">
            {avatarFooter}
            {hint && (
              <Text
                numberOfLines={1}
                className={cn("flex-1 font-sans text-caption font-medium", tone.hint)}
              >
                {hint}
              </Text>
            )}
          </View>
          {footerActions}
        </View>
      )}
    </>
  );

  const cls = cn(cardRoot(appearance, selected, state), className);
  return state === "interactive" ? (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      onPress={onPress}
      className={cls}
    >
      {body}
    </Pressable>
  ) : (
    <View accessibilityState={{ selected, disabled }} className={cls}>
      {body}
    </View>
  );
}
