import {
  AndroidHaptics,
  impactAsync,
  ImpactFeedbackStyle,
  performAndroidHapticsAsync,
} from 'expo-haptics';
import { Platform } from 'react-native';

const IS_ANDROID = Platform.OS === 'android';

export function tapLightly() {
  if (IS_ANDROID) void performAndroidHapticsAsync(AndroidHaptics.Virtual_Key);
  else void impactAsync(ImpactFeedbackStyle.Light);
}

// For something that gets done, such as adding a stock.
export function tapFirmly() {
  if (IS_ANDROID) void performAndroidHapticsAsync(AndroidHaptics.Long_Press);
  else void impactAsync(ImpactFeedbackStyle.Medium);
}
