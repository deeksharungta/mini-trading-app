import { COLORS } from '@mini-trading/shared/client';
import { useRef, useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';
import { Icon } from '@/components/shared/icon';
import { Tappable } from '@/components/shared/tappable';
import { FONT_SIZES, FONTS, LARGEST_TEXT, RADII, SCREEN_MARGIN, space } from '@/theme';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  const input = useRef<TextInputInstance>(null);
  const [isFocused, setIsFocused] = useState(false);
  function clear() {
    onChange('');
    input.current?.focus();
  }
  return (
    <View style={[styles.box, isFocused && styles.focused]}>
      <View style={styles.icon}>
        <Icon name="search" color={COLORS.muted} />
      </View>
      <TextInput
        ref={input}
        value={value}
        onChangeText={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        maxLength={40}
        maxFontSizeMultiplier={LARGEST_TEXT}
        accessibilityLabel="Search stocks"
        placeholder="Search stocks"
        placeholderTextColor={COLORS.muted}
        selectionColor={COLORS.brand}
        autoCorrect={false}
        returnKeyType="search"
        style={styles.input}
      />
      {value !== '' && (
        <Tappable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={clear}
          style={styles.icon}
        >
          <Icon name="close" color={COLORS.brand} />
        </Tappable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    minHeight: space(13),
    marginTop: space(1),
    marginBottom: space(3),
    marginHorizontal: SCREEN_MARGIN,
    borderWidth: 1,
    borderColor: COLORS.tint,
    borderRadius: RADII.card,
    backgroundColor: COLORS.tint,
  },
  focused: { borderColor: COLORS.brand },
  input: { flex: 1, color: COLORS.ink, fontFamily: FONTS.regular, fontSize: FONT_SIZES.link },
  icon: { width: space(12), alignItems: 'center', justifyContent: 'center' },
});
