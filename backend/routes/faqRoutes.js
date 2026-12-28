const express = require("express");
const router = express.Router();
const FAQ = require("../models/FAQ");
const {
  escapeRegex,
  isValidObjectId,
  formatValidationErrors,
} = require("../utils/queryHelpers");

// GET /api/faqs — Search + Category filtering
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const safe = escapeRegex(search.trim());
      filter.$or = [
        { question: { $regex: safe, $options: "i" } },
        { answer: { $regex: safe, $options: "i" } },
      ];
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    const faqs = await FAQ.find(filter).sort({ order: 1, createdAt: 1 });
    const categories = await FAQ.distinct("category");

    res.status(200).json({
      success: true,
      total: faqs.length,
      categories,
      faqs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/faqs/:id
router.get("/:id", async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid FAQ ID",
      });
    }

    const faq = await FAQ.findById(req.params.id);
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not found",
      });
    }

    res.status(200).json({
      success: true,
      faq,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/faqs
router.post("/", async (req, res) => {
  try {
    const faq = await FAQ.create(req.body);
    res.status(201).json({
      success: true,
      message: "FAQ created successfully",
      faq,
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
