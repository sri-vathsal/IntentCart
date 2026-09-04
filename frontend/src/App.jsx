import { useState, useEffect } from "react";
import "./App.css";
import catalogProducts from "./data/products";

// Pre-indexed map of product ID to local static asset URL (/product_images/product-X.ext)
const LOCAL_IMAGE_MAP = new Map(
  (Array.isArray(catalogProducts) ? catalogProducts : []).map((p) => [p.id, p.image])
);

// SVG Fallback placeholder when product image fails or is absent
const DEFAULT_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='100%25' height='100%25' fill='%23f3eef8'/%3E%3Cpath d='M150 75 a20 20 0 1 0 0.001 0 Z M120 145 l20-25 15 15 25-35 30 45 Z' fill='%23cbb3e6'/%3E%3Ctext x='50%25' y='175' dominant-baseline='middle' text-anchor='middle' fill='%238b76a5' font-family='sans-serif' font-size='13'%3ENo image available%3C/text%3E%3C/svg%3E";

const LOADING_MESSAGES = [
  "Understanding your goal...",
  "Finding relevant products...",
  "Optimizing your budget...",
  "Building your shopping plan..."
];

function App() {
  const [objective, setObjective] = useState("");
  const [plan, setPlan] = useState(null);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingIndex, setLoadingIndex] = useState(0);

  // Rotating loading messages
  useEffect(() => {
    if (!loading) {
      setLoadingIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setLoadingIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [loading]);

  async function buildPlan() {
    setLoading(true);
    setPlan(null);
    setCart([]);

    try {
      const response = await fetch("https://intentcart-fu0t.onrender.com/api/plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ objective }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      if (data.plan && Array.isArray(data.plan.products)) {
        data.plan.products = data.plan.products.map((product) => ({
          ...product,
          image: LOCAL_IMAGE_MAP.get(product.id) || product.image || DEFAULT_PLACEHOLDER,
        }));
      }

      setPlan(data.plan);
    } catch (error) {
      console.error("PLAN ERROR:", error);
      setPlan({
        error: error.message,
      });
    } finally {
      setLoading(false);
    }
  }

  function addToCart(product) {
    const stockLimit = typeof product.stock === "number" ? product.stock : 10;
    if (stockLimit <= 0) return;

    setCart((currentCart) => {
      const exists = currentCart.find(
        (item) => item.id === product.id
      );

      if (exists) {
        if (exists.quantity >= stockLimit) {
          return currentCart; // Reached stock limit
        }
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          stock: stockLimit,
          quantity: 1,
        },
      ];
    });
  }

  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + amount;
            const stockLimit = typeof item.stock === "number" ? item.stock : 999;
            if (newQty > stockLimit) {
              return item; // Cap at available stock
            }
            return {
              ...item,
              quantity: newQty,
            };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function getStockDisplay(stock) {
    const count = typeof stock === "number" ? stock : 10;
    if (count <= 0) {
      return <span className="stock out-of-stock">Out of stock</span>;
    }
    if (count <= 5) {
      return <span className="stock low-stock">Only {count} left</span>;
    }
    return <span className="stock in-stock">Stock: {count}</span>;
  }

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const budget = plan?.budget || 0;
  const isBudgetSpecified = plan?.budgetSpecified !== false && budget > 0;
  const cartRemaining = isBudgetSpecified ? budget - cartTotal : 0;

  return (
    <div className="app">
      <header className="app-header">
        <h1>IntentCart</h1>
        <p>AI-Powered Goal & Budget Shopping Planner</p>
      </header>

      <div className="input-section">
        <textarea
          value={objective}
          onChange={(e) => setObjective(e.target.value)}
          placeholder="Example: I'm setting up a hostel room with a budget of ₹6,000..."
          rows={4}
        />

        <button
          className="build-plan-button"
          onClick={buildPlan}
          disabled={loading || !objective.trim()}
        >
          {loading ? "Building your plan..." : "Build My Plan"}
        </button>
      </div>

      {/* LOADING STATE */}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <h3 className="loading-title">{LOADING_MESSAGES[loadingIndex]}</h3>
          <p className="loading-subtitle">
            Analyzing intent, querying catalog, and assembling an optimal budget-aware setup.
          </p>
        </div>
      )}

      {plan && !plan.error && (
        <div className="plan">
          <div className="plan-header-top">
            <div>
              <h2>{(!plan.products || plan.products.length === 0) ? "No Plan Generated" : "Your Shopping Plan"}</h2>
              {plan.goal && plan.goal !== "Unrecognized request" && <p className="plan-goal"><strong>Goal:</strong> {plan.goal}</p>}
            </div>

            {plan.products && plan.products.length > 0 && (
              <div className="catalog-source-tag">
                <span className={`source-dot ${plan.catalogSource === "external" ? "external" : "fallback"}`}></span>
                Catalog: {plan.catalogSource === "external" ? "Live development catalog" : "IntentCart fallback catalog"}
              </div>
            )}
          </div>

          {plan.products && plan.products.length > 0 && plan.budgetLimited && (
            <div className="budget-notice">
              ⚠️ <strong>Limited budget:</strong> We prioritized the most important items to fit within your budget limit.
            </div>
          )}

          {/* BUDGET SUMMARY */}
          {plan.products && plan.products.length > 0 && (
            <div className="budget">
              <div className="budget-card">
                <span>Budget</span>
                <strong>
                  {!isBudgetSpecified ? "Not specified" : `₹${budget.toLocaleString()}`}
                </strong>
              </div>

              <div className="budget-card">
                <span>Planned</span>
                <strong>₹{plan.total.toLocaleString()}</strong>
              </div>

              <div className="budget-card">
                <span>Remaining</span>
                <strong>
                  {!isBudgetSpecified ? "N/A" : `₹${plan.remaining.toLocaleString()}`}
                </strong>
              </div>
            </div>
          )}

          {/* WHY THIS PLAN SECTION */}
          {plan.planRationale && (
            <div className="why-plan-card">
              <div className="why-plan-header">
                <span className="why-plan-badge">AI Strategy</span>
                <h3>Why this plan?</h3>
              </div>
              <div className="why-plan-body">
                <div className="why-plan-meta">
                  <div className="meta-item">
                    <span className="meta-label">Goal</span>
                    <span className="meta-value">{plan.planRationale.goal}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Budget</span>
                    <span className="meta-value">{plan.planRationale.budget}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Strategy</span>
                    <span className="meta-value">{plan.planRationale.strategy}</span>
                  </div>
                </div>
                <ul className="why-plan-highlights">
                  {plan.planRationale.highlights?.map((highlight, index) => (
                    <li key={index}>
                      <span className="check-icon">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* PRODUCTS LIST */}
          <div className="products">
            {plan.products?.map((product) => {
              const currentStock = typeof product.stock === "number" ? product.stock : 10;
              const isOutOfStock = currentStock <= 0;
              const cartItem = cart.find((item) => item.id === product.id);
              const isMaxInCart = cartItem && cartItem.quantity >= currentStock;
              const tier = product.tier || "Recommended";

              return (
                <div className="product-card" key={product.id}>
                  <div className="product-image-wrapper">
                    <span className={`tier-badge ${tier.toLowerCase()}`}>
                      {tier}
                    </span>
                    <img
                      src={LOCAL_IMAGE_MAP.get(product.id) || product.image || DEFAULT_PLACEHOLDER}
                      alt={product.name}
                      className="product-image"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = DEFAULT_PLACEHOLDER;
                      }}
                    />
                  </div>

                  <span className="category">{product.category}</span>

                  <h3>{product.name}</h3>

                  <p className="product-description">{product.description}</p>

                  {product.recommendationReason && (
                    <div className="recommendation-reason">
                      <span className="reason-label">Why recommended?</span>
                      <p className="reason-text">{product.recommendationReason}</p>
                    </div>
                  )}

                  <div className="product-bottom">
                    <strong>₹{product.price.toLocaleString()}</strong>
                    {getStockDisplay(product.stock)}
                  </div>

                  <button
                    className="cart-button"
                    onClick={() => addToCart(product)}
                    disabled={isOutOfStock || isMaxInCart}
                  >
                    {isOutOfStock
                      ? "Out of Stock"
                      : isMaxInCart
                      ? "Max in Cart"
                      : "+ Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>

          {/* EMPTY / UNRECOGNIZED FALLBACK STATE */}
          {(!plan.products || plan.products.length === 0) && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>We couldn't understand what you're shopping for.</h3>
              <p className="empty-subtitle">
                {plan.fallbackMessage || "Try describing what you need, for example: Hostel essentials under ₹6,000."}
              </p>
              <ul className="empty-hints">
                <li>• What you're trying to accomplish (e.g., hostel room, gaming setup, travel)</li>
                <li>• Your target budget (e.g., ₹6,000)</li>
                <li>• Specific items you need (e.g., bedsheet, mouse, backpack)</li>
              </ul>
            </div>
          )}

          {/* CART */}
          {cart.length > 0 && (
            <div className="cart">
              <h2>🛒 Your Cart</h2>

              <div className="cart-table">
                <div className="cart-table-header">
                  <span>Product</span>
                  <span>Qty</span>
                  <span style={{ textAlign: "right" }}>Price</span>
                </div>

                {cart.map((item) => {
                  const stockLimit = typeof item.stock === "number" ? item.stock : 999;
                  const isMaxReached = item.quantity >= stockLimit;

                  return (
                    <div className="cart-item-row" key={item.id}>
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <small className="cart-item-unit">₹{item.price.toLocaleString()} each</small>
                      </div>

                      <div className="quantity">
                        <button
                          onClick={() => changeQuantity(item.id, -1)}
                          title="Decrease quantity"
                        >
                          −
                        </button>

                        <strong>{item.quantity}</strong>

                        <button
                          onClick={() => changeQuantity(item.id, 1)}
                          disabled={isMaxReached}
                          title={isMaxReached ? "Max stock reached" : "Increase quantity"}
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-total">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-summary-section">
                <div className="cart-summary-row">
                  <span>Cart Total</span>
                  <strong>₹{cartTotal.toLocaleString()}</strong>
                </div>

                <div className={`cart-summary-row ${cartRemaining < 0 ? "over-budget-row" : ""}`}>
                  <span>Remaining Budget</span>
                  <strong className={cartRemaining < 0 ? "over-budget" : ""}>
                    {!isBudgetSpecified
                      ? "N/A"
                      : cartRemaining < 0
                      ? `-₹${Math.abs(cartRemaining).toLocaleString()}`
                      : `₹${cartRemaining.toLocaleString()}`}
                  </strong>
                </div>

                {cartRemaining < 0 && (
                  <div className="cart-overbudget-alert">
                    ⚠️ Over budget by ₹{Math.abs(cartRemaining).toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ERROR */}
      {plan?.error && (
        <div className="error">
          <strong>Error: </strong> {plan.error}
        </div>
      )}
    </div>
  );
}

export default App;