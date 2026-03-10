import { Link } from "react-router-dom";
import { ShoppingCart, Clock } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const isComingSoon = product.comingSoon;

  return (
    <div className={`group bg-card rounded-xl border border-border overflow-hidden transition-all duration-300 ${isComingSoon ? 'opacity-60 grayscale' : 'hover:shadow-lg'}`}>
      {/* Image */}
      <div className="relative block aspect-square overflow-hidden bg-surface-elevated">
        {isComingSoon ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </Link>
        )}
        {isComingSoon && (
          <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
            <span className="bg-muted text-muted-foreground text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Coming Soon
            </span>
          </div>
        )}
        {!isComingSoon && discount > 0 && (
          <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2.5 py-1 rounded-md">
            {discount}% OFF
          </span>
        )}
        {!isComingSoon && !product.inStock && (
          <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
            <span className="bg-background text-foreground text-sm font-medium px-4 py-2 rounded-lg">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        {isComingSoon ? (
          <h3 className="font-display font-semibold text-sm mb-1 line-clamp-2">
            {product.title}
          </h3>
        ) : (
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-display font-semibold text-sm mb-1 group-hover:text-primary transition-colors line-clamp-2">
              {product.title}
            </h3>
          </Link>
        )}
        <p className="text-xs text-muted-foreground mb-3">{product.packSize}</p>
        <div className="flex items-center justify-between">
          {isComingSoon ? (
            <span className="font-display font-medium text-sm text-muted-foreground">Price TBD</span>
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg">${product.price.toFixed(2)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>
          )}
          {!isComingSoon && product.inStock && (
            <button
              onClick={() => addItem(product)}
              className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
              aria-label={`Add ${product.title} to cart`}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
