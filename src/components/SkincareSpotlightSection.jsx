import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { formatCurrency } from "../data/products";

const SKINCARE_TICKER_ITEMS = [
  "RICE WATER & NIACINAMIDE",
  "BRIGHTENING GEL MOISTURIZER",
  "PORE REFINING TONER",
  "5% FACE SERUM",
  "GENTLE DAILY ROUTINES",
  "LIGHTWEIGHT HYDRATION",
];

export function SkincareSpotlightSection({ products = [] }) {
  const items = products.length > 0 ? products : [];
  const [activeIdx, setActiveIdx] = useState(0);

  if (items.length === 0) return null;

  const activeProduct = items[activeIdx % items.length];
  const companionProduct =
    items.length > 1 ? items[(activeIdx + 1) % items.length] : null;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % items.length);
  };

  const formattedCurrent = String(activeIdx + 1).padStart(2, "0");
  const formattedTotal = String(items.length).padStart(2, "0");
  const progressPercent = ((activeIdx + 1) / items.length) * 100;

  return (
    <div
      id="skincare-spotlight"
      className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#CFE2F5] bg-gradient-to-br from-[#F7FAFE] via-[#EAF3FC] to-[#CFE4F8] shadow-[0_24px_60px_-18px_rgba(18,63,145,0.2)]"
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(18, 63, 145, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(18, 63, 145, 0.055) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />

      {/* Luminous focal glow behind right-side bottles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 74% 52%, rgba(8, 124, 197, 0.24) 0%, rgba(255, 255, 255, 0.55) 38%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-5 py-7 sm:px-9 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-12">
        {/* Left Column: Headline, Subcopy, Twin Pill CTAs, Split Mini-Carousel Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#172B4D] leading-[1.03] sm:text-5xl lg:text-[54px]">
              Skincare that <br className="hidden sm:inline" />
              brings out your <br className="hidden sm:inline" />
              <span className="text-[#123F91]">natural glow</span>
            </h2>

            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#475569]">
              Gentle daily routines crafted with Rice Water, Niacinamide, and
              lightweight hydration to balance and refresh skin.
            </p>
          </div>

          {/* Architectural Three-Cell Split Product Selector Card */}
          <div className="flex max-w-md items-stretch gap-1.5 pt-2">
            <div className="flex w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#172B4D]/30 bg-white/85 p-1 backdrop-blur-sm">
              <img
                src={activeProduct.images[0]}
                alt={activeProduct.name}
                className="h-full w-full rounded-lg object-contain p-1"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between rounded-xl border border-[#172B4D]/30 bg-white/85 px-3.5 py-2.5 backdrop-blur-sm">
              <div>
                <p className="truncate text-xs sm:text-sm font-semibold text-[#172B4D]">
                  {activeProduct.name}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#64748B]">
                  {activeProduct.shortDescription}
                </p>
              </div>
              <p className="mt-1.5 text-xs font-bold text-[#123F91]">
                {formatCurrency(activeProduct.price)}
              </p>
            </div>

            <Link
              to={`/products/${activeProduct.slug}`}
              aria-label={`View ${activeProduct.name}`}
              className="flex w-12 shrink-0 items-center justify-center rounded-xl border border-[#172B4D]/30 bg-white/85 text-[#172B4D] backdrop-blur-sm transition-colors hover:bg-[#123F91] hover:border-[#123F91] hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Overlapping Dual Product Stage + Bottom Progress Bar */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-between gap-6">
          <div className="relative flex w-full items-center justify-center py-2">
            {/* Main Active Product Bottle */}
            <Link
              key={activeProduct.id}
              to={`/products/${activeProduct.slug}`}
              className="animate-hero-swap relative z-20 block w-[210px] sm:w-[250px] lg:w-[280px] overflow-hidden rounded-[22px] border border-white/90 bg-white/90 shadow-[0_24px_55px_-16px_rgba(18,63,145,0.28)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/4.8] overflow-hidden">
                <img
                  src={activeProduct.images[0]}
                  alt={activeProduct.name}
                  className="h-full w-full object-contain p-3"
                />
              </div>
            </Link>

            {/* Companion Tilted Product Peeking Behind Right */}
            {companionProduct && (
              <Link
                to={`/products/${companionProduct.slug}`}
                aria-label={companionProduct.name}
                className="relative z-10 -ml-10 hidden sm:block w-[150px] lg:w-[170px] translate-y-6 rotate-[12deg] overflow-hidden rounded-[20px] border border-white/85 bg-white/80 shadow-[0_18px_40px_-14px_rgba(18,63,145,0.22)] transition-transform duration-300 hover:rotate-[8deg]"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={companionProduct.images[0]}
                    alt={companionProduct.name}
                    className="h-full w-full object-contain p-2"
                  />
                </div>
              </Link>
            )}
          </div>

          {/* Sleek < 01 —— 04 > Progress Pagination Controls */}
          <div className="flex w-full max-w-sm items-center gap-3 self-center lg:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous skincare product"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#172B4D]/45 bg-white/75 text-[#172B4D] transition-colors hover:bg-[#123F91] hover:border-[#123F91] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="text-[11px] font-semibold tabular-nums text-[#172B4D]">
              {formattedCurrent}
            </span>

            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#172B4D]/15">
              <div
                className="h-full bg-[#172B4D] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <span className="text-[11px] font-medium tabular-nums text-[#64748B]">
              {formattedTotal}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next skincare product"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#172B4D]/45 bg-white/75 text-[#172B4D] transition-colors hover:bg-[#123F91] hover:border-[#123F91] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Scrolling Bottom Ticker Strip */}
      <div
        aria-label="Skin care highlights"
        className="relative z-10 overflow-hidden border-t border-white/10 bg-[#172B4D] py-2.5 sm:py-3 text-[#EAF3FA]"
      >
        <div className="animate-shampoo-ticker">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              className="flex shrink-0 items-center gap-6 px-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
              aria-hidden={dupIdx === 1}
            >
              {SKINCARE_TICKER_ITEMS.map((item) => (
                <span key={item} className="inline-flex items-center gap-6">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7CC8F5]"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
