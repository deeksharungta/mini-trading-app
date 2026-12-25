'use client';

import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { AppProvider, type DeviceStorage } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL ?? `http://localhost:${DEFAULT_SERVER_PORT}`;

const browserStorage: DeviceStorage = {
  getItem: async (key) => localStorage.getItem(key),
  setItem: async (key, value) => localStorage.setItem(key, value),
  onChange(key, listener) {
    const onStorage = (event: StorageEvent) => event.key === key && listener(event.newValue);
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  },
};

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider serverUrl={SERVER_URL} storage={browserStorage}>
      {children}
    </AppProvider>
  );
}
