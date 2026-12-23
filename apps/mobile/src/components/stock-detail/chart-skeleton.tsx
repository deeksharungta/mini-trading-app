import { COLORS, DRAWINGS } from '@mini-trading/shared/client';
import Svg, { Path } from 'react-native-svg';
import { Pulse } from '@/components/shared/pulse';

export function ChartSkeleton() {
  return (
    <Pulse>
      <Svg
        accessible
        accessibilityLabel="Loading chart"
        width="100%"
        height="100%"
        viewBox="0 -4 100 48"
        preserveAspectRatio="none"
      >
        <Path d={`${DRAWINGS.chartSkeleton}V40H0Z`} fill={COLORS.tint} />
        <Path
          d={DRAWINGS.chartSkeleton}
          fill="none"
          stroke={COLORS.line}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </Svg>
    </Pulse>
  );
}
