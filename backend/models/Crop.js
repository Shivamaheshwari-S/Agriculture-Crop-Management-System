
const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({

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

    cultivatedArea: {
        type: Number,
        required: true
    },

    plantingDate: {
        type: Date,
        required: true
    },

    season: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Crop", cropSchema);
