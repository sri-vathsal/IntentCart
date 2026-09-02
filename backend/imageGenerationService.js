const fs = require("fs");
const path = require("path");

/**
 * Product Image & Asset Cache Management Service
 * 
 * Architecture Note:
 * Product images are served from curated catalog assets and locally cached prototype product imagery.
 * Runtime image generation calls are disabled to prevent quota exhaustion and ensure deterministic,
 * fast, and reliable asset delivery.
 */

// Directory for locally cached prototype product images
const CACHE_DIR = path.join(__dirname, "public", "generated_images");
if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

/**
 * Catalog specification prompts retained for offline asset generation scripts.
 * Note: These are NOT called at runtime.
 */
const OFFLINE_PROMPTS = {
  3: "Create a clean, realistic e-commerce product photograph of a heavy-duty brass security padlock with a metal key inserted in the keyhole. Centered on a simple white studio background, professional product photography. No people, no text, no logos, no unrelated objects.",
  4: "Create a realistic e-commerce product photograph showing one durable plastic washing bucket together with one matching plastic mug beside it. Both objects must be clearly visible, centered on a clean simple white studio background, professional product photography. No gloves, people, sinks, water, or unrelated cleaning equipment.",
  6: "Create a realistic e-commerce product photograph of a white 4-socket multi-plug electrical extension board with a master on-off switch and visible coiled power cable and 3-pin plug. Centered on a clean white studio background. No server racks, computers, walls, or unrelated electronics.",
  7: "Create a realistic e-commerce product photograph of a collapsible fabric mesh laundry hamper basket bag with reinforced handles for storing clothes. Centered on a clean white studio background. Professional product photography, realistic textures. No people, no messy rooms, no washing machines.",
  10: "Create a realistic e-commerce product photograph of a foldable fabric wardrobe storage organizer box with a removable lid and handle. Centered on a plain white studio background. Clean, modern home organization product photography. No clothes spilling out, no closets, no people, no text.",
  11: "Create a realistic e-commerce product photograph of a modern 24-inch slim-bezel desktop computer gaming monitor on a stand, front angle view, display screen showing a subtle colorful abstract gaming wallpaper. Centered on a clean white studio background. Professional product photography. No keyboards, mice, speakers, or desks.",
  13: "Create a realistic e-commerce product photograph of a modern mechanical gaming keyboard with subtle RGB backlit keycaps, angled top-down perspective, centered on a clean white studio background. Professional product photography, realistic key textures. No mice, wires, desks, or computers.",
  16: "Create a realistic e-commerce product photograph of an extended XXL black gaming mouse pad desk mat with red stitched edges, laid flat on a clean white studio background. Centered, professional product photography. No mouse, no keyboard, no monitor, no cables, no desk clutter.",
  18: "Create a realistic product photograph of an articulating heavy-duty matte black gas-spring single monitor arm stand with desk clamp base. Centered on a clean white studio background. The monitor arm mechanism must be clearly visible and the primary subject. Professional product photography. No laptop, no computer, no messy room.",
  20: "Create a realistic e-commerce product photograph of a compact triangular multi-port desktop USB 3.0 powered gaming hub with subtle RGB glow underglow lighting and a flexible mouse cable bungee arm. Centered on a plain white studio background. Professional product photography. No laptops, mice, or keyboards.",
  21: "Create a realistic e-commerce product photograph of a foldable silver aluminum alloy ergonomic laptop riser stand with silicone anti-slip pads. Centered on a clean white studio background. Professional product photography, realistic metallic finish. No laptop, no keyboard, no desk clutter, no people.",
  26: "Create a realistic e-commerce product photograph of a modern gray water-resistant zippered padded laptop sleeve bag case with a front zipper pocket, laid flat. Centered on a clean white studio background. Professional product photography. No laptops, mice, pens, or hands.",
  30: "Create a realistic e-commerce product photograph of a white universal all-in-one international AC travel plug power adapter with retractable multi-country plugs (US, UK, EU, AU) and dual USB charging ports. Centered on a clean white studio background. Professional product photography. No passports, suitcases, or clutter.",
  31: "Create a realistic e-commerce product photograph of a soft plush memory foam U-shaped travel neck pillow with chin snap buttons. Centered on a clean white studio background. Professional product photography. No beds, people, or unrelated objects.",
  34: "Create a realistic e-commerce product photograph of a comfortable navy blue heavyweight fleece pullover hoodie with a visible hood, adjustable drawstrings, and front kangaroo pocket. Centered on a clean white studio background. Professional product photography. No models, people, or background clutter.",
  37: "Create a realistic e-commerce product photograph of a pair of black athletic running sports shorts with zippered side pockets and an elastic drawstring waistband, laid flat on a clean white studio background. Centered, professional activewear product photography. No people, no shoes, no shirts.",
  39: "Create a realistic product photograph of a scientific calculator with a 2-line natural textbook display, numeric keypad, and scientific function buttons. Centered on a clean white studio background. Professional product photography. No phones, apps, social media icons, or floating UI elements.",
  44: "Create a realistic e-commerce product photograph of neatly folded and stacked clean luxury microfiber bath towels on a clean white studio background. Professional product photography, realistic soft cotton textures. No people, no bathrooms, no messy shelves.",
  45: "Create a realistic e-commerce product photograph of a dark leather zippered dopp kit toiletry travel organizer pouch bag, laid flat on a clean white studio background. Professional product photography. No bottles falling out, no sinks, no clutter."
};

/**
 * Checks if a cached prototype image file exists on disk for a given product ID.
 */
function getCachedImagePath(productId) {
  const jpgPath = path.join(CACHE_DIR, `product-${productId}.jpg`);
  if (fs.existsSync(jpgPath)) return { filePath: jpgPath, ext: "jpg" };

  const pngPath = path.join(CACHE_DIR, `product-${productId}.png`);
  if (fs.existsSync(pngPath)) return { filePath: pngPath, ext: "png" };

  const webpPath = path.join(CACHE_DIR, `product-${productId}.webp`);
  if (fs.existsSync(webpPath)) return { filePath: webpPath, ext: "webp" };

  return null;
}

/**
 * Resolves the image URL for a product from local cache or existing catalog URL.
 * Guarantees fast, deterministic response with zero runtime API calls.
 */
function getProductImageUrl(product, host = "http://localhost:5000") {
  if (!product || !product.id) return "";

  // Check local prototype cache first
  const cached = getCachedImagePath(product.id);
  if (cached) {
    return `${host}/generated_images/product-${product.id}.${cached.ext}`;
  }

  // Fallback to existing curated product image URL
  return product.image || "";
}

module.exports = {
  getCachedImagePath,
  getProductImageUrl,
  OFFLINE_PROMPTS
};
