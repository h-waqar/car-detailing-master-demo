# Car Detailing Niche Showcase (`cardetailing.hwaqar.me`)

This `main` branch hosts the static **Car Detailing Category Showcase** at **https://cardetailing.hwaqar.me** (Worker: `cardetailing` — static only, no `/admin`, no `/config`, no D1).

Each individual car detailing project lives on its **own dedicated Git branch** bound to its **own Cloudflare Worker, custom domain, and backend settings**.

## Branch-Per-Project Matrix

| Branch | Cloudflare Worker | Live Hostname | Role |
| :--- | :--- | :--- | :--- |
| `main` | `cardetailing` | `cardetailing.hwaqar.me` | Category Showcase (static only — no `/admin` or `/config`) |
| `preview/demo` (`template-v1`) | `demo-cardetailing` | `demo.cardetailing.hwaqar.me` | Apex Ceramic Studio (**Master single-shop template**) |
| `preview/g-werkz` | `g-werkz-detail` | `g-werkz.cardetailing.hwaqar.me` | G-WERKZ DETAIL (Carrollton, TX) |
| `preview/detail-doctor` | `detail-doctor` | `detail-doctor.cardetailing.hwaqar.me` | Detail Doctor (Plano, TX) |
| `preview/dgn-garage` | `dgn-garage` | `dgn-garage.cardetailing.hwaqar.me` | DGN Garage (Garland, TX) |

## Starting a New Car Detailing Project

> **Important:** Fork new client/demo projects from `preview/demo` (or tag `template-v1`), **never from `main`**.

```bash
git worktree add ../detail-newshop -b preview/newshop template-v1
```

## Adding a New Live Demo to This Showcase (`main`)

1. Drop a crisp `.webp` thumbnail in `src/assets/showcase/<slug>.webp`.
2. Add one typed entry to `projects` in `src/data/projects.ts`.
3. Open a PR to `main`, merge, and run `npm run deploy` (guarded by `scripts/deploy-guard.mjs`).
