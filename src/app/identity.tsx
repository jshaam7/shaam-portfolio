"use client";
import { useEffect, useState } from "react";

export function ThemeSwitch() {
  const [dark, set] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    function update() {
      let theme: string | null = null;
      try {
        theme = localStorage.getItem("portfolio-theme");
      } catch {}
      const next = theme === "dark" || (!theme && media.matches);
      document.documentElement.dataset.theme = next ? "dark" : "light";
      set(next);
    }
    const observer = new MutationObserver(() =>
      set(document.documentElement.dataset.theme === "dark"),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    update();
    media.addEventListener("change", update);
    window.addEventListener("storage", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark}
      title={dark ? "Use light mode" : "Use dark mode"}
      onClick={() => {
        const value = dark ? "light" : "dark";
        document.documentElement.dataset.theme = value;
        set(!dark);
        try {
          localStorage.setItem("portfolio-theme", value);
        } catch {}
      }}
    >
      <span aria-hidden="true">{dark ? "☾" : "☀"}</span>
      <i />
    </button>
  );
}

const visuals = [
  ["gov.png", "Government of British Columbia"],
  ["institute.png", "UBC Data Science Institute"],
  ["extern.svg", "Extern"],
  ["housing.webp", "Dene House at Totem Park, UBC"],
  ["dsci.png", "UBC Data Science Club"],
];
export function Organization({ index }: { index: number }) {
  const [file, alt] = visuals[index];
  return (
    <div className={"organization org" + index}>
      <img src={"/org/" + file} alt={alt} loading="lazy" />
      {index === 2 && (
        <img src="/org/out.png" alt="Outamation" loading="lazy" />
      )}
      {index === 3 && (
        <a
          href="https://commons.wikimedia.org/wiki/File:Dene_Totem_Park.JPG"
          target="_blank"
          rel="noreferrer"
          title="Opens in a new tab"
        >
          Amateria1121 · CC BY 3.0 ↗
        </a>
      )}
    </div>
  );
}
