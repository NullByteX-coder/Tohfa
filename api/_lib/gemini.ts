import { GoogleGenAI } from "@google/genai";

const MODEL = "gemini-3.5-flash-lite";

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey === "MY_GEMINI_API_KEY") {
    const err = new Error(
      "The gifting assistant is not configured with an API key yet. Please add GEMINI_API_KEY in your environment variables."
    ) as Error & { status?: number; code?: string; retryable?: boolean };
    err.status = 503;
    err.code = "MISSING_API_KEY";
    err.retryable = false;
    throw err;
  }

  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export interface GiftProfileInput {
  recipientName?: string;
  age?: number | null;
  gender?: string;
  relationship: string;
  occasion: string;
  interests: string[];
  personalities: string[];
  notes?: string;
  budgetRange: string;
  customBudgetPkr?: number | null;
  preferences: string[];
  refinement?: string;
  excludeNames?: string[];
}

export interface GeneratedGift {
  id: string;
  name: string;
  estimatedPricePkr: number;
  priceRangeLabel: string;
  category: string;
  imageTheme: "celebration" | "tech" | "artisan" | "books" | "stationery" | "gifting";
  shortDescription: string;
  whySuitable: string;
  personalityMatch: string;
  occasionRelevance: string;
  personalizationIdea: string;
  presentationIdea: string;
}

export interface GiftRecommendationPayload {
  curatorSummary: string;
  budgetNote: string;
  gifts: GeneratedGift[];
}

export interface GiftMessageInput {
  recipientName?: string;
  relationship: string;
  occasion: string;
  tone: string;
  personalDetails?: string;
  giftName?: string;
  previousMessages?: string[];
}

export interface GeneratedMessagePayload {
  message: string;
  salutation: string;
  signOff: string;
  cardHeadline: string;
}

const VALID_IMAGE_THEMES = new Set([
  "celebration",
  "tech",
  "artisan",
  "books",
  "stationery",
  "gifting",
]);

const GIFT_RECOMMENDATION_SCHEMA = {
  type: "object",
  properties: {
    curatorSummary: {
      type: "string",
      description:
        "A warm, thoughtful 1-2 sentence summary addressing why these specific 6 ideas were curated for this recipient and occasion.",
    },
    budgetNote: {
      type: "string",
      description:
        "A brief 1-sentence reminder acknowledging the PKR budget and noting that prices are realistic estimates in Pakistan.",
    },
    gifts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Specific, evocative gift name (not generic).",
          },
          estimatedPricePkr: {
            type: "integer",
            description:
              "Realistic estimated price in Pakistani Rupees (PKR), strictly respecting the budget ceiling.",
          },
          priceRangeLabel: {
            type: "string",
            description:
              "Formatted estimated price range in PKR, e.g., 'Est. PKR 3,500–4,500'.",
          },
          category: {
            type: "string",
            description:
              "Clean 1-2 word category such as 'Tech & Audio', 'Books & Study', 'Artisan Craft', 'Fragrance', 'Home & Decor', 'Apparel & Shawls', 'Stationery', 'Experiences', 'Gourmet & Tea', 'Wellness', 'Jewelry & Keepsake', 'Practical Everyday'.",
          },
          imageTheme: {
            type: "string",
            description:
              "Choose the single closest editorial visual theme from: celebration, tech, artisan, books, stationery, gifting.",
          },
          shortDescription: {
            type: "string",
            description:
              "Concise 2-sentence description of what the gift is and what makes it feel elevated.",
          },
          whySuitable: {
            type: "string",
            description:
              "Specific explanation referencing the giver's relationship, age, interests, or notes.",
          },
          personalityMatch: {
            type: "string",
            description:
              "Why this aligns naturally with the recipient's personality traits.",
          },
          occasionRelevance: {
            type: "string",
            description:
              "Why this gift is especially fitting for the chosen occasion.",
          },
          personalizationIdea: {
            type: "string",
            description:
              "One concrete, achievable way to personalize this gift (engraving, monogram, note, custom selection, etc.).",
          },
          presentationIdea: {
            type: "string",
            description:
              "A refined wrapping, packaging, or presentation idea using thoughtful textures like linen paper, ribbon, brass accents, or a keepsake box.",
          },
        },
        required: [
          "name",
          "estimatedPricePkr",
          "priceRangeLabel",
          "category",
          "imageTheme",
          "shortDescription",
          "whySuitable",
          "personalityMatch",
          "occasionRelevance",
          "personalizationIdea",
          "presentationIdea",
        ],
      },
    },
  },
  required: ["curatorSummary", "budgetNote", "gifts"],
};

const GIFT_MESSAGE_SCHEMA = {
  type: "object",
  properties: {
    cardHeadline: {
      type: "string",
      description: "A short 3-6 word poetic or warm card title suitable for the top of a stationery card.",
    },
    salutation: {
      type: "string",
      description: "Natural opening salutation matching the relationship and tone.",
    },
    message: {
      type: "string",
      description:
        "The full heartfelt, original gift message body (not including salutation or sign-off). Natural, warm, emotionally appropriate, never robotic or cliché-ridden.",
    },
    signOff: {
      type: "string",
      description: "Warm closing phrase appropriate to the relationship and tone.",
    },
  },
  required: ["cardHeadline", "salutation", "message", "signOff"],
};

function parseBudgetBounds(budgetRange: string, customBudgetPkr?: number | null): string {
  if (typeof customBudgetPkr === "number" && Number.isFinite(customBudgetPkr) && customBudgetPkr > 0) {
    const rounded = Math.round(customBudgetPkr);
    return `Custom maximum budget: PKR ${rounded.toLocaleString("en-US")}. Every single recommendation's estimatedPricePkr must be at or below PKR ${rounded.toLocaleString("en-US")} (ideally well-balanced between ${Math.max(300, Math.round(rounded * 0.55)).toLocaleString("en-US")} and ${rounded.toLocaleString("en-US")} PKR, unless requesting cheaper alternatives).`;
  }
  return `Selected budget range: ${budgetRange} (PKR). Respect this price bracket faithfully for every gift.`;
}

function mapGeminiError(error: unknown): Error & { status?: number; code?: string; retryable?: boolean } {
  if (error instanceof Error && (error as { code?: string }).code === "MISSING_API_KEY") {
    return error as Error & { status?: number; code?: string; retryable?: boolean };
  }

  const rawMessage = error instanceof Error ? error.message : String(error);
  const statusMatch = rawMessage.match(/\b(400|401|403|404|429|500|502|503|504)\b/);
  const status = (error as { status?: number })?.status || (statusMatch ? Number(statusMatch[1]) : 502);

  if (status === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    const err = new Error(
      "The gifting assistant is receiving too many requests right now. Please wait a moment and try again."
    ) as Error & { status?: number; code?: string; retryable?: boolean };
    err.status = 429;
    err.code = "RATE_LIMITED";
    err.retryable = true;
    return err;
  }

  if (status === 401 || status === 403 || rawMessage.includes("API_KEY_INVALID") || rawMessage.includes("PERMISSION_DENIED")) {
    const err = new Error(
      "Unable to reach the Gemini gifting service with the current API key. Please check GEMINI_API_KEY in your environment variables."
    ) as Error & { status?: number; code?: string; retryable?: boolean };
    err.status = 502;
    err.code = "INVALID_API_KEY";
    err.retryable = false;
    return err;
  }

  const err = new Error(
    "We couldn't generate suggestions just now. Please try again in a moment."
  ) as Error & { status?: number; code?: string; retryable?: boolean };
  err.status = 502;
  err.code = "UPSTREAM_ERROR";
  err.retryable = true;
  return err;
}

async function runWithRetry<T>(fn: () => Promise<T>, retries = 1): Promise<T> {
  const startedAt = Date.now();
  try {
    return await fn();
  } catch (err) {
    const elapsedMs = Date.now() - startedAt;
    const status = (err as { status?: number })?.status;
    const isTransient = !status || status >= 500 || status === 429;
    // Only retry fast transient failures so serverless functions never exceed gateway timeout.
    if (retries > 0 && isTransient && elapsedMs < 6000) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return runWithRetry(fn, retries - 1);
    }
    throw err;
  }
}

function safeJsonParse(raw: string): unknown {
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error("Empty model response");
  }
  try {
    return JSON.parse(trimmed);
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced && fenced[1]) {
      return JSON.parse(fenced[1].trim());
    }
    const firstBrace = trimmed.indexOf("{");
    const lastBrace = trimmed.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
    }
    throw new Error("Malformed JSON response from AI service");
  }
}

export async function generateGiftRecommendations(
  profile: GiftProfileInput
): Promise<GiftRecommendationPayload> {
  const ai = getGeminiClient();

  const systemInstruction = `You are Tohfaa's senior personal gifting consultant, renowned for exquisite taste, emotional intelligence, and deep familiarity with thoughtful Pakistani and global gifting culture.

Core guidelines:
1. Generate EXACTLY 6 genuinely distinct, deeply personalized gift recommendations. Never repeat similar item types (e.g. do not recommend two mugs, two books, or two perfumes unless distinctly different concepts).
2. Reason carefully about the giver-recipient relationship, age appropriateness, personality traits, hobbies/interests, occasion etiquette, emotional weight, practical utility, and originality.
3. Strictly respect the budget in Pakistani Rupees (PKR). Every price must be realistic for Pakistan and clearly formatted as an estimate (e.g. "Est. PKR 2,800–3,600"). Never invent fake store links, verified SKUs, or exact retail URLs.
4. Incorporate locally meaningful Pakistani gifting options naturally where fitting (for example: Multani blue pottery, Kashmiri/Swati handwoven shawls, fine local leathercraft from Sialkot/Lahore, artisanal attars, Chiniot carved desk accents, artisanal Karak/Kashmiri chai blends, Urdu literary editions, local specialty coffee roasters, handmade brass lanterns, local studio ceramics) alongside universally appreciated modern gifts.
5. For imageTheme, choose ONLY one of: "celebration", "tech", "artisan", "books", "stationery", "gifting" matching the gift's visual character.
6. Write in warm, refined, human editorial prose—never robotic, never promotional fluff, never generic clichés.
7. Handle sparse or minimal recipient inputs gracefully by offering tasteful, versatile yet thoughtful suggestions aligned to the relationship, occasion, and budget.`;

  const userLines = [
    `Recipient Name: ${profile.recipientName || "Not specified (use warm neutral phrasing)"}`,
    `Age: ${profile.age ? `${profile.age} years old` : "Not specified"}`,
    `Gender: ${profile.gender || "Not specified"}`,
    `Relationship to Giver: ${profile.relationship}`,
    `Occasion: ${profile.occasion}`,
    `Interests & Hobbies: ${profile.interests.length ? profile.interests.join(", ") : "None specifically selected"}`,
    `Personality Traits: ${profile.personalities.length ? profile.personalities.join(", ") : "None specifically selected"}`,
    `Preferred Gift Styles: ${profile.preferences.length ? profile.preferences.join(", ") : "Open to thoughtful curation"}`,
    parseBudgetBounds(profile.budgetRange, profile.customBudgetPkr),
  ];

  if (profile.notes && profile.notes.trim()) {
    userLines.push(`Additional Personal Notes from Giver: "${profile.notes.trim()}"`);
  }

  if (profile.refinement && profile.refinement.trim()) {
    userLines.push(
      `\nIMPORTANT REFINEMENT DIRECTION: The user specifically requested "${profile.refinement.trim()}". Pivot all 6 recommendations strongly toward this direction while preserving the recipient's profile, interests, occasion, and budget awareness (if requesting "More affordable gifts", aim noticeably lower than the previous ceiling; if requesting "Luxury suggestions", elevate craftsmanship and finish within reasonable bounds).`
    );
  }

  if (profile.excludeNames && profile.excludeNames.length > 0) {
    userLines.push(
      `\nDO NOT repeat or closely imitate these previously suggested gifts: ${profile.excludeNames.slice(0, 30).join("; ")}.`
    );
  }

  userLines.push(
    `\nReturn valid JSON strictly matching the schema with exactly 6 distinct gifts.`
  );

  try {
    const interaction = await runWithRetry(() =>
      ai.interactions.create({
        model: MODEL,
        system_instruction: systemInstruction,
        input: userLines.join("\n"),
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: GIFT_RECOMMENDATION_SCHEMA,
        },
      })
    );

    const rawText = interaction.output_text ?? "";
    const parsed = safeJsonParse(rawText) as Partial<GiftRecommendationPayload>;

    if (!parsed || !Array.isArray(parsed.gifts) || parsed.gifts.length === 0) {
      throw new Error("The AI response did not include gift recommendations.");
    }

    const timestamp = Date.now();
    const gifts: GeneratedGift[] = parsed.gifts
      .slice(0, 8)
      .map((item, idx) => {
        const numericPrice = Number(item.estimatedPricePkr);
        const safePrice =
          Number.isFinite(numericPrice) && numericPrice > 0
            ? Math.round(numericPrice)
            : profile.customBudgetPkr && profile.customBudgetPkr > 0
            ? Math.round(profile.customBudgetPkr * 0.75)
            : 2500;

        const rawTheme = String(item.imageTheme || "").toLowerCase().trim();
        const imageTheme = VALID_IMAGE_THEMES.has(rawTheme)
          ? (rawTheme as GeneratedGift["imageTheme"])
          : "gifting";

        const rawLabel = String(item.priceRangeLabel || "").trim();
        const priceRangeLabel = rawLabel
          ? rawLabel.toLowerCase().startsWith("est")
            ? rawLabel
            : `Est. ${rawLabel}`
          : `Est. PKR ${safePrice.toLocaleString("en-US")}`;

        return {
          id: `gift-${timestamp}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
          name: String(item.name || "Thoughtful Curated Gift").trim(),
          estimatedPricePkr: safePrice,
          priceRangeLabel,
          category: String(item.category || "Curated Keepsake").trim(),
          imageTheme,
          shortDescription: String(item.shortDescription || "").trim(),
          whySuitable: String(item.whySuitable || "").trim(),
          personalityMatch: String(item.personalityMatch || "").trim(),
          occasionRelevance: String(item.occasionRelevance || "").trim(),
          personalizationIdea: String(item.personalizationIdea || "").trim(),
          presentationIdea: String(item.presentationIdea || "").trim(),
        };
      });

    return {
      curatorSummary:
        typeof parsed.curatorSummary === "string" && parsed.curatorSummary.trim()
          ? parsed.curatorSummary.trim()
          : `Six thoughtful gift directions curated for your ${profile.relationship.toLowerCase()} on ${profile.occasion}.`,
      budgetNote:
        typeof parsed.budgetNote === "string" && parsed.budgetNote.trim()
          ? parsed.budgetNote.trim()
          : "All prices shown are approximate estimates in PKR and may vary across local makers and cities.",
      gifts,
    };
  } catch (err) {
    throw mapGeminiError(err);
  }
}

export async function generateGiftMessage(
  input: GiftMessageInput
): Promise<GeneratedMessagePayload> {
  const ai = getGeminiClient();

  const systemInstruction = `You are a gifted editorial writer and stationery note specialist for Tohfaa, a thoughtful gifting brand.

Write authentic, original, emotionally resonant greeting card messages that feel genuinely handwritten by someone who truly cares.
Rules:
1. Match the chosen tone faithfully:
   - Emotional and heartfelt: sincere, warm, reflective, touching without being overly dramatic.
   - Romantic: intimate, tender, poetic yet grounded.
   - Friendly and casual: warm, effortless, genuine warmth with a light smile.
   - Funny and humorous: clever, affectionate teasing appropriate to the relationship—never mean.
   - Formal and respectful: dignified, courteous, appreciative, graceful.
   - Short and meaningful: 1-2 crisp, unforgettable sentences that linger.
2. Avoid cliché AI filler ("In a world where...", "Here's to another trip around the sun!", "tapestry of life", "unwavering beacon"). Write like a real, articulate human.
3. Respect the relationship context and occasion etiquette (including Eid, graduation, anniversaries, weddings, Mother's/Father's Day, birthdays, etc.).
4. Keep message length naturally sized for a physical cotton greeting card (around 35-95 words for most tones, or 18-35 words for "Short and meaningful").`;

  const lines = [
    `Recipient Name: ${input.recipientName?.trim() || "Not specified (use warm relationship-based salutation)"}`,
    `Relationship: ${input.relationship}`,
    `Occasion: ${input.occasion}`,
    `Desired Tone: ${input.tone}`,
  ];

  if (input.giftName && input.giftName.trim()) {
    lines.push(`Gift Accompanying This Card: ${input.giftName.trim()} (weave in a subtle, graceful nod if natural, without sounding salesy).`);
  }

  if (input.personalDetails && input.personalDetails.trim()) {
    lines.push(`Personal Details / Shared Memories / Qualities: "${input.personalDetails.trim()}"`);
  }

  if (input.previousMessages && input.previousMessages.length > 0) {
    lines.push(
      `\nIMPORTANT: Create a completely fresh, distinct variation with different phrasing, opening, and rhythm from these previous versions:\n${input.previousMessages
        .slice(-3)
        .map((m, i) => `Version ${i + 1}: "${m}"`)
        .join("\n")}`
    );
  }

  try {
    const interaction = await runWithRetry(() =>
      ai.interactions.create({
        model: MODEL,
        system_instruction: systemInstruction,
        input: lines.join("\n"),
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: GIFT_MESSAGE_SCHEMA,
        },
      })
    );

    const rawText = interaction.output_text ?? "";
    const parsed = safeJsonParse(rawText) as Partial<GeneratedMessagePayload>;

    if (!parsed || typeof parsed.message !== "string" || !parsed.message.trim()) {
      throw new Error("The AI response did not contain a valid message.");
    }

    return {
      cardHeadline:
        typeof parsed.cardHeadline === "string" && parsed.cardHeadline.trim()
          ? parsed.cardHeadline.trim()
          : `For ${input.occasion}`,
      salutation:
        typeof parsed.salutation === "string" && parsed.salutation.trim()
          ? parsed.salutation.trim()
          : input.recipientName?.trim()
          ? `Dear ${input.recipientName.trim()},`
          : `Dear ${input.relationship},`,
      message: parsed.message.trim(),
      signOff:
        typeof parsed.signOff === "string" && parsed.signOff.trim()
          ? parsed.signOff.trim()
          : "With warmth,",
    };
  } catch (err) {
    throw mapGeminiError(err);
  }
}
