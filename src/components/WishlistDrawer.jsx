import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { PRODUCTS, formatCurrency } from "../data/products";

export function WishlistDrawer() {
  const {
    wishlistOpen,
    setWishlistOpen,
    wishlistIds,
    toggleWishlist,
    addToCart,
    setCartOpen,
  } = useStore();

  if (!wishlistOpen) return null;

  const wishlistProducts = [...wishlistIds]
    .reverse()
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter(Boolean);

  const handleAddToCart = (productId) => {
    addToCart(productId, 1, false);
    setWishlistOpen(false);
    setCartOpen(true);
  };

  const handleAddAllToCart = () => {
    wishlistProducts.forEach((product) => addToCart(product.id, 1, false));
    setWishlistOpen(false);
    setCartOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist Drawer"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#172B4D]/45 transition-opacity"
        onClick={() => setWishlistOpen(false)}
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-[#087CC5]" />
            <h2 className="text-base font-bold text-[#172B4D]">
              Your Wishlist ({wishlistProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist drawer"
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EAF3FA] hover:text-[#123F91] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {wishlistProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF3FA] text-[#123F91]">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#172B4D]">
                Your wishlist is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#64748B]">
                Tap the heart icon on any product to save it here for later.
              </p>
              <Link
                to="/shop"
                onClick={() => setWishlistOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123F91] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E8F0]">
              {wishlistProducts.map((product) => (
                <li key={product.id} className="flex gap-3.5 py-4">
                  <Link
                    to={`/products/${product.slug}`}
                    onClick={() => setWishlistOpen(false)}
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
                        onClick={() => setWishlistOpen(false)}
                        className="text-sm font-semibold text-[#172B4D] line-clamp-2 hover:text-[#123F91]"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[#64748B] hover:text-red-600 p-1 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <span className="mt-0.5 text-xs text-[#64748B]">
                      {product.category} · {product.packSize}
                    </span>

                    <div className="mt-1.5 flex items-baseline gap-2 flex-wrap">
                      <span className="text-sm font-bold text-[#172B4D]">
                        {formatCurrency(product.price)}
                      </span>
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <span className="text-xs text-[#64748B] line-through">
                            {formatCurrency(product.originalPrice)}
                          </span>
                        )}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#123F91] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                        Add to Cart
                      </button>
                      <Link
                        to={`/products/${product.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#172B4D] transition-colors hover:bg-[#EAF3FA] hover:border-[#087CC5] hover:text-[#123F91]"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {wishlistProducts.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
            <button
              type="button"
              onClick={handleAddAllToCart}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123F91] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Add All to Cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
