import { useReducedMotion } from 'react-native-reanimated';

// Reanimated's CSS transitions don't check the phone's Reduce Motion setting.
export const useTransitionTime = (time: number) => (useReducedMotion() ? 0 : time);
