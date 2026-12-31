import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import { createApiRouter } from "./routes/api.js";

export function createApp({ serverless = false } = {}) {
  const app = express();
  if (!serverless || process.env.CLIENT_ORIGIN) {
    app.use(cors({
      origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",") : true
    }));
  }
  app.use(express.json());

  if (serverless) {
    // Reuse the connection across requests in the same Vercel function instance.
    app.use("/api", (_req, _res, next) => {
      if (!process.env.MONGODB_URI) return next();
      connectDB().then(() => next(), next);
    });
  }

  app.use("/api", createApiRouter({ serverless }));
  app.use("/api", (_req, res) => res.status(404).json({ error: "API route not found." }));
  app.use((err, _req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Invalid JSON." });
    }
    console.error("[api error]", err.name);
    res.status(500).json({ error: "Internal server error" });
  });
  return app;
}
