'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/button';
import { Art, SHAPES, type ShapeName } from './art';
import { DEMOS } from './demos';
import { ButtonPreview } from './button-preview';
import { WatchTile } from './watch-tile';
import type { Move } from './moves';

const ICONS = Object.keys(SHAPES) as ShapeName[];
const ALL = DEMOS.map(({ move }) => move);

export function WatchDemos() {
  const [shape, setShape] = useState<ShapeName>('star');
  const [added, setAdded] = useState<Move[]>([]);
  const [last, setLast] = useState<Move>('spring');
  const isAllAdded = added.length === ALL.length;

  function toggle(move: Move) {
    setLast(move);
    setAdded(added.includes(move) ? added.filter((item) => item !== move) : [...added, move]);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 pb-5">
        <div role="group" aria-label="Icon" className="flex rounded-xl bg-tint p-1">
          {ICONS.map((icon) => (
            <button
              key={icon}
              onClick={() => setShape(icon)}
              aria-pressed={icon === shape}
              aria-label={icon}
              className="grid h-10 w-12 place-items-center rounded-lg text-muted transition-colors aria-pressed:bg-brand aria-pressed:text-card"
            >
              <span className="size-5">
                <Art shape={icon} />
              </span>
            </button>
          ))}
        </div>
        <Button onClick={() => setAdded(isAllAdded ? [] : ALL)}>
          {isAllAdded ? 'Remove all' : 'Add all'}
        </Button>
      </div>
      <ul className="grid grid-cols-2 overflow-hidden rounded-card border border-line bg-card sm:grid-cols-3 md:grid-cols-4">
        {DEMOS.map((demo) => (
          <WatchTile
            key={demo.move}
            demo={demo}
            shape={shape}
            isOn={added.includes(demo.move)}
            onToggle={() => toggle(demo.move)}
          />
        ))}
        <li className="col-span-2 grid content-center justify-items-center gap-3 p-5 text-center sm:col-span-1 md:col-span-2">
          <ButtonPreview
            key={last}
            move={last}
            shape={shape}
            isOn={added.includes(last)}
            onToggle={() => toggle(last)}
          />
          <p className="text-sm text-muted">
            {DEMOS.find(({ move }) => move === last)?.name} on the stock page
          </p>
        </li>
      </ul>
    </>
  );
}
