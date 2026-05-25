import { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ZoomIn, FileCheck, ShieldCheck } from "lucide-react";
import { productCOAs, COA } from "@/data/coas";
import COALightbox from "@/components/COALightbox";

const TYPE_LABEL: Record<COA["type"], string> = {
  "purity": "Purity (HPLC)",
  "heavy-metals": "Heavy Metals",
};

const PRODUCT_TITLES: Record<string, string> = {
  "bpc-157": "BPC-157",
  "tb-500": "TB-500",
  "semaglutide": "Semaglutide",
  "tirzepatide": "Tirzepatide",
  "retatrutide": "Retatrutide",
  "mots-c": "MOTS-c",
  "cjc-1295-no-dac": "CJC-1295 No-DAC",
  "cjc-ipamorelin": "CJC-1295 + Ipamorelin",
  "bpc-157-5mg-tb-500-5mg": "BPC-157 + TB-500 Blend",
  "epithalon": "Epithalon",
  "ipamorelin": "Ipamorelin",
  "tesamorelin": "Tesamorelin",
  "melanotan-ii": "Melanotan II",
  "nad": "NAD+",
  "kpv": "KPV",
  "sermorelin": "Sermorelin",
  "ghk-cu": "GHK-Cu",
  "ss-31": "SS-31",
  "glow-stack": "GLOW Stack",
  "klow-stack": "KLOW Stack",
  "dsip": "DSIP",
  "epitalon": "Epitalon",
  "ghrp-6": "GHRP-6",
  "pt-141": "PT-141",
  "selank": "Selank",
  "semax": "Semax",
  "ahk-cu": "AHK-Cu",
};

const CertificateOfAnalysis = () => {
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);
  const entries = Object.entries(productCOAs).sort(([a], [b]) =>
    (PRODUCT_TITLES[a] ?? a).localeCompare(PRODUCT_TITLES[b] ?? b)
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-muted text-primary text-xs font-medium mb-4">
            <ShieldCheck className="h-3.5 w-3.5" />
            Third-Party Verified
          </div>
          <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Certificates of Analysis
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every batch we ship is independently tested by{" "}
            <a href="https://janoshik.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
              Janoshik Analytical
            </a>
            . Click any report to enlarge, or verify directly on janoshik.com.
          </p>
        </div>

        <div className="space-y-12">
          {entries.map(([handle, coas]) => {
            const title = PRODUCT_TITLES[handle] ?? handle;
            return (
              <section key={handle}>
                <div className="flex items-baseline justify-between gap-4 mb-4 pb-2 border-b border-border">
                  <h2 className="font-display text-2xl font-semibold">{title}</h2>
                  <Link
                    to={`/product/${handle}`}
                    className="text-sm text-primary hover:underline whitespace-nowrap"
                  >
                    View product →
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {coas.map((coa, i) => (
                    <div
                      key={i}
                      className="border border-border rounded-lg overflow-hidden bg-card hover:border-primary/30 transition-colors"
                    >
                      {coa.image && (
                        <button
                          onClick={() => setLightbox({ src: coa.image!, caption: `${title} ${coa.packSize}` })}
                          className="w-full relative group cursor-zoom-in select-none block"
                          onContextMenu={(e) => e.preventDefault()}
                        >
                          <img
                            src={coa.image}
                            alt={`COA – ${title} ${coa.packSize}`}
                            className="w-full h-auto pointer-events-none"
                            loading="lazy"
                            draggable={false}
                          />
                          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                            <ZoomIn className="h-7 w-7 text-foreground/0 group-hover:text-foreground/50 transition-colors" />
                          </div>
                        </button>
                      )}
                      <div className="p-3 border-t border-border flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate">
                            {TYPE_LABEL[coa.type]} · {coa.packSize}
                          </p>
                          {coa.purity && (
                            <p className="text-xs text-muted-foreground">Purity: {coa.purity}</p>
                          )}
                        </div>
                        <a
                          href={coa.janoshikUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                        >
                          Verify <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground flex items-start gap-2 pt-12 mt-12 border-t border-border">
          <FileCheck className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" />
          All certificates are issued by an independent third-party laboratory and can be verified directly on janoshik.com.
        </p>
      </div>

      {lightbox && (
        <COALightbox src={lightbox.src} caption={lightbox.caption} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
};

export default CertificateOfAnalysis;
