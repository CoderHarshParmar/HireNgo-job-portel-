const mongoose = require("mongoose");

const fellowshipSchema = new mongoose.Schema(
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
    duration: {
      type: String,
      required: [true, "Duration is required"],
      trim: true,
    },
    stipend: {
      type: String,
      required: [true, "Stipend / financial support is required"],
      trim: true,
    },
    eligibility: {
      type: String,
      required: [true, "Eligibility is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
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

module.exports = mongoose.model("Fellowship", fellowshipSchema);
