import type { Analytics } from '@mini-trading/shared/client';

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// PostHog waits for the page to load, so it can't slow it down.
// Nothing depends on it: when it is blocked, events are dropped.
const loading = KEY && typeof window !== 'undefined' ? load(KEY).catch(() => undefined) : undefined;

async function load(key: string) {
  if (document.readyState !== 'complete') {
    await new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
  }
  const { startPostHog } = await import('./posthog');
  return startPostHog(key);
}

export const analytics: Analytics = {
  capture: (name, properties) =>
    void loading?.then((posthog) => posthog?.capture(name, properties)),
};

export const reportError = (error: unknown) =>
  void loading?.then((posthog) => posthog?.captureException(error));
