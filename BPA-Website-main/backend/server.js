// This is the backend REST API //
// Rest API ensures:
// Frontend can interact with the backend securely
// Users, skills, and sessions are stored in a actual database
// It can actually handle user accounts, sessions, and all app data


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

mongoose.connect(process.env.DB_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));


dotenv.config(); // Loads the enviornment from the .env file. Stores sensitive or configuration data your app needs to run

const app = express();

// This is the Middleware //
app.use(cors());
app.use(express.json()); // Allows understanding of JSON in requests

// Test Route //
app.get("/", (req, res) => {
    res.json({ message: "SkillSwap API is running..."});
});

// Server Start //
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
