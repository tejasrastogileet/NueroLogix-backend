import { callMistral } from "../utils/mistralClient.js";
import { verifyDelivery } from "../utils/aiAgent.js";
import Shipment from "../models/Shipment.js";

export const askAI = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const prompt = `
      You are *NeuroLogix AI Chat Assistant*, built for logistics and escrow systems.
      Answer clearly and concisely.

      User: ${message}
    `;

    const reply = await callMistral(prompt);
    res.json({ reply });
  } catch (err) {
    console.error("Chat Error:", err);
    res.status(500).json({ reply: "AI Chatbot Error. Please try again." });
  }
};

export const autoReleaseAI = async (req, res) => {
  try {
    const { shipmentId } = req.body;
    if (!shipmentId) {
      return res.status(400).json({ success: false, error: "Shipment ID is required" });
    }

    const shipment = await Shipment.findById(shipmentId);
    if (!shipment) {
      return res.status(404).json({ success: false, error: "Shipment not found" });
    }

    const aiResult = await verifyDelivery({
      shipmentId,
      status: shipment.status,
      destination: shipment.destination,
      buyer: shipment.buyer,
      seller: shipment.seller,
    });

    if (aiResult.verification === "Authentic") {
      shipment.status = "Verified - Ready for Fund Release";
      await shipment.save();

      return res.json({
        success: true,
        message: "AI verified delivery. Ready for Solana fund release.",
        aiResult,
      });
    }

    shipment.status = "Delivery Under Review";
    await shipment.save();

    return res.json({
      success: false,
      message: "Delivery marked suspicious by AI.",
      aiResult,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};
