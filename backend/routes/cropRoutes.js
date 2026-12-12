
const express = require("express");
const Crop = require("../models/Crop");
const Farm = require("../models/Farm");

const router = express.Router();

// Add Crop
router.post("/add", async (req, res) => {
    try {
        const {
            farmerId,
            farmId,
            farmerName,
            farmName,
            cropName,
            cultivatedArea,
            plantingDate,
            season
        } = req.body;

        if (!farmerId || !farmId || !farmerName ||
            !farmName || !cropName || !cultivatedArea ||
            !plantingDate || !season) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const farm = await Farm.findOne({
            _id: farmId,
            farmerId: farmerId
        });

        if (!farm) {
            return res.status(404).json({
                message: "Farm not found"
            });
        }

        const crop = new Crop({
            farmerId,
            farmId,
            farmerName,
            farmName,
            cropName,
            cultivatedArea,
            plantingDate,
            season
        });

        await crop.save();

        res.status(201).json({
            message: "Crop added successfully",
            crop
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add crop",
            error: error.message
        });
    }
});

// Get Farmer Crops
router.get("/:farmerId", async (req, res) => {
    try {
        const crops = await Crop.find({
            farmerId: req.params.farmerId
        });

        res.json(crops);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch crops",
            error: error.message
        });
    }
});

module.exports = router;
