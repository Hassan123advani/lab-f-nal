import cors from "cors";
import express from "express";
import helmet from "helmet";
import { checkDb } from "./db.js";

const PORT = Number(process.env.PORT) || 5000;

// Comma-separated list of browser origins allowed to call this API.
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => res.json({ service: "backend", health: "/api/health" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", uptime: process.uptime() }));

// Separate from /api/health so a database outage doesn't make Render restart the API.
app.get("/api/status", async (_req, res) => {
  res.json({ backend: "connected", database: await checkDb() });
});

app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// Express identifies error handlers by their four arguments.
app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? "Internal server error" : err.message });
});

app.listen(PORT, "0.0.0.0", () => console.log(`API listening on ${PORT}`));
