const express = require("express");
const router = express.Router();
const Internship = require("../models/Internship");
const {
  escapeRegex,
  isValidObjectId,
  buildSdgFilter,
  formatValidationErrors,
} = require("../utils/queryHelpers");

// GET /api/internships — Search + Filter (credits, stipend, duration, type, sdg)
router.get("/", async (req, res) => {
  try {
    const { search, credits, stipend, duration, type, sdg, sdgMode } = req.query;
    const filter = {};

    // Search by title, organization, or location
    if (search && search.trim()) {
      const safe = escapeRegex(search.trim());
      filter.$or = [
        { title: { $regex: safe, $options: "i" } },
        { organization: { $regex: safe, $options: "i" } },
        { location: { $regex: safe, $options: "i" } },
      ];
    }

    // Academic credits filter
    if (credits === "with") {
      filter.credits = { $gt: 0 };
    } else if (credits === "without") {
      filter.credits = 0;
    }

    // Stipend filter
    if (stipend === "paid") {
      filter.stipend = { $gt: 0 };
    } else if (stipend === "unpaid") {
      filter.stipend = 0;
    } else if (stipend === "under5000") {
      filter.stipend = { $lt: 5000 };
    } else if (stipend === "above5000") {
      filter.stipend = { $gte: 5000 };
    }

    // Duration filter (months)
    if (duration === "short") {
      filter.duration = { $lte: 3 };
    } else if (duration === "medium") {
      filter.duration = { $gte: 4, $lte: 6 };
    } else if (duration === "long") {
      filter.duration = { $gt: 6 };
    }

    // Work mode / type filter
    if (type && type !== "all" && type !== "All") {
      filter.type = type;
    }

    // SDG filter
    const sdgFilter = buildSdgFilter(sdg, sdgMode);
    if (sdgFilter !== null) {
      filter.sdgs = sdgFilter;
    }

    const internships = await Internship.find(filter).sort({
      createdAt: -1,
      _id: -1,
    });

    res.status(200).json({
      success: true,
      total: internships.length,
      internships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/internships/:id
router.get("/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid internship ID",
      });
    }

    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found",
      });
    }

    res.status(200).json({
      success: true,
      internship,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/internships
router.post("/", async (req, res) => {
  try {
    const internship = await Internship.create(req.body);
    res.status(201).json({
      success: true,
      message: "Internship created successfully",
      internship,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatValidationErrors(error),
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
