const COLLAGE_LEFT = [
  {
    src: "/images/products/coconut-shampoo-lifestyle.jpg",
    alt: "Univoc Pharma Coconut Milk & Peptides Shampoo",
  },
  {
    src: "/images/products/floral-luxe-lifestyle.jpg",
    alt: "Univoc Pharma Floral Luxe Perfume Body Lotion",
  },
];

const COLLAGE_CENTER = {
  src: "/images/products/gel-moisturizer-jar.jpg",
  alt: "Univoc Pharma Brightening Gel Moisturizer",
};

const COLLAGE_RIGHT = [
  {
    src: "/images/products/rice-facewash-pack.jpg",
    alt: "Univoc Pharma Rice Water & Niacinamide Face Wash",
  },
  {
    src: "/images/products/livzena-pack.jpg",
    alt: "Univoc Pharma LivZena Liver Care Juice",
  },
];

function CollageTile({ src, alt, featured = false }) {
  return (
    <div
      className={`group relative h-full w-full overflow-hidden rounded-[16px] sm:rounded-[20px] border border-white/70 bg-[#EAF3FA] shadow-[0_14px_30px_-16px_rgba(18,63,145,0.35)] ${
        featured ? "min-h-[200px] sm:min-h-[240px] md:min-h-0" : "aspect-[4/3] md:aspect-auto"
      }`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full bg-white object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-3"
      />
      {/* Subtle brand-blue glaze on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#087CC5]/0 transition-colors duration-500 group-hover:bg-[#087CC5]/10"
      />
    </div>
  );
}

export function CatalogueImageCollage() {
  return (
    <section
      aria-label="Univoc Pharma product showcase"
      className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#CFE2F5] bg-gradient-to-br from-[#F7FAFE] via-[#DCECF9] to-[#CFE4F8] p-2 sm:p-3 shadow-[0_24px_60px_-18px_rgba(18,63,145,0.18)]"
    >
      <div className="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-3 md:h-[420px] lg:h-[460px]">
        {/* Left column: two stacked tiles */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-1 md:grid-rows-2 md:h-full min-h-0">
          {COLLAGE_LEFT.map((image) => (
            <CollageTile key={image.src} {...image} />
          ))}
        </div>

        {/* Center column: featured tall tile */}
        <div className="min-h-0 md:h-full">
          <CollageTile {...COLLAGE_CENTER} featured />
        </div>

        {/* Right column: two stacked tiles */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-1 md:grid-rows-2 md:h-full min-h-0">
          {COLLAGE_RIGHT.map((image) => (
            <CollageTile key={image.src} {...image} />
          ))}
        </div>
      </div>
    </section>
  );
}
