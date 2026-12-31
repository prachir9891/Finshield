import mongoose from "mongoose";

let connected = false;

/**
 * Connect to MongoDB using MONGODB_URI. Falls back gracefully to in-memory store
 * when no local/remote MongoDB instance is reachable so the demo remains runnable.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/finshield";
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    connected = true;
    console.log(`[db] Connected to MongoDB (${uri})`);
  } catch (err) {
    connected = false;
    console.warn(`[db] MongoDB unavailable (${err.message}). Using in-memory store.`);
  }
  return connected;
}

export function isDbConnected() {
  return connected && mongoose.connection.readyState === 1;
}
