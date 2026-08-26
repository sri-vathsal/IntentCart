import { useState } from "react";

function App() {
  const [objective, setObjective] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  async function buildPlan() {
    setLoading(true);
    setPlan("");

    try {
      const response = await fetch("http://localhost:5000/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objective }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Request failed");

      setPlan(data.plan);
    } catch (error) {
      setPlan("Something went wrong: " + error.message);
    } finally {
      setLoading(false);
    }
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

      <button onClick={buildPlan} disabled={loading || !objective.trim()}>
        {loading ? "Building your plan..." : "Build My Plan"}
      </button>

      {plan && (
        <div>
          <h2>Your Shopping Plan</h2>
          <pre style={{ whiteSpace: "pre-wrap" }}>{plan}</pre>
        </div>
      )}
    </div>
  );
}

export default App;