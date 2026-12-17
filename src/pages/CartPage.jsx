import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatCurrency } from "../data/products";

export function CartPage() {
  const {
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
    clearCart,
  } = useStore();

  const amountRemaining = Math.max(0, freeShippingThreshold - subtotalSale);

  return (
    <div className="bg-[#F8FAFC] min-h-[75vh] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div>
            <h1 className="text-2xl font-bold text-[#172B4D] sm:text-3xl">
              Shopping Cart
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
              (persisted locally)
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold text-[#64748B] hover:text-red-600 transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF3FA] text-[#123F91]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#172B4D]">
              Your shopping cart is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#64748B]">
              Browse our healthcare, skin care, hair care, personal care, and
              wellness products to find everyday essentials.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123F91] px-6 py-3 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2.5 rounded-xl border border-[#CFE3F4] bg-[#EAF3FA]/70 px-4 py-3 text-xs sm:text-sm text-[#172B4D]">
                <Truck className="h-4 w-4 text-[#087CC5] shrink-0" />
                {amountRemaining === 0 ? (
                  <span>
                    You qualify for <strong>Free Standard Delivery</strong> on
                    this order.
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="text-[#123F91]">
                      {formatCurrency(amountRemaining)}
                    </strong>{" "}
                    more to unlock Free Standard Delivery.
                  </span>
                )}
              </div>

              <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white">
                {cartItems.map(({ product, quantity, lineMrp, lineTotal }) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      to={`/products/${product.slug}`}
                      className="h-24 w-24 shrink-0 rounded-xl border border-[#E2E8F0] bg-[#F6FAFE] p-2.5"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-medium text-[#087CC5]">
                        {product.category}
                      </span>
                      <Link
                        to={`/products/${product.slug}`}
                        className="mt-0.5 block text-base font-semibold text-[#172B4D] hover:text-[#123F91]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {product.packSize} · Unit price:{" "}
                        {formatCurrency(product.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="p-2 text-[#172B4D] hover:bg-[#EAF3FA] rounded-l-lg cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold text-[#172B4D]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Increase quantity of ${product.name}`}
                          className="p-2 text-[#172B4D] hover:bg-[#EAF3FA] rounded-r-lg cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="text-right min-w-[76px]">
                        <p className="text-base font-bold text-[#172B4D]">
                          {formatCurrency(lineTotal)}
                        </p>
                        {lineMrp > lineTotal && (
                          <p className="text-xs text-[#64748B] line-through">
                            {formatCurrency(lineMrp)}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="rounded-lg p-2 text-[#64748B] hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F91] hover:text-[#087CC5]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-32 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#172B4D]">
                  Order Summary
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#64748B]">
                    <span>Subtotal (MRP)</span>
                    <span>{formatCurrency(subtotalMrp)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Discount</span>
                    <span>-{formatCurrency(productDiscount)}</span>
                  </div>
                  <div className="flex justify-between text-[#64748B]">
                    <span>Estimated Delivery</span>
                    <span>
                      {shippingCharge === 0
                        ? "Free"
                        : formatCurrency(shippingCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#E2E8F0] pt-3 text-base font-bold text-[#172B4D]">
                    <span>Total Amount</span>
                    <span>{formatCurrency(finalTotal)}</span>
                  </div>
                </div>

                {productDiscount > 0 && (
                  <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                    You save {formatCurrency(productDiscount)} on these items.
                  </p>
                )}

                <Link
                  to="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123F91] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
