import { AnalyticsExtensions, ErrorTrackingExtensions } from 'posthog-js/dist/extension-bundles';
import posthog from 'posthog-js/dist/module.slim.no-external';
import { POSTHOG_PATH } from './constants';

export function startPostHog(key: string) {
  posthog.init(key, {
    api_host: POSTHOG_PATH,
    ui_host: 'https://eu.posthog.com',
    defaults: '2026-08-30',
    // Nothing is saved in the browser, so no cookie banner is needed.
    cookieless_mode: 'always',
    person_profiles: 'never',
    autocapture: false,
    capture_exceptions: true,
    advanced_disable_flags: true,
    extensionClasses: {
      historyAutocapture: AnalyticsExtensions.historyAutocapture,
      ...ErrorTrackingExtensions,
    },
  });
  return posthog;
}
