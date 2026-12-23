import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display/400Regular';
import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { AppProvider } from '@mini-trading/shared/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { usePauseInBackground } from '@/hooks/use-pause-in-background';
import { SERVER_URL } from '@/lib/server-url';
import { AppNavigation } from '@/navigation';

export default function App() {
  const [areFontsLoaded, fontError] = useFonts({
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    DMSerifDisplay_400Regular,
  });
  usePauseInBackground();

  // If a font fails to load, the phone's own font is used instead.
  if (!areFontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView>
      <AppProvider serverUrl={SERVER_URL} storage={AsyncStorage}>
        <AppNavigation />
        <StatusBar style="dark" />
      </AppProvider>
    </GestureHandlerRootView>
  );
}
