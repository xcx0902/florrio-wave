import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';
import { defaultNative, root } from './host.mjs';
import { flowerFacesCase } from './protocol-effects.mjs';

const { values } = parseArgs({ options: {
  snapshot: { type: 'string', default: process.env.WAVE_SNAPSHOT ?? path.join(root, 'reference/20221030') },
  'native-dir': { type: 'string', default: process.env.WAVE_NATIVE_DIR ?? defaultNative },
  'output-dir': { type: 'string', default: path.join(root, 'reports/wave/flower-faces') },
  browser: { type: 'string', default: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' },
} });
const output = path.resolve(values['output-dir']);
await mkdir(output, { recursive: true });
const report = { cases: {} };
const browser = await chromium.launch({ headless: true, executablePath: values.browser });
try {
  await flowerFacesCase({ browser, snapshot: values.snapshot, nativeDir: values['native-dir'], output, report });
  console.log('Original flower attack/defend/release, simultaneous buttons and four gaze directions passed');
} finally {
  await writeFile(path.join(output, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  await browser.close();
}
