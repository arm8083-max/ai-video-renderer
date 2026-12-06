import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'out', 'ai-agent-sandbox-breakouts-2026-12-05', 'animatic-frames');
const serveUrl = await bundle({entryPoint: path.join(root, 'src', 'index.tsx')});
const composition = await selectComposition({serveUrl, id: 'AI-Agent-Sandbox-Breakouts', browserExecutable: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe'});
const frames = [90, 900, 1800, 3150, 5100, 6900, 8850, 10500, 12300, 14100, 15900, 17700, 19800, 21600, 23400, 24900, 26100, 26800];
for (let i = 0; i < frames.length; i++) {
  await renderStill({
    composition,
    serveUrl,
    frame: frames[i],
    output: path.join(out, `sample-${String(i + 1).padStart(2, '0')}.jpg`),
    imageFormat: 'jpeg',
    jpegQuality: 90,
    browserExecutable: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe',
  });
  console.log(`${i + 1}/${frames.length}`);
}
