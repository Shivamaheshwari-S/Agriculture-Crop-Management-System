
const mongoose = require("mongoose");

const fertilizerSchema = new mongoose.Schema({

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

    fertilizerType: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    applicationDate: {
        type: Date,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Fertilizer", fertilizerSchema);
