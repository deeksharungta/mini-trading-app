import { setUpTests } from 'react-native-reanimated';

setUpTests();

// These need a real phone. The chart's label still says what it shows.
jest.mock('react-native-livechart', () => ({
  LiveChart: jest.requireActual('react-native').View,
}));
jest.mock('@shopify/react-native-skia', () => ({}));
jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: jest.requireActual('react-native').View,
}));
jest.mock('expo-splash-screen');
jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
