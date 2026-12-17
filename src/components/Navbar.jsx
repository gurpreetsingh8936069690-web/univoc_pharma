import { useEffect, useMemo, useRef, useState } from "react";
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
  const [hideNavbar, setHideNavbar] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHintIdx((prev) => (prev + 1) % SEARCH_HINTS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  // Close the mobile menu and reveal the navbar whenever the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
    setHideNavbar(false);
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

  // Hide the navbar while scrolling down and bring it back when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0;
        const y = window.scrollY;
        const delta = y - lastY;

        setIsScrolled(y > 12);

        if (mobileMenuOpen || y <= 90) {
          setHideNavbar(false);
        } else if (delta > 6) {
          setHideNavbar(true);
        } else if (delta < -6) {
          setHideNavbar(false);
        }

        lastY = y;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
    };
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
  const isHomeHeroOverlay =
    location.pathname === "/" && !isScrolled && !mobileMenuOpen;

  return (
    <header
      onFocusCapture={() => setHideNavbar(false)}
      className={`${
        location.pathname === "/" ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-40 w-full transition-[background-color,transform,box-shadow,border-color] duration-300 ease-out will-change-transform ${
        isHomeHeroOverlay
          ? "border-b border-transparent bg-transparent shadow-none"
          : isScrolled
          ? "border-b border-[#D7E3F0] bg-white/95 backdrop-blur-md shadow-[0_12px_32px_-22px_rgba(18,63,145,0.45)]"
          : "border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md"
      } ${hideNavbar ? "-translate-y-full" : "translate-y-0"}`}
    >
      {/* Main Header Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 lg:px-8">
        {/* Left: Hamburger + Official Logo */}
        <div className="flex items-center gap-1.5 min-w-0 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex lg:hidden items-center justify-center rounded-lg border p-2 transition-colors cursor-pointer ${
              isHomeHeroOverlay
                ? "border-white/30 bg-[#0D2144]/45 text-white backdrop-blur-md hover:bg-white/20"
                : "border-[#E2E8F0] text-[#172B4D] hover:bg-[#EAF3FA]"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <BrandLogo variant={isHomeHeroOverlay ? "light" : "dark"} />
        </div>

        {/* Center Pill Navigation (shown on Homepage Hero Overlay like prototype) */}
        {isHomeHeroOverlay ? (
          <nav
            aria-label="Primary categories"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-white/25 bg-[#0D2144]/40 px-1.5 py-1 backdrop-blur-md shadow-[0_10px_28px_-10px_rgba(4,12,28,0.5)]"
          >
            <Link
              to="/"
              className="rounded-full bg-white/25 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white whitespace-nowrap transition-colors"
            >
              All Products
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.routeSlug}`}
                className="rounded-full px-2.5 xl:px-3 py-1.5 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white whitespace-nowrap transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        ) : null}

        {/* Desktop Search Bar (compact frosted pill over Hero Overlay, full width otherwise) */}
        <div
          className={`relative hidden md:block ${
            isHomeHeroOverlay ? "w-44 xl:w-52 shrink-0" : "flex-1 max-w-xl mx-4"
          }`}
        >
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search
              className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 ${
                isHomeHeroOverlay ? "left-3 text-white/75" : "left-3.5 text-[#64748B]"
              }`}
            />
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
              className={
                isHomeHeroOverlay
                  ? "w-full rounded-full border border-white/25 bg-[#0D2144]/40 py-1.5 pl-9 pr-3 text-xs text-white backdrop-blur-md focus:border-white/55 focus:bg-[#0D2144]/65 focus:outline-none"
                  : "w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-10 pr-20 text-sm text-[#172B4D] focus:border-[#087CC5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#087CC5]/15"
              }
            />

            {searchQuery.length === 0 && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 flex items-center overflow-hidden ${
                  isHomeHeroOverlay
                    ? "left-9 right-3 text-xs text-white/75"
                    : "left-10 right-20 text-sm text-[#64748B]"
                }`}
              >
                <span className="mr-1 whitespace-nowrap">Search for</span>
                <span
                  key={activeHint}
                  className={`animate-placeholder-word inline-block truncate font-semibold ${
                    isHomeHeroOverlay ? "text-[#93D5FF]" : "text-[#123F91]"
                  }`}
                >
                  {activeHint}...
                </span>
              </div>
            )}

            {!isHomeHeroOverlay && (
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-[#123F91] px-3 py-1 text-xs font-semibold text-white hover:bg-[#087CC5] transition-colors cursor-pointer"
              >
                Search
              </button>
            )}
          </form>

          {/* Instant Search Dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div
              className={`absolute top-full mt-1.5 rounded-xl border border-[#E2E8F0] bg-white shadow-xl overflow-hidden z-50 ${
                isHomeHeroOverlay ? "right-0 w-80" : "left-0 right-0"
              }`}
            >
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
            className={`inline-flex items-center gap-1.5 transition-colors ${
              isHomeHeroOverlay
                ? "rounded-full border border-white/25 bg-[#0D2144]/40 p-2 text-white backdrop-blur-md hover:bg-white/20"
                : "rounded-lg px-2 py-1.5 text-sm font-medium text-[#172B4D] hover:bg-[#EAF3FA] hover:text-[#123F91] sm:px-2.5"
            }`}
          >
            <Truck className="h-4 w-4 sm:h-5 sm:w-5" />
            {!isHomeHeroOverlay && (
              <span className="hidden xl:inline">Track Order</span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Open wishlist with ${wishlistIds.length} items`}
            className={`relative inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isHomeHeroOverlay
                ? "rounded-full border border-white/25 bg-[#0D2144]/40 p-2 text-white backdrop-blur-md hover:bg-white/20"
                : "rounded-lg px-2 py-1.5 text-sm font-medium text-[#172B4D] hover:bg-[#EAF3FA] hover:text-[#123F91] sm:px-2.5"
            }`}
          >
            <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            {!isHomeHeroOverlay && (
              <span className="hidden xl:inline">Wishlist</span>
            )}
            {wishlistIds.length > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#087CC5] px-1 text-[10px] font-bold text-white">
                {wishlistIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Shopping cart with ${cartCount} items`}
            className={`relative inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              isHomeHeroOverlay
                ? "rounded-full border border-white/25 bg-[#0D2144]/45 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20"
                : "rounded-lg bg-[#EAF3FA] px-2 py-1.5 text-sm font-semibold text-[#123F91] hover:bg-[#DCEEFF] sm:px-3"
            }`}
          >
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                isHomeHeroOverlay
                  ? "bg-white text-[#123F91]"
                  : "bg-[#123F91] text-white"
              }`}
            >
              {cartCount}
            </span>
            {isHomeHeroOverlay && (
              <ArrowUpRight className="hidden sm:inline h-3.5 w-3.5 text-white/80" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar with Rotating Category Placeholder */}
      <div
        className={`px-3 py-2 sm:px-6 md:hidden ${
          isHomeHeroOverlay
            ? "border-transparent"
            : "border-t border-[#F1F5F9]"
        }`}
      >
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search
            className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
              isHomeHeroOverlay ? "text-white/75" : "text-[#64748B]"
            }`}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder=""
            aria-label="Search products on mobile"
            className={
              isHomeHeroOverlay
                ? "w-full rounded-full border border-white/25 bg-[#0D2144]/45 py-1.5 pl-9 pr-11 text-sm text-white backdrop-blur-md focus:border-white/55 focus:bg-[#0D2144]/65 focus:outline-none"
                : "w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-11 text-sm text-[#172B4D] focus:border-[#087CC5] focus:bg-white focus:outline-none"
            }
          />

          {searchQuery.length === 0 && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-9 right-11 flex items-center overflow-hidden text-sm ${
                isHomeHeroOverlay ? "text-white/75" : "text-[#64748B]"
              }`}
            >
              <span className="mr-1.5 whitespace-nowrap">Search</span>
              <span
                key={`mob-${activeHint}`}
                className={`animate-placeholder-word inline-block truncate font-semibold ${
                  isHomeHeroOverlay ? "text-[#93D5FF]" : "text-[#123F91]"
                }`}
              >
                {activeHint}...
              </span>
            </div>
          )}

          <button
            type="submit"
            aria-label="Search products"
            className={`absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors cursor-pointer ${
              isHomeHeroOverlay
                ? "bg-[#087CC5] hover:bg-[#1294E0]"
                : "bg-[#123F91] hover:bg-[#087CC5]"
            }`}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>

      {/* Desktop Category Bar (hidden when integrated into Hero Overlay Capsule) */}
      {!isHomeHeroOverlay && (
        <nav
          aria-label="Primary categories"
          className="hidden lg:block border-t border-[#F1F5F9] bg-white"
        >
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-8 py-2 text-sm font-medium text-[#172B4D]">
          <Link
            to="/"
            className={`transition-colors hover:text-[#087CC5] ${
              location.pathname === "/" ? "text-[#123F91] font-semibold" : ""
            }`}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className={`transition-colors hover:text-[#087CC5] ${
              location.pathname === "/shop"
                ? "text-[#123F91] font-semibold"
                : ""
            }`}
          >
            All Products
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.routeSlug}`}
              className={`transition-colors hover:text-[#087CC5] whitespace-nowrap ${
                location.pathname === `/category/${cat.routeSlug}`
                  ? "text-[#123F91] font-semibold"
                  : "text-[#172B4D]"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </nav>
      )}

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
              aria-current={location.pathname === "/" ? "page" : undefined}
              className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                location.pathname === "/"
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
