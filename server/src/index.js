import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDB } from "./config/db.js";
import { createApp } from "./app.js";
import { ensureSeedData } from "./services/store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = createApp();
const PORT = Number(process.env.PORT) || 5000;

const clientDist = path.resolve(__dirname, "../../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

async function start() {
  await connectDB();
  await ensureSeedData();
  app.listen(PORT, () => {
    console.log(`[server] FinShield API listening on http://localhost:${PORT}`);
  });
}

start();
