const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const jobRoutes = require("./routes/JobRoutes");
const internshipRoutes = require("./routes/internshipRoutes");
const fellowshipRoutes = require("./routes/fellowshipRoutes");
const ngoRoutes = require("./routes/ngoRoutes");
const faqRoutes = require("./routes/faqRoutes");
const contactRoutes = require("./routes/contactRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/fellowships", fellowshipRoutes);
app.use("/api/ngos", ngoRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/contact", contactRoutes);

// Health / Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to HireNgo Backend API!",
    endpoints: [
      "/api/jobs",
      "/api/internships",
      "/api/fellowships",
      "/api/ngos",
      "/api/faqs",
      "/api/contact",
    ],
  });
});

// 404 handler for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.originalUrl}`,
  });
});

// Database Connection & Server Start
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
