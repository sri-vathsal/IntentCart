const products = [
  // ================= HOSTEL & LIVING =================
  {
    id: 1,
    name: "Cotton Bedsheet",
    category: "Hostel",
    description: "Comfortable single-bed 100% cotton breathable bedsheet with matching pillow cover",
    price: 599,
    stock: 25,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80",
    tags: ["home", "hostel", "bedroom", "bedding", "sleep", "cotton"]
  },
  {
    id: 2,
    name: "Soft Pillow",
    category: "Hostel",
    description: "Ergonomic microfiber soft pillow for neck support and comfortable sleep",
    price: 399,
    stock: 30,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80",
    tags: ["home", "hostel", "sleep", "bedding", "pillow", "bedroom"]
  },
  {
    id: 3,
    name: "Security Lock",
    category: "Hostel",
    description: "Heavy-duty hardened steel padlock for hostel cupboards, lockers, and room doors",
    price: 199,
    stock: 50,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-3.jpg",
    tags: ["security", "hostel", "home", "lock", "safety", "cupboard"]
  },
  {
    id: 4,
    name: "Plastic Bucket & Mug",
    category: "Hostel",
    description: "Durable unbreakable 20L plastic bathroom bucket with matching washing mug",
    price: 299,
    stock: 40,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-4.jpg",
    tags: ["bathroom", "home", "hostel", "bucket", "hygiene", "washing"]
  },
  {
    id: 5,
    name: "LED Study Lamp",
    category: "Hostel",
    description: "Eye-care flexible neck LED desk lamp with 3 color brightness modes for studying",
    price: 799,
    stock: 20,
    image: "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp",
    tags: ["study", "lamp", "lighting", "desk", "college", "hostel", "electronics"]
  },
  {
    id: 6,
    name: "Extension Board",
    category: "Electronics",
    description: "4-socket spike surge protector extension board with master switch and 2m cable",
    price: 699,
    stock: 35,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-6.jpg",
    tags: ["electronics", "hostel", "power", "study", "cable", "socket", "extension"]
  },
  {
    id: 7,
    name: "Laundry Bag",
    category: "Hostel",
    description: "Collapsible mesh laundry basket bag with reinforced handles for clothes storage",
    price: 299,
    stock: 30,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-7.jpg",
    tags: ["home", "hostel", "laundry", "storage", "clothes", "organizer"]
  },
  {
    id: 8,
    name: "Steel Water Bottle",
    category: "College",
    description: "Insulated 1L stainless steel leak-proof water bottle keeping drinks cold 24h",
    price: 449,
    stock: 45,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
    tags: ["college", "hostel", "bottle", "water", "hydration", "kitchen", "travel"]
  },
  {
    id: 9,
    name: "Electric Kettle",
    category: "Kitchen",
    description: "1.5L fast-boiling stainless steel cordless electric kettle with auto shut-off",
    price: 899,
    stock: 15,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
    tags: ["kitchen", "hostel", "appliances", "kettle", "cooking", "tea", "coffee"]
  },
  {
    id: 10,
    name: "Storage Organizer Box",
    category: "Hostel",
    description: "Foldable fabric wardrobe storage box organizer with lid for clothes and books",
    price: 499,
    stock: 25,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-10.jpg",
    tags: ["hostel", "home", "storage", "organizer", "box", "closet"]
  },

  // ================= GAMING HARDWARE & PERIPHERALS =================
  {
    id: 11,
    name: "24-inch 144Hz Gaming Monitor",
    category: "Gaming",
    description: "Full HD 1080p 144Hz 1ms IPS gaming display with ultra-thin bezels and FreeSync",
    price: 12499,
    stock: 12,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-11.jpg",
    tags: ["gaming", "monitor", "display", "screen", "electronics", "setup", "pc"]
  },
  {
    id: 12,
    name: "Ergonomic RGB Gaming Chair",
    category: "Gaming",
    description: "High-back racing style ergonomic chair with memory foam lumbar cushion and 4D armrests",
    price: 7999,
    stock: 8,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-12.jpg",
    tags: ["gaming", "chair", "furniture", "comfort", "setup", "ergonomic"]
  },
  {
    id: 13,
    name: "Mechanical Gaming Keyboard",
    category: "Gaming",
    description: "Tactile blue switch mechanical keyboard with per-key RGB backlighting and wrist rest",
    price: 2999,
    stock: 20,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-13.jpg",
    tags: ["gaming", "keyboard", "rgb", "mechanical", "pc", "accessories"]
  },
  {
    id: 14,
    name: "7.1 Surround Gaming Headset",
    category: "Gaming",
    description: "Immersive 7.1 surround sound over-ear headphones with noise-canceling mic and RGB glow",
    price: 2499,
    stock: 18,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=600&q=80",
    tags: ["gaming", "audio", "headset", "headphones", "microphone", "sound"]
  },
  {
    id: 15,
    name: "RGB Optical Gaming Mouse",
    category: "Gaming",
    description: "High-precision 12000 DPI ergonomic optical sensor gaming mouse with 6 programmable buttons",
    price: 1299,
    stock: 35,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80",
    tags: ["gaming", "mouse", "rgb", "pc", "optical", "accessories"]
  },
  {
    id: 16,
    name: "Extended Large Gaming Mouse Pad",
    category: "Gaming",
    description: "900x400mm XXL extended waterproof non-slip rubber base desk mat with stitched edges",
    price: 499,
    stock: 40,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-16.jpg",
    tags: ["gaming", "mousepad", "mat", "desk", "accessories"]
  },
  {
    id: 17,
    name: "1080p Streaming Webcam with Ring Light",
    category: "Gaming",
    description: "Full HD 1080p 60fps streaming webcam with adjustable built-in LED ring light and dual stereo mics",
    price: 2199,
    stock: 15,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-17.jpg",
    tags: ["gaming", "webcam", "streaming", "camera", "video", "electronics"]
  },
  {
    id: 18,
    name: "Adjustable Monitor Arm Stand",
    category: "Gaming",
    description: "Heavy-duty gas spring single monitor desk mount arm with full 360 rotation and tilt",
    price: 1499,
    stock: 14,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-18.jpg",
    tags: ["gaming", "stand", "monitor", "arm", "desk", "mount"]
  },
  {
    id: 19,
    name: "Wireless Gaming Controller Gamepad",
    category: "Gaming",
    description: "Ergonomic 2.4GHz wireless PC & Android game controller with dual vibration feedback motors",
    price: 1699,
    stock: 22,
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=600&q=80",
    tags: ["gaming", "controller", "gamepad", "joystick", "wireless"]
  },
  {
    id: 20,
    name: "Multi-Port RGB USB Gaming Hub",
    category: "Gaming",
    description: "4-port USB 3.0 powered gaming hub with flexible mouse cable bungee and RGB illumination",
    price: 899,
    stock: 28,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-20.jpg",
    tags: ["gaming", "hub", "usb", "rgb", "accessories", "bungee"]
  },

  // ================= LAPTOP & ELECTRONICS ACCESSORIES =================
  {
    id: 21,
    name: "Aluminum Ergonomic Laptop Stand",
    category: "Electronics",
    description: "Foldable aluminum alloy ergonomic laptop riser with silicone anti-slip pads for heat dissipation",
    price: 1299,
    stock: 30,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-21.jpg",
    tags: ["electronics", "laptop", "stand", "desk", "ergonomic", "study"]
  },
  {
    id: 22,
    name: "Wireless Stereo Noise-Isolating Earbuds",
    category: "Electronics",
    description: "Bluetooth 5.3 true wireless earbuds with deep bass, low latency mode, and 30h battery life",
    price: 1499,
    stock: 25,
    image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp",
    tags: ["electronics", "audio", "earbuds", "earphones", "bluetooth", "wireless"]
  },
  {
    id: 23,
    name: "Multi-Port USB-C Hub Adapter",
    category: "Electronics",
    description: "7-in-1 Type-C aluminum hub with 4K HDMI, 3x USB 3.0, SD card reader, and 100W PD charging",
    price: 1099,
    stock: 30,
    image: "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=600&q=80",
    tags: ["electronics", "adapter", "hub", "usb", "laptop", "type-c"]
  },
  {
    id: 24,
    name: "Compact Wireless Optical Mouse",
    category: "Electronics",
    description: "Silent click 2.4GHz slim wireless optical computer mouse with nano receiver and battery saver",
    price: 799,
    stock: 45,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    tags: ["electronics", "mouse", "wireless", "laptop", "office", "study"]
  },
  {
    id: 25,
    name: "Braided Fast-Charging USB-C Cable",
    category: "Electronics",
    description: "2-meter heavy-duty nylon braided 60W Type-C to Type-C fast charging and high-speed data sync cable",
    price: 399,
    stock: 60,
    image: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/thumbnail.webp",
    tags: ["electronics", "cable", "charger", "usb", "type-c", "fast-charging"]
  },
  {
    id: 26,
    name: "Protective Laptop Sleeve Bag",
    category: "Electronics",
    description: "Water-resistant shock-absorbing padded 15.6-inch laptop sleeve case with front accessory pocket",
    price: 699,
    stock: 25,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-26.jpg",
    tags: ["electronics", "laptop", "sleeve", "bag", "cover", "case", "travel"]
  },

  // ================= TRAVEL ESSENTIALS =================
  {
    id: 27,
    name: "Hard-Shell Cabin Trolley Suitcase",
    category: "Travel",
    description: "20-inch durable polycarbonate hard-shell 360-degree 4-wheel spinner cabin luggage with TSA lock",
    price: 3999,
    stock: 10,
    image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=600&q=80",
    tags: ["travel", "suitcase", "luggage", "trolley", "bag", "vacation", "trip"]
  },
  {
    id: 28,
    name: "Spacious 40L Travel Backpack",
    category: "Travel",
    description: "Flight approved 40L expandable carry-on travel backpack with dedicated laptop compartment and shoe pocket",
    price: 1999,
    stock: 20,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    tags: ["travel", "backpack", "bag", "rucksack", "outdoor", "trip"]
  },
  {
    id: 29,
    name: "20000mAh Fast Charging Power Bank",
    category: "Electronics",
    description: "22.5W ultra-fast charging triple-output high-capacity portable power bank with LED battery level indicator",
    price: 1499,
    stock: 35,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    tags: ["electronics", "powerbank", "battery", "travel", "charger", "mobile"]
  },
  {
    id: 30,
    name: "Universal All-in-One Travel Adapter",
    category: "Travel",
    description: "Worldwide all-in-one international AC power plug adapter supporting US/UK/EU/AU sockets with dual USB",
    price: 699,
    stock: 40,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-30.jpg",
    tags: ["travel", "adapter", "plug", "electronics", "international", "power"]
  },
  {
    id: 31,
    name: "Memory Foam Travel Neck Pillow",
    category: "Travel",
    description: "Contoured 100% pure memory foam ergonomic neck support travel pillow with breathable washable cover",
    price: 499,
    stock: 30,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-31.jpg",
    tags: ["travel", "pillow", "neck-pillow", "comfort", "sleep", "flight"]
  },
  {
    id: 32,
    name: "Waterproof Toiletry Travel Bag",
    category: "Travel",
    description: "Multi-compartment hanging waterproof toiletry organizer wash kit bag with 360 hanging swivel hook",
    price: 399,
    stock: 35,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    tags: ["travel", "toiletry", "pouch", "bag", "hygiene", "organizer"]
  },

  // ================= CLOTHING & APPAREL =================
  {
    id: 33,
    name: "Casual Denim Jeans",
    category: "Clothing",
    description: "Classic stretchable slim-fit blue denim jeans with 5 pockets for all-day comfort",
    price: 1299,
    stock: 25,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
    tags: ["clothing", "jeans", "denim", "pants", "fashion", "college", "casual"]
  },
  {
    id: 34,
    name: "Casual Fleece Hoodie",
    category: "Clothing",
    description: "Comfortable heavyweight brushed fleece pullover hoodie with kangaroo pocket and adjustable drawstring",
    price: 1199,
    stock: 20,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-34.jpg",
    tags: ["clothing", "hoodie", "sweatshirt", "winter", "casual", "apparel", "college"]
  },
  {
    id: 35,
    name: "Canvas College Sneakers",
    category: "Clothing",
    description: "Classic breathable canvas low-top casual sneaker shoes with cushioned insole and rubber outsole",
    price: 1299,
    stock: 18,
    image: "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/thumbnail.webp",
    tags: ["clothing", "shoes", "sneakers", "footwear", "canvas", "college", "casual"]
  },
  {
    id: 36,
    name: "Premium Cotton T-Shirt",
    category: "Clothing",
    description: "100% bio-washed combed cotton solid round-neck breathable casual t-shirt for daily wear",
    price: 599,
    stock: 40,
    image: "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/thumbnail.webp",
    tags: ["clothing", "tshirt", "shirt", "cotton", "casual", "apparel", "summer"]
  },
  {
    id: 37,
    name: "Athletic Sports Shorts",
    category: "Clothing",
    description: "Lightweight quick-dry breathable activewear shorts with zippered security pockets and drawstring waist",
    price: 499,
    stock: 30,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-37.png",
    tags: ["clothing", "shorts", "sports", "fitness", "gym", "casual", "running"]
  },

  // ================= COLLEGE & STUDY ESSENTIALS =================
  {
    id: 38,
    name: "Engineering Textbook & Formula Guide",
    category: "College",
    description: "Comprehensive core engineering concepts, formulas, and solved problem handbook reference guide",
    price: 799,
    stock: 15,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
    tags: ["college", "book", "textbook", "study", "engineering", "academic", "notes"]
  },
  {
    id: 39,
    name: "Scientific Calculator",
    category: "College",
    description: "417-function natural textbook display 2-line scientific calculator for engineering & mathematics",
    price: 999,
    stock: 25,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-39.jpg",
    tags: ["college", "calculator", "study", "math", "engineering", "tools"]
  },
  {
    id: 40,
    name: "College Notebook Set",
    category: "College",
    description: "Pack of 5 subject spiral-bound notebooks (300 pages each) with durable poly cover",
    price: 399,
    stock: 45,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80",
    tags: ["college", "notebook", "stationery", "study", "notes", "writing"]
  },
  {
    id: 41,
    name: "Student Academic Planner",
    category: "College",
    description: "Undated daily, weekly, and monthly productivity academic agenda planner with habit and goal tracker",
    price: 299,
    stock: 30,
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80",
    tags: ["college", "planner", "organizer", "stationery", "productivity", "study"]
  },
  {
    id: 42,
    name: "Highlighter & Gel Pen Set",
    category: "College",
    description: "Assorted pastel chisel-tip highlighters (6-pack) plus smooth quick-dry 0.5mm black gel pens (5-pack)",
    price: 199,
    stock: 50,
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80",
    tags: ["college", "pens", "highlighter", "stationery", "study", "writing"]
  },

  // ================= PERSONAL CARE & HYGIENE =================
  {
    id: 43,
    name: "Personal Grooming & Trimmer Kit",
    category: "Personal Care",
    description: "All-in-one cordless waterproof beard trimmer and hair clipper kit with 4 guide combs and USB charging",
    price: 1199,
    stock: 20,
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=600&q=80",
    tags: ["personal", "grooming", "trimmer", "shaver", "hygiene", "hostel"]
  },
  {
    id: 44,
    name: "Microfiber Quick-Dry Bath Towel",
    category: "Personal Care",
    description: "Ultra-absorbent lightweight antibacterial large bath towel (70x140cm) that dries 3x faster than cotton",
    price: 499,
    stock: 35,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-44.jpg",
    tags: ["personal", "towel", "bathroom", "hostel", "hygiene", "travel"]
  },
  {
    id: 45,
    name: "Toiletry Organizer Pouch",
    category: "Personal Care",
    description: "Compact waterproof zipper pouch for daily toiletries, toothbrush, shaving essentials, and skincare",
    price: 249,
    stock: 40,
    image: "https://intentcart-fu0t.onrender.com/generated_images/product-45.jpg",
    tags: ["personal", "toiletry", "pouch", "bag", "hostel", "organizer"]
  },

  // ================= KITCHEN & COOKING =================
  {
    id: 46,
    name: "Non-Stick Granite Frying Pan",
    category: "Kitchen",
    description: "24cm durable die-cast aluminum non-stick granite coating induction skillet pan with stay-cool handle",
    price: 999,
    stock: 18,
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/pan/thumbnail.webp",
    tags: ["kitchen", "cookware", "pan", "cooking", "hostel", "home"]
  },
  {
    id: 47,
    name: "Stainless Steel Kitchen Knife Set",
    category: "Kitchen",
    description: "High-carbon stainless steel chef knife set with ergonomic non-slip grip handles and protective covers",
    price: 699,
    stock: 22,
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/knife/thumbnail.webp",
    tags: ["kitchen", "knife", "cutlery", "cooking", "tools"]
  },
  {
    id: 48,
    name: "Airtight Glass Food Storage Containers",
    category: "Kitchen",
    description: "Set of 3 borosilicate leak-proof glass meal prep containers with smart snap-lock silicone sealing lids",
    price: 799,
    stock: 20,
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/lunch-box/thumbnail.webp",
    tags: ["kitchen", "container", "storage", "food", "meal-prep", "glass"]
  },
  {
    id: 49,
    name: "Ceramic Dinner Tableware Set",
    category: "Kitchen",
    description: "12-piece modern microwave and dishwasher safe ceramic dinner plates, quarter plates, and bowl set",
    price: 1499,
    stock: 12,
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/thumbnail.webp",
    tags: ["kitchen", "dinnerware", "plates", "bowls", "dining", "tableware"]
  },

  // ================= FITNESS & WORKOUT =================
  {
    id: 50,
    name: "Non-Slip Cushioned Yoga Mat",
    category: "Fitness",
    description: "6mm high-density eco-friendly dual-layer textured non-slip exercise yoga mat with carry strap",
    price: 799,
    stock: 25,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80",
    tags: ["fitness", "yoga", "mat", "exercise", "workout", "gym"]
  },
  {
    id: 51,
    name: "Full Body Resistance Bands Set",
    category: "Fitness",
    description: "Set of 5 stackable natural latex resistance workout tubes (10–50 lbs) with cushioned handles & door anchor",
    price: 599,
    stock: 30,
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=600&q=80",
    tags: ["fitness", "bands", "workout", "exercise", "resistance", "gym"]
  },
  {
    id: 52,
    name: "Weighted Jump Skipping Rope",
    category: "Fitness",
    description: "Tangle-free high-speed ball-bearing skipping rope with adjustable steel wire cable and non-slip foam grips",
    price: 349,
    stock: 35,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
    tags: ["fitness", "skipping-rope", "jump-rope", "cardio", "workout", "exercise"]
  }
];

export default products;
