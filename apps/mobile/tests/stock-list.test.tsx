import { screen, userEvent } from '@testing-library/react-native';
import { openApp, sendPrice } from './open-app';

beforeEach(openApp);

test('each stock shows its name and price, and a new price from the socket replaces it', async () => {
  expect(await screen.findByRole('button', { name: /^Apple, \$110\.00/ })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: /^Microsoft, \$90\.00/ })).toBeOnTheScreen();

  await sendPrice('AAPL', 123.45);
  expect(screen.getByRole('button', { name: /^Apple, \$123\.45/ })).toBeOnTheScreen();
});

test('Falling shows only the stocks that are down today', async () => {
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: 'Falling' }));
  expect(screen.getByRole('button', { name: /^Microsoft/ })).toBeOnTheScreen();
  expect(screen.queryByRole('button', { name: /^Apple/ })).not.toBeOnTheScreen();
});
