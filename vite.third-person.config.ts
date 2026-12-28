import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'include-font-licenses',
    transformIndexHtml(html) {
      const notices = ['dm-sans','fraunces'].map(name =>
        readFileSync(resolve('node_modules/@fontsource-variable', name, 'LICENSE'), 'utf8'));
      return html.replace('</head>', '<!--' + notices.join('\n').replace(/[ \t]+$/gm, '').replaceAll('--', '  ') + '-->\n  </head>');
    },
  }],
  root: 'third-person',
  base: '/Tales-of-the-blaue-Adria-/third-person/',
  publicDir: false,
  server: {
    fs: { allow: [resolve(process.cwd())] },
  },
  build: {
    outDir: '../docs/third-person',
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: false,
    assetsDir: 'assets',
  },
});
