import { PERIODS } from '@mini-trading/shared';
import { usePeriod } from '@mini-trading/shared/client';
import { PillTabs } from './pill-tabs';

export function PeriodTabs() {
  const { period, setPeriod } = usePeriod();
  return <PillTabs options={PERIODS} selected={period} onSelect={setPeriod} />;
}
