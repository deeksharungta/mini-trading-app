import type { CSSProperties, ReactNode } from 'react';
import { StockLogo } from '@/components/shared/stock-logo';
import { ExampleRows } from '../example-rows';
import { ListLoading } from './list-loading';
import type { ListLoader, Loader } from './loaders';
import styles from './loaders.module.css';
import { LoadingTile } from './loading-tile';

const STATS = ['Previous close', 'High', 'Low'];

interface SlotProps {
  isLoaded: boolean;
  row: number;
  className: string;
  isLogo?: boolean;
  children: ReactNode;
}

function Slot({ isLoaded, row, className, isLogo = false, children }: SlotProps) {
  if (isLoaded) return <span className="block animate-enter">{children}</span>;
  return (
    <span
      className={`${styles.block} ${isLogo ? styles.logo : ''} ${className}`}
      style={{ '--row': row } as CSSProperties}
    />
  );
}

export function ListScreen({ loader, isLoaded }: { loader: ListLoader; isLoaded: boolean }) {
  if (!isLoaded) return <ListLoading loader={loader} />;
  return <ExampleRows />;
}

export function StockScreen({ loader, isLoaded }: { loader: Loader; isLoaded: boolean }) {
  return (
    <div data-loader={loader} className="p-4">
      <div className="flex h-11 items-center gap-3">
        <Slot isLoaded={isLoaded} row={0} isLogo className="size-10 rounded-full">
          <StockLogo symbol="MSFT" className="size-10" />
        </Slot>
        <Slot isLoaded={isLoaded} row={0} className="h-5 w-28 rounded">
          <span className="font-heading text-xl text-brand">Microsoft</span>
        </Slot>
      </div>
      <div className="flex h-16 items-center">
        <Slot isLoaded={isLoaded} row={1} className="h-8 w-36 rounded-lg">
          <span className="text-3xl font-semibold">461.20</span>
        </Slot>
      </div>
      <div className="h-36 overflow-hidden">
        <LoadingTile loader={loader} isLoaded={isLoaded} />
      </div>
      <dl className="grid grid-cols-3 gap-3 pt-5">
        {STATS.map((stat, index) => (
          <div key={stat} className="grid h-12 content-start gap-2">
            <Slot isLoaded={isLoaded} row={index + 3} className="h-2.5 w-14 rounded">
              <dt className="truncate text-xs text-muted">{stat}</dt>
            </Slot>
            <Slot isLoaded={isLoaded} row={index + 3} className="h-3.5 w-16 rounded">
              <dd className="text-sm font-semibold">457.08</dd>
            </Slot>
          </div>
        ))}
      </dl>
    </div>
  );
}
