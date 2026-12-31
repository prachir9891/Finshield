import { isDbConnected } from "../config/db.js";
import { Faq } from "../models/Faq.js";
import { Inquiry } from "../models/Inquiry.js";
import { Plan } from "../models/Plan.js";
import { Post } from "../models/Post.js";
import { seedFaqs, seedPlans, seedPosts } from "../data/seedData.js";

const memory = {
  plans: seedPlans.map((item) => ({ ...item, _id: makeId("plan") })),
  faqs: seedFaqs.map((item) => ({ ...item, _id: makeId("faq") })),
  posts: seedPosts.map((item) => ({ ...item, _id: makeId("post") })),
  inquiries: []
};

function makeId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Seed the standalone server's database once at startup.
 */
export async function ensureSeedData() {
  if (isDbConnected()) {
    if ((await Plan.countDocuments()) === 0) await Plan.insertMany(seedPlans);
    if ((await Faq.countDocuments()) === 0) await Faq.insertMany(seedFaqs);
    if ((await Post.countDocuments()) === 0) await Post.insertMany(seedPosts);
  }
}

export async function listPlans() {
  if (isDbConnected()) {
    const plans = await Plan.find().sort({ order: 1 }).lean();
    if (plans.length) return plans;
  }
  return [...memory.plans].sort((a, b) => a.order - b.order);
}

export async function listFaqs() {
  if (isDbConnected()) {
    const faqs = await Faq.find().sort({ order: 1 }).lean();
    if (faqs.length) return faqs;
  }
  return [...memory.faqs].sort((a, b) => a.order - b.order);
}

export async function listPosts() {
  if (isDbConnected()) {
    const posts = await Post.find().lean();
    if (posts.length) return posts;
  }
  return [...memory.posts];
}

export async function listInquiries() {
  if (isDbConnected()) return Inquiry.find().sort({ createdAt: -1 }).limit(50).lean();
  return [...memory.inquiries];
}

export async function createInquiry(payload, { requireDatabase = false } = {}) {
  const doc = {
    name: payload.name,
    business: payload.business || "",
    phone: payload.phone,
    product: payload.product,
    monthlyVolume: payload.monthlyVolume || "50-200 keys",
    message: payload.message || ""
  };

  if (isDbConnected()) {
    const created = await Inquiry.create(doc);
    return created.toObject();
  }
  if (requireDatabase) return null;
  const memDoc = { ...doc, _id: makeId("inq"), createdAt: new Date().toISOString() };
  memory.inquiries.unshift(memDoc);
  return memDoc;
}
