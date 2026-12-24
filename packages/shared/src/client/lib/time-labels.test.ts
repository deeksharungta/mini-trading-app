import { expect, test } from 'vitest';
import { PERIODS } from '../../history';
import { timeLabels } from './time-labels';

const END = new Date(2026, 11, 24, 14, 30).getTime();

test('a day has a label at round hours', () => {
  const hours = timeLabels(END, '1D', 0.05).map(({ time }) => new Date(time).getHours());
  expect(hours).toEqual([20, 0, 4, 8, 12]);
});

test('a week has a label where each day starts', () => {
  const labels = timeLabels(END, '1W', 0.05).map(({ time }) => new Date(time));
  expect(labels.map((date) => date.getDate())).toEqual([19, 20, 21, 22, 23, 24]);
  expect(labels.every((date) => date.getHours() === 0)).toBe(true);
});

test('a label sits where its time is on the line', () => {
  const [label] = timeLabels(END, '1M', 0).slice(-1);
  expect(label!.position).toBeCloseTo(1 - (END - label!.time) / (30 * 86_400_000));
});

test.each(PERIODS)('%s has a few labels, all inside the chart', (period) => {
  const labels = timeLabels(END, period, 0.05);
  expect(labels.length).toBeGreaterThanOrEqual(4);
  expect(labels.length).toBeLessThanOrEqual(7);
  expect(labels.every(({ position }) => position > 0 && position < 1)).toBe(true);
});
