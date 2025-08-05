const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const chatRoutes = require("./routes/chat");
const testRoutes = require("./routes/test");

const app = express();
const PORT = process.env.PORT || 8080;

// Setup CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : ["http://localhost:5173"];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "DELETE"],
  credentials: true,
}));

// Middleware
app.use(express.json());

// Routes
app.use("/api", chatRoutes);
app.use("/api", testRoutes);

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    // Start server *after* DB connection
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
};

// Kick off DB connection
connectDB();

// Basic error handler (optional)
app.use((err, req, res, next) => {
  console.error("❌ Uncaught error:", err.stack);
  res.status(500).json({ error: "Something went wrong" });
});



