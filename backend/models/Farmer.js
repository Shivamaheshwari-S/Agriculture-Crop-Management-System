
const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    phone: {
        type: String
    },

    village: {
        type: String
    },

    farmSize: {
        type: Number
    },

    password: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.models.Farmer ||
    mongoose.model("Farmer", farmerSchema);
