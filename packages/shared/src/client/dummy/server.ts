import type { HistoryResponse, Period } from '../../history';
import type { PriceSourceName, Quote, Stock, StocksResponse } from '../../stocks';
import { PERIOD_INFO } from '../lib/chart';
import dummyStocks from './stocks.json';

// Stands in for the server until the apps are connected to it. The data has the same shape.
const DAY = 24 * 60 * 60 * 1000;
const POINTS = 200;
const WAVES = Array.from({ length: 14 }, (_, index) => {
  const seconds = 3 ** (index + 3);
  return { seconds, size: Math.max(0.00003 * Math.sqrt(seconds), 0.0002) };
});

let stocks: Stock[] = dummyStocks;

const networkDelay = () => new Promise((done) => setTimeout(done, 400));
const roundCents = (price: number) => Math.round(price * 100) / 100;

export async function fetchStocks(): Promise<StocksResponse> {
  await networkDelay();
  stocks = stocks.map((stock) => {
    const day = pointsFor(stock, '1D').map((point) => point.price);
    return { ...stock, previousClose: day[0]!, high: Math.max(...day), low: Math.min(...day) };
  });
  return { source: 'simulated', stocks };
}

export async function fetchHistory(symbol: string, period: Period): Promise<HistoryResponse> {
  await networkDelay();
  const stock = stocks.find((item) => item.symbol === symbol)!;
  return { source: 'simulated', symbol, period, points: pointsFor(stock, period) };
}

export function followPrices(
  onPrices: (update: { source: PriceSourceName; quotes: Quote[] }) => void,
) {
  const timer = setInterval(() => {
    const changed = stocks.filter(() => Math.random() < 0.3).map(movePrice);
    stocks = stocks.map((stock) => changed.find(({ symbol }) => symbol === stock.symbol) ?? stock);
    onPrices({ source: 'simulated', quotes: changed });
  }, 1000);
  return () => clearInterval(timer);
}

function movePrice(stock: Stock): Stock {
  const price = roundCents(stock.price * (1 + (Math.random() - 0.5) * 0.001));
  return { ...stock, price, high: Math.max(stock.high, price), low: Math.min(stock.low, price) };
}

function pointsFor(stock: Stock, period: Period) {
  const now = Date.now();
  const step = (PERIOD_INFO[period].days * DAY) / POINTS;
  return Array.from({ length: POINTS + 1 }, (_, index) => {
    const time = Math.round(now - step * (POINTS - index));
    return { time, price: priceAt(stock, time, now) };
  });
}

// The same time always gives the same price, so a short period is the end of a longer one.
function priceAt({ symbol, price }: Stock, time: number, now: number) {
  return roundCents(price * Math.exp(curveAt(symbol, time) - curveAt(symbol, now)));
}

function curveAt(symbol: string, time: number) {
  const seed = [...symbol].reduce((total, char) => total * 31 + char.charCodeAt(0), 0);
  return WAVES.reduce(
    (total, { seconds, size }, index) =>
      total + size * Math.sin(time / 1000 / seconds + seed * (index + 1)),
    0,
  );
}
