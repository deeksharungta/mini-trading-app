import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { Newsreader_700Bold } from '@expo-google-fonts/newsreader/700Bold';
import { AppProvider } from '@mini-trading/shared/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { usePauseInBackground } from '@/hooks/use-pause-in-background';
import { SERVER_URL } from '@/lib/server-url';
import { AppNavigation } from '@/navigation';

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
  const isReady = areFontsLoaded || Boolean(fontError);
  usePauseInBackground();

  useEffect(() => {
    if (isReady) SplashScreen.hide();
  }, [isReady]);

  // If a font fails to load, the phone's own font is used instead.
  if (!isReady) return null;

  return (
    <GestureHandlerRootView>
      <AppProvider serverUrl={SERVER_URL} storage={AsyncStorage} waitForLists>
        <AppNavigation />
        <StatusBar style="dark" />
      </AppProvider>
    </GestureHandlerRootView>
  );
}
