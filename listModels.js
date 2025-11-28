import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.MISTRAL_API_KEY,
  baseURL: "https://api.mistral.ai/v1",
});

async function listModels() {
  try {
    const response = await client.models.list();
    console.log("Available Mistral Models:\n");
    response.data.forEach((model) => console.log(model.id));
  } catch (err) {
    console.error("Model List Error:", err);
  }
}

listModels();
