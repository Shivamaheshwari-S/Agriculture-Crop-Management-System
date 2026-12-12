
const mongoose = require("mongoose");

const farmSchema = new mongoose.Schema({
    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Farmer",
        required: true
    },

    farmName: {
        type: String,
        required: true
    },

    farmerName: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    farmSize: {
        type: Number,
        required: true
    },

    soilType: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.models.Farm ||
    mongoose.model("Farm", farmSchema);
