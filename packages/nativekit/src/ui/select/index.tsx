'use client';

import React from 'react';
import { tva } from '@gluestack-ui/utils/nativewind-utils';
import { UIIcon } from '@gluestack-ui/core/icon/creator';
import {
  withStyleContext,
  useStyleContext,
} from '@gluestack-ui/utils/nativewind-utils';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { createSelect } from '@gluestack-ui/core/select/creator';
import { styled } from 'nativewind';
import {
  Actionsheet,
  ActionsheetContent,
  ActionsheetItem,
  ActionsheetItemText,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
  ActionsheetBackdrop,
  ActionsheetScrollView,
  ActionsheetVirtualizedList,
  ActionsheetFlatList,
  ActionsheetSectionList,
  ActionsheetSectionHeaderText,
} from './select-actionsheet';
import { Pressable, View, TextInput } from 'react-native';
import type { ForwardRefComponent } from '../forward-ref';
import type { CreatorComponent, CreatorPart } from '../creator-types';

const SelectTriggerWrapper: ForwardRefComponent<
  React.ComponentRef<typeof Pressable>,
  React.ComponentProps<typeof Pressable>
> = React.forwardRef<
  React.ComponentRef<typeof Pressable>,
  React.ComponentProps<typeof Pressable>
>(function SelectTriggerWrapper({ ...props }, ref) {
  return <Pressable {...props} ref={ref} />;
});

const selectIconStyle = tva({
  base: 'text-foreground/50 fill-none',
  parentVariants: {
    size: {
      '2xs': 'h-3 w-3',
      'xs': 'h-3.5 w-3.5',
      'sm': 'h-4 w-4',
      'md': 'h-[18px] w-[18px]',
      'lg': 'h-5 w-5',
      'xl': 'h-6 w-6',
    },
  },
});

const selectStyle = tva({
  base: '',
});

const selectTriggerStyle = tva({
  base: 'border border-border rounded flex-row items-center overflow-hidden data-[hover=true]:border-primary/80 data-[focus=true]:border-primary/80 data-[disabled=true]:opacity-40 data-[disabled=true]:data-[hover=true]:border-border/80',
  variants: {
    size: {
      xl: 'min-h-12',
      lg: 'min-h-11',
      md: 'min-h-10',
      sm: 'min-h-9',
    },
    variant: {
      underlined:
        'border-0 border-b rounded-none data-[hover=true]:border-primary/80 data-[focus=true]:border-primary/80 data-[focus=true]:web:shadow-[inset_0_-1px_0_0] data-[focus=true]:web:shadow-primary/80 data-[invalid=true]:border-destructive data-[invalid=true]:web:shadow-destructive',
      outline:
        'data-[focus=true]:border-primary/80 data-[focus=true]:web:shadow-[inset_0_0_0_1px] data-[focus=true]:data-[hover=true]:web:shadow-primary/80 data-[invalid=true]:web:shadow-[inset_0_0_0_1px] data-[invalid=true]:border-destructive data-[invalid=true]:web:shadow-destructive data-[invalid=true]:data-[hover=true]:border-destructive',
      rounded:
        'rounded-full data-[focus=true]:border-primary/80 data-[focus=true]:web:shadow-[inset_0_0_0_1px] data-[focus=true]:web:shadow-primary/80 data-[invalid=true]:border-destructive data-[invalid=true]:web:shadow-destructive',
    },
  },
});

const selectInputStyle = tva({
  base: 'px-3 placeholder:text-foreground/50 web:w-full h-full text-foreground/90 pointer-events-none web:outline-none ios:leading-[0px] py-0',
  parentVariants: {
    size: {
      xl: 'text-xl',
      lg: 'text-lg',
      md: 'text-base',
      sm: 'text-sm',
    },
    variant: {
      underlined: 'px-0',
      outline: '',
      rounded: 'px-4',
    },
  },
});

const StyledIcon = styled(UIIcon, {
  className: {
    target: 'style',
  },
});

type SelectRootProps = React.ComponentProps<typeof View> & {
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isHovered?: boolean;
  isFocused?: boolean;
  isFocusVisible?: boolean;
  closeOnOverlayClick?: boolean;
  selectedValue?: string | null;
  defaultValue?: string;
  initialLabel?: string;
  onValueChange?: (value: string) => void;
  onClose?: () => void;
  onOpen?: () => void;
  placeholder?: string;
};
type SelectComponent = CreatorComponent<
  React.ComponentRef<typeof View>,
  SelectRootProps,
  {
    Trigger: CreatorPart<
      React.ComponentRef<typeof SelectTriggerWrapper>,
      React.ComponentProps<typeof SelectTriggerWrapper> & {
        context?: { size?: string; variant?: string };
      }
    >;
    Input: CreatorPart<
      React.ComponentRef<typeof TextInput>,
      React.ComponentProps<typeof TextInput>
    >;
    Icon: CreatorPart<
      React.ComponentRef<typeof StyledIcon>,
      React.ComponentProps<typeof StyledIcon> & {
        height?: number;
        width?: number;
      }
    >;
    Portal: CreatorPart<
      React.ComponentRef<typeof Actionsheet>,
      React.ComponentProps<typeof Actionsheet>
    >;
    Backdrop: CreatorPart<
      React.ComponentRef<typeof ActionsheetBackdrop>,
      React.ComponentProps<typeof ActionsheetBackdrop>
    >;
    Content: CreatorPart<
      React.ComponentRef<typeof ActionsheetContent>,
      React.ComponentProps<typeof ActionsheetContent>
    >;
    DragIndicator: CreatorPart<
      React.ComponentRef<typeof ActionsheetDragIndicator>,
      React.ComponentProps<typeof ActionsheetDragIndicator>
    >;
    DragIndicatorWrapper: CreatorPart<
      React.ComponentRef<typeof ActionsheetDragIndicatorWrapper>,
      React.ComponentProps<typeof ActionsheetDragIndicatorWrapper>
    >;
    Item: CreatorPart<
      React.ComponentRef<typeof ActionsheetItem>,
      React.ComponentProps<typeof ActionsheetItem> & {
        label: string;
        value: string;
        isDisabled?: boolean;
      }
    >;
    ItemText: CreatorPart<
      React.ComponentRef<typeof ActionsheetItemText>,
      React.ComponentProps<typeof ActionsheetItemText>
    >;
    ScrollView: CreatorPart<
      React.ComponentRef<typeof ActionsheetScrollView>,
      React.ComponentProps<typeof ActionsheetScrollView>
    >;
    VirtualizedList: CreatorPart<
      React.ComponentRef<typeof ActionsheetVirtualizedList>,
      React.ComponentProps<typeof ActionsheetVirtualizedList>
    >;
    FlatList: CreatorPart<
      React.ComponentRef<typeof ActionsheetFlatList>,
      React.ComponentProps<typeof ActionsheetFlatList>
    >;
    SectionList: CreatorPart<
      React.ComponentRef<typeof ActionsheetSectionList>,
      React.ComponentProps<typeof ActionsheetSectionList>
    >;
    SectionHeaderText: CreatorPart<
      React.ComponentRef<typeof ActionsheetSectionHeaderText>,
      React.ComponentProps<typeof ActionsheetSectionHeaderText>
    >;
  }
>;
const UISelect = createSelect(
  {
    Root: View,
    Trigger: withStyleContext(SelectTriggerWrapper),
    Input: TextInput,
    Icon: StyledIcon,
  },
  {
    Portal: Actionsheet,
    Backdrop: ActionsheetBackdrop,
    Content: ActionsheetContent,
    DragIndicator: ActionsheetDragIndicator,
    DragIndicatorWrapper: ActionsheetDragIndicatorWrapper,
    Item: ActionsheetItem,
    ItemText: ActionsheetItemText,
    ScrollView: ActionsheetScrollView,
    VirtualizedList: ActionsheetVirtualizedList,
    FlatList: ActionsheetFlatList,
    SectionList: ActionsheetSectionList,
    SectionHeaderText: ActionsheetSectionHeaderText,
  }
) as SelectComponent;

type ISelectProps = VariantProps<typeof selectStyle> &
  React.ComponentProps<typeof UISelect> & { className?: string };

const Select: ForwardRefComponent<
  React.ComponentRef<typeof UISelect>,
  ISelectProps
> = React.forwardRef<
  React.ComponentRef<typeof UISelect>,
  ISelectProps
>(function Select({ className, ...props }, ref) {
  return (
    <UISelect
      className={selectStyle({
        class: className,
      })}
      ref={ref}
      {...props}
    />
  );
});

type ISelectTriggerProps = VariantProps<typeof selectTriggerStyle> &
  React.ComponentProps<typeof UISelect.Trigger> & { className?: string };

const SelectTrigger: ForwardRefComponent<
  React.ComponentRef<typeof UISelect.Trigger>,
  ISelectTriggerProps
> = React.forwardRef<
  React.ComponentRef<typeof UISelect.Trigger>,
  ISelectTriggerProps
>(function SelectTrigger(
  { className, size = 'md', variant = 'outline', ...props },
  ref
) {
  return (
    <UISelect.Trigger
      className={selectTriggerStyle({
        class: className,
        size,
        variant,
      })}
      ref={ref}
      context={{ size, variant }}
      {...props}
    />
  );
});

type ISelectInputProps = VariantProps<typeof selectInputStyle> &
  React.ComponentProps<typeof UISelect.Input> & { className?: string };

const SelectInput: ForwardRefComponent<
  React.ComponentRef<typeof UISelect.Input>,
  ISelectInputProps
> = React.forwardRef<
  React.ComponentRef<typeof UISelect.Input>,
  ISelectInputProps
>(function SelectInput({ className, ...props }, ref) {
  const { size: parentSize, variant: parentVariant } = useStyleContext();
  return (
    <UISelect.Input
      className={selectInputStyle({
        class: className,
        parentVariants: {
          size: parentSize,
          variant: parentVariant,
        },
      })}
      ref={ref}
      {...props}
    />
  );
});

type ISelectIcon = VariantProps<typeof selectIconStyle> &
  React.ComponentProps<typeof UISelect.Icon> & { className?: string };

const SelectIcon = React.forwardRef<
  React.ComponentRef<typeof UISelect.Icon>,
  ISelectIcon
>(function SelectIcon({ className, size, ...props }, ref) {
  const { size: parentSize } = useStyleContext();
  if (typeof size === 'number') {
    return (
      <UISelect.Icon
        ref={ref}
        {...props}
        className={selectIconStyle({ class: className })}
        size={size}
      />
    );
  } else if (
    (props?.height !== undefined || props?.width !== undefined) &&
    size === undefined
  ) {
    return (
      <UISelect.Icon
        ref={ref}
        {...props}
        className={selectIconStyle({ class: className })}
      />
    );
  }
  return (
    <UISelect.Icon
      className={selectIconStyle({
        class: className,
        size,
        parentVariants: {
          size: parentSize,
        },
      })}
      ref={ref}
      {...props}
    />
  );
});

Select.displayName = 'Select';
SelectTrigger.displayName = 'SelectTrigger';
SelectInput.displayName = 'SelectInput';
SelectIcon.displayName = 'SelectIcon';

// Actionsheet Components
const SelectPortal: ForwardRefComponent<
  React.ComponentRef<typeof Actionsheet>,
  React.ComponentProps<typeof Actionsheet>
> = UISelect.Portal;
const SelectBackdrop: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetBackdrop>,
  React.ComponentProps<typeof ActionsheetBackdrop>
> = UISelect.Backdrop;
const SelectContent: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetContent>,
  React.ComponentProps<typeof ActionsheetContent>
> = UISelect.Content;
const SelectDragIndicator: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetDragIndicator>,
  React.ComponentProps<typeof ActionsheetDragIndicator>
> = UISelect.DragIndicator;
const SelectDragIndicatorWrapper: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetDragIndicatorWrapper>,
  React.ComponentProps<typeof ActionsheetDragIndicatorWrapper>
> = UISelect.DragIndicatorWrapper;
const SelectItem: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetItem>,
  React.ComponentProps<typeof UISelect.Item>
> = UISelect.Item;
const SelectScrollView = UISelect.ScrollView;
const SelectVirtualizedList: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetVirtualizedList>,
  React.ComponentProps<typeof ActionsheetVirtualizedList>
> = UISelect.VirtualizedList;
const SelectFlatList = UISelect.FlatList;
const SelectSectionList = UISelect.SectionList;
const SelectSectionHeaderText: ForwardRefComponent<
  React.ComponentRef<typeof ActionsheetSectionHeaderText>,
  React.ComponentProps<typeof ActionsheetSectionHeaderText>
> = UISelect.SectionHeaderText;

export {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectItem,
  SelectScrollView,
  SelectVirtualizedList,
  SelectFlatList,
  SelectSectionList,
  SelectSectionHeaderText,
};
