import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";

interface ShopifyProductCardProps {
  product: ShopifyProduct;
}

const ShopifyProductCard = ({ product }: ShopifyProductCardProps) => {
  const addItem = useCartStore(state => state.addItem);
  const isLoading = useCartStore(state => state.isLoading);
  const { node } = product;
  const variant = node.variants.edges[0]?.node;
  const image = node.images.edges[0]?.node;
  const price = parseFloat(node.priceRange.minVariantPrice.amount);
  const compareAtPrice = node.compareAtPriceRange
    ? parseFloat(node.compareAtPriceRange.minVariantPrice.amount)
    : 0;
  const discount = compareAtPrice > price
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;
  const anyAvailable = node.variants.edges.some(v => v.node.availableForSale);
  const available = hasMultipleVariantsCheck(node) ? anyAvailable : (variant?.availableForSale ?? true);
  const currency = node.priceRange.minVariantPrice.currencyCode;
  const hasMultipleVariants = node.variants.edges.length > 1 && !(node.variants.edges.length === 1 && node.variants.edges[0]?.node.title === "Default Title");
  const isPreorder = (node.tags || []).some(tag => tag.toLowerCase() === 'preorder');

  const handleAddToCart = async () => {
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
  };

  return (
    <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
      <Link to={`/product/${node.handle}`} className="relative block aspect-square overflow-hidden bg-surface-elevated">
        {image ? (
          <img
            src={image.url}
            alt={image.altText || node.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            No Image
          </div>
        )}
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2.5 py-1 rounded-md">
            {discount}% OFF
          </span>
        )}
        {isPreorder && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-md">
            PRE-ORDER
          </span>
        )}
        {!available && !isPreorder && (
          <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
            <span className="bg-background text-foreground text-sm font-medium px-4 py-2 rounded-lg">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      <div className="p-4">
        <Link to={`/product/${node.handle}`}>
          <h3 className="font-display font-semibold text-sm mb-1 group-hover:text-primary transition-colors line-clamp-2">
            {node.title}
          </h3>
        </Link>
        {hasMultipleVariants && (
          <div className="flex flex-wrap gap-1 mt-1.5 mb-2">
            {node.variants.edges.map(v => (
              <span key={v.node.id} className="text-[11px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-medium">
                {v.node.title}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg">
              {hasMultipleVariants ? `From $${price.toFixed(2)}` : `${currency === 'AUD' ? '$' : currency} ${price.toFixed(2)}`}
            </span>
            {!hasMultipleVariants && discount > 0 && (
              <span className="text-sm text-muted-foreground line-through">
                ${compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
          {(available || isPreorder) && (
            <button
              onClick={handleAddToCart}
              disabled={isLoading}
              className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              aria-label={`${isPreorder ? 'Pre-order' : 'Add'} ${node.title} to cart`}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopifyProductCard;
