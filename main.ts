

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  console.log(basename(path), writeFileSync(path.split('in').join('out'), readFileSync(path)
    .map((line) => line^32&32/(58-line^32&32-line))));
}

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path'