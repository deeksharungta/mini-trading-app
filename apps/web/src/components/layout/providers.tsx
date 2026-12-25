'use client';

import { AppProvider } from '@mini-trading/shared/client';
import type { ReactNode } from 'react';
import { browserStorage } from '@/lib/browser';
import { SERVER_URL } from '@/lib/constants';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider serverUrl={SERVER_URL} storage={browserStorage}>
      {children}
    </AppProvider>
  );
}
