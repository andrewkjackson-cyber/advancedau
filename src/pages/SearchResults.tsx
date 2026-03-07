import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl mb-2">
            Search Results
          </h1>
          {query && (
            <p className="text-muted-foreground">
              {results.length} result{results.length !== 1 ? "s" : ""} for "{query}"
            </p>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {results.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="font-display font-semibold text-xl mb-2">
              {query ? "No products found" : "Enter a search term"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {query ? "Try a different search term or browse our shop." : "Use the search bar to find products."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
