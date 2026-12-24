import { TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import Svg, { Path } from 'react-native-svg';
import { space } from '@/theme';

interface TabIconProps {
  name: TabName;
  color: string;
  isActive: boolean;
}

export function TabIcon({ name, color, isActive }: TabIconProps) {
  const { outline, solid } = TAB_ICONS[name];
  return (
    <Svg width={space(6.5)} height={space(6.5)} viewBox="0 0 24 24">
      {isActive && solid ? (
        <Path d={solid} fill={color} fillRule="evenodd" />
      ) : (
        <Path
          d={outline}
          fill="none"
          stroke={color}
          strokeWidth={isActive ? 2.4 : 1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}
