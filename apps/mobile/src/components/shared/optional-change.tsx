import { COLORS, type Change } from '@mini-trading/shared/client';
import { space } from '@/theme';
import { PercentChange } from './percent-change';
import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';

// The change for a period that may still be loading, or may have failed.
export function OptionalChange({ change, isLoading }: { change?: Change; isLoading?: boolean }) {
  if (change) return <PercentChange change={change} />;
  if (isLoading) return <Skeleton width={space(12)} height={space(4)} />;
  return <Text color={COLORS.muted}>–</Text>;
}
