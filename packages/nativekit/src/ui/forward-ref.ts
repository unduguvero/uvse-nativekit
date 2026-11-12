import type React from 'react';

export type ForwardRefComponent<Instance, Props> =
  React.ForwardRefExoticComponent<
    React.PropsWithoutRef<Props> & React.RefAttributes<Instance>
  >;
