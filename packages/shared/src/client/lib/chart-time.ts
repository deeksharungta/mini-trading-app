import { PERIODS, type HistoryPoint, type Period } from '../../history';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const TRADING_DAY = 6.5 * HOUR;
// Longer than any pause while the market is open, and shorter than any night.
const CLOSED = 4 * HOUR;

// How much room the chart gives to the hours when the market is closed: one step of that period.
const CLOSED_ROOM: Record<Period, number> = {
  '1D': 5 * MINUTE,
  '1W': 15 * MINUTE,
  '1M': 30 * MINUTE,
  '1Y': TRADING_DAY,
  '5Y': 5 * TRADING_DAY,
};

export interface ChartPoint {
  // Where the point sits on the chart, which leaves out the hours when the market is closed.
  time: number;
  realTime: number;
  price: number;
}

export interface PeriodLine {
  line: ChartPoint[];
  // How much of the line the period shows.
  seconds: number;
}

// Expects one history for each period, the shortest first.
export function periodLines(histories: HistoryPoint[][], isLive: boolean): PeriodLine[] {
  const all = joinHistories(
    histories.map((points, index) =>
      points.map((point) => ({ ...point, room: CLOSED_ROOM[PERIODS[index]!] })),
    ),
  );
  const realTimes = all.map(({ time }) => time);
  const chartTimes = isLive ? leaveOutClosedHours(all) : realTimes;
  const end = chartTimes.at(-1) ?? 0;

  return histories.map((points, index) => {
    const line = joinHistories(histories.slice(index));
    const times = valuesAt(
      line.map(({ time }) => time),
      realTimes,
      chartTimes,
    );
    const shown = line.map(({ time, price }, at) => ({ time: times[at]!, realTime: time, price }));
    const start = shown.find(({ realTime }) => realTime === points[0]?.time)?.time ?? end;
    return {
      line: shown,
      // On a Monday morning, the last 24 hours have almost no prices of their own.
      seconds: Math.max(end - start, TRADING_DAY) / 1000,
    };
  });
}

// Groups points by the clock, so a new price at the end doesn't change which older ones are kept.
export function thinOut(points: HistoryPoint[], most: number) {
  if (points.length <= most) return points;
  const gaps = points.slice(1).map(({ time }, index) => time - points[index]!.time);
  // The middle one, because the newest price comes sooner and nights last longer.
  const usualGap = gaps.sort((a, b) => a - b)[Math.floor(gaps.length / 2)]!;
  const groupTime = usualGap * Math.ceil(points.length / most);
  const groupOf = ({ time }: HistoryPoint) => Math.floor(time / groupTime);
  return points.filter((point, index) => {
    const before = points[index - 1];
    const isNewest = index === points.length - 1;
    return !before || isNewest || groupOf(before) !== groupOf(point);
  });
}

// The shortest period comes first, so recent prices keep the most detail.
function joinHistories<Point extends HistoryPoint>(histories: Point[][]) {
  let line: Point[] = [];
  for (const points of histories) {
    const start = line[0]?.time ?? Infinity;
    line = [...points.filter((point) => point.time < start), ...line];
  }
  return line;
}

// Works back from the newest price, which stays at its real time.
function leaveOutClosedHours(line: (HistoryPoint & { room: number })[]) {
  const times = line.map(({ time }) => time);
  for (let index = line.length - 2; index >= 0; index -= 1) {
    const { time, room } = line[index]!;
    const gap = line[index + 1]!.time - time;
    times[index] = times[index + 1]! - (gap > CLOSED ? room : gap);
  }
  return times;
}

// Reads a line at other places than its own points. Expects both lists from lowest to highest.
export function valuesAt(places: number[], linePlaces: number[], values: number[]) {
  let next = 0;
  return places.map((place) => {
    while (next < linePlaces.length - 1 && linePlaces[next]! < place) next += 1;
    const after = linePlaces[next]!;
    const before = linePlaces[next - 1];
    if (before === undefined || place >= after) return values[next]!;
    const share = (place - before) / (after - before);
    return values[next - 1]! + (values[next]! - values[next - 1]!) * share;
  });
}

// The real time of the first price at or after this place on the chart.
export const realTimeAt = (line: ChartPoint[], time: number) =>
  (line.find((point) => point.time >= time) ?? line.at(-1)!).realTime;
