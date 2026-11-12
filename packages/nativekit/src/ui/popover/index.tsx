'use client';
import { createPopover } from '@gluestack-ui/core/popover/creator';
import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import {
  tva,
  useStyleContext,
  withStyleContext,
} from '@gluestack-ui/utils/nativewind-utils';
import { styled } from 'nativewind';
import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut
} from 'react-native-reanimated';
import type { ForwardRefComponent } from '../forward-ref';
import type { CreatorComponent, CreatorPart, RefComponent } from '../creator-types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedView = Animated.createAnimatedComponent(View);

const SCOPE = 'POPOVER';

type PopoverAnimatedViewProps = React.ComponentPropsWithoutRef<typeof View> &
  Pick<React.ComponentProps<typeof AnimatedView>, 'entering' | 'exiting'>;
type PopoverAnimatedPressableProps =
  React.ComponentPropsWithoutRef<typeof Pressable> &
    Pick<React.ComponentProps<typeof AnimatedPressable>, 'entering' | 'exiting'>;
const PopoverAnimatedView = AnimatedView as unknown as React.ComponentType<PopoverAnimatedViewProps>;
const PopoverAnimatedPressable = AnimatedPressable as unknown as React.ComponentType<PopoverAnimatedPressableProps>;
const StyledAnimatedView: RefComponent<
  React.ComponentRef<typeof View>,
  PopoverAnimatedViewProps & { className?: string }
> = styled(PopoverAnimatedView, {
  className: 'style',
}) as unknown as RefComponent<
  React.ComponentRef<typeof View>,
  PopoverAnimatedViewProps & { className?: string }
>;
const StyledAnimatedPressable: RefComponent<
  React.ComponentRef<typeof Pressable>,
  PopoverAnimatedPressableProps & { className?: string }
> = styled(PopoverAnimatedPressable, {
  className: 'style',
}) as unknown as RefComponent<
  React.ComponentRef<typeof Pressable>,
  PopoverAnimatedPressableProps & { className?: string }
>;
type PopoverRootProps = React.ComponentProps<typeof StyledAnimatedView> & {
  context?: { placement?: string };
  trigger: (
    props: Record<string, unknown>,
    state: { open: boolean }
  ) => React.ReactElement;
  isOpen?: boolean;
  defaultIsOpen?: boolean;
  trapFocus?: boolean;
  shouldFlip?: boolean;
  initialFocusRef?: React.RefObject<React.ComponentRef<typeof View>>;
  finalFocusRef?: React.RefObject<React.ComponentRef<typeof View>>;
  crossOffset?: number;
  offset?: number;
  shouldOverlapWithTrigger?: boolean;
  children: React.ReactNode;
  isKeyboardDismissable?: boolean;
  placement?: string;
  onClose?: () => void;
  onOpen?: () => void;
  useRNModal?: boolean;
  focusScope?: boolean;
};
const PopoverRoot = withStyleContext(
  StyledAnimatedView,
  SCOPE
) as unknown as ForwardRefComponent<
  React.ComponentRef<typeof StyledAnimatedView>,
  PopoverRootProps
>;
type PopoverComponent = CreatorComponent<
  React.ComponentRef<typeof PopoverRoot>,
  PopoverRootProps,
  {
    Arrow: CreatorPart<
      React.ComponentRef<typeof View>,
      React.ComponentProps<typeof View> & {
        offset?: number;
        crossOffset?: number;
      }
    >;
    Content: CreatorPart<
      React.ComponentRef<typeof View>,
      React.ComponentProps<typeof View>
    >;
    Header: CreatorPart<
      React.ComponentRef<typeof View>,
      React.ComponentProps<typeof View>
    >;
    Footer: CreatorPart<
      React.ComponentRef<typeof View>,
      React.ComponentProps<typeof View>
    >;
    Body: CreatorPart<
      React.ComponentRef<typeof ScrollView>,
      React.ComponentProps<typeof ScrollView>
    >;
    Backdrop: CreatorPart<
      React.ComponentRef<typeof StyledAnimatedPressable>,
      PopoverAnimatedPressableProps & { className?: string }
    >;
    CloseButton: CreatorPart<
      React.ComponentRef<typeof Pressable>,
      React.ComponentProps<typeof Pressable>
    >;
  }
>;
const UIPopover = createPopover({
  Root: PopoverRoot,
  Arrow: View,
  Backdrop: StyledAnimatedPressable,
  Body: ScrollView,
  CloseButton: Pressable,
  Content: View,
  Footer: View,
  Header: View
}) as PopoverComponent;


const popoverStyle = tva({
  base: 'group/popover w-full h-full justify-center items-center web:pointer-events-none',
});

const popoverArrowStyle = tva({
  base: 'bg-popover z-[1] border absolute overflow-hidden h-3.5 w-3.5 border-border dark:border-border/90',
  variants: {
    placement: {
      'top left':
        'data-[flip=false]:border-t-0 data-[flip=false]:border-l-0 data-[flip=true]:border-b-0 data-[flip=true]:border-r-0',
      'top':
        'data-[flip=false]:border-t-0 data-[flip=false]:border-l-0 data-[flip=true]:border-b-0 data-[flip=true]:border-r-0',
      'top right':
        'data-[flip=false]:border-t-0 data-[flip=false]:border-l-0 data-[flip=true]:border-b-0 data-[flip=true]:border-r-0',
      'bottom':
        'data-[flip=false]:border-b-0 data-[flip=false]:border-r-0 data-[flip=true]:border-t-0 data-[flip=true]:border-l-0',
      'bottom left':
        'data-[flip=false]:border-b-0 data-[flip=false]:border-r-0 data-[flip=true]:border-t-0 data-[flip=true]:border-l-0',
      'bottom right':
        'data-[flip=false]:border-b-0 data-[flip=false]:border-r-0 data-[flip=true]:border-t-0 data-[flip=true]:border-l-0',
      'left':
        'data-[flip=false]:border-l-0 data-[flip=false]:border-b-0 data-[flip=true]:border-r-0 data-[flip=true]:border-t-0',
      'left top':
        'data-[flip=false]:border-l-0 data-[flip=false]:border-b-0 data-[flip=true]:border-r-0 data-[flip=true]:border-t-0',
      'left bottom':
        'data-[flip=false]:border-l-0 data-[flip=false]:border-b-0 data-[flip=true]:border-r-0 data-[flip=true]:border-t-0',
      'right':
        'data-[flip=false]:border-r-0 data-[flip=false]:border-t-0 data-[flip=true]:border-l-0 data-[flip=true]:border-b-0',
      'right top':
        'data-[flip=false]:border-r-0 data-[flip=false]:border-t-0 data-[flip=true]:border-l-0 data-[flip=true]:border-b-0',
      'right bottom':
        'data-[flip=false]:border-r-0 data-[flip=false]:border-t-0 data-[flip=true]:border-l-0 data-[flip=true]:border-b-0',
    },
  },
});

const popoverBackdropStyle = tva({
  base: 'absolute left-0 top-0 right-0 bottom-0 web:cursor-default',
});

const popoverCloseButtonStyle = tva({
  base: 'group/popover-close-button z-[1] rounded-sm p-2 data-[focus-visible=true]:bg-accent web:outline-0 web:cursor-pointer data-[hover=true]:bg-accent/50',
});

const popoverContentStyle = tva({
  base: 'bg-popover text-popover-foreground rounded-lg overflow-hidden border border-border dark:border-border/10 shadow-md p-4 w-full max-w-xs web:pointer-events-auto',
});

const popoverHeaderStyle = tva({
  base: 'flex-row justify-between items-center',
});

const popoverBodyStyle = tva({
  base: '',
});

const popoverFooterStyle = tva({
  base: 'flex-row justify-between items-center',
});

type IPopoverProps = React.ComponentProps<typeof UIPopover> &
  VariantProps<typeof popoverStyle> & { className?: string };

type IPopoverArrowProps = React.ComponentProps<typeof UIPopover.Arrow> &
  VariantProps<typeof popoverArrowStyle> & { className?: string };

type IPopoverContentProps = React.ComponentProps<typeof UIPopover.Content> &
  VariantProps<typeof popoverContentStyle> & { className?: string };

type IPopoverHeaderProps = React.ComponentProps<typeof UIPopover.Header> &
  VariantProps<typeof popoverHeaderStyle> & { className?: string };

type IPopoverFooterProps = React.ComponentProps<typeof UIPopover.Footer> &
  VariantProps<typeof popoverFooterStyle> & { className?: string };

type IPopoverBodyProps = React.ComponentProps<typeof UIPopover.Body> &
  VariantProps<typeof popoverBodyStyle> & { className?: string };

type IPopoverBackdropProps = React.ComponentProps<typeof UIPopover.Backdrop> &
  VariantProps<typeof popoverBackdropStyle> & { className?: string };

type IPopoverCloseButtonProps = React.ComponentProps<
  typeof UIPopover.CloseButton
> &
  VariantProps<typeof popoverCloseButtonStyle> & { className?: string };

const Popover: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover>,
  IPopoverProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover>,
  IPopoverProps
>(function Popover({ className, placement = 'bottom', trigger, children, ...props }, ref) {
  return (
    <UIPopover
      ref={ref}
      placement={placement}
      {...props}
      entering={FadeIn.duration(200).withInitialValues({
        opacity: 0,
      })}
      exiting={FadeOut.duration(150)}
      className={popoverStyle({ class: className })}
      context={{ placement }}
      pointerEvents="box-none"
      trigger={trigger}
      children={children}
    />
  );
});

const PopoverContent: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover.Content>,
  IPopoverContentProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover.Content>,
  IPopoverContentProps
>(function PopoverContent({ className, ...props }, ref) {
  return (
    <UIPopover.Content
      ref={ref}
      {...props}
      className={popoverContentStyle({
        class: className,
      })}
      pointerEvents="auto"
    />
  );
});

const PopoverArrow: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover.Arrow>,
  IPopoverArrowProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover.Arrow>,
  IPopoverArrowProps
>(function PopoverArrow({ className, ...props }, ref) {
  const { placement } = useStyleContext(SCOPE);
  return (
    <UIPopover.Arrow
      ref={ref}
      {...props}
      className={popoverArrowStyle({
        class: className,
        placement,
      })}
    />
  );
});

const PopoverBackdrop: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover.Backdrop>,
  IPopoverBackdropProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover.Backdrop>,
  IPopoverBackdropProps
>(function PopoverBackdrop({ className, ...props }, ref) {
  return (
    <UIPopover.Backdrop
      ref={ref}
      entering={FadeIn.duration(100).delay(50)}
      exiting={FadeOut.duration(100)}
      {...props}
      className={popoverBackdropStyle({
        class: className,
      })}
    />
  );
});

const PopoverBody = React.forwardRef<
  React.ComponentRef<typeof UIPopover.Body>,
  IPopoverBodyProps
>(function PopoverBody({ className, ...props }, ref) {
  return (
    <UIPopover.Body
      ref={ref}
      {...props}
      className={popoverBodyStyle({
        class: className,
      })}
    />
  );
});

const PopoverCloseButton: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover.CloseButton>,
  IPopoverCloseButtonProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover.CloseButton>,
  IPopoverCloseButtonProps
>(function PopoverCloseButton({ className, ...props }, ref) {
  return (
    <UIPopover.CloseButton
      ref={ref}
      {...props}
      className={popoverCloseButtonStyle({
        class: className,
      })}
    />
  );
});

const PopoverFooter: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover.Footer>,
  IPopoverFooterProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover.Footer>,
  IPopoverFooterProps
>(function PopoverFooter({ className, ...props }, ref) {
  return (
    <UIPopover.Footer
      ref={ref}
      {...props}
      className={popoverFooterStyle({
        class: className,
      })}
    />
  );
});

const PopoverHeader: ForwardRefComponent<
  React.ComponentRef<typeof UIPopover.Header>,
  IPopoverHeaderProps
> = React.forwardRef<
  React.ComponentRef<typeof UIPopover.Header>,
  IPopoverHeaderProps
>(function PopoverHeader({ className, ...props }, ref) {
  return (
    <UIPopover.Header
      ref={ref}
      {...props}
      className={popoverHeaderStyle({
        class: className,
      })}
    />
  );
});

Popover.displayName = 'Popover';
PopoverArrow.displayName = 'PopoverArrow';
PopoverBackdrop.displayName = 'PopoverBackdrop';
PopoverContent.displayName = 'PopoverContent';
PopoverHeader.displayName = 'PopoverHeader';
PopoverFooter.displayName = 'PopoverFooter';
PopoverBody.displayName = 'PopoverBody';
PopoverCloseButton.displayName = 'PopoverCloseButton';

export {
  Popover,
  PopoverArrow,
  PopoverBackdrop,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverFooter,
  PopoverHeader
};
