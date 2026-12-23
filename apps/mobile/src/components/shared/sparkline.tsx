import type { Quote } from '@mini-trading/shared';
import { sparklinePath, useDayHistory, type Change } from '@mini-trading/shared/client';
import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { DIRECTION_COLORS, SPARKLINE } from '@/theme';
import { Skeleton } from './skeleton';

const { width: WIDTH, height: HEIGHT, lineHeight: LINE_HEIGHT } = SPARKLINE;

export function Sparkline({ quote, change }: { quote: Quote; change: Change }) {
  const { data: points, isPending } = useDayHistory(quote.symbol);
  if (isPending) return <Skeleton width={WIDTH} height={LINE_HEIGHT} />;
  if (!points?.length) return <View style={{ width: WIDTH }} />;
  const color = DIRECTION_COLORS[change.direction];
  const line = sparklinePath(
    [...points.map(({ price }) => price), quote.price],
    WIDTH,
    LINE_HEIGHT,
  );
  return (
    <Svg width={WIDTH} height={HEIGHT} viewBox={`0 -1 ${WIDTH} ${HEIGHT}`}>
      <Defs>
        <LinearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.22} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={`${line}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`} fill="url(#fill)" />
      <Path d={line} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
    </Svg>
  );
}
