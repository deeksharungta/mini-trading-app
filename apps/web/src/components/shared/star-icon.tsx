import { useState, type CSSProperties } from 'react';
import { Icon } from './icon';

const COPIES = [
  { '--x': '-18px', '--y': '-30px', '--turn': '-36deg' },
  { '--x': '-9px', '--y': '-39px', '--turn': '-18deg' },
  { '--x': '0px', '--y': '-30px', '--turn': '0deg' },
  { '--x': '9px', '--y': '-39px', '--turn': '18deg' },
  { '--x': '18px', '--y': '-30px', '--turn': '36deg' },
];
const GAP = 40;

// The button around it needs the class `group/star`.
export function StarIcon({ isWatched, className }: { isWatched: boolean; className: string }) {
  const [star, setStar] = useState({ isWatched, isNew: false });
  if (star.isWatched !== isWatched) setStar({ isWatched, isNew: isWatched });

  return (
    <span className="relative transition-transform duration-300 ease-spring group-active/star:scale-75 group-active/star:duration-100 group-active/star:ease-out">
      <Icon
        name="star"
        className={`transition-colors duration-150 ${isWatched ? 'fill-star text-star-edge' : ''} ${star.isNew ? 'animate-star-grow' : ''} ${className}`}
      />
      {star.isNew &&
        COPIES.map((path, index) => (
          <span
            key={index}
            style={{ ...path, animationDelay: `${index * GAP}ms` } as CSSProperties}
            onAnimationEnd={() => {
              if (index === COPIES.length - 1) setStar({ isWatched, isNew: false });
            }}
            className="absolute inset-0 animate-star-float opacity-0"
          >
            <Icon name="star" className={`fill-star text-star-edge ${className}`} />
          </span>
        ))}
    </span>
  );
}
