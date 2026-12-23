import { focusManager } from '@mini-trading/shared/client';
import { useEffect } from 'react';
import { AppState } from 'react-native';

export function usePauseInBackground() {
  useEffect(() => {
    // iOS says "inactive" while the app is still visible, such as under Control Center.
    const subscription = AppState.addEventListener('change', (state) =>
      focusManager.setFocused(state !== 'background'),
    );
    return () => subscription.remove();
  }, []);
}
