import type { Period, Quote } from '@mini-trading/shared';
import {
  CHART_COLORS,
  sparklinePath,
  useListHistory,
  type Change,
} from '@mini-trading/shared/client';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { FadeFill } from '@/components/ui/fade-fill';
import { Skeleton } from '@/components/ui/skeleton';
import { useRowSpace } from '@/hooks/use-space';
import { SPARKLINE } from '@/theme';

export interface SparklineSize {
  width: number;
  height: number;
}

interface SparklineProps {
  quote: Quote;
  change?: Change;
  period: Period;
  size: SparklineSize;
}

export function Sparkline({ quote, change, period, size }: SparklineProps) {
  const { height } = size;
  const width = Math.min(size.width, useRowSpace().chart);
  // Leaves room for the colour below the lowest price.
  const lineHeight = height * SPARKLINE.lineShare;
  const { points, isPending } = useListHistory(quote.symbol, period);
  if (!width) return null;
  if (isPending) return <Skeleton width={width} height={lineHeight} />;
  if (!points?.length) return <View style={{ width, height }} />;
  const color = CHART_COLORS[change?.direction ?? 'flat'];
  const line = sparklinePath([...points.map(({ price }) => price), quote.price], width, lineHeight);
  return (
    <Svg width={width} height={height} viewBox={`0 -1 ${width} ${height}`}>
      <FadeFill shape={`${line}L${width} ${height}L0 ${height}Z`} color={color} />
      <Path d={line} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
    </Svg>
  );
}
