import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, AlertCircle } from "lucide-react";
import type { GiftFinderForm } from "../types";
import {
  BUDGET_RANGES,
  EXAMPLE_PROFILES,
  GENDERS,
  GIFT_PREFERENCES,
  INTERESTS,
  PERSONALITY_TRAITS,
  RELATIONSHIPS,
  WIZARD_OCCASIONS,
} from "../data/giftingData";

interface GiftFinderPageProps {
  form: GiftFinderForm;
  initialStep?: number;
  isGenerating: boolean;
  externalError?: string | null;
  onChangeForm: (next: GiftFinderForm) => void;
  onSubmit: (finalForm: GiftFinderForm) => void;
}

const STEPS = [
  { num: 1, label: "Recipient" },
  { num: 2, label: "Occasion" },
  { num: 3, label: "Personality" },
  { num: 4, label: "Budget" },
  { num: 5, label: "Preferences" },
];

export function GiftFinderPage({
  form,
  initialStep = 1,
  isGenerating,
  externalError,
  onChangeForm,
  onSubmit,
}: GiftFinderPageProps) {
  const [step, setStep] = useState(initialStep);
  const [stepError, setStepError] = useState<string | null>(null);

  const toggleArrayValue = (
    key: "interests" | "personalities" | "preferences",
    value: string
  ) => {
    const current = form[key];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    onChangeForm({ ...form, [key]: next });
  };

  const validateStep = (currentStep: number): string | null => {
    if (currentStep === 1) {
      if (!form.relationship) {
        return "Please choose your relationship to the recipient.";
      }
      if (form.age.trim() !== "") {
        const parsedAge = Number(form.age);
        if (!Number.isFinite(parsedAge) || parsedAge < 1 || parsedAge > 120) {
          return "Please enter a valid age between 1 and 120, or leave it blank.";
        }
      }
    }

    if (currentStep === 2) {
      if (!form.occasion) {
        return "Please choose an occasion for this gift.";
      }
    }

    if (currentStep === 4) {
      if (form.customBudgetPkr.trim() !== "") {
        const parsed = Number(form.customBudgetPkr.replace(/,/g, ""));
        if (!Number.isFinite(parsed) || parsed < 200) {
          return "Please enter a custom budget of at least PKR 200, or clear the field to use a suggested range.";
        }
        if (parsed > 10_000_000) {
          return "Please enter a realistic custom budget under PKR 10,000,000.";
        }
      } else if (!form.budgetRange) {
        return "Please select a budget range or enter a custom amount in PKR.";
      }
    }

    return null;
  };

  const handleContinue = () => {
    const err = validateStep(step);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    if (step < 5) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      handleFinalSubmit();
    }
  };

  const handleBack = () => {
    setStepError(null);
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFinalSubmit = () => {
    for (const s of [1, 2, 4]) {
      const err = validateStep(s);
      if (err) {
        setStep(s);
        setStepError(err);
        return;
      }
    }
    setStepError(null);
    const cleanedCustom = form.customBudgetPkr.replace(/,/g, "").trim();
    onSubmit({
      ...form,
      customBudgetPkr: cleanedCustom,
    });
  };

  const handleJumpToStep = (targetStep: number) => {
    if (targetStep < step) {
      setStepError(null);
      setStep(targetStep);
      return;
    }
    const err = validateStep(step);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    setStep(targetStep);
  };

  const activeError = stepError || externalError;
  const effectiveBudgetLabel = form.customBudgetPkr.trim()
    ? `Up to PKR ${Number(form.customBudgetPkr.replace(/,/g, "") || 0).toLocaleString("en-US")}`
    : form.budgetRange;

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 lg:py-14 animate-fade-up">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-medium text-[#6D283A] tracking-wide mb-2">
          Personalized Gift Finder
        </p>
        <h1 className="font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-semibold leading-tight text-[#241F1D]">
          Tell us about the person you are celebrating.
        </h1>
        <p className="mt-2.5 text-[15px] text-[#594F4A] max-w-2xl">
          Share as much or as little as you know. Every detail helps Tohfaa
          tailor six distinct, meaningful recommendations in PKR.
        </p>

        {/* Quiet Example Starters */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#726761]">
          <span>Try an example:</span>
          {EXAMPLE_PROFILES.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => {
                onChangeForm(example.form);
                setStepError(null);
                setStep(5);
              }}
              className="underline decoration-[#241F1D]/25 underline-offset-4 hover:text-[#6D283A] hover:decoration-[#6D283A] transition-colors cursor-pointer"
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="mb-8">
        <div className="grid grid-cols-5 gap-2 sm:gap-3" role="tablist" aria-label="Gift finder steps">
          {STEPS.map((s) => {
            const active = step === s.num;
            const completed = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleJumpToStep(s.num)}
                className="text-left group cursor-pointer focus-visible:outline-2"
              >
                <div
                  className={`h-1 w-full rounded-full transition-colors ${
                    active
                      ? "bg-[#6D283A]"
                      : completed
                      ? "bg-[#A8737A]"
                      : "bg-[#EAE2D6] group-hover:bg-[#D9CEC0]"
                  }`}
                />
                <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                  <span
                    className={`tabular-nums font-semibold ${
                      active
                        ? "text-[#6D283A]"
                        : completed
                        ? "text-[#241F1D]"
                        : "text-[#726761]"
                    }`}
                  >
                    0{s.num}.
                  </span>
                  <span
                    className={`hidden sm:inline truncate ${
                      active
                        ? "text-[#241F1D] font-semibold"
                        : "text-[#726761]"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Wizard Card Container */}
      <div className="bg-white rounded-2xl hairline-border p-6 sm:p-9">
        {activeError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-xl bg-[#FDF2F2] border border-[#E5B8BC] text-[#6D283A] text-sm flex items-start gap-3"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{activeError}</span>
          </div>
        )}

        {/* Step 1: Recipient Details */}
        {step === 1 && (
          <div className="space-y-8 animate-fade-up">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#241F1D]">
                Recipient Details
              </h2>
              <p className="mt-1.5 text-sm text-[#594F4A]">
                Start with who they are to you. Name, age, and gender are
                optional, though age helps refine suitability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="sm:col-span-2">
                <label
                  htmlFor="recipient-name"
                  className="block text-sm font-medium text-[#241F1D] mb-2"
                >
                  Recipient name{" "}
                  <span className="text-[#726761] font-normal">(optional)</span>
                </label>
                <input
                  id="recipient-name"
                  type="text"
                  maxLength={80}
                  value={form.recipientName}
                  onChange={(e) =>
                    onChangeForm({ ...form, recipientName: e.target.value })
                  }
                  placeholder="e.g., Ayesha, Bilal, Ammi"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] hairline-border text-[15px] text-[#241F1D] placeholder:text-[#968B84] focus:bg-white focus:border-[#6D283A] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="recipient-age"
                  className="block text-sm font-medium text-[#241F1D] mb-2"
                >
                  Age{" "}
                  <span className="text-[#726761] font-normal">(optional)</span>
                </label>
                <input
                  id="recipient-age"
                  type="number"
                  min={1}
                  max={120}
                  value={form.age}
                  onChange={(e) => {
                    onChangeForm({ ...form, age: e.target.value });
                    setStepError(null);
                  }}
                  placeholder="e.g., 26"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] hairline-border text-[15px] text-[#241F1D] placeholder:text-[#968B84] tabular-nums focus:bg-white focus:border-[#6D283A] transition-colors"
                />
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#241F1D] mb-3">
                Gender{" "}
                <span className="text-[#726761] font-normal">(optional)</span>
              </span>
              <div className="flex flex-wrap gap-2.5">
                {GENDERS.map((g) => {
                  const selected = form.gender === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() =>
                        onChangeForm({
                          ...form,
                          gender: selected ? "" : g,
                        })
                      }
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selected
                          ? "bg-[#6D283A] text-white"
                          : "bg-[#FAF8F4] hairline-border text-[#241F1D] hover:bg-[#F2EDE5]"
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#241F1D] mb-3">
                Relationship to you
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {RELATIONSHIPS.map((rel) => {
                  const selected = form.relationship === rel;
                  return (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => {
                        onChangeForm({ ...form, relationship: rel });
                        setStepError(null);
                      }}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? "bg-[#6D283A] text-white"
                          : "bg-[#FAF8F4] hairline-border text-[#241F1D] hover:bg-[#F2EDE5]"
                      }`}
                    >
                      <span className="truncate">{rel}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Occasion */}
        {step === 2 && (
          <div className="space-y-7 animate-fade-up">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#241F1D]">
                Choose the Occasion
              </h2>
              <p className="mt-1.5 text-sm text-[#594F4A]">
                Each moment calls for a different tone—celebratory, reflective,
                festive, or quietly practical.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {WIZARD_OCCASIONS.map((occ) => {
                const selected = form.occasion === occ.id;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => {
                      onChangeForm({ ...form, occasion: occ.id });
                      setStepError(null);
                    }}
                    className={`p-4 rounded-xl text-left transition-colors cursor-pointer flex flex-col justify-between ${
                      selected
                        ? "bg-[#F3E9EC] border border-[#6D283A]"
                        : "bg-[#FAF8F4] hairline-border hover:bg-[#F2EDE5]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-serif text-xl font-semibold text-[#241F1D]">
                        {occ.label}
                      </span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#6D283A] shrink-0 mt-1" />
                      )}
                    </div>
                    <span className="mt-1 text-xs text-[#594F4A] leading-relaxed">
                      {occ.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Personality & Interests */}
        {step === 3 && (
          <div className="space-y-8 animate-fade-up">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#241F1D]">
                Personality &amp; Interests
              </h2>
              <p className="mt-1.5 text-sm text-[#594F4A]">
                Select any interests and personality traits that feel like them.
                The free-text note is often where the best gift clues live.
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-sm font-medium text-[#241F1D]">
                  Interests &amp; hobbies
                </span>
                <span className="text-xs text-[#726761] tabular-nums">
                  {form.interests.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => {
                  const selected = form.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleArrayValue("interests", interest)}
                      className={`px-3.5 py-2 rounded-full text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selected
                          ? "bg-[#6D283A] text-white font-medium"
                          : "bg-[#FAF8F4] hairline-border text-[#241F1D] hover:bg-[#F2EDE5]"
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 hairline-t">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-sm font-medium text-[#241F1D]">
                  Personality traits
                </span>
                <span className="text-xs text-[#726761] tabular-nums">
                  {form.personalities.length} selected
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PERSONALITY_TRAITS.map((trait) => {
                  const selected = form.personalities.includes(trait);
                  return (
                    <button
                      key={trait}
                      type="button"
                      onClick={() => toggleArrayValue("personalities", trait)}
                      className={`px-4 py-3 rounded-xl text-sm text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? "bg-[#F3E9EC] border border-[#6D283A] text-[#241F1D] font-medium"
                          : "bg-[#FAF8F4] hairline-border text-[#241F1D] hover:bg-[#F2EDE5]"
                      }`}
                    >
                      <span>{trait}</span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#6D283A] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 hairline-t">
              <label
                htmlFor="recipient-notes"
                className="block text-sm font-medium text-[#241F1D] mb-2"
              >
                Describe them in your own words{" "}
                <span className="text-[#726761] font-normal">(optional)</span>
              </label>
              <textarea
                id="recipient-notes"
                rows={4}
                maxLength={800}
                value={form.notes}
                onChange={(e) =>
                  onChangeForm({ ...form, notes: e.target.value })
                }
                placeholder="Mention their daily routines, favorite colors, things they already own, or a small memory you share..."
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] hairline-border text-[15px] text-[#241F1D] placeholder:text-[#968B84] leading-relaxed focus:bg-white focus:border-[#6D283A] transition-colors resize-y"
              />
              <p className="mt-1.5 text-xs text-[#726761] text-right tabular-nums">
                {form.notes.length}/800
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Budget (PKR) */}
        {step === 4 && (
          <div className="space-y-8 animate-fade-up">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#241F1D]">
                Set Your Budget in PKR
              </h2>
              <p className="mt-1.5 text-sm text-[#594F4A]">
                Choose a comfortable bracket below or enter a custom maximum
                amount in Pakistani Rupees.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {BUDGET_RANGES.map((range) => {
                const selected =
                  form.budgetRange === range.id && !form.customBudgetPkr.trim();
                return (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => {
                      onChangeForm({
                        ...form,
                        budgetRange: range.id,
                        customBudgetPkr: "",
                      });
                      setStepError(null);
                    }}
                    className={`p-4 rounded-xl text-left transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#F3E9EC] border border-[#6D283A]"
                        : "bg-[#FAF8F4] hairline-border hover:bg-[#F2EDE5]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-[15px] text-[#241F1D] tabular-nums">
                        {range.label}
                      </span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#6D283A] shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#594F4A]">{range.hint}</p>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 hairline-t">
              <label
                htmlFor="custom-budget"
                className="block text-sm font-medium text-[#241F1D] mb-2"
              >
                Or enter a custom maximum budget (PKR){" "}
                <span className="text-[#726761] font-normal">(optional)</span>
              </label>
              <div className="relative max-w-sm">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#726761]">
                  PKR
                </span>
                <input
                  id="custom-budget"
                  type="number"
                  min={200}
                  max={10000000}
                  step={100}
                  value={form.customBudgetPkr}
                  onChange={(e) => {
                    onChangeForm({ ...form, customBudgetPkr: e.target.value });
                    setStepError(null);
                  }}
                  placeholder="e.g., 3500"
                  className="w-full pl-14 pr-4 py-3 rounded-xl bg-[#FAF8F4] hairline-border text-[15px] text-[#241F1D] placeholder:text-[#968B84] tabular-nums focus:bg-white focus:border-[#6D283A] transition-colors"
                />
              </div>
              <p className="mt-2 text-xs text-[#726761]">
                When a custom budget is entered, Tohfaa keeps every suggested
                estimate at or below that amount. Prices are always approximate
                estimates.
              </p>
            </div>
          </div>
        )}

        {/* Step 5: Gift Preferences & Summary */}
        {step === 5 && (
          <div className="space-y-8 animate-fade-up">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#241F1D]">
                Gift Preferences
              </h2>
              <p className="mt-1.5 text-sm text-[#594F4A]">
                Guide the feel of the recommendations, then review your brief
                before generating ideas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {GIFT_PREFERENCES.map((pref) => {
                const selected = form.preferences.includes(pref);
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => toggleArrayValue("preferences", pref)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#6D283A] text-white"
                        : "bg-[#FAF8F4] hairline-border text-[#241F1D] hover:bg-[#F2EDE5]"
                    }`}
                  >
                    <span>{pref}</span>
                    {selected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Quiet Brief Summary */}
            <div className="pt-6 hairline-t">
              <h3 className="font-serif text-xl font-semibold text-[#241F1D] mb-4">
                Your gifting brief
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm bg-[#FAF8F4] p-5 rounded-xl hairline-border">
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-xs text-[#726761]">Recipient</dt>
                  <dd className="text-[#241F1D] font-medium mt-0.5">
                    {form.recipientName.trim() || "Not named"}{" "}
                    {form.age.trim() ? `· ${form.age} yrs` : ""}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-xs text-[#726761]">Relationship &amp; Occasion</dt>
                  <dd className="text-[#241F1D] font-medium mt-0.5">
                    {form.relationship} · {form.occasion}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-xs text-[#726761]">Budget</dt>
                  <dd className="text-[#6D283A] font-semibold mt-0.5 tabular-nums">
                    {effectiveBudgetLabel}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 sm:block">
                  <dt className="text-xs text-[#726761]">Interests</dt>
                  <dd className="text-[#241F1D] mt-0.5 truncate">
                    {form.interests.length > 0
                      ? form.interests.slice(0, 4).join(", ") +
                        (form.interests.length > 4
                          ? ` +${form.interests.length - 4}`
                          : "")
                      : "Open"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-9 pt-6 hairline-t flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1 || isGenerating}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full hairline-border text-sm font-medium text-[#241F1D] hover:bg-[#F2EDE5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {step < 5 ? (
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#241F1D] text-[#FAF8F4] text-sm font-medium hover:bg-[#6D283A] transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={isGenerating}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#6D283A] text-white text-sm font-medium hover:bg-[#531D2B] disabled:opacity-60 disabled:cursor-wait transition-colors cursor-pointer"
            >
              <span>
                {isGenerating ? "Curating ideas..." : "Generate Gift Ideas"}
              </span>
              {!isGenerating && <ArrowRight className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
