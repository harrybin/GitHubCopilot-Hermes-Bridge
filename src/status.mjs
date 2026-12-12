import { readFile } from 'node:fs/promises';
import { isConfiguredRootId, status } from './policy.mjs';

const path = process.argv[2];
const rootId = process.argv[3];
if (!path || process.argv.length < 3 || process.argv.length > 4) {
  console.error('Usage: npm run status -- <config.json> [root-id]');
  process.exitCode = 1;
} else {
  try {
    const config = JSON.parse(await readFile(path, 'utf8'));
    const result = status(config);
    if (rootId !== undefined) result.configuredRootId = isConfiguredRootId(config, rootId);
    console.log(JSON.stringify(result));
  } catch {
    console.error('Cannot read or validate configuration; forwarding remains disabled.');
    process.exitCode = 1;
  }
}
