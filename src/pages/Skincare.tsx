import { useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import ShopifyProductCard from "@/components/ShopifyProductCard";
import skincareBundle from "@/assets/skincare-bundle.jpg";

const SKINCARE_HANDLES = ["ghk-cu-face-mask", "ghk-cu-tallow-honey-balm", "ghk-cu-serum-30ml", "ghk-cu-serum"];

const Skincare = () => {
  const { data: products = [], isLoading } = useShopifyProducts(50);

  const skincareProducts = useMemo(() => {
    return products.filter((p) => {
      const tags = (p.node.tags || []).map((t) => t.toLowerCase());
      if (tags.includes("skincare")) return true;
      if (SKINCARE_HANDLES.includes(p.node.handle)) return true;
      const title = p.node.title.toLowerCase();
      return title.includes("face mask") || title.includes("tallow") || title.includes("serum") || title.includes("balm");
    });
  }, [products]);

  return (
    <>
      <section className="bg-surface-elevated border-b border-border">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
                GHK-Cu Skincare Range
              </span>
              <h1 className="font-display font-bold text-3xl md:text-5xl mb-4 leading-tight">
                Clinical-grade peptide skincare
              </h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                Formulated with copper peptide GHK-Cu — the same research-grade actives we supply to laboratories,
                now in a topical range designed for daily use. Backed by purity testing and Australian-made.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-square overflow-hidden rounded-2xl bg-background shadow-lg">
                <img
                  src={skincareBundle}
                  alt="Advanced Peptides Australia GHK-Cu skincare bundle: face mask, tallow honey balm, and serum"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-2">Shop the range</h2>
            <p className="text-muted-foreground">Topical peptide formulations available now.</p>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : skincareProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {skincareProducts.map((p) => (
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p className="font-display text-lg">Coming soon</p>
              <p className="text-sm mt-2">Our skincare range is launching shortly. Check back soon.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Skincare;
