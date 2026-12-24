'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/shared/button';
import { isMotionReduced } from '@/lib/is-motion-reduced';

const TIME = 320;
const COUNT = 120;
const STEPS = Array.from({ length: COUNT }, (_, index) => index / (COUNT - 1));

// A made-up price line, only for this demo. Drawn on a 640 × 280 grid.
const LINE = STEPS.map((x) => ({
  x: x * 640,
  y: 190 - 110 * x + 26 * Math.sin(x * 9) + 12 * Math.sin(x * 31) + 7 * Math.sin(x * 67),
}));
const SQUIGGLE = STEPS.map((x) => ({ x: 272 + x * 96, y: 92 + 6 * Math.sin(x * 6 * Math.PI) }));

// `amount` is 0 for the chart and 1 for the squiggle.
function pathAt(amount: number) {
  const mix = (from: number, to: number) => (from + (to - from) * amount).toFixed(1);
  const points = LINE.map(({ x, y }, index) => {
    const end = SQUIGGLE[index]!;
    return `${mix(x, end.x)} ${mix(y, end.y)}`;
  });
  return `M${points.join('L')}`;
}

export function ChartErrorDemo() {
  const [hasFailed, setHasFailed] = useState(false);
  const [amount, setAmount] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    const from = current.current;
    const to = hasFailed ? 1 : 0;
    const start = performance.now();
    const time = isMotionReduced() ? 1 : TIME;
    let frame = requestAnimationFrame(function step(now) {
      const passed = Math.min(Math.max(now - start, 0) / time, 1);
      current.current = from + (to - from) * (1 - (1 - passed) ** 3);
      setAmount(current.current);
      if (passed < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [hasFailed]);

  return (
    <>
      <div className="relative overflow-hidden rounded-card border border-line bg-card">
        <svg viewBox="0 0 640 280" fill="none" className="h-70 w-full" aria-hidden="true">
          <path
            d={pathAt(amount)}
            strokeWidth={2.5 + 1.5 * amount}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: `color-mix(in srgb, var(--line) ${amount * 100}%, var(--gain))` }}
          />
        </svg>
        <div
          inert={!hasFailed}
          className={`absolute inset-x-0 bottom-6 text-center text-sm transition-opacity duration-200 ${hasFailed ? '' : 'opacity-0'}`}
        >
          <p className="font-semibold text-muted/50">Couldn&apos;t load the chart</p>
          <p className="font-semibold text-muted/50">Check your connection, then try again.</p>
          <Button onClick={() => setHasFailed(false)}>Try again</Button>
        </div>
      </div>
      <div className={`pt-4 ${hasFailed ? 'invisible' : ''}`}>
        <Button onClick={() => setHasFailed(true)}>Show the error</Button>
      </div>
    </>
  );
}
