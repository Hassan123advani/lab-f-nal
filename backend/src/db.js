import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const client = uri ? new MongoClient(uri, { serverSelectionTimeoutMS: 8000 }) : null;

/** Database handle for route handlers. The driver connects on first use. */
export function getDb() {
  if (!client) throw new Error("MONGODB_URI is not set");
  return client.db();
}

/** @returns {Promise<"connected" | "not_configured" | "error">} */
export async function checkDb() {
  if (!client) return "not_configured";
  try {
    await getDb().command({ ping: 1 });
    return "connected";
  } catch (err) {
    console.error("MongoDB check failed:", err.name, err.codeName ?? "");
    return "error";
  }
}
