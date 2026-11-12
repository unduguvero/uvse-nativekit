/** Pure icon state resolution, independent of React Native and icon vendors.
 * A missing active icon preserves the original icon; callers can still change
 * its accent, stroke weight or fill through their rendering adapter. */
export function resolveStateIcon<T>(
  icon: T,
  activeIcon: T | undefined,
  active: boolean,
): T {
  return active && activeIcon !== undefined ? activeIcon : icon;
}
