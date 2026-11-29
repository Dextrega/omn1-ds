import type { IconName } from "@omn1/icons/native";
import { useState, type ReactNode } from "react";
import { ScrollView, View, type ViewProps } from "react-native";
import { cn } from "../../lib/cn";
import { Account, type AccountProps } from "../account/account";
import { ButtonIcon } from "../button-icon/button-icon";
import {
  sideMenuAccount,
  sideMenuBottom,
  sideMenuHeader,
  sideMenuMain,
  sideMenuRoot,
  sideMenuTop,
} from "./styles";

export * from "./styles";

/**
 * Figma: SideMenu (6:11182). Same tokens and props as @omn1/ui-web (see its notes). Menu items are slots; the collapsed
 * state is reported to children through `onOpenedChange` / `opened` (render icon-only rows when it is off).
 * Provisional: the collapsed width is 64 (no 68 token); expand / collapse icons are library icons (`allIcons`).
 */
export interface SideMenuProps extends Omit<ViewProps, "children"> {
  opened?: boolean;
  defaultOpened?: boolean;
  onOpenedChange?: (opened: boolean) => void;
  expandable?: boolean;
  header?: boolean;
  account?: boolean;
  topMenu?: boolean;
  bottomMenu?: boolean;
  logo?: ReactNode;
  topMenuContent?: ReactNode;
  children?: ReactNode;
  bottomMenuContent?: ReactNode;
  accountProps?: Omit<AccountProps, "appearance">;
  expandLabel?: string;
  collapseLabel?: string;
  expandIcon?: IconName;
  collapseIcon?: IconName;
  className?: string;
}

export function SideMenu({
  opened,
  defaultOpened = true,
  onOpenedChange,
  expandable = true,
  header = true,
  account = true,
  topMenu = false,
  bottomMenu = false,
  logo,
  topMenuContent,
  children,
  bottomMenuContent,
  accountProps,
  expandLabel = "Expand menu",
  collapseLabel = "Collapse menu",
  expandIcon = "panel-left-open",
  collapseIcon = "panel-left-close",
  className,
  ...rest
}: SideMenuProps) {
  const [inner, setInner] = useState(defaultOpened);
  const isOpen = opened ?? inner;
  const toggle = () => {
    if (opened === undefined) setInner(!isOpen);
    onOpenedChange?.(!isOpen);
  };
  return (
    <View accessibilityRole="menu" className={cn(sideMenuRoot(isOpen), className)} {...rest}>
      {header && (
        <View className={sideMenuHeader(isOpen)}>
          {isOpen && <View className="min-w-0 flex-1 flex-row items-center">{logo}</View>}
          {expandable && (
            <ButtonIcon
              icon={isOpen ? collapseIcon : expandIcon}
              accessibilityLabel={isOpen ? collapseLabel : expandLabel}
              accessibilityState={{ expanded: isOpen }}
              size="sm"
              variant="neutral"
              appearance="ghost"
              onPress={toggle}
            />
          )}
        </View>
      )}
      {topMenu && <View className={sideMenuTop}>{topMenuContent}</View>}
      <ScrollView className="flex-1" contentContainerClassName={sideMenuMain(isOpen)}>
        {children}
      </ScrollView>
      {bottomMenu && <View className={sideMenuBottom}>{bottomMenuContent}</View>}
      {account && (
        <View className={sideMenuAccount}>
          <Account {...accountProps} appearance={isOpen ? "full" : "compact"} />
        </View>
      )}
    </View>
  );
}
