import { useWindowDimensions } from 'react-native';
import { LARGEST_TEXT } from '@/theme';

// How much larger than normal the app's text is.
export const useTextScale = () => Math.min(useWindowDimensions().fontScale, LARGEST_TEXT);
