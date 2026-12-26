import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { PillTabs } from '@/components/ui/pill-tabs';

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  ...jest.requireActual('react-native-reanimated'),
  useReducedMotion: jest.fn(),
}));

test.each([
  { isMotionReduced: true, time: 0 },
  { isMotionReduced: false, time: 350 },
])('tabs change in $time ms when Reduce Motion is $isMotionReduced', async (setting) => {
  jest.mocked(useReducedMotion).mockReturnValue(setting.isMotionReduced);
  await render(<PillTabs options={['All', 'Falling']} selected="All" onSelect={jest.fn()} />);
  // Reanimated takes the times out of `style`, and keeps them here for tests.
  const { jestInlineStyle } = screen.getByText('Falling').props;
  expect(StyleSheet.flatten(jestInlineStyle)).toMatchObject({ transitionDuration: setting.time });
});
