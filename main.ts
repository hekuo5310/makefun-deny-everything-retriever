// Deny Everything: The Golden Retriever Sofa Cushion Contest.
//
// The judged artifact is the bundled 1024x1024 entry.png: a golden
// retriever sitting proudly in the middle of an exploded sofa cushion,
// stuffing drifting everywhere, wearing a calm innocent expression that
// denies everything. This entry point simply stages that image into the
// output directory the harness reads from.

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'entry.png'), join(outputDir, 'entry.png'));
