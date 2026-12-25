import { useState } from 'react';
import { Icon } from '@/components/ui/icon';

export function StarIcon({ isWatched, className }: { isWatched: boolean; className: string }) {
  const [star, setStar] = useState({ isWatched, animation: '' });
  if (star.isWatched !== isWatched) {
    setStar({ isWatched, animation: isWatched ? 'animate-star-add' : 'animate-star-remove' });
  }

  return (
    <span
      // Without this, the animation would play again when a hidden list comes back.
      onAnimationEnd={() => setStar({ isWatched, animation: '' })}
      className={`relative ${star.animation}`}
    >
      <Icon
        name="star"
        className={`transition-colors duration-150 ${isWatched ? 'fill-star text-star-edge' : ''} ${className}`}
      />
    </span>
  );
}
