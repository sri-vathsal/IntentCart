async function runTests() {
  const tests = [
    {
      name: "1. Hostel Setup",
      body: { objective: "I am setting up a hostel room with a budget of 6000 rupees" }
    },
    {
      name: "2. Gaming Setup",
      body: { objective: "I want to build a gaming setup with a budget of 30000 rupees" }
    },
    {
      name: "3. Travel Essentials",
      body: { objective: "I am going on a trip and need travel essentials with a budget of 10000 rupees" }
    },
    {
      name: "4. Fallback Simulation (Forced Fallback)",
      body: {
        objective: "I am setting up a hostel room with a budget of 6000 rupees",
        forceFallback: true
      }
    }
  ];

  for (const t of tests) {
    console.log("\n==================================================");
    console.log("RUNNING TEST:", t.name);
    console.log("Objective:", t.body.objective);
    console.log("Force Fallback:", Boolean(t.body.forceFallback));

    try {
      const res = await fetch("http://localhost:5000/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(t.body)
      });

      console.log("HTTP Status:", res.status);
      const data = await res.json();
      if (!res.ok) {
        console.error("Error Response:", data);
        continue;
      }

      const plan = data.plan;
      console.log("Goal:", plan.goal);
      console.log("Budget:", plan.budget);
      console.log("Catalog Source:", plan.catalogSource);
      console.log("Extracted Keywords:", plan.keywords);
      console.log("Products Count:", plan.products.length);
      console.log("Plan Total:", plan.total);
      console.log("Remaining:", plan.remaining);

      // Check duplicates
      const ids = plan.products.map((p) => p.id);
      const uniqueIds = new Set(ids);
      const hasDuplicates = ids.length !== uniqueIds.size;

      // Verification asserts
      const budgetOk = plan.budget > 0;
      const totalOk = plan.total <= plan.budget;
      const remainingOk = plan.remaining >= 0 && plan.total + plan.remaining === plan.budget;
      const productsOk = plan.products.length > 0;

      console.log("\nSample Products (first 3):");
      plan.products.slice(0, 3).forEach((p) => {
        console.log(`  - [${p.id}] ${p.name} | Category: ${p.category} | Price: ₹${p.price} | Stock: ${p.stock} | Image: ${p.image ? "Yes" : "No"}`);
      });

      console.log("\nVerification Results:", {
        status200: res.status === 200,
        budgetOk,
        totalOk,
        remainingOk,
        productsOk,
        noDuplicates: !hasDuplicates
      });
    } catch (err) {
      console.error("Test failed with exception:", err);
    }
  }
}

runTests();
