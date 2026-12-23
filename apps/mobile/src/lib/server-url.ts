import { DEFAULT_SERVER_PORT } from '@mini-trading/shared';
import Constants from 'expo-constants';

// While developing, Expo knows the address of the computer it runs on. The server runs there too.
const computer = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';

export const SERVER_URL =
  process.env.EXPO_PUBLIC_SERVER_URL ?? `http://${computer}:${DEFAULT_SERVER_PORT}`;
