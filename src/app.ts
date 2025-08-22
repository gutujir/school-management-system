import express from "express";
import dotenv from "dotenv";

// Create an Express application
const app = express();

// Load environment variables from .env file
dotenv.config();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Routes
// app.use("/api", mainRouter);

// Health Check Endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is healthy" });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
