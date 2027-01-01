import type {
  ExampleProfile,
  GiftFinderForm,
  ImageTheme,
  OccasionCardData,
} from "../types";

export const EDITORIAL_IMAGES: Record<ImageTheme, string> = {
  gifting: "/src/assets/images/tohfaa_hero_gifting_1798821041767.jpg",
  celebration: "/src/assets/images/tohfaa_occasion_celebration_1798821042174.jpg",
  tech: "/src/assets/images/tohfaa_cat_tech_lifestyle_1798821043963.jpg",
  artisan: "/src/assets/images/tohfaa_cat_artisan_eid_1798821043218.jpg",
  books: "/src/assets/images/tohfaa_cat_books_sentimental_1798821044194.jpg",
  stationery: "/src/assets/images/tohfaa_message_stationery_1798821043094.jpg",
};

export const IMAGE_ALT_TEXT: Record<ImageTheme, string> = {
  gifting:
    "Hand-wrapped linen gift boxes tied with muted burgundy silk ribbons and dried eucalyptus on pale limestone",
  celebration:
    "Refined celebratory gift table with ivory and dusty rose boxes, brass scissors, and sealing wax",
  tech:
    "Minimalist lifestyle and tech gifts including matte headphones, brass desk clock, fountain pen, and leather notebook",
  artisan:
    "Handcrafted South Asian gifts featuring Multani ceramic pottery, brass lantern, Kashmiri shawl, and amber attar bottle",
  books:
    "Linen-bound hardcover books, handmade cotton journal, brass bookmark, and ceramic tea cup on pale oak",
  stationery:
    "Deckle-edge cotton greeting card tied with burgundy ribbon beside a brass calligraphy pen and wax-sealed envelope",
};

export const RELATIONSHIPS = [
  "Friend",
  "Best Friend",
  "Mother",
  "Father",
  "Brother",
  "Sister",
  "Partner",
  "Spouse",
  "Teacher",
  "Colleague",
  "Child",
  "Other",
] as const;

export const GENDERS = [
  "Female",
  "Male",
  "Prefer not to say",
] as const;

export const WIZARD_OCCASIONS = [
  { id: "Birthday", label: "Birthday", desc: "A personal milestone celebrated well" },
  { id: "Anniversary", label: "Anniversary", desc: "Honoring shared years and quiet moments" },
  { id: "Wedding", label: "Wedding", desc: "Enduring pieces for a new home together" },
  { id: "Graduation", label: "Graduation", desc: "Marking hard work and what comes next" },
  { id: "Eid", label: "Eid", desc: "Warmth, generosity, and festive tradition" },
  { id: "Valentine's Day", label: "Valentine's Day", desc: "Intimate gestures chosen with care" },
  { id: "Mother's Day", label: "Mother's Day", desc: "Gratitude for steady love and grace" },
  { id: "Father's Day", label: "Father's Day", desc: "Honoring wisdom, patience, and craft" },
  { id: "Friendship", label: "Friendship", desc: "Celebrating the people who stay" },
  { id: "Professional Achievement", label: "Professional Achievement", desc: "Promotions, launches, and milestones" },
  { id: "Housewarming", label: "Housewarming", desc: "Thoughtful objects for a new space" },
  { id: "Other", label: "Other", desc: "Just because, or a moment of your own" },
] as const;

export const EXPLORE_OCCASIONS: OccasionCardData[] = [
  {
    id: "Birthday",
    title: "Birthday",
    subtitle: "Personal Milestones",
    description:
      "Move past generic vouchers with something tailored to who they are becoming this year.",
    imageTheme: "celebration",
    suggestedStyles: ["Personalized gifts", "Creative gifts", "Sentimental gifts"],
  },
  {
    id: "Anniversary",
    title: "Anniversary",
    subtitle: "Shared Chapters",
    description:
      "Quietly romantic keepsakes, heirloom crafts, and experiences that honor your story together.",
    imageTheme: "stationery",
    suggestedStyles: ["Sentimental gifts", "Luxury gifts", "Personalized gifts"],
  },
  {
    id: "Wedding",
    title: "Wedding",
    subtitle: "New Beginnings",
    description:
      "Timeless homeware, artisanal textiles, and graceful pieces built to live with a couple for decades.",
    imageTheme: "gifting",
    suggestedStyles: ["Luxury gifts", "Handmade gifts", "Practical gifts"],
  },
  {
    id: "Graduation",
    title: "Graduation",
    subtitle: "Next Chapters",
    description:
      "Elevated study, desk, and career companions that salute late nights and quiet ambition.",
    imageTheme: "tech",
    suggestedStyles: ["Practical gifts", "Personalized gifts", "Technology gifts"],
  },
  {
    id: "Eid",
    title: "Eid",
    subtitle: "Festive Tradition",
    description:
      "Handwoven shawls, fine attars, Multani ceramics, and warm festive boxes rooted in local craft.",
    imageTheme: "artisan",
    suggestedStyles: ["Handmade gifts", "Luxury gifts", "Sentimental gifts"],
  },
  {
    id: "Valentine's Day",
    title: "Valentine's Day",
    subtitle: "Intimate Gestures",
    description:
      "Meaningful, understated tokens of affection paired with words that feel genuinely yours.",
    imageTheme: "stationery",
    suggestedStyles: ["Sentimental gifts", "Personalized gifts", "Creative gifts"],
  },
  {
    id: "Mother's Day",
    title: "Mother's Day",
    subtitle: "Quiet Gratitude",
    description:
      "Comforting rituals, heirloom textiles, and thoughtful keepsakes that give back her warmth.",
    imageTheme: "artisan",
    suggestedStyles: ["Sentimental gifts", "Handmade gifts", "Practical gifts"],
  },
  {
    id: "Father's Day",
    title: "Father's Day",
    subtitle: "Enduring Craft",
    description:
      "Fine leathercraft, classic stationery, tea rituals, and dependable everyday companions.",
    imageTheme: "books",
    suggestedStyles: ["Practical gifts", "Luxury gifts", "Personalized gifts"],
  },
  {
    id: "Friendship",
    title: "Friendship",
    subtitle: "Everyday Bonds",
    description:
      "Warm, surprising tokens—inside jokes, favorite books, or small delights—that say I noticed.",
    imageTheme: "books",
    suggestedStyles: ["Affordable gifts", "Creative gifts", "Surprise me"],
  },
  {
    id: "Professional Achievement",
    title: "Professional Achievements",
    subtitle: "Career Milestones",
    description:
      "Composed, tasteful gifts worthy of a promotion, new venture, defense, or retirement.",
    imageTheme: "tech",
    suggestedStyles: ["Practical gifts", "Luxury gifts", "Personalized gifts"],
  },
];

export const INTERESTS = [
  "Technology",
  "Photography",
  "Travelling",
  "Reading",
  "Gaming",
  "Fashion",
  "Art",
  "Music",
  "Fitness",
  "Sports",
  "Cooking",
  "Nature",
  "Business",
  "Science",
  "Adventure",
  "Creativity",
  "Personal Development",
] as const;

export const PERSONALITY_TRAITS = [
  "Creative and artistic",
  "Adventurous and outgoing",
  "Simple and practical",
  "Fashion-conscious",
  "Technology-oriented",
  "Emotional and sentimental",
  "Intellectual and book-loving",
  "Social and energetic",
  "Minimalist",
  "Traditional",
] as const;

export const BUDGET_RANGES = [
  { id: "Under PKR 1,000", label: "Under PKR 1,000", hint: "Small, thoughtful tokens" },
  { id: "PKR 1,000–2,500", label: "PKR 1,000–2,500", hint: "Everyday keepsakes & craft" },
  { id: "PKR 2,500–5,000", label: "PKR 2,500–5,000", hint: "Elevated personal gifts" },
  { id: "PKR 5,000–10,000", label: "PKR 5,000–10,000", hint: "Signature milestone pieces" },
  { id: "PKR 10,000–20,000", label: "PKR 10,000–20,000", hint: "Refined luxury & tech" },
  { id: "PKR 20,000+", label: "PKR 20,000+", hint: "Heirloom & grand occasions" },
] as const;

export const GIFT_PREFERENCES = [
  "Creative gifts",
  "Practical gifts",
  "Personalized gifts",
  "Handmade gifts",
  "Technology gifts",
  "Luxury gifts",
  "Affordable gifts",
  "Sentimental gifts",
  "Surprise me",
] as const;

export const REFINEMENT_OPTIONS = [
  "More affordable gifts",
  "More creative gifts",
  "Unique and uncommon gifts",
  "Practical everyday gifts",
  "Luxury suggestions",
  "Handmade gift ideas",
  "More sentimental gifts",
] as const;

export const MESSAGE_TONES = [
  { id: "Emotional and heartfelt", label: "Emotional and heartfelt", desc: "Sincere, warm, deeply felt" },
  { id: "Romantic", label: "Romantic", desc: "Tender, intimate, poetic" },
  { id: "Friendly and casual", label: "Friendly and casual", desc: "Easygoing and genuine" },
  { id: "Funny and humorous", label: "Funny and humorous", desc: "Lighthearted and witty" },
  { id: "Formal and respectful", label: "Formal and respectful", desc: "Dignified and courteous" },
  { id: "Short and meaningful", label: "Short and meaningful", desc: "Crisp lines that linger" },
] as const;

export const POPULAR_CATEGORIES = [
  {
    title: "Artisan & Festive",
    description: "Hand-painted ceramics, Kashmiri weaves, hammered brass, and fine attars crafted locally.",
    imageTheme: "artisan" as ImageTheme,
    occasionTarget: "Eid",
  },
  {
    title: "Desk, Audio & Tech",
    description: "Minimalist companions for curious builders, students, and everyday rituals.",
    imageTheme: "tech" as ImageTheme,
    occasionTarget: "Graduation",
  },
  {
    title: "Books & Keepsakes",
    description: "Linen journals, annotated editions, brass bookmarks, and quiet moments of pause.",
    imageTheme: "books" as ImageTheme,
    occasionTarget: "Birthday",
  },
];

export const EXAMPLE_PROFILES: ExampleProfile[] = [
  {
    label: "Tech-loving friend",
    summary: "Birthday · PKR 5,000–10,000",
    form: {
      recipientName: "Hamza",
      age: "23",
      gender: "Male",
      relationship: "Best Friend",
      occasion: "Birthday",
      interests: ["Technology", "Photography", "Gaming", "Music"],
      personalities: ["Technology-oriented", "Minimalist"],
      notes: "Software engineering final-year student who appreciates clean desk setups, espresso, and late-night coding playlists.",
      budgetRange: "PKR 5,000–10,000",
      customBudgetPkr: "",
      preferences: ["Practical gifts", "Technology gifts"],
    },
  },
  {
    label: "Book lover under PKR 2,000",
    summary: "Friendship · PKR 2,000",
    form: {
      recipientName: "Amina",
      age: "21",
      gender: "Female",
      relationship: "Friend",
      occasion: "Friendship",
      interests: ["Reading", "Art", "Nature"],
      personalities: ["Intellectual and book-loving", "Emotional and sentimental"],
      notes: "Loves classical Urdu poetry, rainy-day chai, and annotating paperbacks in pencil.",
      budgetRange: "PKR 1,000–2,500",
      customBudgetPkr: "2000",
      preferences: ["Affordable gifts", "Sentimental gifts", "Handmade gifts"],
    },
  },
  {
    label: "Spouse anniversary",
    summary: "Anniversary · PKR 10,000–20,000",
    form: {
      recipientName: "",
      age: "31",
      gender: "Prefer not to say",
      relationship: "Spouse",
      occasion: "Anniversary",
      interests: ["Travelling", "Cooking", "Photography"],
      personalities: ["Emotional and sentimental", "Creative and artistic"],
      notes: "Celebrating three wonderful years together. Loves quiet weekend dinners, warm lighting, and keepsake photo prints.",
      budgetRange: "PKR 10,000–20,000",
      customBudgetPkr: "",
      preferences: ["Sentimental gifts", "Personalized gifts", "Luxury gifts"],
    },
  },
];

export const DEFAULT_FINDER_FORM: GiftFinderForm = {
  recipientName: "",
  age: "",
  gender: "",
  relationship: "Friend",
  occasion: "Birthday",
  interests: [],
  personalities: [],
  notes: "",
  budgetRange: "PKR 2,500–5,000",
  customBudgetPkr: "",
  preferences: ["Personalized gifts"],
};

export function formatPkr(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatGiftForClipboard(gift: {
  name: string;
  priceRangeLabel: string;
  category: string;
  shortDescription: string;
  whySuitable: string;
  personalizationIdea: string;
  presentationIdea: string;
}): string {
  return [
    `${gift.name} (${gift.priceRangeLabel} · ${gift.category})`,
    "",
    gift.shortDescription,
    "",
    `Why it fits: ${gift.whySuitable}`,
    `Personalization idea: ${gift.personalizationIdea}`,
    `Presentation idea: ${gift.presentationIdea}`,
    "",
    "— Curated with Tohfaa (Prices are approximate estimates in PKR)",
  ].join("\n");
}
