import type { IncomingMessage, ServerResponse } from "http";

export interface ApiRequest extends IncomingMessage {
  method?: string;
  url?: string;
  body?: unknown;
}

export interface ApiResponse extends ServerResponse {
  status?: (code: number) => ApiResponse;
  json?: (payload: unknown) => void;
}

const MAX_BODY_BYTES = 64 * 1024;

export function sendJson(res: ApiResponse, statusCode: number, payload: unknown): void {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (typeof res.status === "function" && typeof res.json === "function") {
    const response = res.status(statusCode);
    if (typeof response.json === "function") {
      response.json(payload);
      return;
    }
  }

  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

export async function readJsonBody(req: ApiRequest): Promise<Record<string, unknown>> {
  // Vercel's Node runtime pre-parses application/json into req.body when present.
  if (req.body !== undefined) {
    if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
      return req.body as Record<string, unknown>;
    }
    if (typeof req.body === "string") {
      if (Buffer.byteLength(req.body, "utf8") > MAX_BODY_BYTES) {
        const err = new Error("Request body is too large.") as Error & { status?: number; code?: string };
        err.status = 413;
        err.code = "PAYLOAD_TOO_LARGE";
        throw err;
      }
      return parseJsonObject(req.body);
    }
    if (Buffer.isBuffer(req.body)) {
      if (req.body.length > MAX_BODY_BYTES) {
        const err = new Error("Request body is too large.") as Error & { status?: number; code?: string };
        err.status = 413;
        err.code = "PAYLOAD_TOO_LARGE";
        throw err;
      }
      return parseJsonObject(req.body.toString("utf8"));
    }
  }

  // Fallback stream reader for raw Node HTTP / Vite dev middleware.
  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buffer.length;
    if (totalBytes > MAX_BODY_BYTES) {
      const err = new Error("Request body is too large.") as Error & { status?: number; code?: string };
      err.status = 413;
      err.code = "PAYLOAD_TOO_LARGE";
      throw err;
    }
    chunks.push(buffer);
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) {
    const err = new Error("Invalid request payload.") as Error & { status?: number; code?: string };
    err.status = 400;
    err.code = "INVALID_PAYLOAD";
    throw err;
  }

  return parseJsonObject(raw);
}

function parseJsonObject(raw: string): Record<string, unknown> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    const err = new Error("Invalid JSON payload.") as Error & { status?: number; code?: string };
    err.status = 400;
    err.code = "INVALID_PAYLOAD";
    throw err;
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    const err = new Error("Invalid request payload.") as Error & { status?: number; code?: string };
    err.status = 400;
    err.code = "INVALID_PAYLOAD";
    throw err;
  }

  return parsed as Record<string, unknown>;
}

export function enforceMethod(
  req: ApiRequest,
  res: ApiResponse,
  allowedMethod: "GET" | "POST"
): boolean {
  if (req.method !== allowedMethod) {
    res.setHeader("Allow", allowedMethod);
    sendJson(res, 405, {
      error: `Method ${req.method || "UNKNOWN"} not allowed. Use ${allowedMethod}.`,
      code: "METHOD_NOT_ALLOWED",
    });
    return false;
  }
  return true;
}
