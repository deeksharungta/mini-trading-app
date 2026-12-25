import { COLORS } from '@mini-trading/shared/client';

type ColorName = keyof typeof COLORS;

const FROM_BRAND: { name: ColorName; use: string }[] = [
  { name: 'brand', use: 'Headings, buttons and whatever is selected' },
  { name: 'star', use: 'Stars in the watchlist' },
  { name: 'ink', use: 'Text' },
  { name: 'page', use: 'Background' },
  { name: 'line', use: 'Borders' },
];

const ADDED: { name: ColorName; use: string }[] = [
  { name: 'muted', use: 'Small text. Darker than the brand’s grey, so it is easy to read.' },
  { name: 'gain', use: 'Text for a price going up' },
  { name: 'loss', use: 'Text for a price going down' },
  { name: 'chartUp', use: 'Charts and candles going up. Brighter than the text.' },
  { name: 'chartDown', use: 'Charts and candles going down. Brighter than the text.' },
  { name: 'tint', use: 'Selected rows and loading shapes' },
];

export function Colors() {
  return (
    <div className="grid gap-8">
      <Swatches title="From Sarwa’s brand" colors={FROM_BRAND} />
      <Swatches title="Added for this app" colors={ADDED} />
    </div>
  );
}

function Swatches({ title, colors }: { title: string; colors: typeof FROM_BRAND }) {
  return (
    <div>
      <h3 className="pb-3 text-lg font-semibold">{title}</h3>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3">
        {colors.map(({ name, use }) => (
          <li key={name}>
            <span
              className="block h-24 rounded-xl border border-line"
              style={{ background: COLORS[name] }}
            />
            <p className="pt-2 font-semibold uppercase">{COLORS[name]}</p>
            <p className="text-sm text-muted">{use}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
