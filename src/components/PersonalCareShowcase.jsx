import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const HIGHLIGHT_ITEMS = [
  "PERFUMED BODY LOTION",
  "NIACINAMIDE-ENRICHED CARE",
  "SOFT, NOURISHED SKIN",
  "BRIGHTENING BATH BARS",
  "LUXURY DRAWER-BOX SOAPS",
  "CLEAN EVERYDAY RITUALS",
];

export function PersonalCareShowcase({ products = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (products.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % products.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [products.length]);

  const activeProduct =
    products.length > 0 ? products[activeIdx % products.length] : null;

  return (
    <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#CFE2F5] bg-gradient-to-br from-[#F7FAFE] via-[#EAF3FC] to-[#CFE4F8] shadow-[0_24px_60px_-18px_rgba(18,63,145,0.2)]">
      {/* ============ Animated Motion Stage (brand-blue instead of olive) ============ */}
      <div className="p-3 sm:p-5 lg:p-6">
        <div className="relative overflow-hidden rounded-[20px] sm:rounded-[26px] bg-[#172B4D] shadow-[0_20px_50px_-12px_rgba(18,63,145,0.28)]">
          {/* Animated gradient backdrop */}
          <div className="animate-pc-bg-pan absolute inset-0 bg-[linear-gradient(125deg,#DCECF9_0%,#9CCBEC_32%,#5FA9DE_62%,#123F91_115%)]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 58%)",
            }}
          />

          {/* Reflective glass side bands (mirrors the reference frame) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white/30 via-white/10 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-10 sm:left-20 w-px bg-white/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white/30 via-white/10 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-10 sm:right-20 w-px bg-white/40"
          />

          {/* Stage Content */}
          <div className="relative z-10 flex min-h-[360px] sm:min-h-[460px] lg:min-h-[520px] flex-col items-center justify-center px-4 pb-16 pt-12 sm:px-8 sm:pb-20">
            {/* Oversized kinetic background typography */}
            <div
              aria-hidden="true"
              className="animate-pc-word-drift pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center leading-[0.82]"
            >
              <span className="text-[48px] sm:text-[96px] lg:text-[132px] font-black uppercase tracking-[-0.04em] text-white/30">
                Personal
              </span>
              <span className="text-[56px] sm:text-[112px] lg:text-[156px] font-black uppercase tracking-[-0.04em] text-white/20">
                Care
              </span>
            </div>

            {/* Light sheen sweep */}
            <div
              aria-hidden="true"
              className="animate-pc-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />

            {/* Floating tilted glass product card */}
            {activeProduct && (
              <div className="animate-pc-float relative z-20">
                <Link
                  key={activeProduct.id}
                  to={`/products/${activeProduct.slug}`}
                  aria-label={`View ${activeProduct.name}`}
                  className="animate-hero-swap group relative block w-[220px] sm:w-[280px] lg:w-[320px] -rotate-[5deg] overflow-hidden rounded-[22px] border-2 border-white/60 bg-white/25 p-3 shadow-[0_30px_60px_-18px_rgba(18,63,145,0.45)] backdrop-blur-md transition-colors hover:bg-white/35"
                >
                  <div className="relative aspect-[4/4.6] overflow-hidden rounded-[15px] bg-[#EAF3FA]">
                    <img
                      src={activeProduct.images[0]}
                      alt={activeProduct.name}
                      className="h-full w-full object-contain p-2 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/30 via-transparent to-white/10" />
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2 px-1 pb-1">
                    <div className="min-w-0">
                      <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85">
                        Univoc Pharma
                      </p>
                      <p className="mt-0.5 truncate text-xs sm:text-sm font-bold text-white">
                        {activeProduct.name}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/30 text-white transition-colors group-hover:bg-white group-hover:text-[#123F91]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Glass diagonal reflection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/2 rotate-[18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                </Link>
              </div>
            )}

            {/* Carousel indicators */}
            {products.length > 1 && (
              <div className="absolute bottom-14 sm:bottom-16 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
                {products.map((product, idx) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Show ${product.name}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIdx
                        ? "w-6 bg-white"
                        : "w-1.5 bg-white/45 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Continuous Scrolling Bottom Ticker Strip */}
          <div
            aria-label="Personal care highlights"
            className="relative z-20 overflow-hidden border-t border-white/10 bg-[#172B4D] py-2.5 sm:py-3 text-[#EAF3FA]"
          >
            <div className="animate-shampoo-ticker">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="flex shrink-0 items-center gap-6 px-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  aria-hidden={dupIdx === 1}
                >
                  {HIGHLIGHT_ITEMS.map((item) => (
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

    </div>
  );
}
