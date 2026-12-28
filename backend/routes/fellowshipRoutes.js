const express = require("express");
const router = express.Router();
const Fellowship = require("../models/Fellowship");
const {
  escapeRegex,
  isValidObjectId,
  buildSdgFilter,
  formatValidationErrors,
} = require("../utils/queryHelpers");

// GET /api/fellowships — Search + Category + SDG filtering
router.get("/", async (req, res) => {
  try {
    const { search, category, sdg, sdgMode } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const safe = escapeRegex(search.trim());
      filter.$or = [
        { title: { $regex: safe, $options: "i" } },
        { organization: { $regex: safe, $options: "i" } },
        { location: { $regex: safe, $options: "i" } },
      ];
    }

    if (category && category !== "All" && category !== "All Categories") {
      filter.category = category;
    }

    const sdgFilter = buildSdgFilter(sdg, sdgMode);
    if (sdgFilter !== null) {
      filter.sdgs = sdgFilter;
    }

    const fellowships = await Fellowship.find(filter).sort({
      createdAt: -1,
      _id: -1,
    });

    res.status(200).json({
      success: true,
      total: fellowships.length,
      fellowships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/fellowships/:id
router.get("/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid fellowship ID",
      });
    }

    const fellowship = await Fellowship.findById(req.params.id);
    if (!fellowship) {
      return res.status(404).json({
        success: false,
        message: "Fellowship not found",
      });
    }

    res.status(200).json({
      success: true,
      fellowship,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/fellowships
router.post("/", async (req, res) => {
  try {
    const fellowship = await Fellowship.create(req.body);
    res.status(201).json({
      success: true,
      message: "Fellowship created successfully",
      fellowship,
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
