// Certificate of Analysis data, keyed by Shopify product handle.
// Each entry includes a screenshot of the Janoshik test report and a verification URL.

export type COA = {
  type: "purity" | "heavy-metals";
  packSize: string;
  purity?: string;
  janoshikUrl: string;
  image?: string; // /images/coa/<file>.png
};

export const productCOAs: Record<string, COA[]> = {
  "bpc-157": [
    { type: "purity", packSize: "10mg", purity: "99.822%", janoshikUrl: "https://verify.janoshik.com/tests/147125-Bpc10_BMR1252X2LN9", image: "/images/coa/bpc-157-10mg.png" },
  ],
  "tb-500": [
    { type: "purity", packSize: "10mg", purity: "99.598%", janoshikUrl: "https://verify.janoshik.com/tests/147145-Tb500_10_2MM4HKHJVK7K", image: "/images/coa/tb-500-10mg.png" },
  ],
  "semaglutide": [
    { type: "purity", packSize: "20mg", purity: "99.677%", janoshikUrl: "https://verify.janoshik.com/tests/147121-Sema20_UH7YHE2T1TYH", image: "/images/coa/semaglutide-20mg-purity.png" },
    { type: "heavy-metals", packSize: "20mg", janoshikUrl: "https://verify.janoshik.com/tests/147122-Sema20_I4YWTX5DNDGN", image: "/images/coa/semaglutide-20mg.png" },
  ],
  "tirzepatide": [
    { type: "purity", packSize: "10mg", purity: "99.725%", janoshikUrl: "https://verify.janoshik.com/tests/147119-Tirz10_JKKIVLTPBKDX", image: "/images/coa/tirzepatide-10mg-purity.png" },
    { type: "heavy-metals", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147120-Tirz10_Z1XKK853BHVU", image: "/images/coa/tirzepatide-10mg.png" },
  ],
  "retatrutide": [
    { type: "purity", packSize: "10mg", purity: "99.053%", janoshikUrl: "https://verify.janoshik.com/tests/147117-Reta10_8T7LT7DR6QJQ", image: "/images/coa/retatrutide-10mg-purity.png" },
    { type: "purity", packSize: "20mg", purity: "99.888%", janoshikUrl: "https://janoshik.com/tests/91648-Retatrutide_20mg_I49R42E5M568", image: "/images/coa/retatrutide-20mg.png" },
    { type: "heavy-metals", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147118-Reta10_L8FLD5FWV6Z6", image: "/images/coa/retatrutide-10mg.png" },
  ],
  "mots-c": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147138-Mots10_WBW7BDBXUR74", image: "/images/coa/mots-c-10mg.png" },
    { type: "purity", packSize: "40mg", janoshikUrl: "https://verify.janoshik.com/tests/147139-Mots40_DV3WRUP9QPSZ", image: "/images/coa/mots-c-40mg.png" },
  ],
  "cjc-1295-no-dac": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147127-Cjcno_dac10_IA8PRTJ9N2VQ", image: "/images/coa/cjc-1295-no-dac-10mg.png" },
  ],
  "cjc-ipamorelin": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147126-Cjcipa10_FLP6AN832HLT", image: "/images/coa/cjc-1295-ipamorelin-10mg.png" },
  ],
  "bpc-157-5mg-tb-500-5mg": [
    { type: "purity", packSize: "10mg blend", janoshikUrl: "https://verify.janoshik.com/tests/147124-Bpctb10_TE5134V2S65M", image: "/images/coa/bpc-tb500-blend-10mg.png" },
  ],
  "ipamorelin": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147134-Ipa10_85HJX7FXPNGK", image: "/images/coa/ipamorelin-10mg.png" },
  ],
  "tesamorelin": [
    { type: "purity", packSize: "10mg", purity: "98.804%", janoshikUrl: "https://verify.janoshik.com/tests/147144-Tesa_10_XCA4SC3DE5HY", image: "/images/coa/tesamorelin-10mg.png" },
  ],
  "melanotan-ii": [
    { type: "purity", packSize: "10mg", purity: "99.309%", janoshikUrl: "https://verify.janoshik.com/tests/147137-MT2_KZ4YMTGCZ87W", image: "/images/coa/melanotan-ii-10mg.png" },
  ],
  "nad": [
    { type: "purity", packSize: "500mg", janoshikUrl: "https://janoshik.com/tests/77795-NAD500_3ECWADJY9ZNT", image: "/images/coa/nad-500mg.png" },
    { type: "purity", packSize: "1000mg", janoshikUrl: "https://verify.janoshik.com/tests/101965-NAD1000_2NV2Z3PNSYK2", image: "/images/coa/nad-1000mg.png" },
  ],
  "kpv": [
    { type: "purity", packSize: "10mg", purity: "99.102%", janoshikUrl: "https://janoshik.com/tests/96958-KPV10_9LJ222QPNH3G", image: "/images/coa/kpv-10mg.png" },
  ],
  "sermorelin": [
    { type: "purity", packSize: "10mg", purity: "98.817%", janoshikUrl: "https://verify.janoshik.com/tests/147143-Sermorelin_10_JS6RMJ9WWP42", image: "/images/coa/sermorelin-10mg.png" },
  ],
  "ghk-cu": [
    { type: "purity", packSize: "100mg", purity: "99.872%", janoshikUrl: "https://verify.janoshik.com/tests/147131-Ghk100_GRW9J2AKKTLP", image: "/images/coa/ghk-cu-100mg.png" },
    { type: "purity", packSize: "A,B,C Variants", purity: "99.777%", janoshikUrl: "https://janoshik.com/tests/92374-A_B_C_VDX9ZQ6ET751", image: "/images/coa/ghk-cu-abc.png" },
  ],
  "ss-31": [
    { type: "purity", packSize: "10mg", purity: "99.163%", janoshikUrl: "https://janoshik.com/tests/80926-SS31_10_4U9R14M56UI8", image: "/images/coa/ss-31-10mg.png" },
  ],
  "glow-stack": [
    { type: "purity", packSize: "70mg", janoshikUrl: "https://verify.janoshik.com/tests/147133-Glow70_2SE4R1VSD37S", image: "/images/coa/glow-stack-70mg.png" },
  ],
  "klow-stack": [
    { type: "purity", packSize: "80mg", janoshikUrl: "https://verify.janoshik.com/tests/147135-Klow80_Y6NB47AM7DQY", image: "/images/coa/klow-stack-80mg.png" },
  ],
  "dsip": [
    { type: "purity", packSize: "10mg", purity: "99.327%", janoshikUrl: "https://verify.janoshik.com/tests/147128-DSIP10_76Q46AQ8JI8E", image: "/images/coa/dsip-10mg.png" },
  ],
  "epitalon": [
    { type: "purity", packSize: "10mg", purity: "99.602%", janoshikUrl: "https://verify.janoshik.com/tests/147129-Epi10_CS5BZNT6Z68T", image: "/images/coa/epitalon-10mg.png" },
  ],
  "ghrp-6": [
    { type: "purity", packSize: "10mg", purity: "99.774%", janoshikUrl: "https://verify.janoshik.com/tests/147132-Ghrp6_10_6Q23TZSQY8ID", image: "/images/coa/ghrp-6-10mg.png" },
  ],
  "pt-141": [
    { type: "purity", packSize: "10mg", purity: "99.788%", janoshikUrl: "https://verify.janoshik.com/tests/147140-Pt141_10_RSEUF7YLVYS9", image: "/images/coa/pt-141-10mg.png" },
  ],
  "selank": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://verify.janoshik.com/tests/147141-Selank10_JHLZ1HQ1KBGX", image: "/images/coa/selank-10mg.png" },
  ],
  "semax": [
    { type: "purity", packSize: "10mg", purity: "99.180%", janoshikUrl: "https://verify.janoshik.com/tests/147142-Semax10_CJ6U85EJQ8ZB", image: "/images/coa/semax-10mg.png" },
  ],
  "ahk-cu": [
    { type: "purity", packSize: "50mg", janoshikUrl: "https://verify.janoshik.com/tests/147123-AHK50_QF33NWW5IHHN", image: "/images/coa/ahk-cu-50mg.png" },
  ],
  // Alias: product handle spelled with "h" — share Epitalon COA
  "epithalon": [
    { type: "purity", packSize: "10mg", purity: "99.602%", janoshikUrl: "https://verify.janoshik.com/tests/147129-Epi10_CS5BZNT6Z68T", image: "/images/coa/epitalon-10mg.png" },
  ],
  // Skincare products that share the "ghk-cu" substring but have no peptide COA of their own.
  // Explicit empty arrays prevent the fallback from attaching the raw GHK-Cu peptide report.
  "ghk-cu-serum-30ml": [],
  "ghk-cu-tallow-honey-balm": [],
  "ghk-cu-face-mask": [],
  "ghk-cu-3-in-1-skincare-bundle": [],
};

/**
 * Resolve COAs for a given product handle. Tries the exact handle first,
 * then falls back to substring matches so handles like "bpc-157-10mg" still
 * pick up entries keyed as "bpc-157".
 */
export function getCOAsForHandle(handle: string): COA[] {
  if (!handle) return [];
  const direct = productCOAs[handle];
  if (direct) return direct;
  const lower = handle.toLowerCase();
  // Sort keys by length descending so the most specific match wins
  // (e.g. "cjc-1295-ipamorelin" beats "ipamorelin" for handle "cjc-1295-ipamorelin-blend").
  const keys = Object.keys(productCOAs).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (lower.includes(key) || key.includes(lower)) {
      return productCOAs[key];
    }
  }
  return [];
}

