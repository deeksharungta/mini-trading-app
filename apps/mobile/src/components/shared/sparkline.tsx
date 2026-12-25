import type { Period, Quote } from '@mini-trading/shared';
import { sparklinePath, useHistory, type Change } from '@mini-trading/shared/client';
import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { useRowSpace } from '@/hooks/use-row-space';
import { DIRECTION_COLORS, SPARKLINE } from '@/theme';
import { Skeleton } from './skeleton';

interface SparklineProps {
  quote: Quote;
  change?: Change;
  period?: Period;
  width?: number;
  height?: number;
}

export function Sparkline({
  quote,
  change,
  period = '1D',
  width: widest = SPARKLINE.width,
  height = SPARKLINE.height,
}: SparklineProps) {
  const width = Math.min(widest, useRowSpace().chart);
  // Leaves room for the colour below the lowest price.
  const lineHeight = height * SPARKLINE.lineShare;
  const { data: points, isPending } = useHistory(quote.symbol, period);
  if (!width) return null;
  if (isPending) return <Skeleton width={width} height={lineHeight} />;
  if (!points?.length) return <View style={{ width, height }} />;
  const color = DIRECTION_COLORS[change?.direction ?? 'flat'];
  const line = sparklinePath([...points.map(({ price }) => price), quote.price], width, lineHeight);
  return (
    <Svg width={width} height={height} viewBox={`0 -1 ${width} ${height}`}>
      <Defs>
        <LinearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.22} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={`${line}L${width} ${height}L0 ${height}Z`} fill="url(#fill)" />
      <Path d={line} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
    </Svg>
  );
}
