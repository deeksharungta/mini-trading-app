import type { ReactNode } from 'react';
import { InTheApp } from './section';

export interface Option<Id> {
  id: Id;
  name: string;
  about: string;
}

interface PickerProps<Id> {
  title: string;
  options: readonly Option<Id>[];
  chosen: Id;
  onChoose: (id: Id) => void;
  renderPreview: (id: Id) => ReactNode;
}

export function Picker<Id extends string>(props: PickerProps<Id>) {
  const { title, options, chosen, onChoose, renderPreview } = props;
  const about = options.find(({ id }) => id === chosen)?.about;
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="pb-4 text-sm text-muted">{about}</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {options.map(({ id, name }) => (
          <li key={id}>
            <button
              onClick={() => onChoose(id)}
              aria-pressed={id === chosen}
              className="h-full w-full overflow-hidden rounded-xl border border-line bg-card text-left transition active:scale-97 aria-pressed:border-brand aria-pressed:ring-1 aria-pressed:ring-brand"
            >
              <span aria-hidden="true" className="block h-24 overflow-hidden">
                {renderPreview(id)}
              </span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2.5 text-sm font-semibold">
                {name}
                {id === 'current' && <InTheApp />}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
