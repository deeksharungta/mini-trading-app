interface Bar {
  t: Date;
  c: number;
}

// Under two years of prices says little about how a stock usually moves.
const FEWEST_MONTHS = 24;

const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

// How much a stock moves when the market does: 1 is the same, 2 is twice as much.
export function betaFrom(stock: Bar[], market: Bar[]) {
  const marketCloses = new Map(market.map(({ t, c }) => [t.getTime(), c]));
  const months = stock.flatMap(({ t, c }) => {
    const marketClose = marketCloses.get(t.getTime());
    return marketClose ? [{ stock: c, market: marketClose }] : [];
  });
  const changes = months.slice(1).map((month, index) => ({
    stock: month.stock / months[index]!.stock - 1,
    market: month.market / months[index]!.market - 1,
  }));
  if (changes.length < FEWEST_MONTHS) return undefined;
  const stockAverage = average(changes.map((change) => change.stock));
  const marketAverage = average(changes.map((change) => change.market));
  const together = changes.map(
    (change) => (change.stock - stockAverage) * (change.market - marketAverage),
  );
  const alone = changes.map((change) => (change.market - marketAverage) ** 2);
  return average(together) / average(alone);
}
