import {
  COLOR_CHANGES,
  COLORS,
  morphFades,
  zoomShapes,
  type PriceChartProps,
  type PriceRange,
  type ZoomShape,
} from '@mini-trading/shared/client';
import { CUT_OFF, PADDING } from '@/lib/chart-scale';

interface CandlesProps extends Pick<PriceChartProps, 'chart'> {
  livePrice: number;
  range: PriceRange;
  progress: number;
  morph: number;
  color: string;
  room: number;
  // Which candle the pointer is on.
  hovered?: number;
}

const pathOf = (shapes: ZoomShape[]) =>
  shapes
    .map(({ x, wickX, width, open, close, high, low }) => {
      const [left, right] = [x - width / 2, x + width / 2];
      return `M${left} ${open}H${right}V${close}H${left}ZM${wickX} ${high}V${low}`;
    })
    .join('');

const chartColor = (isUp: boolean) => (isUp ? COLORS.chartUp : COLORS.chartDown);
const mixColors = (from: string, to: string, share: number) =>
  `color-mix(in srgb, ${to} ${share * 100}%, ${from})`;

// Liveline's own candles can't follow our zoom, and always use its own colours.
export function Candles({
  chart,
  livePrice,
  range,
  progress,
  morph,
  color,
  room,
  hovered,
}: CandlesProps) {
  const { candles, candleZoom } = chart;
  const { shapes, joined } = zoomShapes(candleZoom, livePrice, range, progress, morph);
  const focus = hovered === undefined ? undefined : shapes[hovered];
  const half = candles.size / candles.span / 2;
  const priceY = (range.max - livePrice) / (range.max - range.min);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute"
      style={{ ...PADDING, right: room, opacity: morphFades(morph).candles }}
    >
      <svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        className="h-full"
        style={{ width: `${(1 - CUT_OFF) * 100}%` }}
      >
        <path
          d={`M0 ${priceY}H1`}
          stroke={color}
          strokeDasharray="4 4"
          opacity={0.4 * morph}
          vectorEffect="non-scaling-stroke"
        />
        {COLOR_CHANGES.map(({ isUp, endsUp }) => {
          const candleColor = mixColors(chartColor(isUp), chartColor(endsUp), joined);
          return (
            <path
              key={`${isUp}${endsUp}`}
              d={pathOf(shapes.filter((shape) => shape.isUp === isUp && shape.endsUp === endsUp))}
              className="fill-current stroke-current"
              // The candles take the line's colour as they fold into it.
              style={{ color: mixColors(color, candleColor, morph) }}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
        {focus && (
          <path
            d={`M0 0H${focus.x - half}V1H0ZM${focus.x + half} 0H1V1H${focus.x + half}Z`}
            className="fill-card/65"
          />
        )}
      </svg>
    </div>
  );
}
