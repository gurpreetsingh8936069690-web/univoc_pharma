import { useEffect, useRef, useState } from "react";

/**
 * Lightweight IntersectionObserver hook for mobile-friendly GPU fade/slide reveals.
 * Replays every time the element enters the viewport, and safely defaults to
 * visible when IntersectionObserver is unavailable or reduced motion is enabled.
 */
export function useInViewReveal(options = {}) {
  const ref = useRef(null);
  const threshold = options.threshold ?? 0.08;
  const rootMargin = options.rootMargin ?? "0px 0px -24px 0px";
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}
