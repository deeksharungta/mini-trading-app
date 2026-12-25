import { serverMessageSchema, type ClientMessage, type ServerMessage } from '../../messages';
import { addressOf } from './requests';

const FIRST_WAIT_MS = 1000;
const LONGEST_WAIT_MS = 30_000;
const LONGEST_SILENCE_MS = 30_000;

export type PriceUpdate = Extract<ServerMessage, { type: 'prices' }>;

interface PriceSocketOptions {
  serverUrl: string;
  symbols: string[];
  onPrices: (update: PriceUpdate) => void;
  onLost: () => void;
}

// Keeps a connection open until the returned function is called.
export function followPrices({ serverUrl, symbols, onPrices, onLost }: PriceSocketOptions) {
  let socket: WebSocket;
  let timer: ReturnType<typeof setTimeout>;
  let failures = 0;

  function connect() {
    socket = new WebSocket(addressOf(serverUrl, '/prices').replace(/^http/, 'ws'));
    socket.onopen = () => {
      socket.send(JSON.stringify({ type: 'subscribe', symbols } satisfies ClientMessage));
    };
    socket.onmessage = ({ data }) => {
      const update = readPrices(data);
      if (!update) return;
      failures = 0;
      expectPrices();
      onPrices(update);
    };
    socket.onclose = reconnect;
    expectPrices();
  }

  // A phone that changes network isn't always told that its connection is gone.
  function expectPrices() {
    clearTimeout(timer);
    timer = setTimeout(reconnect, LONGEST_SILENCE_MS);
  }

  function reconnect() {
    disconnect();
    timer = setTimeout(connect, waitTime(failures));
    failures += 1;
    onLost();
  }

  function disconnect() {
    clearTimeout(timer);
    const old = socket;
    old.onmessage = old.onclose = null;
    // Android can't close a socket that is still connecting, so this closes it once it opens.
    old.onopen = () => old.close();
    old.close();
  }

  connect();
  return disconnect;
}

// Up to a quarter is taken off at random, so the apps don't all return at once after a restart.
function waitTime(failures: number) {
  const wait = Math.min(FIRST_WAIT_MS * 2 ** failures, LONGEST_WAIT_MS);
  return wait * (1 - Math.random() / 4);
}

function readPrices(data: unknown) {
  try {
    const message = serverMessageSchema.parse(JSON.parse(String(data)));
    if (message.type === 'prices') return message;
    console.warn(`The price server refused a request: ${message.message}`);
  } catch {
    return undefined;
  }
}
