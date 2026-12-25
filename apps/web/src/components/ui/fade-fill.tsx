import { useId } from 'react';

// Fills a shape with the text colour, fading out towards the bottom.
export function FadeFill({ shape }: { shape: string }) {
  const id = useId();
  return (
    <>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="currentColor" stopOpacity={0.22} />
        <stop offset="1" stopColor="currentColor" stopOpacity={0} />
      </linearGradient>
      <path d={shape} fill={`url(#${id})`} />
    </>
  );
}
