# 🛒 IntentCart – AI-Powered Smart Shopping Planner

### Tell us what you need. We'll plan what to buy.

IntentCart is an AI-powered shopping assistant that helps users discover relevant products and create optimized shopping plans based on their goals and available budget.

Instead of manually searching through multiple products, users can simply describe what they need in natural language.

**Example:**  
"Build me a gaming setup under ₹30,000."

IntentCart understands the shopping goal, identifies the budget, filters relevant products, and generates a practical shopping plan.

---

## 🌟 Key Features

- 🤖 AI-powered shopping intent understanding
- 💬 Natural-language shopping requests
- 💰 Budget-aware product recommendations
- 🧠 Product relevance filtering
- 📊 Budget optimization
- 🛒 Personalized shopping plans
- 💵 Remaining budget calculation
- 🎯 Goal-based product recommendations
- 🖼️ 52 locally hosted product images for reliable loading
- 📱 Mobile-friendly interface
- 🚫 Helpful feedback for unrecognized requests

---

## 🚀 How IntentCart Works

```text
       User Request
            |
            ▼
      React Frontend
            |
            ▼
     Express Backend
            |
            ▼
     AI Intent Analysis
            |
            ▼
   Recommendation Engine
            |
            ▼
 Product Relevance Filtering
            |
            ▼
    Budget Optimization
            |
            ▼
   Optimized Shopping Plan
```

---

## 🧠 AI & Recommendation System

IntentCart uses the Groq API to understand shopping requests and extract relevant information.

The backend analyzes:

- Shopping goals
- Available budget
- Product requirements
- Relevant product categories

The recommendation engine then:

1. Filters irrelevant products.
2. Prioritizes relevant products.
3. Selects practical product combinations.
4. Keeps recommendations within the user's budget.
5. Calculates the remaining budget.

### Smart General Recommendations

For general requests such as:

"I need some useful products."

IntentCart prioritizes everyday essentials instead of recommending expensive or highly specialized products.

---

## 🛍️ Product Catalog

IntentCart currently includes **52 products** across multiple categories.

| Category | Examples |
|---|---|
| 🏠 Hostel Essentials | Hostel and room setup |
| 🎮 Gaming Setup | Gaming accessories |
| 💻 Laptop Accessories | Laptop-related products |
| ✈️ Travel Essentials | Travel products |
| 👕 College Clothing | Clothing and accessories |
| 📚 Study Essentials | Study-related products |
| 🧴 Personal Care | Personal care products |
| 🍳 Kitchen Products | Kitchen essentials |
| 🏋️ Fitness Products | Fitness equipment |

All product images are stored as local static assets to provide reliable image loading across desktop and mobile devices.

---

## 💡 Example Shopping Requests

Try asking IntentCart:

- Hostel room setup under ₹6,000
- Build me a gaming setup under ₹30,000
- College clothes under ₹5,000
- I only have ₹1,000
- I need some useful products
- Suggest travel essentials under ₹10,000

---

## 🎯 Example Shopping Plan

**User Request:**

Build me a gaming setup under ₹30,000.

**IntentCart understands:**

- Goal: Gaming setup
- Budget: ₹30,000
- Category: Gaming products

**Example Recommended Products:**

- 🎮 Gaming Monitor
- 🪑 Gaming Chair
- ⌨️ Mechanical Keyboard
- 🖱️ Gaming Mouse
- 🎧 Gaming Headset
- 🖥️ Mouse Pad

IntentCart generates a product combination within the available budget and displays:

- Recommended products
- Individual product prices
- Total planned amount
- Remaining budget

---

## 🛠️ Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js

### Artificial Intelligence
- Groq API
- AI-powered intent understanding and request analysis

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting

### Version Control
- Git
- GitHub

---

## 🌐 Live Demo

**Frontend Application:**

[🚀 Launch IntentCart](https://intent-cart-nine.vercel.app/)

**Backend API:**

[IntentCart Backend](YOUR_RENDER_BACKEND_URL_HERE)

---

## 📂 Project Structure

```text
IntentCart/
│
├── backend/
│   ├── server.js
│   ├── products.js
│   ├── recommendationService.js
│   ├── catalogService.js
│   ├── package.json
│   │
│   └── public/
│       └── product_images/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── data/
│   │       └── products.js
│   │
│   ├── public/
│   │   └── product_images/
│   │
│   └── package.json
│
└── README.md
```

---

## ⚙️ Running the Project Locally

### Prerequisites

- Node.js
- npm
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/sri-vathsal/IntentCart.git
```

### 2. Install Backend Dependencies

```bash
cd IntentCart/backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
GROQ_API_KEY=your_api_key_here
```

Never upload your actual API key to GitHub.

### 4. Start the Backend

```bash
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### 5. Start the Frontend

Open another terminal:

```bash
cd IntentCart/frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔮 Future Improvements

- Larger product catalog
- Real-time e-commerce product integration
- Product price comparison
- Multiple shopping platform integrations
- User accounts and saved shopping plans
- Personalized recommendations
- Product availability tracking
- Advanced AI shopping assistant capabilities

---

## 👨‍💻 Developer

**Sri Vathsal**

GitHub: [@sri-vathsal](https://github.com/sri-vathsal)

---

<div align="center">

# 🛒 IntentCart

### Goal → Intent → Smart Recommendations → Optimized Shopping Plan

**Shop Smarter. Spend Better.**

⭐ If you find this project interesting, consider giving it a star!

</div>
