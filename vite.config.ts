import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // Uygulama kokte degil, bir alt yolda yayinlaniyor (ornegin /ats-test/). Vite'in
    // varsayilani mutlak yol uretir (src="/assets/...") ve o yol site kokune cozulup 404
    // verir. './' ile goreli yol uretilir; yayin sunucusu HTML'e <base href="/<slug>/">
    // enjekte ettigi icin dogru yere cozulur ve slug build'e GOMULMEZ (tek build, her slug).
    base: './',
    plugins: [react(), tailwindcss()],
    css: {
      postcss: {},
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
