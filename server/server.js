const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.API_KEY);

const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-pro-latest" });

app.post("/ask", async (req, res) => {
  const { message, userData } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const prompt = `
You are a personal finance assistant helping users based on their data.

User Message: ${message}

Here is the user data:
- Income: ₹${userData.income}
- Budget Categories: ${userData.categories.map(c => `${c.name} (Limit: ₹${c.limit})`).join(", ")}
- Goals: ${userData.goals.map(g => `${g.name} (Target: ₹${g.target}, Saved: ₹${g.saved})`).join(", ")}

Give a friendly and accurate answer.
`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();
    res.json({ reply: response });
  } catch (err) {
    console.error("❌ Error from Gemini API:", err);
    res.status(500).json({ error: "Gemini API failed" });
  }
});
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});