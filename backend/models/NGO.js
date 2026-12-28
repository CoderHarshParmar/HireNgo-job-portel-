const mongoose = require("mongoose");

const ngoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "NGO name is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String,
      trim: true,
      default: "Social Impact",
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
    description: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
    },
    about: {
      type: String,
      trim: true,
      default: "",
    },
    mission: {
      type: String,
      trim: true,
      default: "",
    },
    vision: {
      type: String,
      trim: true,
      default: "",
    },
    programs: {
      type: [String],
      default: [],
    },
    website: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NGO", ngoSchema);
