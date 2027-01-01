import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import type { PageId } from "../types";

interface NavbarProps {
  currentPage: PageId;
  savedCount: number;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: Array<{ id: PageId; label: string }> = [
  { id: "home", label: "Home" },
  { id: "finder", label: "Find a Gift" },
  { id: "occasions", label: "Occasions" },
  { id: "messages", label: "Gift Messages" },
];

export function Navbar({ currentPage, savedCount, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const isNavActive = (id: PageId) => {
    if (id === "finder" && currentPage === "results") return true;
    return currentPage === id;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm hairline-b">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="font-serif text-[26px] font-semibold tracking-tight text-[#241F1D] hover:text-[#6D283A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Tohfaa
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.id);
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "text-[#6D283A]"
                    : "text-[#594F4A] hover:text-[#241F1D]"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#6D283A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Saved Gifts) + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("saved")}
            className={`hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              currentPage === "saved"
                ? "bg-[#6D283A] text-white"
                : "bg-[#241F1D] text-[#FAF8F4] hover:bg-[#6D283A]"
            }`}
          >
            <span>Saved Gifts</span>
            {savedCount > 0 && (
              <span className="opacity-85">({savedCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#241F1D] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F4] hairline-t px-5 py-4 space-y-1 animate-fade-up">
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.id);
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`w-full text-left px-3 py-3 rounded-lg text-[15px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#F3E9EC] text-[#6D283A]"
                    : "text-[#241F1D] hover:bg-[#F2EDE5]"
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onNavigate("saved")}
            className={`w-full text-left px-3 py-3 rounded-lg text-[15px] font-medium transition-colors cursor-pointer flex items-center justify-between tabular-nums ${
              currentPage === "saved"
                ? "bg-[#6D283A] text-white"
                : "text-[#241F1D] hover:bg-[#F2EDE5]"
            }`}
          >
            <span>Saved Gifts</span>
            <span>{savedCount}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("about")}
            className={`w-full text-left px-3 py-3 rounded-lg text-[15px] font-medium transition-colors cursor-pointer ${
              currentPage === "about"
                ? "bg-[#F3E9EC] text-[#6D283A]"
                : "text-[#594F4A] hover:bg-[#F2EDE5]"
            }`}
          >
            About Tohfaa
          </button>
        </div>
      )}
    </header>
  );
}
