'use client';

import { useDispatch } from 'react-redux';
import { chartTypeToggled } from '../store/chart-type-slice';
import { useAppSelector } from './use-app-selector';

export function useChartType() {
  const dispatch = useDispatch();
  const isCandles = useAppSelector((state) => state.chartType === 'candles');
  return { isCandles, toggleChartType: () => dispatch(chartTypeToggled()) };
}
