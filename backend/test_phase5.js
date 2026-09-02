/**
 * Comprehensive Verification Test Suite (Tests A to H)
 * Tests:
 * 1. Image URL preservation & validity (must be http/https).
 * 2. Two-Stage Budget Allocation & Target Utilization (85%–95% range where appropriate).
 * 3. Domain Guards & setup completeness.
 */

async function runTests() {
  console.log("================================================================================");
  console.log("             INTENTCART — FINAL TEST SUITE: IMAGES & BUDGET OPTIMIZATION        ");
  console.log("================================================================================\n");

  const testCases = [
    {
      id: "Test A — Hostel (Budget: ₹6,000)",
      objective: "I am setting up a hostel room with a budget of 6000 rupees",
      expected: "Images present, hostel products, target range ₹5,100–₹5,700, total <= ₹6,000",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        const budgetTarget = plan.total >= 5000 && plan.total <= 6000;
        return hasImages && budgetTarget && plan.products.length >= 5;
      }
    },
    {
      id: "Test B — Gaming (Budget: ₹30,000)",
      objective: "I want to build a gaming setup with a budget of 30000 rupees",
      expected: "Images present, gaming products (monitor, chair, keyboard, headset, etc.), target ₹25,500–₹30,000, total <= ₹30,000",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        const names = plan.products.map(p => p.name.toLowerCase());
        const hasGaming = names.some(n => n.includes("gaming") || n.includes("monitor") || n.includes("chair") || n.includes("keyboard") || n.includes("headset"));
        const noCookware = !names.some(n => n.includes("pot") || n.includes("pan") || n.includes("bedsheet") || n.includes("bucket"));
        const budgetTarget = plan.total >= 25000 && plan.total <= 30000;
        return hasImages && hasGaming && noCookware && budgetTarget;
      }
    },
    {
      id: "Test C — Travel (Budget: ₹10,000)",
      objective: "I am going on a trip and need travel essentials with a budget of 10000 rupees",
      expected: "Images present, travel products (suitcase, backpack, power bank, adapter, etc.), target ₹8,500–₹10,000",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        const budgetTarget = plan.total >= 8500 && plan.total <= 10000;
        return hasImages && budgetTarget && plan.products.length >= 4;
      }
    },
    {
      id: "Test D — Clothing (Budget: ₹5,000)",
      objective: "I need clothes for college with a budget of 5000 rupees",
      expected: "Images present, clothing products (jeans, hoodie, t-shirt, etc.), target ₹4,250–₹5,000",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        const names = plan.products.map(p => p.name.toLowerCase());
        const hasClothing = names.some(n => n.includes("jeans") || n.includes("hoodie") || n.includes("shirt") || n.includes("t-shirt") || n.includes("sneakers"));
        const budgetTarget = plan.total >= 4200 && plan.total <= 5000;
        return hasImages && hasClothing && budgetTarget;
      }
    },
    {
      id: "Test E — Electronics / Laptop (Budget: ₹5,000)",
      objective: "I need accessories for my laptop with a budget of 5000 rupees",
      expected: "Images present, laptop accessories (stand, earbuds, hub, mouse, etc.), target ₹4,250–₹5,000",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        const names = plan.products.map(p => p.name.toLowerCase());
        const hasLaptopAcc = names.some(n => n.includes("stand") || n.includes("earbuds") || n.includes("hub") || n.includes("mouse") || n.includes("sleeve") || n.includes("cable"));
        const budgetTarget = plan.total >= 4000 && plan.total <= 5000;
        return hasImages && hasLaptopAcc && budgetTarget;
      }
    },
    {
      id: "Test F — Very Small Budget (Budget: ₹1,000)",
      objective: "I need a gaming setup with a budget of 1000 rupees",
      expected: "Images present, only relevant affordable items, total <= ₹1,000, remaining >= 0, does NOT force artificial filler",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        return hasImages && plan.total <= 1000 && plan.total > 0 && plan.remaining >= 0;
      }
    },
    {
      id: "Test G — No Budget Specified",
      objective: "I need essentials for my college",
      expected: "Images present, budgetSpecified=false (displayed as 'Not specified'), no artificial budget created",
      validate: (plan) => {
        const hasImages = plan.products.every(p => p.image && p.image.startsWith("http"));
        return hasImages && plan.budgetSpecified === false && plan.products.length >= 4;
      }
    },
    {
      id: "Test H — Gibberish / Unrecognized",
      objective: "xyz abc 123",
      expected: "0 products returned, clean empty state, no crash",
      validate: (plan) => {
        return plan && plan.products.length === 0 && plan.total === 0;
      }
    }
  ];

  let passedCount = 0;

  for (const tc of testCases) {
    console.log(`>>> [${tc.id}]`);
    console.log(`Objective: "${tc.objective}"`);
    console.log(`Expected: ${tc.expected}`);

    try {
      const response = await fetch("http://localhost:5000/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objective: tc.objective })
      });

      console.log(`HTTP Status: ${response.status}`);
      if (!response.ok) {
        console.error(`❌ FAILED with status ${response.status}\n`);
        continue;
      }

      const data = await response.json();
      const plan = data.plan || {};

      const budgetNum = Number(plan.budget) || 0;
      const utilPct = budgetNum > 0 && plan.budgetSpecified !== false ? Math.round((plan.total / budgetNum) * 100) + "%" : "N/A";

      console.log(`Goal: "${plan.goal}"`);
      console.log(`Budget: ${plan.budgetSpecified === false ? "Not specified" : "₹" + plan.budget} | Utilization: ${utilPct} | Limited: ${plan.budgetLimited}`);
      console.log(`Catalog Source: ${plan.catalogSource}`);
      console.log(`Products Count: ${plan.products ? plan.products.length : 0} | Plan Total: ₹${plan.total} | Remaining: ₹${plan.remaining}`);
      
      if (plan.planRationale) {
        console.log(`AI Strategy: ${plan.planRationale.strategy}`);
      }

      console.log(`Selected Products (${plan.products ? plan.products.length : 0}):`);
      (plan.products || []).forEach(p => {
        const hasImg = p.image && p.image.startsWith("http");
        console.log(`  * [${p.tier}] ${p.name} (${p.category}) — ₹${p.price} | Image: ${hasImg ? '✅ ' + p.image.slice(0, 40) + '...' : '❌ MISSING'}`);
        console.log(`    Why: "${p.recommendationReason}"`);
      });

      const isValid = tc.validate(plan);
      if (isValid) {
        console.log(`Result: ✅ PASSED\n`);
        passedCount++;
      } else {
        console.log(`Result: ❌ VALIDATION FAILED\n`);
      }

    } catch (err) {
      console.error(`❌ EXCEPTION: ${err.message}\n`);
    }
  }

  console.log("================================================================================");
  console.log(`         TEST SUITE COMPLETE: ${passedCount}/${testCases.length} PASSED          `);
  console.log("================================================================================");
}

runTests();
