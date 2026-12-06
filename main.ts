// One number, one reason: no ranges, no hedging.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const call = 'BTC closes at $47,250 tomorrow: the capitulation low held, spot buyers reclaimed the breakdown shelf, and short covering into the weekend close carries the relief rally one leg higher.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${call}\n`, 'utf8');
