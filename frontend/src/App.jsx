import { useState } from "react";
import { searchProducts } from "./data/products";

function App() {
  const [objective, setObjective] = useState("");
  const [results, setResults] = useState([]);

  async function buildPlan() {
  const response = await fetch("http://localhost:5000/api/plan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ objective }),
  });

  const data = await response.json();

  console.log("Backend response:", data);
}

  return (
    <div className="app">
      <h1>IntentCart</h1>

      <p>Tell us what you're trying to accomplish.</p>

      <textarea
        value={objective}
        onChange={(e) => setObjective(e.target.value)}
        placeholder="Example: I'm moving into a hostel with a budget of ₹6,000..."
      />

      <button onClick={buildPlan}>Build My Plan</button>

      {results.length > 0 && (
        <div>
          <h2>Possible matches</h2>

          {results.map((product) => (
            <div key={product.id}>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;