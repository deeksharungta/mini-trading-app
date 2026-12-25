import { PERIOD_DAYS, type Period, type Quote, type ServerMessage } from '@mini-trading/shared';
import { act, render } from '@testing-library/react-native';
import App from '../App';

const DAY = 24 * 60 * 60 * 1000;

const quoteOf = (symbol: string, price: number): Quote => ({
  symbol,
  price,
  previousClose: 100,
  high: 500,
  low: 50,
});

const STOCKS = [
  { ...quoteOf('AAPL', 110), name: 'Apple', exchange: 'Nasdaq' },
  { ...quoteOf('MSFT', 90), name: 'Microsoft', exchange: 'Nasdaq' },
];

export const NEWS = {
  id: 1,
  headline: 'Apple opens a new store',
  source: 'Benzinga',
  url: 'https://news.test/1',
  time: Date.now(),
};

class FakeSocket {
  static latest: FakeSocket;
  onopen?: () => void;
  onmessage?: (event: { data: string }) => void;
  send = jest.fn();
  close = jest.fn();

  constructor(readonly url: string) {
    FakeSocket.latest = this;
  }
}

// Set to true to make every chart fail.
export const server = { isChartBroken: false };

function answer(address: string) {
  const { pathname, searchParams } = new URL(address);
  if (pathname === '/stocks') return { source: 'simulated', stocks: STOCKS };
  if (pathname.endsWith('/details')) return { symbol: 'AAPL', news: [NEWS], beta: 1.2 };
  const period = searchParams.get('period') as Period;
  const start = Date.now() - PERIOD_DAYS[period] * DAY;
  const points = [
    { time: start, price: 80, open: 78, high: 81, low: 77 },
    { time: start + DAY / 2, price: 85, open: 80, high: 86, low: 79 },
  ];
  if (pathname === '/stocks/history') {
    const histories = Object.fromEntries(STOCKS.map(({ symbol }) => [symbol, points]));
    return { source: 'simulated', period, histories };
  }
  return { source: 'simulated', symbol: pathname.split('/')[2], period, points };
}

// The whole app, talking to a small fake server.
export async function openApp() {
  globalThis.fetch = async (address: RequestInfo | URL) => {
    const isBroken = server.isChartBroken && String(address).includes('/history');
    return isBroken ? Response.error() : Response.json(answer(String(address)));
  };
  globalThis.WebSocket = FakeSocket as unknown as typeof WebSocket;
  await render(<App />);
}

export async function sendPrice(symbol: string, price: number) {
  const message: ServerMessage = {
    type: 'prices',
    source: 'simulated',
    quotes: [quoteOf(symbol, price)],
  };
  await act(async () => FakeSocket.latest.onmessage?.({ data: JSON.stringify(message) }));
}
