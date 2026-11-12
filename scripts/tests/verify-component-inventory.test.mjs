import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

test('README inventory matches public source barrels and package paths', () => {
  execFileSync(process.execPath, ['scripts/verify-component-inventory.mjs'], {
    cwd: root,
    stdio: 'inherit',
  });
});
