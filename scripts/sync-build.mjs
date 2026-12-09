import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');

const htmlFiles = ['index.html', 'blocks.html', 'google-executives.html'];
for (const file of htmlFiles) {
  const src = path.join(docsDir, file);
  const dst = path.join(rootDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log(`Synced ${file} -> root`);
  }
}

const docsAppAssets = path.join(docsDir, 'app-assets');
const rootAppAssets = path.join(rootDir, 'app-assets');
if (fs.existsSync(docsAppAssets)) {
  fs.rmSync(rootAppAssets, { recursive: true, force: true });
  fs.cpSync(docsAppAssets, rootAppAssets, { recursive: true });
  console.log('Synced app-assets/ -> root');
}
