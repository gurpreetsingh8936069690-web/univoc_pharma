import { CheckCircle2 } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function Toast() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#172B4D] px-4 py-3 text-sm font-medium text-white shadow-lg border border-white/10"
    >
      <CheckCircle2 className="h-4 w-4 text-[#38BDF8] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}
