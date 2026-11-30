
import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// Security and middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to StartupHub API",
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "StartupHub backend is running",
  });
});

export default app;
