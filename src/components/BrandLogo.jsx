import { Link } from "react-router-dom";
import { Globe } from "lucide-react";

const OFFICIAL_LOGO_SRC =
  typeof __OFFICIAL_LOGO_SRC__ !== "undefined" ? __OFFICIAL_LOGO_SRC__ : "";

/**
 * Univoc Pharma Brand Logo Slot.
 * Uses the official company logo (`public/images/univoc-logo.png`) without
 * altering its typography or globe symbol.
 */
export function BrandLogo({ variant = "dark", className = "" }) {
  const isLight = variant === "light";

  if (OFFICIAL_LOGO_SRC) {
    return (
      <Link
        to="/"
        className={`inline-flex items-center shrink-0 focus:outline-none ${
          isLight ? "rounded-xl bg-white px-3 py-1.5 shadow-sm" : ""
        } ${className}`}
        aria-label="Univoc Pharma Home"
      >
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="Univoc Pharma Official Logo"
          className="h-8 sm:h-11 w-auto object-contain"
        />
      </Link>
    );
  }

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 shrink-0 group focus:outline-none ${className}`}
      aria-label="Univoc Pharma Home"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
          isLight
            ? "bg-white/10 border-white/25 text-white"
            : "bg-[#EAF3FA] border-[#CFE3F4] text-[#123F91]"
        }`}
      >
        <Globe className="h-5 w-5 stroke-[1.9]" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-base sm:text-lg font-bold tracking-tight ${
            isLight ? "text-white" : "text-[#123F91]"
          }`}
        >
          UNIVOC{" "}
          <span className={isLight ? "text-[#93D5FF]" : "text-[#087CC5]"}>
            PHARMA
          </span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-widest uppercase mt-0.5 ${
            isLight ? "text-slate-300" : "text-[#64748B]"
          }`}
        >
          Healthcare &amp; Wellness
        </span>
      </span>
    </Link>
  );
}
