import { ICONS, type IconName } from '@mini-trading/shared/client';
import Svg, { Path } from 'react-native-svg';
import { ICON_SIZE } from '@/theme';

interface IconProps {
  name: IconName;
  color: string;
  fill?: string;
}

export function Icon({ name, color, fill = 'none' }: IconProps) {
  return (
    <Svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24">
      <Path
        d={ICONS[name]}
        fill={fill}
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
