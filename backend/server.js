const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "IntentCart backend is running!" });
});

app.post("/api/plan", (req, res) => {
  const { objective } = req.body;

  console.log("Received objective:", objective);

  const plan = {
    objective: objective,
    budget: 6000,
    requirements: [
      "bedsheet",
      "pillow",
      "lock",
      "bucket",
      "study lamp",
      "extension board"
    ]
  };

  res.json({
    message: "Plan generated successfully!",
    plan: plan
  });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});