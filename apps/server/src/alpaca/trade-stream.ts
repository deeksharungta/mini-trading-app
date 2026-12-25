import { parseJson } from '../socket/parse-json';
import type { AlpacaKeys } from './requests';
import { streamMessageSchema } from './schemas';

const STREAM_URL = 'wss://stream.data.alpaca.markets/v2/iex';
const LONGEST_SILENCE_MS = 30_000;
// Alpaca's free plan refuses more, and then no stock has real prices.
export const MAX_LIVE_STOCKS = 30;

interface TradeStreamOptions {
  keys: AlpacaKeys;
  symbols: string[];
  onReady: () => void;
  onTrade: (symbol: string, price: number) => void;
  onLost: (errorCode?: number) => void;
}

// Returns a function that closes the stream.
export function openTradeStream(
  { keys, symbols, onReady, onTrade, onLost }: TradeStreamOptions,
  url = STREAM_URL,
) {
  const socket = new WebSocket(url);
  const send = (message: object) => socket.send(JSON.stringify(message));
  let silence = setTimeout(lose, LONGEST_SILENCE_MS);

  function close() {
    clearTimeout(silence);
    socket.onmessage = null;
    socket.onclose = null;
    socket.close();
  }

  function lose(errorCode?: number) {
    close();
    onLost(errorCode);
  }

  socket.onclose = () => lose();
  socket.onmessage = ({ data }) => {
    clearTimeout(silence);
    silence = setTimeout(lose, LONGEST_SILENCE_MS);
    for (const message of readMessages(data)) {
      if (message.T === 't') onTrade(message.S, message.p);
      if (message.T === 'subscription') onReady();
      if (message.T === 'error') return lose(message.code);
      if (message.T !== 'success') continue;
      if (message.msg === 'connected') send({ action: 'auth', key: keys.id, secret: keys.secret });
      if (message.msg === 'authenticated') send({ action: 'subscribe', trades: symbols });
    }
  };

  return close;
}

// Alpaca also sends corrections and other messages we don't use, so those are skipped.
function readMessages(data: unknown) {
  const messages = parseJson(String(data));
  if (!Array.isArray(messages)) return [];
  return messages.flatMap((message) => streamMessageSchema.safeParse(message).data ?? []);
}
