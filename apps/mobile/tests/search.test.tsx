import { screen, userEvent } from '@testing-library/react-native';
import { openApp, sendPrice } from './open-app';

beforeEach(openApp);

const rowNames = () =>
  screen
    .getAllByRole('button', { name: /^(Apple|Microsoft), / })
    .map((row) => String(row.props.accessibilityLabel).split(',')[0]);

test('Search starts with the biggest moves, which keep their places until it is opened again', async () => {
  const user = userEvent.setup();
  await screen.findByRole('button', { name: /^Apple/ });
  await sendPrice('MSFT', 60);
  await user.press(screen.getByRole('tab', { name: 'Search' }));
  expect(await screen.findByText('Biggest moves today')).toBeOnTheScreen();
  expect(rowNames()).toEqual(['Microsoft', 'Apple']);

  await sendPrice('AAPL', 200);
  expect(rowNames()).toEqual(['Microsoft', 'Apple']);

  await user.press(screen.getByRole('tab', { name: 'Home' }));
  await user.press(screen.getByRole('tab', { name: 'Search' }));
  expect(rowNames()).toEqual(['Apple', 'Microsoft']);
});
