import type { PriceSourceName } from '../../stocks';
import type { Connection } from '../store/prices-slice';

export type PriceStatus = PriceSourceName | 'connecting' | 'reconnecting' | 'offline';

const SOURCE_LABELS = { live: 'Live from IEX', simulated: 'Simulated prices' };

export function priceStatus(
  source: PriceSourceName | undefined,
  connection: Connection,
  hasFailed: boolean,
): { status: PriceStatus; label: string } {
  if (!source && hasFailed) return { status: 'offline', label: 'Not connected' };
  // The first prices come with the list, so they aren't live until the connection is open.
  if (!source || (source === 'live' && connection === 'connecting')) {
    return { status: 'connecting', label: 'Connecting' };
  }
  if (connection === 'reconnecting') {
    const label = source === 'simulated' ? 'Simulated, reconnecting' : 'Reconnecting';
    return { status: 'reconnecting', label };
  }
  return { status: source, label: SOURCE_LABELS[source] };
}
