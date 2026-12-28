const express = require("express");
const router = express.Router();
const NGO = require("../models/NGO");
const {
  escapeRegex,
  isValidObjectId,
  buildSdgFilter,
  formatValidationErrors,
} = require("../utils/queryHelpers");

// GET /api/ngos — Search + Location + Category + SDG filtering (?sdg=4 or ?sdg=4,5&sdgMode=all)
router.get("/", async (req, res) => {
  try {
    const { search, location, category, sdg, sdgMode } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const safe = escapeRegex(search.trim());
      filter.$or = [
        { name: { $regex: safe, $options: "i" } },
        { description: { $regex: safe, $options: "i" } },
        { category: { $regex: safe, $options: "i" } },
      ];
    }

    if (location && location !== "All" && location !== "All Locations") {
      filter.location = location;
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    const sdgFilter = buildSdgFilter(sdg, sdgMode);
    if (sdgFilter !== null) {
      filter.sdgs = sdgFilter;
    }

    const ngos = await NGO.find(filter).sort({ createdAt: -1, _id: -1 });
    const locations = await NGO.distinct("location");

    res.status(200).json({
      success: true,
      total: ngos.length,
      locations: locations.sort(),
      ngos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/ngos/:id
router.get("/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid NGO ID",
      });
    }

    const ngo = await NGO.findById(req.params.id);
    if (!ngo) {
      return res.status(404).json({
        success: false,
        message: "NGO not found",
      });
    }

    res.status(200).json({
      success: true,
      ngo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/ngos
router.post("/", async (req, res) => {
  try {
    const ngo = await NGO.create(req.body);
    res.status(201).json({
      success: true,
      message: "NGO created successfully",
      ngo,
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
