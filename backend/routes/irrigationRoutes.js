
const express = require("express");
const Irrigation = require("../models/Irrigation");
const Crop = require("../models/Crop");

const router = express.Router();

// Add Irrigation Details
router.post("/add", async (req, res) => {
    try {
        const {
            farmerId,
            farmId,
            cropId,
            farmerName,
            farmName,
            cropName,
            irrigationMethod,
            irrigationDate,
            waterQuantity
        } = req.body;

        if (!farmerId || !farmId || !cropId ||
            !farmerName || !farmName || !cropName ||
            !irrigationMethod || !irrigationDate ||
            !waterQuantity) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const crop = await Crop.findOne({
            _id: cropId,
            farmerId: farmerId,
            farmId: farmId
        });

        if (!crop) {
            return res.status(404).json({
                message: "Crop not found"
            });
        }

        const irrigation = new Irrigation({
            farmerId,
            farmId,
            cropId,
            farmerName,
            farmName,
            cropName,
            irrigationMethod,
            irrigationDate,
            waterQuantity
        });

        await irrigation.save();

        res.status(201).json({
            message: "Irrigation details saved successfully",
            irrigation
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to save irrigation details",
            error: error.message
        });
    }
});

// Get Farmer Irrigation Records
router.get("/:farmerId", async (req, res) => {
    try {
        const records = await Irrigation.find({
            farmerId: req.params.farmerId
        });

        res.json(records);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch irrigation records",
            error: error.message
        });
    }
});

module.exports = router;
