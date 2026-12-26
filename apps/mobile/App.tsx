import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { Newsreader_700Bold } from '@expo-google-fonts/newsreader/700Bold';
import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import { AppProvider, focusManager } from '@mini-trading/shared/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { posthog } from '@/lib/analytics';
import { AppNavigation } from '@/navigation';

// While developing, Expo knows the address of the computer it runs on. The server runs there too.
const computer = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';

const SERVER_URL =
  process.env.EXPO_PUBLIC_SERVER_URL ?? `http://${computer}:${DEFAULT_SERVER_PORT}`;

// The splash screen stays until the fonts are ready, so there is no blank screen in between.
SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ fade: true, duration: 300 });

export default function App() {
  const [areFontsLoaded, fontError] = useFonts({
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Newsreader_700Bold,
  });
  // If a font fails to load, the phone's own font is used instead.
  const isReady = areFontsLoaded || Boolean(fontError);
  usePauseInBackground();

  useEffect(() => {
    if (isReady) SplashScreen.hide();
  }, [isReady]);

  return (
    <GestureHandlerRootView>
      {/* Already here while the fonts load, so the prices load at the same time. */}
      <AppProvider serverUrl={SERVER_URL} storage={AsyncStorage} analytics={posthog} waitForLists>
        {isReady && <AppNavigation />}
        <StatusBar style="dark" />
      </AppProvider>
    </GestureHandlerRootView>
  );
}

function usePauseInBackground() {
  useEffect(() => {
    // iOS says "inactive" while the app is still visible, such as under Control Center.
    const subscription = AppState.addEventListener('change', (state) =>
      focusManager.setFocused(state !== 'background'),
    );
    return () => subscription.remove();
  }, []);
}
