import Image from 'next/image';
import Link from 'next/link';

const SCREENS = [
  { file: 'web', label: 'Website', width: 1920, height: 1272 },
  { file: 'phone', label: 'Phone', width: 1888, height: 1248 },
];

const CHOICES = [
  {
    choice: 'The price comes first',
    why: 'It is the biggest thing on a stock’s page. The chart is next, and gets most of the space.',
  },
  {
    choice: 'Green and red only mean up and down',
    why: 'The price’s change, the chart and its period tabs share the same colour. Buttons use the brand’s dark green, so they are never mistaken for a gain.',
  },
  {
    choice: 'The list stays open on the website',
    why: 'There is room for both, so moving between stocks takes one click and nothing disappears.',
  },
  {
    choice: 'A bar at the bottom on the phone',
    why: 'Home, search and the watchlist are always within reach of a thumb.',
  },
  {
    choice: 'Starred stocks are at the top',
    why: 'On the phone they are the first thing on the screen, so the ones someone cares about don’t need a search.',
  },
  {
    choice: 'The app says where prices come from',
    why: 'When the market is closed the prices are simulated, and a label always says so.',
  },
  {
    choice: 'Only what the app can do',
    why: 'There are no buy or sell buttons. The app doesn’t trade, and a button that does nothing looks unfinished.',
  },
  {
    choice: 'Motion only when something changes',
    why: 'A new price, period, star or list moves. Opening a stock doesn’t, because people do it all the time.',
  },
];

export function TheApp() {
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        {SCREENS.map(({ file, label, width, height }) => (
          <figure key={file} className="rounded-card border border-line bg-tint p-3">
            <Image
              src={`/design/${file}.webp`}
              alt={`The app, ${label.toLowerCase()}`}
              width={width}
              height={height}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="rounded-lg"
              preload
            />
            <figcaption className="pt-2 text-center text-sm text-muted">{label}</figcaption>
          </figure>
        ))}
      </div>
      <Link
        href="/"
        className="justify-self-start font-semibold underline decoration-line underline-offset-4 hover:decoration-brand"
      >
        Open the app
      </Link>
      <div>
        <h3 className="pb-4 text-lg font-semibold">The choices behind it</h3>
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {CHOICES.map(({ choice, why }) => (
            <li key={choice}>
              <p className="font-semibold">{choice}</p>
              <p className="text-muted">{why}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
