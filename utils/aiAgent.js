import { callMistral } from "./mistralClient.js";

export async function analyzeShipmentRisk(shipmentData) {
  try {
    const prompt = `
You are an AI logistics analyst.
Analyze the following shipment data and classify the risk level as High, Medium, or Low.

Shipment Data:
${JSON.stringify(shipmentData, null, 2)}

Return strictly in valid JSON only:
{
  "riskLevel": "High | Medium | Low",
  "reason": "Short reason for the risk level"
}
Do NOT include any extra words or explanation outside JSON.
`;

    const response = await callMistral(prompt);

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    try {
      return JSON.parse(cleaned);
    } catch (err) {
      console.error("JSON Parse Error:", err, "\nRaw Response:", cleaned);
      return {
        riskLevel: "Medium",
        reason: "AI response not in valid JSON format.",
      };
    }
  } catch (err) {
    console.error("AI Risk Prediction Error:", err);
    return { riskLevel: "Unknown", reason: "Error analyzing risk." };
  }
}

export async function verifyDelivery(details) {
  try {
    const prompt = `
You are a delivery verification AI.
Check the following delivery report and decide if it's authentic or suspicious.

Delivery Details:
${JSON.stringify(details, null, 2)}

Return strictly in valid JSON only:
{
  "verification": "Authentic | Suspicious",
  "reason": "One-line reason for your decision"
}
Do NOT include any extra text or explanation outside JSON.
`;

    const response = await callMistral(prompt);

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    try {
      return JSON.parse(cleaned);
    } catch (err) {
      console.error("Verification JSON Parse Error:", err, "\nRaw Response:", cleaned);
      return { verification: "Unknown", reason: "Response not JSON formatted." };
    }
  } catch (err) {
    console.error("AI Verification Error:", err);
    return { verification: "Error", reason: "AI Verification failed." };
  }
}
