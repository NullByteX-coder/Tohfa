import type { PageId } from "../types";

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#F2EDE5] hairline-t mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="font-serif text-3xl font-semibold tracking-tight text-[#241F1D] hover:text-[#6D283A] transition-colors cursor-pointer"
            >
              Tohfaa
            </button>
            <p className="mt-3 text-sm leading-relaxed text-[#594F4A] max-w-sm">
              Because the best gifts are not just given; they are thoughtfully
              chosen.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#726761] max-w-sm">
              All gift prices displayed are approximate estimates in Pakistani
              Rupees (PKR) intended to guide discovery and may vary by artisan,
              maker, and city.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-sans text-xs font-semibold text-[#241F1D] tracking-wide mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#594F4A]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="hover:text-[#6D283A] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("finder")}
                  className="hover:text-[#6D283A] transition-colors cursor-pointer"
                >
                  Find a Gift
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("occasions")}
                  className="hover:text-[#6D283A] transition-colors cursor-pointer"
                >
                  Explore Occasions
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-[#241F1D] tracking-wide mb-4">
              Personalize
            </h3>
            <ul className="space-y-2.5 text-sm text-[#594F4A]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("messages")}
                  className="hover:text-[#6D283A] transition-colors cursor-pointer"
                >
                  Gift Message Generator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("saved")}
                  className="hover:text-[#6D283A] transition-colors cursor-pointer"
                >
                  Saved Gifts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("about")}
                  className="hover:text-[#6D283A] transition-colors cursor-pointer"
                >
                  About Tohfaa
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 hairline-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#726761]">
          <p>Tohfaa — Thoughtful Gifting, Made Personal.</p>
          <p>© {new Date().getFullYear()} Tohfaa. Saved favorites remain privately on your device.</p>
        </div>
      </div>
    </footer>
  );
}
