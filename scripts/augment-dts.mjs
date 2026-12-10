// Loads src/augment.ts (`editor.<Api>` in GrapesJS's Editor type) from the npm types entry.
import { appendFileSync, existsSync, readFileSync } from 'node:fs';

const entry = 'dist/index.d.ts';
const line = "import './augment';";
if (existsSync(entry) && existsSync('dist/augment.d.ts') && !readFileSync(entry, 'utf8').includes(line)) appendFileSync(entry, `\n${line}\n`);
