const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
    res.send("Job route working");
});

// Create job
router.post("/create", async (req, res) => {
    try {
        const job = new Job(req.body);
        await job.save();

        res.status(201).json({
            message: "Job created successfully",
            job
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get all jobs
router.get("/all", async (req, res) => {
    try {
        const jobs = await Job.find();
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get jobs by city
router.get("/city/:city", async (req, res) => {
    try {
        const jobs = await Job.find({
            city: req.params.city
        });

        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;