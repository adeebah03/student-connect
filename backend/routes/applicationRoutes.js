const express = require("express");
const Application = require("../models/Application");

const router = express.Router();

/* Apply for job */
router.post("/apply", async (req, res) => {
    try {
        const application = new Application(req.body);
        await application.save();

        res.status(201).json({
            message: "Applied successfully",
            application
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

/* View all applications */
router.get("/all", async (req, res) => {
    try {
        const applications = await Application.find();

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
router.get("/student/:email", async (req, res) => {
    try {
        const applications = await Application.find({
            studentEmail: req.params.email
        });

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});