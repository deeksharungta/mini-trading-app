import { expect, test } from 'vitest';
import { scrollEdges } from './scroll-edges';

test.each([
  ['at the start', 0, 1000, { left: false, right: true }],
  ['in the middle', 300, 1000, { left: true, right: true }],
  ['at the end', 599.5, 1000, { left: true, right: false }],
  ['when everything fits', 0, 400, { left: false, right: false }],
])('finds the sides with more to show %s', (_, offset, total, edges) => {
  expect(scrollEdges(offset, 400, total)).toEqual(edges);
});
