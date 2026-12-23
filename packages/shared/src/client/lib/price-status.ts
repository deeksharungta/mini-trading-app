import type { PriceSourceName } from '../../stocks';
import type { Connection } from '../store/prices-slice';

export type PriceStatus = PriceSourceName | 'connecting' | 'reconnecting';

const SOURCE_LABELS = { live: 'Live from IEX', simulated: 'Simulated prices' };

export function priceStatus(
  source: PriceSourceName | undefined,
  connection: Connection,
): { status: PriceStatus; label: string } {
  if (!source) return { status: 'connecting', label: 'Connecting' };
  if (connection === 'reconnecting') {
    const label = source === 'simulated' ? 'Simulated, reconnecting' : 'Reconnecting';
    return { status: 'reconnecting', label };
  }
  return { status: source, label: SOURCE_LABELS[source] };
}
