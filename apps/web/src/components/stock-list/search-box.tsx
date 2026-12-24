import { useRef } from 'react';
import { Icon } from '@/components/shared/icon';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  const input = useRef<HTMLInputElement>(null);
  function clear() {
    onChange('');
    input.current?.focus();
  }
  return (
    <div className="mx-4 flex h-12 shrink-0 items-center rounded-lg border border-line bg-page pl-3.5 focus-within:border-brand lg:mx-5">
      <input
        ref={input}
        type="search"
        maxLength={40}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search stocks"
        placeholder="Search stocks"
        className="min-w-0 flex-1 appearance-none text-base outline-none placeholder:text-muted lg:text-row [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          onClick={clear}
          aria-label="Clear search"
          className="grid size-11 place-items-center text-brand transition-transform active:scale-90"
        >
          <Icon name="close" />
        </button>
      ) : (
        <span className="grid size-11 place-items-center text-brand">
          <Icon name="search" />
        </span>
      )}
    </div>
  );
}
