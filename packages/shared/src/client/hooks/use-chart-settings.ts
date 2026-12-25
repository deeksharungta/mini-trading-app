'use client';

import { useDispatch } from 'react-redux';
import type { Period } from '../../history';
import { chartTypeToggled, periodChanged } from '../store/chart-slices';
import { useAppSelector } from '../store/store';

export function usePeriod() {
  const dispatch = useDispatch();
  const period = useAppSelector((state) => state.period);
  return { period, setPeriod: (next: Period) => dispatch(periodChanged(next)) };
}

export function useChartType() {
  const dispatch = useDispatch();
  const isCandles = useAppSelector((state) => state.chartType === 'candles');
  return { isCandles, toggleChartType: () => dispatch(chartTypeToggled()) };
}
