"use client";
import { useEffect, useState } from "react";

export function ThemeSwitch() {
  const [dark, set] = useState(false);
  useEffect(() => {
    function update() {
      let theme: string | null = null;
      try {
        theme = localStorage.getItem("portfolio-theme");
      } catch {}
      const next = theme !== "light";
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

    window.addEventListener("storage", update);
    return () => {
      observer.disconnect();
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
        const apply = () => {
          document.documentElement.dataset.theme = value;
          set(value === "dark");
        };
        if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          document.startViewTransition(apply);
        } else {
          apply();
        }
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

const visuals: readonly [string, string, number, number][] = [
  ["gov-card.png", "Government of British Columbia", 240, 93],
  ["institute-card.png", "UBC Data Science Institute", 160, 160],
  ["extern.svg", "Extern", 96, 32],
  ["housing.webp", "Dene House at Totem Park, UBC", 240, 160],
  ["dsci.png", "UBC Data Science Club", 150, 150],
];

export function Organization({ index }: { index: number }) {
  const [file, alt, width, height] = visuals[index];
  return (
    <div className={"organization org" + index}>
      <img
        src={"/org/" + file}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
      />
      {index === 2 && (
        <img
          src="/org/out-card.png"
          alt="Outamation"
          width="240"
          height="25"
          loading="lazy"
        />
      )}
      {index === 3 && (
        <a
          href="https://commons.wikimedia.org/wiki/File:Dene_Totem_Park.JPG"
          target="_blank"
          rel="noreferrer"
          title="Opens in a new tab"
        >
          Amateria1121 · CC BY 3.0
        </a>
      )}
    </div>
  );
}
