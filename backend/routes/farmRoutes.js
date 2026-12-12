
const express = require("express");
const Farm = require("../models/Farm");

const router = express.Router();

// Add new farm
router.post("/add", async (req, res) => {
    try {
        const {
            farmerId,
            farmName,
            farmerName,
            location,
            farmSize,
            soilType
        } = req.body;

        if (!farmerId || !farmName || !farmerName ||
            !location || !farmSize || !soilType) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const farm = new Farm({
            farmerId,
            farmName,
            farmerName,
            location,
            farmSize,
            soilType
        });

        await farm.save();

        res.status(201).json({
            message: "Farm added successfully",
            farm
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add farm",
            error: error.message
        });
    }
});

// Get farms belonging to a farmer
router.get("/:farmerId", async (req, res) => {
    try {
        const farms = await Farm.find({
            farmerId: req.params.farmerId
        });

        res.json(farms);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch farms",
            error: error.message
        });
    }
});

module.exports = router;
