# Car Detailing Niche Showcase (`cardetailing.hwaqar.me`)

This `main` branch hosts the static **Car Detailing Category Showcase** at **https://cardetailing.hwaqar.me** (Worker: `cardetailing` — static only, no `/admin`, no `/config`, no D1).

Each individual car detailing project (both v2 redesigns and untouched v1 originals) lives on its **own dedicated Git branch** bound to its **own Cloudflare Worker and custom subdomain**.

## Branch-Per-Project Matrix

| Edition | Branch | Cloudflare Worker | Live Hostname | Role |
| :--- | :--- | :--- | :--- | :--- |
| Index | `main` | `cardetailing` | `cardetailing.hwaqar.me` | Category Showcase (static index of all v2 + v1 sites) |
| v2 | `preview/demo-v2` | `demo-cardetailing-v2` | `demo.v2.cardetailing.hwaqar.me` | Apex Ceramic Studio v2 — Editorial Gallery Light (Austin, TX) |
| v2 | `preview/detail-doctor-v2` | `detail-doctor-v2` | `detail-doctor.v2.cardetailing.hwaqar.me` | Detail Doctor v2 — Clinical Daylight Lab (Plano, TX) |
| v2 | `preview/g-werkz-v2` | `g-werkz-detail-v2` | `g-werkz.v2.cardetailing.hwaqar.me` | G-WERKZ DETAIL v2 — Founder Workshop Slate (Carrollton, TX) |
| v2 | `preview/dgn-garage-v2` | `dgn-garage-v2` | `dgn-garage.v2.cardetailing.hwaqar.me` | DGN Garage v2 — Carbon + Concrete Paddock (Garland, TX) |
| v1 | `preview/demo` (`template-v1`) | `demo-cardetailing` | `demo.cardetailing.hwaqar.me` | Apex Ceramic Studio v1 (Relocated flagship demo) |
| v1 | `preview/detail-doctor` | `detail-doctor` | `detail-doctor.cardetailing.hwaqar.me` | Detail Doctor v1 (Plano, TX) |
| v1 | `preview/g-werkz` | `g-werkz-detail` | `g-werkz.cardetailing.hwaqar.me` | G-WERKZ DETAIL v1 (Carrollton, TX) |
| v1 | `preview/dgn-garage` | `dgn-garage` | `dgn-garage.cardetailing.hwaqar.me` | DGN Garage v1 (Garland, TX) |

## Starting a New Car Detailing Project

> **Important:** Fork new client/demo projects from a shop branch (`preview/demo-v2`, `preview/demo`, or tag `template-v1`), **never from `main`**.

```bash
git worktree add ../detail-newshop -b preview/newshop preview/demo-v2
```

## Adding a New Live Demo to This Showcase (`main`)

1. Drop a crisp `.webp` hero capture in `src/assets/showcase/<slug>.webp`.
2. Add one typed entry to `v2Projects` or `v1Projects` in `src/data/projects.ts`.
3. Register the branch-to-worker mapping in `scripts/deploy-guard.mjs`.
4. Open a PR to `main`, merge, and run `npm run deploy`.
