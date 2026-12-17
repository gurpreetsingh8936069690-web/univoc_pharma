import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from "../data/demoConfig.js";
import { CATEGORIES, PRODUCTS, formatCurrency } from "../data/products.js";

export const WELCOME_MESSAGE =
  "Hello! I am the Univoc Care Assistant. Tell me what you want to improve, which category you are shopping for, or your budget, and I will suggest suitable products from our catalogue.";

export const INITIAL_PROMPTS = [
  "Best skin care for glowing skin",
  "Hair care for nourishment and shine",
  "Body care and fragrance",
  "Women's wellness support",
  "Liver or sugar balance support",
  "Products under ₹300",
];

const CATEGORY_HINTS = [
  {
    category: "Skin Care",
    terms: [
      "skin care",
      "skincare",
      "skin",
      "face",
      "facial",
      "complexion",
    ],
  },
  {
    category: "Hair Care",
    terms: ["hair care", "haircare", "hair", "shampoo", "scalp"],
  },
  {
    category: "Personal Care",
    terms: [
      "personal care",
      "personalcare",
      "body care",
      "body",
      "soap",
      "bath",
      "lotion",
      "perfume",
      "fragrance",
    ],
  },
  {
    category: "Wellness",
    terms: [
      "wellness",
      "women wellness",
      "women s wellness",
      "women",
      "woman",
      "period",
      "periods",
      "menstrual",
      "hormonal",
      "hormone",
      "immunity",
      "immune",
      "vitality",
    ],
  },
  {
    category: "Healthcare",
    terms: [
      "healthcare",
      "health care",
      "liver",
      "detox",
      "digestion",
      "sugar",
      "diabetes",
      "diabetic",
      "metabolism",
      "heart",
      "blood pressure",
      "bp",
    ],
  },
];

const PRODUCT_TERM_WEIGHTS = {
  "rice-water-niacinamide-face-wash": [
    ["face wash", 10],
    ["cleanser", 8],
    ["cleansing", 4],
    ["deep clean", 5],
    ["oily skin", 7],
    ["oil control", 6],
    ["oily", 4],
    ["acne", 4],
    ["pimple", 4],
    ["dull skin", 4],
    ["dull", 3],
    ["gentle", 3],
    ["rice water", 3],
    ["niacinamide", 2],
  ],
  "rice-essence-niacinamide-toner": [
    ["toner", 10],
    ["pore refining", 8],
    ["pores", 6],
    ["pore", 5],
    ["oily", 4],
    ["combination skin", 5],
    ["hydrating", 4],
    ["hydration", 3],
    ["balancing", 4],
    ["rice essence", 3],
    ["niacinamide", 2],
  ],
  "rice-essence-niacinamide-face-serum": [
    ["serum", 10],
    ["glow", 6],
    ["brightening", 5],
    ["brighten", 5],
    ["dullness", 5],
    ["dull", 4],
    ["pigmentation", 4],
    ["dark spots", 3],
    ["uneven tone", 4],
    ["lightweight", 3],
    ["niacinamide", 2],
  ],
  "brightening-gel-moisturizer": [
    ["moisturizer", 10],
    ["moisturiser", 10],
    ["gel moisturizer", 10],
    ["gel cream", 7],
    ["water gel", 6],
    ["dry skin", 5],
    ["hydrating", 4],
    ["hydration", 4],
    ["oil control", 4],
    ["oily", 3],
    ["lightweight", 3],
    ["brightening", 3],
  ],
  "coconut-milk-peptides-shampoo": [
    ["shampoo", 10],
    ["hair care", 6],
    ["haircare", 6],
    ["hair", 5],
    ["nourish hair", 6],
    ["nourishing hair", 6],
    ["nourishes", 4],
    ["strengthen", 5],
    ["strengthens", 5],
    ["hair shine", 6],
    ["shiny hair", 5],
    ["shine", 3],
    ["dry hair", 5],
    ["damaged hair", 4],
    ["hair fall", 4],
    ["frizz", 4],
    ["coconut", 4],
    ["peptides", 4],
    ["scalp", 3],
  ],
  "floral-luxe-perfume-body-lotion": [
    ["body lotion", 10],
    ["body moisturizer", 8],
    ["body moisturiser", 8],
    ["lotion", 7],
    ["perfume", 5],
    ["fragrance", 4],
    ["floral", 4],
    ["dry body skin", 6],
    ["soft skin", 4],
    ["body care", 5],
    ["shea", 4],
    ["cocoa butter", 4],
    ["72 hours", 3],
  ],
  "kojic-acid-brightening-soap": [
    ["kojic", 10],
    ["brightening soap", 9],
    ["soap", 5],
    ["bath soap", 6],
    ["dark spots", 5],
    ["pigmentation", 4],
    ["uneven skin tone", 5],
    ["even tone", 4],
    ["body brightening", 5],
    ["turmeric", 3],
    ["retinol", 2],
  ],
  "caramel-crunch-exfoliating-soap": [
    ["caramel", 10],
    ["exfoliating soap", 10],
    ["exfoliate", 7],
    ["exfoliation", 7],
    ["exfoliating", 7],
    ["rough skin", 6],
    ["smooth skin", 4],
    ["coffee", 4],
    ["salicylic", 4],
    ["lactic", 3],
    ["scrub", 4],
    ["soap", 5],
    ["bath soap", 6],
  ],
  "femzena-herbal-tonic": [
    ["femzena", 12],
    ["women wellness", 9],
    ["women s wellness", 9],
    ["female wellness", 8],
    ["women", 5],
    ["woman", 4],
    ["hormonal", 7],
    ["hormone", 6],
    ["periods", 7],
    ["period", 7],
    ["menstrual", 7],
    ["irregular periods", 7],
    ["pcos", 5],
    ["pcod", 5],
    ["herbal tonic", 5],
    ["tonic", 3],
  ],
  "livzena-liver-care-juice": [
    ["livzena", 12],
    ["liver care", 10],
    ["liver", 9],
    ["detox", 6],
    ["digestion", 7],
    ["digestive", 6],
    ["bloating", 4],
    ["herbal juice", 2],
  ],
  "diazena-herbal-juice": [
    ["diazena", 12],
    ["sugar balance", 10],
    ["blood sugar", 9],
    ["sugar", 7],
    ["diabetes", 7],
    ["diabetic", 6],
    ["glucose", 6],
    ["metabolism", 6],
    ["herbal juice", 2],
  ],
  "herbal-heartcare-syrup": [
    ["heartcare", 12],
    ["heart care", 11],
    ["heart health", 10],
    ["heart", 8],
    ["cardiovascular", 7],
    ["blood pressure", 7],
    ["bp", 5],
    ["cholesterol", 4],
  ],
  "sea-buckthorn-juice": [
    ["sea buckthorn", 12],
    ["seabuckthorn", 12],
    ["immunity", 8],
    ["immune", 7],
    ["vitality", 7],
    ["energy", 5],
    ["gut health", 7],
    ["gut", 6],
    ["antioxidant", 4],
    ["daily wellness", 4],
    ["wellness booster", 6],
  ],
};

const CATEGORY_SUGGESTIONS = {
  "Skin Care": [
    "Best for oily skin",
    "Best for glowing skin",
    "Skin care under ₹400",
  ],
  "Hair Care": [
    "Hair care for nourishment and shine",
    "Products under ₹400",
  ],
  "Personal Care": [
    "Exfoliating body care",
    "Body lotion and fragrance",
    "Products under ₹300",
  ],
  Wellness: ["Women's wellness support", "Immunity and vitality support"],
  Healthcare: [
    "Liver care support",
    "Sugar balance support",
    "Heart care support",
  ],
};

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseBudget(text) {
  const raw = String(text).toLowerCase();
  const patterns = [
    /(?:under|below|less than|less then|within|up to|upto|max(?:imum)?|budget(?: of| is| around)?|around|about)\s*(?:rs\.?|inr|₹)?\s*(\d{2,5})/i,
    /(?:₹|rs\.?|inr)\s*(\d{2,5})/i,
    /(\d{2,5})\s*(?:rs|inr|rupees|or less|max|budget)/i,
  ];

  for (const pattern of patterns) {
    const match = raw.match(pattern);
    if (match) {
      const amount = Number(match[1]);
      if (Number.isFinite(amount) && amount > 0) return amount;
    }
  }

  return null;
}

function detectCategories(query) {
  const matches = CATEGORY_HINTS.map(({ category, terms }) => {
    const hits = terms.filter((term) => query.includes(term));
    const score = hits.reduce((sum, term) => sum + term.length, 0);
    return { category, score, hits: hits.length };
  }).filter((match) => match.hits > 0);

  if (matches.length === 0) return [];

  matches.sort((a, b) => b.score - a.score);
  const topScore = matches[0].score;
  return matches
    .filter((match) => match.score >= topScore * 0.65)
    .map((match) => match.category);
}

function scoreProducts(query, categories) {
  return PRODUCTS.map((product) => {
    let score = 0;

    if (categories.includes(product.category)) score += 3;

    const weightedTerms = PRODUCT_TERM_WEIGHTS[product.slug] ?? [];
    for (const [term, weight] of weightedTerms) {
      if (query.includes(term)) score += weight;
    }

    return { product, score };
  }).filter((entry) => entry.score > 0);
}

function sortRanked(entries, { bestIntent = false, cheapIntent = false } = {}) {
  const sorted = [...entries];
  if (cheapIntent) {
    sorted.sort(
      (a, b) =>
        a.product.price - b.product.price ||
        b.product.rating - a.product.rating
    );
    return sorted;
  }

  sorted.sort((a, b) => {
    if (bestIntent && a.product.isBestseller !== b.product.isBestseller) {
      return Number(b.product.isBestseller) - Number(a.product.isBestseller);
    }
    return (
      b.score - a.score ||
      Number(b.product.isBestseller) - Number(a.product.isBestseller) ||
      b.product.rating - a.product.rating ||
      b.product.reviewCount - a.product.reviewCount
    );
  });
  return sorted;
}

function categoryLinkFor(categoryName) {
  const category = CATEGORIES.find((item) => item.name === categoryName);
  if (!category) return null;
  return {
    label: `View all ${category.name}`,
    to: `/category/${category.routeSlug}`,
  };
}

function defaultSuggestions() {
  return INITIAL_PROMPTS.slice(0, 4);
}

function suggestionsForCategory(categoryName) {
  return CATEGORY_SUGGESTIONS[categoryName] ?? defaultSuggestions();
}

function productIds(products) {
  return products.map((product) => product.id);
}

function reply(payload, context) {
  return {
    text: payload.text,
    products: payload.products ?? [],
    links: payload.links ?? [],
    suggestions: payload.suggestions ?? defaultSuggestions(),
    context: context ?? {},
  };
}

const GREETING_WORDS = new Set([
  "hi",
  "hello",
  "hey",
  "namaste",
  "hola",
  "good morning",
  "good afternoon",
  "good evening",
]);

export function getAssistantReply(rawInput, previousContext = {}) {
  const raw = String(rawInput ?? "").trim();
  const query = normalize(raw);
  const context = {
    category: previousContext.category ?? null,
    budget: previousContext.budget ?? null,
    lastProductIds: previousContext.lastProductIds ?? [],
  };

  if (!query) {
    return reply(
      {
        text: "Please tell me a category, concern, product name, or budget so I can help you find something suitable.",
      },
      context
    );
  }

  const budget = parseBudget(raw);
  const matchedCategories = detectCategories(query);
  let scored = scoreProducts(query, matchedCategories);
  if (matchedCategories.length > 0) {
    scored = scored.filter((entry) =>
      matchedCategories.includes(entry.product.category)
    );
  }

  // Informational requests take priority when clearly about store service.
  if (/\b(payment|pay|upi|cod|cash on delivery|card)\b/.test(query)) {
    return reply(
      {
        text: "Checkout supports UPI, Credit / Debit Card, and Cash on Delivery. You can choose your preferred option during checkout.",
        links: [{ label: "Go to checkout", to: "/checkout" }],
        suggestions: ["Recommend a product", "Shipping charges"],
      },
      context
    );
  }

  if (
    /\b(shipping|delivery|deliver|deliveries|delivery charges|shipping charges)\b/.test(
      query
    )
  ) {
    return reply(
      {
        text: `Standard delivery is free on orders of ${formatCurrency(
          FREE_SHIPPING_THRESHOLD
        )} or more. Below that, a ${formatCurrency(
          STANDARD_SHIPPING_FEE
        )} delivery fee applies. You can review the exact charges in your cart before checkout.`,
        links: [
          { label: "Track an order", to: "/track-order" },
          { label: "View cart", to: "/cart" },
        ],
        suggestions: ["Show bestsellers", "Products under ₹500"],
      },
      context
    );
  }

  if (/\b(track|tracking|order status|where is my order)\b/.test(query)) {
    return reply(
      {
        text: "You can check your order status from the Track Order page using your order ID.",
        links: [{ label: "Open Track Order", to: "/track-order" }],
        suggestions: ["Recommend a product", "Shipping charges"],
      },
      context
    );
  }

  if (
    /\b(contact|email|phone|call|helpline|customer care|customer support|contact support|support team)\b/.test(
      query
    )
  ) {
    return reply(
      {
        text: "You can reach the Univoc Pharma care team at info@univocpharma.com or +91 80000 00000.",
        suggestions: ["Recommend a product", "Shipping charges"],
      },
      context
    );
  }

  if (/\b(return|returns|refund|replace|replacement|cancel|cancellation)\b/.test(query)) {
    return reply(
      {
        text: "For returns, cancellations, or delivery issues, please contact info@univocpharma.com with your order ID so the team can assist you.",
        suggestions: ["Recommend a product", "Track an order"],
      },
      context
    );
  }

  if (
    GREETING_WORDS.has(query) ||
    (query.length <= 18 && /^(hi|hello|hey|namaste)\b/.test(query))
  ) {
    return reply(
      {
        text: WELCOME_MESSAGE,
        suggestions: INITIAL_PROMPTS.slice(0, 4),
      },
      context
    );
  }

  if (/^(thanks|thank you|thankyou|great|ok|okay|nice)\b/.test(query)) {
    return reply(
      {
        text: "You are welcome. Tell me if you want another recommendation or want to compare options by budget or concern.",
        suggestions: ["Show bestsellers", "Products under ₹400"],
      },
      context
    );
  }

  const wantsMore = /\b(more|another|other|different|next)\b/.test(query);
  const bestIntent =
    /\b(best|bestseller|bestsellers|top|popular|recommend|recommended|suggest)\b/.test(
      query
    );
  const cheapIntent =
    /\b(cheap|cheapest|affordable|low price|lowest price|budget friendly)\b/.test(
      query
    );
  const asksAcrossCatalogue =
    /\b(all products|products|anything|everything|any category|across catalogue|whole catalogue)\b/.test(
      query
    );
  const budgetOnly =
    budget != null && scored.length === 0 && !matchedCategories.length;

  let ranked = [];
  let activeCategory =
    matchedCategories[0] ??
    (asksAcrossCatalogue ? null : context.category) ??
    null;

  if (budgetOnly && context.lastProductIds.length > 0) {
    ranked = sortRanked(
      context.lastProductIds
        .map((id) => {
          const product = PRODUCTS.find((item) => item.id === id);
          return product ? { product, score: 2 } : null;
        })
        .filter(Boolean)
        .filter((entry) => entry.product.price <= budget),
      { bestIntent, cheapIntent }
    );
  }

  if (ranked.length === 0 && budgetOnly && activeCategory) {
    ranked = sortRanked(
      PRODUCTS.filter((product) => product.category === activeCategory).map(
        (product) => ({ product, score: 2 })
      ),
      { bestIntent, cheapIntent }
    );
  }

  if (ranked.length === 0 && scored.length > 0) {
    ranked = sortRanked(scored, { bestIntent, cheapIntent });
  }

  if (
    ranked.length === 0 &&
    (budgetOnly || cheapIntent) &&
    !matchedCategories.length &&
    !scored.length
  ) {
    ranked = sortRanked(
      PRODUCTS.map((product) => ({ product, score: 1 })),
      { bestIntent, cheapIntent }
    );
  }

  if (ranked.length === 0 && bestIntent) {
    ranked = sortRanked(
      PRODUCTS.map((product) => ({ product, score: product.isBestseller ? 2 : 1 })),
      { bestIntent }
    );
  }

  if (wantsMore && activeCategory) {
    const currentIds = new Set(context.lastProductIds);
    const fullCategory = sortRanked(
      PRODUCTS.filter((product) => product.category === activeCategory).map(
        (product) => ({ product, score: 2 })
      ),
      { bestIntent, cheapIntent }
    );
    const nextOptions = fullCategory.filter(
      (entry) => !currentIds.has(entry.product.id)
    );
    ranked = nextOptions.length > 0 ? nextOptions : fullCategory;
  }

  const effectiveBudget =
    budget ?? (budgetOnly || wantsMore ? context.budget : null);
  if (effectiveBudget != null && ranked.length > 0) {
    ranked = ranked.filter((entry) => entry.product.price <= effectiveBudget);
  }

  if (wantsMore && ranked.length > 0) {
    ranked = ranked.filter(
      (entry) => !context.lastProductIds.includes(entry.product.id)
    );
  }

  if (ranked.length > 0) {
    const topEntries = ranked.slice(0, 3);
    const products = topEntries.map((entry) => entry.product);
    const top = products[0];
    const topCategory = top.category;
    activeCategory = topCategory;

    const hasFocusedCategory =
      matchedCategories.length > 0 ||
      (!asksAcrossCatalogue && Boolean(context.category));
    const categoryPhrase = hasFocusedCategory
      ? topCategory.toLowerCase()
      : "our catalogue";
    const budgetPhrase = effectiveBudget
      ? ` under ${formatCurrency(effectiveBudget)}`
      : "";
    const intro =
      products.length === 1
        ? `I recommend ${top.name} for ${categoryPhrase}${budgetPhrase}.`
        : `Based on your request, here are my top ${products.length} picks for ${categoryPhrase}${budgetPhrase}. Start with ${top.name}.`;

    const healthNote = products.some((product) =>
      ["Healthcare", "Wellness"].includes(product.category)
    )
      ? " Product details are based on the pack label; please consult a qualified healthcare professional for medical concerns."
      : "";

    const links = [];
    if (hasFocusedCategory) {
      const categoryLink = categoryLinkFor(topCategory);
      if (categoryLink) links.push(categoryLink);
      if (products.length > 1) {
        links.push({ label: "Compare in catalogue", to: "/shop" });
      }
    } else {
      links.push({ label: "Browse all products", to: "/shop" });
    }

    const nextContext = {
      category: topCategory,
      budget: effectiveBudget,
      lastProductIds: productIds(products),
    };

    const suggestions = suggestionsForCategory(topCategory).filter(
      (item) => item.toLowerCase() !== query
    );

    return reply(
      {
        text: `${intro}${healthNote}`,
        products,
        links,
        suggestions,
      },
      nextContext
    );
  }

  if (effectiveBudget != null) {
    const cheapest = [...PRODUCTS].sort((a, b) => a.price - b.price)[0];
    return reply(
      {
        text: `I could not find a product under ${formatCurrency(
          effectiveBudget
        )}. Our lowest-priced option is ${cheapest.name} at ${formatCurrency(
          cheapest.price
        )}.`,
        products: [cheapest],
        links: [{ label: "Browse all products", to: "/shop" }],
        suggestions: ["Products under ₹300", "Show bestsellers"],
      },
      {
        category: cheapest.category,
        budget: effectiveBudget,
        lastProductIds: [cheapest.id],
      }
    );
  }

  if (
    /\b(what can you do|how can you help|how does this work|help me choose|help me find|where do i start|recommend|suggest)\b/.test(
      query
    )
  ) {
    return reply(
      {
        text: "Tell me a category such as skin care, hair care, personal care, wellness, or healthcare, or share a concern such as oily skin, dull skin, hair nourishment, body care, or a budget. I will match it with suitable products from the catalogue.",
        suggestions: INITIAL_PROMPTS.slice(0, 4),
      },
      context
    );
  }

  return reply(
    {
      text: "I could not match that to a product in the current catalogue. You can ask me by category, concern, product name, or budget, or browse all products.",
      links: [{ label: "Browse all products", to: "/shop" }],
      suggestions: INITIAL_PROMPTS.slice(0, 4),
    },
    context
  );
}
