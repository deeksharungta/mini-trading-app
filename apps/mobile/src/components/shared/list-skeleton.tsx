import { View } from 'react-native';
import { RADII, space, SPARKLINE } from '@/theme';
import { ListCell } from './list-cell';
import { Skeleton } from './skeleton';
import { rowStyles } from './stock-row';

// Enough rows to fill a tall phone.
export const FIRST_ROWS = 14;

export function ListSkeleton() {
  return (
    <View accessible accessibilityLabel="Loading stocks">
      {Array.from({ length: FIRST_ROWS }, (_, index) => (
        <ListCell key={index} isFirst={index === 0} isLast={index === FIRST_ROWS - 1}>
          <View style={rowStyles.row}>
            <Skeleton width={space(10)} height={space(10)} radius={RADII.round} />
            <View style={rowStyles.name}>
              <Skeleton width={space(24)} height={space(3.5)} />
              <Skeleton width={space(12)} height={space(3)} />
            </View>
            <Skeleton width={SPARKLINE.width} height={SPARKLINE.lineHeight} />
            <View style={rowStyles.price}>
              <Skeleton width={space(16)} height={space(3.5)} />
              <Skeleton width={space(12)} height={space(3)} />
            </View>
          </View>
        </ListCell>
      ))}
    </View>
  );
}
