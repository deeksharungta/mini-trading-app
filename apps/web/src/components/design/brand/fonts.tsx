import { DM_Serif_Display, Instrument_Serif } from 'next/font/google';
import { Dropped, InTheApp } from '../section';

const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', preload: false });
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', preload: false });

const HEADINGS = [
  {
    name: 'Instrument Serif',
    url: 'https://fonts.google.com/specimen/Instrument+Serif',
    className: instrument.className,
    note: 'Too thin and narrow next to the logo.',
    isUsed: false,
  },
  {
    name: 'DM Serif Display',
    url: 'https://fonts.google.com/specimen/DM+Serif+Display',
    className: dmSerif.className,
    note: 'The right weight, but still narrower than the brand’s serif.',
    isUsed: false,
  },
  {
    name: 'Newsreader',
    url: 'https://fonts.google.com/specimen/Newsreader',
    className: 'font-heading font-bold',
    note: 'The closest in width and weight of the free fonts compared.',
    isUsed: true,
  },
];

export function Fonts() {
  return (
    <ul className="overflow-hidden rounded-card border border-line bg-card">
      {HEADINGS.map(({ name, url, className, note, isUsed }) => (
        <li
          key={name}
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-line p-4 md:px-6"
        >
          <p className={`text-4xl text-brand md:text-5xl ${className}`}>Microsoft</p>
          <div className="w-full md:w-80">
            <p className="flex items-center gap-2 font-semibold">
              <FontLink name={name} url={url} /> {isUsed ? <InTheApp /> : <Dropped />}
            </p>
            <p className="text-sm text-muted">{note}</p>
          </div>
        </li>
      ))}
      <li className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 p-4 md:px-6">
        <p className="text-4xl font-semibold tracking-tight md:text-5xl">$342.23</p>
        <div className="w-full md:w-80">
          <p className="flex items-center gap-2 font-semibold">
            <FontLink name="Figtree" url="https://fonts.google.com/specimen/Figtree" /> <InTheApp />
          </p>
          <p className="text-sm text-muted">
            Everything that isn’t a heading. Every digit has the same width, so a price doesn’t
            shift when it changes.
          </p>
        </div>
      </li>
    </ul>
  );
}

function FontLink({ name, url }: { name: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-line underline-offset-4 hover:decoration-brand"
    >
      {name}
    </a>
  );
}
