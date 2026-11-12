import { existsSync, lstatSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const packageRoot = resolve(import.meta.dirname, '..');
const output = join(packageRoot, 'lib');
if (dirname(output) !== packageRoot) {
  throw new Error('Refusing to clean an unexpected NativeKit build path.');
}
const staleModules = [
  'advanced-data', 'advanced-inputs', 'advanced-motion', 'advanced-navigation',
  'advanced-overlays', 'animated-tabs', 'branding', 'breakpoints',
  'button-groups', 'choices', 'consent-model', 'consent', 'controls', 'data',
  'display', 'entrances', 'error-boundary', 'extra-skeletons', 'feedback',
  'form-utils', 'inputs', 'layout', 'link-policy', 'links', 'more-navigation',
  'motion', 'navigation', 'notifications', 'overlays', 'palette-presets',
  'palette-selectors', 'people-management', 'people', 'polish', 'provider',
  'recovery', 'screens', 'sections', 'states', 'surface', 'table-model',
  'templates', 'toast-utils', 'variant-contract', 'welcome', 'widget-layout',
  'widgets',
];
for (const [directory, moduleName] of [
  ...staleModules.map((name) => ['', name]),
  ['theme', 'palette-selectors'],
]) {
  for (const extension of ['.js', '.d.ts']) {
    const file = join(output, directory, moduleName + extension);
    if (!existsSync(file)) continue;
    if (lstatSync(file).isSymbolicLink()) {
      throw new Error(`Refusing to clean symlinked NativeKit artifact: ${file}`);
    }
    rmSync(file);
  }
}
