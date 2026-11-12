'use client';
import { createCheckbox } from '@gluestack-ui/core/checkbox/creator';
import { UIIcon } from '@gluestack-ui/core/icon/creator';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { tva, withStyleContext } from '@gluestack-ui/utils/nativewind-utils';
import { styled } from 'nativewind';
import React from 'react';
import type { TextProps, ViewProps } from 'react-native';
import { Platform, Pressable, Text, View } from 'react-native';
import type { ForwardRefComponent } from '../forward-ref';
import type { CreatorComponent, CreatorPart } from '../creator-types';

const IndicatorWrapper: ForwardRefComponent<
  React.ComponentRef<typeof View>,
  ViewProps
> = React.forwardRef<
  React.ComponentRef<typeof View>,
  ViewProps
>(function IndicatorWrapper({ ...props }, ref) {
  return <View {...props} ref={ref} />;
});

const LabelWrapper: ForwardRefComponent<
  React.ComponentRef<typeof Text>,
  TextProps
> = React.forwardRef<
  React.ComponentRef<typeof Text>,
  TextProps
>(function LabelWrapper({ ...props }, ref) {
  return <Text {...props} ref={ref} />;
});

const StyledUIIcon = styled(UIIcon, {
  className: "style",
});

// StyledUIIcon is already ref-aware; avoid an incompatible second ref wrapper.
const SCOPE = 'CHECKBOX';


type CheckboxRootProps = React.ComponentProps<typeof Pressable> & {
  context?: Record<string, unknown>;
  value: string;
  onChange?: (isSelected: boolean) => void;
  defaultIsChecked?: boolean;
  isChecked?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isHovered?: boolean;
  isRequired?: boolean;
  isIndeterminate?: boolean;
  isFocusVisible?: boolean;
};

type CheckboxComponent = CreatorComponent<
  React.ComponentRef<typeof Pressable>,
  CheckboxRootProps,
  {
    Indicator: CreatorPart<
      React.ComponentRef<typeof IndicatorWrapper>,
      React.ComponentProps<typeof IndicatorWrapper>
    >;
    Icon: CreatorPart<
      React.ComponentRef<typeof StyledUIIcon>,
      React.ComponentProps<typeof StyledUIIcon> & { forceMount?: boolean }
    >;
    Label: CreatorPart<
      React.ComponentRef<typeof LabelWrapper>,
      React.ComponentProps<typeof LabelWrapper>
    >;
    Group: CreatorPart<
      React.ComponentRef<typeof View>,
      React.ComponentProps<typeof View> & {
        value: string[];
        onChange?: (isSelected: string[]) => void;
        isDisabled?: boolean;
        isInvalid?: boolean;
        isReadOnly?: boolean;
        isRequired?: boolean;
      }
    >;
  }
>;

const UICheckbox = createCheckbox({
  // @ts-expect-error : internal implementation for r-19/react-native-web
  Root:
    Platform.OS === 'web'
      ? withStyleContext(View, SCOPE)
      : withStyleContext(Pressable, SCOPE),
  Group: View,
  Icon: StyledUIIcon,
  Label: LabelWrapper,
  Indicator: IndicatorWrapper,
}) as CheckboxComponent;


const checkboxStyle = tva({
  base: 'group/checkbox flex-row items-center justify-start gap-2 web:cursor-pointer data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
});

const checkboxIndicatorStyle = tva({
  base: 'justify-center items-center w-4 h-4 shrink-0 rounded border border-input dark:bg-input/30   shadow-xs web:outline-none web:data-[focus-visible=true]:ring-[3px] web:data-[focus-visible=true]:ring-ring/50 web:data-[focus-visible=true]:border-ring data-[checked=true]:bg-primary  data-[checked=true]:border-primary dark:data-[checked=true]:bg-primary dark:data-[checked=true]:border-primary data-[invalid=true]:ring-destructive/20 data-[invalid=true]:border-destructive data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
});

const checkboxLabelStyle = tva({
  base: 'text-foreground text-sm font-medium font-body web:select-none web:cursor-pointer data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
});

const checkboxIconStyle = tva({
  base: 'text-primary-foreground fill-none h-3.5 w-3.5',
});

type ICheckboxGroupProps = React.ComponentProps<typeof View> & {
  value: string[];
  onChange?: (isSelected: string[]) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
};
const CheckboxGroup: ForwardRefComponent<
  React.ComponentRef<typeof View>,
  ICheckboxGroupProps
> = UICheckbox.Group;

type ICheckboxProps = React.ComponentPropsWithoutRef<typeof UICheckbox> &
  VariantProps<typeof checkboxStyle> & { value: string };

const Checkbox: ForwardRefComponent<
  React.ComponentRef<typeof UICheckbox>,
  ICheckboxProps
> = React.forwardRef<
  React.ComponentRef<typeof UICheckbox>,
  ICheckboxProps
>(function Checkbox({ className, value, ...props }, ref) {
  return (
    <UICheckbox
      className={checkboxStyle({ class: className })}
      value={value}
      {...props}
      context={{}}
      ref={ref}
    />
  );
});

type ICheckboxIndicatorProps = React.ComponentPropsWithoutRef<
  typeof UICheckbox.Indicator
> &
  VariantProps<typeof checkboxIndicatorStyle>;

const CheckboxIndicator: ForwardRefComponent<
  React.ComponentRef<typeof UICheckbox.Indicator>,
  ICheckboxIndicatorProps
> = React.forwardRef<
  React.ComponentRef<typeof UICheckbox.Indicator>,
  ICheckboxIndicatorProps
>(function CheckboxIndicator({ className, ...props }, ref) {
  return (
    <UICheckbox.Indicator
      className={checkboxIndicatorStyle({ class: className })}
      {...props}
      ref={ref}
    />
  );
});

type ICheckboxLabelProps = React.ComponentPropsWithoutRef<
  typeof UICheckbox.Label
> &
  VariantProps<typeof checkboxLabelStyle>;
const CheckboxLabel: ForwardRefComponent<
  React.ComponentRef<typeof UICheckbox.Label>,
  ICheckboxLabelProps
> = React.forwardRef<
  React.ComponentRef<typeof UICheckbox.Label>,
  ICheckboxLabelProps
>(function CheckboxLabel({ className, ...props }, ref) {
  return (
    <UICheckbox.Label
      className={checkboxLabelStyle({ class: className })}
      {...props}
      ref={ref}
    />
  );
});

type ICheckboxIconProps = React.ComponentPropsWithoutRef<
  typeof UICheckbox.Icon
> &
  VariantProps<typeof checkboxIconStyle> & {
    size?: number;
    width?: number;
    height?: number;
  };

const CheckboxIcon = React.forwardRef<
  React.ComponentRef<typeof UICheckbox.Icon>,
  ICheckboxIconProps
>(function CheckboxIcon({ className, size, ...props }, ref) {
  if (typeof size === 'number') {
    return (
      <UICheckbox.Icon
        ref={ref}
        {...props}
        className={checkboxIconStyle({ class: className })}
        size={size}
      />
    );
  } else if (
    (props.height !== undefined || props.width !== undefined) &&
    size === undefined
  ) {
    return (
      <UICheckbox.Icon
        ref={ref}
        {...props}
        className={checkboxIconStyle({ class: className })}
      />
    );
  }

  return (
    <UICheckbox.Icon
      className={checkboxIconStyle({ class: className })}
      {...props}
      ref={ref}
    />
  );
});

Checkbox.displayName = 'Checkbox';
CheckboxIndicator.displayName = 'CheckboxIndicator';
CheckboxLabel.displayName = 'CheckboxLabel';
CheckboxIcon.displayName = 'CheckboxIcon';

export {
  Checkbox, CheckboxGroup, CheckboxIcon, CheckboxIndicator,
  CheckboxLabel
};
