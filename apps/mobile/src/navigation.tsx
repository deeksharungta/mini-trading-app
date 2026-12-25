import { COLORS, usePriceStatus } from '@mini-trading/shared/client';
import {
  createBottomTabNavigator,
  type BottomTabNavigationOptions,
} from '@react-navigation/bottom-tabs';
import { createStaticNavigation, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Animated, Easing } from 'react-native';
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
import { space } from '@/theme';

// The old page is gone halfway, before the new one shows, so their text never overlaps.
const PAGE_CHANGE: BottomTabNavigationOptions = {
  transitionSpec: {
    animation: 'timing',
    config: { duration: 350, easing: Easing.out(Easing.quad) },
  },
  sceneStyleInterpolator: ({ current: { progress } }) => ({
    sceneStyle: {
      opacity: progress.interpolate({
        inputRange: [-0.5, 0, 0.5],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      }),
      transform: [{ translateX: Animated.multiply(progress, space(10)) }],
    },
  }),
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
    ...PAGE_CHANGE,
  },
  screens: { Home: HomeScreen, Search: SearchScreen, Watchlist: WatchlistScreen },
});

const TabsView = Tabs.getComponent();

// The library doesn't check Reduce Motion itself.
function TabsScreen() {
  return <TabsView screenOptions={{ animation: useReducedMotion() ? 'none' : 'fade' }} />;
}

const Stack = createNativeStackNavigator({
  screenLayout: ({ children }) => <CrashGuard>{children}</CrashGuard>,
  screenOptions: { headerShown: false },
  screens: { Tabs: TabsScreen, Stock: StockScreen },
});

const Navigation = createStaticNavigation(Stack);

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
  return <Navigation theme={theme} />;
}
