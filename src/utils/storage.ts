import type {
  GiftFinderForm,
  GiftRecommendationResponse,
  SavedGift,
} from "../types";

const SAVED_GIFTS_KEY = "tohfaa_saved_gifts_v1";
const LAST_RESULTS_KEY = "tohfaa_last_results_v1";
const LAST_FORM_KEY = "tohfaa_last_form_v1";

function safeGetItem<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSetItem<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function loadSavedGifts(): SavedGift[] {
  const data = safeGetItem<unknown>(SAVED_GIFTS_KEY, []);
  return Array.isArray(data) ? (data as SavedGift[]) : [];
}

export function persistSavedGifts(gifts: SavedGift[]): void {
  safeSetItem(SAVED_GIFTS_KEY, gifts);
}

export interface StoredResultsSession {
  form: GiftFinderForm;
  response: GiftRecommendationResponse;
  activeRefinement: string | null;
  generatedAt: string;
}

export function loadLastResults(): StoredResultsSession | null {
  const data = safeGetItem<StoredResultsSession | null>(LAST_RESULTS_KEY, null);
  if (
    data &&
    data.form &&
    data.response &&
    Array.isArray(data.response.gifts) &&
    data.response.gifts.length > 0
  ) {
    return data;
  }
  return null;
}

export function persistLastResults(session: StoredResultsSession | null): void {
  if (!session) {
    try {
      window.localStorage.removeItem(LAST_RESULTS_KEY);
    } catch {
      // ignore
    }
    return;
  }
  safeSetItem(LAST_RESULTS_KEY, session);
}

export function loadLastForm(): GiftFinderForm | null {
  return safeGetItem<GiftFinderForm | null>(LAST_FORM_KEY, null);
}

export function persistLastForm(form: GiftFinderForm): void {
  safeSetItem(LAST_FORM_KEY, form);
}
