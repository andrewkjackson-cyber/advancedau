import { useState } from "react";
import { Search, FileCheck, FlaskConical, ExternalLink, X } from "lucide-react";

interface COAEntry {
  id: string;
  product: string;
  packSize: string;
  purity?: string;
  url: string;
}

const coaEntries: COAEntry[] = [
  { id: "1", product: "BPC-157", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/105627-BPC10_1KWNMRQ5BUSC" },
  { id: "2", product: "TB-500", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/76829-TB_10_2TUWT1QJ9ANM" },
  { id: "3", product: "Semaglutide", packSize: "20mg", purity: "≥97% (HPLC)", url: "https://janoshik.com/tests/70699-SM20_13Z1YAYTPNMN" },
  { id: "4", product: "Tirzepatide", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/80924-T10_9443IDM58EE6" },
  { id: "5", product: "Retatrutide", packSize: "10mg", purity: "≥97% (HPLC)", url: "https://janoshik.com/tests/85459-R10_BlueYellow_A3NZX4PHDI6U" },
  { id: "6", product: "Retatrutide", packSize: "20mg", purity: "≥97% (HPLC)", url: "https://janoshik.com/tests/91648-Retatrutide_20mg_I49R42E5M568" },
  { id: "7", product: "MOTS-C", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://verify.janoshik.com/tests/97567-MOTSC_10mg_AQHEE5KR4SPJ" },
  { id: "8", product: "MOTS-C", packSize: "40mg", purity: "≥98% (HPLC)", url: "https://verify.janoshik.com/tests/103228-MotsC_40mg_ZK5B24KITJKT" },
  { id: "9", product: "CJC-1295 (No DAC)", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://verify.janoshik.com/tests/97935-CJC1295_no_DAC_10mg_Z3NKEAS5XCRJ" },
  { id: "10", product: "CJC-1295 (No DAC)", packSize: "5mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/93215-CJC_No_DAC_5mg_8IQ8FHHMZWKC" },
  { id: "11", product: "Ipamorelin", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://verify.janoshik.com/tests/97798-ipamorelin_10_mg_AQHZBGEKX3YC" },
  { id: "12", product: "Tesamorelin", packSize: "10mg", purity: "≥97% (HPLC)", url: "https://janoshik.com/tests/98686-Tessa_H6AQGINN3FM8" },
  { id: "13", product: "Melanotan II", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://verify.janoshik.com/tests/108815-Melanotan_2_10mg_H9FHGPVXCDIE" },
  { id: "14", product: "NAD+", packSize: "500mg", purity: "≥99% (HPLC)", url: "https://janoshik.com/tests/77795-NAD500_3ECWADJY9ZNT" },
  { id: "15", product: "NAD+", packSize: "1000mg", purity: "≥99% (HPLC)", url: "https://verify.janoshik.com/tests/101965-NAD1000_2NV2Z3PNSYK2" },
  { id: "16", product: "KPV", packSize: "10mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/96958-KPV10_9LJ222QPNH3G" },
  { id: "17", product: "Sermorelin", packSize: "5mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/93214-Sermorelin_5mg_QETFB63YMVPT" },
  { id: "18", product: "GHK-Cu", packSize: "100mg", purity: "≥98% (HPLC)", url: "https://janoshik.com/tests/102112-Ghk_cu_100_SYH79DCV36D1" },
  { id: "19", product: "SS-31", packSize: "10mg", url: "https://janoshik.com/tests/80926-SS31_10_4U9R14M56UI8" },
  { id: "20", product: "GLOW Stack", packSize: "70mg", url: "https://verify.janoshik.com/tests/108816-GLOW70_ISKMQN1TDGCP" },
  { id: "21", product: "KLOW Stack", packSize: "80mg", url: "https://janoshik.com/tests/91609-KLOW80_9M2THZKXYULH" },
  { id: "22", product: "Semax / Selank / BPC", packSize: "Various", url: "https://janoshik.com/tests/92374-A_B_C_VDX9ZQ6ET751" },
];

const CertificateOfAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCOA, setSelectedCOA] = useState<COAEntry | null>(null);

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

        {/* Embedded COA Viewer */}
        {selectedCOA && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-lg">
                {selectedCOA.product} — {selectedCOA.packSize}
              </h2>
              <div className="flex items-center gap-3">
                <a
                  href={selectedCOA.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open in new tab
                </a>
                <button
                  onClick={() => setSelectedCOA(null)}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="border border-border rounded-xl overflow-hidden bg-white">
              <iframe
                src={selectedCOA.url}
                title={`COA - ${selectedCOA.product} ${selectedCOA.packSize}`}
                className="w-full border-0"
                style={{ height: "80vh", minHeight: "600px" }}
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        )}

        {/* COA Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(entry => (
            <div
              key={entry.id}
              className={`border rounded-xl p-5 hover:shadow-md transition-all bg-card cursor-pointer ${
                selectedCOA?.id === entry.id ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}
              onClick={() => setSelectedCOA(entry)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-muted rounded-lg flex items-center justify-center shrink-0">
                  <FlaskConical className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-sm">{entry.product}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Pack: {entry.packSize}</p>
                  {entry.purity && <p className="text-xs text-muted-foreground">Purity: {entry.purity}</p>}
                  <p className="text-xs text-muted-foreground">Tested by Janoshik Analytical</p>
                </div>
              </div>
              <div className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <FileCheck className="h-4 w-4" /> View COA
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
            All COAs are hosted and verified by <a href="https://janoshik.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Janoshik Analytical</a>. Can't find a specific COA? <a href="/contact" className="text-primary hover:underline font-medium">Contact us</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertificateOfAnalysis;
