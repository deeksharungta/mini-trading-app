import { isMotionReduced } from '@/lib/is-motion-reduced';

export const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

export interface Parts {
  turn: Element;
  gold: Element;
  front: Element;
  ring: Element;
  chip: Element | null;
  sparks: Element[];
  copies: Element[];
}

type Frames = Keyframe[] | PropertyIndexedKeyframes;

export function run(el: Element, frames: Frames, duration: number, easing = OUT, delay = 0) {
  const timing = isMotionReduced() ? { duration: 0 } : { duration, delay };
  return el.animate(frames, { ...timing, easing, fill: delay ? 'backwards' : 'none' });
}
