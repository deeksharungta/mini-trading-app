import { COLORS, DRAWINGS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { Message } from '@/components/shared/message';
import { space } from '@/theme';

const PICTURE = { width: space(60), height: space(22), viewBox: '0 0 240 88' };

const easing = Easing.inOut(Easing.quad);
const LOOK = new Keyframe({
  0: { transform: [{ translateX: -102 }] },
  40: { transform: [{ translateX: -54 }], easing },
  55: { transform: [{ translateX: -54 }] },
  100: { transform: [{ translateX: 0 }], easing },
}).duration(1100);

export function NoMatches({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <Message
      title={`No match for “${query.trim()}”`}
      text="Check the spelling, or try a symbol like AAPL."
      button={{ label: 'Clear search', onPress: onClear }}
      picture={<MissingLogo />}
    />
  );
}

// A row of company logos. The magnifier slides along it and stops at the empty place.
function MissingLogo() {
  return (
    <View style={styles.picture}>
      <Svg {...PICTURE} fill="none">
        <G fill={COLORS.tint}>
          <Circle cx={18} cy={38} r={16} opacity={0.6} />
          <Circle cx={66} cy={38} r={18} />
          <Circle cx={174} cy={38} r={18} />
          <Circle cx={222} cy={38} r={16} opacity={0.6} />
        </G>
        <G fill={COLORS.muted} fillOpacity={0.35}>
          <Path d={DRAWINGS.triangleLogo} opacity={0.6} />
          <Path d={DRAWINGS.barsLogo} />
          <Path d={DRAWINGS.pieLogo} />
          <Rect x={216} y={32} width={12} height={12} rx={3} opacity={0.6} />
        </G>
        <Circle
          cx={120}
          cy={38}
          r={18}
          stroke={COLORS.muted}
          strokeOpacity={0.6}
          strokeWidth={2}
          strokeDasharray="5 4.4"
          strokeLinecap="round"
        />
      </Svg>
      <Animated.View entering={LOOK} style={StyleSheet.absoluteFill}>
        <Svg {...PICTURE} stroke={COLORS.brand}>
          <Path d={DRAWINGS.magnifierHandle} strokeWidth={7} strokeLinecap="round" />
          <Circle cx={120} cy={38} r={30} strokeWidth={3} fill={COLORS.card} fillOpacity={0.4} />
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({ picture: { marginBottom: space(6) } });
