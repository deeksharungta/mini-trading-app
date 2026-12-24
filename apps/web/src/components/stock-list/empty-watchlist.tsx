import { DRAWINGS } from '@mini-trading/shared/client';
import { Button } from '@/components/shared/button';
import { Message } from '@/components/shared/message';
import { Picture, Star, wait } from '@/components/shared/picture';
import styles from '@/components/shared/pictures.module.css';

export function EmptyWatchlist({ onBrowse }: { onBrowse: () => void }) {
  return (
    <Message title="Your watchlist is empty" picture={<TapTheStar />}>
      <p>Star the stocks you follow, and their live prices will show up here.</p>
      <Button onClick={onBrowse}>Browse all stocks</Button>
    </Message>
  );
}

// A pointer shows what to press.
export function TapTheStar() {
  return (
    <Picture>
      <rect x={20} y={20} width={200} height={56} rx={14} className="fill-card stroke-line" />
      <circle cx={48} cy={48} r={15} className="fill-tint" />
      <path d="M76 42h42M76 55h22" strokeWidth={7} className="stroke-line" />
      <Star x={190} y={48} size={28} isOutline />
      <Star x={190} y={48} size={28} className={styles.pop} style={wait(650)} />
      <circle
        cx={190}
        cy={48}
        r={22}
        className={`stroke-star ${styles.ripple}`}
        style={wait(650)}
      />
      <path d={DRAWINGS.pointer} className={`fill-brand stroke-card ${styles.pointer}`} />
    </Picture>
  );
}
