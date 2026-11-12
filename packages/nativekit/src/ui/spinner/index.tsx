'use client';
import { ActivityIndicator } from 'react-native';
import React from 'react';
import { tva } from '@gluestack-ui/utils/nativewind-utils';
import { styled } from 'nativewind';
import type { ForwardRefComponent } from '../forward-ref';


type ActivityIndicatorAdapterProps =
  React.ComponentProps<typeof ActivityIndicator>;
type StyledActivityIndicatorProps = ActivityIndicatorAdapterProps & {
  className?: string;
};
type StyledActivityIndicatorComponent = ForwardRefComponent<
  React.ComponentRef<typeof ActivityIndicator>,
  StyledActivityIndicatorProps
>;
const styleActivityIndicator = styled as unknown as (
  component: ForwardRefComponent<
    React.ComponentRef<typeof ActivityIndicator>,
    ActivityIndicatorAdapterProps
  >,
  mapping: { className: { target: 'style'; nativeStyleToProp: { color: true } } }
) => StyledActivityIndicatorComponent;
const StyledActivityIndicator = styleActivityIndicator(
  ActivityIndicator as ForwardRefComponent<
    React.ComponentRef<typeof ActivityIndicator>,
    ActivityIndicatorAdapterProps
  >,
  {
  className: { target: 'style', nativeStyleToProp: { color: true } },
  }
);
const spinnerStyle = tva({});

const Spinner: ForwardRefComponent<
  React.ComponentRef<typeof ActivityIndicator>,
  React.ComponentProps<typeof ActivityIndicator>
> = React.forwardRef<
  React.ComponentRef<typeof ActivityIndicator>,
  React.ComponentProps<typeof ActivityIndicator>
>(function Spinner(
  {
    className,
    color,
    focusable = false,
    'aria-label': ariaLabel = 'loading',
    ...props
  },
  ref
) {
  return (
    <StyledActivityIndicator
      ref={ref}
      focusable={focusable}
      aria-label={ariaLabel}
      {...props}
      color={color}
      className={spinnerStyle({ class: className })}
    />
  );
});

Spinner.displayName = 'Spinner';

export { Spinner };
