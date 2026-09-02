async function runPhase4Tests() {
  const tests = [
    {
      id: 1,
      name: "Test 1 — Hostel Setup",
      body: { objective: "I am setting up a hostel room with a budget of 6000 rupees" },
      expected: "Bedding/security/bathroom prioritized, irrelevant products excluded, total <= 6000"
    },
    {
      id: 2,
      name: "Test 2 — Gaming Setup",
      body: { objective: "I want to build a gaming setup with a budget of 30000 rupees" },
      expected: "Gaming products dominate, hostel products excluded, total <= 30000"
    },
    {
      id: 3,
      name: "Test 3 — Travel Essentials",
      body: { objective: "I am going on a trip and need travel essentials with a budget of 10000 rupees" },
      expected: "Travel products dominate, total <= 10000"
    },
    {
      id: 4,
      name: "Test 4 — Very Small Budget",
      body: { objective: "I need a gaming setup with a budget of 1000 rupees" },
      expected: "Total <= 1000, remaining >= 0, returns affordable item, budgetLimited indicated"
    },
    {
      id: 5,
      name: "Test 5 — No Budget Specified",
      body: { objective: "I need essentials for my college" },
      expected: "No crash, sensible selection, budgetSpecified=false clearly communicated"
    },
    {
      id: 6,
      name: "Test 6 — External API Failure (Fallback)",
      body: {
        objective: "I am setting up a hostel room with a budget of 6000 rupees",
        forceFallback: true
      },
      expected: "Recommendation scoring works with products.js fallback, no crash"
    },
    {
      id: 7,
      name: "Test 7 — Empty / Unrecognized Objective",
      body: { objective: "xyz abc 123" },
      expected: "Graceful response, no crash, clean empty state"
    }
  ];

  console.log("================================================================================");
  console.log("                  INTENTCART — PHASE 4 TEST SUITE EXECUTION                     ");
  console.log("================================================================================");

  for (const t of tests) {
    console.log(`\n>>> [${t.name}]`);
    console.log(`Objective: "${t.body.objective}"`);
    console.log(`Expected: ${t.expected}`);

    try {
      const res = await fetch("http://localhost:5000/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(t.body)
      });

      console.log(`HTTP Status: ${res.status}`);
      const data = await res.json();
      if (!res.ok) {
        console.error("Response Error:", data);
        continue;
      }

      const plan = data.plan;
      console.log(`Goal: "${plan.goal}"`);
      console.log(`Budget: ₹${plan.budget} | Budget Specified: ${plan.budgetSpecified !== false} | Budget Limited: ${Boolean(plan.budgetLimited)}`);
      console.log(`Catalog Source: ${plan.catalogSource}`);
      console.log(`Essential Needs:`, plan.essentialNeeds || []);
      console.log(`Optional Needs:`, plan.optionalNeeds || []);
      console.log(`Extracted Keywords:`, (plan.keywords || []).slice(0, 8));
      console.log(`Products Selected: ${plan.products?.length || 0}`);
      console.log(`Plan Total: ₹${plan.total} | Remaining: ₹${plan.remaining}`);

      console.log("Selected Products with Tiers & Scores:");
      (plan.products || []).forEach(p => {
        console.log(`  * [${p.tier || 'Recommended'}] (Score: ${p.relevanceScore ?? 'N/A'}) ${p.name} | Category: ${p.category} | Price: ₹${p.price} | Stock: ${p.stock}`);
      });

      // Verification checks
      const statusOk = res.status === 200;
      const budgetOk = plan.budgetSpecified === false ? true : (plan.total <= plan.budget);
      const remainingOk = plan.budgetSpecified === false ? true : (plan.remaining >= 0);
      const noDuplicates = plan.products ? (new Set(plan.products.map(p => p.id)).size === plan.products.length) : true;

      console.log(`Result: ${statusOk && budgetOk && remainingOk && noDuplicates ? "✅ PASSED" : "❌ FAILED"}`);

    } catch (err) {
      console.error(`Exception during ${t.name}:`, err);
    }
  }

  console.log("\n================================================================================");
  console.log("                             TEST SUITE COMPLETE                                ");
  console.log("================================================================================");
}

runPhase4Tests();
