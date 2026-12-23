import { COLORS } from '@mini-trading/shared/client';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';
import { Icon } from '@/components/shared/icon';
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
      {value ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={clear}
          style={styles.icon}
        >
          <Icon name="close" color={COLORS.brand} />
        </Pressable>
      ) : (
        <View style={styles.icon}>
          <Icon name="search" color={COLORS.brand} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    minHeight: space(12),
    marginHorizontal: SCREEN_MARGIN,
    paddingLeft: space(3.5),
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: RADII.input,
    backgroundColor: COLORS.card,
  },
  focused: { borderColor: COLORS.brand },
  input: { flex: 1, color: COLORS.ink, fontFamily: FONTS.regular, fontSize: FONT_SIZES.row },
  icon: { width: space(11), alignItems: 'center', justifyContent: 'center' },
});
