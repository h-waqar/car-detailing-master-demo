import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://detail-doctor.v3.cardetailing.hwaqar.me',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
