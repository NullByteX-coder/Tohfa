import { Check } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#241F1D] text-[#FAF8F4] text-sm font-medium shadow-lg flex items-center gap-2.5 animate-fade-up max-w-[90vw]"
    >
      <Check className="w-4 h-4 text-[#E3BAC2] shrink-0" strokeWidth={2} />
      <span className="truncate">{message}</span>
    </div>
  );
}
