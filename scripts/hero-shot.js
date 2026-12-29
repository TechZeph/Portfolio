// Capture a hero-only screenshot of a landing page (nav + first section.hero).
//
//   node scripts/hero-shot.js https://example.com out.png [selector]
//
// Needs playwright-core + a Chromium build. Point at them with env vars if they
// are not resolvable from the repo:
//   PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core
//   CHROME_PATH=/path/to/chrome
//
// Output is a 1280px-wide PNG at top of page down to the bottom of the hero.
// Downscale to 1000px wide WebP afterwards:
//   python3 -c "from PIL import Image; im=Image.open('out.png'); \
//     im.resize((1000, round(im.height*1000/im.width)), Image.LANCZOS) \
//       .save('assets/site.webp', 'WEBP', quality=84, method=6)"
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');

const SELECTOR = 'section.hero, .hero, header#top, main > section:first-of-type';

(async () => {
  const [url, out, selArg] = process.argv.slice(2);
  if (!url || !out) {
    console.error('usage: node scripts/hero-shot.js <url> <out.png> [selector]');
    process.exit(1);
  }
  const selector = selArg || SELECTOR;
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: true,
    args: ['--hide-scrollbars'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  // Back to the top so scroll-triggered / sticky nav states are in their initial position.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const info = await page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: r.top + window.scrollY, height: r.height };
  }, selector);
  if (!info) {
    console.error('hero not found for selector:', selector);
    await browser.close();
    process.exit(2);
  }
  console.log(`${url} hero box:`, JSON.stringify(info));
  await page.screenshot({
    path: out,
    clip: { x: 0, y: 0, width: 1280, height: Math.round(info.top + info.height) },
  });
  await browser.close();
})();
