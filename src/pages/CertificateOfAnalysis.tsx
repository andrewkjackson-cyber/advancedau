import { useState } from "react";
import { Search, FileCheck, Download, FlaskConical } from "lucide-react";
import { products } from "@/data/products";
import { generateCOA } from "@/lib/generateCOA";

const CertificateOfAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const coaProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.batchRef.toLowerCase().includes(searchQuery.toLowerCase())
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
            Transparency is at the core of our operations. Every product batch is independently tested for purity, identity, and composition. Browse and download COAs below.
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
              placeholder="Search by product name or batch reference..."
              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        {/* COA Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {coaProducts.map(p => (
            <div key={p.id} className="border border-border rounded-xl p-5 hover:shadow-md transition-shadow bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-muted rounded-lg flex items-center justify-center shrink-0">
                  <FlaskConical className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-sm">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Batch: {p.batchRef}</p>
                  {p.purity && <p className="text-xs text-muted-foreground">Purity: {p.purity}</p>}
                  <p className="text-xs text-muted-foreground">Pack: {p.packSize}</p>
                </div>
              </div>
              <button
                onClick={() => generateCOA(p)}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
              >
                <Download className="h-4 w-4" /> Download COA
              </button>
            </div>
          ))}
        </div>

        {coaProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No certificates found matching your search.</p>
          </div>
        )}

        {/* Note */}
        <div className="mt-12 p-6 bg-surface-elevated rounded-xl border border-border text-center">
          <p className="text-sm text-muted-foreground">
            Can't find a specific COA? <a href="/contact" className="text-primary hover:underline font-medium">Contact us</a> and we'll provide it directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertificateOfAnalysis;
