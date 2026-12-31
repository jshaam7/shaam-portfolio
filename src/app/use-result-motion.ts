import { useEffect, useRef } from "react";

// Animate the existing result so screen readers keep the same live region.
export function useResultMotion<T extends HTMLElement = HTMLDivElement>(
  value: string | number | boolean | null,
) {
  const element = useRef<T>(null);
  const previous = useRef(value);
  useEffect(() => {
    if (previous.current === value) return;
    previous.current = value;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = element.current?.animate(
      [{ opacity: 0.45, translate: "0 3px" }, { opacity: 1, translate: "0 0" }],
      { duration: 170, easing: "cubic-bezier(.2,.75,.25,1)" },
    );
    return () => animation?.cancel();
  }, [value]);
  return element;
}
