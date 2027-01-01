import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  GiftFinderForm,
  GiftMessageForm,
  GiftRecommendation,
  GiftRecommendationResponse,
  PageId,
  SavedGift,
} from "./types";
import {
  DEFAULT_FINDER_FORM,
  formatGiftForClipboard,
} from "./data/giftingData";
import {
  loadLastForm,
  loadLastResults,
  loadSavedGifts,
  persistLastForm,
  persistLastResults,
  persistSavedGifts,
} from "./utils/storage";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Toast } from "./components/Toast";
import { GiftDetailModal } from "./components/GiftDetailModal";
import { HomePage } from "./pages/HomePage";
import { GiftFinderPage } from "./pages/GiftFinderPage";
import { OccasionsPage } from "./pages/OccasionsPage";
import { ResultsPage } from "./pages/ResultsPage";
import { MessageGeneratorPage } from "./pages/MessageGeneratorPage";
import { SavedGiftsPage } from "./pages/SavedGiftsPage";
import { AboutPage } from "./pages/AboutPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [finderForm, setFinderForm] = useState<GiftFinderForm>(
    () => loadLastForm() || DEFAULT_FINDER_FORM
  );
  const [finderInitialStep, setFinderInitialStep] = useState(1);

  const initialSession = useMemo(() => loadLastResults(), []);
  const [resultsResponse, setResultsResponse] =
    useState<GiftRecommendationResponse | null>(
      initialSession?.response || null
    );
  const [activeRefinement, setActiveRefinement] = useState<string | null>(
    initialSession?.activeRefinement || null
  );
  const [resultsLoading, setResultsLoading] = useState(false);
  const [resultsError, setResultsError] = useState<string | null>(null);
  const [seenGiftNames, setSeenGiftNames] = useState<string[]>(() =>
    initialSession?.response?.gifts.map((g) => g.name) || []
  );

  const [savedGifts, setSavedGifts] = useState<SavedGift[]>(() =>
    loadSavedGifts()
  );
  const [selectedGift, setSelectedGift] = useState<GiftRecommendation | null>(
    null
  );

  const [messageForm, setMessageForm] = useState<GiftMessageForm>({
    recipientName: "",
    relationship: "Friend",
    occasion: "Birthday",
    tone: "Emotional and heartfelt",
    personalDetails: "",
    giftName: "",
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    persistSavedGifts(savedGifts);
  }, [savedGifts]);

  useEffect(() => {
    persistLastForm(finderForm);
  }, [finderForm]);

  const savedIds = useMemo(
    () => new Set(savedGifts.map((g) => g.id)),
    [savedGifts]
  );
  const savedNames = useMemo(
    () => new Set(savedGifts.map((g) => g.name.toLowerCase())),
    [savedGifts]
  );

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleStartWithOccasion = useCallback(
    (occasionId: string, suggestedStyles?: string[]) => {
      setFinderForm((prev) => ({
        ...prev,
        occasion: occasionId,
        preferences:
          suggestedStyles && suggestedStyles.length > 0
            ? suggestedStyles
            : prev.preferences,
      }));
      setFinderInitialStep(1);
      setCurrentPage("finder");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  const requestRecommendations = useCallback(
    async (
      formToUse: GiftFinderForm,
      options?: { refinement?: string | null; excludePrevious?: boolean }
    ) => {
      const refinement = options?.refinement ?? null;
      const excludeNames = options?.excludePrevious ? seenGiftNames : [];

      setResultsLoading(true);
      setResultsError(null);
      setActiveRefinement(refinement);
      setCurrentPage("results");
      window.scrollTo({ top: 0, behavior: "smooth" });

      try {
        const res = await fetch("/api/gifts/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            recipientName: formToUse.recipientName.trim() || undefined,
            age: formToUse.age.trim() ? Number(formToUse.age) : null,
            gender: formToUse.gender || undefined,
            relationship: formToUse.relationship,
            occasion: formToUse.occasion,
            interests: formToUse.interests,
            personalities: formToUse.personalities,
            notes: formToUse.notes.trim() || undefined,
            budgetRange: formToUse.budgetRange,
            customBudgetPkr: formToUse.customBudgetPkr.trim()
              ? Number(formToUse.customBudgetPkr.replace(/,/g, ""))
              : null,
            preferences: formToUse.preferences,
            refinement: refinement || undefined,
            excludeNames,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(
            data.error || "Unable to generate personalized gift ideas right now."
          );
        }

        const payload = data as GiftRecommendationResponse;
        setResultsResponse(payload);
        setSeenGiftNames((prev) =>
          options?.excludePrevious
            ? Array.from(new Set([...prev, ...payload.gifts.map((g) => g.name)]))
            : payload.gifts.map((g) => g.name)
        );
        persistLastResults({
          form: formToUse,
          response: payload,
          activeRefinement: refinement,
          generatedAt: new Date().toISOString(),
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "We ran into an unexpected error while reaching the gifting service.";
        setResultsError(msg);
      } finally {
        setResultsLoading(false);
      }
    },
    [seenGiftNames]
  );

  const handleToggleSave = useCallback(
    (gift: GiftRecommendation) => {
      setSavedGifts((prev) => {
        const exists = prev.some(
          (item) =>
            item.id === gift.id ||
            item.name.toLowerCase() === gift.name.toLowerCase()
        );
        if (exists) {
          showToast("Removed from Saved Gifts");
          return prev.filter(
            (item) =>
              item.id !== gift.id &&
              item.name.toLowerCase() !== gift.name.toLowerCase()
          );
        }
        const entry: SavedGift = {
          ...gift,
          savedAt: new Date().toISOString(),
          occasion: finderForm.occasion,
          relationship: finderForm.relationship,
          recipientName: finderForm.recipientName.trim() || undefined,
        };
        showToast("Saved to Favorites");
        return [entry, ...prev];
      });
    },
    [finderForm, showToast]
  );

  const handleClearAllSaved = useCallback(() => {
    setSavedGifts([]);
    showToast("Cleared all saved gifts");
  }, [showToast]);

  const handleCopyText = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        // Fallback for restricted clipboard contexts
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast(label);
      }
    },
    [showToast]
  );

  const handleCopyGift = useCallback(
    (gift: GiftRecommendation) => {
      handleCopyText(
        formatGiftForClipboard(gift),
        `Copied “${gift.name}” to clipboard`
      );
    },
    [handleCopyText]
  );

  const handleWriteMessageForGift = useCallback(
    (gift: GiftRecommendation) => {
      setMessageForm({
        recipientName: finderForm.recipientName,
        relationship: finderForm.relationship || "Friend",
        occasion: finderForm.occasion || "Birthday",
        tone: "Emotional and heartfelt",
        personalDetails: finderForm.notes,
        giftName: gift.name,
      });
      setCurrentPage("messages");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [finderForm]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#241F1D]">
      <Navbar
        currentPage={currentPage}
        savedCount={savedGifts.length}
        onNavigate={(page) => {
          if (page === "finder" && currentPage !== "finder") {
            setFinderInitialStep(1);
          }
          navigate(page);
        }}
      />

      <main className="flex-1">
        {currentPage === "home" && (
          <HomePage
            onNavigate={navigate}
            onStartWithOccasion={(occ) => handleStartWithOccasion(occ)}
          />
        )}

        {currentPage === "finder" && (
          <GiftFinderPage
            key={`finder-${finderInitialStep}`}
            form={finderForm}
            initialStep={finderInitialStep}
            isGenerating={resultsLoading}
            externalError={null}
            onChangeForm={setFinderForm}
            onSubmit={(finalForm) => {
              setFinderForm(finalForm);
              requestRecommendations(finalForm, {
                refinement: null,
                excludePrevious: false,
              });
            }}
          />
        )}

        {currentPage === "occasions" && (
          <OccasionsPage onSelectOccasion={handleStartWithOccasion} />
        )}

        {currentPage === "results" && (
          <ResultsPage
            form={finderForm}
            response={resultsResponse}
            activeRefinement={activeRefinement}
            isLoading={resultsLoading}
            error={resultsError}
            savedIds={savedIds}
            savedNames={savedNames}
            onEditProfile={() => {
              setFinderInitialStep(5);
              navigate("finder");
            }}
            onRetry={() =>
              requestRecommendations(finderForm, {
                refinement: activeRefinement,
                excludePrevious: false,
              })
            }
            onRefine={(refinement) =>
              requestRecommendations(finderForm, {
                refinement,
                excludePrevious: true,
              })
            }
            onGenerateMore={() =>
              requestRecommendations(finderForm, {
                refinement: activeRefinement,
                excludePrevious: true,
              })
            }
            onViewDetails={setSelectedGift}
            onToggleSave={handleToggleSave}
            onCopy={handleCopyGift}
            onWriteMessage={handleWriteMessageForGift}
          />
        )}

        {currentPage === "messages" && (
          <MessageGeneratorPage
            form={messageForm}
            onChangeForm={setMessageForm}
            onCopyText={handleCopyText}
          />
        )}

        {currentPage === "saved" && (
          <SavedGiftsPage
            savedGifts={savedGifts}
            onNavigate={navigate}
            onViewDetails={setSelectedGift}
            onRemoveGift={handleToggleSave}
            onClearAll={handleClearAllSaved}
            onCopy={handleCopyGift}
            onWriteMessage={handleWriteMessageForGift}
          />
        )}

        {currentPage === "about" && <AboutPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />

      <GiftDetailModal
        gift={selectedGift}
        isSaved={
          selectedGift
            ? savedIds.has(selectedGift.id) ||
              savedNames.has(selectedGift.name.toLowerCase())
            : false
        }
        onClose={() => setSelectedGift(null)}
        onToggleSave={handleToggleSave}
        onCopy={handleCopyGift}
        onWriteMessage={handleWriteMessageForGift}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
