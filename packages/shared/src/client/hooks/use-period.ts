'use client';

import { useDispatch } from 'react-redux';
import type { Period } from '../../history';
import { periodChanged } from '../store/period-slice';
import { useAppSelector } from './use-app-selector';

export function usePeriod() {
  const dispatch = useDispatch();
  const period = useAppSelector((state) => state.period);
  return { period, setPeriod: (next: Period) => dispatch(periodChanged(next)) };
}
