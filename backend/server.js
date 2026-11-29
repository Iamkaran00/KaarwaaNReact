
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const certificateRoutes = require("./routes/certificateRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "KaarwaaN Certificate API is running",
    database: mongoose.connection.name
  });
});

app.use("/api/certificates", certificateRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in .env file");
    }
await mongoose.connect(process.env.MONGODB_URI, {
  dbName: "karwaaN"
});

    console.log("MongoDB Connected Successfully");
    console.log("Database:", mongoose.connection.name);
    console.log(
      "Collection:",
      mongoose.connection.collection("certificates").collectionName
    );

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup error:", error.message);
    process.exit(1);
  }
}

startServer();
