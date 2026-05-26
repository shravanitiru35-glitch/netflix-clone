import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
connectDB();

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import historyRoutes from "./routes/history.routes.js";
import trendingRoutes from "./routes/trending.routes.js";

const app = express();

// 🔥 Middleware
app.use(cors());
app.use(express.json());

// 🧭 Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/trending", trendingRoutes);

// 🧪 Health check
app.get("/", (req, res) => {
  res.send("Netflix Backend API is running 🚀");
});

export default app;