import { initPostHog } from "./lib/analytics";

try {
  initPostHog();
} catch {
  // Prevent analytics initialization errors from affecting app hydration
}
