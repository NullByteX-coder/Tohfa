import { generateGiftRecommendations } from "../_lib/gemini.js";
import { enforceMethod, readJsonBody, sendJson, type ApiRequest, type ApiResponse } from "../_lib/http.js";
import { validateRecommendBody } from "../_lib/validation.js";

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (!enforceMethod(req, res, "POST")) return;

  try {
    const body = await readJsonBody(req);
    const validated = validateRecommendBody(body);

    if (!validated.ok) {
      sendJson(res, 400, { error: validated.error, code: validated.code });
      return;
    }

    const result = await generateGiftRecommendations(validated.data);
    sendJson(res, 200, result);
  } catch (err) {
    const typedErr = err as Error & { status?: number; code?: string; retryable?: boolean };
    const status =
      typedErr.status && typedErr.status >= 400 && typedErr.status < 600
        ? typedErr.status
        : 502;
    console.error("[/api/gifts/recommend]", typedErr.code || "ERROR", typedErr.message);
    sendJson(res, status, {
      error: typedErr.message || "Unable to generate gift ideas right now. Please try again.",
      code: typedErr.code || "RECOMMEND_FAILED",
      retryable: typedErr.retryable ?? true,
    });
  }
}
