import { useState } from "react";
import { Copy, RefreshCw, AlertCircle, PenLine } from "lucide-react";
import type { GiftMessageForm, GiftMessageResult } from "../types";
import {
  MESSAGE_TONES,
  RELATIONSHIPS,
  WIZARD_OCCASIONS,
} from "../data/giftingData";
import { EditorialImage } from "../components/EditorialImage";
import { readApiJson } from "../utils/api";

interface MessageGeneratorPageProps {
  form: GiftMessageForm;
  onChangeForm: (next: GiftMessageForm) => void;
  onCopyText: (text: string, label: string) => void;
}

export function MessageGeneratorPage({
  form,
  onChangeForm,
  onCopyText,
}: MessageGeneratorPageProps) {
  const [versions, setVersions] = useState<GiftMessageResult[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeMessage = versions[activeIndex] ?? null;

  const generate = async (asVariation: boolean) => {
    if (!form.relationship || !form.occasion || !form.tone) {
      setError("Please select a relationship, occasion, and tone first.");
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      const res = await fetch("/api/gifts/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientName: form.recipientName.trim(),
          relationship: form.relationship,
          occasion: form.occasion,
          tone: form.tone,
          personalDetails: form.personalDetails.trim(),
          giftName: form.giftName.trim(),
          previousMessages: asVariation
            ? versions.map((v) => v.message)
            : [],
        }),
      });

      const data = await readApiJson<{
        cardHeadline?: string;
        salutation?: string;
        message: string;
        signOff?: string;
      }>(res, "Unable to craft your message right now.");

      const nextResult: GiftMessageResult = {
        id: `msg-${Date.now()}`,
        cardHeadline: data.cardHeadline || form.occasion,
        salutation: data.salutation || "",
        message: data.message,
        signOff: data.signOff || "",
        tone: form.tone,
        occasion: form.occasion,
        recipientName: form.recipientName.trim(),
        createdAt: new Date().toISOString(),
      };

      if (asVariation) {
        setVersions((prev) => {
          const next = [...prev, nextResult];
          setActiveIndex(next.length - 1);
          return next;
        });
      } else {
        setVersions([nextResult]);
        setActiveIndex(0);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while crafting your message."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const fullFormattedCardText = (msg: GiftMessageResult) =>
    [msg.salutation, "", msg.message, "", msg.signOff].filter((l, i, arr) => {
      if (l !== "") return true;
      return i > 0 && i < arr.length - 1;
    }).join("\n");

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 animate-fade-up">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium text-[#6D283A] tracking-wide mb-2">
          AI Gift Message Generator
        </p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#241F1D]">
          Find the words that belong beside the gift.
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[#594F4A]">
          Share a few details about who you are writing to and choose the tone.
          Tohfaa composes an original, natural note ready for a card or envelope.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Form Column */}
        <div className="lg:col-span-6 bg-white rounded-2xl hairline-border p-6 sm:p-8 space-y-6">
          {error && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-[#FDF2F2] border border-[#E5B8BC] text-[#6D283A] text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="msg-recipient"
                className="block text-sm font-medium text-[#241F1D] mb-2"
              >
                Recipient name{" "}
                <span className="text-[#726761] font-normal">(optional)</span>
              </label>
              <input
                id="msg-recipient"
                type="text"
                maxLength={80}
                value={form.recipientName}
                onChange={(e) =>
                  onChangeForm({ ...form, recipientName: e.target.value })
                }
                placeholder="e.g., Zara, Saad, Baba"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F4] hairline-border text-sm text-[#241F1D] placeholder:text-[#968B84] focus:bg-white focus:border-[#6D283A]"
              />
            </div>

            <div>
              <label
                htmlFor="msg-relationship"
                className="block text-sm font-medium text-[#241F1D] mb-2"
              >
                Relationship
              </label>
              <select
                id="msg-relationship"
                value={form.relationship}
                onChange={(e) =>
                  onChangeForm({ ...form, relationship: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F4] hairline-border text-sm text-[#241F1D] focus:bg-white focus:border-[#6D283A]"
              >
                {RELATIONSHIPS.map((rel) => (
                  <option key={rel} value={rel}>
                    {rel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="msg-occasion"
                className="block text-sm font-medium text-[#241F1D] mb-2"
              >
                Occasion
              </label>
              <select
                id="msg-occasion"
                value={form.occasion}
                onChange={(e) =>
                  onChangeForm({ ...form, occasion: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F4] hairline-border text-sm text-[#241F1D] focus:bg-white focus:border-[#6D283A]"
              >
                {WIZARD_OCCASIONS.map((occ) => (
                  <option key={occ.id} value={occ.id}>
                    {occ.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="msg-gift"
                className="block text-sm font-medium text-[#241F1D] mb-2"
              >
                Gift included{" "}
                <span className="text-[#726761] font-normal">(optional)</span>
              </label>
              <input
                id="msg-gift"
                type="text"
                maxLength={140}
                value={form.giftName}
                onChange={(e) =>
                  onChangeForm({ ...form, giftName: e.target.value })
                }
                placeholder="e.g., Leather journal, shawl"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F4] hairline-border text-sm text-[#241F1D] placeholder:text-[#968B84] focus:bg-white focus:border-[#6D283A]"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#241F1D] mb-3">
              Preferred tone
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MESSAGE_TONES.map((t) => {
                const selected = form.tone === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeForm({ ...form, tone: t.id })}
                    className={`p-3 rounded-xl text-left transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#F3E9EC] border border-[#6D283A]"
                        : "bg-[#FAF8F4] hairline-border hover:bg-[#F2EDE5]"
                    }`}
                  >
                    <p className="text-sm font-medium text-[#241F1D]">
                      {t.label}
                    </p>
                    <p className="text-xs text-[#726761] mt-0.5">{t.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="msg-details"
              className="block text-sm font-medium text-[#241F1D] mb-2"
            >
              Personal details or memories{" "}
              <span className="text-[#726761] font-normal">(optional)</span>
            </label>
            <textarea
              id="msg-details"
              rows={3}
              maxLength={800}
              value={form.personalDetails}
              onChange={(e) =>
                onChangeForm({ ...form, personalDetails: e.target.value })
              }
              placeholder="A shared inside joke, something you admire about them, or a hope for their year ahead..."
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] hairline-border text-sm text-[#241F1D] placeholder:text-[#968B84] leading-relaxed focus:bg-white focus:border-[#6D283A] resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => generate(false)}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6D283A] text-white text-sm font-medium hover:bg-[#531D2B] disabled:opacity-60 disabled:cursor-wait transition-colors cursor-pointer"
            >
              <PenLine className="w-4 h-4" />
              <span>{isLoading ? "Writing..." : "Generate Message"}</span>
            </button>

            {activeMessage && (
              <button
                type="button"
                onClick={() => generate(true)}
                disabled={isLoading}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full hairline-border text-sm font-medium text-[#241F1D] hover:bg-[#F2EDE5] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
                />
                <span>Generate Another Version</span>
              </button>
            )}
          </div>
        </div>

        {/* Editorial Card Preview Column */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-2xl hairline-border overflow-hidden">
            <div className="relative">
              <EditorialImage
                theme="stationery"
                aspectClass="aspect-[16/9]"
              />
            </div>

            <div className="p-7 sm:p-10 bg-[#FCF9F4] min-h-[290px] flex flex-col justify-center">
              {isLoading ? (
                <div className="space-y-4">
                  <div className="h-4 w-1/3 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-11/12 rounded skeleton-shimmer" />
                  <div className="h-4 w-4/5 rounded skeleton-shimmer" />
                  <div className="h-4 w-1/4 rounded skeleton-shimmer mt-6" />
                </div>
              ) : activeMessage ? (
                <div className="animate-fade-up">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#726761] pb-4 mb-5 hairline-b">
                    <span>
                      {activeMessage.occasion} · {activeMessage.tone}
                    </span>
                    <span className="font-serif italic text-sm text-[#6D283A]">
                      {activeMessage.cardHeadline}
                    </span>
                  </div>

                  <p className="font-serif text-[21px] leading-[1.6] text-[#241F1D] italic">
                    {activeMessage.salutation}
                  </p>
                  <p className="mt-4 font-serif text-[21px] leading-[1.65] text-[#241F1D] whitespace-pre-line">
                    {activeMessage.message}
                  </p>
                  <p className="mt-5 font-serif text-[20px] italic text-[#6D283A]">
                    {activeMessage.signOff}
                  </p>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="font-serif text-2xl text-[#241F1D]/80 italic">
                    Your card message will appear here
                  </p>
                  <p className="mt-2 text-sm text-[#726761] max-w-xs mx-auto">
                    Fill in a few notes on the left and click Generate Message
                    to compose something heartfelt and original.
                  </p>
                </div>
              )}
            </div>

            {activeMessage && !isLoading && (
              <div className="px-6 py-4 bg-white hairline-t flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => generate(false)}
                    disabled={isLoading}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full hairline-border text-xs font-medium text-[#241F1D] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Regenerate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onCopyText(
                        fullFormattedCardText(activeMessage),
                        "Gift message copied to clipboard"
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#241F1D] text-[#FAF8F4] text-xs font-medium hover:bg-[#6D283A] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy to Clipboard</span>
                  </button>
                </div>

                {versions.length > 1 && (
                  <div
                    className="flex items-center gap-1"
                    role="tablist"
                    aria-label="Generated message versions"
                  >
                    {versions.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        onClick={() => setActiveIndex(idx)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                          idx === activeIndex
                            ? "bg-[#F3E9EC] text-[#6D283A]"
                            : "text-[#726761] hover:bg-[#F2EDE5]"
                        }`}
                      >
                        v{idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
