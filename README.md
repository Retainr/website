# Retainr Website

Static Astro rebuild of my Webflow's `www.retainr.io` for GitHub Pages.

## Commands

```bash
npm install
npm run dev
npm run build
```

## Pricing

Update the free-forever offer in `src/config/pricing.json`. The pricing page reads the price, included features, upcoming product note, and FAQs from that file.

## Changelog

Public release notes live in `src/data/changelog.ts` and render at `/changelog/`.

After editing the agent workflow, refresh its generated lock file with:

```bash
gh aw compile update-changelog --validate --actionlint --zizmor
```

## Routes

The original Retainr routes are generated from `src/data/pages.ts`. Niche onboarding pages are generated from `src/data/niches.ts` under `/niches/<slug>/` and point to `https://app.retainr.io/signup?niche=<slug>`.
