import { useNavigation, type NavigationProp } from '@react-navigation/native';

export type TabParams = { Home: undefined };

export const useAppNavigation = () => useNavigation<NavigationProp<TabParams>>();
