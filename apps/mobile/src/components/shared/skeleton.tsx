import { COLORS } from '@mini-trading/shared/client';
import { View } from 'react-native';
import { RADII } from '@/theme';
import { Pulse } from './pulse';

interface SkeletonProps {
  width: number;
  height: number;
  radius?: number;
}

export function Skeleton({ width, height, radius = RADII.skeleton }: SkeletonProps) {
  return (
    <Pulse>
      <View style={{ width, height, borderRadius: radius, backgroundColor: COLORS.line }} />
    </Pulse>
  );
}
