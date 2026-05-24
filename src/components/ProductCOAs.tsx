import { useState } from "react";
import { ExternalLink, ZoomIn, FileCheck, FlaskConical } from "lucide-react";
import { getCOAsForHandle, COA } from "@/data/coas";
import COALightbox from "@/components/COALightbox";

interface ProductCOAsProps {
  handle: string;
  productTitle: string;
}

const TYPE_LABEL: Record<COA["type"], string> = {
  "purity": "Purity (HPLC)",
  "heavy-metals": "Heavy Metals",
};

const ProductCOAs = ({ handle, productTitle }: ProductCOAsProps) => {
  const coas = getCOAsForHandle(handle);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  if (coas.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        A Certificate of Analysis for this batch is being added shortly. Need it now?{" "}
        <a href="/contact" className="text-primary hover:underline font-medium">Contact us</a>.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Every batch of <strong>{productTitle}</strong> is independently tested by{" "}
        <a href="https://janoshik.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
          Janoshik Analytical
        </a>.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {coas.map((coa, i) => (
          <div
            key={i}
            className="border border-border rounded-lg overflow-hidden bg-card hover:border-primary/30 transition-colors"
          >
            {coa.image ? (
              <button
                onClick={() => setLightbox({ src: coa.image!, caption: `${productTitle} ${coa.packSize}` })}
                className="w-full relative group cursor-zoom-in select-none block"
                onContextMenu={(e) => e.preventDefault()}
              >
                <img
                  src={coa.image}
                  alt={`COA – ${productTitle} ${coa.packSize}`}
                  className="w-full h-auto pointer-events-none"
                  loading="lazy"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                  <ZoomIn className="h-7 w-7 text-foreground/0 group-hover:text-foreground/50 transition-colors" />
                </div>
              </button>
            ) : (
              <div className="p-5 bg-surface-elevated">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-teal-muted rounded-lg flex items-center justify-center shrink-0">
                    <FlaskConical className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-sm">{TYPE_LABEL[coa.type]}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Verify result on Janoshik</p>
                  </div>
                </div>
              </div>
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

      <p className="text-xs text-muted-foreground flex items-start gap-2 pt-2">
        <FileCheck className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary" />
        All certificates are issued by an independent third-party laboratory and can be verified directly on janoshik.com.
      </p>

      {lightbox && (
        <COALightbox src={lightbox.src} caption={lightbox.caption} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
};

export default ProductCOAs;
