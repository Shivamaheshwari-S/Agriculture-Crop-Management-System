
const express = require("express");
const bcrypt = require("bcryptjs");
const Farmer = require("../models/Farmer");

const router = express.Router();

// Farmer Registration
router.post("/register", async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            village,
            farmSize,
            password
        } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        const existingFarmer = await Farmer.findOne({ email });

        if (existingFarmer) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const farmer = new Farmer({
            name,
            email,
            phone,
            village,
            farmSize,
            password: hashedPassword
        });

        await farmer.save();

        res.status(201).json({
            message: "Farmer registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
});

// Farmer Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const farmer = await Farmer.findOne({ email });

        if (!farmer) {
            return res.status(404).json({
                message: "Farmer not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            farmer.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        res.json({
            message: "Login successful",
            farmer: {
                id: farmer._id,
                name: farmer.name,
                email: farmer.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
});

module.exports = router;
