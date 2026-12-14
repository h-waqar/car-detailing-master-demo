# Apex Ceramic Studio — Master Car Detailing Template (`preview/demo`)

Live demo: **https://demo.cardetailing.hwaqar.me** (Worker: `demo-cardetailing`)

> **Branch rule:** `preview/demo` (tagged `template-v1`) is the master single-shop detailing template. Always fork new client or demo branches from `preview/demo` (never from `main`, which hosts the `cardetailing.hwaqar.me` category showcase).

## Quick Start

```bash
npm install
npm run dev      # Local dev server
npm run build    # astro check && astro build -> ./dist
npx wrangler deploy
```

Customize all studio data in `src/data/client.ts` and swap images in `src/assets/images/`.
