import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const mistral = new OpenAI({
  apiKey: process.env.MISTRAL_API_KEY,
  baseURL: "https://api.mistral.ai/v1",
});

async function testMistral() {
  try {
    const completion = await mistral.chat.completions.create({
      model: "mistral-medium",
      messages: [{ role: "user", content: "Hello, who are you?" }],
    });

    console.log("Mistral Reply:", completion.choices[0].message.content);
  } catch (err) {
    console.error("Mistral Test Error:", err);
  }
}

testMistral();
