import { ICONS } from '@mini-trading/shared/client';
import Svg, { Path } from 'react-native-svg';
import { space } from '@/theme';

// Solid and home shapes from Heroicons (MIT, © Tailwind Labs).
const TAB_ICONS = {
  Home: {
    outline:
      'm2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
    solid:
      'M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689ZM12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z',
  },
  Search: { outline: ICONS.search, solid: null },
  Watchlist: {
    outline: ICONS.star,
    solid:
      'M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z',
  },
};

interface TabIconProps {
  name: keyof typeof TAB_ICONS;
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
