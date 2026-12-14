import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://detail-doctor.cardetailing.hwaqar.me',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
