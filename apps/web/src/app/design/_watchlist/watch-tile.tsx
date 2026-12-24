import { InTheApp } from '../section';
import type { ShapeName } from './art';
import type { Demo } from './demos';
import { MovingIcon } from './moving-icon';

interface WatchTileProps {
  demo: Demo;
  shape: ShapeName;
  isOn: boolean;
  onToggle: () => void;
}

export function WatchTile({ demo, shape, isOn, onToggle }: WatchTileProps) {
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
      {source && (
        <a
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="pt-2 text-sm text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
        >
          Inspired by {source.app}
        </a>
      )}
    </li>
  );
}
