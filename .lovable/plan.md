## Recommendation

The cleanest, lowest-footprint option is a **secondary CTA button next to "Shop Now"** in the hero, plus a **dedicated `/skincare` landing page** featuring the bundle photo. This keeps the hero tight (no layout disruption), gives skincare its own focused destination, and lets you reuse the route in the header/footer later if desired.

I'd avoid a full extra hero section or large banner — those eat space and dilute the main "Premium Peptides" message. A pill-style button with a small circular thumbnail of the bundle is enough visual signal.

## What gets built

1. **New asset**: copy uploaded image to `src/assets/skincare-bundle.jpg`.

2. **New page `/skincare`** (`src/pages/Skincare.tsx`):
   - Hero band with the bundle image on one side, short intro copy on the other ("GHK-Cu Skincare Range — clinical-grade peptide skincare").
   - Grid of skincare products pulled from Shopify, filtered by handle/title containing skincare items (face mask, tallow honey balm, serum). Uses existing `useShopifyProducts` + `ShopifyProductCard`.
   - Falls back to "Coming soon" message if no matches.
   - Route registered in `src/App.tsx`.

3. **Hero CTA in `src/pages/Home.tsx`**:
   - Add a third compact button next to "Shop Now" / "View COAs":
     - Small circular thumbnail (40px) of the bundle image + label "Shop Skincare Range" + arrow.
     - Outlined teal style, same height as the other two buttons so the row stays balanced.
   - Links to `/skincare`.

4. **Header link** (optional, minimal): add "Skincare" to the desktop nav between "Shop" and "Research Library", and to the mobile grid. Keeps it discoverable without a tab/megamenu.

## Layout sketch

```
[ Shop Now → ]  [ ◉ Shop Skincare Range → ]  [ ▢ View COAs ]
```

The thumbnail inside the middle button is what makes it feel like a product teaser without needing a banner.

## Technical details

- Skincare product detection: filter `products` where `node.tags` includes `skincare` (case-insensitive) OR handle matches a known list (`ghk-cu-face-mask`, `ghk-cu-tallow-honey-balm`, `ghk-cu-serum-*`). Tag-based is preferred — you can manage it in Shopify the same way as the `preorder` tag.
- Image imported as ES module from `src/assets/` for bundling.
- No new dependencies, no backend changes.

## Open question

Do you want the **Header nav link** included, or keep it hero-only for now to stay minimal?
