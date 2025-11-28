import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const MISTRAL_API_URL = "https://api.mistral.ai/v1/chat/completions";

export async function callMistral(prompt) {
  try {
    const response = await axios.post(
      MISTRAL_API_URL,
      {
        model: "mistral-medium", // or "mistral-small" for faster
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (err) {
    console.error("Mistral API Error:", err.response?.data || err.message);
    return "Mistral AI is currently unavailable. Try again later.";
  }
}
