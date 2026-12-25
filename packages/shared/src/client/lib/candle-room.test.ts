import { expect, test } from 'vitest';
import { mixRooms, roomFor, withRoom } from './candle-room';

test('makes the chart as tall as its candles', () => {
  const line = { min: 10, max: 20 };
  const candles = { min: 8, max: 23 };
  const room = roomFor(line, candles);
  expect(withRoom(line, room)).toEqual(candles);
  expect(withRoom(line, mixRooms(room, { above: 0, below: 0 }, 1))).toEqual(line);
});
