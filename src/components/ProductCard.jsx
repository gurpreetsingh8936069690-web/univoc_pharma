import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { formatCurrency, getDiscountPercentage } from "../data/products";
import { useStore } from "../context/StoreContext";

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const discount = getDiscountPercentage(product);
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-white overflow-hidden transition-all duration-200 hover:border-[#BAE0F7] hover:shadow-md">
      {/* Image area */}
      <div className="relative aspect-square w-full bg-[#F6FAFE] overflow-hidden">
        <Link
          to={`/products/${product.slug}`}
          className={`block h-full w-full ${product.isSamplePrototype ? "p-4" : ""}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
              product.isSamplePrototype ? "object-contain" : "object-cover"
            }`}
          />
        </Link>

        {/* Discount tag */}
        {discount > 0 && (
          <div className="absolute top-2.5 left-2.5 pointer-events-none">
            <span className="inline-flex items-center rounded-md bg-[#123F91] px-1.5 py-0.5 text-[10px] font-semibold text-white">
              {discount}% OFF
            </span>
          </div>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border transition-colors cursor-pointer ${
            wishlisted
              ? "bg-[#EAF3FA] border-[#087CC5] text-[#123F91]"
              : "bg-white/95 border-[#E2E8F0] text-[#64748B] hover:text-[#123F91] hover:border-[#BAE0F7]"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? "fill-[#123F91]" : ""}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
          <span className="font-medium text-[#087CC5]">{product.category}</span>
          <span
            className="inline-flex items-center gap-1 font-medium text-[#172B4D]"
            title="Customer rating"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
            <span className="text-[#64748B] font-normal">
              ({product.reviewCount})
            </span>
          </span>
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="mt-1 text-sm font-semibold text-[#172B4D] leading-snug line-clamp-2 hover:text-[#123F91] transition-colors"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-[11px] text-[#64748B] line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Price row */}
        <div className="mt-auto pt-2.5 flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-bold text-[#172B4D]">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[11px] text-[#64748B] line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
          <span className="ml-auto text-[10px] text-[#64748B]">
            {product.packSize}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, true)}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-[#123F91] px-2.5 py-2 text-[11px] sm:text-xs font-semibold text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            Add to Cart
          </button>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-2 text-[11px] sm:text-xs font-semibold text-[#172B4D] transition-colors hover:bg-[#EAF3FA] hover:border-[#087CC5] hover:text-[#123F91]"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
