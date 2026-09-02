/**
 * Recommendation Service for IntentCart.
 * Handles product relevance scoring, multi-tier ranking (Essential -> Recommended -> Optional),
 * two-stage budget optimization (85%–95% target range), dynamic recommendation rationales,
 * and setup completeness.
 */

// Mapping of tier weights
const TIER_WEIGHTS = {
  Essential: 3,
  Recommended: 2,
  Optional: 1
};

// Curated high-quality recommendation explanations for catalog items
const CURATED_REASONS = {
  "Cotton Bedsheet": "Core bedding essential for daily hygiene and comfortable sleep in your room.",
  "Soft Pillow": "Ergonomic head and neck support essential for proper rest and sleep posture.",
  "Security Lock": "Critical for securing your cupboard, locker, or room to protect personal valuables.",
  "Plastic Bucket & Mug": "Daily hygiene essential for bathroom, laundry, and cleaning use.",
  "LED Study Lamp": "Focused eye-care desk lighting to prevent eye strain during study and work sessions.",
  "Extension Board": "Essential for powering and charging multiple electronics simultaneously from one socket.",
  "Laundry Bag": "Keeps dirty clothes organized and separate from clean garments in compact living spaces.",
  "Steel Water Bottle": "Durable, reusable insulated bottle for daily hydration on campus and on the go.",
  "Electric Kettle": "Convenient for quickly boiling water, making tea, coffee, or instant meals in your room.",
  "Storage Organizer Box": "Maximizes closet and shelf space by keeping clothes and accessories neatly arranged.",
  "24-inch 144Hz Gaming Monitor": "High-refresh-rate 144Hz display essential for smooth, competitive visuals and gaming immersion.",
  "Ergonomic RGB Gaming Chair": "Ergonomic lumbar and neck support designed for healthy posture during extended gaming sessions.",
  "Mechanical Gaming Keyboard": "Tactile mechanical switches for rapid keystroke registration, accuracy, and responsiveness.",
  "7.1 Surround Gaming Headset": "Immersive directional audio with noise-canceling mic for spatial awareness and team chat.",
  "RGB Optical Gaming Mouse": "High-precision optical tracking sensor with programmable buttons for accurate gaming control.",
  "Extended Large Gaming Mouse Pad": "Extended smooth micro-textured surface for low-friction mouse movement and desk protection.",
  "1080p Streaming Webcam with Ring Light": "Crisp 1080p video with integrated lighting for streaming, content creation, and calls.",
  "Adjustable Monitor Arm Stand": "Frees up desk space and allows ergonomic height and angle adjustments for your screen.",
  "Wireless Gaming Controller Gamepad": "Ergonomic wireless gamepad with dual vibration for comfortable controller-based gaming.",
  "Multi-Port RGB USB Gaming Hub": "Expands high-speed USB connectivity for all your gaming peripherals with cable management.",
  "Aluminum Ergonomic Laptop Stand": "Ergonomic riser that elevates screen height to eye level and optimizes laptop thermal cooling.",
  "Wireless Stereo Noise-Isolating Earbuds": "True wireless stereo audio with active noise isolation for focused study and mobile calls.",
  "Multi-Port USB-C Hub Adapter": "7-in-1 Type-C hub providing HDMI display output, fast power delivery, and extra USB ports.",
  "Compact Wireless Optical Mouse": "Compact, reliable wireless navigation for everyday laptop productivity.",
  "Braided Fast-Charging USB-C Cable": "Heavy-duty braided cable for fast device charging and high-speed data transfer.",
  "Protective Laptop Sleeve Bag": "Water-resistant shock-absorbing sleeve to safely carry and protect your laptop.",
  "Hard-Shell Cabin Trolley Suitcase": "Durable 360-degree spinner luggage meeting cabin requirements for secure travel.",
  "Spacious 40L Travel Backpack": "High-capacity carry-on travel pack with dedicated laptop and organized gear compartments.",
  "20000mAh Fast Charging Power Bank": "High-capacity emergency power reserve to keep phones and devices charged throughout trips.",
  "Universal All-in-One Travel Adapter": "Worldwide AC plug adapter ensuring your electronic devices stay powered in any country.",
  "Memory Foam Travel Neck Pillow": "Contoured memory foam support to prevent neck stiffness on long flights and bus journeys.",
  "Waterproof Toiletry Travel Bag": "Waterproof hanging organizer for hassle-free access to hygiene and grooming essentials.",
  "Casual Denim Jeans": "Classic durable denim jeans for comfortable everyday college and casual wear.",
  "Casual Fleece Hoodie": "Warm and comfortable fleece layer for cooler days and relaxed casual wear.",
  "Canvas College Sneakers": "Comfortable, versatile low-top sneakers ideal for walking across campus all day.",
  "Premium Cotton T-Shirt": "Breathable 100% cotton casual apparel suitable for all-day comfort.",
  "Athletic Sports Shorts": "Lightweight quick-dry performance shorts for workouts, sports, and casual lounging.",
  "Engineering Textbook & Formula Guide": "Comprehensive core reference guide with worked examples and study problems.",
  "Scientific Calculator": "Required computational tool for engineering, math, physics, and science coursework.",
  "College Notebook Set": "Pack of durable spiral-bound notebooks for lecture notes and assignment tracking.",
  "Student Academic Planner": "Structured agenda for managing assignment deadlines, exam timetables, and study goals.",
  "Highlighter & Gel Pen Set": "Vibrant highlighters and smooth gel pens for active note-taking and exam revision.",
  "Personal Grooming & Trimmer Kit": "All-in-one rechargeable trimmer and grooming kit for daily personal care.",
  "Microfiber Quick-Dry Bath Towel": "Ultra-absorbent, fast-drying towel ideal for hostel living and travel.",
  "Toiletry Organizer Pouch": "Compact pouch to keep personal bathroom toiletries neat and travel-ready.",
  "Non-Stick Granite Frying Pan": "Even-heat non-stick skillet for quick, healthy, low-oil meal preparation.",
  "Stainless Steel Kitchen Knife Set": "Sharp stainless steel culinary knives for efficient food prep and cooking.",
  "Airtight Glass Food Storage Containers": "Airtight modular containers for keeping meal prep fresh and organizing ingredients.",
  "Ceramic Dinner Tableware Set": "Complete durable dining set with plates, bowls, and cutlery for everyday meals.",
  "Non-Slip Cushioned Yoga Mat": "Cushioned, non-slip base for stretching, yoga, and bodyweight fitness routines.",
  "Full Body Resistance Bands Set": "Versatile multi-resistance bands for full-body strength and mobility workouts at home.",
  "Weighted Jump Skipping Rope": "Adjustable weighted jump rope for high-efficiency cardio, warmup, and stamina training."
};

/**
 * Checks if a word or phrase exists in target text with word boundary awareness.
 */
function containsTerm(targetText, term) {
  if (!targetText || !term) return false;
  const cleanTerm = term.trim().toLowerCase();
  if (cleanTerm.length <= 2) return false;

  const escaped = cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`\\b${escaped}\\b`, "i");
  return regex.test(targetText);
}

/**
 * Generates an intuitive "Why recommended?" explanation for a product.
 */
function generateRecommendationReason(product, intent, tier, matchedNeed = "") {
  if (CURATED_REASONS[product.name]) {
    return CURATED_REASONS[product.name];
  }

  const category = product.category || "General";
  const goal = intent.goal || "your objective";

  if (tier === "Essential") {
    if (matchedNeed) {
      return `Core essential for your ${goal}, directly addressing your need for ${matchedNeed}.`;
    }
    return `Essential ${category.toLowerCase()} item directly matching your goal of ${goal}.`;
  }

  if (tier === "Recommended") {
    return `Recommended companion product that enhances your ${goal} setup with quality ${category.toLowerCase()} utility.`;
  }

  return `Useful complementary accessory that fits comfortably within your planned budget.`;
}

// Universal General Utility Rankings for general/vague/unspecified queries
// Ranks products according to everyday essential utility, practical usefulness, broad applicability for student / hostel / daily life, and value for money.
const GENERAL_UTILITY_RANKINGS = {
  // Tier 1: Core Daily Essentials (Universal must-haves for student / hostel / daily life)
  8:  { utility: 130, tier: "Essential", role: "hydration" },           // Steel Water Bottle (449)
  6:  { utility: 125, tier: "Essential", role: "power" },               // Extension Board (699)
  25: { utility: 115, tier: "Essential", role: "charging" },            // Fast-Charging Cable (399)
  3:  { utility: 95,  tier: "Essential", role: "security" },            // Security Lock (199)
  7:  { utility: 90,  tier: "Essential", role: "laundry" },             // Laundry Bag (299)
  44: { utility: 88,  tier: "Essential", role: "hygiene" },             // Microfiber Bath Towel (499)
  10: { utility: 86,  tier: "Essential", role: "storage" },             // Storage Organizer Box (499)
  4:  { utility: 82,  tier: "Essential", role: "bathroom" },            // Plastic Bucket & Mug (299)
  1:  { utility: 80,  tier: "Essential", role: "bedding" },             // Cotton Bedsheet (599)
  2:  { utility: 78,  tier: "Essential", role: "bedding" },             // Soft Pillow (399)
  45: { utility: 76,  tier: "Essential", role: "toiletry" },            // Toiletry Organizer Pouch (249)

  // Tier 2: High Utility Practical Student / Productivity / Daily Items
  24: { utility: 74,  tier: "Recommended", role: "mouse" },             // Compact Wireless Optical Mouse (799)
  41: { utility: 72,  tier: "Recommended", role: "study_planner" },     // Student Academic Planner (299)
  40: { utility: 70,  tier: "Recommended", role: "notebook" },          // College Notebook Set (399)
  42: { utility: 68,  tier: "Recommended", role: "pens" },              // Highlighter & Gel Pen Set (199)
  29: { utility: 66,  tier: "Recommended", role: "powerbank" },         // 20000mAh Power Bank (1499)
  21: { utility: 64,  tier: "Recommended", role: "stand" },             // Aluminum Laptop Stand (1299)
  5:  { utility: 62,  tier: "Recommended", role: "lamp" },              // LED Study Lamp (799)
  26: { utility: 60,  tier: "Recommended", role: "sleeve" },            // Laptop Sleeve Bag (699)
  36: { utility: 58,  tier: "Recommended", role: "clothing" },          // Premium Cotton T-Shirt (599)
  30: { utility: 56,  tier: "Recommended", role: "travel_adapter" },    // Universal Travel Adapter (699)
  31: { utility: 54,  tier: "Recommended", role: "neck_pillow" },       // Travel Neck Pillow (499)

  // Tier 3: Secondary / Lifestyle practical utility
  9:  { utility: 52,  tier: "Optional", role: "kettle" },               // Electric Kettle (899)
  48: { utility: 50,  tier: "Optional", role: "containers" },           // Glass Food Containers (799)
  43: { utility: 48,  tier: "Optional", role: "trimmer" },              // Grooming & Trimmer Kit (1199)
  37: { utility: 46,  tier: "Optional", role: "shorts" },               // Athletic Sports Shorts (499)
  34: { utility: 44,  tier: "Optional", role: "hoodie" },               // Casual Fleece Hoodie (1199)
  33: { utility: 42,  tier: "Optional", role: "jeans" },                // Casual Denim Jeans (1299)
  35: { utility: 40,  tier: "Optional", role: "sneakers" },             // Canvas College Sneakers (1299)
  22: { utility: 38,  tier: "Optional", role: "audio" },                // Earbuds (1499)
  23: { utility: 36,  tier: "Optional", role: "hub" }                   // USB-C Hub (1099)
};

/**
 * Determines whether a query is a general utility, everyday essentials, or vague budget-only query.
 */
function isGeneralUtilityQuery(intent) {
  const goal = String(intent.goal || "").toLowerCase();
  const obj = String(intent.objective || "").toLowerCase();
  const full = `${goal} ${obj}`;

  // If there's an explicit specific domain query, it's NOT a general utility query
  const specificDomains = [
    "gaming", "gamer", "rgb", "pc setup", "gaming setup", "stream", "webcam", "camera",
    "clothes", "clothing", "apparel", "wear", "shoes", "sneakers", "hoodie", "jeans", "shirt",
    "travel", "trip", "flight", "suitcase", "luggage", "vacation",
    "laptop", "computer", "macbook", "monitor", "chair",
    "hostel room", "hostel setup", "dorm room", "dorm setup", "bedding",
    "kitchen", "cooking", "cookware",
    "fitness", "gym", "workout"
  ];

  if (specificDomains.some(d => full.includes(d))) {
    return false;
  }

  // General query indicators
  if (
    full.includes("shopping within budget") ||
    full.includes("everyday useful") ||
    full.includes("everyday essentials") ||
    full.includes("useful product") ||
    full.includes("useful items") ||
    full.includes("useful essentials") ||
    full.includes("general") ||
    full.includes("suggest products") ||
    full.includes("recommend") ||
    // Budget-only queries (e.g. "I only have 1000 rupees", "budget of 1500", "under 2000")
    (intent.budgetSpecified && (!intent.needs || intent.needs.length <= 2 || intent.needs.every(n => ["essentials", "utility", "daily use", "storage", "security", "hydration", "study", "electronics"].includes(n.toLowerCase()))))
  ) {
    return true;
  }

  return false;
}

/**
 * Calculates a relevance score for a catalog product against user intent.
 *
 * @param {Object} product - Normalized catalog product
 * @param {Object} intent - Extracted AI intent
 * @returns {Object} Product with relevanceScore, tier, and recommendationReason
 */
function scoreProduct(product, intent) {
  let score = 0;

  const name = String(product.name || "");
  const category = String(product.category || "");
  const desc = String(product.description || "");
  const tags = Array.isArray(product.tags) ? product.tags.map(t => String(t)) : [];

  // General utility handling
  if (isGeneralUtilityQuery(intent)) {
    const nameLower = name.toLowerCase();
    const catLower = category.toLowerCase();
    const tagsLower = tags.map(t => String(t).toLowerCase());

    // Explicitly exclude specialized / gaming / high-end niche gear
    if (
      catLower.includes("gaming") ||
      tagsLower.includes("gaming") ||
      nameLower.includes("gaming") ||
      nameLower.includes("webcam") ||
      nameLower.includes("monitor") ||
      nameLower.includes("suitcase") ||
      nameLower.includes("trolley") ||
      catLower.includes("vehicle")
    ) {
      return { ...product, relevanceScore: 0, tier: "Optional", recommendationReason: "" };
    }

    const rankInfo = GENERAL_UTILITY_RANKINGS[product.id];
    if (!rankInfo) {
      return { ...product, relevanceScore: 0, tier: "Optional", recommendationReason: "" };
    }

    let score = rankInfo.utility;
    const tier = rankInfo.tier;

    // Budget eligibility check: if budget is specified, individual item cannot exceed budget
    const budget = Number(intent.budget) || 0;
    if (budget > 0) {
      if (product.price <= budget) {
        score += 5;
      } else {
        score = 0; // Exceeds budget
      }
    }

    const reason = CURATED_REASONS[product.name] || generateRecommendationReason(product, intent, tier);

    return {
      ...product,
      relevanceScore: Math.max(0, score),
      tier,
      recommendationReason: reason
    };
  }

  const fullText = `${name} ${category} ${desc} ${tags.join(" ")}`;

  const keywords = (intent.keywords || []).map(k => String(k).trim()).filter(Boolean);
  const essentialNeeds = (intent.essentialNeeds || []).map(n => String(n).trim()).filter(Boolean);
  const optionalNeeds = (intent.optionalNeeds || []).map(n => String(n).trim()).filter(Boolean);
  const allNeeds = (intent.needs || []).map(n => String(n).trim()).filter(Boolean);

  // Comprehensive Domain Guard: Prevent cross-domain noise
  const categoryLower = category.toLowerCase();
  const goalLower = String(intent.goal || "").toLowerCase();
  const allNeedsLower = allNeeds.map(n => n.toLowerCase());
  const keywordsLower = keywords.map(k => k.toLowerCase());

  const hasTerm = (terms) => terms.some(t => 
    containsTerm(goalLower, t) ||
    allNeedsLower.some(n => containsTerm(n, t) || n.toLowerCase() === t.toLowerCase()) ||
    keywordsLower.some(k => containsTerm(k, t) || k.toLowerCase() === t.toLowerCase())
  );

  const isGaming = hasTerm(["gaming", "gamer", "rgb", "pc setup", "game"]);
  const isTechLaptop = hasTerm(["laptop", "computer", "electronics", "mouse", "keyboard", "monitor", "charger", "usb", "hub", "stand", "webcam", "earbuds"]);
  const isClothing = hasTerm(["clothes", "clothing", "shirt", "t-shirt", "tshirt", "jeans", "hoodie", "shorts", "pants", "shoes", "sneakers", "wear", "apparel"]);
  const isKitchen = hasTerm(["kitchen", "cook", "food", "grocery", "pot", "pan", "meal", "dinner", "knife"]);
  const isTravel = hasTerm(["travel", "trip", "flight", "suitcase", "luggage", "trolley", "vacation"]);
  const isHostel = hasTerm(["hostel", "dorm", "room"]);

  // 1. Gaming setup domain guard
  if (isGaming && !isKitchen && !isHostel) {
    const gamingExcluded = ["hostel", "kitchen", "personal care", "clothing", "college", "fitness", "grocery", "cookware", "bedding", "bathroom"];
    if (gamingExcluded.some(c => categoryLower.includes(c))) {
      return { ...product, relevanceScore: 0, tier: "Optional", recommendationReason: "" };
    }
  }

  // 2. Tech / Laptop accessories domain guard
  if (isTechLaptop && !isGaming && !isKitchen) {
    const techExcluded = ["hostel", "kitchen", "personal care", "clothing", "fitness", "cookware", "bedding", "bathroom"];
    if (techExcluded.some(c => categoryLower.includes(c))) {
      return { ...product, relevanceScore: 0, tier: "Optional", recommendationReason: "" };
    }
  }

  // 3. Clothing domain guard
  if (isClothing && !isKitchen && !isTechLaptop) {
    const clothingExcluded = ["gaming", "hostel", "electronics", "kitchen", "fitness", "personal care", "lighting", "furniture", "vehicle", "cookware", "bathroom"];
    if (clothingExcluded.some(c => categoryLower.includes(c))) {
      return { ...product, relevanceScore: 0, tier: "Optional", recommendationReason: "" };
    }
  }

  // 4. Travel domain guard
  if (isTravel && !isKitchen && !isHostel && !isGaming && !isTechLaptop) {
    const travelExcluded = ["gaming", "kitchen", "cookware", "fitness", "furniture", "groceries", "lighting"];
    if (travelExcluded.some(c => categoryLower.includes(c))) {
      return { ...product, relevanceScore: 0, tier: "Optional", recommendationReason: "" };
    }
  }

  let matchFound = false;
  let essentialHit = false;
  let optionalHit = false;
  let topMatchedNeed = "";

  // 1. Keyword Matching (High precision)
  for (const kw of keywords) {
    if (containsTerm(name, kw)) {
      score += 45;
      matchFound = true;
    } else if (containsTerm(category, kw) || tags.some(t => containsTerm(t, kw))) {
      score += 30;
      matchFound = true;
    } else if (containsTerm(desc, kw)) {
      score += 15;
      matchFound = true;
    }
  }

  // 2. Essential Needs Matching
  for (const need of essentialNeeds) {
    if (containsTerm(name, need) || containsTerm(category, need) || tags.some(t => containsTerm(t, need))) {
      score += 40;
      essentialHit = true;
      matchFound = true;
      if (!topMatchedNeed) topMatchedNeed = need;
    } else if (containsTerm(desc, need)) {
      score += 20;
      essentialHit = true;
      matchFound = true;
      if (!topMatchedNeed) topMatchedNeed = need;
    }
  }

  // 3. Optional Needs Matching
  for (const need of optionalNeeds) {
    if (containsTerm(name, need) || containsTerm(category, need) || tags.some(t => containsTerm(t, need))) {
      score += 25;
      optionalHit = true;
      matchFound = true;
      if (!topMatchedNeed) topMatchedNeed = need;
    } else if (containsTerm(desc, need)) {
      score += 10;
      optionalHit = true;
      matchFound = true;
      if (!topMatchedNeed) topMatchedNeed = need;
    }
  }

  // 4. General Needs Alignment
  for (const need of allNeeds) {
    if (containsTerm(fullText, need)) {
      score += 15;
      matchFound = true;
      if (!topMatchedNeed) topMatchedNeed = need;
    }
  }

  // 5. Goal Text Token Match
  const goal = String(intent.goal || "");
  if (goal) {
    const goalTokens = goal.split(/\s+/).filter(w => w.length > 3);
    for (const token of goalTokens) {
      if (containsTerm(name, token) || containsTerm(category, token)) {
        score += 20;
        matchFound = true;
      }
    }
  }

  // 6. Price Suitability vs Budget
  const budget = Number(intent.budget) || 0;
  if (budget > 0) {
    if (product.price <= budget) {
      const ratio = product.price / budget;
      if (ratio <= 0.6) {
        score += 15;
      } else if (ratio <= 0.9) {
        score += 10;
      } else {
        score += 5;
      }
    } else {
      score -= 60;
    }
  }

  // 7. Stock availability check
  if (typeof product.stock === "number") {
    if (product.stock <= 0) {
      score = 0;
    } else {
      score += 5;
    }
  }

  // If no actual relevant term was matched, score is 0
  if (!matchFound) {
    score = 0;
  }

  // Determine Tier
  let tier = "Recommended";
  if (essentialHit || score >= 70) {
    tier = "Essential";
  } else if (optionalHit || score < 40) {
    tier = "Optional";
  }

  const reason = generateRecommendationReason(product, intent, tier, topMatchedNeed);

  return {
    ...product,
    relevanceScore: Math.max(0, Math.round(score)),
    tier,
    recommendationReason: reason
  };
}

/**
 * Extracts core product type for setup diversification and duplicate prevention.
 */
function getCoreProductType(name = "", category = "") {
  const text = `${name} ${category}`.toLowerCase();

  // Match specific compound types first
  if (text.includes("mouse pad") || text.includes("mousepad") || text.includes("desk mat")) return "mousepad";
  if (text.includes("monitor arm") || text.includes("monitor stand") || text.includes("laptop stand") || text.includes("stand")) return "stand";
  if (text.includes("power bank") || text.includes("powerbank")) return "powerbank";
  if (text.includes("travel adapter")) return "adapter";
  if (text.includes("toiletry bag") || text.includes("toiletry pouch")) return "toiletry";
  if (text.includes("trolley") || text.includes("suitcase") || text.includes("luggage")) return "suitcase";
  if (text.includes("study lamp") || text.includes("desk lamp")) return "lamp";
  if (text.includes("extension board") || text.includes("power strip")) return "extension";
  if (text.includes("water bottle") || text.includes("flask")) return "bottle";
  if (text.includes("t-shirt") || text.includes("tshirt")) return "tshirt";
  if (text.includes("fleece hoodie") || text.includes("hoodie")) return "hoodie";
  if (text.includes("sneakers") || text.includes("shoes")) return "sneakers";
  if (text.includes("gaming chair")) return "chair";
  if (text.includes("gaming monitor") || text.includes("monitor") || text.includes("display")) return "monitor";
  if (text.includes("gaming keyboard") || text.includes("mechanical keyboard") || text.includes("keyboard")) return "keyboard";
  if (text.includes("gaming headset") || text.includes("headset") || text.includes("earbuds") || text.includes("headphones")) return "headset";
  if (text.includes("gaming mouse") || text.includes("wireless mouse") || text.includes("mouse")) return "mouse";
  if (text.includes("webcam") || text.includes("camera")) return "webcam";
  if (text.includes("controller") || text.includes("gamepad")) return "controller";
  if (text.includes("hub") || text.includes("usb-c hub")) return "hub";

  const genericTypes = [
    "bedsheet", "pillow", "lock", "bucket", "kettle", "mat", "towel",
    "pan", "knife", "container", "dinner", "rope", "bands", "jeans",
    "shorts", "trimmer", "planner", "textbook", "highlighter", "calculator",
    "organizer", "sleeve", "cable"
  ];

  for (const t of genericTypes) {
    if (text.includes(t)) return t;
  }

  return category || name;
}

/**
 * Generates dynamic "Why this plan?" explanation metadata.
 */
function generatePlanRationale(intent, selectedProducts, total, finalBudget, budgetSpecified) {
  const goal = intent.goal || "Shopping Plan";
  const essentialCount = selectedProducts.filter(p => p.tier === "Essential").length;
  const categoriesPresent = Array.from(new Set(selectedProducts.map(p => p.category)));

  const highlights = [];

  highlights.push(`Matches your goal: ${goal}`);

  if (essentialCount > 0) {
    highlights.push(`Prioritizes ${essentialCount} essential must-have ${essentialCount === 1 ? 'item' : 'items'} first`);
  } else {
    highlights.push(`Selects top-rated products matching your requested needs`);
  }

  if (budgetSpecified && finalBudget > 0) {
    const remaining = finalBudget - total;
    const utilizationPct = Math.round((total / finalBudget) * 100);
    highlights.push(`Optimizes budget utilization at ${utilizationPct}% (₹${total.toLocaleString()} planned, ₹${remaining.toLocaleString()} remaining of ₹${finalBudget.toLocaleString()})`);
  } else {
    highlights.push(`Curates high-utility recommendations with balanced pricing (Total: ₹${total.toLocaleString()})`);
  }

  highlights.push(`Eliminates duplicate categories to build a complete, useful setup`);

  let strategyText = "Essential items prioritized first";
  if (categoriesPresent.length > 1) {
    strategyText = `Balanced setup across ${categoriesPresent.slice(0, 3).join(", ")} within target budget`;
  }

  return {
    goal,
    budget: budgetSpecified ? `₹${finalBudget.toLocaleString()}` : "Not specified",
    strategy: strategyText,
    highlights
  };
}

/**
 * Rank and select products based on a Two-Stage Budget Allocation Algorithm:
 * - Stage 1: Build the essential plan with highest priority items.
 * - Stage 2: Optimize budget utilization to reach approximately 85%–95% of the target budget.
 *
 * @param {Array} catalogProducts - Raw or normalized catalog products.
 * @param {Object} intent - AI intent extracted from user objective.
 * @returns {Object} Final plan with ranked & selected products, totals, rationales, and metadata.
 */
function rankAndSelectProducts(catalogProducts = [], intent = {}) {
  const budget = Number(intent.budget) || 0;
  const budgetSpecified = intent.budgetSpecified !== false && budget > 0;

  // 1. Score all products and filter out completely irrelevant or out-of-stock items
  const scoredProducts = catalogProducts
    .map(product => scoreProduct(product, intent))
    .filter(product => product.relevanceScore > 0 && product.stock > 0);

  // Sort by: Tier (Essential > Recommended > Optional) -> Relevance Score (desc) -> Price
  scoredProducts.sort((a, b) => {
    const weightA = TIER_WEIGHTS[a.tier] || 1;
    const weightB = TIER_WEIGHTS[b.tier] || 1;

    if (weightA !== weightB) {
      return weightB - weightA;
    }

    if (b.relevanceScore !== a.relevanceScore) {
      return b.relevanceScore - a.relevanceScore;
    }

    return b.price - a.price;
  });

  // Dedicated General Utility / Budget-Only Query Handler
  if (isGeneralUtilityQuery(intent)) {
    if (!budgetSpecified) {
      // Unspecified budget: select top 8 diverse everyday essential products
      const selected = [];
      let total = 0;
      const seenRoles = new Set();

      for (const product of scoredProducts) {
        if (selected.length >= 8) break;
        const role = GENERAL_UTILITY_RANKINGS[product.id] ? GENERAL_UTILITY_RANKINGS[product.id].role : getCoreProductType(product.name, product.category);
        if (seenRoles.has(role)) continue;

        seenRoles.add(role);
        selected.push(product);
        total += product.price;
      }

      const planRationale = generatePlanRationale(intent, selected, total, total, false);

      return {
        goal: intent.goal || "Everyday useful essentials",
        budget: total,
        budgetSpecified: false,
        budgetLimited: false,
        priorities: intent.priorities || ["essential", "utility"],
        needs: intent.needs || [],
        essentialNeeds: intent.essentialNeeds || [],
        optionalNeeds: intent.optionalNeeds || [],
        keywords: intent.keywords || [],
        products: selected,
        total,
        remaining: 0,
        planRationale
      };
    } else {
      // Budget specified (e.g. "I only have 1000 rupees", "budget of 1500", "under 2000")
      const candidates = scoredProducts
        .filter(p => p.relevanceScore > 0 && p.stock > 0 && p.price <= budget)
        .map(p => ({
          ...p,
          utility: GENERAL_UTILITY_RANKINGS[p.id] ? GENERAL_UTILITY_RANKINGS[p.id].utility : p.relevanceScore,
          role: GENERAL_UTILITY_RANKINGS[p.id] ? GENERAL_UTILITY_RANKINGS[p.id].role : getCoreProductType(p.name, p.category)
        }))
        .sort((a, b) => b.utility - a.utility);

      let bestBundle = [];
      let bestScore = -1;

      function searchBundle(idx, current, curTotal, curUtility, usedRoles) {
        if (curTotal > budget) return;
        const utilization = curTotal / budget;
        const avgUtility = current.length > 0 ? (curUtility / current.length) : 0;
        const score = curUtility + (avgUtility * 2.0) + (utilization * 35);
        if (score > bestScore) {
          bestScore = score;
          bestBundle = [...current];
        }
        if (current.length >= 6) return;

        for (let i = idx; i < candidates.length; i++) {
          const p = candidates[i];
          if (curTotal + p.price > budget) continue;
          if (usedRoles.has(p.role)) continue;

          usedRoles.add(p.role);
          current.push(p);
          searchBundle(i + 1, current, curTotal + p.price, curUtility + p.utility, usedRoles);
          current.pop();
          usedRoles.delete(p.role);
        }
      }

      searchBundle(0, [], 0, 0, new Set());

      if (bestBundle.length === 0 && candidates.length > 0) {
        bestBundle = [candidates[0]];
      }

      bestBundle.sort((a, b) => {
        const weightA = TIER_WEIGHTS[a.tier] || 1;
        const weightB = TIER_WEIGHTS[b.tier] || 1;
        if (weightA !== weightB) return weightB - weightA;
        return b.relevanceScore - a.relevanceScore;
      });

      const total = bestBundle.reduce((sum, p) => sum + p.price, 0);
      const remaining = budget - total;
      const budgetLimited = bestBundle.length <= 1 && candidates.length > 1;
      const planRationale = generatePlanRationale(intent, bestBundle, total, budget, true);

      return {
        goal: intent.goal || `Shopping within ₹${budget.toLocaleString()}`,
        budget,
        budgetSpecified: true,
        budgetLimited,
        priorities: intent.priorities || ["essential", "budget"],
        needs: intent.needs || [],
        essentialNeeds: intent.essentialNeeds || [],
        optionalNeeds: intent.optionalNeeds || [],
        keywords: intent.keywords || [],
        products: bestBundle,
        total,
        remaining,
        planRationale
      };
    }
  }

  // 2. Sort by: Tier (Essential > Recommended > Optional) -> Relevance Score (desc) -> Price (desc for bigger budget, asc for smaller)
  scoredProducts.sort((a, b) => {
    const weightA = TIER_WEIGHTS[a.tier] || 1;
    const weightB = TIER_WEIGHTS[b.tier] || 1;

    if (weightA !== weightB) {
      return weightB - weightA;
    }

    if (b.relevanceScore !== a.relevanceScore) {
      return b.relevanceScore - a.relevanceScore;
    }

    return b.price - a.price; // Favor higher value in top tier for setups
  });

  const selected = [];
  let total = 0;
  const seenTypes = new Map();
  const selectedIds = new Set();

  if (!budgetSpecified) {
    // Unspecified budget: select top recommendations up to limit of 8 items
    for (const product of scoredProducts) {
      const coreType = getCoreProductType(product.name, product.category);
      const existingCount = seenTypes.get(coreType) || 0;

      if (existingCount >= 1 && selected.length >= 2) continue;

      if (selected.length < 8) {
        selected.push(product);
        total += product.price;
        seenTypes.set(coreType, existingCount + 1);
        selectedIds.add(product.id);
      }
    }
  } else {
    // ================= STAGE 1: Build the Essential Plan =================
    // Select all highly relevant Essential products that fit within budget
    const essentialProducts = scoredProducts.filter(p => p.tier === "Essential");
    for (const product of essentialProducts) {
      const coreType = getCoreProductType(product.name, product.category);
      const existingCount = seenTypes.get(coreType) || 0;

      if (existingCount >= 1) continue;

      if (total + product.price <= budget) {
        selected.push(product);
        total += product.price;
        seenTypes.set(coreType, existingCount + 1);
        selectedIds.add(product.id);
      }
    }

    // ================= STAGE 2: Maximize Useful Budget Utilization =================
    // Fill remaining budget with relevant Recommended, then Optional/Complementary products
    // that fit strictly within the budget limit (total + price <= budget).
    const maxItems = 8;

    // 2A. First pass: Add Recommended items with unique core types while budget allows
    const recommendedProducts = scoredProducts.filter(p => p.tier === "Recommended" && !selectedIds.has(p.id));
    for (const product of recommendedProducts) {
      if (selected.length >= maxItems) break;
      const coreType = getCoreProductType(product.name, product.category);
      const existingCount = seenTypes.get(coreType) || 0;

      if (existingCount >= 1) continue;

      if (total + product.price <= budget) {
        selected.push(product);
        total += product.price;
        seenTypes.set(coreType, existingCount + 1);
        selectedIds.add(product.id);
      }
    }

    // 2B. Second pass: Add Optional / Complementary items with unique core types while budget allows
    const optionalProducts = scoredProducts.filter(p => p.tier === "Optional" && !selectedIds.has(p.id));
    for (const product of optionalProducts) {
      if (selected.length >= maxItems) break;
      const coreType = getCoreProductType(product.name, product.category);
      const existingCount = seenTypes.get(coreType) || 0;

      if (existingCount >= 1) continue;

      if (total + product.price <= budget) {
        selected.push(product);
        total += product.price;
        seenTypes.set(coreType, existingCount + 1);
        selectedIds.add(product.id);
      }
    }

    // 2C. Third pass: If remaining budget still has room and utilization < 90%, add secondary compatible items (up to 2 per core type)
    if (total < budget * 0.90 && selected.length < maxItems) {
      const remainingProducts = scoredProducts.filter(p => !selectedIds.has(p.id));
      for (const product of remainingProducts) {
        if (selected.length >= maxItems) break;
        const coreType = getCoreProductType(product.name, product.category);
        const existingCount = seenTypes.get(coreType) || 0;

        if (existingCount >= 2) continue; // max 2 per core type

        if (total + product.price <= budget) {
          selected.push(product);
          total += product.price;
          seenTypes.set(coreType, existingCount + 1);
          selectedIds.add(product.id);
        }
      }
    }

    // Small budget fallback: if nothing was chosen in loop, pick single best affordable item
    if (selected.length === 0 && scoredProducts.length > 0) {
      const affordable = scoredProducts
        .filter(p => p.price <= budget)
        .sort((a, b) => (b.relevanceScore - a.relevanceScore) || (a.price - b.price));

      if (affordable.length > 0) {
        selected.push(affordable[0]);
        total = affordable[0].price;
      }
    }
  }

  // Sort final selected products by Tier (Essential > Recommended > Optional) -> Relevance Score
  selected.sort((a, b) => {
    const weightA = TIER_WEIGHTS[a.tier] || 1;
    const weightB = TIER_WEIGHTS[b.tier] || 1;
    if (weightA !== weightB) return weightB - weightA;
    return b.relevanceScore - a.relevanceScore;
  });

  const finalBudget = budgetSpecified ? budget : total;
  const remaining = budgetSpecified ? (finalBudget - total) : 0;
  const budgetLimited = budgetSpecified && budget > 0 && (selected.length <= 1 && scoredProducts.length > 1);

  const planRationale = generatePlanRationale(intent, selected, total, finalBudget, budgetSpecified);

  return {
    goal: intent.goal || "Shopping Plan",
    budget: finalBudget,
    budgetSpecified,
    budgetLimited,
    priorities: intent.priorities || [],
    needs: intent.needs || [],
    essentialNeeds: intent.essentialNeeds || [],
    optionalNeeds: intent.optionalNeeds || [],
    keywords: intent.keywords || [],
    products: selected,
    total,
    remaining,
    planRationale
  };
}

module.exports = {
  scoreProduct,
  rankAndSelectProducts,
  generateRecommendationReason,
  generatePlanRationale,
  isGeneralUtilityQuery,
  TIER_WEIGHTS
};
