import type { ReactNode } from 'react';
import { Dropped, InTheApp } from '../section';

const CELL = 'grid h-24 place-items-center rounded-xl border border-line bg-card';

// The chart's two labels, before and after. The text matches what the chart shows.
export function ChartLabels() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <LabelPair
        title="Hover label"
        about="One line instead of a dark block, so it covers less of the chart."
        before={
          <p className="relative w-32 rounded-lg bg-brand px-3 py-1.5 text-center text-card">
            <span className="block text-xs opacity-80">05:42</span>
            <span className="text-sm font-semibold">$342.23</span>
            <span className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-xs bg-brand" />
          </p>
        }
        now={
          <p className="flex items-baseline gap-2 rounded-full border border-line bg-card px-3 py-1 shadow-lg shadow-brand/10">
            <span className="text-sm font-semibold">$342.23</span>
            <span className="text-xs text-muted">05:42</span>
          </p>
        }
      />
      <LabelPair
        title="Live price label"
        about="White got lost next to the axis. The brand’s green marks it as the live one."
        before={
          <p className="rounded-full border border-line bg-card px-3 py-1 text-xs shadow-sm">
            $342.23
          </p>
        }
        now={<p className="rounded-full bg-brand px-3 py-1 text-xs text-card">342.23</p>}
      />
    </div>
  );
}

interface LabelPairProps {
  title: string;
  about: string;
  before: ReactNode;
  now: ReactNode;
}

function LabelPair({ title, about, before, now }: LabelPairProps) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <p className="pb-3 text-sm text-muted">{about}</p>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="grid justify-items-stretch gap-2">
          <div className={CELL}>{before}</div>
          <span>
            <Dropped />
          </span>
        </div>
        <div className="grid justify-items-stretch gap-2">
          <div className={CELL}>{now}</div>
          <span>
            <InTheApp />
          </span>
        </div>
      </div>
    </div>
  );
}
