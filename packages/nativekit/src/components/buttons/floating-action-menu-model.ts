import type { ReactNode } from "react";

export interface FloatingActionMenuAction {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
  onPress: () => void;
}

export function activateFloatingAction(
  action: FloatingActionMenuAction,
  closeMenu: () => void,
): boolean {
  if (action.disabled) return false;
  closeMenu();
  action.onPress();
  return true;
}
