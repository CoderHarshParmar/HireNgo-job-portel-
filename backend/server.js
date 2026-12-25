const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const jobRoutes = require("../backend/routes/JobRoutes");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobRoutes);

// Database Connection
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to HireNgo Backend API!");
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});