import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'docs/third-person';
const title = 'Tales-of-the-Blaue-Adria-3D.html';
const asset = name => readFileSync(join(root,'assets',name),'utf8');
const html = readFileSync(join(root, 'index.html'), 'utf8')
  .replace(/<script type="module" crossorigin src="[^"]+\/assets\/([^/"]+\.js)"><\/script>/,
    (_, file) => '<script type="module">' + asset(file).replaceAll('</script','<\\/script') + '</script>')
  .replace(/<link rel="stylesheet" crossorigin href="[^"]+\/assets\/([^/"]+\.css)">/,
    (_, file) => '<style>' + asset(file) + '</style>');
if (html.includes('crossorigin') || !html.includes('<style>') || !html.includes('<script type="module">')) {
  throw new Error('Unexpected game assets. Check the HTML before distributing it.');
}
mkdirSync('dist', { recursive: true });
writeFileSync(join('dist',title),html);
console.log('Offline game built at dist/' + title);
