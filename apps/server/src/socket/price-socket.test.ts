import { describe, expect, test, vi } from 'vitest';
import { pause, startTestServer, symbolsIn } from './price-socket.fixture';

describe('live prices', () => {
  test('sends current prices straight away, only for the stocks asked for', async () => {
    const server = await startTestServer();
    const { messages, subscribe } = await server.connect();
    subscribe('AAPL', 'TSLA');

    await vi.waitFor(() => expect(symbolsIn(messages[0])).toEqual(['AAPL', 'TSLA']));
  });

  test('sends a stock once even when it is asked for twice', async () => {
    const server = await startTestServer();
    const { messages } = await server.connectAndSubscribe('AAPL', 'AAPL');
    expect(symbolsIn(messages[0])).toEqual(['AAPL']);
  });

  test('sends a price again only when it changes', async () => {
    const server = await startTestServer();
    const { messages } = await server.connectAndSubscribe('AAPL');
    await pause(50);
    expect(messages).toHaveLength(1);

    server.market.price = 101;
    await vi.waitFor(() => expect(messages[1]).toMatchObject({ quotes: [{ price: 101 }] }));
  });

  test('sends a new previous close even when the price stays the same', async () => {
    const server = await startTestServer();
    const { messages } = await server.connectAndSubscribe('AAPL');

    server.market.previousClose = 95;
    await vi.waitFor(() => expect(messages[1]).toMatchObject({ quotes: [{ previousClose: 95 }] }));
  });

  test('sends every price again when the source changes', async () => {
    const server = await startTestServer();
    const { messages } = await server.connectAndSubscribe('AAPL', 'TSLA');

    server.market.source = 'live';
    await vi.waitFor(() => expect(messages[1]).toMatchObject({ source: 'live' }));
    expect(symbolsIn(messages[1])).toEqual(['AAPL', 'TSLA']);
  });

  test('replaces the old stocks when the app asks for new ones', async () => {
    const server = await startTestServer();
    const { messages, subscribe } = await server.connect();
    subscribe('AAPL');
    subscribe('MSFT');
    await vi.waitFor(() => expect(symbolsIn(messages[1])).toEqual(['MSFT']));

    server.market.price = 101;
    await vi.waitFor(() => expect(symbolsIn(messages[2])).toEqual(['MSFT']));
  });
});
