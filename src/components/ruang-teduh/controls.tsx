"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { themeAttribute, themeStorageKey } from "./theme";

const systemThemeQuery = "(prefers-color-scheme: dark)";

function getTheme() {
  const saved = document.body.getAttribute(themeAttribute);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia(systemThemeQuery).matches ? "dark" : "light";
}

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.body, { attributeFilter: [themeAttribute] });
  const systemTheme = window.matchMedia(systemThemeQuery);
  systemTheme.addEventListener("change", onChange);

  return () => {
    observer.disconnect();
    systemTheme.removeEventListener("change", onChange);
  };
}

export function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => null);

  return (
    <button
      className="rt-theme-toggle"
      type="button"
      hidden={theme === null}
      aria-pressed={theme === "dark"}
      title={label}
      onClick={() => {
        const next = getTheme() === "dark" ? "light" : "dark";
        document.body.setAttribute(themeAttribute, next);
        try {
          localStorage.setItem(themeStorageKey, next);
        } catch {
          // The current page still uses the manual selection.
        }
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" />
          </>
        ) : (
          <path d="M20.5 14.2A8.2 8.2 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
        )}
      </svg>
      <span>{label}</span>
    </button>
  );
}

export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details
      className="rt-mobile-menu"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>{label}</summary>
      {children}
    </details>
  );
}
