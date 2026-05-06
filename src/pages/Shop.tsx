import { useState, useMemo } from "react";
import { ArrowUpDown, Loader2, PackageX } from "lucide-react";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import ShopifyProductCard from "@/components/ShopifyProductCard";

type SortOption = "default" | "price-asc" | "price-desc" | "name-asc";
type CategoryFilter = "all" | "peptides" | "skincare";

const Shop = () => {
  const [sort, setSort] = useState<SortOption>("default");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const { data: products = [], isLoading, error } = useShopifyProducts(50);

  const filtered = useMemo(() => {
    if (category === "all") return products;
    if (category === "skincare") return products.filter(p => p.node.tags?.includes("skincare"));
    return products.filter(p => !p.node.tags?.includes("skincare"));
  }, [products, category]);

  const sorted = useMemo(() => {
    const list = [...filtered];
    switch (sort) {
      case "price-asc": list.sort((a, b) => parseFloat(a.node.priceRange.minVariantPrice.amount) - parseFloat(b.node.priceRange.minVariantPrice.amount)); break;
      case "price-desc": list.sort((a, b) => parseFloat(b.node.priceRange.minVariantPrice.amount) - parseFloat(a.node.priceRange.minVariantPrice.amount)); break;
      case "name-asc": list.sort((a, b) => a.node.title.localeCompare(b.node.title)); break;
    }
    return list;
  }, [filtered, sort]);

  const categories: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "peptides", label: "Peptides" },
    { value: "skincare", label: "Skincare" },
  ];

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">Shop All Products</h1>
          <p className="text-muted-foreground">
            Research-grade peptides and compounds. Free shipping on orders over $300.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b border-border">
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`text-sm px-4 py-2 rounded-full border transition-colors ${
                  category === c.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border text-foreground hover:bg-surface-elevated"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="text-sm border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A-Z</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-destructive">Failed to load products. Please try again later.</p>
          </div>
        ) : sorted.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-6">{sorted.length} products</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {sorted.map(p => (
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <PackageX className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="font-display font-semibold text-xl mb-2">No products found</h2>
            <p className="text-muted-foreground text-sm">Products will appear here once they're added to the store.</p>
          </div>
        )}

        <div className="mt-12 p-6 bg-surface-elevated rounded-xl border border-border">
          <p className="text-xs text-muted-foreground text-center">
            All products are sold strictly for research, laboratory, and analytical purposes only. Not for human consumption.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Shop;
