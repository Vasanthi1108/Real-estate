const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { MongoMemoryServer } = require("mongodb-memory-server");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log("MongoDB Connected (In-Memory)");
  } catch (err) {
    console.error(err);
  }
};
connectDB();

// Routes
const propertyRoutes = require("./routes/propertyRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/api/properties", propertyRoutes);
app.use("/api/users", userRoutes);

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});