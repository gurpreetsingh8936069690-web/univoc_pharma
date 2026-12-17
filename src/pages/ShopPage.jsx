import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Heart,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { CatalogueImageCollage } from "../components/CatalogueImageCollage";
import { useStore } from "../context/StoreContext";

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlistIds } = useStore();

  const urlCategory = searchParams.get("category") ?? "All";
  const urlQuery = searchParams.get("q") ?? "";
  const urlWishlist = searchParams.get("wishlist") === "true";
  const initialSort = searchParams.get("sort") ?? "popularity";

  const selectedCategory = CATEGORIES.some((c) => c.name === urlCategory)
    ? urlCategory
    : "All";
  const wishlistOnly = urlWishlist;

  const [localSearchOverride, setLocalSearchOverride] = useState(null);
  const searchInput =
    localSearchOverride && localSearchOverride.baseUrlQuery === urlQuery
      ? localSearchOverride.value
      : urlQuery;

  const setSearchInput = (val) => {
    setLocalSearchOverride({ baseUrlQuery: urlQuery, value: val });
  };

  const [pricePreset, setPricePreset] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const productsScrollRef = useRef(null);

  const scrollProducts = (direction) => {
    const el = productsScrollRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 520);
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  const handleCategorySelect = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next, { replace: true });
  };

  const setWishlistOnly = (checked) => {
    const next = new URLSearchParams(searchParams);
    if (checked) {
      next.set("wishlist", "true");
    } else {
      next.delete("wishlist");
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setLocalSearchOverride(null);
    setPricePreset("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("popularity");
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchInput.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }

      if (wishlistOnly && !wishlistIds.includes(product.id)) {
        return false;
      }

      if (q) {
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.shortDescription.toLowerCase().includes(q) ||
          product.subtitle.toLowerCase().includes(q);
        if (!matches) return false;
      }

      if (pricePreset === "under-200" && product.price >= 200) return false;
      if (
        pricePreset === "200-400" &&
        (product.price < 200 || product.price > 400)
      ) {
        return false;
      }
      if (pricePreset === "above-400" && product.price <= 400) return false;

      const parsedMin = minPrice ? Number(minPrice) : null;
      const parsedMax = maxPrice ? Number(maxPrice) : null;
      if (
        parsedMin !== null &&
        !Number.isNaN(parsedMin) &&
        product.price < parsedMin
      ) {
        return false;
      }
      if (
        parsedMax !== null &&
        !Number.isNaN(parsedMax) &&
        product.price > parsedMax
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "discount": {
        const disc = (p) =>
          p.originalPrice && p.originalPrice > p.price
            ? ((p.originalPrice - p.price) / p.originalPrice) * 100
            : 0;
        sorted.sort((a, b) => disc(b) - disc(a));
        break;
      }
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popularity":
      default:
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return sorted;
  }, [
    selectedCategory,
    wishlistOnly,
    wishlistIds,
    searchInput,
    pricePreset,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const FilterPanel = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-bold text-[#172B4D]">Categories</h3>
        <div className="mt-3 max-h-48 space-y-1.5 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:#BAE0F7_transparent]">
          <button
            type="button"
            onClick={() => handleCategorySelect("All")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#EAF3FA] font-semibold text-[#123F91]"
                : "text-[#172B4D] hover:bg-[#F8FAFC]"
            }`}
          >
            <span>All Categories</span>
            <span className="text-xs text-[#64748B]">{PRODUCTS.length}</span>
          </button>

          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter(
              (p) => p.category === cat.name
            ).length;
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategorySelect(cat.name)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer ${
                  active
                    ? "bg-[#EAF3FA] font-semibold text-[#123F91]"
                    : "text-[#172B4D] hover:bg-[#F8FAFC]"
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs text-[#64748B]">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filters */}
      <div className="border-t border-[#E2E8F0] pt-5">
        <h3 className="text-sm font-bold text-[#172B4D]">Price Range</h3>
        <div className="mt-3 space-y-2">
          {[
            { id: "all", label: "All Prices" },
            { id: "under-200", label: "Under ₹200" },
            { id: "200-400", label: "₹200 – ₹400" },
            { id: "above-400", label: "Above ₹400" },
          ].map((preset) => (
            <label
              key={preset.id}
              className="flex items-center gap-2.5 text-sm text-[#172B4D] cursor-pointer"
            >
              <input
                type="radio"
                name="pricePreset"
                checked={pricePreset === preset.id}
                onChange={() => setPricePreset(preset.id)}
                className="accent-[#123F91]"
              />
              <span>{preset.label}</span>
            </label>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="min-price"
              className="block text-[11px] font-medium text-[#64748B]"
            >
              Min (₹)
            </label>
            <input
              id="min-price"
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
              className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-sm text-[#172B4D] focus:border-[#087CC5] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="max-price"
              className="block text-[11px] font-medium text-[#64748B]"
            >
              Max (₹)
            </label>
            <input
              id="max-price"
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="1000"
              className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-sm text-[#172B4D] focus:border-[#087CC5] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Wishlist toggle */}
      <div className="border-t border-[#E2E8F0] pt-5">
        <label className="flex items-center justify-between gap-2 text-sm font-medium text-[#172B4D] cursor-pointer">
          <span className="inline-flex items-center gap-2">
            <Heart className="h-4 w-4 text-[#087CC5]" />
            Saved Wishlist Only
          </span>
          <input
            type="checkbox"
            checked={wishlistOnly}
            onChange={(e) => setWishlistOnly(e.target.checked)}
            className="h-4 w-4 accent-[#123F91]"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={resetAllFilters}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#172B4D] hover:bg-[#EAF3FA] hover:text-[#123F91] transition-colors cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Opening Product Image Collage */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <CatalogueImageCollage />
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3 mb-4">
                <SlidersHorizontal className="h-4 w-4 text-[#123F91]" />
                <h2 className="text-sm font-bold uppercase tracking-wide text-[#172B4D]">
                  Filters
                </h2>
              </div>
              {FilterPanel}
            </div>
          </aside>

          {/* Products Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex lg:hidden items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#172B4D] hover:bg-[#EAF3FA] cursor-pointer"
                >
                  <Filter className="h-4 w-4 text-[#123F91]" />
                  Filters
                </button>

                <div className="relative flex-1 max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Filter by product name..."
                    aria-label="Filter catalogue by keyword"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-3 text-sm text-[#172B4D] focus:border-[#087CC5] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="text-xs sm:text-sm text-[#64748B]">
                  Showing{" "}
                  <strong className="text-[#172B4D]">
                    {filteredProducts.length}
                  </strong>{" "}
                  of {PRODUCTS.length}
                </span>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#172B4D] focus:border-[#087CC5] focus:outline-none"
                >
                  <option value="popularity">Sort: Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Highest Discount</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-white px-6 py-16 text-center">
                <p className="text-base font-semibold text-[#172B4D]">
                  {wishlistOnly && wishlistIds.length === 0
                    ? "Your wishlist is empty"
                    : "No products match your selected filters."}
                </p>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  {wishlistOnly && wishlistIds.length === 0
                    ? "Tap the heart icon on any product to save it here for later."
                    : "Try clearing your search keyword or adjusting the category and price range."}
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123F91] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  {wishlistOnly ? "Browse All Products" : "Clear All Filters"}
                </button>
              </div>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Scroll to explore all {filteredProducts.length} products
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollProducts(-1)}
                      aria-label="Scroll products left"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#172B4D] transition-colors hover:border-[#087CC5] hover:bg-[#EAF3FA] hover:text-[#123F91] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollProducts(1)}
                      aria-label="Scroll products right"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#172B4D] transition-colors hover:border-[#087CC5] hover:bg-[#EAF3FA] hover:text-[#123F91] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={productsScrollRef}
                  className="products-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-4 pt-1"
                >
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="w-[230px] sm:w-[245px] shrink-0 snap-start h-full"
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product Filters"
        >
          <div
            className="fixed inset-0 bg-[#172B4D]/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-white p-5 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 mb-4">
              <span className="text-base font-bold text-[#172B4D]">
                Filter Products
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-lg p-1 text-[#64748B] hover:bg-[#EAF3FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-lg bg-[#123F91] py-2.5 text-sm font-semibold text-white"
            >
              Show {filteredProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
