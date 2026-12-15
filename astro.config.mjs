import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://demo.v2.cardetailing.hwaqar.me',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
