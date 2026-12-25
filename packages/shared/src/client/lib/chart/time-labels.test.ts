import { expect, test } from 'vitest';
import { PERIODS } from '../../../history';
import { periodLines } from './chart-time';
import { timeLabels } from './time-labels';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const END = new Date(2026, 11, 24, 14, 30).getTime();
const LENGTHS = [DAY, 7 * DAY, 30 * DAY, 365 * DAY, 5 * 365 * DAY];

const historiesWith = (steps: number[]) =>
  LENGTHS.map((length, index) => {
    const step = steps[index]!;
    return Array.from({ length: length / step + 1 }, (_, at) => ({
      time: END - length + at * step,
      price: 100,
    }));
  });

// Open from 9:30 to 16:00, from Monday to Friday.
function isOpen({ time }: { time: number }) {
  const date = new Date(time);
  const hour = date.getHours() + date.getMinutes() / 60;
  return date.getDay() % 6 !== 0 && hour >= 9.5 && hour < 16;
}
const marketHistories = historiesWith([5 * MINUTE, 15 * MINUTE, 30 * MINUTE, DAY, 7 * DAY]).map(
  (points, index) => (index < 3 ? points.filter(isOpen) : points),
);

const simulated = periodLines(
  historiesWith([5 * MINUTE, 30 * MINUTE, 2 * HOUR, DAY, 7 * DAY]),
  false,
);
const live = periodLines(marketHistories, true);

test('a day has a label at round hours', () => {
  const hours = timeLabels(simulated[0]!, '1D').map(({ time }) => new Date(time).getHours());
  expect(hours).toEqual([16, 20, 0, 4, 8, 12]);
});

test('a trading day has a label every hour, and none while the market is closed', () => {
  const hours = timeLabels(live[0]!, '1D').map(({ time }) => new Date(time).getHours());
  expect(hours).toEqual([15, 10, 11, 12, 13, 14]);
});

test('a week has a label where each day starts', () => {
  const labels = timeLabels(simulated[1]!, '1W').map(({ time }) => new Date(time));
  expect(labels.map((date) => date.getDate())).toEqual([18, 19, 20, 21, 22, 23, 24]);
  expect(labels.every((date) => date.getHours() === 0)).toBe(true);
});

test('a trading week has a label at each open, and none for the weekend', () => {
  const labels = timeLabels(live[1]!, '1W').map(({ time }) => new Date(time));
  expect(labels.map((date) => date.getDate())).toEqual([18, 21, 22, 23, 24]);
  expect(labels.every((date) => date.getHours() === 9)).toBe(true);
});

test('5 years have a label for the same month of each year', () => {
  // Weekly prices are on Mondays, and one of those is 1 January.
  const weeks = Array.from({ length: 261 }, (_, index) => ({
    time: END - (260 - index) * 7 * DAY - (index < 260 ? 3 * DAY : 0),
    price: 100,
  }));
  const labels = timeLabels(periodLines([[], [], [], [], weeks], true)[4]!, '5Y');
  expect(labels.map(({ time }) => new Date(time).getMonth())).toEqual([11, 11, 11, 11]);
});

test('a label sits where its price is on the line', () => {
  const label = timeLabels(simulated[2]!, '1M').at(-1)!;
  expect(label.position).toBeCloseTo(1 - (END - label.time) / (30 * DAY));
});

test.each([
  ['simulated', simulated],
  ['live', live],
])('%s periods have a few labels, all inside the chart', (_, lines) => {
  lines.forEach((line, index) => {
    const labels = timeLabels(line, PERIODS[index]!);
    expect(labels.length).toBeGreaterThanOrEqual(4);
    expect(labels.length).toBeLessThanOrEqual(7);
    expect(labels.every(({ position }) => position > 0 && position < 1)).toBe(true);
  });
});
