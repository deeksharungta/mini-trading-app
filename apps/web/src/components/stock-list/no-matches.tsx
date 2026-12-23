import { Button } from '@/components/shared/button';
import { Message } from '@/components/shared/message';

interface NoMatchesProps {
  query: string;
  isInAllStocks: boolean;
  onSearchAll: () => void;
  onClear: () => void;
}

export function NoMatches({ query, isInAllStocks, onSearchAll, onClear }: NoMatchesProps) {
  return (
    <Message title={`No match for “${query.trim()}”`} picture={<MissingLogo />}>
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

// A row of company logos. The magnifier slides along it and stops at the empty place.
function MissingLogo() {
  return (
    <svg viewBox="0 0 240 88" fill="none" aria-hidden="true" className="mb-6 h-22 w-60">
      <g className="fill-tint">
        <circle cx={18} cy={38} r={16} opacity={0.6} />
        <circle cx={66} cy={38} r={18} />
        <circle cx={174} cy={38} r={18} />
        <circle cx={222} cy={38} r={16} opacity={0.6} />
      </g>
      <g className="fill-muted/35">
        <path d="m18 31 7 12H11Z" opacity={0.6} />
        <path d="M58 40h4v6h-4zm6-6h4v12h-4zm6-5h4v17h-4z" />
        <path d="M174 29a9 9 0 0 1 9 9h-9zm-1 1v9h9a9 9 0 1 1-9-9" />
        <rect x={216} y={32} width={12} height={12} rx={3} opacity={0.6} />
      </g>
      <circle
        cx={120}
        cy={38}
        r={18}
        strokeWidth={2}
        strokeDasharray="5 4.4"
        strokeLinecap="round"
        className="stroke-muted/60"
      />
      <g className="animate-look">
        <path d="m142 60 16 16" strokeWidth={7} strokeLinecap="round" className="stroke-brand" />
        <circle cx={120} cy={38} r={30} strokeWidth={3} className="fill-card/40 stroke-brand" />
      </g>
    </svg>
  );
}
