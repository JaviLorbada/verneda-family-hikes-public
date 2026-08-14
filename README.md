# Verneda Family Hikes

A Spanish-first, English-friendly family guide for exploring Val d’Aran from Camping Verneda. It brings the routes, nearby essentials and child-friendly backup plans into one practical place, with enough detail to choose a day without turning the guide into a spreadsheet.

Public demo: [verneda.javilorbada.com](https://verneda.javilorbada.com/)

## What is included

- **Map and nearby places** — hikes, routes from camp, family activities, restaurants, supermarkets and mountain peaks shown in context around Verneda.
- **Hikes and Top 6** — 18 family-oriented routes plus six first choices, with distance, elevation gain, walking time, driving time, start and finish points, lift or taxi options and useful route links.
- **Near-camp walks** — five short walks or runs that leave from the campsite for easy mornings, spare-energy adventures or low-key afternoons.
- **Morning runs** — seven mostly trail-based routes of roughly 6–12 km that start and finish at the campsite.
- **Family activities** — animal encounters, kayaking, rainy-day ideas and other plans for days away from the hiking boots.
- **Trail Quest** — 18 route-specific maze games with discoveries, tools, checkpoints, touch and swipe controls and three difficulty levels for young explorers.
- **Weather** — a keyless Open-Meteo forecast for Camping Verneda, with three days and useful walking-hour detail.
- **Sources** — official access information, route references, activity links, map data, weather attribution and image credits collected in one place.
- **English and Spanish** — Spanish is the default and the shared language selector switches the full guide to English.

## Local setup

The project requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

## Validation

```bash
npm test
npm run lint
npm run build
```

## Publishing

The public demo is published through OpenAI Sites, but publishing is managed separately from this repository. Pushing source changes does not automatically publish or update the website, and the private Sites deployment binding is intentionally not included here.

## Licensing

- Application software source, tests, build scripts and configuration use the [MIT licence](./LICENSE).
- Except where individually noted, original guide copy and the original project illustrations covered by [CONTENT_LICENSE.md](./CONTENT_LICENSE.md) use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) to the extent copyright and related rights apply.
- The project logo, `public/favicon.svg` and visual brand identifiers remain reserved and are excluded from the CC BY 4.0 grant.
- Third-party photographs retain their own CC0 or CC BY-SA terms. Every bundled asset, its source and required attribution are recorded in [ASSET_PROVENANCE.md](./ASSET_PROVENANCE.md); the 17 generated illustrations and their exact generation records are documented in [IMAGEGEN_ASSETS.md](./IMAGEGEN_ASSETS.md).

This repository was created from a fresh, reviewed snapshot and does not include the private project history. The release boundary and export rules are documented in [PUBLIC_RELEASE_PLAN.md](./PUBLIC_RELEASE_PLAN.md).

## Before heading into the mountains

Conditions and access can change quickly. Check the latest weather, road and trail access, parking restrictions, taxi and lift operations, and general mountain conditions before setting out.
