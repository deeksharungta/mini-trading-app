import { useState, type CSSProperties } from 'react';
import { Icon } from './icon';

const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];

// The button around it needs the class `group/star`.
export function StarIcon({ isWatched, className }: { isWatched: boolean; className: string }) {
  const [star, setStar] = useState({ isWatched, isNew: false });
  if (star.isWatched !== isWatched) setStar({ isWatched, isNew: isWatched });

  return (
    <span
      onAnimationEnd={() => setStar({ isWatched, isNew: false })}
      className="relative transition-transform duration-300 ease-spring group-active/star:scale-75 group-active/star:duration-100 group-active/star:ease-out"
    >
      <Icon
        name="star"
        className={`${isWatched ? 'fill-star text-star-edge' : ''} ${star.isNew ? 'animate-star-pop' : ''} ${className}`}
      />
      {star.isNew &&
        SPARK_ANGLES.map((angle) => (
          <span
            key={angle}
            style={{ '--angle': `${angle}deg` } as CSSProperties}
            className="absolute top-1/2 left-1/2 -m-0.5 size-1 animate-spark rounded-full bg-star opacity-0"
          />
        ))}
    </span>
  );
}
