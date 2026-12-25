import { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

// Fills a shape with a colour that fades out towards the bottom.
export function FadeFill({ shape, color }: { shape: string; color: string }) {
  return (
    <>
      <Defs>
        <LinearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.22} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Path d={shape} fill="url(#fill)" />
    </>
  );
}
