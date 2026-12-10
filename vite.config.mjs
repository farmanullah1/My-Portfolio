import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

const jsxInJsPlugin = {
  name: 'jsx-in-js',
  enforce: 'pre',
  async transform(code, id) {
    if (/\/src\/.*\.js$/.test(id)) {
      const result = await transformWithOxc(code, id, {
        lang: 'jsx',
        jsx: {
          runtime: 'automatic',
          development: this.environment?.mode !== 'build',
        },
      });
      return {
        code: result.code,
        map: result.map,
        moduleType: 'js',
      };
    }
  },
};

export default defineConfig({
  base: '/My-Portfolio/',
  plugins: [jsxInJsPlugin, react()],
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
