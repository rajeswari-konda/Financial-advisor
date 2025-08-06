const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

async function run() {
  const genAI = new GoogleGenerativeAI(process.env.API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  try {
    const result = await model.generateContent("What is budgeting?");
    const text = result.response.text();
    console.log("✅ Gemini Response:\n", text);
  } catch (error) {
    console.error("❌ Gemini Test Error:\n", error);
  }
}

run();
