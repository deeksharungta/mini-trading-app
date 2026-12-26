import { screen, userEvent } from '@testing-library/react-native';
import { posthog } from '@/lib/analytics';
import { openApp } from './open-app';

jest.mock('@/lib/analytics', () => ({
  posthog: { capture: jest.fn(), screen: jest.fn(), captureException: jest.fn() },
}));

test('sends the screens and what people use on them', async () => {
  await openApp();
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: /^Apple, / }));
  await user.press(await screen.findByRole('button', { name: 'past week' }));

  expect(jest.mocked(posthog!.screen).mock.calls).toEqual([
    ['Home', {}],
    ['Stock', { symbol: 'AAPL' }],
  ]);
  expect(posthog!.capture).toHaveBeenCalledWith('stock:open', { symbol: 'AAPL', from: 'list' });
  expect(posthog!.capture).toHaveBeenCalledWith('chart:period_select', { period: '1W' });
});
