'use client';

import { AppProvider, type DeviceStorage } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { SERVER_URL } from '@/lib/server-url';

const browserStorage: DeviceStorage = {
  getItem: async (key) => localStorage.getItem(key),
  setItem: async (key, value) => localStorage.setItem(key, value),
};

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider serverUrl={SERVER_URL} storage={browserStorage}>
      {children}
    </AppProvider>
  );
}
