import type { ShapeName } from './art';
import type { Move } from './moves';
import { MovingIcon } from './moving-icon';

const LABEL = 'col-start-1 row-start-1 transition duration-300';

interface ButtonPreviewProps {
  move: Move;
  shape: ShapeName;
  isOn: boolean;
  onToggle: () => void;
}

// The stock page's button, with any icon and animation in it.
export function ButtonPreview({ move, shape, isOn, onToggle }: ButtonPreviewProps) {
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
