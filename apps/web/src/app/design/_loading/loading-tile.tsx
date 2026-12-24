'use client';

import { useEffect, useRef } from 'react';
import { ChartSkeleton } from '@/components/stock-detail/chart-skeleton';
import { isMotionReduced } from '@/lib/is-motion-reduced';
import type { Loader } from './loaders';
import { barsAt, markerAt, priceAt, shapeAt } from './loading-shapes';
import { ShimmerColor } from './shimmer-color';

const FINISH_TIME = 450;
const LINE = { strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const PALE: Loader[] = ['squiggle', 'scan', 'travel', 'bars'];
const WITH_DOT: Loader[] = ['beat', 'ticker', 'travel'];

interface LoadingTileProps {
  loader: Loader;
  isLoaded: boolean;
}

export function LoadingTile({ loader, isLoaded }: LoadingTileProps) {
  if (loader === 'current' && !isLoaded) return <ChartSkeleton />;
  return <MovingChart loader={loader} isLoaded={isLoaded} />;
}

function drawFrame(svg: SVGSVGElement, loader: Loader, seconds: number, amount: number) {
  const part = (name: string) => svg.querySelector<SVGElement>(`[data-part=${name}]`);
  const shape = shapeAt(loader, seconds, amount);
  const grey = part('grey')!;
  const green = part('green')!;
  grey.setAttribute('d', loader === 'bars' ? barsAt(seconds, amount) : shape);
  green.setAttribute('d', loader === 'bars' ? shapeAt('draw', 0, 1) : shape);
  grey.style.opacity = `${1 - amount}`;
  green.style.opacity = `${amount}`;

  if (loader === 'draw') {
    const drawn = (seconds * 0.7) % 1.4;
    grey.style.strokeDasharray = `${Math.min(drawn, 1)} 1`;
    if (amount === 0 && drawn > 1.2) grey.style.opacity = `${(1.4 - drawn) * 5}`;
  }

  const water = part('water');
  water?.setAttribute('d', `${shape}V140H0Z`);
  if (water) water.style.opacity = `${1 - amount}`;

  const shift = (seconds * 340) % 480;
  part('shine')?.setAttribute('gradientTransform', `translate(${shift})`);

  const marker = markerAt(loader, seconds);
  part('scan')?.setAttribute('d', `M${marker * 320} 8V132`);
  if (part('scan')) part('scan')!.style.opacity = `${1 - amount}`;
  const dot = part('dot');
  const x = marker * 320 * (1 - amount) + 312 * amount;
  const end = Number(shape.split(' ').at(-1));
  dot?.setAttribute('cx', `${x}`);
  dot?.setAttribute('cy', `${loader === 'travel' ? priceAt(x / 320) : end}`);
}

function MovingChart({ loader, isLoaded }: LoadingTileProps) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const isStill = isMotionReduced();
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      if (!svg.current) return;
      const passed = Math.min(Math.max(now - start, 0) / FINISH_TIME, 1);
      const progress = isStill || loader === 'current' ? 1 : passed;
      const seconds = isStill ? 1 : now / 1000;
      drawFrame(svg.current, loader, seconds, isLoaded ? 1 - (1 - progress) ** 3 : 0);
      if (isLoaded ? passed < 1 : !isStill) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [isLoaded, loader]);

  const isDots = loader === 'dots';
  const width = { dots: 5, bars: 7 }[loader as string] ?? 2.5;
  return (
    <svg ref={svg} viewBox="0 0 320 140" fill="none" className="size-full" aria-hidden="true">
      {loader === 'shimmer' && <ShimmerColor />}
      {loader === 'tide' && <path data-part="water" className="fill-tint" />}
      <path
        data-part="grey"
        {...LINE}
        pathLength={isDots ? undefined : 1}
        strokeWidth={width}
        strokeDasharray={isDots ? '0 14' : undefined}
        stroke={loader === 'shimmer' ? 'url(#shimmer)' : 'currentColor'}
        className={PALE.includes(loader) ? 'text-line' : 'text-muted'}
      />
      <path data-part="green" {...LINE} stroke="var(--gain)" />
      {loader === 'scan' && <path data-part="scan" {...LINE} stroke="var(--gain)" />}
      {WITH_DOT.includes(loader) && <circle data-part="dot" r={4.5} className="fill-gain" />}
    </svg>
  );
}
