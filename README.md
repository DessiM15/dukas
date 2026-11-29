# DUKAS — concept redesign

An unsolicited concept redesign of [dukas.com.gr](https://www.dukas.com.gr/shop/), built to show the house what its
online boutique could be. It is not the official store: checkout is a demonstration and takes no payment.

Product names, prices, sizes, availability and photography were read from the live store in November 2026
(56 styles across Fall 2026, Bridal, Special Order and Special Offers).

## Run it

```bash
npm install
npm run dev
```

## Reviewing the two directions

A small **Review** tab sits on the left edge of every page.

- **Mood** — *Noir* (night throughout) or *Day into night* (the page darkens from ivory to night as you scroll).
  `?mood=noir` or `?mood=dusk` in the address does the same.
- **Homepage** — *The Film* at `/` (full-screen scenes that settle one by one) or *The Monument* at `/monument`
  (one shoe held centre-screen while its details are told).

Remove `<ReviewSwitch />` from `src/app/layout.tsx` before presenting a chosen direction.

## Where things are

- `src/data/catalog.json` — the catalogue, generated from the live store.
- `src/lib/catalog.ts` — collections, product types and helpers.
- `src/components/home/` — the two homepage concepts and the sections they share.
- `src/components/Store.tsx` — bag, currency and mood. Dollar prices use a fixed indicative rate (`EUR_TO_USD`).
- `public/products`, `public/editorial`, `public/story` — Dukas photography.
- `assets/` — the original files supplied for the project.
