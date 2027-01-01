import type { GiftMessageInput, GiftProfileInput } from "./gemini.js";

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

export function validateRecommendBody(
  body: Record<string, unknown>
): { ok: true; data: GiftProfileInput } | { ok: false; error: string; code: string } {
  const relationship = sanitizeString(body.relationship, 60);
  const occasion = sanitizeString(body.occasion, 80);
  const budgetRange = sanitizeString(body.budgetRange, 60) || "PKR 2,500–5,000";

  if (!relationship) {
    return {
      ok: false,
      error: "Please select the recipient's relationship to you.",
      code: "VALIDATION_ERROR",
    };
  }
  if (!occasion) {
    return {
      ok: false,
      error: "Please select an occasion for this gift.",
      code: "VALIDATION_ERROR",
    };
  }

  let age: number | null = null;
  if (body.age !== undefined && body.age !== null && body.age !== "") {
    const parsedAge = Number(body.age);
    if (!Number.isFinite(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      return {
        ok: false,
        error: "Please enter a valid age between 1 and 120.",
        code: "VALIDATION_ERROR",
      };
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
      return {
        ok: false,
        error: "Custom budget must be between PKR 200 and PKR 10,000,000.",
        code: "VALIDATION_ERROR",
      };
    }
    customBudgetPkr = Math.round(parsedBudget);
  }

  return {
    ok: true,
    data: {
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
    },
  };
}

export function validateMessageBody(
  body: Record<string, unknown>
): { ok: true; data: GiftMessageInput } | { ok: false; error: string; code: string } {
  const relationship = sanitizeString(body.relationship, 60);
  const occasion = sanitizeString(body.occasion, 80);
  const tone = sanitizeString(body.tone, 60);

  if (!relationship || !occasion || !tone) {
    return {
      ok: false,
      error: "Please select a relationship, occasion, and tone to craft your message.",
      code: "VALIDATION_ERROR",
    };
  }

  return {
    ok: true,
    data: {
      recipientName: sanitizeString(body.recipientName, 80) || undefined,
      relationship,
      occasion,
      tone,
      personalDetails: sanitizeString(body.personalDetails, 800) || undefined,
      giftName: sanitizeString(body.giftName, 140) || undefined,
      previousMessages: sanitizeStringArray(body.previousMessages, 5, 1000),
    },
  };
}
