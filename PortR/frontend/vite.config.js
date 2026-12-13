import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Two build targets share this one frontend:
// - GitHub Pages (default): served from / (custom domain rodv.ca), output in dist/
// - Django runserver (--mode django): served from /static/, output in dist-django/
//   so Django's staticfiles + templates can pick it up directly.
export default defineConfig(({ mode }) => {
  const isDjango = mode === 'django';
  return {
    plugins: [react()],
    base: isDjango ? '/static/' : '/',
    build: {
      outDir: isDjango ? 'dist-django' : 'dist',
    },
  };
});
