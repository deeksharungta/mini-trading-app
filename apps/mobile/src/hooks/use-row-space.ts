import type { Stock } from '@mini-trading/shared';
import { formatPrice } from '@mini-trading/shared/client';
import { createContext, use } from 'react';
import { useWindowDimensions } from 'react-native';
import { LOGO_SIZE, SCREEN_MARGIN, space } from '@/theme';
import { useTextScale } from './use-text-scale';

const SMALLEST_PRICE = space(19);
const SMALLEST_NAME = space(20);
const SMALLEST_CHART = space(10);
export const ROW_GAP = space(3);
// The width of one digit in a row's price.
const DIGIT = 9;

const RowSpace = createContext({ price: SMALLEST_PRICE, chart: 0 });
export const RowSpaceProvider = RowSpace.Provider;
export const useRowSpace = () => use(RowSpace);

// The rows of a list can't see each other, so the longest price sets the space for all of them.
// The chart gets what is left after the name, or nothing when that is too small to read.
export function useListSpace(stocks: Stock[] = []) {
  const { width } = useWindowDimensions();
  const textScale = useTextScale();
  const digits = Math.max(0, ...stocks.map(({ price }) => formatPrice(price).length));
  const price = Math.max(SMALLEST_PRICE, digits * DIGIT * textScale);
  const name = SMALLEST_NAME * textScale;
  const chart = width - 2 * SCREEN_MARGIN - LOGO_SIZE - 3 * ROW_GAP - price - name;
  return { price, chart: chart < SMALLEST_CHART ? 0 : chart };
}
