import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CATEGORIES, PRODUCTS, formatCurrency } from "../data/products";
import { useStore } from "../context/StoreContext";

const SEARCH_HINTS = [
  "Healthcare",
  "Skin Care",
  "Hair Care",
  "Personal Care",
  "Wellness",
  "Face Serum",
  "Herbal Tonics",
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, wishlistIds, setCartOpen, setWishlistOpen } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hintIdx, setHintIdx] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHintIdx((prev) => (prev + 1) % SEARCH_HINTS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  // Allow closing the mobile menu with the Escape key.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
  };

  const activeHint = SEARCH_HINTS[hintIdx];
  const isHome = location.pathname === "/";

  return (
    <header
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 w-full border-b border-white/50 bg-[#EAF3FA]/65 backdrop-blur-md shadow-[0_12px_32px_-24px_rgba(18,63,145,0.45)] transition-colors duration-300`}
    >
      {/* Main Header Row */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 lg:px-8">
        {/* Left: Hamburger + Official Logo */}
        <div className="flex items-center gap-1.5 min-w-0 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#CBD5E1] bg-white/80 p-2 text-[#172B4D] transition-colors hover:bg-[#EAF3FA] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <BrandLogo variant="light" />
        </div>

        {/* Center Pill Navigation */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:flex items-center gap-0.5 rounded-full border border-white/25 bg-[#0D2144]/40 px-1 py-1 backdrop-blur-md shadow-[0_10px_28px_-10px_rgba(4,12,28,0.5)]"
        >
          <Link
            to="/"
            aria-current={isHome ? "page" : undefined}
            className={`rounded-full px-2 xl:px-3 py-1.5 text-[11px] xl:text-xs whitespace-nowrap transition-colors ${
              isHome
                ? "bg-white/25 font-semibold text-white"
                : "font-medium text-white/85 hover:bg-white/15 hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            to="/shop"
            aria-current={location.pathname === "/shop" ? "page" : undefined}
            className={`rounded-full px-2 xl:px-3 py-1.5 text-[11px] xl:text-xs whitespace-nowrap transition-colors ${
              location.pathname === "/shop"
                ? "bg-white/25 font-semibold text-white"
                : "font-medium text-white/85 hover:bg-white/15 hover:text-white"
            }`}
          >
            All Products
          </Link>
          {CATEGORIES.map((cat) => {
            const isActive =
              location.pathname === `/category/${cat.routeSlug}`;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.routeSlug}`}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-2 xl:px-3 py-1.5 text-[11px] xl:text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-white/25 font-semibold text-white"
                    : "font-medium text-white/85 hover:bg-white/15 hover:text-white"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search Bar (frosted pill) */}
        <div className="relative hidden md:block lg:hidden xl:block w-44 2xl:w-52 shrink-0">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/75" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => {
                window.setTimeout(() => setSearchFocused(false), 180);
              }}
              placeholder=""
              aria-label="Search products"
              className="w-full rounded-full border border-white/25 bg-[#0D2144]/40 py-1.5 pl-9 pr-3 text-xs text-white backdrop-blur-md placeholder:text-white/75 focus:border-white/55 focus:bg-[#0D2144]/65 focus:outline-none"
            />

            {searchQuery.length === 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-9 right-3 flex items-center overflow-hidden text-xs text-white/75"
              >
                <span className="mr-1 whitespace-nowrap">Search for</span>
                <span
                  key={activeHint}
                  className="animate-placeholder-word inline-block truncate font-semibold text-[#93D5FF]"
                >
                  {activeHint}...
                </span>
              </div>
            )}
          </form>

          {/* Instant Search Dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute top-full right-0 z-50 mt-1.5 w-80 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-xl">
              {quickResults.length === 0 ? (
                <div className="p-4 text-sm text-[#64748B]">
                  No products matched &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <ul>
                  {quickResults.map((item) => (
                    <li
                      key={item.id}
                      className="border-b border-[#F1F5F9] last:border-none"
                    >
                      <Link
                        to={`/products/${item.slug}`}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setSearchFocused(false);
                          navigate(`/products/${item.slug}`);
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#EAF3FA]/60 transition-colors"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-10 w-10 rounded-md bg-[#F6FAFE] object-contain p-1 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#172B4D]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {item.category} · {item.packSize}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#123F91] shrink-0">
                          {formatCurrency(item.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="bg-[#F8FAFC] px-4 py-2.5">
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setSearchFocused(false);
                        navigate(
                          `/shop?q=${encodeURIComponent(searchQuery.trim())}`
                        );
                      }}
                      className="flex w-full items-center justify-between text-xs font-semibold text-[#123F91] hover:text-[#087CC5] cursor-pointer"
                    >
                      <span>View all results for &ldquo;{searchQuery}&rdquo;</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <Link
            to="/track-order"
            aria-label="Track Order"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0D2144]/40 p-2 text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <Truck className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Open wishlist with ${wishlistIds.length} items`}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0D2144]/40 p-2 text-white backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer"
          >
            <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#087CC5] px-1 text-[10px] font-bold text-white">
                {wishlistIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0D2144]/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-[#123F91]">
              {cartCount}
            </span>
            <ArrowUpRight className="hidden sm:inline h-3.5 w-3.5 text-white/80" />
          </button>
        </div>
      </div>

      {/* Mobile Search Bar with Rotating Category Placeholder */}
      <div className="px-3 py-2 sm:px-6 md:hidden">
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder=""
            aria-label="Search products on mobile"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white/95 py-2 pl-9 pr-11 text-sm text-[#172B4D] focus:border-[#087CC5] focus:bg-white focus:outline-none"
          />

          {searchQuery.length === 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-9 right-11 flex items-center overflow-hidden text-sm text-[#64748B]"
            >
              <span className="mr-1.5 whitespace-nowrap">Search</span>
              <span
                key={`mob-${activeHint}`}
                className="animate-placeholder-word inline-block truncate font-semibold text-[#123F91]"
              >
                {activeHint}...
              </span>
            </div>
          )}

          <button
            type="submit"
            aria-label="Search products"
            className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#123F91] text-white transition-colors hover:bg-[#087CC5] cursor-pointer"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-112px)] overflow-y-auto border-t border-[#E2E8F0] bg-white px-3 py-4 space-y-4 sm:px-6 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isHome ? "page" : undefined}
              className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                isHome
                  ? "border-[#087CC5] bg-[#EAF3FA] font-semibold text-[#123F91]"
                  : "border-[#E2E8F0] text-[#172B4D] hover:bg-[#EAF3FA]"
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={location.pathname === "/shop" ? "page" : undefined}
              className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                location.pathname === "/shop"
                  ? "border-[#087CC5] bg-[#EAF3FA] font-semibold text-[#123F91]"
                  : "border-[#E2E8F0] text-[#172B4D] hover:bg-[#EAF3FA]"
              }`}
            >
              All Products
            </Link>
            <Link
              to="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={
                location.pathname === "/track-order" ? "page" : undefined
              }
              className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                location.pathname === "/track-order"
                  ? "border-[#087CC5] bg-[#EAF3FA] font-semibold text-[#123F91]"
                  : "border-[#E2E8F0] text-[#172B4D] hover:bg-[#EAF3FA]"
              }`}
            >
              Track Order
            </Link>
            {CATEGORIES.map((cat) => {
              const isActive =
                location.pathname === `/category/${cat.routeSlug}`;
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.routeSlug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-[#087CC5] bg-[#EAF3FA] font-semibold text-[#123F91]"
                      : "border-[#E2E8F0] text-[#172B4D] hover:bg-[#EAF3FA]"
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>

          <div className="flex gap-2 border-t border-[#E2E8F0] pt-3">
            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 rounded-lg bg-[#123F91] px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#087CC5] transition-colors"
            >
              View Cart ({cartCount})
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setWishlistOpen(true);
              }}
              className="flex-1 rounded-lg border border-[#123F91] px-3 py-2.5 text-center text-sm font-semibold text-[#123F91] hover:bg-[#EAF3FA] transition-colors cursor-pointer"
            >
              Wishlist ({wishlistIds.length})
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
