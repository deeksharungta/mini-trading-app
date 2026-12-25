import { candleShapes, windowOf, type CandleShape } from './candle-shapes';
import { joinBars, withLivePrice, type CandleSet, type PeriodCandles } from './candles';
import type { PriceRange } from './price-labels';

// Small candles turn into bigger ones after this much of a zoom, when they are close together.
const JOIN_START = 0.4;

// Which bigger candle a small one becomes a slice of.
interface Slice {
  whole: number;
  place: number;
  count: number;
}

interface ZoomStep {
  small: CandleSet;
  big: CandleSet;
  // All of the longer period in candles as small as the shorter one's, so both look like one chart.
  detail: CandleSet;
  slices: Slice[];
}

function slicesOf(detail: CandleSet, big: CandleSet): Slice[] {
  let whole = 0;
  const wholes = detail.candles.map(({ time }) => {
    const middle = time + detail.size / 2;
    while (whole < big.candles.length - 1 && big.candles[whole + 1]!.time <= middle) whole += 1;
    return whole;
  });
  return wholes.map((index, at) => {
    const first = wholes.indexOf(index);
    return { whole: index, place: at - first, count: wholes.lastIndexOf(index) - first + 1 };
  });
}

// One step for each period a zoom passes through. Expects the shortest period first.
export function zoomSteps(periods: PeriodCandles[]): ZoomStep[] {
  const loaded = periods.filter(({ candles }) => candles.length > 0);
  return loaded.slice(1).map((big, index) => {
    const small = loaded[index]!;
    const size = big.barSize * Math.max(Math.round(small.size / big.barSize), 1);
    const start = small.candles[0]!.time;
    const older = joinBars(big.bars, size).filter(({ time }) => time < start);
    const detail = { ...small, candles: [...older, ...small.candles] };
    return { small, big, detail, slices: slicesOf(detail, big) };
  });
}

export interface CandleZoom {
  steps: ZoomStep[];
  from: CandleSet;
  to: CandleSet;
}

export interface ZoomShape extends CandleShape {
  wickX: number;
  // The colour it turns into.
  endsUp: boolean;
}

// At the end, the slices side by side look exactly like the whole candle.
function joinShape(part: CandleShape, whole: CandleShape, slice: Slice, joined: number): ZoomShape {
  'worklet';
  const mix = (from: number, to: number) => {
    'worklet';
    return from + (to - from) * joined;
  };
  const width = whole.width / slice.count;
  const isMiddle = slice.place === Math.floor(slice.count / 2);
  const x = mix(part.x, whole.x - whole.width / 2 + width * (slice.place + 0.5));
  // Prices go from the top down, so the highest one has the smallest place.
  const [top, bottom] = [Math.min(whole.open, whole.close), Math.max(whole.open, whole.close)];
  return {
    x,
    wickX: isMiddle ? mix(part.x, whole.x) : x,
    width: mix(part.width, width),
    open: mix(Math.min(part.open, part.close), top),
    close: mix(Math.max(part.open, part.close), bottom),
    high: mix(part.high, isMiddle ? whole.high : top),
    low: mix(part.low, isMiddle ? whole.low : bottom),
    isUp: part.isUp,
    endsUp: whole.isUp,
  };
}

// The candles at one moment, and how far the small ones have turned into the bigger ones.
export function zoomShapes(
  { steps, from, to }: CandleZoom,
  livePrice: number,
  range: PriceRange,
  progress: number,
  morph: number,
): { shapes: ZoomShape[]; joined: number } {
  'worklet';
  if (steps.length === 0) {
    const shapes = candleShapes(withLivePrice(to, livePrice), range, morph);
    return {
      shapes: shapes.map((shape) => ({ ...shape, wickX: shape.x, endsUp: shape.isUp })),
      joined: 0,
    };
  }
  const span = from.span * (to.span / from.span) ** progress;
  let index = 0;
  while (index < steps.length - 1 && steps[index]!.big.span < span) index += 1;
  const { small, big, detail, slices } = steps[index]!;
  const share = Math.log(span / small.span) / Math.log(big.span / small.span);
  const start = windowOf(small).end;
  const window = { span, end: start + (windowOf(big).end - start) * share };
  const late = Math.min(Math.max((share - JOIN_START) / (1 - JOIN_START), 0), 1);
  const joined = late * late * (3 - 2 * late);
  const parts = candleShapes(withLivePrice(detail, livePrice), range, morph, window);
  const wholes = candleShapes(withLivePrice(big, livePrice), range, morph, window);
  const shapes = parts.map((part, at) => {
    const slice = slices[at]!;
    return joinShape(part, wholes[slice.whole]!, slice, joined);
  });
  return { shapes, joined };
}

// Every mix of colours a candle can start and end with.
export const COLOR_CHANGES = [
  { isUp: true, endsUp: true },
  { isUp: false, endsUp: false },
  { isUp: true, endsUp: false },
  { isUp: false, endsUp: true },
];
