const products = [
  {
    id: 1,
    name: "Cotton Bedsheet",
    category: "Hostel",
    description: "Comfortable single-bed cotton bedsheet",
    price: 599,
    stock: 20,
    tags: ["hostel", "college", "bedroom"]
  },
  {
    id: 2,
    name: "Soft Pillow",
    category: "Hostel",
    description: "Comfortable pillow for hostel rooms",
    price: 399,
    stock: 25,
    tags: ["hostel", "college", "sleep"]
  },
  {
    id: 3,
    name: "Security Lock",
    category: "Hostel",
    description: "Strong lock for hostel cupboards",
    price: 199,
    stock: 30,
    tags: ["hostel", "security", "college"]
  },
  {
    id: 4,
    name: "Plastic Bucket",
    category: "Hostel",
    description: "Durable bucket for hostel use",
    price: 249,
    stock: 18,
    tags: ["hostel", "bathroom", "college"]
  },
  {
    id: 5,
    name: "LED Study Lamp",
    category: "Hostel",
    description: "LED lamp for studying at a hostel desk",
    price: 799,
    stock: 15,
    tags: ["hostel", "study", "college"]
  },
  {
    id: 6,
    name: "Extension Board",
    category: "Electronics",
    description: "4-socket extension board for charging devices",
    price: 699,
    stock: 12,
    tags: ["hostel", "electronics", "charging"]
  },
  {
    id: 7,
    name: "Laundry Bag",
    category: "Hostel",
    description: "Large reusable laundry storage bag",
    price: 299,
    stock: 20,
    tags: ["hostel", "laundry", "college"]
  },
  {
    id: 8,
    name: "Steel Water Bottle",
    category: "College",
    description: "Reusable stainless steel water bottle",
    price: 449,
    stock: 25,
    tags: ["college", "hostel", "water"]
  },
  {
    id: 9,
    name: "Notebook Set",
    category: "College",
    description: "Set of 5 notebooks for college",
    price: 299,
    stock: 40,
    tags: ["college", "study", "notebook"]
  },
  {
    id: 10,
    name: "Backpack",
    category: "College",
    description: "Laptop-friendly college backpack",
    price: 999,
    stock: 10,
    tags: ["college", "bag", "student"]
  },
  {
    id: 11,
    name: "Laptop Stand",
    category: "Electronics",
    description: "Adjustable stand for laptops",
    price: 899,
    stock: 12,
    tags: ["college", "laptop", "study"]
  },
  {
    id: 12,
    name: "Wireless Mouse",
    category: "Electronics",
    description: "Compact wireless mouse",
    price: 799,
    stock: 15,
    tags: ["college", "laptop", "electronics"]
  },
  {
    id: 13,
    name: "USB Hub",
    category: "Electronics",
    description: "Multi-port USB hub",
    price: 699,
    stock: 14,
    tags: ["laptop", "electronics", "college"]
  },
  {
    id: 14,
    name: "Travel Backpack",
    category: "Travel",
    description: "Spacious backpack for short trips",
    price: 1499,
    stock: 8,
    tags: ["travel", "bag", "college"]
  },
  {
    id: 15,
    name: "Travel Neck Pillow",
    category: "Travel",
    description: "Memory foam neck pillow",
    price: 399,
    stock: 20,
    tags: ["travel", "comfort"]
  },
  {
    id: 16,
    name: "Universal Travel Adapter",
    category: "Travel",
    description: "Universal adapter for travel",
    price: 599,
    stock: 15,
    tags: ["travel", "electronics"]
  }
];

export function searchProducts(query) {
  const stopWords = ["i", "need", "a", "an", "the", "for", "my", "is", "and", "to"];

  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.includes(word));

  return products.filter((product) =>
    words.some((word) =>
      product.name.toLowerCase().includes(word) ||
      product.category.toLowerCase().includes(word) ||
      product.description.toLowerCase().includes(word) ||
      product.tags.some((tag) => tag.toLowerCase().includes(word))
    )
  );
}

export default products;