import { Button } from '@/components/shared/button';
import { Message } from '@/components/shared/message';
import { Picture, wait } from '@/components/shared/picture';
import styles from '@/components/shared/pictures.module.css';

const LETTERS = [0, 1, 2, 3, 4];

interface NoMatchesProps {
  query: string;
  isInAllStocks: boolean;
  onSearchAll: () => void;
  onClear: () => void;
}

export function NoMatches({ query, isInAllStocks, onSearchAll, onClear }: NoMatchesProps) {
  return (
    <Message title={`No match for “${query.trim()}”`} picture={<HeadShake />}>
      {isInAllStocks ? (
        <>
          <p>It isn&apos;t in your watchlist, but we found it in all stocks.</p>
          <Button onClick={onSearchAll}>Search all stocks</Button>
        </>
      ) : (
        <>
          <p>Check the spelling, or try a symbol like AAPL.</p>
          <Button onClick={onClear}>Clear search</Button>
        </>
      )}
    </Message>
  );
}

// A search box that shakes its head.
export function HeadShake() {
  return (
    <Picture>
      <g className={styles.shake}>
        <rect x={24} y={24} width={192} height={48} rx={14} className="fill-card stroke-muted/40" />
        <circle cx={50} cy={46} r={8} className="stroke-brand" />
        <path d="m56 52 6 6" className="stroke-brand" />
        {LETTERS.map((index) => (
          <rect
            key={index}
            x={78 + index * 20}
            y={41}
            width={13}
            height={14}
            rx={4}
            className={`fill-muted/40 ${styles.type}`}
            style={wait(150 + index * 110)}
          />
        ))}
        <path d="M182 38v20" className={`stroke-gain ${styles.caret}`} />
      </g>
    </Picture>
  );
}
