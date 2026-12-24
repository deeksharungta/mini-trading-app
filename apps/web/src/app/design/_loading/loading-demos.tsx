'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/button';
import { Picker } from '../picker';
import { Previews } from '../previews';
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
