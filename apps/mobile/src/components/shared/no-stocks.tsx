import { Message } from '@/components/ui/message';
import { WaitingRows } from './waiting-rows';

export function NoStocks() {
  return (
    <Message
      title="No stocks to show"
      text="They will appear here when they are available."
      picture={<WaitingRows />}
    />
  );
}
