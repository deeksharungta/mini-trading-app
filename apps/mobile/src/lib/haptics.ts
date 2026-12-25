import {
  AndroidHaptics,
  impactAsync,
  ImpactFeedbackStyle,
  performAndroidHapticsAsync,
  selectionAsync,
} from 'expo-haptics';
import { Platform } from 'react-native';

const IS_ANDROID = Platform.OS === 'android';

// For a choice that changes, such as a tab or a period.
export function tapLightly() {
  if (IS_ANDROID) void performAndroidHapticsAsync(AndroidHaptics.Clock_Tick);
  else void selectionAsync();
}

// For something that gets done, such as adding a stock.
export function tapFirmly() {
  if (IS_ANDROID) void performAndroidHapticsAsync(AndroidHaptics.Context_Click);
  else void impactAsync(ImpactFeedbackStyle.Medium);
}
