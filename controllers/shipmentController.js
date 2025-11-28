import Shipment from "../models/Shipment.js";

export const createShipment = async (req, res) => {
  try {
    const shipment = await Shipment.create(req.body);
    res.status(201).json(shipment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getShipments = async (req, res) => {
  try {
    const shipments = await Shipment.find().sort({ createdAt: -1 });
    res.json(shipments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getShipmentById = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id);
    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }
    res.json(shipment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const updateShipmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const shipment = await Shipment.findById(id);
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });

    shipment.status = status;
    await shipment.save();

    res.json({ message: "Status updated successfully", shipment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateShipmentInfo = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedShipment = await Shipment.findByIdAndUpdate(id, updates, { new: true });

    if (!updatedShipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    res.status(200).json({
      message: "Shipment details updated successfully",
      shipment: updatedShipment
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};