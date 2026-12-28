const mongoose = require("mongoose");

const escapeRegex = (text) =>
  String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * Parses ?sdg=4 or ?sdg=4,13 into a MongoDB filter condition.
 * Supports optional ?sdgMode=all ($all) vs default any ($in).
 */
const buildSdgFilter = (sdgParam, sdgMode = "any") => {
  if (!sdgParam || sdgParam === "All" || sdgParam === "All SDGs") {
    return null;
  }

  const values = String(sdgParam)
    .split(",")
    .map((v) => Number(v.trim()))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 17);

  if (values.length === 0) {
    return null;
  }

  if (values.length === 1) {
    return values[0];
  }

  return sdgMode === "all" ? { $all: values } : { $in: values };
};

/**
 * Converts a Mongoose ValidationError into a { field: message } object.
 */
const formatValidationErrors = (error) => {
  const errors = {};
  if (error?.name === "ValidationError" && error.errors) {
    for (const [field, detail] of Object.entries(error.errors)) {
      errors[field] = detail.message;
    }
  }
  return errors;
};

module.exports = {
  escapeRegex,
  isValidObjectId,
  buildSdgFilter,
  formatValidationErrors,
};
