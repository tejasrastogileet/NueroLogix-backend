import express from "express";
import {
  createShipment,
  getShipments,
  getShipmentById,  
  updateShipmentStatus,
  updateShipmentInfo
} from "../controllers/shipmentController.js";

const router = express.Router();

router.post("/", createShipment);

router.get("/", getShipments);

router.get("/:id", getShipmentById);

router.put("/:id/status", updateShipmentStatus);

router.put("/:id", updateShipmentInfo);

export default router;