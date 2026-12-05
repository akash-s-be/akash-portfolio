import posthog from "posthog-js";

export const POSTHOG_TOKEN =
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ||
  process.env.NEXT_PUBLIC_POSTHOG_KEY ||
  "";

export const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let isInitialized = false;

export function initPostHog() {
  if (typeof window === "undefined") return;
  if (!POSTHOG_TOKEN) return;
  if (isInitialized || posthog.__loaded) return;

  posthog.init(POSTHOG_TOKEN, {
    api_host: POSTHOG_HOST,
    defaults: "2026-08-30",
    person_profiles: "always",
    capture_pageview: "history_change",
    capture_pageleave: true,
    capture_heatmaps: true,
    debug: process.env.NODE_ENV === "development",
  });
  isInitialized = true;
}

export function trackEvent(
  eventName: string,
  properties?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (!POSTHOG_TOKEN) return;
  if (!isInitialized && !posthog.__loaded) {
    initPostHog();
  }

  try {
    posthog.capture(eventName, properties);
  } catch {
    // Keep analytics non-blocking if blocked by network rules
  }
}
