import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  getCategoryByRouteSlug,
} from "../data/products";
import { CategoryGlossyShowcase } from "../components/CategoryGlossyShowcase";
import { PersonalCareShowcase } from "../components/PersonalCareShowcase";
import { ShampooMotionShowcase } from "../components/ShampooMotionShowcase";
import { SkincareSpotlightSection } from "../components/SkincareSpotlightSection";
import { ProductCard } from "../components/ProductCard";

export function CategoryPage() {
  const { categorySlug } = useParams();
  const category = getCategoryByRouteSlug(categorySlug);

  if (!category) {
    return (
      <div className="bg-[#F8FAFC] min-h-[70vh] py-20 px-4 text-center">
        <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-[#172B4D]">
            Category Not Found
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Please choose one of our active Univoc Pharma product categories.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.routeSlug}
                to={`/category/${cat.routeSlug}`}
                className="rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs font-semibold text-[#123F91] hover:bg-[#EAF3FA]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <CategoryPageInner key={category.routeSlug} category={category} />;
}

function CategoryPageInner({ category }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popularity");

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === category.name),
    [category.name]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? categoryProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q)
        )
      : categoryProducts;

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popularity":
      default:
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
    return sorted;
  }, [categoryProducts, searchQuery, sortBy]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-14">
      {/* Breadcrumb */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B]"
          >
            <Link to="/" className="hover:text-[#123F91]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/shop" className="hover:text-[#123F91]">
              Catalogue
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#172B4D]">
              {category.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Animated Category Opening Stage */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {category.routeSlug === "hair-care" ? (
          <ShampooMotionShowcase />
        ) : category.routeSlug === "skin-care" ? (
          <SkincareSpotlightSection products={categoryProducts} />
        ) : category.routeSlug === "personal-care" ? (
          <PersonalCareShowcase products={categoryProducts} />
        ) : (
          <CategoryGlossyShowcase
            routeSlug={category.routeSlug}
            category={category}
            products={categoryProducts}
          />
        )}
      </section>

      {/* Category Products Grid & Toolbar */}
      <section
        id="category-products"
        className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#172B4D] sm:text-2xl">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B]">
              {category.description} · Showing {filteredProducts.length} of{" "}
              {categoryProducts.length} products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${category.name}...`}
                aria-label={`Search within ${category.name}`}
                className="w-44 sm:w-52 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs sm:text-sm text-[#172B4D] focus:border-[#087CC5] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort category products"
              className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#172B4D] focus:border-[#087CC5] focus:outline-none"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#172B4D]">
              No {category.name} products matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-4 rounded-lg bg-[#123F91] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087CC5] cursor-pointer"
            >
              Show All {category.name}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
