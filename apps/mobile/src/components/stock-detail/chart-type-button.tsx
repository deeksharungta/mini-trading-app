import { COLORS, ICONS, useChartType } from '@mini-trading/shared/client';
import { StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';
import { FadeFill } from '@/components/shared/fade-fill';
import { Icon } from '@/components/shared/icon';
import { PressScale } from '@/components/shared/press-scale';
import { ICON_SIZE, space } from '@/theme';

export function ChartTypeButton() {
  const { isCandles, toggleChartType } = useChartType();
  return (
    <PressScale
      scaleTo={0.9}
      accessibilityLabel={isCandles ? 'Show line chart' : 'Show candlestick chart'}
      onPress={toggleChartType}
      style={styles.button}
    >
      <View style={styles.icon}>
        {isCandles ? (
          <>
            <Svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24">
              <FadeFill shape={ICONS.chartArea} color={COLORS.chartUp} />
            </Svg>
            <View style={styles.over}>
              <Icon name="chartLine" color={COLORS.chartUp} />
            </View>
          </>
        ) : (
          <>
            <Icon name="candleDown" color={COLORS.chartDown} fill={COLORS.chartDown} />
            <View style={styles.over}>
              <Icon name="candleUp" color={COLORS.chartUp} fill={COLORS.chartUp} />
            </View>
          </>
        )}
      </View>
    </PressScale>
  );
}

const styles = StyleSheet.create({
  over: { position: 'absolute' },
  button: { height: space(11), alignItems: 'center', justifyContent: 'center' },
  icon: { alignItems: 'center', justifyContent: 'center' },
});
