const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { generateText } = require("ai");
const { google } = require("@ai-sdk/google");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "IntentCart backend is running!" });
});

app.post("/api/plan", async (req, res) => {
  try {
    const { objective } = req.body;

    const result = await generateText({
      model: google("gemini-3.6-flash"),
      prompt: `Create a practical shopping plan for: ${objective}.
Return a concise list of products with approximate prices.`,
    });

    res.json({
      message: "Plan generated successfully!",
      plan: result.text,
    });
  } catch (error) {
  console.error("GEMINI ERROR:", error);
  res.status(500).json({
    error: error.message || "Failed to generate plan"
  });
}
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});