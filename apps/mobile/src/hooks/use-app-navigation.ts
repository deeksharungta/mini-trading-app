import { useNavigation, type NavigationProp } from '@react-navigation/native';

export type TabParams = { Home: undefined; Search: undefined; Watchlist: undefined };

type AppParams = TabParams & { Stock: { symbol: string } };

export const useAppNavigation = () => useNavigation<NavigationProp<AppParams>>();
