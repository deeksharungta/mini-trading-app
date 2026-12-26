import type { PriceSourceName } from '@mini-trading/shared';
import { PostHog } from 'posthog-node';

const LONGEST_STOP_MS = 3000;

export function startMonitoring(key: string) {
  const posthog = new PostHog(key, {
    host: 'https://eu.i.posthog.com',
    enableExceptionAutocapture: true,
  });
  // A new version stops this server, so send what is left first.
  process.once('SIGTERM', () => {
    void posthog.shutdown(LONGEST_STOP_MS).finally(() => process.exit());
  });
  return {
    onError: (error: Error) => posthog.captureException(error),
    onSwitch: (source: PriceSourceName) =>
      posthog.capture({ event: 'prices:source_switch', properties: { source } }),
  };
}
