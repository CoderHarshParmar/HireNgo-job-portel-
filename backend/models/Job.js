const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    organization: {
      type: String,
      required: true,
    },
    city: String,
    cause: String,
    jobType: String,
    salary: String,
    description: String,
    responsibilities: [String],
    requirements: [String],
    about: String,
    website: String,
    applyLink: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);