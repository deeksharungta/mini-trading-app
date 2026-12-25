'use client';

import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Picker } from '../picker';
import { ListLoading } from './list-loading';
import { LIST_LOADERS, LOADERS, type ListLoader, type Loader } from './loaders';
import { ListScreen, StockScreen } from './loading-screens';
import { LoadingTile } from './loading-tile';

export function LoadingDemos() {
  const [chart, setChart] = useState<Loader>('current');
  const [list, setList] = useState<ListLoader>('current');
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="grid gap-10">
      <Picker
        title="List"
        options={LIST_LOADERS}
        chosen={list}
        onChoose={setList}
        renderPreview={(loader) => (
          <span className="block h-48 w-2/1 origin-top-left scale-50">
            <ListLoading loader={loader} />
          </span>
        )}
      />
      <Picker
        title="Chart and stock page"
        options={LOADERS}
        chosen={chart}
        onChoose={setChart}
        renderPreview={(loader) => <LoadingTile loader={loader} isLoaded={false} />}
      />
      <div>
        <div className="flex flex-wrap items-end justify-between gap-x-6 pb-5">
          <h3 className="text-lg font-semibold">Both together</h3>
          <Button onClick={() => setIsLoaded(!isLoaded)}>
            {isLoaded ? 'Load again' : 'Finish loading'}
          </Button>
        </div>
        <Previews
          list={<ListScreen loader={list} isLoaded={isLoaded} />}
          stock={<StockScreen loader={chart} isLoaded={isLoaded} />}
        />
      </div>
    </div>
  );
}

interface PreviewsProps {
  list: ReactNode;
  stock: ReactNode;
}

// The same two screens as the website shows them, and as the phone app does.
function Previews({ list, stock }: PreviewsProps) {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <div className="hidden w-full grid-cols-5 overflow-hidden rounded-card border border-line bg-card md:grid">
        <div className="col-span-2 border-r border-line">{list}</div>
        <div className="col-span-3">{stock}</div>
      </div>
      <Phone>{list}</Phone>
      <Phone>{stock}</Phone>
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="h-120 w-72 overflow-hidden rounded-4xl border-4 border-ink bg-card pt-8">
      {children}
    </div>
  );
}
