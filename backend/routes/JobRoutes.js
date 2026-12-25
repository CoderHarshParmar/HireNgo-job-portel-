
const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// GET jobs with Search + Filtering + Pagination
router.get("/", async (req, res) => {
  try {
    const { city, cause, jobType, search } = req.query;

    // Pagination values
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(
      1,
      Math.min(100, parseInt(req.query.limit) || 2)
    );

    const skip = (page - 1) * limit;

    // Filter object
    const filter = {};

    // City filter
    if (city && city !== "All") {
      filter.city = city;
    }

    // Cause filter
    if (cause && cause !== "All") {
      filter.cause = cause;
    }

    // Job Type filter
    if (jobType && jobType !== "All") {
      filter.jobType = jobType;
    }

    // Search by Job Title or Organization
    if (search && search.trim()) {
      filter.$or = [
        {
          title: {
            $regex: search.trim(),
            $options: "i",
          },
        },
        {
          organization: {
            $regex: search.trim(),
            $options: "i",
          },
        },
      ];
    }

    // Count total matching jobs
    const totalJobs = await Job.countDocuments(filter);

    // Fetch jobs with pagination
    const jobs = await Job.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(totalJobs / limit);

    res.status(200).json({
      success: true,
      totalJobs,
      totalPages,
      currentPage: page,
      limit,
      jobs,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET single job by ID
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
