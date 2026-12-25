import { PERIODS } from '@mini-trading/shared';
import { PERIOD_INFO, usePeriod } from '@mini-trading/shared/client';
import { PillTabs } from '@/components/ui/pill-tabs';

export function PeriodTabs() {
  const { period, setPeriod } = usePeriod();
  return (
    <PillTabs
      options={PERIODS}
      selected={period}
      onSelect={setPeriod}
      label={(option) => PERIOD_INFO[option].label}
    />
  );
}
