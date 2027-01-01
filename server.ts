import "dotenv/config";
import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import {
  generateGiftRecommendations,
  generateGiftMessage,
  type GiftProfileInput,
  type GiftMessageInput,
} from "./server/gemini.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "64kb" }));

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeStringArray(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((s) => s.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "tohfaa" });
});

app.post("/api/gifts/recommend", async (req: Request, res: Response) => {
  try {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== "object") {
      res.status(400).json({ error: "Invalid request payload.", code: "INVALID_PAYLOAD" });
      return;
    }

    const relationship = sanitizeString(body.relationship, 60);
    const occasion = sanitizeString(body.occasion, 80);
    const budgetRange = sanitizeString(body.budgetRange, 60) || "PKR 2,500–5,000";

    if (!relationship) {
      res.status(400).json({
        error: "Please select the recipient's relationship to you.",
        code: "VALIDATION_ERROR",
      });
      return;
    }
    if (!occasion) {
      res.status(400).json({
        error: "Please select an occasion for this gift.",
        code: "VALIDATION_ERROR",
      });
      return;
    }

    let age: number | null = null;
    if (body.age !== undefined && body.age !== null && body.age !== "") {
      const parsedAge = Number(body.age);
      if (!Number.isFinite(parsedAge) || parsedAge < 1 || parsedAge > 120) {
        res.status(400).json({
          error: "Please enter a valid age between 1 and 120.",
          code: "VALIDATION_ERROR",
        });
        return;
      }
      age = Math.round(parsedAge);
    }

    let customBudgetPkr: number | null = null;
    if (
      body.customBudgetPkr !== undefined &&
      body.customBudgetPkr !== null &&
      body.customBudgetPkr !== ""
    ) {
      const parsedBudget = Number(body.customBudgetPkr);
      if (!Number.isFinite(parsedBudget) || parsedBudget < 200 || parsedBudget > 10_000_000) {
        res.status(400).json({
          error: "Custom budget must be between PKR 200 and PKR 10,000,000.",
          code: "VALIDATION_ERROR",
        });
        return;
      }
      customBudgetPkr = Math.round(parsedBudget);
    }

    const profile: GiftProfileInput = {
      recipientName: sanitizeString(body.recipientName, 80) || undefined,
      age,
      gender: sanitizeString(body.gender, 40) || undefined,
      relationship,
      occasion,
      interests: sanitizeStringArray(body.interests, 20, 50),
      personalities: sanitizeStringArray(body.personalities, 12, 60),
      notes: sanitizeString(body.notes, 800) || undefined,
      budgetRange,
      customBudgetPkr,
      preferences: sanitizeStringArray(body.preferences, 12, 50),
      refinement: sanitizeString(body.refinement, 120) || undefined,
      excludeNames: sanitizeStringArray(body.excludeNames, 40, 120),
    };

    const result = await generateGiftRecommendations(profile);
    res.json(result);
  } catch (err) {
    const typedErr = err as Error & { status?: number; code?: string; retryable?: boolean };
    const status = typedErr.status && typedErr.status >= 400 && typedErr.status < 600 ? typedErr.status : 502;
    console.error("[/api/gifts/recommend]", typedErr.code || "ERROR", typedErr.message);
    res.status(status).json({
      error: typedErr.message || "Unable to generate gift ideas right now. Please try again.",
      code: typedErr.code || "RECOMMEND_FAILED",
      retryable: typedErr.retryable ?? true,
    });
  }
});

app.post("/api/gifts/message", async (req: Request, res: Response) => {
  try {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== "object") {
      res.status(400).json({ error: "Invalid request payload.", code: "INVALID_PAYLOAD" });
      return;
    }

    const relationship = sanitizeString(body.relationship, 60);
    const occasion = sanitizeString(body.occasion, 80);
    const tone = sanitizeString(body.tone, 60);

    if (!relationship || !occasion || !tone) {
      res.status(400).json({
        error: "Please select a relationship, occasion, and tone to craft your message.",
        code: "VALIDATION_ERROR",
      });
      return;
    }

    const input: GiftMessageInput = {
      recipientName: sanitizeString(body.recipientName, 80) || undefined,
      relationship,
      occasion,
      tone,
      personalDetails: sanitizeString(body.personalDetails, 800) || undefined,
      giftName: sanitizeString(body.giftName, 140) || undefined,
      previousMessages: sanitizeStringArray(body.previousMessages, 5, 1000),
    };

    const result = await generateGiftMessage(input);
    res.json(result);
  } catch (err) {
    const typedErr = err as Error & { status?: number; code?: string; retryable?: boolean };
    const status = typedErr.status && typedErr.status >= 400 && typedErr.status < 600 ? typedErr.status : 502;
    console.error("[/api/gifts/message]", typedErr.code || "ERROR", typedErr.message);
    res.status(status).json({
      error: typedErr.message || "Unable to craft your message right now. Please try again.",
      code: typedErr.code || "MESSAGE_FAILED",
      retryable: typedErr.retryable ?? true,
    });
  }
});

// Unknown /api routes return JSON 404
app.use("/api/*", (_req: Request, res: Response) => {
  res.status(404).json({ error: "API endpoint not found.", code: "NOT_FOUND" });
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    } else {
      console.warn("dist directory not found. Run npm run build first.");
    }
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Tohfaa server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
