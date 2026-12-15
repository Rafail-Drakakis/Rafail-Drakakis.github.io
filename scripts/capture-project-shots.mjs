import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../public/images/projects');
const tmpDir = '/tmp/project-shots';

const targets = [
  { slug: 'reviews-classifier', url: 'https://github.com/Rafail-Drakakis/Reviews-classifier' },
  { slug: 'alpha-compiler', url: 'https://github.com/Rafail-Drakakis/Alpha-compiler' },
  { slug: 'linux-security-suite', url: 'https://github.com/Rafail-Drakakis/linux-security-suite' },
  { slug: 'microtcp', url: 'https://github.com/Rafail-Drakakis/microTCP' },
  { slug: 'media-server', url: 'https://github.com/Rafail-Drakakis/Media-server' },
  { slug: 'coins-collection', url: 'https://github.com/Rafail-Drakakis/Coins-collection' },
  { slug: 'linux-shell', url: 'https://github.com/Rafail-Drakakis/linux-shell' },
  { slug: 'media-downloader', url: 'https://github.com/Rafail-Drakakis/Media-downloader' },
  // local-first preferred for these:
  { slug: 'event-management-system', url: 'https://github.com/Rafail-Drakakis/Event-management-system', preferLocal: true },
  { slug: 'midus-ordinal-analysis', url: 'https://github.com/Rafail-Drakakis/MIDUS-Ordinal-Analysis', preferLocal: true },
];

await mkdir(outDir, { recursive: true });
await mkdir(tmpDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1,
});

for (const target of targets) {
  if (target.preferLocal) {
    console.log(`skip browser for ${target.slug} (local asset)`);
    continue;
  }
  const page = await context.newPage();
  try {
    await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1500);
    // dismiss cookie banners if present
    for (const label of ['Accept', 'Accept all', 'Got it']) {
      const btn = page.getByRole('button', { name: label });
      if (await btn.count()) {
        await btn.first().click({ timeout: 1000 }).catch(() => {});
      }
    }
    const pngPath = path.join(tmpDir, `${target.slug}.png`);
    await page.screenshot({ path: pngPath, type: 'png' });
    console.log('captured', target.slug);
  } catch (err) {
    console.error('failed', target.slug, err.message);
  } finally {
    await page.close();
  }
}

await browser.close();
console.log('done capturing');
