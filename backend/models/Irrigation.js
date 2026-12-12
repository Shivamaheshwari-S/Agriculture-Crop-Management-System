
const mongoose = require("mongoose");

const irrigationSchema = new mongoose.Schema({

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

    irrigationMethod: {
        type: String,
        required: true
    },

    irrigationDate: {
        type: Date,
        required: true
    },

    waterQuantity: {
        type: Number,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Irrigation", irrigationSchema);
