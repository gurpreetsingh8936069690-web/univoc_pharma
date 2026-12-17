import { Link } from "react-router-dom";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../data/products";

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    cartCount,
    subtotalMrp,
    productDiscount,
    subtotalSale,
    shippingCharge,
    finalTotal,
    freeShippingThreshold,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!cartOpen) return null;

  const amountRemaining = Math.max(0, freeShippingThreshold - subtotalSale);
  const progressPct = Math.min(
    100,
    Math.round((subtotalSale / freeShippingThreshold) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#172B4D]/45 transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#123F91]" />
            <h2 className="text-base font-bold text-[#172B4D]">
              Your Cart ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart drawer"
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EAF3FA] hover:text-[#123F91] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cartItems.length > 0 && (
          <div className="border-b border-[#E2E8F0] bg-[#EAF3FA]/65 px-5 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#172B4D]">
              <Truck className="h-4 w-4 text-[#087CC5] shrink-0" />
              {amountRemaining === 0 ? (
                <span>
                  You have unlocked free standard delivery on this order.
                </span>
              ) : (
                <span>
                  Add{" "}
                  <strong className="text-[#123F91]">
                    {formatCurrency(amountRemaining)}
                  </strong>{" "}
                  more for free delivery.
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#087CC5] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF3FA] text-[#123F91]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#172B4D]">
                Your cart is currently empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#64748B]">
                Explore our healthcare, skin care, and wellness items to add
                products to your cart.
              </p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123F91] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {cartItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-3.5 py-4">
                  <Link
                    to={`/products/${product.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="h-20 w-20 shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F6FAFE] p-2"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/products/${product.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="text-sm font-semibold text-[#172B4D] line-clamp-2 hover:text-[#123F91]"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#64748B] hover:text-red-600 p-1 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <span className="mt-0.5 text-xs text-[#64748B]">
                      {product.packSize} · {formatCurrency(product.price)} each
                    </span>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="p-1.5 text-[#172B4D] hover:bg-[#EAF3FA] rounded-l-lg cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-[#172B4D]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Increase quantity of ${product.name}`}
                          className="p-1.5 text-[#172B4D] hover:bg-[#EAF3FA] rounded-r-lg cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#172B4D]">
                        {formatCurrency(lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-[#64748B]">
                <span>Subtotal (MRP)</span>
                <span>{formatCurrency(subtotalMrp)}</span>
              </div>
              {productDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Product Savings</span>
                  <span>-{formatCurrency(productDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#64748B]">
                <span>Estimated Delivery</span>
                <span>
                  {shippingCharge === 0
                    ? "Free"
                    : formatCurrency(shippingCharge)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-base font-bold text-[#172B4D]">
                <span>Total</span>
                <span>{formatCurrency(finalTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#172B4D] hover:bg-[#EAF3FA] hover:border-[#087CC5] transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-[#123F91] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
