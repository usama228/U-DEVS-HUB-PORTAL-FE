import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Use the modern Sass API (removes the "legacy JS API" warning)
        api: 'modern-compiler',
        // Hide deprecation warnings coming from the template / Bootstrap SCSS.
        // They are only warnings: the CSS still compiles correctly.
        quietDeps: true,
        silenceDeprecations: [
          'legacy-js-api',
          'import',
          'global-builtin',
          'color-functions',
          'mixed-decls',
          'abs-percent',
          'function-units',
          'slash-div',
        ],
      },
    },
  },
})
