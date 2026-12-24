"use client";
import { createContext, useEffect, useState } from "react";
import { repos } from "../data/portfolio";
type Card = {
  slug: string;
  title: string;
  tech: string;
  description: string;
  image?: string;
  updated?: string;
};
const snapshot: Card[] = Object.entries(repos).map(
  ([slug, [title, tech, description]]) => ({ slug, title, tech, description }),
);
export const Feed = createContext(snapshot);
export function useFeed() {
  const [cards, set] = useState(snapshot);
  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function refresh() {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const response = await fetch("/api/repos", {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data: Card[] = await response.json();
        if (Array.isArray(data) && data.length > 0)
          set((old) =>
            JSON.stringify(old) === JSON.stringify(data) ? old : data,
          );
      } catch {
        /* Keep the most recent successful feed. */
      } finally {
        pending = false;
      }
    }
    refresh();
    const timer = setInterval(refresh, 300000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return cards;
}
