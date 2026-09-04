const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const { generateText } = require("ai");
const { groq } = require("@ai-sdk/groq");
const catalogService = require("./catalogService");
const recommendationService = require("./recommendationService");
const imageGenerationService = require("./imageGenerationService");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/generated_images", express.static(path.join(__dirname, "public", "generated_images")));
app.use("/product_images", express.static(path.join(__dirname, "public", "product_images")));

/**
 * Resiliently extracts and parses JSON from AI output.
 * Handles plain JSON, markdown code fences (```json ... ```), and surrounding text.
 */
function extractJson(text) {
  if (!text || typeof text !== "string") {
    throw new Error("Empty AI response");
  }

  let cleaned = text.trim();

  // Remove markdown code block formatting if present
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");

  // Match the outermost JSON object if surrounding text exists
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    cleaned = jsonMatch[0];
  }

  return JSON.parse(cleaned);
}

app.get("/", (req, res) => {
  res.json({
    message: "IntentCart backend is running!"
  });
});

const GENERAL_USEFUL_KEYWORDS = [
  "water bottle", "extension board", "charging cable", "security lock",
  "laundry bag", "bath towel", "storage box", "compact mouse",
  "soft pillow", "study lamp", "cotton t-shirt", "academic planner"
];

const GENERAL_USEFUL_NEEDS = [
  "essentials", "utility", "daily use", "storage", "security", "hydration", "study"
];

function isGibberishInput(text) {
  if (!text || typeof text !== "string") return true;
  const clean = text.trim().toLowerCase();
  if (clean.length === 0) return true;

  // If text contains common shopping words or budget indicators, it is NOT gibberish
  if (/\b\d+\b/.test(clean) && (clean.includes("rupee") || clean.includes("rs") || clean.includes("inr") || clean.includes("budget") || clean.includes("under") || clean.includes("have"))) {
    return false;
  }
  if (clean.includes("useful") || clean.includes("product") || clean.includes("need") || clean.includes("want") || clean.includes("buy") || clean.includes("shop") || clean.includes("essential") || clean.includes("item")) {
    return false;
  }

  // Pure consonant string or keyboard mashing (e.g. "asdfghjkl", "qwrtyp")
  const words = clean.split(/\s+/).filter(Boolean);
  const allWordsNoVowels = words.every(w => w.length >= 4 && !/[aeiouy]/i.test(w));
  if (allWordsNoVowels) return true;

  // Single word with almost no vowels
  if (words.length === 1 && words[0].length >= 6) {
    const vowels = (words[0].match(/[aeiouy]/gi) || []).length;
    if (vowels / words[0].length < 0.15) return true;
  }

  return false;
}

app.post("/api/plan", async (req, res) => {
  try {
    const { objective, forceFallback } = req.body;

    if (!objective || typeof objective !== "string" || !objective.trim()) {
      return res.status(400).json({
        error: "Objective is required"
      });
    }

    const result = await generateText({
      model: groq("openai/gpt-oss-20b"),

      prompt: `You are IntentCart, an AI shopping planner.

User objective:
${objective}

Analyze the user's objective and extract their shopping intent, numerical budget, whether budget was explicitly specified, priorities, high-level needs, essential needs vs optional needs, and specific searchable product keywords.

Return ONLY valid JSON:

{
  "goal": "short description of user goal",
  "budget": 6000,
  "budgetSpecified": true,
  "priorities": ["essential", "budget"],
  "needs": ["bedding", "security", "bathroom", "study", "storage"],
  "essentialNeeds": ["bedding", "security", "bathroom"],
  "optionalNeeds": ["study", "storage"],
  "keywords": ["bedsheet", "pillow", "lock", "bucket", "study lamp", "extension board", "laundry bag", "bottle"]
}

Rules:
- Extract the budget accurately as a number (in INR/rupees). If the user did NOT specify any budget or amount, set "budget": 0 and "budgetSpecified": false.
- "essentialNeeds": non-negotiable must-have categories required to fulfill the user's core intent.
- "optionalNeeds": secondary/nice-to-have categories that complement the goal.
- "needs": combined list of all needs.
- "keywords": specific, concrete physical products or search terms that fulfill those needs.
- If the user specifies an amount or budget without a specific category (e.g. "I only have 1000 rupees", "budget of 1500"), set "goal": "Shopping within budget", extract "budget": 1000 and "budgetSpecified": true, set "needs": ["essentials", "utility", "daily use", "storage", "security"], and provide useful general keywords: ["water bottle", "extension board", "charging cable", "security lock", "laundry bag", "bath towel", "storage box", "compact mouse"].
- If the user asks for useful products or general recommendations without a specific category or budget (e.g. "I need some useful products", "recommend good products", "useful items"), set "goal": "Everyday useful essentials", set "budget": 0 and "budgetSpecified": false, set "needs": ["essentials", "utility", "daily use", "storage", "security"], and provide useful general keywords: ["water bottle", "extension board", "charging cable", "security lock", "laundry bag", "bath towel", "storage box", "compact mouse"].
- If the objective is genuine gibberish, unrecognizable keyboard mash, or completely unrelated to shopping (e.g. "asdfghjkl", "xyz abc 123"), return "goal": "Unrecognized request", "budget": 0, "budgetSpecified": false, "needs": [], "essentialNeeds": [], "optionalNeeds": [], "keywords": [].
- Return ONLY JSON.
- No markdown backticks.
- No explanations.`
    });

    let intent;
    try {
      intent = extractJson(result.text);
    } catch (e) {
      intent = {
        goal: objective.slice(0, 50),
        budget: 0,
        budgetSpecified: false,
        priorities: [],
        needs: [],
        essentialNeeds: [],
        optionalNeeds: [],
        keywords: []
      };
    }

    intent.objective = objective;

    const goalLower = String(intent.goal || "").toLowerCase();
    const isUnrecognized = 
      (intent.goal === "Unrecognized request" || goalLower.includes("unrecognized")) &&
      !objective.toLowerCase().includes("useful") &&
      !objective.toLowerCase().includes("product") &&
      !objective.toLowerCase().includes("rupee") &&
      !/\b\d{3,6}\b/.test(objective);

    const isGibberish = isGibberishInput(objective);

    if (isUnrecognized || isGibberish) {
      return res.json({
        message: "Unrecognized request",
        plan: {
          goal: "Unrecognized request",
          budget: 0,
          budgetSpecified: false,
          budgetLimited: false,
          unrecognized: true,
          fallbackMessage: "We couldn't understand what you're shopping for. Try describing what you need, for example: Hostel essentials under ₹6,000.",
          products: [],
          total: 0,
          remaining: 0,
          catalogSource: "fallback",
          planRationale: null
        }
      });
    }

    // Check if budget was mentioned in objective but missed
    if (!intent.budget || intent.budget === 0) {
      const budgetMatch = objective.match(/(?:budget\s*(?:of)?\s*|under\s*|have\s*)?(?:₹|rs\.?|inr)?\s*(\d{2,6})\s*(?:rupees|rs\.?|inr)?/i);
      if (budgetMatch && Number(budgetMatch[1]) > 0 && !objective.toLowerCase().includes("year")) {
        intent.budget = Number(budgetMatch[1]);
        intent.budgetSpecified = true;
      }
    }

    // Fallback for general shopping requests with empty keywords/needs
    if ((!intent.keywords || intent.keywords.length === 0) && (!intent.needs || intent.needs.length === 0)) {
      intent.needs = [...GENERAL_USEFUL_NEEDS];
      intent.keywords = [...GENERAL_USEFUL_KEYWORDS];
      intent.essentialNeeds = ["utility", "essentials", "daily use"];
      intent.optionalNeeds = ["electronics", "storage", "study"];
      if (!intent.goal || intent.goal.toLowerCase().includes("unrecognized")) {
        intent.goal = intent.budget > 0 ? `Everyday essentials within ₹${intent.budget.toLocaleString()}` : "Everyday useful essentials";
      }
    }

    const needs = Array.isArray(intent.needs) ? intent.needs : [];
    const keywords = Array.isArray(intent.keywords) ? intent.keywords : [];

    // Query catalog service (DummyJSON API with automatic products.js fallback)
    let catalogResult;
    if (recommendationService.isGeneralUtilityQuery(intent)) {
      catalogResult = {
        products: catalogService.getAllFallbackProducts(),
        source: "fallback"
      };
    } else {
      catalogResult = await catalogService.searchProducts(keywords, {
        needs,
        forceFallback: Boolean(forceFallback)
      });
    }

    // Rank, score, and select products with recommendation engine
    let plan = recommendationService.rankAndSelectProducts(catalogResult.products, intent);
    plan.catalogSource = catalogResult.source;

    // If local catalog provides a higher-quality or more complete setup, adopt fallback
    if (catalogResult.source === "external" && !forceFallback && (keywords.length > 0 || needs.length > 0)) {
      const fallbackProducts = catalogService.searchFallbackCatalog(keywords, needs);
      const fallbackPlan = recommendationService.rankAndSelectProducts(fallbackProducts, intent);

      const calcQuality = (p) => (p.products || []).reduce((acc, item) => acc + (item.relevanceScore || 0) + (item.tier === "Essential" ? 50 : 20), 0);

      if (calcQuality(fallbackPlan) > calcQuality(plan)) {
        plan = fallbackPlan;
        plan.catalogSource = "fallback";
      }
    }

    res.json({
      message: "Shopping plan generated successfully!",
      plan
    });

  } catch (error) {
    console.error("INTENTCART ERROR:", error);

    res.status(500).json({
      error: error.message || "Failed to generate plan"
    });
  }
});

app.listen(5000, () => {
  console.log(
    "Backend running on http://localhost:5000"
  );
});


