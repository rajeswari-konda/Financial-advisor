const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

async function run() {
  const genAI = new GoogleGenerativeAI(process.env.API_KEY);
  try {
    const result = await genAI.listModels();
    console.log("📋 Available models:\n");
    result.models.forEach(m => console.log(" -", m.name));
  } catch (err) {
    console.error("❌ listModels() failed:", err);
  }
}

run();
