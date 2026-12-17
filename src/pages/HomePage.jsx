import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowDownRight,
  LuArrowRight,
  LuArrowUpRight,
  LuHeadphones,
  LuLeaf,
  LuMapPin,
  LuPackageCheck,
  LuShieldCheck,
  LuStar,
  LuTruck,
} from "react-icons/lu";
import { CATEGORIES, PRODUCTS, formatCurrency } from "../data/products";
import { useStore } from "../context/StoreContext";
import { useInViewReveal } from "../hooks/useInViewReveal";
import { NewsletterSection } from "../components/NewsletterSection";
import { ProductCard } from "../components/ProductCard";

const FEATURED_SHOWCASE_SLUGS = [
  "rice-water-niacinamide-face-wash",
  "coconut-milk-peptides-shampoo",
  "femzena-herbal-tonic",
];

const HERO_PRODUCT_SLUGS = [
  "rice-essence-niacinamide-face-serum",
  "coconut-milk-peptides-shampoo",
  "livzena-liver-care-juice",
];

const GALLERY_DESCRIPTIONS = {
  Healthcare:
    "Herbal juices and wellness syrups featuring LivZena, Diazena, and Heartcare formulations crafted for structured daily routines.",
  Wellness:
    "Focused daily nutrition tonics and sea buckthorn blends packaged with clear label dosage instructions.",
  "Skin Care":
    "Gentle daily facial cleansers, pore-refining toners, light serums, and water-gel moisturizers enriched with Rice Water and Niacinamide.",
  "Personal Care":
    "Signature drawer-box bath bars and Niacinamide-enriched perfumed body lotion crafted for clean everyday nourishment.",
  "Hair Care":
    "Lightweight Coconut Milk and Peptides gel shampoo formulated to nourish deeply, strengthen strands, and add natural shine.",
};

const VALUE_PILLARS = [
  {
    icon: LuShieldCheck,
    title: "Quality-Focused Standards",
    description:
      "Clear packaging labels, pack sizes, and usage directions presented transparently across every listing.",
  },
  {
    icon: LuPackageCheck,
    title: "Botanical & Active Care",
    description:
      "Herbal blends like Haldi, Amla, and Kutki alongside Niacinamide, Kojic Acid, and Peptides.",
  },
  {
    icon: LuTruck,
    title: "Reliable Doorstep Delivery",
    description:
      "Complimentary shipping on orders above ₹499 with simple order review at checkout.",
  },
  {
    icon: LuHeadphones,
    title: "Accessible Shopping Flow",
    description:
      "Designed for fast mobile browsing, clear filtering, and instant shopping cart updates.",
  },
];

const CUSTOMER_TESTIMONIALS = [
  {
    name: "Riya Sharma",
    city: "Mumbai",
    rating: 5,
    quote:
      "Clean editorial layout and super easy to browse categories and compare pack sizes on my phone before adding to cart.",
  },
  {
    name: "Karan Patel",
    city: "Ahmedabad",
    rating: 5,
    quote:
      "The expandable category gallery and clear pricing breakdown make everyday essentials effortless to explore online.",
  },
  {
    name: "Neha Verma",
    city: "Bengaluru",
    rating: 4,
    quote:
      "Smooth cart drawer and fast mobile transitions—feels like a genuine modern healthcare and personal care brand.",
  },
];

function RevealBlock({ children, className = "", delayMs = 0 }) {
  const [ref, isVisible] = useInViewReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function HomePage() {
  const { addToCart } = useStore();
  const [activeGalleryCategory, setActiveGalleryCategory] = useState(
    CATEGORIES[0]?.name ?? "Healthcare"
  );

  const featuredShowcaseProducts = FEATURED_SHOWCASE_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter(Boolean);

  const spotlightProduct =
    PRODUCTS.find((p) => p.slug === "kojic-acid-brightening-soap") ??
    PRODUCTS[0];

  const heroProducts = HERO_PRODUCT_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter(Boolean);

  return (
    <div className="bg-white text-[#172B4D] overflow-x-hidden">
      {/* =====================================================================
          SECTION 1: CINEMATIC ANIMATED HERO (Full-Bleed Prototype Style)
         ===================================================================== */}
      <section
        id="hero-spotlight"
        aria-label="Univoc Pharma Hero Showcase"
        className="relative isolate flex min-h-[600px] lg:h-[100dvh] lg:min-h-[540px] flex-col justify-between overflow-hidden border-b border-[#CFE2F5] bg-[#0A2148] pt-32 sm:pt-28 lg:pt-20 pb-5 sm:pb-6"
      >
        {/* Continuously moving studio backdrop + ocean-blue caustic glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/banners/univoc-hero-bg.jpg"
            alt=""
            className="animate-hero-kenburns h-full w-full object-cover object-[70%_center] brightness-[1.12]"
          />

          {/* Brand deep-navy to ocean-blue atmospheric scrim */}
          <div className="absolute inset-0 bg-[linear-gradient(96deg,rgba(9,34,74,0.86)_0%,rgba(16,52,105,0.66)_38%,rgba(28,84,160,0.22)_72%,rgba(8,124,197,0.08)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081E42]/80 via-transparent to-[#081E42]/30" />

          {/* Slow drifting light blooms */}
          <div className="animate-hero-aurora absolute -left-20 top-1/4 h-[24rem] w-[24rem] rounded-full bg-[#2B9BE0]/30 blur-3xl" />
          <div className="animate-hero-aurora absolute right-[6%] top-[10%] h-[22rem] w-[22rem] rounded-full bg-[#93D5FF]/25 blur-3xl [animation-delay:-6s]" />
        </div>

        {/* Center Hero Grid */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left: Hybrid Sans + Italic Serif Headline, Copy & Twin Pill CTAs */}
            <div className="lg:col-span-7">
              <h1 className="text-[34px] font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-[48px] lg:text-[clamp(2.75rem,4.3vw,3.85rem)]">
                Thoughtful Pharma
                <span className="block">
                  for Everyday{" "}
                  <span className="font-editorial font-medium italic tracking-[-0.015em] text-[#93D5FF]">
                    Care
                  </span>
                </span>
              </h1>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Everyday healthcare, herbal tonics, skin care, personal care,
                and hair nourishment crafted with clean presentation and clear
                usage details.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#087CC5] py-2 pl-5 pr-2 text-xs font-semibold text-white shadow-[0_18px_40px_-14px_rgba(8,124,197,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1294E0] sm:pl-6 sm:text-sm"
                >
                  <span>Explore Products</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <LuArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <a
                  href="#our-gallery"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#123F91] shadow-[0_16px_38px_-18px_rgba(5,19,43,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EAF3FA] sm:px-7 sm:text-sm"
                >
                  Browse Categories
                </a>
              </div>
            </div>

            {/* Right: Clean Floating Univoc Product Trio */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 items-end gap-2.5 sm:gap-4">
                {heroProducts.map((product, idx) => {
                  const floatClass =
                    idx === 0
                      ? "animate-float-left"
                      : idx === 1
                      ? "animate-float-focal -translate-y-2 sm:-translate-y-4"
                      : "animate-float-right";

                  return (
                    <Link
                      key={product.id}
                      to={`/products/${product.slug}`}
                      aria-label={product.name}
                      className={`group block overflow-hidden rounded-2xl border border-white/25 bg-[#0D2144]/35 p-1.5 backdrop-blur-md shadow-[0_22px_45px_-16px_rgba(4,12,28,0.65)] transition-colors hover:border-white/55 hover:bg-white/20 ${floatClass}`}
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Bottom Hairline Rule & Metadata Strip (immediately visible on load) */}
        <div id="hero-bottom-bar" className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 border-t border-white/20 pt-3 text-[11px] font-medium text-white/85 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:text-xs lg:pr-56 2xl:pr-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <LuTruck className="h-3.5 w-3.5 text-[#93D5FF]" />
                Free shipping over ₹499
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuShieldCheck className="h-3.5 w-3.5 text-[#93D5FF]" />
                Clear-label care
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <LuMapPin className="h-3.5 w-3.5 text-[#93D5FF]" />
                Univoc Pharma · India
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-white/25 sm:inline-block"
              />
              <span className="inline-flex items-center gap-1.5">
                <LuLeaf className="h-3.5 w-3.5 text-[#93D5FF]" />
                Healthcare, Skin, Hair, Personal Care &amp; Wellness
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: BRAND STORY SPLIT (Crisp White + Tilted Accent Card)
         ===================================================================== */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Vertical Ice-Blue Block */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden bg-[#DCECF9] p-6 sm:p-8">
                <Link
                  to="/products/brightening-gel-moisturizer"
                  className="block overflow-hidden bg-white shadow-sm"
                >
                  <img
                    src="/images/products/gel-moisturizer-jar.jpg"
                    alt="Univoc Pharma Brightening Gel Moisturizer jar"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>
              </div>
            </div>

            {/* Right Story Column + Tilted Card */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.1] text-[#172B4D]">
                Our products are <br className="hidden sm:inline" />
                cleanly formulated &amp;{" "}
                <span className="text-[#087CC5]">dependable</span>
              </h2>

              <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#64748B]">
                Discover Univoc Pharma essentials across herbal wellness juices,
                daily facial care powered by Rice Water and Niacinamide,
                nourishing hair care, and luxury bathing bars—all presented with
                clear packaging clarity.
              </p>

              <div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 border border-[#172B4D] bg-white px-6 py-2.5 text-xs sm:text-sm font-medium text-[#172B4D] transition-all duration-200 hover:bg-[#123F91] hover:border-[#123F91] hover:text-white"
                >
                  Learn More
                </Link>
              </div>

            </div>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: 3-CARD FEATURED GRID (Matches Dribbble 3-Card Row)
         ===================================================================== */}
      <section className="border-t border-[#E2E8F0] bg-[#F7FAFD] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <h2 className="text-center font-editorial text-3xl sm:text-4xl lg:text-[44px] text-[#172B4D]">
              Shop <span className="text-[#087CC5]">Bestsellers</span>
            </h2>

            <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {featuredShowcaseProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F91] hover:text-[#087CC5]"
              >
                View All {PRODUCTS.length} Products
                <LuArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: INTERACTIVE "OUR GALLERY" ACCORDION (Mobile Tap-Friendly)
         ===================================================================== */}
      <section id="our-gallery" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <h2 className="text-center font-editorial text-3xl sm:text-4xl lg:text-[44px] text-[#172B4D]">
              Our <span className="text-[#087CC5]">Gallery</span>
            </h2>
            <p className="mt-2 text-center text-xs sm:text-sm text-[#64748B]">
              Select any category below to preview the collection or open its
              dedicated page.
            </p>

            <div className="mt-10 divide-y divide-[#CBD5E1] border-y border-[#CBD5E1]">
              {CATEGORIES.map((category) => {
                const isExpanded = activeGalleryCategory === category.name;
                const thumbImage = category.image;

                return (
                  <div key={category.slug} className="py-4 sm:py-5">
                    <div
                      onMouseEnter={() => setActiveGalleryCategory(category.name)}
                      onClick={() => setActiveGalleryCategory(category.name)}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isExpanded}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveGalleryCategory(category.name);
                        }
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 sm:gap-8 text-left focus:outline-none"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xl sm:text-2xl font-medium text-[#172B4D]">
                          {category.name}
                        </h3>

                        {/* Smooth Mobile-Safe GPU Grid Accordion Expand */}
                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isExpanded
                              ? "grid-rows-[1fr] opacity-100 mt-2.5"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#64748B]">
                              {GALLERY_DESCRIPTIONS[category.name] ??
                                category.description}
                            </p>
                            <Link
                              to={`/category/${category.routeSlug}`}
                              onClick={(e) => e.stopPropagation()}
                              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#123F91] hover:text-[#087CC5]"
                            >
                              <span>Explore {category.name}</span>
                              <LuArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`shrink-0 overflow-hidden bg-[#EAF3FA] transition-all duration-300 ease-out ${
                          isExpanded
                            ? "h-24 w-36 sm:h-32 sm:w-52 shadow-sm"
                            : "h-14 w-24 sm:h-16 sm:w-32"
                        }`}
                      >
                        <img
                          src={thumbImage}
                          alt={category.name}
                          className={`h-full w-full object-cover transition-transform duration-500 ${
                            isExpanded ? "scale-105" : "scale-100"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: FEATURED PRODUCT SPOTLIGHT (Asymmetric Dribbble Section 5)
         ===================================================================== */}
      {spotlightProduct && (
        <section className="border-t border-[#E2E8F0] bg-[#F7FAFD] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealBlock className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Intro Copy + Kojic Acid Brightening Soap Photo */}
              <div className="lg:col-span-5 space-y-6">
                <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#64748B]">
                  Enriched with Kojic Acid, Vitamin C, Retinol, Collagen &amp;
                  Turmeric in a 100 g luxury drawer box — crafted to brighten,
                  smooth, and nourish skin.
                </p>

                <Link
                  to={`/products/${spotlightProduct.slug}`}
                  className="block overflow-hidden bg-[#DCECF9] p-4 sm:p-5"
                >
                  <img
                    src={spotlightProduct.images[0]}
                    alt={spotlightProduct.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>
              </div>

              {/* Right Column: Large Serif Headline + Specs + Rectangular CTA */}
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[48px] leading-[1.08] text-[#172B4D]">
                  <span className="text-[#087CC5]">Kojic Acid</span>{" "}
                  Brightening Soap
                </h2>

                <p className="max-w-lg text-sm leading-relaxed text-[#64748B]">
                  {spotlightProduct.description}
                </p>

                <p className="text-sm font-semibold text-[#172B4D]">
                  {formatCurrency(spotlightProduct.price)}.00 ·{" "}
                  <span className="text-[#087CC5]">In Stock</span> ·{" "}
                  {spotlightProduct.packSize}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={`/products/${spotlightProduct.slug}`}
                    className="inline-flex items-center gap-2 border border-[#172B4D] bg-transparent px-6 py-2.5 text-xs sm:text-sm font-medium text-[#172B4D] transition-colors hover:bg-[#123F91] hover:border-[#123F91] hover:text-white"
                  >
                    <span>Learn More</span>
                    <LuArrowDownRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => addToCart(spotlightProduct.id, 1, true)}
                    className="inline-flex items-center gap-2 border border-[#123F91] bg-[#123F91] px-6 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#087CC5] hover:border-[#087CC5] cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 6: WHY CHOOSE UNIVOC + CUSTOMER FEEDBACK
         ===================================================================== */}
      <section className="border-t border-[#E2E8F0] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087CC5]">
                Our Approach
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#172B4D]">
                Why Choose <span className="text-[#087CC5]">Univoc Pharma</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VALUE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="border border-[#E2E8F0] bg-[#F7FAFD] p-6 transition-colors hover:border-[#087CC5]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center bg-[#EAF3FA] text-[#123F91]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#172B4D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-[#F7FAFD] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087CC5]">
                Customer Feedback
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#172B4D]">
                What Our Customers Say
              </h2>
            </div>

            <div className="testimonial-marquee mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
              <div className="animate-testimonial-marquee flex w-max">
                {[0, 1].map((groupIdx) => (
                  <div
                    key={groupIdx}
                    aria-hidden={groupIdx === 1}
                    className="flex shrink-0 gap-5 pr-5"
                  >
                    {CUSTOMER_TESTIMONIALS.map((item) => {
                      const initials = item.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("");
                      return (
                        <article
                          key={`${groupIdx}-${item.name}`}
                          className="flex w-[290px] shrink-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 sm:w-[360px]"
                        >
                          <div>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <LuStar
                                  key={idx}
                                  className={`h-4 w-4 ${
                                    idx < item.rating
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-slate-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="mt-4 text-sm leading-relaxed text-[#172B4D]">
                              &ldquo;{item.quote}&rdquo;
                            </p>
                          </div>

                          <div className="mt-5 flex items-center gap-3 border-t border-[#EEF3F9] pt-4">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF3FA] text-xs font-semibold text-[#123F91]">
                              {initials}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#172B4D]">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#64748B]">
                                {item.city}
                              </p>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection />
    </div>
  );
}
