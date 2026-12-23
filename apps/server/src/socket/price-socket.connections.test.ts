import { describe, expect, onTestFinished, test, vi } from 'vitest';
import WebSocket from 'ws';
import { closed, pause, startTestServer, symbolsIn } from './price-socket.fixture';

interface Connection {
  server: Awaited<ReturnType<typeof startTestServer>>;
  socket: WebSocket;
}

describe('price socket connections', () => {
  test.each([
    ['text that is not JSON', 'hello'],
    ['an unknown message type', '{"type":"buy"}'],
    ['an unknown stock', '{"type":"subscribe","symbols":["NOPE"]}'],
    ['too many stocks', JSON.stringify({ type: 'subscribe', symbols: Array(51).fill('AAPL') })],
  ])('answers %s with an error and keeps working', async (_, text) => {
    const server = await startTestServer();
    const { socket, messages, subscribe } = await server.connect();
    socket.send(text);
    await vi.waitFor(() => expect(messages[0]?.type).toBe('error'));

    subscribe('AAPL');
    await vi.waitFor(() => expect(symbolsIn(messages[1])).toEqual(['AAPL']));
  });

  test('closes a connection that sends too much', async () => {
    const server = await startTestServer();
    const noisy = await server.connect();
    const noisyClosed = closed(noisy.socket);
    for (let count = 0; count < 21; count++) noisy.subscribe('AAPL');
    expect(await noisyClosed).toBe(1008);

    const large = await server.connect();
    const largeClosed = closed(large.socket);
    large.socket.send('x'.repeat(5000));
    expect(await largeClosed).toBe(1009);
  });

  test('ignores a client that keeps sending after it was cut off', async () => {
    const server = await startTestServer();
    const { socket, subscribe } = await server.connect();
    // A paused client never answers the close, so the server is left waiting for it.
    socket.pause();
    for (let count = 0; count < 21; count++) subscribe('AAPL');
    await pause(20);

    const later = Date.now() + 11_000;
    const clock = vi.spyOn(Date, 'now').mockReturnValue(later);
    onTestFinished(() => clock.mockRestore());
    server.getQuotes.mockClear();
    subscribe('AAPL');
    await pause(30);
    socket.terminate();
    expect(server.getQuotes).not.toHaveBeenCalled();
  });

  test('drops a connection that stops answering pings', async () => {
    const server = await startTestServer();
    const { socket } = await server.connect({ autoPong: false });
    expect(await closed(socket)).toBe(1006);
  });

  test('keeps a quiet connection that answers pings', async () => {
    const server = await startTestServer();
    const { socket } = await server.connect();
    await pause(150);
    expect(socket.readyState).toBe(WebSocket.OPEN);
  });

  test.each([
    ['nobody is connected', ({ socket }: Connection) => socket.close()],
    ['the server shuts down', ({ server }: Connection) => void server.close()],
  ])('stops working out prices when %s', async (_, stop) => {
    const server = await startTestServer();
    const { socket } = await server.connectAndSubscribe('AAPL');
    const socketClosed = closed(socket);
    stop({ server, socket });
    await socketClosed;
    await pause(20);

    server.getQuotes.mockClear();
    await pause(50);
    expect(server.getQuotes).not.toHaveBeenCalled();
  });
});
