import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatCurrency } from "../data/products";

const SHOWCASE_CONFIG = {
  wellness: {
    eyebrow: "Wellness",
    headlineBefore: "Daily nutrition for",
    headlineAccent: "balanced vitality",
    description:
      "FemZena® premium herbal tonic and Sea Buckthorn nutrition crafted for women's wellness, hormonal balance, and everyday vitality.",
    ticker: [
      "FEMZENA HERBAL TONIC",
      "SEA BUCKTHORN JUICE",
      "DAILY VITALITY",
      "500 ML HERBAL BLENDS",
      "WOMEN'S WELLNESS",
      "BALANCED ROUTINES",
    ],
    stageBg:
      "bg-[linear-gradient(120deg,#EAF3FA_0%,#BCE0F6_36%,#5AA9DE_72%,#087CC5_120%)]",
    orbA: "bg-[#7CC8F5]/45",
    orbB: "bg-white/55",
    ring: "border-white/65",
  },
  healthcare: {
    eyebrow: "Healthcare",
    headlineBefore: "Herbal care crafted for",
    headlineAccent: "daily health",
    description:
      "LivZena® liver care juice, Diazena® herbal juice, and Premium Herbal Heartcare Syrup — traditional botanicals for structured daily routines.",
    ticker: [
      "LIVZENA LIVER CARE",
      "DIAZENA HERBAL JUICE",
      "HEARTCARE SYRUP",
      "TRADITIONAL BOTANICALS",
      "500 ML HERBAL BLENDS",
      "EVERYDAY ROUTINES",
    ],
    stageBg:
      "bg-[linear-gradient(120deg,#EAF3FA_0%,#A9D2EF_34%,#4C93D0_68%,#123F91_120%)]",
    orbA: "bg-[#087CC5]/35",
    orbB: "bg-white/50",
    ring: "border-white/55",
  },
};

const BUBBLES = [
  "left-[5%] top-[10%] h-16 w-16 sm:h-24 sm:w-24",
  "right-[6%] top-[8%] h-20 w-20 sm:h-28 sm:w-28",
  "right-[26%] top-[3%] h-8 w-8 sm:h-12 sm:w-12",
  "left-[30%] bottom-[24%] h-7 w-7 sm:h-10 sm:w-10",
  "right-[4%] bottom-[28%] h-11 w-11 sm:h-16 sm:w-16",
  "left-[10%] bottom-[7%] h-10 w-10 sm:h-14 sm:w-14",
  "left-[22%] top-[6%] h-5 w-5 sm:h-8 sm:w-8",
  "right-[16%] bottom-[5%] h-6 w-6 sm:h-9 sm:w-9",
];

const BUBBLE_GRADIENT =
  "radial-gradient(circle at 30% 26%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.55) 14%, rgba(160,214,248,0.28) 42%, rgba(18,63,145,0.16) 74%, rgba(255,255,255,0.62) 100%)";

const BUBBLE_SHADOW =
  "inset 0 -10px 18px rgba(255,255,255,0.45), inset 0 10px 20px rgba(255,255,255,0.72), 0 20px 40px -12px rgba(18,63,145,0.35)";

export function CategoryGlossyShowcase({ routeSlug, category, products = [] }) {
  const config = SHOWCASE_CONFIG[routeSlug];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % products.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [products.length]);

  if (!config) return null;

  const activeProduct =
    products.length > 0 ? products[activeIdx % products.length] : null;

  const handlePrev = () => {
    if (products.length === 0) return;
    setActiveIdx((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (products.length === 0) return;
    setActiveIdx((prev) => (prev + 1) % products.length);
  };

  const formattedCurrent = String(activeIdx + 1).padStart(2, "0");
  const formattedTotal = String(products.length).padStart(2, "0");
  const progressPercent =
    products.length > 0 ? ((activeIdx + 1) / products.length) * 100 : 0;

  return (
    <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#CFE2F5] bg-gradient-to-br from-[#F7FAFE] via-[#EAF3FC] to-[#CFE4F8] p-3 sm:p-5 lg:p-6 shadow-[0_24px_60px_-18px_rgba(18,63,145,0.2)]">
      {/* Animated Glossy Stage */}
      <div className="relative overflow-hidden rounded-[20px] sm:rounded-[26px]">
        {/* Animated brand-blue backdrop */}
        <div className={`animate-pc-bg-pan absolute inset-0 ${config.stageBg}`} />

        {/* Soft luminous orbs */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full blur-3xl ${config.orbA}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full blur-3xl ${config.orbB}`}
        />

        {/* Reflective glass side bands */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white/30 via-white/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white/30 via-white/10 to-transparent"
        />

        {/* Floating glossy bubbles & organic droplets */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="animate-pc-float absolute -left-10 bottom-[18%] h-44 w-44 sm:h-56 sm:w-56 opacity-80 blur-[1px]"
            style={{
              background: BUBBLE_GRADIENT,
              boxShadow: BUBBLE_SHADOW,
              borderRadius: "58% 42% 55% 45% / 46% 54% 46% 54%",
              animationDuration: "8.5s",
            }}
          />
          <div
            className="animate-pc-float absolute -right-12 top-[24%] h-40 w-40 sm:h-52 sm:w-52 opacity-75 blur-[1px]"
            style={{
              background: BUBBLE_GRADIENT,
              boxShadow: BUBBLE_SHADOW,
              borderRadius: "45% 55% 42% 58% / 55% 45% 55% 45%",
              animationDuration: "9.5s",
              animationDelay: "-2s",
            }}
          />
          {BUBBLES.map((bubbleClass, idx) => (
            <div
              key={bubbleClass}
              className={`animate-pc-float absolute rounded-full border border-white/50 opacity-90 ${bubbleClass}`}
              style={{
                background: BUBBLE_GRADIENT,
                boxShadow: BUBBLE_SHADOW,
                animationDuration: `${5.5 + (idx % 4) * 0.8}s`,
                animationDelay: `-${0.6 + idx * 0.45}s`,
              }}
            />
          ))}
        </div>

        {/* Light sheen sweep */}
        <div
          aria-hidden="true"
          className="animate-pc-sheen pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Oversized kinetic watermark typography */}
        <div
          aria-hidden="true"
          className="animate-pc-word-drift pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap text-[72px] sm:text-[130px] lg:text-[180px] font-black uppercase tracking-[-0.04em] text-white/20">
            {config.eyebrow}
          </span>
        </div>

        {/* Stage Content: Copy + Glossy Product Stage */}
        <div className="relative z-20 grid grid-cols-1 items-center gap-6 px-5 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-10 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-14 lg:pt-12">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-5">
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#172B4D]">
              {config.headlineBefore}{" "}
              <span className="text-[#123F91]">{config.headlineAccent}</span>
            </h2>

            <p className="mt-4 max-w-md text-xs sm:text-sm leading-relaxed text-[#172B4D]/75">
              {config.description}
            </p>
          </div>

          {/* Right Column: Floating Glossy Product Stage + Pagination */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center gap-5">
            <div className="relative flex w-full items-center justify-center py-2">
              {/* Halo glow & orbital rings */}
              <div
                aria-hidden="true"
                className="absolute h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-white/45 blur-2xl"
              />
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute h-[330px] w-[330px] lg:h-[390px] lg:w-[390px] rounded-full border border-dashed ${config.ring} animate-orbit-slow`}
              />
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute h-[260px] w-[260px] lg:h-[310px] lg:w-[310px] rounded-full border ${config.ring}`}
              />

              {activeProduct && (
                <div className="animate-pc-float relative z-10">
                  <Link
                    key={activeProduct.id}
                    to={`/products/${activeProduct.slug}`}
                    aria-label={`View ${activeProduct.name}`}
                    className="animate-hero-swap group relative block w-[230px] sm:w-[280px] lg:w-[315px] -rotate-[5deg] overflow-hidden rounded-[28px] border-2 border-white/80 bg-white/70 p-3.5 shadow-[0_30px_60px_-18px_rgba(18,63,145,0.45)] backdrop-blur-md transition-colors hover:bg-white/85"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#EAF3FA]">
                      <img
                        src={activeProduct.images[0]}
                        alt={activeProduct.name}
                        className="h-full w-full object-contain p-2 transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#123F91]/15 via-transparent to-white/35" />
                    </div>

                    <div className="mt-3 flex items-end justify-between gap-3 px-1 pb-0.5">
                      <div className="min-w-0">
                        <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[#087CC5]">
                          {activeProduct.category} · {activeProduct.packSize}
                        </p>
                        <p className="mt-0.5 truncate text-xs sm:text-sm font-bold text-[#172B4D]">
                          {activeProduct.name}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm sm:text-base font-bold text-[#123F91]">
                        {formatCurrency(activeProduct.price)}
                      </span>
                    </div>

                    {/* Glossy diagonal reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[220%]"
                    />
                  </Link>
                </div>
              )}
            </div>

            {/* Pagination Controls (matches Skincare spotlight pattern) */}
            {products.length > 1 && (
              <div className="flex w-full max-w-xs items-center gap-3 rounded-full border border-white/70 bg-white/60 px-3 py-2 shadow-[0_12px_30px_-14px_rgba(18,63,145,0.35)] backdrop-blur-md">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={`Previous ${config.eyebrow} product`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#172B4D]/30 bg-white/85 text-[#172B4D] transition-colors hover:bg-[#123F91] hover:border-[#123F91] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <span className="text-[11px] font-semibold tabular-nums text-[#172B4D]">
                  {formattedCurrent}
                </span>

                <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#172B4D]/15">
                  <div
                    className="h-full bg-[#123F91] transition-all duration-300 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <span className="text-[11px] font-medium tabular-nums text-[#64748B]">
                  {formattedTotal}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={`Next ${config.eyebrow} product`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#172B4D]/30 bg-white/85 text-[#172B4D] transition-colors hover:bg-[#123F91] hover:border-[#123F91] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Continuous Scrolling Bottom Ticker Strip */}
        <div
          aria-label={`${category?.name ?? config.eyebrow} highlights`}
          className="relative z-20 overflow-hidden border-t border-white/10 bg-[#172B4D] py-2.5 sm:py-3 text-[#EAF3FA]"
        >
          <div className="animate-shampoo-ticker">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex shrink-0 items-center gap-6 px-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
                aria-hidden={dupIdx === 1}
              >
                {config.ticker.map((item) => (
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
    </div>
  );
}
