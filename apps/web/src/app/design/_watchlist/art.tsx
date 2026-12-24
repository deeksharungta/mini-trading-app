import { ICONS } from '@mini-trading/shared/client';

const DISC = 'M12 2.5a9.5 9.5 0 1 1 0 19a9.5 9.5 0 1 1 0-19z';
const EYE = 'M21 12c-2.4 4-5.4 6-9 6s-6.6-2-9-6c2.4-4 5.4-6 9-6s6.6 2 9 6z';
const PUPIL = 'M12 9.6a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 1 1 0-4.8z';

interface Shape {
  body: string;
  mark?: string;
  goldMark?: string;
}

export const SHAPES = {
  star: { body: ICONS.star },
  bookmark: { body: 'M18 7v14l-6-4l-6 4V7a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4z' },
  heart: {
    body: 'M19.5 12.572L12 20l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572z',
  },
  eye: { body: EYE, mark: PUPIL, goldMark: PUPIL },
  plus: { body: DISC, mark: 'M12 8v8M8 12h8', goldMark: 'M8 12.3l2.8 2.8l5.2-5.6' },
} satisfies Record<string, Shape>;

export type ShapeName = keyof typeof SHAPES;

export function Art({ shape, isGold = false }: { shape: ShapeName; isGold?: boolean }) {
  const { body, mark, goldMark }: Shape = SHAPES[shape];
  const inner = isGold ? goldMark : mark;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`size-full overflow-visible ${isGold ? 'fill-star text-star-edge' : ''}`}
    >
      <path d={body} pathLength={1} />
      {inner && <path d={inner} className={isGold ? 'fill-none text-brand' : ''} />}
    </svg>
  );
}
