import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { ChevronRight, Minus, Plus, ShoppingCart, Zap, FlaskConical, Truck, FileCheck, ChevronDown, Droplets } from "lucide-react";
import { getProductBySlug, getBestSellers, products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addBacWater, setAddBacWater] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display font-bold text-2xl mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-primary hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const related = getBestSellers().filter(p => p.id !== product.id).slice(0, 4);
  const bacWater = products.find(p => p.slug === "bac-water-10ml");
  const isPeptide = product.category === "Peptides" || product.category === "Research Compounds" || product.category === "Bundles";

  const toggleAccordion = (id: string) => {
    setOpenAccordion(prev => prev === id ? null : id);
  };

  const accordions = [
    { id: "description", title: "Description", content: product.description },
    { id: "specifications", title: "Specifications", content: product.specifications },
    { id: "coa", title: "COA / Batch Info", content: `Batch Reference: ${product.batchRef}\n\nCertificates of Analysis are available for download on our COA page. Each batch is independently tested for purity and identity.` },
    { id: "shipping", title: "Shipping & Storage", content: `${product.shippingNotes}\n\nStorage: ${product.storage}` },
  ];

  return (
    <div className="py-6 md:py-10">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium truncate">{product.title}</span>
        </nav>

        {/* Product */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-xl overflow-hidden bg-surface-elevated border border-border">
              <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
            </div>
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-sm font-bold px-3 py-1.5 rounded-lg">
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">SKU: {product.sku}</p>
            <h1 className="font-display font-bold text-2xl md:text-3xl mb-3">{product.title}</h1>
            <p className="text-muted-foreground mb-4">{product.summary}</p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-display font-bold text-3xl">${product.price.toFixed(2)}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">${product.compareAtPrice.toFixed(2)}</span>
              )}
              {discount > 0 && (
                <span className="text-sm font-medium text-destructive">Save {discount}%</span>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.inStock ? "bg-success" : "bg-destructive"}`} />
              <span className="text-sm font-medium">{product.inStock ? "In Stock" : "Out of Stock"}</span>
            </div>

            {/* Key info */}
            {product.purity && (
              <div className="flex items-center gap-3 p-3 bg-teal-muted rounded-lg mb-4">
                <FlaskConical className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm font-medium">Verified Purity: {product.purity}</span>
              </div>
            )}

            {/* Quantity & ATC */}
            {product.inStock && (
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">Qty:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="p-2.5 hover:bg-muted transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="p-2.5 hover:bg-muted transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* BAC Water add-on */}
                {isPeptide && bacWater && product.slug !== "bac-water-10ml" && (
                  <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-surface-elevated transition-colors">
                    <input
                      type="checkbox"
                      checked={addBacWater}
                      onChange={(e) => setAddBacWater(e.target.checked)}
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <Droplets className="h-5 w-5 text-teal-light shrink-0" />
                    <div className="flex-1">
                      <span className="text-sm font-medium">Add BAC Water 10ml</span>
                      <span className="text-xs text-muted-foreground block">For reconstitution</span>
                    </div>
                    <span className="text-sm font-semibold">${bacWater.price.toFixed(2)}</span>
                  </label>
                )}

                <button
                  onClick={() => {
                    addItem(product, quantity);
                    if (addBacWater && bacWater) addItem(bacWater, quantity);
                  }}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <ShoppingCart className="h-5 w-5" /> Add to Cart — $
                  {((product.price + (addBacWater && bacWater ? bacWater.price : 0)) * quantity).toFixed(2)}
                </button>
                <button className="w-full border border-border py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-muted transition-colors text-sm">
                  <Zap className="h-4 w-4" /> Buy Now
                </button>
              </div>
            )}

            {/* Research warning */}
            <div className="p-3 bg-surface-elevated rounded-lg border border-border mb-6">
              <p className="text-xs text-muted-foreground flex items-start gap-2">
                <FlaskConical className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span><strong>Research Use Only.</strong> This product is not intended for human consumption, therapeutic, diagnostic, or veterinary use.</span>
              </p>
            </div>

            {/* Shipping note */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="h-4 w-4" />
              Free shipping on orders over $300
            </div>

            {/* Accordions */}
            <div className="mt-8 divide-y divide-border border-t border-border">
              {accordions.map(a => (
                <div key={a.id}>
                  <button
                    onClick={() => toggleAccordion(a.id)}
                    className="flex items-center justify-between w-full py-4 text-sm font-medium text-left"
                  >
                    {a.title}
                    <ChevronDown className={`h-4 w-4 transition-transform ${openAccordion === a.id ? "rotate-180" : ""}`} />
                  </button>
                  {openAccordion === a.id && (
                    <div className="pb-4 text-sm text-muted-foreground leading-relaxed whitespace-pre-line animate-fade-in">
                      {a.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="pt-8 border-t border-border">
            <h2 className="font-display font-bold text-2xl mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky ATC */}
      {product.inStock && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 md:hidden z-40">
          <button
            onClick={() => {
              addItem(product, quantity);
              if (addBacWater && bacWater) addItem(bacWater, quantity);
            }}
            className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-medium flex items-center justify-center gap-2"
          >
            <ShoppingCart className="h-5 w-5" /> Add to Cart — $
            {((product.price + (addBacWater && bacWater ? bacWater.price : 0)) * quantity).toFixed(2)}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
