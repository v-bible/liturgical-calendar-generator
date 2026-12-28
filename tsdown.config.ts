import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    'index': 'src/lib/index.ts',
    'cli': 'src/bin/cli.ts',
    'bash-complete': 'src/bin/bash-complete.ts',
  },
  format: ['esm', 'cjs'],
  platform: 'node',
  // Keeps the `.js`/`.cjs` names that `package.json` points to
  fixedExtension: false,
  dts: true,
  outDir: 'dist',
  sourcemap: true,
  clean: true,
  // `import.meta.url` in the CommonJS output
  shims: true,
})
