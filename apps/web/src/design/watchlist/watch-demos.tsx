'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { InTheApp } from '../section';
import { SourceLink } from '../source-link';
import { Art, SHAPES, type ShapeName } from './art';
import { DEMOS, type Demo } from './demos';
import type { Move } from './moves';
import { MovingIcon } from './moving-icon';

const LABEL = 'col-start-1 row-start-1 transition duration-300';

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

interface WatchTileProps {
  demo: Demo;
  shape: ShapeName;
  isOn: boolean;
  onToggle: () => void;
}

function WatchTile({ demo, shape, isOn, onToggle }: WatchTileProps) {
  const { move, name, about, source } = demo;
  return (
    <li className="-mr-px -mb-px flex flex-col border-r border-b border-line p-4 pt-3">
      <button
        onClick={onToggle}
        aria-pressed={isOn}
        aria-label={`${name}: in your watchlist`}
        className="grid h-32 w-full place-items-center overflow-hidden rounded-xl text-brand transition-colors hover:bg-page"
      >
        <span className="scale-200">
          <MovingIcon move={move} shape={shape} isOn={isOn} />
        </span>
      </button>
      <h3 className="flex flex-wrap items-center gap-2 pt-3 font-semibold">
        {name}
        {move === 'spring' && <InTheApp />}
      </h3>
      <p className="grow text-sm text-muted">{about}</p>
      {source && <SourceLink source={source} />}
    </li>
  );
}

interface ButtonPreviewProps {
  move: Move;
  shape: ShapeName;
  isOn: boolean;
  onToggle: () => void;
}

// The stock page's button, with any icon and animation in it.
function ButtonPreview({ move, shape, isOn, onToggle }: ButtonPreviewProps) {
  return (
    <button
      onClick={onToggle}
      className={`relative flex h-11 items-center gap-2 rounded-lg border bg-card pr-4 pl-3 text-sm font-semibold text-brand transition active:scale-97 ${isOn ? 'border-star/50' : 'border-line hover:border-brand'}`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-lg">
        <span
          className={`absolute top-1/2 left-6 -mt-48 -ml-48 size-96 rounded-full bg-star-tint transition-transform duration-300 ${isOn ? '' : 'scale-0'}`}
        />
      </span>
      <MovingIcon move={move} shape={shape} isOn={isOn} />
      <span className="relative grid overflow-hidden text-left">
        <span
          aria-hidden={isOn}
          className={`${LABEL} ${isOn ? '-translate-y-full opacity-0' : ''}`}
        >
          Add to watchlist
        </span>
        <span
          aria-hidden={!isOn}
          className={`${LABEL} ${isOn ? '' : 'translate-y-full opacity-0'}`}
        >
          In your watchlist
        </span>
      </span>
    </button>
  );
}
