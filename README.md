AI-Powered Smart Shopping Planner:
IntentCart is an AI-powered shopping assistant that helps users find useful and relevant products based on their shopping goals and available budget.
Instead of manually searching through multiple products, users can simply describe what they need in natural language.



For example:
Build me a gaming setup under ₹30,000
IntentCart analyzes the request, understands the user's goal and budget, filters relevant products, and generates an optimized shopping plan.
The objective of IntentCart is to help users make smarter shopping decisions based on their needs and budget.
Users can describe what they want to buy in natural language, and the system analyzes their intent, identifies their requirements and budget, 
filters relevant products, and generates an optimized shopping plan.
IntentCart aims to reduce the time and confusion involved in searching for products while ensuring that recommended items are useful, relevant, and within the user's budget.


Features:
🤖 AI-powered intent understanding
💬 Natural language shopping requests
💰 Budget-aware recommendations
🧠 Product relevance filtering
📊 Budget optimization
🛒 Personalized shopping plans
💵 Remaining budget calculation
🎯 Product recommendations based on user goals
🖼️ 52 locally hosted product images for reliable loading
📱 Mobile-friendly interface
🚫 Handles unrecognized requests with helpful feedback



How IntentCart Works:
User Request
     ↓
React Frontend
     ↓
Express Backend
     ↓
AI Intent Analysis
     ↓
Recommendation Engine
     ↓
Product Relevance Filtering
     ↓
Budget Optimization
     ↓
Optimized Shopping Plan



Example:

User Input:
I need a gaming setup under ₹30,000

The system:
Understands that the user's goal is a gaming setup.
Extracts the budget of ₹30,000.
Searches the product catalog.
Filters relevant gaming products.
Optimizes the product combination within the budget.
Returns the recommended products and remaining budget.



AI and Recommendation System:
IntentCart uses AI to understand the user's shopping request.
The backend analyzes information such as:
Shopping goal
Budget
Product requirements
Relevant categories

The recommendation engine then:
Filters irrelevant products.
Prioritizes relevant products.
Selects practical combinations.
Ensures the total price stays within the user's budget.
Calculates the remaining budget.

For general requests such as:
I need some useful products
IntentCart prioritizes everyday essentials instead of recommending expensive or specialized products.


Technology Stack
Frontend
React
Vite
JavaScript
CSS
Backend
Node.js
Express.js
AI
Groq API for intent understanding and request analysis
Deployment
Frontend deployed using Vercel
Backend deployed using Render
Version Control
Git
GitHub


Product Catalog:
IntentCart currently contains 52 products across different categories.
Examples include:
🏠 Hostel Essentials
🎮 Gaming Setup
💻 Laptop Accessories
✈️ Travel Essentials
👕 College Clothing
📚 Study Essentials
🧴 Personal Care
🍳 Kitchen Products
🏋️ Fitness Products
All product images are stored as local static assets to provide reliable image loading across desktop and mobile devices.



Example Queries:
Hostel room setup under 6000
Build me a gaming setup under 30000
College clothes under 5000
I only have 1000 rupees
I need some useful products
Suggest travel essentials under 10000


Live Demo:
Backend API:
IntentCart Backend

Add your Vercel frontend URL here:
Frontend: YOUR_VERCEL_URL_HERE


Project Structure:
IntentCart
│
├── backend
│   ├── server.js
│   ├── products.js
│   ├── recommendationService.js
│   ├── catalogService.js
│   ├── package.json
│   └── public
│       └── product_images
│
├── frontend
│   ├── src
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── data
│   │       └── products.js
│   │
│   ├── public
│   │   └── product_images
│   │
│   └── package.json
│
└── README.md


Running the Project Locally:
1. Clone the Repository
git clone https://github.com/sri-vathsal/IntentCart.git
2. Install Backend Dependencies
cd backend
npm install
Create a .env file and add your Groq API key:
GROQ_API_KEY=your_api_key_here
Start the backend:
node server.js
http://localhost:5000


Run the Frontend:
Open another terminal:
cd frontend
npm install
npm run dev
The frontend will run on a local Vite URL.
URL-https://intent-cart-nine.vercel.app/


Example Result:
Query:
Build me a gaming setup under ₹30,000
IntentCart selects relevant gaming products and generates an optimized combination.

Example output:
Budget: ₹30,000

Recommended Products:
✓ Gaming Monitor
✓ Gaming Chair
✓ Mechanical Keyboard
✓ Gaming Mouse
✓ Gaming Headset
✓ Mouse Pad

Total Planned Amount: Within Budget

Remaining Budget: Displayed to the User


Future Improvements:
Larger product catalog
Real-time e-commerce product integration
Product price comparison
Multiple shopping platforms
User accounts and saved shopping plans
Personalized recommendations
Product availability tracking
Advanced AI shopping assistant features


Project:
IntentCart
Goal → Intent → Smart Recommendations → Optimized Shopping Plan


