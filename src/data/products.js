/**
 * UNIVOC PHARMA PRODUCT CATALOGUE
 * -----------------------------------------------------------------------------
 * Centralized product data file containing all 13 Univoc Pharma products using
 * client-supplied product photography and packaging details. Prices shown on
 * the live Univoc Pharma catalogue are aligned with the official store listing.
 */

export const CATEGORIES = [
  {
    name: "Healthcare",
    slug: "Healthcare",
    routeSlug: "healthcare",
    description: "Herbal liver care, heartcare, and sugar balance support",
    image: "/images/products/livzena-pack.jpg",
  },
  {
    name: "Wellness",
    slug: "Wellness",
    routeSlug: "wellness",
    description: "Women wellness tonics and sea buckthorn nutrition",
    image: "/images/products/femzena-pack.jpg",
  },
  {
    name: "Skin Care",
    slug: "Skin Care",
    routeSlug: "skin-care",
    description: "Rice essence face wash, toner, serum & brightening gel moisturizer",
    image: "/images/products/rice-serum-box.jpg",
  },
  {
    name: "Personal Care",
    slug: "Personal Care",
    routeSlug: "personal-care",
    description: "Brightening & exfoliating bath soaps and perfumed body lotions",
    image: "/images/products/floral-luxe-pack.jpg",
  },
  {
    name: "Hair Care",
    slug: "Hair Care",
    routeSlug: "hair-care",
    description: "Coconut milk & peptides nourishing shampoo",
    image: "/images/products/coconut-shampoo-pack.jpg",
  },
];

export function getCategoryByRouteSlug(routeSlug) {
  return CATEGORIES.find((c) => c.routeSlug === routeSlug);
}

export const PRODUCTS = [
  {
    id: "uv-prod-001",
    slug: "rice-water-niacinamide-face-wash",
    name: "Rice Water & Niacinamide Face Wash",
    subtitle: "Skin Care · 100 ml / 3.38 fl oz Tube",
    category: "Skin Care",
    price: 500,
    rating: 4.9,
    reviewCount: 174,
    isBestseller: true,
    isFeatured: true,
    inStock: true,
    packSize: "100 ml",
    images: [
      "/images/products/rice-facewash-pack.jpg",
      "/images/products/rice-facewash-benefits.jpg",
      "/images/products/rice-facewash-ingredients.jpg",
      "/images/products/rice-facewash-suitable.jpg",
      "/images/products/rice-facewash-usage.jpg",
    ],
    shortDescription:
      "Gentle daily facial cleanser with Rice Water, Niacinamide & Glycerin that cleanses, brightens, and controls oil.",
    description:
      "Univoc Pharma Face Wash with Rice Water & Niacinamide (100 ml / 3.38 fl oz) combines Rice Water, Niacinamide, and Glycerin to refresh, deep-cleanse, and maintain moisture balance for AM & PM routines.",
    highlights: [
      "Key Ingredients: Rice Water, Niacinamide & Glycerin",
      "Suitable for all skin types, including dull and oily skin (as labelled)",
      "AM (Morning) & PM (Night) twice-daily cleansing tube",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "100 ml / 3.38 fl oz" },
      { label: "Key Ingredients", value: "Rice Water, Niacinamide, Glycerin" },
      { label: "Suitable For", value: "All Skin Types, Dull & Oily Skin" },
    ],
    usageDirection:
      "Take a small amount, gently massage on wet face, and rinse well with water. Use twice daily (AM & PM).",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-002",
    slug: "rice-essence-niacinamide-toner",
    name: "Rice Essence & Niacinamide Toner",
    subtitle: "Skin Care · Pore Refining & Hydrating · 150 ml",
    category: "Skin Care",
    price: 300,
    rating: 4.8,
    reviewCount: 139,
    isBestseller: false,
    isFeatured: true,
    inStock: true,
    packSize: "150 ml",
    images: [
      "/images/products/rice-toner-pack.jpg",
      "/images/products/rice-toner-bottle.jpg",
      "/images/products/rice-toner-ingredients.jpg",
      "/images/products/rice-toner-usage.jpg",
    ],
    shortDescription:
      "Pore-refining, hydrating, and balancing facial toner crafted with Rice Essence & Niacinamide (Vitamin B3) (150 ml).",
    description:
      "Univoc Pharma Rice Essence & Niacinamide Toner (150 ml) delivers refreshing pore-refining hydration and skin-balancing care for AM & PM routines.",
    highlights: [
      "Key Ingredients: Rice Essence & Niacinamide (Vitamin B3)",
      "Deep hydration, brighter & even tone, smooth & plump skin (as labelled)",
      "AM (preps skin & balances oil) & PM (replenishes moisture) routine",
      "Generous 150 ml bottle with outer carton",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "150 ml" },
      {
        label: "Key Actives (Label)",
        value: "Rice Essence & Niacinamide (Vitamin B3)",
      },
      { label: "Routine", value: "AM (Morning) & PM (Night)" },
    ],
    usageDirection:
      "Pour a few drops on a cotton pad or your palms, gently sweep or pat onto clean face and neck, let absorb, then follow with serum and moisturizer.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-003",
    slug: "rice-essence-niacinamide-face-serum",
    name: "Rice Essence & Niacinamide 5% Face Serum",
    subtitle: "Skin Care · 30 ml Frosted Dropper Bottle",
    category: "Skin Care",
    price: 449,
    originalPrice: 549,
    rating: 4.9,
    reviewCount: 158,
    isBestseller: true,
    isFeatured: true,
    inStock: true,
    packSize: "30 ml",
    images: [
      "/images/products/rice-serum-box.jpg",
      "/images/products/rice-serum-benefits.jpg",
      "/images/products/rice-serum-dropper.jpg",
      "/images/products/rice-serum-pack.jpg",
    ],
    shortDescription:
      "Lightweight 30 ml facial serum formulated with Rice Essence and Niacinamide 5% in a frosted dropper bottle.",
    description:
      "Univoc Pharma Rice Essence & Niacinamide 5% Face Serum (30 ml) is a light, fast-absorbing daily skin care serum designed for smooth, balanced hydration.",
    highlights: [
      "Features Rice Essence & Niacinamide 5% (as labelled)",
      "30 ml frosted glass dropper bottle with matching carton",
      "Lightweight, clear aqueous-serum texture",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "30 ml" },
      { label: "Key Actives (Label)", value: "Rice Essence & Niacinamide 5%" },
      { label: "Packaging", value: "Frosted Glass Dropper Bottle" },
    ],
    usageDirection:
      "Apply 2–3 drops onto cleansed and toned face and neck, gently pat until absorbed, and follow with moisturizer.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-004",
    slug: "brightening-gel-moisturizer",
    name: "Brightening Gel Moisturizer",
    subtitle: "Skin Care · Rice Water & Niacinamide · 50 g",
    category: "Skin Care",
    price: 399,
    originalPrice: 479,
    rating: 4.9,
    reviewCount: 162,
    isBestseller: true,
    isFeatured: true,
    inStock: true,
    packSize: "50 g",
    images: [
      "/images/products/gel-moisturizer-pack.jpg",
      "/images/products/gel-moisturizer-jar.jpg",
      "/images/products/gel-moisturizer-lifestyle.jpg",
      "/images/products/gel-moisturizer-results.jpg",
      "/images/products/gel-moisturizer-usage.jpg",
      "/images/products/gel-moisturizer-model.jpg",
      "/images/products/gel-moisturizer-splash.jpg",
    ],
    shortDescription:
      "Lightweight 50 g gel moisturizer with Rice Water & Niacinamide to brighten, hydrate, and control oil.",
    description:
      "Univoc Pharma Brightening Gel Moisturizer (50 g) blends Rice Water & Niacinamide in a refreshing water-gel texture that absorbs quickly for hydrated, balanced skin.",
    highlights: [
      "Brighten, Hydrate & Oil Control formula (as labelled)",
      "Enriched with Rice Water & Niacinamide in a 50 g jar",
      "Fast-absorbing water-gel texture for AM & PM layering",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Weight", value: "50 g" },
      { label: "Key Ingredients (Label)", value: "Rice Water & Niacinamide" },
      { label: "Texture", value: "Lightweight Gel Cream" },
    ],
    usageDirection:
      "Apply to face and neck after cleansing and toning, massage gently until fully absorbed, and follow with broad-spectrum SPF during the day.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-005",
    slug: "coconut-milk-peptides-shampoo",
    name: "Coconut Milk & Peptides Shampoo",
    subtitle: "Hair Care · Strengthens, Nourishes & Adds Shine · 200 ml",
    category: "Hair Care",
    price: 470,
    rating: 4.8,
    reviewCount: 141,
    isBestseller: true,
    isFeatured: false,
    inStock: true,
    packSize: "200 ml",
    images: [
      "/images/products/coconut-shampoo-pack.jpg",
      "/images/products/coconut-shampoo-benefits.jpg",
      "/images/products/coconut-shampoo-ingredients.jpg",
      "/images/products/coconut-shampoo-lifestyle.jpg",
    ],
    shortDescription:
      "Nourishing 200 ml pump shampoo crafted with Coconut Milk, Peptides, Aloe Vera, Panthenol (Pro-Vitamin B5) & Glycerin.",
    description:
      "Univoc Pharma Coconut Milk & Peptides Shampoo (200 ml) combines creamy coconut milk nourishment with peptides, aloe vera, pro-vitamin B5, and glycerin in a clear gel-texture pump bottle to gently cleanse, nourish, strengthen, and add natural shine.",
    highlights: [
      "Key Ingredients: Coconut Milk, Peptides, Aloe Vera, Panthenol (Pro-Vitamin B5) & Glycerin",
      "Nourishes deeply, strengthens hair, and adds natural shine (as labelled)",
      "Lightweight gel texture suitable for daily use",
      "Convenient 200 ml pump dispenser bottle with outer carton",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "200 ml" },
      {
        label: "Key Actives (Label)",
        value:
          "Coconut Milk, Peptides, Aloe Vera, Panthenol (Pro-Vitamin B5), Glycerin",
      },
      { label: "Texture", value: "Clear Gel Formula · Suitable for Daily Use" },
    ],
    usageDirection:
      "Apply to wet hair and scalp, massage gently into a soft lather, and rinse thoroughly with water.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-006",
    slug: "floral-luxe-perfume-body-lotion",
    name: "Floral Luxe Perfume Body Lotion",
    subtitle: "Personal Care · 300 ml Pump Bottle",
    category: "Personal Care",
    price: 500,
    rating: 4.8,
    reviewCount: 138,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "300 ml",
    images: [
      "/images/products/floral-luxe-pack.jpg",
      "/images/products/floral-luxe-lifestyle.jpg",
      "/images/products/floral-luxe-ingredients.jpg",
      "/images/products/floral-luxe-reviews.jpg",
    ],
    shortDescription:
      "2-in-1 perfumed body lotion with Niacinamide, Cocoa Butter, Shea Butter & Caffeine for deep moisture (300 ml).",
    description:
      "Univoc Pharma Floral Luxe Perfume Body Lotion (300 ml) combines long-lasting floral fragrance with deep moisture care powered by Niacinamide, Cocoa Butter, Shea Butter, and Caffeine.",
    highlights: [
      "Niacinamide, Cocoa Butter, Shea Butter & Caffeine blend (as labelled)",
      "Helps provide long-lasting moisturization for up to 72 hours*",
      "Lightweight, non-sticky texture suitable for all skin types",
      "Convenient 300 ml pump dispenser bottle",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "300 ml" },
      {
        label: "Key Ingredients (Label)",
        value: "Niacinamide, Cocoa Butter, Shea Butter, Caffeine",
      },
      { label: "Skin Type", value: "All Skin Types" },
    ],
    usageDirection:
      "Pump an adequate amount into your palm and massage evenly onto clean skin after bathing or whenever moisture is needed.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-007",
    slug: "kojic-acid-brightening-soap",
    name: "Kojic Acid Brightening Soap",
    subtitle: "Personal Care · 100 g / 3.5 oz Luxury Drawer Box",
    category: "Personal Care",
    price: 300,
    rating: 4.8,
    reviewCount: 129,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "100 g",
    images: [
      "/images/products/kojic-box.jpg",
      "/images/products/kojic-benefits.jpg",
      "/images/products/kojic-ingredients.jpg",
      "/images/products/kojic-soap.jpg",
    ],
    shortDescription:
      "100 g brightening, smoothing & nourishing soap bar enriched with Kojic Acid, Vitamin C, Retinol, Collagen & Turmeric.",
    description:
      "Univoc Pharma Kojic Acid Brightening Soap (100 g / 3.5 oz) brings together Kojic Acid, Vitamin C, Retinol, Turmeric, Collagen, Hyaluronic Acid, Vitamin E, Shea Butter, and Castile Olive Oil in a signature drawer-box bar.",
    highlights: [
      "Generous 100 g / 3.5 oz bar in rigid keepsake drawer box",
      "Enriched with Kojic Acid, Vitamin C, Retinol, Collagen & Turmeric",
      "Hydrating base with Hyaluronic Acid, Vitamin E, Shea Butter & Castile Olive Oil",
      "Reduces dark spots, evens skin tone, improves skin texture & nourishes skin (as labelled)",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Weight", value: "100 g / 3.5 oz" },
      {
        label: "Key Ingredients",
        value:
          "Kojic Acid, Vitamin C, Retinol, Turmeric, Collagen, Hyaluronic Acid, Vitamin E, Shea Butter, Castile Olive Oil",
      },
      { label: "Form", value: "Brightening Bathing Bar" },
    ],
    usageDirection:
      "Lather gently onto damp skin during bathing, massage lightly, and rinse thoroughly with water.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-008",
    slug: "caramel-crunch-exfoliating-soap",
    name: "Caramel Crunch Exfoliating Soap",
    subtitle: "Personal Care · Coffee Extract, Salicylic & Lactic Acid",
    category: "Personal Care",
    price: 229,
    originalPrice: 279,
    rating: 4.7,
    reviewCount: 104,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "100 g",
    images: [
      "/images/products/caramel-soap-pack.jpg",
      "/images/products/caramel-soap-benefits.jpg",
    ],
    shortDescription:
      "Exfoliating bath soap with Coffee Extract, Salicylic Acid & Lactic Acid for smoother, refreshed skin.",
    description:
      "Univoc Pharma Caramel Crunch Exfoliating Bath Soap pairs Coffee Extract with Salicylic Acid and Lactic Acid to gently exfoliate, cleanse impurities, and leave skin feeling smooth and soft.",
    highlights: [
      "Formulated with Coffee Extract, Salicylic Acid & Lactic Acid",
      "Gentle exfoliation, cleansing & softening for all skin types",
      "Presented in Univoc Pharma's signature ribbon-pull drawer box",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Pack Weight", value: "100 g" },
      {
        label: "Key Ingredients (Label)",
        value: "Coffee Extract, Salicylic Acid, Lactic Acid",
      },
      { label: "Skin Type", value: "All Skin Types" },
    ],
    usageDirection:
      "Work into a rich lather over wet skin with gentle circular strokes, then rinse clean.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-009",
    slug: "femzena-herbal-tonic",
    name: "FemZena® Premium Herbal Tonic",
    subtitle: "Women Wellness Products · Net Vol. 500 ml",
    category: "Wellness",
    price: 500,
    rating: 4.9,
    reviewCount: 168,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "500 ml",
    images: [
      "/images/products/femzena-pack.jpg",
      "/images/products/femzena-benefits.jpg",
      "/images/products/femzena-usage.jpg",
    ],
    shortDescription:
      "Premium herbal tonic crafted for women's wellness, hormonal balance, and regular cycles (500 ml).",
    description:
      "FemZena® is a Univoc Pharma women wellness herbal tonic designed to help support hormonal balance, regular periods, and everyday wellness. Features an easy-to-dilute liquid format in a 500 ml bottle.",
    highlights: [
      "Supports hormonal balance and regular periods (as labelled on pack)",
      "Net Volume: 500 ml sealed herbal tonic bottle",
      "Simple daily routine: dilute 15–20 ml in 1/2 glass of water",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma · FemZena®" },
      { label: "Net Volume", value: "500 ml" },
      { "label": "Form", value: "Herbal Liquid Tonic" },
      {
        label: "Dosage (Pack Label)",
        value: "15–20 ml (1–2 tbsp) twice daily after meals",
      },
    ],
    usageDirection:
      "Take 15–20 ml (1–2 tablespoons), dilute in 1/2 glass of water, and consume twice daily morning & evening after meals.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-010",
    slug: "livzena-liver-care-juice",
    name: "LivZena® Liver Care Juice",
    subtitle: "Premium Herbal Juice · Net Vol. 500 ml",
    category: "Healthcare",
    price: 300,
    rating: 4.8,
    reviewCount: 154,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "500 ml",
    images: [
      "/images/products/livzena-pack.jpg",
      "/images/products/livzena-ingredients.jpg",
      "/images/products/livzena-benefits.jpg",
      "/images/products/livzena-support.jpg",
      "/images/products/livzena-usage.jpg",
    ],
    shortDescription:
      "100% herbal blend with Haldi, Kalmegh, Bhui Amla, Aloe Vera, and Kutki for liver & digestion care.",
    description:
      "LivZena® Liver Care Juice combines traditional herbal ingredients—Haldi, Kalmegh, Bhui Amla, Aloe Vera, and Kutki—with no added preservatives to support liver care, better digestion, and detox routines.",
    highlights: [
      "Key Herbs: Haldi, Kalmegh, Bhui Amla, Aloe Vera & Kutki",
      "100% herbal formulation with no added preservatives (as labelled)",
      "Supports liver care, digestion, and daily detox routines",
      "Net Volume: 500 ml protective bottle",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma · LivZena®" },
      { label: "Net Volume", value: "500 ml" },
      {
        label: "Key Ingredients",
        value: "Haldi, Kalmegh, Bhui Amla, Aloe Vera, Kutki",
      },
      {
        label: "Usage (Pack Label)",
        value: "30 ml mixed in 1 glass of water, twice daily before meals",
      },
    ],
    usageDirection:
      "Measure 30 ml of juice, mix it with 1 glass of water, and drink twice daily before meals.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-011",
    slug: "diazena-herbal-juice",
    name: "Diazena® Herbal Juice",
    subtitle: "Natural Support for Sugar Balance · 500 ml",
    category: "Healthcare",
    price: 500,
    rating: 4.8,
    reviewCount: 132,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "500 ml",
    images: [
      "/images/products/diazena-pack.jpg",
      "/images/products/diazena-ingredients.jpg",
      "/images/products/diazena-benefits.jpg",
    ],
    shortDescription:
      "Herbal formulation with Karela, Amla, Jamun, Cinnamon, Methi, Gudmar, Tulsi, Neem & Giloy.",
    description:
      "Diazena® Herbal Juice is a 500 ml herbal blend featuring nine traditional botanicals—Karela, Amla, Jamun, Cinnamon, Methi, Gudmar, Tulsi, Neem, and Giloy—to support metabolism and healthy sugar balance.",
    highlights: [
      "9 Botanical Ingredients: Karela, Amla, Jamun, Cinnamon, Methi, Gudmar, Tulsi, Neem, Giloy",
      "Supports metabolism and overall daily wellness (as labelled)",
      "500 ml sealed bottle with protective outer box",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma · Diazena®" },
      { label: "Net Volume", value: "500 ml" },
      {
        label: "Key Ingredients",
        value:
          "Karela, Amla, Jamun, Cinnamon, Methi, Gudmar, Tulsi, Neem, Giloy",
      },
      { label: "Focus Area", value: "Metabolism Support & Sugar Balance*" },
    ],
    usageDirection:
      "Follow the confirmed dosage directions printed on the Diazena® bottle label.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-012",
    slug: "herbal-heartcare-syrup",
    name: "Premium Herbal Heartcare Syrup",
    subtitle: "Healthcare · 7 Herbs Formulation · 500 ml",
    category: "Healthcare",
    price: 500,
    rating: 4.8,
    reviewCount: 112,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "500 ml",
    images: [
      "/images/products/heartcare-pack.jpg",
      "/images/products/heartcare-benefits.jpg",
      "/images/products/heartcare-box.jpg",
    ],
    shortDescription:
      "7-herb herbal syrup crafted to support heart health and daily natural wellness (500 ml).",
    description:
      "Univoc Pharma Premium Herbal Heartcare Syrup (500 ml) is a 7-herb natural herbal formulation labelled to support a healthy heart and balanced daily wellness.",
    highlights: [
      "7-herb natural herbal care formulation (as labelled)",
      "500 ml sealed bottle with protective outer carton",
      "Supports heart wellness and normal blood pressure balance (as labelled)",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "500 ml" },
      { label: "Form", value: "Herbal Syrup (7-Herb Blend)" },
      { label: "Packaging", value: "500 ml Glass-Style Bottle & Carton" },
    ],
    usageDirection:
      "Follow the recommended daily serving instructions printed on the product carton.",
    isSamplePrototype: false,
  },
  {
    id: "uv-prod-013",
    slug: "sea-buckthorn-juice",
    name: "Sea Buckthorn Juice",
    subtitle: "Premium Herbal Wellness Booster · 500 ml",
    category: "Wellness",
    price: 1630,
    rating: 4.9,
    reviewCount: 147,
    isBestseller: false,
    isFeatured: false,
    inStock: true,
    packSize: "500 ml",
    images: [
      "/images/products/seabuckthorn-pack.jpg",
      "/images/products/seabuckthorn-benefits.jpg",
    ],
    shortDescription:
      "Nutrient-rich Sea Buckthorn herbal juice crafted for immunity, skin, digestion, and daily vitality.",
    description:
      "Univoc Pharma Premium Herbal Sea Buckthorn Juice (500 ml) is positioned as a complete daily wellness booster supporting immunity, healthy skin, gut wellness, and energy & vitality.",
    highlights: [
      "Immunity, healthy skin, and gut wellness support (as labelled)",
      "Full 500 ml bottle packaged with protective outer carton",
      "Rich golden sea buckthorn fruit extract profile",
    ],
    ingredientsOrSpecs: [
      { label: "Brand", value: "Univoc Pharma" },
      { label: "Net Volume", value: "500 ml" },
      { label: "Key Extract", value: "Sea Buckthorn Berry Juice" },
      {
        label: "Focus Areas",
        value: "Immunity, Healthy Skin, Gut Wellness & Vitality",
      },
    ],
    usageDirection:
      "Shake well before use and follow the recommended serving instructions on the product carton.",
    isSamplePrototype: false,
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getDiscountPercentage(product) {
  if (!product.originalPrice || product.originalPrice <= product.price) {
    return 0;
  }
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
}

export function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
