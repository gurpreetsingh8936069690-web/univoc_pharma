const TICKER_ITEMS = [
  "COCONUT MILK & PEPTIDES",
  "NOURISHES DEEPLY",
  "STRENGTHENS HAIR",
  "ADDS NATURAL SHINE",
  "GENTLE DAILY CLEANSING",
  "200 ML GEL FORMULA",
];

export function ShampooMotionShowcase() {
  return (
    <div className="overflow-hidden rounded-[24px] sm:rounded-[30px] bg-gradient-to-br from-[#EAF3FA] via-[#D2E6F7] to-[#9FC6E8] p-3 sm:p-5 lg:p-6 shadow-[0_24px_60px_-18px_rgba(18,63,145,0.22)]">
      {/* Inner framed motion card — starts automatically when opened */}
      <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#F8FBFF] shadow-[0_20px_50px_-12px_rgba(18,63,145,0.18)]">
        {/* Motion Viewport */}
        <div className="relative flex min-h-[360px] sm:min-h-[470px] lg:min-h-[540px] flex-col justify-end overflow-hidden">
          {/* Studio photograph with automatic smooth cinema motion */}
          <img
            src="/images/banners/shampoo-motion-studio.jpg"
            alt="Univoc Pharma Coconut Milk and Peptides Shampoo bottle wrapped in glossy sweeping hair"
            className="animate-hair-camera absolute inset-0 h-full w-full object-cover object-[56%_22%] origin-[62%_35%]"
          />

          {/* Diagonal glossy specular light sweep across hair & bottle */}
          <div
            aria-hidden="true"
            className="animate-hair-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          {/* Left readability gradient so editorial headline stays sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FBFF]/92 via-[#F8FBFF]/52 to-transparent sm:w-[62%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#172B4D]/12 to-transparent sm:hidden"
          />

          {/* Center-Left Staggered Editorial Headline */}
          <div className="relative z-10 mt-auto px-5 pb-7 pt-10 sm:px-9 sm:pb-10">
            <div className="max-w-lg">
              <h2 className="animate-editorial-line-1 text-3xl font-semibold tracking-[-0.03em] text-[#172B4D] leading-[0.98] sm:text-5xl lg:text-[62px]">
                Healthy Hair
              </h2>
              <p
                className="animate-editorial-line-2 mt-1 text-4xl italic font-medium text-[#123F91] leading-[1.04] sm:text-[56px] lg:text-[70px]"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                In Motion
              </p>
              <p className="animate-editorial-line-3 mt-3 max-w-sm text-xs sm:text-sm font-medium text-[#475569] leading-relaxed">
                Coconut Milk &amp; Peptides Shampoo — nourishes deeply,
                strengthens hair, and adds natural shine.
              </p>
            </div>
          </div>
        </div>

        {/* Continuous Scrolling Bottom Ticker Strip */}
        <div
          aria-label="Hair care highlights"
          className="overflow-hidden border-t border-white/10 bg-[#172B4D] py-2.5 sm:py-3 text-[#EAF3FA]"
        >
          <div className="animate-shampoo-ticker">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex shrink-0 items-center gap-6 px-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
                aria-hidden={dupIdx === 1}
              >
                {TICKER_ITEMS.map((item) => (
                  <span key={item} className="inline-flex items-center gap-6">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#93D5FF]"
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
