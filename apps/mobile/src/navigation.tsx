import { COLORS, usePriceStatus } from '@mini-trading/shared/client';
import {
  createBottomTabNavigator,
  type BottomTabNavigationOptions,
} from '@react-navigation/bottom-tabs';
import {
  createNavigationContainerRef,
  createStaticNavigation,
  DefaultTheme,
  type ParamListBase,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Animated, Easing, useWindowDimensions } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { HomeScreen } from '@/components/home/home-screen';
import { CrashGuard } from '@/components/layout/crash-guard';
import { Header } from '@/components/layout/header';
import { TabBar } from '@/components/layout/tab-bar';
import { SearchScreen } from '@/components/search/search-screen';
import { StockScreen } from '@/components/stock-detail/stock-screen';
import { WatchlistScreen } from '@/components/watchlist/watchlist-screen';
import type { TabParams } from '@/hooks/use-app-navigation';
import { useAnnounce } from '@/hooks/use-announce';
import { posthog } from '@/lib/analytics';

// The curve iPhones use when one page pushes another.
const PAGE_CHANGE: BottomTabNavigationOptions['transitionSpec'] = {
  animation: 'timing',
  config: { duration: 400, easing: Easing.bezier(0.32, 0.72, 0, 1) },
};

const Tabs = createBottomTabNavigator<TabParams>({
  tabBar: (props) => <TabBar {...props} />,
  screenLayout: ({ route, children }) => (
    <>
      <Header tab={route.name} />
      <CrashGuard>{children}</CrashGuard>
    </>
  ),
  screenOptions: {
    headerShown: false,
    freezeOnBlur: true,
    transitionSpec: PAGE_CHANGE,
  },
  screens: { Home: HomeScreen, Search: SearchScreen, Watchlist: WatchlistScreen },
});

const TabsView = Tabs.getComponent();

function TabsScreen() {
  const { width } = useWindowDimensions();
  const isMotionReduced = useReducedMotion();
  return (
    <TabsView
      screenOptions={{
        animation: isMotionReduced ? 'none' : 'shift',
        sceneStyleInterpolator: ({ current }) => ({
          sceneStyle: { transform: [{ translateX: Animated.multiply(current.progress, width) }] },
        }),
      }}
    />
  );
}

const Stack = createNativeStackNavigator({
  screenLayout: ({ children }) => <CrashGuard>{children}</CrashGuard>,
  screenOptions: { headerShown: false },
  screens: { Tabs: TabsScreen, Stock: StockScreen },
});

const Navigation = createStaticNavigation(Stack);
const navigation = createNavigationContainerRef<ParamListBase>();
let lastScreen: string | undefined;

function sendScreen() {
  const route = navigation.getCurrentRoute();
  if (!route || route.key === lastScreen) return;
  lastScreen = route.key;
  posthog?.screen(route.name, { ...route.params });
}

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.brand,
    background: COLORS.card,
    card: COLORS.card,
    border: COLORS.line,
  },
};

export function AppNavigation() {
  useAnnounce(usePriceStatus().label);
  return (
    <Navigation ref={navigation} theme={theme} onReady={sendScreen} onStateChange={sendScreen} />
  );
}
