import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Check,
  ChevronRight,
  Heart,
  Info,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import {
  PRODUCTS,
  formatCurrency,
  getDiscountPercentage,
  getProductBySlug,
} from "../data/products";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "../components/ProductCard";

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#172B4D]">
          Product Not Found
        </h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The requested product URL does not match any item in our catalogue.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-lg bg-[#123F91] px-6 py-3 text-sm font-semibold text-white hover:bg-[#087CC5]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const relatedProducts = [...sameCategory, ...others].slice(0, 4);

  return (
    <ProductDetailInner
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}

function ProductDetailInner({ product, relatedProducts }) {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");

  const discount = getDiscountPercentage(product);
  const wishlisted = isWishlisted(product.id);

  const handleBuyNow = () => {
    addToCart(product.id, quantity, false);
    navigate("/checkout");
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-xs sm:text-sm text-[#64748B] sm:px-6 lg:px-8 overflow-x-auto whitespace-nowrap"
        >
          <Link to="/" className="hover:text-[#123F91]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#123F91]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="font-medium text-[#172B4D] truncate">
            {product.name}
          </span>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className={`relative aspect-square w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F6FAFE] ${
                product.isSamplePrototype ? "p-6 sm:p-10" : ""
              }`}
            >
              <img
                src={product.images[selectedImageIdx] ?? product.images[0]}
                alt={`${product.name} view ${selectedImageIdx + 1}`}
                className={`h-full w-full ${
                  product.isSamplePrototype ? "object-contain" : "object-cover"
                }`}
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 rounded-md bg-[#123F91] px-2.5 py-1 text-xs font-semibold text-white">
                  {discount}% OFF
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View product image ${idx + 1}`}
                  className={`h-20 w-20 rounded-xl border p-2 bg-[#F6FAFE] transition-all cursor-pointer ${
                    selectedImageIdx === idx
                      ? "border-[#123F91] ring-2 ring-[#123F91]/20"
                      : "border-[#E2E8F0] hover:border-[#087CC5]"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087CC5]">
                {product.category}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#172B4D] sm:text-3xl">
                {product.name}
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">{product.subtitle}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 text-sm">
              <div className="inline-flex items-center gap-1 rounded-md bg-[#EAF3FA] px-2 py-0.5 font-semibold text-[#172B4D]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </div>
              <span className="text-[#64748B]">
                {product.reviewCount} customer ratings
              </span>
            </div>

            {/* Price */}
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-bold text-[#172B4D]">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice &&
                  product.originalPrice > product.price && (
                    <>
                      <span className="text-base text-[#64748B] line-through">
                        {formatCurrency(product.originalPrice)}
                      </span>
                      <span className="text-sm font-semibold text-emerald-700">
                        Save{" "}
                        {formatCurrency(product.originalPrice - product.price)}{" "}
                        ({discount}% off)
                      </span>
                    </>
                  )}
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Inclusive of applicable taxes · Pack size:{" "}
                {product.packSize}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#172B4D]">
              {product.description}
            </p>

            {/* Highlights */}
            <div>
              <h2 className="text-sm font-bold text-[#172B4D]">
                Product Highlights
              </h2>
              <ul className="mt-2.5 space-y-2">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#64748B]"
                  >
                    <Check className="h-4 w-4 text-[#087CC5] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#172B4D] hover:bg-[#EAF3FA] rounded-l-lg cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-[#172B4D]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="p-3 text-[#172B4D] hover:bg-[#EAF3FA] rounded-r-lg cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                    wishlisted
                      ? "border-[#087CC5] bg-[#EAF3FA] text-[#123F91]"
                      : "border-[#CBD5E1] bg-white text-[#172B4D] hover:border-[#087CC5]"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wishlisted ? "fill-[#123F91]" : ""}`}
                  />
                  {wishlisted ? "Saved in Wishlist" : "Save"}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity, true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123F91] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#123F91] bg-white px-6 py-3.5 text-sm font-semibold text-[#123F91] hover:bg-[#EAF3FA] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>

            {/* Info Strip */}
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#E2E8F0] bg-[#EAF3FA]/45 p-4 sm:grid-cols-2 text-xs text-[#172B4D]">
              <div className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 text-[#087CC5] shrink-0" />
                <span>Free delivery on orders above ₹499</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#087CC5] shrink-0" />
                <span>Clear-label packaging details included</span>
              </div>
            </div>
          </div>
        </div>

        {/* Information Tabs */}
        <div className="mt-14 rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
          <div className="flex flex-wrap border-b border-[#E2E8F0] bg-[#F8FAFC]">
            {[
              { id: "overview", label: "Overview & Usage" },
              { id: "specs", label: "Specifications & Ingredients" },
              { id: "shipping", label: "Delivery Information" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-sm font-semibold transition-colors cursor-pointer border-b-2 ${
                  activeTab === tab.id
                    ? "border-[#123F91] bg-white text-[#123F91]"
                    : "border-transparent text-[#64748B] hover:text-[#172B4D]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === "overview" && (
              <div className="space-y-4 max-w-3xl text-sm leading-relaxed text-[#172B4D]">
                <p>{product.description}</p>
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <h3 className="font-semibold text-[#172B4D]">
                    Suggested Usage Direction
                  </h3>
                  <p className="mt-1 text-[#64748B]">
                    {product.usageDirection}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="max-w-2xl">
                <p className="mb-4 text-xs text-[#64748B]">
                  Ingredient and packaging details reflect the supplied Univoc
                  Pharma product information. Please read the product label
                  before use.
                </p>
                <dl className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0]">
                  {product.ingredientsOrSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#172B4D] sm:col-span-2">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-[#64748B]">
                <div className="flex items-start gap-2.5 rounded-xl border border-[#CFE3F4] bg-[#EAF3FA]/60 p-4 text-[#172B4D]">
                  <Info className="h-5 w-5 text-[#123F91] shrink-0 mt-0.5" />
                  <p>
                    Orders placed on checkout are confirmed with your saved
                    contact and delivery details, and can be tracked from the
                    Track Order page.
                  </p>
                </div>
                <p>
                  Standard shipping is complimentary on cart totals of ₹499 or
                  more, and ₹49 on orders below ₹499.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-bold text-[#172B4D]">
              Related Products
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
