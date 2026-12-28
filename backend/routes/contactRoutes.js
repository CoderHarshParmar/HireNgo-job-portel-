const express = require("express");
const router = express.Router();
const ContactMessage = require("../models/ContactMessage");
const { formatValidationErrors } = require("../utils/queryHelpers");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContactInput = (body = {}) => {
  const errors = {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name) {
    errors.name = "Please enter your name";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (name.length > 100) {
    errors.name = "Name must be at most 100 characters";
  }

  if (!email) {
    errors.email = "Please enter your email";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email";
  }

  if (!subject) {
    errors.subject = "Please enter a subject";
  } else if (subject.length < 2) {
    errors.subject = "Subject must be at least 2 characters";
  } else if (subject.length > 200) {
    errors.subject = "Subject must be at most 200 characters";
  }

  if (!message) {
    errors.message = "Please enter your message";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters";
  } else if (message.length > 2000) {
    errors.message = "Message must be at most 2000 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleanData: { name, email, subject, message },
  };
};

// POST /api/contact — Validate & save contact form message to MongoDB
router.post("/", async (req, res) => {
  try {
    const { isValid, errors, cleanData } = validateContactInput(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Please fix the highlighted fields.",
        errors,
      });
    }

    const savedMessage = await ContactMessage.create(cleanData);

    res.status(201).json({
      success: true,
      message: "Thank you! Your message has been submitted successfully.",
      data: savedMessage,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please fix the highlighted fields.",
        errors: formatValidationErrors(error),
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET /api/contact — Retrieve saved contact messages (newest first)
router.get("/", async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({
      createdAt: -1,
      _id: -1,
    });

    res.status(200).json({
      success: true,
      total: messages.length,
      messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
