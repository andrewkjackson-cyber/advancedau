import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { getBestSellers } from "@/data/products";

const Cart = () => {
  const { items, updateQuantity, removeItem, subtotal, freeShippingThreshold, amountToFreeShipping } = useCart();
  const suggestions = getBestSellers().filter(p => !items.find(i => i.product.id === p.id)).slice(0, 4);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <h1 className="font-display font-bold text-3xl md:text-4xl mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="font-display font-semibold text-xl mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some products to get started.</p>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
              <ArrowLeft className="h-4 w-4" /> Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Free shipping bar */}
              <div className="p-4 bg-surface-elevated rounded-xl border border-border">
                {amountToFreeShipping > 0 ? (
                  <>
                    <p className="text-sm text-muted-foreground mb-2">
                      Add <span className="font-semibold text-foreground">${amountToFreeShipping.toFixed(2)}</span> more for free shipping
                    </p>
                    <div className="h-2 bg-border rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-success font-medium">🎉 You qualify for free shipping!</p>
                )}
              </div>

              {/* Cart items */}
              <div className="border border-border rounded-xl overflow-hidden">
                {items.map((item, i) => (
                  <div key={item.product.id} className={`flex gap-4 p-4 ${i < items.length - 1 ? "border-b border-border" : ""}`}>
                    <Link to={`/product/${item.product.slug}`} className="shrink-0">
                      <img src={item.product.image} alt={item.product.title} className="w-20 h-20 object-cover rounded-lg bg-surface-elevated" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.slug}`} className="font-display font-semibold text-sm hover:text-primary transition-colors">
                        {item.product.title}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.product.packSize}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 border border-border rounded hover:bg-muted transition-colors">
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 border border-border rounded hover:bg-muted transition-colors">
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => removeItem(item.product.id)} className="ml-2 p-1.5 text-muted-foreground hover:text-destructive transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="font-display font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-surface-elevated rounded-xl border border-border p-6 space-y-4">
                <h2 className="font-display font-bold text-lg">Order Summary</h2>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">{amountToFreeShipping <= 0 ? "Free" : "Calculated at checkout"}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="font-display font-bold">Total</span>
                  <span className="font-display font-bold text-xl">${subtotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Proceed to Checkout
                </button>
                <Link to="/shop" className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Continue Shopping
                </Link>
                <p className="text-xs text-muted-foreground text-center pt-2">
                  All products are for research use only.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Suggestions */}
        {suggestions.length > 0 && items.length > 0 && (
          <section className="mt-16 pt-8 border-t border-border">
            <h2 className="font-display font-bold text-2xl mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {suggestions.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Cart;
