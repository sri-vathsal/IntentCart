const fallbackProducts = require("./products");

// Conversion rate constant: 1 USD = 85 INR
const USD_TO_INR_RATE = 85;

// Network timeout for external API requests (in milliseconds)
const API_TIMEOUT_MS = 4000;

// Aliases lookup table for fallback search matching
const FALLBACK_ALIASES = {
  bedding: ["bedsheet", "pillow", "blanket", "mattress", "bedding", "sleep"],
  security: ["lock", "safe", "cupboard", "security"],
  bathroom: ["bucket", "mug", "towel", "bathroom", "hygiene", "soap"],
  study: ["lamp", "notebook", "extension", "pen", "stand", "desk", "calculator", "planner", "highlighter", "textbook"],
  storage: ["laundry", "bag", "organizer", "container", "box"],
  hydration: ["bottle", "flask", "water"],
  gaming: ["mouse", "keyboard", "headset", "pad", "gaming", "gamer", "rgb", "mat", "mechanical", "controller", "webcam", "monitor", "chair", "screen", "display", "stand", "arm", "hub"],
  electronics: ["laptop", "mouse", "charger", "cable", "hub", "adapter", "earbuds", "webcam", "speaker", "power bank", "stand", "sleeve", "headset", "headphones", "monitor", "keyboard"],
  travel: ["bag", "pillow", "adapter", "backpack", "toiletry", "travel", "suitcase", "luggage", "trolley", "power bank", "neck pillow"],
  clothing: ["shirt", "tshirt", "jeans", "hoodie", "shorts", "apparel", "clothing", "sneakers", "shoes", "wear"],
  clothes: ["shirt", "tshirt", "jeans", "hoodie", "shorts", "apparel", "clothing", "sneakers", "shoes", "wear"],
  college: ["textbook", "book", "calculator", "notebook", "planner", "pen", "highlighter", "bottle", "bag", "laptop", "stand", "sneakers"],
  hostel: ["bedsheet", "pillow", "bucket", "lamp", "lock", "laundry", "extension", "organizer", "kettle", "towel", "bottle"],
  dorm: ["bedsheet", "pillow", "bucket", "lamp", "lock", "laundry", "extension", "organizer", "kettle", "towel", "bottle"],
  kitchen: ["pan", "knife", "container", "dinner", "kettle", "cooking", "kitchen", "tableware", "frying pan"],
  fitness: ["yoga", "mat", "bands", "rope", "skipping", "workout", "fitness", "gym", "resistance"],
  personal: ["grooming", "trimmer", "towel", "toiletry", "hygiene", "pouch"]
};

/**
 * Normalizes external product data (e.g. from DummyJSON) into IntentCart format.
 */
function normalizeExternalProduct(item) {
  const usdPrice = Number(item.price) || 0;
  const inrPrice = Math.round(usdPrice * USD_TO_INR_RATE);

  return {
    id: `ext-${item.id}`,
    name: item.title || item.name || "Product",
    category: item.category || "General",
    description: item.description || "",
    price: inrPrice,
    stock: typeof item.stock === "number" ? item.stock : 10,
    image: item.thumbnail || (Array.isArray(item.images) && item.images[0]) || "",
    tags: Array.isArray(item.tags) ? item.tags : []
  };
}

/**
 * Normalizes local fallback products into IntentCart format.
 */
function normalizeFallbackProduct(item) {
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    description: item.description || "",
    price: item.price,
    stock: typeof item.stock === "number" ? item.stock : 10,
    image: item.image || "",
    tags: Array.isArray(item.tags) ? item.tags : []
  };
}

/**
 * Checks whether an external DummyJSON product is semantically relevant to the user query/needs.
 * Rejects false substring matches (e.g., Mug Tree Stand for "stand", Baseball Ball for "stand", Tshirt for "gaming").
 */
function isDummyJsonRelevant(item, queries = [], needs = []) {
  if (!item || !item.name) return false;
  const name = item.name.toLowerCase();
  const desc = (item.description || "").toLowerCase();
  const cat = (item.category || "").toLowerCase();
  const combinedText = `${name} ${desc} ${cat}`;

  const queryStrings = queries.map((q) => q.toLowerCase());
  const needStrings = needs.map((n) => n.toLowerCase());

  // Block obvious mismatch traps
  const isTechQuery = queryStrings.some((q) => ["laptop", "pc", "gaming", "computer", "electronics", "monitor", "keyboard", "mouse", "headset", "hub", "stand"].includes(q)) ||
                      needStrings.some((n) => ["gaming", "electronics", "study"].includes(n));

  if (isTechQuery) {
    // If the user wants tech / gaming / laptop accessories, reject kitchen, grocery, or sports balls
    if (cat.includes("kitchen") || cat.includes("groceries") || cat.includes("sports-accessories") || name.includes("mug tree") || name.includes("baseball") || name.includes("basketball") || name.includes("football")) {
      return false;
    }
    // Reject clothing t-shirts when searching for gaming hardware unless explicitly asking for clothing
    if (!needStrings.includes("clothing") && !needStrings.includes("clothes") && cat.includes("shirts")) {
      return false;
    }
  }

  // Ensure item matches at least one meaningful search term
  return queryStrings.some((q) => q.length >= 3 && combinedText.includes(q));
}

/**
 * Searches DummyJSON for a single search term with timeout protection.
 */
async function queryDummyJson(keyword) {
  const trimmed = keyword ? keyword.trim() : "";
  if (!trimmed) return [];

  const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmed)}&limit=10`;

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(API_TIMEOUT_MS)
    });

    if (!response.ok) {
      console.warn(`DummyJSON HTTP error (${response.status}) for query "${trimmed}"`);
      return [];
    }

    const data = await response.json();
    if (Array.isArray(data.products)) {
      return data.products.map(normalizeExternalProduct);
    }
    return [];
  } catch (error) {
    console.warn(`DummyJSON fetch failed for query "${trimmed}": ${error.message}`);
    return [];
  }
}

/**
 * Searches local products.js using keywords, needs, and alias dictionary.
 */
function searchFallbackCatalog(keywords = [], needs = []) {
  const searchTerms = new Set();

  needs.forEach((need) => {
    const n = (need || "").toLowerCase().trim();
    if (n) {
      searchTerms.add(n);
      if (FALLBACK_ALIASES[n]) {
        FALLBACK_ALIASES[n].forEach((alias) => searchTerms.add(alias.toLowerCase()));
      }
    }
  });

  keywords.forEach((keyword) => {
    const k = (keyword || "").toLowerCase().trim();
    if (k) {
      searchTerms.add(k);
      if (FALLBACK_ALIASES[k]) {
        FALLBACK_ALIASES[k].forEach((alias) => searchTerms.add(alias.toLowerCase()));
      }
      k.split(/\s+/).forEach((word) => {
        if (word.length > 2) {
          searchTerms.add(word);
          if (FALLBACK_ALIASES[word]) {
            FALLBACK_ALIASES[word].forEach((alias) => searchTerms.add(alias.toLowerCase()));
          }
        }
      });
    }
  });

  const termsArray = Array.from(searchTerms);

  const matched = fallbackProducts.filter((product) => {
    const text = [
      product.name,
      product.description,
      product.category,
      ...(product.tags || [])
    ]
      .join(" ")
      .toLowerCase();

    return termsArray.some((term) => text.includes(term));
  });

  return matched.map(normalizeFallbackProduct);
}

/**
 * Main catalog search function.
 *
 * ARCHITECTURAL PRINCIPLE:
 * The curated 52-product catalog (`products.js`) is the primary source of truth.
 * When curated catalog products match the user's intent, PREFER OUR CURATED PRODUCTS.
 * DummyJSON only supplements when no curated products exist or for non-catalog categories,
 * with strict semantic relevance filtering to prevent irrelevant item leakage (e.g. Mug Tree Stand, sports balls).
 *
 * @param {string[]} keywords - List of search keywords extracted by AI.
 * @param {Object} [options] - Additional search parameters.
 * @param {string[]} [options.needs] - High-level category needs.
 * @param {boolean} [options.forceFallback] - If true, bypasses external API (for testing/offline).
 * @returns {Promise<{ products: Array, source: string }>} Normalized and deduplicated products list.
 */
async function searchProducts(keywords = [], options = {}) {
  const { needs = [], forceFallback = false } = options;

  // Clean and collect search queries
  const searchQueries = new Set();
  (Array.isArray(keywords) ? keywords : []).forEach((k) => {
    if (typeof k === "string") {
      const trimmed = k.trim();
      if (trimmed.length > 0) {
        searchQueries.add(trimmed);
        trimmed.split(/\s+/).forEach((w) => {
          if (w.length >= 3 && !["and", "for", "with", "the", "set", "room"].includes(w.toLowerCase())) {
            searchQueries.add(w);
          }
        });
      }
    }
  });

  const queryList = Array.from(searchQueries);

  // Search curated fallback catalog first
  const fallbackResults = searchFallbackCatalog(queryList, needs);
  const uniqueFallback = deduplicateProducts(fallbackResults);

  // If curated catalog has sufficient matches (>= 2) or fallback is forced, PREFER CURATED PRODUCTS
  if (forceFallback || uniqueFallback.length >= 2) {
    return {
      products: uniqueFallback,
      source: "fallback"
    };
  }

  try {
    // If curated catalog has sparse/no matches (e.g. exotic queries), check DummyJSON
    const fetchPromises = queryList.map((kw) => queryDummyJson(kw));
    const results = await Promise.allSettled(fetchPromises);

    const externalProducts = [];
    results.forEach((res) => {
      if (res.status === "fulfilled" && Array.isArray(res.value)) {
        externalProducts.push(...res.value);
      }
    });

    // Apply strict semantic relevance filter to reject false matches
    const relevantExternal = externalProducts.filter((item) =>
      isDummyJsonRelevant(item, queryList, needs)
    );

    const uniqueExternal = deduplicateProducts(relevantExternal);

    if (uniqueExternal.length > 0) {
      const combined = deduplicateProducts([...uniqueFallback, ...uniqueExternal]);
      return {
        products: combined,
        source: uniqueFallback.length > 0 ? "fallback" : "external"
      };
    }

    // Default fallback to curated catalog
    return {
      products: uniqueFallback.length > 0 ? uniqueFallback : deduplicateProducts(fallbackProducts.map(normalizeFallbackProduct)),
      source: "fallback"
    };

  } catch (error) {
    console.error("Catalog search error, defaulting to curated catalog:", error);
    return {
      products: uniqueFallback.length > 0 ? uniqueFallback : deduplicateProducts(fallbackProducts.map(normalizeFallbackProduct)),
      source: "fallback"
    };
  }
}

/**
 * Deduplicates product array by ID and Name.
 */
function deduplicateProducts(products = []) {
  const seenIds = new Set();
  const seenNames = new Set();
  const unique = [];

  for (const product of products) {
    if (!product) continue;
    const normName = (product.name || "").toLowerCase().trim();

    if (!seenIds.has(product.id) && !seenNames.has(normName)) {
      seenIds.add(product.id);
      seenNames.add(normName);
      unique.push(product);
    }
  }

  return unique;
}

function getAllFallbackProducts() {
  return fallbackProducts.map(normalizeFallbackProduct);
}

module.exports = {
  searchProducts,
  searchFallbackCatalog,
  getAllFallbackProducts,
  normalizeExternalProduct,
  normalizeFallbackProduct,
  deduplicateProducts,
  isDummyJsonRelevant,
  USD_TO_INR_RATE,
  API_TIMEOUT_MS
};
