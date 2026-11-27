# NusaStats — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539/ASEP9929/best-national-statistics-site-01/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539/ASEP9929/best-national-statistics-site-01/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An entry for the [make.fun bounty “Make the best national statistics site”](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

NusaStats is a national statistics site for **Indonesia**, built from real
figures checked live against their sources on **27 November 2026**. Every
number on the site names its source and the year it describes — nothing is
modelled, forecast or estimated by this site.

## What it covers

- **Overview** — eight headline indicators at a glance, GDP growth and
  population charts, the latest releases, and a searchable table of every
  indicator on the site (36 figures), plus a downloadable CSV of the data.
- **People** — population 2020–2024, age shares, median age, fertility,
  urban share, density and the largest province.
- **Economy** — real GDP growth, nominal GDP, exports, imports and the trade
  balance, 2021–2025.
- **Prices** — consumer price inflation 2021–2025 against Bank Indonesia’s
  2.5% ± 1 point target.
- **Jobs** — open unemployment 2021–2025, people in work, informal work and
  typical pay.
- **Living standards** — Human Development Index, life expectancy, schooling,
  poverty and inequality.
- **Sources & method** — where every number comes from, and how the site
  handles the places where sources disagree.

## The figures, in brief

| Indicator | Value | Year | Source |
| --- | --- | --- | --- |
| Population | 281.6 million | 2024 | BPS — Statistics Indonesia |
| Real GDP growth | 5.03% | 2024 | BPS — Statistics Indonesia |
| Nominal GDP | Rp22,138.96 trillion | 2024 | BPS — Statistics Indonesia |
| GDP per capita | Rp78.62 million (US$4,960) | 2024 | BPS — Statistics Indonesia |
| Inflation | 1.57% | 2024 | BPS — Statistics Indonesia |
| Unemployment | 4.9% | Aug 2024 | BPS — Statistics Indonesia |
| Poverty rate | 8.57% | Sep 2024 | BPS — Statistics Indonesia |
| Human Development Index | 75.02 | 2024 | BPS — Statistics Indonesia |
| Life expectancy | 74.15 years | 2024 | BPS — Statistics Indonesia |

## How it is built

- Static files under `app/` — no build step, no network request, no
  framework. The charts are small hand-written SVG builders in
  `app/charts.js`; the data lives in `app/data.js`; the pages are hash
  routes in `app/views.js` wired by `app/main.js`.
- `main.ts` (Node 22, standard library only) copies `app/` and
  `screenshots/` to `/output` and writes `/output/dossier.json` with
  `buildDossier` from `vendor/makefun-frontend.ts` (the kit’s copy,
  unchanged).
- `node serve.ts` serves `app/` locally on http://localhost:8080.
- Screenshots in `screenshots/` are real renders of the site in headless
  Chromium: the overview (desktop), the economy page (desktop) and the
  living-standards page (phone, 390 × 844).

## Run it

```sh
node serve.ts            # open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in
```

## License

MIT — see [LICENSE](LICENSE). NusaStats is an independent site, not
affiliated with BPS — Statistics Indonesia, the United Nations, the World
Bank or Bank Indonesia, and it copies no other site’s brand, text or images.
