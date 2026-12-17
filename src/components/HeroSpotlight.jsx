import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PRODUCTS, formatCurrency } from "../data/products";

const HERO_SPOTLIGHT_SLUGS = [
  "rice-essence-niacinamide-face-serum",
  "floral-luxe-perfume-body-lotion",
  "rice-essence-niacinamide-toner",
  "coconut-milk-peptides-shampoo",
];

const HERO_NOTES = {
  "rice-essence-niacinamide-face-serum": [
    "Rice Essence",
    "Niacinamide 5%",
    "Lightweight Serum",
    "Daily Hydration",
  ],
  "floral-luxe-perfume-body-lotion": [
    "Niacinamide",
    "Cocoa Butter",
    "Shea Butter",
    "Caffeine",
  ],
  "rice-essence-niacinamide-toner": [
    "Rice Essence",
    "Niacinamide",
    "Pore Refining",
    "Balancing",
  ],
  "coconut-milk-peptides-shampoo": [
    "Coconut Milk",
    "Peptides",
    "Nourishing Base",
    "Adds Shine",
  ],
};

export function HeroSpotlight() {
  const spotlightProducts = HERO_SPOTLIGHT_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = spotlightProducts[activeIndex] ?? spotlightProducts[0];
  const notes = HERO_NOTES[activeProduct.slug] ?? [
    activeProduct.category,
    activeProduct.packSize,
  ];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? spotlightProducts.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === spotlightProducts.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="hero-spotlight"
      aria-label="Univoc Pharma Featured Hero Showcase"
      className="relative overflow-hidden border-b border-[#DCE8F4] bg-gradient-to-b from-[#96C7F0] via-[#C8E2F8] to-[#EAF3FA]"
    >
      {/* Atmospheric glows & delicate rotating orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
        <div className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#087CC5]/15 blur-3xl" />
        <div className="hidden lg:block absolute left-1/2 top-[54%] h-[560px] w-[560px] rounded-full border border-dashed border-white/60 animate-orbit-slow" />
        <div className="hidden lg:block absolute left-1/2 top-[54%] h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/55" />
      </div>

      {/* Compact padding so entire hero fits cleanly above the fold */}
      <div className="relative mx-auto max-w-7xl px-4 pt-5 pb-6 sm:px-6 sm:pt-6 sm:pb-8 lg:px-8 lg:pt-6 lg:pb-8">
        {/* Background Oversized Typography */}
        <div className="relative mb-2 lg:mb-0">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden"
          >
            <span className="block font-serif text-[46px] sm:text-[82px] md:text-[106px] lg:text-[128px] font-bold leading-[0.84] tracking-[0.06em] text-white/75">
              UNIVOC
            </span>
          </div>
        </div>

        {/* 3-Column Hero Composition */}
        <div className="relative -mt-2 sm:-mt-5 lg:-mt-14 grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Floating Frosted Vertical Spec Card */}
          <div className="order-3 lg:order-1 lg:col-span-3 flex flex-col items-stretch sm:items-start">
            <div
              key={`spec-${activeProduct.id}`}
              className="animate-float-left w-full sm:max-w-[224px] rounded-3xl border border-white/85 bg-white/60 p-4 sm:p-5 shadow-[0_18px_40px_-14px_rgba(18,63,145,0.22)] backdrop-blur-md transition-shadow hover:shadow-[0_22px_48px_-12px_rgba(8,124,197,0.28)]"
            >
              <ul className="space-y-1.5 text-xs font-medium text-[#172B4D]">
                {notes.map((note) => (
                  <li key={note} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#087CC5] shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="my-2.5 flex justify-center text-[#123F91]/65">
                <ArrowDown className="h-4 w-4 stroke-[1.5]" />
              </div>

              <p className="text-center font-serif text-base sm:text-lg font-semibold tracking-wide text-[#172B4D] uppercase">
                {activeProduct.packSize}
              </p>

              <div className="my-2.5 flex justify-center text-[#123F91]/65">
                <ArrowDown className="h-4 w-4 stroke-[1.5]" />
              </div>

              <p className="text-center font-serif text-2xl font-bold text-[#123F91]">
                {formatCurrency(activeProduct.price)}
              </p>
            </div>
          </div>

          {/* Center Column: Floating Elevated Focal Product Showcase */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center">
            <Link
              to={`/products/${activeProduct.slug}`}
              className="group relative block w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[355px]"
            >
              {/* Soft halo glow behind focal product */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-[#087CC5]/25 via-white/50 to-[#123F91]/20 blur-xl opacity-80 transition-opacity group-hover:opacity-100"
              />
              <div
                key={`img-${activeProduct.id}`}
                className="animate-float-focal animate-hero-swap relative aspect-square overflow-hidden rounded-[2rem] border-2 border-white/90 bg-white/70 shadow-[0_24px_55px_-15px_rgba(18,63,145,0.32)]"
              >
                <img
                  src={activeProduct.images[0]}
                  alt={activeProduct.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </Link>
          </div>

          {/* Right Column: Floating Frosted Editorial Card + CTA Pill + Switcher Strip */}
          <div className="order-2 lg:order-3 lg:col-span-4 space-y-3.5">
            <div
              key={`info-${activeProduct.id}`}
              className="animate-float-right rounded-3xl border border-white/85 bg-white/70 p-4 sm:p-5 shadow-[0_18px_40px_-14px_rgba(18,63,145,0.22)] backdrop-blur-md transition-shadow hover:shadow-[0_22px_48px_-12px_rgba(8,124,197,0.28)]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#087CC5]">
                {activeProduct.category} · Univoc Pharma
              </p>
              <h1 className="mt-1 font-serif text-lg sm:text-xl lg:text-[22px] font-bold uppercase tracking-tight text-[#172B4D] leading-snug">
                {activeProduct.name}
              </h1>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] line-clamp-3">
                {activeProduct.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/products/${activeProduct.slug}`}
                className="group inline-flex flex-1 items-center justify-between gap-3 rounded-full bg-[#123F91] px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#087CC5] hover:shadow-lg"
              >
                <span>Discover Product</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full border border-white/85 bg-white/80 px-4 py-3 text-xs sm:text-sm font-semibold text-[#172B4D] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Shop All
              </Link>
            </div>

            {/* Interactive Spotlight Switcher */}
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous spotlight product"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/85 bg-white/80 text-[#172B4D] shadow-sm transition-transform hover:scale-105 hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid flex-1 grid-cols-4 gap-2">
                {spotlightProducts.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Preview ${item.name}`}
                      className={`group flex flex-col items-center rounded-2xl border p-1 transition-all cursor-pointer ${
                        selected
                          ? "-translate-y-0.5 border-[#123F91] bg-white shadow-md ring-2 ring-[#123F91]/20"
                          : "border-white/80 bg-white/60 hover:-translate-y-0.5 hover:bg-white/90"
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#EAF3FA]">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1 block w-full truncate text-center text-[10px] font-semibold text-[#172B4D]">
                        {item.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next spotlight product"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/85 bg-white/80 text-[#172B4D] shadow-sm transition-transform hover:scale-105 hover:bg-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
