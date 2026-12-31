import { timingSafeEqual } from "node:crypto";
import { Router } from "express";
import { isDbConnected } from "../config/db.js";
import {
  createInquiry,
  listFaqs,
  listInquiries,
  listPlans,
  listPosts
} from "../services/store.js";

function canReadInquiries(req) {
  const token = process.env.INQUIRY_ADMIN_TOKEN;
  if (!token) return false;
  const expected = Buffer.from(`Bearer ${token}`);
  const provided = Buffer.from(req.get("authorization") || "");
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

export function createApiRouter({ serverless }) {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.json({
      ok: true,
      service: "finshield-api",
      database: isDbConnected() ? "mongodb" : serverless ? "unavailable" : "memory-fallback"
    });
  });

  router.get("/plans", async (_req, res, next) => {
    try {
      res.json({ data: await listPlans() });
    } catch (err) {
      next(err);
    }
  });

  router.get("/faqs", async (_req, res, next) => {
    try {
      res.json({ data: await listFaqs() });
    } catch (err) {
      next(err);
    }
  });

  router.get("/posts", async (_req, res, next) => {
    try {
      res.json({ data: await listPosts() });
    } catch (err) {
      next(err);
    }
  });

  router.get("/inquiries", async (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    if (serverless && !canReadInquiries(req)) {
      return res.status(401).json({ error: "Authorization required." });
    }
    if (serverless && !isDbConnected()) {
      return res.status(503).json({ error: "Inquiry storage unavailable." });
    }
    try {
      res.json({ data: await listInquiries() });
    } catch (err) {
      next(err);
    }
  });

  router.post("/inquiries", async (req, res, next) => {
    try {
      const { name, phone, product } = req.body || {};
      if (![name, phone, product].every((value) => typeof value === "string" && value.trim())) {
        return res.status(400).json({ error: "Name, phone number, and product selection are required." });
      }
      const created = await createInquiry(req.body, { requireDatabase: serverless });
      if (!created) {
        return res.status(503).json({ error: "Unable to save your request. Please call +91 88826 53043." });
      }
      res.status(201).json({ data: created, message: "Request received. Our team will reach out shortly." });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
