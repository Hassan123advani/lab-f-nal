/**
 * MongoDB (Mongoose) connector.
 *
 * Usage:
 *   import { connectMongo } from "@/lib/mongodb";
 *   await connectMongo();
 *
 * Caches the connection on `globalThis` so hot-reload in dev and repeated
 * serverless invocations don't open a new connection every time.
 */
import mongoose from "mongoose";
import { env, requireEnv } from "@/config/env";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var _mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global._mongooseCache ?? { conn: null, promise: null };
global._mongooseCache = cached;

export async function connectMongo(): Promise<typeof mongoose> {
  requireEnv(["MONGODB_URI"]);

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(env.MONGODB_URI as string, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
