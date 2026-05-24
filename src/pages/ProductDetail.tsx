import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { ChevronRight, Minus, Plus, ShoppingCart, FlaskConical, Truck, ChevronDown, Loader2 } from "lucide-react";
import { useShopifyProduct, useShopifyProducts } from "@/hooks/useShopifyProducts";
import { useCartStore } from "@/stores/cartStore";
import ShopifyProductCard from "@/components/ShopifyProductCard";
import ProductCOAs from "@/components/ProductCOAs";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading, error } = useShopifyProduct(slug || "");
  const { data: allProducts = [] } = useShopifyProducts(8);
  const { data: bacWaterResults = [] } = useShopifyProducts(1, "title:BAC Water");
  const addItem = useCartStore(state => state.addItem);
  const cartLoading = useCartStore(state => state.isLoading);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");
  const [addBacWater, setAddBacWater] = useState(false);
  const [bacWaterQty, setBacWaterQty] = useState(1);

  const bacWaterProduct = bacWaterResults[0];
  const bacWaterVariant = bacWaterProduct?.node.variants.edges[0]?.node;
  const bacWaterPrice = bacWaterVariant ? parseFloat(bacWaterVariant.price.amount) : 0;
  const bacWaterImage = bacWaterProduct?.node.images.edges[0]?.node;
  const isBacWater = product?.handle === bacWaterProduct?.node.handle;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display font-bold text-2xl mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-primary hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const variant = product.variants.edges[selectedVariantIdx]?.node;
  const matchedImage = product.images.edges.find(img => {
    if (!variant || !img.node.altText) return false;
    const alt = img.node.altText.toLowerCase();
    const title = variant.title.toLowerCase();
    // Direct match or both contain "10 pack"
    return alt.includes(title) || (title.includes("10 pack") && alt.includes("10 pack"));
  })?.node;
  const variantImage = variant?.image;
  const image = matchedImage || variantImage || product.images.edges[0]?.node;
  const price = variant ? parseFloat(variant.price.amount) : 0;
  const compareAtPrice = variant?.compareAtPrice ? parseFloat(variant.compareAtPrice.amount) : 0;
  const discount = compareAtPrice > price ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0;
  const available = variant?.availableForSale ?? false;
  const isPreorder = (product.tags || []).some(tag => tag.toLowerCase() === 'preorder');
  const currency = variant?.price.currencyCode || 'AUD';
  const related = allProducts.filter(p => p.node.handle !== product.handle).slice(0, 4);

  const handleAddToCart = async () => {
    if (!variant) return;
    await addItem({
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity,
      selectedOptions: variant.selectedOptions || [],
    });
    if (addBacWater && bacWaterVariant && bacWaterProduct) {
      await addItem({
        product: bacWaterProduct,
        variantId: bacWaterVariant.id,
        variantTitle: bacWaterVariant.title,
        price: bacWaterVariant.price,
        quantity: bacWaterQty,
        selectedOptions: bacWaterVariant.selectedOptions || [],
      });
    }
  };

  const totalPrice = (price * quantity) + (addBacWater ? bacWaterPrice * bacWaterQty : 0);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(prev => prev === id ? null : id);
  };

  const accordions: Array<{ id: string; title: string; content?: string; render?: () => JSX.Element }> = [
    { id: "description", title: "Description", content: product.description || "No description available." },
    { id: "coa", title: "Certificate of Analysis", render: () => <ProductCOAs handle={product.handle} productTitle={product.title} /> },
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

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-xl overflow-hidden bg-surface-elevated border border-border">
              {image ? (
                <img src={image.url} alt={image.altText || product.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
              )}
            </div>
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-sm font-bold px-3 py-1.5 rounded-lg">
                {discount}% OFF
              </span>
            )}
            {/* Thumbnail gallery */}
            {product.images.edges.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {product.images.edges.map((img, i) => (
                  <button key={i} className="w-16 h-16 rounded-lg overflow-hidden border border-border shrink-0 hover:border-primary transition-colors">
                    <img src={img.node.url} alt={img.node.altText || ""} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl mb-3">{product.title}</h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-display font-bold text-3xl">
                {currency === 'AUD' ? '$' : currency} {price.toFixed(2)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-lg text-muted-foreground line-through">${compareAtPrice.toFixed(2)}</span>
                  <span className="text-sm font-medium text-destructive">Save {discount}%</span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${isPreorder ? "bg-amber-500" : available ? "bg-success" : "bg-destructive"}`} />
              <span className="text-sm font-medium">
                {isPreorder ? "Pre-order" : available ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* Variant selector */}
            {product.variants.edges.length > 1 && (
              <div className="mb-6">
                {product.options.map((option) => (
                  <div key={option.name} className="mb-3">
                    <label className="text-sm font-medium mb-2 block">{option.name}</label>
                    <div className="flex flex-wrap gap-2">
                      {option.values.map((value) => {
                        const variantIdx = product.variants.edges.findIndex(v =>
                          v.node.selectedOptions.some(o => o.name === option.name && o.value === value)
                        );
                        return (
                          <button
                            key={value}
                            onClick={() => setSelectedVariantIdx(variantIdx >= 0 ? variantIdx : 0)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                              selectedVariantIdx === variantIdx
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border hover:border-primary"
                            }`}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & ATC */}
            {(available || isPreorder) && (
              <div className="space-y-3 mb-6">
                {isPreorder && (
                  <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/30">
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                      ⏳ Pre-order: This item is currently being restocked. Please allow 7–14 business days for delivery.
                    </p>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">Qty:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2.5 hover:bg-muted transition-colors">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)} className="p-2.5 hover:bg-muted transition-colors">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* BAC Water Add-on */}
                {bacWaterProduct && bacWaterVariant && !isBacWater && (
                  <div className={`rounded-lg border transition-colors ${addBacWater ? 'border-primary bg-primary/5' : 'border-border bg-surface-elevated'} p-3`}>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addBacWater}
                        onChange={(e) => setAddBacWater(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          {bacWaterImage && (
                            <img src={bacWaterImage.url} alt={bacWaterImage.altText || "BAC Water"} className="w-10 h-10 rounded-md object-cover shrink-0" />
                          )}
                          <div>
                            <span className="text-sm font-medium block">Add BAC Water 10ml</span>
                            <span className="text-xs text-muted-foreground">For reconstitution — ${bacWaterPrice.toFixed(2)} each</span>
                          </div>
                        </div>
                        {addBacWater && (
                          <div className="flex items-center gap-2 mt-2 ml-12">
                            <span className="text-xs text-muted-foreground">Qty:</span>
                            <div className="flex items-center border border-border rounded-md">
                              <button onClick={() => setBacWaterQty(q => Math.max(1, q - 1))} className="p-1.5 hover:bg-muted transition-colors">
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{bacWaterQty}</span>
                              <button onClick={() => setBacWaterQty(q => q + 1)} className="p-1.5 hover:bg-muted transition-colors">
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </label>
                  </div>
                )}

                <button
                  onClick={handleAddToCart}
                  disabled={cartLoading}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {cartLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                    <ShoppingCart className="h-5 w-5" /> {isPreorder ? 'Pre-order' : 'Add to Cart'} — {currency === 'AUD' ? '$' : currency}{totalPrice.toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Research warning */}
            <div className="p-3 bg-surface-elevated rounded-lg border border-border mb-6">
              <p className="text-xs text-muted-foreground flex items-start gap-2">
                <FlaskConical className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span><strong>Research Use Only.</strong> This product is not intended for human consumption.</span>
              </p>
            </div>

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
                      {a.render ? a.render() : a.content}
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
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky ATC */}
      {(available || isPreorder) && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 md:hidden z-40">
          <button
            onClick={handleAddToCart}
            disabled={cartLoading}
            className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {cartLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" /> {isPreorder ? 'Pre-order' : 'Add to Cart'} — {currency === 'AUD' ? '$' : currency}{totalPrice.toFixed(2)}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
