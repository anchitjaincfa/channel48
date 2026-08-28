# Open Graph image — spec (not generated)

`app/layout.tsx`'s `openGraph` and `twitter` metadata blocks do not currently
reference an `images` field, so there is nothing broken to fix — Next just
won't render a card image until one is added. This file documents what a real
one should contain so a human can produce it in a design tool (Figma, Canva,
etc.) later. This repo cannot generate raster images.

## Spec

- **Dimensions:** 1200×630px (standard OG size), PNG or JPG, under ~1MB.
- **Background:** ink-950 (`#0a0a0f`-ish dark, matching the site's dark
  surface) or the brand-100 → transparent radial gradient used in the hero
  section — pick one, don't mix.
- **Left-aligned lockup:** the same rounded-square "48" badge used in
  `components/site-header.tsx` (brand-600 `#4f46e5` background, white "48",
  ~120px square) next to "Channel48" in bold sans-serif, ~64px.
- **Headline (below or beside the lockup):** "Free Shopify B2B Readiness
  Audit" — large, high-contrast, ~56–64px.
- **Subhead (smaller, muted):** "48-hour setup sprint for company accounts,
  payment terms, catalogs & tax" — one line, ~28–32px.
- **Optional accent:** a small readiness-score ring or percentage badge
  (echoing the audit results UI) in the accent-500 color, to hint at the
  product without needing a full screenshot.
- **Safe margins:** keep all text at least 60px from every edge — some
  platforms crop OG images to a wider aspect ratio.

## Once generated

1. Save as `public/og-image.png` (1200×630).
2. Add to `app/layout.tsx`:
   - `openGraph.images: [{ url: "/og-image.png", width: 1200, height: 630 }]`
   - `twitter.images: ["/og-image.png"]`
3. Delete this file.
