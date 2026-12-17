export function EditorialOpeningSlide({
  headline,
  backgroundImage,
  backgroundAlt,
  compact = false,
}) {
  return (
    <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#172B4D] shadow-[0_22px_55px_-16px_rgba(15,23,42,0.28)]">
      {/* High-resolution 16:9 editorial background photograph */}
      <img
        src={backgroundImage}
        alt={backgroundAlt || headline}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Localized, subtle scrim only at bottom-left for text legibility — keeps photo bright and sharp */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 14% 92%, rgba(12, 24, 48, 0.62) 0%, rgba(12, 24, 48, 0.24) 40%, rgba(12, 24, 48, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D1E3B]/45 to-transparent"
      />

      {/* Content Layer — clean editorial headline without overlay product cards */}
      <div
        className={`relative z-10 flex flex-col justify-end p-5 sm:p-7 lg:p-9 ${
          compact
            ? "min-h-[220px] sm:min-h-[260px]"
            : "min-h-[360px] sm:min-h-[430px] lg:min-h-[480px]"
        }`}
      >
        <div className="mt-auto max-w-xl">
          <h2
            className={`font-medium tracking-[-0.025em] text-white leading-[1.08] drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)] ${
              compact
                ? "text-2xl sm:text-[30px]"
                : "text-2xl sm:text-4xl lg:text-[44px]"
            }`}
          >
            {headline}
          </h2>
        </div>
      </div>
    </div>
  );
}
