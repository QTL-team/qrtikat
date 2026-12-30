import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// `npm run build` makes a normal site in dist/. `npm run build -- --mode single` makes one self-contained HTML file.
export default defineConfig(({ mode }) => ({ base: './', plugins: mode === 'single' ? [viteSingleFile()] : [], build: { outDir: mode === 'single' ? 'dist-single' : 'dist' } }));
