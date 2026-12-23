import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { AppProvider, COLORS } from '@mini-trading/shared/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/shared/footer';

export default function App() {
  const [areFontsLoaded, fontError] = useFonts({
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
  });
  // If a font fails to load, the phone's own font is used instead.
  if (!areFontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <AppProvider storage={AsyncStorage}>
        <SafeAreaView style={styles.screen}>
          <Header />
          <View style={styles.content} />
          <Footer />
        </SafeAreaView>
      </AppProvider>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.page },
  content: { flex: 1 },
});
