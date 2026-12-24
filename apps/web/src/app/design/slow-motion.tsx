'use client';

import { useEffect, useState } from 'react';

const setSpeed = (speed: number) =>
  document.getAnimations().forEach((animation) => (animation.playbackRate = speed));

export function SlowMotion() {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (!isSlow) return;
    // New animations start all the time, so every frame slows down the ones it finds.
    let frame = requestAnimationFrame(function slowDown() {
      setSpeed(0.25);
      frame = requestAnimationFrame(slowDown);
    });
    return () => {
      cancelAnimationFrame(frame);
      setSpeed(1);
    };
  }, [isSlow]);

  return (
    <label className="flex h-11 shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-brand">
      <input
        type="checkbox"
        checked={isSlow}
        onChange={() => setIsSlow(!isSlow)}
        className="size-4 accent-brand"
      />
      Slow motion
    </label>
  );
}
