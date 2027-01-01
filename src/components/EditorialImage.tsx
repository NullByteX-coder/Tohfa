import { useState } from "react";
import { Gift } from "lucide-react";
import type { ImageTheme } from "../types";
import { EDITORIAL_IMAGES, IMAGE_ALT_TEXT } from "../data/giftingData";

interface EditorialImageProps {
  theme: ImageTheme;
  alt?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

const FALLBACK_GRADIENTS: Record<ImageTheme, string> = {
  gifting: "from-[#EFE9DF] via-[#E8DED3] to-[#DFD0CC]",
  celebration: "from-[#F2E9E4] via-[#EBDDD9] to-[#E2CFD2]",
  tech: "from-[#ECEAE6] via-[#E1DDD6] to-[#D8D3CA]",
  artisan: "from-[#F1EBE2] via-[#E7DED3] to-[#E0D2CA]",
  books: "from-[#F0ECE4] via-[#E6E0D3] to-[#DBD3C4]",
  stationery: "from-[#F2ECE3] via-[#EAE0D6] to-[#E3D3D0]",
};

export function EditorialImage({
  theme,
  alt,
  className = "",
  aspectClass = "aspect-[4/3]",
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const src = EDITORIAL_IMAGES[theme] || EDITORIAL_IMAGES.gifting;
  const resolvedAlt = alt || IMAGE_ALT_TEXT[theme] || "Thoughtfully wrapped gift";

  if (failed) {
    return (
      <div
        className={`${aspectClass} ${className} bg-gradient-to-br ${FALLBACK_GRADIENTS[theme] || FALLBACK_GRADIENTS.gifting} flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={resolvedAlt}
      >
        <Gift className="w-8 h-8 text-[#6D283A]/60 mb-2" strokeWidth={1.35} />
        <span className="font-serif text-lg text-[#241F1D]/80 tracking-tight">
          Tohfaa
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} ${className} overflow-hidden bg-[#EFEAE1] relative`}>
      <img
        src={src}
        alt={resolvedAlt}
        referrerPolicy="no-referrer"
        loading={priority ? "eager" : "lazy"}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}
