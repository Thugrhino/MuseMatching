// utils/embeddingEngine.js
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

// Initialize OpenRouter client
export const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

/**
 * Generate an AI embedding vector for a given text
 * @param {string} text - Input user description, music taste, etc.
 * @returns {Array<number>} Embedding vector
 */
export const generateEmbedding = async (text) => {
  try {
    const response = await openrouter.embeddings.create({
      model: "text-embedding-3-large",
      input: text,
    });

    return response.data[0].embedding;
  } catch (err) {
    console.error("❌ Embedding generation failed:", err.response?.data || err.message);
    return [];
  }
};
