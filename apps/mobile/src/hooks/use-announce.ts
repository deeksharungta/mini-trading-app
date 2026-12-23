import { useEffect } from 'react';
import { AccessibilityInfo } from 'react-native';

// VoiceOver has no live regions, so changes are read out this way on both platforms.
export function useAnnounce(message: string) {
  useEffect(() => AccessibilityInfo.announceForAccessibility(message), [message]);
}
