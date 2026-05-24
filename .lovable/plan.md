## Goal

Retire the standalone `/certificate-of-analysis` page and move every COA (existing + the new Janoshik tests) onto the matching product detail page, so customers see purity and heavy metals data right where they buy.

## What changes

### 1. New COA data layer

Create `src/data/coas.ts` — a single source of truth that maps each Shopify product **handle** to its list of COAs.

```ts
// shape
type COA = {
  type: "purity" | "heavy-metals";
  packSize: string;          // "10mg", "20mg", etc.
  purity?: string;           // "99.765%" (purity tests only)
  janoshikUrl: string;       // verifiable external link
  image?: string;            // /images/coa/<file>.png (when we have a local screenshot)
};

export const productCOAs: Record<string, COA[]> = {
  "bpc-157":      [{ type: "purity", packSize: "10mg", purity: "...", janoshikUrl: "...", image: "/images/coa/bpc-157-10mg.png" }],
  "retatrutide":  [
    { type: "purity",       packSize: "10mg", purity: "99.665%", ... },
    { type: "purity",       packSize: "20mg", purity: "99.888%", ... },
    { type: "heavy-metals", packSize: "10mg", janoshikUrl: ".../147118-Reta10..." },
  ],
  // ...all 22 existing + 20 new
};
```

Mapping for the new Janoshik tests (need to confirm Shopify handles for items marked **NEW PRODUCT?**):

```text
HEAVY METALS (3):
  147118 Reta10   → retatrutide (10mg)
  147120 Tirz10   → tirzepatide (10mg)
  147122 Sema20   → semaglutide (20mg)

PURITY (20):
  147125 Bpc10        → bpc-157
  147128 DSIP10       → dsip            (NEW PRODUCT?)
  147129 Epi10        → epitalon        (NEW PRODUCT?)
  147132 Ghrp6_10     → ghrp-6          (NEW PRODUCT?)
  147134 Ipa10        → ipamorelin
  147137 MT2          → melanotan-ii
  147138 Mots10       → mots-c (10mg)
  147139 Mots40       → mots-c (40mg)
  147140 Pt141_10     → pt-141          (NEW PRODUCT?)
  147141 Selank10     → selank          (NEW PRODUCT?)
  147142 Semax10      → semax           (NEW PRODUCT?)
  147145 Tb500_10     → tb-500
  147131 Ghk100       → ghk-cu
  147144 Tesa_10      → tesamorelin
  147126 Cjcipa10     → cjc-1295 + ipamorelin blend (NEW?)
  147127 Cjcno_dac10  → cjc-1295-no-dac
  147123 AHK50        → ahk-cu          (NEW PRODUCT?)
```

### 2. New `<ProductCOAs />` component on the product page

Inserted into `ProductDetail.tsx` as a new accordion item ("Certificate of Analysis") right next to "Description". For the active product handle it renders:

- A tab / segmented switch: **Purity** | **Heavy Metals** (only shows tabs that have data)
- For each COA: the image (clickable lightbox, same UX as the current COA page), the pack size, purity %, and a "Verify on Janoshik" external link
- If no COA exists for that handle yet: small muted note "COA coming soon" + contact link

Lightbox is reused/extracted from `CertificateOfAnalysis.tsx` into `src/components/COALightbox.tsx` so both the new accordion (and any future use) share it.

### 3. Remove the COA page everywhere

- Delete `src/pages/CertificateOfAnalysis.tsx`
- Remove its route + import from `src/App.tsx`
- Remove the link from `src/components/layout/Header.tsx` (desktop nav line 55 + mobile grid line 118)
- Remove the link from `src/components/layout/Footer.tsx` (line 29)
- Remove the 3 links/CTAs in `src/pages/Home.tsx` (lines 82, 199, 254) — replace each with either a link to `/shop` or just drop the CTA, depending on context. I'll keep the surrounding "third-party verified" copy intact.

### 4. SEO / 301

Add a fallback inside `NotFound.tsx` (or a dedicated redirect route) so `/certificate-of-analysis` → `/shop`, preserving any inbound links/bookmarks.

## Open question I need answered before building

The 23 **new** Janoshik tests are URLs only — I don't have image files for them. Two options:

- **(A) Link-only for now**: each new COA shows the "Verify on Janoshik" button (opens janoshik.com in a new tab) with no embedded screenshot. Fast, ships today. You upload screenshots later and I drop them into `/public/images/coa/` + the data file.
- **(B) You upload screenshots first**: same flow as the existing 22 COAs (PNG in `/public/images/coa/`). Looks more premium but blocks shipping until images arrive.

Also need confirmation on the **NEW PRODUCT?** handles above — if DSIP, Epitalon, GHRP-6, PT-141, Selank, Semax, AHK-Cu, and the CJC+Ipa blend aren't live in Shopify yet, those COAs will have nowhere to attach.

## Files touched

- **new**: `src/data/coas.ts`, `src/components/ProductCOAs.tsx`, `src/components/COALightbox.tsx`
- **edit**: `src/pages/ProductDetail.tsx`, `src/App.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `src/pages/Home.tsx`
- **delete**: `src/pages/CertificateOfAnalysis.tsx`
