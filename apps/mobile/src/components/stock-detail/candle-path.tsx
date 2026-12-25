import { COLORS, type ZoomShape } from '@mini-trading/shared/client';
import { Path, Skia, type SkHostRect } from '@shopify/react-native-skia';
import { interpolateColor, useDerivedValue, type SharedValue } from 'react-native-reanimated';

const WICK = 1;

interface CandlePathProps {
  zoomed: SharedValue<{ shapes: ZoomShape[]; joined: number }>;
  morph: SharedValue<number>;
  plot: SharedValue<SkHostRect>;
  endSpace: number;
  // The line's colour, which the candles take as they fold into it.
  color: string;
  isUp: boolean;
  endsUp: boolean;
}

const chartColor = (isUp: boolean) => (isUp ? COLORS.chartUp : COLORS.chartDown);

// All the candles that start and end a zoom in the same colours.
export function CandlePath({
  zoomed,
  morph,
  plot,
  endSpace,
  color,
  isUp,
  endsUp,
}: CandlePathProps) {
  const path = useDerivedValue(() => {
    const builder = Skia.PathBuilder.Make();
    const { x: left, y: top, width: plotWidth, height } = plot.get();
    const width = plotWidth * (1 - endSpace);
    for (const shape of morph.get() === 0 ? [] : zoomed.get().shapes) {
      if (shape.isUp !== isUp || shape.endsUp !== endsUp || shape.x < 0) continue;
      const body = Math.max(shape.width * width, WICK);
      builder.addRect({
        x: left + shape.x * width - body / 2,
        y: top + Math.min(shape.open, shape.close) * height,
        width: body,
        height: Math.max(Math.abs(shape.open - shape.close) * height, WICK),
      });
      builder.addRect({
        x: left + shape.wickX * width - WICK / 2,
        y: top + shape.high * height,
        width: WICK,
        height: (shape.low - shape.high) * height,
      });
    }
    return builder.detach();
  });
  const [startColor, endColor] = [chartColor(isUp), chartColor(endsUp)];
  const candleColor = useDerivedValue(() => {
    const own = interpolateColor(zoomed.get().joined, [0, 1], [startColor, endColor]);
    return interpolateColor(morph.get(), [0, 1], [color, own]);
  });
  return <Path path={path} color={candleColor} />;
}
