
const express = require("express");
const router = express.Router();

const Disease = require("../models/Disease");
const Crop = require("../models/Crop");

router.post("/add", async (req, res) => {
    try {
        const {
            farmerId,
            farmId,
            cropId,
            farmerName,
            farmName,
            cropName,
            diseaseName,
            symptoms,
            treatment,
            detectionDate
        } = req.body;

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

        const disease = new Disease({
            farmerId,
            farmId,
            cropId,
            farmerName,
            farmName,
            cropName,
            diseaseName,
            symptoms,
            treatment,
            detectionDate
        });

        await disease.save();

        res.status(201).json({
            message: "Disease record saved successfully",
            disease
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get("/:farmerId", async (req, res) => {
    try {
        const diseases = await Disease.find({
            farmerId: req.params.farmerId
        }).sort({ createdAt: -1 });

        res.json(diseases);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
