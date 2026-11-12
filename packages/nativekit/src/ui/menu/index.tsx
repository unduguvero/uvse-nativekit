'use client';
import { createMenu } from '@gluestack-ui/core/menu/creator';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import { tva } from '@gluestack-ui/utils/nativewind-utils';
import { styled } from 'nativewind';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeOut, ZoomIn } from 'react-native-reanimated';
import type { ForwardRefComponent } from '../forward-ref';
import type { CreatorComponent, CreatorPart } from '../creator-types';

const AnimatedView = Animated.createAnimatedComponent(ScrollView);

const menuStyle = tva({
  base: 'rounded-md bg-popover text-popover-foreground border border-border p-1 shadow-hard-5 max-h-[300px]',
});

const menuItemStyle = tva({
  base: 'min-w-[200px] p-3 flex-row items-center rounded data-[hover=true]:bg-accent data-[hover=true]:text-accent-foreground data-[active=true]:bg-accent data-[active=true]:text-accent-foreground data-[focus=true]:bg-accent data-[focus=true]:text-accent-foreground data-[focus=true]:web:outline-none data-[focus=true]:web:outline-0 data-[disabled=true]:opacity-40 data-[disabled=true]:web:cursor-not-allowed data-[focus-visible=true]:web:outline-2 data-[focus-visible=true]:web:outline-ring data-[focus-visible=true]:web:outline data-[focus-visible=true]:web:cursor-pointer data-[disabled=true]:data-[focus=true]:bg-transparent',
});

const menuBackdropStyle = tva({
  base: 'absolute top-0 bottom-0 left-0 right-0 web:cursor-default',
});

const menuSeparatorStyle = tva({
  base: 'bg-border h-px w-full',
});

const menuItemLabelStyle = tva({
  base: 'text-popover-foreground font-normal font-body',

  variants: {
    isTruncated: {
      true: 'web:truncate',
    },
    bold: {
      true: 'font-bold',
    },
    underline: {
      true: 'underline',
    },
    strikeThrough: {
      true: 'line-through',
    },
    sub: {
      true: 'text-xs',
    },
    italic: {
      true: 'italic',
    },
    highlight: {
      true: 'bg-yellow-500',
    },
  },
});

const BackdropPressable = React.forwardRef<
  React.ComponentRef<typeof Pressable>,
  React.ComponentPropsWithoutRef<typeof Pressable> &
  VariantProps<typeof menuBackdropStyle>
>(function BackdropPressable({ className, ...props }, ref) {
  return (
    <Pressable
      ref={ref}
      className={menuBackdropStyle({
        class: className,
      })}
      {...props}
    />
  );
});

type IMenuItemProps = VariantProps<typeof menuItemStyle> & {
  className?: string;
} & React.ComponentPropsWithoutRef<typeof Pressable>;

const Item: ForwardRefComponent<
  React.ComponentRef<typeof Pressable>,
  IMenuItemProps
> = React.forwardRef<
  React.ComponentRef<typeof Pressable>,
  IMenuItemProps
>(function Item({ className, ...props }, ref) {
  return (
    <Pressable
      ref={ref}
      className={menuItemStyle({
        class: className,
      })}
      {...props}
    />
  );
});

const Separator: ForwardRefComponent<
  React.ComponentRef<typeof View>,
  React.ComponentPropsWithoutRef<typeof View> &
    VariantProps<typeof menuSeparatorStyle>
> = React.forwardRef<
  React.ComponentRef<typeof View>,
  React.ComponentPropsWithoutRef<typeof View> &
  VariantProps<typeof menuSeparatorStyle>
>(function Separator({ className, ...props }, ref) {
  return (
    <View
      ref={ref}
      className={menuSeparatorStyle({ class: className })}
      {...props}
    />
  );
});

// Keep the real Reanimated ScrollView, but prevent styled() from expanding
// its recursive animation and list generics inside Gluestack createMenu.
type MenuScrollAdapterProps = React.ComponentPropsWithoutRef<typeof ScrollView> &
  Pick<React.ComponentProps<typeof AnimatedView>, 'entering' | 'exiting'>;
const MenuAnimatedScroll = AnimatedView as unknown as React.ComponentType<MenuScrollAdapterProps>;
const styleMenuRoot = styled as unknown as (
  component: React.ComponentType<MenuScrollAdapterProps>,
  mapping: { className: 'style' }
) => React.ComponentType<MenuScrollAdapterProps & { className?: string }>;
const StyledAnimatedView = styleMenuRoot(MenuAnimatedScroll, {
  className: 'style',
});
const MenuRootComponent: React.ComponentType<
  MenuScrollAdapterProps & { className?: string }
> = StyledAnimatedView;
type MenuRootProps = MenuScrollAdapterProps & {
  className?: string;
  trigger: (
    props: Record<string, unknown>,
    state: { open: boolean }
  ) => React.ReactElement;
  children?: React.ReactNode;
  onOpen?: () => void;
  onClose?: () => void;
  defaultIsOpen?: boolean;
  isOpen?: boolean;
  crossOffset?: number;
  offset?: number;
  placement?: string;
  shouldFlip?: boolean;
  selectionMode?: 'single' | 'multiple' | 'none';
  onSelectionChange?: (keys: string | Set<string> | 'all') => void;
  closeOnSelect?: boolean;
  selectedKeys?: string | Set<string> | 'all';
  disabledKeys?: string[];
  useRNModal?: boolean;
};
type MenuComponent = CreatorComponent<
  React.ComponentRef<typeof ScrollView>,
  MenuRootProps,
  {
    Item: CreatorPart<
      React.ComponentRef<typeof Item>,
      IMenuItemProps & { closeOnSelect?: boolean; textValue?: string }
    >;
    ItemLabel: CreatorPart<
      React.ComponentRef<typeof Text>,
      React.ComponentProps<typeof Text>
    >;
    Separator: CreatorPart<
      React.ComponentRef<typeof Separator>,
      React.ComponentProps<typeof Separator>
    >;
  }
>;
type MenuFactoryComponents = {
  Root: React.ComponentType<MenuScrollAdapterProps & { className?: string }>;
  Item: React.ComponentType<
    IMenuItemProps & { closeOnSelect?: boolean; textValue?: string }
  >;
  Label: React.ComponentType<React.ComponentProps<typeof Text>>;
  Backdrop: React.ComponentType<React.ComponentProps<typeof BackdropPressable>>;
  Separator: React.ComponentType<React.ComponentProps<typeof Separator>>;
};
const createNativeMenu = createMenu as unknown as (
  components: MenuFactoryComponents
) => MenuComponent;
export const UIMenu = createNativeMenu({
  Root: MenuRootComponent,
  Item: Item,
  Label: Text,
  Backdrop: BackdropPressable,
  Separator: Separator,
});


type IMenuProps = React.ComponentProps<typeof UIMenu> &
  VariantProps<typeof menuStyle> & { className?: string };
type IMenuItemLabelProps = React.ComponentProps<typeof UIMenu.ItemLabel> &
  VariantProps<typeof menuItemLabelStyle> & { className?: string };

const Menu: ForwardRefComponent<React.ComponentRef<typeof UIMenu>, IMenuProps> =
  React.forwardRef<React.ComponentRef<typeof UIMenu>, IMenuProps>(
  function Menu({ className, trigger, children, ...props }, ref) {
    return (
      <UIMenu
        entering={ZoomIn.duration(150)}
        exiting={FadeOut.duration(150)}
        ref={ref}
        className={menuStyle({
          class: className,
        })}
        {...props}
        trigger={trigger}
        children={children}
      />
    );
  }
);

const MenuItem: ForwardRefComponent<
  React.ComponentRef<typeof UIMenu.Item>,
  React.ComponentProps<typeof UIMenu.Item>
> = UIMenu.Item;

const MenuItemLabel: ForwardRefComponent<
  React.ComponentRef<typeof UIMenu.ItemLabel>,
  IMenuItemLabelProps
> = React.forwardRef<
  React.ComponentRef<typeof UIMenu.ItemLabel>,
  IMenuItemLabelProps
>(function MenuItemLabel(
  {
    className,
    isTruncated,
    bold,
    underline,
    strikeThrough,
    sub,
    italic,
    highlight,
    ...props
  },
  ref
) {
  return (
    <UIMenu.ItemLabel
      ref={ref}
      className={menuItemLabelStyle({
        isTruncated: isTruncated as boolean,
        bold: bold as boolean,
        underline: underline as boolean,
        strikeThrough: strikeThrough as boolean,
        sub: sub as boolean,
        italic: italic as boolean,
        highlight: highlight as boolean,
        class: className,
      })}
      {...props}
    />
  );
});

const MenuSeparator: ForwardRefComponent<
  React.ComponentRef<typeof View>,
  React.ComponentPropsWithoutRef<typeof View> &
    VariantProps<typeof menuSeparatorStyle>
> = UIMenu.Separator;

Menu.displayName = 'Menu';
MenuItem.displayName = 'MenuItem';
MenuItemLabel.displayName = 'MenuItemLabel';
MenuSeparator.displayName = 'MenuSeparator';
export { Menu, MenuItem, MenuItemLabel, MenuSeparator };
