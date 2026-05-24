// Certificate of Analysis data, keyed by Shopify product handle.
// Existing COAs include local image screenshots; new Janoshik tests link out for verification.

export type COA = {
  type: "purity" | "heavy-metals";
  packSize: string;
  purity?: string;
  janoshikUrl: string;
  image?: string; // /images/coa/<file>.png
};

export const productCOAs: Record<string, COA[]> = {
  "bpc-157": [
    { type: "purity", packSize: "10mg", purity: "99.765%", janoshikUrl: "https://janoshik.com/tests/105627-BPC10_1KWNMRQ5BUSC", image: "/images/coa/bpc-157-10mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147125-Bpc10_BMR1252X2LN9" },
  ],
  "tb-500": [
    { type: "purity", packSize: "10mg", purity: "99.687%", janoshikUrl: "https://janoshik.com/tests/76829-TB_10_2TUWT1QJ9ANM", image: "/images/coa/tb-500-10mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147145-Tb500_10_2MM4HKHJVK7K" },
  ],
  "semaglutide": [
    { type: "purity", packSize: "20mg", purity: "99.839%", janoshikUrl: "https://janoshik.com/tests/70699-SM20_13Z1YAYTPNMN", image: "/images/coa/semaglutide-20mg.png" },
    { type: "heavy-metals", packSize: "20mg", janoshikUrl: "https://janoshik.com/tests/147122-Sema20_I4YWTX5DNDGN" },
  ],
  "tirzepatide": [
    { type: "purity", packSize: "10mg", purity: "99.340%", janoshikUrl: "https://janoshik.com/tests/80924-T10_9443IDM58EE6", image: "/images/coa/tirzepatide-10mg.png" },
    { type: "heavy-metals", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147120-Tirz10_Z1XKK853BHVU" },
  ],
  "retatrutide": [
    { type: "purity", packSize: "10mg", purity: "99.665%", janoshikUrl: "https://janoshik.com/tests/85459-R10_BlueYellow_A3NZX4PHDI6U", image: "/images/coa/retatrutide-10mg.png" },
    { type: "purity", packSize: "20mg", purity: "99.888%", janoshikUrl: "https://janoshik.com/tests/91648-Retatrutide_20mg_I49R42E5M568", image: "/images/coa/retatrutide-20mg.png" },
    { type: "heavy-metals", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147118-Reta10_L8FLD5FWV6Z6" },
  ],
  "mots-c": [
    { type: "purity", packSize: "10mg", purity: "99.655%", janoshikUrl: "https://verify.janoshik.com/tests/97567-MOTSC_10mg_AQHEE5KR4SPJ", image: "/images/coa/mots-c-10mg.png" },
    { type: "purity", packSize: "40mg", purity: "99.647%", janoshikUrl: "https://verify.janoshik.com/tests/103228-MotsC_40mg_ZK5B24KITJKT", image: "/images/coa/mots-c-40mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147138-Mots10_WBW7BDBXUR74" },
    { type: "purity", packSize: "40mg", janoshikUrl: "https://janoshik.com/tests/147139-Mots40_DV3WRUP9QPSZ" },
  ],
  "cjc-1295-no-dac": [
    { type: "purity", packSize: "10mg", purity: "99.488%", janoshikUrl: "https://verify.janoshik.com/tests/97935-CJC1295_no_DAC_10mg_Z3NKEAS5XCRJ", image: "/images/coa/cjc-1295-no-dac-10mg.png" },
    { type: "purity", packSize: "5mg", purity: "99.065%", janoshikUrl: "https://janoshik.com/tests/93215-CJC_No_DAC_5mg_8IQ8FHHMZWKC", image: "/images/coa/cjc-1295-no-dac-5mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147127-Cjcno_dac10_IA8PRTJ9N2VQ" },
  ],
  "cjc-1295-ipamorelin": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147126-Cjcipa10_FLP6AN832HLT" },
  ],
  "ipamorelin": [
    { type: "purity", packSize: "10mg", purity: "99.442%", janoshikUrl: "https://verify.janoshik.com/tests/97798-ipamorelin_10_mg_AQHZBGEKX3YC", image: "/images/coa/ipamorelin-10mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147134-Ipa10_85HJX7FXPNGK" },
  ],
  "tesamorelin": [
    { type: "purity", packSize: "10mg", purity: "99.426%", janoshikUrl: "https://janoshik.com/tests/98686-Tessa_H6AQGINN3FM8", image: "/images/coa/tesamorelin-10mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147144-Tesa_10_XCA4SC3DE5HY" },
  ],
  "melanotan-ii": [
    { type: "purity", packSize: "10mg", purity: "99.873%", janoshikUrl: "https://verify.janoshik.com/tests/108815-Melanotan_2_10mg_H9FHGPVXCDIE", image: "/images/coa/melanotan-ii-10mg.png" },
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147137-MT2_KZ4YMTGCZ87W" },
  ],
  "nad": [
    { type: "purity", packSize: "500mg", janoshikUrl: "https://janoshik.com/tests/77795-NAD500_3ECWADJY9ZNT", image: "/images/coa/nad-500mg.png" },
    { type: "purity", packSize: "1000mg", janoshikUrl: "https://verify.janoshik.com/tests/101965-NAD1000_2NV2Z3PNSYK2", image: "/images/coa/nad-1000mg.png" },
  ],
  "kpv": [
    { type: "purity", packSize: "10mg", purity: "99.102%", janoshikUrl: "https://janoshik.com/tests/96958-KPV10_9LJ222QPNH3G", image: "/images/coa/kpv-10mg.png" },
  ],
  "sermorelin": [
    { type: "purity", packSize: "5mg", purity: "99.092%", janoshikUrl: "https://janoshik.com/tests/93214-Sermorelin_5mg_QETFB63YMVPT", image: "/images/coa/sermorelin-5mg.png" },
  ],
  "ghk-cu": [
    { type: "purity", packSize: "100mg", purity: "99.453%", janoshikUrl: "https://janoshik.com/tests/102112-Ghk_cu_100_SYH79DCV36D1", image: "/images/coa/ghk-cu-100mg.png" },
    { type: "purity", packSize: "A,B,C Variants", purity: "99.777%", janoshikUrl: "https://janoshik.com/tests/92374-A_B_C_VDX9ZQ6ET751", image: "/images/coa/ghk-cu-abc.png" },
    { type: "purity", packSize: "100mg", janoshikUrl: "https://janoshik.com/tests/147131-Ghk100_GRW9J2AKKTLP" },
  ],
  "ss-31": [
    { type: "purity", packSize: "10mg", purity: "99.163%", janoshikUrl: "https://janoshik.com/tests/80926-SS31_10_4U9R14M56UI8", image: "/images/coa/ss-31-10mg.png" },
  ],
  "glow-stack": [
    { type: "purity", packSize: "70mg", janoshikUrl: "https://verify.janoshik.com/tests/108816-GLOW70_ISKMQN1TDGCP", image: "/images/coa/glow-stack-70mg.png" },
  ],
  "klow-stack": [
    { type: "purity", packSize: "80mg", janoshikUrl: "https://janoshik.com/tests/91609-KLOW80_9M2THZKXYULH", image: "/images/coa/klow-stack-80mg.png" },
  ],
  "dsip": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147128-DSIP10_76Q46AQ8JI8E" },
  ],
  "epitalon": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147129-Epi10_CS5BZNT6Z68T" },
  ],
  "ghrp-6": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147132-Ghrp6_10_6Q23TZSQY8ID" },
  ],
  "pt-141": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147140-Pt141_10_RSEUF7YLVYS9" },
  ],
  "selank": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147141-Selank10_JHLZ1HQ1KBGX" },
  ],
  "semax": [
    { type: "purity", packSize: "10mg", janoshikUrl: "https://janoshik.com/tests/147142-Semax10_CJ6U85EJQ8ZB" },
  ],
  "ahk-cu": [
    { type: "purity", packSize: "50mg", janoshikUrl: "https://janoshik.com/tests/147123-AHK50_QF33NWW5IHHN" },
  ],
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
  for (const key of Object.keys(productCOAs)) {
    if (lower.includes(key) || key.includes(lower)) {
      return productCOAs[key];
    }
  }
  return [];
}
