import { COLORS, usePriceStatus } from '@mini-trading/shared/client';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStaticNavigation, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '@/components/home/home-screen';
import { CrashGuard } from '@/components/layout/crash-guard';
import { Header } from '@/components/layout/header';
import { TabBar } from '@/components/layout/tab-bar';
import { SearchScreen } from '@/components/search/search-screen';
import { StockScreen } from '@/components/stock-detail/stock-screen';
import { WatchlistScreen } from '@/components/watchlist/watchlist-screen';
import type { TabParams } from '@/hooks/use-app-navigation';
import { useAnnounce } from '@/hooks/use-announce';

const Tabs = createBottomTabNavigator<TabParams>({
  tabBar: (props) => <TabBar {...props} />,
  screenLayout: ({ route, children }) => (
    <>
      <Header tab={route.name} />
      <CrashGuard>{children}</CrashGuard>
    </>
  ),
  screenOptions: { headerShown: false, freezeOnBlur: true },
  screens: { Home: HomeScreen, Search: SearchScreen, Watchlist: WatchlistScreen },
});

const Stack = createNativeStackNavigator({
  screenLayout: ({ children }) => <CrashGuard>{children}</CrashGuard>,
  screenOptions: { headerShown: false },
  screens: { Tabs, Stock: StockScreen },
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
