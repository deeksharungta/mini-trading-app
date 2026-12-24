import { COLORS } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, Keyframe } from 'react-native-reanimated';
import { Icon } from '@/components/shared/icon';
import { Message } from '@/components/shared/message';
import { CARD, RADII, space } from '@/theme';

const LETTERS = [0, 1, 2, 3, 4];

const moved = (translateX: number) => ({ transform: [{ translateX }] });
// The letters are typed first. Then the box shakes.
const SHAKE = new Keyframe({
  0: moved(0),
  69: moved(0),
  75: moved(-7),
  81: moved(7),
  88: moved(-7),
  94: moved(7),
  100: moved(0),
}).duration(1230);

export function NoMatches({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <Message
      title={`No match for “${query.trim()}”`}
      text="Check the spelling, or try a symbol like AAPL."
      button={{ label: 'Clear search', onPress: onClear }}
      picture={<HeadShake />}
    />
  );
}

// A search box that shakes its head.
function HeadShake() {
  return (
    <Animated.View entering={SHAKE} style={styles.box}>
      <Icon name="search" color={COLORS.brand} />
      {LETTERS.map((index) => (
        <Animated.View
          key={index}
          entering={FadeIn.duration(60).delay(150 + index * 110)}
          style={styles.letter}
        />
      ))}
      <View style={styles.caret} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    ...CARD,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2),
    width: space(48),
    height: space(12),
    marginVertical: space(6),
    paddingHorizontal: space(3.5),
  },
  letter: {
    width: space(3),
    height: space(3.5),
    borderRadius: RADII.skeleton,
    backgroundColor: COLORS.line,
  },
  caret: { width: 2, height: space(5), backgroundColor: COLORS.gain },
});
