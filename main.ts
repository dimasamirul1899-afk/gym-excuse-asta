import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I'm skipping the gym today. I told my trainer I was stuck in traffic, and now he's behind me in the McDonald's drive-thru.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
