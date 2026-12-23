import { COLORS, usePriceStatus } from '@mini-trading/shared/client';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStaticNavigation, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ReactNode } from 'react';
import { HomeScreen } from '@/components/home/home-screen';
import { CrashGuard } from '@/components/layout/crash-guard';
import { Header } from '@/components/layout/header';
import { TabIcon } from '@/components/layout/tab-icon';
import { SearchScreen } from '@/components/search/search-screen';
import { StockScreen } from '@/components/stock-detail/stock-screen';
import { WatchlistScreen } from '@/components/watchlist/watchlist-screen';
import type { TabParams } from '@/hooks/use-app-navigation';
import { useAnnounce } from '@/hooks/use-announce';
import { FONT_SIZES, FONTS } from '@/theme';

const screenLayout = ({ children }: { children: ReactNode }) => <CrashGuard>{children}</CrashGuard>;

const Tabs = createBottomTabNavigator<TabParams>({
  screenLayout,
  screenOptions: ({ route, navigation }) => ({
    header: () => <Header title={route.name} />,
    tabBarIcon: ({ color, focused }) => (
      <TabIcon name={route.name} color={color} isActive={focused} />
    ),
    tabBarLabelStyle: {
      fontFamily: navigation.isFocused() ? FONTS.semibold : FONTS.medium,
      fontSize: FONT_SIZES.tab,
    },
    // Large text doesn't fit in the bar.
    tabBarAllowFontScaling: false,
    tabBarInactiveTintColor: COLORS.muted,
    freezeOnBlur: true,
  }),
  screens: {
    Home: { screen: HomeScreen, options: { header: () => <Header /> } },
    Search: SearchScreen,
    Watchlist: WatchlistScreen,
  },
});

const Stack = createNativeStackNavigator({
  screenLayout,
  screenOptions: { headerShown: false },
  screens: { Tabs, Stock: StockScreen },
});

const Navigation = createStaticNavigation(Stack);

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.brand,
    background: COLORS.page,
    card: COLORS.card,
    border: COLORS.line,
  },
};

export function AppNavigation() {
  useAnnounce(usePriceStatus().label);
  return <Navigation theme={theme} />;
}
