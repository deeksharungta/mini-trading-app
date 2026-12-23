'use client';

import { AppProvider, type DeviceStorage } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';

const browserStorage: DeviceStorage = {
  getItem: async (key) => localStorage.getItem(key),
  setItem: async (key, value) => localStorage.setItem(key, value),
};

export function Providers({ children }: { children: ReactNode }) {
  return <AppProvider storage={browserStorage}>{children}</AppProvider>;
}
