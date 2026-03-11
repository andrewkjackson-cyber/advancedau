import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag, ExternalLink, Loader2 } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";

const CartDrawer = () => {
  const {
    items, isDrawerOpen, setDrawerOpen, updateQuantity, removeItem,
    isLoading, isSyncing, getCheckoutUrl, syncCart,
  } = useCartStore();

  const subtotal = items.reduce((sum, i) => sum + (parseFloat(i.price.amount) * i.quantity), 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const freeShippingThreshold = 300;
  const shippingCost = 12.99;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  useEffect(() => { if (isDrawerOpen) syncCart(); }, [isDrawerOpen, syncCart]);

  const handleCheckout = () => {
    const checkoutUrl = getCheckoutUrl();
    if (checkoutUrl) {
      window.open(checkoutUrl, '_blank');
      setDrawerOpen(false);
    }
  };

  if (!isDrawerOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/40 z-50" onClick={() => setDrawerOpen(false)} />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background z-50 shadow-xl animate-slide-in-right flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart ({totalItems})
          </h2>
          <button onClick={() => setDrawerOpen(false)} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-3 bg-surface-elevated">
          {amountToFreeShipping > 0 ? (
            <>
              <p className="text-xs text-muted-foreground mb-2">
                Add <span className="font-semibold text-foreground">${amountToFreeShipping.toFixed(2)}</span> more for free shipping
              </p>
              <div className="h-1.5 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
            </>
          ) : (
            <p className="text-xs text-success font-medium">🎉 You qualify for free shipping!</p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground text-sm">Your cart is empty</p>
              <Link to="/shop" onClick={() => setDrawerOpen(false)} className="mt-4 text-sm font-medium text-primary hover:underline">
                Continue Shopping
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const image = item.product.node.images?.edges?.[0]?.node;
              return (
                <div key={item.variantId} className="flex gap-3 pb-4 border-b border-border">
                  <div className="w-16 h-16 bg-surface-elevated rounded-lg overflow-hidden shrink-0">
                    {image && <img src={image.url} alt={image.altText || item.product.node.title} className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">{item.product.node.title}</h3>
                    {item.selectedOptions.length > 0 && item.variantTitle !== "Default Title" && (
                      <p className="text-xs text-muted-foreground">{item.selectedOptions.map(o => o.value).join(' • ')}</p>
                    )}
                    <p className="text-sm font-semibold text-primary mt-0.5">${parseFloat(item.price.amount).toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="p-1 border border-border rounded hover:bg-muted transition-colors">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="p-1 border border-border rounded hover:bg-muted transition-colors">
                        <Plus className="h-3 w-3" />
                      </button>
                      <button onClick={() => removeItem(item.variantId)} className="ml-auto p-1 text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-border bg-background space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">Subtotal</span>
              <span className="font-display font-bold text-lg">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {amountToFreeShipping <= 0 ? "Free shipping" : `Shipping: $${shippingCost.toFixed(2)}`}
            </p>
            <button
              onClick={handleCheckout}
              disabled={isLoading || isSyncing}
              className="block w-full bg-primary text-primary-foreground text-center py-3 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isLoading || isSyncing ? (
                <Loader2 className="h-4 w-4 animate-spin mx-auto" />
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <ExternalLink className="h-4 w-4" /> Checkout
                </span>
              )}
            </button>
            <button onClick={() => setDrawerOpen(false)} className="block w-full text-center py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
