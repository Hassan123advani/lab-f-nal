/**
 * Cloudinary connector (image/video upload & transformation), server-only.
 */
import { v2 as cloudinary } from "cloudinary";
import { env, requireEnv } from "@/config/env";

let configured = false;

export function getCloudinary() {
  requireEnv(["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"]);
  if (!configured) {
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    configured = true;
  }
  return cloudinary;
}
