import { fireEvent, screen, userEvent } from '@testing-library/react-native';
import { ScrollView, View } from 'react-native';
import { openApp, sendPrice, server } from './open-app';

beforeEach(openApp);

test('a stock opens with its live price, and its chart changes period', async () => {
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: /^Apple/ }));
  expect(await screen.findByLabelText(/^Apple chart, today/)).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'past year' }));
  expect(await screen.findByLabelText(/^Apple chart, past year/)).toBeOnTheScreen();

  await sendPrice('AAPL', 130);
  expect(screen.getByLabelText(/^\$130\.00/)).toBeOnTheScreen();
});

test('a stock shows its company and numbers', async () => {
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: /^Apple/ }));
  expect(await screen.findByText('Cupertino, CA')).toBeOnTheScreen();
  expect(await screen.findByText('1.20')).toBeOnTheScreen();
});

test('a description opens in full and closes again', async () => {
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: /^Apple/ }));
  await user.press(await screen.findByRole('button', { name: 'Read more' }));
  await user.press(await screen.findByRole('button', { name: 'Read less' }));
  expect(screen.getByRole('button', { name: 'Read more' })).toBeOnTheScreen();
});

test('a description that opens below the screen is scrolled into view', async () => {
  const scrollTo = jest.fn();
  // Tests have no real layout, so this one says where things are.
  Object.assign(View.prototype, { getBoundingClientRect: () => ({ top: 500 }) });
  Object.assign(ScrollView.prototype, {
    getBoundingClientRect: () => ({ top: 0, bottom: 600 }),
    scrollTop: 30,
    scrollTo,
  });
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: /^Apple/ }));
  await user.press(await screen.findByRole('button', { name: 'Read more' }));
  const layout = (height: number) => ({ nativeEvent: { layout: { height } } });

  await fireEvent(screen.getByText(/^Apple designs/), 'layout', layout(50));
  expect(scrollTo).not.toHaveBeenCalled();
  await fireEvent(screen.getByText(/^Apple designs/), 'layout', layout(200));
  expect(scrollTo.mock.lastCall[0].y).toBeGreaterThanOrEqual(130);
});

test('a chart that fails to load can be tried again', async () => {
  const user = userEvent.setup();
  const stock = await screen.findByRole('button', { name: /^Microsoft/ });
  server.isChartBroken = true;
  await user.press(stock);
  await user.press(await screen.findByRole('button', { name: 'past month' }));
  // The app tries once more by itself before it says so.
  await screen.findByText("Couldn't load the chart", {}, { timeout: 3000 });

  server.isChartBroken = false;
  await user.press(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByLabelText(/^Microsoft chart, past month/)).toBeOnTheScreen();
});

test('the chart switches to candles, and stays that way on the next stock', async () => {
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: /^Apple/ }));
  await user.press(await screen.findByRole('button', { name: 'Show candlestick chart' }));
  await user.press(screen.getByRole('button', { name: 'Back' }));

  await user.press(await screen.findByRole('button', { name: /^Microsoft/ }));
  expect(await screen.findByRole('button', { name: 'Show line chart' })).toBeOnTheScreen();
});
