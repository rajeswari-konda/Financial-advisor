import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  const result = await genAI.listModels();
  console.log("Available Models:");
  result.models.forEach((model) => {
    console.log(`- ${model.name}`);
  });
}

listModels();
