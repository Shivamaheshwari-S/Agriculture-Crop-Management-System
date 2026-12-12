
const express = require("express");
const Fertilizer = require("../models/Fertilizer");
const Crop = require("../models/Crop");

const router = express.Router();

// Add Fertilizer Details
router.post("/add", async (req, res) => {
    try {
        const {
            farmerId,
            farmId,
            cropId,
            farmerName,
            farmName,
            cropName,
            fertilizerType,
            quantity,
            applicationDate
        } = req.body;

        if (!farmerId || !farmId || !cropId ||
            !farmerName || !farmName || !cropName ||
            !fertilizerType || !quantity || !applicationDate) {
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

        const fertilizer = new Fertilizer({
            farmerId,
            farmId,
            cropId,
            farmerName,
            farmName,
            cropName,
            fertilizerType,
            quantity,
            applicationDate
        });

        await fertilizer.save();

        res.status(201).json({
            message: "Fertilizer details saved successfully",
            fertilizer
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to save fertilizer details",
            error: error.message
        });
    }
});

// Get Farmer Fertilizer Records
router.get("/:farmerId", async (req, res) => {
    try {
        const records = await Fertilizer.find({
            farmerId: req.params.farmerId
        });

        res.json(records);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch fertilizer records",
            error: error.message
        });
    }
});

module.exports = router;
