// Chromium for all browser scripts: the one that belongs to the installed Playwright, or, where that one
// was never downloaded (Claude's cloud environment), the one that is already on the machine.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

export async function launch() {
  try { return await chromium.launch(); } catch (e) {
    const executablePath = path.join(process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers', 'chromium');
    if (!/Executable doesn't exist/.test(e.message) || !fs.existsSync(executablePath)) throw e;
    console.log(`Using ${executablePath}`);
    return chromium.launch({ executablePath });
  }
}
