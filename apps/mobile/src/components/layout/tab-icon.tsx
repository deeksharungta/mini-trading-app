import { TAB_ICONS, type TabName } from '@mini-trading/shared/client';
import Svg, { Path } from 'react-native-svg';
import { ICON_SIZE } from '@/theme';

interface TabIconProps {
  name: TabName;
  color: string;
  isActive: boolean;
}

export function TabIcon({ name, color, isActive }: TabIconProps) {
  const { outline, solid } = TAB_ICONS[name];
  const isFilled = isActive && solid !== null;
  return (
    <Svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24">
      <Path
        d={isFilled ? solid : outline}
        fill={isFilled ? color : 'none'}
        stroke={color}
        strokeWidth={isActive && !isFilled ? 2.9 : 1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
