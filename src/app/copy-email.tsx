"use client";
import { track } from "@vercel/analytics";
import { useState, useEffect } from "react";
import { profile } from "../data/portfolio";

export function CopyEmail() {
  const [state, set] = useState("Copy email");
  useEffect(() => {
    if (state !== "Copied") return;
    const timer = setTimeout(() => set("Copy email"), 2000);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <button
      className="mailAction"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          set("Copied");
          try {
            track("cta_click", { action: "copy_email" });
          } catch {}
        } catch {
          window.location.href = "mailto:" + profile.email;
          set("Email me");
        }
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="4" />
        <path d="m3 6 9 7 9-7" />
      </svg>
      {state}
    </button>
  );
}
