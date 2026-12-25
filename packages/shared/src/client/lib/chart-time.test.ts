import { expect, test } from 'vitest';
import { periodLines, realTimeAt, type PeriodLine } from './chart-time';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const FRIDAY_CLOSE = new Date(2026, 11, 18, 16).getTime();
const MONDAY_OPEN = new Date(2026, 11, 21, 9, 30).getTime();

const at = (...times: number[]) => times.map((time) => ({ time, price: 100 }));
const day = at(FRIDAY_CLOSE - 5 * MINUTE, MONDAY_OPEN, MONDAY_OPEN + 20 * MINUTE);
const week = at(FRIDAY_CLOSE - HOUR, FRIDAY_CLOSE - 15 * MINUTE, MONDAY_OPEN);
const timesOf = (points: { time: number }[]) => points.map(({ time }) => time);
const gaps = (times: number[]) => times.slice(1).map((time, index) => time - times[index]!);

test("each period's line has its own detail, then the older prices of longer ones", () => {
  const [dayLine, weekLine] = periodLines([day, week], false);
  expect(timesOf(dayLine!.line)).toEqual(timesOf([week[0]!, week[1]!, ...day]));
  expect(timesOf(weekLine!.line)).toEqual(timesOf(week));
});

test('a weekend takes one step, and pauses while the market is open keep their length', () => {
  const { line } = periodLines([day, week], true)[0]!;
  expect(gaps(timesOf(line))).toEqual([45, 10, 5, 20].map((minutes) => minutes * MINUTE));
});

test('the newest price stays at its real time', () => {
  expect(periodLines([day], true)[0]!.line.at(-1)!.time).toBe(day.at(-1)!.time);
});

test('simulated prices never stop, so nothing is left out', () => {
  const { line } = periodLines([day], false)[0]!;
  expect(timesOf(line)).toEqual(timesOf(day));
});

test('a price sits at the same place in every period', () => {
  const [dayLine, weekLine] = periodLines([day, week], true);
  const placeOf = ({ line }: PeriodLine, realTime: number) =>
    line.find((point) => point.realTime === realTime)!.time;
  for (const { time } of [week[0]!, week[2]!]) {
    expect(placeOf(weekLine!, time)).toBe(placeOf(dayLine!, time));
  }
});

test('a period is as long as its own prices, and a day at least one trading day', () => {
  const days = Array.from({ length: 6 }, (_, index) => MONDAY_OPEN + index * DAY);
  const year = periodLines([[], [], [], at(...days)], true)[3];
  expect(periodLines([day], true)[0]!.seconds).toBe(6.5 * 3600);
  expect(year!.seconds).toBeCloseTo(5 * 6.5 * 3600);
});

test('a place on the chart gives back the real time of its price', () => {
  const { line } = periodLines([day], true)[0]!;
  expect(realTimeAt(line, line[1]!.time)).toBe(MONDAY_OPEN);
  expect(realTimeAt(line, line[1]!.time - MINUTE)).toBe(MONDAY_OPEN);
  expect(realTimeAt(line, line.at(-1)!.time + HOUR)).toBe(day.at(-1)!.time);
});

test('a period that has not loaded has an empty line', () => {
  expect(periodLines([[], []], true)[0]!.line).toEqual([]);
});
