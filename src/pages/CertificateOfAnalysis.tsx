import { useState } from "react";
import { Search, FileCheck, FlaskConical, ExternalLink, X, ZoomIn } from "lucide-react";

interface COAEntry {
  id: string;
  product: string;
  packSize: string;
  purity?: string;
  url: string;
  image?: string;
}

const coaEntries: COAEntry[] = [
  { id: "1", product: "BPC-157", packSize: "10mg", purity: "99.765%", url: "https://janoshik.com/tests/105627-BPC10_1KWNMRQ5BUSC", image: "/images/coa/bpc-157-10mg.png" },
  { id: "2", product: "TB-500", packSize: "10mg", purity: "99.487%", url: "https://janoshik.com/tests/76829-TB_10_2TUWT1QJ9ANM", image: "/images/coa/tb-500-10mg.png" },
  { id: "3", product: "Semaglutide", packSize: "20mg", purity: "99.839%", url: "https://janoshik.com/tests/70699-SM20_13Z1YAYTPNMN", image: "/images/coa/semaglutide-20mg.png" },
  { id: "4", product: "Tirzepatide", packSize: "10mg", purity: "99.340%", url: "https://janoshik.com/tests/80924-T10_9443IDM58EE6", image: "/images/coa/tirzepatide-10mg.png" },
  { id: "5", product: "Retatrutide", packSize: "10mg", purity: "99.665%", url: "https://janoshik.com/tests/85459-R10_BlueYellow_A3NZX4PHDI6U", image: "/images/coa/retatrutide-10mg.png" },
  { id: "6", product: "Retatrutide", packSize: "20mg", purity: "99.888%", url: "https://janoshik.com/tests/91648-Retatrutide_20mg_I49R42E5M568", image: "/images/coa/retatrutide-20mg.png" },
  { id: "7", product: "MOTS-C", packSize: "10mg", purity: "99.655%", url: "https://verify.janoshik.com/tests/97567-MOTSC_10mg_AQHEE5KR4SPJ", image: "/images/coa/mots-c-10mg.png" },
  { id: "8", product: "MOTS-C", packSize: "40mg", purity: "99.647%", url: "https://verify.janoshik.com/tests/103228-MotsC_40mg_ZK5B24KITJKT", image: "/images/coa/mots-c-40mg.png" },
  { id: "9", product: "CJC-1295 (No DAC)", packSize: "10mg", purity: "99.488%", url: "https://verify.janoshik.com/tests/97935-CJC1295_no_DAC_10mg_Z3NKEAS5XCRJ", image: "/images/coa/cjc-1295-no-dac-10mg.png" },
  { id: "10", product: "CJC-1295 (No DAC)", packSize: "5mg", purity: "99.045%", url: "https://janoshik.com/tests/93215-CJC_No_DAC_5mg_8IQ8FHHMZWKC", image: "/images/coa/cjc-1295-no-dac-5mg.png" },
  { id: "11", product: "Ipamorelin", packSize: "10mg", purity: "99.442%", url: "https://verify.janoshik.com/tests/97798-ipamorelin_10_mg_AQHZBGEKX3YC", image: "/images/coa/ipamorelin-10mg.png" },
  { id: "12", product: "Tesamorelin", packSize: "10mg", purity: "99.426%", url: "https://janoshik.com/tests/98686-Tessa_H6AQGINN3FM8", image: "/images/coa/tesamorelin-10mg.png" },
  { id: "13", product: "Melanotan II", packSize: "10mg", purity: "99.873%", url: "https://verify.janoshik.com/tests/108815-Melanotan_2_10mg_H9FHGPVXCDIE", image: "/images/coa/melanotan-ii-10mg.png" },
  { id: "14", product: "NAD+", packSize: "500mg", url: "https://janoshik.com/tests/77795-NAD500_3ECWADJY9ZNT", image: "/images/coa/nad-500mg.png" },
  { id: "15", product: "NAD+", packSize: "1000mg", url: "https://verify.janoshik.com/tests/101965-NAD1000_2NV2Z3PNSYK2", image: "/images/coa/nad-1000mg.png" },
  { id: "16", product: "KPV", packSize: "10mg", purity: "99.102%", url: "https://janoshik.com/tests/96958-KPV10_9LJ222QPNH3G", image: "/images/coa/kpv-10mg.png" },
  { id: "17", product: "Sermorelin", packSize: "5mg", purity: "99.092%", url: "https://janoshik.com/tests/93214-Sermorelin_5mg_QETFB63YMVPT", image: "/images/coa/sermorelin-5mg.png" },
  { id: "18", product: "GHK-Cu", packSize: "100mg", purity: "99.453%", url: "https://janoshik.com/tests/102112-Ghk_cu_100_SYH79DCV36D1", image: "/images/coa/ghk-cu-100mg.png" },
  { id: "19", product: "SS-31", packSize: "10mg", purity: "99.163%", url: "https://janoshik.com/tests/80926-SS31_10_4U9R14M56UI8", image: "/images/coa/ss-31-10mg.png" },
  { id: "20", product: "GLOW Stack", packSize: "70mg", url: "https://verify.janoshik.com/tests/108816-GLOW70_ISKMQN1TDGCP", image: "/images/coa/glow-stack-70mg.png" },
  { id: "21", product: "KLOW Stack", packSize: "80mg", url: "https://janoshik.com/tests/91609-KLOW80_9M2THZKXYULH", image: "/images/coa/klow-stack-80mg.png" },
  { id: "22", product: "Semax / Selank / BPC", packSize: "Various", purity: "99.777%", url: "https://janoshik.com/tests/92374-A_B_C_VDX9ZQ6ET751", image: "/images/coa/semax-selank-bpc.png" },
];

const CertificateOfAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; product: string } | null>(null);

  const filtered = coaEntries.filter(e =>
    e.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.packSize.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-teal-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileCheck className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl mb-3">Certificates of Analysis</h1>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Transparency is at the core of our operations. Every product batch is independently tested by Janoshik Analytical for purity, identity, and composition.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product name..."
              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        {/* COA Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(entry => (
            <div
              key={entry.id}
              className="border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/30 transition-all bg-card"
            >
              {entry.image ? (
                <button
                  onClick={() => setLightboxImage({ src: entry.image!, product: `${entry.product} ${entry.packSize}` })}
                  className="w-full relative group cursor-zoom-in select-none"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <img
                    src={entry.image}
                    alt={`COA - ${entry.product} ${entry.packSize}`}
                    className="w-full h-auto pointer-events-none"
                    loading="lazy"
                    draggable={false}
                  />
                  {/* Redaction bars over Client and Manufacturer fields */}
                  <div className="absolute bg-foreground" style={{ top: '23.5%', left: '18%', width: '58%', height: '3%' }} />
                  <div className="absolute bg-foreground" style={{ top: '29.5%', left: '18%', width: '58%', height: '3%' }} />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                    <ZoomIn className="h-8 w-8 text-foreground/0 group-hover:text-foreground/50 transition-colors" />
                  </div>
                </button>
              ) : (
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-muted rounded-lg flex items-center justify-center shrink-0">
                      <FlaskConical className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-sm">{entry.product}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">Pack: {entry.packSize}</p>
                      {entry.purity && <p className="text-xs text-muted-foreground">Purity: {entry.purity}</p>}
                    </div>
                  </div>
                </div>
              )}
              <div className="p-4 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-display font-semibold text-sm">{entry.product}</h3>
                    <p className="text-xs text-muted-foreground">
                      {entry.packSize} {entry.purity ? `· ${entry.purity}` : ""}
                    </p>
                  </div>
                </div>
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2 border border-border rounded-lg text-xs font-medium hover:bg-muted transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Verify on Janoshik
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No certificates found matching your search.</p>
          </div>
        )}

        {/* Note */}
        <div className="mt-12 p-6 bg-surface-elevated rounded-xl border border-border text-center">
          <p className="text-sm text-muted-foreground">
            All COAs are tested and verified by <a href="https://janoshik.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Janoshik Analytical</a>. Can't find a specific COA? <a href="/contact" className="text-primary hover:underline font-medium">Contact us</a>.
          </p>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-background rounded-full shadow-lg hover:bg-muted transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative inline-block select-none" onClick={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
            <img
              src={lightboxImage.src}
              alt={`COA - ${lightboxImage.product}`}
              className="max-h-[90vh] max-w-full rounded-lg shadow-2xl pointer-events-none"
              draggable={false}
            />
            {/* Redaction bars over Client and Manufacturer fields */}
            <div className="absolute bg-foreground" style={{ top: '23.5%', left: '18%', width: '58%', height: '3%' }} />
            <div className="absolute bg-foreground" style={{ top: '29.5%', left: '18%', width: '58%', height: '3%' }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificateOfAnalysis;
