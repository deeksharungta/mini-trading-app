import AsyncStorage from '@react-native-async-storage/async-storage';
import { screen, userEvent } from '@testing-library/react-native';
import { openApp } from './open-app';

test('a stock saved on the phone is still in the watchlist, and leaves it without its star', async () => {
  const user = userEvent.setup();
  await AsyncStorage.setItem('watchlist', '["MSFT"]');
  await openApp();
  await user.press(await screen.findByRole('tab', { name: 'Watchlist' }));
  await user.press(await screen.findByRole('button', { name: /^Microsoft/ }));
  await user.press(await screen.findByRole('button', { name: 'Remove from watchlist' }));
  await user.press(screen.getByRole('button', { name: 'Back' }));
  expect(await screen.findByText('Your watchlist is empty')).toBeOnTheScreen();
});

test('a starred stock appears in the watchlist and is saved on the phone', async () => {
  const user = userEvent.setup();
  await openApp();
  await user.press(await screen.findByRole('button', { name: /^Apple/ }));
  await user.press(await screen.findByRole('button', { name: 'Add to watchlist' }));
  await user.press(screen.getByRole('button', { name: 'Back' }));
  await user.press(await screen.findByRole('tab', { name: 'Watchlist' }));
  expect(await screen.findByText('Your stock is up today')).toBeOnTheScreen();
  expect(await AsyncStorage.getItem('watchlist')).toBe('["AAPL"]');
});
