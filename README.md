# Equator · Creator marketing website

A React site that walks a brand from creator discovery to campaign pricing. The home page introduces the product, while dedicated pages cover solutions, resources and contact options.

![Equator creator marketing homepage with gradient typography and product tour controls](docs/screenshots/landing.png)

## Explore the interface

| Interaction | Source |
| --- | --- |
| Follow the headline and product introduction | [Hero](src/components/Hero.jsx) |
| Inspect the assumptions behind the example return | [ROI calculator](src/components/ROICalculator.jsx) |
| Compare billing periods and plans | [Pricing page](src/pages/Pricing.jsx) |
| Browse the resource library | [Resources](src/pages/Resources.jsx) |

![Pricing view with the annual billing option and three plans](docs/screenshots/pricing.png)

## Run locally

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Use the URL printed by Vite. Set `VITE_APP_URL` to the destination for the app links. For connected features use the Supabase URL and public client key in [the example configuration](.env.example). All `VITE_` settings are visible in the browser.

The interface uses Tailwind CSS and Framer Motion. Run `npm run build` to generate the static bundle. The [Dockerfile](Dockerfile) and [Caddy configuration](Caddyfile) show how the site is served.
