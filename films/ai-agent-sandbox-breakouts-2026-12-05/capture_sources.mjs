import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'assets', 'screens');
await fs.mkdir(out, {recursive: true});

const sources = [
  ['openai-o1', 'https://openai.com/index/openai-o1-system-card/'],
  ['openai-hf', 'https://openai.com/index/hugging-face-incident-and-the-road-ahead/'],
  ['huggingface-timeline', 'https://huggingface.co/blog/agent-intrusion-technical-timeline'],
  ['huggingface-home', 'https://huggingface.co/'],
  ['anthropic-incidents', 'https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals'],
  ['anthropic-alignment', 'https://www.anthropic.com/research/alignment-assessment-cybersecurity-incidents'],
  ['anthropic-cyber', 'https://www.anthropic.com/news/disrupting-AI-espionage'],
  ['anthropic-home', 'https://www.anthropic.com/'],
  ['jfrog-artifactory', 'https://jfrog.com/artifactory/'],
  ['irregular-home', 'https://irregular.com/'],
  ['openai-home', 'https://openai.com/'],
  ['hf-security', 'https://huggingface.co/security'],
  ['github-openai', 'https://github.com/openai'],
  ['github-anthropic', 'https://github.com/anthropics'],
  ['github-huggingface', 'https://github.com/huggingface'],
  ['github-jfrog', 'https://github.com/jfrog'],
  ['hf-hub-security', 'https://huggingface.co/docs/hub/security'],
  ['anthropic-company', 'https://www.anthropic.com/company'],
];

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe',
});
const context = await browser.newContext({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
for (const [slug, url] of sources) {
  const page = await context.newPage();
  try {
    await page.goto(url, {waitUntil: 'domcontentloaded', timeout: 45000});
    await page.waitForTimeout(3000);
    for (const name of [/accept all/i, /accept/i, /allow all/i]) {
      const button = page.getByRole('button', {name}).first();
      if (await button.isVisible().catch(() => false)) {
        await button.click().catch(() => {});
        break;
      }
    }
    await page.evaluate(() => {
      for (const el of document.querySelectorAll('[aria-label*="cookie" i], [class*="cookie" i], [id*="cookie" i]')) {
        if (el instanceof HTMLElement) el.style.display = 'none';
      }
    });
    const height = await page.evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));
    const maxY = Math.max(0, height - 1080);
    const ys = [0, .22, .45, .68, .9].map(v => Math.round(maxY * v));
    for (let i = 0; i < ys.length; i++) {
      await page.evaluate(y => window.scrollTo({top: y, behavior: 'instant'}), ys[i]);
      await page.waitForTimeout(500);
      await page.screenshot({path: path.join(out, `${slug}-${String(i + 1).padStart(2, '0')}.png`)});
    }
    console.log(`OK ${slug} ${height}`);
  } catch (err) {
    console.error(`FAIL ${slug}: ${err.message}`);
  } finally {
    await page.close();
  }
}
await browser.close();
