import PostHog from 'posthog-react-native';

const KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY;

// Without a key, nothing is sent.
export const posthog = KEY
  ? new PostHog(KEY, {
      host: 'https://eu.i.posthog.com',
      personProfiles: 'never',
      captureAppLifecycleEvents: false,
      preloadFeatureFlags: false,
      disableSurveys: true,
      errorTracking: { autocapture: { uncaughtExceptions: true, unhandledRejections: true } },
    })
  : undefined;
