import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },

  sellerWallet: { type: String, required: false },
  buyerWallet: { type: String, required: false },
  amount: { type: Number, required: false },
  txSignature: { type: String, required: false },

  status: {
    type: String,
    enum: ["Pending", "In Transit", "Delivered", "Cancelled"],
    default: "Pending",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Shipment", shipmentSchema);