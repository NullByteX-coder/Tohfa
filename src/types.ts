export type PageId =
  | "home"
  | "finder"
  | "occasions"
  | "results"
  | "messages"
  | "saved"
  | "about";

export type ImageTheme =
  | "celebration"
  | "tech"
  | "artisan"
  | "books"
  | "stationery"
  | "gifting";

export interface GiftFinderForm {
  recipientName: string;
  age: string;
  gender: string;
  relationship: string;
  occasion: string;
  interests: string[];
  personalities: string[];
  notes: string;
  budgetRange: string;
  customBudgetPkr: string;
  preferences: string[];
}

export interface GiftRecommendation {
  id: string;
  name: string;
  estimatedPricePkr: number;
  priceRangeLabel: string;
  category: string;
  imageTheme: ImageTheme;
  shortDescription: string;
  whySuitable: string;
  personalityMatch: string;
  occasionRelevance: string;
  personalizationIdea: string;
  presentationIdea: string;
}

export interface SavedGift extends GiftRecommendation {
  savedAt: string;
  occasion?: string;
  relationship?: string;
  recipientName?: string;
}

export interface GiftRecommendationResponse {
  curatorSummary: string;
  budgetNote: string;
  gifts: GiftRecommendation[];
}

export interface GiftMessageForm {
  recipientName: string;
  relationship: string;
  occasion: string;
  tone: string;
  personalDetails: string;
  giftName: string;
}

export interface GiftMessageResult {
  id: string;
  cardHeadline: string;
  salutation: string;
  message: string;
  signOff: string;
  tone: string;
  occasion: string;
  recipientName: string;
  createdAt: string;
}

export interface OccasionCardData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageTheme: ImageTheme;
  suggestedStyles: string[];
}

export interface ExampleProfile {
  label: string;
  summary: string;
  form: GiftFinderForm;
}
