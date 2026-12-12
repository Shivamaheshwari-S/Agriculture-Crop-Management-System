
const mongoose = require("mongoose");

const diseaseSchema = new mongoose.Schema({

    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farmer",
        required: true
    },

    farmId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farm",
        required: true
    },

    cropId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Crop",
        required: true
    },

    farmerName: {
        type: String,
        required: true
    },

    farmName: {
        type: String,
        required: true
    },

    cropName: {
        type: String,
        required: true
    },

    diseaseName: {
        type: String,
        required: true
    },

    symptoms: {
        type: String,
        required: true
    },

    treatment: {
        type: String,
        required: true
    },

    detectionDate: {
        type: Date,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Disease", diseaseSchema);
