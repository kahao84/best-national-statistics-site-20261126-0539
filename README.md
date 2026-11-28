[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/kahao84/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/kahao84/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Kira — Malaysia in Numbers

A national statistics site for Malaysia, built for make.fun's `best-national-statistics-site-20261126-0539` bounty. Pure static files, zero network requests, desktop and phone layouts, hand-drawn SVG charts — and every figure is a real published number from the Department of Statistics Malaysia (DOSM).

## What it shows

- **Overview** — six headline indicators for 2024 (population 34.1m, GDP RM1.93t, GNI per capita RM54,793, inflation 1.8%, unemployment 3.2%, trade surplus RM139.1b), a GDP-growth chart with a working year-range toggle, trade facts and the latest DOSM releases.
- **Population** — population 2019–2024 as a line chart, switchable to annual growth; citizens by ethnic group as a donut; the six most populous states.
- **Economy** — one chart, three indicators: GDP growth, nominal GDP value, and GDP by sector (Services 59.5%, Manufacturing 23.0%…), plus GDP per capita by state.
- **Prices & jobs** — CPI inflation and unemployment, 2019–2024, switchable; median household income RM6,338 (2022) and poverty 5.1% (2024).
- **Trade** — exports vs imports 2021–2024 as grouped bars, and the trade facts: record RM2.88 trillion total trade, China the largest partner for a 16th year, ASEAN 26.5% of trade.
- **States** — pick any of the 16 states and federal territories for its detail card, or sort the full table by population, growth, density, sex ratio or median age.
- **Sources & methods** — the DOSM release behind every number, and how to read them.

Every control works: navigation, search (try "inflation", "Selangor" or "trade"), chart toggles, the state picker and sortable table headers. Nothing is a placeholder.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in desktop Chrome, and at a phone size too. No build step, no dependencies, no network.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `vendor/makefun-frontend.ts`.

## Data sources

Department of Statistics Malaysia (DOSM): Current Population Estimates 2024; Gross Domestic Product 2024; GDP by State 2024; Consumer Price Index 2024; Labour Force Survey; External Trade Statistics 2024; Household Income & Expenditure Survey 2022; My Local Stats 2024. Full list on the site's Sources & methods page. This site is an independent presentation of public statistics and is not affiliated with DOSM or the Government of Malaysia.

## License

MIT — see LICENSE.
