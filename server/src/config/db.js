import mongoose from "mongoose";

let pendingConnection;

/**
 * Connect to MongoDB using MONGODB_URI. Falls back gracefully to in-memory store
 * when no local/remote MongoDB instance is reachable so the demo remains runnable.
 */
export function connectDB() {
  if (isDbConnected()) return Promise.resolve(true);
  if (pendingConnection) return pendingConnection;
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/finshield";
  pendingConnection = mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 })
    .then(() => true)
    .catch(() => {
      console.warn("[db] MongoDB unavailable.");
      return false;
    })
    .finally(() => { pendingConnection = undefined; });
  return pendingConnection;
}

export function isDbConnected() {
  return mongoose.connection.readyState === 1;
}
