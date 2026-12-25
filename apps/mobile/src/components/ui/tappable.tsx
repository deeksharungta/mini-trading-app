import { Pressable, type PressableProps } from 'react-native';
import { tapLightly } from '@/lib/haptics';

export interface TappableProps extends PressableProps {
  haptic?: () => void;
}

// Every button uses this, so each tap can be felt.
export function Tappable({ haptic = tapLightly, onPress, ...props }: TappableProps) {
  return (
    <Pressable
      onPress={(event) => {
        haptic();
        onPress?.(event);
      }}
      {...props}
    />
  );
}
