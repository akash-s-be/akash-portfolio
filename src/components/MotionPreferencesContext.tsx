"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { MotionConfig } from "motion/react";
import { trackEvent } from "@/lib/analytics";

type ColorScheme = "light" | "dark";

interface MotionPreferencesContextValue {
  isMotionPaused: boolean;
  toggleMotionPaused: () => void;
  effectiveTheme: ColorScheme;
  toggleTheme: () => void;
}

const MotionPreferencesContext = createContext<MotionPreferencesContextValue | null>(null);

const THEME_EVENT = "akash-color-scheme-change";

function subscribeOverride(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ColorScheme {
  try {
    const saved = localStorage.getItem("color-scheme");
    if (saved === "light") return "light";
  } catch {
    // Ignore storage access errors
  }
  return "dark";
}

function getThemeServerSnapshot(): ColorScheme {
  return "dark";
}

export function MotionPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  const effectiveTheme = useSyncExternalStore(
    subscribeOverride,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-motion-paused",
      isMotionPaused ? "true" : "false"
    );
  }, [isMotionPaused]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", effectiveTheme);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", effectiveTheme);
    }
  }, [effectiveTheme]);

  const toggleTheme = useCallback(() => {
    const next: ColorScheme = effectiveTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", next);
    }
    try {
      localStorage.setItem("color-scheme", next);
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
    trackEvent("theme_toggled", { theme: next });
  }, [effectiveTheme]);

  const toggleMotionPaused = useCallback(() => {
    setIsMotionPaused((prev) => {
      const next = !prev;
      trackEvent("motion_toggled", { paused: next });
      return next;
    });
  }, []);

  return (
    <MotionPreferencesContext.Provider
      value={{
        isMotionPaused,
        toggleMotionPaused,
        effectiveTheme,
        toggleTheme,
      }}
    >
      <MotionConfig reducedMotion={isMotionPaused ? "always" : "user"}>
        {children}
      </MotionConfig>
    </MotionPreferencesContext.Provider>
  );
}

export function useMotionPreferences() {
  const ctx = useContext(MotionPreferencesContext);
  if (!ctx) {
    throw new Error("useMotionPreferences must be used within MotionPreferencesProvider");
  }
  return ctx;
}
