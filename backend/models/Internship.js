const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    organization: {
      type: String,
      required: [true, "Organization is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    stipend: {
      type: Number,
      default: 0,
      min: [0, "Stipend cannot be negative"],
    },
    duration: {
      type: Number,
      required: [true, "Duration (in months) is required"],
      min: [1, "Duration must be at least 1 month"],
    },
    credits: {
      type: Number,
      default: 0,
      min: [0, "Credits cannot be negative"],
    },
    type: {
      type: String,
      enum: ["Remote", "On-site", "Hybrid"],
      default: "On-site",
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    sdgs: {
      type: [Number],
      default: [],
      validate: {
        validator: (arr) =>
          arr.every((n) => Number.isInteger(n) && n >= 1 && n <= 17),
        message: "Each SDG must be an integer between 1 and 17",
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Internship", internshipSchema);
