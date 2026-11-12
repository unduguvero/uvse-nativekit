import type React from 'react';

export type CreatorPart<Instance, Props> =
  React.ForwardRefExoticComponent<
    React.PropsWithoutRef<Props> & React.RefAttributes<Instance>
  >;

export type CreatorComponent<Instance, Props, Parts extends object> =
  CreatorPart<Instance, Props> & Parts;

export type RefComponent<Instance, Props> = React.ComponentType<
  React.PropsWithoutRef<Props> & React.RefAttributes<Instance>
>;

export type ModalCreatorComponent<
  RootInstance,
  RootProps,
  ContentInstance,
  ContentProps,
  CloseButtonInstance,
  CloseButtonProps,
  HeaderInstance,
  HeaderProps,
  FooterInstance,
  FooterProps,
  BodyInstance,
  BodyProps,
  BackdropInstance,
  BackdropProps,
> = CreatorComponent<
  RootInstance,
  RootProps,
  {
    Content: CreatorPart<ContentInstance, ContentProps & { focusScope?: boolean }>;
    CloseButton: CreatorPart<CloseButtonInstance, CloseButtonProps>;
    Header: CreatorPart<HeaderInstance, HeaderProps>;
    Footer: CreatorPart<FooterInstance, FooterProps>;
    Body: CreatorPart<BodyInstance, BodyProps>;
    Backdrop: CreatorPart<BackdropInstance, BackdropProps>;
  }
>;
