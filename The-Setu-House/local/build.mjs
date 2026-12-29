// Rebuild only after editing React components. The supplied bundles run without node_modules.
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';

const root = fileURLToPath(new URL('../', import.meta.url));
await mkdir(resolve(root, 'build'), { recursive: true });
const common = {
  absWorkingDir: root,
  bundle: true,
  jsx: 'automatic',
  minify: true,
  legalComments: 'eof',
  define: { 'process.env.NODE_ENV': '"production"' },
  alias: {
    '@': resolve(root, 'website'),
    'next/navigation': resolve(root, 'local/navigation.tsx'),
    'react': resolve(root, 'node_modules/react'),
    'react-dom': resolve(root, 'node_modules/react-dom'),
  },
  logLevel: 'info'
};
await build({ ...common, entryPoints: ['local/client.tsx'], platform: 'browser',
  target: 'es2020', outfile: 'build/browser.js' });
await build({ ...common, entryPoints: ['local/render.tsx'], platform: 'node',
  target: 'node22', format: 'cjs', outfile: 'build/render.cjs' });
