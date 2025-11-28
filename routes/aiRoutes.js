import express from "express";
import { analyzeShipmentRisk, verifyDelivery } from "../utils/aiAgent.js";
import { askAI } from "../controllers/aiController.js";

const router = express.Router();

router.post("/chat", askAI);

router.post("/risk", async (req, res) => {
  try {
    const result = await analyzeShipmentRisk(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Risk analysis failed" });
  }
});

router.post("/verify", async (req, res) => {
  try {
    const result = await verifyDelivery(req.body);

    if (result?.status === "Delivered") {
      console.log("Shipment delivered — inform frontend to trigger Solana fund release.");
    }

    res.json(result);
  } catch (err) {
    console.error("Delivery verify error:", err);
    res.status(500).json({ error: "Delivery verification failed" });
  }
});

export default router;
