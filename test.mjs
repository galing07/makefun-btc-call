import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const outDir = mkdtempSync(join(tmpdir(), 'btc-call-'));
execFileSync(process.execPath, ['main.ts'], {
  cwd: new URL('.', import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
  stdio: 'inherit',
});
const text = readFileSync(join(outDir, 'entry.txt'), 'utf8').replace(/\n$/, '');
const checks = [
  ['1 to 280 characters', [...text].length >= 1 && [...text].length <= 280],
  ['one exact price', (text.match(/\$/g) ?? []).length === 1],
  ['has reasoning sentence', text.includes(':')],
];
let failed = false;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed = true;
}
console.log(`${[...text].length} characters: ${text}`);
if (failed) process.exit(1);
